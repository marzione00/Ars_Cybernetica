# Rapporto di collaudo

Versione 0.18.2, 27 dicembre 2026, su Linux: Chromium con il comando `python3 tools/check.py --style --browser`, Firefox 162 con `python3 tests/browser/firefox.py`.

| Prova | Esito |
|---|---|
| Forma e regole del codice (Prettier, ESLint, Ruff) | superata |
| Prove unitarie | 258 superate, fra le quali 10.000 programmi e 20.000 testi composti a caso, e 4.000 partite di «Coabitanti» senza lettore |
| Impronte SHA-256 di 452 file, SRI di 3.612 risorse e moduli | coerenti |
| `book` | ingresso con l’isola che si accende, menu dei capitoli e dei laboratori, 64 banchi, livelli di lettura, officina, esercizi, telefono a 360 e 390 pixel, stampa in PDF, lettura senza JavaScript |
| `figures` | 150 figure e 450 momenti in ciascuna lingua, dentro la propria cornice, più le quindici copertine |
| `cohabitants` | «Coabitanti»: la partita guidata con la sola tastiera, partite intere con una e con quattro persone, la mossa annullata, la partita ripresa e sei copie guaste, cento isole senza lettore, il disegno in rilievo di notte e di giorno, il telefono |
| `ludus` | Ludus Vitae: sassi e figure con la tastiera e con il mouse, il tempo che torna indietro, l’indirizzo da condividere, anche guasto, le dodici sfide risolte, l’atlante e il museo, il disegno in rilievo su esagoni e quadrati, con l’isola piccola e con quella di un milione di colonne, di notte e di giorno, e il telefono |
| `labs` | le lampade di Kauffman, con un errore, una regola riscritta, la mappa degli stati, 480 reti; «Costruisci un pianeta», con sei esempi e le loro storie |
| `english` | nessuna parola italiana in pagine, figure, banchi, errori |
| `accessibility` | axe-core, 58 situazioni per due larghezze e due temi, nessuna violazione; uso con la tastiera |
| `attacks` | testi, collegamenti, programmi e cornici ostili, avvio nella finestra del sito dell’autore; 73 moduli dell’officina alterati uno alla volta e mai eseguiti |
| `offline` | uso senza rete, copie alterate, passaggio di versione |
| `firefox` | 48 pagine senza errori, 150 figure e 64 banchi in ciascuna lingua, officina ed esercizio, schermo stretto, uso senza rete |

Il riordino del codice aveva introdotto un difetto nella partita guidata, dove una specie che si moderava saltava la scelta seguente. La prova `cohabitants` lo ha rivelato, il difetto è stato corretto, e una prova unitaria lo controlla. Nel giro completo il browser si è poi bloccato una volta durante `figures`. Le prove sono state allora eseguite una per una, e sono tutte superate.

Il disegno in rilievo è stato provato soltanto su macchine senza scheda grafica, dove un programma la imita. La velocità su un computer e su un telefono veri resta da misurare.

## Che cosa non è stato verificato

- Safari e dispositivi fisici: i passi sono nel [protocollo manuale](protocollo.md). I moduli alterati uno alla volta sono stati provati soltanto in Chromium.
- La sicurezza del sito non è stata esaminata da persone diverse da chi lo ha scritto.
- Lettori di schermo reali.
- Gli articoli di Kephart e White del 1991 e del 1993, consultati soltanto nei riassunti e attraverso i resoconti successivi degli stessi autori.
- L’articolo di Hofmeyr e Forrest del 2000, letto in una copia nella quale alcuni valori erano illeggibili; quello di Stibor e altri del 2005, consultato nel riassunto.
- Gli articoli originali di Pauling, Jerne, Burnet, Billingham, Perelson e Oster, Matzinger, citati attraverso i manuali indicati nel [registro delle fonti](../fonti.md).
- L’articolo di Van Valen del 1973, citato attraverso Solé e Newman; quelli di Decaestecker, Gandon e Nachenberg, letti attraverso estratti.
- Gli articoli di Eigen e Schuster del 1977, di Maynard Smith del 1979 e di Boerlijst e Hogeweg del 1991, citati attraverso le esposizioni di altri autori.
- *Winning Ways*, il libro di von Neumann curato da Burks, l’articolo di Moore del 1962 e *Autopoiesis and Cognition*, citati attraverso le esposizioni di altri autori.
- La versione inglese non è stata riletta da un madrelingua.
- La versione pubblicata su GitHub Pages: si controlla che le pagine rispondano, mentre le prove nel browser si eseguono sulla copia locale.
