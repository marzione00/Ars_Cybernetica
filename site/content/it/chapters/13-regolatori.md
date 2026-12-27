---
sottotitolo: Cronache dell’Anfitrite · La riga rimasta in bianco
apertura: Il comandante aprì il ruolo di equipaggio alla riga del timoniere, intinse la penna e si accorse di non sapere che cosa scrivere. Durante il viaggio aveva trovato molte cose che si governavano da sé, e nessuna era quella che cercava.
copertina: ruolo
---

## Una lettera da Ternate {#ternate}

Nel febbraio del 1858 Alfred Russel Wallace si trovava a Ternate, una piccola isola vulcanica delle Molucche, e scriveva un saggio che avrebbe spedito a Charles Darwin. Voleva spiegare perché in natura non si incontrino animali con un difetto vistoso e senza compenso. Per farsi capire dai lettori inglesi scelse un oggetto che tutti avevano veduto. L’azione del principio che proponeva, scrisse, era esattamente simile a quella del regolatore centrifugo della macchina a vapore, che corregge le irregolarità quasi prima che si manifestino. Nessuno squilibrio, nel regno animale, può raggiungere una grandezza notevole, perché si farebbe sentire al primo passo rendendo difficile l’esistenza.

Il saggio fu letto a Londra il primo luglio, insieme ad alcune pagine di Darwin. È il primo testo in cui la selezione naturale viene presentata al pubblico, e contiene un paragone fra una macchina costruita da un ingegnere e un processo che non ha avuto alcun costruttore. Il paragone è felice. Ha anche un difetto, che occupa questo capitolo. Due cose che si comportano nello stesso modo possono esistere per ragioni diverse, e le ragioni decidono che cosa accadrà quando le condizioni cambieranno.

I dodici capitoli precedenti hanno esaminato regolatori di ogni genere, uno per volta. Ora si possono disporre sullo stesso tavolo.

## Tre nomi per una riga {#riga}

Il comandante fece chiamare il meccanico, la dottoressa e lo scrivano, e mostrò loro la riga. Entro due giorni sarebbe comparsa la costa, e con essa l’ultimo porto del viaggio. Negli scali precedenti la nave era rimasta in rada, e nessuno aveva fatto domande. Questa volta il ruolo di equipaggio sarebbe stato consegnato al pilota, e una riga vuota avrebbe richiesto una spiegazione.

Il meccanico propose di scrivervi il nome del cantiere. La velocità era rimasta a sedici nodi perché qualcuno aveva calcolato il peso di due sfere, e chi ha progettato la macchina la governa anche da lontano. La dottoressa obiettò che nessun cantiere aveva previsto le schede dei porti. L’ufficio le scopriva perché possedeva quattrocento rilevatori presi a caso, e perché quelli utili venivano conservati. Propose di scrivere che la nave era governata dalle proprie prove. Lo scrivano ricordò le lampade. Nessuno le aveva progettate e nessuno le aveva provate, e in quattro giorni si erano fermate.

Il comandante osservò che ciascuno aveva ragione su una parte della nave. Domandò come si potesse sapere, davanti a qualcosa che si governa da sé, a quale dei tre casi appartenesse.

## Tre linee identiche {#tracciati}

La prima risposta è scoraggiante. Finché le cose vanno bene non si può sapere.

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
// Le forze si ricostituiscono lentamente, e uno scarto grande le consuma in fretta.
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

Con il disturbo ordinario i tre scarti alla fine valgono 0,30, 0,30 e 0,26. Un osservatore che disponesse di mille giorni di misure tranquille avrebbe mille conferme della stessa cosa. Portando il disturbo a 2 la macchina raggiunge il fermo e da quel momento non oppone più resistenza ulteriore. L’organismo tiene per un tempo che dipende dalle sue riserve, e poi cede più rapidamente della macchina. La reazione chimica non ha un fermo e trattiene lo scarto. Con un disturbo di −1,2 i ruoli si invertono, perché una roccia può consumare meno gas del solito, e non può consumarne meno di nulla.

