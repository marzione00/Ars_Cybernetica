# Struttura del progetto

```
README.md               presentazione
LICENSE, LICENSES/      testi delle licenze; REUSE.toml dice quale vale per ogni file
CITATION.cff            dati per la citazione
.github/                controlli automatici, pubblicazione, segnalazioni di sicurezza
site/                   il sito: tutto ciò che viene pubblicato, e soltanto questo
docs/                   documentazione
tests/                  prove automatiche: unit/, browser/, e support/, ciò che più prove usano
tools/                  comandi per costruire, controllare e aggiornare
package.json, *.toml    strumenti di chi modifica il codice: il sito non ne dipende
```

`site/` è una cartella di file statici che si può copiare su qualunque server. Le pagine HTML sono scritte da `tools/pages.mjs` a partire dai manoscritti e sono conservate nella repository, così la pubblicazione non richiede costruzione.

## Il sito

```
site/index.html, lab.html, crediti.html    ingresso, fucina, crediti
site/gioco-della-vita.html                 Ludus Vitae, con atlante-delle-regole.html, museo-dei-periodi.html e duello.html
site/lampade.html                          «Le lampade di Kauffman»
site/pianeta.html                          «Laboratorio planetario»
site/gioco.html                            «Coabitanti»
site/isola.html                            «Insula Nova»
site/lessico.html                          il lessico
site/proprio/index.html                    un capitolo, con il suo percorso
site/en/                                   le stesse pagine in inglese
site/content/it/, en/                      chapters/, i manoscritti; la guida della fucina
site/assets/                               il codice delle pagine
site/sw.js                                 uso senza rete e impronte dei file conservati
site/SHA256SUMS                            impronte di tutti i file pubblicati
```

Ogni cartella di `site/assets/` conosce soltanto quelle che la precedono in questa tabella; una prova lo controlla (`tests/unit/modules.test.mjs`).

