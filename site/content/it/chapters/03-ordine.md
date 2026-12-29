---
sottotitolo: Cronache di Themis · Le lampade dei sentieri
apertura: Cento apprendisti guardavano ciascuno due lampade altrui e regolavano la propria secondo un capriccio della prima sera. Il provveditore Ilex si attendeva un lampeggiare senza fine. Trovò i sentieri quasi immobili, e nessuno che ne fosse la causa.
copertina: sentieri
---

## Uno studente di medicina e una scatola di schede {#schede}

Una scatola di schede perforate conteneva una rete di geni immaginari. A ciascuno Stuart Kauffman, che studiava medicina a San Francisco, aveva assegnato due altri geni, estratti a sorte, e una regola qualunque per rispondere al loro stato. Era la metà degli anni Sessanta, e da poco la biologia aveva scoperto che i geni si comandano a vicenda: a Parigi François Jacob e Jacques Monod avevano mostrato che nel batterio dell’intestino un gene può produrre una sostanza che ne tiene spento un altro, e che uno zucchero può rimuoverla. Una cellula si poteva dunque immaginare come una moltitudine di interruttori, ciascuno acceso o spento secondo lo stato di alcuni altri. Un uomo ne possiede migliaia, e nessuno aveva idea di come fossero collegati.

Quanto dovevano essere precisi quei collegamenti perché la cellula si comportasse in modo ordinato? I suoi insegnanti giudicarono singolare la domanda. La risposta ordinaria era che dovessero esserlo moltissimo, e che la selezione li avesse perfezionati uno per uno. Kauffman li aveva collegati a caso, e affidò la rete a un calcolatore.

Si sarebbe potuto prevedere un disordine completo. La rete entrò invece quasi subito in un breve ciclo, e lo ripeté senza variazioni. Provò altre reti, costruite con altri sorteggi, e il risultato fu lo stesso. Nel 1969 lo pubblicò nel *Journal of Theoretical Biology*, in un articolo di trenta pagine sulla stabilità delle reti genetiche costruite a caso. Sosteneva che una parte dell’ordine degli esseri viventi potesse non essere stata prodotta dalla selezione, per la ragione che era già presente quando la selezione cominciò.

## Cento lampade {#sentieri}

Lungo i sentieri di Themis Ilex aveva davanti agli occhi una rete di Kauffman. Ogni lampada era accesa o spenta. Ogni apprendista ne osservava due, scelte la prima sera, e possedeva una regola che stabiliva che cosa fare in ciascuno dei quattro casi possibili; a ogni rintocco della campana, cioè ogni mezz’ora, tutti guardavano e tutti agivano nello stesso istante. Le regole erano state inventate senza consultarsi, e non cambiavano mai.

```banco nome=sentieri titolo="Le lampade dei sentieri" vista=lamps
// Cento lampade, ciascuna governata da un apprendista che ne osserva alcune altre.

// Quante lampade osserva ogni apprendista.
param "lampade osservate" K = 2 in 0..6;
// Per quanti rintocchi si seguono i sentieri.
param "rintocchi" r = 200 in 20..400;
// Una regola casuale dice «accesa» una volta su due.
let L = lamps(100, K, 0.5, r);
// Le lampade che nella seconda metà del tempo non cambiano mai.
show "lampade ferme" still(L);
// Dopo quanti rintocchi la figura si ripete; zero se non si è ancora ripetuta.
show "rintocchi prima che la figura si ripeta" cycle(L);
// Quante lampade sarebbero diverse alla fine, se a metà del tempo se ne invertisse una.
show "lampade alterate da una sola inversione" touched(L);
```

Nel disegno ogni riga è un rintocco e ogni colonna una lampada. Dopo una decina di righe la maggior parte delle colonne diventa uniforme. In media tre lampade su quattro rimangono ferme, e le altre ripetono una figura che nella metà dei casi non supera i cinque rintocchi. Un altro campione corrisponde a un altro equipaggio, con altri capricci. Le lampade che si fermano sono diverse, la loro quantità è simile.

Che la figura prima o poi si ripeta non è sorprendente. Le regole sono fisse, lo stato di tutte le lampade a un rintocco determina lo stato al rintocco seguente, e gli stati possibili sono in numero finito. Quando ne ritorna uno già visto ritorna anche tutto ciò che lo aveva seguito.

```figura nome=stati
Gli stati di tre lampade. Un’altra scelta delle regole darebbe altre frecce, e sempre almeno un anello.
```

La sorpresa riguarda la lunghezza. Cento lampade possono trovarsi in $2^{100}$ stati, un numero di trentuno cifre. Una rete che li percorresse a caso dovrebbe attendere moltissimo prima di incontrarne uno già visto.

