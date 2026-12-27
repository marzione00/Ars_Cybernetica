// The names of the forms and what is said of each of them in the gallery.
import { it } from '../common/i18n.mjs';

export const NAMES = {
  square: {
    block: it`blocco`,
    beehive: it`alveare`,
    boat: it`barca`,
    ship: it`nave`,
    tub: it`vasca`,
    loaf: it`pagnotta`,
    pond: it`stagno`,
    blinker: it`lampeggiatore`,
    toad: it`rospo`,
    pulsar: it`pulsar`,
    decathlon: it`pentadecathlon`,
    glider: it`aliante`,
    spaceship: it`astronave`,
    pentomino: it`pentomino R`,
    acorn: it`ghianda`,
    replicator: it`replicatore`,
    gun: it`cannone`,
  },
  hexagon: {
    pair: it`coppia`,
    triangle: it`triangolo`,
    clover: it`trifoglio`,
    top: it`trottola`,
    ring: it`anello`,
    glider: it`aliante`,
    rose: it`rosa`,
    crown: it`corona`,
    snowflake: it`fiocco`,
  },
};
/** The forms of the gallery, in their order, with a sentence for each. */
export const GALLERY = {
  square: {
    blinker: it`Tre caselle in fila, che a ogni generazione si mettono di traverso.`,
    pulsar: it`Quarantotto caselle che si ripetono ogni tre generazioni. Nasce da sé in molte partite.`,
    decathlon: it`Dieci caselle in fila diventano una figura di periodo quindici.`,
    glider: it`Ogni quattro generazioni è uguale, una casella più in basso e una più a destra.`,
    spaceship: it`Avanza di due caselle ogni quattro generazioni, metà della velocità massima.`,
    pentomino: it`Cinque caselle. Su un reticolo senza confini si calmano dopo 1.103 generazioni.`,
    acorn: it`Sette caselle. Su un reticolo senza confini l’agitazione dura 5.206 generazioni.`,
    gun: it`Il cannone di Gosper emette un aliante ogni trenta generazioni.`,
    replicator: it`Con un’altra regola, nella quale una casella si riempie anche accanto a sei vicine, si raddoppia ogni dodici generazioni.`,
  },
  hexagon: {
    pair: it`Due sassi vicini, che a ogni generazione si mettono di traverso. È la figura più comune.`,
    triangle: it`Tre sassi distanti che ruotano di mezzo giro a ogni generazione.`,
    top: it`Tre sassi che diventano quattro, e ritornano ogni quattro generazioni.`,
    ring: it`Sei sassi intorno a una colonna vuota, che ogni tre generazioni ritornano.`,
    glider: it`Dieci sassi che ogni cinque generazioni si ritrovano una colonna più in là.`,
    rose: it`Dodici sassi in cerchio, che crescono fino a sessantasei e ritornano dodici ogni quindici generazioni.`,
    crown: it`Ventiquattro sassi, con un periodo di dodici generazioni.`,
    snowflake: it`Un disegno con la simmetria di un cristallo di neve. Cambia aspetto a ogni generazione e la conserva, se il selciato è abbastanza grande.`,
  },
};

