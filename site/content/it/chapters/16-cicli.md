---
sottotitolo: Cronache di Themis · Bryum
apertura: In Bryum, la terza serra, non cresceva un fiore, e la temperatura vi ritornava al proprio valore come l’acqua di una vasca al proprio livello. Impiegava giorni. Il meccanico Alnus non aveva mai visto un congegno tanto lento, né uno che nessuno avesse interesse a costruire.
copertina: pietre
---

## Il conto di un ingegnere {#ebelmen}

Nel 1845 un ingegnere delle miniere francese, Jacques-Joseph Ebelmen, volle sapere che cosa accadesse a una roccia lasciata alla pioggia. Prese alcuni basalti, che sono lave antiche, e confrontò la composizione del cuore intatto con quella della crosta alterata. Nella crosta mancava una parte del calcio, del magnesio e della silice. La pioggia l’aveva portata via. L’acqua pura non scioglie una lava, e Ebelmen capì che ad agire era l’anidride carbonica contenuta nell’acqua. Capì anche che cosa ne seguiva: il calcio giunto al mare diventa calcare, il calcare trattiene l’anidride carbonica che lo ha estratto, e ogni roccia che si scioglie toglie un poco di quel gas all’aria.

L’aria ne contiene così poco che le rocce avrebbero dovuto esaurirlo da tempo. Ebelmen cercò chi lo restituisse, e indicò i vulcani. Se le due quantità non erano uguali, aggiunse, la composizione dell’aria doveva essere cambiata nel corso delle epoche. L’articolo comparve negli annali delle miniere e fu dimenticato per più di un secolo. Lo ignoravano quasi tutti quelli che più tardi ritrovarono, un pezzo alla volta, le stesse conclusioni.

Restava una domanda che egli non pose. Perché mai le due quantità dovrebbero essere uguali?

## Il giro del carbonio {#giro}

La stufa versava anidride carbonica nell’aria chiusa. Le pietre scure scese dal Tifone erano basalto, come quello di Ebelmen, frantumato finemente, e l’acqua che gocciolava dai vetri le teneva bagnate. La crosta bianca era calcare. La terza serra di Themis conteneva quanto occorreva per studiare la domanda.

```figura nome=giro
Il cammino del carbonio sulla Terra. Un giro completo dura centinaia di milioni di anni.
```

Sulla Terra il giro comprende i vulcani, l’aria, le rocce, i fiumi e il fondo del mare. Si lega a un’altra circolazione, molto più rapida, nella quale le piante prendono l’anidride carbonica dall’aria e la restituiscono quando muoiono e si decompongono. È enorme, e quasi in pareggio. Ogni anno passano fra l’aria e gli esseri viventi quantità di carbonio circa mille volte maggiori di quelle dei vulcani. Per una storia di milioni di anni conta però soltanto ciò che entra ed esce dal circuito, e si entra dai vulcani, si esce dalle rocce.

La quantità di carbonio contenuta nell’aria e nel mare è pari a circa quattrocentomila anni di emissioni dei vulcani. Il capitolo 14 ne aveva tratto un motivo di inquietudine. Una riserva che si rinnova in così poco tempo può esaurirsi in altrettanto.

## Una valvola che nessuno regola {#valvola}

Quando fa più caldo le rocce si sciolgono più rapidamente, come avviene in quasi tutte le reazioni chimiche. Un’aria più ricca di anidride carbonica trattiene più calore. Da questi due fatti, nel 1981, James Walker, Paul Hays e James Kasting ricavarono la risposta alla domanda che Ebelmen non aveva posto. Se il gas si accumula la Terra si scalda, le rocce ne consumano di più e l’accumulo si arresta; se scarseggia la Terra si raffredda, il consumo rallenta e i vulcani lo ricostituiscono. I tre autori proposero che la temperatura si trovi dove si trova perché a quella temperatura le rocce consumano esattamente quanto i vulcani versano.

```figura nome=incontro
Il consumo delle rocce e le emissioni dei vulcani. L’incontro è un equilibrio stabile.
```

```banco nome=rocce titolo="Il termostato delle rocce" vista=time
// L’anidride carbonica fra i vulcani che la versano e le rocce che la consumano.

// L’attività dei vulcani; uno è quella attuale.
param "attività dei vulcani" V = 1 in 0.25..4;
// Di quanti gradi il Sole scalda in più o in meno, senza contare la risposta della Terra.
param "effetto del Sole, in gradi" F = 0 in -20..20;
// L’anidride carbonica all’inizio, in rapporto a quella di prima dell’industria.
param "anidride carbonica all’inizio" c = 2 in 0.25..8;
// L’anidride carbonica.
state P = c;
// Ogni raddoppio scalda la Terra di tre gradi.
let T = 15 + F + 3 * log(P) / log(2);
// Le rocce consumano di più quando fa caldo, e un poco di più quando il gas abbonda.
let W = P ^ 0.3 * exp((T - 15) / 13.7);
// La riserva si rinnova in quattrocentomila anni.
P' = (V - W) / 0.4;
// Cinque milioni di anni.
run 5;
// La temperatura alla fine, in gradi.
show "temperatura" T;
// L’anidride carbonica alla fine.
show "anidride carbonica" P;
```

