// The pages of Ludus Vitae: the island, which fills the window, the atlas of the rules and the museum of the periods.
import { both } from '../../site/assets/common/i18n.mjs';
import { NAME, page, place } from './frame.mjs';
import { SILENT, chapterOf, labOf, paragraphs, rooms, scenePage, sections } from './unit.mjs';

const LUDUS = labOf('life');

const islandPage = () =>
  scenePage({
    name: 'life',
    styles: ['machine/machine'],
    description: both(
      'Il gioco della vita di Conway in rilievo, su esagoni e su quadrati: figure da posare, tempo reversibile, sessanta sfide in sei regioni, una sfida nuova ogni giorno.',
      'Conway’s game of life in relief, on hexagons and on squares: shapes to lay, reversible time, sixty challenges in six regions, a new challenge every day.',
    ),
    lead: both(
      'Il gioco della vita di John Conway, sulle colonne di basalto di Themis. Ogni posto guarda soltanto quelli che lo toccano, e tutti cambiano nello stesso istante. Una colonna si alza dove si trova un sasso, e il suo colore dice da quanto tempo, dal chiaro delle più giovani all’azzurro delle più vecchie. Dove un sasso è stato appena tolto resta per poco una brace.',
      'John Conway’s game of life, on the basalt columns of Themis. Each place looks only at those that touch it, and all of them change at the same instant. A column rises where there is a stone, and its colour tells for how long, from the pale of the youngest to the blue of the oldest. Where a stone has just been removed an ember lingers for a while.',
    ),
    text: of =>
      sections([
        [
          both('Come si gioca', 'How to play'),
          [
            both(
              'Trascinando si gira intorno all’isola, e con due dita o con la rotella ci si avvicina. Un tocco posa un sasso, o lo toglie. Una figura scelta dalla raccolta resta in mano, si gira, si riflette e si posa quante volte si vuole. La linea in basso è il tempo, e il cursore riporta il selciato a una generazione passata. L’anteprima segna i posti che stanno per cambiare.',
              'Dragging turns the view around the island, and two fingers or the wheel bring it closer. A touch lays a stone, or takes it away. A shape chosen from the collection stays in the hand, where it can be turned, reflected and laid as many times as one likes. The line at the foot is time, and the cursor takes the pavement back to a past generation. The preview marks the places that are about to change.',
            ),
            both(
              'Il comando «Condividi» scrive la figura nell’indirizzo della pagina, che si può mandare a un altro lettore. L’isola grande ha più di un milione di colonne, e la vita ne occupa la riva.',
              'The command “Share” writes the shape in the address of the page, which can be sent to another reader. The large island has more than a million columns, and life occupies its shore.',
            ),
          ],
        ],
        [
          both('Le sfide', 'The challenges'),
          [
            both(
              'Le sfide si trovano nel pannello omonimo, e sono sessanta. Si comincia dalle pozze, dove una figura deve soltanto restare, e si attraversano il bosco, la riva, la colata e il recinto, fino alle serre, dove gli alianti diventano segnali e una memoria sta in un blocco solo. Nessuna regione è chiusa. I posti gialli devono essere raggiunti, quelli rossi non devono essere toccati, e la zona chiara è quella in cui si può posare.',
              'The challenges are found in the panel of that name, and there are sixty of them. One begins from the pools, where a shape only has to last, and goes through the wood, the shore, the lava flow and the walled garden, up to the glasshouses, where gliders become signals and a memory lies in a single block. No region is closed. The yellow places must be reached, the red ones must not be touched, and the pale zone is where one may lay.',
            ),
            both(
              'Ogni soluzione riceve tre misure: i sassi posati, le generazioni trascorse, i posti che hanno ospitato un sasso almeno una volta. Un programma ha cercato le misure migliori fra più di cento milioni di tentativi, e un sigillo premia chi le eguaglia. Raramente una soluzione sola li ottiene tutti. La ricerca non ha provato ogni possibilità, e un lettore può superarla.',
              'Every solution receives three measures: the stones laid, the generations gone by, the places that have held a stone at least once. A program has looked for the best measures among more than a hundred million attempts, and a seal rewards whoever equals them. A single solution seldom wins them all. The search has not tried every possibility, and a reader can surpass it.',
            ),
            both(
              'La sfida del giorno è la stessa per tutti. Mostra una figura nata da pochi sassi, e chiede di ritrovare un inizio che vi conduca. Da lunedì a domenica diventa più difficile. Il banco permette infine di comporre una sfida e di mandarla con un indirizzo, dopo averla risolta.',
              'The challenge of the day is the same for everyone. It shows a shape born from a few stones, and asks for a beginning that leads there. From Monday to Sunday it becomes harder. The bench, finally, allows one to compose a challenge and to send it with an address, after having solved it.',
            ),
          ],
        ],
        [
          both('Che cosa si può cercare', 'What one can look for'),
          [
            both(
              `Si riempia il selciato a caso e si attenda che si calmi. La quota finale è quasi sempre la stessa, da qualunque inizio si parta, e fra gli abitanti ritornano le stesse poche figure. Si colpisca poi il selciato con il comando apposito. Il numero ritorna, e le figure sono altre. È l’esperimento centrale del ${of('vita')}, e la domanda è se quel numero meriti il nome di regolazione.`,
              `Fill the pavement at random and wait for it to calm down. The final share is nearly always the same, whatever the beginning, and the same few shapes come back among the inhabitants. Then strike the pavement with the command provided for it. The number returns, and the shapes are different ones. This is the central experiment of ${of('vita')}, and the question is whether that number deserves the name of regulation.`,
            ),
            both(
              `Si posi un aliante, e mentre cammina gli si aggiunga o gli si tolga un sasso. La figura si disfa, e nulla la ripara. Si confronti il risultato con l’omeostato del ${of('omeostato')}, che a un guasto reagisce cercando un altro assetto. Durare e regolarsi sono due capacità distinte.`,
              `Lay down a glider, and while it walks add or remove a stone. The shape falls apart, and nothing repairs it. Compare the result with the homeostat of ${of('omeostato')}, which reacts to a fault by looking for another arrangement. Lasting and regulating oneself are two distinct abilities.`,
            ),
            both(
              `Sui quadrati si provi il replicatore. La sua regola riempie una casella anche accanto a sei vicine, e una figura di dodici caselle ne produce un’altra uguale ogni dodici generazioni. La copia non contiene alcuna descrizione, e somiglia a quella di una fiamma più che a quella di una cellula. Il ${of('vita')} espone la differenza, che è dovuta a von Neumann, e il ${of('proprio')} incontra i programmi che la sfruttano.`,
              `On squares try the replicator. Its rule fills a square beside six neighbours as well, and a shape of twelve squares produces another equal to itself every twelve generations. The copy contains no description, and resembles that of a flame more than that of a cell. ${of('vita', true)} sets out the difference, which is due to von Neumann, and ${of('proprio')} meets the programs that exploit it.`,
            ),
          ],
        ],
        [
          both('Che cosa manca', 'What is missing'),
          [
            both(
              'Sull’isola la riva resta sempre vuota, e un aliante che la raggiunge si disfa. Nel disegno piano il reticolo si richiude invece su sé stesso, e ciò che esce da un lato rientra dall’altro. La materia non si conserva, perché un sasso nasce e scompare senza provenire da alcun luogo, e nessuna figura consuma qualcosa per durare. Manca infine la selezione. Le figure più comuni sono quelle che nascono più facilmente e che nessuno urta, e non discendono l’una dall’altra.',
              'On the island the shore always stays empty, and a glider that reaches it falls apart. In the flat drawing the board closes on itself instead, and what leaves by one side comes back by the other. Matter is not conserved, because a stone is born and vanishes without coming from anywhere, and no shape consumes anything in order to last. Selection is missing too. The commonest shapes are those that arise most easily and that nothing runs into, and they do not descend from one another.',
            ),
          ],
        ],
      ]),
  });
