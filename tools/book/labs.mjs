// The pages of the laboratories. Their moving parts are filled in the browser, by the main.mjs of their folder; here is the
// text around them, which can be read without them.
import { both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS } from '../../site/assets/book/chapters.mjs';
import { LABS, NAME, page, place } from './frame.mjs';

/**
 * The page of a laboratory. name: that of LABS; lead: the first paragraph; text: given a function that writes the link to
 * a chapter, the sections that follow the moving part; part: the part of the book it belongs to, from 0.
 */
function laboratory({ name, lead, text, description, styles = [], part }) {
  const { files, title } = LABS.find(one => one.name === name);
  const where = place(...files);
  const chapter = path => {
    const { number } = CHAPTERS.find(one => one.path === path);
    return `<a href="${where.home}${path}/">${both('capitolo', 'chapter')} ${number}</a>`;
  };
  const main = `  <main class="page play" id="testo">
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
    <div id="${name}"><p>${both('La parte animata richiede JavaScript.', 'The animated part requires JavaScript.')}</p></div>
${text(chapter)}
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${title} · ${NAME}`,
      description,
      styles: ['common/page', ...styles, 'play/play', `${name}/${name}`],
      script: name + '/main',
      current: name,
      part,
      main,
    }),
  ];
}
const lifePage = () =>
  laboratory({
    name: 'life',
    part: 0,
    styles: ['figures/figures', 'machine/machine'],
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

const lampsPage = () =>
  laboratory({
    name: 'lamps',
    part: 0,
    styles: ['figures/figures', 'machine/machine'],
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
const planetPage = () =>
  laboratory({
    name: 'planet',
    part: 2,
    styles: ['figures/figures', 'machine/machine'],
    description: both(
      'Vulcani, rocce, ghiaccio, microbi e margherite: per quanto tempo un pianeta resta abitabile.',
      'Volcanoes, rocks, ice, microbes and daisies: for how long a planet remains habitable.',
    ),
    lead: both(
      'Un pianeta grande come la Terra gira intorno a una stella che in sei miliardi di anni accresce la propria luce di più della metà. Si scelga che cosa vi si trova, e si guardi per quanto tempo rimane abitabile.',
      'A planet as large as the Earth goes round a star whose light, in six billion years, increases by more than a half. Choose what is found on it, and watch for how long it remains habitable.',
    ),
    text: of => `    <h2>${both('Che cosa si può cercare', 'What one can look for')}</h2>
    <p>${both(
      `Con i soli vulcani e le sole rocce il pianeta resta abitabile per l’intera storia, sebbene nessuno vi abiti. È l’anello del ${of('cicli')}. Chi volesse attribuire alla vita la buona temperatura della Terra deve prima fare i conti con questo risultato.`,
      `With volcanoes and rocks alone the planet remains habitable for the whole story, although nobody inhabits it. This is the loop of ${of('cicli')}. Whoever wished to credit life with the good temperature of the Earth must first reckon with this result.`,
    )}</p>
    <p>${both(
      `Aggiungendo i microbi le rocce si consumano più in fretta, e il pianeta gela molte volte. La vita ha peggiorato la propria casa, come nell’ipotesi di Medea del ${of('autoimmunita')}. Raddoppiando i vulcani la stessa vita diventa innocua. Il suo effetto non è buono né cattivo in sé, e dipende da dove si trova il pianeta rispetto alla soglia del ${of('instabilita')}.`,
      `When microbes are added the rocks wear away faster, and the planet freezes many times. Life has made its own house worse, as in the Medea hypothesis of ${of('autoimmunita')}. When the volcanoes are doubled the same life becomes harmless. Its effect is neither good nor bad in itself, and depends on where the planet stands with respect to the threshold of ${of('instabilita')}.`,
    )}</p>
    <p>${both(
      `Le margherite del ${of('daisyworld')} attenuano le variazioni finché la temperatura resta vicina a quella che preferiscono, e muoiono quando servirebbero di più. Gli accidenti raddoppiano o dimezzano più volte il gas dell’aria a intervalli regolari, e ripetendo la storia con altri accidenti si ritrova la domanda del ${of('gaia')}, quanto debba alla fortuna un pianeta che è durato.`,
      `The daisies of ${of('daisyworld')} soften the variations as long as the temperature remains close to the one that they prefer, and die when they would be needed most. The accidents double or halve the gas of the air several times at regular intervals, and by repeating the story with other accidents one finds again the question of ${of('gaia')}, how much a planet that has lasted owes to luck.`,
    )}</p>
    <h2>${both('Che cosa manca', 'What is missing')}</h2>
    <p>${both(
      'Il modello unisce le equazioni dei capitoli da 11 a 14, e ne conserva le semplificazioni. Il pianeta ha una sola temperatura. Mancano l’ossigeno, il metano, la deriva dei continenti e la perdita dell’acqua verso lo spazio, che metterebbe fine alla storia prima di quanto risulti qui. L’effetto dei microbi sulle rocce è fissato a quattro volte, un valore plausibile e incerto. I tempi servono dunque a confrontare un pianeta con un altro, e non sono previsioni.',
      'The model joins the equations of chapters 11 to 14, and keeps their simplifications. The planet has a single temperature. Oxygen, methane, the drift of the continents and the loss of water to space are missing, and the last would put an end to the story earlier than appears here. The effect of the microbes on the rocks is fixed at four times, a value that is plausible and uncertain. The times therefore serve to compare one planet with another, and are not predictions.',
    )}</p>`,
  });
const gamePage = () =>
  laboratory({
    name: 'game',
    part: 2,
    description: both(
      'Un gioco di specie che si contendono un’isola e ne condividono l’aria: se il clima si guasta perdono tutti.',
      'A game of species that contend for an island and share its air: if the climate is ruined everybody loses.',
    ),
    lead: both(
      'Quattro specie si contendono gli esagoni di un’isola, e ciascuna si nutre di ciò che un’altra abbandona. Il lettore ne governa una. Vince chi raccoglie più punti in quattordici turni, purché alla fine l’isola sia ancora abitabile. Se gela o si scalda troppo perdono tutti.',
      'Four species contend for the hexagons of an island, and each feeds on what another leaves behind. The reader governs one of them. Whoever collects most points in fourteen turns wins, provided that at the end the island is still habitable. If it freezes or grows too hot everybody loses.',
    ),
    text: of => `    <h2>${both('Le regole', 'The rules')}</h2>
    <p>${both(
      'A ogni turno una specie fa una cosa sola. Può diffondersi in uno o due posti liberi, contendere un posto a chi vi si trova peggio, entrare a convivere con una specie alla quale è legata dal nutrimento, spostare la temperatura che preferisce, oppure moderarsi. Alla fine del turno ciascuna trasforma un gas in un altro, in proporzione ai posti che occupa e a quanto vi sta bene, e guadagna altrettanti punti. Chi vive male abbandona una parte dei posti.',
      'At every turn a species does a single thing. It can spread to one or two free places, contend a place with somebody who is worse off there, go and live together with a species to which it is tied by food, shift the temperature that it prefers, or restrain itself. At the end of the turn each transforms one gas into another, in proportion to the places that it occupies and to how well it lives there, and earns as many points. Whoever lives badly abandons a part of its places.',
    )}</p>
    <p>${both(
      'Una specie sta bene dove trova il suo terreno, un gas abbondante e una temperatura vicina a quella preferita. La compagnia di un’altra specie nello stesso posto giova a entrambe. Il carbonio e il metano scaldano, la stella cresce di un grado a ogni turno, e il Tifone emette ogni tanto gas oppure cenere.',
      'A species lives well where it finds its ground, an abundant gas and a temperature close to the one it prefers. The company of another species in the same place benefits both. Carbon and methane warm the air, the star grows by one degree at every turn, and Typhon now and then emits gas or ash.',
    )}</p>
    <h2>${both('La domanda', 'The question')}</h2>
    <p>${both(
      `Il gioco mette alla prova la domanda del libro. Nessuno governa l’isola, e ognuno cerca il proprio vantaggio. Può accadere che la temperatura si regoli ugualmente? Accade spesso quando ogni specie sta peggio al crescere del proprio effetto, che è la condizione delle margherite del ${of('daisyworld')}. Accade di rado quando ciascuna prospera nel clima che produce. Il ${of('regolatori')} discute i risultati di molte partite giocate senza lettori.`,
      `The game puts the question of the book to the test. Nobody governs the island, and each seeks its own advantage. Can the temperature regulate itself all the same? It often does when every species is worse off as its own effect grows, which is the condition of the daisies of ${of('daisyworld')}. It rarely does when each thrives in the climate that it produces. ${of('regolatori').replace('>chapter', '>Chapter')} discusses the results of many matches played without readers.`,
    )}</p>
    <p>${both(
      'Le regole, le specie e i disegni sono originali. L’idea di far contendere un territorio a gruppi di animali mentre il clima cambia ha un precedente illustre in *Dominant Species* di Chad Jensen, pubblicato da GMT Games nel 2010, che il lettore appassionato farà bene a cercare.',
      'The rules, the species and the drawings are original. The idea of making groups of animals contend for a territory while the climate changes has a distinguished precedent in *Dominant Species* by Chad Jensen, published by GMT Games in 2010, which the keen reader will do well to look for.',
    ).replace(/\*([^*]+)\*/, '<cite>$1</cite>')}</p>`,
  });

export const laboratoryPages = () => [lifePage(), lampsPage(), planetPage(), gamePage()];