Si lascino i primi due cursori al loro posto e si cambi il terzo. Qualunque sia la quantità iniziale, dopo cinque milioni di anni la temperatura è di quindici gradi. Raddoppiando l’attività dei vulcani si ottengono quasi venti gradi. Un Sole che scaldi dieci gradi in più ne lascia cinque. Il termostato riduce i disturbi e non li annulla.

Il lettore ha già incontrato uno scarto residuo di questo tipo, nel regolatore a sfere del capitolo 1. Là un secondo elemento, una ruota che sommava gli scarti nel tempo, lo eliminava per intero. Anche la Terra possiede un elemento che somma, ed è la riserva di carbonio, la quale accumula la differenza fra ciò che entra e ciò che esce. La ragione per cui uno scarto rimane si trova nel fatto che le rocce rispondono a due cose insieme.

```calcolo titolo="Lo scarto che il termostato lascia"
Il Sole scaldi di dieci gradi in più. Le rocce si sciolgono due volte più rapidamente, e il gas diminuisce. Si supponga che diminuisca finché la temperatura sia ritornata a quindici gradi. Nell’aria ne resterebbe un decimo, e un’acqua così poco acida scioglierebbe la metà della roccia di prima. I vulcani verserebbero più di quanto viene sottratto, e il gas risalirebbe. Quindici gradi non sono dunque un equilibrio.

L’equilibrio si trova a 19,9 gradi, con il 31% del gas. Il calore moltiplica per 1,43 il lavoro delle rocce, la scarsità del gas lo moltiplica per 0,70, e il prodotto dei due è uno.

Per il caso generale sia $p = \ln P$ il logaritmo dell’anidride carbonica in rapporto al valore di riferimento. La temperatura è $T = 15 + F + 4{,}33 \, p$, poiché tre gradi per ogni raddoppio sono $3/\ln 2 = 4{,}33$ gradi per ogni unità di $p$. All’equilibrio le rocce consumano quanto i vulcani versano. Prendendo il logaritmo, i due fattori dell’esempio diventano due addendi,

$$0{,}3 \, p + \frac{T - 15}{13{,}7} = \ln V$$

Si elimina $p$ e si ottiene

$$T = 15 + 0{,}487 \, F + 7{,}03 \, \ln V$$

Di ogni grado aggiunto dal Sole rimane poco meno della metà. Raddoppiando $V$ la temperatura aumenta di $7{,}03 \ln 2 = 4{,}9$ gradi.
```

```avanzato titolo="Una ruota che perde"
Si pensi a una ruota che a ogni giro avanzi di quanto è grande lo scarto, e la cui posizione comandi la correzione. Si ferma soltanto quando lo scarto è nullo, ovunque si trovi. Si supponga ora che la ruota, da sola, perda a ogni giro un decimo della propria posizione. Per trattenerla a cinquanta occorre restituirle cinque a ogni giro, e a restituirglieli può essere soltanto uno scarto di cinque. La ruota che perde richiede uno scarto permanente, e quanto più deve stare lontana da zero, tanto più ne richiede.

Nel termostato delle rocce alla posizione della ruota corrisponde la quantità di gas. Se le rocce dipendessero soltanto dalla temperatura, il termine $0{,}3 \, p$ sarebbe assente e l’equilibrio darebbe $T = 15 + 13{,}7 \ln V$, qualunque fosse $F$. Un cambiamento del Sole verrebbe annullato con esattezza. È la ruota che non perde. La riserva cessa di cambiare soltanto quando la temperatura è ritornata al valore che pareggia i vulcani.

La dipendenza diretta dall’anidride carbonica è la perdita. Quando il Sole è più forte l’equilibrio si raggiunge con meno gas nell’aria, e un’acqua meno acida scioglie meno roccia anche a parità di temperatura. Il gas tende a ritornare verso il valore di riferimento per proprio conto, come la ruota verso lo zero. Con un esponente $n$ al posto di 0,3 lo scarto residuo è la frazione

$$\frac{n}{n + 4{,}33/13{,}7} = \frac{n}{n + 0{,}316}$$

che è nulla per $n = 0$ e vale 0,487 per $n = 0{,}3$. Con $n = 1$ del disturbo rimarrebbero tre quarti.
```

## Un Sole più debole {#sole}

Quattro miliardi di anni fa la Terra riceveva un quarto di luce in meno, perché una stella come il Sole diventa più luminosa mentre invecchia. Con l’aria di oggi gran parte del mare sarebbe stata gelata. I sedimenti di quell’epoca furono deposti da acqua liquida, e l’enigma porta il nome di paradosso del Sole debole.

```figura nome=sole
La temperatura calcolata per gli ultimi quattro miliardi di anni. Il calcolo tiene conto soltanto della luce, dell’anidride carbonica e delle rocce.
```

Il termostato delle rocce offre una soluzione. In una Terra fredda il consumo rallenta, i vulcani continuano la loro opera e il gas si accumula finché la temperatura risale. Con il crescere del Sole il gas diminuisce. Era uno dei fenomeni che Lovelock portava a sostegno di Gaia, e nel calcolo la vita non compare. Altre cause hanno certamente contribuito. Un gas come il metano, prodotto dai primi microbi, può avere scaldato la Terra giovane più dell’anidride carbonica, e la questione è aperta.

