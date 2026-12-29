# Ars Cybernetica 1.4.0

*Regolazione, immunità e teoria di Gaia* · *sine gubernatore*

**Sito: <https://marzione00.github.io/Ars_Cybernetica/>** · **In English: <https://marzione00.github.io/Ars_Cybernetica/en/>**

Percorso interattivo sui sistemi che si regolano, con una fucina per costruirli. La prima parte tratta delle macchine che correggono un errore e dell’ordine che si forma da sé, la seconda dei sistemi immunitari e dei virus informatici, la terza delle popolazioni e delle comunità di viventi, la quarta della biosfera e della teoria di Gaia, la quinta mette a confronto i regolatori incontrati. Ogni capitolo muove da un problema storico documentato, lo ritrova a Themis, un’isola vulcanica che nessuno governa, e porta sulla Terra il risultato. Il sito è in italiano e in inglese.

*Ars Cybernetica is an interactive path through systems that regulate themselves: control machines, immune systems and computer viruses, populations and ecological communities, the biosphere and Gaia theory. It comes with a forge in which every experiment is a program of a few lines. Text, programs and pages are available in Italian and in English. The documents of the project are in Italian.*

**Stato.** Versione 1.4.0: diciotto capitoli, una fucina, un lessico e cinque laboratori, in italiano e in inglese. I passi successivi sono nel [piano](docs/piano.md).

| Parte | Capitoli |
|---|---|
| I. Regolazione | **1 Correggere dopo l’errore** · **2 Cercare senza conoscere** · **3 L’ordine senza selezione** · **4 Il gioco della vita** |
| II. Immunità | **5 Proprio ed estraneo** · **6 La soglia del contagio** · **7 Un’immunità costruita** · **8 La difesa che ferisce** · **9 Correre per restare fermi** |
| III. Ecologia | **10 La vita in comune** · **11 I limiti della crescita** · **12 Predazione e competizione** · **13 La formazione delle comunità** |
| IV. Gaia | **14 Le definizioni di Gaia** · **15 Il mondo delle margherite** · **16 I cicli della Terra** · **17 Le soglie del clima** |
| V. Confronto | **18 Regolatori a confronto** |

- **Capitoli.** Pagine statiche, leggibili anche senza JavaScript e su carta. Tre livelli di lettura regolano l’apertura dei calcoli e delle dimostrazioni.
- **Figure.** Isometriche dove occorre vedere un meccanismo, piane dove occorre contare. Si seguono un momento alla volta.
- **Banchi di prova.** Esperimenti nel testo, con cursori, ripetizione su altri campioni e curva al variare di un parametro. I numeri citati nella prosa sono quelli che i banchi calcolano, e una prova automatica lo controlla.
- **Fucina.** Un editor con un piccolo linguaggio per descrivere insiemi di stringhe, reti di macchine, uffici di rilevatori, specie in competizione, branchi e arcipelaghi, comunità di specie, reti di lampade, reticoli del gioco della vita, equazioni e anelli causali.
- **Ludus Vitae.** Il gioco della vita in rilievo, sulle colonne di basalto di Themis e sui quadrati di Conway, fino a un’isola con più di un milione di colonne. Si posano sassi e figure e si torna indietro nel tempo. Sessanta sfide in sei regioni conducono da una figura immobile a una memoria e alle porte logiche, e ogni soluzione si misura in sassi, tempo e spazio. Una sfida nuova arriva ogni giorno, un banco permette di comporne altre, e un duello a due colori si gioca in due o contro il calcolo. Un atlante raccoglie tutte le 8.192 regole degli esagoni, e un museo una figura per ogni periodo conosciuto.
- **Le lampade di Kauffman.** Una rete di lampade che si osservano a vicenda. Si accendono una per una, si riscrivono le loro regole, e per le reti piccole si vede la mappa di tutti gli stati con i suoi bacini.
- **Laboratorio planetario.** Vulcani, rocce, ghiaccio, microbi e margherite, con le equazioni della quarta parte. Si osserva per quanto tempo un pianeta resta abitabile.
- **Insula Nova.** Un’isola in rilievo sulla quale introdurre o togliere tredici specie, dai licheni alle stelle marine. Otto esperimenti celebri dell’ecologia vi si ripetono passo per passo, da Krakatoa alla stella di Paine, con un’isola di controllo e un confronto finale con l’originale.
- **Coabitanti.** Un gioco originale in rilievo, da una a quattro persone allo stesso schermo. Sei specie si contendono i territori di Themis, ciascuna si nutre degli scarti di un’altra, e se il clima si guasta perdono tutte. Una campagna di dieci scenari percorre la storia della vita, dal Sole debole a quello che un giorno sarà troppo forte, e una partita guidata spiega le regole.
- **Lessico.** Settantatré nozioni di cibernetica, immunologia, ecologia e teoria di Gaia. Di ciascuna sono indicati il significato, ciò che le corrisponde negli altri campi e le sezioni che la spiegano.

## Struttura

| Cartella | Contenuto |
|---|---|
| [`site/`](site) | il sito, cioè tutto ciò che viene pubblicato |
| [`docs/`](docs) | documentazione |
| [`tests/`](tests) | prove automatiche |
| [`tools/`](tools) | comandi per costruire, controllare e aggiornare |

[Piano](docs/piano.md) · [Guida di stile](docs/stile.md) · [Scrivere un capitolo](docs/scrivere-un-capitolo.md) · [Fonti](docs/fonti.md) · [Il linguaggio](docs/fucina/linguaggio.md) · [Che cosa calcola la fucina](docs/fucina/calcoli.md) · [Struttura del codice](docs/struttura.md) · [Sviluppo](docs/sviluppo.md) · [Pubblicazione](docs/pubblicazione.md) · [Cronologia](docs/cronologia.md) · [Collaudo](docs/collaudo/rapporto.md)

Per provarlo sul proprio computer:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

## Dati e sicurezza

I programmi restano nella pagina e il sito non raccoglie dati. Le stringhe sono sequenze astratte di bit: la repository non contiene virus né tecniche per eludere prodotti reali. [Privacy](docs/privacy.md) · [Come è protetto](docs/sicurezza/protezioni.md) · [Modello delle minacce](docs/sicurezza/minacce.md) · [Configurazione](docs/sicurezza/configurazione.md) · [Segnalare una vulnerabilità](.github/SECURITY.md)

## Autore e licenza

Marzio De Corato, 2026. Testi, figure, programmi e codice originale sono distribuiti con licenza [CC BY-NC-SA 4.0](LICENSE): si possono riprodurre e modificare citando l’autore, senza scopi commerciali e con la stessa licenza. [Condizioni e casi particolari](docs/licenza.md) · [Componenti di terzi](docs/componenti-di-terzi.md) · [Come citare](CITATION.cff)
