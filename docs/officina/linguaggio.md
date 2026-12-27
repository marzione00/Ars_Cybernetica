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

**Uffici.** `office` descrive un ufficio di rilevatori, `patience` ne alza la soglia di allarme, `memory` vi riserva dei posti. `traffic` descrive le schede dell’isola che gli passano davanti, `renew` ne sostituisce una parte ogni giorno, `visits` vi aggiunge schede estranee, e si può ripetere. `serve` li mette insieme e dà il servizio, che `trial`, `kept`, `mistakes`, `found` ed `ever` misurano. Un ufficio ha fino a 1.000 rilevatori, un servizio fino a 2.000 giorni.

**Versioni di una scheda.** `versions(M, r)` scrive una scheda finché ogni altra versione sarebbe riconosciuta da una delle precedenti; `M` è una sola stringa, che segna con 1 le posizioni che possono cambiare, sedici al massimo.

**Specie.** `species(s, N, K)` descrive un gruppo di `s` specie con `N` caratteri e `K` legami interni. `race(A, B, C, d)` fa correre due gruppi per `d` generazioni, dove `C` caratteri di ciascuna altra specie pesano su ogni carattere. `fitness(R, 1)` e `fitness(R, 2)` danno l’adattamento medio dei due gruppi, `settled(R)` dice se la corsa si è fermata. Una corsa ha fino a 16 specie, 24 caratteri e 5.000 generazioni.

**Omeostato.** `homeostat(n, c, g, h)` osserva per `h` ore `n` unità che si spingono a vicenda, ciascuna attraverso una quota `g` dei collegamenti possibili, con una forza estratta fra `-c` e `c`. `jumps(H)` conta i cambiamenti dei collegamenti, `calm(H)` dice se nell’ultimo terzo del tempo non ve ne sono stati. Le unità sono dodici al massimo, le ore 5.000.

**Lampade.** `lamps(n, K, p, t)` segue per `t` rintocchi `n` lampade, ciascuna delle quali ne osserva `K` altre secondo una regola casuale che risponde «accesa» con probabilità `p`. `still(L)` è la quota di lampade che non cambiano nella seconda metà del tempo, `cycle(L)` la lunghezza del ciclo, o zero se non è stato ancora percorso, `touched(L)` la quota di lampade diverse alla fine se a metà del tempo se ne inverte una. Le lampade sono 400 al massimo, i rintocchi 1.000, le lampade osservate otto.

**Gioco della vita.** `life(n, p, t, w)` segue per `t` generazioni un reticolo quadrato di `n` righe, che si richiude su sé stesso, occupato all’inizio con probabilità `p`; a metà del tempo una parte `w` dei posti viene invertita. `hexlife(n, p, t, w)` fa lo stesso sugli esagoni con la regola di Bays, e richiede un numero pari di righe. `alive(V, t)` è la quota dei posti occupati alla generazione `t`, `quiet(V)` la generazione dalla quale la figura si ripete, o zero, `same(V)` la quota dei posti occupati prima dell’inversione e di nuovo alla fine. Le righe sono 100 al massimo, le generazioni 3.000.

**Pianeti.** `worlds(n, q, d, r)` segue per tre miliardi di anni `n` pianeti. Le retroazioni di ciascuno sono estratte a sorte con forza `q`, gli accidenti hanno grandezza `d`, e `r` è una regolazione comune che richiama la temperatura verso i venticinque gradi. Un pianeta che esce dall’intervallo fra −10 e 60 gradi è perduto. `lived(Z)` è la quota dei pianeti rimasti abitabili, `again(Z)` la quota di questi che riesce ancora quando la storia viene ripetuta con le stesse retroazioni e altri accidenti. I pianeti sono 300 al massimo.

**Limiti.** 40.000 caratteri, 200 istruzioni, numeri fino a $10^{12}$, 10.000 stringhe per insieme, 400.000 candidati per una selezione. Il lavoro di un’esecuzione si misura in confronti fra stringhe e ne ammette 100 milioni; le altre operazioni hanno un costo proporzionato, scritto in `site/assets/system/budget.mjs`. Oltre, il programma si ferma con un messaggio.

**Errori.** Ogni errore porta il numero della riga e, quando è possibile, un suggerimento.
