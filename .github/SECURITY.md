# Politica di sicurezza

La versione verificata e i risultati sono in `docs/collaudo/rapporto.md`. Riceve correzioni soltanto la versione pubblicata sul sito.

L’officina è un ambiente didattico. Il sistema immunitario artificiale lavora su stringhe astratte di 32 bit al massimo: non esamina file o processi, non riconosce virus reali e non sostituisce un antivirus. Il generatore di numeri casuali è inadatto a proteggere dati.

## Segnalazioni

Usare la funzione privata **Security → Report a vulnerability** di GitHub, se il titolare l’ha abilitata; altrimenti scrivere all’autore ai recapiti istituzionali. Nelle issue pubbliche non vanno riportati i dettagli di una vulnerabilità non corretta. Indicare versione, browser e sistema, effetto, passi per riprodurlo e comportamento atteso. Le prove si fanno su una copia locale, senza carico su GitHub.

## Gestione

Si riproduce il difetto in locale, lo si corregge su un ramo separato, si aggiunge una prova che lo riconosca, si eseguono tutte le verifiche e si pubblica una versione nuova. Nessun tempo di risposta è promesso.

Vedi `docs/sicurezza/minacce.md` e `docs/sicurezza/configurazione.md`.
