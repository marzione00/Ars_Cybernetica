---
sottotitolo: Cronache di Themis · Il registro delle consegne
apertura: Il provveditore Ilex aveva chiesto quante schede si possano ricavare da una sola scheda sfuggita, prima che qualcuno se ne accorga. Lo scrivano Cyperus ne trovò due in una settimana. Dalla prima non era stata ricavata alcuna copia, dalla seconda duecentottantaquattro.
copertina: terrazze
---

## Seimila macchine {#verme}

La sera del 2 novembre 1988 un programma cominciò a copiarsi da un calcolatore all’altro attraverso la rete Internet. Sfruttava alcuni difetti dei sistemi derivati dallo Unix di Berkeley, e una volta entrato in una macchina vi cercava gli indirizzi di altre da raggiungere. Prima di stabilirsi controllava se una sua copia fosse già presente. Una volta su sette, però, saltava il controllo; le copie si accumulavano allora nella stessa macchina, che rallentava fino a non poter svolgere altro lavoro.

Nei giorni seguenti i giornali riferirono che erano stati colpiti seimila calcolatori. La cifra aveva un’origine, e la ricostruirono pochi mesi dopo Mark Eichin e Jon Rochlis, del Massachusetts Institute of Technology, che avevano partecipato all’analisi del programma. Intervistati per la televisione, due colleghi avevano ricordato che la rete contava circa sessantamila nodi, e avevano stimato al dieci per cento la quota delle macchine infette fra le duemila del loro istituto. La stima, scrivono Eichin e Rochlis, era una pura congettura, che in quel momento pareva ragionevole.

```figura nome=stima
La formazione di un dato. La quota indovinata per un istituto fu applicata alla rete intera.
```

Contare le macchine colpite è difficile anche quando l’episodio si è concluso. Prevederne il numero mentre il programma si propaga richiede di sapere in quale modo esso cresca, e con quale rapidità le macchine vengano ripulite. Negli stessi anni la questione si poneva per i virus trasmessi con i dischetti, assai più lenti, dei quali si annunciava di frequente una diffusione senza limiti.

A verificarlo si dedicarono, nei laboratori IBM di Yorktown Heights, Jeffrey Kephart e Steve White. Il loro primo articolo, del 1991, adatta ai calcolatori la teoria matematica delle epidemie; il secondo, del 1993, la mette a confronto con le segnalazioni raccolte in una popolazione numerosa e stabile di personal computer; un resoconto del 1995, scritto con David Chess, ne riassume l’esito dopo sei anni di osservazioni condotte su alcune centinaia di migliaia di macchine. Meno di un decimo dei virus conosciuti era mai comparso in un incidente reale. Nell’ultimo anno dieci soltanto ne avevano provocati più di due terzi. Un’organizzazione ben preparata registrava all’incirca un incidente ogni tre mesi per ogni mille macchine.

Quasi tutti i virus, dunque, si estinguevano senza che alcuno li combattesse in particolare, e pochi si diffondevano. Dai danni che erano capaci di produrre la differenza non dipendeva. Il capitolo ricostruisce il ragionamento che la spiega e, nella seconda parte, il rimedio che Kephart e White ne trassero.

## La domanda di Ilex {#domanda}

Gli abitanti di Themis chiamavano micelio la rete delle consegne, perché si era estesa da sola, come fa un fungo nel suolo del bosco, e nessuno ne possedeva la pianta. Le macchine che obbedivano a una scheda erano quattrocento. Ciascuna ne scambiava con poche altre, in media quattro, secondo consuetudini che nessuno aveva stabilito: una pompa prestava la propria a quella accanto, un forno la riceveva dal magazzino, la terrazza inferiore ne mandava una copia alla superiore. Quando fra le schede ne capitava una dannosa, il perforatore ne ricavava copie come di ogni altra, e gli apprendisti le consegnavano.

Per rispondere a Ilex la dottoressa Silene aveva bisogno di due numeri. Il primo era il tempo che trascorre prima che una macchina colpita venga scoperta; dai rapporti dei mesi precedenti risultava di quattro giorni, in media, con grandi differenze da un caso all’altro. Il secondo era la frequenza delle consegne. Lungo ciascun collegamento passava una copia ogni quattro giorni circa.

I due tempi erano uguali, e Cyperus ne dedusse che una scheda avesse una probabilità su due di passare lungo un dato collegamento prima di essere tolta. Con quattro collegamenti ne sarebbero derivate in media due schede. Ognuna delle due, trovandosi nella stessa condizione della prima, ne avrebbe prodotte altre due.

```figura nome=discendenza
La discendenza di una scheda. I tratti che non raggiungono alcuna macchina sono collegamenti lungo i quali la copia non è passata in tempo.
```

```calcolo titolo="Una probabilità su due"
Ogni giorno si lanciano due dadi a quattro facce. Se il primo dà uno la macchina viene scoperta, se il secondo dà uno la copia passa. I due dadi sono uguali, e nessuno dei due ha motivo di riuscire per primo: la copia precede la scoperta una volta su due. Il conto trascura i pareggi, che accadono una volta su sette. Basta però lanciare dadi con più facce a intervalli più brevi, ogni ora, poi ogni minuto, perché i pareggi diventino rari quanto si vuole.

Al termine di questo passaggio i due tempi sono senza memoria, e seguono leggi esponenziali, il primo con ritmo $\delta$, il secondo con ritmo $b$. La copia passa se il secondo è più breve del primo, cioè con probabilità

$$T = \int_0^\infty b \, e^{-b t} \, e^{-\delta t} \, dt = \frac{b}{b + \delta}$$

Con $b = \delta = 0{,}25$ al giorno si ottiene $T = 1/2$, come voleva la simmetria. L’integrale serve quando i due ritmi sono diversi. Se le copie passassero due volte più spesso la probabilità sarebbe due terzi.

Fin qui si è seguito un solo collegamento. Quando ogni macchina ne ha in media $k$, disposti a caso, il numero medio di macchine colpite da ciascuna è

$$R = k \, T$$

e vale 2 con $k = 4$. Il valore si riferisce alle prime fasi, quando le macchine all’altro capo dei collegamenti sono quasi tutte ancora intatte.
```

Il numero medio di macchine colpite da ciascuna macchina colpita, finché le altre sono intatte, si indica con $R$. Con $R = 2$ la terza generazione conta otto schede, la decima ne conterebbe 1.024. L’isola ha quattrocento macchine, e il calcolo cessa perciò di valere prima di arrivarvi. Silene ne trasse una sola conclusione certa. Se ogni scheda ne produceva più di una, la discendenza poteva crescere; se ne produceva meno di una, ogni generazione sarebbe stata in media meno numerosa della precedente, fino all’ultima.

