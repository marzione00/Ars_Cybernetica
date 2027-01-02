---
sottotitolo: Cronache di Themis · Dione
apertura: Lo scrivano Cyperus aprì i registri di due isolotti alla stessa pagina. Per dodici anni le capre dell’uno e dell’altro erano state in numero uguale, poi su Dione erano sbarcati due cani. Il provveditore Ilex domandò quale effetto potessero avere due cani su trecento capre.
copertina: dione
---

## Le capre di Juan Fernández {#levrieri}

Il navigatore Juan Fernández aveva lasciato un caprone e una capra su un’isola del Pacifico, e i loro discendenti l’avevano riempita. Da allora il numero delle capre oscillava fra l’abbondanza e la carestia, e restava vicino a quello che il pascolo poteva nutrire. Quando gli Spagnoli si accorsero che i corsari inglesi vi si rifornivano di carne, sbarcarono una coppia di levrieri con il compito di sterminarle. La storia si leggeva in una *Dissertazione sulle leggi per i poveri*, apparsa a Londra nel 1786 senza il nome dell’autore. L’aveva scritta Joseph Townsend, parroco di Pewsey nel Wiltshire, che era anche medico e geologo.

I cani si moltiplicarono in proporzione al cibo, e le capre diminuirono. Molte si ritirarono sulle rocce più scoscese, dove i cani non potevano seguirle, e ne scendevano soltanto per un pasto affrettato. Furono catturate le meno prudenti, e fra i cani si nutrirono soltanto i più forti e i più attenti. Si stabilì così, secondo Townsend, un nuovo genere di equilibrio fra le due specie.

Il racconto serviva a una tesi politica. Townsend chiedeva l’abolizione dei sussidi, e sosteneva che la fame avrebbe reso laboriosi i poveri come aveva reso vigili le capre. Per le capre citava i viaggi di William Dampier e per i cani quelli di Antonio de Ulloa, e non risulta che avesse visto l’isola. Tolta la tesi, che non segue dalle premesse, rimangono tre osservazioni che l’ecologia avrebbe impiegato un secolo e mezzo a mettere in equazioni: il predatore limita la preda, la preda limita il predatore, e un rifugio impedisce che la prima scompaia trascinando con sé il secondo.

## Il registro di Dione {#registro}

Cyperus collocò i due registri uno accanto all’altro. Galatea e Dione erano uguali per superficie e per erba, e nello stesso anno vi erano state lasciate dieci capre. Fino al dodicesimo anno le due colonne riportavano gli stessi numeri.

```figura nome=registri
Le capre di Galatea e quelle di Dione, contate ogni quattro anni. Le linee sono quelle delle equazioni descritte più avanti.
```

Il cuoco Laurus propose di portare via i cani, e di riavere su Dione le quattrocento capre che vi spettavano. Il meccanico Alnus, che aveva visitato entrambe le isole, si oppose. Su Galatea le capre avevano brucato l’erba fino alla radice, e l’acqua delle piogge scendeva torbida; su Dione l’erba arrivava al ginocchio, vi crescevano degli arbusti, e il ruscello era limpido. Quel pomeriggio la pilota Posidonia vi accompagnò Ilex e Cyperus. Contarono trentotto capre, quasi tutte sulle rocce, e due cani molto magri, discendenti dei primi.

Ilex chiese a Cyperus di scrivere la più semplice coppia di regole capace di produrre una storia simile. Le capre, da sole, aumentano del 40% all’anno. Ogni cane uccide in un anno una parte fissa di quelle presenti, il 5%. Dieci capre uccise sostengono un cane in più. I cani, senza capre, diminuiscono rapidamente.

```banco nome=cani titolo="Le regole più semplici" vista=time
// Capre e cani che non conoscono altro limite che sé stessi.

// La parte delle capre presenti che un cane uccide in un anno.
param "caccia di un cane" p = 0.05 in 0.02..0.1;
// Le capre del dodicesimo anno.
state C = 303;
// I due cani appena sbarcati.
state D = 2;
// Le capre crescono di due quinti all’anno, e perdono quelle uccise.
C' = 0.4 * C - p * C * D;
// Dieci capre uccise danno un cane, e senza capre i cani diminuiscono.
D' = 0.1 * p * C * D - 0.6 * D;
// Sessant’anni.
run 60;
// Il numero medio delle capre.
show "capre, in media" mean(C, 60);
// Il numero medio dei cani.
show "cani, in media" mean(D, 60);
```

La storia ha la forma cercata. Con molte capre i cani aumentano, e continuano ad aumentare per qualche tempo dopo che le capre hanno cominciato a diminuire; trovano poi un’isola quasi vuota, e muoiono di fame. Le poche capre rimaste si moltiplicano indisturbate, e il ciclo ricomincia dopo circa sedici anni. Nessuna delle due specie segue un calendario. Il ritmo nasce dal ritardo con cui ciascuna risponde all’altra, come nel branco del capitolo 11 nasceva dal ritardo dell’erba.

## La pesca dell’Adriatico {#adriatico}

Le stesse equazioni erano state scritte due volte, a un anno di distanza, da persone che non si conoscevano. Nel 1925 le pubblicò Alfred Lotka, un chimico che lavorava per una compagnia di assicurazioni di New York, in un libro sui fondamenti fisici della biologia. Nello stesso anno lo zoologo Umberto D’Ancona mostrò a Vito Volterra, uno dei maggiori matematici italiani e suo futuro suocero, alcune statistiche dei mercati del pesce di Trieste, Fiume e Venezia.

```figura nome=adriatico
La quota di squali e razze nel pesce venduto al mercato di Fiume, secondo i dati di D’Ancona.
```

Durante la guerra la pesca si era quasi fermata, e ci si poteva attendere che tutti i pesci ne traessero vantaggio. Erano invece aumentati, in proporzione, gli squali e le razze, che si nutrono degli altri. Alla ripresa della pesca la loro quota ritornò ai valori precedenti. Volterra trovò la spiegazione in una proprietà delle proprie equazioni.

```figura nome=orbite
Capre e cani secondo le regole del banco precedente. Ogni punto è una coppia di numeri, e il tempo si percorre lungo le curve in senso antiorario.
```

Le oscillazioni dipendono dall’inizio, e le medie no. In un ciclo completo i cani ritornano al numero di partenza, e questo è possibile soltanto se in media le capre sono state quante ne occorrono per mantenerli. Quel numero è fissato dai bisogni dei cani. Per la stessa ragione la media dei cani è fissata dalla crescita delle capre. La conclusione contrasta con l’intuito: se le capre diventassero più prolifiche aumenterebbe la media dei cani, e quella delle capre resterebbe la stessa.

