# Rapporto di collaudo

Versione 0.16.1, 27 dicembre 2026, su Linux: Chromium con il comando `python3 tools/check.py --style --browser`, Firefox 162 con `python3 tests/browser/firefox.py`.

| Prova | Esito |
|---|---|
| Forma e regole del codice (Prettier, ESLint, Ruff) | superata |
| Prove unitarie | 235 superate, fra le quali 10.000 programmi e 20.000 testi composti a caso |
| Impronte SHA-256 di 399 file, SRI di 3.388 risorse e moduli | coerenti |
| `book` | ingresso, menu dei capitoli e dei laboratori, 64 banchi, livelli di lettura, officina, esercizi, telefono a 360 e 390 pixel, stampa in PDF, lettura senza JavaScript |
| `figures` | 150 figure e 450 momenti in ciascuna lingua, dentro la propria cornice, più le quindici copertine |
| `play` | l’isola della pagina di ingresso, sei pianeti e le loro storie, una partita di «Coabitanti» con la tastiera e con il mouse, quattrocento partite senza lettore |
| `labs` | il gioco della vita, con la tastiera, il mouse e il dito, ogni figura della galleria, la regola che cambia, un colpo e il ritorno alla quiete; le lampade di Kauffman, con un errore, una regola riscritta, la mappa degli stati, 480 reti |
| `english` | nessuna parola italiana in pagine, figure, banchi, errori |
| `accessibility` | axe-core, 48 situazioni per due larghezze e due temi, nessuna violazione; uso con la tastiera |
| `attacks` | testi, collegamenti, programmi e cornici ostili, avvio nella finestra del sito dell’autore; 73 moduli dell’officina alterati uno alla volta e mai eseguiti |
| `offline` | uso senza rete, copie alterate, passaggio di versione |
| `firefox` | 44 pagine senza errori, 150 figure e 64 banchi in ciascuna lingua, officina ed esercizio, schermo stretto, uso senza rete |

Durante la prima esecuzione di `accessibility` il browser è rimasto bloccato, mentre la macchina di prova era sospesa. La prova è stata ripetuta per intero e superata.

Le pagine sono state confrontate con quelle della 0.16.0 attraverso immagini a due larghezze e nei due temi. Capitoli, officina e crediti sono rimasti uguali; ingresso e laboratori differiscono per pochi margini.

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
