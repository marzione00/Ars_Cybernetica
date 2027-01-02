---
sottotitolo: Cronache di Themis · Il bosco sulla lava
apertura: Tre colate di lava scendevano fino al margine dei pascoli, una accanto all’altra: sulla più recente dei licheni, sulla seconda delle felci, sulla più antica un bosco. Il provveditore Ilex domandò chi avesse piantato gli alberi. Lo scrivano Cyperus aveva con sé i registri dell’isola, e rispose che non risultava nessuno.
copertina: lava
---

## La recolonizzazione di Krakatoa {#krakatoa}

Il primo animale a tornare, per quanto se ne sappia, fu un ragno. Lo scoprì nel maggio del 1884 il viaggiatore Edmond Cotteau, dopo avere cercato a lungo su ciò che rimaneva di Krakatoa: piccolissimo, intento a tessere la tela. Il 27 agosto 1883 due terzi di quell’isola vulcanica nello stretto fra Giava e Sumatra erano sprofondati in mare, e il resto era stato coperto da decine di metri di cenere rovente. In ottobre vi era sbarcato il geologo Rogier Verbeek, e non aveva trovato alcun essere vivente. Ora la tela era tesa. Nulla di ciò che Cotteau aveva visto poteva cadervi.

Nel giugno del 1886 vi giunse Melchior Treub, direttore dell’orto botanico di Buitenzorg. Una pellicola scivolosa di microbi verdi e azzurri copriva la cenere; sopra la pellicola crescevano undici specie di felci, e sulle spiagge alcune piante con fiori, nate da semi che il mare aveva portato. Treub vide in quegli strati un ordine, e lo lesse dal basso. I microbi avevano reso abitabile la cenere per le felci, e le felci l’avrebbero resa abitabile per le altre piante.

```figura nome=krakatoa
Ciò che rimase di Krakatoa, in quattro visite. La linea rossa segue la costa della parte crollata.
```

Undici anni dopo quella visita l’interno era una prateria di erbe alte, e verso il 1930 un bosco. Rimaneva un sospetto, del quale si discusse a lungo: che l’eruzione non avesse estinto ogni forma di vita. Il botanico Cornelis Backer sostenne nel 1929 che nessuno aveva cercato a sufficienza, e che sotto la cenere poteva essere sopravvissuto qualche seme o qualche radice. L’obiezione è fondata. Le domande che l’isola poneva le sopravvivono, e sono tre: in quale ordine le specie compaiano, a quale numero si fermino, se da un inizio diverso possa nascere una comunità diversa.

## Le colate del Tifone {#colata}

Il meccanico Alnus portava una vanga. Era il mattino dopo la lettura dell’elenco, e con lui salivano alle colate la dottoressa Silene, Ilex e Cyperus. Secondo i registri la lava era scesa dal Tifone trenta, novanta e duecento anni prima, sempre dallo stesso fianco. Sulla prima colata la vanga raschiò la roccia, sotto una crosta di licheni e una polvere spessa quattro millimetri. Sulla seconda affondò di tre centimetri, fra felci che arrivavano al ginocchio. Nel bosco affondò di dodici.

```figura nome=colate
La copertura di una colata di Themis secondo la sua età, calcolata con le regole del banco seguente. Le linee tratteggiate indicano le tre colate visitate.
```

Nessuno di loro avrebbe potuto osservare per duecento anni la stessa roccia. Le tre colate offrivano in cambio tre momenti di una sola storia, purché quella di trent’anni fosse destinata a diventare come quella di novanta. Così Henry Cowles, nel 1899, aveva letto le dune del lago Michigan, tanto più antiche quanto più lontane dalla riva: camminava verso l’interno, e risaliva i secoli. Una serie di luoghi di età diversa si chiama *cronosequenza*, e la successione delle specie in un luogo nato senza vita si chiama *successione primaria*. Le regole che Cyperus scrisse quella sera contengono l’ipotesi di Treub: ogni pianta forma terreno, e ciascuna specie ne richiede una quantità diversa.

```banco nome=colata titolo="Una colata nei secoli" vista=time
// Licheni, felci e alberi su una colata di lava, e il terreno che vi si forma.

// Il terreno che le piante formano in un anno, rispetto a quello di Themis.
param "terreno formato" k = 1 in 0..2;
// La superficie occupata dagli alberi all’inizio, un millesimo.
param "alberi all’inizio" a = 0.001 in 0.001..0.05;
// La quota coperta dai licheni.
state L = 0.001;
// Quella coperta dalle felci.
state F = 0.001;
// Quella coperta dagli alberi.
state A = a;
// Lo spessore del terreno, in decimetri.
state S = 0;
// I licheni si estendono sulla roccia libera, e le felci tolgono loro la luce.
L' = 0.3 * L * (1 - L - F - A) - 0.3 * L * F;
// Alle felci bastano due centimetri di terreno per crescere a metà della rapidità massima.
F' = 0.4 * F * S / (S + 0.2) * (1 - F - A) - 0.02 * F - 0.1 * F * A;
// Agli alberi ne occorrono cinque.
A' = 0.2 * A * S / (S + 0.5) * (1 - A) - 0.01 * A;
// Ogni pianta forma terreno, e la pioggia ne porta via una parte.
S' = k * (0.005 * L + 0.01 * F + 0.015 * A) - 0.005 * S;
// L’età della colata più antica.
run 200;
// La superficie coperta dagli alberi.
show "alberi" A;
// Il terreno, in decimetri.
show "terreno" S;
```

Per ottant’anni prevalgono i licheni, per altri sessanta le felci. Gli alberi coprono metà della colata dopo 145 anni, e il 93% dopo duecento; se il terreno si formasse con metà della rapidità ne coprirebbero il 66%, e se non si formasse affatto i licheni resterebbero i soli abitanti della roccia. Si può forzare l’inizio, portandovi cinquanta volte più alberi. Il bosco viene anticipato di mezzo secolo, e i licheni arrivano comunque per primi, perché ciascuna specie crea la condizione della quale ha bisogno la successiva. Sull’ordine il calendario degli arrivi non ha potere.

