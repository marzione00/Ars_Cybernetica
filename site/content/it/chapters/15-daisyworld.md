---
sottotitolo: Cronache di Themis · Bellis
apertura: Il sole era sempre più forte e Bellis, la seconda serra, era sempre più fresca. Il provveditore Ilex domandò al meccanico Alnus se i fiori lo sapessero. Alnus rispose che i fiori sapevano soltanto crescere.
copertina: margherite
---

## Una parabola {#parabola}

Un essere che spendesse energia per rinfrescare il mondo la spenderebbe anche per i vicini che non fanno nulla, e lascerebbe meno discendenti di loro. L’obiezione dei biologi era diretta e sembrava decisiva. La selezione premia chi agisce a proprio vantaggio, e perché la vita regoli il pianeta gli organismi dovrebbero compiere azioni vantaggiose per tutti. Occorrerebbe un accordo fra milioni di specie, oppure un’intelligenza che le comandasse.

James Lovelock capì che non avrebbe convinto nessuno con altri esempi tratti dalla Terra, dove ogni cosa dipende da troppe altre. Gli serviva un mondo così semplice da poter essere calcolato, nel quale gli organismi fossero egoisti e ottusi quanto si voleva. Lo costruì con Andrew Watson, un giovane fisico che era stato suo allievo. L’articolo uscì nel 1983 nella rivista *Tellus*. Il titolo parlava di omeostasi biologica dell’ambiente globale, e aggiungeva che si trattava di una parabola.

Vi si racconta di un pianeta grigio, privo di mare e di nuvole, che ruota intorno a una stella simile al Sole. Come il Sole, essa diventa più luminosa con il passare del tempo. Sul pianeta crescono soltanto margherite. Alcune sono bianche, altre scure.

## Fiori bianchi, fiori scuri {#fiori}

A Themis Alnus aveva davanti la stessa scena, sotto una cupola di vetro. Ne annotò le regole, che erano quattro.

Ogni margherita cresce bene intorno ai ventidue gradi e mezzo, e non cresce affatto sotto i cinque e sopra i quaranta. Ogni margherita muore dopo qualche tempo, e lascia libero il proprio posto. I petali bianchi rimandano tre quarti della luce che ricevono, il suolo nudo ne rimanda la metà, i petali scuri un quarto. Dove la luce viene rimandata fa più fresco: una macchia di fiori bianchi è sempre più fresca della media, una di fiori scuri sempre più calda.

```figura nome=crescita
La crescita di una margherita secondo la temperatura del luogo in cui si trova. Le due varietà hanno le stesse preferenze.
```

```banco nome=margherite titolo="Il suolo della seconda serra" vista=time
// Due varietà di margherite sotto una stella di luce costante.

// La luce della stella; uno è quella per la quale la serra fu costruita.
param "luce della stella" L = 1 in 0.6..1.6;
// La parte di suolo coperta dalle bianche, in centesimi.
state w = 1;
// La parte coperta dalle scure.
state b = 1;
// Il suolo ancora libero.
let x = 100 - w - b;
// La parte di luce rimandata dall’intera serra.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// La temperatura per la quale il calore perduto è uguale alla luce assorbita.
let T = (917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// Le macchie bianche sono più fresche della media.
let W = T + 20 * (A - 0.75);
// Le macchie scure sono più calde.
let B = T + 20 * (A - 0.25);
// Le bianche nascono sul suolo libero secondo la propria temperatura, e muoiono; pochi semi giungono sempre.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - W) ^ 2) - 0.3) + 0.001 * x;
// Le scure seguono la stessa legge.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - B) ^ 2) - 0.3) + 0.001 * x;
// Il tempo necessario perché le aree smettano di cambiare.
run 100;
// La temperatura della serra alla fine.
show "temperatura della serra" T;
// Quella che si avrebbe senza fiori.
show "temperatura senza fiori" (917 * L * 0.5 / 5.67e-8) ^ 0.25 - 273;
// La temperatura delle macchie bianche.
show "temperatura delle bianche" W;
// La temperatura delle macchie scure.
show "temperatura delle scure" B;
```

