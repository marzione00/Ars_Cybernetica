// The numbers quoted in chapter 12, «Predazione e competizione».
import test from 'node:test';
import assert from 'node:assert/strict';
import { MEANS } from '../../site/assets/figures/hunt/adriatic.mjs';
import { STEADY } from '../../site/assets/figures/hunt/clouds.mjs';
import { LOST } from '../../site/assets/figures/hunt/enrichment.mjs';
import {
  AURELIA,
  BORDER,
  CAUDATUM,
  CENTRE,
  FIUME,
  NEEDED,
  TUBE,
  alone,
  dione,
  extremes,
  sharks,
  together,
  tube,
} from '../../site/assets/figures/hunt/model.mjs';
import { top } from '../../site/assets/figures/hunt/nullclines.mjs';
import { TURNS } from '../../site/assets/figures/hunt/orbits.mjs';
import { CASES, courseOf } from '../../site/assets/figures/hunt/outcomes.mjs';
import { COUNTS } from '../../site/assets/figures/hunt/registers.mjs';
import { WITH, WITHOUT, speciesOf } from '../../site/assets/figures/hunt/rock.mjs';
import { RULES, SEEN, weeks } from '../../site/assets/figures/hunt/tray.mjs';
import { near } from '../support/numbers.mjs';
import { quoted, rounded } from '../support/quoted.mjs';

const { frames, means, shown, says } = quoted('12-predazione.md');
const course = (name, params, state = 'C') =>
  frames(name, params).map(({ t, values }) => ({ t, x: values.get(state) }));
/** The value at a time, between the two frames that are nearest to it. */
const at = (list, time) => {
  const k = Math.max(
    1,
    list.findIndex(({ t }) => t >= time - 1e-9),
  );
  const [a, b] = [list[k - 1], list[k]];
  return a.x + ((b.x - a.x) * (time - a.t)) / (b.t - a.t);
};
/** The distance between the peaks of a course, in its last part. */
function turn(list) {
  const peaks = list.filter(({ x }, i) => i && i < list.length - 1 && x > list[i - 1].x && x > list[i + 1].x);
  return (peaks.at(-1).t - peaks[1].t) / (peaks.length - 2);
}

