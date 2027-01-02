---
sottotitolo: Cronache di Themis · Le serre sigillate
apertura: Undici volte, prima di allora, le serre erano state sigillate, e undici volte si erano governate da sé. Così dicevano i registri dell’isola. Il provveditore Ilex ne fu rassicurato, finché non domandò dove si trovassero i registri delle altre volte.
copertina: serre
---

## Un pianeta visto da lontano {#marte}

Per qualche settimana all’anno un chimico inglese lavorava nel laboratorio californiano dal quale la NASA dirigeva le proprie sonde. Si chiamava James Lovelock, ed era noto per avere inventato un rivelatore capace di trovare nell’aria quantità minime di sostanze estranee. Nel 1965 gli fu chiesto un parere sugli strumenti che avrebbero cercato la vita su Marte. I biologi del gruppo progettavano apparecchi che raccogliessero un poco di suolo e osservassero se qualcosa vi crescesse. Lovelock obiettò che un simile strumento avrebbe trovato soltanto una vita uguale alla nostra, e soltanto nel punto in cui la sonda fosse discesa.

Gli domandarono allora che cosa proponesse. Rispose che avrebbe cercato un ordine che la chimica da sola non sa mantenere. Un pianeta senza vita, lasciato a sé stesso per miliardi di anni, giunge a uno stato in cui le sostanze dell’aria hanno terminato di reagire. Gli organismi prelevano dall’aria ciò che serve loro e vi versano i propri rifiuti. Dove abitano, qualcosa nell’aria non torna, e per accorgersene un telescopio è sufficiente.

Nel settembre dello stesso anno arrivarono in laboratorio le misure compiute da un osservatorio francese dei Pirenei. L’aria di Marte era formata quasi per intero da anidride carbonica. Non conteneva nulla che dovesse ancora reagire. Lovelock ne concluse che il pianeta era morto, il che non rallegrò chi doveva giustificare la spedizione. Pensò poi all’aria della Terra, e si accorse che la domanda si era capovolta. Il suo stato era così improbabile che qualcosa doveva mantenerlo.

## L’aria improbabile {#aria}

Un quinto dell’aria terrestre è ossigeno, un gas che si combina con il ferro delle rocce, con lo zolfo dei vulcani e con ogni materia organica. Lasciato a sé stesso scomparirebbe. Vi si trova anche il metano, che nell’ossigeno brucia. Sui due pianeti vicini, Venere e Marte, l’aria è quasi soltanto anidride carbonica. La Terra si trova in mezzo, e ne ha una del tutto diversa.

```figura nome=arie
L’aria di tre pianeti vicini. Per la Terra l’anidride carbonica, quattro parti su diecimila, è troppo sottile per essere disegnata.
```

Il metano offre il caso più semplice. Nell’aria ve ne sono circa 1,9 parti per milione, e una molecola vi rimane una decina di anni prima di essere distrutta. La quantità presente si conserva perché ogni anno ne viene versata altrettanta. Una parte considerevole proviene da microbi che vivono nelle paludi, nelle risaie e nell’intestino dei ruminanti, un’altra dalle miniere e dai pozzi. Se tutte le sorgenti cessassero ne resterebbe la metà dopo sette anni, e quasi nulla dopo un secolo.

```banco nome=metano titolo="Un gas che qualcuno rinnova" vista=time
// Il metano dell’aria, in parti per milione, fra chi lo produce e ciò che lo distrugge.

// L’attività delle sorgenti: uno è quella attuale, zero è un pianeta spento.
param "attività delle sorgenti" a = 0 in 0..2;
// Quanti anni una molecola rimane in media nell’aria.
param "anni di permanenza" T = 10 in 2..30;
// La quantità attuale.
state M = 1.9;
// Le sorgenti ne versano 0,19 parti all’anno, e ogni anno ne viene distrutta una frazione.
M' = 0.19 * a - M / T;
// Un secolo.
run 100;
// Quanto ne resta.
show "metano dopo un secolo" M;
// Il livello al quale la quantità smetterebbe di cambiare.
show "livello di equilibrio" 0.19 * a * T;
```

Si chiama tempo di permanenza il rapporto fra la quantità contenuta in una riserva e quella che vi passa in un anno. Nell’aria si trovano circa $3{,}7 \cdot 10^{19}$ moli di ossigeno, e ogni anno la respirazione e le altre ossidazioni ne consumano $8{,}4 \cdot 10^{15}$. Il quoziente è di 4.400 anni. Per una storia di miliardi di anni è un attimo. L’ossigeno che respiriamo è stato rinnovato innumerevoli volte, e la sua quantità è il risultato di un pareggio, che in linea di principio avrebbe potuto rompersi.

```calcolo titolo="La durata di una riserva"
Una cisterna riceve ogni giorno cento secchi d’acqua, e ogni giorno perde un decimo di quelli che contiene. Quando ne contiene cinquecento ne perde cinquanta, e il livello sale. Quando ne contiene millecinquecento ne perde centocinquanta, e il livello scende. Si ferma a mille, dove entrate e perdite sono uguali. Il livello è immobile, e ciascun secchio vi rimane in media dieci giorni. Chi guardasse soltanto il livello crederebbe l’acqua sempre la stessa.

Sia $M$ la quantità contenuta in una riserva, $F$ quella che entra in un anno e $k$ la frazione che esce. Si ha

$$M' = F - kM$$

e l’equilibrio si trova in $M^* = F/k$. Il tempo di permanenza è $\tau = M^*/F = 1/k$. Dopo che l’entrata è cessata la quantità diminuisce come $e^{-t/\tau}$, e si dimezza in un tempo $\tau \ln 2$. Il metano è la cisterna dell’esempio con gli anni al posto dei giorni: $\tau = 10$ anni, e il dimezzamento ne richiede 6,9.

L’ossigeno richiede una cautela. Nella cisterna l’acqua esce anche quando non ne entra più. Il principale consumo dell’ossigeno è invece la respirazione, che si arresterebbe insieme alla fotosintesi, poiché chi respira consuma ciò che le piante hanno prodotto. Chiudere l’entrata significherebbe chiudere quasi del tutto anche l’uscita. Su un pianeta spento il residuo verrebbe eliminato dalle rocce e dai gas dei vulcani, che sono molto più lenti, e l’ossigeno impiegherebbe alcuni milioni di anni a scomparire.
```

