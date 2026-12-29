# Modello delle minacce

## Confini

Chi legge, il browser, GitHub Pages che serve file statici. Il progetto non ha server propri, autenticazione, archivio remoto o segreti. Va protetto ciò che il sito mostra ed esegue nel browser di chi studia; l’account GitHub dell’autore è il punto da cui dipende tutto il resto.

| Minaccia | Controlli | Che cosa resta |
|---|---|---|
| Accesso all’account o alla repository | nessun segreto nel codice; flussi con permessi minimi e azioni fissate a un commit | protezione dell’account e regole sul ramo `main`: [Configurazione](configurazione.md) |
| File alterati sul server o durante il trasporto | HTTPS; impronta di ogni script, di ogni foglio di stile e di ogni modulo importato, scritta nella pagina; impronte in `sw.js` | chi può cambiare insieme pagina e impronte passa inosservato; un browser che non conosce le impronte nella mappa delle importazioni controlla soltanto lo script iniziale e gli stili |
| Programma o collegamento ostile | il testo resta testo; Trusted Types; il programma ricevuto non parte da solo; un costo dichiarato per ogni operazione e un massimo per esecuzione | dopo che si è premuto Esegui, un programma ai limiti previsti può occupare il processore per qualche secondo |
| Figura ostile, in un indirizzo o nell’archivio del browser | si legge soltanto se ha per intero la forma prevista, `site/assets/life/address.mjs` e `collection.mjs`; numeri e lunghezze hanno un massimo, e una figura non può fare altro che posare sassi | nessuno |
| Elenco degli esperimenti di «Insula Nova» alterato nell’archivio del browser | restano soltanto i nomi che esistono, `site/assets/insula/record.mjs` | nessuno |
| Partita di «Coabitanti» alterata nell’archivio del browser | si ricomincia dalle sue decisioni, e ciascuna deve essere una mossa permessa, `site/assets/game/saved.mjs` | nessuno |
| Pagina che incornicia il sito | la fucina non si avvia; fa eccezione il sito dell’autore, che la mostra in una propria finestra (`site/assets/common/portal.mjs`) | ingresso, capitoli e crediti si vedono comunque: non contengono dati né azioni da carpire |
| Altro sito della stessa origine | le copie si usano soltanto se l’impronta coincide | può cancellarle, cambiare il tema o registrare un proprio service worker su un percorso superiore: soltanto un dominio dedicato separa i siti |
| Strumenti di sviluppo compromessi | `package-lock.json` con impronte, `npm ci --ignore-scripts` nei flussi, versioni esatte | aggiornamenti da valutare prima di accettarli |
| Uso dei programmi come strumento di sicurezza | avviso nella pagina dei crediti; stringhe astratte di 32 bit al massimo, nessun accesso ai file | nessuno |

Trusted Types agisce nei browser che lo comprendono; negli altri resta la politica di sicurezza, che vieta comunque script nel testo e codice costruito da stringhe.

Le prove corrispondenti sono `tests/browser/attacks.py`, `tests/browser/offline.py`, `tests/unit/pages.test.mjs` e `tests/unit/robustness.test.mjs`. Nessuna prova dimostra l’assenza di difetti.
