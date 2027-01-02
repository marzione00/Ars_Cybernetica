---
sottotitolo: Cronache di Themis · La brina su Bryum
apertura: Il ghiaccio era salito fino a metà dei vetri. La stufa bruciava, le pietre avevano smesso di consumare il suo gas, e il termostato compiva il proprio dovere con una precisione ammirevole. La serra continuava a raffreddarsi.
copertina: brina
---

## Pietre cadute in un mare caldo {#pietre}

Nessun fiume porta un masso al largo. L’unica cosa capace di farlo è un ghiacciaio, che lo raccoglie sulla terraferma, lo trascina in mare e lo lascia cadere quando si scioglie. Nelle rocce dell’Australia, della Namibia e di molte altre terre vi è uno strato che i geologi non riuscivano a spiegare: un fango finissimo, deposto sul fondo di un mare tranquillo, nel quale sono conficcati ciottoli e massi. Le rocce hanno fra i sei e i settecento milioni di anni. Il loro magnetismo dice che al momento della deposizione si trovavano vicino all’equatore, e sopra lo strato con i massi si stende, quasi ovunque, un calcare come quelli che si formano nei mari caldi.

Nel 1964 Brian Harland, che aveva trovato gli stessi strati nelle isole Svalbard, sostenne che il ghiaccio aveva raggiunto i tropici. Pochi gli credettero. In quegli stessi anni a Leningrado Michail Budyko studiava il bilancio del calore della Terra, e si domandava che cosa sarebbe accaduto se i ghiacci si fossero estesi. Nel 1969 pubblicò il risultato, e nello stesso anno l’americano William Sellers giunse per conto proprio a uno simile. Oltre una certa estensione il ghiaccio non si sarebbe più fermato. Avrebbe coperto l’intero pianeta, e la Terra sarebbe rimasta così, bianca, sotto lo stesso Sole che oggi la mantiene temperata.

Budyko considerò la cosa una curiosità del calcolo. Una Terra in quello stato non aveva modo di uscirne. La Terra ne era palesemente fuori, e non doveva mai esservi entrata.

## Il bilancio del calore {#calore}

La temperatura aumenta quando la Terra assorbe più calore di quanto ne emetta. A questa sola riga si può ridurre il calcolo di Budyko. Il calore emesso cresce con regolarità al crescere della temperatura, quello assorbito dipende dal colore. Una Terra senza ghiaccio rimanda verso lo spazio tre decimi della luce che riceve, una Terra bianca sette decimi, e fra le due condizioni il passaggio avviene in pochi gradi.

```figura nome=calore
Il calore assorbito e quello emesso, secondo la temperatura media. Dove le curve si incontrano la temperatura non cambia.
```

```banco nome=bilancio titolo="La Terra in un’equazione" vista=phase
// Il bilancio del calore di un pianeta che si copre di ghiaccio quando fa freddo.

// La luce del Sole; uno è quella di oggi.
param "luce del Sole" L = 1 in 0.8..1.3;
// La temperatura media all’inizio, in gradi.
param "temperatura all’inizio" a = 0 in -60..40;
// La temperatura.
state T = a;
// La parte di luce rimandata: tre decimi al caldo, sette decimi sotto il ghiaccio.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// Calore assorbito meno calore emesso, diviso per ciò che occorre a scaldare il mare di un grado.
T' = (1361 / 4 * L * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// Un secolo.
run 100;
// La temperatura alla fine.
show "temperatura dopo un secolo" T;
```

Con la luce attuale gli equilibri sono tre. A quindici gradi si trova il clima che conosciamo, a quaranta sotto zero una Terra ghiacciata. Il terzo, a otto gradi sotto zero, è instabile, e il lettore può accertarsene partendo da −7 e da −9. In entrambi i casi la temperatura se ne allontana, verso due mondi diversi. Grégoire Nicolis e Ilya Prigogine posero questa equazione accanto a quella che descrive la risposta immunitaria contro un tumore, a poche pagine di distanza, e non era un caso. Il capitolo 8 usava l’altra.