## La pazienza delle rocce {#pazienza}

Il provveditore Ilex chiese ad Alnus quanto tempo occorresse. Nella serra le pietre erano state ridotte in frammenti minuti, e la correzione richiedeva giorni. Le montagne della Terra offrono alla pioggia una superficie molto minore in proporzione all’aria.

```figura nome=lentezza
La temperatura dopo un raddoppio improvviso dell’anidride carbonica, quando nulla la disturba più.
```

Un termostato di questa lentezza non può fare nulla contro ciò che accade in un secolo. L’uomo versa oggi nell’aria circa cento volte più anidride carbonica dei vulcani, e le rocce impiegheranno centinaia di migliaia di anni a eliminarne le ultime tracce. Il fatto che la Terra si regoli, in quel senso, offre a chi la abita la stessa consolazione che una nave prossima agli scogli ricava dalle maree.

```figura nome=rapidita
Gli anelli del clima secondo il tempo in cui agiscono. Ogni tacca sull’asse vale cento volte la precedente.
```

Gli anelli più rapidi, ed è una circostanza infelice, sono in maggioranza quelli che aggravano le variazioni. Fra essi e il termostato vi è un lungo intervallo nel quale un disturbo può crescere prima che qualcosa lo fermi. Il capitolo 1 aveva stabilito che un ritardo può trasformare una correzione in un’oscillazione. Qui il ritardo ha un altro effetto, e lascia aperta la porta a cambiamenti che si compiono per intero prima che la correzione cominci.

## Il beneficio dei muschi {#muschi}

La dottoressa Silene sollevò un muschio con una pinza, dall’altra parte del vetro, e mostrò che la roccia sotto di esso era più consumata. Radici, funghi e licheni sciolgono la pietra con i propri acidi e la tengono umida, per ricavarne potassio, fosforo e ferro. Il clima non ha parte nella faccenda, e il muschio che consuma la roccia per nutrirsi raffredda l’aria di tutti nella stessa misura, che è trascurabile.

Nel 1989 David Schwartzman e Tyler Volk calcolarono quanto contasse l’insieme. Se oggi le rocce si consumassero dieci volte più rapidamente che su una Terra senza vita, questa sarebbe più calda di quindici gradi. Con un fattore di cento la differenza salirebbe a trenta, con mille a quarantacinque. Il fattore esatto è discusso, e le stime vanno da qualche unità a parecchie centinaia. La formula del termostato conduce a valori vicini. Con un fattore di dieci si ottengono sedici gradi, con cento trentadue.

```figura nome=spostamento
La temperatura della Terra secondo l’effetto del Sole, per tre intensità dell’azione dei viventi sulle rocce.
```

```banco nome=muschi titolo="Una Terra con meno radici" vista=time
// Il termostato delle rocce quando i viventi le consumano più o meno di oggi.

// L’azione dei viventi sulle rocce; uno è quella attuale.
param "azione dei viventi" B = 0.1 in 0.05..3;
// L’effetto del Sole, in gradi.
param "effetto del Sole, in gradi" F = 0 in -10..10;
// L’anidride carbonica.
state P = 1;
// La temperatura.
let T = 15 + F + 3 * log(P) / log(2);
// Le rocce, con l’aiuto di radici, funghi e licheni.
let W = B * P ^ 0.3 * exp((T - 15) / 13.7);
// L’attività dei vulcani è quella di oggi.
P' = (1 - W) / 0.4;
// Un tempo lungo, perché con poca vita la riserva deve crescere molto.
run 200;
// La temperatura alla fine.
show "temperatura" T;
// L’anidride carbonica alla fine.
show "anidride carbonica" P;
// Quanto la vita ha raffreddato la Terra rispetto a una con un decimo della sua azione.
show "differenza da una vita dieci volte più debole" 7.03 * log(10 * B);
```

Nella formula l’azione dei viventi compare accanto a quella dei vulcani, dentro il logaritmo. Essa sposta la temperatura e lascia intatto il coefficiente dell’effetto del Sole. Le rette della figura sono parallele. La vita ha cambiato il *valore* che il termostato mantiene, e non ha cambiato la *precisione* con cui lo mantiene. Chi confrontasse una Terra viva e una spenta troverebbe la prima molto più fresca, e la troverebbe ugualmente sensibile ai disturbi. Dei due significati che la parola regolazione tende a confondere, uno soltanto è presente.

Circa trecentottanta milioni di anni fa comparvero le prime foreste, e le loro radici attaccarono il suolo in profondità. L’anidride carbonica diminuì, e con ogni probabilità ciò contribuì a una lunga epoca glaciale. Il raffreddamento fu utile ad alcuni e dannoso ad altri. Gli alberi avevano guadagnato potassio.

## Il danno del calore eccessivo {#gobba}

I muschi sono indifferenti al clima quanto allo scopo. Il loro vigore, al contrario, dipende dalla temperatura, e ciò introduce la vita nell’anello in un modo diverso.

