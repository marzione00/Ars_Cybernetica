// The five hypotheses that Kirchner distinguished under one name, from the most modest to the boldest.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const RUNGS = [
  [
    it`influente`,
    it`La vita modifica alcune proprietà dell’ambiente. L’ossigeno dell’aria è sufficiente a confermarlo.`,
  ],
  [
    it`coevolutiva`,
    it`La vita e l’ambiente si modificano a vicenda. Nulla viene detto sull’esito, che può essere favorevole oppure no.`,
  ],
  [
    it`omeostatica`,
    it`Le modificazioni reciproche rendono l’ambiente più stabile. È la prima affermazione che possa risultare falsa.`,
  ],
  [
    it`teleologica`,
    it`L’ambiente è mantenuto dalla vita allo scopo di conservarsi. Occorre indicare che cosa rappresenti lo scopo, e dove.`,
  ],
  [
    it`ottimizzante`,
    it`L’ambiente è il migliore possibile per gli organismi che lo abitano. Basta una condizione migliorabile per respingerla.`,
  ],
];
const [WIDE, HIGH] = [148, 38];

export function figure() {
  const scene = new Sheet(
    it`Cinque gradini che salgono da sinistra a destra, uno per ciascuna versione dell’ipotesi: influente, coevolutiva, omeostatica, teleologica, ottimizzante`,
  );
  const rungs = RUNGS.map(([name], i) => scene.cell([i * 108, (4 - i) * 46], [WIDE, HIGH], name));
  scene.arrow([0, 266], [560, 266], 'arrow');
  scene.text([560, 290], it`quanto l’ipotesi afferma, e quanto può essere smentita`, 'end quiet');
  const steps = RUNGS.map(([, told]) => told);
  const HUES = ['blue', 'blue', 'amber', 'red', 'red'];
  const show = k =>
    rungs.forEach((rung, i) => rung.colour(i <= k ? HUES[i] : '').fade(i <= k || k === 0 ? 1 : 0.5));
  return { scene, steps, show };
}
