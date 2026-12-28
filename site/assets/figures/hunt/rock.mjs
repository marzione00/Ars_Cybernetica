// A stretch of rock between the tides: a dozen species that need a place to settle, with the starfish that feeds on the
// mussels and without it (after Paine, 1966). The young of every species come from the sea, and settle where the rock is
// bare; then each species spreads to the bare places next to it, and the mussels over whatever lives there.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { generator } from '../../system/random.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [ACROSS, DOWN, SIZE] = [26, 11, 13];
const PLACES = ACROSS * DOWN;
export const KINDS = 12;
const [BARE, MUSSEL] = [-1, 0];
const HUNGER = 0.35; // of the mussels, taken by the starfish in a season
const DEATH = 0.06; // of any animal or alga, in a season
const SPREAD = 0.4; // of the places that send their young to one next to them in a season
const CREEP = 0.7; // of the mussels that do so
const YOUNG = 3; // of any species, brought by the sea in a season

/** The places around one, in a grid of hexagons whose odd rows are moved to the right. */
function around(place) {
  const [column, row] = [place % ACROSS, Math.floor(place / ACROSS)];
  const side = row % 2 ? 1 : -1;
  return [
    [column - 1, row],
    [column + 1, row],
    [column, row - 1],
    [column, row + 1],
    [column + side, row - 1],
    [column + side, row + 1],
  ]
    .filter(([x, y]) => x >= 0 && x < ACROSS && y >= 0 && y < DOWN)
    .map(([x, y]) => y * ACROSS + x);
}
/** The rock after a season. */
function next(rock, stars, random) {
  const now = rock.map(kind => {
    const eaten = stars && kind === MUSSEL && random.share() < HUNGER;
    return eaten || random.share() < DEATH ? BARE : kind;
  });
  const before = [...now];
  before.forEach((kind, place) => {
    if (kind === BARE || random.share() >= (kind === MUSSEL ? CREEP : SPREAD)) return;
    const near = around(place);
    const there = near[random.below(near.length)];
    if (kind === MUSSEL || now[there] === BARE) now[there] = kind;
  });
  // The young arrive in any order, each one on a place at random.
  for (let i = 0; i < YOUNG; i++) {
    const place = random.below(PLACES);
    if (now[place] === BARE) now[place] = random.below(KINDS);
  }
  return now;
}
/** The rock, season after season. The starfish are there, or they are not. */
export function seasons(rock, { stars, count, random }) {
  const list = [rock];
  for (let i = 0; i < count; i++) list.push(next(list.at(-1), stars, random));
  return list;
}
export const speciesOf = rock => new Set(rock.filter(kind => kind !== BARE)).size;
export const share = (rock, kind) => rock.filter(one => one === kind).length / PLACES;

const SEED = 8;
const random = generator(SEED);
const mixed = Array.from({ length: PLACES }, () => random.below(KINDS + 1) - 1);
export const WITH = seasons(mixed, { stars: true, count: 60, random });
export const WITHOUT = seasons(WITH.at(-1), { stars: false, count: 30, random });
/** The colours of the species: only the mussels have one of their own, the others are told apart by their neighbours. */
const colourOf = kind => {
  if (kind === BARE) return '';
  return kind ? ['green', 'amber', 'teal'][kind % 3] : 'blue';
};

export function figure() {
  const scene = new Sheet(
    it`Uno scoglio fra le maree diviso in ${whole(PLACES)} posti: con le stelle marine vi convivono ${whole(speciesOf(WITH.at(-1)))} specie, senza le stelle le cozze occupano quasi tutto e ne restano ${whole(speciesOf(WITHOUT.at(-1)))}`,
  );
  const tiles = Array.from({ length: PLACES }, (_, i) => {
    const [column, row] = [i % ACROSS, Math.floor(i / ACROSS)];
    const x = (column + (row % 2) / 2) * SIZE * Math.sqrt(3);
    const y = row * SIZE * 1.5;
    return scene.tile(
      Array.from({ length: 6 }, (_, k) => {
        const angle = (Math.PI / 3) * k + Math.PI / 6;
        return [x + SIZE * 0.94 * Math.cos(angle), y + SIZE * 0.94 * Math.sin(angle)];
      }),
      '',
    );
  });
  const told = scene.text([0, DOWN * SIZE * 1.5 + 22], '', 'start strong');
  scene.key(
    [0, DOWN * SIZE * 1.5 + 40],
    [
      ['blue', it`le cozze`],
      ['green', it`le altre specie, in tre colori`],
      ['', it`roccia libera`],
    ],
  );
  const steps = [
    it`Le stelle marine si nutrono soprattutto di cozze, e lasciano libera una parte della roccia. Sullo stesso scoglio convivono ${whole(speciesOf(WITH.at(-1)))} specie.`,
    it`Le stelle vengono tolte e rigettate in mare ogni volta che ritornano. Le cozze crescono sopra le altre specie, che non trovano più dove posarsi.`,
    it`Alla fine le cozze occupano il ${whole(100 * share(WITHOUT.at(-1), 0))}% dello scoglio, e le specie rimaste sono ${whole(speciesOf(WITHOUT.at(-1)))}. Fra quelle scomparse ve ne sono che la stella non mangiava.`,
  ];
  const PARTS = [
    [WITH, 0, 60],
    [WITHOUT, 0, 14],
    [WITHOUT, 14, 30],
  ];
  const show = (k, t) => {
    const [list, from, to] = PARTS[k];
    const season = Math.round(from + (to - from) * t);
    const rock = list[season];
    tiles.forEach((tile, i) => tile.colour(colourOf(rock[i])));
    told.write(
      it`specie presenti: ${whole(speciesOf(rock))}, cozze sul ${whole(100 * share(rock, 0))}% dello scoglio`,
    );
  };
  return { scene, steps, show };
}