```calcolo titolo="La durata attesa del disordine"
Si prendano otto foglietti, e si scriva su ciascuno un numero da uno a otto. Sul retro se ne scriva un altro, estratto a sorte fra gli stessi otto, senza escludere che esca di nuovo il medesimo. Il gioco ha una regola sola: si legge il retro di un foglietto e si passa a quello che porta il numero letto. Prima o poi si ritorna su un foglietto già visto, e da allora il percorso si ripete. Resta da sapere dopo quanti passi.

Il primo passo conduce a un foglietto nuovo con probabilità $7/8$, il secondo con probabilità $6/8$, il terzo con probabilità $5/8$. Il prodotto è 0,41, e la ripetizione giunge più spesso entro il terzo passo che dopo. Lo stesso conto spiega perché in una stanza con ventitré persone sia più probabile trovare due compleanni uguali che non trovarne, sebbene i giorni dell’anno siano 365. I passi corrispondono alle persone, i foglietti ai giorni. In entrambi i casi la ripetizione diventa probabile quando i passi sono all’incirca quanti la radice quadrata delle possibilità.

Gli otto foglietti sono gli otto stati della figura precedente, che ha tre lampade. Con $N$ lampade i foglietti sono $2^N$, e la radice quadrata è $2^{N/2}$. Il percorso rientra di solito in un punto intermedio, e il ciclo comprende soltanto i passi compiuti da quel punto in poi. Tenendone conto, la sua lunghezza mediana è circa

$$\frac{1}{2} \cdot 2^{N/2}$$

Per $N = 100$ si ottengono $2^{49} \approx 5{,}6 \cdot 10^{14}$ rintocchi. A due rintocchi per ora sono trentadue miliardi di anni, più del doppio dell’età dell’universo.

I foglietti descrivono fedelmente una rete nella quale ogni apprendista osserva tutte le lampade. Due stati che differiscono per una lampada sola gli presentano due righe diverse della sua regola, e il retro di un foglietto non ha alcun rapporto con il retro di un altro. L’analogia cessa quando le lampade osservate sono due. L’apprendista risponde allora nello stesso modo a tutti gli stati nei quali quelle due sono uguali, foglietti simili portano sul retro numeri simili, e il ciclo tipico è di cinque rintocchi.
```

## L’origine del gelo {#gelo}

Cyperus, lo scrivano dell’ufficio di sanità, amava gli elenchi, e propose di scrivere tutte le regole possibili. Chi osserva due lampade può vederle in quattro stati, e a ciascuno risponde in due modi. Le regole sono sedici.

```figura nome=regole
Le sedici regole per chi osserva due lampade. Le quattro caselle sono le risposte ai quattro stati.
```

L’elenco conteneva la spiegazione. Due regole rispondono sempre nello stesso modo, e una lampada su otto è dunque ferma dalla prima sera. In dodici regole uno dei due stati di una lampada osservata decide da solo la risposta: un apprendista che accende la propria quando almeno una delle due è accesa non ha bisogno di guardare la seconda, se la prima è accesa. Kauffman chiama canalizzanti le regole di questo tipo. Soltanto due su sedici, quella di accendere se le due lampade sono uguali e quella di accendere se sono diverse, obbligano a guardare sempre entrambe.

Le lampade ferme fermano le altre. Un apprendista che ne osserva una immobile ha di fatto una sola lampada da seguire; se la sua regola è canalizzante, e lo stato immobile è quello che decide, si ferma anch’egli, e chi osserva lui si trova nella medesima condizione.

```figura nome=gelo
Una rete di cento lampade. A ogni passaggio si fermano quelle che osservano soltanto lampade ferme, oppure una che basta a decidere.
```

Il processo lascia dietro di sé una regione immobile che attraversa tutta l’isola, e dentro di essa alcuni gruppi di lampade ancora libere. Questi gruppi non comunicano più, perché ogni via fra l’uno e l’altro passa per lampade che non cambiano. Ciascuno ripete il proprio breve ciclo per conto suo. Il capitolo precedente aveva mostrato che una ricerca riesce soltanto se il sistema è diviso in parti indipendenti. Qui la divisione si produce da sola.