Per insegnare a riconoscere uno stato improbabile Lovelock si serviva di una spiaggia. Chi la trova liscia non ne impara nulla. Chi la trova increspata sa che il vento e l’acqua sono al lavoro. Chi vi trova un castello sa che è passato qualcuno, anche se non lo vede.

```figura nome=spiaggia
Quattro stati della stessa sabbia, dal più probabile a quello che richiede un costruttore.
```

Il quarto stato è quello che interessa. Un castello che resiste a molte maree dice che il costruttore è ancora sul posto. Se le reazioni dell’aria della Terra giungessero al termine vi resterebbero quasi soltanto anidride carbonica, un poco di azoto e nessuna traccia di ossigeno. Il castello è in piedi da centinaia di milioni di anni.

Che la vita abbia prodotto quest’aria è oggi fuori discussione. Lovelock affermava di più. Se l’aria rimane da centinaia di milioni di anni in uno stato così lontano dalla quiete, e se tale stato è adatto agli esseri che la producono, forse essi non si limitano a produrla. La governano. Nello stesso villaggio inglese abitava William Golding, il romanziere. Lovelock gli espose l’idea durante una passeggiata, e Golding disse che per una cosa di quella grandezza occorreva un nome. Propose quello di Gaia, la dea greca della Terra.

## Cinque ipotesi con lo stesso nome {#cinque}

Il nome comparve in una breve nota del 1972. Nel 1974 Lovelock pubblicò con la microbiologa Lynn Margulis gli articoli che ne facevano un’ipotesi scientifica, e nel 1979 un libro per tutti. Il pubblico la accolse con entusiasmo e i biologi con irritazione. Parte della disputa dipendeva dal fatto che non era sempre chiaro che cosa si dovesse discutere. In certe pagine la vita *influenza* l’ambiente, in altre lo *stabilizza*, in altre ancora lo mantiene in condizioni *ottimali*.

Nel 1988 si tenne il primo grande convegno dedicato all’ipotesi, e il geofisico James Kirchner vi mise ordine nella questione. Distinse cinque affermazioni che portavano tutte lo stesso nome, e le dispose dalla più modesta alla più audace.

```figura nome=gradini
Le cinque versioni distinte da Kirchner. Salendo l’ipotesi dice di più, e corre un rischio maggiore.
```

L’ordine ha una conseguenza che riguarda il metodo. Le prime due versioni sono confermate da un gran numero di osservazioni, e nessuno le contesta. Sostenere che la vita influisce sull’ambiente equivale a constatare che l’aria contiene ossigeno. Le ultime tre affermano qualcosa di nuovo, e ciascuna ha bisogno di prove proprie. Un ragionamento che presenti le prove della prima e concluda per la terza ha cambiato argomento lungo la via. Il lettore che incontri la parola Gaia farà bene a domandarsi, ogni volta, su quale gradino si trovi chi la usa.

Lovelock si corresse su tre punti. Nella ristampa del 1987 riconobbe di avere usato con troppa libertà la parola *ottimo*, e parlò da allora di uno stato confortevole. Respinse l’idea che gli organismi perseguano uno scopo: la regolazione, se esiste, deve essere automatica, come quella del capitolo 1. Nell’edizione del 2000 dichiarò infine sbagliata l’ipotesi dei primi anni, secondo la quale la vita regola il pianeta per proprio conto. A regolarsi sarebbe l’intero sistema, formato dai viventi, dall’aria, dal mare e dalle rocce. Resta la versione centrale, detta omeostatica. È quella che questi capitoli prendono sul serio, perché usa un termine del quale i precedenti hanno precisato il significato.

## Un viaggio in cerca di zolfo {#viaggio}

Nel 1971 la nave oceanografica *Shackleton* lasciò il Galles per l’Antartide. A bordo c’era Lovelock, con uno strumento costruito in casa. Cercava dello zolfo. Ogni vivente ne ha bisogno, e i fiumi lo portano di continuo dalla terra al mare; perché la terra non ne rimanga priva qualcosa deve riportarlo indietro attraverso l’aria. I trattati indicavano l’idrogeno solforato, il gas delle uova guaste. Lovelock ne dubitava, poiché l’acqua del mare lo distrugge rapidamente e nessuno ne sentiva l’odore al largo. Sapeva che certe alghe producono dimetilsolfuro, e trovò quel gas nell’acqua lungo tutto il percorso.

Lo stesso strumento vide un’altra cosa. Dovunque la nave passasse, l’aria conteneva tracce dei gas usati nelle bombolette e nei frigoriferi, che nessun vivente produce e che nulla sembrava distruggere. Nel 1974 Mario Molina e Sherwood Rowland ne mostrarono la destinazione. Salgono per decenni, e in alto consumano l’ozono.

Un’ipotesi vale anche per ciò che induce a cercare. La previsione sullo zolfo riuscì, e conviene chiedersi quale gradino abbia rafforzato. Che la vita chiuda il ciclo dello zolfo appartiene alla seconda versione, nella quale ambiente e viventi si modificano a vicenda. Che il ciclo mantenga qualcosa a un valore è un’affermazione diversa, e il capitolo 16 racconterà come sia andata quando si provò a misurarla.

