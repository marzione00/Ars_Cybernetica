---
sottotitolo: Cronache di Themis · Le vasche di Hedera
apertura: Quattro vasche erano state collegate in una notte da un operaio che non possedeva alcuno schema. Alcuni tubi erano certamente invertiti, e una vasca avrebbe dovuto traboccare entro poche ore. Dopo cinque giorni nessuna aveva traboccato.
copertina: vasche
---

## Una macchina priva di scopo {#gloucester}

Quattro cassette metalliche, ricavate da comandi per lo sgancio delle bombe che la Royal Air Force non usava più, e sopra ciascuna un ago magnetico che poteva ruotare a destra e a sinistra. William Ross Ashby finì di costruire questo apparecchio nel marzo del 1948, dopo due anni di lavoro, nell’ospedale psichiatrico di Barnwood House, alla periferia di Gloucester. Quando tutto era in ordine i quattro aghi stavano al centro. Se qualcuno ne spostava uno, tutti si agitavano per qualche istante e poi ritornavano al centro.

Un visitatore ne sarebbe rimasto poco impressionato, poiché anche una bilancia ritorna al centro. Ashby lo invitava allora a scambiare i fili fra due cassette, a invertire una polarità, a legare insieme due aghi con una bacchetta. Gli aghi correvano verso il bordo, si udivano alcuni scatti, e dopo qualche oscillazione erano di nuovo al centro. L’apparecchio si era adattato a un danno che il suo costruttore non aveva previsto e che esso non era in grado di descrivere.

Ashby lo chiamò omeostato. L’anno seguente la rivista *Time* riferì che lo considerava la cosa più vicina a un cervello artificiale che l’uomo avesse progettato; Alan Turing, informato del progetto quando era ancora sulla carta, gli aveva suggerito di risparmiarsi la fatica e di simularlo su un calcolatore. L’apparecchio non produceva nulla. Alle domande non rispondeva. Il suo interesse stava per intero nel modo in cui ritrovava la quiete.

## Quattro cassette e venticinque contatti {#vasche}

A Themis le vasche di Hedera, la prima serra, si versavano acqua a vicenda. Un tubo che partiva da una vasca troppo piena poteva riempirne un’altra oppure vuotarla, secondo il modo in cui era stato montato, e nessuno lo sapeva. Il meccanico Alnus ragionò sugli scostamenti dal livello ordinario, misurati in palmi. Lasciata a sé stessa ogni vasca riprende il proprio livello in circa un’ora, grazie a uno sfioratore, mentre le altre la spingono in un senso o nell’altro, ciascuna in proporzione al proprio scostamento. L’orlo si trova poco più di un palmo sopra il livello ordinario, e il fondo poco più di un palmo sotto.

Sotto ogni vasca c’era la cassetta. Alnus la aprì, e vi trovò un selettore con venticinque contatti disposti in cerchio, a ciascuno dei quali corrispondeva un diverso modo di aprire e chiudere i tubi in arrivo. I venticinque modi non seguivano alcun criterio. Sembravano estratti a sorte, e come egli apprese più tardi lo erano. Una volta all’ora un orologio esaminava il galleggiante, e se la vasca si trovava a più di un palmo dal livello ordinario il selettore scattava al contatto seguente. In caso contrario non accadeva nulla.

```banco nome=vasche titolo="Le vasche e i loro selettori" vista=needles
// Quattro vasche collegate a caso: ognuna cambia i propri collegamenti quando il livello supera il limite.

// Quanto fortemente una vasca può spingere un’altra.
param "forza dei collegamenti" c = 2 in 0.5..4;
// Per quante ore si osserva la serra.
param "ore" h = 120 in 24..480;
// Quattro vasche, ciascuna collegata a tutte le altre.
let H = homeostat(4, c, 1, h);
// Quante volte un selettore è scattato.
show "cambiamenti dei collegamenti" jumps(H);
// Vale 1 se nell’ultimo terzo del tempo nessun selettore è scattato.
show "serre che hanno trovato la quiete" calm(H);
```

Un altro campione corrisponde a un altro operaio. Con una forza di 2 una serra su due circa trova la quiete dopo due cambiamenti o meno, e quasi tutte la trovano nelle prime ore. Talvolta i primi collegamenti sono già adatti; talvolta occorrono dieci o venti scatti, e il disegno mostra livelli che salgono, urtano il limite e ripartono. Poi gli scatti cessano. Da quel momento i disturbi che una volta al giorno muovono le vasche si spengono da soli.

```figura nome=scatti
Le prime dieci ore di una serra. Ogni curva è il livello di una vasca, i cerchi in alto segnano gli scatti dei selettori.
```

Il provveditore Ilex chiese quale delle venticinque posizioni fosse quella giusta. Alnus rispose che la domanda non aveva risposta: una posizione è adatta soltanto insieme a quelle scelte dalle altre tre vasche, e la stessa combinazione diventerebbe disastrosa se un tubo venisse spostato. Le combinazioni possibili sono venticinque alla quarta, cioè 390.625. L’apparecchio non le aveva esaminate. Si era fermato alla prima che gli permetteva di fermarsi.

