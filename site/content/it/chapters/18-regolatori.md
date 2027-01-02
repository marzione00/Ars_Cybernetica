---
sottotitolo: Cronache di Themis · La riga rimasta in bianco
apertura: Il provveditore Ilex aprì il registro delle cariche alla riga del governatore, intinse la penna e si accorse di non sapere che cosa scrivere. In un anno aveva trovato molte cose che si governavano da sé, e nessuna era quella che cercava.
copertina: registro
---

## Una lettera da Ternate {#ternate}

Nel febbraio del 1858 Alfred Russel Wallace si trovava a Ternate, una piccola isola vulcanica delle Molucche, e scriveva un saggio che avrebbe spedito a Charles Darwin. Voleva spiegare perché in natura non si incontrino animali con un difetto vistoso e senza compenso. Per i lettori inglesi scelse un oggetto che tutti avevano veduto. L’azione del principio che proponeva, scrisse, era esattamente simile a quella del regolatore centrifugo della macchina a vapore, che corregge le irregolarità quasi prima che si manifestino. Nessuno squilibrio, nel regno animale, può raggiungere una grandezza notevole: si farebbe sentire al primo passo, rendendo difficile l’esistenza.

Il saggio fu letto a Londra il primo luglio, insieme ad alcune pagine di Darwin. È il primo testo in cui la selezione naturale viene presentata al pubblico, e contiene un paragone fra una macchina costruita da un ingegnere e un processo che non ha avuto alcun costruttore. Il paragone è felice, e ha un difetto, del quale si occupa questo capitolo. Due cose che si comportano nello stesso modo possono esistere per ragioni diverse. Le ragioni decidono che cosa accadrà quando le condizioni cambieranno.

I capitoli precedenti hanno esaminato regolatori di ogni genere, uno per volta. Ora si possono disporre sullo stesso tavolo.

## Tre nomi per una riga {#riga}

Entro due giorni sarebbe arrivata la nave dell’ispettore, che raccoglieva i registri delle isole dell’arcipelago. Il provveditore Ilex fece chiamare il meccanico Alnus, la dottoressa Silene e lo scrivano Cyperus, e mostrò loro la riga. Finché il registro era rimasto in archivio nessuno aveva fatto domande. Questa volta sarebbe stato letto, e una riga vuota avrebbe richiesto una spiegazione.

Alnus propose di scrivervi il nome dell’officina che aveva costruito la macchina. La velocità era rimasta a sedici giri perché qualcuno aveva calcolato il peso di due sfere, e chi ha progettato la macchina la governa anche da lontano. Silene obiettò che nessuna officina aveva previsto le schede dei battelli. Il Timo le scopriva perché possedeva quattrocento rilevatori presi a caso, e perché quelli utili venivano conservati. Propose di scrivere che l’isola era governata dalle proprie prove. Cyperus ricordò le lampade. Nessuno le aveva progettate, nessuno le aveva provate, e in quattro giorni si erano fermate.

Ilex osservò che ciascuno aveva ragione su una parte dell’isola. Domandò come si potesse sapere, davanti a qualcosa che si governa da sé, a quale dei tre casi appartenesse.

## Tre linee identiche {#tracciati}

La prima risposta è scoraggiante. Finché le condizioni restano ordinarie la distinzione è impossibile.

```figura nome=tracciati
Lo scarto di tre regolatori sottoposti allo stesso disturbo: una valvola con un fermo, un corpo che si stanca, una reazione chimica.
```

```banco nome=tre_regolatori titolo="Lo stesso disturbo per tre regolatori" vista=time
// Una macchina, un organismo e una reazione chimica sottoposti allo stesso disturbo costante.

// Il disturbo. Quello ordinario è 0,3.
param "disturbo" d = 0.3 in -2..3;
// Lo scarto della macchina.
state x = 0;
// Lo scarto dell’organismo.
state y = 0;
// Le forze dell’organismo: uno quando è riposato.
state w = 1;
// Lo scarto della reazione chimica.
state z = 0;
// La valvola risponde in proporzione, fino al fermo.
x' = d - max(-1.5, min(1.5, x));
// Il corpo risponde secondo le proprie forze.
y' = d - w * y;
// Le forze si ricostituiscono lentamente, e uno scarto grande le consuma rapidamente.
w' = 0.05 * (1 - w) - 0.004 * min(abs(y), 5) ^ 4 * w;
// La reazione cresce con lo scarto sempre più rapidamente, e non può scendere sotto zero.
z' = d - (exp(z) - 1);
// Il tempo dell’osservazione.
run 24;
// Gli scarti alla fine.
show "scarto della macchina" x;
show "scarto dell’organismo" y;
show "scarto delle rocce" z;
```

Con il disturbo ordinario i tre scarti alla fine valgono 0,30, 0,30 e 0,26. Un osservatore che disponesse di mille giorni di misure tranquille avrebbe mille conferme della stessa cosa. Portando il disturbo a 2 la macchina raggiunge il fermo, e da quel momento non oppone più resistenza ulteriore. L’organismo tiene per un tempo che dipende dalle sue riserve, poi cede più rapidamente della macchina. La reazione chimica non ha un fermo e trattiene lo scarto. Con un disturbo di −1,2 i ruoli si invertono, perché una roccia può consumare meno gas del solito, e non può consumarne meno di nulla.