```calcolo titolo="Il coefficiente decisivo"
Si raffreddi di un grado una Terra che si trova a quindici. Emette circa 3,3 watt in meno per ogni metro quadrato, ne riceve quanti prima, e si riscalda fino a ritornare dov’era. Si raffreddi di un grado una Terra che si trova a otto sotto zero. Ne emette 2,6 in meno, e questo la riscalderebbe. Il ghiaccio, però, si è esteso, e la luce assorbita è diminuita di 6,8. Ne perde 4,2 più di prima, e si raffredda ancora. Il medesimo disturbo viene cancellato a una temperatura e ingrandito a un’altra, e le leggi sono le stesse.

Vicino a un equilibrio uno scarto $u$ della temperatura cambia con velocità proporzionale a sé stesso,

$$C u' = \left( \frac{Q}{4} \, b - 4 \varepsilon \sigma T^3 \right) u$$

dove $Q = 1361$ watt per metro quadrato è la luce del Sole, $b$ è la frazione di luce assorbita in più per ogni grado di riscaldamento e $\varepsilon \sigma T^4$ il calore emesso, con $\varepsilon = 0{,}61$ e la temperatura in kelvin. Il primo termine è l’anello del ghiaccio, il secondo quello del calore emesso. Hanno segni contrari, e l’esito è deciso dal maggiore.

A quindici gradi il ghiaccio è scarso e $b$ è quasi nullo. La parentesi è negativa e lo scarto si riduce. A otto sotto zero $b$ raggiunge il massimo, $0{,}4/20 = 0{,}02$ per grado. Il primo termine vale $340 \cdot 0{,}02 = 6{,}8$, la parentesi è positiva e lo scarto cresce. Fra i due equilibri stabili deve esservene uno che respinge, come fra due valli deve esservi un crinale.
```

## La sfera e la valle {#valle}

Il meccanico Alnus trovò più facile pensare a una sfera su un terreno. La posizione della sfera è la temperatura, il pendio è la velocità con cui cambia. I climi stabili sono valli.

```figura nome=valle
Il terreno sul quale si muove la temperatura, mentre la luce del Sole diminuisce.
```

Finché la valle temperata esiste, un disturbo può scacciare la sfera se è abbastanza grande. Quando la valle è scomparsa la sfera parte da sola. È una differenza che le parole confondono. Nel primo caso il clima cambia per una causa, e la causa è proporzionata all’effetto, o quasi; nel secondo l’ultima diminuzione della luce può essere piccola quanto si vuole. Chi cercasse la causa del disastro in ciò che lo ha immediatamente preceduto non troverebbe nulla di adeguato.

```avanzato titolo="L’altezza del terreno"
Chi cammina scendendo sempre non ritorna al punto dal quale è partito, perché quel punto è più in alto. L’osservazione basta a escludere che la temperatura di questo capitolo possa oscillare, purché si trovi che cosa abbia il posto dell’altezza.

La velocità della temperatura si può scrivere come la pendenza, cambiata di segno, di una funzione $U$,

$$T' = -\frac{dU}{dT}, \qquad U(T) = -\frac{1}{C} \int \left[ \frac{Q}{4} (1 - \alpha(T)) - \varepsilon \sigma T^4 \right] dT$$

La temperatura è la posizione lungo il cammino, $U$ l’altezza, la pendenza stabilisce la velocità. Se lo scarto $u$ da un equilibrio si riduce secondo $u' = -u/\tau$, il terreno è la parabola $u^2 / 2\tau$, e quanto più il ritorno è lento tanto più la valle è piana. Lungo il moto $U$ diminuisce sempre, perché $\frac{dU}{dt} = -(T')^2$.

Il paragone con la sfera ha un limite. Una sfera vera arriverebbe al fondo con una certa velocità e risalirebbe dall’altra parte. La temperatura non ha slancio, e si muove come una sfera immersa nel miele, che si ferma dove il terreno è piano.

Ogni sistema con una sola variabile possiede una funzione di questo genere, e perciò non può oscillare. Per oscillare dovrebbe passare dallo stesso valore una volta salendo e una volta scendendo, mentre a ogni valore è assegnata una velocità sola. Occorre una seconda grandezza, che si muova con un ritmo diverso e permetta di distinguere i due passaggi, come si vedrà fra poco.
```

## Andata e ritorno {#andata}

Nel calcolo di questo capitolo la valle temperata scompare quando la luce diminuisce dell’undici per cento. I modelli completi del clima, che impiegano mesi di lavoro di un grande calcolatore, danno valori simili per la Terra di oggi. Per ritornare indietro non è sufficiente restituire la luce perduta.

```figura nome=andata
La temperatura della Terra mentre la luce diminuisce e mentre aumenta di nuovo.
```