## Due ordini di retroazione {#anelli}

Un regolatore come quello della macchina possiede un solo anello, e l’anello ha il segno giusto perché qualcuno lo ha montato con cura. Nella serra gli anelli erano molti, i loro segni ignoti, e qualcuno era sicuramente sbagliato. Vi rimediava un secondo anello, più lento, che agiva sui collegamenti del primo.

```figura nome=due_anelli
I due anelli dell’omeostato. In menta quello rapido, formato dai livelli e dai collegamenti, in ambra quello lento, che modifica i collegamenti.
```

L’anello lento sa pochissimo. Sa soltanto se un livello ha superato il limite, e possiede una sola risposta, che è cambiare a caso; non registra quali combinazioni ha già provato, e non misura se la nuova sia migliore della precedente. La sua efficacia proviene da un’asimmetria. Una combinazione instabile porta presto un livello oltre il limite, e con ciò si elimina da sé, mentre una combinazione stabile non provoca alcuno scatto, e perciò dura. Rimangono quelle che non danno motivo di essere cambiate.

Ashby chiamò ultrastabile un sistema di questo genere. La stabilità ordinaria consiste nel ritornare a un valore dopo un disturbo, l’ultrastabilità nel ritornare a uno stato in cui la stabilità ordinaria è di nuovo possibile. Alnus volle metterla alla prova. Una mattina invertì tutti i tubi che partivano dalla prima vasca.

```figura nome=rovescio
Le stesse vasche fra la novantesima e la centoquarantesima ora. Alla centesima vengono invertiti i tubi che partono dalla prima.
```

Per sette ore nulla cambiò. I livelli erano vicini all’ordinario, e un piccolo scostamento impiega qualche tempo a diventare visibile. Poi due vasche si allontanarono insieme, un livello superò il limite e i selettori ripresero a scattare. Dopo sette cambiamenti la serra era tranquilla. I tubi della prima vasca erano ancora invertiti; qualche altro collegamento, altrettanto arbitrario, compensava adesso l’inversione, e chi avesse aperto le cassette per capire quale fosse avrebbe trovato soltanto numeri estratti a sorte.

Alnus rimise allora i tubi nella posizione originaria, e scoprì un limite che la prova precedente aveva nascosto. La soluzione delle prime ore era perduta. I selettori non conservano alcuna traccia delle posizioni abbandonate, e una serra che ritorna in condizioni già incontrate può dover ricominciare la ricerca come se non le avesse mai conosciute. Un organismo che alternasse ogni giorno due ambienti con questo solo mezzo passerebbe la vita a cercare. Ashby lo riconobbe, e dedicò gli anni seguenti ad apparecchi più complicati, nei quali le soluzioni trovate potessero accumularsi. L’omeostato si adatta e non impara, e la differenza fra le due cose occuperà la seconda parte, dove l’ufficio di sanità dovrà decidere quali rilevatori conservare.

## Il numero dei tentativi {#tentativi}

La durata della ricerca dipende da una sola quantità, la probabilità che una combinazione presa a caso sia stabile. Con due vasche la si può calcolare per intero. Il calcolo mostra che cosa renda instabile un insieme di parti ciascuna delle quali, da sola, sarebbe tranquilla.

```calcolo titolo="Due vasche"
Nella prima vasca l’acqua è un dito più alta di quanto dovrebbe. Da sola ritornerebbe al proprio livello. È collegata però a una seconda, che ne risente e sale di $b$ dita, e la seconda restituisce alla prima $a$ volte ciò che ha ricevuto. Del dito iniziale, compiuto il giro, ritornano $ab$ dita. Se i collegamenti sono 2 e 0,4 ne ritornano 0,8, e a ogni giro l’agitazione si riduce. Se sono 1,5 e 0,8 ne ritornano 1,2, e l’agitazione cresce. Un collegamento forte può essere innocuo, e due di media forza possono non esserlo.

Con le equazioni si giunge allo stesso confine. Siano $x$ e $y$ gli scostamenti:

$$x' = -x + a \, y, \qquad y' = -y + b \, x$$

Cercando soluzioni proporzionali a $e^{\lambda t}$ si ottiene $(\lambda + 1)^2 = a b$, e quindi $\lambda = -1 \pm \sqrt{a b}$. Uno scostamento cresce soltanto se $a b > 1$. Occorre che i due collegamenti abbiano lo stesso segno, e che il loro prodotto superi l’unità. Quando i segni sono opposti ciò che ritorna spinge nel verso contrario, le vasche oscillano e si quietano sempre.

Siano ora $a$ e $b$ estratti a caso fra $-c$ e $c$, con $c > 1$. I segni sono uguali una volta su due. La probabilità che il prodotto dei valori assoluti superi uno è la parte di un quadrato di lato $c$ che si trova al di sopra della curva $b = 1/a$,

$$\frac{1}{c^2} \int_{1/c}^{c} \left( c - \frac{1}{a} \right) da = \frac{c^2 - 1 - 2 \ln c}{c^2}$$

e la probabilità che la coppia sia stabile è

$$p = 1 - \frac{c^2 - 1 - 2 \ln c}{2 c^2}$$

Con $c = 2$ si ha $p \approx 0{,}80$, con $c = 3$ si ha $p \approx 0{,}68$. In tutti questi casi ciascuna delle due vasche, separata dall’altra, sarebbe tranquilla. L’instabilità non si può attribuire a una di esse, perché appartiene al giro.
```