Con la luce ordinaria la serra si porta a circa ventidue gradi, cinque meno di quanto sarebbe senza fiori. Il lettore sposti il cursore. A 0,8 le scure prevalgono e la temperatura è di ventiquattro gradi e mezzo, contro i dieci di un suolo nudo. A 1,2 prevalgono le bianche e la temperatura è di venti gradi, contro i quarantuno di un suolo nudo. La stella è diventata una volta e mezza più luminosa, e la serra si è raffreddata di quattro gradi.

Le ultime due righe contengono la spiegazione, per chi le osservi mentre il cursore si muove. La temperatura della serra cambia. Quella delle macchie bianche rimane sempre vicina a 17,5 gradi, quella delle scure a 27,5.

## L’equilibrio della temperatura {#equilibrio}

Due varietà che si contendono lo stesso suolo convivono soltanto se crescono con la stessa rapidità. Altrimenti la più rapida toglie all’altra i posti che si liberano. Le preferenze sono uguali, e crescere con la stessa rapidità significa trovarsi alla stessa altezza sull’arco della figura precedente, una da una parte della cima e una dall’altra. La differenza di temperatura fra le due è fissata dal colore. Le posizioni possibili sono una sola coppia.

```calcolo titolo="La temperatura di due varietà che convivono"
Si sorprenda la serra con le bianche a 17,5 gradi e le scure a 27,5, e la si riscaldi di uno. Le bianche si avvicinano alla temperatura preferita e crescono meglio, 0,95 in luogo di 0,92. Le scure se ne allontanano, e scendono a 0,88. Il suolo passa dalle scure alle bianche, la luce rimandata aumenta, la serra si raffredda. Lo scambio continua finché le due non si ritrovano dove erano. Nessun fiore ha misurato la temperatura della serra, e ciascuno ha risentito soltanto della propria.

Sia $T$ la temperatura della serra e $A$ la parte di luce rimandata. Le due varietà si trovano a

$$T_w = T + 20 (A - 0{,}75), \qquad T_b = T + 20 (A - 0{,}25)$$

e la loro differenza è $T_b - T_w = 10$ gradi in ogni caso. Se crescono con la stessa rapidità sono ugualmente lontane da 22,5, e dunque

$$T_w = 17{,}5, \qquad T_b = 27{,}5$$

La crescita vale allora $1 - 0{,}003265 \cdot 25 = 0{,}918$. Una varietà conserva la propria area quando le nascite compensano le morti, cioè quando $0{,}918 \, x = 0{,}3$. Il suolo libero è $x = 0{,}327$, un terzo circa, qualunque sia la luce.

Resta da sapere quale sia la temperatura della serra, e la si ricava dalla prima formula,

$$T = 32{,}5 - 20 A$$

Varia soltanto con la proporzione dei colori, e questa ha due limiti. Se tutto il suolo coperto è scuro si ha $A = 0{,}332$ e $T = 25{,}9$. Se è tutto bianco $A = 0{,}668$ e $T = 19{,}1$. Il bilancio del calore dice a quale luce ciò accada, ed è 0,74 nel primo caso e 1,36 nel secondo. Oltre quei valori uno dei due colori è esaurito, e non vi è più nulla da scambiare.
```

Fra le due luci estreme, una quasi doppia dell’altra, la temperatura è confinata in sette gradi. Nessuna di queste cifre compare fra le regole. Il valore di 22,5 gradi è la preferenza di un fiore, e la serra non lo raggiunge che di passaggio. La formula mostra anche la ragione del raffreddamento. Una stella più luminosa sposta il suolo verso il bianco, $A$ aumenta, e $T$ diminuisce insieme ad esso.

```figura nome=stella
La temperatura della serra mentre la stella si scalda molto lentamente, con le margherite e senza.
```

```figura nome=suolo
Il suolo coperto dalle due varietà durante la stessa storia.
```

## Due mezzi regolatori {#segni}

Ilex volle confrontare i fiori con le sfere della macchina. Nel regolatore del capitolo 1 una sola grandezza, l’altezza delle sfere, corregge in entrambi i sensi. Alnus cercò il corrispondente nella serra e trovò due correttori, ciascuno dei quali funzionava da una parte sola.