## Due ritmi {#ritmi}

Un dischetto infetto dimenticato in un cassetto, o un collega che non è stato avvertito, bastano a riportare il virus dove era stato eliminato. Kephart e White partirono perciò da un modello ancora più semplice, nel quale una macchina ripulita può essere colpita di nuovo. In ogni istante il numero delle macchine colpite cresce per effetto dei contatti e diminuisce per effetto delle scoperte. Il primo ritmo dipende da quante macchine sono colpite e da quante restano da colpire, il secondo soltanto da quante sono colpite.

```figura nome=bilancio
I due ritmi al crescere della quota di macchine colpite. Dove le linee si incontrano le macchine colpite in un giorno sono tante quante quelle ripulite.
```

Quando una macchina colpita ne colpisce in media meno di un’altra, la linea del contagio resta per intero al di sotto di quella della scoperta. Il virus scompare, qualunque sia il numero di macchine dal quale è partito. Quando ne colpisce più di una, le due linee si incontrano in un punto diverso da zero, e la quota corrispondente si mantiene nel tempo. Il valore uno separa i due comportamenti e prende il nome di soglia epidemica. Nel resoconto del 1995 due simulazioni la illustrano: nella prima il ritmo del contagio è cinque volte quello della scoperta, e la diffusione sale fino a un livello stabile; nella seconda è inferiore del dieci per cento, e si osservano soltanto piccoli focolai che si spengono.

```banco nome=bilancio titolo="L’equilibrio fra i due ritmi" vista=phase
// Un contagio dal quale non si resta protetti: una macchina ripulita può essere colpita di nuovo.

// Quante macchine colpisce ciascuna, quando le altre sono intatte.
param "macchine colpite da ciascuna" R = 2 in 0..6;
// Il tempo medio che precede la scoperta.
param "giorni prima della scoperta" T = 4 in 1..20;
// La quota di macchine colpite, all’inizio il due per cento.
state x = 0.02;
// I contatti con macchine intatte la aumentano, le scoperte la riducono.
x' = (R * x * (1 - x) - x) / T;
// Due mesi.
run 60;
// La quota raggiunta alla fine.
show "quota di macchine colpite" x;
```

La vista «Fasi» disegna la differenza fra i due ritmi. Con $R = 2$ essa si annulla in due punti: lo zero è instabile, perché basta una macchina colpita ad allontanarsene, e il cinquanta per cento è stabile. Spostando il cursore verso uno, il secondo punto scivola verso il primo e lo raggiunge alla soglia. Al di sotto resta soltanto lo zero, divenuto stabile. Il cursore dei giorni modifica la rapidità con cui il punto viene raggiunto e lascia il punto dove si trova.

```calcolo titolo="La quota di equilibrio"
Si considerino cento macchine, delle quali cinquanta colpite. Con $R = 2$ e una scoperta ogni quattro giorni, ciascuna delle cinquanta compie in media mezzo contatto al giorno: sono venticinque contatti, e la metà cade su macchine già colpite. Le nuove sono dodici e mezza. Nello stesso giorno ne viene scoperta una su quattro, cioè dodici e mezza. Il numero resta dov’era.

Si ripeta il conto con venti macchine colpite. I contatti sono dieci, otto dei quali su macchine intatte, le scoperte cinque, e il numero cresce. Con ottanta i contatti sono quaranta, otto soltanto riescono, le scoperte sono venti, e il numero diminuisce. Da entrambe le parti si ritorna a cinquanta.

Sia $x$ la quota di macchine colpite, $\beta$ il numero di contatti giornalieri capaci di trasmettere la scheda, $\delta$ il ritmo della scoperta. Il modello è

$$x' = \beta \, x (1 - x) - \delta \, x = \delta \, x \, (R - 1 - R \, x), \qquad R = \frac{\beta}{\delta}$$

La velocità si annulla per $x = 0$ e per $x = 1 - 1/R$. Il secondo valore è positivo soltanto se $R > 1$. Con $R = 2$ vale $1/2$, con $R = 5$ vale $4/5$.

Il modello suppone che ogni contatto avvenga con una macchina scelta a caso fra tutte, e che $\beta$ non diminuisca mai. In una rete con quattro collegamenti fissi una stessa coppia può scambiarsi più volte la medesima copia, e i passaggi ripetuti non producono nuove macchine colpite. È la ragione per la quale il calcolo precedente contava la probabilità di un primo passaggio.
```

Una difesa imperfetta può bastare. Kephart e White misero in rilievo questa conseguenza della soglia fin dall’articolo del 1991: per far scomparire un virus non occorre scoprirlo ogni volta né impedire ogni contatto, ed è sufficiente che le due cose, prese insieme, portino $R$ al di sotto di uno. La maggior parte dei virus osservati si trovava già in quella condizione. Venivano scoperti troppo presto, o copiati troppo di rado, per potersi diffondere.

## Un contagio che si esaurisce {#esaurimento}

Su Themis le cose andavano diversamente in un punto. Quando una macchina veniva ripulita, il meccanico Alnus annotava sulla cassetta la scheda che vi aveva trovato, e gli apprendisti non ve la riportavano più. Una macchina scoperta usciva perciò dal gioco. Il numero di quelle da colpire poteva soltanto diminuire.

Il caso era stato studiato nel 1927 da William Kermack, un chimico divenuto cieco pochi anni prima, e da Anderson McKendrick, un medico militare che aveva lavorato in India. I due si erano posti il problema della fine di un’epidemia. Si riteneva naturale che essa cessasse per mancanza di persone da infettare, oppure perché l’agente aveva perduto la propria forza. Kermack e McKendrick dimostrarono che può arrestarsi molto prima, quando numerosi individui vulnerabili rimangono e nulla è cambiato nell’agente.

```figura nome=esaurimento
Un contagio con $R = 2$ fra macchine che, una volta ripulite, restano protette. La linea verticale segna il giorno in cui le macchine colpite cominciano a diminuire.
```