```figura nome=gobba
Il consumo delle rocce quando le piante vi aggiungono la propria azione, che è massima intorno ai ventidue gradi e cessa a quaranta.
```

```banco nome=piante titolo="Un termostato con due posizioni" vista=phase
// Il termostato quando l’azione delle piante dipende dalla temperatura.

// L’attività dei vulcani.
param "attività dei vulcani" V = 6 in 0.5..8;
// La temperatura all’inizio, in gradi.
param "temperatura all’inizio" a = 38 in 0..60;
// La temperatura, che qui riassume anche l’anidride carbonica.
state T = a;
// L’anidride carbonica che corrisponde a quella temperatura.
let P = 2 ^ ((T - 15) / 3);
// Le piante lavorano meglio a ventidue gradi, e cessano a quattro e a quaranta.
let H = (1 + 9 * max(0, 1 - ((T - 22) / 18) ^ 2)) / 8.64;
// Le rocce, con l’aiuto delle piante.
let W = H * P ^ 0.3 * exp((T - 15) / 13.7);
// La temperatura sale quando i vulcani versano più di quanto le rocce consumino.
T' = V - W;
// Il tempo necessario per raggiungere l’equilibrio.
run 40;
// La temperatura alla fine.
show "temperatura" T;
```

Dal lato freddo le piante rafforzano il termostato. Un riscaldamento le favorisce, esse consumano altra roccia e la correzione è più energica di quella che le rocce compirebbero da sole. Dal lato caldo l’effetto si rovescia, e un riscaldamento che le danneggi indebolisce la correzione fino a mutarla nel suo contrario. Con vulcani molto attivi la Terra può trovarsi in due stati. In uno è verde e ha ventisette gradi. Nell’altro è quasi nuda e ne ha quarantatré. La figura del banco segna con un cerchio vuoto il punto che li separa.

È la terza volta che si incontrano due stati stabili e una soglia fra di essi, dopo l’isola invasa dalla scheda e il giardino delle margherite. Il prossimo capitolo li cercherà nel clima della Terra, dove uno dei due è già stato visitato.

## Le nuvole del plancton {#nuvole}

Il termostato delle rocce ha dalla propria parte una fisica sicura e una lentezza esasperante. Nel 1987 Lovelock propose con Robert Charlson, Meinrat Andreae e Stephen Warren un anello che sarebbe stato rapido, e nel quale la vita avrebbe avuto la parte principale. Le iniziali dei quattro cognomi compongono in inglese la parola che significa artiglio. L’ipotesi è nota con quel nome, CLAW.

```figura nome=nuvole
L’anello proposto nel 1987. I segni dicono se un aumento della prima grandezza accresce o riduce la seconda.
```

Alcune alghe del plancton producono una sostanza contenente zolfo che le protegge dal gelo e dalla salsedine. Quando muoiono ne deriva un gas, il dimetilsolfuro, al quale si deve una parte dell’odore del mare. Nell’aria esso forma granelli minuscoli, e intorno ai granelli si condensa il vapore. Con più granelli le gocce sono più numerose e più piccole, e la nuvola è più bianca. Se il plancton prosperasse nel caldo, un mare più caldo si coprirebbe di nuvole più chiare e ne sarebbe raffreddato.

L’ipotesi aveva un merito raro: tutti i legami dell’anello si potevano misurare, uno per uno. Più di vent’anni di misure hanno confermato che il gas esiste, che è prodotto dal plancton e che forma granelli. Hanno anche mostrato che nella maggior parte dei mari i granelli provengono soprattutto dagli spruzzi salati e da altre sorgenti, e che la risposta del plancton al calore ha spesso il segno opposto a quello supposto. Nel 2011 Patricia Quinn e Timothy Bates ne conclusero, sulla stessa rivista che l’aveva pubblicata, che era tempo di metterla a riposo.

Se ne ricava una regola. Il segno di un anello è il prodotto dei segni dei suoi legami, e la sua forza il prodotto delle loro forze. Un solo legame debole rende debole l’intero anello, e un solo segno sbagliato lo rovescia. Un racconto che percorre cinque passaggi plausibili può condurre a un risultato che non lo è.

## L’azoto, o il beneficio proprio {#azoto}

Il plancton ha bisogno di azoto e di fosforo, all’incirca sedici atomi del primo per ognuno del secondo. Nel 1934 Alfred Redfield osservò che le acque profonde di tutti gli oceani li contengono quasi in quella proporzione. È un ciclo in cui la vita regola con certezza, e nessuno lo discute. Il fosforo proviene dalle rocce. L’azoto utilizzabile viene di continuo distrutto da microbi che ne fanno un gas, e per mantenere la proporzione qualcuno deve rifornirlo nella giusta misura.

```figura nome=azoto
L’azoto del mare quando la sua distruzione aumenta, con i microbi capaci di prenderlo dall’aria e senza di essi.
```

