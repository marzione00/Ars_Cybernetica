---
sottotitolo: Cronache di Themis · Il Timo
apertura: La pompa di Bryum, la terza serra, versava acqua nelle ore sbagliate. Cyperus, lo scrivano dell’ufficio di sanità, cercò la scheda responsabile nell’elenco di quelle vietate, che era aggiornato all’ultimo battello postale. Non ve la trovò.
copertina: porto
---

## Un esperimento di trenta minuti {#cohen}

Otto ore di lavoro erano bastate a scrivere il programma, e Fred Cohen lo aveva concepito soltanto una settimana prima. Il 10 novembre 1983, durante un seminario settimanale sulla sicurezza dei calcolatori, lo mostrò. Lo aveva inserito all’inizio di un’applicazione che disegnava la struttura delle cartelle di un sistema Unix, e aveva poi segnalato l’applicazione agli utenti della macchina, un VAX 11/750: chi la avviava prestava al programma nascosto i propri permessi, e il programma se ne serviva per copiare sé stesso in altri programmi. L’esperimento fu ripetuto cinque volte. In ognuna Cohen ottenne tutti i diritti del sistema in meno di un’ora, in media entro trenta minuti, una volta entro cinque.

Virus, nella memoria che ne riferisce, è un programma capace di infettarne altri, modificandoli in modo che contengano una copia di sé, eventualmente evoluta. Il nome gli era stato suggerito da Leonard Adleman. La definizione descrive un comportamento, e lascia aperta la questione di come lo si possa riconoscere prima che si manifesti. A questa è dedicata una parte della stessa memoria, che si conclude con una dimostrazione di impossibilità.

```figura nome=contraddizione
L’argomento di Cohen. Qualunque risposta il verificatore dia sul programma P, il comportamento di P la smentisce.
```

```avanzato titolo="La portata della dimostrazione"
Un indovino sostiene di sapere quale mano alzerà chiunque gli si presenti. Lo si può mettere alla prova chiedendogli di pronunciare la previsione ad alta voce, e alzando poi l’altra mano. Per quanto sia abile con tutti gli altri, con quell’ospite sbaglierà sempre. L’ospite non possiede alcun potere. Si limita ad ascoltare e a fare il contrario.

Nell’argomento di Cohen l’indovino è una procedura $D$ che, ricevuto il testo di un programma, termina sempre e risponde «virus» quando il programma si propaga, «innocuo» quando non lo fa. L’ospite è un programma $P$, che chiede a $D$ un giudizio sul proprio testo e si propaga soltanto dopo la risposta «innocuo». Ne segue

$$P \text{ si propaga} \iff D(P) = \text{innocuo} \iff P \text{ non si propaga}$$

e l’ipotesi che $D$ esista cade. In un punto il paragone è troppo generoso. L’indovino potrebbe salvarsi tacendo, e scrivere la previsione su un foglio da aprire più tardi. Una procedura è un testo che chiunque può eseguire, e non ha modo di tacere con chi la interroga.

Lo schema è quello con cui Turing aveva trattato l’arresto di una macchina nel 1936. Il risultato riguarda una procedura che non sbagli mai e che risponda per ogni programma. Lascia sussistere le procedure che talvolta sbagliano, in un senso o nell’altro, e invita a misurare quanto spesso ciò accada. Tutto il capitolo si svolge entro questo margine.
```

Chi costruisce una difesa deve dunque rinunciare a una delle garanzie che vorrebbe avere. La rinuncia più comune, negli anni successivi, fu di limitarsi ai virus già catturati: di ciascuno si conservava un breve tratto caratteristico, la firma, e si cercava quel tratto in ogni file. Nei prodotti descritti da Jeffrey Kephart nel 1994 le firme erano lunghe da sedici a ventiquattro byte, scelte in modo che la probabilità di incontrarle in un programma innocente fosse trascurabile. Contro un virus noto il metodo è eccellente. Contro uno nuovo richiede che qualcuno ne sia già rimasto vittima, e ne abbia consegnato un esemplare.

Un organismo si trova nella medesima condizione, e se ne libera in altro modo. Il sistema immunitario di un vertebrato reagisce a molecole che nessuno dei suoi antenati ha mai incontrato, comprese quelle fabbricate in laboratorio, e al tempo stesso tollera le proprie. Gli immunologi hanno spiegato questa capacità con un ragionamento, e undici anni dopo il seminario di Cohen un gruppo di informatici ne ha ricavato, con alcuni calcoli, un metodo per sorvegliare i file. Il capitolo segue l’uno e gli altri.

## L’ufficio di sanità di Themis {#ufficio}

Accanto alla porta dell’ufficio di sanità, sul porto, era cresciuta una pianta di timo, e tutti chiamavano Timo l’ufficio. In latino si dice *Thymus*. Le macchine dell’isola obbedivano a schede di cartone, ciascuna con sedici posizioni che potevano essere forate oppure intere, e la disposizione dei fori stabiliva l’orario di una pompa, l’apertura di uno sportello o la temperatura di una vasca. Il battello postale ne portava di nuove dalle altre isole dell’arcipelago. All’arrivo passavano per il Timo, dove Cyperus le confrontava con l’elenco delle schede vietate, lungo undici righe e trasmesso di isola in isola.

Nel registro delle cariche la riga del governatore era ancora in bianco. In archivio nessuno aveva trovato una nomina, una rinuncia o un ritratto. L’isola funzionava ugualmente, e gli impiegati avevano preso l’abitudine di non parlarne in presenza degli abitanti.

