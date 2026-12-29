// The page of «Insula Nova»: the island, which fills the window, and under it its rules, its species, the experiments,
// some lines of inquiry and the limits of the model.
import { both } from '../../site/assets/common/i18n.mjs';
import { EXPERIMENTS } from '../../site/assets/insula/experiments.mjs';
import { HISTORY } from '../../site/assets/insula/history.mjs';
import { CHAPTERS } from '../../site/assets/chapters/chapters.mjs';
import { place } from './frame.mjs';
import { labOf, scenePage, sections } from './unit.mjs';

const grid = (heads, rows) => `
      <div class="wide" tabindex="0"><table>
        <thead><tr>${heads.map(head => `<th scope="col">${head}</th>`).join('')}</tr></thead>
        <tbody>${rows
          .map(
            ([first, ...rest]) =>
              `<tr><th scope="row">${first}</th>${rest.map(cell => `<td>${cell}</td>`).join('')}</tr>`,
          )
          .join('')}</tbody>
      </table></div>`;
/** Who lives on the island: what each needs, what limits it. */
const peopleTable = () =>
  grid(
    [both('Specie', 'Species'), both('Condizione', 'Condition'), both('Limite', 'Limit')],
    [
      [
        both('Licheni', 'Lichens'),
        both('roccia nuda', 'bare rock'),
        both('l’ombra di ogni altra pianta', 'the shade of any other plant'),
      ],
      [
        both('Felci', 'Ferns'),
        both('mezzo centimetro di terreno', 'half a centimetre of soil'),
        both('l’ombra dell’erba, delle ginestre e dei lecci', 'the shade of grass, broom and oaks'),
      ],
      [
        both('Erba', 'Grass'),
        both('un centimetro di terreno', 'one centimetre of soil'),
        both('le capre, le ginestre, i lecci', 'the goats, the broom, the oaks'),
      ],
      [
        both('Ginestre', 'Broom'),
        both('un centimetro di terreno', 'one centimetre of soil'),
        both(
          'una vita breve, il fuoco, i lecci, le cocciniglie',
          'a short life, fire, the oaks, the scale insects',
        ),
      ],
      [
        both('Lecci', 'Holm oaks'),
        both(
          'tre centimetri di terreno, almeno un metro di pioggia',
          'three centimetres of soil, at least one metre of rain',
        ),
        both('il fuoco quando sono giovani, le cocciniglie', 'fire when they are young, the scale insects'),
      ],
      [
        both('Gabbiani', 'Gulls'),
        both('una costa senza alberi', 'a coast without trees'),
        both('i posti per i nidi, il bosco', 'the places for nests, the forest'),
      ],
      [
        both('Capre', 'Goats'),
        both('erba', 'grass'),
        both('la fame, i cani, il prelievo', 'hunger, the dogs, hunting'),
      ],
      [
        both('Cani', 'Dogs'),
        both('capre fuori dalle rupi', 'goats outside the crags'),
        both('la scarsità di capre', 'the scarcity of goats'),
      ],
      [
        both('Cocciniglie', 'Scale insects'),
        both('lecci e ginestre', 'oaks and broom'),
        both(
          'la morte delle piante che le ospitano, le coccinelle',
          'the death of their host plants, the ladybirds',
        ),
      ],
      [
        both('Coccinelle', 'Ladybirds'),
        both('cocciniglie', 'scale insects'),
        both('la scarsità di cocciniglie, l’insetticida', 'the scarcity of scale insects, the insecticide'),
      ],
      [
        both('Alghe e piccoli animali', 'Algae and small animals'),
        both('roccia libera fra le maree', 'free rock between the tides'),
        both('le cozze', 'the mussels'),
      ],
      [
        both('Cozze', 'Mussels'),
        both('qualunque posto fra le maree', 'any place between the tides'),
        both('le stelle marine', 'the starfish'),
      ],
      [
        both('Stelle marine', 'Starfish'),
        both('cozze', 'mussels'),
        both('la scarsità di cozze', 'the scarcity of mussels'),
      ],
    ],
  );
