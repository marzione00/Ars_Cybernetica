---
sottotitolo: Cronache di Themis · Quattro uffici
apertura: La scheda della terza serra era tornata, e il rilevatore che un tempo l’aveva riconosciuta era stato sostituito. Il provveditore Ilex domandò di chi fosse il compito di ricordare in un ufficio dove ogni elemento può essere cambiato.
copertina: uffici
---

## Sessantacinque anni {#isole}

Un falegname sbarcò a Tórshavn, nelle isole Fær Øer, nella primavera del 1846. Veniva da Copenaghen, dove aveva frequentato persone malate di morbillo, e si ammalò nei primi giorni di aprile. L’arcipelago contava 7.782 abitanti, viveva quasi senza contatti con l’esterno e non vedeva quella malattia dal 1781. In circa sei mesi ne furono colpite seimila persone. Il governo danese inviò sul posto Peter Ludwig Panum, un medico di ventisei anni che aveva appena concluso gli studi, il quale girò le isole per quasi cinque mesi e ricostruì villaggio per villaggio il percorso del contagio.

Panum guardò i vecchi. Parecchi di loro avevano avuto il morbillo da bambini, nell’epidemia del 1781; egli ne vide di persona novantotto, e per quanto poté accertare nessuno si ammalò una seconda volta. I coetanei che a suo tempo erano sfuggiti alla malattia la contrassero invece come tutti gli altri, appena vi furono esposti. A distinguere i due gruppi era un incontro avvenuto sessantacinque anni prima.

```figura nome=isole
Le due epidemie delle isole Fær Øer. Le otto vite sono inventate, e riproducono i casi descritti da Panum.
```

In sessantacinque anni un organismo rinnova gran parte delle proprie cellule. Il ricordo della malattia doveva dunque trovarsi in qualcosa che dura mentre ciò che gli sta intorno viene sostituito. Le misure eseguite in seguito su altre malattie hanno precisato l’osservazione: nel 2003 Erika Hammarlund e i suoi colleghi esaminarono persone vaccinate contro il vaiolo da un mese a settantacinque anni prima, e trovarono che gli anticorpi si erano mantenuti stabili, mentre la risposta dei linfociti T diminuiva lentamente, dimezzandosi ogni otto o quindici anni.

La stessa difficoltà si presenta a chi costruisce una difesa artificiale. Un sistema che rinnova i propri elementi si adatta ai cambiamenti di ciò che protegge, e insieme agli elementi perde quello che hanno imparato. Un sistema che li conserva tutti ricorda, e resta fermo al giorno in cui è stato costruito. Nel 2000 Steven Hofmeyr e Stephanie Forrest, dell’Università del New Mexico, pubblicarono il progetto di un sistema che doveva fare entrambe le cose, e lo misero alla prova sulla rete di un dipartimento.

## Il registro delle schede trovate {#registro_trovate}

L’elenco delle schede vietate era fermo da mesi a undici righe. Lo scrivano Cyperus diede a Ilex la risposta più naturale: bastava riaprirlo, e aggiungervi ogni scheda che venisse scoperta. L’elenco poteva soltanto allungarsi, e non avrebbe dimenticato nulla. La sesta scheda, se vi fosse stata iscritta la prima volta, non sarebbe passata.

La dottoressa Silene ne riconobbe il vantaggio e fece due obiezioni. Una riga dell’elenco riconosce una sola scheda, mentre il rilevatore che aveva scoperto la prima ne riconosceva molte altre, tutte quelle che avevano in comune con esso otto posizioni contigue, e fra queste buona parte delle versioni che se ne potevano ottenere cambiando qualche foro. Era preferibile conservare il rilevatore. La seconda obiezione riguardava il luogo. Dopo l’incidente delle duecentottantaquattro copie si sapeva che le schede passavano da una macchina all’altra senza attraversare l’ufficio, e un unico ufficio non poteva vederle.

Si decise perciò di dividerlo in quattro, uno per ciascuna terrazza e uno nella sala della macchina. Ognuno ebbe cento posti e la soglia di otto posizioni, alla quale tornò anche la seconda terrazza. Ogni mattina gli apprendisti facevano passare davanti ai cento rilevatori le copie che avrebbero consegnato in giornata nella loro parte dell’isola, e se una veniva riconosciuta l’allarme, percorrendo i fogli delle consegne, valeva anche per le altre tre. Restava da stabilire chi occupasse i cento posti, e per quanto tempo.

## Cinquanta calcolatori {#lisys}

Una macchina sconosciuta interroga una dopo l’altra tutte quelle di una rete, in cerca di un servizio difettoso. È così, di solito, che un’intrusione si manifesta: con connessioni insolite. Hofmeyr e Forrest sorvegliavano perciò le connessioni, in una rete di cinquanta calcolatori. Ciascuna è descritta dagli indirizzi delle due macchine che si collegano e dal servizio richiesto, e il tutto viene compresso in una stringa di 49 bit. Le connessioni abituali costituiscono il proprio.

Ogni calcolatore ospita cento rilevatori, stringhe casuali di 49 bit che riconoscono una connessione quando ne condividono dodici posizioni contigue. Fin qui il metodo è quello del capitolo 5. La novità sta nel fatto che nessuno possiede l’elenco del proprio. Le connessioni abituali si apprendono osservandole, e cambiano nel tempo, perché una macchina viene aggiunta, un utente si trasferisce, un servizio nuovo diventa consueto. Al rilevatore occorre quindi una vita, con un principio e una fine. Gli autori chiamarono ARTIS lo schema generale e LISYS la sua applicazione alle reti.

```figura nome=ciclo
La vita di un rilevatore secondo Hofmeyr e Forrest. Da tre dei suoi stadi si esce per essere sostituiti, e da uno soltanto si passa alla memoria.
```

Nella figura vi sono quattro decisioni, e a ciascuna corrisponde un numero da scegliere. Si deve stabilire per quanti giorni un rilevatore resti in prova, per quanti rimanga in servizio, quante volte debba riconoscere qualcosa prima di dare l’allarme, quanti posti siano riservati alla memoria. Hofmeyr e Forrest scelsero quattro giorni di prova, una vita media di quattordici, dieci riconoscimenti, e una memoria che poteva occupare al massimo un decimo dei posti. Le prossime sezioni esaminano le scelte una alla volta, nell’ufficio di cento posti di Themis, con schede di sedici posizioni e la soglia di otto posizioni contigue.

## I giorni di prova {#prova}

