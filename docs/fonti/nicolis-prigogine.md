# Mappa di Nicolis e Prigogine, *La complessità*

Grégoire Nicolis e Ilya Prigogine, *La complessità. Esplorazioni nei nuovi campi della scienza*, traduzione di M. Andreatta e M. S. De Francesco, Einaudi, Torino 1991. Titolo originale: *Exploring Complexity*. Le pagine citate sono quelle stampate; nel PDF la pagina corrispondente si ottiene aggiungendo 15.

Nelle tabelle la colonna «Dove serve» indica i capitoli ai quali l’argomento è utile, per chi volesse ampliarli; quelli che lo usano sono nella sezione 6.

## 1. Funzione in Ars Cybernetica

Kauffman descrive l’ordine spontaneo delle reti. Nicolis e Prigogine ne indicano la condizione fisica: un sistema aperto, attraversato da flussi di energia e di materia e mantenuto lontano dall’equilibrio, nel quale la non linearità amplifica alcune fluttuazioni e ne smorza altre. La biosfera compare a p. 66 come esempio di tale stato, sostenuto dal flusso di energia fra il Sole e la Terra.

Il volume contiene inoltre, a poche pagine di distanza, un modello della risposta immunitaria (pp. 258-261) e uno del clima terrestre (pp. 261-267). Entrambi ammettono due stati stabili separati da una soglia. Il confronto fra i due è il contributo più utile ad Ars Cybernetica, perché collega immunità e pianeta con lo stesso strumento matematico.

Nel testo riconosciuto non compaiono i nomi di Lovelock e di Ashby, né un riferimento a Gaia.

## 2. Mappa per capitolo

Priorità: **A** fonte portante, **B** sostegno a un capitolo, **C** approfondimento o esclusione.

| Capitolo | Pagine | Contenuto | Dove serve | Priorità |
|---|---|---|---|---|
| I | 7-53 | Autoorganizzazione in fisica, chimica e biologia; clima (par. 8) | 3, 16, 17 | A |
| II | 54-92 | Non equilibrio, *feedback*, entropia, stabilità, biforcazione | 1, 3 | A |
| III | 93-168 | Spazio delle fasi, cicli limite, attrattori, automi cellulari | 1, 3 | B |
| IV | 169-223 | Fluttuazioni, transizioni fra stati, informazione | 3, 17 | B |
| V | 224-250 | Irreversibilità e fondamenti della meccanica | nessuno | C |
| VI | 251-278 | Risposta immunitaria, clima, insetti sociali, sistemi umani | 8, 17 | A |
| App. A, B | 281-302 | Stabilità lineare e biforcazione | 1, 17 | B |
| App. C | 303-310 | Moti risonanti nei sistemi conservativi | nessuno | C |
| App. D | 311-317 | Attrattore climatico ricavato da una serie temporale | 17 | B, con cautela |
| App. E | da 318 | Processi primordiali e cosmologia | nessuno | C |

## 3. Passi cardine

| Pagine | Passo | Uso |
|---|---|---|
| 48-49 | Ghiaccio e albedo come ciclo di *feedback* positivo; il clima come sistema lontano dall’equilibrio | Capitolo 17 |
| 66-67 | Biosfera in stato di non equilibrio; piccole deviazioni accolte o amplificate | Capitolo 3 |
| 67-72 | Non linearità e *feedback*; attivazione e inibizione enzimatica | Capitolo 1 |
| 74 | Bilancio dell’entropia di un sistema aperto: scambio con l’esterno e produzione interna | Capitolo 3 |
| 158-163 | Automi cellulari e attrattori come strumenti di riconoscimento | Capitoli 3 e 5 |
| 196 | La complessità è collocata fra il disordine e un’uniformità paragonata a un fossile, che gli autori chiamano stato «omeostatico» | Capitoli 3 e 18 |
| 258-261 | Modello della risposta immunitaria contro cellule che proliferano, equazioni 6.3-6.6 | Capitolo 8 |
| 264-266 | Bilancio energetico della Terra, tre stati stazionari, transizioni indotte dalle fluttuazioni, equazioni 6.7-6.9 | Capitolo 17 |
| 267-274 | Reclutamento delle formiche: l’imprecisione individuale favorisce la scoperta di nuove fonti | nessuno |

