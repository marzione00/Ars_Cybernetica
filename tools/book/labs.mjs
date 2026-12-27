// The laboratories of the first part of the book: the game of life and the lamps of Kauffman.
import { both } from '../../site/assets/common/i18n.mjs';
import { playing } from './play.mjs';

export const lifePage = () =>
  playing({
    name: 'life',
    part: 0,
    styles: ['figures/figures', 'machine/machine', 'planet/planet', 'game/game', 'life/life'],
    description: both(
      'Il gioco della vita di Conway, su esagoni e su quadrati: si disegna, si cambia la regola, si contano le figure che restano.',
      'Conway’s game of life, on hexagons and on squares: draw, change the rule, count the shapes that remain.',
    ),
    lead: both(
      'Le colonne di basalto di Themis, con i loro sassi bianchi. Ogni posto guarda soltanto quelli che lo toccano, e tutti cambiano nello stesso istante. Il colore di una colonna dice da quanto tempo è occupata, dal bianco delle più giovani all’azzurro delle più vecchie. Dove un sasso è stato appena tolto resta per poco una traccia.',
      'The basalt columns of Themis, with their white stones. Each place looks only at those that touch it, and all of them change at the same instant. The colour of a column tells for how long it has been occupied, from the white of the youngest to the blue of the oldest. Where a stone has just been removed a trace lingers for a while.',
    ),
    text: of => `    <h2>${both('Che cosa si può cercare', 'What one can look for')}</h2>
    <p>${both(
      `Si riempia il reticolo a caso e si attenda che si calmi. La quota finale è quasi sempre la stessa, da qualunque inizio si parta, e nella tavola ritornano le stesse poche figure. Si colpisca poi il reticolo con il comando apposito. Il numero ritorna, e le figure sono altre. È l’esperimento centrale del ${of('vita')}, e la domanda è se quel numero meriti il nome di regolazione.`,
      `Fill the board at random and wait for it to calm down. The final share is nearly always the same, whatever the beginning, and the same few shapes come back in the table. Then strike the board with the command provided for it. The number returns, and the shapes are different ones. This is the central experiment of ${of('vita')}, and the question is whether that number deserves the name of regulation.`,
    )}</p>
    <p>${both(
      `Si posi un aliante, e mentre cammina gli si aggiunga o gli si tolga un sasso. La figura si disfa, e nulla la ripara. Si confronti il risultato con l’omeostato del ${of('omeostato')}, che a un guasto reagisce cercando un altro assetto. Durare e regolarsi sono due capacità distinte.`,
      `Lay down a glider, and while it walks add or remove a stone. The shape falls apart, and nothing repairs it. Compare the result with the homeostat of ${of('omeostato')}, which reacts to a fault by looking for another arrangement. Lasting and regulating oneself are two distinct abilities.`,
    )}</p>
    <h2>${both('Cambiare la regola', 'Changing the rule')}</h2>
    <p>${both(
      'I pulsanti numerati stabiliscono accanto a quanti vicini un posto si riempie, e accanto a quanti resta occupato. Quasi tutte le regole sono di due specie. Nelle une il reticolo si ferma o si svuota in poche mosse, nelle altre un disordine uniforme non cessa mai. Quelle capaci di produrre figure che si spostano stanno sul confine, e sono rare.',
      'The numbered buttons settle beside how many neighbours a place fills, and beside how many it stays occupied. Almost all rules are of two kinds. With some the board stops or empties in a few moves, with others a uniform disorder never ends. Those able to produce shapes that travel lie on the border, and are rare.',
    )}</p>
    <p>${both(
      `Sui quadrati si provi il replicatore. La sua regola riempie una casella anche accanto a sei vicine, e una figura di dodici caselle ne produce un’altra uguale ogni dodici generazioni. La copia non contiene alcuna descrizione, e somiglia a quella di una fiamma più che a quella di una cellula. Il ${of('vita')} espone la differenza, che è dovuta a von Neumann, e il ${of('proprio')} incontra i programmi che la sfruttano.`,
      `On squares try the replicator. Its rule fills a square beside six neighbours as well, and a shape of twelve squares produces another equal to itself every twelve generations. The copy contains no description, and resembles that of a flame more than that of a cell. ${of('vita').replace('>chapter', '>Chapter')} sets out the difference, which is due to von Neumann, and ${of('proprio')} meets the programs that exploit it.`,
    )}</p>
    <h2>${both('Che cosa manca', 'What is missing')}</h2>
    <p>${both(
      'Il reticolo si richiude su sé stesso, e ciò che esce da un lato rientra dall’altro. Un aliante ritorna dunque al punto di partenza, e un cannone finisce per colpirsi da solo. La materia non si conserva, perché un sasso nasce e scompare senza provenire da alcun luogo, e nessuna figura consuma qualcosa per durare. Manca infine la selezione. Le figure più comuni sono quelle che nascono più facilmente e che nessuno urta, e non discendono l’una dall’altra.',
      'The board closes on itself, and what leaves by one side comes back by the other. A glider therefore returns to its starting point, and a gun ends up hitting itself. Matter is not conserved, because a stone is born and vanishes without coming from anywhere, and no shape consumes anything in order to last. Selection is missing too. The commonest shapes are those that arise most easily and that nothing runs into, and they do not descend from one another.',
    )}</p>`,
  });

