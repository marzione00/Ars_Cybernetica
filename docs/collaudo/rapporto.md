# Rapporto di collaudo

Versione 0.1.0, 26 dicembre 2026, Chromium su Linux, comando `python3 tools/check.py --style --browser`.

| Prova | Esito |
|---|---|
| Forma e regole del codice (Prettier, ESLint, Ruff) | superata |
| Prove unitarie | 51 superate, fra le quali 10.000 programmi e 20.000 testi composti a caso |
| Impronte SHA-256 di 100 file, SRI di 278 risorse e moduli | coerenti |
| `book` | ingresso, menu dei capitoli, quattro banchi, livelli di lettura, officina, esercizi, telefono a 360 e 390 pixel, stampa in PDF, lettura senza JavaScript |
| `figures` | 9 figure e 38 momenti in ciascuna lingua, dentro la propria cornice, più la copertina |
| `english` | nessuna parola italiana in pagine, figure, banchi, errori |
| `accessibility` | axe-core, 11 situazioni per due larghezze e due temi, nessuna violazione; uso con la tastiera |
| `attacks` | testi, collegamenti, programmi e cornici ostili; 41 moduli dell’officina alterati uno alla volta e mai eseguiti |
| Crescita | su una copia con un secondo capitolo di comodo, `book`, `english`, `attacks` e `offline` superate |
| `offline` | uso senza rete, copie alterate, passaggio di versione |

## Che cosa non è stato verificato

- Firefox, Safari e dispositivi fisici: i passi sono nel [protocollo manuale](protocollo.md). Vale anche per l’impronta dei moduli importati, provata soltanto in Chromium.
- La sicurezza del sito non è stata esaminata da persone diverse da chi lo ha scritto.
- Lettori di schermo reali.
- Gli articoli originali di Pauling, Jerne, Burnet, Billingham, Perelson e Oster, Matzinger, citati attraverso i manuali indicati nel [registro delle fonti](../fonti.md).
- La versione inglese non è stata riletta da un madrelingua.
- Il sito pubblicato, che ancora non esiste.
