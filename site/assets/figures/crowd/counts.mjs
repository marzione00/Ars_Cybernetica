// Two counts that ended badly, on a scale in which every step is ten times the one before.
import { it } from '../../common/i18n.mjs';
import { whole } from '../../common/numbers.mjs';
import { measured, plot } from '../engine/plot.mjs';
import { Sheet } from '../engine/sheet.mjs';
import { HENS, REINDEER } from './model.mjs';

/** counts: [year, animals]; stops: how many of them each step has reached. */
function drawing({ label, animals, counts, years, marks, steps, stops, gone = null }) {
  const scene = new Sheet(label);
  const at = plot(
    scene,
    { x: [...years, it`anno`], y: [0, 4, animals] },
    { x: marks.map(v => [v, String(v)]), y: [0, 1, 2, 3, 4].map(v => [v, whole(10 ** v)]) },
  );
  const places = counts.map(([year, number]) => at([year, Math.log10(number)]));
  const parts = measured(scene, places, 'teal');
  // After a fall the number stands beside its ring, where the line does not pass.
  const names = counts.map(([, number], i) => {
    const [x, y] = places[i];
    return i && y > places[i - 1][1] + 40
      ? scene.text([x + 12, y - 4], whole(number), 'start strong')
      : scene.text([x, y - 14], whole(number), 'strong');
  });
  const end = gone && scene.text([at([gone, 0])[0], at([gone, 0])[1] - 14], it`nessuno`, 'strong');
  const show = (k, t) => {
    const [from, to] = [k ? stops[k - 1] : 1, stops[k]];
    const reached = from + (to - from) * t;
    const lengths = places.map((place, i) =>
      i ? Math.hypot(place[0] - places[i - 1][0], place[1] - places[i - 1][1]) : 0,
    );
    const total = lengths.reduce((a, b) => a + b);
    const done = lengths.reduce((sum, one, i) => sum + one * Math.max(0, Math.min(1, reached - i)), 0);
    parts[0].reveal(done / total);
    counts.forEach((_, i) =>
      [parts[i + 1], names[i]].forEach(part => part.fade(i + 1 <= reached + 1e-6 ? 1 : 0)),
    );
    end?.fade(k === stops.length - 1 ? t : 0);
  };
  return { scene, steps, show };
}
const reindeer = () =>
  drawing({
    label: it`Le renne dell’isola di San Matteo: ventinove nel 1944, milletrecentocinquanta nel 1957, seimila nel 1963, quarantadue nel 1966`,
    animals: it`renne`,
    counts: REINDEER,
    years: [1940, 1970],
    marks: [1940, 1945, 1950, 1955, 1960, 1965, 1970],
    stops: [2, 3, 4],
    steps: [
      it`Ventinove renne su un’isola senza lupi, coperta di licheni. In tredici anni diventano 1.350, un terzo in più ogni anno.`,
      it`Nel 1963 sono circa seimila. I licheni, che ricrescono in decenni, sono quasi scomparsi.`,
      it`Tre anni dopo ne restano quarantadue, e fra loro un solo maschio. In mezzo vi era stato un inverno eccezionale.`,
    ],
  });
const hens = () =>
  drawing({
    label: it`I tetraoni di Martha’s Vineyard: cinquanta nel 1908, circa duemila nel 1916, seicento nel 1920, tredici nel 1927, uno nel 1928, nessuno dopo il 1932`,
    animals: it`tetraoni`,
    counts: HENS,
    years: [1905, 1935],
    marks: [1905, 1910, 1915, 1920, 1925, 1930, 1935],
    stops: [2, 3, 5],
    gone: 1932.6,
    steps: [
      it`Cinquanta uccelli, un’isola e una riserva. In otto anni diventano circa duemila.`,
      it`Nel 1916 un incendio attraversa i luoghi di cova. Seguono un inverno durissimo e un arrivo insolito di astori. Nel 1920 sono seicento.`,
      it`Una malattia del pollame colpisce i superstiti. Nel 1927 sono tredici, e due soltanto sono femmine. L’ultimo viene visto nel marzo del 1932.`,
    ],
  });
export const figure = name => (name === 'renne' ? reindeer() : hens());