export const lampsPage = () =>
  playing({
    name: 'lamps',
    part: 0,
    styles: ['figures/figures', 'machine/machine', 'planet/planet', 'game/game', 'life/life', 'lamps/lamps'],
    description: both(
      'Le reti booleane casuali di Kauffman come un bosco di lampade: errori, cicli, bacini di attrazione, soglia del disordine.',
      'Kauffman’s random Boolean networks as a wood of lamps: errors, cycles, basins of attraction, the threshold of disorder.',
    ),
    lead: both(
      'Lungo i sentieri di Themis ogni apprendista cura una lampada, e ne osserva alcune altre. A ogni rintocco tutti decidono insieme se accendere o spegnere la propria, secondo una regola inventata la prima sera. Si tocchi una lampada per cambiarne lo stato, come farebbe un apprendista distratto, e si guardi fin dove arriva l’errore.',
      'Along the paths of Themis every apprentice looks after a lamp, and watches a few others. At every stroke of the bell all of them decide together whether to light or to put out their own, following a rule invented on the first evening. Touch a lamp to change its state, as a distracted apprentice would, and watch how far the error goes.',
    ),
    text: of => `    <h2>${both('Che cosa si può cercare', 'What one can look for')}</h2>
    <p>${both(
      `Con due lampade osservate da ciascuno quasi tutto si ferma, e il resto ripete una breve figura. Il registro mostra a sinistra la regione immobile, e a destra le poche colonne che continuano a cambiare. Si porti il cursore a tre, poi a quattro. La figura si allunga fino a perdersi, e un solo errore raggiunge mezza isola. Il ${of('ordine')} spiega perché la soglia si trovi proprio a due, e come si sposti quando gli apprendisti preferiscono una delle due risposte.`,
      `When each watches two lamps almost everything comes to rest, and the remainder repeats a short pattern. The logbook shows the still region on the left, and on the right the few columns that go on changing. Move the slider to three, then to four. The pattern grows longer until it is lost, and a single error reaches half the island. ${of('ordine').replace('>chapter', '>Chapter')} explains why the threshold lies exactly at two, and how it shifts when the apprentices prefer one of the two answers.`,
    )}</p>
    <p>${both(
      'Con regole annidate un apprendista interroga le lampade in ordine, e la prima che si trova in un certo stato decide per tutte. Il bosco resta tranquillo anche quando ciascuno ne osserva sei. Le regole ricavate dagli esperimenti sui geni sono in gran parte di questo tipo.',
      'With nested rules an apprentice questions the lamps in order, and the first that is found in a certain state decides for all. The wood stays calm even when each watches six. The rules obtained from experiments on genes are for the most part of this kind.',
    )}</p>
    <h2>${both('Una mappa con i suoi bacini', 'A map with its basins')}</h2>
    <p>${both(
      `Fino a dieci lampade si possono seguire tutti gli stati, che sono al più 1.024. La mappa mostra che molte sere diverse conducono alla stessa figura, come i versanti di una valle allo stesso fiume. Un errore sposta la rete in un altro punto. Se il punto appartiene al medesimo bacino la figura ritorna, e un osservatore direbbe che la rete si è corretta. Se appartiene a un altro la figura cambia per sempre. Kauffman vide nei bacini i tipi di cellula di un organismo, che hanno gli stessi geni e ne tengono accesi alcuni diversi. Il numero delle figure non segue la legge che egli aveva proposto, e il ${of('ordine')} racconta come lo si è scoperto.`,
      `With up to ten lamps all the states can be followed, which are at most 1,024. The map shows that many different evenings lead to the same pattern, as the slopes of a valley lead to the same river. An error moves the network to another point. If the point belongs to the same basin the pattern returns, and an observer would say that the network has corrected itself. If it belongs to another the pattern changes for ever. In the basins Kauffman saw the cell types of an organism, which have the same genes and keep different ones lit. The number of patterns does not follow the law that he had proposed, and ${of('ordine')} tells how this was found out.`,
    )}</p>
    <p>${both(
      `Nessuna lampada conosce la figura, e nessuna misura quanto se ne allontani. Il ritorno dipende dalla forma dei bacini. È un ordine che si riceve senza selezione e senza progetto, e per questo il ${of('regolatori')} lo distingue da una regolazione.`,
      `No lamp knows the pattern, and none measures how far it has strayed from it. The return depends on the shape of the basins. It is an order received without selection and without design, and for this reason ${of('regolatori')} distinguishes it from a regulation.`,
    )}</p>`,
  });
