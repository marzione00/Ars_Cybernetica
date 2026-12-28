// The page of «Coabitanti»: the island, which fills the window, and under it the rules and the question of the game.
import { both } from '../../site/assets/common/i18n.mjs';
import { SPECIES } from '../../site/assets/game/rules.mjs';
import { GAS_NAMES, GROUND_NAMES, PEOPLE } from '../../site/assets/game/words.mjs';
import { scenePage, sections } from './unit.mjs';

const cite = text => text.replace(/\*([^*]+)\*/g, '<cite>$1</cite>');
/** The six species, as the rules of the game describe them. */
const table = () => {
  const heads = [
    ['Specie', 'Species'],
    ['prende', 'takes'],
    ['lascia', 'leaves'],
    ['il suo terreno', 'its ground'],
    ['effetto', 'effect'],
  ];
  const rows = SPECIES.map(({ eats, gives, ground }, species) => {
    const { name, effect } = PEOPLE[species];
    const cells = [GAS_NAMES[eats], GAS_NAMES[gives], GROUND_NAMES[ground].toLowerCase(), effect];
    return `<tr><th scope="row">${name}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`;
  });
  return `
      <div class="wide" tabindex="0"><table>
        <thead><tr>${heads.map(head => `<th scope="col">${both(...head)}</th>`).join('')}</tr></thead>
        <tbody>${rows.join('')}</tbody>
      </table></div>`;
};