```figura nome=segni
L’effetto di ciascuna varietà quando la temperatura si allontana dalla preferita. «Riportano» indica un anello che corregge, «allontanano» uno che aggrava.
```

Una serra di soli fiori scuri, sotto una stella debole, è instabile. Un raffreddamento li riduce, il suolo schiarisce e il raffreddamento prosegue. Una serra di soli fiori bianchi è instabile sotto una stella forte. Le due varietà insieme si trattengono come le redini di un cavallo, ognuna delle quali può soltanto tirare. Quando convivono le bianche hanno troppo freddo e le scure troppo caldo, che è per entrambe la parte dell’arco in cui il loro effetto corregge.

Il paragone rivela una differenza. Il regolatore a sfere lascia uno scarto residuo: quando il carico aumenta la velocità si assesta un poco al di sotto di quella voluta, e lo scarto ha lo stesso segno del disturbo. Le margherite correggono *più* del necessario. A una luce maggiore corrisponde una temperatura minore. Nessun progettista avrebbe scelto questo comportamento, e nessuno lo ha scelto. È ciò che accade quando la grandezza regolata non è la temperatura della serra. I fiori mantengono la propria.

## La stella che si spegne {#deserto}

Nessuna serra può resistere a qualsiasi luce. Oltre un certo punto anche un suolo interamente bianco assorbe troppo calore, le bianche escono dall’arco dalla parte calda, il loro ritirarsi aggrava il riscaldamento e la serra diventa un deserto in poco tempo.

```banco nome=stella titolo="Una stella che cambia" vista=phase
// La serra mentre la stella passa lentamente da una luce a un’altra.

// La luce all’inizio.
param "luce all’inizio" a = 0.6 in 0.5..1.8;
// La luce alla fine: scambiandola con la prima la stella si spegne invece di accendersi.
param "luce alla fine" z = 1.7 in 0.5..1.8;
// La luce, che è disegnata in orizzontale.
state L = a;
// La temperatura, che è disegnata in verticale.
state T = (917 * a * 0.5 / 5.67e-8) ^ 0.25 - 273;
// Le margherite bianche, in centesimi del suolo.
state w = 0.3;
// Le margherite scure.
state b = 0.3;
// Il suolo libero.
let x = 100 - w - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// La stella impiega mille unità di tempo a cambiare.
L' = (z - a) / 1000;
// La temperatura segue prontamente il bilancio del calore.
T' = 2 * ((917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273 - T);
// Le bianche.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// Le scure.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// Tutto il cambiamento della stella.
run 1000;
// Il suolo coperto alla fine.
show "suolo coperto alla fine" w + b;
// La temperatura alla fine.
show "temperatura alla fine" T;
```

Scambiando i due cursori la stella parte forte e si indebolisce. Il percorso di ritorno è diverso da quello di andata. I fiori che erano scomparsi a una luce di circa 1,55 ricompaiono soltanto quando essa è scesa a 1,2. Il lettore che ricorda la figura del capitolo 8 riconoscerà la stessa forma. Là erano due stati dell’isola, libera dalla scheda oppure invasa, separati da due soglie diverse. Qui sono un giardino e un deserto.

```figura nome=deserto
Andata e ritorno. Fra le due soglie la stessa stella può illuminare una serra fiorita o una serra vuota.
```

Ne segue un avvertimento sull’uso della parola regolazione. La serra mantiene la propria temperatura entro pochi gradi, e chi la osservasse nel tratto centrale potrebbe credere che la mantenga sempre. Vicino al limite nulla annuncia la fine, a parte un lieve aumento della temperatura. Un sistema regolato nasconde lo sforzo che lo sostiene, e il suo cedimento appare improvviso a chi guardi soltanto la grandezza regolata. Chi avesse contato i fiori scuri si sarebbe accorto che non ve n’erano più.

## Il ventilatore {#ventilatore}

