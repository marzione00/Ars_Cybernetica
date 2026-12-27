# Mappa di Edelman, *Darwinismo neurale*

Gerald M. Edelman, *Darwinismo neurale. La teoria della selezione dei gruppi neuronali*, prefazione di Giulio Tononi, traduzione e cura di Silvio Ferraresi, Einaudi, Torino 1995. Edizione originale: Basic Books, New York 1987. Le pagine citate sono quelle stampate; nel PDF la pagina corrispondente si ottiene aggiungendo 36 fino a p. 218 e 40 da p. 219 in poi.

La numerazione dei moduli è quella della mappa di Kauffman.

## 1. Funzione nel progetto

Edelman ricevette nel 1972 il premio Nobel per la struttura degli anticorpi e trasferì al cervello il ragionamento selettivo dell'immunologia (prefazione, p. XXII). Il libro fornisce al sito tre elementi:

1. una definizione generale di sistema selettivo, applicabile a organismi, difese informatiche e biosfera;
2. il concetto di degenerazione, che spiega come un repertorio finito riconosca stimoli mai incontrati;
3. Darwin I, un programma che realizza la selezione su stringhe di 32 bit ispirandosi alla risposta immunitaria.

Darwin I è il ritrovamento più importante. Edelman lo attribuisce a sé e a George N. Reeke jr. e rinvia a un lavoro del 1981, dunque anteriore di oltre dieci anni alla selezione negativa di Forrest e colleghi (1994).

## 2. Mappa per capitolo

Priorità: **A** fonte portante, **B** sostegno a una lezione, **C** approfondimento o esclusione.

| Capitolo | Pagine | Contenuto | Moduli | Priorità |
|---|---|---|---|---|
| Prefazione di Tononi | da XXI | Istruzionismo e selezionismo, dagli anticorpi al cervello | 4 | A |
| 1 | 5-27 | Requisiti delle teorie selettive, confronto fra le selezioni | 4, 6, 14 | A |
| 2 | 28-49 | Categorizzazione, critica dei modelli a elaborazione d'informazione | 4 | B |
| 3 | 50-80 | Degenerazione, Darwin I, rientro | 4, 6 | A |
| 4 | 83-120 | Molecole di adesione cellulare e repertorio primario | nessuno | C |
| 5 | 121-161 | Mappe neurali e competizione | 8 | C |
| 6 | 162-203 | Evoluzione dei sistemi distribuiti | nessuno | C |
| 7 | 204-236 | Regole sinaptiche, repertorio secondario | 6 | C |
| 8 | 239-274 | Azione e percezione | 2 | C |
| 9 | 275-309 | Categorizzazione e memoria | 6 | B |
| 10 | 310-330 | Darwin II, reti selettive e automi percettivi | 6 | B |
| 11 | 331-354 | Selezione, apprendimento, comportamento; nota su Ashby (p. 346) | 2 | B |
| 12 | 357-374 | Riassunto e previsioni | 14 | B |

## 3. Passi cardine

| Pagine | Passo | Uso |
|---|---|---|
| XXI-XXII | Pauling riteneva che l'antigene plasmasse l'anticorpo; Burnet propose che lo selezionasse da un repertorio già esistente | Apertura del modulo 4 |
| 12, 22 | I tre requisiti di un sistema selettivo | Moduli 4 e 14 |
| 22-23 | Il sistema immunitario soddisfa i tre requisiti | Modulo 4 |
| 55-58 | Ampiezza del repertorio, specificità, degenerazione distinta dalla ridondanza | Moduli 4 e 6 |
| 58-64 | Darwin I: struttura, tabelle 2 e 3, limiti | Moduli 4 e 6 |
| 69 | Il rientro è incompatibile con un sistema a elaborazione d'informazione dotato di flussi specifici | Modulo 2 |
| 359 | Istruzione e selezione poste come tesi alternative | Modulo 14 |

## 4. I tre requisiti come criterio di confronto

La colonna della biosfera e quelle informatiche sono elaborazioni del sito, ricavate rispettivamente dagli argomenti di Tyrrell e dalla letteratura sui sistemi immunitari artificiali.