## Una disputa di sessant’anni prima {#bosco}

Ai geologi la discussione su Gaia sembrò nuova. Gli ecologi l’avevano già avuta a proposito di un bosco, come ha accennato il capitolo 13. Nel 1916 l’americano Frederic Clements sostenne che una foresta è un organismo. Nasce su un terreno nudo, attraversa età che si succedono sempre nello stesso ordine, raggiunge una forma adulta, e se viene ferita si ricostruisce. L’anno seguente Henry Gleason rispose che si tratta di piante giunte per caso nello stesso luogo. Ogni specie cresce dove trova le condizioni che le convengono, e le compagne che incontra le sono indifferenti.

```figura nome=bosco
Sei specie di alberi lungo un pendio. Le curve sono inventate, e mostrano che cosa ciascuna delle due opinioni farebbe attendere.
```

I boschi sono molti, e la questione si poté esaminare. Se Clements avesse avuto ragione, salendo un pendio si sarebbero viste cambiare tutte le specie insieme, come quando si passa da un corpo a un altro. Robert Whittaker le contò sulle Great Smoky Mountains, e nel 1956 mostrò che cambiano quasi sempre ciascuna per conto proprio. Il polline conservato nei laghi racconta lo stesso per il tempo. Al ritirarsi dei ghiacci ogni albero si spostò con la propria andatura, e per millenni crebbero insieme specie che oggi non si incontrano in nessun luogo. I manuali giudicano ormai estreme entrambe le posizioni, perché fra le piante di un bosco vi sono aiuti e impedimenti che Gleason trascurava. Nessuno però parla più del bosco come di un corpo.

La parola che ne prese il posto nacque dalla stessa discussione. Nel 1935 l’inglese Arthur Tansley, insofferente di una metafora che alcuni cominciavano a prendere alla lettera, propose di chiamare *ecosistema* l’insieme degli organismi e delle condizioni fisiche in cui vivono. Il termine conserva le relazioni che Clements aveva veduto, e vi aggiunge l’aria, l’acqua e il suolo. Lascia cadere l’idea che l’insieme abbia un’infanzia, una salute e uno scopo.

Gaia ripete la disputa su una scala più grande, con uno svantaggio che gli ecologi non avevano. Di boschi se ne confrontano a centinaia. Di pianeti abitati se ne conosce uno.

## Il valore di tre indizi {#indizi}

Nelle sorgenti calde vivono batteri che crescono bene a settantotto gradi e muoiono nell’acqua tiepida. Nei ghiacci ne vivono altri che un pomeriggio di primavera ucciderebbe. Ciascuno può dichiarare che il proprio ambiente gli si adatta alla perfezione.

Toby Tyrrell, un oceanografo di Southampton, ha dedicato un libro a esaminare gli indizi che Lovelock aveva presentato, e li ha ridotti a tre. L’ambiente è molto adatto a chi vi abita. L’aria e il mare sono in larga misura opera della vita. Le condizioni sono rimaste stabili per miliardi di anni. Il secondo indizio regge, e se ne è già parlato. Il primo contiene un’inversione, e i batteri della sorgente la rendono visibile. La corrispondenza è stata prodotta dalla selezione, che ha modificato gli organismi mentre la sorgente rimaneva com’era.

```figura nome=adattamento
Un batterio e la sua sorgente. La curva mostra a quali temperature esso cresce bene, generazione dopo generazione.
```

Una pozzanghera che ragionasse troverebbe meravigliosa l’esattezza con cui la buca la contiene. L’osservazione è dello scrittore Douglas Adams, e vale per ogni ambiente abitato da esseri che si adattano. L’indizio potrebbe pesare soltanto se la Terra offrisse condizioni migliori di quelle alle quali la selezione ha dovuto rassegnarsi. Tyrrell trova il contrario. Durante le glaciazioni, che hanno occupato la maggior parte degli ultimi milioni di anni, la vegetazione era più povera. In gran parte del mare la crescita è limitata dalla mancanza di azoto utilizzabile, sotto un’aria che di azoto è composta per quattro quinti.

Il terzo indizio è vero in un senso e falso in un altro. Le rocce mostrano che da oltre tre miliardi di anni esiste acqua liquida da qualche parte sulla superficie, e in questo senso la Terra è rimasta abitabile. Le stesse rocce mostrano che almeno due volte i ghiacci hanno raggiunto le vicinanze dell’equatore, e che l’anidride carbonica è variata di molte volte. Una temperatura costante è una cosa, una temperatura che non ha mai oltrepassato i limiti è un’altra. La macchina del capitolo 1 fornisce la prima. La storia della Terra offre un esempio della seconda, e la domanda diventa se per ottenerla sia necessario un regolatore.

## Il registro delle serre {#registro}

Su Themis le tre serre erano state sigillate da due giorni, e la terra tremava appena. Ilex aveva chiesto allo scrivano Cyperus di cercare nell’archivio che cosa fosse accaduto nei risvegli precedenti del vulcano. Cyperus trovò undici registri. In ciascuno, alla riapertura, l’aria era respirabile, la temperatura moderata e le piante in buona salute. Undici volte su undici le serre si erano governate da sé. Ilex dichiarò che la cosa era dimostrata.

La dottoressa Silene domandò dove fossero conservati i registri durante la chiusura. Ogni registro, rispose Cyperus, restava nella propria serra, appeso accanto alla porta, perché vi si annotassero le condizioni fino all’ultimo momento. Alla riapertura veniva portato in archivio. Ella domandò allora che cosa si facesse di una serra nella quale tutto fosse morto. Cyperus consultò il regolamento. In quel caso, per evitare il contagio, il contenuto della serra andava gettato in mare. L’elenco comprendeva il terreno, le piante, gli attrezzi e le carte.