```calcolo titolo="Le medie di un ciclo"
In un anno con 150 capre i cani crescono di un sesto circa. In un anno con 90 diminuiscono di un settimo, e ritornano al numero che avevano. Trenta capre in più e trenta in meno, rispetto a 120, si compensano con esattezza. Un ciclo intero è composto di molti anni, abbondanti e scarsi, e riconduce i cani al punto di partenza: gli eccessi e i difetti, misurati da 120, devono dunque dare somma zero. La media delle capre è 120, e per saperlo non è stato necessario conoscere la forma della curva.

Siano $x$ le prede e $y$ i predatori, con

$$x' = x (r - a y), \qquad y' = y (b x - m)$$

La seconda equazione si può scrivere $(\log y)' = b x - m$. Integrando su un ciclo di durata $T$ il primo membro si annulla, perché $y$ ritorna al valore iniziale. Ne segue

$$\frac{1}{T} \int_0^T x \, dt = \frac{m}{b}$$

e, con lo stesso ragionamento sulla prima, la media di $y$ è $r / a$. Con i valori del banco sono 120 capre e 8 cani. La media di ciascuna specie è scritta nell’equazione dell’altra.

La pesca sottrae ogni anno una parte $f$ di entrambe le specie. Il ritmo delle prede diventa $r - f$, la perdita dei predatori $m + f$, e le medie si spostano in

$$\bar{x} = \frac{m + f}{b}, \qquad \bar{y} = \frac{r - f}{a}$$

Con più pesca i predatori hanno bisogno di più prede per mantenersi, e quindi le prede sono in media più numerose. I predatori sono meno. Il risultato, che Volterra chiamò legge della perturbazione delle medie, vale finché $f < r$. Oltre quel punto scompaiono entrambi.
```

```figura nome=sforzo
Le medie delle prede e dei predatori secondo l’intensità della pesca, con i valori del banco seguente.
```

```banco nome=pesca titolo="Le medie dell’Adriatico" vista=time
// Pesci e squali di un mare dal quale si prende ogni anno una parte di entrambi.

// La parte dei pesci di ogni specie che viene pescata in un anno.
param "pesca" f = 0.5 in 0..0.9;
// Le prede dopo alcuni anni senza barche, in unità del modello.
state N = 0.6;
// I predatori, nella stessa unità.
state S = 0.25;
// Le prede raddoppierebbero in pochi mesi, e perdono i mangiati e i pescati.
N' = N * (1 - 3.6 * S) - f * N;
// I predatori vivono delle prede, e vengono pescati nella stessa proporzione.
S' = S * (N - 0.5) - f * S;
// Sessant’anni.
run 60;
// La quota dei predatori nel pescato, in media.
show "quota di squali e razze" mean(S, 60) / (mean(S, 60) + mean(N, 60));
```

Con metà dei pesci presa ogni anno i predatori sono il 12% del pescato, e con un decimo circa il 30%. I valori del banco sono stati scelti perché il primo numero coincidesse con quello di Fiume nel 1914. Il secondo è una conseguenza, e si colloca fra la media degli anni di guerra e il massimo del 1918. L’accordo va preso con cautela. Un mercato registra il pesce venduto, e la guerra aveva cambiato anche le barche, le acque frequentate e i prezzi.

Nel 1868 comparve in California una cocciniglia australiana, che in vent’anni ridusse gli agrumeti in condizioni tali che molti proprietari bruciavano gli alberi. Nell’inverno fra il 1888 e il 1889 fu introdotta una coccinella che se ne nutre, e l’insetto cessò di essere un problema. Negli anni Quaranta, nella valle di San Joaquin, il DDT venne usato contro altri parassiti. La coccinella scomparve dai frutteti. La cocciniglia ritornò. La legge di Volterra ha conosciuto applicazioni più severe di quella per cui era nata: un insetticida che colpisce la preda e il predatore si comporta come una rete da pesca, e accresce la media della specie che si voleva eliminare.

## La sazietà e il pascolo {#sazieta}

Alnus eseguì una prova alla quale Cyperus non aveva pensato. Tolse per un istante metà delle capre del modello, come avrebbe potuto fare un inverno, e il ciclo che seguì fu diverso dal precedente e non vi ritornò più. Un sistema che conserva la traccia di ogni urto non possiede un ciclo proprio, mentre i cicli osservati in natura mantengono a lungo la stessa ampiezza. Le regole erano troppo semplici in due punti. Alle capre non era stato imposto alcun limite in assenza dei cani, mentre su Galatea il limite esisteva ed era quattrocento; a ogni cane veniva attribuito un appetito proporzionale alle capre presenti, come se con mille capre potesse divorarne cinquanta all’anno.

Nel 1963 Michael Rosenzweig e Robert MacArthur corressero entrambi i punti, e studiarono il risultato con un disegno. Nel piano delle capre e dei cani si traccia la linea lungo la quale le capre non variano, poi quella lungo la quale non variano i cani. Le due linee, che si chiamano *isocline*, dividono il piano in regioni nelle quali si conosce la direzione del movimento.

```figura nome=isocline
Le isocline di capre e cani con due quantità d’erba. La cima della linea delle capre si sposta verso destra quando l’erba aumenta.
```

La linea delle capre ha la forma di una gobba. A destra della cima le capre sono frenate soprattutto dall’erba, e ogni capra in più rende il branco meno capace di sostenere cani. A sinistra avviene il contrario: i cani sono sazi, e ciascuna capra è protetta dal numero delle altre. Se le capre necessarie ai cani cadono a destra della cima ogni scostamento si smorza. Se cadono a sinistra lo scostamento si amplifica, finché la traiettoria raggiunge un anello che non dipende dall’inizio.

```banco nome=dione titolo="Capre, cani ed erba" vista=phase
// L’isola di Dione, dove l’erba è limitata e un cane non può mangiare più di otto capre all’anno.

// Le capre per le quali c’è erba.
param "erba, in capre" K = 400 in 100..800;
// Le capre del dodicesimo anno.
state C = 303;
// I due cani.
state D = 2;
// Le capre che un cane prende in un anno: otto al massimo, quattro quando ne trova cento.
let presa = 8 * C / (C + 100);
// Le capre crescono finché c’è erba, e perdono quelle prese.
C' = 0.4 * C * (1 - C / K) - presa * D;
// Sette capre mantengono un cane, e senza capre i cani diminuiscono.
D' = 0.14 * presa * D - 0.6 * D;
// Più di un secolo.
run 120;
// Il numero medio delle capre, quando il corso si è stabilito.
show "capre, in media" mean(C, 80);
// Il numero medio dei cani.
show "cani, in media" mean(D, 80);
```