Un apprendista propose un miglioramento. Nella serra vi erano un ventilatore e una cordicella per azionarlo dall’esterno. L’angolo dei fiori scuri era afoso, le macchie bianche erano fredde. Sarebbe bastato mescolare l’aria, e tutte le piante avrebbero goduto della stessa temperatura, quella media, che era quasi perfetta. Alnus gli prese la cordicella di mano.

```figura nome=vicino
La temperatura della serra in tre mondi, che differiscono soltanto per l’effetto di un fiore su sé stesso.
```

Se ogni fiore ha la temperatura della serra, i bianchi e gli scuri crescono sempre nella stessa misura. Nessuno prevale, la proporzione fra i colori rimane quella iniziale, e la temperatura segue la stella. La regolazione esisteva perché un fiore bianco rinfrescava prima di tutto sé stesso. Quando faceva troppo caldo ciò lo avvantaggiava sui vicini, e diffondendosi rinfrescava anche la serra. Il beneficio comune era un sottoprodotto del beneficio proprio. Tolto il secondo, il primo scompare.

```banco nome=vicino titolo="Il vantaggio proprio di un fiore" vista=time
// La stessa serra, dove si può cambiare l’effetto di un fiore sulla propria temperatura.

// Di quanti gradi il colore cambia la temperatura della macchia: zero quando l’aria è mescolata.
param "effetto sul proprio posto" q = 20 in -20..20;
// La luce della stella.
param "luce della stella" L = 1.1 in 0.7..1.3;
// Le margherite bianche, in centesimi del suolo.
state w = 1;
// Le margherite scure.
state b = 1;
// Il suolo libero.
let x = 100 - w - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// La temperatura della serra.
let T = (917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// Le bianche.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// Le scure.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// Un tempo lungo.
run 300;
// La temperatura alla fine.
show "temperatura della serra" T;
// Il suolo coperto.
show "suolo coperto" w + b;
```

È sufficiente un effetto modesto. Con cinque gradi invece di venti la serra è regolata ancora, e con maggiore esattezza, in un intervallo di luce più stretto. Con un effetto di segno contrario accade l’opposto. Se un fiore bianco scaldasse il proprio posto mentre rinfresca la serra, il troppo caldo favorirebbe gli scuri, che scaldano la serra ancora di più. La stessa concorrenza, con gli stessi fiori egoisti, spingerebbe il pianeta al margine del tollerabile e ve lo terrebbe.

La parabola risponde all’obiezione dei biologi, e la risposta ha una condizione. Una regolazione planetaria può nascere fra organismi che si curano soltanto di sé, quando ciò che giova al singolo giova anche all’insieme, e nella stessa direzione. Tyrrell ha insistito su questo punto. Per il colore di una pianta la condizione è ragionevole, poiché un’ombra e un riflesso restano nel luogo in cui si formano. Per un gas non lo è. L’anidride carbonica che un albero sottrae all’aria viene mescolata in poche settimane con quella di un intero emisfero, e l’albero respira la stessa aria dei propri concorrenti. Nell’atmosfera il ventilatore è sempre acceso.

## Adattarsi oppure regolare {#adattarsi}

La dottoressa Silene sollevò un’altra difficoltà. Le margherite dell’articolo preferiscono per l’eternità ventidue gradi e mezzo. Nel capitolo precedente si era visto che gli esseri viventi si adattano all’ambiente in cui si trovano, e che a questo si deve gran parte della loro buona accoglienza. Domandò che cosa sarebbe accaduto a margherite capaci di fare lo stesso.

Nel 1998 David Robertson e Jennifer Robinson eseguirono il calcolo. Lasciarono che la temperatura preferita si spostasse verso quella presente. La regolazione si indebolì, e con un adattamento rapido e senza limiti scomparve. Un fiore adatto a qualunque temperatura non ha più ragione di opporsi.

```figura nome=cedere
La temperatura del pianeta con margherite che cambiano preferenza, a tre velocità diverse.
```

