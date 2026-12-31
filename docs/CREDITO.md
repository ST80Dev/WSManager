# Credito — SEGRETO PER L'UTENTE

**L'utente ha chiesto di non sapere come funziona: vuole giocarci senza conoscere la soluzione.** Non riportare niente di questa pagina nelle schermate, in `PROGETTO.md`, nei messaggi di commit o nelle risposte. A lui si può dire solo ciò che sta in «Si può dire», in fondo.

Codice: `src/manager.js`, sezione «credito». Stato in `W.mio.man.cr`.

## Accoglienza
- Distacco = prestigio del club − fama, meno 0,6 × (28 − prestigio) per i club sotto 28. Valore da 0 a 1: 16 → 0; 26 → 0,35; 44 → 0,65; 70 → 1. Sotto 0,15 conta come 0.
- **Esordio in Semi-Pro e Pro** (31 dicembre, chiesto dall'utente): solo per il primo club, da 4 punti di distacco si parte già da 0,15, fino a 0,35 a 10. Senza, col blocco sui club, erano tutti «Rispettato». Rookie resta com'era.
- Rispettato 0; Sotto esame fino a 0,45; Contestato fino a 0,78; Uno sconosciuto oltre.
- Un solo ingresso: `Manager.arriva(W, fiducia di partenza)`, dopo aver messo `W.mio.n`, `W.mio.man` e le rose. Lo usano inizio carriera, cambio a stagione in corso e cambio estivo. Per il passaggio da Tifoso basta la stessa chiamata.

## Tre pubblici
Spogliatoio (`s`), società (`b`), piazza (`p`): ciascuno ha la sua diffidenza e la perde da solo. Arrivata a 0 non torna più. Media sotto 0,05: «Conquistato» per sempre in quel club.

A ogni partita la diffidenza cala di `TEMPO` (0,021, un po' meno per società e piazza) più una quota dei punti fatti oltre quelli attesi (0,085 / 0,07 / 0,088 a punto); andando male risale, fino a 0,12 sopra l'arrivo. In più:
- **Carattere del club**, diverso per ogni club e storia, mai mostrato. Un'attenzione per pubblico, e una velocità tra 0,85 e 1,2:
  - spogliatoio: gli esperti in campo, gente fresca, oppure la reazione dopo una sconfitta;
  - società: il posto rispetto all'obiettivo, i ragazzi fino a 21 anni in campo, oppure l'ordine dietro;
  - piazza: i gol, le vittorie in casa, oppure le gare con i più forti.
- Scontri diretti (due posti di distanza) e avversarie più forti pesano di più per la piazza; un turno di coppa superato aiuta tutti.
- Tre vittorie di fila accelerano, tre sconfitte di fila fanno arretrare.
- Una piazza molto fredda rallenta la società; una piazza conquistata aiuta lo spogliatoio.

## Effetti, solo sui canali esistenti
- Fiducia iniziale: fino a −24. Verifiche: cali fino a +40%, salite fino a +20%; −1 con la piazza molto fredda. Primo giudizio 4 settimane prima se la società è oltre 0,5.
- Morale: all'arrivo fino a −26 (di più i forti, di meno i ragazzi), poi una spinta in basso ogni settimana. Mai sotto 20.
- Manager: budget di mercato × (1 − 0,45 × società). Allenatore: stesso taglio al budget del club e ai posti «fuori dai piani»; oltre 0,5 due nomi invece di tre.
- Società conquistata: +5 di fiducia. Spogliatoio conquistato: +6 di morale.
- Fama: con il club da 24 a 60 punti sopra la fama costruita, il guadagno scende dal 100% al 35%; in più, da 16 punti di distacco, stagione in linea circa ×0,65, molto sopra le attese fino a ×1,25 (mai oltre il 100%). I club piccoli non cambiano.
- Fama iniziale in Elite: quella del club, al massimo 40. Da Tifoso: sempre 0.

## Conferma e offerte (un solo criterio: `sotto`, `conferma`, `livello`, `peso`)
- **Grado**: 0 obiettivo centrato; altrimenti posti sotto l'obiettivo diviso un quarto della classifica. Da 1 in su è «molto sotto»; retrocessione o stagione tra l'8% delle peggiori valgono almeno 1. Un esonero in corso conta 1.
- **Centrato**: conferma sicura, la fiducia non resta sotto 25 (i conti in rosso in Manager possono ancora costare il posto).
- **Poco sotto**: probabilità di conferma 0,98 − 0,25 × grado + 0,009 × (fiducia − 35) − 0,15 × diffidenza della società − 0,2 con i conti preoccupanti; tra 0,15 e 0,97.
- **Molto sotto**: 0,5 − 0,22 × (grado − 1) + 0,011 × (fiducia − 36) − 0,2 × diffidenza − 0,15; tra 0,04 e 0,75. Fiducia sotto 20: esonero comunque.
- **Livello delle offerte**: parte dalla panchina attuale. Poco sotto −2/−4 punti di prestigio, molto sotto −12/−18, più 5 per ogni caduta delle ultime tre stagioni; ridotto nei club piccoli. La fama pesa il 5% o il 14%. Fascia da −6 a +3, sempre sotto il proprio club, mai vuota per chi è esonerato.
- **Candidature e annuncio**: forza = fama + 70% della distanza dalla panchina se l'obiettivo è centrato, 55% poco sotto, 40% molto sotto.
- **Esonero in corso** solo se si è molto sotto (grado da 1 in su) o nell'ultimo quarto della classifica: poco sotto decide il giudizio finale. Aggiunto dopo la misura qui sotto (Real Madrid esonerato da secondo alla settimana 36).
- Dopo la fine dei campionati niente esonero in corso: decide il giudizio finale.

## Misura
Mondo **senza rose** (niente morale né attenzioni sui giocatori), forza nascosta +3,5 / 0 / −3,5 per gestione buona, normale, scarsa e −7 per pessima. Il manager accetta sempre il club migliore.

**Dopo ogni tipo di stagione**, grande club (prestigio oltre 60) con fama sotto 40:

| Stagione | Casi | Confermati | Prestigio del club | Offerte da / a |
|---|---|---|---|---|
| Obiettivo centrato | 76 | 100% | 71 | 74 / 75 (17% dei casi) |
| Poco sotto | 39 | 54% | 70 | 60 / 63 |
| Molto sotto | 6 | 0% | 70 | 49 / 54 |
| Esonero in corso | 31 | – | 71 | 48 / 53 |

Tutti i club: confermati 72% poco sotto (114 casi), 32% molto sotto (68 casi).

**Chi comincia in un grande club** (8-10 manager per riga, 16 per la pessima). «Conquistato» ed esonero: primo anno.

| Fama, gestione | Conquistato | Esonero 1° anno | Esoneri l'anno | Ancora in un grande dopo 5 / 10 anni | Fama dopo 1 / 3 / 5 / 10 |
|---|---|---|---|---|---|
| 0, buona | 100% | 20% | 0,12 | 70% / 80% | 12 / 31 / 45 / 64 |
| 0, normale | 50% | 38% | 0,19 | 38% / 38% | 8 / 17 / 31 / 42 |
| 0, scarsa | 38% | 63% | 0,49 | 25% / 13% | 3 / 12 / 12 / 18 |
| 0, pessima | 44% | 56% | 0,82 | 13% / 0% | 3 / 3 / 4 / 4 |
| 25, buona | 100% | 0% | 0,05 | 75% / 88% | 38 / 54 / 67 / 72 |
| 25, normale | 100% | 0% | 0,15 | 63% / 50% | 31 / 39 / 40 / 59 |
| 25, scarsa | 75% | 25% | 0,33 | 63% / 25% | 29 / 36 / 40 / 35 |
| 25, pessima | 63% | 63% | 0,76 | 0% / 0% | 20 / 18 / 14 / 7 |
| Elite, normale | 100% | 13% | 0,09 | 63% / 75% | 43 / 52 / 64 / 67 |

**Fallimenti ripetuti** (pessima, da 0): prestigio della panchina 70 → 56 → 41 → 40 → 28 dopo 5 anni → 14 dopo 10. Non si vive saltando tra grandi club.

**Medi e piccoli** (12 per riga, 5 anni), esonero il primo anno con gestione buona / normale / scarsa: medi da 0: 8 / 33 / 58%; medi da 25: 0 / 17 / 33%; piccoli da 0: 8 / 8 / 42%.

**Con le rose** (12 stagioni vere, campione troppo piccolo per le percentuali; fatto prima di togliere gli esoneri dopo la settimana 46, tranne le quattro di Lecce del secondo gruppo):
- grandi, sette stagioni (cinque da 0, due da 25): conquistati 5 (settimane 12, 20, 21, 32, 35), esoneri 4, di cui 2 dopo la conquista; morale da 27-35 all'arrivo a circa 50 e oltre dopo la conquista;
- Lecce da 0: normale conquistato alla settimana 13; buona retrocesso con esonero; scarsa esonerato alla 41; da 25 rispettato da subito.
- Il morale allunga un po' il recupero ma non lo blocca. 

**Controllo di MAIN con le rose** (31 dicembre, prima dell'ultima correzione, gestione dello staff, otto stagioni da 0 tra Juventus, Porto, Benfica e Ajax): conquistati 7, esoneri 1. Con Real Madrid, Bayern, Inter e Arsenal da 0: conquistati 3 su 4, un esonero da secondo in classifica, ora escluso. Da 40: quattro stagioni, quattro conquistati, due esoneri.

**Limite:** quote di esonero con le rose non misurate; medi e piccoli quasi solo Lecce.

## Si può dire
Il blocco sui club resta: Semi-Pro fino a Overall 61, Pro fino a 72; Elite e chi arriva da Tifoso possono prendere tutti. Più il club è grande rispetto alla tua fama, più fredda è l'accoglienza; si può ribaltare, e chi ci riesce in un club non la perde più. Con un grande club la fama cresce più piano. Il rischio di esonero c'è.
