// What is heard in a match: few low notes of one scale. Every species has its note, every action a way of playing it, and
// the moments that count have a figure of their own.

/** The notes of a scale without half tones, from the lowest, in hertz. */
const SCALE = [110, 130.81, 146.83, 164.81, 196, 220, 261.63, 293.66, 329.63, 392, 440];
/** The degree of the scale that belongs to each species. */
const VOICES = [5, 7, 2, 3, 6, 9];
const chord = (sound, degrees, { apart = 0.12, ...shape }) =>
  degrees.forEach((degree, i) => sound.note({ pitch: SCALE[degree], after: i * apart, ...shape }));

const ACTIONS = {
  rest: (sound, pitch) => sound.note({ pitch, bends: 0.75, lasts: 1.1, loud: 0.14, rises: 0.08 }),
  adapt: (sound, pitch) => sound.note({ pitch, bends: 1.19, lasts: 0.8, loud: 0.14 }),
  join(sound, pitch, other) {
    sound.note({ pitch, lasts: 1.8, loud: 0.15, rises: 0.1 });
    sound.note({ pitch: SCALE[VOICES[other]], after: 0.18, lasts: 1.8, loud: 0.15, rises: 0.1 });
  },
  till: sound => sound.rustle({ from: 160, to: 420, lasts: 0.9, loud: 0.3, rises: 0.1 }),
  contend(sound, pitch) {
    sound.note({ pitch, wave: 'triangle', lasts: 0.3, loud: 0.18 });
    sound.note({ pitch: pitch / 2, wave: 'triangle', after: 0.13, lasts: 0.5, loud: 0.2 });
  },
  spread: (sound, pitch) =>
    [1, 1.5].forEach((by, i) =>
      sound.note({ pitch: pitch * by, after: 0.09 * i + 0.4, lasts: 0.6, loud: 0.13 }),
    ),
};
const SIGNS = {
  gas: sound => sound.rustle({ from: 70, to: 260, lasts: 2, loud: 0.7, rises: 0.15 }),
  ash: sound => sound.rustle({ from: 400, to: 60, lasts: 2.4, loud: 0.6, rises: 0.2 }),
  upwelling: sound => sound.note({ pitch: 55, bends: 1.5, lasts: 1.8, loud: 0.3, rises: 0.3 }),
  lava: sound => sound.rustle({ from: 50, to: 190, lasts: 2.6, loud: 0.85, rises: 0.1 }),
  impact(sound) {
    sound.note({ pitch: 440, bends: 0.12, lasts: 0.5, loud: 0.2 });
    sound.rustle({ from: 900, to: 40, after: 0.36, lasts: 3, loud: 1 });
  },
  tide: sound => sound.rustle({ from: 300, to: 900, lasts: 1.8, loud: 0.25, rises: 0.6 }),
};
const MOMENTS = {
  iron: sound => chord(sound, [0, 2, 5, 7], { lasts: 2.2, loud: 0.13, rises: 0.05 }),
  air: sound => chord(sound, [5, 7, 8, 10], { lasts: 2.4, loud: 0.12, rises: 0.05 }),
  ice: sound => chord(sound, [10, 9, 6, 4], { apart: 0.2, lasts: 2, loud: 0.09 }),
  thaw: sound => chord(sound, [4, 6, 7, 9], { lasts: 2, loud: 0.11, rises: 0.05 }),
  cold: sound => chord(sound, [10, 9, 6], { lasts: 1.8, loud: 0.09 }),
  hot: sound => chord(sound, [0, 1, 0], { apart: 0.22, lasts: 1.2, loud: 0.2, wave: 'triangle' }),
  gone: sound => chord(sound, [3, 1, 0], { apart: 0.3, lasts: 1.6, loud: 0.17 }),
};
/** An action booked, or a mutation taken. */
export const booked = (sound, species) =>
  sound.note({ pitch: SCALE[VOICES[species]] * 2, lasts: 0.16, loud: 0.06 });
export const evolved = (sound, species) =>
  [1, 1.5, 2].forEach((by, i) =>
    sound.note({ pitch: SCALE[VOICES[species]] * by, after: i * 0.1, lasts: 0.9, loud: 0.1 }),
  );
export const done = (sound, species, action, to) => ACTIONS[action](sound, SCALE[VOICES[species]], to);
export const breath = (sound, sign) => {
  sound.rustle({ from: 220, to: 900, lasts: 1.6, loud: 0.12, rises: 0.7 });
  SIGNS[sign]?.(sound);
};
export const moment = (sound, kind) => MOMENTS[kind](sound);
/** The end, with as many notes as the seals that have been won. */
export const ending = (sound, seals) =>
  chord(sound, seals ? [0, 5, 7, 8, 10].slice(0, 2 + seals) : [3, 1, 0], {
    ...{ apart: 0.25, lasts: 3.5, loud: 0.14, rises: 0.08 },
  });
