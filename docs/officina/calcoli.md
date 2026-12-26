# Che cosa calcola l’officina

- **Numeri casuali.** Un generatore a 32 bit con seme, uguale su ogni dispositivo. Lo stesso programma dà sempre gli stessi valori. È inadatto a qualunque uso crittografico.
- **Riconoscimento.** Due regole: almeno $r$ bit contigui uguali nelle stesse posizioni (`seen`, `mature`, `holes`), oppure almeno $m$ bit uguali in qualunque posizione (`alike`, `hits`).
- **Selezione negativa.** I candidati sono generati uno alla volta e confrontati con tutto il proprio. Il numero dei tentativi è conservato e si legge con `tries`.
- **Contagio in una rete.** Ogni passaggio, ogni scoperta e ogni controllo avvengono dopo un tempo casuale con legge esponenziale, e gli eventi sono eseguiti nell’ordine in cui cadono. Una macchina ripulita resta protetta. Con `alarm` essa fa controllare una volta ciascuna vicina; il controllo di una macchina intatta non ha effetto.
- **Lacune.** Calcolate esaminando tutte le stringhe fino a 16 bit con il metodo dei modelli di D’haeseleer, Forrest e Helman. Una prova confronta il risultato con la ricerca esaustiva dei rilevatori.
- **Equazioni differenziali.** Metodo di Runge e Kutta del quarto ordine, 4.800 passi uguali, 241 stati conservati. Un sistema rigido può richiedere una durata minore. Uno stato che supera $10^{12}$ ferma il calcolo, come un valore che nel tempo diventa infinito.
- **Equilibri.** Cercati con uno stato solo, nell’intervallo disegnato, dove la velocità cambia segno. Un equilibrio in cui la velocità si annulla senza cambiare segno sfugge.
- **Anello causale.** La ricerca segue al massimo 20.000 legami; quando non basta, l’officina lo dichiara invece di dare un conteggio parziale. Il segno di un legame è quello della derivata parziale nel punto raggiunto, stimata con una differenza centrata. Può cambiare durante l’evoluzione.
- **Ripetizioni e curva.** Le medie usano semi successivi: trenta campioni per le ripetizioni, otto per ogni punto della curva.
- **Esercizi.** Si confrontano le medie su ventiquattro campioni; due valori sono considerati uguali quando distano meno di quattro errori standard.