```banco nome=mare titolo="Due specie di plancton" vista=time
// Microbi che prendono l’azoto dall’aria, plancton ordinario e azoto disciolto.

// Quanta parte dell’azoto viene distrutta in ogni unità di tempo.
param "distruzione dell’azoto" d = 0.1 in 0.02..0.5;
// Quanto costa prendere l’azoto dall’aria, in proporzione alla crescita.
param "costo del prelievo dall’aria" c = 0.2 in 0..0.6;
// I microbi che lo prendono dall’aria.
state x = 0.1;
// Il plancton ordinario, che deve trovarlo nell’acqua.
state y = 0.3;
// Gli atomi di azoto per ogni atomo di fosforo.
state R = 15;
// La luce e il fosforo ancora disponibili.
let f = 1 - x - y;
// I microbi crescono in ogni caso, un poco meno degli altri.
x' = x * (f * (1 - c) - 0.2) + 0.0005 * f;
// Il plancton ordinario rallenta quando l’azoto è meno di sedici atomi per uno di fosforo.
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
// L’azoto è ricostituito dai microbi che muoiono, ed è distrutto da altri.
R' = 10 * x - d * R;
// Un tempo lungo.
run 400;
// La proporzione alla fine.
show "atomi di azoto per atomo di fosforo" R;
// La quota dei microbi che prendono l’azoto dall’aria.
show "microbi che prendono l’azoto dall’aria" x;
```

Prendere l’azoto dall’aria costa molta energia, e chi lo fa cresce più lentamente degli altri. Se l’azoto disciolto abbonda questi microbi perdono la gara; se scarseggia il plancton ordinario rallenta, essi prevalgono, e morendo lasciano nell’acqua ciò che hanno raccolto. Il lettore moltiplichi per dieci la distruzione. La proporzione cambia di pochi decimi, e i microbi diventano dieci volte più numerosi.

È il meccanismo delle margherite. Due specie convivono soltanto quando crescono con la stessa rapidità, e ciò fissa la proporzione, a poco meno di sedici. La parte che manca è il costo. Il capitolo 15 aveva mostrato che un anello di questo tipo richiede una condizione, che il beneficio comune sia un sottoprodotto del beneficio proprio. Qui la condizione è soddisfatta. Chi prende l’azoto dall’aria lo tiene per sé finché vive, e la concorrenza lo premia proprio quando agli altri manca.

Il fosforo e il ferro non offrono la stessa possibilità, perché nell’aria non ne esiste una riserva da cui prenderli. Le Hawaii ne danno una prova ordinata per età. Nelle foreste cresciute su lave di trecento anni manca l’azoto, che i microbi non hanno ancora raccolto. In quelle di quattro milioni di anni manca il fosforo, che le piogge hanno portato via o che si è chiuso in minerali insolubili. Vi ritornerà quando il fondo del mare sarà sollevato. In una parte degli oceani manca il ferro. Nel 1993 una spedizione ne sciolse 445 chilogrammi in 64 chilometri quadrati di Pacifico, e in pochi giorni il plancton cominciò a crescere quattro volte più rapidamente. Una concorrenza ben disposta regola ciò che qualcuno sa produrre, e nulla può contro ciò che non arriva.

## La salinità del mare {#sale}

Nel 1715 l’astronomo Edmond Halley propose di misurare l’età del mondo con il sale. I fiumi ne portano al mare un poco ogni anno, l’acqua evapora e il sale rimane. Nel 1899 il geologo John Joly eseguì il calcolo, e trovò circa novanta milioni di anni. La Terra ne ha cinquanta volte di più. Joly aveva misurato con cura una grandezza diversa, il tempo di permanenza. Il sale deve avere un’uscita.

```figura nome=sale
Il sale del mare con tre ipotesi sull’uscita. La linea tratteggiata è il limite che quasi nessun vivente oltrepassa.
```

Lovelock ne fece una questione per Gaia. In un’acqua che contenga più del sei per cento di sale le cellule si disfano, e soltanto pochi microbi hanno trovato un rimedio. Il mare ne contiene il 3,4, e la vita vi è rimasta per miliardi di anni. Egli suggerì che fosse la vita stessa a provvedere, costruendo con le barriere coralline le lagune nelle quali il sale si deposita. La presentò come una congettura, e finora non ha trovato conferme.

L’uscita principale si conosce. Un braccio di mare rimane isolato in un clima asciutto, l’acqua evapora, e il sale resta sul fondo in strati che possono superare il chilometro. Accadde al Mediterraneo fra 5,97 e 5,33 milioni di anni fa, e tutti gli oceani ne persero fra il sette e il dieci per cento. A chiudere i golfi sono i continenti, che si muovono per ragioni proprie.

```banco nome=sale titolo="Un’uscita che si apre di rado" vista=time
// Il sale del mare, uno è quello di oggi, con golfi che si prosciugano a intervalli regolari.

// Ogni quanti milioni di anni un golfo si chiude.
param "milioni di anni fra due golfi" g = 20 in 8..80;
// Uno se i golfi si chiudono, zero se non si chiudono mai.
param "golfi" b = 1 in 0..1;
// Il sale.
state S = 1;
// Ogni golfo resta chiuso per un settimo dell’intervallo.
let G = sin(2 * pi * t / g) > 0.9;
// I fiumi rinnovano il sale in ottanta milioni di anni, i golfi ne tolgono una frazione.
S' = 1 / 80 - 0.087 * b * G * S;
// Seicento milioni di anni.
run 600;
// Il sale alla fine.
show "sale" S;
```

