---
sottotitolo: Cronache di Themis · Le Nereidi
apertura: Il giorno della prima cenere il battello postale non arrivò. Il cuoco Laurus calcolò che le provviste sarebbero bastate per sei settimane, guardò verso gli isolotti, dove si vedevano pascolare delle capre, e domandò quale prelievo quel pascolo potesse sostenere.
copertina: nereidi
---

## Venerdì 13 novembre {#venerdi}

Venerdì 13 novembre dell’anno 2026: una data era il titolo dell’articolo, e la rivista «Science» lo pubblicò il 4 novembre 1960. Il primo autore era Heinz von Foerster, un fisico viennese che aveva curato gli atti dei convegni dai quali era nata la cibernetica e che dirigeva nell’Illinois un laboratorio di calcolatori biologici. Con Patricia Mora e Lawrence Amiot aveva raccolto le stime degli abitanti della Terra negli ultimi due millenni, e vi aveva fatto passare una curva. La curva diventava infinita quel giorno.

La data era in parte uno scherzo, perché von Foerster compiva gli anni il 13 novembre, e l’incertezza dichiarata superava i cinque anni. Il calcolo era serio. In una popolazione che raddoppia a intervalli regolari ciascun individuo contribuisce sempre allo stesso modo, qualunque sia il numero degli altri. Gli abitanti della Terra avevano fatto di più: ogni raddoppio aveva richiesto circa la metà del tempo del precedente, come se l’essere in molti avesse reso ciascuno più capace di sopravvivere. Una grandezza che cresce tanto più rapidamente quanto più è grande possiede una retroazione positiva, e una retroazione positiva abbandonata a sé stessa raggiunge l’infinito in un tempo finito.

```figura nome=venerdi
Gli abitanti della Terra e la formula di von Foerster, Mora e Amiot. Le stime anteriori al 1950 sono quelle consuete, le altre delle Nazioni Unite.
```

Per trent’anni la formula fu un’ottima guida. Per il 1990 dava 5,0 miliardi di persone, e ne furono contate 5,3. Nel frattempo era accaduto qualcosa che essa non poteva contenere. Nel 1963 la popolazione aumentava del 2,3% all’anno, e da allora il ritmo è diminuito quasi senza interruzione. Nel 2026 era sceso sotto l’1%, e il 13 novembre trascorse con circa 8,3 miliardi di abitanti. Le Nazioni Unite prevedono un massimo di poco più di dieci miliardi negli ultimi decenni del secolo.

I demografi attribuiscono il rallentamento alle famiglie, che hanno meno figli e più tardi. Fra gli animali e le piante nessuno decide di averne meno, e tuttavia nessuna specie ha mai ricoperto la Terra. Un batterio che si divida ogni venti minuti, con cibo e spazio illimitati, ne supererebbe il peso in meno di due giorni. L’ecologia delle popolazioni studia ciò che lo impedisce.

## Il registro delle capre {#registro}

Dieci capre, trent’anni prima, erano state lasciate da un equipaggio di passaggio su Galatea, la più grande delle Nereidi, i cinquanta isolotti sparsi intorno a Themis. Lo scrivano Cyperus ne possedeva il conto, perché ogni quattro anni qualcuno andava a farlo. Erano diventate 45, poi 154, poi 303. Dal ventesimo anno se ne contavano sempre circa quattrocento.

Laurus osservò che dieci capre ne avevano prodotte quattrocento, e che dunque quattrocento ne avrebbero prodotte sedicimila. Il provveditore Ilex fece notare che negli ultimi dieci anni ne avevano prodotte nessuna.

```banco nome=capre titolo="Le capre di Galatea" vista=time
// Le capre di un isolotto dove l’erba basta per quattrocento.

// Quante capre in più per ciascuna, in un anno, quando l’erba abbonda.
param "ritmo della crescita" r = 0.4 in 0..1;
// Le capre per le quali c’è erba.
param "posto sull’isolotto" K = 400 in 50..800;
// Le dieci capre lasciate dall’equipaggio.
state N = 10;
// Il ritmo diminuisce quanto più il posto è occupato, e si annulla quando è pieno.
N' = r * N * (1 - N / K);
// Trent’anni.
run 30;
// Il conto alla fine.
show "capre" N;
```

Nei primi anni la curva è quella di una crescita senza freni. Le capre aumentano del 40% all’anno, e le nascite crescono in proporzione al loro numero. A metà strada l’aumento è massimo. Poi ogni capra trova meno erba, i capretti che sopravvivono sono pochi, e la curva si piega. La vista «Fasi» mostra i due punti nei quali la velocità si annulla: a zero capre l’equilibrio è instabile, e bastano pochi animali ad allontanarsene; a quattrocento è stabile. Il numero 400, che gli ecologi chiamano *capacità portante*, è per l’isolotto ciò che i sedici giri sono per la macchina di Themis.

## Il calcolo di Verhulst {#belgio}

La curva ha una storia di dimenticanze. Nel 1838 Pierre-François Verhulst, un matematico di Bruxelles, cercava il modo di correggere Malthus, secondo il quale le popolazioni crescono come un capitale a interesse composto finché la fame non le ferma. Verhulst suppose che l’ostacolo agisse fin dall’inizio, e con una forza proporzionale al numero degli abitanti. Pochi anni dopo diede alla curva il nome di *logistica*, e se ne servì per calcolare la popolazione massima del Belgio. Ottenne prima 6,6 milioni, poi 9,4. Oggi i belgi sono più di undici milioni. Il lavoro fu dimenticato per tre quarti di secolo.

Nel 1920 due statistici di Baltimora, Raymond Pearl e Lowell Reed, la ritrovarono senza saperlo. La adattarono ai tredici censimenti degli Stati Uniti compiuti fino al 1910, e ne ricavarono un limite di 197 milioni di persone.

```figura nome=censimenti
La curva di Pearl e Reed e i censimenti degli Stati Uniti. La curva è quella dell’articolo del 1920, senza alcun ritocco.
```

