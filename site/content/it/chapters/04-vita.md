---
sottotitolo: Cronache di Themis · Il selciato
apertura: Sotto il Tifone la lava si è divisa in colonne di basalto a sei lati. A ogni ritorno dell’onda gli apprendisti vi posavano alcuni sassi bianchi e ne toglievano altri, e nessun sasso passava da una colonna alla vicina. Il provveditore Ilex vide ugualmente una figura attraversare il selciato.
copertina: selciato
---

## Un solitario senza giocatore {#rubrica}

Il giocatore sceglie soltanto la posizione di partenza, poi guarda. Era questo il solitario che i lettori di *Scientific American* trovarono nell’ottobre del 1970 nella rubrica di Martin Gardner, e lo aveva inventato John Horton Conway, che insegnava matematica a Cambridge. Si dispongono alcune pedine su una scacchiera molto grande, poi si applica una regola, sempre la stessa, che stabilisce quali togliere e dove aggiungerne. Ogni disposizione è determinata per intero dalla precedente. A chi gioca rimane il compito di eseguire e di guardare.

Conway lo chiamò *Life*, perché l’apparire e lo scomparire delle pedine gli ricordava una popolazione. La regola considera le otto caselle che ne circondano una, di lato e di spigolo. Una casella occupata resta tale se ha due o tre vicini occupati, e negli altri casi si svuota, per isolamento oppure per affollamento; una casella vuota si riempie quando i vicini occupati sono esattamente tre. Tutte le caselle cambiano nello stesso istante, e ogni cambiamento si chiama generazione.

```figura nome=conto
La regola di Conway su quattro caselle, prima e dopo una generazione.
```

Conway era arrivato a quei numeri dopo molti tentativi. Cercava un gioco del quale fosse difficile prevedere l’esito, e si era dato tre condizioni. Per nessuna figura doveva essere facile dimostrare che le pedine sarebbero cresciute senza limite. Alcune dovevano dare l’impressione di farlo. Altre, molto semplici, dovevano trasformarsi a lungo prima di fermarsi o di sparire.

Le condizioni sono più severe di quanto sembri. Si riempia a caso un reticolo di cento righe e si cambi di un’unità uno dei tre numeri della regola. In cinque casi su sei tutto si ferma entro cinquanta generazioni; nel sesto, quello in cui una casella si riempie accanto a due vicini, un disordine uniforme occupa indefinitamente il 35 per cento delle caselle. Con i numeri di Conway occorrono spesso più di mille generazioni.

```banco nome=partita titolo="Un reticolo riempito a caso" vista=garden
// Una partita su sessantaquattro righe; il reticolo si richiude su sé stesso.

// La parte delle caselle occupate all’inizio.
param "caselle occupate all’inizio" p = 0.4 in 0..1;
// Per quante generazioni si segue la partita.
param "generazioni" g = 2000 in 10..2500;
// Il corso della partita, senza alcun disturbo.
let V = life(64, p, g, 0);
// La regola toglie molto già alla prima mossa.
show "caselle occupate dopo una generazione" alive(V, 1);
// Ciò che resta quando la partita si è calmata.
show "caselle occupate alla fine" alive(V, g);
// Zero se la figura non ha ancora cominciato a ripetersi.
show "generazione da cui la figura si ripete" quiet(V);
```

Nelle prime decine di generazioni la maggior parte del reticolo si svuota. Restano alcune zone in agitazione, che si spostano e si urtano, e dietro di esse piccole figure immobili o pulsanti. Prima o poi l’agitazione cessa, e in metà delle partite ciò avviene entro novecento generazioni circa. Chi confronti due campioni troverà figure disposte in modo diverso, e della stessa specie.

## Sassi bianchi {#selciato}

Gli apprendisti che finivano il turno delle lampade non andavano a dormire. Scendevano alla riva orientale, dove una colata del Tifone si era contratta nel raffreddarsi, e le fratture l’avevano divisa in colonne regolari, quasi tutte a sei lati. Ciascuno ne sorvegliava una decina e aveva le tasche piene di sassi bianchi. Alla campana avevano rinunciato. Si regolavano sull’onda.

A ogni ritorno dell’acqua ciascuno guardava le sei colonne intorno a una delle proprie, e contava quelle che portavano un sasso. Su una colonna vuota ne posava uno se erano due; su una colonna occupata lo lasciava se erano tre oppure cinque, e altrimenti lo toglieva. Poi tutti agivano insieme, come sui sentieri, e aspettavano l’onda seguente.

