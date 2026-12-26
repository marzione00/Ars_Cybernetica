// The loops of the two daisies: which way each of them pushes the temperature, on the two sides of the best one.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

const [WIDE, HIGH] = [150, 44];

export function figure() {
  const scene = new Sheet(
    it`Una tabella di quattro caselle: le margherite scure e quelle bianche, quando fa troppo freddo e quando fa troppo caldo; in due caselle l’effetto riporta indietro la temperatura, nelle altre due la allontana`,
  );
  [it`fa freddo`, it`fa caldo`].forEach((text, i) => scene.text([170 + i * 190 + WIDE / 2, -16], text));
  [it`scure`, it`bianche`].forEach((text, i) => scene.text([150, 28 + i * 76], text, 'end'));
  const WORDS = [
    [it`allontanano`, it`riportano`],
    [it`riportano`, it`allontanano`],
  ];
  const cells = WORDS.map((row, i) =>
    row.map((text, k) => scene.cell([170 + k * 190, i * 76], [WIDE, HIGH], text, i === k ? 'red' : 'blue')),
  );
  const weight = [
    scene.text([170 + WIDE / 2, 190], it`prevalgono le scure`, 'quiet'),
    scene.text([360 + WIDE / 2, 190], it`prevalgono le bianche`, 'quiet'),
  ];
  scene.room([540, 200]);
  const steps = [
    it`Fa freddo e si raffredda ancora. Le scure diminuiscono, e il pianeta perde altro calore. Le bianche diminuiscono anch’esse, e il pianeta ne trattiene di più.`,
    it`Fa caldo e si riscalda ancora. Ora sono le scure a correggere, ritirandosi. Le bianche si ritirano e lasciano entrare altra luce.`,
    it`Ogni varietà, da sola, è stabile da una parte e instabile dall’altra. Insieme si sorvegliano, purché convivano nell’intervallo in cui una ha troppo freddo e l’altra troppo caldo.`,
  ];
  const show = (k, t) => {
    cells.forEach(row => row.forEach((cell, side) => cell.fade(k === 2 ? 1 : side === k ? 1 : 0.75)));
    weight.forEach(one => one.fade(k === 2 ? t : 0));
  };
  return { scene, steps, show };
}