Per quarant’anni la previsione fu eccellente. Nel 1950 prevedeva 149 milioni di abitanti, e se ne contarono 151. Nel 1967 il limite venne oltrepassato, e nel 2020 gli abitanti erano 331 milioni. Per stabilire un limite la curva deve supporre che le risorse e il modo di impiegarle restino gli stessi; il posto disponibile dipende invece dalle macchine agricole, dai concimi, dai commerci e da chi arriva da altri paesi, e un censimento del 1910 non ne conteneva traccia. Una curva può descrivere bene il passato, e contenere un’ipotesi che il futuro smentirà.

```calcolo titolo="La curva logistica"
Sull’isolotto c’è posto per 400 capre, e ciascuna, quando l’erba abbonda, ne aggiunge 0,4 all’anno. Dieci capre ne aggiungono quasi quattro. Duecento ne aggiungono quaranta. Trecentonovanta, che sono quasi il doppio, ne aggiungono di nuovo quasi quattro. Dieci capre con tutto il posto libero e 390 con dieci posti liberi crescono della stessa quantità. Nel primo caso mancano le capre, nel secondo i posti, e al conto non importa quale delle due cose manchi.

Sia $N$ il numero degli animali, $r$ il ritmo della crescita quando sono pochi, $K$ il posto disponibile. I tre casi sono contenuti nell’equazione

$$N' = r N \left(1 - \frac{N}{K}\right)$$

dove il primo fattore conta gli animali e la parentesi la parte libera del posto. La velocità è massima quando i due si equilibrano, per $N = K/2$, e vale $r K / 4$. Con $r = 0{,}4$ e $K = 400$ sono le 40 capre l’anno già trovate. La soluzione è

$$N(t) = \frac{K}{1 + \left(\frac{K}{N_0} - 1\right) e^{-r t}}$$

Partendo da $N_0 = 10$ il primo termine del denominatore è 39, il numero dei posti liberi per ogni capra presente. Dopo otto anni si ha $400 / (1 + 39 \, e^{-3{,}2}) \approx 154$.

Il lettore ha già incontrato la stessa equazione. Nel capitolo 6 la quota $x$ di macchine colpite da una scheda segue $x' = \beta x (1 - x) - \delta x$, che si può scrivere $r x (1 - x / K)$ con $r = \beta - \delta$ e $K = 1 - \delta / \beta$. Alla capra corrisponde la macchina colpita, al posto libero quella ancora intatta. Un contagio e un branco crescono allo stesso modo, e si fermano per la stessa ragione.
```

## Cause circolari {#limite}

Al primo dei convegni di New York dedicati alle retroazioni, nel marzo del 1946, accanto a Norbert Wiener, Warren McCulloch e John von Neumann sedeva un ecologo inglese che insegnava a Yale. In autunno George Evelyn Hutchinson presentò a un convegno gemello una relazione intitolata *Sistemi di cause circolari in ecologia*. Vi sosteneva che un gruppo di organismi può durare soltanto se le sue azioni sull’ambiente ritornano su di esso e lo correggono. Distingueva due modi di studiare tali anelli: si può seguire una sostanza, come il carbonio, nel suo passaggio attraverso i viventi, l’aria e le rocce, oppure si possono contare gli individui. Il primo modo è quello della quarta parte di Ars Cybernetica, il secondo quello delle pagine che il lettore ha davanti.

L’anello delle capre si vede meglio separando le nascite dalle morti.

```figura nome=affollamento
Nascite e morti per ciascuna capra in un anno, secondo il numero delle capre. L’incrocio delle due linee è il numero al quale il branco ritorna.
```

Quando le capre sono poche le nascite prevalgono, quando sono troppe prevalgono le morti. Il numero ritorna all’incrocio da entrambe le parti, e per questo gli ecologi dicono che le due linee *regolano* la popolazione. Un inverno più rigido uccide la stessa quota di animali con qualunque affollamento. Esso contribuisce a *determinare* il numero, perché sposta l’incrocio, e da solo non potrebbe mantenerlo: con due linee orizzontali l’incrocio non esisterebbe, e il branco crescerebbe oppure si estinguerebbe.

La distinzione ha occupato gli ecologi per decenni, perché in natura le due cose si presentano insieme. Per separarle occorre un esperimento. Sulla piccola isola di Mandarte, davanti alla costa occidentale del Canada, vive una popolazione di passeri cantori i cui individui sono tutti riconoscibili da un anello colorato. Quando le coppie sono molte una femmina alleva un quarto dei piccoli che alleva quando sono poche. Nella primavera del 1985 Peter Arcese e James Smith diedero cibo a sedici delle settantadue coppie, e quelle nutrite ne allevarono molti di più delle altre, che abitavano la stessa isola nella stessa stagione. A frenare la popolazione era dunque il cibo che i passeri si toglievano a vicenda.

## Il prelievo sostenibile {#prelievo}

Laurus voleva un numero. Cyperus glielo diede servendosi della curva. Il branco di Galatea cresce al massimo di quaranta capre l’anno, e lo fa quando ne contiene duecento. Un prelievo di trentasei, con un piccolo margine, avrebbe potuto proseguire indefinitamente.

```figura nome=prelievo
Il guadagno annuo del branco secondo il numero delle capre, e due regole di prelievo. Dove la linea del prelievo taglia la curva il numero resta costante.
```

```banco nome=prelievo titolo="Quota fissa e quota proporzionale" vista=time
// Due branchi uguali, dai quali si prendono capre secondo due regole, e un inverno duro nel decimo anno.

// Quante capre si prendono ogni anno dal primo branco, qualunque sia il loro numero.
param "quota fissa" q = 36 in 0..60;
// Quale parte di quelle presenti si prende ogni anno dal secondo.
param "parte presa" f = 0.2 in 0..0.6;
// Quale parte dei due branchi muore nell’inverno duro.
param "morti nell’inverno" w = 0.5 in 0..0.9;
// Il primo branco, al suo equilibrio.
state A = 263;
// Il secondo, al proprio.
state B = 200;
// L’inverno dura sei mesi, e colpisce i due branchi allo stesso modo.
let g = 2 * log(1 - w) * (t >= 10) * (t < 10.5);
// La quota viene presa finché rimane una capra.
A' = 0.4 * A * (1 - A / 400) - q * (A > 1) + g * A;
// La parte diminuisce quando le capre diminuiscono.
B' = 0.4 * B * (1 - B / 400) - f * B + g * B;
// Sessant’anni.
run 60;
// Le capre rimaste con la quota fissa.
show "capre con la quota fissa" A;
// Quelle rimaste con la parte.
show "capre con la parte" B;
```