Il registro del meccanico Alnus contava sessanta schede in servizio, e nel capitolo 5 i rilevatori erano stati confrontati con tutte. I quattro uffici vi rinunciarono. Alnus cambiava le schede senza avvisare, e un elenco inesatto avrebbe prodotto rilevatori che segnalano le schede dell’isola. Un rilevatore nuovo veniva invece messo in un vassoio a parte, davanti al quale le copie passavano come davanti agli altri. Se in quei giorni ne riconosceva una finiva nella stufa, e un altro prendeva il suo posto.

Una scheda dell’isola passava in media una volta ogni due giorni. In un solo giorno di prova un rilevatore ne incontra perciò meno di metà, e può entrare in servizio pur riconoscendone una che non ha visto. La segnalerà la prima volta che la incontra, e l’allarme sarà falso.

```banco nome=ufficio titolo="Un ufficio in regime" vista=office
// Cento rilevatori che entrano in prova, prestano servizio e vengono sostituiti.

// Quanti giorni un rilevatore nuovo osserva le schede senza essere ascoltato.
param "giorni di prova" T = 4 in 1..14;
// Quanti giorni resta in servizio, in media.
param "giorni di servizio" V = 14 in 2..60;
// Le sessanta schede dell’isola.
let S = strings(60, 16);
// Cento posti, e otto posizioni contigue per un riconoscimento.
let U = office(100, 8, T, V);
// Ogni scheda dell’isola passa in media in mezza copia al giorno.
let P = traffic(S, 0.5);
// Trecento giorni di servizio.
let W = serve(U, P, 300);
// Le misure si riferiscono alla seconda metà, quando l’avvio è lontano.
show "rilevatori in prova" trial(W);
// Nessuna scheda estranea è in circolazione: ogni allarme è falso.
show "falsi allarmi al giorno" mistakes(W);
```

Con quattro giorni di prova il primo campione dà 0,71 falsi allarmi al giorno. Con un giorno soltanto diventano in media cinque, con dieci ne resta uno ogni quaranta giorni circa. Il vantaggio ha un costo che si legge nella vista «Ufficio», dove i riquadri tratteggiati sono i rilevatori ancora in prova. Finché vi restano non sorvegliano nulla. Con quattro giorni sono il 36% del totale, con dieci superano la metà.

```figura nome=prova
Ogni durata della prova corrisponde a un punto. La linea è la previsione del calcolo che segue, i cerchi sono medie di cento simulazioni.
```

L’articolo del 2000 permette di controllare il conto su un caso reale. Una prova di quattro giorni seguita da quattordici di servizio occupa quattro giorni su diciotto, il 22% del tempo; la quota di rilevatori immaturi misurata da Hofmeyr e Forrest fu del 23%, con un’incertezza di un punto. Sull’isola è maggiore perché le sessanta schede escludono molti candidati, e ne occorrono in media quasi tre perché uno superi la prova.

```calcolo titolo="Il numero atteso di falsi allarmi"
Un candidato riconosce una sola scheda dell’isola, e dovrebbe essere scartato. Quella scheda passa in media ogni due giorni, e la prova ne dura quattro. Una volta su sette, in quei quattro giorni, non passa affatto. Il candidato viene ammesso, e la prova lo ha giudicato innocente soltanto perché non gli ha offerto l’occasione di sbagliare. L’errore si manifesterà quando sarà in servizio.

Il conto completo segue lo stesso ragionamento. Due schede casuali hanno otto posizioni contigue uguali con probabilità $P_M = 5/256$, e un candidato riconosce in media $\lambda = 60 \, P_M \approx 1{,}17$ schede dell’isola. Una scheda che passa in $a$ copie al giorno in media, con legge di Poisson, non si presenta affatto in $T$ giorni con probabilità $e^{-a T}$, che per $a = 1/2$ e $T = 4$ è il caso su sette dell’inizio. Il candidato supera la prova se non ne incontra alcuna, cioè con probabilità

$$\pi(T) = e^{-\lambda (1 - e^{-a T})}$$

Si ha $\pi \approx 0{,}36$. Un rilevatore che l’ha superata riconosce ancora, senza che nessuno lo sappia, $\lambda \, e^{-a T} \approx 0{,}16$ schede dell’isola.

Si passi dal singolo rilevatore all’ufficio. In cento posti ne entrano in servizio 5,2 al giorno, e il 13% di essi incontra una di quelle schede prima di essere sostituito. Il prodotto è 0,69 falsi allarmi al giorno. Trecento simulazioni danno in media 0,70.

Ogni giorno di prova in più riduce le schede sconosciute di un fattore $e^{-a} \approx 0{,}61$, come se ne mostrasse al candidato, ogni giorno, quattro su dieci di quelle che gli restano da vedere. I falsi allarmi diminuiscono in modo esponenziale, mentre il tempo sottratto al servizio cresce soltanto in proporzione.
```

Una prova più lunga sembra allora sempre conveniente, purché l’ufficio abbia posti a sufficienza. Silene la fissò in quattro giorni. Rimandò la decisione definitiva a quando avesse capito che cosa accade alle schede estranee.

## Il ricambio dei rilevatori {#ricambio}

Un rilevatore che ha superato la prova e non ha dato falsi allarmi non presenta alcun difetto. Alnus avrebbe tenuto in funzione una pompa in quelle condizioni fino a consumarla, e domandò per quale ragione dovesse essere sostituito dopo due settimane.

La ragione riguarda le schede che l’ufficio lascia passare. Cento rilevatori con soglia di otto posizioni riconoscono circa due terzi delle schede estranee, e un terzo sfugge. Se i rilevatori restano gli stessi, sono sempre le stesse a sfuggire: una scheda passata una volta passerà ogni volta, e chi l’ha messa in circolazione, avendolo scoperto, può servirsene quanto vuole. Hofmeyr e Forrest giustificano con questo argomento la durata limitata dei loro rilevatori. Una difesa che cambia ha altrettante lacune di una difesa fissa, e nessuno può sapere dove si troveranno domani.

```banco nome=ricambio titolo="Venti schede che ritornano" vista=office
// Venti schede estranee arrivano più volte davanti a rilevatori che vengono sostituiti.

// Con quattrocento giorni i rilevatori restano quasi sempre gli stessi.
param "giorni di servizio" V = 14 in 2..400;
// Le schede dell’isola.
let S = strings(60, 16);
// Venti schede estranee.
let X = without(strings(20, 16), S);
// L’ufficio, con quattro giorni di prova.
let U = office(100, 8, 4, V);
// Ogni giorno arriva in media una delle venti, in circa cinque copie.
let P = visits(traffic(S, 0.5), X, 1, 5);
// Trecento giorni di servizio.
let W = serve(U, P, 300);
// Quante volte, all’arrivo di una scheda estranea, qualcuno l’ha riconosciuta.
show "arrivi scoperti" found(W, X);
// Quante delle venti sono state riconosciute almeno una volta.
show "schede scoperte almeno una volta" ever(W, X);
```