I limiti raccontano l’origine. Il fermo della valvola si trova dove un costruttore ha ritenuto che nessuna tempesta sarebbe arrivata. Le riserve di un corpo bastano per le difficoltà che i suoi antenati hanno superato più spesso. I limiti della reazione stanno dove li mettono le leggi della chimica, che non sono state scritte per proteggere qualcuno. Per conoscere un regolatore occorre dunque interrogare i suoi fallimenti, oppure la sua storia.

## Quanto costa un regolatore {#fatica}

La storia si può misurare in tentativi. Il capitolo 2 aveva considerato apparati come quello di Ashby, formati da unità collegate fra loro con intensità prese a caso, e aveva trovato che la maggior parte è instabile. Si supponga di averne bisogno di uno stabile. Un progettista che conosce la teoria lo costruisce al primo tentativo. Chi non la conosce ha altre tre possibilità.

```figura nome=fatica
I tentativi necessari per ottenere un apparato stabile, secondo il numero delle unità. L’asse verticale procede per potenze di dieci.
```

La prima è provare a caso, e il costo cresce sempre più in fretta. La seconda è provare a caso *a partire da ciò che ha funzionato meglio*. Fino a otto unità il vantaggio non esiste, e le copie costano perfino di più. Con undici unità il rapporto è di diciannove a uno a favore delle copie, e con dodici supera ottanta. È la differenza fra la selezione e la fortuna, e per vederla occorre che il problema sia abbastanza difficile. La terza possibilità non richiede alcuna ricerca. Se ogni unità è collegata a poche altre la stabilità è il caso ordinario, e basta non sforzarsi di evitarla.

Sono le tre origini di cui si discuteva a bordo. Il progetto spende conoscenza. La selezione spende tentativi, e ne spende pochi perché conserva il risultato di quelli precedenti. L’ordine spontaneo non spende nulla, e non si può nemmeno chiedergli qualcosa di preciso.

## Le tre condizioni {#condizioni}

La parola selezione viene usata con larghezza, e per il caso della biosfera la precisione è necessaria. Gerald Edelman aveva ricevuto nel 1972 il premio Nobel per la struttura degli anticorpi, e dedicò gli anni successivi a chiedersi che cosa avessero in comune la risposta immunitaria, l’evoluzione delle specie e, secondo la sua ipotesi, il cervello. Ne ricavò le tre condizioni che il capitolo 4 ha già ricordato. Vi deve essere una fonte di varietà che non dipenda da ciò che si incontrerà. Vi deve essere un incontro ripetuto con un ambiente indipendente. Vi deve essere infine un modo di moltiplicare, di preferenza, le varianti che nell’incontro sono riuscite meglio.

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

L’ultimo caso merita attenzione, perché è quello del capitolo 9. Chi dura di più diventa più frequente, e quando scompare porta con sé ciò che lo rendeva durevole. Il successivo ricomincia da capo. La durata seleziona, e non accumula.

```calcolo titolo="Il soffitto di chi non lascia copie"
Nella figura un rilevatore con $k$ posizioni corrette vive in media un tempo proporzionale a $2^{k/2}$. Quando i posti liberi vanno a rilevatori presi a caso, la quota di quelli con $k$ posizioni corrette è proporzionale alla frequenza con cui arrivano per la durata della loro vita,

$$p_k \propto \binom{16}{k} \left( \sqrt{2} \right)^k$$

È la distribuzione di sedici monete truccate, ciascuna delle quali dà testa con probabilità $\frac{\sqrt{2}}{1 + \sqrt{2}} \approx 0{,}586$. La media è $16 \cdot 0{,}586 \approx 9{,}4$, il valore al quale la linea si arresta. Prolungare l’esperimento non serve. Con le copie il soffitto non esiste, e la salita continua finché gli errori di copia lo permettono.
```

## Le difese e gli intrusi {#difese}

Con le tre condizioni si può rileggere la storia che occupa la seconda parte del libro, quella delle schede e dell’ufficio di sanità. Ogni riga della tavola che segue è il riassunto di un capitolo.

```figura nome=griglia
Dieci regolatori e le tre condizioni. Una casella gialla indica che la condizione è soddisfatta perché qualcuno se ne incarica.
```

