// The island as it lives: its state, a season after the other, what the reader can do to it, what is written of it every
// year. The page and the tests use the same one; the same seed gives the same history.
import { generator } from '../system/random.mjs';
import { graze, hunt, nest } from './beasts.mjs';
import { POOL, visit } from './insects.mjs';
import { CRAG, land } from './land.mjs';
import { MISHAPS } from './mishaps.mjs';
import { HUNTED, SCALES, pursue } from './pests.mjs';
import { STEPS, dryness, grow, ignite } from './plants.mjs';
import { KINDS, MUSSEL, tide } from './shore.mjs';
import { ARRIVES, BARE, GREEN, LICHEN, OAK, SPECIES } from './species.mjs';
import { settleOn, takeAway } from './visitors.mjs';

const NEAR = 40; // kilometres over which the arrivals fall to about a third
/** What can be set: rain in metres a year; distance in kilometres; hunting, a share of the goats in a year; refuge, whether
 *  the crags are safe from the dogs; arrivals, whether anybody comes by itself; absent, who never does;
 *  fertile, how fast the plants make soil of the rock. */
const SETTINGS = {
  ...{ size: 'large', rain: 2.6, distance: 10, hunting: 0, refuge: true, arrivals: true },
  ...{ absent: [], fertile: 1 },
};
const FEW = 0.01; // of the rock: a species that has less of it is not counted

export class World {
  constructor({ seed = 1, ...settings } = {}) {
    Object.assign(this, SETTINGS, settings, { seed, time: 0 });
    this.land = land(this.size, seed);
    this.random = generator(seed);
    const many = this.land.list.length;
    Object.assign(this, {
      ...{ plant: new Uint8Array(many), mass: new Float32Array(many), soil: new Float32Array(many) },
      ...{ fire: new Uint8Array(many), lava: new Uint8Array(many), pest: new Uint8Array(many) },
      ...{ rock: new Uint8Array(many), settled: new Set(), buried: new Set(), infested: false },
      ...{ goats: [], dogs: [], nests: new Set(), stars: [], insects: new Uint8Array(POOL) },
    });
    this.restart();
  }
  /** The history of the island begins now, with whoever is there. */
  restart() {
    Object.assign(this, { time: 0, years: [], first: {}, taken: 0, burnt: 0, deeds: [] });
    this.note();
  }
  get settings() {
    return Object.fromEntries(Object.keys(SETTINGS).map(name => [name, this[name]]));
  }
  /** Another island equal to this one, which from now on has its own chance. */
  twin() {
    const { land: ground, random, ...state } = this;
    const other = Object.assign(Object.create(World.prototype), structuredClone(state));
    return Object.assign(other, { land: ground, random: generator(random.bits()) });
  }
  /** The reader does something: it is written in the history, once for each year. */
  deed(what) {
    const last = this.deeds.at(-1);
    if (last?.what !== what || last.year !== this.year) this.deeds.push({ what, year: this.year });
  }
  get year() {
    return Math.floor(this.time / STEPS);
  }
  get season() {
    return this.time % STEPS;
  }
  /** A season. */
  step() {
    const { fire, lava, random, land: ground } = this;
    this.time++;
    for (const k of ground.grown) {
      if (fire[k]) fire[k]--;
      if (lava[k]) lava[k]--;
    }
    grow(this);
    if (this.season === 2 && random.share() < dryness(this.rain))
      this.burnt += ignite(this, ground.grown[random.below(ground.grown.length)]);
    if (this.goats.length) this.taken += graze(this);
    if (this.dogs.length) hunt(this);
    if (this.nests.size) nest(this);
    pursue(this);
    tide(this);
    if (this.arrivals) this.receive();
    if (this.season === 0) this.note();
  }
  /** What the sea and the wind bring in a season. */
  receive() {
    const { random } = this;
    const by = Math.exp(-this.distance / NEAR) / STEPS;
    for (const name of SPECIES)
      if (!this.absent.includes(name) && random.share() < ARRIVES[name] * by) this.bring(name);
  }
  /** Brings a species to the island, near a place if one is given; it says whether somebody has settled. */
  bring(name, at) {
    const settled = settleOn(this, name, at);
    if (settled) this.first[name] ??= this.year;
    return settled;
  }
  /** Takes a species away from the whole island. */
  remove(name) {
    takeAway(this, name);
  }
  /** What can befall the island: 'lava', 'fire', 'storm', 'spray'. at: where a fire begins. */
  strike(what, at) {
    MISHAPS[what](this, at);
  }
  /** Covers the slopes with some plants, on a soil of a given thickness: { grass: 0.8, oak: 0.2 }. */
  plantAll(shares, soil) {
    const { land: ground, random } = this;
    const list = Object.entries(shares).map(([name, share]) => [GREEN.indexOf(name) + 1, share]);
    for (const k of ground.grown) {
      this.soil[k] = soil * (0.8 + 0.4 * random.share()) * (ground.kind[k] === CRAG ? 0.5 : 1);
      let lot = random.share();
      const found = list.find(([, share]) => (lot -= share) < 0);
      this.plant[k] = found?.[0] ?? BARE;
      this.mass[k] = found ? 0.55 + 0.4 * random.share() : 0;
    }
    for (const [kind] of list) if (kind !== OAK) this.buried.add(kind);
  }
  /** The share of the slopes that each plant covers. */
  covers() {
    const sums = [0, 0, 0, 0, 0, 0];
    for (const k of this.land.grown) sums[this.plant[k]] += this.mass[k];
    return sums.map(sum => sum / this.land.grown.length);
  }
  /** How many there are of a species; for a plant, for the pests and for who lives on the rock, the share of the places. */
  count(name) {
    const { land: ground, pest, rock } = this;
    const kind = GREEN.indexOf(name) + 1;
    if (kind) return this.covers()[kind];
    const share = (places, test) => places.filter(test).length / places.length;
    if (name === 'scale') return share(ground.grown, k => pest[k] === SCALES);
    if (name === 'ladybird') return share(ground.grown, k => pest[k] === HUNTED);
    if (name === 'mussel') return share(ground.shore, k => rock[k] === MUSSEL);
    if (name === 'alga') return share(ground.shore, k => rock[k] > MUSSEL);
    return { goat: this.goats.length, dog: this.dogs.length, gull: this.nests.size, star: this.stars.length }[
      name
    ];
  }
  /** How many species have a part of the rock between the tides. */
  kinds() {
    const { shore } = this.land;
    const counts = new Array(KINDS + 1).fill(0);
    for (const k of shore) counts[this.rock[k]]++;
    return counts.filter((many, kind) => kind && many >= FEW * shore.length).length;
  }
  /** The page of the year. */
  note() {
    const covers = this.covers();
    const green = covers.reduce((sum, share, kind) => sum + (kind > LICHEN ? share : 0), 0);
    if (this.time) visit(this, green);
    const counts = Object.fromEntries(SPECIES.map(name => [name, this.count(name)]));
    for (const name of SPECIES) if (counts[name]) this.first[name] ??= this.year;
    const { grown } = this.land;
    this.years.push({
      ...{ year: this.year, counts, green, taken: this.taken, burnt: this.burnt / grown.length },
      soil: grown.reduce((sum, k) => sum + this.soil[k], 0) / grown.length,
      insects: this.insects.reduce((sum, one) => sum + one, 0),
      onRock: this.kinds(),
    });
    this.taken = 0;
    this.burnt = 0;
  }
  get now() {
    return this.years.at(-1);
  }
}
