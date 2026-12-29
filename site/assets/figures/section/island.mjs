// The section of the island, which every chapter shows: the loops that have already been met, the one of the chapter,
// and what answers to it on the Earth. On the first page the loops light up one after another.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { LOOPS } from './loops.mjs';
import { land } from './land.mjs';

const GLOBE = [122, 74];

/** The ring that marks a loop, with the head of an arrow, because every one of them comes back to where it starts. */
function ringed(scene, { place: [x, y], wide: [a, b] }, colour) {
  const at = share => [x + a * Math.cos(2 * Math.PI * share), y + b * Math.sin(2 * Math.PI * share)];
  const line = scene.wire(
    Array.from({ length: 49 }, (_, i) => at(0.02 + (0.95 * i) / 48)),
    `curve ${colour}`,
  );
  const head = scene.arrow(at(0.955), at(0.985), `arrow ${colour}`);
  return { line, head };
}
function globe(scene) {
  const [x, y] = GLOBE;
  const arc = (squeeze, from, to) =>
    Array.from({ length: 25 }, (_, i) => {
      const angle = Math.PI * (from + ((to - from) * i) / 24);
      return [x + 46 * squeeze * Math.sin(angle), y - 46 * Math.cos(angle)];
    });
  return [
    scene.ring(GLOBE, 46, 'teal'),
    ...[-0.62, 0, 0.62].map(squeeze => scene.wire(arc(squeeze, 0, 1), 'track')),
    ...[-18, 0, 18].map(dy => {
      const half = Math.sqrt(46 ** 2 - dy ** 2);
      return scene.wire(
        [
          [x - half, y + dy],
          [x + half, y + dy],
        ],
        'track',
      );
    }),
  ];
}

/** The figure of a chapter: the island up to that point, its loop, the Earth. */
function chapter(number) {
  const loop = LOOPS[number - 1];
  const scene = new Sheet(
    it`Lo spaccato dell’isola di Themis, con il porto, le terrazze, le serre, il vulcano e ciò che si trova sotto terra; un anello segna ${loop.island}, e un globo ricorda ciò che vi corrisponde sulla Terra: ${loop.earth}`,
  );
  land(scene);
  const known = LOOPS.slice(0, number - 1).map(one => ringed(scene, one, 'faint'));
  const now = ringed(scene, loop, 'amber');
  const earth = globe(scene);
  const [x, y] = loop.place;
  const under = number === LOOPS.length ? -8 : 17;
  const names = [
    scene.text(
      [Math.min(600, Math.max(90, x)), loop.above ? y - loop.wide[1] - 8 : y + loop.wide[1] + under],
      loop.island,
      'strong halo', // the name can lie over the lines of the section
    ),
    scene.text([GLOBE[0], GLOBE[1] + 66], loop.earth, 'strong'),
  ];
  const steps = [loop.here, loop.there];
  const show = (k, t) => {
    known.forEach(one => [one.line, one.head].forEach(part => part.fade(0.6)));
    now.line.reveal(k ? 1 : t);
    now.head.fade(k ? 1 : t > 0.95 ? 1 : 0);
    earth.forEach(part => part.fade(k ? 0.15 + 0.85 * t : 0.15));
    names[1].fade(k ? t : 0);
  };
  return { scene, steps, show, focus: k => (k ? GLOBE[0] : x) };
}

/** The figure of the first page: every chapter adds its loop. */
function whole() {
  const scene = new Sheet(
    it`Lo spaccato dell’isola di Themis; ${LOOPS.length} anelli, uno per capitolo, si accendono uno dopo l’altro sulla macchina, sulle serre, sulle lampade, sull’ufficio di sanità, sullo stagno, sul vulcano`,
  );
  land(scene);
  const rings = LOOPS.map(one => ringed(scene, one, 'faint'));
  const bright = LOOPS.map(one => ringed(scene, one, 'amber'));
  const name = scene.text([122, 26], '', 'strong');
  const answer = scene.text([122, 48], '', 'quiet');
  const steps = LOOPS.map(({ here }, i) => `${i + 1}. ${here}`);
  const show = (k, t) => {
    rings.forEach((one, i) => [one.line, one.head].forEach(part => part.fade(i < k ? 0.6 : 0)));
    bright.forEach((one, i) => {
      one.line.reveal(i === k ? t : 0).fade(i === k ? 1 : 0);
      one.head.fade(i === k && t > 0.95 ? 1 : 0);
    });
    name.write(LOOPS[k].island).fade(t);
    answer.write(LOOPS[k].earth).fade(t);
  };
  return { scene, steps, show };
}

/** isola_5 is the figure of the fifth chapter, isola the one of the first page. */
export const figure = name => {
  const number = Number(name.split('_')[1]);
  return number ? chapter(number) : whole();
};
