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

export const laboratoryPages = () => [lampsPage(), planetPage()];