I due valori mostrati si muovono in direzioni opposte. Portando la vita media da quattordici a quattrocento giorni gli arrivi scoperti passano dal 61 al 74%, in media su trecento campioni, perché meno rilevatori sono occupati nella prova. Le schede scoperte almeno una volta scendono invece dal 99 all’86%. L’ufficio stabile lavora meglio giorno per giorno, e dopo trecento giorni ha ancora quasi tre schede su venti che non ha mai riconosciuto.

```figura nome=arrivi
La quota di schede ancora sconosciute dopo uno, due, tre arrivi. All’inizio il ricambio è svantaggioso, dal secondo arrivo in poi prevale.
```

```avanzato titolo="La lentezza della discesa"
Di cento schede estranee cinquanta siano facili, e vengano scoperte a ogni arrivo nove volte su dieci. Le altre cinquanta siano difficili, e vengano scoperte una volta su due. Dopo il primo arrivo ne restano sconosciute cinque delle prime e venticinque delle seconde, trenta in tutto. Chi ignorasse la differenza concluderebbe che ogni arrivo ne lascia il trenta per cento, e dopo il secondo se ne aspetterebbe nove. Ne restano tredici. Ogni arrivo toglie soprattutto le facili, e chi esamina le rimaste sta osservando un gruppo diverso da quello iniziale.

Sull’isola la discesa è rallentata nello stesso modo. Dopo il primo arrivo resta sconosciuto il 35,5% delle schede. Se a ogni ritorno la scheda trovasse un ufficio del tutto nuovo, e se tutte le schede fossero ugualmente riconoscibili, dopo il secondo ne resterebbe il quadrato, cioè il 12,6%. Se ne osserva il 23,8%.

Le cause sono due. Fra un arrivo e il successivo trascorrono in media venti giorni, e un rilevatore su quattro è ancora al proprio posto, poiché $e^{-20/14} \approx 0{,}24$: l’ufficio che fallisce la seconda volta è in parte quello che ha fallito la prima. L’altra causa non viene eliminata dal tempo. Una scheda estranea simile a molte schede dell’isola può essere riconosciuta soltanto da pochi rilevatori, giacché quasi tutti quelli adatti vengono scartati durante la prova.

Le schede facili vengono scoperte al primo o al secondo arrivo, e fra quelle rimaste le difficili sono sempre più numerose. Al limite si trovano le lacune del capitolo 5, che nessun rilevatore ammesso riconosce.
```

Dalle lacune il ricambio non protegge, perché esse derivano dal registro. Quella dell’isola ne ammette 258, quattro ogni mille schede estranee, e le ammette per tutti e quattro gli uffici. Hofmeyr e Forrest vi posero rimedio facendo leggere a ogni calcolatore le connessioni a modo proprio, con le posizioni rimescolate secondo un ordine diverso.

```avanzato titolo="Quattro uffici, quattro modi di leggere"
Nel capitolo 5 un controllore leggeva le lettere a brevi tratti, e una lettera falsa composta di tratti autentici lo ingannava. Si affidi la stessa lettera a quattro controllori, ciascuno dei quali, prima di leggere, rimescola i caratteri secondo un ordine proprio. Per ingannarli tutti la lettera deve sembrare composta di tratti autentici in quattro ordini diversi.

Ogni ufficio legga dunque le sedici posizioni in un ordine fissato a caso, uguale per le schede e per i rilevatori. Otto posizioni contigue per un ufficio sono sparse per un altro. Il registro è lo stesso, i blocchi di otto posizioni che se ne ricavano sono differenti, e ogni ufficio ha lacune proprie.

Esaminando tutte le 65.536 stringhe, il registro dell’isola ha 258 lacune nell’ordine naturale. Le schede che sono lacune per tutti e quattro gli uffici, in quattro ordini scelti a caso, sono due. Ripetendo il calcolo su trenta registri le lacune di un ufficio sono in media 253, e quelle comuni a quattro uffici sono in tutto sedici, una ogni due registri.

Sono poche, e sarebbero ancora meno se i quattro uffici fossero del tutto indipendenti. Ciò che hanno in comune è il registro. Su duecento registri le lacune comuni sono 87, e 84 di esse differiscono da una scheda dell’isola in una posizione soltanto. Rimescolare i caratteri nasconde una somiglianza di tratti. Non può nascondere una somiglianza quasi perfetta, che resta tale in qualunque ordine.

Nell’articolo del 2000 la diversità delle letture migliora fino a tre volte il riconoscimento delle stringhe più simili al proprio. Nello studio del 2005, su dati diversi, lo stesso accorgimento non produsse un miglioramento misurabile.
```

## Una scheda abituale {#abitudine}

Quasi ogni mattina una scheda di provenienza ignota passava dall’ufficio della terrazza inferiore, e non era mai stata segnalata. La notò Cyperus, che teneva il conto degli arrivi. Apparteneva a un ventilatore arrivato con l’ultimo battello, e Alnus confermò di non averla mai iscritta nel registro.

Il ricambio spiega l’accaduto. Un rilevatore capace di riconoscerla avrebbe dovuto trascorrere quattro giorni in prova senza incontrarla. Una scheda che passa ogni giorno elimina tutti i rilevatori che la riguardano prima che entrino in servizio, esattamente come fanno le schede dell’isola. La prova non sa distinguere ciò che è proprio da ciò che è frequente.

```figura nome=abitudine
La scoperta di una scheda estranea dipende da quanto spesso ritorna. Sull’asse orizzontale ogni segno vale il doppio del precedente.
```

Una scheda che ritorna ogni due mesi viene scoperta nel 65% degli arrivi. Se ritorna ogni due giorni la quota scende al 22%, se ritorna ogni giorno al 5%. Per un ventilatore nuovo questo comportamento è desiderabile, dal momento che l’ufficio si adegua a un cambiamento che nessuno gli ha comunicato. Per una scheda dannosa è una falla: chi volesse introdurne una potrebbe farla circolare a lungo prima che cominci ad agire, e l’ufficio imparerebbe a tollerarla.

L’organismo si trova davanti alla stessa ambiguità, e il capitolo 5 ne ha dato un esempio con i topi di Billingham, Brent e Medawar, che accettavano da adulti il tessuto incontrato prima della nascita. La curva superiore della figura mostra che cosa cambia quando l’ufficio conserva una parte dei rilevatori che hanno avuto successo. Per comprenderla occorre prima stabilire che cosa sia un successo.

## Tre copie in un giorno {#pazienza}