const duelPage = () =>
  scenePage({
    name: 'duel',
    unit: LUDUS,
    styles: ['life/life'],
    own: ['duel/duel'],
    description: both(
      'Il gioco della vita con due colori, contro un’altra persona o contro il calcolo. Ogni mossa posa due sassi, e poi il selciato decide.',
      'The game of life with two colours, against another person or against the computer. Every move lays two stones, and then the pavement decides.',
    ),
    lead: both(
      'Due popoli sullo stesso selciato, e una regola sola per entrambi. Un sasso nasce dove ne trova tre accanto, e prende il colore della maggioranza. Nessuno dei due può togliere un sasso all’altro. Si può soltanto posare, e lasciare che la regola faccia il resto.',
      'Two peoples on the same pavement, and a single rule for both. A stone is born where it finds three beside it, and takes the colour of the majority. Neither of the two can take a stone away from the other. One can only lay, and let the rule do the rest.',
    ),
    text: of =>
      sections([
        [
          both('Come si gioca', 'How to play'),
          [
            both(
              'I due inizi sono uguali, a mezzo giro l’uno dall’altro. A ogni mossa si posano non più di due sassi su posti vuoti, poi passa una generazione. Dopo dieci mosse per parte il selciato prosegue da solo per altre dieci generazioni, e vince chi ha più sassi. Chi muove per ultimo dispone di un sasso solo. Si vince prima se l’altro colore scompare.',
              'The two beginnings are equal, half a turn from each other. At every move no more than two stones are laid on empty places, then a generation passes. After ten moves each the pavement goes on by itself for another ten generations, and whoever has more stones wins. Whoever moves last has a single stone. One wins earlier if the other colour vanishes.',
            ),
            both(
              'L’anteprima segna i posti che la prossima generazione cambierà. Un sasso posato accanto a due avversari può farne nascere un terzo, del loro colore. Lo stesso sasso, accanto a un gruppo folto, può soffocarlo.',
              'The preview marks the places that the next generation will change. A stone laid beside two opponents can give birth to a third, of their colour. The same stone, beside a dense group, can suffocate it.',
            ),
          ],
        ],
        [
          both('Tre avversari', 'Three rivals'),
          [
            both(
              'L’avversario distratto prova dodici mosse e sceglie quella che gli lascia più sassi dopo una generazione. Quello attento ne prova settecento. Quello lungimirante guarda due generazioni avanti, e per le mosse migliori immagina la risposta dell’altro. In duecento partite giocate senza lettori il lungimirante ha battuto l’attento 165 volte. In trecento partite fra due avversari attenti i due colori hanno vinto 145 volte ciascuno, e nulla indica che convenga cominciare o seguire.',
              'The careless rival tries twelve moves and chooses the one that leaves it more stones after one generation. The careful one tries seven hundred. The farsighted one looks two generations ahead, and for the best moves it imagines the answer of the other. In two hundred matches played without readers the farsighted one beat the careful one 165 times. In three hundred matches between two careful rivals the two colours won 145 times each, and nothing suggests that it is better to begin or to follow.',
            ),
          ],
        ],
        [
          both('Che cosa c’è da osservare', 'What there is to observe'),
          [
            both(
              `Il colore non cambia nulla della regola, che conta i sassi senza guardarli. Eppure chi è in minoranza in un luogo vi scompare, e il suo colore si perde senza che alcun sasso sia stato tolto. L’identità dipende qui dai vicini, come nei riconoscimenti del ${of('proprio')}. Il ${of('coevoluzione')} mostra lo stesso fatto da un altro lato: ciascuno dei due cambia l’ambiente dell’altro, e una mossa buona dieci generazioni fa può non esserlo più.`,
              `Colour changes nothing in the rule, which counts the stones without looking at them. Yet whoever is in the minority in a spot vanishes from it, and the colour is lost without any stone having been removed. Identity here depends on the neighbours, as in the recognitions of ${of('proprio')}. ${of('coevoluzione', true)} shows the same fact from another side: each of the two changes the environment of the other, and a move that was good ten generations ago may no longer be so.`,
            ),
          ],
        ],
      ]),
  });
