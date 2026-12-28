---
sottotitolo: Cronache di Themis · La macchina sotto il vulcano
apertura: La sera dello sbarco il contagiri della macchina segnava sedici. Li segnava ancora dopo tre giorni, benché il vento fosse cambiato due volte e nessuno, interrogato dal provveditore Ilex, ricordasse di avere toccato la valvola del vapore.
copertina: macchina
---

## Il mulino di Blackfriars {#mulino}

Il 28 maggio 1788 Matthew Boulton scrisse al suo socio James Watt di avere visto a Londra, nell’Albion Mill, un congegno che teneva alla giusta distanza le macine di un mulino. Quando le macine girano più in fretta tendono ad allontanarsi, e la farina riesce grossolana. Il congegno sfruttava la stessa velocità che creava il difetto. Due pesi appesi a un asse in rotazione si allargavano al crescere della velocità, e allargandosi riavvicinavano le pietre.

Watt aveva allora una difficoltà simile. Le sue macchine muovevano telai, magli e laminatoi, e ogni volta che un operaio inseriva o staccava un utensile l’albero comune rallentava o accelerava. Un addetto doveva stare alla valvola del vapore e correggere a occhio. Nel novembre dello stesso anno la ditta disegnò un dispositivo nel quale i pesi, sollevandosi, chiudevano la valvola. All’inizio del 1789 era in funzione, e quattro anni più tardi i concorrenti lo copiavano.

```figura nome=sfere
Il regolatore di Watt. Le sfere girano con la macchina, e la loro altezza stabilisce quanto vapore passa nel condotto.
```

Il congegno non contiene un’immagine della macchina né una previsione di ciò che accadrà. Reagisce a una differenza già avvenuta. La reazione percorre un anello, giacché la valvola modifica la velocità, la velocità solleva le sfere e le sfere muovono la valvola. Una variazione che compie il giro ritorna al punto di partenza con il segno opposto. Per questa ragione l’anello si chiama retroazione negativa, dove l’aggettivo descrive un segno e nulla dice del merito.

Si stima che intorno al 1868 in Inghilterra funzionassero circa settantacinquemila regolatori di questo genere. In quell’anno James Clerk Maxwell pubblicò una memoria di quattordici pagine, *On Governors*, nella quale per la prima volta un fisico chiedeva a quali condizioni essi mantenessero ciò che promettevano. La parola inglese *governor* proviene dal latino *gubernator*, che a sua volta traduce il greco *kybernetes*, timoniere. Nel 1948 Norbert Wiener ricavò da quel nome il titolo di un libro, *Cybernetics*, e riconobbe nella memoria di Maxwell il primo lavoro importante sull’argomento.

## Un’isola senza governatore {#themis}

Ilex era sbarcato a Themis da tre giorni, con l’incarico di provveditore. L’isola aveva novecento abitanti, un vulcano chiamato Tifone, tre serre che la nutrivano e un registro delle cariche compilato con cura, nel quale una sola riga era rimasta in bianco. Era quella del governatore. Il nuovo provveditore se n’era accorto la prima sera. Aveva cercato la casa del governatore, prima sulla piazza del porto e poi nelle mappe dell’isola, e non l’aveva trovata.

L’isola funzionava ugualmente. Egli decise di cominciare da un fatto più modesto, che si poteva misurare. Una macchina a vapore, scaldata dalle fumarole del Tifone, sollevava l’acqua della sorgente fino alle terrazze e alle serre. Ogni ora un apprendista leggeva il contagiri, e in settantadue annotazioni consecutive la cifra era sedici giri al minuto. Durante la seconda notte si era levato un vento secco, che inaridiva le terrazze e obbligava la macchina a sollevare più acqua, durante la terza era caduto. Ilex chiamò il meccanico Alnus e gli domandò chi, in quelle ore, avesse governato la macchina.

Alnus lo condusse nella sala del volano e gli mostrò un’asta con due sfere d’ottone. Spiegò che per tenere la velocità ordinaria occorreva una certa quantità di vapore, che per comodità chiamava cento. Con il vento secco ne sarebbe occorsa di più. Un vento come quello della seconda notte toglieva alla macchina tre giri, e con la valvola ferma la velocità sarebbe scesa a tredici. Le sfere, abbassandosi, avevano aperto la valvola.

```banco nome=vento titolo="Il vento della seconda notte" vista=time
// La velocità della macchina quando si leva un vento secco, con un regolatore più o meno forte.

// Quante parti di vapore il regolatore aggiunge per ogni giro perduto; zero equivale a una valvola ferma.
param "forza del regolatore" K = 25 in 0..200;
// Quanti giri il vento toglie alla macchina.
param "giri tolti dal vento" h = 3 in 0..6;
// La velocità della macchina, in giri.
state v = 16;
// Il vapore che passa nella valvola, in parti: cento è l’apertura ordinaria.
state s = 100;
// La macchina segue il vapore con cinque minuti di ritardo; il vento si leva al decimo minuto.
v' = (0.16 * s - v - h * (t >= 10)) / 5;
// La valvola segue il regolatore con due minuti di ritardo.
s' = (100 + K * (16 - v) - s) / 2;
// Un’ora.
run 60;
// La velocità alla quale la macchina si stabilizza.
show "velocità finale, in giri" v;
// Quanto le manca per tornare a sedici.
show "scarto che rimane, in giri" 16 - v;
```

Con la valvola ferma, cioè con una forza uguale a zero, la macchina perde i tre giri per intero. Con venticinque parti di vapore per ogni giro la velocità scende a poco più di quindici, risale e si ferma a 15,4. Il regolatore ha corretto quattro quinti della perdita. Il quinto rimanente non scompare, per quanto si attenda.