```avanzato titolo="L’estensione del gelo"
Un apprendista osserva due lampade, e accende la propria quando almeno una delle due è accesa. Si supponga di sapere che la prima non cambierà mai. Se è ferma da accesa, la seconda non conta più: la risposta è sempre la stessa, e anche quest’apprendista è fermo. Se è ferma da spenta, egli deve continuare a guardare la seconda, e ne copia lo stato.

Con altre regole si ragiona nello stesso modo. Quando una delle due lampade è ferma restano in uso due caselle della regola, una per ogni stato dell’altra, e ciascuna contiene «accesa» o «spenta» con uguale probabilità: le due risposte coincidono una volta su due. Quando nessuna è ferma le caselle sono quattro, e coincidono tutte una volta su otto. Quando sono ferme entrambe la casella è una sola, e la risposta è decisa. In generale, se fra le $K$ lampade osservate ve ne sono $k$ ferme, restano $2^{K-k}$ caselle, che contengono la stessa risposta con probabilità $2 \cdot 2^{-2^{K-k}}$.

Fin qui si è parlato di un solo apprendista. Si passi ora alla moltitudine, e sia $f$ la quota delle lampade che si sanno ferme. In una rete molto grande una lampada osservata è ferma con probabilità $f$, e la quota al passaggio seguente è la media dei casi precedenti, ciascuno con il proprio peso:

$$f' = \sum_{k=0}^{K} \binom{K}{k} f^{k} (1 - f)^{K-k} \, 2^{\,1 - 2^{K-k}}$$

Con $K = 2$ i pesi sono $(1-f)^2$, $2f(1-f)$ e $f^2$, le probabilità $\frac{1}{8}$, $\frac{1}{2}$ e $1$, e la somma si riduce a

$$f' = f + \frac{1}{8} (1-f)^2$$

A ogni passaggio la quota guadagna un ottavo del quadrato di ciò che le manca per giungere a uno. Partendo da zero diventa 0,125, poi 0,221, poi 0,297. Sale con lentezza crescente, e nessun valore minore di uno può arrestarla. Con $K = 3$ la probabilità di partenza è $1/128$, e la successione si arresta a 0,012. Il gelo parte da poche lampade e non trova altri da fermare.

La formula riguarda la moltitudine, e di nessuna lampada dice se si fermerà. In una rete di cento lampade con $K = 2$ i passaggi ne fermano in media 59. Altre si fermano per una ragione che il calcolo non contiene, perché il gruppo al quale appartengono raggiunge uno stato che non cambia.
```

## Una lampada accesa per errore {#errore}

La sesta sera un apprendista si addormentò, e la sua lampada rimase accesa quando avrebbe dovuto essere spenta. Quante altre ne sarebbero state alterate? Ilex volle saperlo, e la domanda è simile a quella che la dottoressa Silene poneva per le malattie. Si tratta nello stesso modo. Si immaginano due isole identiche, che differiscono per una sola lampada, e si conta a ogni rintocco quante sono diverse.

Nel 1986 Bernard Derrida e Yves Pomeau trovarono un calcolo semplice. Supposero che a ogni rintocco gli apprendisti si scambiassero di posto e di regole. Nessuna rete reale si comporta così; eppure in una rete molto grande l’ipotesi conduce al risultato giusto, perché due storie distinte incontrano quasi sempre lampade diverse.

```calcolo titolo="La differenza dopo un rintocco"
Le due isole sono uguali in tutto, tranne che per una lampada. Se ogni apprendista ne osserva tre, cento apprendisti rivolgono trecento sguardi a cento lampade, e quella sbagliata ne riceve in media tre. Chi la osserva legge sulle due isole due righe diverse della propria regola, e le due risposte, estratte a sorte, coincidono una volta su due. Al rintocco seguente le lampade diverse sono in media una e mezza. Con due sguardi per apprendista sarebbero una, con uno solo la metà di una.

È il coefficiente $K/2$, e basta finché le lampade diverse sono poche. Quando sono molte gli sguardi si sovrappongono: un apprendista che ne vede due diverse consulta ugualmente due righe della regola, e cambia risposta una volta su due, come se ne avesse vista una. Conviene allora contare chi non ne vede alcuna. Se la quota delle lampade diverse è $d$, uno sguardo cade su una lampada uguale con probabilità $1 - d$, e tutti i $K$ sguardi vi cadono con probabilità $(1 - d)^K$. Gli altri apprendisti rispondono in modo diverso una volta su due, e al rintocco seguente

$$d' = \frac{1}{2} \left[ 1 - (1 - d)^K \right]$$

Con $K = 1$ la differenza si dimezza. Con $K = 2$ si ha $d' = d - d^2/2$: a ogni rintocco la differenza perde la metà del proprio quadrato, e diminuisce sempre più lentamente. Con $K = 3$ all’inizio aumenta della metà a ogni rintocco, poi gli sguardi sovrapposti la trattengono, finché $d'$ e $d$ sono uguali. Sviluppando il cubo e dividendo per $d$ resta

$$d^2 - 3d + 1 = 0$$

e la soluzione compresa fra zero e uno è $d = (3 - \sqrt{5})/2 \approx 0{,}382$. Due isole senza alcun rapporto sarebbero diverse in metà delle lampade. Queste si somigliano di più, perché un apprendista che vede le stesse lampade dà su entrambe la stessa risposta.

Il conto suppone che a ogni rintocco le lampade diverse siano sparse di nuovo a caso, ed è questo che lo scambio dei posti assicura. Dice quante saranno, e tace su quali.
```

