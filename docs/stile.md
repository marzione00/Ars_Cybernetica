# Guida di stile

Ars Cybernetica segue l’impostazione di [Ars Inferendi](https://github.com/marzione00/Ars_Inferendi): capitoli lunghi, un problema storico come punto di partenza, una vicenda che attraversa i capitoli, esperimenti collocati nel punto in cui il ragionamento li richiede. Il [capitolo 5](../site/content/it/chapters/05-proprio.md), scritto per primo, ne è un esempio. Il formato dei file è descritto in [Scrivere un capitolo](scrivere-un-capitolo.md).

## Il lavoro del testo

Il lettore deve comprendere una difficoltà prima che compaia il nome della teoria che la risolve. L’apertura storica espone la difficoltà così come si presentò a chi la incontrò per primo, con date, nomi e misure presi dalla fonte. La vicenda dell’isola la ripropone in un caso abbastanza piccolo da poterlo calcolare. Prima di scrivere si fissa il risultato che il lettore dovrà saper ricavare da solo, e si dedica lo spazio maggiore al passaggio meno evidente.

## Prosa

Il modello è la prosa di Roberto Calasso: *Le nozze di Cadmo e Armonia* per il racconto, *K.* e *L’ardore* per il commento e per l’esposizione delle idee. Se ne adotta la maniera, e nessuna sua frase o immagine viene ripresa. Il [capitolo 13](../site/content/it/chapters/13-comunita.md) fu il primo scritto secondo queste regole, che dalla 1.4.1 valgono per tutti i capitoli e per i testi discorsivi delle altre pagine.

- **L’attacco.** Un capitolo e una sezione cominciano da una scena, da un oggetto o da un’affermazione: il ragno di Krakatoa, la vanga di Alnus.
- **Il ritmo.** Periodi brevi e periodi ampi si alternano. Il breve apre, arresta, conclude; l’ampio tiene insieme più fatti. Nei tre volumi la mediana è di 14 o 15 parole, un periodo su otto ne conta al più sei, uno su dieci supera le trenta. In un capitolo che contiene misure e definizioni la mediana può salire di due o tre parole.
- **La sintassi.** Prevale la coordinazione, e il nesso logico nasce dalla vicinanza dei fatti. *Perché* e *poiché* restano dove senza di essi il ragionamento sarebbe oscuro.
- **Le cose.** Un particolare concreto preso dalla fonte vale più di un aggettivo. Un particolare che la fonte non contiene non si aggiunge.
- **I tempi.** Passato remoto e imperfetto per ciò che accadde, presente per ciò che il risultato significa.
- **L’osservazione generale** è breve, giunge dopo i fatti e non li spiega di nuovo. Riepiloghi e bilanci finali sono esclusi.
- **La precisione prevale sulla maniera** nei programmi, nelle tabelle, nelle didascalie, negli enunciati e nei suggerimenti degli esercizi, che restano concisi ed espliciti.

I blocchi `calcolo` e `avanzato` e le risposte degli esercizi hanno un altro modello, *Gödel, Escher, Bach* di Douglas R. Hofstadter, con le stesse cautele: il procedimento si adotta, le frasi e le immagini no. Il [capitolo 3](../site/content/it/chapters/03-ordine.md) fu il primo scritto in questo modo, che dalla 1.4.2 vale per tutti.

- **Il caso prima della formula.** Si comincia da un esempio che il lettore possa provare con le mani o con numeri piccoli: otto foglietti, due lampade, trecento sguardi. La formula giunge quando il caso l’ha resa necessaria.
- **Una regola alla volta.** Ogni passaggio ha il proprio esempio, compreso quello che non funziona.
- **L’analogia dichiarata.** Si dice che cosa corrisponde a che cosa, e in quale punto la corrispondenza cessa.
- **I livelli distinti.** Si segnala il passaggio da un elemento alla moltitudine, e da ciò che accade nel sistema a ciò che si dice del sistema.
- **La misura.** La mediana è di regola compresa fra 13 e 20 parole. Un blocco non supera le quattrocento. I numeri degli esempi che aprono i blocchi sono calcolati di nuovo, uno per uno, in `tests/unit/examples-first.test.mjs` e `tests/unit/examples-second.test.mjs`.

A queste si aggiungono le regole che valgono in ogni testo del sito.

- Ogni affermazione è dimostrata, calcolata in un caso esplicito oppure attribuita a una fonte.
- Un termine tecnico è definito prima di essere usato e conserva lo stesso nome in tutti i capitoli.
- Ars Cybernetica è un percorso interattivo, in inglese *interactive path*, come gli altri moduli della raccolta. «Libro» si dice soltanto delle opere citate; nel testo si scrive «questi capitoli», «queste pagine», «la seconda parte».
- L’ambiente nel quale si scrivono i programmi è la fucina, in inglese *forge*: nel mito quella di Efesto sta sopra Tifone, che dà il nome al vulcano di Themis. «Officina» compare soltanto nella vicenda, per le fabbriche del continente.
- Sono escluse le antitesi ornamentali del tipo «non A, ma B», le domande retoriche, le frasi nominali, le morali, le serie ternarie a effetto, i trattini lunghi, gli annunci di ciò che il testo sta per fare.
- Un titolo è un sintagma nominale e, dove esiste, contiene il termine proprio: «Il prelievo sostenibile», «Il ritardo tollerabile», «La soglia di Allee». Sono esclusi i titoli e le didascalie in forma di frase colloquiale o di interrogativa indiretta (quanti, quanto, chi, che cosa, quando, perché, come). La stessa regola vale per le intestazioni delle tabelle.
- Il registro resta alto anche nei particolari: «rapidamente» e non «in fretta», «indefinitamente» e non «per sempre», «le condizioni peggiorano» e non «le cose vanno male», «di tanto in tanto» e non «ogni tanto».
- Le domande trovano posto negli esercizi, nella pagina di ingresso e in bocca ai personaggi.

## L’isola

*Themis* è un’isola vulcanica con tre terrazze, tre serre, novecento abitanti e nessun governatore. Le sue macchine obbediscono a schede di cartone con sedici posizioni. Nomi, luoghi, calendario e mappa degli anelli sono fissati in [La vicenda](vicenda.md). L’ambientazione serve al calcolo: ogni oggetto della vicenda corrisponde a una grandezza del modello, e la corrispondenza non viene mai lasciata implicita quando può ingannare.

| Personaggio | Compito |
|---|---|
| Silene, la dottoressa | dirige il Timo, l’ufficio di sanità, e pone i problemi dell’immunità |
| Cyperus, lo scrivano | tiene i registri ed esegue le prove |
| Alnus, il meccanico | cura le macchine e le serre, e cambia le schede senza avvisare |
| Ilex, il provveditore | legge i rapporti e formula la domanda da cui comincia il capitolo seguente |
| Laurus, il cuoco | dirige le cucine comuni |
| Posidonia, la pilota del porto | conduce le navi all’ormeggio |

I nomi sono quelli di piante mediterranee. Alla prima comparsa in un capitolo il nome è accompagnato dal ruolo. I fatti storici e quelli dell’isola stanno in paragrafi distinti, e la pagina dei crediti dichiara che l’isola è un’invenzione.

## Impianto di un capitolo

1. Il problema storico, con la sua fonte primaria.
2. Lo stesso problema sull’isola, con numeri scelti da noi.
3. La teoria, sviluppata nell’ordine in cui le difficoltà si presentano. Ogni risultato è seguito da un banco di prova.
4. I limiti del risultato e gli scarti fra previsione ed esperimento, spiegati.
5. Un confronto esplicito fra organismo, macchina e biosfera, con ciò che non si trasferisce dall’uno all’altra.
6. La sezione *Dall’isola alla Terra*, con lo spaccato di Themis e l’anello del capitolo. Vi si dice che cosa il risultato permette di affermare del pianeta, e che cosa no.
7. La domanda che apre il capitolo successivo.
8. Quattro esercizi, due da svolgere a mano e due nella fucina, e le letture.

Un capitolo comprende da 3.300 a 5.500 parole, esercizi compresi, e una decina di figure.

## Tre livelli di lettura

Il testo sempre visibile si regge da solo e contiene le cautele che cambiano il significato di un risultato. I blocchi `calcolo` si aprono al livello matematico e svolgono un conto che si può rifare a mano. I blocchi `avanzato` contengono dimostrazioni, controesempi e condizioni di validità.

## Figure

- Isometria per i luoghi, gli apparecchi e le trasformazioni. Disegno piano per contare, misurare e confrontare.
- Ogni momento ha una frase compiuta, comprensibile anche senza guardare il disegno. La didascalia dice che cosa la figura rappresenta e quali convenzioni usa.
- I valori mostrati sono calcolati dalle stesse funzioni della fucina.
- Menta per il sistema in esame, ambra per ciò che è stato riconosciuto o scelto, azzurro per il proprio e per i riferimenti, rosso per l’errore e lo scarto. Nessuna informazione è affidata al solo colore.

## Numeri

Un numero calcolato si scrive soltanto dopo averlo ottenuto dal programma, ed entra nella prova del capitolo, per esempio `tests/unit/chapter-06.test.mjs`. Quando proviene da un campione si riportano anche la media di trenta campioni e i valori estremi. Un numero preso da una fonte porta con sé la fonte, e viene ricalcolato quando è possibile.

## Notazione

| Oggetto | Scrittura |
|---|---|
| Lunghezza delle stringhe, soglia | $\ell$, $r$ |
| Stringhe del proprio, rilevatori, candidati | $N_S$, $N_R$, $N_{R_0}$ |
| Probabilità di riconoscimento e di mancato allarme | $P_M$, $P_f$ |
| Insiemi nei programmi | `S` il proprio, `D` i rilevatori, `X` le stringhe da esaminare, `H` le lacune |

Dove una fonte usa simboli diversi si adottano quelli di questa tabella e lo si dichiara.

## Il nome

*Ars cybernetica* è l’arte del timoniere: *kybernan* e *gubernare* sono lo stesso verbo, passato dal greco al latino. Il motto, *sine gubernatore*, dichiara che il timoniere manca. Il titolo resta in latino nelle due edizioni. Il sottotitolo, *Regolazione, immunità e teoria di Gaia*, nomina tre delle cinque parti, alle quali si aggiungono l’ecologia e il confronto; la sicurezza informatica si trova nella seconda, accanto al sistema immunitario.

## Le due lingue

La versione inglese espone lo stesso argomento e gli stessi calcoli, e rispetta la sintassi della lingua d’arrivo. I programmi coincidono salvo i commenti e le etichette. L’isola si chiama *Themis* e il vulcano *Typhon*, i nomi delle persone e delle serre restano gli stessi, il Timo diventa *the Thymus*; il proprio è *self*, l’estraneo *nonself* o *foreign*, le lacune sono *holes*, il banco è *bench*, la fucina *forge*.