```figura nome=vento
La velocità della macchina dopo l’arrivo del vento, con tre regolatori. La linea tratteggiata segna la velocità voluta.
```

Ilex osservò che il registro segnava sedici giri, e non quindici e quattro decimi. Alnus rispose che per arrivare a sedici occorreva un secondo congegno, e che prima di mostrarglielo conveniva capire perché il primo non bastasse.

## Lo scarto che rimane {#scarto}

La ragione si trova nel modo in cui il regolatore riceve i propri ordini. La valvola resta più aperta dell’ordinario soltanto finché le sfere restano più basse dell’ordinario, e le sfere restano più basse soltanto finché la macchina è più lenta di quanto dovrebbe. Se la velocità tornasse a sedici giri le sfere risalirebbero, il vapore aggiunto verrebbe meno e la macchina rallenterebbe di nuovo. Lo scarto è ciò che tiene aperta la valvola. Un congegno di questo tipo ha bisogno di una parte dell’errore per correggere il resto.

```calcolo titolo="Quanto rimane"
Sia $e = 16 - v$ lo scarto, $g$ il numero di giri che si ottengono da ogni parte di vapore e $K$ la forza del regolatore. In condizioni stabili il vapore è $s = 100 + K e$, e la velocità vale

$$v = g \, s - h$$

dove $h$ sono i giri tolti dal vento. Senza vento $g \cdot 100 = 16$. Sostituendo si ottiene $16 - e = 16 + g K e - h$, e dunque

$$e = \frac{h}{1 + g K}$$

Con $g = 0{,}16$, $K = 25$ e $h = 3$ il denominatore è 5, e lo scarto vale 0,6 giri. Il prodotto $g K$ si chiama guadagno dell’anello. Misura quanta correzione ritorna, dopo un giro completo, per ogni giro di scarto. Lo scarto si annullerebbe soltanto con un guadagno infinito.
```

```figura nome=scarto
Lo scarto che rimane dopo l’arrivo di un vento da tre giri, secondo la forza del regolatore.
```

```banco nome=forza titolo="Raddoppiare la forza" vista=curve
// Lo scarto che rimane, calcolato senza seguire la macchina nel tempo.

// Le parti di vapore aggiunte per ogni giro perduto.
param "forza del regolatore" K = 25 in 0..200;
// I giri tolti dal vento.
param "giri tolti dal vento" h = 3 in 0..6;
// Il guadagno dell’anello: ogni parte di vapore vale 0,16 giri.
let G = 0.16 * K;
// Lo scarto che rimane.
show "scarto, in giri" h / (1 + G);
// Il vapore richiesto.
show "vapore" 100 + K * h / (1 + G);
```

La curva scende rapidamente all’inizio e poi quasi si adagia. Passando da 25 a 50 lo scarto diminuisce da 0,6 a 0,33 giri, passando da 100 a 200 diminuisce da 0,18 a 0,09. Rinforzare il regolatore ha inoltre un prezzo che il calcolo non mostra e che il banco precedente lascia vedere. Con una forza di 100 la velocità non si avvicina più al proprio valore con un solo movimento. Lo supera, torna indietro, lo supera di nuovo.

Maxwell separò i due casi con due parole. Chiamò *moderators* i dispositivi come quello di Watt, che riducono uno scarto, e riservò *governors* a quelli che lo annullano qualunque sia il carico, entro i limiti della macchina. Secondo questa distinzione il più celebre dei regolatori non è un regolatore.

```avanzato titolo="Sensibilità e guadagno"
Il guadagno riduce anche l’effetto di ciò che non si conosce della macchina. Si supponga che $g$ non sia noto con esattezza e che la velocità, in assenza di vento, sia

$$v = \frac{g \, (100 + 16 K)}{1 + g K}$$

La variazione relativa di $v$ dovuta a una variazione relativa di $g$ è

$$\frac{g}{v} \frac{\partial v}{\partial g} = \frac{1}{1 + g K}$$

Se la caldaia perde un decimo della propria efficacia, la macchina senza regolatore perde un decimo della velocità, cioè 1,6 giri. Con $g K = 4$ ne perde circa un quinto di tanto. Lo stesso anello protegge dal vento, dal logorio e dagli errori di chi ha costruito la macchina, senza distinguerli.
```

## La seconda ruota {#memoria}

Alnus chiamava prima ruota quella che portava le sfere. Il secondo congegno era una ruota dentata, più piccola del volano e quasi nascosta dietro la caldaia. Girava in un senso quando la macchina era troppo lenta e nel senso opposto quando era troppo veloce, tanto più in fretta quanto maggiore era lo scarto. Muovendosi apriva o chiudeva la stessa valvola. Quando la velocità era giusta la ruota stava ferma, dovunque si trovasse.

L’ultima condizione la distingue dalle sfere. A sedici giri le sfere hanno una sola altezza possibile, e la valvola una sola apertura. La ruota può arrestarsi in qualunque posizione, e tenere la valvola aperta quanto è necessario anche se lo scarto è scomparso. La posizione raggiunta è la somma di tutti gli scarti passati, ciascuno moltiplicato per la sua durata.

```figura nome=ruota
In alto lo scarto, in basso la posizione della seconda ruota. La ruota si ferma quando lo scarto è zero, e non prima.
```

```calcolo titolo="Perché lo scarto si annulla"
Sia $w$ il vapore aggiunto dalla seconda ruota, e sia $q$ la sua rapidità. L’equazione della ruota è

$$w' = q \, (16 - v)$$

Se il sistema raggiunge uno stato nel quale nulla cambia più, allora $w' = 0$, e di conseguenza $v = 16$. Nel ragionamento non compaiono il vento, la forza del regolatore, la potenza della caldaia. Lo scarto si annulla qualunque sia il loro valore, purché lo stato stabile esista. La posizione finale della ruota si ricava dalla prima equazione, $16 = 0{,}16 \, (100 + w) - h$, e vale

$$w = \frac{h}{0{,}16}$$

Con $h = 3$ sono 18,75 parti di vapore. La ruota contiene ormai una misura del vento, che nessuno le ha comunicato.
```