L’archivio non poteva contenere il registro di un fallimento. Le undici serre riuscite erano forse undici su undici, forse undici su mille. E l’archivio non recava alcun segno di essere incompleto, il che rendeva il difetto più grave.

## Sei monete {#monete}

Il carbonio contenuto nell’aria e nel mare viene rinnovato in circa quattrocentomila anni. Basterebbe che le uscite superassero le entrate di un quarto perché la riserva si esaurisse in un milione e seicentomila anni, e la Terra si coprisse di ghiaccio. Nulla di simile è accaduto negli ultimi cinquecento milioni di anni. Nel 1997 Robert Berner e Ken Caldeira, due studiosi del ciclo del carbonio, ne trassero un argomento a favore di un termostato. Se ogni volta fosse stata una questione di fortuna, il fatto sarebbe incredibile.

```figura nome=monete
La probabilità di non avere mai fallito, se ogni 1,6 milioni di anni la sorte decide con probabilità uguali. Ogni tacca verticale vale centomila volte.
```

```banco nome=fortuna titolo="La pazienza della sorte" vista=curve
// La probabilità di rimanere abitabili quando ogni volta decide la sorte.

// Quante volte su cento il pianeta fallisce in ciascuna occasione.
param "fallimenti su cento occasioni" q = 50 in 0..100;
// Da quanti milioni di anni la vita dura.
param "milioni di anni" T = 10 in 1..200;
// Un’occasione ogni 1,6 milioni di anni.
let n = T / 1.6;
// La probabilità di superarle tutte.
let p = (1 - q / 100) ^ n;
// Quante sono state le occasioni.
show "occasioni" n;
// La probabilità di essere ancora abitabili.
show "probabilità di essere ancora abitabili" p;
```

In dieci milioni di anni le occasioni sono sei, e la probabilità di superarle è una su sessantaquattro. In cento milioni diventa una su sei miliardi di miliardi. Berner e Caldeira ne deducono che la fortuna non ha avuto alcuna parte. Un meccanismo deve essere intervenuto ogni volta che il carbonio diminuiva troppo.

Il ragionamento dimostra con sicurezza una cosa. Un pianeta governato dalla sola sorte, con probabilità di quella grandezza, non sarebbe durato. Dimostra meno di quanto sembri se viene usato per stabilire la qualità del meccanismo. Fra una moneta lanciata ogni volta e un termostato infallibile vi sono tutti i gradi intermedi, e l’argomento esclude soltanto il primo estremo. E trascura chi stia compiendo il calcolo.

## L’effetto dell’osservatore {#osservatore}

Un pianeta diventato sterile dopo un miliardo di anni non ha nessuno che ponga la domanda. Per chiedersi perché un pianeta sia rimasto abitabile occorre qualcuno che ragioni, e sulla Terra la sua comparsa ha richiesto più di tre miliardi di anni di evoluzione senza interruzioni. Ogni osservatore, ovunque si trovi, scopre che il proprio pianeta è stato abitabile a lungo, qualunque fosse la probabilità che ciò accadesse. Andrew Watson, che ritroveremo nel prossimo capitolo come collaboratore di Lovelock, è stato fra i primi ad applicare questa considerazione a Gaia. Essa porta il nome di principio antropico debole, e quello di effetto di selezione dell’osservatore la descrive meglio.

```figura nome=osservatori
Sessanta pianeti la cui temperatura varia a caso, senza alcun meccanismo. In menta quelli rimasti abitabili fino alla fine.
```

L’effetto non si limita al fatto che il pianeta sia sopravvissuto. Modifica anche ciò che si legge nella sua storia. I pianeti della figura, per costruzione, non possiedono alcuna retroazione. Si esaminino soltanto quelli rimasti. Quando la loro temperatura era alta è quasi sempre diminuita, e quando era bassa è quasi sempre aumentata.

```figura nome=apparenza
Un termostato che non esiste. Le variazioni sono calcolate su quarantamila pianeti privi di retroazioni, dei quali circa tremila sono sopravvissuti.
```

Un geologo che scavasse su uno di questi pianeti troverebbe a ogni riscaldamento il raffreddamento che lo ha seguito, e ne dedurrebbe un regolatore. Le sue misure sarebbero esatte. Mancherebbero dal suo campione i pianeti nei quali a un riscaldamento ne era seguito un altro. Una serie di ritorni osservata nel passato di un sopravvissuto non basta a dimostrare che esso possieda qualcosa che lo riporta indietro, e non permette di prevedere che tornerà indietro la prossima volta.

## Centomila pianeti {#pianeti}

Nel 2020 Tyrrell costruì centomila pianeti a caso, nel modo che il capitolo 3 aveva suggerito per le reti di Kauffman. Voleva misurare quanto valessero il meccanismo e la fortuna quando agiscono insieme. A ciascuno assegnò retroazioni estratte a sorte, che a certe temperature lo scaldavano e ad altre lo raffreddavano. Li sottopose ad accidenti di ogni grandezza per tre miliardi di anni. Poi ripeté la storia di ciascuno cento volte, con le stesse retroazioni e accidenti diversi.

Il banco seguente contiene una versione ridotta di quell’esperimento. Ogni pianeta ha otto temperature di riferimento, e in ciascuna una spinta casuale. La storia viene percorsa due volte. La prima è quella disegnata. La seconda risponde a una domanda che nessun abitante potrebbe porre alla propria storia, cioè che cosa sarebbe accaduto ricominciando.