Con erba per quattrocento capre il modello attraversa il registro di Dione. Dopo l’arrivo dei cani dà 321 capre, poi 231, 63 e 27, e nel trentesimo anno 38, quante ne erano state contate quel pomeriggio. Il ciclo si ripete ogni ventisette anni, e se lo si disturba vi ritorna. Con erba per duecentocinquanta le oscillazioni si spengono, e rimangono 115 capre e meno di sei cani.

```calcolo titolo="La cima della gobba"
Si domandi quanti cani un branco possa nutrire senza diminuire. Con 50 capre la risposta è 6,6 cani, con 150 è 7,8, con 250 è di nuovo 6,6. I branchi piccoli crescono poco, quelli grandi trovano poca erba, e il massimo sta nel mezzo.

Da quale parte del massimo ci si trovi decide di tutto. Si tolgano alcune capre a un branco di 250. Quello rimasto può nutrire più cani di prima, quelli presenti sono troppo pochi per contenerlo, e le capre ritornano. Si tolgano a un branco di 100. Quello rimasto può nutrirne meno, i cani presenti sono troppi, e le capre diminuiscono ancora. Il medesimo disturbo viene corretto a destra della cima e ingrandito a sinistra.

Un cane prende in un anno $c \, x / (x + h)$ capre, con $c = 8$ e $h = 100$. Le capre non variano dove

$$y = \frac{r}{c} \left(1 - \frac{x}{K}\right) (x + h)$$

che è una parabola con la cima in $x = (K - h) / 2$, cioè a 150 capre quando $K = 400$. I cani non variano quando $e c x / (x + h) = m$, e quindi per

$$x^* = \frac{m h}{e c - m}$$

Con $e = 0{,}14$ e $m = 0{,}6$ sono 115 capre, qualunque sia l’erba. Aumentando l’erba la cima si sposta verso destra, e il punto di equilibrio rimane dov’era. Esso è stabile se $x^*$ supera la cima, cioè se

$$K < 2 x^* + h \approx 331$$

Dione, con $K = 400$, si trova poco oltre. Le capre si trovano a sinistra della cima, e l’abbondanza dell’erba è ciò che ve le ha portate.
```

## Il paradosso dell’arricchimento {#arricchimento}

Se si concima il pascolo la cima si sposta verso destra, e l’equilibrio che era stabile cessa di esserlo. Rosenzweig ricavò questa conseguenza dal proprio disegno, e nel 1971 ne fece il titolo di un articolo.

```figura nome=arricchimento
Il numero minimo e il numero massimo delle capre in un ciclo, secondo la quantità d’erba.
```

Con il doppio dell’erba il branco di Dione passerebbe da quasi ottocento capre a meno di una, e l’abbondanza lo farebbe scomparire. Le equazioni contano le capre come se fossero un liquido, e un minimo di mezza capra significa che le capre si sono estinte. Il capitolo 11 ha mostrato che con numeri così piccoli decide il caso.

Il passaggio dalla quiete all’oscillazione è stato osservato in laboratorio. Nel 2000 un gruppo dell’Università Cornell fece crescere alghe e rotiferi, che se ne nutrono, in recipienti dove il liquido veniva rinnovato di continuo. Con un ricambio lento e con uno rapido le due popolazioni rimanevano ferme, con uno intermedio oscillavano, come il modello aveva indicato. All’aperto le conferme sono rare, e molti laghi arricchiti dai concimi non oscillano affatto. Una delle spiegazioni proposte è che vi prosperino alghe che gli animali non riescono a mangiare, e che sottraggono il nutrimento alle altre.

Nelle foreste del Canada settentrionale le lepri diventano numerose circa ogni dieci anni, e le linci le seguono. È il ciclo più celebre della natura, e contiene un avvertimento. Per otto anni Charles Krebs e i suoi collaboratori separarono le due cause possibili, il cibo e i predatori, su terreni di un chilometro quadrato vicino al lago Kluane.

```figura nome=lepri
La densità delle lepri a Kluane, in media durante il massimo e la discesa del ciclo.
```

Cibo e predatori agiscono insieme, e l’effetto congiunto supera di molto il prodotto dei due. Le lepri diminuirono comunque, con qualche ritardo, anche nel terreno difeso e nutrito. I rapaci vi entravano dall’alto, e le lepri potevano uscirne. Una curva che somiglia a quella di Volterra non dimostra che la causa sia quella di Volterra.

## Rifugi e inseguimenti {#rifugi}

Georgij Gause, un biologo di Mosca di ventitré anni, cercò nel 1934 le oscillazioni in una provetta. Come preda scelse un paramecio, come predatore un altro essere di una sola cellula, il *Didinium*, che divora i parameci interi. Non vide alcuna oscillazione. Il predatore trovò tutte le prede, le mangiò e morì di fame. Quando sul fondo c’era un sedimento nel quale i parameci potevano nascondersi, a scomparire era soltanto il predatore. Per ottenere un’oscillazione Gause dovette aggiungere ogni tre giorni un individuo per specie.

Ventiquattro anni dopo la soluzione venne da un vassoio di arance. Carl Huffaker allevava all’Università della California un acaro che si nutre della buccia e un altro acaro che caccia il primo. Con poche arance vicine il predatore sterminava la preda. Huffaker ne dispose centoventi, coperte in modo che ciascuna offrisse un ventesimo della superficie, le separò con strisce di vaselina che ostacolavano il cammino dei predatori, e aggiunse dei bastoncini dai quali le prede potevano lasciarsi portare dall’aria appese a un filo di seta. Sulle singole arance le prede venivano sterminate come prima. Sul vassoio le due specie attraversarono tre oscillazioni complete.

```figura nome=vassoio
Centoventi arance seguite per novanta settimane con le regole del banco. Il colore indica quali acari si trovano su ciascuna.
```

```banco nome=arance titolo="L’inseguimento sul vassoio" vista=archipelago
// Prede che cercano un’arancia vuota, e predatori che cercano le prede.

// Le arance del vassoio.
param "arance" n = 120 in 3..200;
// Il ritmo con il quale i predatori raggiungono le arance che hanno prede.
param "rapidità dei predatori" h = 3 in 1..10;
// Duecento settimane.
let V = pursuit(n, 2, h, 0.7);
// Le settimane per le quali vi sono stati predatori da qualche parte.
show "settimane con i predatori" lasting(V);
// Le arance con le prede nelle ultime cento settimane.
show "arance con le prede" grazed(V);
```