La riserva contenuta nella dimostrazione è essenziale. Essa stabilisce dove la macchina si fermerà, se si ferma, e tace sulla possibilità che non si fermi mai. Nel 1866 William Siemens aveva descritto un regolatore di questo tipo per gli orologi e i telescopi, e altri ne esistevano nei laboratori. Funzionavano bene in alcune condizioni e in altre si mettevano a oscillare. Il problema di Maxwell nasceva da lì.

## La caccia {#caccia}

Gli ingegneri dell’Ottocento chiamavano *hunting*, caccia, il moto di una macchina che insegue la propria velocità senza raggiungerla. L’astronomo reale George Airy lo aveva incontrato nel 1840 in un apparecchio che doveva far seguire a un telescopio il movimento delle stelle, e aveva mostrato con il calcolo che la colpa era del regolatore stesso.

La causa è il ritardo. Quando la seconda ruota apre la valvola la macchina non accelera subito. Occorrono due minuti perché il vapore aumenti e cinque perché la velocità ne risenta. Nel frattempo lo scarto è ancora presente, e la ruota continua a girare. Quando infine la velocità giusta è raggiunta la valvola è troppo aperta. La macchina la supera, la ruota inverte il proprio moto, e la storia si ripete nell’altro senso.

```figura nome=caccia
La velocità dopo l’arrivo del vento, con una prima ruota di forza 25 e tre rapidità della seconda.
```

```banco nome=seconda_ruota titolo="Quanto in fretta può girare la seconda ruota" vista=time
// Il regolatore completo: la prima ruota risponde allo scarto presente, la seconda somma quelli passati.

// La forza della prima ruota.
param "forza della prima ruota" K = 25 in 0..100;
// La rapidità della seconda.
param "rapidità della seconda ruota" q = 5 in 0..30;
// La velocità della macchina.
state v = 16;
// Il vapore.
state s = 100;
// Il vapore richiesto dalla seconda ruota.
state w = 0;
// Quanto la macchina si è allontanata in tutto dalla velocità voluta.
state a = 0;
// Un vento da tre giri si leva al decimo minuto.
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
// La valvola riceve la somma delle due richieste.
s' = (100 + K * (16 - v) + w - s) / 2;
// La seconda ruota gira finché vi è uno scarto.
w' = q * (16 - v);
// Il valore assoluto dello scarto, sommato minuto per minuto.
a' = abs(16 - v);
// Due ore.
run 120;
// La velocità alla fine.
show "velocità finale, in giri" v;
// La posizione della seconda ruota.
show "vapore aggiunto dalla seconda ruota" w;
// Quanto la macchina si è allontanata, in tutto.
show "scarto accumulato, in giri per minuto" a;
```

Con una rapidità di 5 la macchina ritorna a sedici giri in poco più di mezz’ora, e la seconda cifra mostra le 18,75 parti di vapore previste. L’ultima misura quanto la macchina si è allontanata in tutto dalla velocità voluta. Con 15 la ritrova dopo avere oscillato a lungo. Con 25 le oscillazioni crescono, e verso la fine della seconda ora la velocità oscilla fra meno di otto giri e più di venticinque. La vista «Fasi» mostra la medesima vicenda come una spirale che si chiude o che si apre.

Riducendo a zero la forza della prima ruota il limite diventa molto più basso. La seconda da sola tollera una rapidità di 4,4 appena. Le due hanno compiti diversi. La seconda annulla lo scarto e tende a far oscillare la macchina, la prima lascia sussistere uno scarto e smorza le oscillazioni.

```calcolo titolo="Il limite della rapidità"
Si scrivano gli scostamenti dai valori finali come multipli di $e^{\lambda t}$. Le tre equazioni danno

$$(5 \lambda + 1)(2 \lambda + 1) \, \lambda + 0{,}16 K \lambda + 0{,}16 \, q = 0$$

cioè

$$10 \lambda^3 + 7 \lambda^2 + (1 + 0{,}16 K) \, \lambda + 0{,}16 \, q = 0$$

Uno scostamento si spegne se tutte le soluzioni hanno parte reale negativa. Per un’equazione di terzo grado $a \lambda^3 + b \lambda^2 + c \lambda + d = 0$ con coefficienti positivi la condizione è $b c > a d$. Si ottiene

$$7 \, (1 + 0{,}16 K) > 1{,}6 \, q$$

Con $K = 25$ il limite è $q = 35 / 1{,}6 \approx 21{,}9$, con $K = 0$ è $7 / 1{,}6 \approx 4{,}4$.
```

```avanzato titolo="Da dove viene la condizione"
Al confine fra le oscillazioni che si spengono e quelle che crescono una coppia di soluzioni è immaginaria, $\lambda = \pm i \omega$. Sostituendo nell’equazione $a \lambda^3 + b \lambda^2 + c \lambda + d = 0$ e separando la parte reale da quella immaginaria si trova

$$-b \, \omega^2 + d = 0, \qquad -a \, \omega^3 + c \, \omega = 0$$

Dalla seconda $\omega^2 = c / a$, e la prima diventa $b c = a d$. Per $d$ piccolo le soluzioni hanno parte reale negativa, e il segno può cambiare soltanto passando per il confine. La regione stabile è quindi $b c > a d$. Il periodo delle oscillazioni al confine è $2 \pi / \omega$, che con $K = 25$ vale circa nove minuti.

Maxwell ottenne la condizione per il terzo grado e dichiarò di non averla trovata per i gradi superiori. Edward Routh, che era stato suo compagno di studi, la trovò per qualunque grado e ne fece una dissertazione premiata a Cambridge nel 1877. Adolf Hurwitz la riscoprì nel 1895 per un ingegnere che si occupava di turbine.
```