La scheda trovata nella pompa della terza serra non corrispondeva ad alcuna delle undici righe. Oltre a sbagliare gli orari, essa azionava il perforatore di servizio della sala della macchina e ne ricavava copie, che gli apprendisti, trovandole nel vassoio delle schede pronte, distribuivano alle altre pompe. Il meccanico Alnus la tolse. Alla dottoressa Silene, che dirigeva l’ufficio, fu chiesto di aggiungere la dodicesima riga e, se possibile, di fare in modo che non occorresse mai una tredicesima.

La seconda parte della richiesta le parve la più ragionevole delle due. Dell’elenco delle schede vietate sapeva soltanto che era incompleto, e che lo sarebbe rimasto. Delle schede in servizio possedeva invece un registro esatto, sessanta righe in tutto, compilato da Alnus all’inizio della stagione. Se si fosse riusciti a costruire uno strumento capace di accorgersi di ciò che il registro non conteneva, le schede dannose di tutti i battelli futuri sarebbero state sorvegliate, e nessuno avrebbe mai dovuto descriverle.

Si poteva rileggere il registro per ogni scheda in arrivo. Con sessanta righe la cosa era fattibile, e l’ufficio la praticò per qualche settimana; ma il lavoro aumentava a ogni battello, e richiedeva che il registro fosse sempre presente e integro nel luogo in cui si eseguiva il controllo. Bastava smarrirlo, o alterarlo, perché la sorveglianza cessasse o diventasse complice. Silene cercava qualcosa che si potesse suddividere fra le tre terrazze dell’isola, e del quale una parte continuasse a servire quando un’altra fosse andata perduta.

## Due spiegazioni dell’anticorpo {#stampo}

Un animale entra in contatto con una sostanza estranea, e il suo sangue acquista proteine capaci di legarsi proprio a quella sostanza. All’inizio del Novecento lo si sapeva già, e a questo precedente pensava Silene. La varietà delle sostanze che provocano la risposta appariva illimitata. Era difficile credere che l’organismo tenesse in serbo una proteina per ciascuna.

Nel 1940 Linus Pauling propose un meccanismo che evitava la difficoltà. Secondo la sua ipotesi la catena di un anticorpo viene fabbricata senza una forma definitiva, e si ripiega a contatto con l’antigene, il quale le fa da stampo. Ogni sostanza estranea porterebbe dunque con sé le istruzioni per la fabbricazione della propria contromisura. All’organismo basterebbe disporre di un materiale abbastanza duttile.

Niels Jerne, nel 1955, rovesciò l’ordine degli avvenimenti. Gli anticorpi di ogni forma sarebbero già presenti in piccola quantità, e l’antigene si limiterebbe a favorire quelli che gli si adattano. Due anni più tardi Frank Macfarlane Burnet trasferì la proposta dalle molecole alle cellule: ciascuna, nella sua teoria, porta anticorpi di una sola forma, stabilita per caso prima di qualunque incontro. Quando l’antigene trova la cellula adatta, questa si moltiplica, e con essa si moltiplica la forma che ha avuto successo.

```figura nome=stampo
L’istruzione e la selezione. A sinistra la forma dell’anticorpo proviene dall’antigene, a destra preesiste all’incontro e viene moltiplicata.
```

Le due ipotesi prevedono la stessa conclusione, un sangue ricco dell’anticorpo richiesto, e divergono sul modo in cui l’informazione vi è giunta. Nella prima passa dall’antigene alla proteina. Nella seconda l’antigene non insegna nulla, e l’informazione risulta dal confronto fra un gran numero di tentativi già compiuti e una sola occasione di metterli alla prova. Fu la seconda a prevalere, e nel 1960 Burnet divise con Peter Medawar il premio Nobel per la scoperta della tolleranza immunitaria acquisita.

Gerald Edelman, che della struttura degli anticorpi si era occupato prima di dedicarsi al sistema nervoso, ha raccolto in tre condizioni ciò che accomuna i sistemi di questo genere. Occorre una sorgente di varietà, che produca forme diverse senza sapere quali serviranno; occorre che le forme incontrino un ambiente che non dipende da loro; occorre infine che quelle riuscite vengano moltiplicate più delle altre. L’evoluzione delle specie le soddisfa tutte e tre in milioni di anni, una risposta immunitaria in pochi giorni. Nell’ultima parte le stesse condizioni serviranno a chiedersi se la biosfera, che di pianeti da confrontare con sé stessa non ne ha, possa essere regolata per selezione.

## Un repertorio di forme {#repertorio}

Un sistema che sceglie fra forme già pronte ne deve possedere abbastanza da non trovarsi mai sprovvisto. Per stabilire quante ne occorrano Alan Perelson e George Oster introdussero nel 1979 uno spazio nel quale ogni punto rappresenta una forma, e la distanza fra due punti misura la loro differenza. Un anticorpo riconosce la forma complementare alla propria e quelle che le somigliano abbastanza, cioè tutti i punti compresi entro una certa distanza. Il repertorio è completo quando le regioni riconosciute, prese insieme, ricoprono lo spazio.

```figura nome=forme
Uno spazio di forme ridotto a due dimensioni. Al crescere del repertorio la parte scoperta si restringe, e le sovrapposizioni diventano la norma.
```

La figura mostra due conseguenze che Silene annotò. La prima è che un repertorio di dimensioni finite può coprire uno spazio molto più vasto, purché il riconoscimento sia approssimato; un rilevatore che pretendesse una corrispondenza esatta sorveglierebbe un punto solo. La seconda è che ogni forma finisce per essere riconosciuta da più rilevatori, diversi fra loro. Edelman chiama degenerazione questa proprietà, e la distingue dalla ridondanza, che si ottiene conservando più copie del medesimo pezzo. Dove vi è degenerazione la perdita di un elemento viene compensata da altri che non gli sono identici e che, in circostanze differenti, avrebbero fatto cose differenti.