```banco nome=passaggio titolo="Il passaggio di un contagio" vista=time
// Il contagio di Kermack e McKendrick: una macchina ripulita non può più essere colpita.

// Quante macchine colpisce ciascuna, quando le altre sono intatte.
param "macchine colpite da ciascuna" R = 2 in 0..6;
// La quota di macchine vulnerabili: all’inizio tutte meno una.
state x = 399 / 400;
// La quota di macchine colpite: all’inizio una su quattrocento.
state y = 1 / 400;
// Le vulnerabili diminuiscono a ogni contatto con una macchina colpita.
x' = -R * x * y / 4;
// Le colpite aumentano per la stessa ragione, e vengono scoperte in media dopo quattro giorni.
y' = R * x * y / 4 - y / 4;
// Cento giorni.
run 100;
// La quota che non è mai stata colpita.
show "mai colpite" x;
// La quota di vulnerabili al di sotto della quale il contagio si ritira.
show "soglia" 1 / R;
```

Con $R = 2$ il 20% delle macchine non viene mai raggiunto. Ciascuna macchina colpita entra in contatto con lo stesso numero di altre dal primo all’ultimo giorno, ma una parte crescente di esse è già stata ripulita e respinge la scheda, sicché il numero di nuove macchine colpite da ciascuna è $R$ moltiplicato per la quota ancora vulnerabile. Quando la quota scende a $1/R$ il prodotto vale uno, le macchine colpite smettono di aumentare e da allora diminuiscono. Il contagio consuma ciò di cui si alimenta. La vista «Anello» lo rappresenta come una retroazione negativa fra le due grandezze.

```calcolo titolo="La dimensione finale del contagio"
Si supponga che di cento macchine ne vengano colpite, in tutto, sessanta. Con $R = 2$ ciascuna compie in media due contatti, che sono centoventi e cadono a caso. Una macchina ne riceve in media 1,2, e non ne riceve alcuno con probabilità $e^{-1{,}2} = 0{,}30$. Le macchine risparmiate sarebbero trenta e quelle colpite settanta, contro l’ipotesi. Si supponga invece che le colpite siano ottanta. I contatti sono 160, una macchina viene risparmiata con probabilità $e^{-1{,}6} = 0{,}20$, e le colpite sono ottanta. Il numero ha superato l’esame.

La quota $z$ colpita in tutto è quindi quella che riproduce sé stessa:

$$z = 1 - e^{-R z}$$

Alla medesima equazione si giunge dal modello. Dividendo la seconda equazione per la prima si elimina il tempo,

$$\frac{dy}{dx} = -1 + \frac{1}{R \, x}$$

e integrando dall’inizio, quando $x \approx 1$ e $y \approx 0$, si ottiene $x + y - \frac{1}{R} \ln x = 1$. Alla fine $y$ è di nuovo nulla, e basta scrivere $z = 1 - x$.

Per $R \leq 1$ la sola soluzione è zero. Per $R = 2$ se ne aggiunge una seconda, $z \approx 0{,}797$, che si trova continuando l’esame: da 0,8 si passa a $1 - e^{-1{,}6} = 0{,}798$, e ripetendo il passaggio il valore si stabilizza alla terza cifra.

La massima quota colpita nello stesso momento si ha per $x = 1/R$ e vale $1 - \frac{1}{R} - \frac{\ln R}{R}$, cioè il 15% con $R = 2$.
```

L’articolo del 1927 enuncia il risultato in termini di densità, poiché in una popolazione più fitta ogni malato incontra più persone. Esiste una densità critica, che dipende dalla facilità del contagio e dalla rapidità con cui i malati guariscono o muoiono. Al di sotto un caso isolato non produce alcuna epidemia; se la densità la supera di poco, l’epidemia la riporta sotto il valore critico, e di altrettanto. La proposizione è approssimata e vale per piccoli eccessi.

```figura nome=grandezza
La quota di macchine colpite in tutto al variare di $R$. I cerchi sono medie di simulazioni su reti casuali di quattrocento macchine.
```

La figura mostra per quale ragione i dintorni della soglia siano il luogo in cui conviene intervenire. Portare $R$ da quattro a tre risparmia quattro macchine su cento. Portarlo da 1,5 a uno ne risparmia cinquantotto. Lo stesso sforzo rende poco contro un contagio veloce, e molto contro uno che si regge appena.

```avanzato titolo="La protezione preventiva"
Con $R = 2$ una macchina colpita ne colpisce due, le due ne colpiscono quattro, le quattro otto. Si protegga una macchina su due, scegliendola a caso. Dei due contatti di ciascuna uno cade nel vuoto, e una macchina colpita ne lascia dietro di sé una sola. La successione diventa 1, 1, 1, e alla prima sfortuna si interrompe. Con $R = 3$ occorre proteggerne due su tre, con $R = 10$ nove su dieci.

In generale, se la quota protetta prima che la scheda arrivi è $q$, ciascuna macchina colpita ne trova vulnerabili soltanto $1 - q$, e il contagio non attecchisce quando $R (1 - q) \leq 1$, cioè per

$$q \geq 1 - \frac{1}{R}$$

Con $R = 2$ basta la metà. L’altra metà risulta difesa pur non essendo stata toccata, perché la scheda non trova il modo di arrivarvi. Chi esaminasse una di queste macchine non vi troverebbe alcuna difesa. La protezione si trova nelle sue vicine, e per vederla occorre guardare la rete.

La condizione suppone contatti distribuiti in modo uniforme. Le prossime sezioni mostrano due casi nei quali essa sbaglia, il primo in favore di chi si difende, il secondo contro.
```

## La seconda scheda {#caso}

Le due schede trovate da Cyperus erano identiche. Provenivano dalla stessa isola, erano arrivate a pochi giorni di distanza e avevano incontrato a Themis le stesse macchine. La prima era stata tolta da un forno prima che ne venisse consegnata alcuna copia. La seconda ne aveva generate 284, e per rintracciarle tutte erano occorsi trentotto giorni. Ilex ne dedusse che la sorveglianza fosse peggiorata nel frattempo.

Un calcolo che riguarda soltanto le medie non poteva smentirlo. Il valore di $R$ dice quante macchine colpisce ciascuna in media, e una media di due è compatibile con molte macchine che non ne colpiscono nessuna. Quando le schede in circolazione sono centinaia gli scarti si compensano. Quando ve n’è una sola decide il caso, e la discendenza può interrompersi alla prima generazione.

