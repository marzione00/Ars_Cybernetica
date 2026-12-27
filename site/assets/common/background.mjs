// The background of the pages: a honeycomb crossed by waves of activity, on a canvas that stays still behind the text.
// From SistemiLab, © 2026 Marzio De Corato and Danilo Bruschi, CC BY-NC-SA 4.0 (sl/js/sfondo.js in
// https://github.com/marzione00/Archittetura_PUB_), written again with the colours of this site and with a mycelium that
// grows on the honeycomb. The page says to which part of the book it belongs in the attribute data-part of this script.
// Only on wide screens. Where less motion is preferred, and during the automatic tests, a single frame is drawn.
import { Mycelium, chance } from './mycelium.mjs';

const WIDE = 900; // pixels: the same measure is in page.css
const EVERY = 3.4; // seconds between two waves
const PAUSE = 40; // milliseconds between two frames, at least
const SIDE = 30; // of a hexagon
const DEEP = SIDE * Math.sqrt(3); // from a side of a hexagon to the opposite one
const BEGINS = 7.3; // the second of the first frame, in which three waves are already on their way
const LONG = 1000; // seconds: the mycelium of a still frame has grown whole
const [MINT, AMBER] = ['108 245 166', '242 182 72'];
const ink = (colour, strength) => `rgb(${colour} / ${Math.max(0, Math.min(1, strength)).toFixed(3)})`;

const wide = matchMedia(`(min-width: ${WIDE}px)`);
const quiet = matchMedia('(prefers-reduced-motion: reduce)');
const still = () => navigator.webdriver || quiet.matches;
const part = Number(document.querySelector('script[data-part]').dataset.part);

const canvas = document.createElement('canvas');
canvas.id = 'background';
const veil = document.createElement('div');
veil.id = 'veil';
for (const one of [canvas, veil]) one.setAttribute('aria-hidden', 'true');
const pen = canvas.getContext('2d');
const mycelium = new Mycelium(part, DEEP);
let [width, height, cells] = [0, 0, []];
let [seconds, last, frame, waiting] = [BEGINS, 0, 0, 0];

/** One hexagon in thirteen, always the same ones, is a node. */
function isNode(column, row) {
  let x = (column * 73856093) ^ (row * 19349663);
  x = (x ^ (x >>> 13)) * 1274126177;
  return ((x ^ (x >>> 16)) >>> 0) % 13 === 0;
}
function hexagon(x, y, side) {
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i;
    pen[i ? 'lineTo' : 'moveTo'](x + Math.cos(angle) * side, y + Math.sin(angle) * side);
  }
  pen.closePath();
}
/** Three waves at most: each begins at a point, widens by 150 pixels a second and grows faint. */
function waves() {
  const now = Math.floor(seconds / EVERY);
  return [now - 2, now - 1, now].map(k => {
    const random = chance(k + 500);
    return {
      x: random() * width,
      y: random() * height,
      age: seconds - k * EVERY,
      colour: k % 3 ? MINT : AMBER,
    };
  });
}
/** How bright a hexagon is, and of which colour: those of the strongest wave that reaches it. */
function light({ x, y }, all) {
  let best = { strength: 0, colour: MINT };
  for (const wave of all) {
    if (wave.age < 0) continue;
    const far = (Math.hypot(x - wave.x, y - wave.y) - wave.age * 150) / 34;
    const strength = Math.exp(-(far ** 2)) * Math.exp(-wave.age / 3.2);
    if (strength > best.strength) best = { strength, colour: wave.colour };
  }
  return best;
}
/** The hexagons that no wave has reached: a single path for their outlines, another for their nodes. */
function rest(list) {
  pen.lineWidth = 1;
  pen.beginPath();
  for (const { x, y } of list) hexagon(x, y, SIDE - 2);
  pen.strokeStyle = ink(MINT, 0.06);
  pen.stroke();
  const nodes = list.filter(({ node }) => node);
  pen.beginPath();
  for (const { x, y } of nodes) hexagon(x, y, SIDE * 0.42);
  pen.strokeStyle = ink(MINT, 0.2);
  pen.stroke();
  pen.fillStyle = ink(MINT, 0.1);
  for (const { x, y } of nodes) pen.fillRect(x - 2, y - 2, 4, 4);
}
function glow({ x, y, node }, { strength, colour }) {
  const bright = strength > 0.03;
  const hue = bright ? colour : MINT;
  pen.beginPath();
  hexagon(x, y, SIDE - 2);
  if (bright) {
    pen.fillStyle = ink(colour, strength * 0.2);
    pen.fill();
  }
  pen.strokeStyle = ink(hue, 0.06 + strength * 0.55);
  pen.stroke();
  if (!node) return;
  pen.beginPath();
  hexagon(x, y, SIDE * 0.42);
  pen.strokeStyle = ink(hue, 0.2 + strength * 0.7);
  pen.stroke();
  pen.fillStyle = ink(hue, 0.1 + strength * 0.5);
  pen.fillRect(x - 2, y - 2, 4, 4);
}
function draw() {
  pen.clearRect(0, 0, width, height);
  const all = waves();
  const lights = cells.map(cell => [cell, light(cell, all)]);
  const reached = lights.filter(([, { strength }]) => strength > 0.004);
  rest(lights.filter(([, { strength }]) => strength <= 0.004).map(([cell]) => cell));
  for (const [cell, one] of reached) glow(cell, one);
  mycelium.draw(pen, still() ? LONG : seconds - BEGINS, {
    thread: ink(MINT, 0.13 + 0.03 * part),
    exchange: ink(AMBER, 0.55),
  });
}
/** The canvas takes the size of the window, and is covered with hexagons. */
function measure() {
  const sharp = Math.min(1.5, devicePixelRatio || 1);
  [width, height] = [innerWidth, innerHeight];
  canvas.width = Math.round(width * sharp);
  canvas.height = Math.round(height * sharp);
  pen.setTransform(sharp, 0, 0, sharp, 0, 0);
  cells = [];
  for (let column = -1; column * SIDE * 1.5 < width + SIDE; column++)
    for (let row = -1; row * DEEP < height + DEEP; row++)
      cells.push({
        x: column * SIDE * 1.5,
        y: row * DEEP + (column & 1 ? DEEP / 2 : 0),
        node: isNode(column + 50, row + 50),
      });
  mycelium.sow(width, height);
  draw();
}

function advance(now) {
  frame = requestAnimationFrame(advance);
  if (now - last < PAUSE) return;
  seconds += Math.min(0.1, (now - last) / 1000);
  last = now;
  draw();
}
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}
function start() {
  if (frame || !wide.matches || document.hidden || still()) return;
  last = performance.now();
  frame = requestAnimationFrame(advance);
}
/** The window has become wide or narrow. */
function settle() {
  stop();
  if (!wide.matches) return;
  if (!canvas.isConnected) document.body.prepend(canvas, veil);
  measure();
  start();
}
wide.addEventListener('change', settle);
quiet.addEventListener('change', settle);
document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
addEventListener('resize', () => {
  clearTimeout(waiting);
  waiting = setTimeout(() => wide.matches && measure(), 120);
});
settle();
