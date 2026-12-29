# Sviluppo

Guida per chi modifica il codice. Dove si trova ogni cosa è in [Struttura del progetto](struttura.md).

## Preparazione

Servono Node.js 22.22.2 o successivo e Python 3.12 o successivo.

```sh
npm ci
python3 -m pip install -r tests/requirements.txt
python3 -m playwright install chromium
```

Le ultime due righe servono per le prove nel browser e per controllare il codice Python.

## Comandi

| Comando | Effetto |
|---|---|
| `npm run format` | mette in ordine JavaScript, CSS e Python |
| `npm run refresh` | riscrive ciò che si ricava da altro: traduzioni in ordine, pagine, impronte |
| `npm run check` | controlla forma, regole, prove unitarie e impronte: è ciò che fa GitHub a ogni proposta |
| `npm test` | soltanto prove unitarie e impronte, qualche minuto |
| `node --test tests/unit/life.test.mjs` | una sola prova, mentre si lavora |
| `python3 tools/check.py --browser` | anche le prove in Chromium |
| `python3 tools/check.py --browser reading offline` | soltanto le prove indicate |
| `python3 tests/browser/engines.py firefox` | le prove in Firefox, con `pip install selenium` e geckodriver; `FIREFOX` e `GECKODRIVER` indicano gli eseguibili |
| `xvfb-run -a python3 tests/browser/engines.py webkit` | le stesse in WebKit, il motore di Safari, con il pacchetto `webkit2gtk-driver` di Debian e Ubuntu |

`npm run refresh` chiama tre strumenti, che si possono usare anche da soli: `tools/translations.mjs` ordina `texts-en.mjs` ed elenca le traduzioni mancanti; `tools/pages.mjs` scrive le pagine delle due lingue; `tools/verify_release.py --refresh` riscrive impronte, attributi `integrity`, mappa delle importazioni e politica che la ammette. Serve dopo **ogni** modifica a `site/`: senza, il browser rifiuta i file cambiati. `python3 tools/symbols.py` ridisegna i simboli dei capitoli.

## Modifiche frequenti

**Una frase di un capitolo.** Si corregge nei due manoscritti, poi `npm run refresh`: [Scrivere un capitolo](scrivere-un-capitolo.md).

**Una frase del codice.** Si scrive in italiano, segnata con `` it`…` ``; `${…}` indica un valore. La traduzione si aggiunge in `common/texts-en.mjs`, in un punto qualunque: la chiave è il testo italiano, con `{0}`, `{1}` al posto dei valori. `npm run refresh` si ferma e le elenca finché ne manca una, poi le mette in ordine.

**Una pagina.** I modelli sono in `tools/pages/`. Le pagine non contengono script né stili nel testo: la politica di sicurezza li rifiuta.

**Una funzione del linguaggio.** Una voce nel file di `system/` che riunisce le funzioni dello stesso genere, come `string-functions.mjs` o `life-functions.mjs`, con ciò che riceve, un esempio e una frase. La guida e le prove la trovano da sole.

**Una vista.** Un file in `machine/` con una funzione che riceve il passo e la macchina e restituisce `{ node, update }`: `update(quota)` disegna il movimento, da 0 a 1. Va collegata in `VIEWS` di `machine/machine.mjs`.

**Una figura.** Un file nella cartella del suo capitolo, in `figures/`, che esporta `figure()` e restituisce `{ scene, steps, show }`; `steps` è un elenco di frasi, una per momento. `Scene` disegna in isometria, `Sheet` in piano. `show(k, t)` dispone la scena nel momento `k` mentre `t` va da 0 a 1 e dipende soltanto dai suoi argomenti. Una riga in `figures/index.mjs` le dà il nome con cui la chiamano i manoscritti. Una figura senza momenti restituisce soltanto `scene`: `figures/immunity/cost.mjs` è un buon modello.

**Un capitolo.** Una voce in `chapters/chapters.mjs` e i due manoscritti. Pagine, menu, fucina, impronte e prove lo trovano da soli; i numeri citati nella prosa vanno raccolti in una prova del capitolo, come `tests/unit/chapter-06.test.mjs`.

**Un laboratorio.** Una voce in `LABS` di `tools/pages/frame.mjs`, la pagina in `tools/pages/labs.mjs`, o con `scenePage()` di `unit.mjs` se riempie la finestra, una cartella di `site/assets/` con `main.mjs` e un foglio di stile che portano il nome del laboratorio. La cartella va aggiunta all’ordine di `tests/unit/modules.test.mjs` e alla tabella di [Struttura](struttura.md), le due pagine all’elenco `PAIRS` di `tests/unit/pages.test.mjs`. Ciò che serve anche agli altri laboratori sta in `play/`.

**Un esperimento di Insula Nova.** Una voce in `insula/experiments.mjs`, con l’isola di partenza, l’intervento che l’isola di controllo non subisce e i passaggi, e una voce con lo stesso nome in `insula/history.mjs`, con i testi. Le prove lo ripetono su tre isole, e se un passaggio non giunge a termine lo dicono.

**Una voce del lessico.** Nei file di `tools/lexicon/`, uno per campo: nome, significato e corrispondenze nelle due lingue, le sezioni che la spiegano, le voci vicine. La pagina la mette al posto che le spetta nell’alfabeto di ciascuna lingua, e i capitoli citati la elencano alla fine.

**Una scena in rilievo.** Un’isola è un elenco di altezze, colori e luci, un posto dopo l’altro, che `lay()` di `relief/stage.mjs` passa alla scheda grafica; `show()` le passa ciò che cambia. Dove il browser imita la scheda con un programma, il disegno in rilievo si apre soltanto a richiesta, e la pagina ne ha sempre uno piano. Le pagine che ne hanno una condividono `play/scene.mjs` e `play/scene.css`.