```banco nome=due_vasche titolo="Due vasche e il segno di un tubo" vista=phase
// Due vasche che si spingono a vicenda: la loro stabilità dipende dal prodotto dei due collegamenti.

// Quanto la seconda vasca spinge la prima; un numero negativo indica un tubo che la vuota.
param "collegamento dalla seconda alla prima" a = 1.5 in -3..3;
// Quanto la prima spinge la seconda.
param "collegamento dalla prima alla seconda" b = -1.5 in -3..3;
// Lo scostamento della prima vasca, in palmi.
state x = 0.5;
// Lo scostamento della seconda.
state y = 0;
// Ogni vasca ritorna al proprio livello in circa un’ora, se l’altra non la disturba.
x' = -x + a * y;
// La stessa legge per la seconda.
y' = -y + b * x;
// Quattro ore.
run 4;
// Se il prodotto supera uno la serra è instabile.
show "prodotto dei collegamenti" a * b;
// Lo scostamento della prima vasca alla fine.
show "scostamento finale della prima" x;
```

Con tre o più vasche gli anelli si moltiplicano, e un calcolo a mano diventa faticoso. Si può procedere per campioni, costruendo molte serre a caso e contando quelle stabili. Con quattro vasche e una forza di 2 lo sono quaranta su cento. Con sei sono undici, con otto poco più di una.

```figura nome=numero
La quota di serre stabili fra diecimila costruite a caso, secondo il numero delle vasche e la forza dei collegamenti.
```

```calcolo titolo="L’attesa media"
Si lanci un dado finché non esce il sei. In seicento lanci i sei sono all’incirca cento, uno ogni sei lanci, e sei è anche il numero medio dei lanci che li separano. Il dado non ricorda gli insuccessi: dopo venti lanci andati a vuoto ne occorrono, in media, ancora sei.

In generale sia $p$ la probabilità che un tentativo riesca. La probabilità che ne occorrano più di $k$ è quella di fallire $k$ volte di seguito, $(1 - p)^k$, e il numero medio di tentativi si ottiene sommando,

$$\sum_{k=0}^{\infty} (1 - p)^k = \frac{1}{p}$$

Per il dado $p$ è un sesto. Una serra di quattro vasche è un dado più generoso, con $p = 0{,}404$ e un’attesa di 2,5 tentativi. Con otto vasche $p = 0{,}013$, e l’attesa è di 77.

La media non va presa per una scadenza. Una volta su tre occorrono più di sei lanci, e più di una serra su tre, fra quelle di otto vasche, si agita ancora dopo settantasette tentativi.

Il paragone con il dado ha un limite. Chi lancia un dado ricomincia ogni volta da capo, e la stima riguarda una ricerca nella quale ogni tentativo sostituisce tutti i collegamenti. Nella serra scattano soltanto i selettori delle vasche oltre il limite. È come possedere molti dadi e rilanciarne alcuni: un tentativo può conservare una parte di ciò che era già adatto, oppure un errore che non si è ancora manifestato. Il numero degli scatti osservati è diverso, e l’andamento al crescere delle vasche è lo stesso.
```

```figura nome=tentativi
La probabilità di non avere ancora trovato collegamenti stabili, dopo un dato numero di tentativi. La forza è 2.
```

## Il prezzo dei collegamenti {#otto}

I selettori di Bellis, la seconda serra, scattavano ancora. Anche i suoi tubi erano stati rifatti in quella notte, e di vasche ne aveva otto. La causa era ormai chiara ad Alnus: una ricerca a caso riesce in poche ore con quattro vasche, con otto può richiedere settimane, con venti non finirebbe mai. Ashby aveva portato il ragionamento all’estremo. Se mille parti devono trovarsi contemporaneamente in ordine, ciascuna con una probabilità di un mezzo, i tentativi necessari sono due alla millesima, un numero di trecentodue cifre.

La medesima quantità di parti può essere messa in ordine molto più rapidamente se le parti sono in gran misura indipendenti. Chi apre una serratura a combinazione provando tutte le cifre insieme impiega un tempo enorme; se la serratura lasciasse udire uno scatto per ogni cifra giusta, le troverebbe una alla volta. In una serra lo scatto corrisponde alla separazione. Un gruppo di vasche che ha raggiunto la quiete la conserva mentre l’altro cerca ancora.

```figura nome=gruppi
Otto vasche, da portare alla quiete insieme oppure a gruppi separati. Ogni barra è il numero medio dei tentativi, su scala logaritmica.
```