| Requisito | Selezione naturale | Sistema immunitario | Antivirus a firme | Selezione negativa artificiale | Biosfera |
|---|---|---|---|---|---|
| Variazione indipendente dallo stimolo | mutazione, ricombinazione | repertorio anticorpale | assente: la firma deriva dal campione | rilevatori casuali | presente nelle specie |
| Interazione con un ambiente indipendente | comportamento, ecologia | circolazione dei linfociti | confronto con i file | confronto con i dati | presente |
| Amplificazione differenziale | riproduzione | moltiplicazione dei cloni | assente | assente; presente nella selezione clonale | assente a scala planetaria |

La tabella rende precisa l'obiezione di Tyrrell. I pianeti non si riproducono, dunque Gaia non soddisfa il terzo requisito. Chi intenda difenderla deve indicare un meccanismo diverso, come l'ordine spontaneo di Kauffman, la dinamica lontana dall'equilibrio di Nicolis e Prigogine o la selezione per sola sopravvivenza proposta da Lenton e colleghi.

Il parallelo fra istruzione e firme, e fra selezione e rilevatori casuali, offre inoltre una chiave storica: l'immunologia abbandonò il modello di Pauling per quello di Burnet, e la difesa informatica ha affiancato alle firme il riconoscimento delle anomalie.

## 5. Modello da realizzare e valori di controllo: Darwin I

Repertorio di 10.000 stringhe casuali di 32 bit. Uno stimolo è riconosciuto quando almeno 27 bit coincidono, per posizione e valore, con quelli di un elemento del repertorio. Gli elementi migliori sono replicati al posto di altri scelti a caso.

| Grandezza, prima dell'amplificazione | Libro, tab. 2 (p. 62) | Simulazione indipendente | Teoria, r = 1 − (1 − p)^N |
|---|---|---|---|
| Stimoli riconosciuti | 44% (controllo: 38%) | 42,7% | 43,2% |
| Media degli accoppiamenti per stimolo | 0,57 (controllo: 0,48) | 0,57 | 0,565 |

Con la stessa soglia, un repertorio di 1.000 stringhe riconosce il 5,9% degli stimoli e uno di 100.000 il 99,7%. La fase di amplificazione è ancora da realizzare; il libro riporta dopo di essa una media di 4,63 accoppiamenti per stimolo.

## 6. Figure animate proposte

| Figura | Modulo | Che cosa mostra |
|---|---|---|
| Pauling e Burnet | 4 | Lo stampo che si adatta all'antigene accanto al repertorio da cui l'antigene sceglie |
| Repertorio e soglia | 4 | La copertura cresce con il numero degli elementi e cala con la severità della soglia |
| Darwin I in azione | 6 | Accoppiamento, replicazione, riconoscimento di stimoli affini |
| Tabella dei requisiti | 14 | Ogni sistema acceso o spento sui tre requisiti |

Darwin I può entrare nel laboratorio con lo stesso ambiente della selezione negativa, poiché entrambi operano su stringhe di bit. Il primo riconosce ciò che somiglia a uno stimolo già incontrato, la seconda ciò che differisce dal proprio.

## 7. Cautele

- **Statuto darwiniano della teoria.** Crick la criticò nel 1989 perché non vi trovava un'analogia valida con la selezione naturale; il curatore ne riferisce a p. 54, insieme alle risposte. Fernando, Szathmáry e Husbands (2012, <https://doi.org/10.3389/fncom.2012.00024>) la definiscono selezionista e tuttavia non propriamente darwiniana, poiché mancano unità che si replichino trasmettendo informazione.
- **Rapporto con la cibernetica.** Edelman respinge la descrizione del cervello come elaboratore d'informazione e distingue il rientro dalla retroazione ordinaria (p. 171 e glossario, p. 401). Il sito deve presentarlo come interlocutore critico della tradizione cibernetica.
- **Ambito.** Darwin I ha valore euristico e ignora quasi tutte le proprietà del sistema nervoso, come l'autore precisa a p. 64.

## 8. Stato della lettura

- Il PDF, di 532 pagine, è una scansione priva di testo. È stato eseguito il riconoscimento ottico in italiano, per circa 185.000 parole, bibliografia e indici compresi.
- Sono stati letti per esteso l'indice, parte delle prefazioni, le pagine 12, 22, 52-55 e 57-64 e altri passi della sezione 3. I capitoli da 4 a 9 sono mappati in base all'indice.
- Formule e tabelle vanno controllate sull'immagine della pagina prima dell'uso.
