# Scrivere un capitolo

Registro, impianto e convenzioni sono nella [guida di stile](stile.md). Qui si trova il formato dei manoscritti, che stanno in `site/content/it/chapters/` e `site/content/en/chapters/`, con lo stesso nome nelle due lingue: due cifre, un trattino, il percorso della pagina (`04-proprio.md`).

## Intestazione

```
---
sottotitolo: Cronache di Themis · Il Timo
apertura: Quando la pompa della terza serra cominciò a versare acqua nelle ore sbagliate, …
copertina: porto
---
```

`copertina` è il nome di una figura. Titolo, parte, simbolo e domanda del capitolo stanno in `site/assets/book/chapters.mjs`; un capitolo entra nel sito quando la sua voce riceve `ready: true`.

## Sezioni e testo

Una sezione comincia con `## Titolo {#nome}`; i nomi sono uguali nelle due lingue, perché il cambio di lingua conserva il punto di lettura. Il testo è Markdown con formule fra `$…$` e `$$…$$`. Le formule isolate sono numerate da sole. La virgola decimale si scrive `{,}`.

## Blocchi

| Blocco | Contenuto |
|---|---|
| ` ```figura nome=stampo ` | la didascalia; la figura è una di `site/assets/figures/index.mjs` e riceve il numero dalla posizione |
| ` ```banco nome=lacune titolo="…" vista=strings ` | un programma, che nella pagina diventa un esperimento con i suoi cursori |
| ` ```laboratorio nome=life ` | un rimando a una delle pagine interattive elencate in `tools/book/frame.mjs`; il testo dice che cosa vi si può fare |
| ` ```calcolo titolo="…" ` | testo aperto dal livello matematico |
| ` ```avanzato titolo="…" ` | testo aperto dal livello avanzato |

Le viste sono `strings`, `map`, `office`, `race`, `needles`, `lamps`, `garden`, `worlds`, `time`, `phase`, `loop` e `curve`. Un programma comincia con un commento che dice a che cosa serve, seguito da una riga vuota, e ha un commento sopra ogni istruzione. Un commento è una frase compiuta. I parametri portano fra virgolette il nome che si legge accanto al cursore.

## Esercizi

Un esercizio comincia con `### Esercizio: Titolo {#nome}`, in inglese `### Exercise: …`. Seguono il testo e i blocchi.

| Blocco | Contenuto |
|---|---|
| `suggerimento` | uno o più, mostrati uno alla volta |
| `risposta` | la soluzione ragionata di un esercizio da svolgere a mano |
| `inizio`, `soluzione`, `sbagliata` | i programmi di un esercizio dell’officina; `sbagliata` è una risposta plausibile che la verifica deve respingere |
| `regola vieta="…" richiede="…"` | un’espressione regolare da escludere o da pretendere, con il messaggio |

La verifica confronta ciò che i due programmi calcolano: con `confronta=valori`, che è il caso ordinario, le medie dei valori mostrati su ventiquattro campioni; con `confronta=andamento` il corso degli stati.

## Numeri citati

Ogni numero della prosa che proviene da un banco va aggiunto alla prova del capitolo, per esempio `tests/unit/chapter-07.test.mjs`, accanto al calcolo che lo produce. Quando una figura richiede centinaia di simulazioni, i valori si conservano in un modulo (`figures/memory/measured.mjs`) e la prova le ripete. Se il programma cambia, la prova indica quale frase correggere.

## Alla fine

`npm run format`, `npm run refresh`, `npm run check`, poi le prove nel browser. Rileggere il capitolo una volta senza comandi e una volta su carta.
