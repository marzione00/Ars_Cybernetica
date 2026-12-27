// The match that explains the rules: always the same island, and for three turns what the reader is advised to do. The
// others choose by themselves, and on this island they always choose in the same way: tests/unit/guide.test.mjs checks
// that what is told here does happen.
import { it } from '../common/i18n.mjs';

export const SEED = 7131;
/** One step for each decision of the reader, who governs Viridia; the last has nothing to advise. */
export const GUIDE = [
  {
    choice: 'spread',
    text: it`Viridia vive nelle lagune, e ha quattro colonie in due territori. Le serve spazio. Si prenoti «Diffondersi», che ha soltanto tre posti.`,
  },
  {
    choice: 'adapt',
    text: it`Viridia preferisce 14 gradi, e l’aria ne ha 18. Con la seconda azione si prenoti «Adattarsi».`,
  },
  {
    choice: 3,
    text: it`Le azioni si compiono da sinistra a destra. Si scelga «Più caldo». Il triangolo giallo del pannello «Aria» si sposta verso la temperatura presente.`,
  },
  {
    choice: [27, 26],
    text: it`Si tocchino i due territori illuminati. In uno vive già Anhela, che respira l’ossigeno di Viridia e le rende carbonio. La vicinanza giova a entrambe.`,
  },
  {
    choice: 'till',
    text: it`La cenere del Tifone ha raffreddato l’aria, e nessuno poteva prevederlo. Dove Viridia viveva bene è nata un’altra colonia, e ogni colonia vale un punto. Ora si prenoti «Trasformare».`,
  },
  {
    choice: 'contend',
    text: it`Una laguna è un cattivo terreno per Anhela, che vi starà peggio di Viridia. Si prenoti «Contendere», che si compie dopo «Trasformare».`,
  },
  { choice: 27, text: it`Si tocchi il prato dove le due specie convivono. Diventerà una laguna.` },
  {
    choice: 27,
    text: it`Si tocchi lo stesso territorio. Viridia prende il posto di una colonia di Anhela.`,
  },
  {
    choice: 'join',
    text: it`Le due specie abitano ormai gli stessi territori, e l’una si nutre di ciò che l’altra lascia. Si prenoti «Fondersi». Per Lynn Margulis molte alleanze sono cominciate con una contesa.`,
  },
  {
    choice: 'rest',
    text: it`In due territori Viridia ha già quattro colonie, e con cinque può arrivare un virus. Si prenoti «Moderarsi», che per un turno la lascia com’è.`,
  },
  {
    choice: 1,
    text: it`Si scelga Anhela. Da ora ciascuna vivrà bene anche sul terreno dell’altra, come se l’avesse sempre accanto.`,
  },
  {
    text: it`Il virus ha trovato Textoria, che era la più fitta. Da qui si gioca liberi. Si tenga d’occhio la temperatura: sotto zero e sopra quaranta gradi perdono tutti.`,
  },
];
