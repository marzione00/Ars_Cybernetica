// Insula Nova: the shape of the island, the order of the arrivals, the eight experiments made again on different islands,
// what the reader can do, the words of every step.
import assert from 'node:assert/strict';
import test from 'node:test';
import { Course } from '../../site/assets/insula/course.mjs';
import { EXPERIMENTS } from '../../site/assets/insula/experiments.mjs';
import { HISTORY } from '../../site/assets/insula/history.mjs';
import { CRAG, SHORE, SIZES, land } from '../../site/assets/insula/land.mjs';
import { mean } from '../../site/assets/insula/measures.mjs';
import { GREEN, SPECIES } from '../../site/assets/insula/species.mjs';
import { PEOPLE, STRIKES } from '../../site/assets/insula/words.mjs';
import { World } from '../../site/assets/insula/world.mjs';

const live = (world, years) => {
  for (let i = 0; i < years * 4; i++) world.step();
  return world;
};
const LONGEST = 260; // years in which an experiment must come to its end
/** What a reader does when a step asks for something. */
const DEEDS = {
  hunting: ({ trial, set }) => set('hunting', trial.waiting.name === 'harvest' ? 0.3 : 0.6),
  distance: ({ set }) => set('distance', 80),
  rain: ({ trial, set }) => set('rain', { drought: 0.7, back: 1.6, again: 2.8 }[trial.waiting.name]),
  refuge({ course, set }) {
    set('refuge', false);
    if (!course.world.dogs.length) course.deed('dog', world => world.bring('dog'));
  },
};
/** Makes an experiment from the beginning to the end, as its steps ask. */
function make(name, seed) {
  const course = new Course();
  course.experiment(name, seed);
  const { trial } = course;
  const set = (what, value) => course.set(what, value);
  let asked = null;
  const answer = needs => {
    if (needs in DEEDS) DEEDS[needs]({ trial, course, set });
    else if (needs in STRIKES) course.deed(needs, world => world.strike(needs));
    else if (needs.startsWith('-')) course.deed(needs, world => world.remove(needs.slice(1)));
    else for (let i = 0; i < 3; i++) course.deed(needs, world => world.bring(needs));
  };
  while (!trial.over && course.world.year < LONGEST) {
    const { needs, name: step } = trial.waiting;
    if (needs && asked !== step) answer(needs);
    asked = step;
    course.leap(1);
  }
  return course;
}

/** The places that can be reached from the first one. */
function reached(near) {
  const seen = new Set([0]);
  for (const k of seen) for (const there of near.subarray(k * 6, k * 6 + 6)) if (there >= 0) seen.add(there);
  return seen;
}

test('l’isola è un solo pezzo di terra, con rupi, scogli e un vulcano', () => {
  for (const size of Object.keys(SIZES))
    for (const seed of [1, 2, 3, 40]) {
      const { list, near, grown, shore, crags, mouth, coast, climb } = land(size, seed);
      for (const places of [grown, shore, crags, mouth, coast])
        assert.ok(places.length > 2, `${size} ${seed}`);
      const sides = Array.from({ length: list.length * 6 }, (_, i) => i).filter(i => near[i] >= 0);
      for (const i of sides) {
        const back = near[near[i] * 6 + (((i % 6) + 3) % 6)];
        assert.equal(back, Math.floor(i / 6), 'i vicini si riconoscono a vicenda');
      }
      const seen = reached(near);
      assert.ok(seen.size > 0.97 * list.length, `${size} ${seed}: ${seen.size} di ${list.length}`);
      for (const k of crags) assert.equal(climb[k], 0);
      assert.ok(shore.every(k => list[k].kind === SHORE) && crags.every(k => list[k].kind === CRAG));
    }
});

test('lo stesso numero di partenza dà la stessa storia', () => {
  const told = seed => JSON.stringify(live(new World({ size: 'small', seed }), 60).years);
  assert.equal(told(5), told(5));
  assert.notEqual(told(5), told(6));
});