Un pendio letto come una storia può ingannare. A Glacier Bay, in Alaska, i ghiacciai si ritirano dalla fine del Settecento, e hanno scoperto terreni la cui età è conosciuta quasi anno per anno; vi si incontrano muschi, arbusti, poi ontani e infine abeti, e il luogo divenne l’esempio di ogni manuale. Nel 1995 Christopher Fastie contò gli anelli degli alberi più vecchi. Sui terreni scoperti per primi gli abeti erano arrivati quasi subito, senza attendere il lungo dominio degli ontani che si osserva su quelli recenti. Ogni tratto della valle aveva avuto una storia propria, che dipendeva in parte dalla distanza dai boschi che fornivano i semi.

## Facilitazione, tolleranza, inibizione {#meccanismi}

Frederic Clements vedeva nella successione la crescita di un organismo, che passa dall’infanzia alla maturità attraverso età prestabilite. Con Henry Gleason ne nacque una disputa sulla natura dell’insieme, e il capitolo 14 la racconterà a proposito della Terra. Il meccanismo, per mezzo secolo, fu quasi sempre supposto uguale a quello di Treub: ogni specie prepara il luogo per la seguente, e preparandolo si condanna a esserne sostituita.

Nel 1977 Joseph Connell e Ralph Slatyer tornarono a esaminare le prove, e le trovarono scarse. L’ordine osservato può nascere da tre rapporti diversi fra chi precede e chi segue.

```figura nome=meccanismi
I tre rapporti possibili fra una specie già presente e una che arriva dopo. Le curve sono calcolate con un modello semplice.
```

Nella *facilitazione* chi precede migliora le condizioni di chi segue. Nella *tolleranza* le lascia come sono, e le specie si susseguono soltanto perché alcune crescono presto e vivono poco, altre crescono lentamente e vivono a lungo. Nell’*inibizione* chi è arrivato per primo impedisce l’ingresso agli altri, e la successione avanza quando muore. A guardare l’ordine delle specie i tre casi sono identici. Per distinguerli occorre togliere la prima e osservare che cosa accade alla seconda.

A Glacier Bay l’esperimento fu compiuto da Terry Chapin e dai suoi collaboratori. Le radici dell’ontano ospitano microbi che prendono l’azoto dall’aria, e i giovani abeti trapiantati sotto gli ontani crebbero più rapidamente che sul terreno scoperto; ma i semi di abete sparsi nello stesso luogo germinarono con maggiore difficoltà che dove non cresceva nulla, e nel bosco adulto la concorrenza delle radici frenava i giovani. Facilitazione e inibizione agivano insieme, su età diverse della stessa pianta. Nel 1994 gli autori conclusero che nessun meccanismo bastava da solo. L’ordine dipendeva in larga misura dalla durata della vita, dalla statura e dai tempi di arrivo di ciascuna specie.

## La convergenza e lo scopo apparente {#horn}

Sotto le betulle grigie di un bosco di Princeton quarantasette giovani su cento erano sassofrassi, e nessuno era una betulla. Sotto i faggi ottanta erano faggi. Sono i risultati di un censimento insolito, compiuto in quegli anni su duecento ettari da Henry Horn, dell’università della stessa città, che sotto ciascun albero adulto contò i giovani, specie per specie. In una tabella di questo genere è già contenuto un futuro: se ogni albero, morendo, viene sostituito da uno a caso fra quelli che gli crescono sotto, i conteggi permettono di calcolare il bosco della generazione seguente, e da quello il successivo.

```figura nome=horn
Il bosco di Princeton secondo la tabella di Horn, generazione dopo generazione, da due inizi opposti. Per semplicità tutte le specie vivono altrettanto a lungo.
```

Un bosco nato da sole betulle e uno nato da soli faggi differiscono, dopo otto generazioni, per quattro alberi su cento. Horn confrontò la composizione finale con quella dell’angolo più antico del bosco, dove i faggi avevano due secoli e mezzo, e trovò un buon accordo. Ne trasse un’osservazione che conviene riferire con le sue parole. La convergenza, scrisse, è «una proprietà statistica più che biologica». Appartiene a ogni tabella nella quale da qualunque specie si possa giungere a qualunque altra in uno stesso numero di passaggi.

```banco nome=sostituzione titolo="Tre generazioni di piante e il vento" vista=time
// La colata più antica, divisa fra felci, arbusti e alberi.

// La quota di felci all’inizio: il resto sono alberi.
param "felci all’inizio" f = 1 in 0..1;
// La parte della superficie che il vento libera in un anno.
param "danni del vento" d = 0.005 in 0..0.05;
// Le felci.
state F = f;
// Gli arbusti.
state B = 0;
// Gli alberi.
state A = 1 - f;
// Le felci occupano ogni luogo liberato, e in media dopo venticinque anni cedono agli arbusti.
F' = d * (B + A) - 0.04 * F;
// Gli arbusti cedono agli alberi dopo cinquanta.
B' = 0.04 * F - 0.02 * B - d * B;
// Agli alberi soltanto il vento toglie il posto.
A' = 0.02 * B - d * A;
// Quattro secoli.
run 400;
// La quota delle felci.
show "felci" F;
// La quota degli arbusti.
show "arbusti" B;
// La quota degli alberi.
show "alberi" A;
```

Se il vento libera ogni anno cinque millesimi della superficie, la colata giunge a ospitare l’11% di felci, il 18% di arbusti e il 71% di alberi. Il cursore dell’inizio sposta il percorso e lascia immutato l’arrivo. Senza vento rimangono soltanto alberi. Con danni quattro volte più frequenti i tre gruppi si dividono la superficie in parti uguali. In una comunità matura le specie dei primi anni sopravvivono grazie a ciò che la danneggia, come le alghe del capitolo 12 sopravvivevano grazie alla stella marina.