Le schede di Themis si prestavano bene a un ragionamento di questo tipo. Con sedici posizioni vi sono $2^{16}$ disposizioni possibili, 65.536 in tutto, e una scheda di prova può essere messa a riscontro con una scheda in arrivo sovrapponendole. Restava da decidere quando il riscontro dovesse contare come un riconoscimento.

```figura nome=confronto
Due regole di confronto applicate alla stessa coppia. L’una conta tutte le posizioni uguali, l’altra soltanto quelle contigue.
```

La regola che chiede un certo numero di posizioni uguali, in qualunque punto della stringa, è quella che Edelman e George Reeke adottarono nel 1981 in un programma battezzato Darwin I. Un repertorio di diecimila stringhe casuali di 32 bit viene messo di fronte a quattrocento stimoli sconosciuti, e il riconoscimento richiede almeno 27 posizioni uguali. Nella tabella di Edelman il 44% degli stimoli trova almeno un riconoscitore. Il banco seguente ripete la prova con altre stringhe: il primo campione dà il 41,8%, e trenta campioni danno in media il 42,9%, con valori compresi fra il 36,8 e il 49,3%.

```banco nome=darwin titolo="Il repertorio di Darwin I" vista=strings
// Un repertorio di stringhe casuali e la quota di stringhe sconosciute che esso riconosce.

// Quanti riconoscitori contiene il repertorio.
param "riconoscitori" n = 10000 in 100..10000;
// Quante posizioni devono essere uguali, sulle 32 disponibili.
param "posizioni uguali richieste" m = 27 in 22..32;
// Il repertorio: n stringhe diverse, estratte a caso.
let D = strings(n, 32);
// Quattrocento stringhe che il repertorio non ha mai incontrato.
let X = strings(400, 32);
// La quota di X che ha almeno un riconoscitore.
show "stringhe riconosciute" alike(D, X, m);
// Il numero medio di riconoscitori per ciascuna stringa.
show "riconoscitori per stringa" hits(D, X, m);
```

```calcolo titolo="Il numero dei riconoscitori"
Due persone lanciano una moneta trentadue volte ciascuna, e confrontano le due file di risultati. In media si trovano d’accordo sedici volte. Che l’accordo giunga almeno a 27 è raro: accade a una coppia su 17.700. È la probabilità che due stringhe casuali di 32 bit abbiano almeno 27 posizioni uguali,

$$p = \sum_{k=27}^{32} \binom{32}{k} 2^{-32} \approx 5{,}65 \cdot 10^{-5}$$

Una stringa si presenta ora a un intero repertorio, come se la stessa persona confrontasse la propria fila con quelle di diecimila altre. I riconoscitori che trova sono in media 0,57, il numero riportato da Edelman. Sarebbe un errore leggervi che le stringhe riconosciute siano il 57 per cento. Alcune ne trovano due o tre, e contribuiscono alla media più di una volta; molte non ne trovano alcuno.

Per contare le seconde conviene partire dai fallimenti. Un repertorio di $N$ elementi indipendenti lascia passare una stringa quando ciascuno di essi fallisce, e la riconosce con probabilità

$$Q(N) = 1 - (1 - p)^N \approx 1 - e^{-pN}$$

Con $N = 10.000$ si ottiene $Q \approx 0{,}432$. Con centomila elementi $Q$ sale al 99,6%.

La soglia di 27 esige molto. Portandola a 26, cioè rinunciando a una sola posizione, bastano diecimila riconoscitori per coprire il 93% delle stringhe. Il prezzo è un riconoscimento meno preciso, perché ciascun elemento del repertorio risponde a un numero maggiore di stringhe diverse.
```

Il cursore delle posizioni richieste ha un effetto assai più brusco di quello dei riconoscitori. Aggiungere elementi al repertorio conduce lentamente alla copertura completa, mentre una sola posizione in meno la raggiunge quasi per intero. Una soglia bassa sembra allora la scelta migliore, e sull’isola la si sarebbe adottata senz’altro se le schede sconosciute fossero state le uniche a passare per l’ufficio. Vi passavano però anche le sessanta del registro. Un rilevatore poco esigente avrebbe riconosciuto pure quelle.

## L’educazione dei rilevatori {#selezione}

Alcuni topi, prima della nascita, avevano ricevuto cellule di un altro ceppo. Da adulti accettavano trapianti di pelle dello stesso ceppo, che altrimenti avrebbero rigettato. Con questo esperimento, nel 1953, Rupert Billingham, Leslie Brent e Medawar mostrarono che la tolleranza verso sé stessi viene appresa, e che ciò che è presente abbastanza presto viene considerato proprio. Gli immunologi avevano incontrato la difficoltà di Silene tale e quale: se le forme degli anticorpi sono prodotte dal caso, alcune si adatteranno alle molecole dell’organismo che le ospita.

L’apprendimento avviene per eliminazione. Nel timo i linfociti in formazione vengono messi a contatto con le molecole dell’organismo, e quelli che le riconoscono con troppa forza muoiono. Muoiono anche, per la ragione opposta, quelli che non riconoscono alcunché. Dario Floreano e Claudio Mattiussi, nel loro manuale sull’intelligenza artificiale di ispirazione biologica, riportano la stima secondo cui oltre il 95% dei linfociti viene distrutto prima di entrare in servizio.

Stephanie Forrest, Alan Perelson, Lawrence Allen e Rajesh Cherukuri ne trassero, nel 1994, un procedimento per sorvegliare i dati di un calcolatore. Il file da proteggere viene diviso in stringhe della stessa lunghezza, che costituiscono il proprio. Si generano poi stringhe a caso, e si eliminano quelle che riconoscono un elemento del proprio; le superstiti, dette rilevatori, vengono conservate e confrontate periodicamente con il file. Quando una di esse trova corrispondenza, il file è cambiato. La regola di confronto scelta dagli autori richiede $r$ posizioni uguali e contigue.