test('sulla roccia nuda le piante compaiono nell’ordine del terreno che richiedono', () => {
  for (const seed of [1, 2, 3]) {
    const world = live(new World({ seed }), 200);
    const half = name =>
      world.years.find(
        ({ counts }) => counts[name] > 0.5 * Math.max(...world.years.map(year => year.counts[name])),
      ).year;
    const order = ['lichen', 'fern', 'grass', 'oak'].map(half);
    assert.deepEqual(
      order,
      [...order].sort((a, b) => a - b),
      `isola ${seed}: ${order}`,
    );
    assert.ok(
      !('goat' in world.first) && !('dog' in world.first),
      'capre e cani arrivano soltanto con il lettore',
    );
  }
});

for (const { name } of EXPERIMENTS)
  test(`l’esperimento ${name} giunge a termine su isole diverse`, () => {
    for (const seed of [11, 12, 13]) {
      const { trial, world, control } = make(name, seed);
      assert.ok(trial.over, `isola ${seed}: fermo a ${trial.waiting?.name} nell’anno ${world.year}`);
      const { control: apart } = trial.experiment;
      assert.equal(Boolean(control), Boolean(apart), 'l’isola di controllo');
      if (typeof apart === 'string') assert.ok(!control.deeds.some(({ what }) => what === apart));
      const { steps, here } = HISTORY[name];
      const texts = [
        ...trial.experiment.steps.map((step, i) => steps[step.name][1](trial.notes, trial.reached[i])),
        here(trial.notes, trial.reached),
      ];
      for (const text of texts) assert.ok(text && !/\b(?:undefined|NaN|Infinity|null)\b/.test(text), text);
    }
  });

test('le coccinelle e le cocciniglie durano sull’isola grande e scompaiono da quella piccola', () => {
  const lasting = size =>
    [1, 2, 3, 4, 5, 6].filter(seed => {
      const world = new World({ size, seed, arrivals: false });
      world.plantAll({ oak: 0.7, broom: 0.2 }, 1);
      for (const name of ['scale', 'scale']) world.bring(name);
      live(world, 8);
      for (const name of ['ladybird', 'ladybird']) world.bring(name);
      live(world, 100);
      return world.count('ladybird') > 0 && world.count('scale') > 0;
    }).length;
  assert.ok(lasting('large') >= 4);
  assert.ok(lasting('small') <= 1);
});

test('il branco rende di più fino a una soglia, oltre la quale scompare', () => {
  const taken = hunting => {
    const world = new World({ seed: 3, arrivals: false, hunting });
    world.plantAll({ grass: 0.95 }, 1);
    for (let i = 0; i < 40; i++) world.bring('goat');
    live(world, 60);
    return mean(world, 15, year => year.taken);
  };
  const [little, much, beyond] = [0.1, 0.3, 0.5].map(taken);
  assert.ok(much > 2 * little && beyond < 0.1 * much, [little, much, beyond].join(' '));
});

test('ogni specie si può introdurre e togliere, e ogni sventura lascia un’isola coerente', () => {
  const world = new World({ size: 'small', seed: 4 });
  world.plantAll({ grass: 0.5, broom: 0.2, oak: 0.25 }, 1);
  for (const name of SPECIES) world.bring(name);
  for (const name of SPECIES) world.bring(name, world.land.coast[0]);
  live(world, 5);
  for (const what of Object.keys(STRIKES)) world.strike(what);
  live(world, 5);
  for (const name of SPECIES) {
    world.remove(name);
    assert.equal(world.count(name), 0, name);
  }
  const { plant, mass, soil, land: ground } = world;
  for (const k of ground.grown) {
    assert.ok(plant[k] <= GREEN.length && mass[k] >= 0 && mass[k] <= 1.01 && soil[k] >= 0 && soil[k] < 3);
  }
});

test('ogni specie, ogni esperimento e ogni passaggio ha le proprie parole', () => {
  assert.deepEqual(Object.keys(PEOPLE), SPECIES);
  assert.deepEqual(
    Object.keys(HISTORY),
    EXPERIMENTS.map(({ name }) => name),
  );
  for (const { name, steps } of EXPERIMENTS) {
    const { title, when, story, steps: told, then } = HISTORY[name];
    assert.ok(title && when && then && story.length === 2, name);
    assert.deepEqual(
      Object.keys(told),
      steps.map(step => step.name),
    );
  }
});