Senza inverni duri i due branchi durano entrambi, e danno 36 e 40 capre l’anno. Con un inverno che ne uccide la metà il secondo ritorna in una quindicina d’anni vicino al valore di prima. Il primo scende a 132, sotto il punto in cui la quota supera il guadagno, e da allora il prelievo supera ogni anno le nascite. Si estingue ventidue anni dopo, quando dell’inverno si è perduto il ricordo. Portando la quota a trentacinque si salva.

Una quota fissa agisce senza alcuna misura dello stato. In termini di regolazione è una catena aperta, che impone al branco sempre la stessa azione mentre il branco cambia. Una quota proporzionale chiude l’anello, perché la misura del branco è contenuta nel prelievo. Laurus, responsabile delle cucine, obiettò che in tal modo la carne disponibile non si sarebbe potuta conoscere in anticipo. L’osservazione era giusta. Un regolatore sposta l’incertezza da una grandezza a un’altra, e qualcuno deve accoglierla.

```calcolo titolo="Il margine di sicurezza"
Con una quota di 35 capre l’anno il branco si mantiene a 271. Un inverno ne uccide la metà, e ne restano 135. La quota che si preleva corrisponde alla crescita di 129 capre, il branco ne ha alcune in più, e lentamente risale. Si alzi la quota a 36. Il branco si mantiene a 263, l’inverno ne lascia 132, e il prelievo ne richiederebbe 137. L’anno seguente sono diminuite ancora, e la stessa quota che per anni non aveva recato danno le porta a zero.

Un prelievo fisso $q$ è in equilibrio dove $r N (1 - N/K) = q$. Le due soluzioni sono

$$N_{\pm} = \frac{K}{2} \left(1 \pm \sqrt{1 - \frac{q}{q_{\max}}}\right), \qquad q_{\max} = \frac{r K}{4}$$

La minore è una soglia, la maggiore un equilibrio stabile. Con $q = 36$ e $q_{\max} = 40$ si trovano appunto 137 e 263 capre. Il branco resiste alla perdita improvvisa della metà se $N_{+} / 2 \geq N_{-}$, cioè se la radice vale almeno $1/3$. Ne segue

$$q \leq \frac{8}{9} \, q_{\max}$$

e per Galatea $q \leq 35{,}6$. Fra una quota sicura e una rovinosa passa meno di una capra. Quanto più la quota si avvicina al massimo, tanto più le due soluzioni si avvicinano, e tanto più lieve è il disturbo che basta a oltrepassare la soglia. Chi osserva il branco negli anni miti non vede nulla di tutto questo, perché la soglia si manifesta soltanto quando è stata varcata.
```

Il merluzzo dell’Atlantico, davanti a Terranova, è stato amministrato per anni con una quota fissa. Le 266.000 tonnellate consentite ogni anno fra il 1984 e il 1988 derivavano da stime eccessive della popolazione; quando i ricercatori se ne accorsero proposero di dimezzarle, e il governo le ridusse di poco. I riproduttori, che nel 1962 pesavano nell’insieme 1,6 milioni di tonnellate, nel 1992 ne pesavano ventiduemila. La pesca venne chiusa il 2 luglio di quell’anno. La chiusura doveva durare due anni, e si prolungò per decenni. Il capitolo 17 ne racconta il seguito.

## Il ritardo della regolazione {#ritardo}

In una gabbia australiana, negli anni Cinquanta, l’entomologo Alexander Nicholson allevava la mosca che infesta le pecore. Agli adulti dava tutto il cibo che volevano, alle larve cinquanta grammi al giorno. Le mosche diventavano migliaia e deponevano una quantità enorme di uova; le larve si contendevano il cibo e morivano quasi tutte; un paio di settimane più tardi gli adulti invecchiavano, e nessuno li sostituiva. Rimasti in pochi deponevano poche uova, le larve avevano di che nutrirsi, e la gabbia si riempiva di nuovo.

```banco nome=mosche titolo="Due forme di affollamento" vista=time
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

Nel banco le mosche oscillano fra 1,5 e 4 migliaia, con un picco ogni cinque settimane, mentre fuori dalla gabbia nulla cambia. La correzione ha il segno giusto, e arriva quando gli adulti che l’hanno provocata sono già morti. Nicholson rese scarso anche il cibo degli adulti. Una mosca che si nutre poco depone subito meno uova, e la correzione precede le larve. Le oscillazioni cessarono. Il cursore fa lo stesso, e a 0,5 il numero si ferma.

Hutchinson aveva previsto il fenomeno nella relazione del 1946. Prese l’equazione di Verhulst e suppose che la crescita di oggi rispondesse al numero di qualche tempo prima. L’erba mangiata, per esempio, può impiegare anni a ricrescere, e una capra nata quest’anno trova il pascolo che hanno lasciato quelle di allora.

```figura nome=altalena
Lo stesso isolotto con tre velocità diverse dell’erba. Il posto è sempre per 400 capre.
```

```banco nome=ritardo titolo="Il pascolo di qualche anno prima" vista=time
// Capre la cui crescita risponde al numero che erano qualche anno prima.

// Quanti anni impiega l’erba a ricrescere.
param "anni di ritardo" d = 5 in 0..6;
// Quante capre in più per ciascuna, in un anno, quando l’erba abbonda.
param "ritmo della crescita" r = 0.4 in 0..1;
// Un branco ancora piccolo.
state N = 40;
// L’erba disponibile dipende dalle capre di allora.
N' = r * N * (1 - past(N, d) / 400);
// Più di un secolo.
run 120;
// Le capre alla fine.
show "capre" N;
```

Con tre anni di ritardo il branco arriva a 589 capre e raggiunge il limite dopo qualche oscillazione. Con cinque anni le oscillazioni continuano, e portano il branco da 1.160 capre a 27 ogni ventidue anni. Nessuno dei due casi richiede un inverno, un cacciatore o una malattia. Chi andasse a contare le capre in un anno qualunque troverebbe un numero lontanissimo da quattrocento, e potrebbe concludere che l’isolotto non ha alcun limite.

```avanzato titolo="Il ritardo tollerabile"
Un branco conta cento capre più del dovuto. Le nascite mancate e le morti ne tolgono quaranta all’anno, finché all’erba risultano cento di troppo. Se la notizia è vecchia di un anno, quando arriva il primo aggiornamento l’eccesso è sceso a sessanta, e la correzione si attenua per tempo. Se è vecchia di cinque anni si continuano a togliere quaranta capre all’anno per cinque anni. Ne sono state tolte duecento, e ne mancano cento. Due anni e mezzo più tardi ne mancano centocinquanta. Lo scarto ha cambiato segno ed è cresciuto.

