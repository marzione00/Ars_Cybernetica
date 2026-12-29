// The island as it lives: its state, a season after the other, what the reader can do to it, what is written of it every
// year. The page and the tests use the same one; the same seed gives the same history.
import { generator } from '../system/random.mjs';
import { distant, graze, hunt, landing, nest } from './beasts.mjs';
import { POOL, visit } from './insects.mjs';
import { CRAG, land } from './land.mjs';
import { HUNTED, SCALES, infest, pursue, spray } from './pests.mjs';
import { STEPS, dryness, grow, ignite, sow } from './plants.mjs';
import { KINDS, MUSSEL, fullStars, settle, tide } from './shore.mjs';
import { ARRIVES, BARE, GREEN, LICHEN, OAK, SPECIES } from './species.mjs';

const NEAR = 40; // kilometres over which the arrivals fall to about a third
/** What can be set: rain in metres a year; distance in kilometres; hunting, a share of the goats in a year; refuge, whether
 *  the crags are safe from the dogs; arrivals, whether anybody comes by itself; absent, who never does;
 *  fertile, how fast the plants make soil of the rock. */
export const SETTINGS = {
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
    const settled = this.disembark(name, at);
    if (settled) this.first[name] ??= this.year;
    return settled;
  }
  disembark(name, at) {
    const { random, land: ground, goats, dogs, stars } = this;
    const { grown, near, shore } = ground;
    const plant = GREEN.indexOf(name) + 1;
    const around = () => {
      if (at === undefined) return grown[random.below(grown.length)];
      let k = at;
      for (let i = 0; i < 3; i++) {
        const next = near[k * 6 + random.below(6)];
        if (next >= 0) k = next;
      }
      return ground.kind[k] < 2 ? k : at;
    };
    if (plant) {
      const tries = at === undefined ? 4 : 10;
      let settled = 0;
      for (let i = 0; i < tries; i++)
        settled += sow(this, around(), plant, at !== undefined && plant !== OAK);
      return settled > 0;
    }
    if (name === 'goat') goats.push(...Array.from({ length: 10 }, () => ({ k: around(), fat: 0.6, age: 2 })));
    else if (name === 'dog') dogs.push(...Array.from({ length: 6 }, () => ({ k: around() })));
    else if (name === 'gull') landing(this, at);
    else if (name === 'scale') return infest(this, SCALES, at);
    else if (name === 'ladybird') return infest(this, HUNTED, at);
    else if (name === 'star') {
      if (stars.length >= fullStars(this) || !shore.some(k => this.rock[k] === MUSSEL)) return false;
      const places = at === undefined ? shore : shore.filter(k => distant(ground, k, at) < 8);
      if (!places.length) return false;
      stars.push(...Array.from({ length: 4 }, () => ({ k: places[random.below(places.length)] })));
    } else settle(this, name === 'mussel', 6, at);
    return true;
  }
  /** Takes a species away from the whole island. */
  remove(name) {
    const { plant, mass, pest, rock, land: ground, settled } = this;
    const kind = GREEN.indexOf(name) + 1;
    /** Every place where test(place) is true is left empty. */
    const clear = (places, test, empty) => {
      for (const k of places) if (test(k)) empty(k);
    };
    const away = {
      goat: () => (this.goats = []),
      dog: () => (this.dogs = []),
      gull: () => this.nests.clear(),
      star: () => (this.stars = []),
      scale: () => pest.fill(0),
      ladybird: () =>
        clear(
          ground.grown,
          k => pest[k] === HUNTED,
          k => (pest[k] = SCALES),
        ),
      mussel() {
        clear(
          ground.shore,
          k => rock[k] === MUSSEL,
          k => (rock[k] = 0),
        );
        settled.delete(MUSSEL);
      },
      alga() {
        clear(
          ground.shore,
          k => rock[k] > MUSSEL,
          k => (rock[k] = 0),
        );
        for (const one of [...settled]) if (one > MUSSEL) settled.delete(one);
      },
    };
    if (!kind) return away[name]();
    this.buried.delete(kind);
    return clear(
      ground.grown,
      k => plant[k] === kind,
      k => ([plant[k], mass[k]] = [BARE, 0]),
    );
  }
  /** What can befall the island: 'lava', 'fire', 'storm', 'spray'. */
  strike(what, at) {
    const { land: ground, random } = this;
    if (what === 'lava') return this.flow(random.share() * 2 * Math.PI);
    if (what === 'fire') {
      const from = at ?? ground.grown[random.below(ground.grown.length)];
      this.burnt += ignite(this, from);
    }
    if (what === 'storm')
      for (const k of ground.grown)
        if (this.plant[k] === OAK && random.share() < 0.35) [this.plant[k], this.mass[k]] = [BARE, 0];
    if (what === 'spray') {
      this.insects.fill(0);
      spray(this);
    }
  }
  /** A lava flow from the mouth to the sea, on a side; what was there is gone, and the rock is new. */
  flow(angle) {
    const { land: ground } = this;
    const [from] = ground.mouth;
    const { x: x0, z: z0 } = ground.list[from];
    const [u, v] = [Math.cos(angle), Math.sin(angle)];
    for (const k of ground.grown) {
      const [x, z] = [ground.list[k].x - x0, ground.list[k].z - z0];
      const along = x * u + z * v;
      const aside = Math.abs(x * v - z * u + 2.2 * Math.sin(along * 0.4));
      if (along < 0 || aside > 2.6 + along * 0.13) continue;
      Object.assign(this.plant, { [k]: BARE });
      [this.mass[k], this.soil[k], this.pest[k], this.lava[k]] = [0, 0, 0, 3 * STEPS];
      this.nests.delete(k);
    }
    const alive = ({ k }) => !this.lava[k];
    this.goats = this.goats.filter(alive);
    this.dogs = this.dogs.filter(alive);
  }
  /** Everything is taken away, the soil too: an island that has just been born. */
  bare() {
    for (const name of SPECIES) this.remove(name);
    this.soil.fill(0);
    this.insects.fill(0);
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