Conway aveva provato gli esagoni prima di scegliere i quadrati. Una regola soddisfacente per le celle a sei lati fu descritta nel 2005 da Carter Bays, ed è quella degli apprendisti. Bays chiedeva due cose, che una partita cominciata a caso finisse per calmarsi e che almeno una figura fosse capace di spostarsi.

```figura nome=esagoni
Quattro figure sugli esagoni, con la regola di Bays. Ogni passo è una generazione, cioè un’onda.
```

Ilex si sedette su una roccia. Dieci sassi erano disposti in una specie di rete, vicino all’acqua. Dopo cinque onde la stessa figura si trovava una colonna più in là, e dopo cinquanta aveva percorso dieci colonne verso il vulcano. Chi la stava trasportando? Lo domandò a uno degli apprendisti. Il ragazzo rispose che i suoi sassi non avevano mai lasciato le sue colonne, e che di figure non sapeva nulla.

```banco nome=selciato titolo="Il selciato" vista=garden
// Le colonne di basalto, riempite di sassi a caso, con la regola degli apprendisti.

// La parte delle colonne che portano un sasso all’inizio.
param "colonne occupate all’inizio" p = 0.4 in 0..1;
// Per quante onde si segue il selciato.
param "onde" g = 300 in 10..1000;
// Il corso del selciato, senza alcun disturbo.
let V = hexlife(60, p, g, 0);
// Ciò che resta dopo la prima onda.
show "colonne occupate dopo un’onda" alive(V, 1);
// Ciò che resta alla fine.
show "colonne occupate alla fine" alive(V, g);
// Zero se la figura non ha ancora cominciato a ripetersi.
show "onda da cui la figura si ripete" quiet(V);
```

Il selciato si calma molto prima del reticolo di Conway, di solito entro un centinaio di onde. Tre quarti delle figure che rimangono sono coppie, cioè due sassi vicini che a ogni onda si dispongono di traverso. Lo scrivano Cyperus, al quale piacevano gli elenchi, osservò che mancavano le figure immobili, e si propose di cercarne una provandole tutte, prima quelle di tre sassi, poi quelle di quattro e di cinque.

Il meccanico Alnus gli risparmiò il lavoro. Si tratti di tre sassi o di un milione, disse, la prova è la stessa.

```figura nome=fermo
La dimostrazione che sul selciato nessuna figura può restare immobile. Le colonne vuote non sono colorate.
```

```calcolo titolo="L’assenza di figure immobili"
Si provi con due sassi vicini. Ciascuno ha un solo compagno e se ne va, mentre le due colonne vuote che li toccano entrambi ne ricevono uno: la coppia si è disposta di traverso. Si provi con tre sassi raccolti in un triangolo. Ciascuno ha due compagni, se ne vanno tutti e tre, e altri tre compaiono più all’esterno. Cyperus avrebbe potuto riempire il proprio registro di prove fallite, e nessuna gli avrebbe detto che cosa accada con i sassi che non aveva ancora posato. Occorre un luogo che ogni figura possieda, qualunque ne sia la grandezza.

Il luogo esiste. Si supponga che una figura di un numero finito di sassi non cambi, e nella sua riga più alta si consideri il sasso più a sinistra. Le due colonne sopra di esso e quella alla sua sinistra sono vuote. Gli restano tre soli vicini possibili, uno a destra e due in basso.

Per restare gli occorrono tre vicini occupati, oppure cinque. Poiché ne può avere al più tre, li ha tutti e tre, e in particolare ha un compagno alla sua destra.

Sopra i due sassi si trova una colonna vuota che li tocca entrambi. Dei suoi altri vicini due stanno sulla sua stessa riga e due su quella superiore, e queste righe non contengono sassi. I vicini occupati sono esattamente due, e all’onda seguente la colonna riceve un sasso. La figura è cambiata, contro l’ipotesi.

Il ragionamento non ha mai chiesto quanti fossero i sassi. Ha chiesto soltanto che fossero in numero finito, perché una figura senza fine potrebbe non avere una riga più alta.
```

Sui quadrati l’argomento fallisce, e un blocco di quattro caselle basta a smentirlo. Sul selciato una figura può durare soltanto cambiando. È il primo fatto notevole di questi giochi: con una regola di due righe si possono dimostrare proprietà che valgono per infinite figure, e nessuna di esse era scritta nella regola.

## Una forma che cammina {#aliante}

Sui quadrati la figura di dieci sassi ha un parente più piccolo, che occupa cinque caselle e si chiama aliante. Dopo quattro generazioni si ritrova identico, una casella più in basso e una più a destra. Lo si incontra di continuo, perché nasce facilmente dai resti di altre figure.

```figura nome=fauna
Quattro figure del gioco di Conway. La prima è ferma, la seconda e la terza si ripetono, la quarta si ripete altrove.
```