```avanzato titolo="Gruppi che cercano insieme"
Si vogliono ottenere due sei con due dadi, e vi sono tre modi di procedere. Lanciandoli insieme, e pretendendo che i due sei escano nello stesso lancio, occorrono in media trentasei lanci. Lanciando il primo finché non riesce, poi il secondo, ne occorrono dodici. Lanciandoli insieme, e mettendo da parte quello che ha già dato il sei, ne occorrono 8,7. I dadi sono gli stessi. Ciò che cambia è se un successo parziale venga conservato.

Siano $m$ i gruppi di vasche e $p$ la probabilità che uno di essi riesca in un tentativo. Se cercano uno dopo l’altro i tentativi sono in media $m / p$. Se cercano nello stesso tempo l’attesa è quella del più lento. Dopo $k$ tentativi un gruppo ha trovato con probabilità $1 - (1 - p)^k$, e tutti hanno trovato con quella probabilità elevata a $m$. La media vale

$$\sum_{k=0}^{\infty} \left[ 1 - \left( 1 - (1 - p)^k \right)^m \right]$$

Con $p = 1/6$ e $m = 2$ si ritrovano gli 8,7 lanci. Con due gruppi di quattro vasche, $p = 0{,}404$, si ottiene 3,4. Con quattro coppie, $p = 0{,}80$, si ottiene 1,8.

Al crescere di $m$ questa somma aumenta soltanto come il logaritmo di $m$, e anche la ragione si vede con i dadi. Di sessanta, dopo il primo lancio, ne restano in gioco una cinquantina, e ogni lancio ne toglie un altro sesto. Raddoppiare i dadi costa quanto occorre per dimezzarli, cioè circa quattro lanci in più. Un sistema diviso in parti indipendenti può crescere quasi senza rallentare la propria ricerca. Uno in cui tutto è collegato a tutto deve ottenere ogni sei nello stesso lancio, e si blocca oltre una dimensione modesta.
```

Fra la separazione completa e il collegamento completo vi sono molti gradi. Nel 1970 Ashby e Mark Gardner studiarono come cambi la probabilità di essere stabile al crescere della quota di collegamenti presenti: con poche parti la stabilità diminuisce a poco a poco, mentre con dieci essi osservarono qualcosa di simile a un interruttore, una quota critica al di sotto della quale quasi ogni sistema è stabile, e al di sopra quasi nessuno. Due anni più tardi Robert May ne diede una dimostrazione per sistemi molto grandi, e pose la domanda agli ecologi. Si riteneva allora che un ambiente con molte specie e molte relazioni dovesse essere il più stabile. Se le relazioni fossero distribuite a caso, il calcolo prevedeva il contrario.

```figura nome=connessi
La quota di apparecchi stabili quando soltanto una parte dei collegamenti possibili è presente. La forza è 2, e ogni punto proviene da quattromila apparecchi.
```

```banco nome=piu_vasche titolo="Otto vasche, con meno tubi" vista=needles
// Una serra più grande, nella quale si può chiudere una parte dei tubi.

// Il numero delle vasche.
param "vasche" n = 8 in 2..12;
// La probabilità che una vasca risenta di un’altra.
param "quota di tubi aperti" g = 1 in 0..1;
// Dieci giorni.
let H = homeostat(n, 2, g, 240);
// Quante volte i selettori sono scattati.
show "cambiamenti dei collegamenti" jumps(H);
// Quante serre, nelle ripetizioni, hanno trovato la quiete.
show "serre che hanno trovato la quiete" calm(H);
```

Con tutti i tubi aperti otto vasche richiedono centinaia di scatti, e dopo dieci giorni oltre metà delle serre li sta ancora producendo. Chiudendo tre tubi su quattro bastano pochi scatti, e la quiete arriva quasi sempre. Alnus chiuse i tubi. Osservò che in questo modo le vasche si aiutavano anche meno, e che un guasto in una di esse non sarebbe più stato compensato dalle lontane. Una regolazione per tentativi richiede che le parti siano collegate abbastanza da correggersi e abbastanza poco da poter cercare.

Al calcolo di May mancava qualcosa, e gli ecologi hanno impiegato alcuni decenni a trovarlo. Le relazioni di un bosco o di uno stagno non sono distribuite a caso. Dove si è riusciti a misurarle, le specie che si influenzano con forza sono poche, e molte altre si influenzano appena; nei modelli costruiti con queste proporzioni i legami deboli smorzano le oscillazioni prodotte da quelli forti. Un numero grande di parti può dunque reggersi, a condizione che la maggioranza dei collegamenti conti poco. È la soluzione di Ashby, i gruppi quasi separati, raggiunta per un’altra via.

## La varietà delle risposte {#varieta}

Le persiane di vetro della serra avevano poche posizioni. Uno degli apprendisti le apriva o le chiudeva secondo il tempo, e il tempo poteva presentarsi in molti modi. La dottoressa Silene, che era scesa a esaminare alcune piante, volle sapere quanto fosse possibile, con quelle posizioni, mantenere una temperatura costante, supponendo che l’apprendista fosse il più abile del mondo.

Ashby aveva trattato il problema come un gioco nel libro che pubblicò nel 1956. Il disturbo sceglie una riga di una tabella, il regolatore sceglie una colonna dopo avere visto la riga, e la casella indica l’esito. In ogni colonna gli esiti sono tutti diversi, perché la stessa posizione delle persiane con il sole e con la nebbia dà temperature differenti.

