// The time of the island: a season after the other, for the island and for the one that serves as a control; what the reader
// does; the steps of the experiment, if there is one.
import { Trial, experimentOf } from './experiments.mjs';
import { STEPS } from './plants.mjs';
import { World } from './world.mjs';

const SHARED = ['rain', 'distance']; // what is always the same on both islands

export class Course {
  /** An island on which nothing is asked. */
  free({ size, seed }) {
    Object.assign(this, { trial: null, world: new World({ size, seed }), control: null });
  }
  /** One of the experiments. */
  experiment(name, seed) {
    this.trial = new Trial(experimentOf(name), seed);
    const { world, control } = this.trial;
    Object.assign(this, { world, control });
  }
  /** Leaves an island as it is now, to be compared with. */
  part() {
    this.control = this.world.twin();
  }
  /** What the reader does; the control goes its own way before it. what: the name of the deed; does(): the deed itself. */
  deed(what, does) {
    const { trial, world } = this;
    trial?.part(what);
    if (trial) this.control = trial.control;
    const done = does(world);
    if (done === false) return false;
    world.deed(what);
    return true;
  }
  /** Looks whether a step of the experiment has been made; it gives its name, or null. */
  judge() {
    return this.trial?.judge() ?? null;
  }
  /** One of the settings changes. */
  set(name, value) {
    this.deed(name, world => {
      world[name] = value;
    });
    if (this.control && SHARED.includes(name)) this.control[name] = value;
  }
  /** A season. It gives the name of the step that has been made, or null, and where the animals were. */
  season() {
    const { world, control } = this;
    const from = new Map([...world.goats, ...world.dogs].map(one => [one, one.k]));
    world.step();
    control?.step();
    return { from, made: world.season === 0 ? this.judge() : null };
  }
  /** Many years at once, until a step is made. */
  leap(years) {
    for (let i = 0; i < years * STEPS; i++) {
      const { made } = this.season();
      if (made) return made;
    }
    return null;
  }
}