I limiti raccontano l’origine. Il fermo della valvola si trova dove un costruttore ha ritenuto che nessuna tempesta sarebbe arrivata. Le riserve di un corpo bastano per le difficoltà che i suoi antenati hanno superato più spesso. I limiti della reazione stanno dove li mettono le leggi della chimica, che non sono state scritte per proteggere qualcuno. Per conoscere un regolatore occorre interrogare i suoi fallimenti, oppure la sua storia.

## Il costo di un regolatore {#fatica}

La storia si può misurare in tentativi. Si supponga di avere bisogno di un apparato come quello di Ashby, formato da unità collegate fra loro con intensità prese a caso, e che sia stabile; il capitolo 2 aveva trovato che la maggior parte non lo è. Un progettista che conosce la teoria lo costruisce al primo tentativo. Chi non la conosce ha altre tre possibilità.

```figura nome=fatica
I tentativi necessari per ottenere un apparato stabile, secondo il numero delle unità. L’asse verticale procede per potenze di dieci.
```

La prima è provare a caso, e il costo cresce sempre più rapidamente. La seconda è provare a caso *a partire da ciò che ha funzionato meglio*. Fino a otto unità il vantaggio non esiste, e le copie costano perfino di più. Con undici unità il rapporto è di diciannove a uno a favore delle copie, e con dodici supera ottanta. È la differenza fra la selezione e la fortuna, e diventa visibile soltanto se il problema è abbastanza difficile. La terza possibilità non richiede alcuna ricerca. Se ogni unità è collegata a poche altre la stabilità è il caso ordinario, e basta non sforzarsi di evitarla.

Sono le tre origini di cui si discuteva sull’isola. Il progetto spende conoscenza. La selezione spende tentativi, e ne spende pochi perché conserva il risultato di quelli precedenti. L’ordine spontaneo non spende nulla, e non si può nemmeno chiedergli qualcosa di preciso.

## Le tre condizioni {#condizioni}

Gerald Edelman aveva ricevuto nel 1972 il premio Nobel per la struttura degli anticorpi, e dedicò gli anni successivi a chiedersi che cosa avessero in comune la risposta immunitaria, l’evoluzione delle specie e, secondo la sua ipotesi, il cervello. Ne ricavò le tre condizioni che il capitolo 5 ha già ricordato. Vi deve essere una fonte di varietà che non dipenda da ciò che si incontrerà. Vi deve essere un incontro ripetuto con un ambiente indipendente. Vi deve essere infine un modo di moltiplicare, di preferenza, le varianti che nell’incontro sono riuscite meglio. La parola selezione viene usata con larghezza, e per il caso della biosfera la precisione è necessaria.

Si può togliere una condizione per volta e osservare che cosa resta.

```figura nome=condizioni
Quattrocento rilevatori di sedici posizioni davanti a una scheda, che a metà dell’esperimento viene sostituita. Media di cento prove.
```

```banco nome=condizioni titolo="Togliere una condizione per volta" vista=time
// Quanti rilevatori sono adatti a una scheda, quando agiscono varietà, incontro e copie.

// Gli errori di copia: quasi tutti guastano, uno su cento rende adatto un rilevatore che non lo era.
param "varietà" v = 0.01 in 0..0.1;
// Quanto l’incontro con la scheda prolunga la vita dei rilevatori adatti; zero significa per nulla.
param "effetto dell’incontro" c = 0.8 in 0..0.95;
// La parte dei posti liberi che va a copie; il resto va a rilevatori nuovi, presi a caso.
param "parte delle copie" m = 1 in 0..1;
// La quota dei rilevatori adatti, che all’inizio sono assenti.
state x = 0;
// I posti che si liberano a ogni turno.
let F = 0.1 * (1 - c) * x + 0.1 * (1 - x);
// La parte di questi posti che spetta a rilevatori adatti.
let A = m * (x * (1 - v) + 0.01 * v * (1 - x)) + (1 - m) * 0.01;
// Chi arriva meno chi se ne va.
x' = F * A - 0.1 * (1 - c) * x;
// Trecento turni.
run 300;
// La quota alla fine.
show "rilevatori adatti, in percento" 100 * x;
```

Nel programma si può portare a zero ciascuno dei tre cursori. Senza varietà non comparirebbe mai un rilevatore adatto. Senza effetto dell’incontro la quota resta piccolissima. Senza copie la quota sale fino al cinque per cento circa e si ferma, sebbene i rilevatori adatti vivano cinque volte più degli altri.

L’ultimo caso è quello del capitolo 14. Chi dura di più diventa più frequente, e quando scompare porta con sé ciò che lo rendeva durevole. Il successivo ricomincia dall’inizio. La durata seleziona, e non accumula.