In generale una popolazione cresca al ritmo $r$, e risenta del proprio numero con un ritardo $\tau$. Vicino all’equilibrio lo scarto $n$ segue

$$n'(t) = -r \, n(t - \tau)$$

Cercando soluzioni $e^{\lambda t}$ si ottiene $\lambda = -r e^{-\lambda \tau}$. L’equazione ha soluzioni reali soltanto se $r \tau \leq 1/e \approx 0{,}37$, e in tal caso il numero raggiunge l’equilibrio senza oltrepassarlo. Con $\lambda = i \omega$ si trova il confine fra le oscillazioni che si spengono e quelle che durano, $\omega = r$ e $\omega \tau = \pi / 2$. Il ritardo è tollerato finché $r \tau < 1{,}57$.

Conta il prodotto, e nessuno dei due fattori da solo. Una popolazione che risponda rapidamente sopporta soltanto ritardi brevi, e la condizione ricorda quella di Maxwell. Con $r = 0{,}4$ i due confini cadono a poco meno di un anno e a 3,9 anni, e i cinque anni dell’esempio sono oltre entrambi. Il secondo confine si trova in una nota della relazione di Hutchinson, che attribuisce il calcolo al chimico Lars Onsager.

L’equazione vale vicino all’equilibrio, e non sa che gli animali non possono essere meno di zero. Nel modello completo le oscillazioni oltre il confine crescono e poi si assestano, perché il branco non può diventare negativo.
```

Nell’agosto del 1944 la guardia costiera degli Stati Uniti portò ventinove renne sull’isola di San Matteo, nel mare di Bering, disabitata, priva di lupi e coperta di licheni.

```figura nome=renne
I conteggi delle renne sull’isola di San Matteo. Ogni tacca della scala vale dieci volte la precedente, e una crescita a ritmo costante vi appare come una retta.
```

Nel 1963 David Klein ne contò circa seimila, e trovò i licheni consumati e gli animali magri. Tre anni più tardi ne restavano quarantadue. La vicenda è stata raccontata per decenni come l’esempio perfetto di un limite oltrepassato. Nel 2005 tre ricercatori hanno ripreso i dati, e hanno mostrato che la fame da sola non basta a spiegare una caduta così rapida: l’inverno fra il 1963 e il 1964 era stato fra i più nevosi e ventosi mai registrati in quel mare. Il pascolo esaurito rese le renne incapaci di superarlo, e l’inverno fece il resto. Senza la fame ne sarebbero morte poche, e senza l’inverno la diminuzione sarebbe durata anni.

In molti insetti e in molte piante annuali il ritardo è inevitabile, perché una generazione muore prima che la seguente si schiuda. Il numero di quest’anno dipende da quello dell’anno passato, e la correzione arriva sempre con un anno di ritardo. Nel 1974 Robert May, un fisico australiano passato all’ecologia, studiò che cosa ne segue.

```figura nome=diramazioni
I valori fra i quali si muove una popolazione con una generazione all’anno, dopo che è trascorso molto tempo. La regola usata è quella proposta da William Ricker per i salmoni.
```

Una regola di una riga produce equilibrio, alternanza o disordine secondo un solo numero, la rapidità con cui gli animali si moltiplicano. Fino ad allora, davanti a un conteggio irregolare, l’ecologo cercava la causa nel tempo atmosferico. Da allora deve considerare anche la possibilità che l’irregolarità provenga dalla popolazione stessa.

```laboratorio nome=insula
Nel laboratorio si introducono le capre su un’isola coperta d’erba, si attende che il branco si fermi, poi si cerca il prelievo più alto che esso sopporta. L’esperimento sulle renne di San Matteo guida i passaggi.
```

## La soglia di Allee {#berte}

Sulla quarta delle Nereidi nidificavano le berte. Laurus propose di raccoglierne le uova, e di lasciare in pace le capre. Silene, la dottoressa, gli mostrò il registro della quinta. Vi si contavano novanta coppie quando Cyperus aveva cominciato a scrivere, sessanta qualche anno dopo, poi venti, poi nessuna. Nessuno le aveva toccate.

In tutti i casi precedenti un animale in meno rendeva la vita più facile agli altri. Lo zoologo Warder Clyde Allee dedicò la propria carriera al caso opposto. Negli anni Trenta mostrò che i pesci rossi, messi in un’acqua avvelenata con argento colloidale, sopravvivono più a lungo in gruppo che da soli, perché il muco di tutti fissa una parte maggiore del veleno. Un branco si difende meglio di un individuo, un fiore isolato riceve poco polline, e due animali soli in una foresta possono non incontrarsi mai. Sotto un certo numero ogni perdita rende più probabile la successiva. Gli ecologi ne parlano come dell’*effetto Allee*, e per un cibernetico è una retroazione positiva.

```figura nome=colonia
Le coppie guadagnate o perdute in un anno da una colonia di berte. Dove la linea è sopra l’asse la colonia aumenta, dove è sotto diminuisce.
```

```banco nome=berte titolo="Una colonia e i suoi gabbiani" vista=phase
// Berte che nidificano su un isolotto, e gabbiani che ne prendono i pulcini.