```banco nome=andata titolo="Un Sole che si indebolisce" vista=phase
// La Terra mentre la luce del Sole passa lentamente da un valore a un altro.

// La luce all’inizio.
param "luce all’inizio" a = 1 in 0.8..1.35;
// La luce alla fine.
param "luce alla fine" z = 0.8 in 0.8..1.35;
// La temperatura all’inizio, in gradi.
param "temperatura all’inizio" c = 15 in -50..30;
// La luce, che è disegnata in orizzontale.
state L = a;
// La temperatura, che è disegnata in verticale.
state T = c;
// La parte di luce rimandata.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// Il Sole cambia in mille anni; quello vero ne impiega un milione di volte di più.
L' = (z - a) / 1000;
// Il bilancio del calore.
T' = (1361 / 4 * L * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// Tutto il cambiamento.
run 1000;
// La temperatura alla fine.
show "temperatura alla fine" T;
```

Partendo da una luce di 0,8 e da quaranta gradi sotto zero, e portandola a 1,2, la Terra rimane ghiacciata. Occorre superare 1,25. È l’isteresi che il lettore ha già visto due volte. Budyko aveva ragione su tutto ciò che il calcolo conteneva: con il solo aiuto del Sole la Terra ghiacciata non può uscirne.

## L’uscita {#uscita}

Sotto il ghiaccio la pioggia cessa. Le rocce non vengono più bagnate, e il termostato del capitolo precedente smette di consumare anidride carbonica. I vulcani non se ne accorgono. L’uscita stava in ciò che il calcolo non conteneva: Walker, Hays e Kasting vi avevano accennato nel 1981, nell’articolo sul termostato delle rocce, e nel 1992 Joseph Kirschvink ne fece una spiegazione delle glaciazioni antiche. Al ritmo di oggi i vulcani verserebbero in venti milioni di anni tanto gas quanta è l’intera aria che respiriamo. Senza che nulla lo tolga, il gas si accumula, e trattiene una parte sempre maggiore del calore.

```figura nome=uscita
La temperatura di una Terra ghiacciata mentre l’anidride carbonica si accumula.
```

Nel nostro calcolo occorrono sette raddoppi e mezzo, cioè circa centonovanta volte la quantità di oggi. Paul Hoffman e i suoi colleghi, che nel 1998 raccolsero le prove in Namibia e resero celebre l’ipotesi, ne stimarono circa trecentocinquanta. Altri calcoli ne richiedono ancora di più, e il punto è discusso. Quando il ghiaccio cede, il gas è ancora tutto nell’aria. La temperatura passa in pochi secoli da venti sotto zero a più di trenta gradi. Una pioggia calda e acida cade sulle rocce frantumate dai ghiacciai, e i fiumi riversano nel mare una quantità enorme di calcio. Il calcare che copre i massi degli antichi ghiacciai sarebbe ciò che ne rimane.

Il termostato che in un secolo non può nulla, e che per il ghiaccio era troppo lento, diventa la sola forza capace di vincerlo. Gli occorreva tempo. Il ghiaccio, che aveva spento ogni altra cosa, gliene lasciò quanto voleva.

## Un termostato che non trova riposo {#ghiacci}

La combinazione dei due anelli può produrre un comportamento che nessuno dei due possiede. Si supponga che i vulcani siano poco attivi. L’equilibrio delle rocce si troverebbe a una temperatura bassa, e a quella temperatura il ghiaccio non permette di restare.

```figura nome=ghiacci
Cento milioni di anni di una Terra con un Sole più debole del sei per cento, per due attività dei vulcani.
```

```banco nome=ghiacci titolo="Il gelo e le rocce" vista=phase
// Due anelli insieme: quello rapido del ghiaccio e quello lento delle rocce.

// L’attività dei vulcani; uno è quella di oggi.
param "attività dei vulcani" V = 0.3 in 0.1..2;
// La luce del Sole.
param "luce del Sole" L = 0.94 in 0.85..1.1;
// I raddoppi dell’anidride carbonica, in orizzontale.
state g = 0;
// La temperatura media, in verticale.
state T = 10;
// La parte di luce rimandata.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// Le rocce libere dal ghiaccio consumano l’anidride carbonica, di più quando fa caldo.
let W = (0.7 - A) / 0.4 * exp((T - 15) / 13.7);
// In questo modello, con i vulcani di oggi e nessuna roccia, un raddoppio richiede mezzo milione di anni.
g' = (V - W) / 0.5;
// La temperatura è molto più rapida delle rocce.
T' = 2 * (1361 / 4 * L * (1 - A) + 3.7 * g - 0.61 * 5.67e-8 * (T + 273) ^ 4);
// Ottanta milioni di anni.
run 80;
// La temperatura alla fine.
show "temperatura alla fine" T;
// I raddoppi alla fine.
show "raddoppi alla fine" g;
```