```calcolo titolo="Un arrivo che non dipende dalla partenza"
Si osservino due colate, la prima coperta soltanto di felci, la seconda soltanto di alberi. Non potrebbero essere più diverse. Dopo cinquant’anni le felci occupano il 20% dell’una e il 10% dell’altra. Dopo cento anni ne occupano il 12% e l’11%. Chi arrivasse allora non saprebbe più dire quale delle due fosse stata un bosco. Ciascuna ha dimenticato il proprio inizio, senza che l’altra le abbia comunicato nulla.

Siano $F$, $B$ e $A$ le tre quote, con somma uno. Poiché $B + A = 1 - F$, le prime due equazioni diventano

$$F' = d - (a + d) \, F, \qquad B' = a F - (b + d) \, B$$

con $a = 0{,}04$ e $b = 0{,}02$. Il vento aggiunge ogni anno la stessa quantità di terreno libero, e ciò che si perde è proporzionale a quanto c’è. Dove le felci sono molte ne scompaiono più di quante ne compaiano, dove sono poche avviene l’inverso. L’equilibrio si legge direttamente,

$$F^* = \frac{d}{a + d}, \qquad B^* = \frac{a \, F^*}{b + d}, \qquad A^* = 1 - F^* - B^*$$

Si sottragga ora l’equazione di una colata da quella dell’altra. Il termine costante $d$, comune a entrambe, scompare. La differenza fra due storie ha soltanto perdite e nessun rifornimento, e si estingue con i ritmi $a + d$ e $b + d$. Con $d = 0{,}005$ il più lento è $0{,}025$ all’anno, e la differenza si dimezza ogni $\log 2 / 0{,}025 \approx 28$ anni.
```

Chi vedesse boschi nati da inizi diversi giungere tutti alla stessa composizione penserebbe a una meta. Ludwig von Bertalanffy chiamò *equifinalità* questa proprietà, e nel 1950 la indicò come il tratto che fa apparire i viventi guidati da uno scopo. La tabella di Horn la possiede, e in essa si cercherebbe invano una misura dello scarto, un valore di riferimento, un confronto. Il regolatore del capitolo 1 corregge un errore. Un bosco di questo genere dimentica il proprio inizio. L’effetto visibile è lo stesso, e per distinguere i due casi bisogna conoscere i legami.

## L’equilibrio delle specie su un’isola {#numero}

A Silene mancava una misura. Possedeva ormai un ordine, dai muschi agli alberi; ma una serra può ospitare soltanto un certo numero di specie, e per stimarlo la guida migliore era un’altra teoria nata sulle isole. Nel capitolo 1 un lago conserva il proprio livello senza alcun congegno, perché l’acqua ne esce tanto più velocemente quanto più è alta. Nel 1963 Robert MacArthur ed Edward Wilson proposero di guardare allo stesso modo il numero delle specie di un’isola: dal mare ne arrivano di nuove, sempre meno quanto più l’isola è popolata, mentre quelle presenti possono scomparire, e ne scompaiono di più quando sono molte.

```figura nome=isolotti
Le specie di un isolotto. Il numero si ferma dove quelle che arrivano pareggiano quelle che scompaiono. I valori sono quelli del modello.
```

Nel linguaggio del capitolo 11 il numero delle specie è *regolato*, perché ciò che lo modifica agisce con più forza quando è lontano dal proprio valore. L’elenco delle specie non lo è affatto.

```banco nome=isolotto titolo="Un’isola davanti alla costa" vista=roll
// Un’isola vuota, e una costa dalla quale possono arrivare sessanta specie.

// La probabilità che una specie assente arrivi entro l’anno: diminuisce con la distanza.
param "arrivi" i = 0.03 in 0.005..0.1;
// La probabilità che una specie presente scompaia entro l’anno: diminuisce con la superficie.
param "scomparse" e = 0.05 in 0.01..0.2;
// Cento anni dell’isola.
let N = settling(60, i, e);
// Il numero delle specie, in media negli ultimi cinquant’anni.
show "specie sull’isola" richness(N);
// La quota delle specie finali che cinquant’anni prima mancavano.
show "specie nuove in mezzo secolo" newcomers(N);
```

Ogni riga del disegno è una specie, e i tratti segnano gli anni in cui è presente. La curva sotto di esse sale per una trentina d’anni e poi oscilla intorno a 22, secondo la previsione, mentre le righe continuano ad accendersi e a spegnersi come se nulla fosse stato raggiunto. In trenta ripetizioni la media è di 22 specie, e il 63% di quelle presenti alla fine mancava cinquant’anni prima. Su un’isola più lontana, dove gli arrivi sono un terzo, le specie sono 10. Su una più piccola, dove le scomparse sono doppie, sono 14.

```calcolo titolo="Il numero e il ricambio"
Con venti specie sull’isola ne mancano quaranta, e ogni anno in media ne arrivano 1,2 e ne scompare una. Il numero aumenta. Con trenta ne arrivano 0,9 e ne scompaiono 1,5, e il numero diminuisce. Fra venti e trenta vi è un valore al quale arrivi e scomparse sono pari.

Sulla costa vi siano $P$ specie. Ciascuna, se manca, arriva con probabilità $i$ all’anno, e se è presente scompare con probabilità $e$. In media il numero $S$ varia ogni anno di $i (P - S) - e S$, e si ferma a

$$S^* = P \, \frac{i}{i + e}$$

Con $P = 60$, $i = 0{,}03$ ed $e = 0{,}05$ si ottiene $22{,}5$. All’equilibrio scompaiono ogni anno $e S^* \approx 1{,}1$ specie, e altrettante arrivano.

Si guardi ora una sola di esse, una felce o un ragno. Quando è sull’isola vi resta in media vent’anni, quando manca ne trascorre in media trentatré prima di ritornare. È dunque presente per tre ottavi del tempo, e tre ottavi di sessanta fanno 22,5. La felce non conosce alcun equilibrio, perché è presente oppure assente. L’equilibrio appartiene al numero, che nessuna delle sessanta specie potrebbe descrivere.

Uno scarto si riduce ogni anno della frazione $i + e$, e il tempo di ritorno è $1/(i + e) = 12{,}5$ anni. Le specie sono indipendenti, e il loro numero segue una distribuzione binomiale con varianza $P \, i e / (i + e)^2 \approx 14$, che corrisponde a oscillazioni di circa quattro specie.
```

Nelle lagune della Florida vi sono isolotti di mangrovie abbastanza piccoli da poter essere chiusi sotto un telone. Daniel Simberloff e Wilson vi contarono gli insetti e i ragni, poi li svuotarono con un insetticida e attesero. Dopo 250 giorni il numero delle specie era di nuovo vicino a quello di prima, tranne che sull’isolotto più lontano dalla costa. Le specie erano in buona parte altre.

Krakatoa diede una risposta meno netta. Gli uccelli terrestri erano 13 specie nel 1908, 31 intorno al 1920 e 30 verso il 1933, e MacArthur e Wilson vi riconobbero un equilibrio già raggiunto. Chi vi tornò mezzo secolo più tardi trovò che il numero aveva continuato a crescere, e che le scomparse erano circa dieci volte più rare di quanto la teoria richiedesse. L’isola stava ancora cambiando. Al posto della prateria era cresciuto un bosco, e insieme alla vegetazione si spostava il livello al quale il numero avrebbe dovuto fermarsi.