```figura nome=selezione
La selezione negativa sulle schede di Themis. I candidati e gli esiti sono quelli calcolati nel banco seguente.
```

Silene aveva una stufa. Fece perforare a caso schede di prova e le confrontò con le sessanta del registro, chiedendo otto posizioni contigue uguali, e ogni scheda che ne avesse otto in comune con una del registro finiva nel fuoco. Al quattrocentesimo rilevatore aveva perforato 1.218 schede, e la stufa ne aveva ricevute 818. Distribuì le quattrocento superstiti fra le tre terrazze e chiese a Cyperus di provarle su mille schede dell’archivio del porto, nessuna delle quali era in servizio sull’isola. Ne furono riconosciute 979. Le sessanta del registro, com’era inevitabile, passarono tutte in silenzio.

```banco nome=selezione titolo="Quattrocento schede di prova" vista=strings
// La selezione negativa: i rilevatori vengono scelti contro il proprio, senza sapere nulla di ciò che dovranno scoprire.

// Il numero delle stringhe del registro.
param "schede del registro" s = 60 in 10..160;
// Il numero dei rilevatori che si vogliono ottenere.
param "rilevatori" n = 400 in 25..800;
// Quanti bit contigui uguali servono per un riconoscimento.
param "bit contigui richiesti" r = 8 in 7..12;
// Il proprio: s stringhe di 16 bit.
let S = strings(s, 16);
// I rilevatori: candidati casuali che non riconoscono alcuna stringa di S.
let D = mature(n, S, r);
// Mille stringhe casuali, dalle quali si tolgono quelle che appartengono al registro.
let X = without(strings(1000, 16), S);
// La quota di schede estranee che almeno un rilevatore riconosce.
show "schede estranee riconosciute" seen(D, X, r);
// La stessa quota per il registro: vale zero per costruzione.
show "schede del registro segnalate" seen(D, S, r);
// Quanti candidati è stato necessario generare.
show "candidati generati" tries(D);
```

Aprendo la vista «Curva» e scegliendo la soglia $r$, si osserva che la copertura raggiunge il massimo intorno a otto e diminuisce da entrambe le parti. Con dieci posizioni contigue ogni rilevatore sorveglia un numero troppo esiguo di schede, e quattrocento non bastano più. Con sette ne sorveglia di più, e tuttavia la copertura cala, benché i rilevatori siano altrettanti. La ragione di questo secondo calo sarà chiarita nella prossima sezione.

```calcolo titolo="Il conto dei candidati"
Un candidato passa davanti alle sessanta schede del registro come davanti a sessanta guardie in fila. Ciascuna ferma due candidati su cento. Sembra poco, e dopo dieci guardie ne sono passati ancora 82 su cento. Dopo trentacinque ne resta la metà, e in fondo alla fila ne giungono 31.

Il due per cento si ricava contando i modi in cui due stringhe di sedici bit possono avere otto posizioni contigue uguali. Il tratto comune comincia nella prima posizione con probabilità $1/256$. Se comincia in una delle otto posizioni seguenti, in quella che lo precede le stringhe devono essere diverse, e la probabilità è la metà, $1/512$. La somma è $1/256 + 8/512 = 5/256$. In generale, per $\ell$ bit e $r$ posizioni contigue, è la stima di Percus, Percus e Perelson, ripresa da Forrest e dai suoi colleghi,

$$P_M \approx 2^{-r} \left( \frac{\ell - r}{2} + 1 \right)$$

che per $\ell = 16$ e $r = 8$ è esatta e vale $5/256 \approx 0{,}0195$. Un candidato sopravvive quando non riconosce alcuna delle $N_S$ stringhe del proprio, cioè con probabilità vicina a $(1 - P_M)^{N_S}$. Con sessanta stringhe essa è circa 0,306, e per ottenere $N_R$ rilevatori occorre generarne in media

$$N_{R_0} = \frac{N_R}{(1 - P_M)^{N_S}}$$

Per quattrocento rilevatori il risultato è 1.306. Trenta ripetizioni del banco danno una media di 1.299, con valori compresi fra 1.186 e 1.417. Nell’articolo del 1994 la stessa formula, applicata a un proprio di 128 stringhe di 32 bit, prevedeva circa 35.000 candidati per 46 rilevatori, e gli autori ne contarono 33.561.
```

Tre proprietà del metodo, dichiarate nell’articolo, avevano attirato l’attenzione di Silene. Il numero dei rilevatori si può regolare secondo l’affidabilità desiderata, perché la probabilità di lasciar passare un’alterazione diminuisce esponenzialmente con il loro numero, e per una data affidabilità non dipende dalla quantità di dati da proteggere. I rilevatori si possono distribuire, perché ciascuno lavora senza conoscere gli altri. Infine essi ignorano che cosa stanno cercando: nessuna parte del procedimento richiede di avere mai visto un virus.

Il costo si concentra nella preparazione. La quantità di candidati cresce esponenzialmente con le dimensioni del proprio, come mostra la figura, e gli autori lo indicano come il limite principale del metodo.

```figura nome=costo
Candidati da generare per ottenere 46 rilevatori di 32 bit con $r = 8$, al crescere del proprio. La scala verticale è logaritmica.
```

## Le lacune {#lacune}

Alla prova di Cyperus erano sfuggite 21 schede su mille. Se i rilevatori fossero indipendenti fra loro e dal registro, quattrocento con probabilità di riconoscimento 0,0195 ne avrebbero lasciata passare meno di una estranea su duemila. La differenza richiedeva una spiegazione, e Silene la cercò esaminando le ventuno.

