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
    hook: it`uncino`,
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