## La relazione fra specie e area {#area}

Un’isola più grande ospita più specie, perché le popolazioni vi sono più numerose e scompaiono più raramente, e perché contiene ambienti più vari. In molti arcipelaghi il numero cresce come una potenza dell’area, con un esponente vicino a tre decimi. Un’area dieci volte maggiore ospita allora il doppio delle specie.

```figura nome=area
Il numero di specie e l’area, con l’esponente per il quale dieci volte la superficie corrisponde al doppio delle specie. I numeri sono di esempio.
```

La relazione si può percorrere a ritroso, e diventa allora la storia dei boschi che le strade e i campi riducono a frammenti. Conservarne un decimo significa conservare circa metà delle specie. Le altre non scompaiono subito: il numero scende verso il nuovo livello con la lentezza del tempo di ritorno, e per decenni un frammento può ospitare specie già destinate a mancare.

Anche chi arriva può spostare il livello. Nel novembre del 1963 emerse dal mare, a sud dell’Islanda, l’isola di Surtsey, e da allora i ricercatori vi registrano ogni pianta.

```figura nome=surtsey
Le specie di piante di Surtsey secondo i rapporti dei ricercatori islandesi. Fino al 1984 sono contate quelle insediate stabilmente, poi quelle presenti nell’anno.
```

Per vent’anni la lava e la sabbia, prive di azoto, ospitarono una decina di specie. Poi vennero i gabbiani. Una colonia cominciò a nidificarvi nel 1985, e il guano porta sul terreno circa quaranta volte l’azoto che vi arriverebbe dall’aria; dentro la colonia le piante coprono il 90% del suolo, all’esterno il 7%. Una sola specie ha modificato l’isola per quasi tutte le altre, come aveva fatto la stella di Paine sullo scoglio. La storia ha un seguito, che la teoria permetteva di attendersi. Le onde hanno dimezzato Surtsey, i nidi favoriscono poche erbe rigogliose, e i ricercatori prevedono che vi rimarrà una prateria povera di specie, come sulle isole vicine.

## L’effetto di precedenza {#ordine}

Restava la terza domanda di Krakatoa. Una risposta era appesa a un molo della Carolina del Nord: alcune mattonelle di ceramica, che John Sutherland aveva lasciato nell’acqua agli animali che incrostano i pali e gli scafi, e delle quali riferì nel 1974.

```figura nome=mattonelle
Due mattonelle appese allo stesso molo in stagioni diverse. Ogni casella è un posto, e i cerchi in alto sono le larve dell’altra specie, che non trovano dove posarsi.
```

Quelle immerse in primavera furono coperte da un’ascidia, un animale a forma di sacco; quelle immerse a fine estate da un briozoo, che forma croste. Le larve di entrambi continuarono ad arrivare su tutte, e nessuna delle due comunità cedette all’altra. Chi era giunto per primo teneva il posto. Quando l’arrivo di una specie determina la sorte di quelle che arrivano dopo si parla di *effetto di precedenza*, e nel 2015 Tadashi Fukami ne ha distinto due vie: il primo arrivato può consumare ciò di cui il secondo ha bisogno, oppure modificare il luogo a proprio favore.

Il capitolo 12 ne conteneva già un esempio. Era il quarto esito della concorrenza, nel quale ciascuna specie danneggia l’altra più di quanto danneggi sé stessa e prevale la più numerosa all’inizio. Con molte specie gli esiti possibili si moltiplicano. Nel 1991 James Drake versò in recipienti uguali le stesse specie di alghe e di minuscoli animali, cambiando soltanto l’ordine, e ottenne comunità diverse.

```banco nome=precedenza titolo="Ventiquattro isole uguali" vista=roll
// Le stesse specie raggiungono ventiquattro isole uguali, ciascuna isola in un ordine diverso.

// Le specie della costa.
param "specie" n = 8 in 2..14;
// Il danno medio fra due specie, rispetto a quello che ciascuna fa a sé stessa.
param "concorrenza" c = 1 in 0.1..1.5;
// Ogni specie tenta di insediarsi tre volte.
let O = orders(n, c);
// Le comunità diverse che si trovano alla fine.
show "comunità finali" outcomes(O);
// Le specie di un’isola, in media.
show "specie per isola" company(O);
```

Quando la concorrenza è debole le ventiquattro isole diventano uguali. Con un danno medio di due decimi vi si trovano tutte e otto le specie, in qualunque ordine siano giunte. Quando il danno medio fra due specie è pari a quello che ciascuna fa a sé stessa si formano in media quattro comunità diverse, con due o tre specie per isola; nessuna di esse accetta più nuovi arrivi, e nessuna è migliore delle altre. A chi ne vedesse una soltanto nulla direbbe che le altre erano possibili.

Clements e Gleason avevano ragione entrambi, in parte, e la parte di ciascuno è assegnata dalla forza della concorrenza. Con legami deboli l’esito è scritto nelle condizioni del luogo. Con legami forti dipende dalla storia.

## Savana e foresta {#assetti}

Nelle regioni tropicali in cui cadono da uno a due metri e mezzo di pioggia all’anno la savana e la foresta si trovano a volte l’una accanto all’altra, e fra le due manca quasi sempre un passaggio graduale: le coperture intermedie sono rare. Due comunità che si escludono possono succedersi anche nello stesso luogo, e il passaggio dall’una all’altra può non essere reversibile. Nel 2011 Carla Staver, Sally Archibald e Simon Levin cercarono sulle immagini dei satelliti ciò che separa i due paesaggi. In quell’intervallo la pioggia e il suolo dell’uno e dell’altro sono indistinguibili. La differenza è nel fuoco.

L’erba della savana si secca e brucia, e le fiamme uccidono gli alberi giovani prima che facciano ombra. Dove gli alberi coprono più di quattro decimi del terreno l’erba diventa discontinua, e il fuoco non riesce ad attraversarla. Ciascuno dei due paesaggi mantiene la condizione dalla quale dipende.

```figura nome=savana
La copertura degli alberi mentre la pioggia aumenta e mentre diminuisce, secondo le regole del banco seguente.
```