Alcune risultarono assai simili a quelle del registro, pur senza farne parte. Per riconoscerne una occorreva un rilevatore che condividesse con essa otto posizioni contigue, e i rilevatori in grado di farlo le condividevano spesso anche con una scheda in servizio. La stufa li aveva bruciati quasi tutti. In certi casi li aveva bruciati tutti, e per quella scheda non sarebbe bastato perforarne altri diecimila.

Patrik D’haeseleer, Forrest e Paul Helman studiarono il fenomeno nel 1996 e chiamarono lacune le stringhe estranee che nessun rilevatore ammissibile può riconoscere. Esse nascono dal proprio stesso. Se due stringhe del registro coincidono in $r - 1$ posizioni contigue, si può passare dall’una all’altra in quel punto e ottenere una stringa nuova, le cui finestre di $r$ bit appartengono tutte al registro.

```figura nome=lacuna
La formazione di una lacuna. La terza stringa prende l’inizio di A e la fine di B, e ogni sua finestra è già presente nel registro.
```

```banco nome=lacune titolo="Le schede irriconoscibili"
// Le lacune di un registro, contate esaminando tutte le 65.536 stringhe di 16 bit.

// Il numero delle stringhe del registro.
param "schede del registro" s = 60 in 10..160;
// Quanti bit contigui uguali servono per un riconoscimento.
param "bit contigui richiesti" r = 8 in 6..12;
// Il proprio.
let S = strings(s, 16);
// Le stringhe estranee che nessun rilevatore ammissibile riconosce.
let H = holes(S, r);
// Il loro numero.
show "lacune" size(H);
// La quota delle schede estranee che nessuno potrà mai segnalare.
show "quota sulle schede estranee" size(H) / (2^16 - s);
```

Con la soglia di otto posizioni le lacune del registro dell’isola sono 258, quattro ogni mille schede estranee. A sei posizioni diventano 22.729, più di un terzo del totale. Si comprende così il calo osservato in precedenza: una soglia bassa fa sì che ogni scheda del registro escluda un gran numero di rilevatori, e insieme ad essi va perduta la possibilità di sorvegliare le schede vicine.

```avanzato titolo="La terza stringa come lacuna"
Un controllore esamina le lettere leggendone un breve tratto per volta, e confronta ogni tratto con quelli delle lettere autentiche. Chi componesse una lettera falsa ritagliando e incollando lettere autentiche, in modo che ogni tratto lungo quanto lo sguardo del controllore provenga da una di esse, non verrebbe scoperto. Con uno sguardo di due cifre, e con 0011 e 1010 come lettere autentiche, la falsa 0010 ha i tratti 00, 01 e 10. Il primo è tolto dall’una, l’ultimo dall’altra, quello centrale appartiene a entrambe.

Lo sguardo è la soglia $r$. Si dica finestra $i$ di una stringa il blocco di $r$ bit che comincia nella posizione $i$. Un rilevatore $d$ riconosce $x$ quando esiste una posizione $i$ nella quale le finestre di $d$ e di $x$ coincidono. Si supponga che per ogni $i$ la finestra $i$ di $x$ sia anche la finestra $i$ di qualche stringa del registro. Allora un rilevatore che riconosca $x$ riconosce, nella stessa posizione, quella stringa del registro, ed è stato eliminato. La stringa $x$ è quindi una lacuna.

La condizione è sufficiente, e in generale non è necessaria. Una finestra di $x$ può essere assente dal registro e tuttavia inutilizzabile, perché ogni rilevatore che la contenga è costretto a riconoscere una stringa del proprio nelle posizioni vicine. Sarebbe un tratto che nessuna lettera autentica contiene, e che nessun controllore ammesso al servizio può avere imparato.

Il programma del banco ne tiene conto. Costruisce per ogni posizione l’insieme delle finestre ammesse, elimina quelle che non si possono prolungare fino ai due estremi della stringa e ripete la verifica nei due sensi, secondo il metodo dei modelli di D’haeseleer, Forrest e Helman.
```

D’haeseleer e i suoi colleghi mostrano che cambiare la regola di confronto non elimina le lacune e le sposta altrove. Ne deducono che conviene assegnare regole diverse a macchine diverse, sicché le lacune dell’una siano sorvegliate dall’altra. Il suggerimento trova un riscontro nella biologia, dove le molecole che presentano i frammenti ai linfociti variano da un individuo all’altro: una popolazione risulta così protetta da minacce che un singolo organismo non saprebbe riconoscere. Su Themis si decise che la seconda terrazza avrebbe adoperato una soglia di nove posizioni. Il numero delle lacune comuni alle due terrazze non fu comunicato agli abitanti.

## Il proprio che cambia {#aggiornamento}

Il campanello dell’ufficio, nel mese seguente, suonò quarantacinque volte in un solo pomeriggio. Alnus aveva corretto gli orari delle pompe per la nuova stagione, spostando un foro in ognuna delle sessanta schede. Dal suo punto di vista le schede erano le stesse. I rilevatori ne giudicarono estranee tre su quattro, e avevano ragione.

```banco nome=aggiornamento titolo="Un foro spostato" vista=strings
// I rilevatori sono stati scelti contro il registro di ieri, e incontrano quello di oggi.

// In quante posizioni è cambiata ciascuna scheda.
param "fori spostati per scheda" k = 1 in 0..8;
// Il registro all’inizio della stagione.
let S = strings(60, 16);
// I rilevatori scelti contro di esso.
let D = mature(400, S, 8);
// Il registro dopo la correzione di Alnus.
let N = flip(S, k);
// La quota di schede legittime che ora provocano un allarme.
show "falsi allarmi" seen(D, N, 8);
```

