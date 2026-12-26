// The world of daisies (Watson and Lovelock, 1983), for the figures of chapter 10.

export const BEST = 22.5; // degrees at which every daisy grows best
const [WHITE, GROUND, BLACK] = [0.75, 0.5, 0.25]; // the share of light that is sent back
const [SUNLIGHT, STEFAN, LOSS, SEEDS] = [917, 5.67e-8, 0.3, 0.001];
const LOCAL = 20; // degrees between a ground that sends back everything and one that sends back nothing

/** The growth of a daisy at its own temperature, from zero to one. */
export const growth = (degrees, best = BEST) => Math.max(0, 1 - 0.003265 * (best - degrees) ** 2);
/** The temperature of the planet, for a light and the share of it that is sent back. */
const planet = (light, back) => ((SUNLIGHT * light * (1 - back)) / STEFAN) ** 0.25 - 273;
/** The light that gives a temperature. */
const lightFor = (degrees, back) => (STEFAN * (degrees + 273) ** 4) / (SUNLIGHT * (1 - back));
export const bare = light => planet(light, GROUND);

const albedo = ([w, b]) => GROUND + (WHITE - GROUND) * w + (BLACK - GROUND) * b;
export const degreesOf = (light, state) => planet(light, albedo(state));
/** One step of the areas of the white daisies, of the dark ones and of the grey ones. */
function step(state, light, { local = LOCAL, best = BEST, cost = 0, by = 0.1 }) {
  const [back, bareGround] = [albedo(state), 1 - state.reduce((a, b) => a + b, 0)];
  const degrees = planet(light, back);
  return [WHITE, BLACK, GROUND].slice(0, state.length).map((own, i) => {
    const pays = i < 2 ? 1 - cost : 1;
    const born = bareGround * growth(degrees + local * (back - own), best) * pays;
    return state[i] + by * (state[i] * (born - LOSS) + SEEDS * bareGround);
  });
}
/** The areas after a long time under a constant light. */
export function settle(light, options = {}, from = [0.01, 0.01]) {
  let state = from;
  for (let i = 0; i < 6000; i++) state = step(state, light, options);
  return state;
}
/** The planet while its star changes slowly: for each light, the temperature and the areas. */
export function sweep(lights, options = {}, from = [0.01, 0.01]) {
  let state = from;
  return lights.map(light => {
    for (let i = 0; i < 1500; i++) state = step(state, light, options);
    return { light, degrees: degreesOf(light, state), state };
  });
}
/** Daisies whose best temperature follows that of the planet, with a given quickness, while the star grows brighter. */
export function follow(quickness, { from = 0.8, to = 1.6, time = 1000 } = {}) {
  let [state, best] = [[0.1, 0.55], BEST];
  const list = [];
  const by = 0.1;
  for (let i = 0; i <= time / by; i++) {
    const light = from + ((to - from) * i * by) / time;
    state = step(state, light, { best, by });
    best += by * quickness * (degreesOf(light, state) - best);
    if (i % 100 === 0) list.push([light, degreesOf(light, state)]);
  }
  return list;
}
/** The bare ground, the temperatures of the two daisies and those of the planet, when both of them live. */
export function both({ white = WHITE, black = BLACK, local = LOCAL } = {}) {
  const half = (local * (white - black)) / 2; // how far each one is from its best temperature
  const ground = LOSS / growth(BEST - half);
  const at = back => BEST - half - local * (back - white);
  const ends = [black, white].map(own => {
    const back = own * (1 - ground) + GROUND * ground;
    return { back, degrees: at(back), light: lightFor(at(back), back) };
  });
  return { half, ground, ends };
}