```calcolo titolo="Il limite di una ricerca senza copie"
Si cominci da rilevatori di due sole posizioni. Di quattro che arrivano a caso uno non ne ha alcuna corretta, due ne hanno una, uno le ha entrambe, e la media è di una posizione corretta. Chi ne ha una vive 1,41 volte più a lungo di chi non ne ha, chi ne ha due vive il doppio. Nell’ufficio, dunque, i migliori si trovano più spesso di quanto arrivino, e la media di quelli presenti sale a 1,17. Poi non sale più. Ogni nuovo rilevatore è preso a caso come il primo, e di quello di cui prende il posto non sa nulla.

Nella figura le posizioni sono sedici, e un rilevatore con $k$ posizioni corrette vive in media un tempo proporzionale a $2^{k/2}$. Quando i posti liberi vanno a rilevatori presi a caso, la quota di quelli con $k$ posizioni corrette è proporzionale alla frequenza con cui arrivano per la durata della loro vita,

$$p_k \propto \binom{16}{k} \left( \sqrt{2} \right)^k$$

È la distribuzione di sedici monete truccate, ciascuna delle quali dà testa con probabilità $\frac{\sqrt{2}}{1 + \sqrt{2}} \approx 0{,}586$. La media è $16 \cdot 0{,}586 \approx 9{,}4$, il valore al quale la linea si arresta. Il caso da solo ne avrebbe date otto, e la durata ne ha aggiunta poco più di una.

Prolungare l’esperimento non serve, perché il soffitto non dipende dal tempo. Con le copie il soffitto non esiste. Chi prende il posto libero comincia da ciò che un altro aveva raggiunto, e la salita continua finché gli errori di copia lo permettono.
```

## Le difese e gli intrusi {#difese}

Con le tre condizioni si può rileggere la storia che occupa la seconda parte, quella delle schede e dell’ufficio di sanità. La tavola che segue la mette accanto ai regolatori delle altre parti.

```figura nome=griglia
Dieci regolatori e le tre condizioni. Una casella gialla indica che la condizione è soddisfatta perché qualcuno se ne incarica.
```

Un analista studia il virus catturato, scrive il tratto che lo riconosce e lo distribuisce. L’elenco delle firme è un progetto, e la sola parte che avviene da sé è il confronto con i file. I rilevatori presi a caso possiedono varietà e incontro, e quando ne muore uno utile non resta traccia di lui. L’ufficio con memoria conserva il rilevatore riuscito e lo sottrae al ricambio, ma non ne ricava discendenti, e chiede a una persona di confermare che la scheda scoperta fosse davvero dannosa. I linfociti si moltiplicano, e non chiedono nulla a nessuno. Quando i programmatori hanno dato ai propri sistemi il nome di immunitari, il nome descriveva un’intenzione, che la tavola permette di misurare casella per casella. Riempirle tutte avrebbe un prezzo. Il capitolo 8 ha mostrato che cosa può fare una difesa che moltiplica da sola le proprie risposte e sbaglia bersaglio.

Il virus informatico occupa una riga simmetrica. Si moltiplica senza aiuto e incontra un ambiente che lo elimina o lo risparmia. Gli manca la varietà. Un programma ordinario al quale si cambi un’istruzione a caso quasi sempre smette di funzionare, e per quanto si sa nessun virus è diventato qualcosa di nuovo grazie ai propri errori di copia. Le varianti che si inseguono nel capitolo 9 sono state scritte da qualcuno. La corsa fra attacco e difesa è una coevoluzione nella quale, da entrambe le parti, una casella è occupata da una persona.

Nel 1990 si seppe che cosa accade quando tutte e tre le condizioni sono soddisfatte. Tom Ray, un biologo che aveva studiato le foreste della Costa Rica, scrisse un programma di ottanta istruzioni capace soltanto di copiarsi, e lo depose in un calcolatore immaginario, simulato all’interno di uno vero, il cui linguaggio sopportava gli errori. Aveva scelto quel recinto su consiglio di altri studiosi, che temevano una fuga. Lasciò che alcune copie risultassero sbagliate. In poche ore comparvero programmi di quarantacinque istruzioni, che non sapevano copiarsi e usavano a questo scopo le istruzioni dei vicini. Erano parassiti, e nessuno li aveva scritti. In seguito comparvero programmi che resistevano ai parassiti. Ray chiamò quel mondo Tierra, che in spagnolo significa Terra, e la Terra vera è l’argomento che resta.

## Ciò che nessuno ha cercato {#ordine}

Le lampade del capitolo 3 si fermavano per una proprietà delle reti con pochi collegamenti. Le celle della padella nascevano da un flusso di calore, e scomparivano quando il cuoco Laurus spegneva il fuoco. I sassi del selciato, nel capitolo 4, ritornavano allo stesso numero dopo ogni colpo, e nessuno lo conosceva. La terza origine è la più difficile da vedere, perché non lascia né un disegno né una genealogia. Al termostato delle rocce del capitolo 16 non contribuisce alcun interesse. Il calcio si scioglie più rapidamente quando fa caldo, e il clima ne risulta trattenuto.

Stuart Kauffman ha sostenuto a lungo che l’ordine di questo tipo sia la materia prima della selezione, che lavora meglio su sistemi già ordinati in partenza. Nicolis e Prigogine vi aggiungono un’osservazione che riguarda da vicino il nostro argomento. Descrivono la complessità come un equilibrio fra ciò che innova e ciò che trattiene, e collocano ai due lati due modi di perderla. Da una parte vi è un sistema in cui ogni elemento agisce per conto proprio, dall’altra uno stato uniforme, che schiaccia ogni fluttuazione, e che essi paragonano a un fossile. Lo chiamano, fra virgolette, omeostatico.