```figura nome=confine
Le due regolazioni come coordinate di un piano. La retta è il limite calcolato nel riquadro.
```

Maxwell elencò quattro modi nei quali una macchina può comportarsi dopo un disturbo. Lo scostamento cresce sempre, diminuisce sempre, oscilla con ampiezza crescente, oscilla con ampiezza calante. Soltanto il secondo e il quarto convengono a un regolatore. L’elenco contiene un’osservazione che servirà in tutti i capitoli seguenti. Un anello con il segno giusto può essere instabile, se il ritardo è lungo e la correzione è energica. Conoscere il segno di una retroazione non basta a sapere che cosa essa farà.

## La valvola tutta aperta {#burrasca}

Il quinto giorno una burrasca tolse alla macchina cinque giri per un’ora intera. Per mantenerne sedici sarebbero occorse più di centotrenta parti di vapore, e la caldaia ne dava centoventi. La macchina proseguì a poco più di quattordici giri, con la valvola tutta aperta. Fin qui il registro non conteneva nulla di strano. Quando il vento cadde la velocità salì a diciannove, e per quaranta minuti si mantenne sopra i diciassette, mentre gli abitanti si chiedevano a che cosa servisse tutta quell’acqua.

```figura nome=burrasca
La velocità durante la burrasca e dopo, con una seconda ruota che gira sempre e con una che si arresta quando la valvola non può aprirsi oltre.
```

La seconda ruota aveva fatto ciò per cui era stata costruita. Lo scarto era rimasto per un’ora, e per un’ora essa lo aveva sommato. Alla fine chiedeva più di cinquecento parti di vapore oltre l’ordinario, venti delle quali soltanto potevano essere date. Al cessare del vento dovette percorrere a ritroso l’intera distanza prima che la valvola cominciasse a chiudersi. Alnus aggiunse un fermo, che blocca la ruota quando la valvola è al termine della corsa.

```banco nome=burrasca titolo="Una richiesta che non può essere soddisfatta" vista=time
// Una burrasca chiede più vapore di quanto la caldaia possa dare.

// Il vapore che passa con la valvola tutta aperta.
param "vapore massimo" M = 120 in 105..200;
// Quanto il fermo trattiene la seconda ruota: zero se gira sempre, uno se si arresta del tutto.
param "fermo della seconda ruota" f = 0 in 0..1;
// La velocità della macchina.
state v = 16;
// Il vapore.
state s = 100;
// La richiesta della seconda ruota.
state w = 0;
// La richiesta complessiva, che la valvola può non essere in grado di soddisfare.
let u = 100 + 25 * (16 - v) + w;
// Cinque giri in meno, dal decimo al settantesimo minuto.
v' = (0.16 * s - v - 5 * (t >= 10) * (t < 70)) / 5;
// La valvola si apre fino al massimo e non oltre.
s' = (max(0, min(M, u)) - s) / 2;
// Il fermo agisce quando la richiesta supera il massimo e lo scarto è ancora positivo.
w' = 5 * (16 - v) * (1 - f * (u >= M) * (v < 16));
// Quasi tre ore.
run 160;
// La richiesta accumulata, alla fine.
show "vapore richiesto dalla seconda ruota" w;
```

Portando il vapore massimo a 140 la burrasca può essere contrastata, e la differenza fra le due ruote scompare. Il difetto riguarda dunque i casi estremi. Un regolatore che ha funzionato per anni può rivelarlo una volta sola, nel giorno in cui gli si chiede più di quanto possa dare.

## La lezione dei timonieri {#timonieri}

La correzione della rotta di una nave pone lo stesso problema di quella della velocità, e lo rende più difficile. Una nave ha una grande inerzia, e quando la prua torna verso la direzione voluta la oltrepassa. Nel 1922 Nicolas Minorsky, un ingegnere russo emigrato negli Stati Uniti, pubblicò la prima analisi teorica del governo automatico di una nave. Osservò che un timoniere esperto non si limita a guardare di quanto la prua sia fuori rotta. Ne guarda la velocità di ritorno, e raddrizza il timone in anticipo. Tiene anche conto di una deriva che si prolunga, e la compensa con una leggera inclinazione permanente.

```figura nome=tempi
Tre modi di leggere lo stesso scarto. La linea tratteggiata è il seguito, che nessun regolatore conosce.
```

Il regolatore che Minorsky propose somma le tre azioni, proporzionali allo scarto presente, alla somma di quelli passati e alla rapidità con cui lo scarto sta cambiando. Con qualche ritocco è quello che oggi si trova nella maggior parte degli impianti industriali. Ilex, al quale Alnus raccontò la storia, notò che si era cominciato con lo studiare un timoniere e si era finito con il farne a meno.

## Un batterio e un gestore di repliche {#altrove}

Il batterio *Escherichia coli* nuota alternando tratti rettilinei e capovolte che lo orientano a caso. Quando il nutrimento aumenta le capovolte diventano più rare, e il batterio prosegue nella direzione favorevole. Il segnale che le governa è l’attività di certi recettori. Se il nutrimento cresce e poi rimane alto, l’attività scende e in pochi minuti ritorna al valore precedente. Il ritorno è esatto. Senza di esso il batterio, giunto in un luogo ricco, avrebbe consumato la propria capacità di accorgersi che un altro è più ricco ancora.