```banco nome=vicini titolo="Quattrocento macchine e una scheda" vista=map
// Il corso di una scheda in una rete di macchine, con i tempi che dipendono dal caso.

// Quota dei collegamenti spostati a caso: uno per una rete senza vicinato, zero per macchine che scambiano con le vicine.
param "collegamenti spostati a caso" p = 1 in 0..1;
// Il ritmo con cui una copia passa lungo un collegamento.
param "copie al giorno per collegamento" b = 0.25 in 0..1;
// Il ritmo della scoperta: 0,25 significa quattro giorni in media.
param "scoperte al giorno" d = 0.25 in 0.05..1;
// Quattrocento macchine in righe, con i collegamenti spostati nella misura indicata.
let G = rewire(grid(400), p);
// La scheda parte da una macchina scelta a caso.
let E = outbreak(G, 1, b, d);
// La quota di macchine colpite in tutto.
show "macchine colpite" struck(E);
// Il giorno in cui l’ultima viene ripulita.
show "giorni" lasts(E);
```

Il primo campione è quello della seconda scheda, che colpisce 285 macchine, il 71% del totale; premendo «Un altro campione» si ottiene la prima, che resta nella macchina in cui è entrata. In undici campioni su trenta la scheda non va oltre la seconda macchina. Negli altri diciannove ne colpisce fra 285 e 323. Fra i due esiti non si trova alcun caso intermedio, e se Ilex avesse assistito soltanto al primo avrebbe giudicato innocua la scheda, con le stesse ragioni.

La media dei trenta campioni è del 48%, una quota che nessuno di essi presenta. La formula di Kermack e McKendrick prevedeva l’80%, e coincide con la media dei soli casi in cui il contagio ha attecchito. Descrive ciò che accade quando le macchine colpite sono già numerose, e tace sulla probabilità di arrivarvi.

```avanzato titolo="La probabilità che la discendenza si interrompa"
Si cominci da una scheda più semplice, che in ogni macchina ne colpisce altre due con probabilità $3/4$, nessuna con probabilità $1/4$. La sua discendenza si estingue in due modi. La prima macchina non ne colpisce alcuna; oppure ne colpisce due, e si estinguono le discendenze di entrambe. Se $q$ è la probabilità cercata,

$$q = \frac{1}{4} + \frac{3}{4} \, q^2$$

e la soluzione minore di uno è un terzo. L’incognita compare da entrambe le parti dell’equazione, perché una discendenza è formata da discendenze dello stesso genere.

Nella rete dell’isola il ragionamento è lo stesso, e cambia il numero delle macchine colpite. Una macchina scoperta dopo il tempo $t$ ha passato la scheda lungo ciascun collegamento con probabilità $u = 1 - e^{-b t}$, uguale per tutti i suoi collegamenti. Se il numero di questi segue una legge di Poisson di media $k$, le macchine colpite sono in media $k u$, e la discendenza si estingue con probabilità $e^{-k u (1 - q)}$. Quando $b = \delta$ la variabile $u$ è distribuita uniformemente fra zero e uno, e si ha

$$q = \int_0^1 e^{-k u (1 - q)} \, du = \frac{1 - e^{-k (1 - q)}}{k (1 - q)}$$

Con $k = 4$ la soluzione minore di uno è $q \approx 0{,}36$. Undici casi su trenta sono il 37%.

Se ogni macchina ne colpisse un numero con legge di Poisson di media due, la probabilità sarebbe 0,20. La differenza dipende dal tempo di scoperta, che accomuna i quattro collegamenti di una stessa macchina. Alcune vengono scoperte subito e non colpiscono nessuno, altre restano nascoste a lungo e colpiscono tutte le vicine. A parità di media, una maggiore disuguaglianza rende più frequenti le estinzioni e lascia immutata la grandezza dei contagi riusciti.
```

La risposta che Silene consegnò a Ilex conteneva perciò due numeri. Circa una volta su tre dalla scheda sfuggita non ne sarebbero derivate che poche. Nelle altre ne sarebbero derivate in media più di trecento, e il fatto che la volta precedente fosse andata bene non modificava la previsione.

## Il vicinato {#vicinanza}

Una pompa, su Themis, scambiava schede piuttosto con quella accanto. Finora si è supposto che ogni macchina le scambiasse con altre scelte a caso su tutta l’isola, e il cursore dei collegamenti spostati corregge questa ipotesi, che era rimasta nascosta. Portandolo a zero le quattrocento macchine si dispongono in righe, e ciascuna rimane collegata soltanto alle vicine. Il numero dei collegamenti e i due ritmi non cambiano.

```figura nome=vicinanza
La stessa scheda in due reti con altrettanti collegamenti. Per ciascuna rete è mostrato il primo campione nel quale vengono colpite più di quaranta macchine.
```

Fra macchine vicine il contagio avanza come una macchia. Una macchina al suo interno è circondata da altre già colpite, e le copie che potrebbe consegnare andrebbero dove la scheda è già passata; soltanto il bordo ne produce di nuove. In media, su seicento campioni, vengono colpite 65 macchine contro le 192 della rete casuale, e i contagi che attecchiscono durano di più.

Kephart e White si servirono di questo effetto per spiegare una misura che contraddiceva le previsioni più allarmate. I virus dei loro archivi si diffondevano con una lentezza che nessuna crescita esponenziale può riprodurre. Impiegavano mesi o anni a diventare comuni. Gli scambi di dischetti avvenivano entro cerchie ristrette di colleghi, e quando la condivisione è locale l’aumento può ridursi a una crescita quasi lineare.

La protezione offerta dal vicinato si perde con facilità. Spostando a caso cinque collegamenti su cento la media sale da 65 a 138 macchine, e supera così la metà della distanza che la separava dalla rete interamente casuale. Pochi scambi a lunga distanza portano la scheda in regioni intatte, dove ricomincia ad avanzare da un bordo nuovo. Sull’isola l’equivalente era la teleferica della posta, che ogni mattina trasferiva alcune schede da una terrazza all’altra. Il verme del 1988 non aveva avuto bisogno di alcuna teleferica: per una rete di calcolatori ogni nodo è vicino a tutti gli altri.

## Le macchine più collegate {#depositi}

I quattro collegamenti erano una media fra valori assai diversi. Se ne accorse Cyperus, contando le consegne: la maggior parte delle macchine ne aveva due o tre, i depositi ne avevano decine, perché ciascuna macchina nuova, al momento dell’installazione, veniva collegata di preferenza a quelle che già servivano molte altre. Era l’ultima uniformità da abbandonare.