Finora un solo riconoscimento è bastato a dare l’allarme. Una scheda dannosa e una scheda dell’isola sfuggita alla prova differiscono però in un aspetto che non è scritto nei loro fori. La prima arriva in molte copie ravvicinate, perché si riproduce. La seconda passa di tanto in tanto. LISYS se ne serve attribuendo a ogni rilevatore un contatore, che cresce a ogni riconoscimento e si azzera con il tempo, e facendo scattare l’allarme soltanto oltre un certo valore.

Nei quattro uffici il conto ricominciava ogni mattina. Una scheda dell’isola passa in media in mezza copia al giorno, una estranea in cinque.

```figura nome=pazienza
Il numero di copie che passano in un giorno. Le barre attenuate restano al di sotto della soglia e non producono allarmi.
```

```banco nome=soglia titolo="La soglia di attivazione" vista=office
// Un rilevatore dà l’allarme quando riconosce abbastanza copie nello stesso giorno.

// Quante copie occorrono per un allarme.
param "copie richieste" k = 3 in 1..8;
// In quante copie arriva una scheda estranea, in media.
param "copie di una scheda estranea" m = 5 in 1..20;
// Le schede dell’isola.
let S = strings(60, 16);
// Tremila schede estranee: è raro che una ritorni.
let X = without(strings(3000, 16), S);
// L’ufficio consueto, al quale si chiede di attendere.
let U = patience(office(100, 8, 4, 14), k);
// Una scheda estranea ogni due giorni, in media.
let P = visits(traffic(S, 0.5), X, 0.5, m);
// Trecento giorni di servizio.
let W = serve(U, P, 300);
// Il costo.
show "falsi allarmi al giorno" mistakes(W);
// Il beneficio.
show "schede estranee scoperte" found(W, X);
```

Chiedendo tre copie invece di una i falsi allarmi passano da 0,69 a 0,14 al giorno, un quinto, e le schede scoperte dal 67 al 63%. Lo scambio è vantaggioso perché le due distribuzioni della figura si sovrappongono poco in quella zona. Proseguendo diventa cattivo. Con sei copie i falsi allarmi sono scomparsi, e le scoperte si sono ridotte al 29%. Nelle prove condotte con LISYS la soglia risultò, fra tutti i meccanismi, il più efficace nel contenere i falsi allarmi.

Il secondo cursore mostra a quale avversario la difesa resta esposta. Una scheda che arriva in due copie al giorno viene scoperta nel 22% dei casi, una che arriva in una copia sola quasi mai. Hofmeyr e Forrest lo dichiarano apertamente: un aggressore abbastanza paziente può distribuire la propria attività nel tempo, e rimanere sotto qualunque soglia che tolleri il rumore di una rete normale.

## Il secondo segnale {#conferma}

Quando un rilevatore dava l’allarme, Silene andava a vedere. Se la scheda apparteneva all’isola il rilevatore finiva nella stufa, se era estranea veniva lodato. La verifica costava tempo, e aveva un effetto che si coglie immaginando di abolirla. Un rilevatore che riconosce una scheda dell’isola la segnala il 39% dei giorni, e senza verifica lo farebbe per tutte le due settimane della sua vita, all’incirca cinque volte. Con la verifica lo fa una volta sola.

Nel 1970 Peter Bretscher e Melvin Cohn avevano attribuito al sistema immunitario un controllo dello stesso genere. Un linfocita che riconosce il proprio antigene riceve un primo segnale; se ne riceve anche un secondo, di altra origine, si attiva, e se il primo rimane solo viene reso inattivo. I linfociti pericolosi sfuggiti al timo si eliminerebbero quindi da sé, alla prima occasione in cui riconoscono qualcosa che nessun altro ha trovato sospetto.

LISYS imita il meccanismo, e affida il secondo segnale a una persona. All’operatore non si chiede di rispondere ai falsi allarmi. Se entro un giorno non conferma, il rilevatore muore. Nelle misure del 2000 l’accorgimento divide per tre i falsi allarmi. Vi si nasconde un’ipotesi che i calcoli di questo capitolo condividono, cioè che chi verifica non sbagli mai e sia sempre presente.

## La seconda volta {#memoria}

Un rilevatore confermato ha superato la prova più severa fra quelle disponibili, ed è l’unico di cui si sappia con certezza che serve a qualcosa. ARTIS gli riserva un trattamento particolare. Fra tutti quelli che hanno riconosciuto la stessa stringa si sceglie il più vicino, lo si dichiara memoria e lo si sottrae al ricambio. Da quel momento gli basta un solo riconoscimento per dare l’allarme.

```figura nome=vite
Sedici posti di un ufficio, seguiti per ottanta giorni. La linea che attraversa la figura è il rilevatore conservato.
```

I due privilegi rispondono a difetti diversi. La lunga vita fa sì che il rilevatore sia ancora presente quando la scheda ritorna. La soglia ridotta permette di scoprirla alla prima copia, quando le altre sono ancora da fabbricare; il capitolo 6 ha mostrato quanto valga quest’ultimo vantaggio, poiché il numero di macchine colpite dipende dal tempo che precede la scoperta.

Hofmeyr e Forrest misurarono l’effetto complessivo con mille connessioni estranee generate a caso. Al primo passaggio ne fu riconosciuto il 25%. Venti giorni più tardi, con una memoria che poteva occupare al massimo un decimo dei rilevatori, le stesse connessioni furono presentate di nuovo. Ne fu riconosciuto il 75%.

Ilex ebbe così la risposta che attendeva. In ciascun ufficio una parte dei cento posti sarebbe spettata ai rilevatori che avevano scoperto qualcosa. Rimaneva da decidere quanti concederne, e Cyperus osservò che ogni posto dato alla memoria era tolto alla ricerca di schede nuove.

```banco nome=memoria titolo="I posti della memoria" vista=office
// Due schede estranee su tre sono già arrivate in passato. I rilevatori che le scoprono possono essere conservati.

// Quanti posti, su cento, spettano al massimo alla memoria.
param "posti per la memoria" m = 20 in 0..50;
// Quale quota delle schede dell’isola viene sostituita ogni giorno.
param "schede dell’isola sostituite al giorno" c = 0 in 0..0.05;
// Le schede dell’isola.
let S = strings(60, 16);
// Dieci schede estranee che ritornano.
let K = without(strings(10, 16), S);
// Tremila che si presentano di solito una volta sola.
let X = without(strings(3000, 16), S);
// L’ufficio, che attende tre copie e riserva dei posti alla memoria.
let U = memory(patience(office(100, 8, 4, 14), 3), m);
// Una delle dieci ogni cinque giorni, una delle altre ogni dieci.
let P = visits(visits(renew(traffic(S, 0.5), c), K, 0.2, 5), X, 0.1, 5);
// Trecento giorni di servizio.
let W = serve(U, P, 300);
// Le schede che ritornano.
show "ritorni scoperti" found(W, K);
// Le schede nuove.
show "schede nuove scoperte" found(W, X);
// Quanti posti sono occupati da memorie.
show "posti occupati dalla memoria" kept(W);
// Il costo della sorveglianza.
show "falsi allarmi al giorno" mistakes(W);
```