Kephart, che lavorava ai laboratori IBM a un sistema immunitario per calcolatori, indica in questa circostanza la differenza più importante fra i due casi. Le molecole di un organismo rimangono quasi le stesse per tutta la vita, e chi le ha imparate da giovane può servirsene da vecchio. I programmi di un calcolatore vengono invece sostituiti di continuo, dal proprietario o dal fabbricante, e un cambiamento non dice da sé se sia legittimo. Per questa ragione il sistema da lui progettato impiega il confronto con lo stato precedente soltanto come un primo indizio, al quale seguono altre verifiche prima di concludere che si tratti di un virus.

Un’obiezione affine fu mossa alla teoria biologica. Durante la gravidanza, con l’età o dopo un pasto, un organismo ospita molecole che nei primi giorni di vita non aveva, e di norma le tollera. Polly Matzinger ne concluse, negli anni Novanta, che il sistema immunitario reagisce al pericolo piuttosto che all’estraneità: il riconoscimento di una forma ignota sarebbe la prima di due condizioni, e la seconda un segnale emesso dai tessuti danneggiati. La teoria del pericolo è tuttora discussa fra gli immunologi. Come criterio di progetto si lascia esporre in una riga.

```figura nome=pericolo
I due segnali. Un rilevatore che reagisce in assenza di danni viene ritirato, e la campana rimane muta.
```

Silene la adottò. Ogni rilevatore che avesse reagito a una scheda nuova sarebbe rimasto in osservazione per una settimana; se nel frattempo Alnus non avesse lamentato guasti, lo si sarebbe ritirato, sostituendolo con un altro scelto contro il registro aggiornato. In presenza di un guasto, la scheda segnalata sarebbe stata tolta dalla macchina per prima. L’ufficio cessò di chiedersi se una scheda fosse stata sull’isola fin dall’inizio, e cominciò a chiedersi se l’isola stesse peggio da quando la scheda era in funzione. La nuova domanda ha un costo. Un danno, per fungere da segnale, deve essere già cominciato.

## Il proprio di un processo {#processi}

Un programma in esecuzione si rivolge al sistema operativo con una successione di richieste, le chiamate di sistema. Nel 1996 Forrest, Steven Hofmeyr, Anil Somayaji e Thomas Longstaff osservarono che nel funzionamento ordinario le successioni brevi si ripetono con grande regolarità. Quando i dati da proteggere cambiano troppo spesso si può dunque cercare altrove qualcosa di stabile, e definire il proprio di un programma attraverso ciò che esso fa, lasciando in disparte i byte di cui è composto.

```figura nome=finestra
Le chiamate di sistema dell’articolo del 1996. Il proprio è l’insieme delle coppie osservate a distanza di uno, due o tre passi.
```

Per il programma di posta sendmail gli autori registrarono 112 messaggi, per un totale di oltre un milione e mezzo di chiamate, e con una finestra di sei passi l’uso normale si lasciava descrivere da circa millecinquecento voci. Le intrusioni conosciute e un errore nell’inoltro dei messaggi producevano una quota di coppie sconosciute compresa, secondo i casi, fra lo 0,3 e il 5,3%. Programmi di altro genere, confrontati con l’uso normale di sendmail, se ne distaccavano assai di più, l’8,9% per il comando che elenca i file e il 31,5% per quello che li trasferisce. Il proprio così definito distingue dunque un programma dall’altro. I documenti possono cambiare ogni giorno senza che esso ne risenta, purché resti uguale il modo di trattarli.

Rimangono i limiti dichiarati nell’articolo. Un’intrusione che si serva soltanto di successioni abituali passa inosservata, e i parametri delle chiamate vengono ignorati. Ogni definizione del proprio decide che cosa verrà osservato, e insieme che cosa resterà invisibile.

## I limiti del paragone {#paragone}

Organismo e calcolatore si possono ora accostare voce per voce, tenendo distinto ciò che è stato trasferito dall’uno all’altro da ciò che è rimasto da una parte sola.

| Funzione | Organismo | Calcolatore |
| --- | --- | --- |
| Risposta a minacce comuni | Immunità innata, uguale in tutti gli individui | Firme e controlli generici |
| Varietà dei riconoscitori | Ricombinazione casuale dei geni | Generatore di stringhe casuali |
| Tolleranza | Eliminazione nel timo | Selezione negativa contro il proprio |
| Stabilità del proprio | Quasi costante nella vita | Mutato da ogni aggiornamento |
| Costo di un falso allarme | Infiammazione, malattia autoimmune | Lavoro perduto, programmi bloccati |
| Rimedio | Distruzione della cellula infetta | Riparazione del file, quando è possibile |

L’ultima riga indica una differenza che Kephart sottolinea. Un organismo possiede miliardi di cellule intercambiabili, e può permettersi di sacrificarne alcune insieme al virus che le occupa. Il proprietario di un documento desidera invece che esso gli venga restituito. Kephart fa osservare anche il caso contrario, di un espediente disponibile soltanto nei calcolatori: si possono lasciare in giro programmi esca, che nessuno ha ragione di modificare, e considerare sospetta qualunque loro alterazione.

Il paragone è fecondo dove le due difese affrontano la stessa difficoltà logica, che consiste nel riconoscere un insieme illimitato di oggetti conoscendone soltanto il complemento. Diventa ingannevole quando se ne ricavano garanzie. I vertebrati sopravvivono, e questo non assicura che sopravviva un sistema informatico costruito a loro somiglianza, anche perché i vertebrati attuali discendono da quelli ai quali le cose sono andate bene.