```calcolo titolo="L’ampiezza delle oscillazioni"
Un golfo si chiuda ogni venti milioni di anni, e tolga ogni volta al mare un quarto del sale che contiene. Nello stesso tempo i fiumi ne riportano un quarto del livello di oggi. Se i golfi fossero puntuali il livello salirebbe ogni volta fino a uno e ridiscenderebbe a 0,75, senza altre variazioni. I golfi non sono puntuali. Un intervallo su venti dura più di sessanta milioni di anni, e in quel tempo il livello sale da 0,75 a 1,5. Tre chiusure ravvicinate lo riducono da uno a 0,42. L’ampiezza delle oscillazioni è opera del caso, perché tutto il resto è regolare.

I fiumi portino in un tempo $T$ tutto il sale contenuto nel mare, e i golfi si chiudano a caso, in media ogni $g$. Perché il livello medio resti uguale a uno ciascuno deve toglierne la frazione $f = g/T$. Il quadrato medio $m$ del sale segue

$$m' = \frac{2}{T} - \frac{1}{g} \left[ 1 - (1 - f)^2 \right] m$$

e si ferma in $m = 1/(1 - f/2)$. Lo scarto tipico intorno alla media è la radice di $m - 1$, ossia

$$\sigma = \sqrt{\frac{g}{2T - g}}$$

Con $T = 80$ e un golfo ogni venti milioni di anni risulta 0,38. Il limite del sei per cento si trova a 0,76 sopra il livello di oggi, due volte tanto. Golfi più frequenti e più piccoli darebbero la stessa media e oscillazioni minori.
```

Il sale avrebbe potuto essere il caso ideale per Gaia, una grandezza vitale trattenuta entro margini stretti. L’esame mostra un lago con un varco che si apre di rado. Se i golfi sono frequenti il livello oscilla poco, e non occorre che qualcuno lo sorvegli. Le ricostruzioni indicano che è cambiato: all’inizio dell’era degli animali il mare era più salato di oggi, forse vicino al cinque per cento. Il limite non è stato raggiunto, e la distanza che ne rimase non è stata scelta da nessuno.

## Tre anelli {#paragone}

| Aspetto | Le rocce e i vulcani | Le nuvole del plancton | L’azoto del mare |
| --- | --- | --- | --- |
| Grandezza regolata | La temperatura, attraverso l’anidride carbonica | La temperatura, attraverso le nuvole | L’azoto in rapporto al fosforo |
| Elemento che chiude l’anello | La chimica della roccia, che la vita accelera | Le alghe | Microbi in concorrenza |
| Beneficiario dell’azione | Nessuno | Nessuno, le nuvole si formano altrove | Chi agisce |
| Tempo necessario | Centinaia di migliaia di anni | Giorni o settimane | Migliaia di anni |
| Esito delle misure | Il meccanismo esiste, la sua forza è discussa | Due legami non hanno retto | Accettato, con esattezza imperfetta |

La terza riga risponde alla domanda con cui il capitolo precedente si chiudeva. Un anello che nessuno guadagni a chiudere può esistere. Il termostato delle rocce lo dimostra, e non ha bisogno di alcun vantaggio perché non ha bisogno di alcun vivente. Se l’anello passa per il comportamento di organismi, regge alla prova quello in cui ciascuno agisce per sé.

La Terra è regolata in parte, e in modi diversi. Alcune proporzioni del mare sono governate dalla vita. La temperatura è trattenuta, sui tempi lunghissimi, da una reazione chimica che la vita ha reso più rapida senza renderla più precisa. Sui tempi in cui si svolge la storia degli esseri viventi, che sono molto più brevi, nessun termostato riconosciuto protegge il clima. Chi usasse una sola parola per i tre casi direbbe qualcosa di vero di uno, di dubbio di un altro e di falso del terzo.

## Dall’isola alla Terra {#terra}

Bryum è una Terra in miniatura, e differisce dall’originale soprattutto per l’orologio. La stufa fa le veci dei vulcani, le pietre quelle dei continenti, la crosta bianca quelle del calcare che si accumula nei mari. Le pietre della serra sono state frantumate, e offrono all’acqua una superficie enorme rispetto all’aria che devono ripulire. Ciò che sulla Terra richiede centinaia di migliaia di anni vi si compie in pochi giorni.

```figura nome=isola_16
Il sedicesimo anello dell’isola, Bryum, e ciò che vi corrisponde sulla Terra.
```

Su un punto chi difende Gaia e chi la critica possono trovarsi d’accordo, e la miniatura lo rende visibile. L’anello delle rocce funzionerebbe in una serra senza muschi, e con i muschi funziona a una temperatura più bassa. La vita vi è entrata come un operaio che accelera una macchina già in moto. Nell’anello dell’azoto occupa invece ogni posto, e se la si togliesse non resterebbe nulla da regolare.

## Il ghiaccio sui vetri {#ghiaccio}