La proporzione fra ritorni e novità è quella suggerita dai virus del 1995, dieci dei quali avevano causato più di due incidenti su tre. Senza memoria vengono scoperti il 60% dei ritorni, con venti posti il 91%. I primi dieci posti danno la maggior parte del guadagno, perché dieci sono le schede da ricordare. Il timore di Cyperus si rivela infondato, dal momento che le schede nuove scoperte passano dal 63 al 70%: un rilevatore conservato riconosce anche schede diverse da quella che gli ha procurato il posto, ed è sempre in servizio, mentre gli altri trascorrono un terzo del tempo in prova.

Oltre i venti posti non accade più nulla. Portando il cursore a cinquanta la memoria continua a occuparne in media diciassette, dato che un nuovo rilevatore viene conservato soltanto se la scheda non era già ricordata. La memoria cresce finché ha qualcosa da aggiungere, e il limite serve per i casi in cui le schede estranee siano moltissime. Quando lo si raggiunge, ARTIS sacrifica la memoria rimasta inattiva più a lungo.

## Un’isola che cambia {#cambiamento}

Alnus sostituiva di continuo qualche scheda, e un rilevatore conservato non aveva mai visto quelle nuove. Aveva superato la prova con le schede di allora. Senza questa circostanza converrebbe conservare tutto ciò che ha avuto successo, e il ricambio avrebbe soltanto il compito di riempire i vuoti; il secondo cursore del banco la introduce.

Portando a una su cento la quota di schede sostituite ogni giorno, i ritorni scoperti scendono dal 91 al 75%. Con cinque su cento sono il 62%, come in un ufficio senza memoria. Nello stesso tempo i posti occupati si riducono a sette e poi a due. Nessuno ha deciso di svuotarli. Una memoria dà l’allarme alla prima copia, e basta che l’isola adotti una scheda che le somiglia perché l’allarme sia falso, la verifica lo smentisca e il rilevatore venga perduto.

```figura nome=ricordo
Il valore della memoria al variare della rapidità con cui l’isola cambia. La linea inferiore non ne risente, perché i rilevatori comuni vengono sostituiti più rapidamente delle schede.
```

```calcolo titolo="La durata di un ricordo"
Una memoria riconosce cinque schede su 256, cioè una su cinquantuno. Se sull’isola entrano in servizio sei schede nuove ogni dieci giorni, perché ne arrivi una che la memoria riconosce occorrono in media cinquantuno schede, e quindi 85 giorni. La memoria dà allora un falso allarme, viene smentita e va perduta. Un ricordo di questo genere non si consuma con l’uso né con gli anni. Dura finché il mondo non gli dà torto.

Con le lettere, ogni giorno entrano in servizio $c N_S$ schede nuove, e ciascuna viene riconosciuta da una data memoria con probabilità $P_M$. Poiché una sola copia è sufficiente, la memoria va perduta poco dopo il primo riconoscimento, e la sua durata media è

$$L \approx \frac{1}{c \, N_S \, P_M}$$

Con $N_S = 60$, $P_M = 5/256$ e $c = 0{,}01$ risulta $L \approx 85$ giorni. Con $c = 0{,}05$ si scende a 17.

Il conto si può controllare senza seguire alcun rilevatore, osservando l’ufficio dall’esterno. Ogni memoria perduta produce un falso allarme, e con $M$ memorie se ne attendono in più $M / L$ al giorno. Nelle simulazioni con $c = 0{,}01$ le memorie sono in media 7,3 e i falsi allarmi passano da 0,29 a 0,37 al giorno. Si ottiene $L \approx 7{,}3 / 0{,}08 \approx 90$ giorni. Gli allarmi di troppo, contati da chi non sapeva quale memoria li avesse dati, dicono quanto a lungo le memorie durano.
```

Ne discende una regola. Le dieci schede dell’esempio ritornano ciascuna ogni cinquanta giorni in media: un ricordo che dura ottantacinque giorni assiste di solito al ritorno, uno che ne dura diciassette di solito è già scomparso. Conservare un rilevatore è utile quando la minaccia ritorna prima che l’isola sia cambiata abbastanza da renderlo pericoloso. La memoria di un sistema difensivo ha dunque una durata conveniente. A fissarla è la velocità con cui cambia ciò che viene protetto.

## L’archivio di un batterio {#archivio}

Nel DNA di alcuni batteri dello yogurt vi è un tratto nel quale brevi frammenti si seguono separati da una stessa parola, sempre uguale. Nel 2007 Rodolphe Barrangou e i suoi colleghi, che studiavano quei fermenti, esposero alcuni batteri a un virus e coltivarono i pochi superstiti. Vi trovarono inserito un frammento nuovo, ed era preso dal DNA del virus. Aggiungendo il frammento a un batterio sensibile lo resero resistente. Togliendolo la resistenza scompariva. Il tratto, che i biologi chiamano CRISPR, è un archivio di nemici incontrati.

Le voci nuove si aggiungono a un capo, e all’altro le vecchie vanno perdute. Alcune proteine ne portano una copia ciascuna e percorrono la cellula, e se trovano un DNA che le corrisponde lo tagliano. L’archivio è scritto nella sostanza che i figli ereditano, e ciò lo distingue dalla memoria di LISYS e da quella dei vertebrati. Un batterio nato oggi conosce un nemico che nessuno dei batteri viventi ha incontrato.

La maggior parte degli archivi contiene poche decine di voci. Un batterio potrebbe conservarne migliaia con poca spesa, e il banco propone una ragione per non farlo.

```banco nome=archivio titolo="La dimensione dell’archivio" vista=curve
// La quota di nemici fermati da un archivio di una certa lunghezza.

// Le voci dell’archivio.
param "voci nell’archivio" L = 30 in 1..200;
// Quante specie di nemici si incontrano.
param "nemici diversi" K = 40 in 5..200;
// La quota delle voci che diventano inutili, perché il nemico è cambiato, fra una e la seguente.
param "voci che invecchiano" u = 0.04 in 0.005..0.2;
// La lunghezza alla quale metà delle voci trova una proteina che la porti.
param "proteine disponibili" N = 50 in 5..200;
// Le voci ancora utili, contate dalla più recente alla più antica.
let V = (1 - (1 - u) ^ L) / u;
// La probabilità che il nemico sia nell’archivio.
let m = 1 - exp(-V / K);
// La probabilità che la voce giusta sia pronta in tempo.
let d = N / (N + L);
// Servono entrambe le cose.
show "nemici fermati" m * d;
// Il solo riconoscimento.
show "nemici riconosciuti" m;
```