```figura nome=gioco
Il gioco di Ashby. Le lettere rappresentano temperature. In ambra le caselle ottenute da chi governa le persiane.
```

```calcolo titolo="La varietà necessaria"
Il tempo può presentarsi in sei modi, e le persiane hanno due posizioni. L’apprendista decide in anticipo quale posizione corrisponda a ciascun modo, e la scelta non conta: una delle due posizioni dovrà servire almeno per tre. Sono i sei ospiti di una locanda che ha due stanze, in una delle quali se ne trovano almeno tre. Nella colonna di quella posizione le temperature sono tutte diverse, e chi cerca la costanza ne otterrà non meno di tre.

Siano $D$ i disturbi possibili, $R$ le risposte ed $E$ gli esiti che si producono seguendo una certa strategia. Almeno una risposta viene usata per non meno di $D / R$ disturbi, e a quei disturbi corrispondono esiti tutti diversi. Ne segue

$$E \geq \frac{D}{R}$$

Misurando la varietà con il logaritmo in base due, cioè in bit, la disuguaglianza diventa

$$\log_2 E \geq \log_2 D - \log_2 R$$

I sei modi del tempo sono 2,58 bit, le due posizioni uno, e ne rimangono 1,58, quanti ne occorrono per distinguere tre temperature. Il regolatore sottrae alla varietà del mondo la propria, e non può sottrarre di più. Per avere un solo esito occorre $R \geq D$. Il regolatore deve disporre di almeno tante risposte quanti sono i disturbi.

La disuguaglianza stabilisce un limite che l’abilità non oltrepassa, e tace su come raggiungerlo. Un apprendista distratto, con sei posizioni a disposizione, può ancora ottenere sei temperature.
```

Soltanto la varietà può distruggere la varietà: in questa frase Ashby riassunse il risultato, e lo chiamò legge della varietà necessaria. Vale per qualunque regolatore, qualunque sia la sua origine. L’abilità permette di raggiungere il limite, e nessuna abilità permette di superarlo.

```figura nome=varieta
Il numero minimo di temperature con ventiquattro condizioni del tempo, secondo il numero delle posizioni delle persiane.
```

```banco nome=persiane titolo="Il migliore degli apprendisti" vista=curve
// Il numero minimo di esiti che un regolatore perfetto può ottenere.

// In quanti modi può presentarsi il tempo.
param "condizioni del tempo" D = 24 in 2..64;
// Quante posizioni hanno le persiane.
param "posizioni delle persiane" R = 4 in 1..64;
// La varietà del disturbo, in bit.
let d = log(D) / log(2);
// La varietà delle risposte, in bit.
let r = log(R) / log(2);
// La varietà che rimane non può essere negativa.
let e = max(0, d - r);
// Il numero di temperature diverse, come minimo.
show "temperature diverse, come minimo" 2 ^ e;
// Lo stesso, in bit.
show "varietà che rimane, in bit" e;
```

La legge spiega una particolarità dell’omeostato. Le venticinque posizioni di ogni selettore sembravano uno spreco, dal momento che ne serviva una sola. Ciascuna è però una risposta a un guasto diverso. Un selettore con due posizioni avrebbe potuto rimediare a pochi errori di montaggio; le combinazioni di quattro selettori sono centinaia di migliaia, e la loro varietà copre quella dei guasti che un operaio stanco può commettere in una notte. Il caso produce le risposte senza sapere a quali domande serviranno, e il limite sceglie fra di esse.

Dalla legge discende anche una condizione che non riguarda il numero. Un regolatore deve ricevere informazione sul disturbo o sui suoi effetti. Con mille posizioni delle persiane, un apprendista bendato otterrebbe tante temperature diverse quante sono le condizioni del tempo.

## Trentasette gradi {#corpo}

Nel deserto e sulla neve un uomo in salute mantiene il sangue a circa trentasette gradi. Era un regolatore più antico delle persiane, e Silene lo conosceva. Il fisiologo Walter Cannon, che nel 1929 descrisse questa capacità e altre dello stesso genere, le aveva dato il nome di *omeostasi*, dal quale Ashby ricavò quello della propria macchina.

Il corpo dispone di più risposte, e le impiega in ordine di costo. Allargando o restringendo i vasi della pelle lascia passare più o meno calore, e l’operazione non costa quasi nulla. Se fa troppo freddo deve produrre altro calore, tendendo i muscoli e poi tremando. Se fa troppo caldo deve bagnare la pelle, e spende acqua.

```figura nome=corpo
Il calore che un corpo nudo e a riposo deve produrre, o perdere sudando, per mantenersi a trentasette gradi. I valori sono quelli di un modello semplice.
```

L’intervallo nel quale bastano i vasi si chiama zona termoneutra, e ogni animale a sangue caldo ne possiede una. In una volpe artica si estende fino a molti gradi sotto lo zero, perché la pelliccia fa gran parte del lavoro. Il banco permette di togliere una risposta e di vedere che cosa resta.

