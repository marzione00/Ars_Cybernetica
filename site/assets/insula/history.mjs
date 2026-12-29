// What each experiment tells: where and when it was made, what is asked of the reader, what is written when a step has been
// made, the comparison between what was found then and what happens here. The sources are in docs/fonti.md.
import { it } from '../common/i18n.mjs';
import { number, percent, whole } from '../common/numbers.mjs';

const round = value => percent(value, 0);

/** steps: for each step what is asked, and what is written of it, given the notebook and the year. */
export const HISTORY = {
  krakatoa: {
    title: it`La recolonizzazione di Krakatoa`,
    when: it`Stretto della Sonda, 1883-1930`,
    story: [
      it`Nell’agosto del 1883 un’eruzione coprì di cenere rovente ciò che rimaneva di Krakatoa. Tre anni dopo vi crescevano undici specie di felci. Nel 1897 l’interno era una prateria, e verso il 1930 un bosco.`,
      it`Quaranta chilometri di mare separano dalla costa l’isola del laboratorio, che è di roccia nuda. Si lascia trascorrere il tempo, e si annota l’ordine degli arrivi.`,
    ],
    steps: {
      ferns: [
        it`Avviare il tempo, e attendere le prime felci.`,
        (_, year) => it`Le felci si sono diffuse nell’anno ${whole(year)}.`,
      ],
      meadow: [
        it`Attendere che l’erba copra metà dell’isola.`,
        (_, year) => it`La prateria copre metà dell’isola nell’anno ${whole(year)}.`,
      ],
      forest: [
        it`Attendere che i lecci ne coprano metà.`,
        (_, year) => it`Il bosco copre metà dell’isola nell’anno ${whole(year)}.`,
      ],
    },
    then: it`Krakatoa ebbe le felci dopo tre anni, la prateria dopo quattordici, il bosco dopo più di quaranta.`,
    here: (_, [ferns, meadow, forest]) =>
      it`Qui occorrono ${whole(ferns)}, ${whole(meadow)} e ${whole(forest)} anni. La cenere diventa terreno più facilmente del basalto, e ai tropici le piante crescono in ogni stagione. L’ordine delle specie è lo stesso, perché ciascuna prepara il terreno del quale ha bisogno la successiva.`,
  },
  surtsey: {
    title: it`I gabbiani di Surtsey`,
    when: it`Islanda, dal 1963`,
    story: [
      it`Surtsey emerse dal mare nel novembre del 1963. Per vent’anni la lava e la sabbia, prive di azoto, ospitarono una decina di specie di piante. Nel 1985 cominciò a nidificarvi una colonia di gabbiani.`,
      it`L’isola del laboratorio ha quattordici anni, e il suo terreno si forma con estrema lentezza. Una seconda isola, uguale alla prima, rimarrà senza gabbiani e servirà da confronto.`,
    ],
    steps: {
      gulls: [it`Introdurre i gabbiani sulla costa.`, () => it`I primi gabbiani hanno fatto il nido.`],
      colony: [
        it`Attendere che i nidi siano sessanta.`,
        (_, year) => it`I nidi sono sessanta nell’anno ${whole(year)}.`,
      ],
      guano: [
        it`Attendere che il verde intorno ai nidi si distingua da quello del resto dell’isola.`,
        ({ inside, outside }) =>
          it`Copertura delle piante: ${round(inside)} intorno ai nidi, ${round(outside)} altrove.`,
      ],
    },
    then: it`A Surtsey le piante coprono nove decimi del suolo dentro la colonia, e meno di un decimo all’esterno. Il guano vi porta circa quaranta volte l’azoto che arriverebbe dall’aria.`,
    here: ({ inside, outside }) =>
      it`Qui la differenza è ${round(inside)} contro ${round(outside)}. Proseguendo si attenua, perché anche i licheni formano terreno e la colonia si allarga. Una sola specie ha modificato l’isola per quasi tutte le altre.`,
  },
  matteo: {
    title: it`Le renne di San Matteo`,
    when: it`Mare di Bering, 1944-1966`,
    story: [
      it`Nel 1944 ventinove renne furono portate su un’isola disabitata e priva di lupi. Nel 1963 erano circa seimila, e tre anni più tardi quarantadue. Il pascolo era esaurito, e un inverno eccezionale fece il resto.`,
      it`Nel laboratorio il posto delle renne è occupato dalle capre, e l’isola è un prato. Si osserva dapprima il branco senza intervenire, poi si cerca il prelievo più alto che esso sopporta.`,
    ],
    steps: {
      landing: [it`Introdurre le capre.`, () => it`Dieci capre pascolano sull’isola.`],
      level: [
        it`Attendere che il loro numero si fermi.`,
        ({ level }) => it`Il branco si è fermato intorno a ${whole(level)} capre.`,
      ],
      harvest: [
        it`Regolare il prelievo in modo che per otto anni renda almeno un quarto di quel numero.`,
        ({ hunting, taken }) =>
          it`Con un prelievo di ${round(hunting)} si ottengono ${whole(taken)} capre all’anno.`,
      ],
      collapse: [
        it`Aumentare ancora il prelievo, e osservarne l’effetto.`,
        ({ beyond }) => it`Con un prelievo di ${round(beyond)} il branco si è ridotto a meno di un decimo.`,
      ],
    },
    then: it`A San Matteo nessuno cacciava, e la caduta venne dalla fame unita all’inverno. Qui l’erba ricresce ogni anno, gli inverni si somigliano, e il branco si ferma senza cadere.`,
    here: ({ taken }) =>
      it`Il raccolto massimo, che qui ha superato ${whole(Math.floor(taken / 10) * 10)} capre all’anno, si ottiene con un prelievo di poco inferiore a quello che distrugge il branco. Fino a quella soglia il raccolto continua ad aumentare, e nulla annuncia il limite.`,
  },
  fernandez: {
    title: it`Capre e cani a Juan Fernández`,
    when: it`Oceano Pacifico, dal racconto di Townsend del 1786`,
    story: [
      it`Secondo Joseph Townsend gli Spagnoli sbarcarono una coppia di levrieri su un’isola piena di capre, per privare i corsari della carne. Le capre si ritirarono sulle rocce scoscese, e fra le due specie si stabilì un nuovo genere di equilibrio.`,
      it`Sull’isola del laboratorio le rupi di ponente sono accessibili alle capre e non ai cani. Una seconda isola rimarrà senza cani.`,
    ],
    steps: {
      dogs: [it`Introdurre i cani.`, ({ before }) => it`Vi erano ${whole(before)} capre.`],
      fall: [
        it`Attendere che le capre si riducano a un quarto.`,
        ({ crags }, year) =>
          it`Nell’anno ${whole(year)} le capre sono un quarto, e la parte che si trova sulle rupi è ${round(crags)}.`,
      ],
      pursuit: [
        it`Attendere che siano trascorsi ventotto anni dall’arrivo dei cani.`,
        ({ mean }) => it`Le due specie convivono, con ${whole(mean)} capre in media.`,
      ],
      crags: [
        it`Aprire le rupi ai cani, dal pannello «Ambiente». Se i cani mancano, introdurne altri.`,
        (_, year) => it`Nell’anno ${whole(year)} sono scomparse le capre, e dopo di esse i cani.`,
      ],
    },
    then: it`Townsend riferiva ciò che aveva letto, e non risulta che avesse visto l’isola. La prova venne nel 1934 da una provetta di Georgij Gause, nella quale un predatore microscopico trovò tutte le prede, le mangiò e morì di fame. Con un rifugio la preda si salvava.`,
    here: ({ before, mean }) =>
      it`Qui il rifugio conserva entrambe le specie, perché le capre devono scendere a pascolare. Da ${whole(before)} passano a ${whole(mean)}, e l’erba ricresce.`,
  },
  paine: {
    title: it`La stella di Paine`,
    when: it`Stato di Washington, 1963`,
    story: [
      it`Robert Paine staccò le stelle marine da un tratto di scoglio, e lasciò intatto un tratto vicino. Senza il loro predatore le cozze scesero verso il mare e coprirono la roccia.`,
      it`Intorno all’isola del laboratorio dodici specie si dividono la roccia fra le maree. Una seconda isola conserverà le stelle.`,
    ],
    steps: {
      stars: [
        it`Togliere le stelle marine.`,
        ({ before }) => it`Le specie sulla roccia erano ${whole(before)}.`,
      ],
      mussels: [
        it`Attendere che le cozze coprano tre quarti della roccia.`,
        (_, year) => it`Le cozze coprono tre quarti della roccia nell’anno ${whole(year)}.`,
      ],
      species: [
        it`Attendere che le specie si riducano a un terzo.`,
        ({ before, after }) => it`Specie sulla roccia: ${whole(before)} prima, ${whole(after)} dopo.`,
      ],
    },
    then: it`Nel tratto senza stelle le specie passarono da quindici a otto. Scomparvero anche alghe che nessuna stella aveva mai mangiato, e Paine chiamò «chiave» una specie di questo genere.`,
    here: ({ before, after }) =>
      it`Qui passano da ${whole(before)} a ${whole(after)}. La perdita è maggiore, perché la roccia del modello è uniforme e uno scoglio possiede fessure che le cozze non occupano.`,
  },
  vedalia: {
    title: it`La coccinella degli agrumeti`,
    when: it`California, dal 1868 agli anni Quaranta`,
    story: [
      it`Nel 1868 comparve in California una cocciniglia australiana, che in vent’anni ridusse gli agrumeti allo stremo. Nell’inverno fra il 1888 e il 1889 fu introdotta una coccinella che se ne nutre, e l’insetto cessò di essere un problema.`,
      it`Negli anni Quaranta un insetticida sparso contro altri parassiti eliminò la coccinella. Nel laboratorio i lecci e le ginestre stanno al posto degli aranci, e una seconda isola rimarrà senza coccinelle.`,
    ],
    steps: {
      scales: [
        it`Introdurre le cocciniglie, e attendere che occupino un settimo dei posti.`,
        ({ before }) => it`Posti occupati dalle cocciniglie: ${round(before)}.`,
      ],
      ladybirds: [
        it`Introdurre le coccinelle, e attendere otto anni.`,
        ({ after }) => it`Posti nei quali le cocciniglie sono rimaste sole: ${percent(after)}.`,
      ],
      spray: [
        it`Spargere l’insetticida, e attendere.`,
        ({ again }) => it`Posti occupati dalle cocciniglie dopo l’insetticida: ${round(again)}.`,
      ],
    },
    then: it`Nella valle di San Joaquin la coccinella scomparve dai frutteti trattati con il DDT, e la cocciniglia ritornò. Un mezzo che colpisce insieme la preda e il predatore favorisce la preda, come Volterra aveva ricavato dalle proprie equazioni.`,
    here: ({ before, after, again }) =>
      it`Qui le cocciniglie occupavano ${round(before)} dei posti prima delle coccinelle, ${percent(after)} insieme a loro, ${round(again)} dopo l’insetticida. Su un’isola piccola e senza arrivi le due specie scompaiono entrambe entro un secolo, come nei vassoi con poche arance di Huffaker.`,
  },
  florida: {
    title: it`Gli isolotti della Florida`,
    when: it`Stati Uniti, 1966-1967`,
    story: [
      it`Daniel Simberloff ed Edward Wilson contarono gli insetti e i ragni di alcuni isolotti di mangrovie, li chiusero sotto un telone e li svuotarono con un insetticida. Volevano sapere se il numero delle specie sarebbe ritornato quello di prima.`,
      it`L’isola del laboratorio è coperta di lecci, e riceve insetti e ragni da una costa sulla quale ne vivono sessanta specie. Una seconda isola non sarà trattata.`,
    ],
    steps: {
      tent: [
        it`Spargere l’insetticida.`,
        ({ before }) => it`Le specie di insetti e ragni erano ${whole(before)}.`,
      ],
      return: [
        it`Attendere che le specie ritornino a nove decimi del numero iniziale.`,
        ({ after, years }) => it`Dopo ${whole(years)} anni le specie sono ${whole(after)}.`,
      ],
      farther: [
        it`Portare la distanza dalla costa ad almeno sessanta chilometri, e attendere sedici anni.`,
        ({ far }) => it`Alla nuova distanza le specie sono ${whole(far)} in media.`,
      ],
    },
    then: it`Dopo 250 giorni il numero era di nuovo vicino a quello iniziale, tranne che sull’isolotto più lontano dalla costa. Le specie erano in buona parte altre.`,
    here: ({ after, years, new: added, far }) =>
      it`Qui il ritorno ha richiesto ${whole(years)} anni, perché l’isola è più grande e più lontana dalla costa. Delle ${whole(after)} specie ritornate ${whole(added)} prima mancavano. A una distanza maggiore gli arrivi sono più rari, e il numero si ferma a ${whole(far)}.`,
  },
  savana: {
    title: it`Savana e foresta`,
    when: it`Regioni tropicali, 2011`,
    story: [
      it`Dove cadono da uno a due metri e mezzo di pioggia all’anno si trovano savane e foreste, a volte le une accanto alle altre. Carla Staver, Sally Archibald e Simon Levin mostrarono che a distinguerle è il fuoco. L’erba secca brucia e uccide gli alberi giovani, e l’ombra degli alberi impedisce all’erba di crescere.`,
      it`Le due isole del laboratorio ricevono la stessa pioggia, un metro e sei decimi all’anno. La prima è una foresta, la seconda una prateria. Il cursore della pioggia agisce su entrambe.`,
    ],
    steps: {
      same: [
        it`Attendere quarant’anni, e confrontare le due isole.`,
        ({ here, there }) =>
          it`Copertura dei lecci: ${round(here)} sulla prima isola, ${round(there)} sulla seconda.`,
      ],
      drought: [
        it`Diminuire la pioggia finché la foresta scompare.`,
        ({ low }) => it`La foresta è scomparsa con ${number(low, 1)} metri di pioggia.`,
      ],
      back: [
        it`Riportare la pioggia a 1,6 metri, e attendere trent’anni.`,
        () => it`Con la pioggia di prima la foresta non è ritornata.`,
      ],
      again: [
        it`Aumentare la pioggia finché la foresta ritorna.`,
        ({ high }) => it`La foresta è ritornata con ${number(high, 1)} metri di pioggia.`,
      ],
    },
    then: it`Nelle immagini dei satelliti le coperture intermedie sono rare, e nello stesso clima si trovano entrambi i paesaggi. La conferma del meccanismo può venire soltanto da osservazioni sul terreno.`,
    here: ({ low, high }) =>
      it`Qui la foresta scompare con ${number(low, 1)} metri e ritorna con ${number(high, 1)}. Fra le due soglie il paesaggio dipende dalla propria storia, e la pioggia non basta a prevederlo.`,
  },
};
