// Forms of the game of life, for the figures of chapter 4 and for the laboratory. On squares a form is written as in the
// collections of its players: b an empty place, o a living one, $ the end of a row, with the number of times before each.
// On hexagons it is a list of places by their two coordinates, along the rows and along one of the slanting lines; of a
// form with six equal parts only one part is written.
// period: after how many generations it repeats; gone: the places by which it has moved meanwhile; rule: the one it needs,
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
/** The places of a form on squares, as [x, y]. */
function decoded(code) {
  const places = [];
  let [x, y] = [0, 0];
  for (const [, times, mark] of code.matchAll(/(\d*)([bo$])/g)) {
    const many = Number(times || 1);
    if (mark === '$') [x, y] = [0, y + many];
    else {
      if (mark === 'o') for (let i = 0; i < many; i++) places.push([x + i, y]);
      x += many;
    }
  }
  return places;
}
const pairs = text => text.split(' ').map(pair => pair.split(',').map(Number));
/** The places obtained by turning some of them six times around the centre, and by reflecting them if asked. */
function turned(places, mirrored) {
  const all = new Map();
  for (const [q, r] of places) {
    let [a, b] = [q, r];
    for (let i = 0; i < 6; i++) {
      for (const one of mirrored
        ? [
            [a, b],
            [b, a],
          ]
        : [[a, b]])
        all.set(String(one), one);
      [a, b] = [-b, a + b];
    }
  }
  return [...all.values()];
}
/** From the two coordinates of a hexagon to its column and its row, on a board whose odd rows are shifted by a half. */
const column = ([q, r]) => [q + (r - (((r % 2) + 2) % 2)) / 2, r];

/** The places of a form as [column, row], around a point that lies near its middle. */
export function placed(lattice, name) {
  const { code, places, sixth, mirrored } = FORMS[lattice][name];
  const list = code ? decoded(code) : places ? pairs(places) : turned(pairs(sixth), mirrored);
  const middle = k => Math.round((Math.min(...list.map(p => p[k])) + Math.max(...list.map(p => p[k]))) / 2);
  const [a, b] = [middle(0), middle(1)];
  const centred = list.map(([x, y]) => [x - a, y - b]);
  return code ? centred : centred.map(column);
}
/** Puts a form on a board: the point must be on an even row, or the hexagons would not match. */
export function put(board, name, [x, y] = [board.wide >> 1, (board.high >> 2) * 2]) {
  for (const [dx, dy] of placed(board.lattice, name)) board.set(board.at(x + dx, y + dy), true);
  return board;
}