/** The challenges of the path: what is asked, a hint, and what is said to those who succeed. */
export const TASKS = {
  block: {
    title: it`Restare`,
    text: it`Sui quadrati, con quattro sassi, ottenere una figura che non cambi più.`,
    hint: it`Ogni sasso deve averne accanto due o tre, e nessun posto vuoto esattamente tre.`,
    done: it`È il blocco. Sugli esagoni una figura immobile non esiste, e il capitolo 4 dimostra perché.`,
  },
  pair: {
    title: it`Battere`,
    text: it`Sugli esagoni, con due sassi, ottenere una figura che ritorni ogni due generazioni.`,
    hint: it`Un posto vuoto si riempie quando ne tocca esattamente due.`,
    done: it`È la coppia, la figura che resta più spesso dopo un inizio a caso.`,
  },
  top: {
    title: it`Quattro tempi`,
    text: it`Con tre sassi ottenere una figura che ritorni uguale ogni quattro generazioni.`,
    hint: it`I tre sassi non si toccano. Uno si trova fra gli altri due, spostato da un lato.`,
    done: it`È la trottola, che ha ora tre sassi e ora quattro.`,
  },
  ring: {
    title: it`Tre tempi`,
    text: it`Con non più di sei sassi ottenere una figura che ritorni ogni tre generazioni.`,
    hint: it`Si lasci un posto vuoto nel mezzo.`,
    done: it`È l’anello. Con non più di sei sassi, in un cerchio di sette posti, tre è l’unico periodo dispari possibile.`,
  },
  twelve: {
    title: it`Dodici tempi`,
    text: it`Con cinque sassi ottenere una figura che ritorni ogni dodici generazioni.`,
    hint: it`Due sassi si toccano, e gli altri tre stanno a due passi, in modo da formare un arco.`,
    done: it`Fra i 435.897 modi di posare cinque sassi in un cerchio di sette posti, 648 danno questo periodo.`,
  },
  long: {
    title: it`Vita lunga`,
    text: it`Con quattro sassi, far durare il cambiamento almeno ${17} generazioni.`,
    hint: it`Due coppie di sassi, a tre passi l’una dall’altra.`,
    done: it`In un cerchio di sette posti nessun altro inizio con quattro sassi dura di più.`,
  },
  five: {
    title: it`Cinque sassi, molto rumore`,
    text: it`Sui quadrati, con cinque sassi, far durare il cambiamento almeno ${200} generazioni.`,
    hint: it`Tre sassi in colonna, uno accanto a quello di mezzo, uno accanto a quello in cima, dall’altra parte.`,
    done: it`È il pentomino che Conway seguì a mano. Su un reticolo senza confini si calma dopo 1.103 generazioni.`,
  },
  missing: {
    title: it`Il sasso che manca`,
    text: it`A questa figura manca un sasso. Con quello giusto si mette in cammino.`,
    hint: it`Si cerchi la simmetria. La figura intera è uguale alla propria immagine in uno specchio inclinato.`,
    done: it`È l’aliante. Ogni cinque generazioni si ritrova uguale, un posto più in là.`,
  },
  aim: {
    title: it`Mirare`,
    text: it`Un posto è acceso. Si posi l’aliante ad almeno ${16} passi, in modo che vi arrivi.`,
    hint: it`L’aliante avanza lungo una delle sei direzioni del selciato, e il comando «Gira» le percorre tutte.`,
    done: it`L’aliante ha portato un segnale da un luogo a un altro. È quanto serve per comunicare.`,
  },
  vanish: {
    title: it`Sparire`,
    text: it`Un aliante è in cammino. Se ne posi un secondo che lo incontri, e che non lasci nulla.`,
    hint: it`Si provi a mandarglielo incontro dalla direzione opposta, spostato di poco.`,
    done: it`I due segnali si sono cancellati. La maggior parte degli urti lascia invece qualche resto.`,
  },
  'one-pair': {
    title: it`Costruire con un urto`,
    text: it`Dall’incontro di due alianti deve restare una coppia, e niente altro.`,
    hint: it`I due devono venirsi incontro sulla stessa linea, e la loro distanza deve essere dispari.`,
    done: it`Un urto può depositare una figura dove si vuole. Una macchina che costruisce comincia da qui.`,
  },
  gate: {
    title: it`La porta`,
    text: it`Lasciato solo, l’aliante attraversa i posti accesi. Se ne posi un altro che lo fermi prima, senza lasciare nulla.`,
    hint: it`Il secondo aliante può arrivare di lato, e deve incontrare il primo entro trenta generazioni.`,
    done: it`Se A è l’aliante che c’era e B il secondo, i posti accesi rispondono «A e non B». Con molte porte come questa si compone qualunque calcolo.`,
  },
};