Nel 2000 Tau-Mu Yi, John Doyle e i loro colleghi mostrarono che un ritorno esatto, mantenuto benché le quantità delle proteine varino molto da una cellula all’altra, richiede una seconda ruota. Il batterio la possiede. Un enzima aggiunge ai recettori piccoli gruppi chimici a un ritmo costante, un altro li toglie soltanto ai recettori attivi. Il numero dei gruppi aggiunti cresce finché l’attività è minore di quella ordinaria, diminuisce quando è maggiore, e rimane fermo quando le due sono uguali.

```figura nome=batterio
L’attività dei recettori di un batterio e il numero dei gruppi metilici, quando il nutrimento aumenta al quinto minuto. I tempi sono quelli del modello.
```

```banco nome=batterio titolo="Un ritorno esatto" vista=time
// L’attività dei recettori di un batterio quando il nutrimento aumenta e rimane alto.

// Di quanto il nuovo nutrimento riduce l’attività.
param "aumento del nutrimento" L = 0.8 in 0..2;
// Quanto in fretta l’enzima che toglie i gruppi agisce sui recettori attivi.
param "rapidità dell’enzima che li toglie" b = 0.4 in 0.1..1;
// Quanto in fretta l’altro enzima li aggiunge, qualunque sia l’attività.
param "rapidità dell’enzima che li aggiunge" r = 0.4 in 0.1..1;
// I gruppi aggiunti ai recettori, dal valore per cui l’attività è in equilibrio.
state m = r / b;
// L’attività aumenta con i gruppi e diminuisce con il nutrimento, che cresce al quinto minuto.
let a = m - L * (t >= 5);
// I gruppi aggiunti meno quelli tolti.
m' = r - b * a;
// Mezz’ora.
run 30;
// L’attività alla fine, che non dipende dal nutrimento.
show "attività finale" a;
// I gruppi aggiunti, che invece ne dipendono.
show "gruppi aggiunti" m;
```

L’attività finale è sempre il rapporto fra le due rapidità, e lo spostamento del primo cursore non la modifica. La precisione del ritorno proviene dalla struttura dell’anello. I numeri ne stabiliscono soltanto la durata e il valore.

Lo stesso schema governa molti servizi in rete. Un programma distribuito viene eseguito in più copie, e un gestore ne decide il numero in modo che ciascuna lavori, per esempio, a metà della propria capacità. Quello del sistema Kubernetes compie il conto ogni quindici secondi. Moltiplica il numero attuale delle copie per il rapporto fra il carico misurato e quello desiderato, e arrotonda per eccesso. Poiché parte dal numero attuale, il gestore conserva il risultato di tutte le correzioni precedenti, come la seconda ruota. Ne eredita anche il difetto. Una copia nuova impiega qualche tempo ad avviarsi, e nel frattempo il carico appare ancora eccessivo. I progettisti vi hanno posto rimedio con una tolleranza del dieci per cento, entro la quale il gestore non interviene, e con un’attesa di cinque minuti prima di ridurre le copie.

## Un lago senza guardiano {#lago}

Vi sono regolatori ancora più poveri. In un lago entra un fiume, e l’acqua ne esce da un varco nella riva. Dopo le piogge il fiume si ingrossa, il livello sale, e l’acqua che passa dal varco è più alta e più veloce. Durante la siccità accade l’opposto. Il livello cambia molto meno del fiume, benché nessuno abbia costruito nulla. James Lovelock, che il lettore incontrerà fra poco, lo portava a esempio di una costanza che non richiede né scopo né progetto.

```banco nome=lago titolo="Un varco nella riva" vista=time
// Il livello di un lago quando il fiume che lo riempie cambia all’improvviso.

// Quante volte il fiume è più ricco di prima, dal decimo giorno.
param "portata del fiume" q = 5 in 0.2..10;
// Quanto l’uscita cresce con il livello: 1,5 per un varco largo e piano, 2,5 per uno che si allarga verso l’alto.
param "forma del varco" n = 1.5 in 1..4;
// Il livello, uno è quello ordinario.
state h = 1;
// Ciò che entra meno ciò che esce.
h' = (1 + (q - 1) * (t >= 10) - h ^ n) / 5;
// Due mesi.
run 60;
// Il livello dopo due mesi.
show "livello finale" h;
// Il livello al quale entrata e uscita sono uguali.
show "livello di equilibrio" q ^ (1 / n);
```

Con un varco largo e piano un fiume raddoppiato alza il livello del 59%. Se il varco si allarga verso l’alto lo alza del 32%. Un fiume dieci volte più ricco porta il lago a 4,6 volte il livello ordinario nel primo caso, e a 2,5 nel secondo. Il lago possiede la prima ruota e non la seconda, e lo scarto rimane.

```calcolo titolo="Quanto resiste un lago"
Siano $h$ il livello e $Q$ l’acqua che entra, in rapporto ai valori ordinari. L’acqua esce come $h^n$, e l’equilibrio si trova in $h^* = Q^{1/n}$. Una piccola variazione del fiume si ritrova nel livello divisa per $n$,

$$\frac{\delta h}{h} = \frac{1}{n} \, \frac{\delta Q}{Q}$$

L’esponente ha il posto della forza $K$ nella prima ruota. Quanto più ripida è la risposta dell’uscita, tanto meno il livello si muove.
```

Un isolotto può fare lo stesso con i propri abitanti. Robert MacArthur ed Edward Wilson proposero negli anni Sessanta di considerare il numero delle sue specie come il livello di un lago. Le specie nuove entrano dal mare, e ne arrivano sempre meno quanto più l’isolotto è popolato. Quelle presenti possono scomparire, e ne scompaiono di più quando sono molte.

```figura nome=isolotti
Le specie di un isolotto. Il numero si ferma dove quelle che arrivano pareggiano quelle che scompaiono. I valori sono quelli del modello.
```

