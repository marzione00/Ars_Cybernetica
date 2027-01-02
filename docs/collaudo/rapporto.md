# Rapporto di collaudo

Versione 1.4.2, 2 gennaio 2027, su Linux: Chromium con il comando `python3 tools/check.py --style --browser`, Firefox 162 e WebKit 2.52, il motore di Safari, con `python3 tests/browser/engines.py`.

| Prova | Esito |
|---|---|
| Forma e regole del codice (Prettier, ESLint, Ruff) | superata |
| Prove unitarie | 381 superate, fra le quali i numeri degli esempi che aprono i riquadri di calcolo, ricavati di nuovo uno per uno; 12.000 programmi e 20.000 testi composti a caso, e 4.000 partite di «Coabitanti» senza lettore; le leggi, i sigilli e l’equilibrio delle dieci età; le sessanta sfide di «Ludus Vitae» risolte con le misure migliori; gli otto esperimenti di «Insula Nova» ripetuti su tre isole ciascuno; le settantatré voci del lessico con i loro rimandi |
| Impronte SHA-256 di 596 file, SRI di 5.042 risorse e moduli | coerenti |
| `reading` | ingresso con l’isola che si accende, menu dei capitoli e dei laboratori, 88 banchi, livelli di lettura, la ricerca nel lessico, fucina, esercizi, telefono a 360 e 390 pixel, stampa in PDF, lettura senza JavaScript |
| `figures` | 195 figure e 587 momenti in ciascuna lingua, dentro la propria cornice, più le diciotto copertine |
| `cohabitants` | «Coabitanti»: le dieci età giocate fino all’ultimo foglio, con i sigilli conservati e una memoria guasta; la partita guidata con la sola tastiera, partite intere con una e con quattro persone, la mossa annullata, la partita ripresa e nove copie guaste, cento isole senza lettore, il disegno in rilievo di notte e di giorno, il telefono |
| `ludus` | Ludus Vitae: sassi e figure con la tastiera e con il mouse, il tempo che torna indietro, l’indirizzo da condividere, anche guasto, le sessanta sfide risolte con la tastiera, la sfida del giorno, il banco che ne compone una nuova, il duello, l’atlante e il museo, il disegno in rilievo su esagoni e quadrati, con l’isola piccola e con quella di un milione di colonne, di notte e di giorno, e il telefono |
| `insula` | «Insula Nova»: gli otto esperimenti dal primo passaggio al confronto, un’isola libera con le sventure e l’isola di controllo, una memoria guasta, il disegno in rilievo, il telefono |
| `labs` | le lampade di Kauffman, con un errore, una regola riscritta, la mappa degli stati, 480 reti; «Laboratorio planetario», con sei esempi e le loro storie |
| `english` | nessuna parola italiana in pagine, figure, banchi, errori |
| `accessibility` | axe-core, 83 situazioni per due larghezze e due temi, nessuna violazione; uso con la tastiera |
| `attacks` | testi, collegamenti, programmi e cornici ostili, avvio nella finestra del sito dell’autore; 86 moduli della fucina alterati uno alla volta e mai eseguiti |
| `offline` | uso senza rete, copie alterate, passaggio di versione |
| `engines`, in Firefox e in WebKit | 60 pagine senza errori, 195 figure e 88 banchi in ciascuna lingua, fucina ed esercizio, i cinque laboratori con la partita guidata per intero e un esperimento di «Insula Nova», schermo stretto, uso senza rete |

WebKit è stato provato con il browser minimo di WebKitGTK, che ha lo stesso motore di Safari e un’altra parte grafica. Le isole in rilievo vi si disegnano senza errori.

Il disegno in rilievo è stato provato soltanto su macchine senza scheda grafica, dove un programma la imita. La velocità su un computer e su un telefono veri resta da misurare.

Le leggi delle dieci età sono state cercate con migliaia di partite simulate, e ricontrollate su isole che la ricerca non aveva visto. Un giocatore che bada soltanto al turno presente ottiene i tre sigilli, secondo l’età, in 45-83 partite su cento sull’isola clemente e in 3-48 su quella incerta (quaranta isole per età), e in 0-20 su quella aspra (venti isole per età).

Le regole di «Insula Nova» sono state cercate con simulazioni ripetute. Gli otto esperimenti sono giunti a termine su sessantaquattro isole, otto per ciascuno, prima di entrare nelle prove. Su un’isola grande le cocciniglie e le coccinelle durano di regola più di un secolo, su una piccola scompaiono.

## Che cosa non è stato verificato

- La difficoltà delle sfide di «Ludus Vitae», l’equilibrio degli scenari e la chiarezza degli esperimenti di «Insula Nova» con lettori in carne e ossa, e i suoni, che sono stati provati soltanto come codice.
- Safari su un Mac o su un iPhone, e ogni dispositivo fisico: i passi sono nel [protocollo manuale](protocollo.md). I moduli alterati uno alla volta sono stati provati soltanto in Chromium.
- La sicurezza del sito non è stata esaminata da persone diverse da chi lo ha scritto.
- Lettori di schermo reali.
- Gli articoli di Kephart e White del 1991 e del 1993, consultati soltanto nei riassunti e attraverso i resoconti successivi degli stessi autori.
- L’articolo di Hofmeyr e Forrest del 2000, letto in una copia nella quale alcuni valori erano illeggibili; quello di Stibor e altri del 2005, consultato nel riassunto.
- Gli articoli originali di Pauling, Jerne, Burnet, Billingham, Perelson e Oster, Matzinger, citati attraverso i manuali indicati nel [registro delle fonti](../fonti.md).
- L’articolo di Van Valen del 1973, citato attraverso Solé e Newman; quelli di Decaestecker, Gandon e Nachenberg, letti attraverso estratti.
- Gli articoli di Eigen e Schuster del 1977, di Maynard Smith del 1979 e di Boerlijst e Hogeweg del 1991, citati attraverso le esposizioni di altri autori.
- *Winning Ways*, il libro di von Neumann curato da Burks, l’articolo di Moore del 1962 e *Autopoiesis and Cognition*, citati attraverso le esposizioni di altri autori.
- Gli articoli di Barrangou, Bradde, Buss e Jackson, Coale, Foley, Gurney, Ling, McCann, Neff, Overpeck, Vitousek, Whittaker, e le opere di Clements, Gleason e Tansley, citati attraverso i tre manuali, i riassunti o le esposizioni di altri autori.
- La versione inglese, riscritta insieme all’italiana nella 1.4.1 e nella 1.4.2, non è stata riletta da un madrelingua.
- La versione pubblicata su GitHub Pages: si controlla che le pagine rispondano, mentre le prove nel browser si eseguono sulla copia locale.
