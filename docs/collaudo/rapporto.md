# Rapporto di collaudo

Versione 0.1.0, 26 dicembre 2026, Chromium su Linux, comando `python3 tools/check.py --style --browser`.

| Prova | Esito |
|---|---|
| Forma e regole del codice (Prettier, ESLint, Ruff) | superata |
| Prove unitarie | 41 superate |
| Impronte SHA-256 e SRI | coerenti |
| `book` | ingresso, quattro banchi, livelli di lettura, officina, esercizi, telefono a 360 e 390 pixel, stampa in PDF, lettura senza JavaScript |
| `figures` | 9 figure e 38 momenti in ciascuna lingua, dentro la propria cornice, più la copertina |
| `english` | nessuna parola italiana in pagine, figure, banchi, errori |
| `accessibility` | axe-core, 10 situazioni per due larghezze e due temi, nessuna violazione; uso con la tastiera |
| `attacks` | testi, collegamenti, programmi, cornici e file ostili |
| `offline` | uso senza rete, copie alterate, passaggio di versione |

## Che cosa non è stato verificato

- Firefox, Safari e dispositivi fisici: i passi sono nel [protocollo manuale](protocollo.md).
- Lettori di schermo reali.
- Gli articoli originali di Pauling, Jerne, Burnet, Billingham, Perelson e Oster, Matzinger, citati attraverso i manuali indicati nel [registro delle fonti](../fonti.md).
- La versione inglese non è stata riletta da un madrelingua.
- Il sito pubblicato, che ancora non esiste.