La Terra gela, accumula gas, si scioglie, consuma il gas e gela di nuovo. Il percorso nel piano è un giro chiuso. Il termostato delle rocce non è guasto: riporta con puntualità il sistema verso il proprio valore, e il proprio valore si trova oltre la soglia. Il capitolo 1 aveva mostrato un regolatore che oscilla a causa di un ritardo. Qui l’oscillazione nasce dal fatto che fra i due stati non ve n’è uno intermedio.

Le rocce raccontano di due glaciazioni estreme, separate da alcune decine di milioni di anni, e di nessun’altra. Si è proposto che un meccanismo di questo tipo le spieghi. Si può anche sostenere, e la geologia lo permette, che qualche striscia di mare sia rimasta sempre aperta. Le alghe sono sopravvissute. Sotto un ghiaccio spesso ovunque non si comprende come.

## Il rumore e il ritmo {#rumore}

Le glaciazioni degli ultimi milioni di anni furono molto più miti e molto più numerose. Nell’ultimo milione si sono succedute all’incirca ogni centomila anni, che è il ritmo con cui l’orbita della Terra diventa più o meno allungata. La variazione della luce che ne deriva è piccolissima. Sembrava impossibile che bastasse.

In una notte di febbraio del 1980 due fisici di Roma, Roberto Benzi e Angelo Vulpiani, provarono al calcolatore un’idea che discutevano con Giorgio Parisi e Alfonso Sutera. Presero un clima con due stati, gli applicarono il debole ritmo dell’orbita e vi aggiunsero il disordine del tempo atmosferico. Il ritmo, da solo, non faceva nulla. Nemmeno il disordine. Insieme conducevano il clima da uno stato all’altro con regolarità. Negli stessi mesi Catherine Nicolis giungeva a Bruxelles alla medesima idea, che si trova nel libro di Nicolis e Prigogine. A Roma la chiamarono risonanza stocastica.

```figura nome=coro
Un clima con due stati, sottoposto al solo ritmo, al solo disordine e a entrambi.
```

```banco nome=coro titolo="Un ritmo troppo debole" vista=time
// Un clima con due stati, freddo a meno uno e caldo a più uno.

// La forza del ritmo dell’orbita.
param "forza del ritmo" s = 0.25 in 0..0.5;
// La forza del disordine, che qui è la somma di tre onde senza rapporto fra loro.
param "forza del disordine" d = 0.3 in 0..1;
// Lo stato del clima.
state x = 1;
// Il disordine.
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
// Le due valli, il ritmo di centomila anni e il disordine.
x' = x - x ^ 3 + s * cos(2 * pi * t / 100) + d * n;
// Cinquecentomila anni.
run 500;
// Lo stato alla fine.
show "stato alla fine" x;
```

```figura nome=accordo
L’accordo fra il clima e il ritmo, secondo l’intensità di un disordine del tutto casuale. La misura è zero quando il clima ignora il ritmo e il cento per cento quando lo segue sempre.
```

Il disordine è di solito ciò che nasconde un segnale. Qui, nella giusta misura, è ciò che lo rivela: con troppo poco il ritmo non lascia traccia, con troppo si perde. Il fenomeno è stato osservato in circuiti elettrici, in laser e negli organi di senso di alcuni animali, che percepiscono segnali troppo deboli grazie al rumore dell’acqua in cui nuotano.

Per le glaciazioni, dalle quali era nato, la spiegazione non ha retto. Le misure compiute più tardi nei ghiacci dell’Antartide mostrano che il freddo si accumula lentamente e finisce all’improvviso, con una forma che la risonanza stocastica non riproduce. L’idea era giusta altrove. Si è già incontrato il caso opposto, un modello che riproduceva un numero per la ragione sbagliata. Conviene tenerli entrambi presenti.

## Prima del salto {#segnale}

La dottoressa Silene volle sapere se un clima prossimo alla soglia lo desse a vedere. La temperatura della serra, prima della brina, non aveva nulla di insolito. Alnus rispose che la temperatura non dice molto, e che bisogna osservare come essa ritorna.

```figura nome=memoria_lunga
Il tempo in cui un disturbo si riduce a un terzo circa, mentre la luce si avvicina alla soglia.
```