Posidonia, la pilota del porto, non trovò nulla di strano in tutto questo. Conduceva ogni giorno navi su un’acqua che saliva e scendeva quasi nello stesso luogo, mentre l’onda passava. Un’onda, disse, è un modo di muoversi che l’acqua riceve e consegna. Allo stesso modo l’aliante è un modo di disporsi che le caselle ricevono e consegnano: dopo ventiquattro generazioni nessuna di quelle di partenza ne fa più parte, e chi lo ha seguito con gli occhi non esita a chiamarlo lo stesso.

```calcolo titolo="La velocità massima di una figura"
Si preparino due reticoli identici, e si cambi nel secondo una sola casella. Alla generazione seguente possono differire quella casella e le otto che la toccano, perché tutte le altre hanno guardato gli stessi vicini. Dopo dieci generazioni le differenze sono ancora chiuse in un quadrato di 21 caselle per lato, e chi osservasse una casella più lontana non saprebbe che qualcosa è accaduto.

Lo stato di una casella dipende da quelle che la toccano, e una novità non può avanzare di più di una casella per generazione. I giocatori indicano questa velocità con $c$, la lettera che i fisici riservano alla luce. In entrambi i casi è un limite per qualunque messaggio, ed è lo stesso per tutti. Nel mondo dei fisici è stato necessario misurarlo. Qui lo si legge nella regola.

Una figura che si sposta è anch’essa una novità che avanza, e quindi non può superare $c$. L’aliante ne resta molto al di sotto: progredisce di una casella in diagonale ogni quattro generazioni, e la sua velocità è $c/4$. La figura di dieci sassi avanza di una colonna ogni cinque onde, e si ha $c/5$.
```

Anche un organismo è fatto in questo modo. Quasi tutte le molecole di un uomo vengono sostituite nel corso della sua vita, mentre la disposizione prosegue. Humberto Maturana e Francisco Varela proposero negli anni Settanta di farne la definizione del vivente: un organismo è una rete di processi che producono i componenti dai quali la rete stessa è formata, e che la separano dall’ambiente. Nel 2004 Randall Beer scelse l’aliante per mettere alla prova la definizione su un caso nel quale nulla resta nascosto. Ogni casella dell’aliante si riempie perché le altre sono disposte in quel modo, e l’effetto complessivo è un aliante.

La somiglianza ha un confine, che si può misurare. Si prenda un aliante e si inverta una sola casella, fra le cinque che occupa e le diciassette che lo toccano. Si seguano poi le centoventi generazioni successive.

```figura nome=ferita
Un aliante disturbato in ciascuna delle ventidue caselle che occupa o che lo toccano, una alla volta.
```

In nove casi su ventidue non resta nulla. Negli altri tredici restano figure diverse, e in tre di essi il disordine si allarga, e ne escono alianti nuovi diretti altrove. In nessuno il primo riprende il cammino. L’omeostato del capitolo 2 si comporta in modo opposto: gli si taglia un filo, e un relè cerca un altro collegamento finché gli aghi rientrano nei limiti. L’omeostato possiede una misura del proprio stato e qualcosa che agisce quando la misura è sbagliata. L’aliante conserva la propria forma finché nessuno la tocca. Durare e regolarsi sono due capacità distinte, e un organismo le possiede entrambe.

## Un numero che ritorna {#ceneri}

Cyperus contava i sassi. Aveva ordinato agli apprendisti di cominciare ogni volta in modo diverso, con pochi sassi, con molti, con quasi tutte le colonne occupate, e alla fine di ogni prova ne trovava pressappoco lo stesso numero, meno di due ogni cento colonne. I giocatori di Conway chiamano ceneri ciò che resta quando una partita si è calmata. Anche per i quadrati la quantità delle ceneri è quasi costante.

```figura nome=ceneri
La parte dei posti occupati quando il reticolo si è calmato, secondo quella iniziale. Medie di dodici reticoli di 128 righe per i quadrati, di venti reticoli di 100 righe per gli esagoni.
```

Sui quadrati restano occupate circa tre caselle su cento, purché all’inizio lo sia una quota compresa fra il 15 e il 70 per cento. Sugli esagoni ne restano 1,8, e l’intervallo si estende fino al 90 per cento. Le partite che cominciano entro questi limiti hanno dimenticato il proprio inizio.

Si può tentare di prevedere il numero con lo stesso calcolo di Derrida che nel capitolo precedente descriveva la diffusione di un errore fra le lampade. Si suppone che i vicini di ogni casella siano occupati a caso.