```banco nome=pianeti titolo="Pianeti estratti a sorte" vista=worlds
// Cento pianeti con retroazioni estratte a sorte, seguiti per tre miliardi di anni.

// Quanto sono forti le retroazioni, in gradi per cento milioni di anni.
param "forza delle retroazioni" q = 20 in 0..40;
// La grandezza degli accidenti, nella stessa unità.
param "grandezza degli accidenti" d = 15 in 0..30;
// Nessuna regolazione comune: l’ultima quantità è zero.
let Z = worlds(100, q, d, 0);
// Quanti rimangono abitabili fino alla fine.
show "pianeti abitabili fino alla fine" lived(Z);
// Fra questi, quanti riuscirebbero ancora se la storia ricominciasse.
show "riuscirebbero anche la seconda volta" again(Z);
```

Il secondo valore misura quanto del successo appartenga al pianeta e quanto alla storia. Se il successo dipendesse dalla sola fortuna, chi è riuscito una volta avrebbe la seconda volta la stessa probabilità di chiunque altro, e i due numeri sarebbero uguali. Il lettore può verificarlo portando a zero la forza delle retroazioni e a dieci gli accidenti. Se dipendesse dal solo meccanismo chi è riuscito riuscirebbe sempre, e il secondo numero sarebbe uno.

Con i valori iniziali i pianeti abitabili fino alla fine sono circa sette su cento. Fra questi ne riuscirebbero di nuovo quaranta su cento. Il valore è quasi sei volte maggiore di quello di un pianeta qualunque, e lontano dalla certezza. I sopravvissuti hanno in generale retroazioni migliori degli altri, e hanno anche avuto fortuna. Tyrrell trovò nel proprio modello, molto più dettagliato, lo stesso ordine di grandezza. Di mille pianeti seguiti due volte, fra quelli riusciti la prima ne riuscirono anche la seconda circa quattro su dieci.

```figura nome=ripetizioni
Pianeti ricominciati cento volte. Nei tre casi la quota complessiva di storie riuscite è la stessa, sette su cento.
```

```avanzato titolo="Dal ripetersi del successo alla qualità del meccanismo"
Si seguano duecento pianeti, e ne riescano quattordici, il 7%. Il risultato si può ottenere in molti modi. I duecento possono essere tutti uguali, ciascuno con probabilità 0,07. Oppure quattordici hanno un meccanismo infallibile, e gli altri nessuno. Oppure trentacinque hanno una probabilità di 0,4 e gli altri nulla, e in media ne riescono ancora quattordici. Chi vede soltanto i quattordici non può distinguere i tre casi.

Si ricominci la storia dei soli riusciti. Nel primo caso riesce di nuovo il 7%, nel secondo la totalità, nel terzo il 40%. La ripetizione separa ciò che il primo esito aveva confuso.

In generale ogni pianeta $i$ ha una propria probabilità $p_i$ di rimanere abitabile, determinata dalle retroazioni che gli sono toccate. La quota di storie riuscite è la media $\bar{p}$ di queste probabilità. Un pianeta viene incontrato fra i riusciti con frequenza proporzionale a $p_i$, e la quota di chi riesce di nuovo è perciò

$$\frac{\sum p_i^2}{\sum p_i} = \bar{p} + \frac{\sigma^2}{\bar{p}}$$

dove $\sigma^2$ è la varianza delle $p_i$. Il secondo termine misura quanto i pianeti differiscano fra loro. Se tutte le probabilità sono uguali la varianza è nulla, e si ritrova $\bar{p}$. Se ogni $p_i$ vale zero oppure uno si ha $\sigma^2 = \bar{p} (1 - \bar{p})$, e il rapporto è uno. Con $\bar{p} = 0{,}07$ e un ripetersi del 40% si ricava $\sigma^2 = 0{,}023$, cioè un terzo circa del valore massimo $0{,}065$.

Per la Terra $\bar{p}$ e $\sigma^2$ sono ignoti, e la sua storia non si può ricominciare. Un solo pianeta, incontrato perché è riuscito, consente di dire che la sua $p$ non è nulla.
```

Quasi nove pianeti su cento riuscivano almeno una volta, e uno soltanto, fra centomila, riusciva tutte e cento le volte. Tyrrell ne concluse che la lunga abitabilità della Terra fu probabilmente un esito che avrebbe potuto essere diverso. Il modello non è una descrizione della Terra, le cui retroazioni non sono state estratte a sorte e si possono studiare una per una. Il capitolo 16 lo farà. La sua utilità è di avere sostituito una scelta fra due parole, fortuna e meccanismo, con una misura che ammette valori intermedi.

```banco nome=regolati titolo="Lo stesso esperimento con un termostato" vista=worlds
// Pianeti ai quali si aggiunge una regolazione che li richiama verso i venticinque gradi.

// Quanti gradi vengono corretti in cento milioni di anni, per ogni grado di scostamento.
param "forza della regolazione" r = 1 in 0..3;
// La forza delle retroazioni casuali, che possono anche opporsi.
param "forza delle retroazioni" q = 20 in 0..40;
// Gli accidenti sono quelli del banco precedente.
let Z = worlds(100, q, 15, r);
// Quanti rimangono abitabili fino alla fine.
show "pianeti abitabili fino alla fine" lived(Z);
// Fra questi, quanti riuscirebbero ancora se la storia ricominciasse.
show "riuscirebbero anche la seconda volta" again(Z);
```

## Una selezione senza discendenti {#selezione}

