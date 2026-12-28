// Forms of the game of life, for the figures of chapter 4 and for the laboratory. On squares a form is written as in the
// collections of its players: b an empty place, o a living one, $ the end of a row, with the number of times before each.
// On hexagons it is a list of places by their two coordinates, along the rows and along one of the slanting lines; of a
// form with six equal parts only one part is written.
// period: after how many generations it repeats; late: how many pass before it begins to; gone: the places by which it has moved meanwhile; rule: the one it needs,
// if it is not that of its board; copies: after how many generations there are two of it.

export const FORMS = {
  square: {
    block: { code: '2o$2o', period: 1 },
    beehive: { code: 'b2o$o2bo$b2o', period: 1 },
    boat: { code: '2o$obo$bo', period: 1 },
    ship: { code: '2o$obo$b2o', period: 1 },
    tub: { code: 'bo$obo$bo', period: 1 },
    loaf: { code: 'b2o$o2bo$bobo$2bo', period: 1 },
    pond: { code: 'b2o$o2bo$o2bo$b2o', period: 1 },
    hook: { code: '2o$obo$2bo$2b2o', period: 1 },
    blinker: { code: '3o', period: 2 },
    toad: { code: 'b3o$3o', period: 2 },
    pulsar: {
      code: '2b3o3b3o2$o4bobo4bo$o4bobo4bo$o4bobo4bo$2b3o3b3o2$2b3o3b3o$o4bobo4bo$o4bobo4bo$o4bobo4bo2$2b3o3b3o',
      period: 3,
    },
    decathlon: { code: '10o', period: 15, late: 9 },
    glider: { code: 'bo$2bo$3o', period: 4, gone: [1, 1] },
    spaceship: { code: 'bo2bo$o$o3bo$4o', period: 4, gone: [-2, 0] },
    pentomino: { code: 'b2o$2o$bo' },
    acorn: { code: 'bo$3bo$2o2b3o' },
    replicator: { code: '2b3o$bo2bo$o3bo$o2bo$3o', copies: 12, rule: { birth: [3, 6], stay: [2, 3] } },
    gun: {
      code: '24bo$22bobo$12b2o6b2o12b2o$11bo3bo4b2o12b2o$2o8bo5bo3b2o$2o8bo3bob2o4bobo$10bo5bo7bo$11bo3bo$12b2o',
      period: 30,
    },
  },
  hexagon: {
    pair: { places: '0,0 1,0', period: 2 },
    triangle: { places: '0,1 1,2 2,0', period: 2 },
    clover: { places: '0,0 2,0 0,2', period: 2 },
    top: { places: '0,0 0,3 1,1', period: 4 },
    ring: { places: '1,0 0,1 -1,1 -1,0 0,-1 1,-1', period: 3 },
    glider: { places: '5,0 3,1 6,1 1,2 2,3 5,3 3,4 0,5 4,5 1,6', period: 5, gone: [1, -1] },
    rose: { sixth: '1,2 2,1', period: 15 },
    crown: { sixth: '1,0 5,2 6,0 3,3', period: 12 },
    snowflake: { sixth: '1,1 1,3 1,4 2,0 3,0 3,1 3,2 4,0 4,1 5,0', mirrored: true },
  },
};
const LONGEST = 9999; // of a number in a written form
const MOST = 20000; // places in a written form
/** The places of a written form, as [x, y]; none if it is not written as it should, or is out of all proportion. */
export function read(code) {
  if (!/^[\dbo$]*$/.test(code)) return [];
  const places = [];
  let [x, y] = [0, 0];
  for (const [, times, mark] of code.matchAll(/(\d*)([bo$])/g)) {
    const many = Number(times || 1);
    if (many > LONGEST || places.length + many > MOST) return [];
    if (mark === '$') [x, y] = [0, y + many];
    else {
      if (mark === 'o') for (let i = 0; i < many; i++) places.push([x + i, y]);
      x += many;
    }
  }
  return places;
}
/** Writes some places in the same way, from the first row and the first column that they touch. */
export function written(places) {
  const [left, top] = [0, 1].map(k => Math.min(...places.map(point => point[k])));
  const list = places.map(([x, y]) => [x - left, y - top]).sort(([a, b], [c, d]) => b - d || a - c);
  let [code, column, row] = ['', 0, 0];
  const put = (many, mark) => (many ? (many > 1 ? many : '') + mark : '');
  for (let i = 0; i < list.length;) {
    const [x, y] = list[i];
    let long = 1;
    while (list[i + long]?.[1] === y && list[i + long][0] === x + long) long++;
    if (y > row) [code, column, row] = [code + put(y - row, '$'), 0, y];
    code += put(x - column, 'b') + put(long, 'o');
    [column, i] = [x + long, i + long];
  }
  return code;
}