Con dieci arance i predatori durano in media sei settimane, con trenta ventuno, con centoventi le due specie sono sempre presenti alla fine delle duecento. Su nessuna arancia esiste un equilibrio. La persistenza è una proprietà del vassoio, come nel capitolo 11 lo era dell’arcipelago. Un predatore troppo rapido si danneggia da sé: portando la rapidità da tre a otto i predatori scompaiono dopo una ventina di settimane, perché raggiungono le prede prima che queste abbiano potuto raggiungere altre arance.

Su Dione il rifugio esisteva. Le capre che Ilex aveva visto sulle rocce erano quelle dalle quali, ogni volta, il branco ricominciava.

## L’esclusione competitiva {#esclusione}

Due specie che mangiano la stessa cosa non si uccidono a vicenda. Ciascuna danneggia l’altra consumando il cibo di entrambe. Negli stessi anni Gause studiò in provetta anche la concorrenza: allevò due parameci, prima separati e poi insieme, e li contò ogni giorno.

```figura nome=provette
I conteggi di Gause per *Paramecium aurelia* e *Paramecium caudatum*, e le curve delle equazioni della concorrenza.
```

Una curva logistica basta per ciascuna specie da sola. Per descriverle insieme occorre sapere quanto cibo un individuo della seconda toglie alla prima, misurato in individui della prima, e viceversa. Dai conteggi si ricava che un *caudatum*, più grande, ne sottrae quanto 2,2 *aurelia*, e che una *aurelia* ne sottrae quanto 0,36 *caudatum*.

```banco nome=provette titolo="Due specie nella stessa provetta" vista=phase
// Due specie di parameci che si nutrono degli stessi batteri.

// Il cibo che un caudatum toglie alle aurelia, contato in aurelia.
param "peso di un caudatum" a = 2.2 in 0.2..5;
// Il cibo che una aurelia toglie ai caudatum, contato in caudatum.
param "peso di una aurelia" b = 0.36 in 0.05..1;
// Due aurelia in mezzo centimetro cubo.
state A = 2;
// Altrettanti caudatum.
state C = 2;
// Le aurelia da sole si fermerebbero a 433.
A' = 1.2 * A * (1 - (A + a * C) / 433);
// I caudatum da soli si fermerebbero a 129.
C' = 1.2 * C * (1 - (C + b * A) / 129);
// Due mesi.
run 60;
// Le due specie alla fine.
show "aurelia" A;
// La seconda.
show "caudatum" C;
```

Nel piano delle due specie anche le isocline sono rette, e gli esiti possibili sono quattro.

```figura nome=esiti
I quattro esiti della concorrenza fra due specie, secondo la posizione delle isocline.
```

Nel primo e nel secondo caso una specie elimina l’altra. Nel terzo convivono, e il quarto dipende da chi era più numeroso all’inizio. Le provette di Gause appartengono al primo. Riducendo il peso di una *aurelia* a 0,2 si passa al terzo, e le due specie rimangono.

```calcolo titolo="La condizione della convivenza"
Si prenda una provetta occupata da 433 *aurelia*, e vi si lasci cadere un solo *caudatum*. Per questo le 433 *aurelia* contano quanto 156 dei suoi, e la provetta può nutrirne 129. Non vi è posto, e il nuovo venuto diminuisce. Si compia la prova inversa. In una provetta occupata da 129 *caudatum* una *aurelia* trova consumato ciò che basterebbe a 284 delle sue, e la provetta può nutrirne 433. Il posto c’è, e la nuova venuta aumenta. Una specie è al sicuro soltanto se sa rientrare quando è rara e l’altra è al completo.

Le due isocline sono $x + \alpha y = K_1$ e $y + \beta x = K_2$. Per la prima specie la condizione del rientro è $\alpha K_2 < K_1$, per la seconda $\beta K_1 < K_2$. Se valgono entrambe nessuna delle due può essere eliminata, e i numeri tendono a

$$x = \frac{K_1 - \alpha K_2}{1 - \alpha \beta}, \qquad y = \frac{K_2 - \beta K_1}{1 - \alpha \beta}$$

Moltiplicando le due condizioni si trova $\alpha \beta < 1$. In media ciascuna specie deve nuocere a sé stessa più di quanto nuoccia all’altra.

La regola del prodotto è necessaria e non è sufficiente. Nelle provette di Gause il prodotto vale 0,79, e la convivenza non si verifica. Si ha infatti $\alpha K_2 = 284 < 433$, ma $\beta K_1 = 156 > 129$, e *caudatum* è esclusa. Le due condizioni devono valere ciascuna per proprio conto.
```

Il risultato si chiama principio di esclusione competitiva, e afferma che due specie limitate dalla stessa risorsa non possono convivere stabilmente. Gause provò anche *caudatum* con una terza specie, *Paramecium bursaria*, e in quel caso entrambe rimasero. La prima si nutriva dei batteri sospesi nel liquido, la seconda dei lieviti che si depositavano sul fondo. La provetta era la stessa. Il cibo si divideva in due.

In un bicchiere d’acqua di mare galleggiano decine di specie di alghe, che chiedono la stessa luce e pochi elementi disciolti in un ambiente quasi uniforme. Secondo il principio ne dovrebbero rimanere pochissime. Lo fece notare nel 1961 George Evelyn Hutchinson, che il lettore ha incontrato nel capitolo 11, e che chiamava *nicchia* l’insieme delle condizioni e delle risorse che permettono a una specie di durare; suppose che l’acqua cambiasse troppo spesso perché l’esclusione arrivasse a compiersi. Più tardi si mostrò che con tre risorse o più la concorrenza può produrre da sola oscillazioni senza fine, e lasciare spazio a molte specie. Il capitolo 16 mostrerà due microbi del mare la cui convivenza mantiene costante la composizione dell’acqua.

## La specie chiave {#chiave}

Nel giugno del 1963 Robert Paine cominciò a staccare stelle marine dagli scogli di una baia dello stato di Washington e a rigettarle in mare. Le tolse da un tratto di costa lungo otto metri e alto due, ne lasciò intatto un altro poco distante, e vi ritornò per anni. La stella *Pisaster ochraceus* mangia cozze, cirripedi, patelle e chiocciole. Senza di essa le prede avrebbero dovuto prosperare.

```figura nome=scoglio
Un modello dello scoglio di Paine. Ogni casella è un posto della roccia, e chi vi si posa può occupare quelle vicine.
```

Nel tratto senza stelle le specie passarono da quindici a otto. Le cozze, che nello scoglio intatto restavano sopra una certa altezza, scesero verso il mare e coprirono la roccia. Scomparvero alghe che nessuna stella aveva mai mangiato. Nel 1969 Paine chiamò *specie chiave* quella che determina la struttura di una comunità in misura sproporzionata al proprio numero, come la chiave di volta, che è una pietra fra tante e regge l’arco.