```calcolo titolo="Il valore atteso dal caso"
Si riempia un grande reticolo estraendo a sorte due caselle su cinque. Una casella ha otto vicine, e la probabilità che ne siano occupate esattamente tre è 0,279, che ne siano occupate due è 0,209. Alla generazione seguente nascono le vuote che hanno tre vicine occupate, $0{,}6 \cdot 0{,}279 = 0{,}167$, e restano le occupate che ne hanno due o tre, $0{,}4 \cdot 0{,}488 = 0{,}195$. La somma è 0,362. Il banco, dopo una generazione, dà lo stesso valore.

Con le lettere, sia $p$ la quota delle caselle occupate. Se le otto vicine sono indipendenti, la probabilità che ne siano occupate esattamente $k$ è $\binom{8}{k} p^k (1-p)^{8-k}$, e sommando i tre casi

$$p' = 28 \, p^3 (1-p)^5 (3-p)$$

La quota non cambia più quando $28 \, p^2 (1-p)^5 (3-p) = 1$. Le soluzioni comprese fra zero e uno sono due, e hanno un carattere diverso. Da 0,192 il minimo scarto allontana: partendo da 0,15 la quota diminuisce fino a scomparire, partendo da 0,25 aumenta. Verso la seconda, 0,370, tutto converge.

Il conto è esatto per la prima generazione. Per la seconda suppone che le caselle siano state mescolate di nuovo, come le carte fra una mano e l’altra, e sul reticolo nessuno le mescola. Ogni casella ha lasciato una traccia nelle proprie vicine, e le ritrova accanto a sé.
```

```figura nome=incontri
La quota occupata alla generazione seguente, secondo quella attuale, se i vicini fossero indipendenti. Dove la curva incontra la diagonale la quota non cambia.
```

Il calcolo è esatto per la prima generazione e poi sbaglia di dodici volte. Prevede il 37 per cento, e se ne osserva il 3. Sui sentieri la medesima ipotesi conduceva al risultato giusto, perché le lampade osservate da due apprendisti non avevano quasi mai rapporti fra loro; qui i vicini di una casella sono vicini l’uno dell’altro, e dopo una mossa il loro stato non è più indipendente. Se a ogni generazione le caselle venissero rimescolate, il reticolo si manterrebbe davvero al 37 per cento. La differenza fra i due numeri è opera della disposizione.

Ilex volle vedere che cosa facesse un disturbo. Quando il selciato si fu calmato fece invertire due colonne ogni cento, scelte a caso, posando un sasso dove mancava e togliendolo dove c’era.

```banco nome=colpo titolo="Una perturbazione a metà della partita" vista=garden
// Una partita già calma viene disturbata, e poi lasciata a sé stessa.

// La parte delle caselle invertite in un solo istante.
param "caselle invertite" w = 0.02 in 0..0.2;
// Millecinquecento generazioni prima del colpo, altrettante dopo.
let V = life(64, 0.4, 3000, w);
// La quota poco prima del colpo.
show "caselle occupate prima" alive(V, 1499);
// La quota nell’istante del colpo.
show "caselle occupate subito dopo" alive(V, 1500);
// La quota alla fine.
show "caselle occupate alla fine" alive(V, 3000);
// Quante delle caselle occupate prima lo sono ancora alla fine.
show "caselle rimaste al loro posto" same(V);
```

```figura nome=colpo
Un reticolo di ottanta righe, disturbato dopo millecinquecento generazioni.
```

Sui quadrati la quota ritorna al valore di partenza, e in media tre quarti delle caselle occupate prima del colpo non lo sono più alla fine. Sul selciato, dove le figure sono piccole e lontane, il numero ritorna ugualmente e quasi due terzi dei sassi restano al loro posto. Un osservatore al quale giungesse soltanto il conto di Cyperus vedrebbe un disturbo e una correzione. Riferirebbe che l’isola possiede un regolatore dei sassi, e ne cercherebbe la sede.

La sede non esiste. Nessuna casella conosce la quota, e nessuna agisce per correggerla. Il numero è una proprietà tipica della regola, come la quantità delle lampade ferme lo era delle reti con due collegamenti, e ritorna perché ogni zona sconvolta si consuma producendo le stesse ceneri di tutte le altre. Un segno permette di riconoscere la differenza. Se si cambia la regola cambia anche il numero, e nulla si oppone al cambiamento, mentre la macchina del capitolo 1 mantiene la velocità quando il vento secco le fa trovare condizioni nuove.