/** A room with a title and a text; the moving part stands between them. */
function room({ name, lead, text, description }) {
  const { files, title } = LUDUS.rooms.find(one => one.name === name);
  const where = place(...files);
  const main = `  <main class="page play" id="testo">
    ${rooms(where, LUDUS, name)}
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    <div id="${name}"><p>${SILENT}</p></div>
${text(chapterOf(where))}
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${title} · ${NAME}`,
      description,
      styles: ['common/page', 'play/play', 'life/life'],
      script: 'life/' + name,
      current: name,
      part: 0,
      main,
    }),
  ];
}
const atlasPage = () =>
  room({
    name: 'atlas',
    description: both(
      'Tutte le 8.192 regole del gioco della vita su esagoni, calcolate una per una e disposte in una mappa.',
      'All the 8,192 rules of the game of life on hexagons, calculated one by one and arranged in a map.',
    ),
    lead: both(
      'Ogni esagono della mappa è una regola. Da sinistra a destra cambia il numero di vicini accanto ai quali un sasso resta, dall’alto in basso quello accanto al quale nasce. Il colore dice che cosa ne segue. Si tocchi una regola per vederla all’opera, e la si porti sull’isola.',
      'Every hexagon of the map is a rule. From left to right the number of neighbours beside which a stone stays changes, from top to bottom the number beside which it is born. The colour tells what follows. Touch a rule to see it at work, and take it to the island.',
    ),
    text: of => `    <h2>${both('Come è stata calcolata', 'How it was calculated')}</h2>
${paragraphs([
  both(
    'Le regole nelle quali nulla nasce dal nulla sono 8.192. Ciascuna è partita dagli stessi tre reticoli di 64 posti per 64, riempiti a caso per quattro decimi e richiusi su sé stessi, ed è stata seguita finché uno stato non è ritornato, oppure per seimila generazioni. La mappa riporta il caso di mezzo fra i tre.',
    'There are 8,192 rules in which nothing is born from nothing. Each of them started from the same three boards of 64 places by 64, filled at random by four tenths and closed on themselves, and was followed until a state came back, or for six thousand generations. The map gives the middle case of the three.',
  ),
  both(
    `Le regole che si fermano presto e quelle che non trovano mai riposo occupano regioni compatte. Quelle che impiegano molto tempo a calmarsi stanno fra le une e le altre, e sono poche. La regola del ${of('vita')}, che nasce accanto a due e resta accanto a tre o cinque, si trova vicino a quel confine. Che l’interesse stia fra l’ordine e il disordine è un’osservazione che il ${of('ordine')} ritrova nelle lampade di Kauffman, dove il confine si può calcolare.`,
    `The rules that soon come to rest and those that never find any occupy compact regions. Those that take long to calm down lie between the two, and are few. The rule of ${of('vita')}, in which a stone is born beside two and stays beside three or five, is found near that border. That the interest lies between order and disorder is an observation that ${of('ordine')} meets again in Kauffman’s lamps, where the border can be calculated.`,
  ),
])}`,
  });