```banco nome=stella titolo="La stella e le cozze" vista=time
// Cozze e alghe che si contendono la roccia, e una stella che mangia le cozze.

// La parte delle cozze che la stella mangia in un anno.
param "prelievo della stella" s = 0.3 in 0..0.6;
// La quota di roccia coperta dalle cozze.
state M = 0.05;
// Quella coperta dalle alghe.
state A = 0.05;
// Le cozze si estendono lentamente, anche sopra le alghe.
M' = 0.5 * M * (1 - M) - 0.05 * M - s * M;
// Le alghe si estendono rapidamente, e soltanto dove la roccia è libera.
A' = 1.5 * A * (1 - M - A) - 0.3 * A - 0.5 * M * A;
// Un secolo.
run 100;
// La roccia coperta dalle cozze.
show "cozze" M;
// Quella coperta dalle alghe.
show "alghe" A;
```

Senza stelle le cozze coprono nove decimi della roccia, e le alghe scompaiono. Con un prelievo di 0,3 le due specie si dividono lo spazio. Oltre 0,45 scompaiono le cozze. La convivenza richiede un predatore, e richiede che il suo prelievo sia moderato. Il meccanismo è quello della concorrenza della sezione precedente: la stella colpisce la specie più forte in misura tanto maggiore quanto più essa abbonda, e lascia posto alla più debole.

Due avvertenze limitano la portata del risultato. Cinquant’anni dopo alcuni ricercatori contarono anche le specie che vivono fra le cozze, e ne trovarono più di trecento; su quello scoglio la stella aumentava la varietà di chi abita la superficie della roccia, e diminuiva quella complessiva. La seconda avvertenza viene dal parco di Yellowstone, dove i lupi ritornarono nel 1995 dopo settant’anni di assenza. Si disse che avessero ridotto i cervi, fatto ricrescere i salici e modificato perfino il corso dei torrenti. Un esperimento durato vent’anni, pubblicato nel 2024, ha trovato un effetto molto più debole. Senza lupi i cervi avevano eliminato i salici, senza salici se ne erano andati i castori, senza le dighe dei castori i torrenti avevano scavato il proprio letto. Il ritorno dei lupi non ha riportato in alto l’acqua. L’ecosistema possiede una memoria, e il capitolo 17 ne studierà la forma.

```laboratorio nome=insula
L’isola del laboratorio permette di togliere la stella dagli scogli, di portare i cani fra le capre e di spargere un insetticida in un bosco infestato. Una seconda isola, esente dall’intervento, serve da confronto.
```

## La stabilità delle reti alimentari {#reti}

Le isole e i campi coltivati, poveri di specie, subiscono invasioni e pullulazioni che le foreste tropicali sembrano ignorare. Negli anni Cinquanta Charles Elton e Robert MacArthur ne ricavavano che la varietà rende stabile una comunità: se un predatore dispone di molte prede, la scarsità di una viene compensata dalle altre. Un pascolo, del resto, contiene più di due specie.

Il capitolo 2 ha già riferito come la questione passò nelle mani dei cibernetici. Nel 1970 Gardner e Ashby collegarono a caso le parti di un sistema, e videro la stabilità venire meno all’aumentare dei collegamenti. Robert May, un fisico australiano, lesse il loro articolo e ne diede nel 1972 la dimostrazione. Sia dato un insieme di specie, ciascuna delle quali da sola ritorna al proprio numero dopo un disturbo. Se due specie qualunque agiscono l’una sull’altra con una certa probabilità, e con forza e segno estratti a sorte, l’insieme è stabile finché il prodotto del numero delle specie, della quota dei legami e del quadrato della loro forza resta sotto una soglia.

```figura nome=autovalori
Gli autovalori di quaranta comunità formate a caso. Ciascun punto è un modo in cui un piccolo scostamento può evolvere, e a destra dello zero lo scostamento cresce.
```

```banco nome=reti titolo="Comunità formate a caso" vista=webs
// Quaranta comunità con le stesse regole e legami diversi.

// Le specie di ciascuna comunità.
param "specie" n = 30 in 5..60;
// La probabilità che due specie agiscano l’una sull’altra.
param "quota dei legami" c = 0.3 in 0..1;
// La quota di coppie nelle quali una specie si nutre dell’altra.
param "coppie di preda e predatore" q = 0 in 0..1;
// La forza dei legami è quattro decimi di quella con cui ogni specie ritorna alla quiete.
let W = webs(n, c, 0.4, q);
// Le comunità che dopo un disturbo ritornano com’erano.
show "comunità stabili" steady(W);
```

Con dieci specie sono stabili quasi tutte le comunità, con venti sette su dieci, con quaranta due su cento. L’argomento di Elton, tradotto in equazioni, dà il risultato opposto a quello atteso. May ne trasse una domanda precisa. Se le comunità reali sono grandi e durano, la loro struttura deve possedere qualcosa che una rete estratta a sorte non ha.

Una parte della risposta è visibile nel banco. Nella rete di May metà delle coppie si danneggiano o si favoriscono a vicenda. Se in ogni coppia una specie si nutre dell’altra, ciò che è un vantaggio per la prima è un danno per la seconda, e ogni legame contiene una retroazione negativa. Nel 2012 Stefano Allesina e Si Tang ricavarono la soglia corrispondente. Spostando il terzo cursore da zero a uno, con quaranta specie, le comunità stabili passano da due su cento a tutte. Townsend aveva colto il punto: fra chi mangia e chi è mangiato si stabilisce un genere di equilibrio che la concorrenza non conosce.

