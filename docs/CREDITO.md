# Credito — SEGRETO PER L'UTENTE

**L'utente ha chiesto di non sapere come funziona: vuole giocarci senza conoscere la soluzione.** Non riportare niente di questa pagina nelle schermate, in `PROGETTO.md`, nei messaggi di commit o nelle risposte. A lui si può dire solo ciò che sta in «Si può dire», in fondo.

Codice: `src/manager.js`, sezione «credito». Stato in `W.mio.man.cr`.

## Accoglienza
- Distacco = prestigio del club − fama, meno 0,6 × (28 − prestigio) per i club sotto 28. Valore da 0 a 1: 16 → 0; 26 → 0,35; 44 → 0,65; 70 → 1. Sotto 0,15 conta come 0.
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
- Fama: con il club da 24 a 60 punti sopra la fama costruita, il guadagno scende dal 100% al 35%. I club piccoli non cambiano.
- Chi viene esonerato prima di essersi fatto accettare riceve offerte più vicine alla sua fama.

## Misura
Senza rose, quindi senza morale e senza le attenzioni sui giocatori. Bonus o malus nascosto di ±3,5 punti di forza per la gestione buona o scarsa. Prime tre colonne: 24-30 club per riga; fama: 8-10 club, solo chi resta in panchina.

| Club, fama, gestione | Conquistato entro l'anno | Settimana mediana | Esonero 1° anno | Fama dopo 1 / 3 / 5 anni |
|---|---|---|---|---|
| Grande, 0, buona | 90% | 26 | 17% | 14 / 28 / 43 |
| Grande, 0, normale | 67% | 25 | 33% | 11 / 28 / 40 |
| Grande, 0, scarsa | 58% | 30 | 38% | 8 / 18 / – |
| Grande, 25, buona | 100% | 16 | 0% | 38 / 57 / 65 |
| Grande, 25, normale | 92% | 20 | 13% | 33 / 46 / 51 |
| Grande, 25, scarsa | 83% | 20 | 33% | 29 / 50 / 51 |
| Grande, adeguata, normale | – | – | 0% | 67 / 71 / 72 |
| Media, 0, buona | 93% | 19 | 3% | 16 / 44 / 55 |
| Media, 0, normale | 80% | 22 | 27% | 12 / 34 / 39 |
| Media, 0, scarsa | 50% | 22 | 57% | 12 / 29 / 29 |
| Media, 25, normale | quasi sempre rispettato | – | 10% | 34 / 40 / 40 |
| Piccola, 0, normale | rispettato | – | 3% | 11 / 19 / 17 |

## Si può dire
Tutti i club sono aperti in Semi-Pro e Pro. Più il club è grande rispetto alla tua fama, più fredda è l'accoglienza; si può ribaltare, e chi ci riesce in un club non la perde più. Con un grande club la fama cresce più piano. Il rischio di esonero c'è.