Il ventottesimo giorno il vento girò. La cenere del Tifone, che fino ad allora era stata spinta al largo, coprì il cielo, e il sole divenne un disco pallido. Nella terza serra la temperatura cominciò a scendere. Alnus calcolò che le pietre avrebbero rallentato e che la stufa, in una settimana, avrebbe riportato il calore al suo valore. La previsione era corretta.

Il trentesimo giorno comparve sui vetri la brina. Era una striscia bianca, lungo il bordo inferiore, e la poca luce che la raggiungeva veniva rimandata verso il mare. Il giorno seguente la striscia era più larga. La serra si raffreddava perché era bianca, e diventava più bianca perché si raffreddava. Alnus rifece il calcolo e si accorse di avere dimenticato qualcosa. La stufa aveva bisogno di una settimana, e al ghiaccio ne bastava mezza.

## Esercizi {#esercizi}

### Esercizio: Vulcani meno attivi {#vulcani_stanchi}

L’attività dei vulcani si riduce alla metà. Si calcoli la temperatura alla quale il termostato delle rocce si assesta. Si calcoli poi la temperatura se, con i vulcani di oggi, il Sole scaldasse la Terra di dieci gradi in più. Si determini infine quale attività dei vulcani compenserebbe esattamente quell’aumento.

```suggerimento
Si usi $T = 15 + 0{,}487 \, F + 7{,}03 \, \ln V$, con $\ln 0{,}5 = -0{,}693$.
```

```suggerimento
La compensazione richiede $0{,}487 \cdot 10 + 7{,}03 \, \ln V = 0$.
```

```risposta
Con $V = 0{,}5$ si ottiene $T = 15 - 7{,}03 \cdot 0{,}693 = 10{,}1$ gradi. Con $F = 10$ la temperatura è 19,9 gradi. I due spostamenti sono uguali e contrari, 4,9 gradi in meno e 4,9 in più.

La compensazione richiede $\ln V = -4{,}87/7{,}03 = -0{,}693$, cioè $V = 0{,}5$. Dieci gradi forniti dal Sole equivalgono a un raddoppio dei vulcani, e li annulla un dimezzamento. La coincidenza dipende dai valori scelti per le tre costanti.

Il risultato generale è che il termostato non distingue l’origine di un disturbo. Chi leggesse soltanto il termometro troverebbe quindici gradi, e concluderebbe che nulla è accaduto. Due disturbi opposti si possono compensare senza che nulla li abbia messi d’accordo.
```

### Esercizio: Il prezzo dell’azoto {#prezzo}

I microbi che prendono l’azoto dall’aria crescono di una frazione $c$ più lentamente del plancton ordinario ben nutrito. Si trovi la proporzione fra azoto e fosforo alla quale le due specie convivono, in funzione di $c$, e la si calcoli per $c = 0$, $0{,}2$ e $0{,}4$. Si spieghi perché la proporzione non dipende da quanto azoto viene distrutto, e che cosa dipende invece dalla distruzione. Si indichi quando la regolazione smette di funzionare.

```suggerimento
Le due specie convivono quando crescono con la stessa rapidità, cioè quando $1 - c = R/16$.
```

```suggerimento
Per mantenere $R$ la provvista deve pareggiare la distruzione, e la provvista è proporzionale al numero dei microbi.
```

```risposta
Si immagini che l’azoto scarseggi. Il plancton ordinario rallenta, e i microbi, che lo prendono dall’aria, crescono più di esso. Morendo lasciano azoto nell’acqua, e il plancton ordinario accelera. Lo scambio si arresta quando le due specie crescono con la stessa rapidità, cioè quando $1 - c = R/16$. Si ottiene $R = 16 (1 - c)$, cioè 16, 12,8 e 9,6. Quanto più costa prendere l’azoto dall’aria, tanto più deve scarseggiare perché convenga farlo.

La proporzione è fissata dalla concorrenza, e la distruzione non vi compare. Una distruzione doppia richiede una provvista doppia, e quindi il doppio dei microbi. La quantità di azoto è regolata e la composizione del plancton è ciò che viene sacrificato per regolarla, come il colore del suolo nella serra delle margherite.

La regolazione cessa quando la provvista necessaria richiederebbe più microbi di quanti il mare ne possa ospitare. A quel punto il plancton ordinario scompare e la proporzione comincia a diminuire.
```

### Esercizio: Vulcani più attivi {#vulcani_attivi}

Si modifichi il programma in modo che i vulcani versino il doppio di quanto versano oggi. Il resto deve rimanere invariato.

```inizio
// Il termostato delle rocce con i vulcani di oggi.

// L’anidride carbonica.
state P = 1;
// La temperatura.
let T = 15 + 3 * log(P) / log(2);
// Il consumo delle rocce.
let W = P ^ 0.3 * exp((T - 15) / 13.7);
// Questa riga va corretta: il primo numero fra parentesi è l’attività dei vulcani.
P' = (1 - W) / 0.4;
// Cinque milioni di anni.
run 5;
// La temperatura alla fine.
show "temperatura" T;
```