```figura nome=differenza
La quota di lampade diverse dopo un rintocco, in funzione di quella precedente. Dove la curva incontra la diagonale la differenza non cambia più.
```

Il coefficiente $K/2$ ha un significato che il lettore ritroverà nel capitolo 6. È il numero medio di lampade che una lampada alterata altera a sua volta, e la soglia è uno, come per un contagio. Con due lampade osservate l’isola si trova esattamente sulla soglia. L’errore di un apprendista si estingue ottantotto volte su cento, e nei casi rimanenti altera poche lampade; con tre osservate si diffonde in più di metà dei casi, e quando si diffonde i sentieri delle due isole non hanno quasi più nulla in comune.

```figura nome=diffusione
Le lampade alterate dall’errore di un solo apprendista, in quattrocento reti di quattrocento lampade per ogni valore di K.
```

Il primo cursore del banco precedente permette di verificarlo. Con zero o una lampada osservata i sentieri sono quasi morti, e nessuna figura vi compare. Con tre la quota ferma scende a poche lampade, e la figura non si ripete entro il tempo dell’osservazione. Con quattro il disegno somiglia alla neve. Fra la rigidità e il disordine vi è una fascia sottile, nella quale una rete conserva una struttura e possiede ancora qualcosa che cambia.

```laboratorio nome=lamps
Il bosco acceso, con le lampade da toccare una per una. Per le reti piccole si vede la mappa di tutti gli stati, divisa nei suoi bacini.
```

## La preferenza degli apprendisti {#preferenza}

Gli apprendisti della terrazza superiore guardavano quattro lampade, osservò il meccanico Alnus, e i loro sentieri erano ugualmente tranquilli. Esaminandone le regole si accorse che erano meno varie. Quegli apprendisti avevano sonno, e in quasi tutti i casi la loro risposta era di lasciare la lampada spenta.

La frequenza con cui le regole danno la risposta più comune è una seconda via verso l’ordine. Se vale $p$, due risposte prese a caso da una regola sono diverse con probabilità $2p(1-p)$ invece che un mezzo. Il numero medio di lampade alterate da una sola diventa $2p(1-p)K$, e l’ordine si ha quando è minore di uno.

```figura nome=preferenze
Il confine fra ordine e disordine, secondo il numero di lampade osservate e la prevalenza di una risposta.
```

```banco nome=preferenza titolo="Apprendisti assonnati" vista=lamps
// Apprendisti che osservano molte lampade e preferiscono una delle due risposte.

// Quante lampade osserva ogni apprendista.
param "lampade osservate" K = 4 in 2..8;
// Con quale probabilità una regola risponde «accesa».
param "frequenza della risposta più comune" p = 0.75 in 0.5..1;
// Duecento lampade per duecento rintocchi.
let L = lamps(200, K, p, 200);
// Quante lampade un errore altera in media al rintocco seguente.
show "lampade alterate da una sola, in media" 2 * p * (1 - p) * K;
// Le lampade che nella seconda metà del tempo non cambiano mai.
show "lampade ferme" still(L);
// Quante sono diverse alla fine dopo una sola inversione.
show "lampade alterate alla fine" touched(L);
```

Con quattro lampade osservate la soglia cade a $p = 0{,}85$, e le simulazioni la confermano: le lampade ferme sono quindici su cento quando $p$ vale 0,75, e quasi novanta quando vale 0,85. Il passaggio è rapido. Chi osservasse soltanto i sentieri non saprebbe dire se gli apprendisti guardino poche lampade oppure molte con scarso interesse.

I geni reali sono comandati spesso da più di due altri, e si comportano come gli apprendisti assonnati. Una raccolta di regole ricavate dagli esperimenti su organismi diversi, pubblicata nel 2002, ne conteneva soltanto di canalizzanti. Kauffman e tre colleghi se ne servirono l’anno seguente per la rete dei geni del lievito, e nel 2004 dimostrarono che le reti governate da regole di quel tipo, annidate l’una nell’altra, rimangono dalla parte dell’ordine qualunque sia il numero dei comandi. La stabilità deriva in quel caso da una proprietà delle regole. Se tale proprietà sia a sua volta un dono della chimica o un risultato della selezione è una domanda che la rete non può risolvere.

## La padella del cuoco {#padella}

Il cuoco Laurus, che ascoltava da qualche tempo, dichiarò di produrre ordine ogni giorno senza chiederlo a nessuno. Versò in una padella uno strato sottile d’olio con un poco di polvere di spezie e la mise su un fuoco basso. Per qualche tempo l’olio rimase fermo. Poi, quasi all’improvviso, la polvere si dispose in un disegno di celle regolari, tutte della stessa grandezza.

