# Modalità Allenatore

**Stato: PROPOSTA, non ancora approvata dall'utente (24 dicembre 2026).** Nessun codice scritto. Parole dell'utente: una modalità «più orientata verso l'allenatore e basta, quasi, con le finanze abbastanza gestite in automatico», per chi vuole «giocare subito con le grandi squadre, fare campionati in modo molto più veloce». La gestione completa resta com'è.

## Che cosa dice il gioco di oggi
Misure del 24 dicembre 2026, giocatori reali. Una sola storia per club: indicano la direzione, non sono medie.

### Dove va il tempo
| | Lecce | Inter |
|---|---|---|
| Partite in una stagione | 41 | 55 |
| Settimane senza partita (un tocco l'una) | 12 | 12 |
| Tratti di una partita seguita (soste ogni quarto d'ora, gol e rossi) | 8,7 | 9,3 |
| Azioni raccontate a partita (gol, rossi, occasioni, infortuni) | 7,3 | 7,8 |
| Tocchi per seguire tutto, senza cambi né tattiche | circa 440 | circa 620 |

- **Durata** (corretta dall'utente, che gioca: circa 2 minuti a partita più il tempo delle scelte; la prima stima era troppo bassa). Con 3 minuti in tutto, ipotesi, seguire ogni partita richiede circa 2 ore a stagione con il Lecce e 2 ore e 45 con l'Inter.
- **Non misurato**: il tempo passato tra una partita e l'altra su mercato, stadio, biglietti e bilancio. È quello che questa modalità toglie, e dipende da quanto l'utente ci si dedica.
- «Solo il risultato» (un tocco) e «Fino alla fine» esistono già per chi vuole saltare una partita.

### Che cosa succede se l'utente non tocca nulla per sei stagioni
| Club | Forza, 1ª → 6ª stagione | Età media | Cassa a fine 1ª → 6ª (milioni) | Chiusure in rosso | Vendite forzate |
|---|---|---|---|---|---|
| Real Madrid | 96,9 → 91,1 | 25,9 → 27,3 | 83 → 203 | 0 | 0 |
| Inter | 91,7 → 89,1 | 27,6 → 27,4 | 3,5 → 132 | 1 | 0 |
| Bologna | 77,5 → 75,8 | 26,3 → 28,5 | 7,4 → 0,7 | 2 | 2 |
| Palermo | 65,0 → 67,5 | 24,7 → 27,5 | 0 → 21 | 0 | 0 |
| Lecce | 61,7 → 58,9 | 24,9 → 29,4 | 10,5 → 9,2 | 1 | 1 |
| Carrarese | 55,0 → 53,4 | 26,1 → 29,5 | -1,9 → 7,0 | 1 | 1 |

- I conti reggono da soli: mai due chiusure in rosso di fila. Il problema del club fermo è la **rosa che invecchia**, mentre nelle grandi i soldi si accumulano senza essere usati.
- Dopo una retrocessione 8-11 giocatori chiedono la cessione e nessuno li sostituisce.
- Lo stadio può punire una scelta non dell'allenatore: chi sale e non è in regola gioca in affitto, senza incasso e con un terzo del vantaggio del campo (`Finanze.affitto`).

### Che cosa si può riusare
- **Non** il mercato delle squadre del computer (`Mercato.scambi`): è uno scambio collettivo senza soldi né trattative.
- **Sì** il mercato dell'utente: `Affari.cerca`, `offerte`, `vendi`, `ingaggio` e `Finanze.margine` bastano a un direttore sportivo automatico.
- La stellina (`Affari.fermo`) c'è già, ma le offerte la ignorano.

### Obiettivi delle grandi
All'Inter la società ha chiesto il 4º posto in tutte e sei le stagioni. La fiducia guarda anche i punti attesi, quindi non è tutto facile, ma l'obiettivo di oggi **non basta** a tenere alta la difficoltà.

## Disegno proposto
Due scelte separate all'inizio: **dove** si parte (Libera, Intermedia, Gavetta) e **quanto** si gestisce (Allenatore, Manager). Tutte le combinazioni valgono. Un motore solo: in Allenatore le stesse funzioni vengono chiamate dal club invece che dall'utente.

| Tema | Decide l'allenatore | Decide il club |
|---|---|---|
| Campo | formazione, modulo, atteggiamento, cambi: la partita resta com'è oggi | – |
| Acquisti | uno o due ruoli per finestra, poi un nome su tre | prezzo, stipendio, trattativa |
| Cessioni | fino a cinque punti fermi; sì o no sui titolari | riserve, chi ha chiesto di andarsene |
| Soldi | – | biglietti, sponsor, stipendi, osservatori; mai prestiti |
| Stadio | – | solo i lavori necessari per restare in regola |
| Carriera | offerte di panchina | obiettivo, fiducia, esonero per i risultati |

### Mercato
- All'apertura di ogni finestra una schermata sola: ruoli da rinforzare (lo staff ne suggerisce due), punti fermi, tre nomi per ruolo con età, valore stimato e pro e contro a parole. Si può rispondere «nessuno dei tre» o «fai tu».
- I tre nomi sono diversi per tipo: pronto, giovane, economico. Tutti già acquistabili con il budget, stipendio compreso.
- **Cessioni**: un punto fermo non si vende mai. Se chiede lui la cessione resta scontento, con il morale basso: è il prezzo della scelta. Un titolare si vende solo con il sì dell'allenatore. Nessuna cessione che lasci scoperto un ruolo.
- Dopo una retrocessione il club vende chi vuole andarsene e propone i sostituti, anche oltre i due ruoli.

### Perché l'automatico non rende più di Manager
Il club compra alla cifra richiesta, che nel codice è il 4-14% sopra il minimo del venditore, e vende alla prima offerta, l'88-97% del massimo del compratore. Chi tratta a mano fa meglio. Inoltre ci sono al massimo due rinforzi per finestra, niente compravendita per guadagno e niente ampliamenti dello stadio. Non serve un malus artificiale.

### Perché non punisce l'allenatore
- Nessuna vendita forzata e nessun esonero per i conti (`Finanze.ROSSI`): valgono solo i risultati.
- Il club spende entro `Finanze.margine` e tiene una riserva, così resta in salute.
- Requisiti dello stadio sistemati durante la stagione di deroga.

### Partite e velocità
- **La partita non si tocca** (deciso dall'utente, 24 dicembre 2026): stessi tempi, stesse soste, stesse scelte. «Il gioco è bello per quello». Il ritmo rapido proposto all'inizio è scartato.
- Si risparmia **tra** una partita e l'altra: niente Stadio e Finanze, mercato in una schermata per finestra, dalla fine di una partita direttamente alla preparazione della successiva.
- **Vai alla prossima partita**: salta le settimane vuote, ma si ferma per infortuni, mercato, ultimatum e offerte di panchina.

### Obiettivi
In Allenatore i club di vertice chiedono di più: proposta, soglia di probabilità dal 50% al 36% (il progetto «puntare in alto», che esiste già) per i club più forti di ogni campionato. Da confermare.

### Cambio di gestione
Solo a inizio stagione. La modalità compare accanto a ogni stagione dell'albo.

## Ordine dei lavori, dopo l'approvazione
1. Scelta della modalità, club automatico, schede Stadio e Finanze nascoste.
2. Mercato con i tre nomi e punti fermi.
3. Passaggio diretto da una partita alla successiva, con il salto delle settimane vuote.
4. Obiettivi delle grandi e modalità nell'albo.

**Unica prova prevista**: gli stessi sei club con il club automatico. Atteso: forza stabile, sopra quella del club fermo e sotto la gestione tranquilla misurata in `docs/MERCATO.md` (Inter da 87 a 90-92 in tre stagioni); mai due chiusure in rosso di fila.

## Domande aperte per l'utente
1. Mercato con un nome su tre, oppure tutto al club?
2. Il club può vendere un titolare senza chiedere?
3. Obiettivi più alti per le grandi in Allenatore?
