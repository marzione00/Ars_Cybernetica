# Mappa di Kauffman, *The Origins of Order*

Stuart A. Kauffman, *The Origins of Order: Self-Organization and Selection in Evolution*, Oxford University Press, 1993. Le pagine citate sono quelle stampate; nel PDF la pagina corrispondente si ottiene aggiungendo 16.

## 1. Funzione in Ars Cybernetica

Ars Cybernetica confronta tre sistemi capaci di conservarsi: l’organismo, il calcolatore, la biosfera. Nel primo la regolazione è attribuita alla selezione naturale, nel secondo a un progettista. Kauffman introduce una terza origine, l’ordine spontaneo dei sistemi complessi, che la selezione trova già disponibile e può ulteriormente modellare (pp. xiii-xiv).

La terza origine tocca il punto lasciato aperto da Tyrrell. Nel paragrafo 10.1.2 di *On Gaia* egli respinge l’idea del pianeta come superorganismo, ammette che una regolazione planetaria possa sorgere come proprietà emergente e osserva che nessuno ha indicato una ragione plausibile perché ciò accada. Kauffman offre il lessico e i modelli con cui formulare quella ragione e sottoporla a verifica.

Nel testo riconosciuto del volume i nomi «Gaia» e «Lovelock» non compaiono. Il collegamento è quindi una tesi di Ars Cybernetica, ed è presentato come tale.

## 2. Mappa per capitolo

La colonna «Dove serve» indica i capitoli ai quali l’argomento è utile, per chi volesse ampliarli; quelli che lo usano sono nella sezione 6. Priorità: **A** fonte portante, **B** sostegno a un capitolo, **C** approfondimento o esclusione.

| Cap. | Pagine | Contenuto | Dove serve | Priorità |
|---|---|---|---|---|
| 1 | 3-26 | Sintesi neodarwiniana e suoi limiti; programma genetico come rete parallela (p. 12) | 3 | C |
| 2 | 33-67 | Paesaggi di fitness, modello NK | 7, 9 | A |
| 3 | 69-120 | Flusso di popolazioni sui paesaggi, soglia d’errore, ricombinazione | 3, 9, 10 | B |
| 4 | 121-172 | Maturazione della risposta immunitaria, spazio delle forme, repertorio anticorpale | 5, 7 | A |
| 5 | 173-235 | Attrattori, reti booleane, Ashby, margine del caos | 2, 3 | A |
| 6 | 237-281 | Coevoluzione, Regina Rossa, valanghe di estinzioni, Tierra | 9, 18 | A |
| 7 | 287-341 | Origine della vita, insiemi autocatalitici | 3, 10 | B |
| 8 | 343-356 | Metabolismo connesso come percolazione | 16 | C |
| 9 | 357-367 | Ipercicli e codice | 10 | B |
| 10 | 369-404 | Stringhe che agiscono su stringhe, grammatiche casuali, decidibilità | 6, 9 | B |
| 11 | 411-440 | Architettura delle reti geniche | 3 | C |
| 12 | 441-522 | Tipi cellulari come attrattori, stabilità omeostatica | 3 | B |
| 13 | 523-535 | Selezione dei tipi cellulari | nessuno | C |
| 14 | 537-642 | Morfologia e modelli di Turing (da p. 566) | 3 | C |

## 3. Passi cardine

| Pagine | Passo | Uso |
|---|---|---|
| 209-211 | L’omeostato di Ashby è letto come cammino adattativo nello spazio dei parametri; i «muri di costanza» di Ashby anticipano le componenti congelate | Cerniera fra i capitoli 2 e 3 |
| 193, tab. 5.1 | Stabilità omeostatica alta per K = 2, bassa per connettività elevate | Capitolo 3 |
| 298 | L’omeostasi come proprietà attesa dei sistemi in cui ogni variabile dipende da poche altre | Tesi del capitolo 3, ripresa nel 18 |
| 123-142 | Selezione clonale e ipermutazione descritte con il modello NK; limiti dichiarati alle pp. 141-142 | Capitolo 7 |
| 146 | Spazio delle forme di Perelson e Oster: quanti anticorpi occorrono per coprirlo | Capitoli 5 e 7; coincide con il par. 5.5 di *Bio-Inspired AI* |
| 171-172 | Repertorio umano dell’ordine di 10^8 anticorpi | Capitolo 5 |
| 95-100 | Soglia d’errore: oltre un certo tasso di mutazione la selezione perde l’informazione; i virus a RNA vivono in prossimità della soglia | Capitoli 3 e 10 |
| 334-335 | Rete idiotipica di Jerne, con anelli di retroazione positiva e memoria | Capitolo 7 |
| 464-465 | Necessità di una teoria statistica delle reti immunitarie | Capitolo 7 |
| 242 | Regina Rossa e strategie evolutivamente stabili | Capitolo 9 |
| 255-262 | Ecosistemi che coevolvono verso il margine del caos | Capitolo 9 |
| 274-276 | Tierra di Tom Ray: programmi autoreplicanti che competono, cooperano e si sottraggono risorse nella memoria di un calcolatore | Cerniera fra biologia e informatica, capitolo 18 |
| 374, 382 | Problemi indecidibili nelle grammatiche; potenza di una macchina di Turing universale | Capitolo 6, accanto a Cohen |

## 4. Il filo immunitario e informatico