La Terra non ha genitori né figli, e non compete con altre terre per lo spazio. L’obiezione più severa a Gaia venne dai biologi. Nel 1981 W. Ford Doolittle, e poco dopo Richard Dawkins, osservarono che nel mondo vivente conosciamo una sola causa capace di produrre meccanismi complessi rivolti a un vantaggio, e che essa richiede una popolazione. I corpi regolano la propria temperatura perché discendono da corpi che lo facevano meglio di altri. Nulla può avere selezionato la Terra in quel modo.

L’argomento è solido, e contiene una premessa che lo stesso Doolittle, trent’anni dopo, volle riesaminare. Egli distinse fra riprodursi e durare. Fra molte cose che non si riproducono, quelle più durevoli diventano con il tempo le più frequenti, perché le altre sono scomparse. È una selezione povera, che non costruisce nulla e si limita a conservare. Può tuttavia agire anche su un pianeta solo, a condizione che questo passi per molti assetti successivi.

```figura nome=setaccio
Un pianeta che cambia assetto. La durata di ciascuno è estratta a sorte fra uno e mille, e nessuno è favorito.
```

Nel 2018 Tim Lenton e cinque colleghi hanno chiamato selezione sequenziale un processo di questo tipo. Quando l’attività degli organismi rende instabile l’ambiente segue uno sconvolgimento, molte specie si estinguono e ne comincia un assetto diverso. Quando lo rende stabile l’assetto dura. Un osservatore che giunga a caso troverà quasi certamente un assetto durevole.

```calcolo titolo="L’attesa di un osservatore casuale"
Due assetti si susseguono. Il primo dura un anno, il secondo cento. In un registro ne occupano uno ciascuno, e chi sfogliasse il registro direbbe che metà degli assetti è breve. Chi invece arrivasse sul pianeta in un giorno qualunque troverebbe il secondo cento volte su centouno. Entrambi hanno contato correttamente, l’uno gli assetti e l’altro i giorni.

Si supponga ora che la durata $L$ di un assetto sia estratta in modo che ogni potenza di dieci fra 1 e 1.000 sia ugualmente probabile. La durata mediana è allora la radice di 1.000, circa 32. Un istante preso a caso cade in un assetto con probabilità proporzionale alla sua durata. La probabilità che l’assetto incontrato duri meno di $x$ è

$$\frac{x - 1}{1000 - 1}$$

e la mediana diventa 500. Chi osserva incontra assetti che durano tipicamente sedici volte più di quello tipico. Nessuno di essi è stato migliorato. È cambiato il modo in cui vengono contati.

Quando si conclude che un assetto sia buono perché è durato occorre dunque domandarsi prima in quale dei due modi lo si sia incontrato. Quello in cui viviamo lo abbiamo incontrato nel secondo.
```

Il lettore riconoscerà l’omeostato. Il capitolo 2 aveva elencato ciò che occorre a una ricerca per tentativi: un limite, qualcosa che scatti quando viene superato, una sorgente di alternative e la possibilità di fallire più volte. Sulla Terra le alternative sono fornite dall’evoluzione, che non cessa di introdurre organismi con effetti nuovi. Lo scatto è l’estinzione di una parte di essi. L’ultimo requisito è il più delicato. Un fallimento deve essere abbastanza grave da cambiare l’assetto, e non tanto da spegnere ogni forma di vita. Le glaciazioni estreme sembrano avere avuto questa misura, e nulla garantiva che l’avessero.

## Tre ipotesi davanti ai fatti {#paragone}

| Fatto osservato | La vita subisce l’ambiente | Vita e ambiente si modificano a vicenda | La vita regola l’ambiente |
| --- | --- | --- | --- |
| L’aria è lontana dall’equilibrio chimico | Contrario | Previsto | Previsto |
| Gli organismi si trovano bene dove vivono | Previsto | Previsto | Previsto |
| Alcune novità biologiche hanno provocato catastrofi | Contrario | Previsto | Da spiegare |
| Il clima è variato di molto | Previsto | Previsto | Da spiegare |
| La Terra è abitabile da oltre tre miliardi di anni | Con molta fortuna, o con un termostato geologico | Con una parte di fortuna | Previsto |

La seconda riga non distingue nulla, ed è quella citata più spesso. La prima elimina l’ipotesi secondo la quale la vita sarebbe un passeggero. L’ultima favorisce la terza ipotesi, e la favorisce di meno dopo che si è tenuto conto dell’osservatore. Tyrrell ne ricava un verdetto contrario a Gaia nella forma omeostatica, e favorevole a una coevoluzione senza esito garantito. Altri, fra i quali Lenton, ritengono che la regolazione sia reale in alcuni cicli e che il problema sia di spiegarne l’origine. Lo scrittore Ferris Jabr, che ha raccolto molti esempi dell’azione della vita sul pianeta, preferisce parlare della Terra come di un essere vivente, e intende la parola in un senso più largo di quello dei biologi.

Queste pagine non decideranno la questione con una definizione. Il capitolo 3 aveva mostrato che la stabilità è un indizio di regolazione e che non ne costituisce una prova. Ora si può precisare che cosa manchi. Occorre un anello di cui si conoscano le parti, il segno e la velocità, e si deve poter dire che cosa accadrebbe se venisse interrotto. Una prova di questo genere non dipende da chi osserva, perché il funzionamento di un anello si può studiare anche in un pianeta destinato a fallire.

Un’altra misura viene dai manuali. *Ecology* di Michael Cain, William Bowman e Sally Hacker e *Biology: How Life Works* di James Morris e colleghi, usciti nel 2011 e nel 2016, contano insieme più di millecinquecento pagine. In nessuna compaiono i nomi di Lovelock e di Gaia. Entrambi insegnano però, come cosa acquisita, che l’aria è opera dei viventi, che le foreste modificano il clima e che i cicli degli elementi passano per i microbi. I primi due gradini di Kirchner sono entrati nei manuali senza il loro nome. Gli altri tre ne sono rimasti fuori, e i due libri non spiegano perché.