Il passo di p. 196 ha rilievo nel confronto finale. L’omeostasi vi è trattata come perdita di complessità, mentre per Lovelock è il segno distintivo di Gaia. Il capitolo 18 espone la differenza di significato.

## 4. Due sistemi, una struttura

| | Risposta immunitaria (p. 260) | Clima (p. 264) |
|---|---|---|
| Variabile | densità delle cellule bersaglio, x | temperatura media, T |
| Parametro di controllo | efficienza della risposta, β | energia solare ricevuta, Q |
| Stati stabili | normale e patologico | attuale e glaciale |
| Meccanismo | saturazione delle cellule citotossiche | *feedback* dell’albedo |
| Conseguenza | l’esito dipende dalla storia del sistema | l’esito dipende dalla storia del sistema |

Il modello immunitario del libro riguarda cellule tumorali. L’applicazione a una rete di calcolatori infetti, nella quale la capacità di bonifica si satura, è un’estensione di Ars Cybernetica, che la dichiara.

## 5. Modelli realizzati e valori di controllo

### Risposta immunitaria, equazione 6.5

dx/dτ = (1 − θx)x − βx/(1 + x)

Per θ < 1 il libro prevede due stati stabili fra β = 1 e β = (1 + θ)²/4θ. Simulazione indipendente:

| θ | Soglia prevista | β a cui lo stato patologico scompare, in salita | β a cui ricompare, in discesa |
|---|---|---|---|
| 0,1 | 3,025 | 3,026 | 1,000 |

Per θ = 2 lo stato patologico scompare con continuità a β = 1, come indicato a p. 261.

### Bilancio energetico, equazione 6.7

Il libro non fornisce valori numerici per la figura 6.5. Con parametri scelti per questa verifica (costante solare 1361 W/m², emissività 0,61, albedo da 0,7 sotto 250 K a 0,3 sopra 280 K) si ottengono i tre stati previsti:

| Stato | Temperatura | Natura |
|---|---|---|
| Glaciale | 233 K | stabile |
| Intermedio | 265 K | instabile |
| Temperato | 288 K | stabile |

## 6. Dove Ars Cybernetica usa questi modelli

| Modello | Capitolo | Figure |
|---|---|---|
| Celle di Bénard | 3 | `celle`, `rami` |
| Risposta immunitaria con saturazione, isteresi | 8 | `squadra`, `valli`, `ritorno` |
| Bilancio di energia della Terra | 17 | `calore`, `valle`, `andata`, `famiglia` |
| Risonanza stocastica | 17 | `coro`, `accordo` |
| La complessità fra due modi di perderla (p. 196) | 18 | nel testo |

Le formiche e il tasso di errore nella ricerca sono rimasti fuori da Ars Cybernetica.

## 7. Cautele

- **Attrattore climatico (pp. 311-317).** Gli autori stimano una dimensione di circa 3,1 e un minimo di quattro variabili. Grassberger contestò il risultato nel 1986 («Do climatic attractors exist?», *Nature* 323, pp. 609-612, <https://doi.org/10.1038/323609a0>), soprattutto per il numero esiguo di dati; Nicolis e Nicolis replicarono nel 1987 (*Nature* 326, p. 523). Il libro non se ne serve.
- **Glaciazioni (p. 266).** Il modello a una variabile è presentato dagli autori come schematico.
- **Sistemi umani (pp. 274-278).** Il trasferimento dei modelli alla società resta fuori da Ars Cybernetica.

## 8. Stato della lettura

- Il PDF, di 344 pagine, è una scansione priva di testo. È stato eseguito il riconoscimento ottico in italiano, per circa 103.000 parole.
- Sono stati letti per esteso l’indice, la prefazione in parte, le pagine 259-261 e 264-266 e altri passi della sezione 3. Il resto è mappato in base all’indice e a ricerche nel testo.
- Le equazioni 6.3-6.6 e 6.8 sono state controllate sull’immagine della pagina. Tutte le altre vanno controllate prima dell’uso, perché il riconoscimento altera simboli e indici.