L’elenco delle firme è un progetto. Un analista studia il virus catturato, scrive il tratto che lo riconosce e lo distribuisce. La sola parte che avviene da sé è il confronto con i file. I rilevatori presi a caso possiedono varietà e incontro, e quando ne muore uno utile non resta traccia di lui. L’ufficio con memoria conserva il rilevatore riuscito e lo sottrae al ricambio. Non ne ricava discendenti, e chiede a una persona di confermare che la scheda scoperta fosse davvero dannosa. I linfociti si moltiplicano, e non chiedono nulla a nessuno. Quando i programmatori hanno dato ai propri sistemi il nome di immunitari, il nome descriveva un’intenzione, che la tavola permette di misurare casella per casella. Riempirle tutte avrebbe un prezzo. Il capitolo 7 ha mostrato che cosa può fare una difesa che moltiplica da sola le proprie risposte e sbaglia bersaglio.

Il virus informatico occupa una riga simmetrica. Si moltiplica senza aiuto e incontra un ambiente che lo elimina o lo risparmia. Gli manca la varietà. Un programma ordinario al quale si cambi un’istruzione a caso quasi sempre smette di funzionare, e per quanto si sa nessun virus è diventato qualcosa di nuovo grazie ai propri errori di copia. Le varianti che si inseguono nel capitolo 8 sono state scritte da qualcuno. La corsa fra attacco e difesa è una coevoluzione nella quale, da entrambe le parti, una casella è occupata da una persona.

Che cosa accadrebbe se tutte e tre le condizioni fossero soddisfatte si sa dal 1990. Tom Ray, un biologo che aveva studiato le foreste della Costa Rica, scrisse un programma di ottanta istruzioni capace soltanto di copiarsi, e lo depose in un calcolatore immaginario, simulato all’interno di uno vero, il cui linguaggio sopportava gli errori. Aveva scelto quel recinto su consiglio di altri studiosi, che temevano una fuga. Lasciò che alcune copie risultassero sbagliate. In poche ore comparvero programmi di quarantacinque istruzioni, che non sapevano copiarsi e usavano a questo scopo le istruzioni dei vicini. Erano parassiti, e nessuno li aveva scritti. In seguito comparvero programmi che resistevano ai parassiti. Ray chiamò quel mondo Tierra, che in spagnolo significa Terra, e la Terra vera è l’argomento che resta.

## Ciò che nessuno ha cercato {#ordine}

La terza origine è la più difficile da vedere, perché non lascia né un disegno né una genealogia. Le lampade del capitolo 3 si fermavano per una proprietà delle reti con pochi collegamenti. Le celle della padella nascevano da un flusso di calore, e scomparivano quando il cuoco spegneva il fuoco. Al termostato delle rocce del capitolo 11 non contribuisce alcun interesse. Il calcio si scioglie più in fretta quando fa caldo, e il clima ne risulta trattenuto.

Stuart Kauffman ha sostenuto a lungo che l’ordine di questo tipo sia la materia prima della selezione, che lavora meglio su sistemi già ordinati in partenza. Nicolis e Prigogine vi aggiungono un’osservazione che riguarda da vicino il nostro argomento. Descrivono la complessità come un equilibrio fra ciò che innova e ciò che trattiene, e collocano ai due lati due modi di perderla. Da una parte vi è un sistema in cui ogni elemento agisce per conto proprio. Dall’altra vi è uno stato uniforme, che schiaccia ogni fluttuazione, e che essi paragonano a un fossile. Lo chiamano, fra virgolette, omeostatico.

La parola è la stessa con cui Lovelock descriveva la salute della Terra. Nel primo caso indica ciò che resta quando la vita di un sistema è finita, nel secondo ciò che la conserva. Il disaccordo si scioglie domandando *che cosa* venga mantenuto costante. Un animale tiene ferma la temperatura del sangue per potersi muovere in ogni stagione. Se tenesse ferma ogni grandezza sarebbe una statua. Di un regolatore conviene dunque sapere tre cose: quale quantità trattenga, quali lasci variare per riuscirvi, e a vantaggio di chi.

## La biosfera davanti alle tre origini {#biosfera}