// Quante coppie vi sono all’inizio.
param "coppie all’inizio" n = 100 in 10..1000;
// Quanti pulcini possono prendere i gabbiani, quando i nidi abbondano.
param "appetito dei gabbiani" g = 30 in 0..70;
// Le coppie della colonia.
state N = n;
// La crescita con mille posti per i nidi, meno il prelievo dei gabbiani, che presto sono sazi.
N' = 0.2 * N * (1 - N / 1000) - g * N / (N + 50);
// Sessant’anni.
run 60;
// La variazione all’inizio: negativa sotto la soglia.
show "variazione nel primo anno" 0.2 * n * (1 - n / 1000) - g * n / (n + 50);
// Le coppie alla fine.
show "coppie" N;
```

I gabbiani dell’isolotto sono sempre gli stessi, e mangiano finché sono sazi. Divisa fra ottocento nidi la loro fame passa quasi inosservata, divisa fra cento li svuota. Con 125 coppie la colonia si salva e si avvicina a 829. Con 115 scompare in trentacinque anni. Aumentando i gabbiani la soglia sale e l’equilibrio scende. A 55 i due punti stanno per incontrarsi, e appena oltre non resta alcun numero di coppie che possa durare. Il capitolo 17 ritroverà lo stesso disegno in un fondale marino e nel clima.

Una sola colonia di colombi migratori, nel 1871, ne conteneva secondo le stime 136 milioni. Era nel Wisconsin. Il commercio li sterminò a centinaia di milioni. Verso il 1890 ne restavano alcune migliaia, un numero che per molte specie sarebbe abbondante, e la caccia non rendeva più. Continuarono a diminuire. L’ultimo morì nello zoo di Cincinnati il 1 settembre 1914. È il caso più citato, e molti ornitologi ritengono che i superstiti fossero troppo pochi per nidificare, perché la specie si difendeva dai predatori saziandoli; altri osservano che i cacciatori avevano distrutto quasi tutte le nidiate degli ultimi vent’anni, e che i colombi si estinsero per vecchiaia. La prova che deciderebbe fra le due spiegazioni non si può più fare.

## L’estinzione per caso {#caso}

Un branco di venti capre è fatto di venti capre. In un anno possono nascere soltanto maschi, e in un altro una frana può cadere sul gruppo che dormiva. Le curve disegnate finora trattano gli animali come un liquido.

Il tetraone della brughiera, un uccello della costa orientale degli Stati Uniti, era un tempo così comune che i domestici, si racconta, chiedevano di non riceverne a pranzo più di qualche volta alla settimana. Alla fine dell’Ottocento sopravviveva sulla sola isola di Martha’s Vineyard. Nel 1908, quando erano cinquanta, si creò una riserva, e la caccia fu vietata.

```figura nome=tetraoni
I tetraoni di Martha’s Vineyard. Ogni tacca della scala vale dieci volte la precedente.
```

Una popolazione di duemila animali, protetta e in aumento, scomparve in sedici anni per una serie di eventi che presi uno alla volta non avrebbero avuto grande importanza: un incendio, un inverno, alcuni rapaci di passaggio, una malattia dei polli, un numero sfavorevole di maschi. Ciascuno arrivò quando il precedente aveva ridotto il numero degli uccelli. Quanto più il numero era ridotto, tanto più contava l’evento seguente.

```banco nome=branchi titolo="Cento isolotti, un secolo" vista=flocks
// Cento branchi uguali su cento isolotti lontani, seguiti per un secolo contando i nati uno per uno.

// Le capre per le quali c’è erba su ciascun isolotto, e quelle che vi si trovano all’inizio.
param "posto su ciascun isolotto" K = 20 in 5..100;
// Quanto le annate buone e cattive differiscono fra loro.
param "irregolarità delle annate" s = 0.3 in 0..1;
// I cento branchi.
let F = flocks(100, K, 0.4, K, s);
// La quota di quelli scomparsi.
show "branchi scomparsi" vanished(F);
// Quante capre contano in media gli altri.
show "capre nei branchi rimasti" heads(F);
```

In media ciascun branco disporrebbe delle risorse per durare indefinitamente. Con quaranta posti ne scompaiono in un secolo uno o due su cento, con venti uno su cinque, con dieci tre su quattro. La differenza è dovuta al caso, e il caso pesa quanto più gli animali sono pochi. Se le annate fossero tutte uguali, dei branchi di venti ne scomparirebbero due su cento, e con annate molto irregolari tre su quattro. Un valore medio, per quanto accurato, non contiene questa informazione. Laurus, letto il risultato, cancellò dalla lista i sette isolotti che ospitavano meno di quaranta capre.

## Una popolazione di popolazioni {#arcipelago}

Le farfalle delle Nereidi vivevano su circa due terzi degli isolotti, in colonie di poche decine. Cyperus possedeva gli elenchi di molti anni. Il numero degli isolotti abitati cambiava poco, e i nomi cambiavano sempre. Se ciascun branco piccolo è destinato a scomparire, una specie che viva soltanto in branchi piccoli dovrebbe scomparire anch’essa. Le farfalle dimostravano il contrario.

```figura nome=farfalle
Dodici delle Nereidi. In verde chiaro gli isolotti dove vivono le farfalle, in rosso quelli coperti dalla cenere.
```

Nel 1969 Richard Levins, che si occupava di insetti nocivi ai raccolti, propose di contare i campi invece degli insetti. Un campo può essere infestato oppure libero. Quello infestato si libera a un certo ritmo, perché la colonia muore; quello libero viene raggiunto tanto più spesso quanti più sono i campi infestati dai quali gli insetti possono arrivare. L’equazione è ancora quella di Verhulst, con le colonie al posto degli animali, ed è identica a quella del contagio. Levins chiamò *metapopolazione* l’insieme dei campi. Una specie può durare per secoli senza che alcuna delle sue colonie sia durata più di qualche anno.

```banco nome=arcipelago titolo="La dinamica di un arcipelago" vista=archipelago
// Le farfalle delle Nereidi: isolotti raggiunti, isolotti svuotati, isolotti perduti.