test('i registri di Galatea e di Dione, nella figura, nel banco e nel capitolo 11', () => {
  assert.deepEqual(
    COUNTS.slice(0, 4).map(([, one, two]) => [Math.round(one), Math.round(two)]),
    [10, 45, 154, 303].map(goats => [goats, goats]),
  );
  assert.deepEqual(
    COUNTS.slice(4).map(([, , two]) => Math.round(two)),
    [321, 231, 63, 27],
  );
  const [, goats, dogs] = together(30).at(-1);
  assert.deepEqual([Math.round(goats), Math.round(dogs)], [38, 2]);
  assert.equal(Math.round(alone(30)), 400);
  const herd = course('dione');
  assert.deepEqual(
    [4, 8, 12, 16, 18].map(year => Math.round(at(herd, year))),
    [321, 231, 63, 27, 38],
  );
  says('dà 321 capre, poi 231, 63 e 27, e nel trentesimo anno 38', 'trentotto capre', 'due cani molto magri');
  quoted('11-popolazioni.md').says('10, 45, 154, 303', '321, 231, 63 e 27');
});
test('le regole più semplici: un ciclo di sedici anni e le stesse medie da ogni inizio', () => {
  const herd = course('cani');
  near(turn(herd), 16, 0.6);
  near(TURNS[0] / 20, 16, 0.6);
  near(CENTRE[0], 120, 1e-9);
  near(CENTRE[1], 8, 1e-9);
  // Over whole cycles the means are those of the calculation, whatever the beginning.
  const [goats, dogs] = shown('cani');
  near(goats, 120, 6);
  near(dogs, 8, 0.5);
  says('circa sedici anni', '120 capre e 8 cani');
});
test('il mercato di Fiume e le medie dell’Adriatico', () => {
  assert.equal(FIUME[0][1], 11.9);
  assert.equal(Math.max(...FIUME.map(([, share]) => share)), 36.4);
  assert.deepEqual(MEANS.map(Math.round), [25, 14]);
  near(sharks(0.5), 0.12, 0.003);
  near(sharks(0.1), 0.3, 0.007);
  near(shown('pesca')[0], 0.12, 0.004);
  near(shown('pesca', { f: 0.1 })[0], 0.3, 0.01);
  assert.ok(100 * sharks(0.1) > MEANS[0] && 100 * sharks(0.1) < 36.4);
  says('il 12% del pescato, e con un decimo circa il 30%', 'fra la media degli anni di guerra e il massimo');
});
test('la cima della gobba decide fra la quiete e l’oscillazione', () => {
  assert.equal(Math.round(NEEDED), 115);
  assert.equal(Math.round(BORDER), 331);
  assert.deepEqual([250, 400].map(top), [75, 150]);
  const [goats, dogs] = shown('dione', { K: 250 });
  near(goats, 115, 1);
  assert.ok(dogs > 5 && dogs < 6);
  near(turn(course('dione')), 27, 0.6);
  // A shock is forgotten: half of the goats are taken away and the ring is the same.
  const { least, most } = extremes(400);
  assert.deepEqual([Math.round(least), Math.round(most)], [30, 291]);
  assert.ok(Math.abs(dione(400)([NEEDED, 0])[1]) < 1e-9);
  says('\\approx 331', 'ogni ventisette anni', '115 capre e meno di sei cani');
});
test('l’arricchimento porta il branco sotto una capra', () => {
  const { least, most } = extremes(800);
  assert.ok(least < 1 && least > 0.4 && most > 770 && most < 800);
  assert.equal(LOST, 675);
  assert.ok(extremes(250).most - extremes(250).least < 1);
  says('da quasi ottocento capre a meno di una', 'mezza capra');
});
test('l’inseguimento dura secondo il numero delle arance e la rapidità dei predatori', () => {
  assert.equal(weeks[0].length, 120);
  assert.deepEqual([RULES.reach, RULES.chase, RULES.spent], [2, 3, 0.7]);
  const lasts = params => means('arance', params)[0].mean;
  assert.equal(Math.round(lasts({ n: 10 })), 6);
  assert.equal(Math.round(lasts({ n: 30 })), 21);
  assert.equal(means('arance', { n: 30 })[0].least, 2);
  assert.equal(means('arance')[0].least, 200);
  near(lasts({ h: 8 }), 20, 4);
  // On every orange the two species have died out, on the tray they have not.
  const emptied = Array.from({ length: 120 }, (_, i) =>
    weeks.slice(1, SEEN.at(-1) + 1).some((places, k) => !places[i] && weeks[k][i]),
  );
  assert.ok(emptied.every(Boolean) && weeks[SEEN.at(-1)].includes(2));
  says('in media sei settimane, con trenta ventuno', 'una ventina di settimane', 'erano scomparse dopo due');
});
test('i conteggi di Gause e i quattro esiti della concorrenza', () => {
  assert.equal(CAUDATUM.mixed.at(-1), 9);
  assert.ok(Math.max(...AURELIA.mixed.filter(Boolean)) > 300);
  const [K, L] = TUBE.rooms;
  const [a, b] = TUBE.weights;
  assert.deepEqual([a * L, b * K].map(Math.round), [284, 156]);
  assert.ok(tube([2, 2]).at(-1).x[1] < 30);
  const [aurelia, caudatum] = shown('provette');
  near(aurelia, 433, 1);
  assert.ok(caudatum < 0.01);
  const together = shown('provette', { b: 0.2 });
  assert.ok(together[0] > 200 && together[1] > 70);
  const ends = CASES.map(weights => [
    courseOf(weights, [12, 60])
      .at(-1)
      .map(v => v > 1),
    courseOf(weights, [60, 12])
      .at(-1)
      .map(v => v > 1),
  ]);
  const [first, second, both] = [
    [true, false],
    [false, true],
    [true, true],
  ];
  assert.deepEqual(ends, [
    [first, first],
    [second, second],
    [both, both],
    [second, first],
  ]);
  says('= 284 < 433', '= 156 > 129', 'peso di una *aurelia* a 0,2');
});
test('la stella lascia vivere le alghe soltanto se è moderata', () => {
  const [mussels, algae] = shown('stella', { s: 0 });
  near(mussels, 0.9, 0.001);
  assert.ok(algae < 1e-6);
  near(shown('stella')[0], 0.3, 0.001);
  near(shown('stella')[1], 0.4, 0.001);
  assert.ok(shown('stella', { s: 0.5 })[0] < 0.001);
  assert.deepEqual([speciesOf(WITH.at(-1)), speciesOf(WITHOUT.at(-1))], [12, 5]);
  says('nove decimi della roccia', 'Con un prelievo di 0,3', 'Oltre 0,45');
});
test('le comunità casuali e quelle di prede e predatori', () => {
  const steady = params => means('reti', params)[0].mean;
  assert.ok(steady({ n: 10 }) > 0.95);
  assert.equal(rounded(steady({ n: 20 }), 1), 0.7);
  assert.equal(rounded(steady({ n: 40 }), 2), 0.02);
  assert.equal(rounded(steady({ n: 40, q: 1 }), 2), 1);
  assert.ok(STEADY[0] > 0.9 && STEADY[1] < 0.1 && STEADY[2] === 1);
  near(1 / (1 - 2 / Math.PI), 2.75, 0.005);
  near(1 / (1 + 2 / Math.PI), 0.61, 0.005);
  says('con venti sette su dieci, con quaranta due su cento', '\\approx 2{,}75', '\\approx 0{,}61');
});
test('gli esercizi', () => {
  // Mosses and ferns.
  near((100 - 0.5 * 80) / (1 - 0.3), 86, 0.5);
  near((80 - 0.6 * 100) / (1 - 0.3), 29, 0.5);
  // The window in which the two species of paramecia live together.
  const room = h => 433 * (1 - h / 1.2);
  near(room(0.21), 358, 2);
  near(room(0.41), 284, 2);
  assert.equal(Math.round(129 / 0.36), 358);
  says('compreso fra 284 e 358', 'In tutto sono 114');
});
