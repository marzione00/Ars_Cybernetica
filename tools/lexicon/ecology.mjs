// The notions of the third part, on populations, predators and communities. See regulation.mjs.
export const ECOLOGY = [
  {
    id: 'crescita-esponenziale',
    term: ['Crescita esponenziale', 'Exponential growth'],
    about: [
      'La crescita di una popolazione nella quale ogni individuo lascia in media lo stesso numero di discendenti, qualunque sia il loro numero complessivo. Il tempo di raddoppio è costante.',
      'The growth of a population in which every individual leaves on average the same number of descendants, whatever their overall number. The doubling time is constant.',
    ],
    elsewhere: [
      'I primi giorni di un contagio, un programma che si copia, una reazione a catena. È il comportamento di un sistema privo di retroazione negativa.',
      'The first days of a contagion, a program that copies itself, a chain reaction. It is the behaviour of a system without negative feedback.',
    ],
    see: ['popolazioni#registro', 'contagio#ritmi'],
    near: ['crescita-logistica', 'numero-riproduzione'],
  },
  {
    id: 'crescita-logistica',
    term: ['Crescita logistica', 'Logistic growth'],
    about: [
      'La crescita che rallenta in proporzione allo spazio già occupato, secondo la curva a forma di esse proposta da Pierre-François Verhulst. È massima a metà della capacità portante.',
      'The growth that slows down in proportion to the room already taken, along the S-shaped curve proposed by Pierre-François Verhulst. It is greatest at half of the carrying capacity.',
    ],
    elsewhere: [
      'Un regolatore proporzionale il cui errore è il posto ancora libero, e la diffusione di un’epidemia nella quale nessuno guarisce.',
      'A proportional regulator whose error is the room still free, and the spread of an epidemic from which nobody recovers.',
    ],
    see: ['popolazioni#belgio', 'popolazioni#limite'],
    near: ['capacita-portante', 'dipendenza-densita', 'prelievo-massimo'],
  },
  {
    id: 'capacita-portante',
    term: ['Capacità portante', 'Carrying capacity'],
    about: [
      'Il numero di individui al quale nascite e morti si pareggiano in un dato ambiente. È una proprietà della relazione fra la popolazione e il luogo, e cambia quando cambiano il cibo, i nemici o le abitudini.',
      'The number of individuals at which births and deaths balance in a given environment. It is a property of the relation between the population and the place, and it changes when food, enemies or habits change.',
    ],
    elsewhere: [
      'L’equivalente di un valore di riferimento che nessuno ha scritto, e in un calcolatore il numero di processi che la memoria sostiene.',
      'The equivalent of a set point that nobody has written, and in a computer the number of processes that the memory can sustain.',
    ],
    see: ['popolazioni#registro', 'popolazioni#belgio'],
    near: ['riferimento', 'crescita-logistica'],
  },
  {
    id: 'dipendenza-densita',
    term: ['Dipendenza dalla densità', 'Density dependence'],
    about: [
      'L’effetto del numero degli individui sulla mortalità o sulla natalità di ciascuno. Soltanto cause di questo genere regolano una popolazione, mentre le altre ne determinano il numero senza trattenerlo.',
      'The effect of the number of individuals on the mortality or on the birth rate of each. Only causes of this kind regulate a population, while the others determine its number without holding it.',
    ],
    elsewhere: [
      'La retroazione negativa nel linguaggio dell’ecologia, che distingue ciò che determina una grandezza da ciò che la regola.',
      'Negative feedback in the language of ecology, which distinguishes what determines a quantity from what regulates it.',
    ],
    see: ['popolazioni#limite', 'retroazione#lago'],
    near: ['retroazione-negativa', 'effetto-allee'],
  },
  {
    id: 'prelievo-massimo',
    term: ['Prelievo massimo sostenibile', 'Maximum sustainable yield'],
    about: [
      'La quantità più grande che si può togliere ogni anno a una popolazione senza che diminuisca. Il punto che la fornisce è instabile per una quota fissa: un anno sfavorevole basta perché lo stesso prelievo conduca all’estinzione.',
      'The greatest quantity that can be taken from a population every year without its decreasing. The point that yields it is unstable under a fixed quota: one unfavourable year is enough for the same harvest to lead to extinction.',
    ],
    elsewhere: [
      'Una macchina fatta lavorare esattamente al proprio limite, senza il margine che occorre per assorbire un disturbo.',
      'A machine made to work exactly at its limit, without the margin that is needed to absorb a disturbance.',
    ],
    see: ['popolazioni#prelievo', 'popolazioni#decisione'],
    near: ['crescita-logistica', 'punto-di-non-ritorno'],
  },
  {
    id: 'effetto-allee',
    term: ['Effetto Allee', 'Allee effect'],
    about: [
      'La difficoltà di riprodursi o di difendersi che colpisce una popolazione poco numerosa. Dove è forte esiste una soglia sotto la quale il numero diminuisce fino a zero.',
      'The difficulty in reproducing or in defending itself that afflicts a population of small numbers. Where it is strong there is a threshold below which the number falls to zero.',
    ],
    elsewhere: [
      'Una retroazione positiva alle densità basse, simile alla quota di copie che un servizio distribuito deve avere attive per continuare a funzionare.',
      'A positive feedback at low densities, similar to the share of copies that a distributed service must have running in order to go on working.',
    ],
    see: ['popolazioni#berte'],
    near: ['retroazione-positiva', 'estinzione-caso', 'stati-alternativi'],
  },
  {
    id: 'estinzione-caso',
    term: ['Estinzione per caso', 'Extinction by chance'],
    about: [
      'La scomparsa di una popolazione piccola per una sequenza sfavorevole di morti e di nascite, anche quando in media le nascite prevalgono. La sua probabilità diminuisce molto rapidamente al crescere del numero.',
      'The disappearance of a small population through an unfavourable sequence of deaths and births, even when births prevail on average. Its probability falls very fast as the number grows.',
    ],
    elsewhere: [
      'Il focolaio che si spegne prima di diffondersi, e la ragione per la quale un magazzino conserva una scorta.',
      'The outbreak that dies out before spreading, and the reason why a warehouse keeps a reserve.',
    ],
    see: ['popolazioni#caso', 'predazione#arricchimento'],
    near: ['effetto-allee', 'metapopolazione'],
  },
  {
    id: 'metapopolazione',
    term: ['Metapopolazione', 'Metapopulation'],
    about: [
      'Un insieme di popolazioni separate che scompaiono e vengono rifondate da coloni provenienti dalle altre. Può durare mentre ogni sua parte è provvisoria, purché le parti siano abbastanza numerose e vicine.',
      'A set of separate populations that disappear and are founded again by colonists from the others. It can last while every part of it is provisional, provided that the parts are numerous and close enough.',
    ],
    elsewhere: [
      'Le equazioni di Richard Levins sono quelle di un contagio nel quale le isole abitate sono gli infetti. Una rete di copie che si sostituiscono funziona allo stesso modo.',
      'The equations of Richard Levins are those of a contagion in which the inhabited islands are the infected. A network of replicas that replace one another works in the same way.',
    ],
    see: ['popolazioni#arcipelago', 'predazione#rifugi'],
    near: ['numero-riproduzione', 'ricambio', 'rifugio'],
  },
  {
    id: 'ciclo-preda-predatore',
    term: ['Ciclo di preda e predatore', 'Predator–prey cycle'],
    about: [
      'L’alternanza di abbondanza e scarsità che nasce dal ritardo con il quale ciascuna specie risponde all’altra. Lotka e Volterra ne scrissero le equazioni nello stesso periodo, senza conoscersi.',
      'The alternation of abundance and scarcity that arises from the delay with which each species responds to the other. Lotka and Volterra wrote its equations in the same period, without knowing each other.',
    ],
    elsewhere: [
      'L’oscillazione di un regolatore troppo energico. Gli anticorpi e un microbo che non scompare mai del tutto si inseguono nello stesso modo.',
      'The oscillation of a regulator that is too strong. Antibodies and a microbe that never quite disappears chase each other in the same way.',
    ],
    see: ['predazione#registro', 'predazione#adriatico'],
    near: ['ritardo', 'isoclina', 'arricchimento'],
  },
  {
    id: 'isoclina',
    term: ['Isoclina', 'Isocline'],
    about: [
      'La linea lungo la quale una delle grandezze di un sistema non varia. Dove le isocline di due specie si incrociano vi è un equilibrio, e la loro inclinazione dice se uno scostamento si smorza o si amplifica.',
      'The line along which one of the quantities of a system does not vary. Where the isoclines of two species cross there is an equilibrium, and their slope tells whether a deviation dies out or is amplified.',
    ],
    elsewhere: [
      'Lo stesso disegno serve per le margherite chiare e scure, per una difesa che si autoalimenta e per il clima.',
      'The same drawing serves for the light and dark daisies, for a defence that feeds itself and for the climate.',
    ],
    see: ['predazione#sazieta', 'predazione#esclusione'],
    near: ['ciclo-preda-predatore', 'esclusione-competitiva'],
  },
  {
    id: 'risposta-funzionale',
    term: ['Risposta funzionale', 'Functional response'],
    about: [
      'Il numero di prede che un predatore consuma secondo la loro abbondanza. Di solito cresce e poi si ferma, perché catturare e digerire richiede tempo.',
      'The number of prey that a predator consumes according to their abundance. As a rule it grows and then stops, because catching and digesting take time.',
    ],
    elsewhere: [
      'La velocità di un enzima secondo la concentrazione, e la capacità di un servizio che riceve più richieste di quante ne possa soddisfare.',
      'The speed of an enzyme according to the concentration, and the capacity of a service that receives more requests than it can satisfy.',
    ],
    see: ['predazione#sazieta', 'popolazioni#berte'],
    near: ['saturazione', 'ciclo-preda-predatore'],
  },
  {
    id: 'arricchimento',
    term: ['Paradosso dell’arricchimento', 'Paradox of enrichment'],
    about: [
      'Il risultato di Michael Rosenzweig per il quale l’aumento del cibo della preda può rendere instabile l’equilibrio con il predatore, e avvicinare entrambi all’estinzione.',
      'The result of Michael Rosenzweig by which an increase in the food of the prey can make the balance with the predator unstable, and bring both close to extinction.',
    ],
    elsewhere: [
      'L’amplificazione di un anello oltre il valore che esso tollera, come quando la valvola di un regolatore viene resa troppo sensibile.',
      'The amplification of a loop beyond the value that it tolerates, as when the valve of a governor is made too sensitive.',
    ],
    see: ['predazione#arricchimento'],
    near: ['ciclo-preda-predatore', 'ritardo'],
  },
  {
    id: 'rifugio',
    term: ['Rifugio', 'Refuge'],
    about: [
      'Il luogo nel quale la preda è irraggiungibile. Conserva la preda e, attraverso di essa, il predatore, che altrimenti la sterminerebbe e morirebbe di fame.',
      'The place in which the prey cannot be reached. It preserves the prey and, through it, the predator, which otherwise would exterminate it and starve.',
    ],
    elsewhere: [
      'Una copia dei dati tenuta fuori dalla rete, e i tessuti nei quali un virus attende inosservato.',
      'A copy of the data kept off the network, and the tissues in which a virus waits unseen.',
    ],
    see: ['predazione#levrieri', 'predazione#rifugi'],
    near: ['metapopolazione', 'ciclo-preda-predatore'],
  },
  {
    id: 'esclusione-competitiva',
    term: ['Esclusione competitiva', 'Competitive exclusion'],
    about: [
      'Il principio per il quale due specie limitate dalla stessa risorsa non possono convivere stabilmente. La convivenza richiede che ciascuna nuoccia a sé stessa più di quanto nuoccia all’altra.',
      'The principle by which two species limited by the same resource cannot live together stably. Coexistence requires that each harm itself more than it harms the other.',
    ],
    elsewhere: [
      'Due programmi che si contendono la stessa macchina, e due formati concorrenti dei quali ne rimane uno.',
      'Two programs that contend for the same machine, and two competing formats of which one remains.',
    ],
    see: ['predazione#esclusione'],
    near: ['nicchia', 'isoclina', 'effetto-precedenza'],
  },
  {
    id: 'nicchia',
    term: ['Nicchia ecologica', 'Ecological niche'],
    about: [
      'L’insieme delle condizioni e delle risorse che permettono a una specie di durare, secondo la definizione di George Evelyn Hutchinson. La presenza di concorrenti e predatori ne restringe la parte effettivamente occupata.',
      'The set of conditions and resources that allow a species to last, according to the definition of George Evelyn Hutchinson. The presence of competitors and predators narrows the part that is actually occupied.',
    ],
    elsewhere: [
      'I limiti entro i quali un regolatore riesce a operare, considerati come un luogo in uno spazio con molte dimensioni.',
      'The limits within which a regulator is able to operate, regarded as a place in a space of many dimensions.',
    ],
    see: ['predazione#esclusione'],
    near: ['esclusione-competitiva', 'copertura', 'costruzione-nicchia'],
  },
  {
    id: 'specie-chiave',
    term: ['Specie chiave', 'Keystone species'],
    about: [
      'La specie che determina la struttura di una comunità in misura sproporzionata alla propria abbondanza. Robert Paine la riconobbe togliendo le stelle marine da uno scoglio.',
      'The species that determines the structure of a community out of proportion to its own abundance. Robert Paine recognized it by removing the starfish from a rocky shore.',
    ],
    elsewhere: [
      'Il componente poco appariscente dal quale dipendono molti altri, che si individua soltanto quando manca.',
      'The inconspicuous component on which many others depend, which is identified only when it is missing.',
    ],
    see: ['predazione#chiave', 'comunita#area'],
    near: ['rete-alimentare', 'costruzione-nicchia'],
  },
  {
    id: 'rete-alimentare',
    term: ['Rete alimentare', 'Food web'],
    about: [
      'L’insieme dei legami fra chi mangia e chi è mangiato. Robert May mostrò che una rete formata a caso diventa instabile al crescere delle specie e dei legami, sicché la struttura delle reti reali richiede una spiegazione.',
      'The set of links between those who eat and those who are eaten. Robert May showed that a web formed at random becomes unstable as species and links grow, so that the structure of real webs calls for an explanation.',
    ],
    elsewhere: [
      'La rete di Gardner e Ashby, dalla quale May partì, e le dipendenze fra i programmi di un sistema.',
      'The network of Gardner and Ashby, from which May set out, and the dependencies among the programs of a system.',
    ],
    see: ['predazione#reti', 'omeostato#otto'],
    near: ['specie-chiave', 'rete-booleana', 'effetto-portafoglio'],
  },
  {
    id: 'successione',
    term: ['Successione ecologica', 'Ecological succession'],
    about: [
      'La sequenza delle comunità che si sostituiscono in un luogo. Si chiama primaria quando comincia dove non vi era vita, come su una colata, e secondaria quando un disturbo ha risparmiato il terreno.',
      'The sequence of communities that replace one another in a place. It is called primary when it begins where there was no life, as on a lava flow, and secondary when a disturbance has spared the soil.',
    ],
    elsewhere: [
      'L’avvio di un calcolatore, nel quale ogni programma prepara il seguente, con la differenza che quella sequenza è stata scritta da qualcuno.',
      'The start-up of a computer, in which every program prepares the next, with the difference that that sequence has been written by someone.',
    ],
    see: ['comunita#krakatoa', 'comunita#colata', 'comunita#paragone'],
    near: ['facilitazione', 'equifinalita'],
  },
  {
    id: 'facilitazione',
    term: ['Facilitazione, tolleranza, inibizione', 'Facilitation, tolerance, inhibition'],
    about: [
      'I tre rapporti possibili fra chi arriva prima e chi arriva dopo, secondo Connell e Slatyer. Il primo può preparare il luogo per il secondo, lasciarlo indifferente oppure impedirgli di entrare.',
      'The three possible relations between those who arrive first and those who arrive later, according to Connell and Slatyer. The first can prepare the place for the second, leave it indifferent, or keep it from entering.',
    ],
    elsewhere: [
      'Il programma che ne carica un altro nella memoria, e quello che chiude le porte dalle quali è entrato.',
      'The program that loads another into memory, and the one that closes the doors through which it came in.',
    ],
    see: ['comunita#meccanismi', 'comunita#paragone'],
    near: ['successione', 'effetto-precedenza'],
  },
  {
    id: 'equifinalita',
    term: ['Equifinalità', 'Equifinality'],
    about: [
      'La proprietà dei sistemi che raggiungono lo stesso stato da inizi diversi. Ludwig von Bertalanffy vi riconobbe il tratto che fa apparire i viventi guidati da uno scopo.',
      'The property of systems that reach the same state from different beginnings. Ludwig von Bertalanffy recognized in it the trait that makes living things look as if they were guided by a purpose.',
    ],
    elsewhere: [
      'Una catena di probabilità che dimentica il proprio inizio. Per distinguerla da una regolazione occorre conoscere i legami, perché l’effetto visibile è lo stesso.',
      'A chain of probabilities that forgets its beginning. To tell it from a regulation one must know the links, because the visible effect is the same.',
    ],
    see: ['comunita#horn', 'regolatori#tracciati'],
    near: ['attrattore', 'effetto-precedenza'],
  },
  {
    id: 'ricambio',
    term: ['Equilibrio delle isole e ricambio', 'Island equilibrium and turnover'],
    about: [
      'La teoria di MacArthur e Wilson per la quale il numero delle specie di un’isola si ferma dove gli arrivi pareggiano le scomparse. Il numero rimane, l’elenco delle specie cambia.',
      'The theory of MacArthur and Wilson by which the number of species on an island stops where arrivals balance disappearances. The number remains, the list of the species changes.',
    ],
    elsewhere: [
      'Il livello di un lago, le cellule del sangue, i rilevatori di LISYS, che muoiono e vengono sostituiti mentre il loro numero resta costante.',
      'The level of a lake, the cells of the blood, the detectors of LISYS, which die and are replaced while their number stays constant.',
    ],
    see: ['comunita#numero', 'artificiale#ricambio'],
    near: ['specie-area', 'metapopolazione'],
  },
  {
    id: 'specie-area',
    term: ['Relazione fra specie e area', 'Species–area relation'],
    about: [
      'La crescita del numero delle specie con la superficie, secondo una potenza vicina a tre decimi. Dieci volte la superficie corrispondono a circa il doppio delle specie.',
      'The growth of the number of species with area, along a power close to three tenths. Ten times the area corresponds to about twice the species.',
    ],
    elsewhere: [
      'Il rendimento decrescente di un repertorio di rilevatori, nel quale ogni raddoppio aggiunge una copertura minore.',
      'The diminishing return of a repertoire of detectors, in which every doubling adds a smaller coverage.',
    ],
    see: ['comunita#area'],
    near: ['ricambio', 'copertura'],
  },
  {
    id: 'effetto-precedenza',
    term: ['Effetto di precedenza', 'Priority effect'],
    about: [
      'La dipendenza dell’esito dall’ordine degli arrivi. Chi giunge per primo consuma ciò di cui gli altri hanno bisogno, oppure modifica il luogo a proprio favore.',
      'The dependence of the outcome on the order of the arrivals. Whoever comes first uses up what the others need, or changes the place in its own favour.',
    ],
    elsewhere: [
      'La memoria degli anticorpi, che per tutta la vita favorisce il primo virus incontrato, e i formati che prevalgono perché sono stati adottati prima.',
      'The memory of antibodies, which all through life favours the first virus met, and the formats that prevail because they were adopted first.',
    ],
    see: ['comunita#ordine', 'comunita#paragone'],
    near: ['memoria-immunitaria', 'stati-alternativi', 'equifinalita'],
  },
  {
    id: 'stati-alternativi',
    term: ['Assetti alternativi', 'Alternative stable states'],
    about: [
      'Due comunità diverse che possono durare nello stesso luogo e nelle stesse condizioni, come la savana e la foresta. Ciascuna mantiene la condizione dalla quale dipende.',
      'Two different communities that can last in the same place and under the same conditions, like savanna and forest. Each one maintains the condition on which it depends.',
    ],
    elsewhere: [
      'Un interruttore a due posizioni, una difesa che rimane accesa dopo la scomparsa dell’intruso, un pianeta che a parità di luce può essere ghiacciato oppure temperato.',
      'A two-position switch, a defence that stays on after the intruder has gone, a planet that with the same light can be frozen or temperate.',
    ],
    see: ['comunita#assetti', 'instabilita#ricci'],
    near: ['isteresi', 'punto-di-non-ritorno', 'retroazione-positiva'],
  },
  {
    id: 'effetto-portafoglio',
    term: ['Effetto portafoglio', 'Portfolio effect'],
    about: [
      'La costanza dell’insieme che deriva dalla somma di parti che variano ciascuna per conto proprio. Protegge dai disturbi che colpiscono le specie in modo diverso, e lascia passare quelli che le colpiscono tutte.',
      'The constancy of the whole that comes from the sum of parts that vary each on its own. It protects against disturbances that strike the species in different ways, and lets through those that strike them all.',
    ],
    elsewhere: [
      'Un investimento distribuito fra titoli indipendenti, e una rete con macchine di costruttori diversi, che un solo programma ostile non può colpire tutta.',
      'An investment spread over independent stocks, and a network with machines of different makers, which a single hostile program cannot strike as a whole.',
    ],
    see: ['comunita#varieta'],
    near: ['varieta-necessaria', 'rete-alimentare'],
  },
];