```banco nome=adattarsi titolo="Fiori che si adattano" vista=time
// Margherite la cui temperatura preferita si sposta verso quella presente, sotto una stella che si scalda.

// Con quale rapidità la preferenza si sposta; zero sono le margherite del 1983.
param "rapidità di adattamento" k = 0 in 0..0.1;
// Le margherite bianche, in centesimi del suolo.
state w = 10;
// Le margherite scure.
state b = 55;
// La temperatura preferita.
state m = 22.5;
// La luce passa da 0,8 a 1,2.
let L = 0.8 + 0.4 * t / 500;
// Il suolo libero.
let x = 100 - w - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// La temperatura della serra.
let T = (917 * L * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// Le bianche.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (m - T - 20 * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// Le scure.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (m - T - 20 * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// La preferenza insegue la temperatura.
m' = k * (T - m);
// Il tempo in cui la stella si scalda.
run 500;
// La temperatura della serra alla fine.
show "temperatura della serra" T;
// Il suolo coperto alla fine.
show "suolo coperto" w + b;
```

Due significati della parola successo si trovano così opposti. Le margherite che si adattano rapidamente coprono il suolo quanto le altre, e sopravvivono a stelle che ucciderebbero le altre. Il loro pianeta raggiunge temperature di sessanta gradi e più, superiori a quelle di un pianeta senza vita. La vita vi prospera e non regola nulla. Chi giudicasse la salute di quel mondo dall’abbondanza dei fiori lo troverebbe eccellente.

Lenton e Lovelock risposero nel 2000 che nessun organismo può adattarsi senza limiti. L’acqua gela e bolle, le proteine si disfano, e ogni spostamento della preferenza ha un costo. Introducendo questi vincoli la regolazione ritorna. La disputa si è trasformata in una domanda più precisa e più utile, che riguarda le velocità. Dove l’adattamento è rapido rispetto alla concorrenza gli organismi seguono l’ambiente, dove è lento lo trattengono. I batteri delle sorgenti calde suggeriscono che su milioni di anni l’adattamento abbia pochi limiti fra lo zero e gli ottanta gradi.

```avanzato titolo="Fiori grigi, privi di effetto"
Una terza obiezione riguarda gli opportunisti. Produrre un pigmento costa qualcosa, e un fiore dello stesso colore del suolo potrebbe risparmiarlo e godere della temperatura prodotta dagli altri. Si aggiunga una varietà grigia, che rimanda metà della luce, e si faccia pagare alle altre due una frazione $c$ della loro crescita.

Si cominci da $c = 0$, quando il pigmento è gratuito. I grigi hanno la temperatura della macchia media. Convivono con le bianche quando le due temperature sono ugualmente lontane da 22,5, e poiché la differenza è adesso di cinque gradi si ha $T_w = 20$ e $T_g = 25$. La temperatura della serra resta confinata, in un intervallo ancora più stretto. Con la luce 1,2 il calcolo dà 22,9 gradi.

Il pigmento costi ora un decimo della crescita, $c = 0{,}1$. Alla pari le bianche perderebbero, e possono restare soltanto dove i grigi crescono peggio di un decimo. Ciò accade quando esse si trovano a 23,1 gradi, quasi alla temperatura preferita, e i grigi a 28,1. La serra si assesta a 26,3. Con $c = 0{,}2$ le due varietà si trovano a 25,9 e a 30,9, e la serra a 29,5. È il calore stesso a pagare alle bianche il loro costo, perché nuoce di più a chi non se ne difende.

La regolazione resiste agli opportunisti e diventa meno esatta, e ne risente tanto più quanto più costa contribuirvi. La ragione è ancora quella del ventilatore. Il fiore bianco riceve una parte del beneficio che i grigi non ricevono.
```

## Il valore di un mondo inventato {#paragone}

| Aspetto | Il regolatore a sfere | L’omeostato | La serra delle margherite |
| --- | --- | --- | --- |
| Sede del valore di riferimento | Nella posizione delle sfere | Nel limite del selettore | Nella temperatura che ogni fiore preferisce |
| Misura dello scarto | Le sfere | Il galleggiante | Nessuno, ogni fiore cresce secondo il proprio calore |
| Elemento che agisce | Una valvola | Un cambiamento a caso | Il suolo coperto da ciascun colore |
| Quale scarto rimane | Dello stesso segno del disturbo | Nessuno, a ricerca conclusa | Di segno opposto al disturbo |
| Causa di distruzione | Un ritardo | Troppi collegamenti | Il mescolamento dell’aria, l’adattamento, una stella troppo forte |

