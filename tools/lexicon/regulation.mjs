// The notions of the first part, on machines that correct an error and on order that forms by itself. Each one: id, the
// term, what it means, what answers to it elsewhere, the sections that explain it, the notions that are near to it. Every
// text is a pair, in Italian and in English.
export const REGULATION = [
  {
    id: 'retroazione-negativa',
    term: ['Retroazione negativa', 'Negative feedback'],
    about: [
      'Legame circolare nel quale uno scostamento produce un effetto che lo riduce. È la condizione minima di ogni regolazione, e può esistere senza che alcuno l’abbia progettata.',
      'A circular link in which a deviation produces an effect that reduces it. It is the least condition of every regulation, and it can exist without anyone having designed it.',
    ],
    elsewhere: [
      'La dipendenza dalla densità in una popolazione, il consumo delle rocce in un pianeta che si scalda, la sudorazione in un corpo che si scalda.',
      'Density dependence in a population, the weathering of rocks on a planet that warms, sweating in a body that warms.',
    ],
    see: ['retroazione#scarto', 'retroazione#lago'],
    near: ['retroazione-positiva', 'dipendenza-densita', 'termostato-rocce'],
  },
  {
    id: 'retroazione-positiva',
    term: ['Retroazione positiva', 'Positive feedback'],
    about: [
      'Legame circolare nel quale uno scostamento produce un effetto che lo accresce. Da sola allontana un sistema dal punto in cui si trova, e unita a un freno può dargli due stati stabili.',
      'A circular link in which a deviation produces an effect that increases it. By itself it drives a system away from the point where it stands, and together with a brake it can give it two stable states.',
    ],
    elsewhere: [
      'Il ghiaccio che riflette la luce e raffredda la Terra, l’erba secca che propaga il fuoco e uccide gli alberi, l’infiammazione che richiama altre cellule.',
      'Ice that reflects light and cools the Earth, dry grass that spreads fire and kills the trees, inflammation that calls in more cells.',
    ],
    see: ['autoimmunita#innesco', 'instabilita#valle'],
    near: ['retroazione-negativa', 'isteresi', 'albedo'],
  },
  {
    id: 'riferimento',
    term: ['Valore di riferimento', 'Set point'],
    about: [
      'La grandezza con la quale un regolatore confronta ciò che misura. In una macchina è scritta da chi la costruisce, mentre in un organismo si ricava dal comportamento e può spostarsi, come accade nella febbre.',
      'The quantity with which a regulator compares what it measures. In a machine it is written by whoever builds it, while in an organism it is inferred from its behaviour and can move, as happens in fever.',
    ],
    elsewhere: [
      'Un lago, un bosco e un pianeta mantengono un livello senza possederne alcuno. Il valore al quale si fermano risulta dai loro flussi, e cambia insieme a essi.',
      'A lake, a forest and a planet keep a level without possessing any. The value at which they stop results from their flows, and changes with them.',
    ],
    see: ['retroazione#scarto', 'omeostato#corpo'],
    near: ['scarto', 'capacita-portante'],
  },
  {
    id: 'scarto',
    term: ['Scarto residuo', 'Residual error'],
    about: [
      'La differenza che rimane fra il valore mantenuto e quello di riferimento quando la correzione è proporzionale all’errore. Una correzione nulla richiederebbe un errore nullo, perciò un disturbo permanente lascia una traccia permanente.',
      'The difference that remains between the value kept and the set point when the correction is proportional to the error. A correction of zero would require an error of zero, so a permanent disturbance leaves a permanent trace.',
    ],
    elsewhere: [
      'Il termostato delle rocce non riporta il pianeta alla temperatura precedente quando i vulcani aumentano. Lo trattiene a una più alta di quella di partenza.',
      'The thermostat of the rocks does not bring the planet back to its previous temperature when volcanoes increase. It holds it at a higher one than at the start.',
    ],
    see: ['retroazione#scarto', 'cicli#valvola'],
    near: ['azione-integrale', 'termostato-rocce'],
  },
  {
    id: 'azione-integrale',
    term: ['Azione integrale', 'Integral action'],
    about: [
      'Correzione che dipende dalla somma degli errori passati oltre che dall’errore presente. Annulla lo scarto residuo, e se è troppo energica fa oscillare il sistema.',
      'A correction that depends on the sum of past errors as well as on the present one. It cancels the residual error, and if it is too strong it makes the system oscillate.',
    ],
    elsewhere: [
      'La via chimica con la quale un batterio si adatta a una concentrazione costante, e il gestore che accende e spegne le copie di un programma secondo il carico accumulato.',
      'The chemical pathway by which a bacterium adapts to a constant concentration, and the manager that turns copies of a program on and off according to the accumulated load.',
    ],
    see: ['retroazione#memoria', 'retroazione#altrove'],
    near: ['scarto', 'ritardo'],
  },
  {
    id: 'ritardo',
    term: ['Ritardo', 'Delay'],
    about: [
      'Il tempo che separa una causa dalla risposta del regolatore. Una correzione efficace che arriva tardi agisce su uno stato ormai cambiato, e produce oscillazioni la cui ampiezza cresce con il ritardo e con l’energia della risposta.',
      'The time that separates a cause from the response of the regulator. An effective correction that arrives late acts on a state that has already changed, and produces oscillations whose amplitude grows with the delay and with the strength of the response.',
    ],
    elsewhere: [
      'La generazione che separa l’abbondanza di cibo dalla nascita dei consumatori, i giorni che una difesa impiega a riconoscere un intruso, i millenni del ghiaccio.',
      'The generation that separates the abundance of food from the birth of its consumers, the days that a defence takes to recognize an intruder, the millennia of the ice.',
    ],
    see: ['retroazione#caccia', 'popolazioni#ritardo'],
    near: ['azione-integrale', 'ciclo-preda-predatore'],
  },
  {
    id: 'saturazione',
    term: ['Saturazione', 'Saturation'],
    about: [
      'Il limite oltre il quale un regolatore non può accrescere la propria azione. Quando è raggiunto il sistema si comporta come se il regolatore mancasse.',
      'The limit beyond which a regulator cannot increase its action. When it is reached the system behaves as if the regulator were missing.',
    ],
    elsewhere: [
      'La sazietà di un predatore, che lascia crescere le prede quando sono molte, e la squadra che verifica gli avvisi e può esaminarne soltanto un certo numero al giorno.',
      'The satiety of a predator, which lets the prey grow when they are many, and the team that checks the alerts and can examine only so many of them in a day.',
    ],
    see: ['retroazione#burrasca', 'predazione#sazieta', 'autoimmunita#squadra'],
    near: ['risposta-funzionale', 'isteresi'],
  },
  {
    id: 'omeostasi',
    term: ['Omeostasi', 'Homeostasis'],
    about: [
      'La costanza delle condizioni interne di un organismo, mantenuta da molti anelli che agiscono insieme. Il nome è di Walter Cannon, che lo propose negli anni Venti.',
      'The constancy of the inner conditions of an organism, maintained by many loops that act together. The name is due to Walter Cannon, who proposed it in the 1920s.',
    ],
    elsewhere: [
      'L’omeostato di Ashby, che la riproduce con quattro apparecchi elettrici, e l’ipotesi di Gaia, che la estende al pianeta.',
      'The homeostat of Ashby, which reproduces it with four electrical units, and the Gaia hypothesis, which extends it to the planet.',
    ],
    see: ['omeostato#corpo', 'omeostato#gloucester'],
    near: ['ultrastabilita', 'gaia'],
  },
  {
    id: 'ultrastabilita',
    term: ['Ultrastabilità', 'Ultrastability'],
    about: [
      'La capacità di cambiare a caso i propri legami quando una grandezza essenziale esce dai limiti, e di conservarli quando vi rientra. Un secondo anello, più lento, corregge così il primo.',
      'The capacity to change one’s own links at random when an essential quantity leaves its limits, and to keep them when it comes back. A second, slower loop thus corrects the first.',
    ],
    elsewhere: [
      'La specie che muta e conserva le mutazioni vantaggiose, e il sistema immunitario che varia gli anticorpi finché uno riconosce l’intruso.',
      'The species that mutates and keeps the advantageous mutations, and the immune system that varies its antibodies until one of them recognizes the intruder.',
    ],
    see: ['omeostato#anelli', 'omeostato#tentativi'],
    near: ['omeostasi', 'selezione-clonale'],
  },
  {
    id: 'varieta-necessaria',
    term: ['Varietà necessaria', 'Requisite variety'],
    about: [
      'Il principio di Ashby per il quale un regolatore deve disporre di almeno tante risposte quanti sono i disturbi da contrastare. Dove le risposte mancano una parte della varietà del disturbo passa nel risultato.',
      'The principle of Ashby by which a regulator must have at least as many responses as there are disturbances to be countered. Where responses are lacking a part of the variety of the disturbance passes into the outcome.',
    ],
    elsewhere: [
      'Il repertorio degli anticorpi, il numero delle specie che rispondono in modo diverso a una siccità, le regole di un rilevatore di intrusi.',
      'The repertoire of antibodies, the number of species that respond in different ways to a drought, the rules of an intrusion detector.',
    ],
    see: ['omeostato#varieta', 'regolatori#fatica'],
    near: ['effetto-portafoglio', 'copertura'],
  },
  {
    id: 'attrattore',
    term: ['Attrattore', 'Attractor'],
    about: [
      'L’insieme di stati nel quale un sistema finisce per rimanere: un punto fermo, un ciclo che si ripete, una figura più complessa. L’insieme degli inizi che vi conducono si chiama bacino.',
      'The set of states in which a system ends up remaining: a fixed point, a cycle that repeats, a more complex figure. The set of the beginnings that lead to it is called its basin.',
    ],
    elsewhere: [
      'Il tipo di una cellula, secondo l’ipotesi di Kauffman, e la composizione verso la quale tende un bosco.',
      'The type of a cell, according to Kauffman’s hypothesis, and the composition towards which a forest tends.',
    ],
    see: ['ordine#sentieri', 'comunita#horn'],
    near: ['equifinalita', 'stati-alternativi'],
  },
  {
    id: 'rete-booleana',
    term: ['Rete booleana casuale', 'Random Boolean network'],
    about: [
      'Un insieme di elementi con due soli stati, ciascuno dei quali decide il proprio osservandone alcuni altri scelti a caso, secondo una regola anch’essa scelta a caso. Con pochi collegamenti si ordina spontaneamente, con molti diventa imprevedibile.',
      'A set of elements with only two states, each of which decides its own by looking at a few others chosen at random, by a rule that is also chosen at random. With few links it orders itself, with many it becomes unpredictable.',
    ],
    elsewhere: [
      'I geni che si accendono e si spengono a vicenda, che Kauffman volle descrivere, e una comunità di specie che si favoriscono e si danneggiano.',
      'The genes that turn one another on and off, which Kauffman meant to describe, and a community of species that favour and harm one another.',
    ],
    see: ['ordine#sentieri', 'ordine#gelo'],
    near: ['attrattore', 'rete-alimentare'],
  },
  {
    id: 'auto-organizzazione',
    term: ['Auto-organizzazione', 'Self-organization'],
    about: [
      'La comparsa di un ordine d’insieme da regole che riguardano soltanto le parti vicine. L’ordine ottenuto può essere utile, e la sua utilità non spiega la sua origine.',
      'The appearance of an overall order from rules that concern only neighbouring parts. The order obtained may be useful, and its usefulness does not explain its origin.',
    ],
    elsewhere: [
      'Le celle di un liquido scaldato dal basso, le figure del gioco della vita, le macchie di vegetazione dei luoghi aridi.',
      'The cells of a liquid heated from below, the patterns of the game of life, the patches of vegetation of arid places.',
    ],
    see: ['ordine#padella', 'regolatori#ordine'],
    near: ['struttura-dissipativa', 'automa-cellulare'],
  },
  {
    id: 'struttura-dissipativa',
    term: ['Struttura dissipativa', 'Dissipative structure'],
    about: [
      'Un ordine che dura finché è attraversato da un flusso di energia o di materia, e scompare quando il flusso si interrompe. Il nome è di Ilya Prigogine.',
      'An order that lasts as long as a flow of energy or matter passes through it, and disappears when the flow stops. The name is due to Ilya Prigogine.',
    ],
    elsewhere: [
      'Ogni organismo, ogni ecosistema, e l’atmosfera di un pianeta abitato, che resterebbe lontana dall’equilibrio soltanto finché qualcuno la rinnova.',
      'Every organism, every ecosystem, and the atmosphere of an inhabited planet, which would remain far from equilibrium only as long as someone renews it.',
    ],
    see: ['ordine#padella', 'gaia#aria'],
    near: ['auto-organizzazione', 'disequilibrio'],
  },
  {
    id: 'automa-cellulare',
    term: ['Automa cellulare', 'Cellular automaton'],
    about: [
      'Una griglia di posti che cambiano tutti insieme secondo lo stato dei vicini. Il più celebre è il gioco della vita di John Conway, nel quale tre regole bastano a costruire figure che camminano e figure che calcolano.',
      'A grid of places that all change together according to the state of their neighbours. The most famous is John Conway’s game of life, in which three rules are enough to build figures that walk and figures that compute.',
    ],
    elsewhere: [
      'Una prateria nella quale il fuoco passa da un posto al vicino, una roccia sulla quale le cozze si allargano, un tessuto di cellule.',
      'A grassland in which fire passes from one place to the next, a rock over which mussels spread, a tissue of cells.',
    ],
    see: ['vita#rubrica', 'vita#aliante'],
    near: ['autoriproduzione', 'auto-organizzazione'],
  },
  {
    id: 'autoriproduzione',
    term: ['Autoriproduzione', 'Self-reproduction'],
    about: [
      'La capacità di costruire una copia di sé. John von Neumann ne mostrò la condizione logica: una descrizione che viene letta una prima volta come istruzione, e una seconda volta come testo da ricopiare.',
      'The capacity to build a copy of oneself. John von Neumann showed its logical condition: a description that is read a first time as an instruction, and a second time as a text to be copied.',
    ],
    elsewhere: [
      'Il DNA, che viene tradotto e duplicato, e un virus informatico, il cui testo è insieme programma e dato.',
      'DNA, which is translated and duplicated, and a computer virus, whose text is at once program and data.',
    ],
    see: ['vita#copia', 'proprio#cohen'],
    near: ['automa-cellulare', 'soglia-errore'],
  },
];