La parola è la stessa con cui Lovelock descriveva la salute della Terra. Nel primo caso indica ciò che resta quando la vita di un sistema è finita, nel secondo ciò che la conserva. Il disaccordo si scioglie domandando *che cosa* venga mantenuto costante. Un animale tiene ferma la temperatura del sangue per potersi muovere in ogni stagione. Se tenesse ferma ogni grandezza sarebbe una statua. Di un regolatore conviene sapere tre cose: quale quantità trattenga, quali lasci variare per riuscirvi, e a vantaggio di chi.

## La biosfera davanti alle tre origini {#biosfera}

| Domanda | La macchina | L’organismo | La biosfera |
| --- | --- | --- | --- |
| Da dove viene la regola | Da un progetto | Da una lunga selezione | Da molte origini, un anello per volta |
| Sede | In un disegno | Nei geni | In nessun luogo |
| Oggetto della regolazione | Un valore scelto da altri | Ciò che ha permesso di lasciare discendenti | Alcune quantità, nessuna delle quali è uno scopo |
| Quali disturbi conosce | Quelli previsti | Quelli incontrati dagli antenati | Quelli abbastanza lenti |
| Conseguenza di un fallimento | Una riparazione | Una morte, e altri continuano | Un altro assetto, con altri abitanti |
| Via del miglioramento | Quando qualcuno corregge il disegno | Di generazione in generazione | Non migliora, e può durare |

L’ultima colonna riassume la quarta parte. La biosfera contiene regolatori prodotti dalla selezione, come i microbi che riportano l’azoto del mare in rapporto con il fosforo, e ciascuno di loro agisce per sé. Contiene regolatori che nessuno ha selezionato, come le rocce. Può essere stata favorita dalla durata, perché gli assetti instabili sono scomparsi e un osservatore non avrebbe potuto assistervi. Come insieme non possiede discendenti, e nessuna delle sue proprietà può essere stata affinata per il bene dell’insieme.

La Terra è governata in molti luoghi e in molti modi, e non è governata come una cosa sola. Così si può rispondere, per la Terra, alla domanda che la riga in bianco poneva a Ilex. L’affermazione è più debole di quella di Lovelock e più forte di quella secondo cui la vita sarebbe un passeggero. Ha il vantaggio di potere essere smentita. La smentirebbe la scoperta di un anello che attraversi molte specie, che costi a ciascuna di esse, che giovi soltanto all’insieme, e che si sia mantenuto senza che vi sia stato un modo di escludere chi non contribuisce.

## Le previsioni osservabili {#eta}

Un solo pianeta non permette di distinguere la fortuna dalla stabilità. Il capitolo 14 lo aveva mostrato ricominciando cento volte la storia di ciascun pianeta, e nessun astronomo può farlo. Se si potessero osservare molti pianeti di età diversa, tuttavia, una misura sarebbe possibile.

```figura nome=eta
La parte dei pianeti ancora abitabili che si perde in trecento milioni di anni, secondo l’età. Centomila pianeti calcolati per ciascuna ipotesi.
```

Le due popolazioni sono scelte in modo che dopo tre miliardi di anni ne rimanga la stessa parte, sette su cento. Se conta soltanto la sorte, il rischio di un pianeta anziano è uguale a quello di uno giovane. Se alcuni pianeti possiedono anelli migliori di altri il rischio diminuisce con l’età, perché i peggiori sono già scomparsi. È la selezione per sola durata resa visibile. I demografi conoscono questo effetto, e sanno che può ingannare: il rischio di ciascun pianeta è rimasto quello che era, ed è cambiato l’elenco dei presenti.

```banco nome=censimento titolo="Il numero di pianeti necessario" vista=curve
// Due censimenti di pianeti abitabili, e quanto la loro differenza supera l’errore di campionamento.

// I pianeti abitabili osservati a ciascuna età.
param "pianeti osservati per ogni età" n = 100 in 20..1000;
// La parte che resta abitabile fra il primo e il secondo miliardo di anni.
param "superstiti nel secondo miliardo di anni" p = 0.48 in 0.1..0.9;
// La parte che resta abitabile fra il secondo e il terzo.
param "superstiti nel terzo miliardo di anni" q = 0.61 in 0.1..0.9;
// L’errore della differenza fra due quote.
let e = sqrt((p * (1 - p) + q * (1 - q)) / n);
// Sopra due errori il caso diventa una spiegazione poco probabile, sopra tre molto poco.
show "differenza, misurata in errori" (q - p) / e;
```

I valori del programma sono quelli della seconda popolazione. Cento pianeti per ogni età non sono sufficienti, trecento lo sono. Oggi non se ne conosce con certezza nemmeno uno oltre al nostro. I telescopi cominciano appena ad analizzare l’aria di alcuni pianeti di altre stelle, e la ricerca di un’atmosfera improbabile, che Lovelock proponeva nel 1965, fa parte dei loro programmi. Una misura delle età richiederà molto di più. Se riuscisse, direbbe che alcuni pianeti sono più stabili di altri. Se il merito spetti alle rocce o alla vita resterebbe da stabilire, confrontando quelli abitati con quelli che non lo sono.

## Il pilota {#pilota}

La nave dell’ispettore comparve due giorni dopo l’apertura delle serre. Posidonia, la pilota del porto, le andò incontro con una barca, e Ilex l’accompagnò con il registro sotto il braccio. L’ispettore lo sfogliò, arrivò alla riga vuota e domandò chi governasse l’isola. Ilex gli disse la verità. L’ispettore rifletté. La cosa era insolita, rispose, e fino a quel punto non gli sembrava preoccupante. Posidonia guardava avanti. Il mare aperto perdona. L’ingresso del porto era largo quaranta metri, fra due scogliere, e nessuno dei congegni di Themis avrebbe saputo attraversarlo da sé. Ella fece agganciare due rimorchiatori.

