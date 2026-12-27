// The two pages where one plays with the models of the third part: the planet that is built, and the game of the species.
// Their moving parts are filled by planet/main.mjs and by game/main.mjs; the text around them can be read without them.
import { both } from '../../site/assets/common/i18n.mjs';
import { CHAPTERS } from '../../site/assets/book/chapters.mjs';
import { NAME, page, place } from './frame.mjs';

/** A link to a chapter, by its path. */
const chapter = (where, path) => {
  const { number } = CHAPTERS.find(one => one.path === path);
  return `<a href="${where.home}${path}/">${both('capitolo', 'chapter')} ${number}</a>`;
};
const wait = both('La parte animata richiede JavaScript.', 'The animated part requires JavaScript.');

export function planetPage() {
  const where = place('pianeta.html', 'planet.html');
  const of = path => chapter(where, path);
  const title = both('Costruisci un pianeta', 'Build a planet');
  const main = `  <main class="play" id="testo">
    <h1>${title}</h1>
    <p class="lead">${both(
      'Un pianeta grande come la Terra gira intorno a una stella che in sei miliardi di anni accresce la propria luce di più della metà. Si scelga che cosa vi si trova, e si guardi per quanto tempo rimane abitabile.',
      'A planet as large as the Earth goes round a star whose light, in six billion years, increases by more than a half. Choose what is found on it, and watch for how long it remains habitable.',
    )}</p>
    <div id="planet"><p>${wait}</p></div>
    <h2>${both('Che cosa si può cercare', 'What one can look for')}</h2>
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
      'Il modello unisce le equazioni dei capitoli da 10 a 13, e ne conserva le semplificazioni. Il pianeta ha una sola temperatura. Mancano l’ossigeno, il metano, la deriva dei continenti e la perdita dell’acqua verso lo spazio, che metterebbe fine alla storia prima di quanto risulti qui. L’effetto dei microbi sulle rocce è fissato a quattro volte, un valore plausibile e incerto. I tempi servono dunque a confrontare un pianeta con un altro, e non sono previsioni.',
      'The model joins the equations of chapters 10 to 13, and keeps their simplifications. The planet has a single temperature. Oxygen, methane, the drift of the continents and the loss of water to space are missing, and the last would put an end to the story earlier than appears here. The effect of the microbes on the rocks is fixed at four times, a value that is plausible and uncertain. The times therefore serve to compare one planet with another, and are not predictions.',
    )}</p>
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${title} · ${NAME}`,
      description: both(
        'Vulcani, rocce, ghiaccio, microbi e margherite: per quanto tempo un pianeta resta abitabile.',
        'Volcanoes, rocks, ice, microbes and daisies: for how long a planet remains habitable.',
      ),
      styles: ['home/home', 'figures/figures', 'machine/machine', 'planet/planet'],
      script: 'planet/main',
      current: 'planet',
      main,
    }),
  ];
}
export function gamePage() {
  const where = place('gioco.html', 'game.html');
  const of = path => chapter(where, path);
  const title = both('Coabitanti', 'Cohabitants');
  const main = `  <main class="play" id="testo">
    <h1>${title}</h1>
    <p class="lead">${both(
      'Quattro specie si contendono gli esagoni di un’isola, e ciascuna si nutre di ciò che un’altra abbandona. Il lettore ne governa una. Vince chi raccoglie più punti in quattordici turni, purché alla fine l’isola sia ancora abitabile. Se gela o si scalda troppo perdono tutti.',
      'Four species contend for the hexagons of an island, and each feeds on what another leaves behind. The reader governs one of them. Whoever collects most points in fourteen turns wins, provided that at the end the island is still habitable. If it freezes or grows too hot everybody loses.',
    )}</p>
    <div id="game"><p>${wait}</p></div>
    <h2>${both('Le regole', 'The rules')}</h2>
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
    ).replace(/\*([^*]+)\*/, '<cite>$1</cite>')}</p>
  </main>`;
  return [
    where.file,
    page({
      where,
      title: `${title} · ${NAME}`,
      description: both(
        'Un gioco di specie che si contendono un’isola e ne condividono l’aria: se il clima si guasta perdono tutti.',
        'A game of species that contend for an island and share its air: if the climate is ruined everybody loses.',
      ),
      styles: ['home/home', 'planet/planet', 'game/game'],
      script: 'game/main',
      current: 'game',
      main,
    }),
  ];
}