export const cohabitantsPage = () =>
  scenePage({
    name: 'game',
    styles: [],
    description: both(
      'Un gioco in rilievo di sei specie che si contendono un’isola e ne condividono l’aria: se il clima si guasta perdono tutti.',
      'A game in relief of six species that contend for an island and share its air: if the climate is ruined everybody loses.',
    ),
    lead: both(
      'Sei specie abitano i trentasei territori di un’isola, e ciascuna si nutre di ciò che un’altra abbandona. Vince chi in dodici turni raccoglie più punti, purché alla fine l’isola sia ancora abitabile. Se gela o si scalda troppo perdono tutti.',
      'Six species live on the thirty-six territories of an island, and each feeds on what another leaves behind. Whoever collects most points in twelve turns wins, provided that at the end the island is still habitable. If it freezes or grows too hot everybody loses.',
    ),
    text: of =>
      sections([
        [
          both('Come si gioca', 'How to play'),
          [
            both(
              'La partita guidata, che si trova nel pannello «Partita», spiega le regole mentre si gioca. Ogni specie può essere governata da una persona o dal calcolo, e le persone si alternano allo stesso schermo. Un giocatore egoista sceglie ciò che gli dà più colonie alla fine del turno. Uno prudente considera anche quanto la temperatura si allontana dai venti gradi.',
              'The guided match, which is in the panel “Match”, explains the rules while one plays. Every species can be governed by a person or by the calculation, and people take turns at the same screen. A selfish player chooses what gives it most colonies at the end of the turn. A prudent one also considers how far the temperature moves from twenty degrees.',
            ),
            both(
              'Il turno ha tre tempi. Prima ogni specie prenota due azioni, una alla volta e cominciando da chi ha meno punti, e i posti sono contati. Poi le azioni si compiono nell’ordine della pista, da «Moderarsi» a «Diffondersi». Infine l’isola respira. Ogni specie trasforma ciò che trova nell’aria, le colonie che vivono bene ne generano un’altra nello stesso territorio, e di quelle che vivono male una scompare. Ogni colonia viva vale allora un punto.',
              'The turn has three stages. First the species book two actions each, one at a time, beginning with whoever has fewest points, and the places are limited. Then the actions are carried out in the order of the track, from “Restrain” to “Spread”. Finally the island breathes. Every species transforms what it finds in the air, the colonies that live well produce another in the same territory, and of those that live badly one disappears. Every living colony is then worth a point.',
            ),
            both(
              'Una colonia vive bene dove il cibo abbonda, la temperatura è vicina a quella che preferisce e il terreno è il suo. Le giova la vicinanza di una specie con la quale scambia qualcosa. Due specie che si fondono godono ovunque di questo vantaggio, e ciascuna considera proprio anche il terreno dell’altra. In un territorio c’è posto per sei colonie. Dove cinque o più appartengono alla stessa specie può arrivare un virus, e a ogni turno la popolazione più fitta dell’isola è dimezzata.',
              'A colony lives well where food abounds, the temperature is close to the one it prefers and the ground is its own. It benefits from being near a species with which it exchanges something. Two species that merge enjoy this advantage everywhere, and each regards the other’s ground as its own too. A territory has room for six colonies. Where five or more belong to the same species a virus may arrive, and at every turn the densest population of the island is halved.',
            ),
            both(
              'Il carbonio e il metano scaldano l’aria, e la stella cresce di un grado e quattro decimi a ogni turno. Il Tifone emette sempre un poco di carbonio, e ogni tanto una quantità maggiore, oppure cenere che oscura il Sole per un turno.',
              'Carbon and methane warm the air, and the star grows by one degree and four tenths at every turn. Typhon always emits a little carbon, and now and then a larger quantity, or ash that darkens the Sun for a turn.',
            ),
          ],
          table(),
        ],
        [
          both('La Grande Ossidazione', 'The Great Oxidation'),
          [
            both(
              'È il primo scenario del gioco. Il lettore governa Viridia per dieci turni, su un’isola che non ha ancora ossigeno. Quello che Viridia lascia nell’aria è trattenuto dal ferro del mare finché ce n’è, e soltanto dopo si accumula. Allora brucia il metano che teneva calda l’isola e avvelena Fermenta e Messoria, che trovano riparo nel fango. Tre sigilli premiano un’isola ancora abitabile, un’aria nuova e il primo posto fra le specie.',
              'It is the first scenario of the game. The reader governs Viridia for ten turns, on an island that has no oxygen yet. What Viridia gives off is held back by the iron of the sea as long as there is some, and only then does it build up. It then burns the methane that kept the island warm and poisons Fermenta and Messoria, which find shelter in the mud. Three seals reward an island that is still habitable, a new air, and the first place among the species.',
            ),
            both(
              'Le regole sono quelle della partita libera, con alcune aggiunte. Un territorio ospita quattro colonie. Ogni specie ha un talento, e al principio del secondo, del quinto e dell’ottavo turno acquisisce una mutazione fra tre. Il segno di ogni turno è annunciato, e dice che cosa faranno il Tifone e il mare. Sulle carte delle azioni si legge quante colonie e quale temperatura ne seguirebbero, se gli altri stessero fermi. I territori offerti sono verdi dove una nuova colonia fiorirebbe, gialli dove resisterebbe, rossi dove soffrirebbe.',
              'The rules are those of the free match, with a few additions. A territory has room for four colonies. Every species has a talent, and at the beginning of the second, fifth and eighth turns it acquires one mutation out of three. The sign of each turn is announced, and tells what Typhon and the sea will do. The cards of the actions show how many colonies and what temperature would follow, if the others stood still. The territories on offer are green where a new colony would flourish, yellow where it would resist, red where it would suffer.',
            ),
            both(
              'Chi si limita a riposare perde sempre l’isola, che si scalda troppo. Chi bada soltanto al turno presente ottiene i tre sigilli in poco più di un quarto delle partite di prova sull’isola incerta. Chi guarda lontano li ottiene quasi sempre, e spesso deve rinunciare a una crescita immediata.',
              'Whoever only rests always loses the island, which grows too hot. Whoever minds only the present turn wins the three seals in little more than a quarter of the trial matches on the uncertain island. Whoever looks far ahead almost always wins them, and often has to give up an immediate growth.',
            ),
          ],
        ],
        [
          both('La domanda', 'The question'),
          [
            both(
              `Il gioco mette alla prova la domanda di Ars Cybernetica. Nessuno governa l’isola, e ognuno cerca il proprio vantaggio. Può accadere che la temperatura si regoli ugualmente? Accade spesso quando ogni specie sta peggio al crescere del proprio effetto, che è la condizione delle margherite del ${of('daisyworld')}. Accade di rado quando ciascuna prospera nel clima che produce. Il ${of('regolatori')} discute i risultati di molte partite giocate senza lettori, che si possono ripetere dal pannello «Partita».`,
              `The game puts the question of Ars Cybernetica to the test. Nobody governs the island, and each seeks its own advantage. Can the temperature regulate itself all the same? It often does when every species is worse off as its own effect grows, which is the condition of the daisies of ${of('daisyworld')}. It rarely does when each thrives in the climate that it produces. ${of('regolatori', true)} discusses the results of many matches played without readers, which can be repeated from the panel “Match”.`,
            ),
            both(
              `Le nubi di Nubilia ricordano un’ipotesi che Lovelock propose nel 1987 con Charlson, Andreae e Warren, e che le misure non hanno confermato. Il ${of('cicli')} ne racconta la storia. Per questo la regola si può spegnere, e il confronto fra le due isole è istruttivo. La fusione fra due specie segue l’idea di Lynn Margulis, alla quale è dedicato il ${of('simbiosi')}. I virus colpiscono la popolazione più fitta perché un contagio dipende da quanto gli ospiti sono vicini, come mostra il ${of('contagio')}.`,
              `The clouds of Nubilia recall a hypothesis that Lovelock put forward in 1987 with Charlson, Andreae and Warren, and that measurements have not confirmed. ${of('cicli', true)} tells its story. For this reason the rule can be switched off, and the comparison between the two islands is instructive. The merging of two species follows the idea of Lynn Margulis, to whom ${of('simbiosi')} is devoted. The viruses strike the densest population because a contagion depends on how close its hosts are, as ${of('contagio')} shows.`,
            ),
          ],
        ],
        [
          both('Precedenti', 'Predecessors'),
          [
            cite(
              both(
                'Le regole, le specie e i disegni sono originali, e l’equilibrio fra le specie è stato cercato con migliaia di partite simulate. Due giochi da tavolo hanno aperto la strada, e il lettore appassionato farà bene a cercarli. In *Dominant Species* di Chad Jensen, pubblicato da GMT Games nel 2010, gruppi di animali si contendono un territorio mentre il clima cambia, e si prenotano le azioni prima di compierle. In *Ursuppe* di Doris Matthäus e Frank Nestel, del 1997, conosciuto anche come *Primordial Soup*, ogni ameba si nutre degli scarti delle altre.',
                'The rules, the species and the drawings are original, and the balance between the species was sought with thousands of simulated matches. Two board games opened the way, and the keen reader will do well to look for them. In *Dominant Species* by Chad Jensen, published by GMT Games in 2010, groups of animals contend for a territory while the climate changes, and actions are booked before being carried out. In *Ursuppe* by Doris Matthäus and Frank Nestel, from 1997, also known as *Primordial Soup*, every amoeba feeds on the refuse of the others.',
              ),
            ),
          ],
        ],
      ]),
  });