Lo studio di questo fenomeno cominciò a Parigi nel 1900, con gli esperimenti di Henri Bénard, e nel 1916 Lord Rayleigh ne calcolò la soglia. Il liquido vicino al fondo è più caldo, e perciò più leggero, e tende a salire. L’attrito e la conduzione del calore glielo impediscono finché la differenza di temperatura fra il basso e l’alto è piccola; oltre un valore preciso la spinta prevale, e il liquido che sale deve ridiscendere altrove. In uno strato sottile e scoperto, come quello di Bénard e di Laurus, un’altra forza ha la parte maggiore. La superficie più calda ha una tensione minore, e il liquido vi viene trascinato verso i punti freddi. Lo si comprese soltanto negli anni Cinquanta, e la forma della soglia è la stessa.

```figura nome=celle
Un liquido fra due piastre, sotto la soglia e oltre. Le celle vicine ruotano in versi opposti.
```

Grégoire Nicolis e Ilya Prigogine posero questo esperimento all’inizio del loro libro sulla complessità, perché contiene in poco spazio tre fatti notevoli. Una cella è larga circa un millimetro e contiene un numero di molecole dell’ordine di $10^{20}$, che si muovono insieme benché le forze fra di esse agiscano a distanze dieci milioni di volte minori. La soglia è la stessa ogni volta che si ripete la prova. Il verso in cui ruota una data cella può invece essere l’uno o l’altro, e nessuna misura compiuta prima permette di prevederlo.

```banco nome=padella titolo="La soglia e la scelta" vista=time
// La velocità con cui ruota una cella di liquido riscaldato dal basso.

// Il riscaldamento, in rapporto a quello della soglia.
param "riscaldamento" r = 1.6 in 0..3;
// Il disturbo iniziale: il segno indica il verso.
param "disturbo iniziale" a = 0.02 in -0.1..0.1;
// Un’asimmetria della padella, che favorisce un verso.
param "asimmetria" h = 0 in -0.1..0.1;
// La velocità del liquido, con il segno del verso.
state x = a;
// Il riscaldamento oltre la soglia amplifica il moto, e il moto stesso lo limita.
x' = (r - 1) * x - x ^ 3 + h;
// Il tempo è misurato in unità di circa un minuto.
run 30;
// Un numero positivo e uno negativo indicano versi opposti.
show "velocità finale" x;
```

```figura nome=rami
Gli stati possibili del liquido al crescere del riscaldamento. La linea tratteggiata è uno stato che il più piccolo disturbo abbandona.
```

Un disturbo di due centesimi, positivo oppure negativo, porta a due stati finali opposti. Aggiungendo un’asimmetria il verso è deciso in anticipo, e per mutarlo occorre un disturbo maggiore. Il caso sceglie fra alternative che la fisica ha predisposto. La scelta rimane incisa nel sistema anche quando la sua causa è scomparsa.

La padella e i sentieri differiscono in un punto essenziale. Gli apprendisti seguono regole fisse e il loro ordine non richiede altro, mentre le celle durano finché il fuoco è acceso. Appena lo si spegne il calore si distribuisce e il disegno svanisce. Prigogine chiamò dissipative le strutture di questo genere, che esistono a spese di un flusso di energia. Un organismo appartiene alla stessa famiglia, e vi appartiene anche l’atmosfera di un pianeta riscaldato da una stella.

## I limiti della selezione {#selezione}

Silene non era del tutto convinta. Concedeva che le lampade si fermassero da sole, ma sull’isola molte cose erano state migliorate con pazienza, un tentativo dopo l’altro. Se la selezione è capace di conservare ogni miglioramento, osservava, potrebbe togliere di mezzo l’ordine spontaneo quando è inutile e sostituirlo con qualcosa di meglio.

Kauffman esaminò la questione con un secondo modello, nel quale l’adattamento di un organismo è la media dei contributi di $N$ caratteri, e il contributo di ciascuno dipende da sé stesso e da altri $K$. Il capitolo 9 lo userà per due specie che si inseguono. Qui la specie è sola. Prova una modifica alla volta, la conserva se è vantaggiosa, e si arresta quando nessuna modifica singola la migliora.

```banco nome=altezza titolo="Una specie sola" vista=curve
// Una specie sale su un paesaggio che nessun altro muove.

// Da quanti altri caratteri dipende ogni carattere.
param "legami fra i caratteri" K = 4 in 0..23;
// La specie che sale, con ventiquattro caratteri.
let A = species(1, 24, K);
// Una seconda specie, che non la riguarda.
let B = species(1, 24, 0);
// I contatti fra le due sono zero.
let R = race(A, B, 0, 250);
// Una combinazione a caso vale in media un mezzo.
show "altezza raggiunta" fitness(R, 1);
```

Una combinazione a caso vale in media un mezzo. Senza legami la specie raggiunge 0,67, e con due o quattro legami 0,71: pochi legami creano dunque combinazioni migliori di quelle che caratteri indipendenti possono offrire, e la salita le trova. Aumentandoli ancora il paesaggio diventa accidentato. Le cime sono moltissime e quasi tutte basse, e la specie si ferma sulla prima. Con ventitré legami, il massimo per ventiquattro caratteri, si arresta a 0,62.