```banco nome=incendi titolo="Il fuoco e l’ombra" vista=time
// Gli alberi di una regione tropicale, che il fuoco dell’erba può distruggere.

// La pioggia, in metri all’anno.
param "pioggia" R = 1.5 in 0.5..3;
// La quota di terreno coperta dagli alberi all’inizio.
param "alberi all’inizio" v = 0.2 in 0.05..0.95;
// Gli alberi.
state A = v;
// L’erba occupa il resto, e brucia quando è continua.
let E = (1 - A) ^ 6;
// La quota di anni con un incendio: un mezzo quando l’erba copre sei decimi.
let f = E / (E + 0.6 ^ 6);
// Gli alberi si estendono fino al limite della pioggia, ricevono semi, e perdono quelli bruciati.
A' = 0.1 * A * (1 - 0.4 / R - A) + 0.005 - 0.1 * A * f;
// Tre secoli.
run 300;
// La quota coperta dagli alberi alla fine.
show "alberi" A;
```

Con un metro e mezzo di pioggia un terreno coperto dagli alberi per il 20% rimane una savana, e si ferma al 16%. Uno coperto per metà diventa una foresta, e arriva al 79%. È la stessa isteresi del capitolo 8. Se la pioggia diminuisce la foresta resiste fino a un metro all’anno; una volta scomparsa, per riaverla ne occorrerebbero quasi tre. I valori delle equazioni sono stati scelti perché l’intervallo coincidesse con quello osservato, e la conferma del meccanismo può venire soltanto dalle osservazioni.

Nel 1983 Connell e Wayne Sousa chiesero prove più severe a chi parlava di assetti alternativi. Le due comunità devono trovarsi nello stesso ambiente, e ciascuna deve durare più della vita di chi la compone. Un bosco di alberi centenari che dopo ottant’anni non è ancora stato sostituito dimostra soltanto che gli alberi sono longevi. Molti casi celebri non superano l’esame. Per distinguere un assetto senza ritorno da un ritorno molto lento occorre spesso più tempo di quanto un ricercatore ne abbia.

```laboratorio nome=insula
Un’isola di roccia nuda, popolata da ciò che arriva dalla costa. Vi si ripetono le osservazioni di Krakatoa e di Surtsey, l’esperimento di Simberloff e Wilson e il passaggio fra savana e foresta.
```

## La varietà e la costanza dell’insieme {#varieta}

Nel 1987 e nel 1988 il Minnesota fu colpito dalla siccità più grave da mezzo secolo. In uno dei suoi prati David Tilman e John Downing seguivano da anni più di duecento riquadri, e dove le specie erano più numerose il raccolto diminuì meno e la ripresa fu più completa. Il capitolo 12 aveva lasciato in sospeso il disaccordo fra Elton, per il quale la varietà rende stabile una comunità, e May, che aveva ottenuto il risultato opposto. Una parte della soluzione era in quel prato.

Nel 1996 Tilman separò due grandezze che la discussione aveva confuso. Nei riquadri più ricchi variava meno il raccolto complessivo, mentre il numero di ciascuna specie vi variava altrettanto o di più.

```figura nome=portafoglio
Il raccolto di un prato con una, quattro e sedici specie. In ogni caso ciascuna specie varia allo stesso modo e per conto proprio.
```

```calcolo titolo="La varianza di una somma"
Una specie dà ogni anno 50 oppure 150, secondo l’esito di una moneta. In media dà 100, e non li dà mai: ogni annata se ne discosta della metà. Si semini accanto a essa una seconda specie, che segua una moneta propria. In un anno su due le monete discordano, il raccolto è 200, e coincide con la media. Nessuna delle due piante è diventata più regolare, né ha modo di sapere che cosa faccia l’altra. La regolarità è comparsa nel prato.

Un prato contenga $n$ specie, ciascuna con lo stesso raccolto medio e con deviazione $\sigma$. Se le annate di specie diverse sono indipendenti, la deviazione del raccolto complessivo, in rapporto alla media, è $\sigma / \sqrt{n}$. Con quattro specie si dimezza, con sedici si riduce a un quarto.

Le due specie seguano invece la medesima moneta. Insieme daranno 100 oppure 300, e il prato sarà incostante quanto una specie sola. Fra questi due estremi stanno i casi reali, nei quali una parte della sorte è propria di ciascuna e una parte è comune. Se fra due specie qualunque la correlazione è $\rho$ si ha

$$\sigma \sqrt{\frac{1}{n} + \left(1 - \frac{1}{n}\right) \rho}$$

e per $n$ grande la deviazione non scende sotto $\sigma \sqrt{\rho}$. La varietà protegge dai disturbi che colpiscono le specie in modo diverso, e non da quelli che le colpiscono tutte.
```

L’effetto è in parte aritmetico. Nel 1997 Michael Huston sollevò un’obiezione: in quel prato i riquadri poveri di specie erano quelli che avevano ricevuto più concime, e due cause erano mescolate. Un secondo esperimento, nel quale il numero delle specie era stato assegnato a caso a 168 riquadri seminati, confermò il risultato. L’insieme può dunque essere più costante delle proprie parti. Il teorema di May riguarda le singole popolazioni, l’esperimento di Tilman la loro somma, e i due risultati sono compatibili. Nel prato come sull’isola di MacArthur e Wilson ciò che si conserva è una somma, e i suoi addendi cambiano.

## Avvii e contese fra programmi {#paragone}

Ogni calcolatore ripete una successione quando viene acceso. Nella memoria permanente vi è un programma di poche istruzioni, sufficiente a cercare sul disco un programma più grande; questo ne carica un altro, che prepara la memoria e gli apparecchi per il sistema operativo; e il sistema, terminato l’avvio, libera lo spazio occupato dai predecessori. È una facilitazione perfetta. Ogni stadio esiste per il seguente, e l’ordine è stato stabilito da un progettista.

Fra i programmi ostili si trova l’inibizione. Nell’agosto del 2016 Mirai infettò in venti ore quasi 65.000 apparecchi collegati alla rete, fra i quali molte telecamere e molti registratori video, provando una breve lista di parole d’ordine di fabbrica. Appena entrato eliminava i programmi dello stesso genere che trovava già insediati, poi chiudeva i servizi attraverso i quali era passato. Il posto restava occupato. Mirai risiedeva soltanto nella memoria temporanea, e bastava riavviare l’apparecchio per cancellarlo; ma l’apparecchio vuoto apparteneva al primo programma che lo raggiungeva, e nei mesi seguenti decine di varianti si contesero le stesse macchine con lo stesso mezzo.