```avanzato titolo="Figure senza passato"
Un reticolo vuoto resta vuoto. Uno con una sola casella occupata, alla generazione seguente, è vuoto anch’esso. Chi trova il reticolo vuoto non può sapere quale dei due lo abbia preceduto, e molte partite diverse finiscono nelle stesse ceneri. Nel 1962 Edward Moore ne trasse una conseguenza inattesa, la stessa che si osserva in una sala con tante sedie quante sono le persone: se due siedono sulla medesima, una sedia è rimasta vuota. Le persone sono gli stati di oggi, le sedie quelli di domani. Devono esistere figure che nessun’altra può precedere, e che si trovano sul reticolo soltanto se qualcuno ve le ha poste. Furono chiamate giardini dell’Eden.

L’analogia ha un punto debole, e la dimostrazione deve ripararlo. Un quadrato determina alla generazione seguente soltanto un quadrato più piccolo, perché sul bordo intervengono vicini che non si conoscono. Le sedie sono meno delle persone, e che due persone si trovino sulla stessa non prova più nulla. Occorre contare.

Si divida un quadrato di lato $5n$ in $n^2$ riquadri di lato 5. Un riquadro vuoto e uno con la sola casella centrale occupata producono la stessa generazione seguente, comunque sia fatto il resto. Dei $2^{25}$ stati di un riquadro al più $2^{25} - 1$ portano a esiti distinti, e il quadrato intero ha al più $(2^{25} - 1)^{n^2}$ esiti. Il quadrato interno che ne risulta ha lato $5n - 2$, e può trovarsi in $2^{(5n-2)^2}$ stati. Se

$$(2^{25} - 1)^{n^2} < 2^{(5n-2)^2}$$

alcuni di questi stati non provengono da alcun altro. Ciò che si perde sul bordo cresce come il lato, ciò che si guadagna nei riquadri cresce come la superficie, e la superficie finisce per prevalere. Il guadagno di ogni riquadro è minimo, uno stato su trentatré milioni, e la disuguaglianza vale soltanto quando $n$ è almeno 465.163.192.

Il ragionamento dimostra che una figura senza passato esiste e non ne indica nessuna. La prima fu trovata da Roger Banks nel 1971, e sta in un rettangolo di 9 caselle per 33.
```

## Cinquanta dollari {#cannone}

Cinquanta dollari, offerti nella rubrica di Gardner, attendevano chi avesse provato o smentito entro la fine del 1970 una congettura di Conway: egli credeva che nessuna figura potesse crescere senza limite, e non riusciva a dimostrarlo. Un gruppo del Massachusetts Institute of Technology, guidato da William Gosper, rispose in novembre con una figura di 36 caselle.

```figura nome=cannone
Il cannone di Gosper. Ogni trenta generazioni ritorna uguale e ha prodotto un aliante.
```

La figura oscilla con un periodo di trenta generazioni, e a ogni oscillazione ne esce un aliante. Le caselle occupate sono 41 dopo un giro, 46 dopo due, e $36 + 5g$ dopo $g$ giri; su un reticolo senza confini crescono senza fine. Conway pagò il premio. Aveva ottenuto molto più di una risposta. Una successione di alianti a distanza regolare è un segnale, e un segnale può trasportare un messaggio.

```figura nome=porta
L’incontro di due alianti, letto come un calcolo. Presenza e assenza dell’aliante valgono uno e zero.
```

Con i cannoni come sorgenti e gli incontri come porte si possono comporre memorie, contatori, stampanti. Nel 1982 Elwyn Berlekamp, Conway e Richard Guy esposero il modo di farne un calcolatore completo. Qualunque programma ha dunque una traduzione in caselle, e la partita che ne deriva lo esegue.

```laboratorio nome=life
L’isola in rilievo, con il selciato e con i quadrati di Conway. Si posano gli alianti e il cannone, si torna indietro nel tempo, si seguono sessanta sfide fino a una memoria e alle porte logiche, si esplorano tutte le regole.
```

La conseguenza è severa. Turing aveva dimostrato nel 1936 che nessuna procedura può stabilire, per ogni programma, se prima o poi si arresterà. Si traduca il programma in modo che la figura si dissolva quando il calcolo termina: una procedura capace di dire se una figura qualsiasi scomparirà saprebbe allora dire se un programma qualsiasi si arresta, e tale procedura non esiste. La regola si scrive in due righe, non contiene nulla di casuale, e il futuro di alcune figure si può conoscere soltanto eseguendole. Alnus aveva dimostrato in poche parole una proprietà di tutte le figure ferme. Per la domanda «che ne sarà di questa?» un metodo generale manca, e la stessa difficoltà si presenterà a chi vuole riconoscere un virus dal suo testo.

## La descrizione letta due volte {#copia}