1. Il capitolo 4 descrive l’anticorpo che migliora per mutazione e selezione.
2. Alan Perelson, autore con Oster dello spazio delle forme e ringraziato nella prefazione (p. viii), firma nel 1994 con Stephanie Forrest «Self-Nonself Discrimination in a Computer». Il passaggio dall’immunologia teorica alla difesa informatica avviene quindi attraverso la stessa persona.
3. Le pagine su Tierra mostrano l’altro versante: programmi che si riproducono, mutano e vivono a spese di altri.
4. Il capitolo 6 fornisce il quadro comune, perché difensore e aggressore deformano ciascuno il paesaggio dell’altro.

## 5. Modelli realizzati e valori di controllo

### Modello NK

Simulazione indipendente, N = 96, interazioni fra vicini, media di 100 paesaggi. I valori del libro sono nelle tabelle 2.1 (p. 55) e 2.3 (p. 57).

| K | Fitness degli ottimi, libro | Calcolata | Lunghezza del cammino, libro | Calcolata |
|---|---|---|---|---|
| 0 | 0,66 | 0,666 | 48,8 | 47,9 |
| 2 | 0,71 | 0,701 | 45,2 | 42,5 |
| 4 | 0,70 | 0,697 | 37,3 | 35,6 |
| 8 | 0,68 | 0,683 | 27,7 | 27,2 |
| 16 | 0,66 | 0,659 | 19,3 | 18,6 |

### Reti booleane casuali

Simulazione indipendente: 1000 elementi, 400 reti per ogni K. Dopo 200 passi si inverte un solo elemento e, trascorsi altri 200 passi, si misura la quota di elementi alterati.

| K | Elementi alterati, media |
|---|---|
| 1 | 0,0% |
| 2 | 0,3% |
| 3 | 21,9% |
| 4 | 36,6% |
| 5 | 44,3% |

La misura riguarda l’estensione del danno e differisce dalla stabilità omeostatica della tabella 5.1, che registra il ritorno al medesimo ciclo. Per questo la tabella assegna una stabilità bassa anche a K = 1, dove il danno resta minimo.

### Coevoluzione NKC

Condizione messa alla prova (p. 279): la coevoluzione riesce quando l’accoppiamento interno K è all’incirca pari al prodotto fra l’accoppiamento esterno C e il numero S delle specie con cui ciascuna interagisce. Il modello è nella funzione `race` del capitolo 9: per una coppia il confine $K = C$ è approssimativo, e per $S$ specie tutte legate fra loro l’adattamento medio dipende dal prodotto $(S - 1) \, C$.

## 6. Dove Ars Cybernetica usa questi modelli

| Modello | Capitolo | Figure e banchi |
|---|---|---|
| L’omeostato come cammino fra i valori dei parametri (pp. 209-211) | 2 | nelle letture |
| Reti booleane casuali | 3 | `gelo`, `diffusione`, `differenza`, `preferenze`; il laboratorio «Le lampade di Kauffman» riprende anche i cicli e i bacini, e i tipi di cellula del capitolo 12 |
| Modello NK | 3 | `cime` |
| Spazio delle forme (cap. 4) | 5 | `forme` |
| Paesaggi accoppiati, NKC | 9 | `terreno`, `legami`, `corse`, `altezza`, `arresto` |
| Ipercicli e soglia d’errore (capp. 3 e 9) | 10 | `iperciclo`, `spirali` |
| L’ordine come materia della selezione | 18 | nel testo |

Tierra è raccontata nel capitolo 18 senza essere simulata. Le valanghe di estinzioni sono rimaste fuori da Ars Cybernetica. Le figure sono calcolate dai modelli, e nessuna illustrazione del volume è stata riprodotta.

## 7. Risultati successivi da affiancare al testo

| Tesi del 1993 | Correzione o critica | Fonte |
|---|---|---|
| Nelle reti con K = 2 il numero degli attrattori cresce come la radice quadrata di N, e lo stesso vale per i tipi cellulari (pp. 35, 201) | Il numero medio degli attrattori cresce più rapidamente di qualunque potenza di N; la stima precedente derivava da un campionamento insufficiente | Samuelsson e Troein, 2003, <https://arxiv.org/abs/cond-mat/0211020> |
| La selezione conduce al margine del caos | Un esperimento sugli automi cellulari non conferma l’interpretazione originaria di Packard | Mitchell, Hraber e Crutchfield, 1993, <https://arxiv.org/abs/adap-org/9303003> |
| Le estinzioni in Tierra indicano uno stato critico | I dati di Tierra ammettono una spiegazione priva di criticità; la critica è rivolta ad Adami e riguarda lo stesso sistema | Newman, Fraser, Sneppen e Tozier, 1997, <https://arxiv.org/abs/adap-org/9702001> |
| Estensione al pianeta, assente nel libro | Gaia sarebbe un sistema che si autoorganizza, ma non si troverebbe in uno stato critico | Lenton e van Oijen, 2002, <https://pmc.ncbi.nlm.nih.gov/articles/PMC1692971> |

Kauffman stesso qualifica il margine del caos come ipotesi di lavoro (p. 235).

## 8. Stato della lettura

- Il PDF comprende 731 pagine, con testo riconosciuto di circa 360.000 parole.
- Sono stati letti la prefazione, l’introduzione tematica, l’indice, i passi della sezione 3 e parte dei sommari di capitolo. Gli altri contenuti sono ricavati dall’indice e dall’introduzione.
- Le sottolineature a mano presenti nella copia hanno alterato il riconoscimento di alcune parole, formule e tabelle. Ogni formula va confrontata con l’immagine della pagina prima di servirsene.