```banco nome=ritorno titolo="Due Terre e un anno insolito" vista=time
// Due Terre uguali, delle quali una ha subito un anno insolito.

// La luce del Sole: la soglia si trova poco sopra 0,89.
param "luce del Sole" L = 1 in 0.892..1.1;
// La temperatura della prima Terra, che all’inizio cerca il proprio equilibrio.
state T = 14.6;
// Lo scarto della seconda Terra, che riceve due gradi in meno dopo sessanta anni.
state u = 0;
// La parte di luce rimandata dalla prima.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// La parte rimandata dalla seconda.
let B = 0.7 - 0.4 / (1 + exp(-(T + u + 8) / 5));
// Il bilancio della prima.
T' = (1361 / 4 * L * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// La differenza fra i due bilanci, e l’anno insolito.
u' = (1361 / 4 * L * (A - B) - 0.61 * 5.67e-8 * ((T + u + 273) ^ 4 - (T + 273) ^ 4)) / 10 - 2 * (t > 60) * (t < 61);
// Ottanta anni.
run 80;
// Quanto rimane dello scarto dopo venti anni.
show "scarto dopo venti anni, in gradi" u;
// La temperatura della prima Terra.
show "temperatura" T;
```

In una valle profonda la sfera ritorna rapidamente. In una valle che si sta spianando si attarda. Con la luce di oggi, in questo modello, un anno insolito viene dimenticato in poco più di tre anni. Con la luce ridotta del dieci per cento ne occorrono otto, e vicino alla soglia il tempo cresce senza limite. La temperatura media, frattanto, è diminuita di dieci gradi senza alcun segno di precipitare.

Il rallentamento si può misurare in una serie di osservazioni, nella quale ogni anno somiglia sempre di più al precedente. Nel 2008 Vasilis Dakos e Marten Scheffer, con altri colleghi, esaminarono otto bruschi mutamenti del clima passato e lo trovarono prima di ciascuno. Il segnale ha due limiti. Compare soltanto quando il sistema si avvicina lentamente a una soglia, e tace quando è un disturbo a scagliarlo oltre la cresta. E una valle può diventare meno profonda, poi tornare com’era. Il rallentamento indica che una difesa si sta indebolendo, e non fissa una data.

## La stessa figura tre volte {#famiglia}

```figura nome=famiglia
Tre sistemi di natura diversa. In ciascuno la via dell’andata non coincide con quella del ritorno.
```

| Aspetto | Le schede sull’isola | La serra delle margherite | La Terra e il ghiaccio |
| --- | --- | --- | --- |
| I due stati | Isola pulita, isola invasa | Giardino, deserto | Clima temperato, gelo |
| L’anello che aggrava | Ogni macchina colpita ne colpisce altre | Meno fiori, meno ombra per i fiori | Più ghiaccio, meno calore |
| L’anello che trattiene | Il lavoro della squadra | La concorrenza fra i colori | Il calore emesso |
| Causa dello spostamento della soglia | Il numero degli uomini nella squadra | La luce della stella | La luce del Sole, i gas dell’aria |
| La via del ritorno | Una squadra molto più numerosa | Una stella molto più debole | Milioni di anni di vulcani |

Le tre colonne hanno in comune una forma matematica e poco altro. La forma consente di trasferire alcune previsioni: che il ritorno richiederà più dell’andata, per esempio, e che vicino alla soglia il sistema rallenterà. Non consente di trasferire i valori, né di concludere che la Terra sia malata. Un’analogia di questo genere suggerisce che cosa cercare. Il lavoro di trovarlo resta da fare per intero.

Una Terra che si è ghiacciata almeno due volte non è stata protetta da un regolatore degno di fiducia. È ritornata per una via che dipende dai vulcani, i quali non hanno alcun rapporto con la vita, e che la vita ha attraversato in qualche angolo rimasto liquido. Chi sostiene che la Terra sia omeostatica deve dare alla parola un significato che comprenda anche questo. È l’elemento che il capitolo aggiunge alla domanda della quarta parte, e occorre accompagnarlo con una precisazione. Le soglie di cui si discute oggi, quelle delle calotte della Groenlandia e dell’Antartide, delle foreste tropicali e delle correnti dell’Atlantico, sono diverse da quella di Budyko, riguardano un riscaldamento e sono molto più vicine. Hanno in comune con essa la figura.

## Un fondale di ricci {#ricci}

Lungo le coste fredde del Pacifico crescono alghe alte come alberi, e i ricci di mare le mangiano. Le lontre mangiano i ricci. Quando i cacciatori di pellicce ridussero le lontre a un migliaio di esemplari, in molti tratti i ricci si moltiplicarono, e dove era stato un bosco sommerso rimasero rocce nude. La figura non appartiene soltanto al clima.

```figura nome=ricci
Le alghe di un fondale mentre i ricci aumentano e mentre diminuiscono.
```