Un tornio è più complicato dei pezzi che produce. L’esperienza delle officine suggeriva che la complicazione dovesse diminuire a ogni passaggio, dal costruttore alla cosa costruita; ma gli organismi fanno il contrario da miliardi di anni. Nel settembre del 1948, a Pasadena, John von Neumann tenne una conferenza sulla teoria degli automi, e si chiese se una macchina potesse costruirne una uguale a sé stessa. Conway era partito da questo problema, più antico del suo gioco.

Von Neumann immaginò una macchina capace di leggere una descrizione e di fabbricare ciò che vi trova scritto. Le si può consegnare la descrizione di sé stessa. Ne esce una copia che possiede ogni parte tranne la descrizione, e che dunque non può proseguire; includere la descrizione nella descrizione aprirebbe una serie senza fine. La soluzione consiste nell’usare lo stesso nastro in due modi, una prima volta come un ordine da eseguire e una seconda come un oggetto da ricopiare senza capirlo.

```figura nome=descrizione
La macchina di von Neumann. La stessa descrizione viene prima interpretata e poi ricopiata.
```

Cinque anni più tardi si conobbe la struttura del DNA, e a poco a poco si comprese che la cellula adopera il proprio nastro in quel modo. Una parte dei suoi apparati lo legge, e ne ricava proteine. Un’altra lo raddoppia senza riguardo per il significato. Un errore nella copia viene trasmesso ai discendenti, e un errore nell’esecuzione no. Von Neumann era arrivato alla medesima divisione dei compiti per una ragione di logica, senza sapere nulla della chimica.

Per rendere il ragionamento esatto occorreva un ambiente dalle leggi semplici. Stanislaw Ulam gli suggerì un reticolo di caselle, ciascuna con pochi stati e attenta alle sole vicine. Quella di von Neumann aveva 29 stati e quattro vicini, la macchina ne occupava molte migliaia, e rimase incompiuta alla sua morte, nel 1957; Arthur Burks la completò e la pubblicò nel 1966. Conway cercava qualcosa di altrettanto ricco con due stati soltanto, e lo trovò. Nel 2010 Andrew Wade costruì nel gioco della vita una figura di 846.278 caselle, detta *Gemini*, che legge la propria descrizione, si ricostruisce più lontano e demolisce l’originale. Ogni copia richiede 33.699.586 generazioni.

Sullo stesso reticolo esistono copie che non richiedono alcun nastro. Si stabilisca che una casella vuota si riempia anche accanto a sei vicini, lasciando invariato il resto della regola: una figura di dodici caselle ne produce allora un’altra uguale in dodici generazioni. Fa ciò che fa una fiamma quando passa da un ramo al vicino. Non possiede una descrizione, e una variazione della figura la distrugge invece di essere trasmessa. Soltanto la copia che passa per un nastro può accumulare differenze, e quindi evolversi.

Il nastro e la macchina che lo legge sono anche le due parti di un calcolatore. Un programma è conservato nella memoria come un dato, e diventa un ordine quando la macchina lo esegue; lo si può dunque eseguire e ricopiare, e un programma può contenere l’ordine di ricopiare sé stesso. Alla costruzione di von Neumann non mancava altro per uscire dalla teoria. Un organismo impiega la propria macchina per moltiplicarsi. Un programma può servirsi della macchina altrui.

## La permanenza della forma {#paragone}

| Aspetto | La macchina | I sentieri | L’aliante | Le ceneri |
| --- | --- | --- | --- | --- |
| Elementi costanti | La velocità | Quasi tutte le lampade | La forma | Il numero |
| Elementi variabili | Il vapore consumato | Poche lampade, in cerchio | Tutte le caselle | Le figure e i loro luoghi |
| Esiste una misura di ciò che resta uguale | Sì, le sfere | No | No | No |
| Effetto di un disturbo piccolo | Viene corretto | Si spegne quasi sempre | Distrugge la forma | Il numero ritorna, le figure no |
| Effetto di un mutamento delle condizioni | La velocità cambia poco | Si fermano altre lampade | La forma non esiste più | Il numero è un altro |

L’ultima riga raccoglie il risultato del capitolo. Per la macchina le condizioni sono il vento e il carico, per le altre colonne sono la regola stessa. Le quattro colonne descrivono quattro cose che durano, e chi le osservasse per un tempo breve, senza toccarle, non saprebbe distinguerle. Le distingue una prova. Si deve cambiare ciò che sta intorno, e guardare che cosa si oppone.

## Dall’isola alla Terra {#terra}

Un ciclone attraversa un oceano, e l’aria che contiene all’arrivo ha poco in comune con quella della partenza. È un aliante che il calore del mare tiene in vita. Un bosco è fatto allo stesso modo, con tempi più lunghi, e un organismo anche. Sulla Terra le forme che passano sono moltissime, e ciascuna prende in prestito la materia dalle altre.