```figura nome=pilota
L’angolo della nave rispetto alla rotta, per tre modi di dare ordini ai rimorchiatori.
```

```banco nome=pilota titolo="Due rimorchiatori e una nave pesante" vista=time
// Un pilota che fa tirare i rimorchiatori secondo l’angolo che prevede.

// Quanti minuti avanti guarda il pilota.
param "minuti di anticipo" a = 2 in 0..12;
// In quanti minuti la nave obbedisce: una nave carica ne impiega di più.
param "inerzia della nave, in minuti" M = 8 in 2..12;
// L’angolo rispetto alla rotta, in gradi.
state p = 20;
// Quanto l’angolo cambia in un minuto.
state r = 0;
// Il tiro dei rimorchiatori.
state f = 0;
// L’angolo segue la rotazione.
p' = r;
// La rotazione segue il tiro con il ritardo della nave.
r' = (f - r) / M;
// Il tiro segue gli ordini con tre minuti di ritardo.
f' = (-0.8 * (p + a * r) - f) / 3;
// Mezz’ora.
run 30;
// L’angolo e la rotazione all’ingresso del porto.
show "angolo all’ingresso, in gradi" p;
show "rotazione, in gradi al minuto" r;
```

Un pilota che guardi soltanto l’angolo fa oscillare la nave sempre di più. È il regolatore del capitolo 1 con un ritardo eccessivo. Posidonia fece due domande, quanto pesasse la nave e quanto carbone le fosse rimasto. Poi diede ordini che sembravano sbagliati, facendo tirare in senso contrario quando la prua era ancora lontana dalla rotta.

```calcolo titolo="L’origine degli otto minuti"
La prua è a venti gradi dalla rotta, e la nave le si avvicina di due gradi al minuto. Si lascino i rimorchiatori senza tiro. La nave non si ferma: per la propria inerzia continua a ruotare, sempre più lentamente, e percorre in tutto tanti gradi quanti ne farebbe in otto minuti al ritmo iniziale, cioè sedici. Si fermerà a quattro gradi dalla rotta. Posidonia non guarda i venti gradi della bussola. Guarda quei quattro, che nessuno strumento segna, e dà gli ordini come se la nave vi si trovasse già.

Sia $p$ l’angolo, $r$ la rotazione e $f$ il tiro. La nave obbedisce secondo $r' = (f - r)/M$. Il pilota considera l’angolo previsto $q = p + a r$, che cambia con velocità

$$q' = r + \frac{a}{M} (f - r)$$

Quando $a = M$ i due termini in $r$ si cancellano, e resta $q' = f$. La grandezza che il pilota ha in mente obbedisce al tiro senza alcuna inerzia. Il peso della nave non è scomparso. È stato messo nella testa del pilota, con il valore giusto, e da quel momento non disturba più la regolazione.

La nave sia più carica di quanto il pilota creda, e la sua inerzia di dodici minuti. I gradi percorsi saranno ventiquattro, e la prua, che nella mente del pilota si ferma a quattro gradi prima della rotta, la oltrepassa di quattro. I termini non si cancellano, e l’oscillazione ricompare. Il regolatore è buono quanto il modello che contiene.
```

Ogni buon regolatore di un sistema deve essere un modello di quel sistema. Lo dimostrarono nel 1970 Roger Conant e W. Ross Ashby, l’inventore dell’omeostato, in un teorema che ha per titolo la propria conclusione. Le ipotesi sono più restrittive di quanto il titolo lasci credere, poiché la dimostrazione riguarda i regolatori che siano insieme i più efficaci e i più semplici. Il caso del pilota ne mostra il senso. Le sfere della macchina contengono il modello del loro costruttore, i linfociti quello che gli antenati hanno pagato con la vita. La biosfera non contiene alcun modello di sé stessa. Contiene, da poco tempo, esseri capaci di farne uno.

Il lettore avrà già tratto la conseguenza. Gli esseri umani modificano oggi il clima molto più rapidamente di quanto le rocce possano correggerlo, e nessuno degli anelli rapidi che conosciamo è stato selezionato per farlo al loro posto. La Terra ha superato di peggio. Lo ha fatto con altri abitanti, e in tempi nei quali una civiltà non trova riparo. Chi confida che il pianeta si governi da sé confonde la durata della vita con la propria. L’ingresso del porto è stretto, e per quel tratto occorre qualcuno che conosca la nave.

## Due proposte di governo {#proposte}

Nel 1979 qualcuno propose di mettersi al timone. Era Lovelock, e scrisse che, se una glaciazione si avvicinasse, basterebbe versare nell’aria i gas delle bombolette, ciascuna molecola dei quali trattiene il calore migliaia di volte meglio di una di anidride carbonica. Nella prefazione del 2000 giudicò sciocca la propria idea. Nel frattempo si era saputo che quei gas distruggono l’ozono. Una decina d’anni dopo l’oceanografo John Martin, che aveva trovato nel ferro la sostanza mancante di alcuni mari, promise per scherzo un’era glaciale in cambio di mezza petroliera di ferro. Le prove compiute dal 1993 in poi hanno confermato che il plancton cresce, e hanno mostrato che il ferro affonda in pochi giorni e che molta parte dell’anidride carbonica assorbita ritorna nell’aria.