```banco nome=ricci titolo="Lo stesso numero di ricci" vista=time
// Le alghe di un fondale, che crescono e vengono brucate.

// I ricci, in unità del modello.
param "ricci" H = 2 in 1..3;
// Le alghe all’inizio, dieci è il massimo che il fondale sostiene.
param "alghe all’inizio" v = 9 in 0.2..10;
// Le alghe.
state V = v;
// Crescono finché c’è posto, e i ricci ne mangiano di più dove abbondano, fino alla sazietà.
V' = V * (1 - V / 10) - H * V ^ 2 / (1 + V ^ 2);
// Quanto basta perché si fermino.
run 60;
// Le alghe alla fine.
show "alghe" V;
```

Con due unità di ricci un prato fitto si conserva, e si ferma a 7,3. Uno rado, che parta da 1,5, viene mangiato fino a 0,7. Il numero dei ricci è lo stesso, e a decidere è il passato. Nel 2015 Scott Ling e molti colleghi raccolsero le misure di tredici fondali in undici regioni del mondo. I ricci che occorrono per distruggere un bosco sommerso risultarono circa dieci volte più numerosi di quelli sotto i quali il bosco ritorna.

Un’altra popolazione marina insegna la cautela. La pesca dei merluzzi di Terranova, raccontata nel capitolo 11, fu chiusa nel 1992 quando ne restava una piccola parte. Il pesce non ritornava, e un manuale del 2011 lo cita ancora come una popolazione che non si è ripresa. Nel 2024 la pesca è stata riaperta, e nel 2026 gli esperti canadesi hanno giudicato la popolazione di nuovo in buone condizioni. Trentadue anni di attesa si spiegano con una valle diversa, dalla quale qualcosa ha infine spinto fuori la sfera. Si spiegano anche con un ritorno lentissimo nella stessa valle. A chi osservava, per trent’anni, i due casi sono apparsi uguali.

## Dall’isola alla Terra {#terra}

La cenere del Tifone rimase in cielo dieci giorni, e la brina dei vetri fece il resto. Anche sulla Terra i vulcani oscurano il Sole, e lo fanno soprattutto con le goccioline che si formano dal loro zolfo. Quelle del Pinatubo, nel 1991, raffreddarono il pianeta di circa mezzo grado per un paio d’anni, e la valle era abbastanza profonda da riportarlo indietro.

```figura nome=isola_17
Il diciassettesimo anello dell’isola, la cenere, e ciò che vi corrisponde sulla Terra.
```

Il vulcano che raffredda in un anno riscalda in milioni di anni, con il gas che le rocce coperte dal ghiaccio non consumano più. Bryum ha percorso l’intera vicenda in quaranta giorni, e ne è uscita con una macchia verde larga come una mano. Da una macchia simile, in qualche mare rimasto aperto, discendono tutti gli animali e tutte le piante. Che la macchia sia rimasta è un fatto. Che dovesse rimanere non è scritto in nessuna delle equazioni di questo capitolo.

Chi vuole ripetere la vicenda per sei miliardi di anni può farlo nel *Laboratorio planetario*, che riunisce le equazioni della quarta parte. Con i vulcani e le rocce, senza alcun abitante, il pianeta resta abitabile dal principio alla fine. Aggiungendo microbi che accelerano il consumo delle pietre gela molte volte, e il tempo abitabile si riduce a meno della metà. Raddoppiando i vulcani gli stessi microbi quasi non lasciano traccia.

```laboratorio nome=planet
Vulcani, rocce, ghiaccio, microbi e margherite. La storia di un pianeta scelto dal lettore, dalla nascita della stella a oggi e oltre.
```

## Le tre porte {#porte}

Il trentottesimo giorno il cielo si aprì. Bryum era bianca fino al colmo, e il sole vi scivolava sopra senza entrare. Alnus aveva smesso di guardare il termometro. Guardava la stufa, il cui gas da una settimana non trovava più pietre da consumare. Il trentanovesimo giorno, verso mezzogiorno, una lastra di ghiaccio si staccò dal vetro, e un’ora dopo non ve n’era più. La sera dentro la serra faceva più caldo che nelle cucine.

Il quarantesimo giorno le porte furono aperte. In Hedera tutto era morto. In Bellis le margherite erano vive, e quasi tutte bianche. In Bryum i muschi erano anneriti, tranne una macchia verde larga come una mano, dietro la stufa. Lo scrivano Cyperus prese i tre registri e domandò quali dovesse portare in archivio. Il provveditore Ilex rispose che li avrebbe portati tutti e tre, e che da quel giorno si sarebbe fatto sempre così.