| Domanda | La macchina | L’organismo | La biosfera |
| --- | --- | --- | --- |
| Da dove viene la regola | Da un progetto | Da una lunga selezione | Da molte origini, un anello per volta |
| Dove è conservata | In un disegno | Nei geni | In nessun luogo |
| Che cosa mantiene | Un valore scelto da altri | Ciò che ha permesso di lasciare discendenti | Alcune quantità, nessuna delle quali è uno scopo |
| Quali disturbi conosce | Quelli previsti | Quelli incontrati dagli antenati | Quelli abbastanza lenti |
| Che cosa segue a un fallimento | Una riparazione | Una morte, e altri continuano | Un altro assetto, con altri abitanti |
| Come migliora | Quando qualcuno corregge il disegno | Di generazione in generazione | Non migliora, e può durare |

L’ultima colonna riassume la terza parte del libro. La biosfera contiene regolatori prodotti dalla selezione, come i microbi che riportano l’azoto del mare in rapporto con il fosforo, e ciascuno di loro agisce per sé. Contiene regolatori che nessuno ha selezionato, come le rocce. Può essere stata favorita dalla durata, perché gli assetti instabili sono scomparsi e un osservatore non avrebbe potuto assistervi. Come insieme non possiede discendenti, e nessuna delle sue proprietà può essere stata affinata per il bene dell’insieme.

Si può quindi rispondere alla domanda del titolo di questa parte. La Terra è governata in molti luoghi e in molti modi, e non è governata come una cosa sola. L’affermazione è più debole di quella di Lovelock e più forte di quella secondo cui la vita sarebbe un passeggero. Ha inoltre il vantaggio di potere essere smentita. La smentirebbe la scoperta di un anello che attraversi molte specie, che costi a ciascuna di esse, che giovi soltanto all’insieme, e che si sia mantenuto senza che vi sia stato un modo di escludere chi non contribuisce.

## Che cosa dovremmo vedere {#eta}

Un solo pianeta non permette di distinguere la fortuna dalla stabilità. Il capitolo 9 lo aveva mostrato ricominciando cento volte la storia di ciascun pianeta, e nessun astronomo può farlo. Se si potessero osservare molti pianeti di età diversa, tuttavia, una misura sarebbe possibile.

```figura nome=eta
La parte dei pianeti ancora abitabili che si perde in trecento milioni di anni, secondo l’età. Centomila pianeti calcolati per ciascuna ipotesi.
```

Le due popolazioni sono scelte in modo che dopo tre miliardi di anni ne rimanga la stessa parte, sette su cento. Se conta soltanto la sorte, il rischio di un pianeta anziano è uguale a quello di uno giovane. Se alcuni pianeti possiedono anelli migliori di altri il rischio diminuisce con l’età, perché i peggiori sono già scomparsi. È la selezione per sola durata resa visibile. I demografi conoscono questo effetto, e sanno che può ingannare. Il rischio di ciascun pianeta è rimasto quello che era. È cambiato l’elenco dei presenti.

```banco nome=censimento titolo="Quanti pianeti occorrono" vista=curve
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

La costa comparve due giorni dopo l’apertura delle serre. Il pilota del porto salì a bordo da una barca, chiese il ruolo di equipaggio e domandò chi fosse al timone. Il comandante gli disse la verità. Il pilota rifletté e rispose che la cosa era insolita, e che fino a quel punto non gli sembrava preoccupante. Il mare aperto perdona. L’ingresso del porto era largo quaranta metri, fra due scogliere, e nessun congegno di bordo lo aveva mai incontrato. Fece agganciare due rimorchiatori.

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

Un pilota che guardi soltanto l’angolo fa oscillare la nave sempre di più. È il regolatore del capitolo 1 con un ritardo eccessivo. Il pilota del porto fece due domande, quanto pesasse la nave e quanto carbone le fosse rimasto, e poi diede ordini che sembravano sbagliati, facendo tirare in senso contrario quando la prua era ancora lontana dalla rotta.

```calcolo titolo="Perché otto minuti"
Sia $p$ l’angolo, $r$ la rotazione e $f$ il tiro. La nave obbedisce secondo $r' = (f - r)/M$. Il pilota considera l’angolo previsto $q = p + a r$, che cambia con velocità