Anche le difese conservano la memoria di chi è arrivato per primo. Nel 1960 il medico Thomas Francis osservò che negli anticorpi contro l’influenza prevalgono per tutta la vita quelli diretti al primo virus incontrato nell’infanzia, anche quando l’infezione in corso è dovuta a un altro. Le cellule della memoria, sul modello delle quali il capitolo 7 conserva i propri rilevatori migliori, rispondono prima delle nuove e ne occupano il posto. Per nominare il fenomeno Francis si rivolse alla teologia. Lo chiamò *peccato antigenico originale*. Due persone esposte agli stessi virus in ordine diverso possiedono difese diverse.

| Aspetto | Un dente pulito | Un calcolatore all’accensione | Una colata di lava |
| --- | --- | --- | --- |
| Primi arrivi | Gli streptococchi della saliva | Poche istruzioni permanenti | Cianobatteri e licheni |
| Effetto sui seguenti | Offrono un appiglio | Li caricano nella memoria | Formano il terreno |
| Sorte dei primi | Restano sotto gli altri | Vengono cancellati | Perdono la luce |
| Dopo un azzeramento | Lo stesso ordine, in pochi giorni | La stessa sequenza, in pochi secondi | Un ordine simile, in decenni o secoli |
| Assenza di uno stadio | Un’altra specie ne fa le veci | L’avvio si arresta | Un’altra specie ne fa le veci |
| Origine dell’ordine | I rapporti fra le specie | Il progetto | I rapporti fra le specie |

La successione della prima colonna si compie ogni giorno nella bocca di ciascuno. Nelle quattro ore che seguono la pulizia di un dente gli streptococchi sono dal 60 al 90% dei batteri che vi si posano; altri aderiscono a loro, poi arriva una specie dalla forma allungata alla quale si attaccano le ultime, e a ogni spazzolata tutto ricomincia. Le due righe finali contengono la differenza principale. In un avvio la sequenza è scritta, e se manca un anello si ferma tutto. In una comunità risulta da ciò che ciascuna specie fa per sé, e se ne manca una l’ordine si ricompone, a volte in un’altra forma.

## Dall’isola alla Terra {#terra}

```figura nome=isola_13
Il tredicesimo anello dell’isola, il bosco sulla lava, e ciò che vi corrisponde sulla Terra.
```

Per la maggior parte della propria storia la Terra ebbe continenti simili alla prima colata, con roccia, sabbia e una pellicola di microbi. Le piante vi si stabilirono fra cinquecento e quattrocento milioni di anni fa. La traccia che ne resta, e che i geologi sanno leggere, è il fango: raro fino ad allora nei sedimenti dei fiumi, diventa comune in quel periodo, e la sua quota aumenta in media di venticinque volte, perché le piante alterano la roccia in argilla e la trattengono sulle rive. Il terreno sul quale cresce un bosco è un prodotto dei boschi precedenti.

Il capitolo 16 mostrerà quali conseguenze questa roccia sbriciolata abbia per il clima. La successione aggiunge un’osservazione sulla sua durata. Nella lava fresca vi è fosforo e manca l’azoto, che i microbi raccolgono dall’aria a poco a poco. Nei suoli molto antichi accade l’opposto.

```figura nome=suoli
L’azoto, il fosforo e il bosco di un suolo che nulla rinnova, secondo un modello semplice ricavato dallo schema di Walker e Syers.
```

Nel 2004 David Wardle, Lawrence Walker e Richard Bardgett confrontarono sei serie di suoli in Australia, Svezia, Alaska, Hawaii e Nuova Zelanda, dai più giovani a quelli di centinaia di migliaia di anni e oltre. In tutte il bosco raggiungeva un massimo e poi declinava, mentre il fosforo diventava scarso. Una comunità che nessun disturbo raggiunge finisce per impoverirsi. A rinnovarla sono gli eventi che la distruggono, un’eruzione, una frana, un ghiacciaio, perché riportano in superficie roccia intatta; e così le terre emerse dipendono in ultima analisi dal calore interno del pianeta, che solleva le montagne e alimenta i vulcani.

Alla questione di Gaia questi luoghi lasciano due distinzioni. La prima separa ciò che si conserva nell’insieme da ciò che cambia nelle parti: una biosfera nella quale le specie si sostituiscono da miliardi di anni può mantenere costante una somma, come il prato di Tilman. La seconda separa un arrivo comune a tutti gli inizi da un arrivo che dipende dalla storia. Se la Terra appartenesse al primo genere il suo stato attuale sarebbe quello atteso, se appartenesse al secondo sarebbe uno fra i molti possibili. Per decidere servono più storie. Silene disponeva di tre colate, Sutherland di decine di mattonelle. Della Terra esiste un solo esemplare.

## La chiusura delle serre {#decisione}

Quella sera Silene riscrisse l’elenco in tre colonne, perché Alnus aveva riconosciuto nelle serre le tre colate. In Bryum, dove c’erano le vasche d’acqua e la stufa, il meccanico fece portare un carro di pietre dal pendio più giovane, con i muschi e i licheni che vi crescevano sopra. In Bellis il terreno era quello di un prato, e vi rimasero le margherite, bianche e scure, che vi si seminavano da sole. Hedera possedeva il terreno più profondo.

Per Hedera Silene avrebbe voluto sedici specie, e Cyperus ne mostrò la ragione: un raccolto affidato a una specie sola ne avrebbe seguito tutte le annate, comprese le cattive. Laurus, il cuoco, chiese che cosa si potesse raccogliere entro quaranta giorni. La risposta fu una varietà soltanto, quella dalle foglie di un verde scuro che copriva già i trenta banchi; le altre avrebbero richiesto una stagione. Ilex decise per la varietà pronta, e fece scrivere nel registro che la dottoressa era contraria.

Cyperus aggiunse un’osservazione che riguardava tutte e tre. Le regole dell’isola davanti alla costa prevedevano arrivi e scomparse, e in una serra sigillata gli arrivi sarebbero stati zero: il numero delle specie poteva soltanto diminuire. Alnus rispose che per quaranta giorni non se ne sarebbe accorto nessuno. Il decimo giorno dopo la prima cenere il vento era ancora favorevole, e le porte furono chiuse una dopo l’altra con la stoppa e la pece.