La prima riga è quella che conta per l’ipotesi di Gaia. Un regolatore ha bisogno di un riferimento, e chi afferma che la Terra si regola deve dire dove esso sia scritto. Nella parabola è scritto nei fiori, ripetuto milioni di volte, e la serra non ne contiene una copia. Una regolazione senza regolatore è possibile, e non viola alcuna legge della biologia.

Quanto alla Terra, la parabola non prova che ciò accada. Il suo autore non lo pretendeva. Sulla Terra il colore della vegetazione ha un effetto misurabile sul clima, e non sempre del segno che si vorrebbe. I boschi scuri del nord coprono la neve chiara e scaldano la propria regione. La temperatura dell’intero pianeta dipende in misura maggiore dai gas dell’aria, per i quali la condizione del modello non è soddisfatta. Chi cerca un termostato dovrà studiare l’anidride carbonica, e domandarsi se possa esistere un anello che nessuno guadagni a chiudere.

## Dall’isola alla Terra {#terra}

Le margherite di Bellis hanno alcuni parenti sulla Terra, e nessuno è docile come loro. Una foresta di conifere è scura e scalda i dintorni della neve che copre. Una foresta tropicale fa salire molta acqua nell’aria, si copre di nuvole e in questo modo si raffredda. Un deserto chiaro rimanda la luce, riscalda poco l’aria che gli sta sopra e resta senza pioggia.

```figura nome=isola_15
Il quindicesimo anello dell’isola, Bellis, e ciò che vi corrisponde sulla Terra.
```

In ciascuno di questi casi il colore o il respiro delle piante modifica il luogo in cui esse stesse vivono, e la prima condizione della parabola è rispettata. La seconda, che il vantaggio dell’individuo vada nella direzione utile all’insieme, va controllata caso per caso, e spesso manca. Sulla Terra la regolazione delle margherite è possibile per regioni, e non è stata dimostrata per il pianeta intero.

Il segno stesso può dipendere dal luogo. Chi abbatte una foresta schiarisce il suolo, che rimanda più luce, e toglie all’aria l’acqua che le foglie vi versavano. Il primo effetto raffredda e il secondo riscalda. Ai tropici prevale il secondo, e il clima più asciutto può impedire alla foresta di ricrescere. Nel nord, dove la neve sarebbe coperta dagli alberi, prevale il primo. La stessa azione, compiuta a due latitudini, spinge la temperatura in due direzioni.

## La terza serra {#terza}

In Hedera, dove cresceva una sola varietà di piante di un verde scuro, le foglie erano cadute al nono giorno. In Bellis le bianche tenevano ancora. Alnus credette di avere capito, e scese a verificare Bryum, la terza, aspettandosi di trovarla nelle condizioni della prima. Non vi erano fiori di alcun genere. Vi erano vasche d’acqua, un mucchio di pietre scure scese dal Tifone, muschi e alghe, e in un angolo la stufa, che bruciava lentamente e che nessuno poteva più raggiungere.

Il termometro appeso dietro il vetro segnava qualche grado più del solito. Il giorno dopo ne segnava qualcuno di meno, e così il seguente. La temperatura scendeva verso quella ordinaria con una lentezza estrema, come se qualcuno la stesse correggendo e avesse tutto il tempo che voleva. Alnus guardò le pietre. Dove l’acqua le bagnava erano coperte di una crosta bianca. Al momento della chiusura non c’era.

## Esercizi {#esercizi}

### Esercizio: Colori meno contrastati {#meno_contrasto}

In un’altra serra le margherite bianche rimandano 0,65 della luce e le scure 0,35. Le altre regole sono immutate. Si calcolino le temperature delle due varietà quando convivono, la parte di suolo libero e le temperature estreme della serra. Si confronti l’intervallo ottenuto con quello delle margherite del testo, e si dica se la serra è regolata meglio.

```suggerimento
La differenza di temperatura fra le due varietà è $20 \cdot (0{,}65 - 0{,}35) = 6$ gradi, e le due sono ugualmente lontane da 22,5.
```

