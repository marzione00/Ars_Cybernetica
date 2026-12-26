# Come è protetta l’officina

Un programma scritto nell’editor è letto da un compilatore del sito, che ne ricava un elenco di istruzioni. Nessuna parte del testo diventa codice JavaScript, marcatura o richiesta alla rete. Un programma ricevuto con un collegamento viene mostrato nell’editor e non viene calcolato finché non si preme **Esegui**.

- **Politica delle pagine.** Tutte le pagine hanno la stessa Content Security Policy: script, stili, immagini e connessioni soltanto dal sito; nessuno stile nel testo; nessuna cornice, nessun modulo da inviare, nessun oggetto incorporato. Il solo script nel testo è la mappa delle importazioni, che contiene dati e non istruzioni: la politica la ammette attraverso la sua impronta.
- **Testi.** `require-trusted-types-for 'script'` fa rifiutare dal browser ogni testo che diventerebbe marcatura o codice. La sola regola, in `site/assets/common/guard.js`, ammette `sw.js` e un analizzatore che non esegue nulla. Dei manoscritti si copiano nella pagina soltanto gli elementi di un elenco chiuso; degli attributi restano quelli che dispongono le formule.
- **Integrità.** Ogni script e ogni foglio di stile delle pagine ha la propria impronta (SRI). La mappa delle importazioni contiene quella di tutti i moduli che la pagina carica, compresi quelli chiesti da altri moduli e le figure: il browser rifiuta quello che non corrisponde. `site/SHA256SUMS` contiene l’impronta di tutti i file pubblicati.
- **Copie nel browser.** `site/sw.js` conserva i file del sito e ne controlla l’impronta ogni volta che li usa: una copia alterata viene scaricata di nuovo.
- **Limiti.** Testo, istruzioni, stringhe, numeri, annidamento e lunghezza dei collegamenti hanno un massimo. Ogni operazione dichiara il proprio costo prima di cominciare (`site/assets/system/budget.mjs`), e un programma che supera il totale termina con un messaggio. Ripetizioni e curve procedono un campione o un punto alla volta, così la pagina risponde ai comandi.
- **Nomi.** Parametri, valori e stati sono conservati in oggetti `Map`: un nome come `__proto__` o `constructor` non raggiunge gli oggetti di JavaScript.
- **Cornici.** Dentro la pagina di un altro sito l’officina non si avvia. Fa eccezione il sito dell’autore, riconosciuto dai suoi due indirizzi (`site/assets/common/portal.mjs`).

La mappa delle importazioni con le impronte è stata provata in Chromium; gli altri browser che non la conoscono la ignorano e caricano i moduli dal sito senza questo controllo.

[Privacy](../privacy.md) · [Modello delle minacce](minacce.md) · [Configurazione](configurazione.md)