```figura nome=cime
L’altezza media delle cime raggiunte da una specie, secondo i legami fra i suoi caratteri. Un mezzo è il valore di una combinazione a caso.
```

Se ogni carattere dipende da tutti gli altri la situazione peggiora al crescere del loro numero. L’altezza delle cime raggiunte scende verso un mezzo, e una specie molto complicata finisce per trovarsi, dopo tutta la sua storia, poco sopra una combinazione estratta a sorte. Kauffman parla di una catastrofe della complessità. A essa si aggiunge un secondo limite: ogni generazione introduce errori di copiatura, e oltre una certa quantità di informazione la selezione non riesce più a eliminarli con la rapidità con cui si producono. Manfred Eigen lo calcolò nel 1971, e il capitolo 10 mostrerà come alcuni messaggi brevi possano aggirarlo aiutandosi in cerchio. In entrambi i casi l’organismo possiede le proprietà tipiche dell’insieme da cui proviene, e la selezione non basta ad allontanarlo da esse.

Da qui la conclusione di Kauffman, che è fra le sue tesi più discusse. Quando un carattere ordinato si trova in quasi tutti gli esseri viventi vi sono due spiegazioni: la selezione può averlo prodotto, oppure può non essere stata capace di evitarlo. Per distinguerle occorre sapere quale ordine si troverebbe comunque. E per saperlo si deve costruire un insieme di sistemi a caso, e misurarlo.

## Il valore di un ordine gratuito {#limiti}

Nella propria rete Kauffman aveva trovato un secondo dono. Una rete ha di solito più cicli diversi, e quale si raggiunge dipende dallo stato iniziale. Egli propose che ciascun ciclo corrispondesse a un tipo di cellula: una cellula del fegato e una della pelle hanno gli stessi geni e ne tengono accesi alcuni diversi, come due cicli della stessa rete. Nelle sue simulazioni il numero dei cicli cresceva all’incirca come la radice quadrata del numero dei geni. Per l’uomo si stimavano allora centomila geni, la cui radice è 316, e si contavano circa duecentocinquanta tipi di cellula. Il lievito e i batteri sembravano disporsi sulla stessa linea.

L’accordo si è rivelato in gran parte illusorio. I geni umani che producono proteine sono circa ventimila. Nel 2003 Björn Samuelsson e Carl Troein dimostrarono inoltre che nelle reti con due collegamenti il numero dei cicli cresce più rapidamente di qualunque potenza di $N$; le simulazioni ne avevano trovati pochi perché partivano da pochi stati iniziali, e i cicli rari sfuggivano. La radice quadrata era una proprietà del campionamento.

La vicenda contiene un avvertimento che ritornerà per la Terra. Un modello semplice può riprodurre un numero osservato per ragioni che non hanno rapporto con il fenomeno. Il resto dell’edificio è rimasto in piedi: la soglia di Derrida è stata verificata, la regione immobile esiste, e la prevalenza delle regole canalizzanti è stata trovata nei dati. Ciò che si ottiene in cambio di nulla è un comportamento tipico, e va calcolato con la stessa cura con cui si calcolerebbe un effetto della selezione.

## Quattro forme di ordine {#paragone}

| Aspetto | La macchina | Le vasche | I sentieri | La padella |
| --- | --- | --- | --- | --- |
| Origine | Un progetto | Una ricerca per tentativi | Le proprietà tipiche di una rete | Un flusso di calore oltre una soglia |
| Esiste un valore da mantenere | Sì, la velocità richiesta | Sì, il limite del livello | No | No |
| Ruolo del caso | Disturba | Fornisce le alternative | Costruisce la rete | Sceglie il verso |
| Esito di un disturbo piccolo | Viene corretto | Si spegne, o provoca un nuovo scatto | Si spegne quasi sempre | Si spegne, dopo la scelta |
| Causa di distruzione | Un ritardo eccessivo | Troppi collegamenti | Troppe lampade osservate | L’interruzione del flusso |

La seconda riga separa i primi due casi dagli altri. Le lampade ritornano alla propria figura dopo quasi ogni errore, e si potrebbe dire che la mantengono. Eppure nessuno misura quanto se ne siano allontanate, e nessuna azione è rivolta a ridurre la distanza. Un osservatore che conoscesse soltanto il comportamento potrebbe attribuire ai sentieri un regolatore che non hanno. La stabilità è un indizio di regolazione, e non ne costituisce una prova.