Daniel Simberloff e Wilson ne fecero una prova nelle lagune della Florida. Contarono gli insetti e i ragni di alcuni isolotti di mangrovie, li chiusero sotto un telone e li svuotarono con un insetticida. Dopo un anno il numero delle specie era di nuovo vicino a quello di prima, tranne che sull’isolotto più lontano dalla costa. Le specie erano in buona parte altre.

L’ecologia ha ricavato da casi simili una distinzione che servirà fino all’ultimo capitolo. Un gelo può *determinare* quanti animali vivano in un luogo. A *regolarne* il numero è soltanto ciò che agisce con più forza quando sono molti e con meno quando sono pochi. Chi mostri che gli esseri viventi influiscono sull’aria ha mostrato la prima cosa, e per la seconda gli occorre un’altra prova.

## Una gabbia di mosche {#mosche}

Anche gli esseri viventi vanno a caccia, nel senso degli ingegneri. Negli anni Cinquanta l’entomologo Alexander Nicholson allevava in Australia la mosca che infesta le pecore. Agli adulti dava tutto il cibo che volevano, alle larve cinquanta grammi al giorno. Le mosche diventavano migliaia e deponevano una quantità enorme di uova. Le larve si contendevano il cibo e morivano quasi tutte. Un paio di settimane più tardi gli adulti invecchiavano senza che nessuno li sostituisse. Rimasti in pochi deponevano poche uova, le larve avevano di che nutrirsi, e la gabbia si riempiva di nuovo.

```banco nome=mosche titolo="Due modi di essere troppi" vista=time
// Le mosche di una gabbia, in migliaia, quando il cibo manca alle larve e quando manca anche agli adulti.

// Quanto il cibo degli adulti scarseggia al crescere del loro numero: zero se ne hanno sempre a volontà.
param "scarsità del cibo degli adulti" m = 0 in 0..1;
// Le mosche adulte.
state A = 1;
// Quattro età fra l’uovo e l’adulto, che insieme durano quattordici giorni.
state a = 0;
// La seconda età.
state b = 0;
// La terza.
state c = 0;
// La quarta, dalla quale escono gli adulti.
state d = 0;
// Le uova di un giorno: sedici per mosca, di meno se gli adulti mangiano poco.
let U = 16 * A / (1 + m * A);
// Le larve che trovano cibo: con troppe uova non ne resta quasi nessuna.
a' = (U * exp(-U / 8) - a) * 4 / 14;
// Ogni età riceve dalla precedente.
b' = (a - b) * 4 / 14;
// E passa alla seguente.
c' = (b - c) * 4 / 14;
// Fino all’ultima.
d' = (c - d) * 4 / 14;
// Gli adulti nuovi, meno quelli che muoiono, quindici su cento al giorno.
A' = d - 0.15 * A;
// Più di un anno.
run 400;
// Le mosche alla fine.
show "migliaia di mosche" A;
```

Nel banco le mosche oscillano fra 1,5 e 4 migliaia, con un picco ogni cinque settimane, mentre fuori dalla gabbia nulla cambia. La correzione ha il segno giusto, e arriva quando gli adulti che l’hanno provocata sono già morti. Nicholson rese scarso anche il cibo degli adulti. Chi mangia poco depone subito meno uova, e la correzione precede le larve. Le oscillazioni cessarono. Il cursore fa lo stesso, e a 0,5 il numero si ferma.

```avanzato titolo="Quanto ritardo si può sopportare"
Una popolazione cresca al ritmo $r$, e risenta del proprio numero con un ritardo $\tau$. Vicino all’equilibrio lo scarto $n$ segue

$$n'(t) = -r \, n(t - \tau)$$

Cercando soluzioni $e^{\lambda t}$ si ottiene $\lambda = -r e^{-\lambda \tau}$. L’equazione ha soluzioni reali soltanto se $r \tau \leq 1/e \approx 0{,}37$, e in tal caso il numero raggiunge l’equilibrio senza oltrepassarlo. Con $\lambda = i \omega$ si trova il confine fra le oscillazioni che si spengono e quelle che crescono, $\omega = r$ e $\omega \tau = \pi / 2$. Il ritardo è tollerato finché $r \tau < 1{,}57$. Una popolazione che risponda in fretta sopporta soltanto ritardi brevi, e la condizione ricorda quella di Maxwell.
```

## Tre regolatori {#paragone}

| Aspetto | La velocità di Themis | Il gestore delle copie | Il batterio |
| --- | --- | --- | --- |
| Che cosa si misura | L’altezza delle sfere | Il carico medio delle copie | L’attività dei recettori |
| Che cosa si corregge | L’apertura della valvola | Il numero delle copie | I gruppi aggiunti ai recettori |
| Dove si conserva la somma degli scarti | Nella posizione della seconda ruota | Nel numero attuale delle copie | Nel numero dei gruppi |
| Che cosa produce le oscillazioni | Il ritardo del vapore e della macchina | Il tempo di avvio di una copia | Il ritardo fra attività e modifica dei recettori |
| Chi ha scelto il valore da mantenere | Il costruttore della macchina | Chi amministra il servizio | Nessuno, il valore è il rapporto fra due rapidità |

L’ultima riga contiene la differenza più importante. Le sfere hanno un peso che qualcuno ha scelto perché l’equilibrio cadesse a sedici giri. Il gestore riceve un numero scritto in un file. Il batterio possiede un valore di equilibrio e nessuna traccia di una scelta. La selezione naturale può avere favorito le cellule nelle quali quel rapporto era adatto, e il rapporto si è conservato insieme ai geni delle due proteine.