// Quanto spesso un isolotto vuoto verrebbe raggiunto in un anno, se tutti gli altri fossero abitati.
param "ritmo degli arrivi" c = 0.3 in 0..1;
// Quanto spesso la colonia di un isolotto scompare in un anno.
param "ritmo delle scomparse" e = 0.1 in 0..0.5;
// La parte degli isolotti nei quali nessuno può più vivere.
param "isolotti perduti" w = 0 in 0..0.9;
// Due secoli dell’arcipelago.
let I = islets(50, c, e, w);
// La quota di isolotti abitati negli ultimi cinquant’anni.
show "isolotti abitati" peopled(I);
```

Con i valori del banco gli isolotti abitati sono in media due su tre. Perdendone tre su dieci la quota scende a un terzo. Perdendone la metà rimangono venticinque isolotti in perfetto stato, e nel giro di due secoli l’arcipelago si svuota del tutto in circa quattro casi su dieci. Ciascuno dei venticinque è rimasto com’era. È diminuito il numero di quelli dai quali poteva arrivare qualcuno.

```figura nome=perduti
La quota di isolotti abitati secondo quella degli isolotti perduti. I cerchi sono medie di sei arcipelaghi di cento isolotti.
```

```calcolo titolo="La soglia di sopravvivenza"
Una famiglia di farfalle dura in media dieci anni su un isolotto, e ogni anno compie 0,3 tentativi di fondarne un’altra. In tutta la propria vita ne compie tre. Perché il numero delle famiglie si mantenga uno dei tre deve riuscire, e un tentativo riesce soltanto se giunge su un isolotto vuoto. Dunque, all’equilibrio, un isolotto su tre deve essere vuoto. Di cento se ne contano 67 abitati e 33 vuoti.

Qualcuno propone di destinare ad altro i trentatré vuoti, nei quali non si vede alcuna farfalla. Gli abitati resterebbero intatti. Nessuno dei tentativi, però, riuscirebbe più, finché la scomparsa di una famiglia dopo l’altra non avesse liberato di nuovo trentatré isolotti. Ne rimarrebbero abitati 34. Togliendo ciò che era vuoto si è dimezzato ciò che era pieno.

Sia $p$ la quota di isolotti abitati e $w$ quella dei perduti. I vuoti che si possono raggiungere sono $1 - w - p$, e

$$p' = c \, p \, (1 - w - p) - e \, p$$

L’equilibrio è $p^* = 1 - w - e/c$. I vuoti sono $e / c$, qualunque sia il numero dei perduti. La specie dura finché $1 - w > e/c$, cioè finché gli isolotti rimasti sono più di quanti erano vuoti quando nessuno era ancora stato perduto. Con $c = 0{,}3$ ed $e = 0{,}1$ ne occorre più di un terzo.

La regola si può applicare senza conoscere $c$ ed $e$, perché basta contare gli isolotti vuoti. I posti adatti e disabitati sembrano superflui. Il loro numero misura il minimo necessario alla specie.
```

Una farfalla arancione vive nelle isole Åland, fra la Svezia e la Finlandia, ed è il caso studiato meglio. Ilkka Hanski e i suoi allievi hanno visitato dal 1991 circa quattromila prati asciutti: in un anno la farfalla ne occupa da seicento a ottocento, ne abbandona un centinaio e ne raggiunge altrettanti. Nel 1988 Russell Lande applicò un modello simile alla civetta maculata delle foreste occidentali degli Stati Uniti, e calcolò che la specie si sarebbe estinta se la foresta antica fosse scesa sotto un quinto del territorio.

Conviene notare chi si serve dell’equazione. Chi difende una rete di macchine vuole che la quota $p$ si annulli, e protegge le macchine perché siano perdute per la scheda. Chi difende una farfalla vuole il contrario, e deve evitare che le siano tolti i prati. Il calcolo è lo stesso, e Levins lo aveva concepito per sterminare insetti.

## Una strada, un branco, un pianeta {#paragone}

Nell’ottobre del 1986, fra l’università e il laboratorio nazionale di Berkeley, distanti meno di quattrocento metri, la trasmissione scese all’improvviso da 32.000 bit al secondo a 40. Anche una rete di calcolatori ha una capacità portante. Ogni programma che trasmette aumenta a poco a poco la quantità di dati che spedisce, e tutti insieme riempiono il cavo; i messaggi che non arrivavano venivano spediti di nuovo, e le copie occupavano il cavo quanto gli originali. Il volume delle trasmissioni aumentava al diminuire di quelle riuscite. Van Jacobson corresse i programmi in modo che ciascuno riducesse della metà la propria velocità a ogni messaggio perduto e la riaumentasse lentamente in seguito. Da allora milioni di macchine si dividono i cavi del mondo senza che alcuna conosca le altre, e senza che esista un’autorità incaricata di assegnare le parti.

| Aspetto | Un branco | Una rete di calcolatori | Gli abitanti di un pianeta |
| --- | --- | --- | --- |
| Grandezza che cresce | Gli animali | I dati in viaggio | Tutta la materia vivente |
| Risorsa limitante | L’erba | La portata del cavo | La luce, l’acqua, gli elementi scarsi |
| Segnale dell’eccesso | La fame | La perdita di un messaggio | La scarsità del nutrimento |
| Origine delle oscillazioni | L’erba che ricresce lentamente | Le code, che nascondono il ritardo | Le sostanze che tornano in circolo dopo secoli |
| Retroazione positiva | Sotto la soglia di Allee | Nella ripetizione dei messaggi perduti | Da stabilire caso per caso |
| Origine della regola | La selezione naturale | Un progetto | Nessuna scelta |

La differenza più importante riguarda il segnale. Nella rete la perdita di un messaggio è stata interpretata come un avviso da qualcuno che voleva condividere il cavo. Nel branco la fame non avvisa di nulla, e agisce uccidendo. Il numero delle capre si mantiene grazie a quelle che non sopravvivono, e una regolazione può essere eccellente per il branco e pessima per ciascuna delle capre.

Un secondo limite riguarda $K$. Un ingegnere conosce la portata del cavo, e può leggerla su un’etichetta. La capacità di un isolotto si ricava soltanto dalle capre che vi hanno vissuto, e cambia con le piogge, con le altre specie e con le capre stesse. Pearl e Reed scambiarono un valore ricavato dal passato per una proprietà del luogo.

## Dall’isola alla Terra {#terra}

```figura nome=isola_11
L’undicesimo anello dell’isola, le Nereidi, e ciò che vi corrisponde sulla Terra.
```

La crescita di ogni specie finisce contro un limite, e da questo fatto elementare comincia la teoria di Gaia. Una popolazione che potesse crescere senza fine non avrebbe rapporto con l’ambiente. Quella che si arresta ha esaurito una risorsa, oppure ha saturato l’ambiente dei propri scarti. I viventi sono dunque sempre, e di necessità, tanto numerosi da modificare il luogo in cui vivono. Resta da stabilire che cosa faccia la modificazione a chi l’ha prodotta, e i capitoli dal 14 al 17 lo esaminano per l’aria, la temperatura e le rocce.

Hutchinson aveva portato il ragionamento fino al pianeta. Nella stessa relazione del 1946 descrisse il mare come un enorme ammortizzatore dell’anidride carbonica, e la fotosintesi come un secondo anello che lavora accanto al primo. Alcuni sostenevano che il carbone bruciato dalle fabbriche si stesse accumulando nell’aria; egli concluse che i meccanismi di regolazione del ciclo del carbonio erano in grado di farvi fronte. Allora l’anidride carbonica era circa 310 parti per milione, e nel 2024 aveva superato 420. Gli anelli che Hutchinson descriveva esistono, e hanno assorbito circa la metà di ciò che è stato emesso. L’altra metà è rimasta nell’aria, perché le rocce e il mare profondo rispondono in secoli e in millenni a un disturbo che dura da decenni.

L’errore contiene quasi tutto il capitolo. Trovare una retroazione negativa non dispensa dal domandarsi con quale ritardo agisca, entro quali limiti, e che cosa accada sotto la soglia. Un pianeta provvisto di regolatori può comportarsi per qualche secolo come se ne fosse privo.

## Tre righe per il cuoco {#decisione}

La sera Cyperus consegnò a Laurus un foglio con tre righe. Da Galatea si poteva prendere una capra su cinque di quelle presenti, contandole ogni volta. Dagli isolotti con meno di quaranta capre non se ne prendeva nessuna. Le uova delle berte restavano dove si trovavano.

Laurus disse che era il foglio più complicato che avesse mai ricevuto per un piatto di carne, e domandò perché non bastasse un numero. Ilex rispose che un numero sarebbe stato giusto nell’anno in cui veniva scritto.

Prima di riporre il registro Cyperus voltò ancora una pagina. Sulla seconda isola, Dione, c’era erba per altrettante capre, e la stessa mano ne aveva lasciate dieci nello stesso anno. Per dodici anni i conti delle due isole erano stati uguali, 10, 45, 154, 303. Su Dione erano seguiti 321, 231, 63 e 27. L’erba di Dione, secondo Alnus, era bellissima. Silene chiese che cos’altro vi fosse sull’isola. Accanto al dodicesimo anno, con un inchiostro diverso, qualcuno aveva annotato l’arrivo di due cani.

## Esercizi {#esercizi}

### Esercizio: Un margine per l’inverno {#margine}

Su un isolotto c’è posto per 250 capre, che crescono al ritmo $r = 0{,}48$ quando sono poche. Si calcoli il massimo prelievo fisso annuo. Si calcoli poi la quota che permette al branco di sopravvivere a un inverno che ne uccida un terzo.

```suggerimento
Il massimo è $r K / 4$. I due equilibri con una quota $q$ sono $\frac{K}{2}(1 \pm s)$, dove $s = \sqrt{1 - q / q_{\max}}$.
```

```suggerimento
Dopo l’inverno rimangono i due terzi dell’equilibrio maggiore, e devono essere almeno quanto il minore.
```

```risposta
Il massimo è $0{,}48 \cdot 250 / 4 = 30$ capre l’anno. Dopo l’inverno restano $\frac{2}{3} \cdot \frac{K}{2}(1 + s)$ capre, e la condizione $\frac{2}{3}(1 + s) \geq 1 - s$ dà $s \geq 1/5$. Ne segue $1 - q / 30 \geq 1/25$, cioè $q \leq 28{,}8$. Si può verificare il caso limite: il branco si mantiene a 150, l’inverno ne lascia 100, e 100 è esattamente la soglia.