/** The eight experiments, each with the way to begin it and the chapter that tells of it. */
const experimentTable = where =>
  grid(
    [both('Esperimento', 'Experiment'), both('Luogo e data', 'Place and date'), both('Capitolo', 'Chapter')],
    EXPERIMENTS.map(({ name, chapter }) => {
      const { title, when } = HISTORY[name];
      const { number } = CHAPTERS.find(({ path }) => chapter.startsWith(path + '#'));
      const address = where.home + chapter.replace('#', '/#');
      return [`<a href="#${name}">${title}</a>`, when, `<a href="${address}">${number}</a>`];
    }),
  );

export const insulaPage = () =>
  scenePage({
    name: 'insula',
    styles: [],
    description: both(
      'Un’isola in rilievo da popolare, con otto esperimenti celebri dell’ecologia da ripetere.',
      'An island in relief to be populated, with eight famous experiments of ecology to be made again.',
    ),
    lead: both(
      'Un’isola di basalto, sulla quale arrivano licheni, felci, erbe, alberi, gabbiani e insetti. Il lettore introduce o toglie una specie, regola la pioggia e la distanza dalla costa, scatena un incendio o una colata, e confronta il risultato con un’isola lasciata a sé stessa. Otto esperimenti celebri dell’ecologia vi si possono ripetere passo per passo.',
      'An island of basalt, on which lichens, ferns, grasses, trees, gulls and insects arrive. The reader introduces or takes away a species, sets the rain and the distance from the coast, sets off a fire or a lava flow, and compares the result with an island left to itself. Eight famous experiments of ecology can be made again on it step by step.',
    ),
    text: of =>
      sections([
        [
          both('Regole dell’isola', 'Rules of the island'),
          [
            both(
              'L’isola grande è divisa in più di duemila posti, e il tempo avanza di una stagione alla volta. Ogni posto possiede uno spessore di terreno, inizialmente nullo, e può ospitare una sola pianta. Le cinque piante differiscono per il terreno che richiedono, per la rapidità della crescita, per il numero dei semi e per l’ombra che proiettano. Ciascuna forma terreno, e una pianta che ne esige di più può allora prenderne il posto.',
              'The large island is divided into more than two thousand places, and time advances one season at a time. Every place has a thickness of soil, which is nothing at the beginning, and can hold a single plant. The five plants differ in the soil they require, in how fast they grow, in the number of their seeds and in the shade they cast. Each one forms soil, and a plant that demands more of it can then take its place.',
            ),
            both(
              'Le specie arrivano dalla costa per caso, e gli arrivi si riducono a circa un terzo ogni quaranta chilometri di distanza. Capre e cani giungono soltanto con il lettore. Una capra consuma tre pasti per stagione, sceglie ogni volta il migliore fra i posti vicini, e muore se per qualche tempo non trova abbastanza erba. Un cane prende al massimo una capra per stagione, e non può raggiungerla sulle rupi.',
              'The species arrive from the coast by chance, and the arrivals fall to about a third for every forty kilometres of distance. Goats and dogs come only with the reader. A goat has three meals in a season, chooses each time the best of the places nearby, and dies if for some time it does not find enough grass. A dog takes at most one goat in a season, and cannot reach it on the crags.',
            ),
            both(
              'Ogni estate un fulmine può incendiare l’isola, tanto più facilmente quanto meno piove. L’erba propaga la fiamma, i lecci adulti la arrestano, quelli giovani bruciano. Sulla roccia fra le maree dodici specie si contendono i posti, e le cozze possono crescere sopra tutte le altre. Le stelle marine le mangiano fino all’altezza che la marea bagna abbastanza a lungo.',
              'Every summer lightning can set fire to the island, the more easily the less it rains. Grass spreads the flames, adult oaks stop them, young ones burn. On the rock between the tides twelve species contend for the places, and the mussels can grow over all the others. The starfish eat them up to the height that the tide wets for long enough.',
            ),
            both(
              `Gli insetti e i ragni sono sessanta specie, delle quali si registra soltanto la presenza, con le regole di MacArthur e Wilson che il ${of('comunita')} espone. Il loro numero compare accanto all’anno.`,
              `The insects and the spiders are sixty species, of which only the presence is recorded, with the rules of MacArthur and Wilson that ${of('comunita')} sets out. Their number appears beside the year.`,
            ),
          ],
          peopleTable(),
        ],
        [
          both('Isola di controllo', 'Control island'),
          [
            both(
              'Osservare che un’isola è cambiata dopo un intervento non dimostra che l’intervento ne sia la causa. Paine lasciò intatto un tratto di scoglio accanto a quello dal quale staccava le stelle, e il laboratorio fa altrettanto. Al momento dell’intervento l’isola si divide in due. La seconda conserva la stessa pioggia e la stessa distanza dalla costa, ed è esente da ciò che si mette alla prova. Un comando la mostra, e nel pannello «Andamento» le appartiene la linea tratteggiata.',
              'Observing that an island has changed after an intervention does not prove that the intervention is the cause. Paine left untouched a stretch of rock beside the one from which he removed the starfish, and the laboratory does the same. At the moment of the intervention the island divides into two. The second keeps the same rain and the same distance from the coast, and is spared what is being put to the test. A command shows it, and in the panel “Trends” the dashed line belongs to it.',
            ),
            both(
              'Dal momento della separazione ciascuna isola ha un caso proprio. Una differenza piccola può dipendere soltanto da questo, e per distinguerla da un effetto occorre ripetere la prova su altre isole.',
              'From the moment of the separation each island has a chance of its own. A small difference may depend on this alone, and to tell it from an effect the trial has to be repeated on other islands.',
            ),
          ],
        ],
        [
          both('Gli otto esperimenti', 'The eight experiments'),
          [
            both(
              'Ciascuno comincia con la descrizione dell’originale, procede per passaggi e termina con un confronto fra ciò che fu trovato allora e ciò che è accaduto sull’isola.',
              'Each one begins with the description of the original, goes on by steps and ends with a comparison between what was found then and what has happened on the island.',
            ),
          ],
          experimentTable(place(...labOf('insula').files)),
        ],
        [
          both('Proposte di ricerca', 'Lines of inquiry'),
          [
            both(
              'Una colata di lava attraversa un bosco maturo. Si può stabilire se sulla roccia nuova le specie ritornino nello stesso ordine e nello stesso tempo impiegati la prima volta, quando intorno non vi era nulla che fornisse i semi.',
              'A lava flow crosses a mature forest. One can establish whether on the new rock the species return in the same order and in the same time that they took at first, when there was nothing around to provide the seeds.',
            ),
            both(
              'Le capre giungono prima dei lecci, oppure dopo. Con un’isola di controllo si misura quanto il pascolo ritardi il bosco, e quale pianta se ne avvantaggi.',
              'The goats come before the oaks, or after them. With a control island one can measure how far grazing delays the forest, and which plant benefits from it.',
            ),
            both(
              `Le cocciniglie e le coccinelle durano a lungo sull’isola grande e scompaiono da quella piccola, come nei vassoi di arance del ${of('predazione')}. Si può cercare se avvenga lo stesso per le capre e i cani, e quale parte vi abbiano le rupi.`,
              `The scale insects and the ladybirds last for a long time on the large island and disappear from the small one, as on the trays of oranges of ${of('predazione')}. One can find out whether the same happens to the goats and the dogs, and what part the crags have in it.`,
            ),
          ],
        ],
        [
          both('Limiti del modello', 'Limits of the model'),
          [
            both(
              'Le rapidità sono state scelte perché le otto prove giungessero a termine in un tempo ragionevole, e nessuna isola reale le possiede. Un posto ospita una sola pianta, sicché il sottobosco manca. Gli inverni si somigliano, gli individui di una specie si comportano allo stesso modo, e nessuna specie si evolve. Gli esperimenti sono semplificati, e il confronto finale indica dove il risultato si allontana dall’originale.',
              'The rates were chosen so that the eight trials would come to an end in a reasonable time, and no real island possesses them. A place holds a single plant, so that there is no undergrowth. The winters are alike, the individuals of a species behave in the same way, and no species evolves. The experiments are simplified, and the final comparison points out where the result departs from the original.',
            ),
            both(
              'Ogni isola nasce da un numero estratto a caso, e gli anni indicati cambiano da un’isola all’altra. Una prova automatica ripete gli otto esperimenti su isole diverse a ogni modifica del sito.',
              'Every island is born from a number drawn by chance, and the years that are given change from one island to the next. An automatic test repeats the eight experiments on different islands at every change of the site.',
            ),
          ],
        ],
      ]),
  });
