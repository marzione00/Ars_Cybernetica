// Where the places of a board of the game of life stand on a drawing, and what shape they have. The unit is the distance
// between two neighbours of the same row.

const DEEP = Math.sqrt(3) / 2; // from a row of hexagons to the next
const CORNER = 1 / Math.sqrt(3); // from the centre of a hexagon to its corners

/** The centre of a place: on hexagons every second row is moved by half a place. */
export const centre = (lattice, x, y) =>
  lattice === 'hexagon' ? [x + 0.5 + Math.abs(y % 2) / 2, CORNER + y * DEEP] : [x + 0.5, y + 0.5];
/** The room that a board takes. */
export const extent = (lattice, wide, high) =>
  lattice === 'hexagon' ? [wide + 0.5, 2 * CORNER + (high - 1) * DEEP] : [wide, high];
/** The corners of a place around its centre, clockwise from the top. */
export const corners = lattice =>
  lattice === 'hexagon'
    ? Array.from({ length: 6 }, (_, i) => [
        CORNER * Math.sin((Math.PI * i) / 3),
        -CORNER * Math.cos((Math.PI * i) / 3),
      ])
    : [
        [-0.5, -0.5],
        [0.5, -0.5],
        [0.5, 0.5],
        [-0.5, 0.5],
      ];
/** The outline of a place as a path that starts from its centre. */
export function outline(lattice, size) {
  const points = corners(lattice).map(point => point.map(v => Math.round(v * size * 100) / 100));
  const steps = points.map(([x, y], i) => {
    const [a, b] = points[i - 1] ?? [0, 0];
    return [x - a, y - b].map(v => Number(v.toFixed(2))).join(' ');
  });
  return `m${steps[0]}l${steps.slice(1).join('l')}z`;
}