```avanzato titolo="Il disco e l’ellisse"
Si considerino due specie soltanto. Ciascuna, lasciata a sé stessa, corregge il proprio scostamento, e ne perde ogni giorno una quantità pari allo scostamento medesimo. L’altra gliene restituisce una volta e mezza il proprio. Si trovino entrambe dieci sopra l’equilibrio. Ciascuna perde dieci, riceve quindici, e si allontana ancora.

Si cambi un segno, in modo che la prima favorisca la seconda e la seconda danneggi la prima, come avviene fra chi è mangiato e chi mangia. Alla prima, che ne riceveva quindici, ora ne vengono tolti quindici. Scende sotto l’equilibrio, la seconda perde il proprio sostegno e la segue, la prima risale. I due scostamenti si inseguono girando, e a ogni giro sono più piccoli. I legami hanno la medesima forza dei precedenti. La spinta che allontanava si è trasformata in rotazione.

Con $S$ specie gli scostamenti seguono $u' = M u$, e l’equilibrio è stabile se tutti gli autovalori di $M$ hanno parte reale negativa. La parte reale misura l’allontanamento, quella immaginaria la rotazione. Sulla diagonale di $M$ sta $-1$. Fuori della diagonale un elemento è diverso da zero con probabilità $C$, e in tal caso è estratto con media nulla e deviazione $\sigma$. Per $S$ grande gli autovalori riempiono un disco di centro $-1$ e raggio $\sigma \sqrt{S C}$, e la condizione di May è

$$\sigma \sqrt{S C} < 1$$

Se i due elementi di una coppia hanno segno opposto il prodotto $M_{ij} M_{ji}$ ha media negativa. Con una distribuzione normale la correlazione è $\rho = -2/\pi$, e il disco diventa un’ellisse di semiassi $\sigma \sqrt{S C} \, (1 + \rho)$ in orizzontale e $\sigma \sqrt{S C} \, (1 - \rho)$ in verticale. Si è ristretto nella direzione dell’allontanamento e allungato in quella della rotazione, come nel caso delle due specie. La condizione si attenua di quasi tre volte,

$$\sigma \sqrt{S C} < \frac{1}{1 - 2/\pi} \approx 2{,}75$$

Se in tutte le coppie i segni sono uguali la correlazione è positiva, e la soglia si abbassa a $1 / (1 + 2/\pi) \approx 0{,}61$.

Il calcolo suppone che un equilibrio con tutte le specie esista, e guarda soltanto ai piccoli disturbi. Allesina e Tang trovarono inoltre che una rete con la struttura delle catene alimentari reali è meno stabile di una con gli stessi legami disposti a caso.
```

Dione oscilla da diciotto anni e non ha perduto nessuna delle sue specie. È stabile? In queste pagine *stabile* indica una comunità che dopo un piccolo disturbo ritorna allo stesso equilibrio. Un ecologo può intendere anche una comunità che varia poco, che resiste all’arrivo di nuove specie, che conserva le proprie. Secondo la prima definizione Dione è instabile, secondo l’ultima no, e buona parte della controversia fra Elton e May dipende da questa parola.

## Cacciatori di programmi {#paragone}

Anche nelle macchine è esistito un predatore. Nel 1971 Bob Thomas, un ingegnere che lavorava alla rete ARPANET, scrisse un programma chiamato Creeper che passava da un calcolatore all’altro e lasciava un messaggio, sfidando chi lo leggeva a prenderlo. Ray Tomlinson ne fece una versione capace di copiarsi, e poi un secondo programma, Reaper, che percorreva la stessa rete e cancellava Creeper dove lo trovava. Le macchine raggiungibili erano al massimo ventotto. Non vi furono oscillazioni, perché Reaper non traeva alimento dalla preda: le sue copie non aumentavano dove Creeper abbondava, e sopravvivevano alla sua scomparsa. Lo stesso si può dire di Welchia, il cacciatore di vermi del capitolo 8.

Undici righe aggiungevano spazi all’inizio di una parola, ed erano una specie chiave. Il 22 marzo 2016 un programmatore ritirò da un archivio pubblico tutti i propri pacchetti, dopo una controversia sul nome di uno di essi, e fra gli altri vi era quello. Migliaia di progetti ne dipendevano, quasi sempre attraverso altri pacchetti e senza saperlo, e nel giro di pochi minuti non fu più possibile costruirli. Dopo circa due ore il gestore dell’archivio lo ripristinò d’autorità.

| Aspetto | Un pascolo | Una rete di programmi | Il mare |
| --- | --- | --- | --- |
| Preda e predatore | Le capre e i cani | Creeper e Reaper | I batteri e i loro virus |
| Nutrimento del predatore | La preda | Nessuno | La cellula infettata |
| Effetto dell’abbondanza di prede | Aumentano i predatori | Nessuno | Aumentano i virus di quella specie |
| Rifugio | Le rocce | Le macchine isolate | La rarità |
| Specie chiave | La stella marina | Un pacchetto di undici righe | Da stabilire |
| Dopo la perdita di un legame | La comunità cambia | La costruzione si arresta | La comunità cambia |

L’ultima riga contiene la differenza principale. Tolta la stella, lo scoglio di Paine divenne un altro scoglio, con altre proporzioni, e continuò a vivere. Tolto il pacchetto, la costruzione dei programmi si arrestò. Le parti di un programma sono state scritte supponendo la presenza di tutte le altre, e nessuna può moltiplicarsi per occupare un posto vuoto. In una comunità di viventi la scomparsa di una specie modifica le proporzioni fra quelle che restano.

## Dall’isola alla Terra {#terra}

```figura nome=isola_12
Il dodicesimo anello dell’isola, i pascoli, e ciò che vi corrisponde sulla Terra.
```

I predatori più numerosi del pianeta sono i virus del mare. In un litro d’acqua di superficie ve ne sono miliardi, per la maggior parte capaci di infettare soltanto batteri o alghe. Curtis Suttle ha stimato nel 2007 che ogni giorno uccidano circa un quinto della massa dei microbi marini. La stima è incerta. Se è corretta nell’ordine di grandezza, le perdite dovute ai virus sono paragonabili a quelle dovute agli animali che si nutrono di microbi, e hanno conseguenze opposte per ciò che accade in seguito.

```figura nome=deviazione
Le due vie della materia prodotta dalle alghe. In alto quella di ciò che viene mangiato, in basso quella di ciò che un virus ha disciolto.
```

Ciò che viene mangiato sale verso i pesci, e in parte scende sul fondo con i loro resti. Ciò che un virus ha rotto ritorna nell’acqua, dove i batteri lo assorbono e lo respirano. Una parte del carbonio viene così sottratta alle catene alimentari e restituita all’anidride carbonica, mentre l’azoto, il fosforo e il ferro restano dove le alghe possono riprenderli. Se i virus del mare siano nel complesso un ostacolo o un aiuto al trasporto del carbonio nelle profondità è ancora oggetto di ricerca.

Il virus del mare offre inoltre una risposta al paradosso di Hutchinson, e il lettore ne possiede già gli elementi. Un virus si diffonde con tanta maggiore facilità quanto più numerosi sono i suoi ospiti, secondo la soglia del capitolo 6. La specie che sta per prevalere è quindi la prima a essere colpita, e le rare sono protette dalla propria rarità; ciascun virus agisce sul proprio ospite come la stella di Paine agiva sulle cozze. L’ipotesi, avanzata da Frede Thingstad negli anni Novanta, è sostenuta da modelli e da prove di laboratorio, e nel mare aperto rimane difficile da verificare.

