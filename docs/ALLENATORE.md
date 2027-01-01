# Modalità Allenatore

**Stato: approvata dall'utente e realizzata il 24 dicembre 2026, pubblicata su `main` lo stesso giorno.** Codice: `src/direttore.js`; pagina: `carDirettore`, `bottoniGest`. Parole dell'utente: una modalità «più orientata verso l'allenatore e basta, quasi, con le finanze abbastanza gestite in automatico», per chi vuole «giocare subito con le grandi squadre, fare campionati in modo molto più veloce». La gestione completa resta com'è.

## Che cosa dice il gioco di oggi
Misure del 24 dicembre 2026, giocatori reali. Una sola storia per club: indicano la direzione, non sono medie. Ripetendo la prova su altre tre storie l'Inter ferma cala molto di più (vedi «Prova»).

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
Due scelte separate all'inizio: **dove** si parte (Rookie, Semi-Pro, Pro, Elite) e **quanto** si gestisce (Allenatore, Manager). Tutte le combinazioni valgono. Un motore solo: in Allenatore le stesse funzioni vengono chiamate dal club invece che dall'utente.

| Tema | Decide l'allenatore | Decide il club |
|---|---|---|
| Campo | formazione, modulo, atteggiamento, cambi: la partita resta com'è oggi | – |
| Acquisti | fino a nove per finestra: il ruolo, poi un nome su tre | prezzo, stipendio, trattativa |
| Cessioni | fino a cinque punti fermi; sì o no sui titolari, anche scontenti | riserve in età o scontente |
| Soldi | – | biglietti, sponsor, stipendi, osservatori; mai prestiti |
| Stadio | si guarda, senza comandi | solo i lavori necessari per restare in regola |
| Carriera | offerte di panchina | obiettivo, fiducia, esonero per i risultati |