$$q' = r + \frac{a}{M} (f - r)$$

Quando $a = M$ i due termini in $r$ si cancellano, e resta $q' = f$. La grandezza che il pilota ha in mente obbedisce al tiro senza alcuna inerzia. Il peso della nave non è scomparso. È stato messo nella testa del pilota, con il valore giusto, e da quel momento non disturba più la regolazione. Se la nave è più carica di quanto egli creda i termini non si cancellano, e l’oscillazione ricompare.
```

Nel 1970 Roger Conant e W. Ross Ashby, l’inventore dell’omeostato, dimostrarono un teorema che ha per titolo la propria conclusione. Ogni buon regolatore di un sistema deve essere un modello di quel sistema. Le ipotesi sono più restrittive di quanto il titolo lasci credere, poiché la dimostrazione riguarda i regolatori che siano insieme i più efficaci e i più semplici. Il caso del pilota ne mostra il senso. Le sfere della macchina contengono il modello del loro costruttore, i linfociti quello che gli antenati hanno pagato con la vita. La biosfera non contiene alcun modello di sé stessa. Contiene, da poco tempo, esseri capaci di farne uno.

Questa circostanza ha una conseguenza che il lettore avrà già tratta. Gli esseri umani modificano oggi il clima molto più in fretta di quanto le rocce possano correggerlo, e nessuno degli anelli rapidi che conosciamo è stato selezionato per farlo al loro posto. La Terra ha superato di peggio. Lo ha fatto con altri abitanti, e in tempi nei quali una civiltà non trova riparo. Chi confida che il pianeta si governi da sé confonde la durata della vita con la propria. L’ingresso del porto è stretto, e per quel tratto occorre qualcuno che conosca la nave.

## La riga {#fine}

La nave fu ormeggiata alle quattro del pomeriggio. I novecento passeggeri scesero senza sapere nulla delle schede, della brina e del timone, e alcuni si lamentarono delle verdure. Il pilota restituì il ruolo di equipaggio, e domandò se la riga dovesse restare com’era.

Il comandante aveva preparato la risposta durante la notte. Scrisse due parole, che il pilota lesse ad alta voce con qualche esitazione, *sine gubernatore*. Nella colonna delle osservazioni aggiunse un rinvio ai registri, uno per la macchina, uno per le vasche, uno per le lampade, quattro per gli uffici e tre per le serre. Sotto annotò che gli ultimi due chilometri erano stati percorsi con un pilota.

Lo scrivano asciugò l’inchiostro e fece notare una cosa. I registri di tutto il viaggio dimostravano che la nave era arrivata. Nessuna delle navi che non erano arrivate aveva mai consegnato i propri.

Il comandante gli chiese di scrivere anche questo.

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
Occorrono in media cinquanta assetti, cioè quarantanove fallimenti che occupano quarantanove milioni di anni. Il tempo trascorso in assetti durevoli è $1000/1049 \approx 95\%$. Nel secondo ciclo non cambia nulla, e la probabilità di riuscire resta una su cinquanta, poiché dell’assetto durevole non è rimasta alcuna copia. Un linfocita che riconosce un invasore lascia invece molti discendenti, che partono da ciò che egli aveva raggiunto. Il pianeta è quasi sempre in buone condizioni, e non è mai diventato più bravo a trovarle.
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
Nella prima regione i rapporti sono $187/475 \approx 0{,}39$ e $73/187 \approx 0{,}39$. Il rischio è costante, e basta la sorte a spiegarlo. Nella seconda sono $120/248 \approx 0{,}48$ e $73/120 \approx 0{,}61$. Chi è invecchiato corre un rischio minore, segno che i pianeti erano diversi fin dall’inizio e che i meno stabili sono scomparsi. Non se ne può concludere che la vita li regoli. La differenza potrebbe dipendere dalle rocce, dalla grandezza o dalla stella. Occorrerebbe confrontare, nella stessa regione, pianeti abitati e pianeti privi di vita.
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