Il nome stesso di questa difesa è recente. I medici parlavano da secoli di immunità, e soltanto alla fine degli anni Sessanta del Novecento cominciarono a parlare di un *sistema* immunitario, quando fu chiaro che organi, cellule e molecole lavoravano a un solo compito. Altre difese stanno fuori dai corpi. Le formiche tagliafoglie coltivano un fungo del quale si nutrono, e un secondo fungo, che infesta le coltivazioni, può distruggerle; ma le formiche portano addosso colonie di batteri, i quali producono sostanze capaci di fermare il secondo senza danneggiare il primo. La distinzione fra ciò che va protetto e ciò che va eliminato è affidata a un terzo vivente, che la compie con la propria chimica.

## Dall’isola alla Terra {#terra}

Dietro lo sterno vi è un organo che porta lo stesso nome dell’ufficio. Nel timo i linfociti vengono provati contro il proprio, e forse gli antichi medici lo battezzarono così perché la forma ricordava loro la pianta. La coincidenza è fortunata.

```figura nome=isola_5
Il quinto anello dell’isola, il Timo, e ciò che vi corrisponde sulla Terra.
```

Applicata al pianeta la domanda del capitolo diventa difficile. Una Gaia che si difendesse dovrebbe distinguere ciò che le appartiene, e non si vede chi terrebbe il registro. Ogni specie è comparsa un giorno come una novità, estranea a tutte le altre. L’ossigeno era una scoria e un veleno, e oggi ne viviamo. Nemmeno per un organismo il confine è scritto una volta per tutte: le nostre cellule contengono i discendenti di batteri che un tempo erano estranei, e il capitolo 10, dedicato a Lynn Margulis, racconterà come siano entrati. Il proprio è il risultato di una storia, nel corpo e forse anche sulla Terra. Nel corpo, tuttavia, vi è un luogo nel quale viene insegnato.

## Il bilancio dell’ufficio {#bilancio}

Alla fine della stagione Silene consegnò un rapporto di una pagina. L’ufficio disponeva di quattrocento schede di prova, distribuite su tre terrazze e scelte senza sapere che cosa avrebbero incontrato. Esse riconoscevano circa 98 schede estranee su cento. Per un piccolo numero di schede, calcolabile in anticipo, il riconoscimento era impossibile. Il campanello suonava ormai di rado, e dopo ogni aggiornamento dei registri occorreva rifare una parte del lavoro. Nessuno dava ordini alle schede di prova, e la sorveglianza dell’isola non risiedeva in un luogo particolare.

Il provveditore Ilex lesse il rapporto due volte. Domandò che cosa sarebbe accaduto se una delle due schede su cento avesse raggiunto il perforatore. Silene rispose che dipendeva da quante altre schede ne sarebbero state ricavate prima che qualcuno se ne accorgesse, e che era un conto diverso. Il prossimo capitolo comincia da quella domanda, e considera l’isola intera in luogo della singola scheda.

## Esercizi {#esercizi}

### Esercizio: Il registro di duecento schede {#duecento}

Su un’isola più grande il registro contiene 200 schede di sedici bit. Si calcoli quante schede occorre perforare, in media, per ottenere 400 rilevatori con $r = 8$, e quale quota finisce nella stufa.

```suggerimento
La probabilità $P_M$ non dipende dal registro e vale ancora $5/256$.
```

```suggerimento
Un candidato sopravvive con probabilità $(1 - 5/256)^{200}$.
```

```risposta
Ogni trentacinque schede del registro i candidati ancora in gioco si dimezzano, e duecento schede li dimezzano quasi sei volte. La probabilità di sopravvivenza è $(251/256)^{200} \approx 0{,}0193$. Occorrono $400 / 0{,}0193 \approx 20.700$ schede, e ne viene bruciato il 98%.

Il registro è poco più di tre volte quello del capitolo, e le schede da perforare sono sedici volte tante. Portando a 160 il cursore del registro si vede il numero dei candidati crescere rapidamente.

Venti ripetizioni con 200 schede danno in media 21.800. Lo scarto ha una causa che la formula ignora. Essa tratta ogni incontro come un’estrazione nuova, mentre il registro è uno solo per tutti i candidati, e alcune estrazioni producono registri particolarmente ingombranti.
```

### Esercizio: Una lacuna a mano {#a_mano}

Il registro contiene le due stringhe 011010 e 101001, e la soglia è di tre posizioni contigue. Si trovino due lacune.

```suggerimento
Si cerchi un tratto di due posizioni nel quale le due stringhe coincidono.
```

```risposta
Si scrivano le due stringhe l’una sotto l’altra. Coincidono nella terza e nella quarta posizione, dove entrambe portano 10, e chi ne copia una può passare all’altra in quel punto senza che alcuna finestra se ne accorga. Prendendo le prime quattro cifre dalla prima e le ultime due dalla seconda si ottiene 011001. Scambiando i ruoli si ottiene 101010.

Resta da controllare. Le finestre di 011001 sono 011 e 110, presenti nella prima stringa, e 100 e 001, presenti nella seconda. Lo stesso controllo riesce per 101010.

Il tratto comune deve essere lungo almeno due cifre, una meno della soglia. Con una sola cifra in comune, nel punto del passaggio si formerebbe una finestra che non appartiene ad alcuna delle due.
```

### Esercizio: I rilevatori impazienti {#impazienti}

Il programma mette in servizio quattrocento stringhe casuali senza alcuna selezione. Lo si modifichi in modo che nessuna scheda del registro venga segnalata, conservando lo stesso numero di rilevatori.

```inizio
// Quattrocento rilevatori presi così come vengono.

// Il registro.
let S = strings(60, 16);
// Questa riga va corretta.
let D = strings(400, 16);
// La quota del registro che viene segnalata per errore.
show "falsi allarmi" seen(D, S, 8);
// La quota di schede estranee riconosciute.
show "estranee riconosciute" seen(D, without(strings(1000, 16), S), 8);
```