```figura nome=archivio
Tre quote al variare della lunghezza dell’archivio, con i valori iniziali del banco.
```

Con i valori iniziali conviene conservare trentadue voci. Un archivio più lungo riconosce qualche nemico in più, e tiene occupate le proteine con descrizioni invecchiate mentre quella giusta attende. Se i nemici cambiano più rapidamente il massimo si sposta verso archivi più corti. È la regola dell’ufficio di Silene, e qui nessuno l’ha enunciata. Il conto riproduce l’ordine di grandezza osservato e non dimostra che la causa sia questa, perché altri modelli vi arrivano per altre strade.

Il nemico intanto risponde. Fra i virus che riescono a infettare un batterio immunizzato si trovano quelli nei quali una sola lettera del tratto archiviato è cambiata. L’archivio perde una voce, il batterio ne aggiunge un’altra, e comincia la corsa della quale tratterà il capitolo 9.

## Un punto su una curva {#equilibrio}

Silene riunì i risultati in un solo disegno, prendendo un’isola che sostituisce una scheda su cento al giorno. Un ufficio vi è rappresentato da un punto, che indica quante schede estranee scopre e quante volte si sbaglia. Cambiando il numero di copie richieste il punto si sposta lungo una curva.

```figura nome=equilibrio
Le scoperte e i falsi allarmi al variare delle copie richieste, da una a sei, in media su trecento simulazioni. Due schede estranee su tre sono ritorni.
```

La curva è ripida a sinistra e quasi piatta a destra. Partendo da zero falsi allarmi, i primi che si accettano fanno scoprire molte schede, gli ultimi nessuna. Il punto da scegliere è quello in cui la curva piega, tre copie, e vi si arriva senza bisogno di attribuire un prezzo esatto alle due quantità. Procedendo oltre si pagano ogni giorno più falsi allarmi per una scoperta in più, e soltanto chi conosca il costo di entrambi può stabilire quando fermarsi.

La memoria sposta l’intera curva verso l’alto, e in questo consiste il suo contributo. Vi è tuttavia un’eccezione nell’angolo inferiore, dove le due curve si incrociano. Una memoria si accontenta di una copia qualunque sia la soglia imposta agli altri rilevatori, e i suoi falsi allarmi non possono essere eliminati aumentandola. Un ufficio che non sopportasse più di un falso allarme ogni due settimane farebbe meglio a rinunciare a ricordare.

La parola equilibrio indica qui una situazione diversa da quella del capitolo precedente. Nessuna forza riporta l’ufficio nel punto scelto. Chi lo ha progettato ve lo ha collocato, e se l’isola comincia a cambiare più rapidamente il punto si sposta senza che alcun allarme lo segnali.

## LISYS alla prova {#verifica}

Le prove del 2000 si svolsero sui dati di una sottorete di cinquanta calcolatori, registrati per cinquanta giorni e contenenti sette incidenti reali. LISYS li rilevò tutti, con meno di due falsi allarmi al giorno. Accorciando il periodo di prova dei rilevatori i falsi allarmi salivano a quindici.

Cinque anni dopo Matthew Glickman, Justin Balthrop e Forrest ripeterono l’esame su dati più recenti e con un’intenzione più severa. Volevano sapere quali fra i numerosi meccanismi fossero davvero responsabili del risultato, e li tolsero uno alla volta. Dovettero portare la prova a venti giorni e la soglia a cento riconoscimenti. Inserirono poi nella registrazione cinque attacchi, eseguiti a un giorno di distanza l’uno dall’altro.

```figura nome=incursioni
I cinque attacchi dell’esperimento del 2005. Per ciascuno è indicato in quante prove su centoventi il sistema ne ha segnalato almeno un pacchetto.
```

Quattro attacchi su cinque furono segnalati nella maggior parte delle prove. Il quinto, che consisteva di dodici pacchetti in tutto, sfuggì in centodiciannove casi su centoventi. È il comportamento previsto dal cursore delle copie, giacché una soglia di cento lascia poca speranza di accorgersi di un’attività tanto breve. Il sistema segnalò nel complesso il 61% dei pacchetti ostili, con circa quattro falsi allarmi al giorno; un metodo elementare, che ricorda i pacchetti già visti e segnala tutti gli altri, ne coglieva il 98%, e dava cento falsi allarmi al giorno.

La memoria, soppressa, non fece alcuna differenza. Gli autori ne trovarono la causa nell’esperimento: gli attacchi si seguivano a un giorno di distanza, e i rilevatori attivati dal primo erano ancora svegli all’arrivo del secondo. Un ricordo serve quando fra due incontri trascorre un tempo più lungo della vita di chi ha assistito al primo.

La critica più radicale colpì la base del metodo. Nel 2001 Jungwon Kim e Peter Bentley applicarono la selezione negativa a stringhe più lunghe, con le quali descrivevano minuziosamente ogni connessione. Per riconoscere l’80% delle intrusioni avrebbero avuto bisogno di oltre seicento milioni di rilevatori, e il loro calcolatore ne produceva uno ogni settanta secondi circa. La fabbricazione avrebbe richiesto 1.429 anni. Ne conclusero che la selezione negativa dovesse servire a scartare i rilevatori dannosi, lasciando ad altri procedimenti il compito di trovare quelli buoni. Nel 2005 Thomas Stibor, Jonathan Timmis e Claudia Eckert giudicarono che il principio fosse stato copiato dall’organismo in modo troppo ingenuo, e che alle reti non convenisse affatto.

Il giudizio va accostato a ciò che i calcoli hanno mostrato. LISYS funziona con stringhe di 49 bit, che descrivono poco; descrivendo di più, lo spazio delle connessioni possibili cresce in modo esponenziale e i rilevatori casuali vi si disperdono. La prova, la soglia, la conferma, il ricambio e la memoria sono invece indipendenti dal modo in cui i rilevatori sono stati ottenuti, e si possono applicare a un repertorio costruito diversamente.

## Un ufficio, una rete, un organismo {#paragone}

| Funzione | L’ufficio di Themis | LISYS | Vertebrato |
| --- | --- | --- | --- |
| Oggetto riconosciuto | Una scheda di sedici fori | Una connessione, 49 bit | Un frammento di molecola |
| Sede della prova | In un vassoio, fra le schede di passaggio | Nella rete, fra il traffico ordinario | Nel timo, prima dell’ingresso in circolazione |
| Origine della conferma | Silene | L’operatore, entro un giorno | Un secondo segnale di altre cellule |
| Durata di un elemento comune | Due settimane | Due settimane | Variabile, da giorni ad anni |
| Forma della memoria | Un rilevatore conservato | Un rilevatore conservato, copiato nei nodi vicini | Una popolazione di cellule e di anticorpi che si rinnova |