Reti cresciute in questo modo furono descritte nel 1999 da Albert-László Barabási e Réka Albert. Poco dopo Romualdo Pastor-Satorras e Alessandro Vespignani esaminarono le segnalazioni di 814 virus raccolte fra il 1996 e il 2000, e notarono che molti sopravvivevano per mesi pur essendo assai rari. In una rete uniforme una tale persistenza richiederebbe che ciascuno si trovasse, per una coincidenza, appena al di sopra della soglia. In una rete con pochi nodi collegatissimi la coincidenza diventa superflua, perché la soglia si abbassa, e tende a zero al crescere della rete.

```calcolo titolo="Il grado medio dei vicini"
In un villaggio di cinque persone l’oste conosce tutti, e ciascuno degli altri quattro conosce soltanto l’oste. In media un abitante ha 1,6 conoscenti. Si chieda ora a una persona di indicare un proprio conoscente, percorrendo cioè un collegamento invece di scegliere a caso: quattro volte su cinque si arriva dall’oste. I collegamenti hanno otto estremità, quattro delle quali sono sue. Chi si trova all’estremità di un collegamento ha in media 2,5 conoscenti, e togliendo quello dal quale si è giunti ne restano 1,5.

Una macchina con $k$ collegamenti viene raggiunta in $k$ modi diversi, e la scheda, che viaggia lungo i collegamenti, incontra gli osti più spesso di quanto la loro rarità lascerebbe credere. Il numero medio di altri collegamenti che trova al proprio arrivo è

$$\kappa = \frac{\langle k (k - 1) \rangle}{\langle k \rangle}$$

dove le parentesi indicano la media su tutte le macchine. Nel villaggio si ritrova $12/8 = 1{,}5$.

La scheda si diffonde se $T \kappa > 1$. Nella rete casuale del banco precedente $\kappa$ è circa 3,9, vicino al numero medio di collegamenti, e la soglia per $T$ si trova intorno a un quarto. Nella rete con i depositi, che ha la stessa media, $\kappa$ supera otto e la soglia scende sotto un ottavo.

La regola suppone che i collegamenti di una macchina conducano in direzioni indipendenti. Nella rete di vicini $\kappa$ vale 2,8, e con $T = 1/2$ si prevederebbe una diffusione ampia. I vicini di una macchina, però, sono spesso vicini fra loro, le strade si ricongiungono, e il contagio rimane più piccolo.
```

I nodi più collegati favoriscono il contagio due volte. Sono raggiunti prima degli altri e, una volta raggiunti, lo trasmettono a molti. La stessa asimmetria può essere volta a vantaggio di chi difende la rete, a condizione di sapere quali siano.

```banco nome=depositi titolo="Quaranta cassette sigillate" vista=map
// La stessa rete protetta in due modi: macchine scelte a caso, oppure le più collegate.

// La quota di macchine che si possono proteggere.
param "quota di macchine protette" q = 0.1 in 0..0.5;
// Una rete cresciuta una macchina alla volta, con pochi depositi molto collegati.
let G = hubs(400, 2);
// La protezione affidata al caso.
let A = protect(G, q);
// La protezione riservata alle macchine con più collegamenti.
let B = protecthubs(G, q);
// La stessa scheda nella prima rete.
let E = outbreak(A, 1, 0.25, 0.25);
// La stessa scheda nella seconda.
let F = outbreak(B, 1, 0.25, 0.25);
// La quota di macchine colpite in ciascuna.
show "colpite, protezione a caso" struck(E);
show "colpite, protezione delle più collegate" struck(F);
// Quanti altri collegamenti ha, in media, una macchina raggiunta.
show "altri collegamenti, protezione a caso" onward(A);
show "altri collegamenti, protezione delle più collegate" onward(B);
```

Alnus disponeva di quaranta cassette sigillate, nelle quali una scheda entra soltanto in sua presenza. Distribuendole a caso si riduce di poco il danno: in media, su alcune migliaia di campioni, viene ancora colpito il 38% delle macchine, contro il 51% di un’isola senza cassette. Assegnandole alle quaranta macchine più collegate la quota scende all’uno per cento. Nel secondo caso una macchina raggiunta ne ha in media altri 1,5 dai quali proseguire, contro i 7,7 del primo, e con una probabilità di passaggio di un mezzo il prodotto scende al di sotto di uno.

```figura nome=depositi
La medesima rete con quaranta macchine protette, scelte a caso a sinistra e fra le più collegate a destra. La grandezza di un punto cresce con il numero dei collegamenti.
```

La sicurezza ottenuta in questo modo dipende da un elenco. Se i collegamenti cambiano, o se il conteggio delle consegne è incompleto, le cassette finiscono sulle macchine sbagliate e il risultato torna a somigliare al primo. Silene fece sigillare i depositi, e cominciò a cercare qualcosa che funzionasse senza conoscere la rete in anticipo.

## Il segnale di arresto {#allarme}

Alcuni messaggi arrivarono con un ritardo di venti ore. Era una conseguenza del 2 novembre 1988, ricordata da Eichin e Rochlis, e riguardava le difese. Temendo di essere colpite, alcune sedi si erano staccate dalla rete, e avevano spento i sistemi che inoltravano la posta. Il programma non si serviva di quei messaggi per propagarsi; se ne servivano invece le persone che lo stavano studiando, e che attraverso la posta comunicavano le correzioni. L’isolamento aveva fermato la notizia assai meglio del contagio.

Nell’articolo del 1991 Kephart e White avevano proposto di seguire la strada opposta. Quando una macchina si scopre infetta, avverte quelle con cui è collegata, e ciascuna di esse si controlla; se trova il virus lo elimina e avverte a sua volta le proprie vicine. Gli autori chiamarono l’avviso *kill signal*, segnale di arresto. Due anni dopo se ne servirono per rendere conto di un fatto osservato, la quota sorprendentemente piccola di macchine infette nelle aziende dove ogni scoperta era seguita da un controllo delle macchine circostanti.

```figura nome=segnale
Il segnale di arresto fra undici macchine. L’avviso percorre gli stessi collegamenti della scheda, e si estingue dove questa è assente.
```

Il segnale è a sua volta un contagio. Passa da una macchina all’altra lungo la medesima rete, e si riproduce soltanto nelle macchine che portano la scheda. Dove questa manca si spegne da sé, senza che qualcuno debba revocarlo. Nella corsa contro la scheda ha un vantaggio, perché la strada è già tracciata.