## Dall’isola alla Terra {#terra}

Le tre serre sigillate hanno sulla Terra un vantaggio che nessun geologo possiede. Sono tre, partono da condizioni diverse e si possono riaprire. Da questo capitolo in poi il percorso si inverte: la Terra è l’argomento, e l’isola serve a capirla.

```figura nome=isola_14
Il quattordicesimo anello dell’isola, le serre sigillate, e ciò che vi corrisponde sulla Terra.
```

La Terra è una serra della quale possediamo un registro solo, scritto da chi vi abita ancora. Per giudicarla restano due vie. Si possono costruire serre simili sulla carta, come fece Tyrrell con i suoi centomila pianeti. Si può anche guardare attraverso il vetro, cercare gli anelli uno per uno e chiedersi che cosa farebbe ciascuno se il disturbo fosse più grande. I due capitoli seguenti prendono la seconda via, il primo con i fiori di Bellis e il secondo con le pietre di Bryum.

## Due colori in Bellis {#fiori}

Ilex tolse gli undici registri dal tavolo. Chiese al meccanico Alnus di dimenticare i risvegli passati e di dirgli, per una serra qualunque, quale anello avrebbe potuto trattenerne la temperatura. Attraverso i vetri si vedeva poco. Il vento spingeva la cenere al largo, e sopra l’isola il cielo era sereno. Il sole era più forte di quanto fosse stato a memoria d’uomo, e in Hedera, la prima serra, le foglie cominciavano a piegarsi.

In Bellis, la seconda, la temperatura era quasi quella del giorno della chiusura. Alnus guardò a lungo. Il terreno era coperto di margherite, e ve n’erano di due varietà. Quelle scure, prima della chiusura le più numerose, si erano ridotte a una macchia nell’angolo più fresco. Le bianche occupavano tutto il resto. Nessuno aveva seminato nulla, e i fiori non potevano avere saputo che la serra si sarebbe scaldata.

## Esercizi {#esercizi}

### Esercizio: Un termostato imperfetto {#imperfetto}

Un pianeta possiede un termostato che funziona novantanove volte su cento. Un’occasione di fallimento si presenta ogni 1,6 milioni di anni. Si calcoli la probabilità che il pianeta rimanga abitabile per cento milioni di anni e per tre miliardi. Si determini poi quante volte su diecimila il termostato potrebbe fallire perché la probabilità di durare tre miliardi di anni fosse un mezzo.

```suggerimento
Le occasioni sono 62,5 in cento milioni di anni e 1.875 in tre miliardi.
```

```suggerimento
Se la probabilità di fallire in un’occasione è $q$ si deve avere $(1 - q)^{1875} = 1/2$.
```

```risposta
In cento milioni di anni le occasioni sono 62,5, e la probabilità di superarle tutte è $0{,}99^{62{,}5} \approx 0{,}53$. Tre miliardi di anni sono trenta periodi di quella lunghezza, e occorre superare ciascuno di essi: la probabilità è $0{,}99^{1875} \approx 6{,}5 \cdot 10^{-9}$, cioè meno di uno su cento milioni.

Perché la probabilità sia un mezzo occorre $q = 1 - 2^{-1/1875} \approx 3{,}7 \cdot 10^{-4}$, circa quattro fallimenti ogni diecimila occasioni. Un termostato che a chi lo osservasse per cento milioni di anni apparirebbe ottimo sarebbe del tutto insufficiente per l’intera storia della vita. La qualità di un meccanismo si può giudicare soltanto insieme alla durata per la quale deve funzionare.

Il calcolo suppone che le occasioni siano indipendenti e tutte uguali, e che un fallimento sia irreparabile.
```

### Esercizio: Quattro affermazioni {#quattro_affermazioni}

Si collochi ciascuna delle frasi seguenti in uno dei cinque gradini di Kirchner, e si indichi quale osservazione potrebbe smentirla. La prima dice che le foreste dell’Amazzonia producono una parte della pioggia che le bagna. La seconda dice che quando la Terra si scalda gli organismi marini rimuovono più anidride carbonica, e la raffreddano. La terza dice che il plancton emette sostanze che formano nubi allo scopo di proteggersi dal sole. La quarta dice che nessuna temperatura sarebbe migliore dell’attuale per l’insieme dei viventi.

```suggerimento
Si cerchi in ogni frase la parola che la rende più forte della precedente.
```

```suggerimento
Una frase che contiene uno scopo richiede una prova sullo scopo, diversa da quella sull’effetto.
```

```risposta
La prima è influente. Parla di un effetto, e di nient’altro. La smentirebbe una misura del vapore emesso dagli alberi che risultasse trascurabile rispetto a quello proveniente dal mare.

La seconda è omeostatica, poiché all’effetto aggiunge un ritorno: descrive un anello che si oppone alla variazione. La smentirebbe un periodo caldo nel quale la rimozione fosse diminuita.

La terza è teleologica, per la presenza delle parole «allo scopo di». L’emissione e le nubi si possono misurare, e proverebbero soltanto l’effetto. Per lo scopo si dovrebbe mostrare che la sostanza è stata selezionata per quell’effetto, e che il vantaggio torna a chi la produce più che ai vicini che non la producono.

La quarta è ottimizzante, perché confronta ciò che accade con tutto ciò che potrebbe accadere. La smentirebbe un’epoca più calda o più fredda nella quale la vita fosse stata più abbondante e più varia. È la frase che afferma di più, e quella alla quale basterebbe il minor numero di osservazioni contrarie.
```

