// The two loops of an ultrastable apparatus: the quick one between the units, the slow one that changes the first.
import { it } from '../../common/i18n.mjs';
import { Sheet } from '../engine/sheet.mjs';

export function figure() {
  const scene = new Sheet(
    it`Due anelli: nel primo i livelli delle vasche e i collegamenti agiscono gli uni sugli altri; nel secondo un livello che supera il limite fa scattare il selettore, che cambia i collegamenti`,
  );
  const levels = scene.cell([0, 60], [190, 60], it`livelli delle vasche`, 'blue');
  const pipes = scene.cell([370, 60], [190, 60], it`collegamenti`, 'blue');
  const limit = scene.cell([0, 220], [190, 60], it`limite superato?`, 'amber');
  const pick = scene.cell([370, 220], [190, 60], it`selettore`, 'amber');
  const quick = [
    scene.arrow([196, 76], [364, 76], 'arrow blue'),
    scene.arrow([364, 104], [196, 104], 'arrow blue'),
  ];
  const slow = [
    scene.arrow([95, 126], [95, 214], 'arrow amber'),
    scene.arrow([196, 250], [364, 250], 'arrow amber'),
    scene.arrow([465, 214], [465, 126], 'arrow amber'),
  ];
  scene.text([280, 40], it`minuti`, 'quiet');
  const rare = scene.text([280, 240], it`soltanto se sì`, 'quiet');
  const steps = [
    it`I livelli agiscono l’uno sull’altro attraverso i collegamenti. È un anello rapido, e può essere stabile oppure no.`,
    it`Un secondo anello osserva una cosa sola, se un livello abbia superato il limite. Finché ciò non accade rimane inerte.`,
    it`Quando accade il selettore passa alla posizione seguente, e i collegamenti di quella vasca vengono sostituiti da altri, scelti a caso. L’anello rapido riparte con regole diverse.`,
    it`Se le nuove regole sono instabili il limite viene superato di nuovo. Il secondo anello si arresta quando il primo è diventato stabile, e non occorre che sappia per quale ragione.`,
  ];
  const show = (k, t) => {
    for (const one of [levels, pipes, ...quick]) one.fade(k === 0 ? 1 : k === 3 ? 1 : 0.45);
    for (const one of [limit, slow[0]]) one.fade(k === 0 ? 0 : k === 1 ? t : 1);
    for (const one of [pick, slow[1], slow[2], rare])
      one.fade(k < 2 ? 0 : k === 2 ? t : k === 3 ? 1 - 0.6 * t : 1);
  };
  return { scene, steps, show };
}