Per la biosfera ne deriva una cautela. Una grandezza che ritorna al proprio valore dopo un disturbo rivela un anello di segno negativo. Non rivela uno scopo, e neppure indica se il valore sia stato scelto, selezionato o determinato dalla sola composizione del sistema. Chi trovasse nella storia della Terra una temperatura che ritorna avrebbe trovato una retroazione, e dovrebbe ancora stabilire di quale origine.

## Dall’isola alla Terra {#terra}

Ogni capitolo di Ars Cybernetica porta sul pianeta il risultato appena ricavato. La ragione è un’ipotesi del 1972. Il chimico James Lovelock sostenne che la Terra e i suoi abitanti formino un solo sistema, capace di mantenere condizioni adatte alla vita, e gli diede il nome di Gaia, la dea greca della Terra. L’ipotesi è stata difesa e respinta con uguale energia. Per giudicarla occorre sapere che cosa può fare un regolatore, e a questo servono i primi dieci capitoli.

```figura nome=isola_1
Il primo anello dell’isola, la macchina, e ciò che vi corrisponde sulla Terra.
```

Un regolatore come quello di Watt la Terra lo possiede con certezza, e la vita non vi ha parte. Un corpo più caldo emette più calore. Per ogni grado di riscaldamento il pianeta rimanda verso lo spazio circa 3,3 watt in più per ogni metro quadrato. È la forza $K$ di questo regolatore. Un raddoppio dell’anidride carbonica trattiene circa quattro watt per metro quadrato, che fanno le veci del vento. Lo scarto che rimane sarebbe di $4/3{,}3 \approx 1{,}2$ gradi. Altri anelli, dei quali tratterà la terza parte, lo portano a circa tre.

La Terra ha dunque una prima ruota. Se ne abbia anche una seconda, che sommi gli scarti nel tempo e li annulli, è una domanda da un miliardo di anni, e vi risponderanno le pietre del capitolo 13.

## I tubi della prima serra {#tubi}

Ilex fu soddisfatto. La velocità si manteneva da sé perché qualcuno, in un’officina del continente, aveva calcolato il peso di due sfere, la rapidità di una ruota e la posizione di un fermo. Annotò nel registro che la macchina era governata da un progetto, e che il progettista non aveva mai messo piede sull’isola.

Alnus non condivideva la sua tranquillità. La prima serra, chiamata Hedera per l’edera che ne copriva i vetri, aveva quattro vasche collegate da tubi, e ciascuna versava acqua alle altre secondo il proprio livello. I collegamenti erano stati rifatti in fretta, la notte prima dello sbarco di Ilex, da un operaio che non possedeva alcuno schema. Alcuni erano probabilmente invertiti. In un anello invertito ogni scarto si aggiunge al precedente, e una vasca avrebbe dovuto traboccare entro poche ore.

Erano passati cinque giorni, e nessuna vasca aveva traboccato. Alnus aveva trovato, sotto ciascuna, una cassetta con venticinque contatti e una lancetta che ogni tanto scattava da sola. Ilex volle sapere come un apparecchio potesse correggere un guasto del quale nessuno, neppure chi lo aveva costruito, conosceva la natura.

## Esercizi {#esercizi}

### Esercizio: Un laminatoio {#laminatoio}

Una macchina a vapore gira a trenta giri al minuto. Quando il laminatoio entra in funzione, con la valvola ferma, i giri scendono a ventiquattro. Si calcoli il guadagno che un regolatore senza seconda ruota deve avere perché lo scarto non superi mezzo giro. Si calcoli poi a quale velocità girerebbe la macchina con un guadagno doppio, e quanto vale lo scarto se il laminatoio viene sostituito da uno che toglie dodici giri.

```suggerimento
Lo scarto che rimane è quello iniziale diviso per $1 + G$, dove $G$ è il guadagno dell’anello.
```

```suggerimento
Senza regolatore lo scarto è di sei giri. Occorre $6 / (1 + G) \leq 1/2$.
```

```risposta
Si ha $1 + G \geq 12$, e il guadagno deve essere almeno 11. Con $G = 22$ lo scarto è $6 / 23 \approx 0{,}26$ giri, e la macchina gira a circa 29,74. Un laminatoio che toglie dodici giri raddoppia lo scarto. Con $G = 11$ esso sale a un giro, il doppio di quanto si era ammesso, perché un regolatore di questo tipo riduce ogni disturbo nella stessa proporzione e ne lascia passare di più quando è maggiore.
```

### Esercizio: Una macchina più pesante {#macchina_pesante}

Una macchina segue il vapore con otto minuti di ritardo, e la sua valvola segue il regolatore con quattro. Ogni parte di vapore vale 0,2 giri, e la prima ruota ha forza 20. Si trovi la massima rapidità della seconda ruota per la quale la velocità si stabilizza. Si ripeta il calcolo con una valvola due volte più pronta, e si dica quale delle due modifiche sarebbe più efficace, una valvola più pronta o una prima ruota di forza doppia.

```suggerimento
Con ritardi $T$ e $\tau$ l’equazione è $T \tau \lambda^3 + (T + \tau) \lambda^2 + (1 + g K) \lambda + g q = 0$.
```

```suggerimento
La condizione diventa $(T + \tau)(1 + g K) > T \tau \, g \, q$.
```

```risposta
Con $T = 8$, $\tau = 4$ e $g K = 4$ si ha $12 \cdot 5 > 6{,}4 \, q$, e quindi $q < 9{,}4$ circa. Con $\tau = 2$ la condizione è $10 \cdot 5 > 3{,}2 \, q$, e il limite sale a 15,6. Raddoppiando la forza della prima ruota, con $\tau = 4$, si ha $12 \cdot 9 > 6{,}4 \, q$, e il limite è 16,9. La seconda modifica consente una rapidità un poco maggiore. Ridurre il ritardo della valvola rende inoltre più brevi le oscillazioni, e conviene quando entrambe sono possibili.
```

