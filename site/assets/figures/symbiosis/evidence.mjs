// Three parts of the cell before the same three questions: what an old guest should still carry with it.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [LEFT, WIDE, HIGH, STEP] = [128, 146, 40, 50];
const YES = 'yes';
const ROWS = [
  [it`mitocondrio`, YES, YES, YES],
  [it`cloroplasto`, YES, YES, YES],
  [it`flagello`, '', '', ''],
];

export function figure() {
  const scene = new Sheet(
    it`Una tavola con tre righe e tre colonne: mitocondrio e cloroplasto hanno una doppia parete, geni propri e parenti fra i batteri; il flagello non ha nulla di tutto questo`,
  );
  [it`doppia parete`, it`geni propri`, it`batteri affini`].forEach((name, i) =>
    scene.text([LEFT + i * (WIDE + 6) + WIDE / 2, -14], name),
  );
  const columns = [[], [], []];
  ROWS.forEach(([name, ...answers], row) => {
    scene.text([LEFT - 14, row * STEP + 25], name, 'end');
    answers.forEach((answer, i) =>
      columns[i].push(
        scene.cell(
          [LEFT + i * (WIDE + 6), row * STEP],
          [WIDE, HIGH],
          answer ? it`sì` : it`no`,
          answer ? 'teal' : '',
        ),
      ),
    );
  });
  const steps = [
    it`Un batterio che è entrato avvolto dalla membrana di chi lo ha ingerito conserva due pareti, la propria e quella ricevuta.`,
    it`Un antico organismo possiede geni. Mitocondri e cloroplasti ne hanno, distinti da quelli del nucleo, e la cellula non sa fabbricarne uno senza partire da un altro.`,
    it`Se quei geni sono di un batterio devono somigliare a quelli di qualche batterio vivente. Il confronto, compiuto fra il 1975 e il 1985, indicò i parenti di entrambi. Per il flagello non si è trovato nulla.`,
  ];
  const show = (k, t) =>
    columns.forEach((cells, i) => {
      cells.forEach(cell => cell.fade(i < k ? 1 : i === k ? t : 0));
    });
  return { scene, steps, show };
}
