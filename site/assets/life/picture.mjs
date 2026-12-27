// Small drawings of figures: still, for the buttons that offer them, and alive, for the atlas and for the museum.
import { svg } from '../common/dom.mjs';
import { centre, extent, outline } from '../figures/life/places.mjs';
import { colours, sharpen } from '../play/canvas.mjs';
import { bent } from '../system/forms.mjs';

const LEAST = 7; // places: a small figure is not enlarged too much

/** The picture of some places, told in the coordinates that turn. */
export function picture(lattice, points) {
  const spots = points.map(point => centre(lattice, ...bent(lattice, point)));
  const [a, b, c, d] = [0, 1]
    .flatMap(k => [Math.min(...spots.map(p => p[k])), Math.max(...spots.map(p => p[k]))])
    .map(v => Math.round(v * 100) / 100);
  const side = Math.max(LEAST, b - a + 1.6, (d - c + 1.6) * 1.2);
  const shape = outline(lattice, 0.92);
  return svg(
    'svg',
    {
      viewBox: [(a + b - side) / 2, (c + d - side / 1.2) / 2, side, side / 1.2].join(' '),
      'aria-hidden': 'true',
    },
    svg('path', { d: spots.map(([x, y]) => `M${x.toFixed(2)} ${y.toFixed(2)}${shape}`).join('') }),
  );
}
/** Draws a board on a small canvas; the colour tells for how long a place has been alive. */
export function paint(canvas, { lattice, wide, high, cells, ages }) {
  const width = canvas.clientWidth;
  if (!width) return;
  const [across, down] = extent(lattice, wide, high);
  const size = width / across;
  sharpen(width, down * size, canvas);
  const colour = colours(canvas);
  const pen = canvas.getContext('2d');
  const shape = new Path2D(outline(lattice, size * 0.96).replace(/^m/, 'M'));
  const tones = ['--young', '--grown', '--ripe'].map(colour);
  cells.forEach((alive, i) => {
    if (!alive) return;
    const [x, y] = centre(lattice, i % wide, Math.floor(i / wide)).map(v => v * size);
    pen.fillStyle = tones[ages[i] < 3 ? 0 : ages[i] < 12 ? 1 : 2];
    pen.translate(x, y);
    pen.fill(shape);
    pen.translate(-x, -y);
  });
}