Poi ritornò nella propria stanza. La macchina aveva girato per quaranta giorni alla velocità consueta, le vasche erano al livello, le lampade dei sentieri si erano fermate, il Timo aveva scoperto due schede. Prese il registro delle cariche e lo aprì alla riga rimasta in bianco.

## Esercizi {#esercizi}

### Esercizio: Il pianeta senza ghiaccio {#senza_ghiaccio}

Un pianeta riceve la stessa luce della Terra e non ha ghiaccio né nuvole. Rimanda sempre tre decimi della luce ed emette calore come $0{,}61 \, \sigma T^4$. Si calcoli la temperatura di equilibrio, e la si ricalcoli quando la luce diminuisce dell’undici per cento. Si confronti la variazione con quella della Terra di questo capitolo, che con la stessa diminuzione passa da quindici a quarantasei gradi sotto zero.

```suggerimento
All’equilibrio $\frac{1361}{4} \cdot 0{,}7 = 0{,}61 \cdot 5{,}67 \cdot 10^{-8} \, T^4$, con la temperatura in kelvin.
```

```suggerimento
La temperatura è proporzionale alla radice quarta della luce, e $0{,}89^{1/4} = 0{,}971$.
```

```risposta
Il primo membro vale 238 watt per metro quadrato, e si ottiene $T^4 = 6{,}89 \cdot 10^9$, cioè $T = 288$ kelvin, quindici gradi. È la stessa temperatura della Terra, e a guardare i termometri i due pianeti sarebbero indistinguibili.

Con l’undici per cento di luce in meno la temperatura è $288 \cdot 0{,}971 = 279{,}8$ kelvin, cioè poco meno di sette gradi. La diminuzione è di otto gradi, contro i sessantuno della Terra con il ghiaccio.

Il primo pianeta risponde in proporzione al disturbo e ritorna quando esso cessa. Nel secondo la maggior parte della variazione è prodotta dall’anello del ghiaccio, e rimane anche quando il disturbo è cessato. La differenza fra i due non stava nella temperatura. Stava in ciò che ciascuno avrebbe fatto se la temperatura fosse cambiata.
```

### Esercizio: Leggere un ritorno {#leggere}

Uno strumento misura la temperatura media di due pianeti dopo un disturbo di due gradi. Nel primo lo scarto dopo un anno è 1,48 gradi, dopo due 1,10, dopo tre 0,81. Nel secondo è 1,78, 1,58 e 1,41. Si determini per ciascuno il tempo in cui lo scarto si riduce di un fattore $e$. Si dica quale dei due è più vicino a una soglia, e che cosa non si può concludere da queste misure.

```suggerimento
Se lo scarto diminuisce come $e^{-t/\tau}$, il rapporto fra due valori successivi è $e^{-1/\tau}$.
```

```suggerimento
Per il primo pianeta il rapporto è 0,74, per il secondo 0,89.
```

```risposta
Del proprio scarto il primo pianeta conserva ogni anno 74 centesimi, il secondo 89. Da ciascuno dei due rapporti si ricava un tempo, $\tau = -1/\ln 0{,}74 = 3{,}3$ anni per il primo e $\tau = -1/\ln 0{,}89 = 8{,}6$ anni per il secondo.

Se i due pianeti hanno la stessa capacità di trattenere il calore, il secondo si trova in una valle più piana, e nel modello del capitolo ciò accade quando la luce è ridotta di circa il dieci per cento. È dunque più vicino alla soglia.

Non si può concludere che stia per cambiare, poiché le misure non dicono se la valle si stia ancora spianando. Non si può nemmeno escludere che il secondo pianeta abbia soltanto un mare più profondo, che renderebbe lento il ritorno senza alcuna soglia. Un tempo di ritorno, da solo, descrive il pianeta com’è. Per distinguere i due casi occorre vedere se quel tempo *cambia*.
```

### Esercizio: Sette centesimi e dodici centesimi {#dodici}

Con il sette per cento di luce in meno la Terra del programma si raffredda e resta temperata. Si porti la diminuzione al dodici per cento. Il resto deve rimanere invariato.

```inizio
// La Terra sotto un Sole più debole del sette per cento.

// La temperatura, che parte da quella di oggi.
state T = 14.6;
// La parte di luce rimandata.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// Questa riga va corretta: il numero dopo 1361 / 4 è la luce del Sole.
T' = (1361 / 4 * 0.93 * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// Due secoli.
run 200;
// La temperatura alla fine.
show "temperatura" T;
```

