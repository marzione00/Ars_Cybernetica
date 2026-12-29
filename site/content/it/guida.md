## La fucina

Il vulcano di Themis porta il nome di Tifone, il figlio di Gaia che Zeus schiacciò sotto l’Etna. Nel *Prometeo incatenato* Efesto siede sulla cima dello stesso monte e vi batte il metallo incandescente. Da quella fucina prende il nome questa pagina, nella quale si costruiscono e si modificano i sistemi dei capitoli.

La pagina ha tre parti: gli esempi con gli esercizi e questa guida, il programma, il sistema che esso descrive. Su uno schermo stretto se ne vede una alla volta. Il pulsante **Esegui** porta il programma alla fine e ne mostra i valori. **Al rallentatore** e **Passo** lo seguono un’istruzione alla volta, e una frase dice ogni volta che cosa è stato calcolato.

- **Stringhe**: gli insiemi di stringhe, una riga per ciascuna. Dopo un confronto sono segnate quelle riconosciute e i bit che hanno deciso il riconoscimento.
- **Rete**: le macchine con i loro collegamenti e il corso di una scheda che passa dall’una all’altra. Il cursore del giorno lo ripercorre.
- **Ufficio**: i rilevatori posto per posto, in prova, in servizio o conservati come memoria, con gli allarmi del giorno e il conto di ciascuno stato.
- **Corsa**: l’adattamento di ciascuna specie, generazione per generazione. Una colonna più accesa indica una specie che è cambiata da poco, la linea tratteggiata il valore di una combinazione a caso.
- **Unità**: gli scostamenti delle unità di un omeostato, con i limiti e i momenti in cui una di esse ha cambiato i propri collegamenti.
- **Lampade**: una riga per ogni rintocco e una colonna per ogni lampada di una rete casuale, con le lampade che risultano diverse se una viene invertita.
- **Reticolo**: i posti occupati nel gioco della vita, su quadrati o su esagoni, e sotto la loro quota generazione per generazione. La linea tratteggiata segna il momento in cui una parte dei posti viene invertita.
- **Pianeti**: la temperatura di ciascun pianeta con retroazioni casuali, finché è perduto oppure fino alla fine.
- **Branchi**: gli animali di ciascun branco, anno dopo anno, finché è scomparso oppure per un secolo.
- **Isolotti**: un arcipelago visto dall’alto, con gli isolotti abitati, vuoti e perduti, e sotto la quota abitata. Allo stesso modo si vedono i posti di un inseguimento, con le prede e con i predatori.
- **Comunità**: a sinistra i legami fra le specie della prima comunità, a destra gli autovalori di tutte. Una comunità è stabile se nessuno dei suoi supera la linea dello zero, e il contorno tratteggiato è quello previsto dalla teoria.
- **Specie**: le specie di un’isola che si popola, una riga per ciascuna, negli anni in cui è presente, e sotto il loro numero. Se le isole sono molte e ricevono le stesse specie in ordini diversi vi è una riga per isola, e alla fine sono raggruppate quelle con la stessa comunità.
- **Tempo**: l’andamento degli stati.
- **Fasi**: la velocità in funzione del valore, quando lo stato è uno solo, con gli equilibri stabili e instabili. Con due stati la traiettoria, il campo delle direzioni e le linee lungo le quali uno dei due non varia.
- **Anello**: il diagramma causale ricavato dalle equazioni, con il segno di ogni legame e degli anelli che si chiudono.
- **Curva**: i valori mostrati al variare di un parametro.

Le schede appaiono quando il programma ha qualcosa da mostrarvi. I parametri si regolano con i cursori sopra il disegno, senza modificare il testo. Quando il programma estrae numeri casuali si può chiedere un altro campione, oppure la media di trenta. Lo stesso seme produce sempre gli stessi numeri.

I programmi rimangono nella pagina e non vengono inviati ad alcun server. Per conservarli si scarica il testo oppure si copia un collegamento che lo contiene.

## Il linguaggio

Ogni istruzione termina con un punto e virgola. I due segni `//` introducono un commento.

| Scrittura | Significato |
|---|---|
| `param "soglia" r = 8 in 4..12;` | un parametro, con il nome e l’intervallo del suo cursore |
| `let D = mature(400, S, 8);` | un valore, un numero, un insieme di stringhe, una rete di macchine, un ufficio di rilevatori, un gruppo di specie o ciò che vi accade |
| `state x = 0.1;` | una grandezza che cambia nel tempo, con il suo inizio |
| `x' = x * (1 - x);` | la velocità con cui cambia |
| `run 40;` | la durata |
| `seed 3;` | l’inizio della successione dei numeri casuali |
| `show "riconosciute" seen(D, X, 8);` | un valore da mostrare, con la sua descrizione |

Le operazioni sono `+ - * / ^` e i confronti `< <= > >= == !=`, che valgono 1 quando sono veri e 0 quando sono falsi. Il tempo si scrive `t`. Le equazioni vengono integrate con il metodo di Runge e Kutta del quarto ordine, a passo costante.

Le stringhe sono sequenze astratte di bit, lunghe da 2 a 32. La fucina non legge file e non esegue il contenuto delle stringhe.