### Esercizio: Una ruota staccata {#ruota_staccata}

La seconda ruota di questo regolatore gira, e nessuno l’ha collegata alla valvola. Si corregga il programma in modo che la macchina ritorni a sedici giri. Il resto deve rimanere invariato.

```inizio
// Un regolatore la cui seconda ruota gira a vuoto.

// La velocità della macchina.
state v = 16;
// Il vapore.
state s = 100;
// La posizione della seconda ruota.
state w = 0;
// Un vento da tre giri si leva al decimo minuto.
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
// Questa riga va corretta: la valvola ignora la seconda ruota.
s' = (100 + 25 * (16 - v) - s) / 2;
// La seconda ruota somma gli scarti.
w' = 4 * (16 - v);
// Cento minuti.
run 100;
// La velocità alla fine.
show "velocità finale" v;
```

```soluzione confronta=andamento
// Un regolatore che somma gli scarti passati e se ne serve.

// La velocità della macchina.
state v = 16;
// Il vapore.
state s = 100;
// La posizione della seconda ruota.
state w = 0;
// Un vento da tre giri si leva al decimo minuto.
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
// La valvola riceve la somma delle due richieste.
s' = (100 + 25 * (16 - v) + w - s) / 2;
// La seconda ruota somma gli scarti.
w' = 4 * (16 - v);
// Cento minuti.
run 100;
// La velocità alla fine.
show "velocità finale" v;
```

```suggerimento
La valvola deve ricevere, oltre alle cento parti ordinarie e alla richiesta della prima ruota, anche `w`.
```

```sbagliata
state v = 16;
state s = 100;
state w = 0;
v' = (0.16 * s - v - 3 * (t >= 10)) / 5;
s' = (100 + 200 * (16 - v) - s) / 2;
w' = 4 * (16 - v);
run 100;
show "velocità finale" v;
```

### Esercizio: Un collegamento invertito {#invertito}

Un operaio ha montato il regolatore al contrario. Quando la macchina rallenta la valvola si chiude. Si corregga il segno del collegamento. Il resto deve rimanere invariato.

```inizio
// Un regolatore montato al contrario.

// La velocità della macchina.
state v = 16;
// Il vapore.
state s = 100;
// Un vento da un decimo di giro si leva al decimo minuto.
v' = (0.16 * s - v - 0.1 * (t >= 10)) / 5;
// Questa riga va corretta: il vapore diminuisce quando la macchina rallenta.
s' = (100 - 25 * (16 - v) - s) / 2;
// Mezz’ora.
run 30;
// La velocità alla fine.
show "velocità finale" v;
```

```soluzione confronta=andamento
// Un regolatore che si oppone a ogni variazione.

// La velocità della macchina.
state v = 16;
// Il vapore.
state s = 100;
// Un vento da un decimo di giro si leva al decimo minuto.
v' = (0.16 * s - v - 0.1 * (t >= 10)) / 5;
// Il vapore aumenta quando la macchina rallenta.
s' = (100 + 25 * (16 - v) - s) / 2;
// Mezz’ora.
run 30;
// La velocità alla fine.
show "velocità finale" v;
```

```suggerimento
Nella vista «Anello» il giro completo deve avere segno negativo.
```

```sbagliata
state v = 16;
state s = 100;
v' = (0.16 * s - v - 0.1 * (t >= 10)) / 5;
s' = (100 - s) / 2;
run 30;
show "velocità finale" v;
```

## Per approfondire {#letture}

- J. C. Maxwell, *On Governors*, «Proceedings of the Royal Society of London» 16 (1868), pp. 270-283. La distinzione fra moderatori e regolatori si trova nelle prime pagine.
- S. Bennett, *A Brief History of Automatic Control*, «IEEE Control Systems Magazine» 16 (1996), n. 3, pp. 17-25. La lettera di Boulton e il primo regolatore.
- C. C. Bissell, *A History of Automatic Control*, in *Springer Handbook of Automation*, Springer, Berlino 2009. Airy, Routh, Hurwitz, Minorsky.
- N. Minorsky, *Directional Stability of Automatically Steered Bodies*, «Journal of the American Society for Naval Engineers» 34 (1922), pp. 280-309.
- N. Wiener, *Cybernetics, or Control and Communication in the Animal and the Machine*, Wiley, New York 1948.
- T.-M. Yi, Y. Huang, M. I. Simon, J. Doyle, *Robust Perfect Adaptation in Bacterial Chemotaxis through Integral Feedback Control*, «Proceedings of the National Academy of Sciences» 97 (2000), pp. 4649-4653.
- *Horizontal Pod Autoscaling*, documentazione di Kubernetes, <https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/>.
- *Climate Change 2021. The Physical Science Basis*, contributo del Gruppo di lavoro I al sesto rapporto dell’IPCC, Cambridge University Press, Cambridge 2021, capitolo 7. Le retroazioni del clima.
- J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, nuova edizione 2000, capitolo 4. Il lago e altri regolatori senza progetto.
- R. H. MacArthur, E. O. Wilson, *The Theory of Island Biogeography*, Princeton University Press, Princeton 1967; D. S. Simberloff, E. O. Wilson, *Experimental Zoogeography of Islands. The Colonization of Empty Islands*, «Ecology» 50 (1969), pp. 278-296.
- A. J. Nicholson, *An Outline of the Dynamics of Animal Populations*, «Australian Journal of Zoology» 2 (1954), pp. 9-65; W. S. C. Gurney, S. P. Blythe, R. M. Nisbet, *Nicholson’s Blowflies Revisited*, «Nature» 287 (1980), pp. 17-21.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, capitoli 9, 10 e 17. Determinare e regolare, alle pp. 212-213.