```banco nome=allarme titolo="L’allarme all’inseguimento" vista=map
// Ogni macchina ripulita fa controllare quelle con cui è collegata, e l’allarme prosegue da dove trova la scheda.

// Il ritmo con cui un controllo raggiunge la macchina vicina; zero significa nessun allarme.
param "controlli al giorno per collegamento" s = 2 in 0..8;
// Il ritmo con cui una copia passa lungo un collegamento.
param "copie al giorno per collegamento" b = 0.25 in 0..1;
// Quattrocento macchine con quattro collegamenti in media, disposti a caso.
let G = web(400, 4);
// La scheda parte da una macchina, e viene scoperta in media dopo quattro giorni.
let E = alarm(G, 1, b, 0.25, s);
// La quota di macchine colpite.
show "macchine colpite" struck(E);
// Il giorno in cui l’ultima viene ripulita.
show "giorni" lasts(E);
```

Con il cursore dei controlli a zero il primo campione colpisce 330 macchine. Con due controlli al giorno ne colpisce sei. La media dei trenta campioni passa dal 59 al 3%, pari a tredici macchine, e nel caso peggiore ne vengono raggiunte 59. Il confronto con una sorveglianza più attenta è istruttivo: se ogni macchina venisse scoperta in due giorni invece che in quattro, senza alcun allarme, la quota media resterebbe al 12%. Un solo controllo al giorno la porta al 7,5%.

Le due misure agiscono in modo diverso. Una scoperta più rapida abbrevia la vita di ogni scheda, una per una. L’allarme fa sì che la prima scoperta valga per tutte le schede imparentate con quella trovata: più il gruppo è numeroso, più è probabile che uno dei suoi membri venga scoperto presto, e con lui gli altri.

```avanzato titolo="Il segnale immediato elimina la soglia"
Un’urna contiene due palline nere e una bianca. Si estrae una pallina, la si rimette, si estrae di nuovo, finché non esce la bianca. In media occorrono tre estrazioni. Ogni nera rappresenta un nuovo contagio, la bianca la prima scoperta, dopo la quale tutte le macchine colpite vengono ripulite all’istante.

Si obietterà che le macchine colpite aumentano, e con esse i contagi, mentre l’urna resta la stessa. Aumentano però nella stessa misura le occasioni di essere scoperti. In una popolazione illimitata nella quale ogni macchina colpita ne colpisce altre al ritmo $\beta$ e viene scoperta al ritmo $\delta$, quando le macchine colpite sono $n$ l’evento successivo è un contagio con ritmo $n \beta$ oppure una scoperta con ritmo $n \delta$. Il fattore $n$ si semplifica, e la probabilità che si tratti di un contagio è sempre $\beta / (\beta + \delta)$. Il numero $N$ di macchine colpite prima della scoperta ha legge geometrica,

$$P(N = n) = \frac{\delta}{\beta + \delta} \left( \frac{\beta}{\beta + \delta} \right)^{n - 1}, \qquad \langle N \rangle = 1 + \frac{\beta}{\delta} = 1 + R$$

L’urna dell’inizio è il caso $R = 2$, che senza il segnale avrebbe colpito quattro quinti della rete e con il segnale colpisce tre macchine.

La media è finita per ogni $R$. Senza segnale il numero medio di macchine colpite è la somma $1 + R + R^2 + \dots = 1 / (1 - R)$ per $R < 1$, e diverge alla soglia. Un segnale di velocità finita si colloca fra i due casi. Nella rete del banco, con cento controlli al giorno, un incidente colpisce in media fra quattro e cinque macchine.
```

```figura nome=incidente
Il numero medio di macchine colpite per ogni scheda sfuggita, in una popolazione illimitata. Con un segnale immediato la crescita è lineare, e la soglia scompare.
```

Un segnale lento può tuttavia arrivare tardi. Raddoppiando il ritmo delle consegne, due controlli al giorno lasciano salire la quota media al 21%, e per riportarla al 4% ne occorrono otto. Alla difesa si richiede di essere più veloce di ciò che insegue. Nel 1997 Kephart, White e i loro colleghi descrissero su «Scientific American» un sistema progettato a questo scopo, nel quale un programma sospetto viene inviato a una macchina centrale, che ne ricava una cura e la spedisce al calcolatore colpito e a quelli che gli stanno intorno. L’analisi richiedeva meno di cinque minuti. Già nel resoconto del 1995 si prevedeva che le difese future avrebbero dovuto agire più rapidamente di quanto possa fare una persona.

Le piante, che non hanno cellule in circolazione, si servono di un avviso simile. Nel 1961 A. Frank Ross infettò alcune foglie di tabacco con un virus. Qualche giorno più tardi le altre foglie della stessa pianta, che non avevano incontrato nulla, gli resistevano meglio. Da allora si è trovato che una parte dell’avviso contiene la descrizione del nemico: la pianta taglia il messaggio del virus in frammenti di una ventina di lettere, e i frammenti che viaggiano verso le foglie sane vi fanno distruggere ogni messaggio che li contenga. Il segnale di Kephart diceva di controllarsi. Questo dice anche che cosa cercare.

## Una rete, un tessuto, una popolazione {#paragone}

La teoria delle epidemie fu elaborata per gli organismi e trasferita ai calcolatori. Il segnale di arresto ha fatto in parte il cammino inverso, poiché gli organismi se ne servivano da tempo. Nel 1957 Alick Isaacs e Jean Lindenmann trovarono che cellule esposte a un virus inattivato rilasciano una sostanza capace di impedire la moltiplicazione di altri virus in cellule che non hanno avuto alcun contatto con il primo. La chiamarono interferone.

| Funzione | Rete di calcolatori | Tessuto | Popolazione |
| --- | --- | --- | --- |
| Unità colpita | Una macchina | Una cellula | Un individuo |
| Uscita dal contagio | Riparazione, con o senza protezione successiva | Morte della cellula | Guarigione con immunità, oppure morte |
| Segnale ai vicini | Avviso e controllo delle macchine collegate | Interferone rilasciato dalle cellule colpite | Avvertimento delle persone incontrate |
| Forma dei collegamenti | Stabilita da chi installa, modificabile in un istante | Contatto fra cellule vicine e circolazione del sangue | Consuetudini, viaggi |
| Velocità della difesa | Limitata dal tempo di analisi | Ore per l’interferone, giorni per gli anticorpi | Settimane o mesi |

La differenza più importante si trova nella quarta riga. Un tessuto non può ridisegnare le proprie connessioni quando un virus vi entra. Una rete può farlo, e chi la amministra ha nella forma dei collegamenti una difesa che la biologia non possiede. La stessa libertà opera in senso contrario ogni volta che, per comodità, si aggiunge un collegamento a lunga distanza.

