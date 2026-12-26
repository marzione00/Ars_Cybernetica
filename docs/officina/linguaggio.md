# Il linguaggio dell’officina

Un programma descrive un sistema con poche istruzioni, ciascuna chiusa da un punto e virgola. Le parole sono le stesse nelle due lingue. Due barre `//` introducono un commento, `/* … */` ne racchiude uno più lungo.

| Istruzione | Significato |
|---|---|
| `param "soglia" r = 8 in 4..12;` | una costante con un cursore; il nome fra virgolette e l’intervallo si possono omettere |
| `let D = mature(400, S, 8);` | un valore; se dipende da uno stato lo segue nel tempo |
| `state x = 0.1;` | una grandezza che cambia, con il suo inizio |
| `x' = x * (1 - x);` | la sua velocità |
| `run 40;` | la durata |
| `seed 3;` | l’inizio della successione dei numeri casuali, 1 se manca |
| `show "quota" seen(D, X, 8);` | un valore da mostrare; se dipende da uno stato, quello alla fine |

Un nome si dichiara prima di usarlo e una volta sola. Un parametro con estremi e valore interi, e più largo di uno, si muove per numeri interi.

**Operazioni**, dalla più forte: `^` (da destra), il segno `-`, `*` e `/`, `+` e `-`, i confronti `< <= > >= == !=`, che valgono 1 o 0. `t` è il tempo, `pi` è π.

**Stringhe.** Un insieme di stringhe ha una lunghezza comune, da 2 a 32 bit. L’elenco delle funzioni, con un esempio per ciascuna, è nella guida dell’officina e in `site/assets/system/functions.mjs`. Il lavoro sulle stringhe non può comparire in una velocità né in un valore che cambia nel tempo: si calcola prima, con `let`.

**Reti.** `grid`, `web` e `hubs` costruiscono una rete di macchine, `rewire`, `protect` e `protecthubs` la modificano. `outbreak` e `alarm` vi fanno correre una scheda e ne danno il corso, che `struck`, `peak` e `lasts` misurano. Una rete ha da 4 a 2.000 macchine.

**Uffici.** `office` descrive un ufficio di rilevatori, `patience` ne alza la soglia di allarme, `memory` vi riserva dei posti. `traffic` descrive le schede della nave che gli passano davanti, `renew` ne sostituisce una parte ogni giorno, `visits` vi aggiunge schede estranee, e si può ripetere. `serve` li mette insieme e dà il servizio, che `trial`, `kept`, `mistakes`, `found` ed `ever` misurano. Un ufficio ha fino a 1.000 rilevatori, un servizio fino a 2.000 giorni.

**Limiti.** 40.000 caratteri, 200 istruzioni, numeri fino a $10^{12}$, 10.000 stringhe per insieme, 400.000 candidati per una selezione. Il lavoro di un’esecuzione si misura in confronti fra stringhe e ne ammette 100 milioni; le altre operazioni hanno un costo proporzionato, scritto in `site/assets/system/budget.mjs`. Oltre, il programma si ferma con un messaggio.

**Errori.** Ogni errore porta il numero della riga e, quando è possibile, un suggerimento.