### Esercizio: Affidarsi alla sorte {#alla_sorte}

I pianeti del programma possiedono retroazioni casuali. Si modifichi il programma in modo che non ne abbiano alcuna, e che il successo dipenda soltanto dagli accidenti. Il resto deve rimanere invariato.

```inizio
// Duecento pianeti con retroazioni estratte a sorte.

// Questa riga va corretta: la seconda quantità è la forza delle retroazioni.
let Z = worlds(200, 20, 10, 0);
// Quanti rimangono abitabili fino alla fine.
show "pianeti abitabili fino alla fine" lived(Z);
// Fra questi, quanti riuscirebbero ancora se la storia ricominciasse.
show "riuscirebbero anche la seconda volta" again(Z);
```

```soluzione
// Duecento pianeti uguali, affidati agli accidenti.

// Nessuna retroazione.
let Z = worlds(200, 0, 10, 0);
// Quanti rimangono abitabili fino alla fine.
show "pianeti abitabili fino alla fine" lived(Z);
// Fra questi, quanti riuscirebbero ancora se la storia ricominciasse.
show "riuscirebbero anche la seconda volta" again(Z);
```

```suggerimento
Se la correzione è giusta i due valori diventano quasi uguali.
```

```sbagliata
let Z = worlds(200, 10, 10, 0);
show "pianeti abitabili fino alla fine" lived(Z);
show "riuscirebbero anche la seconda volta" again(Z);
```

### Esercizio: Un’aria che si conserva {#aria_conservata}

Il metano di un pianeta viene distrutto e nessuno lo produce. Si aggiunga una sorgente che ne versi 0,19 parti per milione all’anno, e si osservi che la quantità si mantiene. Il resto deve rimanere invariato.

```inizio
// Un gas che nessuno rinnova.

// La quantità iniziale, in parti per milione.
state M = 1.9;
// Questa riga va corretta: manca la sorgente.
M' = 0 - M / 10;
// Un secolo.
run 100;
// Quanto ne resta.
show "metano dopo un secolo" M;
```

```soluzione confronta=andamento
// Un gas che viene rinnovato nella misura in cui si distrugge.

// La quantità iniziale, in parti per milione.
state M = 1.9;
// La sorgente compensa la distruzione.
M' = 0.19 - M / 10;
// Un secolo.
run 100;
// Quanto ne resta.
show "metano dopo un secolo" M;
```

```suggerimento
La quantità non cambia quando ciò che entra è uguale a ciò che esce.
```

```sbagliata
state M = 1.9;
M' = 0.1 - M / 10;
run 100;
show "metano dopo un secolo" M;
```

## Per approfondire {#letture}

- J. E. Lovelock, *A Physical Basis for Life Detection Experiments*, «Nature» 207 (1965), pp. 568-570.
- J. E. Lovelock, *Gaia as Seen through the Atmosphere*, «Atmospheric Environment» 6 (1972), pp. 579-580; J. E. Lovelock, L. Margulis, *Atmospheric Homeostasis by and for the Biosphere: The Gaia Hypothesis*, «Tellus» 26 (1974), pp. 2-10.
- J. W. Kirchner, *The Gaia Hypothesis: Can It Be Tested?*, «Reviews of Geophysics» 27 (1989), pp. 223-235.
- R. A. Berner, K. Caldeira, *The Need for Mass Balance and Feedback in the Geochemical Carbon Cycle*, «Geology» 25 (1997), pp. 955-956.
- T. Tyrrell, *On Gaia. A Critical Investigation of the Relationship between Life and Earth*, Princeton University Press, Princeton 2013, capitoli 1, 9 e 10.
- T. Tyrrell, *Chance Played a Role in Determining Whether Earth Stayed Habitable*, «Communications Earth & Environment» 1 (2020), 61.
- W. F. Doolittle, *Natural Selection through Survival Alone, and the Possibility of Gaia*, «Biology & Philosophy» 29 (2014), pp. 415-423.
- T. M. Lenton e altri, *Selection for Gaia across Multiple Scales*, «Trends in Ecology & Evolution» 33 (2018), pp. 633-645.
- F. Jabr, *Una creatura chiamata Terra*, traduzione di T. Albanese, Aboca, Sansepolcro 2025, introduzione e nota dell’autore.
- J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, nuova edizione 2000. La spiaggia è alle pp. 30-36, il viaggio alle pp. 94-98, le correzioni nella prefazione del 2000 e nel glossario.
- J. E. Lovelock, R. J. Maggs, R. A. Rasmussen, *Atmospheric Dimethyl Sulphide and the Natural Sulphur Cycle*, «Nature» 237 (1972), pp. 452-453; M. J. Molina, F. S. Rowland, *Stratospheric Sink for Chlorofluoromethanes*, «Nature» 249 (1974), pp. 810-812.
- F. E. Clements, *Plant Succession*, Carnegie Institution, Washington 1916; H. A. Gleason, *The Structure and Development of the Plant Association*, «Bulletin of the Torrey Botanical Club» 44 (1917), pp. 463-481; A. G. Tansley, *The Use and Abuse of Vegetational Concepts and Terms*, «Ecology» 16 (1935), pp. 284-307.
- R. H. Whittaker, *Vegetation of the Great Smoky Mountains*, «Ecological Monographs» 26 (1956), pp. 1-80; J. T. Overpeck, R. S. Webb, T. Webb, *Mapping Eastern North American Vegetation Change of the Past 18 ka: No-Analogs and the Future*, «Geology» 20 (1992), pp. 1071-1074.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, pp. 8-14, 348-349 e 536; J. Morris e altri, *Biology: How Life Works*, seconda edizione, Freeman, New York 2016.