```figura nome=isola_4
Il quarto anello dell’isola, il selciato, e ciò che vi corrisponde sulla Terra.
```

L’aria possiede inoltre un numero che ritorna. Una molecola di ossigeno vi resta in media qualche migliaio di anni, poi qualcuno la respira e una foglia ne libera un’altra; le specie che la producono e quelle che la consumano sono cambiate molte volte, mentre la quota è rimasta vicina a un quinto per tempi assai lunghi. Chi vede in questa costanza l’opera di un regolatore potrebbe avere ragione. Potrebbe anche trovarsi nella condizione dell’osservatore dei sassi, e chiamare regolazione il comportamento ordinario di una regola che nessuno ha cambiato.

Per il pianeta la prova della tabella è stata compiuta. Il Sole si è fatto più luminoso di circa un terzo, i vulcani hanno mutato ritmo, i continenti si sono spostati. La regola del gioco è cambiata, e resta da stabilire quali numeri abbiano ceduto e quali abbiano resistito. I capitoli della quarta parte lo faranno per la temperatura e per i gas, uno alla volta.

## Un orario nella terza serra {#pompa}

Ilex aggiunse al registro una quarta riga. Dopo la macchina, le vasche e le lampade vi scrisse i sassi, e come causa annotò una regola uguale per tutti. Gli parve che con queste quattro si potesse spiegare tutto ciò che sull’isola si manteneva da sé.

La notte seguente la pompa della terza serra, Bryum, versò acqua per due ore. Lo fece anche la notte successiva, alla stessa ora. Un guasto era da escludere, perché la pompa funzionava benissimo: qualcuno, o qualcosa, le aveva dato un orario diverso. Alnus fece osservare che le schede dell’isola erano ordini per le macchine, e insieme pezzi di cartone che un perforatore poteva ricopiare.

Ilex rilesse le quattro righe e non trovò una spiegazione. Un nuovo ordine era comparso, serviva a chi lo aveva portato, e l’isola avrebbe dovuto riconoscerlo prima di poterlo correggere. L’ufficio di sanità possedeva un elenco delle schede vietate. Quella scheda non vi figurava.

## Esercizi {#esercizi}

### Esercizio: Quattro caselle in fila {#fila}

Su un reticolo quadrato vuoto si occupano quattro caselle consecutive della stessa riga. Si disegnino le generazioni seguenti con la regola di Conway, finché la figura non cambia più. Si dica poi che cosa accade partendo da tre caselle in fila.

```suggerimento
Conviene scrivere in ogni casella il numero dei vicini occupati, anche nelle caselle vuote sopra e sotto la riga.
```

```suggerimento
Dopo una generazione le caselle occupate sono sei, disposte in due colonne di tre.
```

```risposta
Si scriva in ogni casella il numero dei vicini occupati. Lungo la fila si legge 1, 2, 2, 1: le due caselle estreme si svuotano, le due centrali restano. Sopra e sotto ciascuna delle centrali una casella vuota ha tre vicini, e si riempie. Si ottiene un rettangolo di due colonne e tre righe.

Si contino di nuovo i vicini. Le due caselle di mezzo ne hanno cinque e si svuotano, i quattro angoli ne hanno tre e restano, e a destra e a sinistra della riga centrale si riempie una casella. Rimangono sei caselle disposte ad anello, una figura detta alveare. Ogni casella occupata ha due vicini, nessuna vuota ne ha tre, e nulla cambia più.

Tre caselle in fila diventano tre in colonna, poi di nuovo tre in fila, e non si fermano mai. La regola è la stessa, e agisce su ogni casella senza sapere quante siano in tutto. Una casella in più decide fra la quiete e l’oscillazione, e nessun esame della regola lo avrebbe annunciato senza eseguirla.
```

### Esercizio: La prima onda {#prima_onda}

Metà delle colonne del selciato porta un sasso, a caso. Si calcoli quale quota ne porterà uno dopo la prima onda. Si dica poi perché lo stesso calcolo, applicato di nuovo, darebbe un valore sbagliato per la seconda.

```suggerimento
Con sei vicini, ciascuno occupato con probabilità un mezzo, le disposizioni possibili sono $2^6 = 64$ e hanno tutte la stessa probabilità.
```

```suggerimento
Le disposizioni con due vicini occupati sono 15, quelle con tre 20, quelle con cinque 6.
```