```banco nome=corpo titolo="Una risposta in meno" vista=time
// La temperatura del sangue di un uomo nudo e fermo, per sei ore.

// La temperatura dell’aria.
param "temperatura dell’aria" F = 0 in -30..60;
// Uno se l’uomo può tremare, zero se non può.
param "brivido" b = 1 in 0..1;
// Uno se può sudare, zero se non può.
param "sudore" s = 1 in 0..1;
// Il sangue, in gradi.
state T = 37;
// Quanto calore lascia passare la pelle: dieci watt per grado con i vasi chiusi, trenta con i vasi aperti.
let K = 20 + 10 * max(-1, min(1, 10 * (T - 37)));
// Il calore del brivido, trecento watt al massimo.
let B = b * max(0, min(300, 600 * (36.8 - T)));
// Il calore che il sudore porta via, seicento watt al massimo.
let S = s * max(0, min(600, 1200 * (T - 37.2)));
// Cento watt prodotti a riposo, e un corpo di settanta chilogrammi da scaldare.
T' = 3600 * (100 + B - S - K * (T - F)) / 245000;
// Sei ore.
run 6;
// Il sangue alla fine.
show "temperatura del sangue" T;
```

A zero gradi il sangue resta poco sotto i trentasette. Togliendo il brivido scende in sei ore a ventuno. A quaranta gradi è il sudore a decidere, e senza di esso si arriva quasi a quarantatré. In una giornata mite nessuna delle due perdite si avverte: un regolatore a cui manchi una risposta sembra intero finché non arriva il disturbo che la richiede.

Le risposte sono quattro e i disturbi innumerevoli, e la legge di Ashby pare violata. Il conto torna perché ciascuna risposta si può dosare, e una risposta che si dosa ne vale molte. La varietà finisce ai due estremi, dove tutto è già al massimo e il sangue comincia a seguire l’aria.

Il valore da mantenere può a sua volta cambiare. Un ghiro in letargo lascia scendere il proprio sangue fino a pochi gradi, e risparmia quasi tutta l’energia. Se l’aria si avvicina al gelo produce di nuovo calore, quanto basta a non congelare. Il regolatore è rimasto acceso, e ha un altro limite.

## Altre ricerche casuali {#altrove}

Il batterio del capitolo precedente nuota diritto finché le condizioni migliorano, e quando peggiorano compie una capovolta che lo orienta in una direzione qualunque. Quale direzione sia la migliore non lo misura. È la regola dell’anello lento di Ashby, con la direzione del moto al posto dei collegamenti: cambiare a caso quando le condizioni peggiorano, conservare il proprio assetto quando migliorano.

Negli anni Settanta una regola simile permise a molti calcolatori di comunicare su un unico cavo. Nell’Ethernet di Robert Metcalfe e David Boggs nessuno assegna i turni. Quando due macchine trasmettono insieme i segnali si sovrappongono, entrambe se ne accorgono e tacciono, e ciascuna attende un tempo estratto a caso prima di riprovare; se attendessero lo stesso tempo si scontrerebbero di nuovo. Dopo ogni collisione l’intervallo fra i tempi possibili raddoppia, da due valori a quattro, a otto, fino a 1.024, e dopo sedici tentativi falliti la macchina rinuncia. L’ampliamento dell’intervallo è un modo di acquistare varietà. Quante più macchine si contendono il cavo, tanti più tempi diversi occorrono perché due di esse non scelgano lo stesso.

## Tre ricerche {#paragone}

| Aspetto | La serra di Themis | La rete su un solo cavo | Il batterio che nuota |
| --- | --- | --- | --- |
| Segnale d’insuccesso | Un livello oltre il limite | Una collisione | Un peggioramento dell’ambiente |
| Oggetto del cambiamento casuale | I collegamenti di una vasca | Il tempo di attesa | La direzione |
| Fine della ricerca | L’assenza di altri segnali | Una trasmissione riuscita | Nulla, la ricerca riprende di continuo |
| Varietà disponibile | Venticinque contatti per vasca | Fino a 1.024 tempi | Tutte le direzioni |
| Origine del limite | Il costruttore della cassetta | Chi ha scritto il protocollo | La selezione naturale |

L’ultima riga impedisce di considerare l’omeostato un sistema che si regola da sé in ogni senso. I collegamenti li trova per tentativi. Il limite, l’orologio, il selettore e la regola secondo cui si scatta quando il limite è superato sono stati progettati. Ashby ne era consapevole, e distingueva le variabili essenziali di un organismo, come la temperatura del sangue o la quantità di zucchero, da tutte le altre: un animale può modificare il proprio comportamento a caso quando ha fame, a condizione che qualcosa abbia già stabilito che la fame va evitata.

Per la biosfera la ricerca per tentativi appare a prima vista una spiegazione promettente. Un pianeta che cambiasse stato ogni volta che le condizioni diventano estreme, e che conservasse quelle tollerabili, finirebbe per trovarsi in uno stato durevole. Il paragone richiede però che gli elementi siano tutti presenti: un limite, qualcosa che scatti quando il limite è superato, una sorgente di alternative e, soprattutto, la possibilità di fallire più volte senza scomparire. Una serra che trabocca si può asciugare. Il capitolo 14 chiederà quali di questi elementi la Terra possieda.