Il teorema di Kermack e McKendrick contiene inoltre un’indicazione che riguarda tutti i capitoli. Una popolazione la cui densità superi il valore critico viene riportata al di sotto dall’epidemia che essa stessa rende possibile, e se poi torna a crescere il processo si ripete. La densità oscilla così intorno a un valore che nessuno ha fissato, e un osservatore ignaro della malattia potrebbe attribuirla a un regolatore. Il valore critico dipende dai ritmi del contagio e della guarigione. Nulla assicura che convenga alla popolazione regolata, che anzi lo subisce. Quando si tratterà della biosfera occorrerà distinguere con cura queste due affermazioni, la prima delle quali, che una grandezza si mantenga, viene spesso presa per una prova della seconda.

Alcuni contagi non si limitano a copiarsi. Un verme lungo e sottile cresce dentro i grilli e ha bisogno dell’acqua per riprodursi; quando è giunto a maturità il grillo, che di solito evita l’acqua, vi si getta. Un fungo costringe le mosche a salire in alto prima di morire, donde le spore cadono più lontano. Il corpo è rimasto lo stesso. Al timone vi è un altro. Le reti conoscono il medesimo caso: un programma ostile può lasciare al suo posto tutto ciò che il proprietario usa, e servirsi della macchina quando gli occorre, e chi cercasse il danno guardando se la macchina funziona non troverebbe nulla.

## Dall’isola alla Terra {#terra}

Le alghe azzurre produssero ossigeno per molto tempo prima che l’aria se ne riempisse. Anche una sostanza può avere una soglia. Nelle rocce di 2.500 milioni di anni fa dell’ossigeno si trova appena una traccia passeggera, e un paio di centinaia di milioni di anni più tardi i segni sono ovunque.

```figura nome=isola_6
Il sesto anello dell’isola, il micelio, e ciò che vi corrisponde sulla Terra.
```

Una spiegazione possibile ha la forma di questo capitolo. Ogni molecola di ossigeno incontrava presto qualcosa con cui reagire, il ferro disciolto nel mare o i gas dei vulcani, come una scheda che venga trovata prima di essere copiata. Finché ciò che lo consumava era più abbondante della produzione ogni accumulo si spegneva. I due ritmi cambiarono lentamente, e bastò che il primo scendesse sotto il secondo perché l’esito si rovesciasse. L’aria della Terra non raccontava nulla di quanto stava per accadere, come il numero delle schede in circolazione non rivela se $R$ sia 0,9 oppure 1,1. Il passaggio si chiama Grande Ossidazione, e il capitolo 8 ne esaminerà le conseguenze.

## Il registro delle consegne {#registro}

Ilex approvò l’allarme e domandò chi dovesse darlo. Silene rispose che per il momento nessuno era in grado. Quando Cyperus trovava una scheda in una macchina, ignorava da dove fosse venuta e dove ne fossero state portate le copie. Gli apprendisti lo sapevano il giorno stesso. Lo dimenticavano il giorno dopo.

Si stabilì che ogni consegna fosse annotata su un foglio appeso alla macchina, con l’indicazione di quella di provenienza e di quella di destinazione. Il foglio era privo di utilità finché le condizioni restavano ordinarie. Quando una scheda veniva scoperta, chi la toglieva leggeva il foglio, si recava alle macchine indicate e, se vi trovava una copia, leggeva anche il loro. Nessuno possedeva la mappa del micelio, e la mappa si ricomponeva a tratti, lungo la strada che la scheda aveva percorso.

Nei tre mesi seguenti sfuggirono altre cinque schede. La più fortunata raggiunse undici macchine. Silene ne concluse che l’ufficio poteva permettersi rilevatori imperfetti, purché ogni scoperta venisse messa a frutto prima che la notizia invecchiasse.

La sesta scheda fu un caso diverso. Cyperus ebbe l’impressione di averla già veduta, e aveva ragione, perché era quella della terza serra. Il rilevatore che un tempo l’aveva riconosciuta era stato sostituito da un altro durante uno degli aggiornamenti, e nessuno dei quattrocento in servizio se ne ricordava. Ilex chiese allora di chi fosse il compito di ricordare, in un ufficio dove ogni elemento può essere sostituito. Il prossimo capitolo comincia da un sistema informatico costruito per rispondergli.

## Esercizi {#esercizi}

### Esercizio: Tre cursori, una soglia {#tre_cursori}

In una rete casuale ogni macchina ha in media $k = 6$ collegamenti. Una copia passa lungo ciascuno al ritmo $b = 0{,}1$ al giorno, e una macchina colpita viene scoperta in media dopo dieci giorni. Si calcoli $R$. Si determini poi, cambiando un solo valore per volta, a quale numero di giorni occorre portare la scoperta e quale quota di macchine scelte a caso occorre proteggere perché la scheda non si diffonda.

```suggerimento
Una scoperta in dieci giorni corrisponde a $\delta = 0{,}1$. La probabilità che la copia passi lungo un collegamento è $b / (b + \delta)$.
```

```suggerimento
La condizione $6 b / (b + \delta) = 1$ dà $\delta$. Per la protezione si usa $q = 1 - 1/R$.
```

```risposta
I due ritmi sono uguali, $b = \delta$, e una copia passa lungo un collegamento una volta su due. Con sei collegamenti $T = 1/2$ e $R = 3$.

Si cambi la sola scoperta. Perché $R$ scenda a uno occorre $T = 1/6$, cioè una scoperta che preceda la copia cinque volte su sei, e quindi cinque volte più rapida: $\delta = 5 b = 0{,}5$ al giorno. Dovrebbe avvenire in media dopo due giorni, un quinto del tempo iniziale. Si cambi la sola protezione. La quota è $1 - 1/3$, due macchine su tre.

Per ridurre a un terzo le macchine colpite da ciascuna una scoperta tre volte più rapida non è sufficiente. Darebbe $T = 1/4$ e $R = 1{,}5$. La probabilità $T$ si avvicina a $b/\delta$, e diminuisce in proporzione, soltanto quando la scoperta è già molto più veloce del contagio.
```

### Esercizio: La prima scoperta {#prima_scoperta}

In una popolazione illimitata ogni macchina colpita ne colpisce tre al giorno, e viene scoperta in media dopo due giorni. La prima scoperta fa ripulire all’istante tutte le macchine colpite. Si calcoli quante ne vengono colpite in media per ogni incidente, e con quale probabilità l’incidente rimane limitato a una sola macchina.