```suggerimento
La temperatura della serra è $T = T_w - 20(A - 0{,}65)$, dove $A$ si calcola con il suolo coperto tutto di un colore.
```

```risposta
Le due varietà distano $20 \cdot 0{,}3 = 6$ gradi, e si trovano a 19,5 e a 25,5. Essendo entrambe più vicine alla temperatura preferita crescono meglio, $1 - 0{,}003265 \cdot 9 = 0{,}971$, e lasciano meno suolo libero, $0{,}3 / 0{,}971 = 0{,}309$.

Si ottiene ancora $T = 32{,}5 - 20A$. Con tutto il suolo coperto scuro $A = 0{,}691 \cdot 0{,}35 + 0{,}309 \cdot 0{,}5 = 0{,}396$ e $T = 24{,}6$. Con tutto il suolo bianco $A = 0{,}604$ e $T = 20{,}4$. L’intervallo è di quattro gradi invece di sette, e la temperatura è dunque più costante.

Le luci corrispondenti sono 0,80 e 1,16, contro 0,74 e 1,36. La regolazione è più esatta e cede prima. Colori più simili producono differenze minori di temperatura, e offrono anche meno mezzi per contrastare la stella. Un regolatore si giudica da entrambe le cose, da quanto si avvicina al valore e da quali disturbi sa sopportare.
```

### Esercizio: Un solo colore {#un_colore}

Una serra ospita soltanto margherite scure, e la stella è debole, tanto che la temperatura è inferiore a quella preferita. Si segua l’anello che va dalla temperatura al suolo coperto e ritorna alla temperatura, indicando il segno di ogni passaggio, e si dica se corregge o se aggrava. Si ripeta il ragionamento quando la temperatura è superiore a quella preferita. Si spieghi infine perché la serra possa trovarsi in due stati diversi sotto la stessa stella debole.

```suggerimento
Più suolo coperto di scuro significa meno luce rimandata, e quindi una temperatura maggiore. Questo segno non cambia mai.
```

```suggerimento
Cambia il segno del primo passaggio. Sotto la temperatura preferita un aumento favorisce la crescita, sopra la ostacola.
```

```risposta
Si entri nella serra quando fa freddo e vi è un solo fiore. Il fiore assorbe luce e riscalda la propria macchia, un seme vicino riesce a germogliare, e i fiori che riscaldano sono due. Sotto la temperatura preferita un aumento della temperatura aumenta il suolo coperto, e questo aumenta la temperatura. I segni sono entrambi positivi, e l’anello aggrava ogni variazione.

Continuando la serra oltrepassa la temperatura preferita, e l’anello, che è il medesimo, cambia natura. Un aumento riduce ora il suolo coperto, e ciò abbassa la temperatura. Un segno è negativo, e l’anello corregge.

Sotto una stella debole la serra può essere deserta e fredda, e restare tale perché fa troppo freddo per nascere. Può anche essere fiorita e calda, poiché i fiori mantengono il calore di cui hanno bisogno. Fra i due stati l’anello che aggrava rende instabile ogni condizione intermedia. Il secondo stato esiste finché l’effetto dei fiori basta a tenere la temperatura dalla parte in cui l’anello corregge.
```

### Esercizio: Accendere il ventilatore {#accendere}

Si modifichi il programma in modo che l’aria della serra sia mescolata, e che ogni fiore abbia la temperatura media. Il resto deve rimanere invariato.

```inizio
// Una serra regolata da margherite che rinfrescano o scaldano il proprio posto.

// Questa riga va corretta: è l’effetto di un fiore sul proprio posto, in gradi.
let q = 20;
// Le margherite bianche, in centesimi del suolo.
state w = 1;
// Le margherite scure.
state b = 1;
// Il suolo libero.
let x = 100 - w - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// La temperatura della serra, con una stella più forte dell’ordinario.
let T = (917 * 1.1 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// Le bianche.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// Le scure.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// Un tempo lungo.
run 200;
// La temperatura alla fine.
show "temperatura della serra" T;
```