```soluzione
// Quattrocento rilevatori scelti contro il registro.

// Il registro.
let S = strings(60, 16);
// I candidati che riconoscono una stringa di S vengono eliminati.
let D = mature(400, S, 8);
// Nessuna scheda del registro viene segnalata.
show "falsi allarmi" seen(D, S, 8);
// La copertura cala di poco.
show "estranee riconosciute" seen(D, without(strings(1000, 16), S), 8);
```

```suggerimento
La funzione `mature` riceve il numero dei rilevatori, il proprio e la soglia.
```

```sbagliata
let S = strings(60, 16);
let D = mature(40, S, 8);
show "falsi allarmi" seen(D, S, 8);
show "estranee riconosciute" seen(D, without(strings(1000, 16), S), 8);
```

### Esercizio: Prima della nuova stagione {#stagione}

Alnus comunica in anticipo le schede corrette `N`. Si modifichi la preparazione dei rilevatori in modo che non reagiscano né alle vecchie né alle nuove, e si osservi quanto costa.

```inizio
// Il registro cambia, e i rilevatori conoscono soltanto quello vecchio.

// Il registro di oggi.
let S = strings(60, 16);
// Quello che entrerà in vigore domani.
let N = flip(S, 1);
// Questa riga va corretta.
let D = mature(400, S, 8);
// Gli allarmi provocati da ciascuno dei due registri.
show "allarmi sul registro di oggi" seen(D, S, 8);
show "allarmi sul registro di domani" seen(D, N, 8);
// Quanti candidati sono occorsi.
show "candidati generati" tries(D);
```

```soluzione
// I rilevatori vengono scelti contro i due registri insieme.

// Il registro di oggi.
let S = strings(60, 16);
// Quello che entrerà in vigore domani.
let N = flip(S, 1);
// Il proprio è l’unione dei due.
let D = mature(400, join(S, N), 8);
// Entrambi i registri passano in silenzio.
show "allarmi sul registro di oggi" seen(D, S, 8);
show "allarmi sul registro di domani" seen(D, N, 8);
// Il prezzo è un maggior numero di candidati.
show "candidati generati" tries(D);
```

```suggerimento
La funzione `join` riunisce due insiemi di stringhe.
```

```sbagliata
let S = strings(60, 16);
let N = flip(S, 1);
let D = mature(400, N, 8);
show "allarmi sul registro di oggi" seen(D, S, 8);
show "allarmi sul registro di domani" seen(D, N, 8);
show "candidati generati" tries(D);
```

## Per approfondire {#letture}

- F. Cohen, *Computer Viruses: Theory and Experiments*, 1984, poi in «Computers & Security» 6 (1987), pp. 22-35. Gli esperimenti del 1983, la definizione di virus e l’argomento di indecidibilità.
- L. Pauling, *A Theory of the Structure and Process of Formation of Antibodies*, «Journal of the American Chemical Society» 62 (1940), pp. 2643-2657.
- N. K. Jerne, *The Natural-Selection Theory of Antibody Formation*, «PNAS» 41 (1955), pp. 849-857.
- F. M. Burnet, *A Modification of Jerne’s Theory of Antibody Production Using the Concept of Clonal Selection*, «Australian Journal of Science» 20 (1957), pp. 67-69.
- R. E. Billingham, L. Brent, P. B. Medawar, *Actively Acquired Tolerance of Foreign Cells*, «Nature» 172 (1953), pp. 603-606.
- G. M. Edelman, *Darwinismo neurale. La teoria della selezione dei gruppi neuronali*, Einaudi, 1995 (edizione originale 1987). La prefazione di Giulio Tononi tratta di Pauling e di Burnet, il capitolo 1 delle tre condizioni, il capitolo 3 della degenerazione e di Darwin I.
- A. S. Perelson, G. F. Oster, *Theoretical Studies of Clonal Selection*, «Journal of Theoretical Biology» 81 (1979), pp. 645-670. Lo spazio delle forme. Se ne occupa anche S. Kauffman, *The Origins of Order*, Oxford University Press, 1993, cap. 4.
- S. Forrest, A. S. Perelson, L. Allen, R. Cherukuri, *Self-Nonself Discrimination in a Computer*, Proceedings of the 1994 IEEE Symposium on Research in Security and Privacy, pp. 202-212.
- P. D’haeseleer, S. Forrest, P. Helman, *An Immunological Approach to Change Detection: Algorithms, Analysis and Implications*, Proceedings of the 1996 IEEE Symposium on Security and Privacy, pp. 110-119.
- S. Forrest, S. A. Hofmeyr, A. Somayaji, T. A. Longstaff, *A Sense of Self for Unix Processes*, ivi, pp. 120-128.
- J. O. Kephart, *A Biologically Inspired Immune System for Computers*, in *Artificial Life IV*, MIT Press, 1994, pp. 130-139.
- P. Matzinger, *Tolerance, Danger, and the Extended Family*, «Annual Review of Immunology» 12 (1994), pp. 991-1045.
- D. Floreano, C. Mattiussi, *Bio-Inspired Artificial Intelligence*, MIT Press, 2008, cap. 5. I tipi di immunità, le lacune (§ 5.5), la selezione negativa (§ 5.6) e i sistemi ARTIS e LISYS (§ 5.8).
- C. R. Currie, J. A. Scott, R. C. Summerbell, D. Malloch, *Fungus-Growing Ants Use Antibiotic-Producing Bacteria to Control Garden Parasites*, «Nature» 398 (1999), pp. 701-704.
- J. Morris e altri, *Biology: How Life Works*, seconda edizione, Freeman, New York 2016, capitolo 43. Il nome del sistema immunitario è a p. 922.
