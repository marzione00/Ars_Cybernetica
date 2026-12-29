// Eight experiments that have become famous, to be repeated on the island: how each one begins, which steps it is made of,
// how a step is recognised. The words are in words.mjs. A step can write in the notebook what it has measured.
import { colony, mean, of, onCrags, still } from './measures.mjs';
import { SPECIES } from './species.mjs';
import { World } from './world.mjs';

const share = list => (world, notes) => list.every(test => test(world, notes));
const did = (world, what) => world.deeds.some(deed => deed.what === what);
const since = (world, what) =>
  world.year - (world.deeds.findLast(deed => deed.what === what)?.year ?? Infinity);
const forest = world => world.now.counts.oak;
/** A world that has already lived for some years, whose history begins now. */
function aged(world, years) {
  for (let i = 0; i < years * 4; i++) world.step();
  world.restart();
  return world;
}

/**
 * settings: those of the world, and size; prepare(world): what is on the island when the reader arrives; control:
 * the deed that a second island, equal to the first one until then, does not undergo, or a function that makes it; note(world):
 * what the notebook says at the beginning; shown: the
 * species that the chart follows; also: other numbers that it can follow; steps: { name, done(world, notes, control) }.
 */
export const EXPERIMENTS = [
  {
    name: 'krakatoa',
    chapter: 'comunita#krakatoa',
    settings: { distance: 40, rain: 2.8 },
    prepare: world => world,
    shown: ['lichen', 'fern', 'grass', 'broom', 'oak'],
    steps: [
      { name: 'ferns', done: ({ now }) => now.counts.fern > 0.03 },
      { name: 'meadow', done: ({ now }) => now.counts.grass > 0.5 },
      { name: 'forest', done: world => forest(world) > 0.5 },
    ],
  },
  {
    name: 'surtsey',
    chapter: 'comunita#area',
    settings: { distance: 32, absent: ['gull'], fertile: 0.12 },
    prepare: world => aged(world, 14),
    control: 'gull',
    shown: ['fern', 'grass', 'gull'],
    steps: [
      { name: 'gulls', needs: 'gull', done: world => did(world, 'gull') },
      { name: 'colony', done: world => world.nests.size >= 60 },
      {
        name: 'guano',
        done(world, notes) {
          Object.assign(notes, colony(world));
          return since(world, 'gull') >= 8 && notes.inside > 0.2 && notes.inside > 2.5 * notes.outside;
        },
      },
    ],
  },
  {
    name: 'matteo',
    chapter: 'popolazioni#ritardo',
    settings: { arrivals: false },
    prepare(world) {
      world.plantAll({ grass: 0.95 }, 1);
      return world;
    },
    shown: ['goat', 'grass'],
    steps: [
      { name: 'landing', needs: 'goat', done: world => did(world, 'goat') },
      {
        name: 'level',
        done(world, notes) {
          notes.level = mean(world, 6, of('goat'));
          return notes.level > 100 && still(world, 6, of('goat'));
        },
      },
      {
        name: 'harvest',
        needs: 'hunting',
        done(world, notes) {
          notes.taken = mean(world, 8, ({ taken }) => taken);
          notes.hunting = world.hunting;
          return since(world, 'hunting') >= 8 && notes.taken >= 0.24 * notes.level;
        },
      },
      {
        name: 'collapse',
        needs: 'hunting',
        done(world, notes) {
          notes.beyond = world.hunting;
          return world.now.counts.goat < 0.1 * notes.level;
        },
      },
    ],
  },
  {
    name: 'fernandez',
    chapter: 'predazione#levrieri',
    settings: { arrivals: false },
    prepare(world) {
      world.plantAll({ grass: 0.95 }, 1);
      for (let i = 0; i < 30; i++) world.bring('goat');
      return aged(world, 16);
    },
    control: 'dog',
    note: ({ now }) => ({ before: now.counts.goat }),
    shown: ['goat', 'dog', 'grass'],
    steps: [
      {
        name: 'dogs',
        needs: 'dog',
        done: world => did(world, 'dog'),
      },
      {
        name: 'fall',
        done(world, notes) {
          notes.crags = onCrags(world);
          return world.goats.length < notes.before / 4;
        },
      },
      {
        name: 'pursuit',
        done(world, notes) {
          notes.mean = mean(world, 20, of('goat'));
          return since(world, 'dog') >= 28 && world.goats.length > 0 && world.dogs.length > 0;
        },
      },
      {
        name: 'crags',
        needs: 'refuge',
        done: share([({ refuge }) => !refuge, ({ goats, dogs }) => !goats.length && !dogs.length]),
      },
    ],
  },
  {
    name: 'paine',
    chapter: 'predazione#chiave',
    settings: { arrivals: false },
    prepare(world) {
      world.plantAll({ oak: 0.85, grass: 0.1 }, 1);
      world.bring('alga');
      world.bring('mussel');
      for (let i = 0; i < 9; i++) world.bring('star');
      return aged(world, 24);
    },
    control: '-star',
    note: ({ now }) => ({ before: now.onRock }),
    shown: ['mussel', 'alga'],
    also: ['onRock'],
    steps: [
      {
        name: 'stars',
        needs: '-star',
        done: world => did(world, '-star'),
      },
      { name: 'mussels', done: ({ now }) => now.counts.mussel > 0.75 },
      {
        name: 'species',
        done(world, notes) {
          notes.after = world.now.onRock;
          return notes.after <= notes.before / 3;
        },
      },
    ],
  },
  {
    name: 'vedalia',
    chapter: 'predazione#adriatico',
    settings: { distance: 5, absent: SPECIES.filter(name => name !== 'scale') },
    prepare(world) {
      world.plantAll({ oak: 0.72, broom: 0.22 }, 1);
      return world;
    },
    control: 'ladybird',
    shown: ['oak', 'scale', 'ladybird'],
    steps: [
      {
        name: 'scales',
        needs: 'scale',
        done(world, notes) {
          notes.before = mean(world, 3, of('scale'));
          return notes.before > 0.14;
        },
      },
      {
        name: 'ladybirds',
        needs: 'ladybird',
        done(world, notes) {
          notes.after = mean(world, 5, of('scale'));
          return since(world, 'ladybird') >= 8 && notes.after < notes.before / 2;
        },
      },
      {
        name: 'spray',
        needs: 'spray',
        done(world, notes) {
          notes.again = mean(world, 3, of('scale'));
          return since(world, 'spray') >= 3 && notes.again > 0.8 * notes.before;
        },
      },
    ],
  },
  {
    name: 'florida',
    chapter: 'comunita#numero',
    settings: { distance: 5, absent: ['scale', 'ladybird', 'broom', 'gull'] },
    prepare(world) {
      world.plantAll({ oak: 0.95 }, 1);
      return aged(world, 30);
    },
    control: 'spray',
    note: ({ now, insects }) => ({ before: now.insects, list: [...insects] }),
    shown: ['oak'],
    also: ['insects'],
    steps: [
      {
        name: 'tent',
        needs: 'spray',
        done: world => did(world, 'spray'),
      },
      {
        name: 'return',
        done(world, notes) {
          const { insects } = world;
          notes.after = world.now.insects;
          notes.years = since(world, 'spray');
          notes.new = insects.filter((one, i) => one && !notes.list[i]).length;
          return notes.years >= 2 && notes.after >= 0.9 * notes.before;
        },
      },
      {
        name: 'farther',
        needs: 'distance',
        done(world, notes) {
          notes.far = mean(world, 8, ({ insects }) => insects);
          return world.distance >= 60 && since(world, 'distance') >= 16;
        },
      },
    ],
  },
  {
    name: 'savana',
    chapter: 'comunita#assetti',
    settings: { rain: 1.6, distance: 5, absent: ['scale', 'ladybird', 'broom'] },
    prepare(world) {
      world.plantAll({ oak: 0.92, grass: 0.06 }, 1);
      return world;
    },
    control(world) {
      const other = new World({ ...world.settings, seed: world.seed });
      other.plantAll({ grass: 0.92, oak: 0.04 }, 1);
      other.restart();
      return other;
    },
    shown: ['oak', 'grass'],
    steps: [
      {
        name: 'same',
        done(world, notes, control) {
          Object.assign(notes, { here: forest(world), there: forest(control) });
          return world.year >= 40 && notes.here > 0.6 && notes.there < 0.3;
        },
      },
      {
        name: 'drought',
        needs: 'rain',
        done(world, notes) {
          notes.low = world.rain;
          return forest(world) < 0.1;
        },
      },
      {
        name: 'back',
        needs: 'rain',
        done(world, notes) {
          notes.back = world.rain;
          return world.rain >= 1.55 && since(world, 'rain') >= 30 && forest(world) < 0.3;
        },
      },
      {
        name: 'again',
        needs: 'rain',
        done(world, notes) {
          notes.high = world.rain;
          return forest(world) > 0.6;
        },
      },
    ],
  },
];
export const experimentOf = name => EXPERIMENTS.find(one => one.name === name) ?? null;

/** An experiment while it is being made: its island, the control, the step that is waited for, the notebook. */
export class Trial {
  constructor(experiment, seed) {
    const { settings, prepare, note, control } = experiment;
    this.world = prepare(new World({ ...settings, seed }));
    Object.assign(this, { experiment, seed, step: 0, notes: note?.(this.world) ?? {}, reached: [] });
    this.control = typeof control === 'function' ? control(this.world) : null;
  }
  get over() {
    return this.step >= this.experiment.steps.length;
  }
  get waiting() {
    return this.experiment.steps[this.step] ?? null;
  }
  /** To be called before a deed: if it is the one that is put to the test, another island goes on without it. */
  part(what) {
    if (this.experiment.control === what) this.control ??= this.world.twin();
  }
  /** Looks whether the step has been made; it gives its name, or null. */
  judge() {
    const { waiting, world, notes, control } = this;
    if (!waiting?.done(world, notes, control)) return null;
    this.reached.push(world.year);
    this.step++;
    return waiting.name;
  }
}
