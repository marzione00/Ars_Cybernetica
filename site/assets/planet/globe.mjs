// The planet as it is seen from space: its star, the sea, the land with what lives on it, the ice that comes down from
// the poles, and the air, thicker when it holds more carbon dioxide.
import { svg } from '../common/dom.mjs';
import { it } from '../common/i18n.mjs';
import { HOT, star } from './model.mjs';

const [X, Y, R] = [250, 150, 104];
const [SUN, BLOW] = [[62, 58], 46]; // the star, and how high the plumes rise at most
// The lands, as centres and half axes.
const LANDS = [
  [206, 118, 44, 26],
  [286, 172, 52, 30],
  [232, 200, 30, 16],
  [300, 96, 28, 14],
];
const VOLCANOES = [
  [194, 112],
  [300, 164],
  [262, 182],
  [306, 92],
];
const FLOWERS = Array.from({ length: 40 }, (_, i) => {
  const [x, y, a, b] = LANDS[i % 4];
  const turn = i * 2.4;
  const far = 0.25 + 0.65 * ((i * 0.618) % 1);
  return [x + a * far * Math.cos(turn), y + b * far * Math.sin(turn)];
});
const land = ([cx, cy, rx, ry]) => svg('ellipse', { cx, cy, rx, ry });
/** A cap of ice: the part of the disc beyond a line, seen a little from above. */
function cap(side, share) {
  const depth = R * share;
  const half = Math.sqrt(R * R - (R - depth) ** 2);
  const edge = Y + side * (R - depth);
  return `M${X - half} ${edge}A${R} ${R} 0 0 ${side < 0 ? 1 : 0} ${X + half} ${edge}Q${X} ${edge - side * depth * 0.35} ${X - half} ${edge}Z`;
}

export class Globe {
  constructor() {
    const rays = Array.from({ length: 12 }, (_, i) => {
      const angle = (Math.PI * i) / 6;
      const at = far => `${SUN[0] + far * Math.cos(angle)} ${SUN[1] + far * Math.sin(angle)}`;
      return `M${at(34)}L${at(44)}`;
    });
    this.sun = svg('circle', { class: 'star', cx: SUN[0], cy: SUN[1], r: 24 });
    this.rays = svg('path', { class: 'rays', d: rays.join('') });
    this.air = svg('circle', { class: 'air', cx: X, cy: Y, r: R + 6 });
    this.sea = svg('circle', { class: 'sea', cx: X, cy: Y, r: R });
    this.lands = svg('g', { class: 'lands' }, LANDS.map(land));
    this.moss = svg('g', { class: 'moss' }, LANDS.map(land));
    this.flowers = FLOWERS.map(([cx, cy]) => svg('circle', { class: 'flower', cx, cy, r: 3 }));
    this.caps = [-1, 1].map(() => svg('path', { class: 'ice' }));
    this.plumes = VOLCANOES.map(() => svg('path', { class: 'plume' }));
    this.heat = svg('circle', { class: 'heat', cx: X, cy: Y, r: R });
    this.node = svg(
      'svg',
      {
        class: 'globe',
        viewBox: '0 0 400 300',
        role: 'img',
        'aria-label': it`Il pianeta visto dallo spazio`,
      },
      this.rays,
      this.sun,
      this.air,
      this.sea,
      this.lands,
      this.moss,
      this.flowers,
      this.caps,
      this.heat,
      VOLCANOES.map(([x, y]) =>
        svg('path', { class: 'cone', d: `M${x - 9} ${y + 7}L${x} ${y - 6}L${x + 9} ${y + 7}Z` }),
      ),
      this.plumes,
    );
  }
  /** Draws a moment of the story. */
  show({ time, warmth, carbon, white, flowers, moss }, volcanoes) {
    const light = star(time);
    this.sun.setAttribute('r', (24 * light).toFixed(1));
    this.rays.style.opacity = Math.min(1, light ** 2).toFixed(2);
    const doublings = Math.max(0, Math.log2(carbon) + 4);
    this.air.style.strokeWidth = `${(1 + 1.3 * doublings).toFixed(1)}px`;
    this.air.setAttribute('r', (R + 1 + 0.65 * doublings).toFixed(1));
    this.moss.style.opacity = moss ? 1 : 0;
    // Pale daisies where it is warm, dark ones where it is cold, as in chapter 11.
    const pale = 0.5 + 0.5 * Math.tanh((warmth - 22) / 8);
    this.flowers.forEach((one, i) => {
      one.setAttribute('class', (i * 0.618) % 1 < pale ? 'flower pale' : 'flower dark');
      one.style.opacity = flowers ? 1 : 0;
    });
    const share = white > 0.97 ? 1 : Math.min(0.95, white * 1.1);
    this.caps.forEach((one, i) => one.setAttribute('d', share > 0.01 ? cap(i ? 1 : -1, share) : 'M0 0'));
    this.heat.style.opacity = Math.max(0, Math.min(0.75, (warmth - 35) / (HOT - 20))).toFixed(2);
    this.plumes.forEach((one, i) => {
      const [x, y] = VOLCANOES[i];
      const high = BLOW * Math.min(1, volcanoes / 4);
      one.setAttribute(
        'd',
        `M${x} ${y - 6}c${-high * 0.3} ${-high * 0.35} ${high * 0.35} ${-high * 0.6} 0 ${-high}`,
      );
    });
  }
}