Per la biosfera la conseguenza è precisa. Un pianeta con molti organismi, molte sostanze e molte relazioni ha un comportamento tipico, che può comprendere una notevole stabilità, e prima di concludere che la vita regoli la Terra occorre sapere che cosa farebbe un pianeta simile, con relazioni assegnate a caso. Il capitolo 14 costruirà molti di questi pianeti e conterà quanti restano abitabili. Occorre anche ricordare che le relazioni reali non sono state estratte a sorte. Un insieme casuale è un termine di confronto, e nulla più.

## Dall’isola alla Terra {#terra}

La padella di Laurus si trova anche in cielo. L’aria riscaldata all’equatore sale, si sposta verso i poli, si raffredda e ridiscende intorno ai trenta gradi di latitudine, dove si trovano molti deserti. Il mantello, sotto i continenti, fa lo stesso in centinaia di milioni di anni. Le piogge e la deriva dei continenti derivano da celle che nessun vivente ha prodotto.

```figura nome=isola_3
Il terzo anello dell’isola, le lampade, e ciò che vi corrisponde sulla Terra.
```

Chi volesse attribuire a Gaia l’ordine della Terra dovrebbe prima sottrarre questa parte. Un pianeta privo di abitanti avrebbe ugualmente venti regolari, correnti, stagioni e nubi disposte in fasce; avrebbe anche regioni immobili e regioni che cambiano, come i sentieri del bosco. Il contributo della vita comincia da ciò che resta quando l’ordine spontaneo è stato tolto dal conto. Quanto sia grande non si può indovinare. Occorre calcolare che cosa farebbe la Terra senza i suoi abitanti.

## Le tasche degli apprendisti {#tasche}

Ilex scrisse sul registro tre righe, una per la macchina, una per le vasche e una per le lampade, e accanto a ciascuna annotò la causa: un progetto, una ricerca, il comportamento ordinario di una moltitudine. La riga seguente la lasciò in bianco, come quella del governatore.

La mattina dopo incontrò gli apprendisti che avevano finito il turno. Invece di andare a dormire scendevano verso la riva orientale, dalla parte del vulcano, e camminavano a fatica perché avevano le tasche piene di sassi bianchi. Domandò che cosa ne facessero. Uno di loro rispose che i sassi restavano dov’erano, e che erano le figure a camminare. Ilex li seguì.

## Esercizi {#esercizi}

### Esercizio: Quattro lampade da osservare {#quattro}

Gli apprendisti di una terrazza osservano quattro lampade ciascuno. Si calcoli quale frequenza deve avere la risposta più comune delle loro regole perché l’errore di uno di essi non si diffonda. Si dica poi che cosa accade se la risposta più comune è «spenta» anziché «accesa».

```suggerimento
Il numero medio di lampade alterate da una sola è $2p(1-p)K$, e deve essere minore di uno.
```

```suggerimento
Si ottiene l’equazione di secondo grado $8p^2 - 8p + 1 = 0$.
```

```risposta
La simmetria si vede prima del calcolo. Si immagini che una sera tutti gli apprendisti decidano di chiamare «accesa» la lampada spenta, e «spenta» quella accesa. Nessuna fiamma è cambiata, e un errore si diffonde quanto prima. Nelle regole, però, la frequenza $p$ è diventata $1 - p$. Il calcolo deve quindi trattare i due numeri allo stesso modo, e infatti essi vi compaiono soltanto nel prodotto $p(1-p)$.

Sul confine $8p(1-p) = 1$, cioè $p = \left( 1 \pm \sqrt{1/2} \right)/2$. Le soluzioni sono 0,854 e 0,146, e la loro somma è uno: descrivono lo stesso confine con i nomi scambiati. Regole che rispondono «accesa» nel 14,6 per cento dei casi rispondono «spenta» nell’85,4 per cento. La risposta più comune deve avere una frequenza superiore a 0,854, e all’ordine è indifferente quale sia.
```

### Esercizio: Tre lampade e tre destini {#tre_lampade}

Tre lampade A, B e C seguono queste regole. A assume lo stato che aveva B, B quello che aveva A, e C si accende se almeno una fra A e B era accesa. Si scriva dove conduce ciascuno degli otto stati, e si contino i cicli. Si dica poi che cosa accade se, a sentiero spento, si accende per errore C, e che cosa accade se si accende A.

```suggerimento
Indicando gli stati nell’ordine A, B, C, da 100 si passa a 011.
```

```suggerimento
Uno stato che conduce a sé stesso è un ciclo di lunghezza uno.
```