**L’atlante e il museo.** `node tools/atlas.mjs` ricalcola le 8.192 regole in un quarto d’ora. `tools/periods.c` cerca figure per il museo, e `tools/periods.mjs` controlla quelle trovate e le scrive in `life/periods.mjs`: i comandi sono in testa ai due file.

**Le sfide di Ludus Vitae.** Una sfida nuova si aggiunge in `life/trail/regions.mjs`, con i suoi testi in `charges.mjs`. `node tools/challenges.mjs nome` ne cerca le soluzioni migliori con `tools/challenges.c`, che richiede un compilatore, e scrive le misure in `records.mjs` e le soluzioni in `tests/unit/answers.json`. Le prove le rigiocano con il codice del sito. Senza nomi la ricerca riguarda tutte, e dura una decina di minuti.

## Convenzioni

- Nomi e commenti sono in inglese; le frasi per chi usa il sito, i documenti e i messaggi degli strumenti in italiano.
- Ogni file comincia con un commento che dice a che cosa serve. Gli altri commenti spiegano un motivo.
- Un testo entra nella pagina come testo, con `el()` di `common/dom.mjs`. `innerHTML` ed `eval` non si usano, e il browser li rifiuta.
- I calcoli non conoscono la pagina. Una figura che mostra un numero lo calcola con le funzioni di `system/`.
- La forma del codice la decidono Prettier, ESLint e Ruff. ESLint limita anche la complessità di una funzione, l’annidamento, il numero dei parametri e, nel sito, la lunghezza: una funzione che supera le misure si divide.
- Un’operazione nuova del linguaggio dichiara il proprio costo con `spend()` prima di cominciare.

## Prove

| Prova | Che cosa controlla |
|---|---|
| `unit/system` | il linguaggio e i calcoli, confrontati con i risultati pubblicati, con la teoria e con procedimenti più lenti |
| `unit/robustness` | programmi ostili o composti a caso, numeri estremi, limiti di calcolo, testi casuali di Markdown |
| `unit/network`, `unit/office`, `unit/race`, `unit/homeostat` | reti e contagi, uffici, specie in corsa, omeostati, confrontati con la teoria e con le proprie regole |
| `unit/chapter-01` … `unit/chapter-18` | i numeri citati nella prosa di ciascun capitolo |
| `unit/life`, `unit/lamps` | il censimento delle figure e la memoria degli stati; i bacini, le regole e gli errori delle reti di lampade |
| `unit/ludus`, `unit/trail`, `unit/duel` | gli indirizzi, anche guasti, il tempo che torna indietro, i numeri dell’atlante e del museo; le soluzioni di ogni sfida con le loro misure, la sfida del giorno, quelle composte; le regole e l’equilibrio del duello |
| `unit/game`, `unit/scenario`, `unit/ages`, `unit/guide`, `unit/matches` | le regole di «Coabitanti» e le mosse più insensate; le leggi, i sigilli e l’equilibrio delle dieci età; la partita guidata, che accade come è scritta; le partite senza lettore citate nel capitolo 18 |
| `unit/planet` | il modello di «Laboratorio planetario» |
| `unit/insula` | il modello di «Insula Nova»: l’ordine degli arrivi, gli otto esperimenti ripetuti su isole diverse, il prelievo, la persistenza secondo la superficie |
| `unit/lexicon` | le voci del lessico nelle due lingue, e ogni loro rimando |
| `unit/chapters` | programmi, esercizi, corrispondenza fra le due lingue, figure in ogni momento |
| `unit/notes` | un commento per ogni istruzione |
| `unit/i18n`, `unit/pages`, `unit/modules` | traduzioni, politica delle pagine, collegamenti, classi degli stili, dipendenze |
| `unit/portal` | le pagine che possono mostrare la fucina in una finestra |
| `browser/reading` | la pagina di ingresso, i capitoli e la fucina usati come fa chi legge, anche sul telefono e senza JavaScript |
| `browser/figures` | ogni figura percorsa per intero nelle due lingue, dentro la propria cornice |
| `browser/cohabitants` | «Coabitanti»: le dieci età giocate fino in fondo, la partita guidata con la tastiera, partite intere con una e con quattro persone, quella ripresa, le copie guaste, il disegno in rilievo |
| `browser/ludus` | Ludus Vitae: sassi e figure con la tastiera e con il mouse, il tempo nei due sensi, l’indirizzo da condividere, le sessanta sfide risolte, quella del giorno, una composta e mandata, una partita del duello, l’atlante, il museo, il disegno in rilievo, il dito |
| `browser/insula` | «Insula Nova»: gli otto esperimenti dal primo passaggio al confronto, un’isola libera con la sua isola di controllo, una memoria guasta, il disegno in rilievo, il telefono |
| `browser/labs` | le lampade di Kauffman, con la tastiera, il mouse e il dito; il pianeta da costruire e le sue storie |
| `browser/english` | nessuna parola italiana nelle pagine inglesi |
| `browser/accessibility` | regole di axe-core nei due temi e a due larghezze, uso con la tastiera |
| `browser/attacks` | testi e programmi ostili, cornici, ogni modulo della fucina modificato |
| `browser/offline` | uso senza rete, copie alterate, passaggio a una versione nuova |

Prima di proporre una versione si eseguono tutte e si aggiorna il [rapporto di collaudo](collaudo/rapporto.md).
