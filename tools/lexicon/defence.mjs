// The notions of the second part, on immune systems, computer viruses and living together. See regulation.mjs.
export const DEFENCE = [
  {
    id: 'proprio',
    term: ['Proprio ed estraneo', 'Self and non-self'],
    about: [
      'La distinzione dalla quale dipende ogni difesa. Il corpo la ricava dalle molecole che incontra durante lo sviluppo, un calcolatore da un elenco di programmi o di comportamenti abituali.',
      'The distinction on which every defence depends. The body draws it from the molecules that it meets during development, a computer from a list of habitual programs or behaviours.',
    ],
    elsewhere: [
      'L’inquilino che diventa parte dell’ospite, come accadde ai mitocondri, mostra che la distinzione può cambiare nel tempo.',
      'The lodger that becomes a part of its host, as happened to mitochondria, shows that the distinction can change with time.',
    ],
    see: ['proprio#ufficio', 'proprio#aggiornamento'],
    near: ['selezione-negativa', 'endosimbiosi', 'autoimmunita'],
  },
  {
    id: 'selezione-negativa',
    term: ['Selezione negativa', 'Negative selection'],
    about: [
      'L’eliminazione dei rilevatori che riconoscono il proprio, compiuta prima che entrino in servizio. Nel corpo avviene nel timo, in una rete di calcolatori durante alcuni giorni di prova.',
      'The elimination of the detectors that recognize the self, carried out before they enter service. In the body it takes place in the thymus, in a network of computers during some days of trial.',
    ],
    elsewhere: [
      'Una comunità filtra i nuovi arrivi in modo simile: rimangono soltanto le specie che tollerano ciò che vi si trova già.',
      'A community filters new arrivals in a similar way: only the species that tolerate what is already there remain.',
    ],
    see: ['proprio#selezione', 'artificiale#prova'],
    near: ['copertura', 'effetto-precedenza'],
  },
  {
    id: 'selezione-clonale',
    term: ['Selezione clonale', 'Clonal selection'],
    about: [
      'La spiegazione di Macfarlane Burnet per la quale gli anticorpi esistono prima dell’intruso, in grande varietà, e l’incontro moltiplica le cellule che portano quelli adatti.',
      'The explanation of Macfarlane Burnet by which antibodies exist before the intruder, in great variety, and the encounter multiplies the cells that carry the fitting ones.',
    ],
    elsewhere: [
      'La selezione naturale compiuta in pochi giorni e dentro un corpo. Edelman propose lo stesso schema per i gruppi di neuroni.',
      'Natural selection carried out in a few days and inside a body. Edelman proposed the same scheme for groups of neurons.',
    ],
    see: ['proprio#stampo', 'regolatori#condizioni'],
    near: ['selezione', 'ultrastabilita', 'memoria-immunitaria'],
  },
  {
    id: 'copertura',
    term: ['Copertura e lacune', 'Coverage and holes'],
    about: [
      'La parte degli intrusi possibili che almeno un rilevatore riconosce, e quella che resta scoperta. Alcune lacune sono inevitabili, perché ogni rilevatore capace di colmarle riconoscerebbe anche il proprio.',
      'The part of the possible intruders that at least one detector recognizes, and the part that remains uncovered. Some holes are unavoidable, because every detector able to fill them would recognize the self as well.',
    ],
    elsewhere: [
      'Le nicchie vuote di una comunità, attraverso le quali entrano le specie invasive.',
      'The empty niches of a community, through which invasive species enter.',
    ],
    see: ['proprio#repertorio', 'proprio#lacune'],
    near: ['varieta-necessaria', 'nicchia'],
  },
  {
    id: 'falso-allarme',
    term: ['Falso allarme', 'False alarm'],
    about: [
      'L’avviso prodotto da un evento innocuo. Quando gli attacchi sono rari la maggior parte degli avvisi è falsa anche con un rilevatore preciso, e il loro numero può superare ciò che una squadra è in grado di esaminare.',
      'The alert produced by a harmless event. When attacks are rare most alerts are false even with a precise detector, and their number can exceed what a team is able to examine.',
    ],
    elsewhere: [
      'L’allergia, la fuga di un branco davanti a un’ombra, la cura prescritta per una malattia assente.',
      'Allergy, the flight of a herd before a shadow, the treatment prescribed for a disease that is not there.',
    ],
    see: ['artificiale#abitudine', 'artificiale#equilibrio', 'autoimmunita#squadra'],
    near: ['autoimmunita', 'saturazione'],
  },
  {
    id: 'memoria-immunitaria',
    term: ['Memoria immunitaria', 'Immune memory'],
    about: [
      'La persistenza delle cellule che hanno riconosciuto un intruso, grazie alle quali una seconda infezione trova una risposta rapida. Occupa un posto che viene sottratto ai rilevatori nuovi.',
      'The persistence of the cells that have recognized an intruder, thanks to which a second infection meets a fast response. It takes up room that is subtracted from new detectors.',
    ],
    elsewhere: [
      'I semi che attendono nel terreno, il ritaglio di virus conservato da un batterio, l’elenco delle impronte di un antivirus.',
      'The seeds that wait in the soil, the snippet of virus kept by a bacterium, the list of signatures of an antivirus.',
    ],
    see: ['artificiale#memoria', 'artificiale#archivio'],
    near: ['selezione-clonale', 'effetto-precedenza', 'isteresi'],
  },
  {
    id: 'autoimmunita',
    term: ['Autoimmunità', 'Autoimmunity'],
    about: [
      'Il danno che una difesa arreca a ciò che dovrebbe proteggere. Donath e Landsteiner ne descrissero il primo caso nel 1904, e un aggiornamento difettoso di un antivirus ne riproduce la forma.',
      'The harm that a defence does to what it should protect. Donath and Landsteiner described its first case in 1904, and a faulty update of an antivirus reproduces its form.',
    ],
    elsewhere: [
      'Un insetticida che elimina il predatore del parassita, e un regolatore che per eccesso di correzione amplifica l’errore.',
      'An insecticide that wipes out the predator of the pest, and a regulator that by excess of correction amplifies the error.',
    ],
    see: ['autoimmunita#freddo', 'autoimmunita#aggiornamento'],
    near: ['falso-allarme', 'proprio', 'isteresi'],
  },
  {
    id: 'numero-riproduzione',
    term: ['Numero di riproduzione', 'Reproduction number'],
    about: [
      'Quanti nuovi casi produce in media un infetto in una popolazione ancora sana. Sopra uno il contagio cresce, sotto uno si estingue, e ogni intervento si misura con lo spostamento che gli imprime.',
      'How many new cases an infected individual produces on average in a population that is still healthy. Above one the contagion grows, below one it dies out, and every intervention is measured by how far it moves this number.',
    ],
    elsewhere: [
      'I figli che raggiungono l’età di riprodursi in una popolazione, le copie utili di un messaggio in un iperciclo, i neutroni di un reattore.',
      'The offspring that reach the age of reproduction in a population, the useful copies of a message in a hypercycle, the neutrons of a reactor.',
    ],
    see: ['contagio#domanda', 'contagio#esaurimento'],
    near: ['immunita-gruppo', 'crescita-esponenziale', 'metapopolazione'],
  },
  {
    id: 'immunita-gruppo',
    term: ['Immunità di gruppo', 'Herd immunity'],
    about: [
      'La protezione che i sani ricevono da chi è già immune, quando i suscettibili sono troppo pochi perché il contagio si mantenga. Un’epidemia si arresta per questo prima di avere raggiunto tutti.',
      'The protection that the healthy receive from those who are already immune, when the susceptible are too few for the contagion to maintain itself. For this reason an epidemic stops before it has reached everybody.',
    ],
    elsewhere: [
      'Il bosco nel quale il fuoco si spegne perché gli alberi adulti separano i tratti d’erba, e l’arcipelago con troppo poche isole abitate.',
      'The forest in which fire goes out because adult trees separate the stretches of grass, and the archipelago with too few inhabited islands.',
    ],
    see: ['contagio#esaurimento', 'contagio#depositi'],
    near: ['numero-riproduzione', 'metapopolazione', 'stati-alternativi'],
  },
  {
    id: 'coevoluzione',
    term: ['Coevoluzione', 'Coevolution'],
    about: [
      'Il cambiamento reciproco di specie che si influenzano, nel quale il progresso dell’una modifica le condizioni dell’altra. Ospiti e parassiti ne offrono il caso più studiato.',
      'The reciprocal change of species that influence one another, in which the progress of one alters the conditions of the other. Hosts and parasites offer the case most studied.',
    ],
    elsewhere: [
      'Virus e antivirus, preda e predatore, il clima e gli organismi che lo modificano mentre vi si adattano.',
      'Viruses and antivirus programs, prey and predator, the climate and the organisms that modify it while they adapt to it.',
    ],
    see: ['coevoluzione#stagno', 'coevoluzione#paesaggi'],
    near: ['regina-rossa', 'paesaggio-adattativo'],
  },
  {
    id: 'regina-rossa',
    term: ['Regina Rossa', 'Red Queen'],
    about: [
      'L’ipotesi di Leigh Van Valen per la quale una specie deve evolvere soltanto per conservare la propria posizione, perché i suoi concorrenti fanno altrettanto. Il nome viene da un personaggio di Lewis Carroll.',
      'The hypothesis of Leigh Van Valen by which a species must evolve merely to keep its position, because its competitors do the same. The name comes from a character of Lewis Carroll.',
    ],
    elsewhere: [
      'Un regolatore che lavora senza sosta e il cui effetto visibile è l’assenza di cambiamento.',
      'A regulator that works without pause and whose visible effect is the absence of change.',
    ],
    see: ['coevoluzione#regina', 'coevoluzione#arresto'],
    near: ['coevoluzione', 'ricambio'],
  },
  {
    id: 'paesaggio-adattativo',
    term: ['Paesaggio adattativo', 'Fitness landscape'],
    about: [
      'Una rappresentazione nella quale ogni combinazione di caratteri è un luogo, e l’altezza ne misura la riuscita. La selezione sale verso la cima più vicina, che può essere bassa.',
      'A representation in which every combination of characters is a place, and its height measures success. Selection climbs towards the nearest peak, which may be a low one.',
    ],
    elsewhere: [
      'La superficie dell’errore che un algoritmo di apprendimento percorre in discesa. Quando le specie coevolvono il paesaggio di ciascuna si deforma a ogni passo delle altre.',
      'The error surface that a learning algorithm descends. When species coevolve the landscape of each is deformed at every step of the others.',
    ],
    see: ['coevoluzione#paesaggi', 'ordine#selezione'],
    near: ['selezione', 'coevoluzione'],
  },
  {
    id: 'endosimbiosi',
    term: ['Endosimbiosi', 'Endosymbiosis'],
    about: [
      'La vita di un organismo dentro le cellule di un altro. Lynn Margulis sostenne che mitocondri e cloroplasti discendono da batteri accolti in questo modo, e le prove le hanno dato ragione.',
      'The life of an organism inside the cells of another. Lynn Margulis maintained that mitochondria and chloroplasts descend from bacteria received in this way, and the evidence has proved her right.',
    ],
    elsewhere: [
      'Una biblioteca di funzioni scritta da altri e inclusa in un programma, che dopo qualche tempo nessuno dei due saprebbe sostituire.',
      'A library of functions written by others and included in a program, which after some time neither of the two could replace.',
    ],
    see: ['simbiosi#quindici', 'simbiosi#prove'],
    near: ['mutualismo', 'proprio'],
  },
  {
    id: 'mutualismo',
    term: ['Mutualismo', 'Mutualism'],
    about: [
      'La relazione dalla quale entrambe le specie ricavano un vantaggio. È tanto più stabile quanto più il destino dell’inquilino dipende da quello dell’ospite, per esempio perché si trasmette con la prole.',
      'The relation from which both species draw an advantage. It is the more stable the more the fate of the lodger depends on that of the host, for instance because it is passed on with the offspring.',
    ],
    elsewhere: [
      'Una coppia di anelli che si sostengono a vicenda. È una retroazione positiva, e ha bisogno di un limite esterno.',
      'A pair of loops that sustain each other. It is a positive feedback, and it needs a limit from outside.',
    ],
    see: ['simbiosi#mitezza', 'simbiosi#scarti'],
    near: ['endosimbiosi', 'iperciclo'],
  },
  {
    id: 'iperciclo',
    term: ['Iperciclo', 'Hypercycle'],
    about: [
      'Un anello di molecole che si copiano da sé e delle quali ciascuna aiuta la copia della seguente. Manfred Eigen e Peter Schuster lo proposero come mezzo per conservare più informazione di quanta una sola molecola possa trasmettere senza errori.',
      'A ring of molecules that copy themselves and each of which helps the copying of the next. Manfred Eigen and Peter Schuster proposed it as a means to preserve more information than a single molecule can pass on without errors.',
    ],
    elsewhere: [
      'Il ciclo di una biosfera nel quale lo scarto di una specie è il cibo della successiva.',
      'The cycle of a biosphere in which the refuse of one species is the food of the next.',
    ],
    see: ['simbiosi#ipercicli', 'simbiosi#spirali'],
    near: ['soglia-errore', 'mutualismo', 'ciclo-biogeochimico'],
  },
  {
    id: 'soglia-errore',
    term: ['Soglia d’errore', 'Error threshold'],
    about: [
      'La lunghezza oltre la quale un messaggio copiato con errori si perde, perché le copie sbagliate si accumulano più rapidamente di quanto la selezione le elimini.',
      'The length beyond which a message copied with errors is lost, because wrong copies accumulate faster than selection removes them.',
    ],
    elsewhere: [
      'I codici correttori delle trasmissioni, che aggiungono ridondanza per superarla, e gli enzimi che rileggono il DNA.',
      'The error-correcting codes of transmissions, which add redundancy in order to exceed it, and the enzymes that proofread DNA.',
    ],
    see: ['simbiosi#ipercicli'],
    near: ['iperciclo', 'autoriproduzione'],
  },
];