// ---- Turning. On hexagons a place is told by two coordinates, along the rows and along one of the slanting lines: in
// these a turn is a sum. On a board the odd rows are shifted by a half, and a place is told by its column and its row.
const odd = y => Math.abs(y % 2);
/** From a column and a row to the coordinates that turn well, and back. */
export const straight = (lattice, [x, y]) => (lattice === 'hexagon' ? [x - (y - odd(y)) / 2, y] : [x, y]);
export const bent = (lattice, [q, r]) => (lattice === 'hexagon' ? [q + (r - odd(r)) / 2, r] : [q, r]);
/** A sixth of a turn, or a quarter. */
export const turned = (lattice, [a, b]) => (lattice === 'hexagon' ? [-b, a + b] : [-b, a]);
export const mirrored = ([a, b]) => [b, a];

const pairs = text => text.split(' ').map(pair => pair.split(',').map(Number));
/** The places obtained by turning some of them six times around the centre, and by reflecting them if asked. */
function round(places, reflected) {
  const all = new Map();
  for (const point of places) {
    let now = point;
    for (let i = 0; i < 6; i++) {
      for (const one of reflected ? [now, mirrored(now)] : [now]) all.set(String(one), one);
      now = turned('hexagon', now);
    }
  }
  return [...all.values()];
}
/** Some places moved so that their middle is at the origin. */
export function centred(places) {
  const [a, b] = [0, 1].map(k => {
    const list = places.map(point => point[k]);
    return Math.round((Math.min(...list) + Math.max(...list)) / 2);
  });
  return places.map(([x, y]) => [x - a, y - b]);
}
/** How many steps there are between two places, in the coordinates that turn. */
export const steps = (lattice, [a, b], [c, d] = [0, 0]) => {
  const [x, y] = [a - c, b - d];
  const [wide, high] = [Math.abs(x), Math.abs(y)];
  return lattice === 'hexagon' ? (wide + high + Math.abs(x + y)) / 2 : Math.max(wide, high);
};
/** The places within so many steps of the middle; and those exactly so far from it. */
export function disc(far, lattice = 'hexagon') {
  const line = Array.from({ length: 2 * far + 1 }, (_, i) => i - far);
  return line.flatMap(b => line.map(a => [a, b])).filter(point => steps(lattice, point) <= far);
}
export const ring = (far, lattice = 'hexagon') =>
  disc(far, lattice).filter(point => steps(lattice, point) === far);
/** The places of a form around its middle, in the coordinates that turn. */
export function shape(lattice, name) {
  const { code, places, sixth, mirrored: reflected } = FORMS[lattice][name];
  return centred(code ? read(code) : places ? pairs(places) : round(pairs(sixth), reflected));
}
/** The places of a form as [column, row], around a point of an even row that lies near its middle. */
export const placed = (lattice, name) => shape(lattice, name).map(point => bent(lattice, point));
/** The places of a board covered by some points in the coordinates that turn, around one of its places. Those that
 *  cannot live, or lie outside an island, are left out. */
export function covered(board, points, place) {
  const { lattice, wide, high, open } = board;
  const [a, b] = straight(lattice, [place % wide, Math.floor(place / wide)]);
  return points.flatMap(([q, r]) => {
    const [x, y] = bent(lattice, [a + q, b + r]);
    if (open && (x < 0 || y < 0 || x >= wide || y >= high)) return [];
    const at = board.at(x, y);
    return board.holds(at) ? [at] : [];
  });
}
/** Puts a form on a board, around a point. */
export function put(board, name, [x, y] = [board.wide >> 1, (board.high >> 2) * 2]) {
  for (const place of covered(board, shape(board.lattice, name), board.at(x, y))) board.set(place, true);
  return board;
}