In entrambi i casi il segno dell’anello era giusto. A mancare era il modello di tutto il resto, che nel primo caso comprendeva l’ozono e nel secondo il destino del plancton morto. Il teorema di Conant e Ashby chiede al regolatore proprio questo.

Chi amministra foreste e parchi ha adottato una regola più modesta, detta gestione adattativa. Ogni decisione è trattata come un esperimento. Si dichiara in anticipo che cosa ci si attende, si misura che cosa accade, e si corregge sia l’azione sia il modello che l’aveva suggerita. È un anello di retroazione nel quale anche il modello impara. Richiede però di potere sbagliare senza perdere tutto, e per questo si addice a un bosco meglio che a un pianeta.

Lovelock aggiunse un avvertimento che non ha dovuto ritirare. Chi rompesse gli anelli che oggi funzionano da soli dovrebbe sostituirli uno per uno, e assumere l’incarico, senza scadenza, di ingegnere del pianeta. Vi sono riserve di aria e di acqua che nessuno ha mai dovuto tenere in ordine. Il primo compito di chi volesse governare la Terra sarebbe di conoscere ciò che già la governa, e di non toccarlo.

## Sei egoisti su un’isola {#coabitanti}

Nel gioco *Coabitanti* sei specie si contendono i trentasei territori di un’isola, e il ragionamento delle margherite è messo alla prova in una partita. Ciascuna si nutre di ciò che un’altra abbandona nell’aria, e la temperatura dipende da tutte. La stella cresce a ogni turno, e il vulcano emette gas o cenere senza preavviso. Se il clima esce dai limiti nessuno vince. Il lettore può governare una specie, oppure lasciare che tutte siano governate dal calcolo e scelgano ogni volta ciò che darà loro più colonie alla fine del turno.

```laboratorio nome=game
Dodici turni in rilievo sui territori di Themis, da una a quattro persone, e un’aria che tutti respirano. Una partita guidata ne spiega le regole.
```

```figura nome=partite
La parte delle isole ancora abitabili alla fine, in cinquecento partite per ciascun caso.
```

Sei specie egoiste conservano l’isola in poco più di metà dei casi. Il numero nasconde due situazioni diverse, che si distinguono osservando i loro gusti. Quando ognuna sta meglio nel clima opposto a quello che produce le isole salvate sono quasi tre su quattro. Quando ognuna prospera nel clima che produce ne restano dodici su cento. Le specie sono altrettanto egoiste nei due casi. Nel primo l’eccesso di ciascuna ritorna a suo danno e la rallenta, come accade alle margherite. La regolazione può nascere fra giocatori che pensano soltanto a sé, purché il verso degli effetti sia favorevole, e nulla obbliga il verso a esserlo. Le nubi di Nubilia, che ripetono l’ipotesi discussa nel capitolo 16, non spostano il risultato. Dove non raffreddano l’aria le isole salvate sono altrettante.

Una specie può invece tenere conto della temperatura comune, e rinunciare a qualche colonia. Se lo fa soltanto Anhela, che respirando scalda l’aria, le isole salvate diventano settantadue su cento. Vi guadagna anche lei, perché su un’isola che dura si raccolgono più punti, e passa in media da 166 a 176. Le altre guadagnano però il doppio, e Anhela arriva prima più di rado. Chi si modera sostiene da solo il costo di un beneficio che va a tutti. Darwin avrebbe riconosciuto la difficoltà. Una varietà prudente soccombe dentro la propria isola, e potrebbe diffondersi soltanto se le isole avessero figlie. È una delle ragioni per le quali non ci si deve aspettare che i viventi si moderino per il bene del pianeta. Una specie che lo faccia dopo averne calcolato le conseguenze sarebbe una novità.

## Dall’isola alla Terra {#terra}

Diciotto anelli, incontrati uno per capitolo, tengono in funzione Themis. La mappa dell’isola è completa. Alcuni sono stati progettati, altri hanno cercato a caso, altri si sono disposti da soli, uno è un vecchio nemico divenuto indispensabile. Si toccano in molti punti, perché l’acqua della macchina alimenta le serre e il vulcano che scalda la caldaia oscura il Sole. Nessuno li ha accordati fra loro.

```figura nome=isola_18
Il diciottesimo anello dell’isola, l’isola intera, e ciò che vi corrisponde sulla Terra.
```

Lovelock vide nella Terra una mappa simile, e la chiamò con un nome solo. Fu un’intuizione feconda, dalla quale è nato un modo di studiare insieme l’aria, le rocce e i viventi che oggi nessuno contesta. Il nome suggeriva anche un’unità che gli anelli non mostrano. Margulis preferiva parlare di molti ecosistemi che ne formano uno grandissimo, e i conti di queste pagine le danno ragione.

Fino a ieri gli anelli si chiudevano senza che nessuno lo sapesse. È un’osservazione del 2018, di Tim Lenton e del filosofo Bruno Latour. Ora una specie li conosce, ne modifica alcuni e potrebbe costruirne di nuovi. Hanno chiamato Gaia 2.0 una Terra nella quale una parte della regolazione fosse consapevole. Sarebbe la prima volta che la riga del governatore viene riempita, e il capitolo suggerisce di riflettere, prima di prendere la penna, su quanto sia stretto l’ingresso del porto.