Ilex domandò allora se fosse mai stato fatto prima. A Cyperus sembrava di sì. L’archivio delle serre occupava uno scaffale intero.

## Esercizi {#esercizi}

### Esercizio: La distanza e la chiusura {#distanza}

Davanti a un’isola vi è una costa con 80 specie. Ogni anno ciascuna specie assente arriva con probabilità $0{,}04$, e ciascuna presente scompare con probabilità $0{,}06$. Si calcolino il numero di specie all’equilibrio e quante ne cambiano in un anno. Si ripeta il calcolo per un’isola uguale, più lontana, con arrivi dimezzati. Si stabilisca infine che cosa accade alla prima isola se ogni arrivo viene impedito, e dopo quanto tempo le specie si riducono alla metà.

```suggerimento
All’equilibrio $i (P - S) = e S$. Il ricambio di un anno è $e S$.
```

```suggerimento
Senza arrivi ogni anno rimane in media una frazione $1 - e$ delle specie.
```

```risposta
Ogni specie è presente per una parte del tempo pari a $0{,}04 / 0{,}10$, e l’equilibrio è $80 \cdot 0{,}04 / 0{,}10 = 32$ specie. Ogni anno ne scompaiono in media $0{,}06 \cdot 32 \approx 1{,}9$, sostituite da altrettante.

Con arrivi dimezzati l’equilibrio è $80 \cdot 0{,}02 / 0{,}08 = 20$. Dimezzare gli arrivi non dimezza le specie, perché su un’isola meno popolata anche le scomparse sono meno.

Senza arrivi rimangono in media $32 \cdot 0{,}94^t$ specie, cioè 17 dopo dieci anni, e la metà dopo $\log 0{,}5 / \log 0{,}94 \approx 11$ anni. Nessuna specie scompare più rapidamente di prima. Il termine costante è scomparso dall’equazione, e con esso ogni valore di equilibrio diverso da zero. A tenere popolata l’isola era la costa.
```

### Esercizio: Un prato di sedici specie {#prato}

Il raccolto di ciascuna specie di un prato varia da un anno all’altro con una deviazione del 40% rispetto alla media. Si calcoli la deviazione del raccolto complessivo di sedici specie, prima supponendo che le annate siano indipendenti, poi con una correlazione di $0{,}25$ fra due specie qualunque, dovuta alla pioggia che cade su tutte. Si confronti il secondo risultato con quello di un prato con un numero illimitato di specie.

```suggerimento
Si usi la formula della varianza di una somma, con $\rho = 0$ e poi con $\rho = 0{,}25$.
```

```risposta
Con annate indipendenti la deviazione è $0{,}4 / \sqrt{16} = 0{,}10$, il 10%. Con la correlazione è $0{,}4 \sqrt{1/16 + (15/16) \cdot 0{,}25} \approx 0{,}22$. Con infinite specie non scenderebbe sotto $0{,}4 \sqrt{0{,}25} = 0{,}20$.

Da una specie a sedici la deviazione scende da 40 a 22 centesimi, e da sedici a infinite ne perde ancora due. Le prime specie aggiunte riducono molto la variazione, e oltre una quindicina il vantaggio è quasi esaurito, perché resta la parte dovuta alla pioggia, che è una moneta sola per tutte.

Un prato vario è una buona difesa contro un insetto che attacca una specie, e una difesa modesta contro una siccità.
```

### Esercizio: L’isola consumata dal mare {#erosione}

Un’isola perde ogni anno due centesimi della propria superficie. Il programma ignora la perdita quando calcola le scomparse. Lo si corregga, in modo che la probabilità di scomparire aumenti in proporzione inversa all’area rimasta.

```inizio
// Le specie di un’isola che il mare consuma.

// L’area rimasta, rispetto a quella iniziale.
state Q = 1;
// Le specie all’equilibrio con l’area iniziale.
state S = 36;
// Le onde ne tolgono due centesimi all’anno.
Q' = -0.02 * Q;
// Questa riga va corretta: le scomparse dipendono dall’area.
S' = 0.04 * (60 - S) - 0.03 * S;
// Un secolo.
run 100;
// L’area alla fine.
show "area" Q;
// Le specie alla fine.
show "specie" S;
```

```soluzione confronta=andamento
// Le specie di un’isola che il mare consuma.

// L’area rimasta, rispetto a quella iniziale.
state Q = 1;
// Le specie all’equilibrio con l’area iniziale.
state S = 36;
// Le onde ne tolgono due centesimi all’anno.
Q' = -0.02 * Q;
// Su un’isola ridotta a metà ogni specie scompare con probabilità doppia.
S' = 0.04 * (60 - S) - 0.03 / Q * S;
// Un secolo.
run 100;
// L’area alla fine.
show "area" Q;
// Le specie alla fine.
show "specie" S;
```

```suggerimento
Con metà dell’area il ritmo $0{,}03$ deve diventare $0{,}06$, con un quarto $0{,}12$.
```

```sbagliata
state Q = 1;
state S = 36;
Q' = -0.02 * Q;
S' = 0.04 * (60 - S) - 0.03 * Q * S;
run 100;
show "area" Q;
show "specie" S;
```

### Esercizio: Il fuoco sotto gli alberi {#ombra}

Una foresta copre sette decimi di una regione nella quale cade un metro e mezzo di pioggia. Il programma suppone che l’erba copra sempre nove decimi del terreno, e la foresta viene distrutta. Si corregga la riga dell’erba, tenendo conto dell’ombra.

```inizio
// Una foresta, e l’erba che può bruciare.

// La quota coperta dagli alberi.
state A = 0.7;
// Questa riga va corretta: l’erba cresce dove non vi sono alberi.
let E = 0.9;
// La quota di anni con un incendio.
let f = E ^ 6 / (E ^ 6 + 0.6 ^ 6);
// Gli alberi si estendono fino al limite della pioggia, e perdono quelli bruciati.
A' = 0.1 * A * (1 - 0.4 / 1.5 - A) + 0.005 - 0.1 * A * f;
// Tre secoli.
run 300;
// Gli alberi alla fine.
show "alberi" A;
```