```suggerimento
Si ha $\beta = 3$ e $\delta = 0{,}5$. Conta soltanto quale dei due eventi avviene per primo.
```

```risposta
Ogni macchina colpita ne colpisce tre al giorno, e viene scoperta con ritmo 0,5. Nell’urna si trovano sei palline nere per ciascuna bianca. Un nuovo contagio precede la prima scoperta con probabilità $3 / 3{,}5 = 6/7$, qualunque sia il numero di macchine già colpite.

L’incidente resta limitato a una macchina se la bianca esce alla prima estrazione, con probabilità $1/7$. Il numero medio di macchine colpite è $1 + \beta / \delta = 7$.

Senza segnale $R$ varrebbe 6, e il contagio attecchirebbe quasi sempre. Le macchine sono le stesse nei due casi, e nessuna è diventata più attenta. È cambiato ciò che una scoperta significa per le altre.
```

### Esercizio: L’immunità dopo la guarigione {#non_torna}

Il programma descrive macchine che, una volta ripulite, tornano vulnerabili. Lo si modifichi in modo che restino protette, come su Themis. Il resto deve rimanere invariato.

```inizio
// Una macchina ripulita torna fra le vulnerabili.

// Le macchine vulnerabili.
state x = 0.99;
// Le macchine colpite.
state y = 0.01;
// Questa riga va corretta: il secondo termine riporta fra le vulnerabili le macchine ripulite.
x' = -0.5 * x * y + 0.25 * y;
// Le colpite aumentano con i contatti e diminuiscono con le scoperte.
y' = 0.5 * x * y - 0.25 * y;
// Due mesi.
run 60;
// La quota di vulnerabili che rimane.
show "vulnerabili alla fine" x;
```

```soluzione confronta=andamento
// Una macchina ripulita resta protetta.

// Le macchine vulnerabili.
state x = 0.99;
// Le macchine colpite.
state y = 0.01;
// Le vulnerabili possono soltanto diminuire.
x' = -0.5 * x * y;
// Le colpite aumentano con i contatti e diminuiscono con le scoperte.
y' = 0.5 * x * y - 0.25 * y;
// Due mesi.
run 60;
// La quota di vulnerabili che rimane.
show "vulnerabili alla fine" x;
```

```suggerimento
Nella prima versione la somma di `x` e `y` resta uguale a uno. Nella seconda diminuisce, perché le macchine protette non appartengono più ad alcuno dei due gruppi.
```

```sbagliata
state x = 0.99;
state y = 0.01;
x' = -0.5 * x * y;
y' = 0.5 * x * y;
run 60;
show "vulnerabili alla fine" x;
```

### Esercizio: Venti cassette {#venti_cassette}

Restano venti cassette sigillate per quattrocento macchine. Il programma le assegna a caso. Lo si modifichi in modo che risultino efficaci.

```inizio
// Venti cassette assegnate a caso.

// Una rete con pochi depositi molto collegati.
let G = hubs(400, 2);
// Questa riga va corretta.
let P = protect(G, 0.05);
// Quanti altri collegamenti offre, in media, una macchina raggiunta.
show "altri collegamenti" onward(P);
// La quota di macchine colpite da una scheda.
show "macchine colpite" struck(outbreak(P, 1, 0.25, 0.25));
```

```soluzione
// Venti cassette assegnate alle macchine più collegate.

// Una rete con pochi depositi molto collegati.
let G = hubs(400, 2);
// La protezione comincia dalle macchine con più collegamenti.
let P = protecthubs(G, 0.05);
// Quanti altri collegamenti offre, in media, una macchina raggiunta.
show "altri collegamenti" onward(P);
// La quota di macchine colpite da una scheda.
show "macchine colpite" struck(outbreak(P, 1, 0.25, 0.25));
```

```suggerimento
La funzione `protecthubs` riceve gli stessi argomenti di `protect`.
```

```sbagliata
let G = hubs(400, 2);
let P = protect(G, 0.2);
show "altri collegamenti" onward(P);
show "macchine colpite" struck(outbreak(P, 1, 0.25, 0.25));
```

## Per approfondire {#letture}

- M. W. Eichin, J. A. Rochlis, *With Microscope and Tweezers: An Analysis of the Internet Virus of November 1988*, Proceedings of the 1989 IEEE Symposium on Research in Security and Privacy, pp. 326-343. La cronologia, il controllo saltato una volta su sette e l’origine della cifra di seimila macchine.
- E. H. Spafford, *The Internet Worm Program: An Analysis*, Purdue Technical Report CSD-TR-823, 1988.
- W. O. Kermack, A. G. McKendrick, *A Contribution to the Mathematical Theory of Epidemics*, «Proceedings of the Royal Society of London A» 115 (1927), pp. 700-721.
- J. O. Kephart, S. R. White, *Directed-Graph Epidemiological Models of Computer Viruses*, Proceedings of the 1991 IEEE Computer Society Symposium on Research in Security and Privacy, pp. 343-359. La soglia e la prima proposta del segnale di arresto.
- J. O. Kephart, S. R. White, *Measuring and Modeling Computer Virus Prevalence*, Proceedings of the 1993 IEEE Computer Society Symposium on Research in Security and Privacy, pp. 2-15.
- S. R. White, J. O. Kephart, D. M. Chess, *Computer Viruses: A Global Perspective*, Proceedings of the 5th Virus Bulletin International Conference, Boston 1995, pp. 165-181. Le misure citate nella prima sezione e le due simulazioni.
- J. O. Kephart, G. B. Sorkin, D. M. Chess, S. R. White, *Fighting Computer Viruses*, «Scientific American» 277 (1997), n. 5, pp. 88-93.
- A.-L. Barabási, R. Albert, *Emergence of Scaling in Random Networks*, «Science» 286 (1999), pp. 509-512.
- R. Pastor-Satorras, A. Vespignani, *Epidemic Spreading in Scale-Free Networks*, «Physical Review Letters» 86 (2001), pp. 3200-3203.
- A. Isaacs, J. Lindenmann, *Virus Interference. I. The Interferon*, «Proceedings of the Royal Society of London B» 147 (1957), pp. 258-267.
- T. W. Lyons, C. T. Reinhard, N. J. Planavsky, *The Rise of Oxygen in Earth’s Early Ocean and Atmosphere*, «Nature» 506 (2014), pp. 307-315.
- A. F. Ross, *Systemic Acquired Resistance Induced by Localized Virus Infections in Plants*, «Virology» 14 (1961), pp. 340-358.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, capitolo 13. I parassiti che guidano l’ospite.