```risposta
Le sei colonne che ne circondano una possono essere occupate in 64 modi, tutti ugualmente probabili. In 15 i sassi sono due, in 20 sono tre, in 6 sono cinque. Una colonna vuota ne riceve uno in 15 casi su 64, una occupata conserva il proprio in $20 + 6 = 26$ casi su 64. Metà delle colonne è vuota e metà occupata, e la quota è

$$\frac{1}{2} \cdot \frac{15}{64} + \frac{1}{2} \cdot \frac{26}{64} = \frac{41}{128} \approx 0{,}32$$

Il banco del selciato, con la quota iniziale di un mezzo, dà lo stesso valore.

Ripetendo il conto con 0,32 si supporrebbe che le colonne siano state riempite di nuovo a caso. Due colonne adiacenti hanno però dei vicini in comune, e dopo la prima onda il loro stato dipende dagli stessi sassi. Alcune disposizioni sono diventate più rare, altre più frequenti, e il calcolo continuerebbe ad attribuire a tutte lo stesso peso. Il caso era nelle mani di chi ha posato i sassi. Dopo la prima onda è la regola a disporli.
```

### Esercizio: Un reticolo troppo affollato {#affollato}

Il programma riempie l’85 per cento delle caselle, e della partita non resta quasi nulla. Si corregga la quota iniziale, in modo che all’inizio sia occupato il 30 per cento. Il resto deve rimanere invariato.

```inizio
// Una partita che muore di affollamento.

// Questa riga va corretta: la seconda quantità è la quota iniziale.
let V = life(40, 0.85, 600, 0);
// Ciò che resta dopo seicento generazioni.
show "caselle occupate alla fine" alive(V, 600);
```

```soluzione
// Una partita che lascia le ceneri consuete.

// All’inizio è occupato il trenta per cento delle caselle.
let V = life(40, 0.3, 600, 0);
// Ciò che resta dopo seicento generazioni.
show "caselle occupate alla fine" alive(V, 600);
```

```suggerimento
La prima quantità di `life` è il numero delle righe, la terza quello delle generazioni.
```

```sbagliata
let V = life(40, 0.8, 600, 0);
show "caselle occupate alla fine" alive(V, 600);
```

### Esercizio: Il segno di un colpo {#segno}

Il programma segue il selciato per quattrocento onde, e nessuno lo disturba. Si faccia in modo che a metà del tempo venga invertito il 5 per cento delle colonne, e si osservi quanti sassi si trovano ancora al loro posto. Il resto deve rimanere invariato.

```inizio
// Un selciato che nessuno tocca.

// Questa riga va corretta: l’ultima quantità è la parte delle colonne invertite.
let V = hexlife(40, 0.4, 400, 0);
// La parte dei sassi rimasti al loro posto.
show "sassi al loro posto" same(V);
// La quota dei sassi alla fine.
show "colonne occupate alla fine" alive(V, 400);
```

```soluzione
// Un selciato colpito a metà del tempo.

// Cinque colonne su cento vengono invertite alla duecentesima onda.
let V = hexlife(40, 0.4, 400, 0.05);
// La parte dei sassi rimasti al loro posto.
show "sassi al loro posto" same(V);
// La quota dei sassi alla fine.
show "colonne occupate alla fine" alive(V, 400);
```

```suggerimento
Il cinque per cento si scrive 0.05, con il punto.
```

```sbagliata
let V = hexlife(40, 0.05, 400, 0);
show "sassi al loro posto" same(V);
show "colonne occupate alla fine" alive(V, 400);
```

## Per approfondire {#letture}

- M. Gardner, *Mathematical Games. The Fantastic Combinations of John Conway’s New Solitaire Game «Life»*, «Scientific American» 223 (1970), n. 4, pp. 120-123.
- E. R. Berlekamp, J. H. Conway, R. K. Guy, *Winning Ways for Your Mathematical Plays*, Academic Press, London 1982, volume 2, capitolo 25.
- J. von Neumann, *Theory of Self-Reproducing Automata*, a cura di A. W. Burks, University of Illinois Press, Urbana 1966.
- N. Brown e altri, *Conway’s Game of Life is Omniperiodic*, arXiv:2312.02799 (2023).
- C. Bays, *A Note on the Game of Life in Hexagonal and Pentagonal Tessellations*, «Complex Systems» 15 (2005), pp. 245-252.
- R. D. Beer, *Autopoiesis and Cognition in the Game of Life*, «Artificial Life» 10 (2004), pp. 309-326.
- E. F. Moore, *Machine Models of Self-Reproduction*, «Proceedings of Symposia in Applied Mathematics» 14 (1962), pp. 17-33.
- H. R. Maturana, F. J. Varela, *Autopoiesis and Cognition. The Realization of the Living*, Reidel, Dordrecht 1980.