L’ultima riga contiene la differenza maggiore. Nei due sistemi artificiali ricordare significa sottrarre un pezzo alla sostituzione. Nelle Fær Øer il ricordo del 1781 aveva attraversato sessantacinque anni in un corpo che sostituiva i propri elementi, compresi con ogni probabilità quelli incaricati di ricordare. Una popolazione può conservare un carattere che nessuno dei suoi membri conserva, purché chi muore venga sostituito da chi gli somiglia. LISYS non dispone di nulla di simile, poiché i suoi rilevatori non si riproducono. Un’obiezione dello stesso genere si presenterà per la biosfera, che da miliardi di anni mantiene le condizioni della vita attraverso specie quasi tutte estinte.

Vi è poi la questione di ciò che viene appreso. L’ufficio non ha mai posseduto una definizione di scheda dannosa. Ha ricavato dall’abitudine una definizione di proprio, e dalla verifica di Silene la correzione degli errori. Tutto ciò che sa del danno gli proviene da quest’ultima.

## Dall’isola alla Terra {#terra}

Il carbonio, l’azoto e lo zolfo girano per la Terra perché vi sono reazioni che i minerali da soli compiono a stento. I microbi le eseguono con poche macchine molecolari, inventate in tempi antichissimi e rimaste quasi identiche. Paul Falkowski, Tom Fenchel ed Edward Delong hanno osservato nel 2008 che le specie si estinguono e le macchine restano, perché i geni che le descrivono passano da un microbo all’altro.

```figura nome=isola_7
Il settimo anello dell’isola, la memoria, e ciò che vi corrisponde sulla Terra.
```

È una memoria senza ufficio. Nessun rilevatore viene conservato per ordine di qualcuno, e le copie sono disperse in innumerevoli depositi, sicché nessuna catastrofe le raggiunge tutte. Una Terra che perdesse la maggior parte delle specie conserverebbe le ricette per ricominciare. Il paragone con questo capitolo mostra anche che cosa manchi. La dottoressa ricorda i nemici per riconoscerli al ritorno. I geni dei microbi conservano ciò che ha dato da vivere a chi li portava, e non contengono alcuna istruzione su come debba essere il pianeta.

## La verifica che non vi fu {#notte}

I quattro uffici lavorarono per tre mesi come previsto. La sesta scheda si ripresentò due volte e fu tolta alla prima copia. Ilex lesse i rapporti con soddisfazione, e chiese per quale motivo Silene continuasse ad alzarsi di notte.

La risposta arrivò in autunno. Alnus aveva adattato gli orari delle cucine comuni alle giornate più corte, e la scheda nuova aveva in comune otto posizioni con quella della terza serra. La memoria dell’ufficio della terrazza inferiore la riconobbe alla prima copia. L’allarme percorse i fogli delle consegne, com’era stato stabilito, e le macchine che avevano ricevuto la scheda vennero fermate una dopo l’altra: i forni, le celle frigorifere e i bollitori che servivano novecento abitanti. Quella notte Silene dormiva.

Nessuna scheda dannosa era sull’isola. Il danno, per la prima volta da quando l’ufficio esisteva, era stato prodotto per intero dalla difesa. La mattina seguente Ilex domandò quanto fosse costato, e se una scheda ostile avrebbe potuto fare di meglio.

## Esercizi {#esercizi}

### Esercizio: Venti giorni di prova {#venti_giorni}

Nello studio del 2005 la prova dei rilevatori di LISYS durava venti giorni, e la vita media in servizio era rimasta di quattordici. Si trascurino gli scarti avvenuti durante la prova. Si calcoli la quota di rilevatori in prova, e la si confronti con quella del 2000. Si determini poi quale vita media avrebbe riportato la quota al valore precedente, e che cosa si sarebbe perduto adottandola.

```suggerimento
Ogni posto alterna un periodo di prova e uno di servizio. Conta la quota di tempo che trascorre nel primo.
```

```suggerimento
La quota $T / (T + V)$ dipende soltanto dal rapporto fra $T$ e $V$.
```

```risposta
Si segua un solo posto dell’ufficio. Nel 2000 vi si alternano quattro giorni di prova e quattordici di servizio, nel 2005 venti di prova e quattordici di servizio. La quota di posti occupati dalla prova è quella del tempo che ciascuno vi trascorre: $4 / 18 \approx 22\%$ nel primo caso, $20 / 34 \approx 59\%$ nel secondo. Più di metà dei rilevatori non sorveglia nulla.

Per tornare al 22% il rapporto fra servizio e prova deve essere di nuovo $14/4 = 3{,}5$, cioè $V = 70$ giorni.

L’ufficio avrebbe più rilevatori in servizio, e in ogni posto ne sostituirebbe uno ogni novanta giorni invece che ogni trentaquattro. Una lacuna resterebbe aperta quasi tre volte più a lungo. La quota è ritornata quella di prima, e l’ufficio non è ritornato quello di prima: un rapporto conserva la proporzione fra due tempi e dimentica la loro durata.
```

### Esercizio: Un ricordo utile {#ricordo_utile}

Un’isola ha 120 schede e ne sostituisce ogni giorno cinque su mille. Due schede casuali hanno otto posizioni contigue uguali con probabilità $5/256$. Si calcoli la durata media di una memoria. Si supponga che la durata e l’intervallo fra due arrivi della stessa scheda estranea abbiano legge esponenziale, e si calcoli con quale probabilità la memoria è ancora presente al ritorno di una scheda che torna in media ogni trenta giorni, e di una che torna in media ogni trecento.

```suggerimento
La durata media è $L = 1 / (c \, N_S \, P_M)$.
```

```suggerimento
Fra due eventi senza memoria, il primo con ritmo $1/R$ e il secondo con ritmo $1/L$, il primo precede l’altro con probabilità $L / (L + R)$. È lo stesso calcolo della probabilità $T$ del capitolo 6.
```

```risposta
Sull’isola entrano in servizio $0{,}005 \cdot 120 = 0{,}6$ schede nuove al giorno, quante nell’esempio del capitolo. Le schede sono il doppio e cambiano con metà del ritmo. Si ha perciò di nuovo $L = 1 / (0{,}005 \cdot 120 \cdot 5/256) \approx 85$ giorni.

Dopo ogni arrivo cominciano due attese, quella del ritorno e quella della smentita, e la memoria serve se il ritorno giunge per primo. La probabilità è $85 / 115 \approx 0{,}74$ per la scheda che torna ogni trenta giorni e $85 / 385 \approx 0{,}22$ per quella che torna ogni trecento.

Nel secondo caso il posto resta occupato inutilmente quasi quattro volte su cinque, e in cambio produce prima o poi un falso allarme. Il valore di un ricordo dipende da ciò che l’isola farà dopo, e l’ufficio deve decidere prima di saperlo.
```