```soluzione confronta=andamento
// La stessa serra con l’aria mescolata, nella quale nessun colore prevale.

// Nessun effetto sul proprio posto.
let q = 0;
// Le margherite bianche, in centesimi del suolo.
state w = 1;
// Le margherite scure.
state b = 1;
// Il suolo libero.
let x = 100 - w - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
// La temperatura della serra, con una stella più forte dell’ordinario.
let T = (917 * 1.1 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// Le bianche.
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
// Le scure.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// Un tempo lungo.
run 200;
// La temperatura alla fine.
show "temperatura della serra" T;
```

```suggerimento
La temperatura deve salire a circa 34 gradi, quella di una serra senza fiori.
```

```sbagliata
let q = 10;
state w = 1;
state b = 1;
let x = 100 - w - b;
let A = (0.5 * x + 0.75 * w + 0.25 * b) / 100;
let T = (917 * 1.1 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
w' = w * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.75)) ^ 2) - 0.3) + 0.001 * x;
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - q * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
run 200;
show "temperatura della serra" T;
```

### Esercizio: Una serra di soli fiori scuri {#soli_scuri}

Nel programma mancano le margherite bianche, e la serra si scalda troppo. Si corregga la velocità delle scure in modo che muoiano due volte più rapidamente, con una perdita di 0,6 invece di 0,3. Il resto deve rimanere invariato. Si osservi poi che la temperatura diminuisce, e che nessun fiore la sta regolando.

```inizio
// Una serra con una sola varietà, scura, sotto una stella ordinaria.

// Le margherite scure, in centesimi del suolo.
state b = 30;
// Il suolo libero.
let x = 100 - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.25 * b) / 100;
// La temperatura della serra.
let T = (917 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// Questa riga va corretta: l’ultimo numero fra parentesi è la perdita.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.3) + 0.001 * x;
// Un tempo sufficiente.
run 60;
// La temperatura alla fine.
show "temperatura della serra" T;
```

```soluzione confronta=andamento
// La stessa serra, con fiori che muoiono due volte più rapidamente.

// Le margherite scure, in centesimi del suolo.
state b = 30;
// Il suolo libero.
let x = 100 - b;
// La parte di luce rimandata.
let A = (0.5 * x + 0.25 * b) / 100;
// La temperatura della serra.
let T = (917 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
// La perdita è raddoppiata.
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.6) + 0.001 * x;
// Un tempo sufficiente.
run 60;
// La temperatura alla fine.
show "temperatura della serra" T;
```

```suggerimento
La crescita e la perdita sono le due quantità sottratte dentro la parentesi più grande.
```

```sbagliata
state b = 30;
let x = 100 - b;
let A = (0.5 * x + 0.25 * b) / 100;
let T = (917 * (1 - A) / 5.67e-8) ^ 0.25 - 273;
b' = b * (x / 100 * max(0, 1 - 0.003265 * (22.5 - T - 20 * (A - 0.25)) ^ 2) - 0.45) + 0.001 * x;
run 60;
show "temperatura della serra" T;
```

## Per approfondire {#letture}

- A. J. Watson, J. E. Lovelock, *Biological Homeostasis of the Global Environment: The Parable of Daisyworld*, «Tellus» 35B (1983), pp. 284-289.
- D. Robertson, J. Robinson, *Darwinian Daisyworld*, «Journal of Theoretical Biology» 195 (1998), pp. 129-134.
- T. M. Lenton, J. E. Lovelock, *Daisyworld Is Darwinian: Constraints on Adaptation Are Important for Planetary Self-Regulation*, «Journal of Theoretical Biology» 206 (2000), pp. 109-114.
- A. J. Wood, G. J. Ackland, J. G. Dyke, H. T. P. Williams, T. M. Lenton, *Daisyworld: A Review*, «Reviews of Geophysics» 46 (2008), RG1001.
- T. Tyrrell, *On Gaia*, Princeton University Press, Princeton 2013, capitolo 2, sui limiti del modello.
- J. A. Foley e altri, *Green Surprise? How Terrestrial Ecosystems Could Affect Earth’s Climate*, «Frontiers in Ecology and the Environment» 1 (2003), pp. 38-44.