```soluzione confronta=andamento
// La Terra sotto un Sole più debole del dodici per cento, che la conduce al gelo.

// La temperatura, che parte da quella di oggi.
state T = 14.6;
// La parte di luce rimandata.
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
// La luce è l’ottantotto per cento di quella attuale.
T' = (1361 / 4 * 0.88 * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
// Due secoli.
run 200;
// La temperatura alla fine.
show "temperatura" T;
```

```suggerimento
La temperatura deve scendere sotto i quaranta gradi sotto zero, dopo avere indugiato per alcuni decenni.
```

```sbagliata
state T = 14.6;
let A = 0.7 - 0.4 / (1 + exp(-(T + 8) / 5));
T' = (1361 / 4 * 0.9 * (1 - A) - 0.61 * 5.67e-8 * (T + 273) ^ 4) / 10;
run 200;
show "temperatura" T;
```

### Esercizio: Il disordine necessario {#disordine}

Nel programma il clima riceve soltanto il ritmo dell’orbita, e resta caldo. Si aggiunga il disordine con una forza di 0,3. Il resto deve rimanere invariato.

```inizio
// Un clima con due stati, sottoposto al solo ritmo.

// Lo stato del clima.
state x = 1;
// Il disordine, somma di tre onde.
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
// Questa riga va corretta: il numero che moltiplica n è la forza del disordine.
x' = x - x ^ 3 + 0.25 * cos(2 * pi * t / 100) + 0 * n;
// Duecentocinquantamila anni.
run 250;
// Lo stato alla fine.
show "stato alla fine" x;
```

```soluzione confronta=andamento
// Un clima con due stati, che il disordine rende sensibile al ritmo.

// Lo stato del clima.
state x = 1;
// Il disordine, somma di tre onde.
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
// Il ritmo e il disordine insieme.
x' = x - x ^ 3 + 0.25 * cos(2 * pi * t / 100) + 0.3 * n;
// Duecentocinquantamila anni.
run 250;
// Lo stato alla fine.
show "stato alla fine" x;
```

```suggerimento
Il clima deve passare da uno stato all’altro a ogni mezzo periodo, cioè ogni cinquantamila anni circa.
```

```sbagliata
state x = 1;
let n = sin(1.13 * t) + sin(0.71 * t + 1) + sin(1.9 * t + 2);
x' = x - x ^ 3 + 0.25 * cos(2 * pi * t / 100) + 0.1 * n;
run 250;
show "stato alla fine" x;
```

## Per approfondire {#letture}

- M. I. Budyko, *The Effect of Solar Radiation Variations on the Climate of the Earth*, «Tellus» 21 (1969), pp. 611-619; W. D. Sellers, *A Global Climatic Model Based on the Energy Balance of the Earth-Atmosphere System*, «Journal of Applied Meteorology» 8 (1969), pp. 392-400.
- G. Nicolis, I. Prigogine, *La complessità. Esplorazioni nei nuovi campi della scienza*, Einaudi, Torino 1991, pp. 261-267. L’equazione del bilancio e l’effetto delle fluttuazioni.
- P. F. Hoffman, A. J. Kaufman, G. P. Halverson, D. P. Schrag, *A Neoproterozoic Snowball Earth*, «Science» 281 (1998), pp. 1342-1346.
- R. T. Pierrehumbert, *Climate Dynamics of a Hard Snowball Earth*, «Journal of Geophysical Research» 110 (2005), D01111.
- R. Benzi, G. Parisi, A. Sutera, A. Vulpiani, *Stochastic Resonance in Climatic Change*, «Tellus» 34 (1982), pp. 10-16; C. Nicolis, *Stochastic Aspects of Climatic Transitions. Response to a Periodic Forcing*, ivi, pp. 1-9.
- V. Dakos e altri, *Slowing Down as an Early Warning Signal for Abrupt Climate Change*, «Proceedings of the National Academy of Sciences» 105 (2008), pp. 14308-14312.
- T. Tyrrell, *On Gaia*, Princeton University Press, Princeton 2013, capitolo 8.
- S. D. Ling e altri, *Global Regime Shift Dynamics of Catastrophic Sea Urchin Overgrazing*, «Philosophical Transactions of the Royal Society B» 370 (2015), 20130269.
- R. M. May, *Thresholds and Breakpoints in Ecosystems with a Multiplicity of Stable States*, «Nature» 269 (1977), pp. 471-477. Il modello del pascolo.
- *Assessment of the Northern Cod (Gadus morhua) Stock in NAFO Divisions 2J3KL in 2025*, Fisheries and Oceans Canada, documento di ricerca 2026/026. Il manuale del 2011 è M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland, p. 487.