I primi capitoli hanno presentato i virus come avversari da riconoscere. Visti dalla scala del pianeta partecipano a una regolazione che nessuno esercita, e che non ha il benessere degli ospiti fra i propri effetti. La teoria di Gaia dovrà spiegare come da rapporti di questo genere, nei quali ogni specie agisce per sé e spesso a danno di un’altra, possa nascere un ambiente durevole. Il risultato di Allesina e Tang mostra che il danno reciproco non lo impedisce. Il paradosso dell’arricchimento mostra che non basta a garantirlo.

## I banchi di Hedera {#decisione}

Laurus ritirò la proposta dei cani. Cyperus scrisse accanto al trentesimo anno di Dione che i cani restavano, che sulle rocce di ponente nessuno doveva aprire sentieri, e che non si sarebbero prese capre finché non fossero state di nuovo più di cento.

La dottoressa Silene aveva seguito la discussione pensando alle serre. Se il Tifone avesse continuato, si sarebbero dovute chiudere, e ciò che vi fosse entrato vi sarebbe rimasto. Sulle foglie di Hedera vi erano già delle cocciniglie, e nella stessa serra vivevano le coccinelle che le mangiano. Qualcuno aveva proposto di eliminare entrambe con il fumo di tabacco. Alnus osservò che il fumo era una rete da pesca, e che le cocciniglie sarebbero ritornate per prime.

Decisero di chiudere dentro anche le coccinelle. Una serra sola è un vassoio con poche arance: le piante di Hedera furono perciò disposte su trenta banchi separati da canaletti d’acqua, e fra un banco e l’altro gli apprendisti tesero dei fili. Una cocciniglia appena nata si lascia trasportare dall’aria, una coccinella deve trovare la strada. Ilex domandò se trenta banchi fossero sufficienti. Cyperus rispose che secondo il programma le coccinelle vi sarebbero rimaste in media una ventina di settimane, e che nelle ripetizioni peggiori erano scomparse dopo due.

Restava l’elenco. Quella sera Silene lesse a voce alta le specie che avrebbe voluto portare nelle serre, dai muschi alle felci agli alberi da frutto, e si fermò alla decima. Per ciascuna sapeva dire di che cosa avesse bisogno e da chi sarebbe stata mangiata. Quale andasse portata per prima non lo sapeva. Alnus disse che sopra i pascoli, sulla colata di lava di due secoli prima, c’era un bosco. Nessuno ve lo aveva portato, e fra quelle specie una doveva essere arrivata per prima.

## Esercizi {#esercizi}

### Esercizio: Due insetticidi {#insetticidi}

Una cocciniglia, da sola, crescerebbe al ritmo $r = 2$ all’anno. La coccinella che la caccia ha bisogno di compensare una perdita $m = 0{,}5$. Un primo insetticida uccide ogni anno una parte $f = 0{,}5$ di entrambe le specie. Un secondo, più selettivo, uccide la stessa parte delle sole cocciniglie. Si calcoli come cambiano, secondo le equazioni di Volterra, le medie delle due specie nei due casi.

```suggerimento
La media delle prede dipende soltanto da ciò che accade ai predatori, e quella dei predatori da ciò che accade alle prede.
```

```suggerimento
Le medie sono $\bar{x} = m / b$ e $\bar{y} = r / a$. Basta sostituire $m$ e $r$ con i valori modificati dall’insetticida.
```

```risposta
Le coccinelle si mantengono quando trovano tante cocciniglie quante ne bastano a compensare le loro perdite. Il primo insetticida raddoppia quelle perdite, da 0,5 a 1, e ne occorrono il doppio: la media delle cocciniglie passa da $m / b$ a $(m + f) / b$, e raddoppia. Quella delle coccinelle passa da $r / a$ a $(r - f) / a$, e diminuisce di un quarto.

Con il secondo la media delle cocciniglie resta $m / b$, perché alle coccinelle non è accaduto nulla. Quella delle coccinelle diminuisce ancora di un quarto. Anche l’insetticida perfettamente selettivo, in media, lascia il parassita dov’era e colpisce il suo nemico, che pure non ha toccato.

Per ottenere un vantaggio la dose dovrebbe superare $r$, cioè eliminare la preda, oppure essere applicata nei momenti giusti del ciclo. Le equazioni ignorano la sazietà e il limite del pascolo, e i risultati valgono nella misura in cui questi contano poco.
```

### Esercizio: Muschi e felci {#felci}

Su una parete di Hedera un muschio, da solo, occuperebbe 100 posti, e una felce 80. Una felce toglie al muschio quanto 0,5 muschi, e un muschio toglie alla felce quanto 0,6 felci. Si stabilisca l’esito, e si calcolino i numeri finali. Si ripeta il calcolo per una parete più buia, dove un muschio toglie alla felce quanto 0,9 felci.

```suggerimento
Si controlli se ciascuna specie può aumentare quando è rara e l’altra ha raggiunto il proprio limite.
```

```risposta
Si immagini la parete interamente coperta di muschio, e vi si ponga una felce. I 100 muschi contano per essa quanto 60 felci, perché $0{,}6 \cdot 100 = 60 < 80$, e le restano venti posti. Su una parete coperta di felci il muschio trova occupati $0{,}5 \cdot 80 = 40 < 100$ posti, e ne ha sessanta. Ciascuna delle due specie sa rientrare, e quindi convivono, con $x = (100 - 40) / (1 - 0{,}3) \approx 86$ muschi e $y = (80 - 60) / 0{,}7 \approx 29$ felci. In tutto sono 114, più di quante ne conterrebbe la parete con una sola specie, perché ciascuna usa in parte ciò che l’altra lascia.

Sulla parete buia $0{,}9 \cdot 100 = 90 > 80$, e la felce non può aumentare quando è rara. Resta il muschio, con 100 posti. Il prodotto dei due coefficienti è 0,45, ancora molto minore di uno, e da solo avrebbe fatto sperare il contrario.
```

### Esercizio: Le rocce di ponente {#rocce}

Il programma descrive Dione come se i cani potessero raggiungere tutte le capre. Lo si modifichi in modo che quaranta capre siano sempre al sicuro sulle rocce, e che i cani caccino soltanto le altre.

```inizio
// Dione senza rifugi.

// Le capre del dodicesimo anno.
state C = 303;
// I due cani.
state D = 2;
// Questa riga va corretta: le capre che i cani possono raggiungere.
let P = C;
// Le capre crescono finché c’è erba, e perdono quelle prese.
C' = 0.4 * C * (1 - C / 400) - 8 * P / (P + 100) * D;
// Sette capre mantengono un cane.
D' = 0.14 * 8 * P / (P + 100) * D - 0.6 * D;
// Un secolo e più.
run 120;
// Le capre alla fine.
show "capre" C;
// I cani alla fine.
show "cani" D;
```