Contro un inverno che uccide un terzo del branco basta un margine del 4%, contro uno che ne uccide la metà ne occorre uno dell’11%. La perdita è una volta e mezza la precedente, il margine quasi il triplo.

Il calcolo suppone che il branco si trovi all’equilibrio quando l’inverno arriva. Due inverni consecutivi richiedono un margine molto maggiore, perché il secondo trova un branco che non si è ancora ripreso.
```

### Esercizio: La perdita tollerabile {#bastano}

Una farfalla abita in media 45 isolotti su 60. Si determini, secondo il modello di Levins, la perdita massima compatibile con la sopravvivenza della specie nell’arcipelago. Si calcoli poi il numero degli isolotti abitati dopo la perdita di 30.

```suggerimento
La quota di isolotti vuoti, quando nessuno è perduto, vale $e / c$.
```

```risposta
I vuoti sono 15 su 60, e quindi $e / c = 1/4$. Ogni famiglia compie in media quattro tentativi, e uno soltanto deve riuscire. La specie dura finché la quota degli isolotti rimasti supera $1/4$, cioè finché ne restano più di 15. Se ne possono perdere al massimo 44.

Con 30 perduti si ha $p^* = 1 - 1/2 - 1/4 = 1/4$, e ne rimangono abitati 15. La perdita di metà dell’arcipelago ha ridotto a un terzo gli isolotti abitati. I vuoti che si potrebbero abitare sono ancora 15, come prima della perdita, e tutto il danno è ricaduto sugli altri.

Il modello tratta quote e medie, e trascura il caso. Con pochi isolotti la scomparsa arriva prima di quanto esso preveda.
```

### Esercizio: Una quota condizionata {#fermarsi}

Il programma descrive il branco di Galatea con una quota fissa di 36 capre l’anno e un inverno duro nel decimo anno. Lo si modifichi in modo che il prelievo si interrompa quando le capre sono duecento o meno. Il resto deve rimanere invariato.

```inizio
// Una quota fissa, qualunque cosa accada.

// Il branco al proprio equilibrio.
state A = 263;
// L’inverno duro, che uccide la metà delle capre.
let g = 2 * log(0.5) * (t >= 10) * (t < 10.5);
// Questa riga va corretta: la quota viene presa finché rimane una capra.
A' = 0.4 * A * (1 - A / 400) - 36 * (A > 1) + g * A;
// Sessant’anni.
run 60;
// Le capre alla fine.
show "capre" A;
```

```soluzione confronta=andamento
// Una quota che si interrompe quando le capre sono poche.

