# Rapporto di collaudo

Versione 0.5.1, 26 dicembre 2026, Chromium su Linux. La 0.5.1 modifica soltanto la regola sulle pagine che possono mostrare l’officina: sono state ripetute forma, prove unitarie, impronte, `attacks`, `book` e `offline`; `figures`, `english` e `accessibility` riportano i risultati della 0.5.0.

| Prova | Esito |
|---|---|
| Forma e regole del codice (Prettier, ESLint, Ruff) | superata |
| Prove unitarie | 115 superate, fra le quali 10.000 programmi e 20.000 testi composti a caso |
| Impronte SHA-256 di 187 file, SRI di 952 risorse e moduli | coerenti |
| `book` | ingresso, menu dei capitoli, ventitré banchi, livelli di lettura, officina, esercizi, telefono a 360 e 390 pixel, stampa in PDF, lettura senza JavaScript |
| `figures` | 49 figure e 146 momenti in ciascuna lingua, dentro la propria cornice, più le cinque copertine |
| `english` | nessuna parola italiana in pagine, figure, banchi, errori |
| `accessibility` | axe-core, 19 situazioni per due larghezze e due temi, nessuna violazione; uso con la tastiera |
| `attacks` | testi, collegamenti, programmi e cornici ostili, avvio nella finestra del sito dell’autore; 59 moduli dell’officina alterati uno alla volta e mai eseguiti |
| `offline` | uso senza rete, copie alterate, passaggio di versione |

## Che cosa non è stato verificato

- Firefox, Safari e dispositivi fisici: i passi sono nel [protocollo manuale](protocollo.md). Vale anche per l’impronta dei moduli importati, provata soltanto in Chromium.
- La sicurezza del sito non è stata esaminata da persone diverse da chi lo ha scritto.
- Lettori di schermo reali.
- Gli articoli di Kephart e White del 1991 e del 1993, consultati soltanto nei riassunti e attraverso i resoconti successivi degli stessi autori.
- L’articolo di Hofmeyr e Forrest del 2000, letto in una copia nella quale alcuni valori erano illeggibili; quello di Stibor e altri del 2005, consultato nel riassunto.
- Gli articoli originali di Pauling, Jerne, Burnet, Billingham, Perelson e Oster, Matzinger, citati attraverso i manuali indicati nel [registro delle fonti](../fonti.md).
- L’articolo di Van Valen del 1973, citato attraverso Solé e Newman; quelli di Decaestecker, Gandon e Nachenberg, letti attraverso estratti.
- La versione inglese non è stata riletta da un madrelingua.
- La versione pubblicata su GitHub Pages: si controlla che le pagine rispondano, mentre le prove nel browser si eseguono sulla copia locale.
