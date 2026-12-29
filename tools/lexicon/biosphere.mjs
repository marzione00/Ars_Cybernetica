// The notions of the last two parts, on Gaia theory, the climate, and the comparison of regulators. See regulation.mjs.
export const BIOSPHERE = [
  {
    id: 'ecosistema',
    term: ['Ecosistema', 'Ecosystem'],
    about: [
      'L’insieme dei viventi di un luogo e delle condizioni fisiche con le quali scambiano energia e materia. Arthur Tansley introdusse la parola nel 1935, discutendo se un bosco fosse un organismo.',
      'The set of the living things of a place and of the physical conditions with which they exchange energy and matter. Arthur Tansley introduced the word in 1935, while discussing whether a forest was an organism.',
    ],
    elsewhere: [
      'Il sistema della cibernetica, con i confini scelti da chi lo studia.',
      'The system of cybernetics, with boundaries chosen by whoever studies it.',
    ],
    see: ['gaia#bosco'],
    near: ['gaia', 'successione', 'ciclo-biogeochimico'],
  },
  {
    id: 'gaia',
    term: ['Ipotesi di Gaia', 'Gaia hypothesis'],
    about: [
      'La proposta di James Lovelock e Lynn Margulis per la quale i viventi e il loro ambiente formano un sistema che mantiene la Terra abitabile. Sotto lo stesso nome si trovano affermazioni di forza molto diversa, dalla semplice influenza fino allo scopo.',
      'The proposal of James Lovelock and Lynn Margulis by which living things and their environment form a system that keeps the Earth habitable. Under the same name one finds claims of very different strength, from mere influence up to purpose.',
    ],
    elsewhere: [
      'L’omeostasi trasferita da un corpo a un pianeta. Il confronto si arresta alla selezione, perché di pianeti che si riproducono non se ne conoscono.',
      'Homeostasis carried over from a body to a planet. The comparison stops at selection, because no planets that reproduce are known.',
    ],
    see: ['gaia#cinque', 'gaia#paragone'],
    near: ['omeostasi', 'margherite', 'osservatore'],
  },
  {
    id: 'disequilibrio',
    term: ['Disequilibrio chimico', 'Chemical disequilibrium'],
    about: [
      'La presenza insieme di sostanze che dovrebbero reagire e scomparire, come l’ossigeno e il metano nell’aria terrestre. Lovelock lo propose come segno di vita riconoscibile da lontano.',
      'The joint presence of substances that should react and disappear, like oxygen and methane in the air of the Earth. Lovelock proposed it as a sign of life that can be recognized from afar.',
    ],
    elsewhere: [
      'La differenza di potenziale fra i due lati di una membrana, che scompare quando la cellula muore.',
      'The difference of potential between the two sides of a membrane, which vanishes when the cell dies.',
    ],
    see: ['gaia#marte', 'gaia#aria'],
    near: ['struttura-dissipativa', 'gaia'],
  },
  {
    id: 'osservatore',
    term: ['Selezione dell’osservatore', 'Observer selection'],
    about: [
      'La distorsione dovuta al fatto che un pianeta può essere studiato dai propri abitanti soltanto se è rimasto abitabile. La sua lunga storia favorevole è quindi compatibile anche con la fortuna.',
      'The bias due to the fact that a planet can be studied by its own inhabitants only if it has remained habitable. Its long favourable history is therefore compatible with luck as well.',
    ],
    elsewhere: [
      'Gli aerei tornati dalle missioni, che mostrano i colpi sopportabili, e le imprese longeve dalle quali si pretende di ricavare una regola del successo.',
      'The aircraft that came back from their missions, which show the hits that can be borne, and the long-lived firms from which one claims to draw a rule of success.',
    ],
    see: ['gaia#osservatore', 'gaia#pianeti'],
    near: ['gaia', 'selezione'],
  },
  {
    id: 'margherite',
    term: ['Mondo delle margherite', 'Daisyworld'],
    about: [
      'Il modello di Watson e Lovelock nel quale due varietà di fiori, chiari e scuri, mantengono quasi costante la temperatura di un pianeta mentre la sua stella si scalda. Nessuna delle due persegue questo risultato.',
      'The model of Watson and Lovelock in which two varieties of flowers, light and dark, keep the temperature of a planet almost constant while its star grows warmer. Neither of them pursues this result.',
    ],
    elsewhere: [
      'Due regolatori parziali, ciascuno efficace in una sola direzione, che insieme coprono entrambe.',
      'Two partial regulators, each effective in one direction only, which together cover both.',
    ],
    see: ['daisyworld#fiori', 'daisyworld#segni'],
    near: ['gaia', 'albedo', 'esclusione-competitiva'],
  },
  {
    id: 'albedo',
    term: ['Albedo', 'Albedo'],
    about: [
      'La parte della luce che una superficie riflette. La neve ne riflette molta e il mare poca, perciò lo scioglimento dei ghiacci accresce il calore assorbito.',
      'The part of the light that a surface reflects. Snow reflects much of it and the sea little, so the melting of ice increases the heat absorbed.',
    ],
    elsewhere: [
      'Il colore delle margherite e la chioma scura di una foresta, attraverso i quali i viventi modificano la temperatura del luogo in cui crescono.',
      'The colour of the daisies and the dark canopy of a forest, through which living things change the temperature of the place where they grow.',
    ],
    see: ['daisyworld#fiori', 'instabilita#calore'],
    near: ['margherite', 'terra-ghiacciata', 'retroazione-positiva'],
  },
  {
    id: 'costruzione-nicchia',
    term: ['Costruzione della nicchia', 'Niche construction'],
    about: [
      'La modificazione dell’ambiente da parte di chi vi abita, con effetti sulla selezione propria e altrui. I castori, i lombrichi e gli alberi che formano il terreno ne sono esempi.',
      'The modification of the environment by those who live in it, with effects on their own selection and on that of others. Beavers, earthworms and the trees that form the soil are examples.',
    ],
    elsewhere: [
      'La facilitazione osservata su tempi lunghi, e il principio sul quale l’ipotesi di Gaia fonda le proprie versioni più prudenti.',
      'Facilitation observed over long times, and the principle on which the Gaia hypothesis founds its more prudent versions.',
    ],
    see: ['daisyworld#adattarsi', 'comunita#terra'],
    near: ['facilitazione', 'nicchia', 'gaia'],
  },
  {
    id: 'termostato-rocce',
    term: ['Termostato delle rocce', 'Weathering thermostat'],
    about: [
      'L’anello per il quale un clima più caldo e piovoso consuma più rapidamente le rocce, sottrae anidride carbonica all’aria e finisce per raffreddarsi. Agisce in centinaia di migliaia di anni.',
      'The loop by which a warmer and wetter climate weathers the rocks faster, takes carbon dioxide out of the air and ends up cooling. It acts over hundreds of thousands of years.',
    ],
    elsewhere: [
      'Il regolatore di Watt, con il calore al posto della velocità. Il termostato è lento, e davanti alle emissioni di un secolo è come se mancasse.',
      'The governor of Watt, with heat in place of speed. The thermostat is slow, and before the emissions of a century it is as if it were missing.',
    ],
    see: ['cicli#valvola', 'cicli#pazienza'],
    near: ['scarto', 'retroazione-negativa', 'ciclo-biogeochimico'],
  },
  {
    id: 'ciclo-biogeochimico',
    term: ['Ciclo biogeochimico', 'Biogeochemical cycle'],
    about: [
      'Il percorso di un elemento fra i viventi, l’aria, l’acqua e le rocce. Un atomo di carbonio o di azoto viene usato molte volte prima di finire sepolto in un sedimento.',
      'The path of an element among living things, air, water and rocks. An atom of carbon or nitrogen is used many times before it ends up buried in a sediment.',
    ],
    elsewhere: [
      'La memoria che un sistema operativo assegna, recupera e assegna di nuovo.',
      'The memory that an operating system assigns, recovers and assigns again.',
    ],
    see: ['cicli#giro', 'simbiosi#scarti'],
    near: ['redfield', 'termostato-rocce', 'iperciclo'],
  },
  {
    id: 'redfield',
    term: ['Rapporto di Redfield', 'Redfield ratio'],
    about: [
      'La proporzione quasi costante fra azoto e fosforo nel mare profondo, vicina a quella del plancton. Si mantiene per la concorrenza fra microbi che fissano l’azoto dell’aria e microbi che ne hanno bisogno già disciolto.',
      'The almost constant proportion of nitrogen to phosphorus in the deep sea, close to that of plankton. It is maintained by the competition between microbes that fix the nitrogen of the air and microbes that need it already dissolved.',
    ],
    elsewhere: [
      'Una regolazione prodotta da interessi privati, nella quale nessuno dei concorrenti misura la grandezza che risulta costante.',
      'A regulation produced by private interests, in which none of the competitors measures the quantity that turns out constant.',
    ],
    see: ['cicli#azoto'],
    near: ['ciclo-biogeochimico', 'esclusione-competitiva'],
  },
  {
    id: 'isteresi',
    term: ['Isteresi', 'Hysteresis'],
    about: [
      'La dipendenza dello stato dalla storia oltre che dalle condizioni presenti. Il valore che fa passare un sistema da uno stato all’altro è diverso da quello che lo fa ritornare.',
      'The dependence of the state on history as well as on present conditions. The value that makes a system pass from one state to the other differs from the one that makes it return.',
    ],
    elsewhere: [
      'Una foresta perduta per la siccità che non ritorna con la pioggia di prima, un’infiammazione che continua senza la sua causa, un ferro che rimane magnetizzato.',
      'A forest lost to drought that does not return with the rain of before, an inflammation that goes on without its cause, a piece of iron that stays magnetized.',
    ],
    see: ['autoimmunita#ritorno', 'instabilita#andata', 'comunita#assetti'],
    near: ['stati-alternativi', 'punto-di-non-ritorno'],
  },
  {
    id: 'punto-di-non-ritorno',
    term: ['Punto di non ritorno', 'Tipping point'],
    about: [
      'La soglia oltre la quale uno stato cessa di esistere come equilibrio, e il sistema si trasferisce in un altro. Un piccolo cambiamento delle condizioni produce allora un grande cambiamento dello stato.',
      'The threshold beyond which a state ceases to exist as an equilibrium, and the system moves to another. A small change in the conditions then produces a large change in the state.',
    ],
    elsewhere: [
      'Il prelievo che supera di poco il massimo sostenibile, il clima che si ghiaccia, il fondale di alghe invaso dai ricci.',
      'The harvest that slightly exceeds the maximum sustainable one, the climate that freezes, the kelp bed invaded by sea urchins.',
    ],
    see: ['instabilita#andata', 'instabilita#ricci'],
    near: ['isteresi', 'rallentamento-critico', 'prelievo-massimo'],
  },
  {
    id: 'rallentamento-critico',
    term: ['Rallentamento critico', 'Critical slowing down'],
    about: [
      'L’aumento del tempo che un sistema impiega a riprendersi da un piccolo disturbo quando si avvicina a una soglia. Si manifesta con oscillazioni più ampie e più persistenti, e può servire da avviso.',
      'The increase in the time that a system takes to recover from a small disturbance as it approaches a threshold. It shows itself in wider and more persistent fluctuations, and can serve as a warning.',
    ],
    elsewhere: [
      'La misura del margine di stabilità di un regolatore, che i tecnici ricavano dalla risposta a un colpo leggero.',
      'The measure of the stability margin of a regulator, which engineers derive from its response to a light blow.',
    ],
    see: ['instabilita#segnale', 'instabilita#uscita'],
    near: ['punto-di-non-ritorno', 'ritardo'],
  },
  {
    id: 'terra-ghiacciata',
    term: ['Terra ghiacciata', 'Snowball Earth'],
    about: [
      'Lo stato nel quale il ghiaccio copre il pianeta fino ai tropici e riflette tanta luce da impedire il disgelo. La Terra vi si trovò più di seicento milioni di anni fa, e ne uscì quando l’anidride carbonica dei vulcani si fu accumulata.',
      'The state in which ice covers the planet down to the tropics and reflects so much light that thawing is prevented. The Earth was in it more than six hundred million years ago, and came out of it when the carbon dioxide of the volcanoes had built up.',
    ],
    elsewhere: [
      'Il secondo stato stabile di un interruttore, con un meccanismo di uscita molto più lento di quello d’ingresso.',
      'The second stable state of a switch, with a way out much slower than the way in.',
    ],
    see: ['instabilita#pietre', 'instabilita#uscita'],
    near: ['albedo', 'isteresi', 'termostato-rocce'],
  },
  {
    id: 'selezione',
    term: ['Selezione naturale', 'Natural selection'],
    about: [
      'Il processo per il quale i caratteri che favoriscono la riproduzione diventano più comuni. Richiede una sorgente di varietà, l’incontro con un ambiente indipendente e la moltiplicazione differenziale di ciò che riesce.',
      'The process by which the characters that favour reproduction become more common. It requires a source of variety, the encounter with an independent environment and the differential multiplication of what succeeds.',
    ],
    elsewhere: [
      'La seconda origine di un regolatore, fra il progetto e la proprietà del materiale. Un algoritmo genetico la impiega per trovare programmi che nessuno ha scritto.',
      'The second origin of a regulator, between design and the property of the material. A genetic algorithm employs it to find programs that nobody has written.',
    ],
    see: ['regolatori#condizioni', 'regolatori#fatica'],
    near: ['selezione-clonale', 'paesaggio-adattativo'],
  },
  {
    id: 'origini-regolazione',
    term: ['Le tre origini della regolazione', 'The three origins of regulation'],
    about: [
      'Il progetto, la selezione e la composizione del sistema. Un valore può restare costante perché qualcuno lo ha voluto, perché le forme che lo perdevano sono scomparse, oppure perché i legami esistenti lo rendono stabile.',
      'Design, selection and the make-up of the system. A value can stay constant because someone wanted it, because the forms that lost it have disappeared, or because the existing links make it stable.',
    ],
    elsewhere: [
      'Il regolatore di Watt, il sistema immunitario, il livello di un lago. Per la biosfera la questione è aperta.',
      'The governor of Watt, the immune system, the level of a lake. For the biosphere the question is open.',
    ],
    see: ['regolatori#riga', 'regolatori#biosfera'],
    near: ['selezione', 'auto-organizzazione', 'gaia'],
  },
];