## La riga {#fine}

La nave fu ormeggiata alle quattro del pomeriggio. I novecento abitanti erano scesi al porto per la posta, e non sapevano nulla delle schede, della brina e della riga. Alcuni si lamentarono delle verdure. L’ispettore restituì il registro delle cariche, e domandò se la riga dovesse restare com’era.

Ilex aveva preparato la risposta durante la notte. Scrisse due parole, che l’ispettore lesse ad alta voce con qualche esitazione: *sine gubernatore*. Nella colonna delle osservazioni aggiunse un rinvio agli altri registri, uno per la macchina, uno per le vasche, uno per le lampade, uno per i sassi, quattro per gli uffici, uno per lo stagno e tre per le serre. Sotto annotò che negli ultimi due chilometri la nave aveva avuto un pilota.

Cyperus asciugò l’inchiostro e fece notare una cosa. I registri di tutto l’anno dimostravano che Themis era ancora abitata. Dalle isole dell’arcipelago rimaste deserte nessuno aveva mai portato il proprio.

Ilex gli chiese di scrivere anche questo.

## Esercizi {#esercizi}

### Esercizio: Un pianeta paziente {#paziente}

Un pianeta passa da un assetto a un altro. Uno su cinquanta è durevole e resta mille milioni di anni, tutti gli altri durano un milione di anni ciascuno. Si calcoli quanti assetti si succedono in media prima di trovarne uno durevole, quale parte del tempo il pianeta trascorre in assetti durevoli, e che cosa cambia nel secondo ciclo rispetto al primo. Si dica in che cosa il processo differisca dalla selezione dei linfociti.

```suggerimento
Se ogni assetto è durevole con probabilità $p$, il primo durevole giunge in media dopo $1/p$ tentativi, compreso l’ultimo.
```

```suggerimento
In un ciclo medio vi sono quarantanove assetti brevi e uno durevole.
```

```risposta
Con una probabilità di uno su cinquanta occorrono in media cinquanta assetti, cioè quarantanove fallimenti che occupano quarantanove milioni di anni. I fallimenti sono quasi tutti, e il tempo che occupano è poco. Quello trascorso in assetti durevoli è $1000/1049 \approx 95\%$.

Nel secondo ciclo non cambia nulla, e la probabilità di riuscire resta una su cinquanta, poiché dell’assetto durevole non è rimasta alcuna copia. Un linfocita che riconosce un invasore lascia invece molti discendenti, che partono da ciò che egli aveva raggiunto.

Chi visitasse il pianeta in un istante qualunque lo troverebbe quasi certamente in buone condizioni, e potrebbe attribuirgli un’abilità. Il pianeta è quasi sempre in buone condizioni, e non è mai diventato più abile nel trovarle.
```

### Esercizio: Tre censimenti {#censimenti}

In due regioni della galassia si sono formati molti pianeti, mille per ogni età considerata. Nella prima ne sono ancora abitabili 475 fra quelli di un miliardo di anni, 187 fra quelli di due, 73 fra quelli di tre. Nella seconda i numeri sono 248, 120 e 73. Si calcoli per ciascuna regione la parte di pianeti che supera il secondo miliardo di anni e quella che supera il terzo. Si dica in quale regione i pianeti differiscono per stabilità, e se se ne possa concludere che la vita li regola.

```suggerimento
Si divida ciascun numero per quello precedente.
```

```suggerimento
Se tutti corressero lo stesso rischio, i due rapporti sarebbero uguali.
```

```risposta
Nella prima regione i rapporti sono $187/475 \approx 0{,}39$ e $73/187 \approx 0{,}39$. Il rischio è costante, e basta la sorte a spiegarlo. Nella seconda sono $120/248 \approx 0{,}48$ e $73/120 \approx 0{,}61$. Chi è invecchiato corre un rischio minore.

Il rischio può diminuire senza che alcun pianeta sia cambiato. Se ne prendano cento fragili, dei quali a ogni miliardo di anni ne resta uno su cinque, e cento robusti, dei quali ne restano tre su cinque. Supera il primo miliardo di anni il 40%, il secondo il 50% dei rimasti, il terzo il 56%. Ogni gruppo ha mantenuto il proprio rischio, e fra i vecchi i fragili sono quasi scomparsi. I numeri della seconda regione sono dunque il segno che i pianeti erano diversi fin dall’inizio.

Non se ne può concludere che la vita li regoli. La differenza potrebbe dipendere dalle rocce, dalla grandezza o dalla stella. Occorrerebbe confrontare, nella stessa regione, pianeti abitati e pianeti privi di vita.
```

### Esercizio: Posti liberi {#posti}

Nel programma i posti che si liberano vanno tutti a rilevatori nuovi, presi a caso. Lo si modifichi in modo che vadano tutti a copie di quelli presenti. Il resto deve rimanere invariato.

```inizio
// Un ufficio nel quale i rilevatori adatti vivono a lungo e non lasciano copie.

// La quota dei rilevatori adatti.
state x = 0;
// I posti che si liberano a ogni turno: chi è adatto vive cinque volte di più.
let F = 0.02 * x + 0.1 * (1 - x);
// Questa riga va corretta: il numero è la parte dei posti che va a copie.
let m = 0;
// La parte dei posti che spetta a rilevatori adatti.
let A = m * (0.99 * x + 0.0001 * (1 - x)) + (1 - m) * 0.01;
// Chi arriva meno chi se ne va.
x' = F * A - 0.02 * x;
// Trecento turni.
run 300;
// La quota alla fine.
show "rilevatori adatti, in percento" 100 * x;
```