| Cartella | Contenuto |
|---|---|
| `common/` | lingue, elementi della pagina, numeri, Markdown e formule, uso senza rete, regola sulle pagine che possono mostrare la fucina, tema, intestazione con i menu dei capitoli e dei laboratori; gli stili di ogni pagina, in `theme.css`, e quelli delle pagine con un titolo e un testo, in `page.css` |
| `system/` | il linguaggio e i calcoli: `words`, `expressions`, `compile`, `functions` (con `string-functions`, `network-functions`, `office-functions`, `race-functions`, `search-functions`, `lamp-functions`, `life-functions`, `world-functions`, `population-functions`, `community-functions` e `assembly-functions`), `strings`, `network`, `outbreak`, `office`, `race`, `versions`, `homeostat`, `lamps`, `life`, `forms`, `noise`, `worlds`, `populations`, `communities`, `spectrum`, `assembly`, `values`, `demands`, `random`, `budget`, `run`, `loop` |
| `figures/` | le figure, una cartella per capitolo; `engine/` contiene ciò che hanno in comune: la scena isometrica, il foglio piano, gli assi, la cornice con i comandi |
| `machine/` | un programma al lavoro: cursori, passi, viste, valori. È lo stesso componente nei capitoli e nella fucina |
| `chapters/` | elenco dei capitoli, lettura dei manoscritti, pagina di un capitolo, commenti, verifica degli esercizi |
| `lab/` | la fucina: scelta del capitolo, editor, esempi, esercizi, guida, condivisione |
| `play/` | ciò che i laboratori hanno in comune: come si apre una pagina, i menu, i pannelli, le tavole, il movimento, la misura e i colori delle tele, i suoni; `scene.mjs` e `scene.css`, le pagine a tutto schermo; `sheet.mjs` e `sheet.css`, i fogli che vi si aprono sopra |
| `relief/` | il disegno in rilievo con WebGL 2: `gl`, la scheda grafica; `space`, vettori e matrici; `light`, la notte e il giorno; `ground`, le colonne e il tappeto che le sostituisce da lontano; `sea`, `smoke` e `clouds`; `shapes` e `bodies`, ciò che sta sul terreno; `finish`, l’ultima mano; `camera`, l’occhio del lettore; `stage`, l’ordine del disegno |
| `life/` | Ludus Vitae. L’isola: `main` unisce le parti, `island` è la forma della riva, `relief` e `tiles` i due disegni, `course` il tempo, `timeline` la sua linea, `hand` e `collection` le figure in mano, `rule` e `people` la regola e gli abitanti (contati da `census`), `clearing` la radura di una sfida, `address` la condivisione. Le sfide stanno in `trail/`: `regions`, i dati delle sessanta, senza altro codice; `referee`, che cosa si chiede e le tre misure; `records`, le misure migliori, scritte da `tools/challenges.mjs`; `charges`, i testi; `trail`, lo svolgersi di una sfida; `challenges`, i loro quattro generi; `daily`, quella del giorno; `composed` e `composer`, l’indirizzo e il banco di quelle composte da un lettore; `progress`, ciò che il browser conserva; `chart`, la carta delle regioni; `desk`, il pannello che le unisce. Le altre stanze: `atlas` con `rules.json`, `museum` con `periods`. `picture` e `alive` disegnano in piccolo |
| `duel/` | Il duello di Ludus Vitae: `rules`, le regole e la partita; `rivals`, chi gioca da sé; `main`, la pagina, che usa i due disegni dell’isola |
| `lamps/` | «Le lampade di Kauffman»: `net`, dove conduce una rete; `wood`, `logbook` e `basins`, i tre disegni; `rule`, la regola di una lampada; `crowd`, le molte reti |
| `planet/` | «Laboratorio planetario»: il modello, il globo, i comandi, le frasi che concludono una storia |
| `game/` | «Coabitanti». Le regole: `laws`, le leggi della partita libera e ciò che gli scenari hanno in comune; `ages`, le leggi dei dieci scenari; `rules`, l’isola e il clima; `moves`, le azioni; `mutations`, ciò che una specie acquisisce; `breath`, la fine del turno; `goals`, i sigilli; `session`, la partita come elenco di decisioni; `rivals`, chi gioca da sé; `forecast`, ciò che si può prevedere; `moments`, ciò che merita un annuncio; `trials`, le partite senza lettore. L’isola: `land`, il terreno; `creatures`, le specie; `settlers`, il posto di ogni colonia; `relief` e `flat`, i due disegni; `scenery`, ciò che nel primo sta sul terreno e passa nell’aria; `mood`, il cielo e il mare secondo lo stato dell’aria. La pagina: `main` unisce le parti, `course` è lo svolgersi della partita nel tempo, `asking` ciò che si chiede a una persona, `track` la pista, `hand` le mutazioni offerte, `meters` gli indicatori di uno scenario, `herald` gli annunci, `sheets` l’elenco delle età, l’apertura e il finale, `history`, `tale` e `words` i testi, `record` i sigilli conservati, `score` i suoni, `air`, `people` e `story` i pannelli, `setup` la preparazione, `guide` la partita guidata, `saved` quella conservata |
| `insula/` | «Insula Nova». Il modello: `land`, la forma dell’isola e i vicini di ogni posto; `species`, chi vi può vivere; `plants`, `beasts`, `pests`, `shore` e `insects`, una stagione di ciascun gruppo; `visitors`, chi arriva e chi viene tolto; `mishaps`, le sventure; `world`, lo stato dell’isola e la pagina di ogni anno; `measures`, medie e confronti; `experiments`, gli otto esperimenti e il modo di riconoscerne i passaggi. Il disegno: `paints`, i colori dei posti; `shapes` e `scenery`, ciò che vi cresce e vi cammina; `relief` e `flat`, i due disegni. La pagina: `main` unisce le parti, `course` è il tempo delle due isole, `panels` e `trends` i pannelli, `sheets` i fogli, `words` e `history` i testi, `record` gli esperimenti compiuti |
| `lexicon/` | la ricerca nel lessico, le cui voci sono in `tools/lexicon/` |
| `home/` | pagina di ingresso, con lo spaccato dell’isola, e lo stile dei crediti |

## Come nasce la pagina di un capitolo

1. `tools/pages.mjs` avvia un processo per lingua e prepara con `tools/dom.mjs` il poco di documento che serve ai disegni.
2. `tools/pages/chapter.mjs` legge il manoscritto, disegna le figure nel loro ultimo momento, esegue i programmi e scrive risultati e testo nella pagina. A questo punto il capitolo si legge per intero, anche senza JavaScript.
3. Nel browser `chapters/chapter.mjs` sostituisce una figura con la sua versione animata, e un banco con la sua macchina, quando si avvicinano alla parte visibile.

## Che cosa succede quando si esegue un programma

1. `Machine.load()` passa il testo a `compile()`, che restituisce le istruzioni oppure un errore con la riga. `words` divide il testo, `expressions` legge le espressioni, `compile` le dichiarazioni.
2. `run()` calcola ciò che non dipende dal tempo, poi l’evoluzione, e conserva i confronti fra stringhe con il loro esito. Un `Budget` conta il lavoro e lo ferma al limite.
3. `stepsOf()` divide il programma in passi. Le viste ricevono un passo e il risultato e restituiscono `{ node, update }`: nessuna rifà i calcoli.
4. `story()` scrive la frase del passo.

## Le due lingue

| Che cosa | Italiano | Inglese |
|---|---|---|
| Pagine | `tools/pages/`, con le due versioni accanto: `both('testo', 'text')` | |
| Testi del codice | nel codice, segnati con `` it`…` `` | `site/assets/common/texts-en.mjs` |
| Capitoli e guida | `site/content/it/` | `site/content/en/`, con gli stessi nomi di file |

I parametri della fucina si leggono in entrambe le lingue: `capitolo` o `chapter`, `banco` o `bench`, `esercizio` o `exercise`.