## Dall’isola alla Terra {#terra}

Nelle vasche di Hedera un selettore scatta quando il livello supera il limite, e per questa via l’equilibrio viene trovato. Sulla Terra qualcosa di simile è avvenuto più volte. Organismi nuovi hanno modificato l’aria o il clima fino a renderli insopportabili per molti, una parte degli abitanti è scomparsa, e con i superstiti è cominciato un assetto diverso.

```figura nome=isola_2
Il secondo anello dell’isola, le vasche di Hedera, e ciò che vi corrisponde sulla Terra.
```

La somiglianza ha un limite, che i conti di questo capitolo permettono di misurare. L’omeostato di Ashby faceva una prova ogni poche ore, e ne aveva a disposizione quante ne voleva. Le grandi crisi della Terra sono state pochissime. Con così pochi tentativi una ricerca a caso riesce soltanto se gli assetti stabili sono frequenti, oppure se il problema è diviso in parti quasi indipendenti, come le vasche separate in gruppi. Il capitolo 14 riprenderà la questione con il nome di selezione sequenziale.

## Le lampade dei sentieri {#lampade}

Ilex aveva ormai due spiegazioni. La velocità si manteneva perché qualcuno l’aveva progettata, e i livelli delle vasche perché un congegno li aveva cercati. Restavano le lampade.

Lungo i sentieri del bosco, fra le terrazze e la sorgente, ve n’erano cento. Erano globi di vetro colmi di acqua marina, nei quali vivevano alghe che splendono quando vengono agitate, e per accenderne uno bastava far girare una paletta. All’inizio della stagione ciascuno veniva affidato a un apprendista. Nessun ordine di servizio stabiliva quando accenderle: ogni apprendista ne guardava due altre, scelte secondo il proprio capriccio, e a ogni rintocco della campana accendeva o spegneva la propria secondo una regola che si era inventato la prima sera. Ilex si era atteso un lampeggiare disordinato. Il quarto giorno, risalendo dalla sala della macchina, si era accorto che quasi tutte le lampade erano ferme, e che le poche rimanenti ripetevano sempre la stessa breve figura.

Domandò ad Alnus dove si trovasse, in quel caso, la cassetta con i contatti. Alnus aveva cercato, e non ve n’era alcuna. Nessun limite era stato stabilito, nessun apprendista aveva mai cambiato la propria regola. L’ordine era presente, e nessuno lo aveva cercato.

## Esercizi {#esercizi}

### Esercizio: L’intervallo fra i tentativi {#ogni_quanto}

In una serra la probabilità che una combinazione presa a caso sia stabile è un quinto, e ogni tentativo richiede tre ore. Si calcoli l’attesa media prima della quiete e la probabilità che dopo trenta ore essa non sia stata ancora trovata. Una seconda serra è formata da due reparti indipendenti, ciascuno dei quali riesce con probabilità un quinto. Si confronti il numero medio di tentativi che occorrono se i due reparti vengono trattati come un solo insieme e se vengono messi in quiete uno dopo l’altro.

```suggerimento
I tentativi sono in media $1 / p$, e la probabilità di averne falliti $k$ di seguito è $(1 - p)^k$.
```

```suggerimento
Due reparti indipendenti, provati insieme, riescono nello stesso tentativo con probabilità $p^2$.
```

```risposta
Occorrono in media cinque tentativi, cioè quindici ore. In trenta ore se ne compiono dieci, e la probabilità di averli falliti tutti è $0{,}8^{10} \approx 0{,}11$. Una serra su nove è ancora agitata dopo un tempo doppio di quello medio.

I due reparti, trattati come un solo insieme, devono riuscire nello stesso tentativo. La probabilità è $1/5 \cdot 1/5 = 1/25$, e l’attesa è di venticinque tentativi. Uno dopo l’altro ne richiedono cinque e cinque, cioè dieci. I reparti e la fortuna sono gli stessi nei due casi. Nel primo, quando un reparto riesce e l’altro fallisce, il successo viene gettato via insieme all’insuccesso.

La differenza aumenta rapidamente con il numero dei reparti. Con tre sarebbero 125 tentativi contro quindici, poiché la prima quantità cresce come una potenza e la seconda in proporzione.
```

### Esercizio: Trenta avarie e cinque chiavi {#avarie}

Una pompa può guastarsi in trenta modi. Alnus dispone di cinque interventi, e lo stesso intervento applicato a guasti diversi produce risultati diversi. Si calcoli il numero minimo di risultati che egli può ottenere, e quanti interventi gli occorrerebbero per ridurli a due. Si dica infine quanti bit di varietà mancano, nella situazione iniziale, per ottenere sempre lo stesso risultato.

```suggerimento
La varietà degli esiti non può essere minore di $D / R$.
```

```suggerimento
In bit la varietà che manca è $\log_2 30 - \log_2 5$.
```