const museumPage = () =>
  room({
    name: 'museum',
    description: both(
      'Le figure del gioco della vita su esagoni che ritornano uguali, ordinate secondo il periodo, e i posti ancora vuoti.',
      'The shapes of the game of life on hexagons that come back equal to themselves, ordered by period, and the places still empty.',
    ),
    lead: both(
      'Una figura che dopo un certo numero di generazioni ritorna uguale ha quel numero per periodo. Qui sono raccolte quelle del selciato, una per ogni periodo che si conosce. I posti vuoti attendono qualcuno che li riempia.',
      'A shape that comes back equal to itself after a certain number of generations has that number as its period. Those of the pavement are collected here, one for each period that is known. The empty places are waiting for somebody to fill them.',
    ),
    text: of => `    <h2>${both('Come è stata fatta la raccolta', 'How the collection was made')}</h2>
${paragraphs([
  both(
    'Un programma ha riempito a caso molti milioni di piccole regioni, per lo più con una simmetria, ha atteso che si calmassero e ha separato le figure rimaste. Di ogni periodo il museo espone la più piccola che è stata trovata. Nulla garantisce che non ne esista una minore, e un periodo assente può essere soltanto raro.',
    'A program filled many millions of small regions at random, mostly with a symmetry, waited for them to calm down and separated the shapes that remained. For each period the museum shows the smallest that was found. Nothing guarantees that there is no smaller one, and a missing period may only be rare.',
  ),
  both(
    `Il primo posto resterà vuoto per sempre. Sul selciato nessuna figura può stare ferma, e il ${of('vita')} ne dà la dimostrazione. Sui quadrati di Conway la storia è stata diversa. Di figure immobili ce ne sono infinite, e la ricerca degli altri periodi è durata più di cinquant’anni. Gli ultimi due, 19 e 41, sono stati trovati nel 2023, e da allora si sa che esiste una figura per ogni periodo.`,
    `The first place will stay empty for ever. On the pavement no shape can stand still, and ${of('vita')} gives the proof. On Conway’s squares the story was different. There are infinitely many still shapes, and the search for the other periods lasted more than fifty years. The last two, 19 and 41, were found in 2023, and since then it has been known that there is a shape for every period.`,
  ),
  both(
    'Se una figura costruita sull’isola ritorna con un periodo che qui manca, la si conservi nella raccolta della mano. Il museo la riconosce e la espone al suo posto, in questo browser.',
    'If a shape built on the island comes back with a period that is missing here, keep it in the collection of the hand. The museum recognises it and shows it in its place, in this browser.',
  ),
])}`,
  });
export const ludusPages = () => [islandPage(), atlasPage(), museumPage(), duelPage()];