// Il branco al proprio equilibrio.
state A = 263;
// L’inverno duro, che uccide la metà delle capre.
let g = 2 * log(0.5) * (t >= 10) * (t < 10.5);
// La quota viene presa soltanto se le capre sono più di duecento.
A' = 0.4 * A * (1 - A / 400) - 36 * (A > 200) + g * A;
// Sessant’anni.
run 60;
// Le capre alla fine.
show "capre" A;
```

```suggerimento
Un confronto vale uno quando è vero e zero quando è falso. Nella riga ve n’è già uno.
```

```sbagliata
state A = 263;
let g = 2 * log(0.5) * (t >= 10) * (t < 10.5);
A' = 0.4 * A * (1 - A / 400) - 30 * (A > 1) + g * A;
run 60;
show "capre" A;
```

### Esercizio: Lo smorzamento delle oscillazioni {#calmare}

Con cinque anni di ritardo il branco del programma oscilla fra poche decine di capre e più di mille. Si aggiunga un prelievo del 15% delle capre presenti, preso ogni anno, e si osservi che cosa accade alle oscillazioni.

```inizio
// Un branco che risponde all’erba di cinque anni prima.

// Un branco ancora piccolo.
state N = 40;
// Questa riga va completata: manca il prelievo.
N' = 0.4 * N * (1 - past(N, 5) / 400);
// Più di un secolo.
run 120;
// Le capre alla fine.
show "capre" N;
```

```soluzione confronta=andamento
// Un branco che risponde all’erba di cinque anni prima, e un prelievo che ne calma le oscillazioni.

// Un branco ancora piccolo.
state N = 40;
// Il prelievo è una parte delle capre di oggi, e agisce senza ritardo.
N' = 0.4 * N * (1 - past(N, 5) / 400) - 0.15 * N;
// Più di un secolo.
run 120;
// Le capre alla fine.
show "capre" N;
```

```suggerimento
Il prelievo dipende dalle capre presenti, e non da quelle di cinque anni prima. Ai fini del calcolo il ritmo $r$ diventa $0{,}4 - 0{,}15$, e il prodotto con il ritardo scende da 2 a 1,25.
```

```sbagliata
state N = 40;
N' = 0.4 * N * (1 - past(N, 5) / 400) - 0.15 * past(N, 5);
run 120;
show "capre" N;
```

## Per approfondire {#letture}

- H. von Foerster, P. M. Mora, L. W. Amiot, *Doomsday: Friday, 13 November, A.D. 2026*, «Science» 132 (1960), pp. 1291-1295.
- United Nations, Department of Economic and Social Affairs, Population Division, *World Population Prospects 2024*. I dati dal 1950 e le previsioni.
- P.-F. Verhulst, *Notice sur la loi que la population suit dans son accroissement*, «Correspondance mathématique et physique» 10 (1838), pp. 113-121.
- R. Pearl, L. J. Reed, *On the Rate of Growth of the Population of the United States since 1790 and Its Mathematical Representation*, «Proceedings of the National Academy of Sciences» 6 (1920), pp. 275-288. La curva della figura.
- G. E. Hutchinson, *Circular Causal Systems in Ecology*, «Annals of the New York Academy of Sciences» 50 (1948), pp. 221-246. Le cause circolari, il ritardo e l’anidride carbonica.
- P. Arcese, J. N. M. Smith, *Effects of Population Density and Supplemental Food on Reproduction in Song Sparrows*, «Journal of Animal Ecology» 57 (1988), pp. 119-136.
- R. A. Myers, N. G. Cadigan, *Was an Increase in Natural Mortality Responsible for the Collapse of Northern Cod?*, NAFO Scientific Council Research Document 94/52, 1994. Le stime dei riproduttori dal 1962 al 1992.
- A. J. Nicholson, *An Outline of the Dynamics of Animal Populations*, «Australian Journal of Zoology» 2 (1954), pp. 9-65. Le mosche nella gabbia.
- D. R. Klein, *The Introduction, Increase, and Crash of Reindeer on St. Matthew Island*, «Journal of Wildlife Management» 32 (1968), pp. 350-367.
- F. L. Miller, S. J. Barry, W. A. Calvert, *St. Matthew Island Reindeer Crash Revisited*, «Rangifer» 25 (2005), pp. 185-197.
- R. M. May, *Biological Populations with Nonoverlapping Generations: Stable Points, Stable Cycles, and Chaos*, «Science» 186 (1974), pp. 645-647.
- W. E. Ricker, *Stock and Recruitment*, «Journal of the Fisheries Research Board of Canada» 11 (1954), pp. 559-623.
- W. C. Allee, E. S. Bowen, *Studies in Animal Aggregations: Mass Protection against Colloidal Silver among Goldfishes*, «Journal of Experimental Zoology» 61 (1932), pp. 185-207.
- D. E. Blockstein, H. B. Tordoff, *Gone Forever: A Contemporary Look at the Extinction of the Passenger Pigeon*, «American Birds» 39 (1985), pp. 845-851. Le nidiate distrutte.
- E. H. Bucher, *The Causes of Extinction of the Passenger Pigeon*, «Current Ornithology» 9 (1992), pp. 1-36.
- R. Levins, *Some Demographic and Genetic Consequences of Environmental Heterogeneity for Biological Control*, «Bulletin of the Entomological Society of America» 15 (1969), pp. 237-240.
- R. Lande, *Demographic Models of the Northern Spotted Owl (Strix occidentalis caurina)*, «Oecologia» 75 (1988), pp. 601-607.
- S. P. Ojanen, M. Nieminen, E. Meyke, J. Pöyry, I. Hanski, *Long-Term Metapopulation Study of the Glanville Fritillary Butterfly (Melitaea cinxia)*, «Ecology and Evolution» 3 (2013), pp. 3713-3737.
- V. Jacobson, *Congestion Avoidance and Control*, Proceedings of SIGCOMM ’88, pp. 314-329. Il crollo del 1986 e la correzione dei programmi.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, capitoli 9 e 10. La crescita delle popolazioni, l’estinzione per caso, le metapopolazioni.