```risposta
Alnus ha cinque interventi per trenta guasti, e almeno uno di essi deve servire per sei. Applicato a sei guasti diversi produce sei risultati diversi. I risultati sono almeno $30 / 5 = 6$, comunque egli distribuisca le proprie chiavi.

Per ridurli a due occorrono $30 / 2 = 15$ interventi, per ridurli a uno ne occorrono trenta. In bit mancano $\log_2 30 - \log_2 5 = \log_2 6 \approx 2{,}58$.

La disuguaglianza contiene due grandezze, e Alnus può agire su entrambe. Può aumentare il numero dei propri interventi, oppure ridurre quello dei guasti possibili, per esempio con una pompa più semplice. Le due strade hanno lo stesso effetto sul risultato. La seconda è meno evidente, perché migliora il regolatore senza toccarlo.
```

### Esercizio: Un eccesso di tubi {#troppi_tubi}

Una serra ha dieci vasche, ciascuna collegata a tutte le altre, e i selettori non smettono di scattare. Si modifichi il programma in modo che ogni collegamento sia presente con probabilità due decimi. Il resto deve rimanere invariato.

```inizio
// Una serra nella quale tutto è collegato a tutto.

// Questa riga va corretta: la terza quantità è la quota di tubi aperti.
let H = homeostat(10, 2, 1, 240);
// Quante volte i selettori sono scattati.
show "cambiamenti dei collegamenti" jumps(H);
```

```soluzione
// Una serra nella quale ogni vasca risente soltanto di poche altre.

// Due tubi su dieci sono aperti.
let H = homeostat(10, 2, 0.2, 240);
// Quante volte i selettori sono scattati.
show "cambiamenti dei collegamenti" jumps(H);
```

```suggerimento
La terza quantità di `homeostat` va da zero a uno.
```

```sbagliata
let H = homeostat(10, 2, 0.8, 240);
show "cambiamenti dei collegamenti" jumps(H);
```

### Esercizio: Un tubo da invertire {#tubo_invertito}

Due vasche si spingono a vicenda nello stesso verso, e gli scostamenti crescono. Si inverta il collegamento che va dalla prima alla seconda. Il resto deve rimanere invariato.

```inizio
// Due vasche che si allontanano insieme dal livello ordinario.

// La prima vasca.
state x = 0.5;
// La seconda.
state y = 0;
// La seconda spinge la prima.
x' = -x + 2 * y;
// Questa riga va corretta: la prima spinge la seconda nello stesso verso.
y' = -y + 2 * x;
// Quattro ore.
run 4;
// Lo scostamento della prima vasca alla fine.
show "scostamento finale" x;
```

```soluzione confronta=andamento
// Due vasche che oscillano e ritornano al livello ordinario.

// La prima vasca.
state x = 0.5;
// La seconda.
state y = 0;
// La seconda spinge la prima.
x' = -x + 2 * y;
// La prima vuota la seconda.
y' = -y - 2 * x;
// Quattro ore.
run 4;
// Lo scostamento della prima vasca alla fine.
show "scostamento finale" x;
```

```suggerimento
Con segni opposti il prodotto dei due collegamenti è negativo, e il sistema è sempre stabile.
```

```sbagliata
state x = 0.5;
state y = 0;
x' = -x - 2 * y;
y' = -y - 2 * x;
run 4;
show "scostamento finale" x;
```

## Per approfondire {#letture}

- W. R. Ashby, *Design for a Brain. The Origin of Adaptive Behaviour*, Chapman & Hall, Londra 1952; seconda edizione 1960. L’omeostato nel capitolo 8, i sistemi collegati per intero e quelli divisi nei capitoli 11 e 12.
- W. R. Ashby, *An Introduction to Cybernetics*, Chapman & Hall, Londra 1956, capitolo 11. La varietà necessaria.
- *The Thinking Machine*, «Time», 24 gennaio 1949.
- M. R. Gardner, W. R. Ashby, *Connectance of Large Dynamic (Cybernetic) Systems: Critical Values for Stability*, «Nature» 228 (1970), p. 784.
- R. M. May, *Will a Large Complex System Be Stable?*, «Nature» 238 (1972), pp. 413-414.
- R. M. Metcalfe, D. R. Boggs, *Ethernet: Distributed Packet Switching for Local Computer Networks*, «Communications of the ACM» 19 (1976), pp. 395-404.
- S. A. Kauffman, *The Origins of Order*, Oxford University Press, New York 1993, pp. 209-211. L’omeostato come cammino fra i valori dei parametri.
- D. Floreano, C. Mattiussi, *Bio-Inspired Artificial Intelligence*, MIT Press, Cambridge (Massachusetts) 2008, paragrafo 3.13.
- W. B. Cannon, *Organization for Physiological Homeostasis*, «Physiological Reviews» 9 (1929), pp. 399-431; M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, pp. 88-94, per la zona termoneutra e il letargo.
- K. S. McCann, A. Hastings, G. R. Huxel, *Weak Trophic Interactions and the Balance of Nature*, «Nature» 395 (1998), pp. 794-798. I legami deboli.