```soluzione confronta=andamento
// Dione con quaranta capre al sicuro sulle rocce.

// Le capre del dodicesimo anno.
state C = 303;
// I due cani.
state D = 2;
// Quando le capre sono quaranta o meno i cani non ne trovano nessuna.
let P = max(C - 40, 0);
// Le capre crescono finché c’è erba, e perdono quelle prese.
C' = 0.4 * C * (1 - C / 400) - 8 * P / (P + 100) * D;
// Sette capre mantengono un cane.
D' = 0.14 * 8 * P / (P + 100) * D - 0.6 * D;
// Un secolo e più.
run 120;
// Le capre alla fine.
show "capre" C;
// I cani alla fine.
show "cani" D;
```

```suggerimento
La funzione `max` restituisce il maggiore di due numeri, e impedisce che le capre raggiungibili diventino meno di zero.
```

```sbagliata
state C = 303;
state D = 2;
let P = max(C - 10, 0);
C' = 0.4 * C * (1 - C / 400) - 8 * P / (P + 100) * D;
D' = 0.14 * 8 * P / (P + 100) * D - 0.6 * D;
run 120;
show "capre" C;
show "cani" D;
```

### Esercizio: Un predatore per due concorrenti {#concorrenti}

Nella provetta di Gause *aurelia* elimina *caudatum*. Si aggiunga un predatore che mangia ogni giorno tre decimi delle *aurelia* presenti e trascura l’altra specie, e si osservi l’esito.

```inizio
// Due specie nella stessa provetta.

// Due aurelia.
state A = 2;
// Due caudatum.
state C = 2;
// Questa riga va completata: manca il predatore.
A' = 1.2 * A * (1 - (A + 2.2 * C) / 433);
// I caudatum non vengono mangiati.
C' = 1.2 * C * (1 - (C + 0.36 * A) / 129);
// Due mesi.
run 60;
// Le due specie alla fine.
show "aurelia" A;
// La seconda.
show "caudatum" C;
```

```soluzione confronta=andamento
// Due specie nella stessa provetta, e un predatore della più forte.

// Due aurelia.
state A = 2;
// Due caudatum.
state C = 2;
// Il predatore toglie ogni giorno tre decimi delle aurelia presenti.
A' = 1.2 * A * (1 - (A + 2.2 * C) / 433) - 0.3 * A;
// I caudatum non vengono mangiati.
C' = 1.2 * C * (1 - (C + 0.36 * A) / 129);
// Due mesi.
run 60;
// Le due specie alla fine.
show "aurelia" A;
// La seconda.
show "caudatum" C;
```

```suggerimento
Con un predatore che ne toglie una parte $h$, le *aurelia* da sole si fermerebbero a $433 \, (1 - h / 1{,}2)$. Le due specie convivono se questo numero è compreso fra 284 e 358, cioè per $h$ fra 0,21 e 0,41.
```

```sbagliata
state A = 2;
state C = 2;
A' = 1.2 * A * (1 - (A + 2.2 * C) / 433) - 0.3 * C;
C' = 1.2 * C * (1 - (C + 0.36 * A) / 129);
run 60;
show "aurelia" A;
show "caudatum" C;
```

## Per approfondire {#letture}

- [J. Townsend], *A Dissertation on the Poor Laws, by a Well-Wisher to Mankind*, Londra 1786. Le capre e i levrieri.
- A. J. Lotka, *Elements of Physical Biology*, Baltimora 1925.
- V. Volterra, *Variazioni e fluttuazioni del numero d’individui in specie animali conviventi*, «Memorie della R. Accademia Nazionale dei Lincei» s. VI, 2 (1926), pp. 31-113.
- U. D’Ancona, *Dell’influenza della stasi peschereccia del periodo 1914-18 sul patrimonio ittico dell’Alto Adriatico*, «Memorie del R. Comitato Talassografico Italiano» 126 (1926), pp. 1-95.
- G. F. Gause, *The Struggle for Existence*, Baltimora 1934. Le provette, il *Didinium* e i conteggi delle figure.
- C. B. Huffaker, *Experimental Studies on Predation: Dispersion Factors and Predator-Prey Oscillations*, «Hilgardia» 27 (1958), pp. 343-383.
- M. L. Rosenzweig, R. H. MacArthur, *Graphical Representation and Stability Conditions of Predator-Prey Interactions*, «The American Naturalist» 97 (1963), pp. 209-223.
- M. L. Rosenzweig, *Paradox of Enrichment*, «Science» 171 (1971), pp. 385-387.
- G. F. Fussmann, S. P. Ellner, K. W. Shertzer, N. G. Hairston, *Crossing the Hopf Bifurcation in a Live Predator-Prey System*, «Science» 290 (2000), pp. 1358-1360. Le alghe e i rotiferi.
- C. J. Krebs e altri, *Impact of Food and Predation on the Snowshoe Hare Cycle*, «Science» 269 (1995), pp. 1112-1115.
- G. E. Hutchinson, *The Paradox of the Plankton*, «The American Naturalist» 95 (1961), pp. 137-145.
- J. Huisman, F. J. Weissing, *Biodiversity of Plankton by Species Oscillations and Chaos*, «Nature» 402 (1999), pp. 407-410.
- R. T. Paine, *Food Web Complexity and Species Diversity*, «The American Naturalist» 100 (1966), pp. 65-75.
- K. D. Lafferty, T. H. Suchanek, *Revisiting Paine’s 1966 Sea Star Removal Experiment, the Most-Cited Empirical Article in the American Naturalist*, «The American Naturalist» 188 (2016), pp. 365-378.
- N. T. Hobbs e altri, *Does Restoring Apex Predators to Food Webs Restore Ecosystems? Large Carnivores in Yellowstone as a Model System*, «Ecological Monographs» 94 (2024), e1598.
- R. M. May, *Will a Large Complex System Be Stable?*, «Nature» 238 (1972), pp. 413-414.
- S. Allesina, S. Tang, *Stability Criteria for Complex Ecosystems*, «Nature» 483 (2012), pp. 205-208.
- C. A. Suttle, *Marine Viruses. Major Players in the Global Ecosystem*, «Nature Reviews Microbiology» 5 (2007), pp. 801-812.
- S. W. Wilhelm, C. A. Suttle, *Viruses and Nutrient Cycles in the Sea*, «BioScience» 49 (1999), pp. 781-788.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, capitoli 11, 12, 15 e 20. La concorrenza, la predazione, le comunità, le reti alimentari.