```soluzione confronta=andamento
// Il termostato delle rocce con vulcani due volte più attivi.

// L’anidride carbonica.
state P = 1;
// La temperatura.
let T = 15 + 3 * log(P) / log(2);
// Il consumo delle rocce.
let W = P ^ 0.3 * exp((T - 15) / 13.7);
// L’attività dei vulcani è raddoppiata.
P' = (2 - W) / 0.4;
// Cinque milioni di anni.
run 5;
// La temperatura alla fine.
show "temperatura" T;
```

```suggerimento
La temperatura deve avvicinarsi a 19,9 gradi.
```

```sbagliata
state P = 1;
let T = 15 + 3 * log(P) / log(2);
let W = P ^ 0.3 * exp((T - 15) / 13.7);
P' = (1.5 - W) / 0.4;
run 5;
show "temperatura" T;
```

### Esercizio: Un mare senza rifornimento {#mare_povero}

Nel programma i microbi capaci di prendere l’azoto dall’aria non crescono, e il mare si impoverisce. Si restituisca loro una crescita pari a otto decimi di quella del plancton ben nutrito. Il resto deve rimanere invariato.

```inizio
// Un mare nel quale nessuno rifornisce l’azoto distrutto.

// I microbi che lo prenderebbero dall’aria.
state x = 0.1;
// Il plancton ordinario.
state y = 0.3;
// Gli atomi di azoto per ogni atomo di fosforo.
state R = 15;
// La luce e il fosforo ancora disponibili.
let f = 1 - x - y;
// Questa riga va corretta: il numero che moltiplica f è la crescita dei microbi.
x' = x * (f * 0 - 0.2);
// Il plancton ordinario.
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
// L’azoto è ricostituito dai microbi, ed è distrutto da altri.
R' = 10 * x - 0.1 * R;
// Un tempo sufficiente.
run 120;
// La proporzione alla fine.
show "atomi di azoto per atomo di fosforo" R;
```

```soluzione confronta=andamento
// Un mare nel quale la concorrenza rifornisce l’azoto distrutto.

// I microbi che lo prendono dall’aria.
state x = 0.1;
// Il plancton ordinario.
state y = 0.3;
// Gli atomi di azoto per ogni atomo di fosforo.
state R = 15;
// La luce e il fosforo ancora disponibili.
let f = 1 - x - y;
// I microbi crescono otto decimi del plancton ben nutrito.
x' = x * (f * 0.8 - 0.2);
// Il plancton ordinario.
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
// L’azoto è ricostituito dai microbi, ed è distrutto da altri.
R' = 10 * x - 0.1 * R;
// Un tempo sufficiente.
run 120;
// La proporzione alla fine.
show "atomi di azoto per atomo di fosforo" R;
```

```suggerimento
La proporzione deve tendere a otto decimi di sedici.
```

```sbagliata
state x = 0.1;
state y = 0.3;
state R = 15;
let f = 1 - x - y;
x' = x * (f * 0.4 - 0.2);
y' = y * (f * min(1, R / 16) - 0.2) + 0.0005 * f;
R' = 10 * x - 0.1 * R;
run 120;
show "atomi di azoto per atomo di fosforo" R;
```

## Per approfondire {#letture}

- J.-J. Ebelmen, *Sur les produits de la décomposition des espèces minérales de la famille des silicates*, «Annales des Mines» 7 (1845), pp. 3-66.
- J. C. G. Walker, P. B. Hays, J. F. Kasting, *A Negative Feedback Mechanism for the Long-Term Stabilization of Earth’s Surface Temperature*, «Journal of Geophysical Research» 86 (1981), pp. 9776-9782.
- D. W. Schwartzman, T. Volk, *Biotic Enhancement of Weathering and the Habitability of Earth*, «Nature» 340 (1989), pp. 457-460.
- R. J. Charlson, J. E. Lovelock, M. O. Andreae, S. G. Warren, *Oceanic Phytoplankton, Atmospheric Sulphur, Cloud Albedo and Climate*, «Nature» 326 (1987), pp. 655-661.
- P. K. Quinn, T. S. Bates, *The Case Against Climate Regulation via Oceanic Phytoplankton Sulphur Emissions*, «Nature» 480 (2011), pp. 51-56.
- T. Tyrrell, *On Gaia*, Princeton University Press, Princeton 2013, capitolo 6 per l’azoto, capitolo 7 per le foreste, capitolo 9 per le rocce.
- F. Jabr, *Una creatura chiamata Terra*, traduzione di T. Albanese, Aboca, Sansepolcro 2025, capitoli 4 e 8.
- W. W. Hay e altri, *Evaporites and the Salinity of the Ocean during the Phanerozoic*, «Palaeogeography, Palaeoclimatology, Palaeoecology» 240 (2006), pp. 3-46; J. E. Lovelock, *Gaia. A New Look at Life on Earth*, Oxford University Press, Oxford 1979, nuova edizione 2000, capitolo 6.
- J. H. Martin e altri, *Testing the Iron Hypothesis in Ecosystems of the Equatorial Pacific Ocean*, «Nature» 371 (1994), pp. 123-129.
- P. M. Vitousek, H. Farrington, *Nutrient Limitation and Soil Development. Experimental Test of a Biogeochemical Theory*, «Biogeochemistry» 37 (1997), pp. 63-75; M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, pp. 422-423 e 466.