### Esercizio: La memoria della sesta scheda {#sesta_scheda}

L’ufficio del programma scopre le schede che ritornano poco più di una volta su due. Lo si modifichi in modo che i rilevatori che le hanno scoperte vengano conservati, fino a un massimo di dieci. Il resto deve rimanere invariato.

```inizio
// Un ufficio che dimentica.

// Le schede dell’isola.
let S = strings(60, 16);
// Dieci schede estranee che ritornano.
let K = without(strings(10, 16), S);
// Questa riga va corretta.
let U = patience(office(100, 8, 4, 14), 3);
// Una di esse ogni cinque giorni, in cinque copie.
let P = visits(traffic(S, 0.5), K, 0.2, 5);
// Trecento giorni di servizio.
let W = serve(U, P, 300);
// Quanti ritorni vengono scoperti.
show "ritorni scoperti" found(W, K);
```

```soluzione
// Un ufficio che ricorda.

// Le schede dell’isola.
let S = strings(60, 16);
// Dieci schede estranee che ritornano.
let K = without(strings(10, 16), S);
// Dieci posti spettano ai rilevatori che hanno scoperto una scheda estranea.
let U = memory(patience(office(100, 8, 4, 14), 3), 10);
// Una di esse ogni cinque giorni, in cinque copie.
let P = visits(traffic(S, 0.5), K, 0.2, 5);
// Trecento giorni di servizio.
let W = serve(U, P, 300);
// Quanti ritorni vengono scoperti.
show "ritorni scoperti" found(W, K);
```

```suggerimento
La funzione `memory` riceve un ufficio e il numero di posti, e restituisce un ufficio.
```

```sbagliata
let S = strings(60, 16);
let K = without(strings(10, 16), S);
let U = patience(office(100, 8, 4, 400), 3);
let P = visits(traffic(S, 0.5), K, 0.2, 5);
let W = serve(U, P, 300);
show "ritorni scoperti" found(W, K);
```

### Esercizio: Un eccesso di allarmi {#troppi_allarmi}

L’ufficio del programma tiene i rilevatori in prova per un giorno, e dà circa cinque falsi allarmi al giorno. Senza toccare la durata della prova né quella del servizio, lo si modifichi in modo che l’allarme richieda quattro copie nello stesso giorno.

```inizio
// Un ufficio frettoloso.

// Le schede dell’isola.
let S = strings(60, 16);
// Questa riga va corretta: basta una copia per dare l’allarme.
let U = office(100, 8, 1, 14);
// Ogni scheda passa in media in mezza copia al giorno.
let P = traffic(S, 0.5);
// Duecento giorni di servizio.
let W = serve(U, P, 200);
// Quanti rilevatori sono in prova.
show "rilevatori in prova" trial(W);
// Quanti allarmi sono falsi.
show "falsi allarmi al giorno" mistakes(W);
```

```soluzione
// Un ufficio che attende quattro copie.

// Le schede dell’isola.
let S = strings(60, 16);
// La prova resta breve, e l’allarme richiede quattro copie.
let U = patience(office(100, 8, 1, 14), 4);
// Ogni scheda passa in media in mezza copia al giorno.
let P = traffic(S, 0.5);
// Duecento giorni di servizio.
let W = serve(U, P, 200);
// Quanti rilevatori sono in prova.
show "rilevatori in prova" trial(W);
// Quanti allarmi sono falsi.
show "falsi allarmi al giorno" mistakes(W);
```

```suggerimento
La funzione `patience` riceve un ufficio e il numero di copie richieste.
```

```sbagliata
let S = strings(60, 16);
let U = office(100, 8, 6, 14);
let P = traffic(S, 0.5);
let W = serve(U, P, 200);
show "rilevatori in prova" trial(W);
show "falsi allarmi al giorno" mistakes(W);
```

## Per approfondire {#letture}

- P. L. Panum, *Observations Made During the Epidemic of Measles on the Faroe Islands in the Year 1846*, traduzione inglese, Delta Omega Society, New York 1940. L’originale danese è del 1847.
- E. Hammarlund e altri, *Duration of Antiviral Immunity after Smallpox Vaccination*, «Nature Medicine» 9 (2003), pp. 1131-1137.
- S. A. Hofmeyr, S. Forrest, *Architecture for an Artificial Immune System*, «Evolutionary Computation» 8 (2000), pp. 443-473. Il ciclo di vita dei rilevatori, i parametri e le misure citate.
- M. Glickman, J. Balthrop, S. Forrest, *A Machine Learning Evaluation of an Artificial Immune System*, «Evolutionary Computation» 13 (2005), pp. 179-212. I cinque attacchi e l’esame dei singoli meccanismi.
- P. Bretscher, M. Cohn, *A Theory of Self-Nonself Discrimination*, «Science» 169 (1970), pp. 1042-1049. I due segnali.
- J. Kim, P. J. Bentley, *An Evaluation of Negative Selection in an Artificial Immune System for Network Intrusion Detection*, Proceedings of the Genetic and Evolutionary Computation Conference, 2001.
- T. Stibor, J. Timmis, C. Eckert, *On the Appropriateness of Negative Selection Defined over Hamming Shape-Space as a Network Intrusion Detection System*, Proceedings of the 2005 IEEE Congress on Evolutionary Computation, pp. 995-1002.
- D. Floreano, C. Mattiussi, *Bio-Inspired Artificial Intelligence*, MIT Press, Cambridge (Mass.) 2008, §§ 5.7 e 5.8.
- P. G. Falkowski, T. Fenchel, E. F. Delong, *The Microbial Engines That Drive Earth’s Biogeochemical Cycles*, «Science» 320 (2008), pp. 1034-1039.
- R. Barrangou e altri, *CRISPR Provides Acquired Resistance against Viruses in Prokaryotes*, «Science» 315 (2007), pp. 1709-1712; H. Deveau e altri, *Phage Response to CRISPR-Encoded Resistance in Streptococcus thermophilus*, «Journal of Bacteriology» 190 (2008), pp. 1390-1400.
- S. Bradde, A. Nourmohammad, S. Goyal, V. Balasubramanian, *The Size of the Immune Repertoire of Bacteria*, «Proceedings of the National Academy of Sciences» 117 (2020), pp. 5144-5151. Il compromesso fra riconoscere e rispondere in tempo.