```soluzione confronta=andamento
// Una foresta, e l’erba che può bruciare.

// La quota coperta dagli alberi.
state A = 0.7;
// L’erba occupa il terreno che gli alberi lasciano al sole.
let E = 1 - A;
// La quota di anni con un incendio.
let f = E ^ 6 / (E ^ 6 + 0.6 ^ 6);
// Gli alberi si estendono fino al limite della pioggia, e perdono quelli bruciati.
A' = 0.1 * A * (1 - 0.4 / 1.5 - A) + 0.005 - 0.1 * A * f;
// Tre secoli.
run 300;
// Gli alberi alla fine.
show "alberi" A;
```

```suggerimento
Gli alberi e l’erba insieme coprono tutto il terreno. Se gli alberi ne coprono sette decimi, all’erba ne restano tre.
```

```sbagliata
state A = 0.7;
let E = A;
let f = E ^ 6 / (E ^ 6 + 0.6 ^ 6);
A' = 0.1 * A * (1 - 0.4 / 1.5 - A) + 0.005 - 0.1 * A * f;
run 300;
show "alberi" A;
```

## Per approfondire {#letture}

- M. Treub, *Notice sur la nouvelle flore de Krakatau*, «Annales du Jardin botanique de Buitenzorg» 7 (1888), pp. 213-223.
- C. A. Backer, *The Problem of Krakatao as Seen by a Botanist*, Weltevreden 1929. I dubbi sulla sterilizzazione dell’isola.
- R. J. Whittaker, M. B. Bush, K. Richards, *Plant Recolonization and Vegetation Succession on the Krakatau Islands, Indonesia*, «Ecological Monographs» 59 (1989), pp. 59-123.
- H. C. Cowles, *The Ecological Relations of the Vegetation on the Sand Dunes of Lake Michigan*, «Botanical Gazette» 27 (1899), pp. 95-117, 167-202, 281-308, 361-391.
- C. L. Fastie, *Causes and Ecosystem Consequences of Multiple Pathways of Primary Succession at Glacier Bay, Alaska*, «Ecology» 76 (1995), pp. 1899-1916.
- E. A. Johnson, K. Miyanishi, *Testing the Assumptions of Chronosequences in Succession*, «Ecology Letters» 11 (2008), pp. 419-431.
- J. H. Connell, R. O. Slatyer, *Mechanisms of Succession in Natural Communities and Their Role in Community Stability and Organization*, «The American Naturalist» 111 (1977), pp. 1119-1144.
- F. S. Chapin e altri, *Mechanisms of Primary Succession Following Deglaciation at Glacier Bay, Alaska*, «Ecological Monographs» 64 (1994), pp. 149-175.
- H. S. Horn, *Forest Succession*, «Scientific American» 232 (1975), 5, pp. 90-98. La tabella dei giovani alberi.
- L. von Bertalanffy, *The Theory of Open Systems in Physics and Biology*, «Science» 111 (1950), pp. 23-29. L’equifinalità.
- R. H. MacArthur, E. O. Wilson, *An Equilibrium Theory of Insular Zoogeography*, «Evolution» 17 (1963), pp. 373-387; *The Theory of Island Biogeography*, Princeton 1967.
- D. S. Simberloff, E. O. Wilson, *Experimental Zoogeography of Islands. The Colonization of Empty Islands*, «Ecology» 50 (1969), pp. 278-296.
- I. W. B. Thornton e altri, *Colonization of the Krakatau Islands by Vertebrates. Equilibrium, Succession, and Possible Delayed Extinction*, «Proceedings of the National Academy of Sciences» 85 (1988), pp. 515-518.
- B. Magnússon e altri, *Plant Colonization, Succession and Ecosystem Development on Surtsey with Reference to Neighbouring Islands*, «Biogeosciences» 11 (2014), pp. 5521-5537.
- J. P. Sutherland, *Multiple Stable Points in Natural Communities*, «The American Naturalist» 108 (1974), pp. 859-873.
- J. A. Drake, *Community-Assembly Mechanics and the Structure of an Experimental Species Ensemble*, «The American Naturalist» 137 (1991), pp. 1-26.
- T. Fukami, *Historical Contingency in Community Assembly. Integrating Niches, Species Pools, and Priority Effects*, «Annual Review of Ecology, Evolution, and Systematics» 46 (2015), pp. 1-23.
- J. H. Connell, W. P. Sousa, *On the Evidence Needed to Judge Ecological Stability or Persistence*, «The American Naturalist» 121 (1983), pp. 789-824.
- A. C. Staver, S. Archibald, S. A. Levin, *The Global Extent and Determinants of Savanna and Forest as Alternative Biome States*, «Science» 334 (2011), pp. 230-232.
- D. Tilman, J. A. Downing, *Biodiversity and Stability in Grasslands*, «Nature» 367 (1994), pp. 363-365.
- D. Tilman, *Biodiversity. Population Versus Ecosystem Stability*, «Ecology» 77 (1996), pp. 350-363.
- M. A. Huston, *Hidden Treatments in Ecological Experiments*, «Oecologia» 110 (1997), pp. 449-460.
- D. Tilman, P. B. Reich, J. M. H. Knops, *Biodiversity and Ecosystem Stability in a Decade-Long Grassland Experiment*, «Nature» 441 (2006), pp. 629-632.
- M. Antonakakis e altri, *Understanding the Mirai Botnet*, «Proceedings of the 26th USENIX Security Symposium» (2017), pp. 1093-1110.
- T. Francis, *On the Doctrine of Original Antigenic Sin*, «Proceedings of the American Philosophical Society» 104 (1960), pp. 572-578.
- P. E. Kolenbrander e altri, *Communication among Oral Bacteria*, «Microbiology and Molecular Biology Reviews» 66 (2002), pp. 486-505.
- T. W. Walker, J. K. Syers, *The Fate of Phosphorus during Pedogenesis*, «Geoderma» 15 (1976), pp. 1-19.
- W. J. McMahon, N. S. Davies, *Evolution of Alluvial Mudrock Forced by Early Land Plants*, «Science» 359 (2018), pp. 1022-1024.
- D. A. Wardle, L. R. Walker, R. D. Bardgett, *Ecosystem Properties and Forest Decline in Contrasting Long-Term Chronosequences*, «Science» 305 (2004), pp. 509-513.
- M. L. Cain, W. D. Bowman, S. D. Hacker, *Ecology*, seconda edizione, Sinauer, Sunderland 2011, capitoli 15, 16, 17 e 18. Le comunità, la successione, la biogeografia, la diversità.