### Mercato
- All'apertura di ogni finestra una schermata sola: ruoli da rinforzare (lo staff ne suggerisce due), punti fermi, tre nomi per ruolo con età, valore stimato e pro e contro a parole. Si può rispondere «nessuno dei tre» o «fai tu».
- I tre nomi sono diversi per tipo: pronto, giovane, economico. Tutti già acquistabili con il budget, stipendio compreso.
- Il direttore vede un giocatore del mondo su due, diverso a ogni finestra: così i nomi cambiano e non arriva sempre il migliore in assoluto. Per un ruolo i nomi possono essere meno di tre, o nessuno se mancano i soldi.
- Se l'allenatore non risponde, all'ultima settimana di mercato decide il direttore.
- Alla prima settimana di ogni finestra il club non vende: l'allenatore deve poter segnare i punti fermi. Per le riserve che valgono quasi come un titolare chiede lo stesso.
- **Cessioni**: un punto fermo non si vende mai. Se chiede lui la cessione resta scontento, con il morale basso: è il prezzo della scelta. Un titolare si vende solo con il sì dell'allenatore. Nessuna cessione che lasci scoperto un ruolo.
- **Non rientra nei piani** (25 dicembre 2026, chiesto dall'utente): dalla scheda del giocatore l'allenatore ne segnala al massimo nove per finestra (erano tre fino al 29 dicembre 2026) (venduti compresi), in qualsiasi momento, anche a mercato chiuso. Il club li vende da sé dalla prima settimana di mercato: subito con un'offerta da almeno 0,85 volte il valore, a qualsiasi cifra nella seconda metà della finestra. Mai sotto il minimo del reparto. Finché restano, morale al massimo a 40. L'allenatore non tratta il prezzo: quello resta di Manager.
- Ogni titolare venduto dà diritto a un acquisto in più: così dopo una retrocessione si può ricostruire.

### Perché l'automatico non rende più di Manager
Il club compra alla cifra richiesta, che nel codice è il 4-14% sopra il minimo del venditore, e vende alla prima offerta, l'88-97% del massimo del compratore. Chi tratta a mano fa meglio. Inoltre ci sono al massimo nove rinforzi per finestra, pagati con lo stesso budget, niente compravendita per guadagno e niente ampliamenti dello stadio. Non serve un malus artificiale.

### Perché non punisce l'allenatore
- Nessun esonero per i conti: valgono solo i risultati. Dal 29 dicembre 2026 un club in risanamento può però cedere anche titolari (vedi «Come sta il club»).
- Il club spende entro `Finanze.margine` e tiene una riserva, così resta in salute.
- Requisiti dello stadio sistemati durante la stagione di deroga, anche se la cassa va sotto zero.

### Partite e velocità
- **La partita non si tocca** (deciso dall'utente, 24 dicembre 2026): stessi tempi, stesse soste, stesse scelte. «Il gioco è bello per quello». Il ritmo rapido proposto all'inizio è scartato.
- Si risparmia **tra** una partita e l'altra: niente Finanze e nessuna decisione sullo stadio, mercato in una schermata per finestra, dalla fine di una partita direttamente alla preparazione della successiva.
- **Vai alla prossima partita**: salta le settimane vuote, ma si ferma per infortuni, mercato, ultimatum e offerte di panchina.

### Come sta il club (dell'utente, 29 dicembre 2026)
Si decide dai conti veri quando la finestra si apre e vale fino alla chiusura (`Direttore.situazione`); si legge in Mercato e Società con il motivo.

| Stato | Quando (cassa stimata a fine anno, in quote degli stipendi) | Stipendi, rispetto a quelli sostenuti | Mercato |
|---|---|---|---|
| In crescita | oltre 15% e anno normale in utile | fino a +10% | tutto il margine; osservatori migliori; amplia lo stadio se è quasi pieno |
| In equilibrio | da 2% | fino a +4% | 85% del margine, o il 90% delle cessioni |
| Attenta | sotto 2%, o ultima stagione in rosso | nessun aumento | metà del margine, o il 70% delle cessioni |
| In risanamento | sotto -10%, o secondo rosso in vista | -8% | 50% delle cessioni; può cedere chiunque |

- **Risanamento**: dalla terza settimana, fino a tre cessioni decise dal club, finché la stagione non torna in pari. Parte il giocatore meno caro che basta a coprire il buco, i punti fermi per ultimi; la pagina dice chi è il primo a rischio. Ogni cessione dà un acquisto in più.
- **Il mercato non si ferma**: una parte delle cessioni torna sempre in acquisti e con meno di 23 in rosa un sostituto economico è sempre permesso.
- La proprietà non copre più tutto il rosso: apporto come in Manager.
- **Misura** (6 club, 3 storie, 3 stagioni, allenatore che non dice nulla; milioni, Murata in migliaia; prima / dopo): risultato di gestione medio Palermo -3,8 / +1,6, Stoke -5,5 / +1,2, Modena -0,4 / +1,7, Lecce +6,2 / +4,1, Carrarese -0,7 / +0,2, Murata -1,1 / +0,2. Peggior cassa Palermo -16,9 / -1,2, Stoke -25,8 / -2,8. Apporti della proprietà Palermo 16,3 / 1,7, Stoke 23,8 / 0,8.
- **Rifare la rosa a ogni finestra** non è più pagato dalla proprietà (Palermo, tre storie: apporti 31,2 / 0) e gli stipendi restano entro quelli sostenuti. La squadra si rinforzava lo stesso per i ragazzi gratis da rivendere: corretto il 29 dicembre 2026, vedi «Riserve» in `docs/MERCATO.md`.
- **Rosa corta**: per finanziare gli acquisti il club può scendere a 18-20 giocatori.

### Mercato bloccato, corretto il 29 dicembre 2026 (segnalato dall'utente: tre stagioni senza movimenti)
- **Causa**: con i conti stimati in rosso il budget era zero, quindi nessun nome; vendendo senza comprare i reparti arrivavano al minimo e si fermavano anche le cessioni. Dimezzata la riserva iniziale, succedeva a molti club.
- **Budget minimo**: tolto lo stesso giorno, con il motore dei conti nuovo. Al suo posto «Come sta il club».
- **Basta indicare il ruolo**: se l'allenatore non sceglie un nome, all'ultima settimana lo sceglie il direttore, se trova qualcuno che serve.
- Una ricerca senza nomi si rifà ogni volta. Chi non rientra nei piani parte anche con il reparto al minimo, nella seconda metà della finestra: sale un ragazzo.
- Misura, tre stagioni con un allenatore che chiede sempre due rinforzi, acquisti prima / dopo: Palermo 0 / 10, Lecce 3 / 8, Inter 4 / 8, Murata 3 / 5. Indicando solo il ruolo: Palermo 5, Lecce 4.

- **Quanti movimenti** (dell'utente, lo stesso giorno): in media 5, ma 7-9 quando servono o si vuole rifare la rosa, come dopo una promozione o una retrocessione. Per finestra fino a 9 acquisti e 9 fuori dai piani, anche più d'uno nello stesso ruolo. Il freno è il budget.
- Appena l'allenatore ha indicato qualcosa, il mercato non lo ferma più ogni settimana. Se non dice nulla, il direttore cerca 2 rinforzi, di più con la rosa corta, 2 in più dopo un cambio di serie; prende solo chi serve, quindi spesso meno.
- Misura, una storia per club, acquisti / cessioni per stagione (la prima ha solo il mercato di gennaio). Rifacendo la rosa ogni volta: Palermo 7/9, 13/18, 10/16; Lecce 6/8, 11/17, 12/16; forza a fine stagione 66,4 → 67,3 e 62,5 → 64,0, rosa tra 22 e 25. Allenatore muto: 1-3 acquisti a stagione.

### Mercato simultaneo (approvato dall'utente, 1 gennaio 2027)
- **Budget visibile** (`Direttore.soldi`): da spendere ora, incassato, speso e offerte sul tavolo, per questa finestra.
- **Affare doppio** (`legato`, `compraVendendo`, `Affari.scambia`): per il ruolo scelto, oltre ai nomi già alla portata, un rinforzo più forte che si può avere vendendo qualcuno. Si provano tutte le offerte sul tavolo con i conti che ci sarebbero dopo e vince la coppia che rafforza di più la squadra. Vendita e acquisto si chiudono insieme o per niente. Mai punti fermi né chi l'allenatore ha già detto di non vendere. Oltre all'incasso usa al massimo metà del budget. Non lo usa il direttore quando fa da solo.
- **Le offerte non sono soldi da spendere prima**: se la vendita saltasse il club finirebbe in rosso.
- **Ogni settimana** e dopo ogni vendita si rifanno nomi e stato del club, e i ruoli messi da parte tornano disponibili (`fresco`, `incassato`). Prima lo stato restava fisso per tutta la finestra. In Manager non cambia nulla.

### Dopo un acquisto non si trovava più nessuno (segnalato dall'utente, corretto il 1 gennaio 2027)
- **Cause**: il primo nome poteva costare l'80% del budget, quindi per gli altri ruoli restavano spiccioli; e chi arriva sposta un titolare in panchina, così il nome dopo doveva essere più forte di lui.
- **Ora** (`PEZZO` in `direttore.js`): ogni nome costa al massimo metà di quello che resta, prezzo e stipendio. I posti vuoti tra i tre nomi vanno ai ricambi, più forti almeno dell'ultimo del reparto. Tutto il budget solo se non c'è nessun altro.
- Se non c'è nessun nome la pagina dice perché (`Direttore.perche`): soldi, stipendi o nessuno che ci migliori.
- Misura: 8 club, 16 finestre, un seme, prendendo sempre il primo nome: da 16 a 34 acquisti, con lo stesso budget. In tre estati su otto il club parte già senza soldi o con gli stipendi al limite: serve una cessione.

### Scheda Stadio in sola lettura (26 dicembre 2026, chiesta dall'utente: «solo per bellezza di vederlo»)
- `carStadioVista`: disegno, nome, posti, settori ed elementi da toccare, tabella Pubblico, lavori in corso del club. Niente lavori da ordinare, prezzi o cifre in euro. «Finanze» resta nascosta.
- Blocco anche nel codice: in Allenatore `Finanze.costruisci` e `Finanze.prezzo` funzionano solo se li chiama `direttore.js`; `prestito` ed `estingui` mai.

### Obiettivi
In Allenatore i club di vertice chiedono di più: proposta, soglia di probabilità dal 50% al 36% (il progetto «puntare in alto», che esiste già) per i club più forti di ogni campionato. Approvato. Tra i traguardi si aggiunge «almeno secondi» nelle prime serie. «Più forti» = circa il 15% di ogni campionato, tre squadre su venti.

### Cambio di gestione
Solo a inizio stagione. La modalità compare accanto a ogni stagione dell'albo.

## Prova
Confronto accoppiato (stessa storia, club automatico contro club che nessuno tocca), tre stagioni, tre storie per club, allenatore finto che cede solo chi vuole andarsene:

| Club | Automatico, variazione di forza | Nessuno tocca nulla |
|---|---|---|
| Inter | -10,1, -4,0, -0,6 (media -4,9) | -8,1, -7,6, -5,6 (media -7,1) |
| Bologna | +0,8, +2,9, -2,4 (media +0,4) | -0,4, +4,5, -0,5 (media +1,2) |

- **Obiettivo del disegno raggiunto a metà.** I conti restano sani (una chiusura in rosso su 18 stagioni) e l'automatico non rende troppo. Ma la forza non è stabile: con sei storie l'automatico non è distinguibile dal club fermo, e l'Inter cala in tutti e due i casi.
- Il motivo è il budget, non la scelta dei nomi: i rinforzi si pagano soprattutto con le cessioni (`docs/FINANZE.md`), e un allenatore che dice sempre di no non libera soldi. Da rivedere giocando.

Attenzione: la forza di un club cambia da sola di 2-3 punti a stagione, quindi una storia sola non dice nulla.

## Modalità Tifoso (31 dicembre 2026)
Chiesta dall'utente: allineare la simulazione senza intervento a una modalità, sotto Allenatore e Manager.

- **Stato**: è l'Allenatore con un contrassegno in più, `W.mio.man.gest = "all"` e `tif = 1` (`Direttore.tifoso`). Così conti, mercato, stadio e rose seguono le regole della società già scritte. Nella storia le sue stagioni hanno `tf: 1`: non contano per la fama né per i titoli di chi poi allena.
- **Chi decide**: formazione, cambi e tattica lo staff; il resto la società. Le domande che in Allenatore arrivano all'utente le chiude `decide` in `direttore.js`: parte chi vuole andarsene o chi viene pagato almeno 1,12 volte il valore, uno per settimana.
- **Partite**: «Vai alla partita» la gioca tutta e poi scorre la cronaca intera senza soste (`intero` e `guarda` in `partita_vista.js`), con «Salta»; oppure solo il risultato.
- **Avanzamento** (`corriT`, `Carriera.corri`): prossima partita, un mese, fine stagione, con il tasto «Ferma». Ci si ferma solo per ciò che si sceglie: sorteggi (acceso), coppe, ultime cinque giornate (`W.mio.fer`).
- **Schede**: Settimana, Rosa, Mercato (solo i trasferimenti), Calendario, Classifica, Ranking, Stadio, Storia. I valori dei giocatori restano stime, così passando ad allenare non si parte sapendo tutto.
- **Estate** (`renderFineT`): si resta, si passa a un altro club qualunque, e basta. Il passaggio ad allenatore c'è nel codice (`Carriera.allena`) ma è **spento** (`PASSA` in `page.html`): l'utente vuole poter allenare anche la grande tifata, con fama molto bassa e uno svantaggio da recuperare; regole in discussione. Se il club esce dai campionati del gioco se ne sceglie un altro.
- Da Allenatore o Manager non si torna Tifoso: sarebbe un modo per evitare l'esonero.
- Prova: due stagioni con Murata e Inter, cambio di club e passaggio ad Allenatore; nessun esonero, fama e fiducia ferme, salvataggi validi.