```risposta
Si prenda lo stato 100, nel quale è accesa soltanto A. Al rintocco seguente A assume lo stato che aveva B, e si spegne. B assume quello che aveva A, e si accende. C trova accesa A, e si accende. Si giunge a 011.

Ripetendo il ragionamento per ogni stato si ha 000 → 000, 001 → 000, 010 → 101, 011 → 101, 100 → 011, 101 → 011, 110 → 111, 111 → 111. I cicli sono tre. Due hanno lunghezza uno, 000 e 111, e il terzo alterna 101 e 011.

I due errori hanno esiti opposti. Accendendo C nel sentiero spento si ottiene 001, che al rintocco seguente ritorna a 000, e l’errore è stato assorbito. Accendendo A si ottiene 100, che conduce al ciclo alternato, e il sentiero non ritornerà più spento.

La stessa rete corregge un disturbo e ne conserva un altro come una memoria. Nessuna delle tre lampade ricorda l’errore, poiché ciascuna risponde soltanto all’ultimo stato di quelle che osserva. Il ricordo si trova a un altro livello, nel ciclo che il sentiero intero percorre. È la differenza che Kauffman aveva in mente quando paragonava i cicli ai tipi di cellula.
```

### Esercizio: Sentieri troppo attenti {#troppo_attenti}

Gli apprendisti osservano quattro lampade ciascuno e i sentieri non trovano pace. Si modifichi il programma in modo che ne osservino due. Il resto deve rimanere invariato.

```inizio
// Sentieri nei quali un solo errore si diffonde ovunque.

// Questa riga va corretta: la seconda quantità è il numero di lampade osservate.
let L = lamps(100, 4, 0.5, 200);
// Le lampade che nella seconda metà del tempo non cambiano mai.
show "lampade ferme" still(L);
```

```soluzione
// Sentieri che si fermano quasi per intero.

// Ogni apprendista osserva due lampade.
let L = lamps(100, 2, 0.5, 200);
// Le lampade che nella seconda metà del tempo non cambiano mai.
show "lampade ferme" still(L);
```

```suggerimento
La terza quantità di `lamps` è la probabilità di rispondere «accesa», e non va toccata.
```

```sbagliata
let L = lamps(100, 3, 0.5, 200);
show "lampade ferme" still(L);
```

### Esercizio: Un fuoco troppo basso {#fuoco}

Il riscaldamento della padella è la metà di quello della soglia, e ogni movimento si estingue. Si porti il riscaldamento a una volta e mezza la soglia. Il resto deve rimanere invariato.

```inizio
// Un liquido riscaldato poco, che ritorna fermo.

// Un piccolo disturbo.
state x = 0.1;
// Questa riga va corretta: il primo numero fra parentesi è il riscaldamento.
x' = (0.5 - 1) * x - x ^ 3;
// Il tempo necessario perché il moto si stabilisca.
run 20;
// La velocità raggiunta.
show "velocità finale" x;
```

```soluzione confronta=andamento
// Un liquido riscaldato oltre la soglia, nel quale una cella si mette in moto.

// Un piccolo disturbo.
state x = 0.1;
// Il riscaldamento supera la soglia della metà.
x' = (1.5 - 1) * x - x ^ 3;
// Il tempo necessario perché il moto si stabilisca.
run 20;
// La velocità raggiunta.
show "velocità finale" x;
```

```suggerimento
La velocità finale è la radice quadrata di quanto il riscaldamento supera la soglia, circa 0,71.
```

```sbagliata
state x = 0.1;
x' = (1 - 1) * x - x ^ 3;
run 20;
show "velocità finale" x;
```

## Per approfondire {#letture}

- S. A. Kauffman, *Metabolic Stability and Epigenesis in Randomly Constructed Genetic Nets*, «Journal of Theoretical Biology» 22 (1969), pp. 437-467.
- S. A. Kauffman, *The Origins of Order. Self-Organization and Selection in Evolution*, Oxford University Press, New York 1993, capitolo 2 per i limiti della selezione e capitolo 5 per le reti.
- B. Derrida, Y. Pomeau, *Random Networks of Automata: A Simple Annealed Approximation*, «Europhysics Letters» 1 (1986), pp. 45-49.
- B. Samuelsson, C. Troein, *Superpolynomial Growth in the Number of Attractors in Kauffman Networks*, «Physical Review Letters» 90 (2003), 098701.
- S. E. Harris, B. K. Sawhill, A. Wuensche, S. Kauffman, *A Model of Transcriptional Regulatory Networks Based on Biases in the Observed Regulation Rules*, «Complexity» 7 (2002), pp. 23-40.
- S. Kauffman, C. Peterson, B. Samuelsson, C. Troein, *Random Boolean Network Models and the Yeast Transcriptional Network*, «Proceedings of the National Academy of Sciences» 100 (2003), pp. 14796-14799, e *Genetic Networks with Canalyzing Boolean Rules Are Always Stable*, ivi 101 (2004), pp. 17102-17107.
- G. Nicolis, I. Prigogine, *La complessità. Esplorazioni nei nuovi campi della scienza*, Einaudi, Torino 1991, capitolo 1. Le celle di Bénard e le strutture dissipative.
- M. J. Block, *Surface Tension as the Cause of Bénard Cells and Surface Deformation in a Liquid Film*, «Nature» 178 (1956), pp. 650-651.