```soluzione confronta=andamento
// Un ufficio nel quale i rilevatori adatti vivono a lungo e lasciano copie.

// La quota dei rilevatori adatti.
state x = 0;
// I posti che si liberano a ogni turno: chi è adatto vive cinque volte di più.
let F = 0.02 * x + 0.1 * (1 - x);
// Tutti i posti vanno a copie.
let m = 1;
// La parte dei posti che spetta a rilevatori adatti.
let A = m * (0.99 * x + 0.0001 * (1 - x)) + (1 - m) * 0.01;
// Chi arriva meno chi se ne va.
x' = F * A - 0.02 * x;
// Trecento turni.
run 300;
// La quota alla fine.
show "rilevatori adatti, in percento" 100 * x;
```

```suggerimento
La quota deve restare quasi nulla per un centinaio di turni, e poi superare il novanta per cento.
```

```sbagliata
state x = 0;
let F = 0.02 * x + 0.1 * (1 - x);
let m = 0.5;
let A = m * (0.99 * x + 0.0001 * (1 - x)) + (1 - m) * 0.01;
x' = F * A - 0.02 * x;
run 300;
show "rilevatori adatti, in percento" 100 * x;
```

### Esercizio: Una nave più pesante del previsto {#carica}

Il pilota ha preparato i propri ordini per una nave leggera, che obbedisce in due minuti. Questa ne impiega otto. Si corregga l’anticipo con cui egli guarda l’angolo, in modo che la nave non oscilli. Il resto deve rimanere invariato.

```inizio
// Un pilota che crede la nave più leggera di com’è.

// L’angolo rispetto alla rotta, in gradi.
state p = 20;
// Quanto l’angolo cambia in un minuto.
state r = 0;
// Il tiro dei rimorchiatori.
state f = 0;
// L’angolo segue la rotazione.
p' = r;
// La nave obbedisce in otto minuti.
r' = (f - r) / 8;
// Questa riga va corretta: il numero davanti a r è l’anticipo, in minuti.
f' = (-0.8 * (p + 2 * r) - f) / 3;
// Mezz’ora.
run 30;
// L’angolo all’ingresso del porto.
show "angolo all’ingresso, in gradi" p;
```

```soluzione confronta=andamento
// Un pilota che conosce l’inerzia della nave.

// L’angolo rispetto alla rotta, in gradi.
state p = 20;
// Quanto l’angolo cambia in un minuto.
state r = 0;
// Il tiro dei rimorchiatori.
state f = 0;
// L’angolo segue la rotazione.
p' = r;
// La nave obbedisce in otto minuti.
r' = (f - r) / 8;
// L’anticipo è uguale all’inerzia della nave.
f' = (-0.8 * (p + 8 * r) - f) / 3;
// Mezz’ora.
run 30;
// L’angolo all’ingresso del porto.
show "angolo all’ingresso, in gradi" p;
```

```suggerimento
Il calcolo del capitolo indica il valore per il quale l’inerzia scompare dalla previsione.
```

```sbagliata
state p = 20;
state r = 0;
state f = 0;
p' = r;
r' = (f - r) / 8;
f' = (-0.8 * (p + 4 * r) - f) / 3;
run 30;
show "angolo all’ingresso, in gradi" p;
```

## Per approfondire {#letture}

- A. R. Wallace, *On the Tendency of Varieties to Depart Indefinitely from the Original Type*, «Journal of the Proceedings of the Linnean Society. Zoology» 3 (1858), pp. 53-62.
- G. M. Edelman, *Darwinismo neurale. La teoria della selezione dei gruppi neuronali*, Einaudi, Torino 1995, capitolo 1. Le tre condizioni dei sistemi selettivi.
- R. C. Conant, W. R. Ashby, *Every Good Regulator of a System Must Be a Model of that System*, «International Journal of Systems Science» 1 (1970), pp. 89-97.
- T. S. Ray, *An Approach to the Synthesis of Life*, in *Artificial Life II*, a cura di C. G. Langton e altri, Addison-Wesley, Redwood City 1991, pp. 371-408.
- S. A. Kauffman, *The Origins of Order. Self-Organization and Selection in Evolution*, Oxford University Press, New York 1993.
- G. Nicolis, I. Prigogine, *La complessità. Esplorazioni nei nuovi campi della scienza*, Einaudi, Torino 1991, pp. 195-197.
- T. M. Lenton e altri, *Selection for Gaia across Multiple Scales*, «Trends in Ecology & Evolution» 33 (2018), pp. 633-645.
- T. Tyrrell, *Chance Played a Role in Determining Whether Earth Stayed Habitable*, «Communications Earth & Environment» 1 (2020), 61.
- T. M. Lenton, B. Latour, *Gaia 2.0*, «Science» 361 (2018), pp. 1066-1068.
- J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, nuova edizione 2000, pp. ix, 123-124 e 139-140. La proposta, il ritiro e l’avvertimento.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, pp. 422-423 per le prove con il ferro e 518-520 per la gestione adattativa.
