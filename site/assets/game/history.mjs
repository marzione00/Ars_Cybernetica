// What each scenario tells, in the order of its age: when it happens, how it opens, how it ends when its three goals have
// been reached, and what happened on the Earth. The sources are in docs/fonti.md.
import { it } from '../common/i18n.mjs';

/** path: the word that opens the scenario in the address of the page; ends: how it ends, where it is not as elsewhere. */
export const HISTORY = {
  faint: {
    path: 'sole-debole',
    title: it`Il Sole debole`,
    when: it`Quattro miliardi di anni fa`,
    story: [
      it`Il Sole dà un quarto di luce in meno di oggi, e l’isola è quasi gelata. Il lettore governa Fermenta, un microbo del fango che prende il carbonio e lascia metano.`,
      it`Un’unità di metano scalda quanto due di carbonio. Viridia intanto consuma carbonio, Messoria consuma metano, e l’aria si raffredda. L’isola vivrà se Fermenta saprà scaldarla in tempo.`,
    ],
    triumph: it`L’isola è tiepida`,
    won: it`Fermenta ha scaldato l’isola con ciò che abbandonava, e l’ha resa abitabile anche per le altre specie.`,
    earth: it`Quattro miliardi di anni fa la Terra riceveva un quarto di luce in meno, eppure aveva mari liquidi. Fra le spiegazioni vi è un’aria ricca di anidride carbonica e di metano. Secondo James Kasting microbi simili a Fermenta avrebbero potuto produrne abbastanza da impedire il gelo. La composizione di quell’aria resta incerta.`,
  },
  oxidation: {
    path: 'ossidazione',
    title: it`La Grande Ossidazione`,
    when: it`Due miliardi e quattrocento milioni di anni fa`,
    story: [
      it`Il lettore governa Viridia, un’alga che ha imparato a nutrirsi di luce e lascia ossigeno. Il mare è verde di ferro disciolto, e una foschia di metano tiene calda l’isola sotto un Sole ancora debole.`,
      it`Finché c’è ferro, il mare trattiene quell’ossigeno. Poi il metano comincerà a bruciare, e l’isola a raffreddarsi. Fermenta e Messoria non lo hanno mai incontrato, e ne saranno avvelenate.`,
    ],
    triumph: it`L’età dell’ossigeno`,
    won: it`Viridia ha cambiato l’aria senza rendere inabitabile l’isola, e la sua specie è la più diffusa. Nessuno l’aveva progettato.`,
    ends: {
      lost: it`Viridia si è estinta, e nessuno produce più ossigeno. Il mare tornerà verde di ferro.`,
      frozen: it`Bruciato il metano, mancava chi scaldasse l’aria. Il ghiaccio ha riflesso la luce ed è avanzato fino al mare.`,
      burnt: it`Il carbonio si è accumulato più rapidamente di quanto Viridia lo consumasse, e il calore ha superato ciò che la vita sopporta.`,
    },
    earth: it`Sulla Terra l’ossigeno comparve stabilmente nell’aria circa 2.400 milioni di anni fa, per opera delle alghe azzurre. Secondo Robert Kopp e i suoi colleghi la perdita del metano avrebbe potuto coprire il pianeta di ghiaccio in circa un milione di anni. Chi non sopportava l’ossigeno sopravvisse nel fango, dove vive tuttora.`,
  },
  union: {
    path: 'vita-in-comune',
    title: it`La vita in comune`,
    when: it`Fra due e un miliardo di anni fa`,
    story: [
      it`L’ossigeno si è diffuso ovunque, e avvelena chi non lo sa usare. Il lettore governa Anhela, che ha imparato a respirarlo. Fermenta vive nel fango, e ne è minacciata.`,
      it`Se le due specie si fondono, Anhela consuma l’ossigeno per entrambe e Fermenta smette di temerlo. Devono prima abitare lo stesso territorio, e qualcun altro potrebbe arrivare prima.`,
    ],
    triumph: it`Una cellula nuova`,
    won: it`Due specie che si contendevano il fango vivono ormai come una sola, e ciascuna abita dove prima non avrebbe resistito.`,
    earth: it`I mitocondri, nei quali le nostre cellule bruciano il nutrimento, discendono da batteri accolti in un’altra cellula. Holly Betts e i suoi colleghi collocano quell’incontro fra 2.053 e 1.210 milioni di anni fa. Lynn Margulis ne scrisse nel 1967, dopo una quindicina di rifiuti.`,
  },
  snowball: {
    path: 'terra-ghiacciata',
    title: it`La Terra ghiacciata`,
    when: it`Settecento milioni di anni fa`,
    story: [
      it`L’isola è fredda, e il ghiaccio riflette la luce. Quando si estende raffredda l’aria ancora di più, e si ritira soltanto se il Tifone ha accumulato abbastanza carbonio.`,
      it`Il lettore governa Messoria, che consuma metano e lascia carbonio. La sua prosperità raffredda tutti, e qualche volta le converrà moderarsi.`,
    ],
    triumph: it`Il disgelo`,
    won: it`Messoria ha saputo fermarsi in tempo. Il ghiaccio si è ritirato, e la specie che lo favoriva è la più diffusa.`,
    earth: it`Rocce che hanno fra i sei e i settecento milioni di anni conservano i massi lasciati dai ghiacciai vicino all’equatore. Secondo Joseph Kirschvink la Terra ne uscì grazie ai vulcani, che per milioni di anni versarono anidride carbonica in un’aria nella quale le rocce, coperte di ghiaccio, non la consumavano più.`,
  },
  roots: {
    path: 'prime-foreste',
    title: it`Le prime foreste`,
    when: it`Trecentottanta milioni di anni fa`,
    story: [
      it`L’aria è calda e satura di carbonio. Il lettore governa Textoria, che scioglie le pietre con il carbonio e ne ricava sali.`,
      it`Togliere carbonio rinfresca l’isola, e per un tratto giova a tutti. Textoria può però spingersi troppo oltre, e Nubilia trasforma i suoi sali in nubi che raffreddano ancora.`,
    ],
    triumph: it`L’ombra delle foreste`,
    won: it`Textoria ha rinfrescato l’isola, e si è fermata prima del gelo.`,
    earth: it`Quando comparvero le prime foreste, circa trecentottanta milioni di anni fa, le radici attaccarono il suolo in profondità. L’anidride carbonica diminuì, e con ogni probabilità ciò contribuì a una lunga epoca glaciale. Gli alberi vi avevano guadagnato potassio.`,
  },
  traps: {
    path: 'grande-moria',
    title: it`La grande moria`,
    when: it`Duecentocinquantadue milioni di anni fa`,
    story: [
      it`Il Tifone si è spaccato. Le colate coprono i territori che lo circondano, scaldano l’aria e ne tolgono ossigeno. Il territorio che ne sarà coperto si illumina di viola.`,
      it`Il lettore governa Anhela, che di quell’ossigeno vive. Sull’isola abitano sei specie, e nessuna deve andare perduta.`,
    ],
    triumph: it`Nessuno è perduto`,
    won: it`Le colate si sono fermate, e le sei specie sono ancora sull’isola. Sulla Terra andò molto peggio.`,
    earth: it`Alla fine del Permiano, circa 252 milioni di anni fa, enormi eruzioni nell’attuale Siberia scaldarono la Terra. Justin Penn e i suoi colleghi hanno calcolato che gli oceani perdettero circa l’ottanta per cento dell’ossigeno. Si stima che sia scomparso il novantasei per cento delle specie marine.`,
  },
  impact: {
    path: 'asteroide',
    title: it`La notte dell’asteroide`,
    when: it`Sessantasei milioni di anni fa`,
    story: [
      it`Alla fine del terzo turno un asteroide cadrà sull’isola. Distruggerà il territorio illuminato di viola, e dimezzerà la popolazione di quelli vicini.`,
      it`Il lettore governa Viridia, che vive di luce. Per quattro turni la polvere le lascerà ben poco cibo. Conviene arrivarvi numerosi, e quando manca la luce può convenire moderarsi.`,
    ],
    triumph: it`Il mattino dopo`,
    won: it`Viridia ha attraversato la notte, e al ritorno della luce era pronta a diffondersi.`,
    earth: it`L’asteroide di Chicxulub cadde sessantasei milioni di anni fa. Secondo i calcoli di Cem Berk Senel e dei suoi colleghi la polvere finissima sollevata dall’urto sospese la fotosintesi per circa 620 giorni. Scomparvero tre quarti delle specie, e con esse tutti i dinosauri tranne gli uccelli.`,
  },
  queen: {
    path: 'regina-rossa',
    title: it`La corsa della Regina Rossa`,
    when: it`In ogni tempo`,
    story: [
      it`A ogni turno un virus cerca la specie più diffusa, e la colpisce dove è più fitta. Vi distrugge tutte le sue colonie, e ne uccide una in ogni territorio vicino.`,
      it`Il lettore governa Fermenta. Chi è in testa ha più da perdere, e deve cambiare per restarvi. Le mutazioni sono quattro.`,
    ],
    triumph: it`Di corsa, e ancora in testa`,
    won: it`Fermenta ha resistito a un virus che non smetteva di cercarla, e per restare dov’era ha dovuto cambiare quattro volte.`,
    earth: it`Leigh Van Valen chiamò «Regina Rossa» la corsa di chi deve mutare senza sosta per non arretrare rispetto agli altri. Curtis Suttle stima che nei mari i virus uccidano ogni giorno circa un quinto della massa dei microbi. Si ritiene che colpiscano di preferenza le specie più numerose, e che così impediscano a una sola di occupare tutto.`,
  },
  fire: {
    path: 'eta-del-fuoco',
    title: it`L’età del fuoco`,
    when: it`Oggi`,
    story: [
      it`Sulla riva qualcuno ha scoperto che le foreste sepolte bruciano. A ogni turno l’aria riceve più carbonio di prima, e l’isola si scalda.`,
      it`Il lettore governa Textoria, che lega il carbonio alla pietra. Da sola non basterà, e dovrà lasciare spazio a chi raffredda l’aria con lei.`,
    ],
    triumph: it`Il fuoco sotto controllo`,
    won: it`Il carbonio non cresce più come i fuochi vorrebbero. L’isola ha guadagnato tempo, e i fuochi sono ancora accesi.`,
    earth: it`Nel 1750 l’aria conteneva circa 278 parti per milione di anidride carbonica, nel 2025 circa 425. Le rocce la consumano, in tempi assai più lunghi dei nostri. Timothy Lenton e Bruno Latour hanno chiamato Gaia 2.0 una Terra nella quale una parte della regolazione sia consapevole.`,
  },
  evening: {
    path: 'sera-del-sole',
    title: it`La sera del Sole`,
    when: it`Fra un miliardo di anni`,
    story: [
      it`Il Sole è cresciuto, e a ogni turno scalda di più. Togliere carbonio dall’aria rinfresca l’isola, e insieme affama chi se ne nutre.`,
      it`Il lettore governa Nubilia, che trasforma i sali in nubi. Senza Textoria non avrebbe sali, e senza le altre specie Textoria non avrebbe carbonio.`,
    ],
    triumph: it`Una lunga sera`,
    won: it`L’isola ha retto per dodici turni un Sole che cresceva. La temperatura dipendeva da tutte le specie, e nessuna la governava.`,
    earth: it`Il Sole diventa lentamente più luminoso. Ken Caldeira e James Kasting calcolarono nel 1992 che una vita fondata sulle piante potrebbe durare ancora fra 900 e 1.500 milioni di anni, finché verrà meno l’anidride carbonica o il calore sarà eccessivo. Che le nubi possano rimediarvi, come fa Nubilia, è un’ipotesi che le misure non hanno confermato.`,
  },
};
