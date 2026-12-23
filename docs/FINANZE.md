# Finanze

Disegno chiuso con l'utente il 22 dicembre 2026. Nel gioco dal 23 dicembre 2026: cassa e stadio (vedi «Nel gioco»), acquisti, cessioni, rifiuti e vendita forzata (`src/affari.js`, dettagli in `docs/MERCATO.md`). Le regole valgono, le cifre sono di partenza e vanno tarate.

## Decisioni dell'utente
- È un manageriale, non un gioco finanziario: le finanze servono solo ad avere un **budget per gli acquisti** e a gestire **stadio e merchandising**, che pesano più del vero. Dal 23 dicembre 2026 lo stadio **non deve essere l'entrata predominante** (vedi manutenzione).
- Niente gestione degli stipendi, niente paracadute per le retrocesse, niente bilancio dettagliato.
- Stadio di partenza: ogni club col suo livello. Si amplia a pezzi (posti, tabellone, copertura, curve, distinti, secondo anello, suite, negozi).
- Prezzi dei biglietti decisi a mano, diversi per qualità del posto (tribuna, distinti, curva; coperto o no; con sedili o no).
- Prestito sì.
- La spesa per lo stadio deve rientrare in fretta, non in molti anni: il giocatore deve vederne l'effetto.
- **Costi di gestione**: una sola voce generica tra le uscite (trasferte, amministrazione, marketing), senza dettagli, che cambia con la serie e con l'andamento.
- **Rifiuti**: un giocatore può rifiutare un club di livello troppo più basso; anche la società venditrice può rifiutare, qualunque sia l'offerta.
- **Nessun tetto alla cassa.**
- **Giovani**: non migliorano per forza. Qualcuno a caso non sboccia; chi gioca poco e rende poco non esprime il potenziale e non aumenta di valore.
- **Premi fissi**, uguali per tutti, non proporzionati a entrate o uscite.
- **Rata del prestito fissa**, non legata all'incasso: chi perde e svuota lo stadio paga lo stesso. **Prestiti brevi e rimborso anticipato** (23 dicembre 2026): due anni bloccavano il gioco troppo a lungo.
- **Vendita forzata** se la cassa resta sotto zero.
- **Premi europei alti**: vincere la Champions vale almeno 4-5 volte lo scudetto di Serie A, abbastanza per gran parte di un giocatore sopra 80 (82 = 42 milioni).
- **Terzo anello**: lo stadio può arrivare a 100 mila posti, perché anche i top club abbiano motivo di ampliarlo.
- **Top club**: partono al massimo da 70 mila posti con il secondo anello già presente, anche se quello vero è più grande o ha un terzo anello.
- **Tifosi**: nessun limite basso al numero massimo di spettatori, né nelle serie piccole né tra i top club.
- **Manutenzione dello stadio** (23 dicembre 2026): costo fisso legato alla capienza, pieno o vuoto. Uno stadio grande rende solo se si riempie con continuità: 100 mila posti in un campionato medio o piccolo, pieni solo per le poche gare europee, non devono convenire.

## Regole
- Una cassa sola: quota fissa della società (secondo serie e blasone, già al netto degli stipendi e con la TV compresa) + stadio e merchandising + premi + cessioni - costi di gestione - acquisti - lavori - rata.
- **Budget delle grandi alzati** (chiesto dall'utente il 23 dicembre 2026): con i valori di mercato la prima estate dell'Inter bastava per un titolare. Quota di riferimento 30 milioni in Serie A e 66 in Premier (prima 16 e 38, poi 26 e 60; l'ultimo aumento compensa la manutenzione), più distanza tra grandi e piccole, cassa iniziale 55% del budget annuo (era 40%). Serie B e sotto quasi invariate. I premi di campionato non seguono più la quota e restano quelli di prima.
- Cessioni e premi si aggiungono. L'incasso arriva dopo ogni gara in casa.
- Rientro di un lavoro riuscito: 1-3 stagioni per i lavori piccoli, 4-7 per gli anelli. Il freno alla valanga sono i tifosi, che crescono piano con risultati, serie e blasone: i posti oltre i tifosi restano vuoti.
- Qualità del posto da 1 a 5 stelle, ricavata dai pezzi; un prezzo per ogni qualità presente.
- Prestito: uno alla volta, rata settimanale fissa. 10 settimane (+2%, fino al 20% del budget annuo), 25 (+4%, 40%), 50 (+8%, 80%). Si può rimborsare tutto in ogni momento pagando solo il capitale che resta, e chiederne subito un altro.
- Cassa sotto zero: acquisti bloccati; se è ancora sotto zero alla finestra di mercato successiva, la società vende un giocatore a 0,8 volte il valore.
- **Manutenzione** (`manutenzione` in `src/finanze.js`): ogni anno il 15% del valore dello stadio fino a 3 mila posti, 20% a 10 mila, 27% a 20 mila, 36% da 40 mila in su, più il 12% degli incassi. Valore = `c` x posti, quindi il costo per posto cresce con la grandezza e non dipende dalla serie. I posti di troppo ereditati all'inizio (Bari) non si pagano finché restano di troppo; quelli costruiti si pagano sempre.
- Con 100 mila posti la manutenzione è 28,7 milioni: l'Inter va in pari al 44% di riempimento, il Bologna al 51%, il Modena al 90%, San Marino mai. Bologna con 30 mila tifosi perderebbe 11 milioni l'anno.
- Rientro misurato a stadio pieno: 250 posti alla Carrarese 1,2 anni; copertura dei distinti a Lecce 1,8; secondo anello a Bologna 3,5; terzo anello all'Inter 3,7.
- Costi di gestione: circa 20% della quota della società, da -30% a +30% secondo coppe e risultati. Un solo addebito a settimana.
- Rifiuto della società: circa un titolare su quattro non è in vendita (rivale diretta, nessun sostituto nel ruolo, uomo simbolo). Si vede prima di offrire e resta uguale per tutta la finestra di mercato.
- Contro la valanga: offerte del computer per i giocatori dell'utente tra 0,7 e 1,1 volte il valore, e più basse per chi non gioca; i migliori chiedono di andare in club più grandi; quota fissa della neopromossa piena solo al terzo anno.
- Giovani fino a 23 anni: riuscita nascosta (circa uno su quattro non sboccia, uno su quattro sboccia molto) x minuti giocati x rendimento. Media generale di crescita uguale a oggi, per non spostare i livelli delle leghe.
- Premi (milioni): scudetto 5. Champions 25 in tutto: ingresso 3, vittoria nella fase campionato 0,5 (8 gare), ottavi 2, quarti 3, semifinale 4, finale 4, coppa 5. Europa League 10 (1; 0,2; 0,8; 1,2; 1,6; 1,6; 2,2). Conference 4 (0,4; 0,1 per 6 gare; 0,3; 0,5; 0,6; 0,7; 0,9). Turno preliminare superato 20 mila euro.
- Contro la caduta: tifosi che calano piano, costi che scendono con la serie.
- Pagina Finanze: voci raccolte in entrate, uscite, mercato e lavori, prestiti, con risultato della gestione e variazione di cassa; a fianco la stagione scorsa.
- Squadre del computer: solo un budget di mercato, nessuno stadio da gestire.

## Stadio
Quattro lati (tribuna, distinti, due curve) e quattro angoli. Ogni lato ha posti, sedili, copertura, secondo anello.

**Costo base a posto** `c = max(60, 40 x (posti totali / 1000)^0,65)` euro: cresce con la grandezza dello stadio, non con la serie. È anche un freno alla valanga.

| Pezzo | Costo | Settimane | Condizione |
|---|---|---|---|
| Curva | 1 c a posto | 4 | |
| Distinti | 1,5 c | 6 | |
| Tribuna | 2,2 c | 8 | |
| Angolo | 1,5 c | 4 | i due lati vicini |
| Sedili | 0,5 c | 2 | lato chiuso |
| Copertura | 0,8 c | 6 | sedili |
| Secondo anello | 1,6 c | 12, lato chiuso | sedili, lato al massimo |
| Terzo anello | 1,6 c | 16, lato chiuso | secondo anello |
| Tabellone (3 livelli) | 5% del valore dello stadio | 2 | |
| Negozi (5 livelli) | 10% | 4 | |
| Suite (10 per volta) | 10% | 6 | tribuna coperta, 10 mila posti |

Valore dello stadio = c x posti. Posti per anello: tribuna e distinti 12, 7 e 9 mila; curve 9, 5 e 6 mila; angoli 4 mila in tutto. Totali: 46 mila, 70 mila, 100 mila.

**Stelle**: curva 1, distinti 2, tribuna 3; sedili +1; copertura +1. Prezzo giusto rispetto alle 3 stelle: 0,5; 0,75; 1; 1,5; 2,2. Prezzo a 3 stelle: Serie A 20 euro, B 11, League Two 7, San Marino 4; sale o scende con classifica, avversaria e tifosi.

**Tifosi**: il blasone e la serie danno solo il punto di partenza; poi crescono con i risultati, piano ma senza tetto. A stadio troppo grande l'incasso non cresce.

**Riempimento** di un settore: `tifosi / posti x (1,8 - 0,8 x prezzo / prezzo giusto)`, tra 0 e 1.

**Partenza**: capienza vera dove si trova (fino a 70 mila), altrimenti stimata da blasone e serie.

**Aspetto** (chiesto dall'utente: 3D curato anche ai livelli bassi, rustico, caratteristico, non banale): assonometria ruotata, disegnata a pezzi con i colori del club; si tocca un lato per vederlo e ampliarlo.
- Sotto 3.500 posti: paese con campanile, casali, cipressi, vigna e grano; gradinate di legno e mattoni, tetto di lamiera color ruggine, campo spelacchiato, chiosco del bar, tabellone di legno.
- Poi: muri intonacati ad archi, palazzi, strada, parcheggio, torri faro.
- Con il secondo e il terzo anello: arena di cemento e vetro.
- Il pubblico disegnato segue il riempimento vero del settore; durante i lavori c'è la gru.

Bozza giocabile: `studi/stadio/bozza.html`. Le funzioni del disegno stanno tra `/* disegno` e `const T0` e non dipendono dal resto della pagina, tranne lo stato `S`.

## Nel gioco
- `src/finanze.js`: tutto il calcolo, stato in `W.mio.fin`. `Carriera` lo chiama dopo ogni settimana (`aggiorna`), a fine stagione (`chiudi`) e all'annata nuova (`annata`). Non cambia i risultati delle partite.
- `src/stadio_vista.js`: il disegno. Schede Stadio e Finanze in `src/page.html`.
- Quota della società: dipende dal livello della lega e dal blasone; 60% alla settimana 1 e 40% alla 25, prima delle finestre di mercato. Neopromossa: 60%, 80%, 100% in tre anni.
- Per ogni lega quota e prezzo dei biglietti si ricavano dal livello: una lega nuova non richiede dati.
- Premi di campionato: primo = 31% della quota tipica della lega (Serie A 5 milioni, Serie B 0,8), 2° 70%, 3° 50%, 4° 40%, prima metà 20%, promossa almeno 80%. Coppa nazionale: vinta 30%, finale 12%, semifinale 5%.
- Tifosi: +0,3% a vittoria, -0,25% a sconfitta; a fine stagione secondo le attese, promozione, titoli ed Europa, al massimo +20%.
- **Stadi veri** (chiesti dall'utente il 23 dicembre 2026): nome e capienza in `src/stadi.js`, 638 squadre, comprese quelle dei nove paesi in arrivo. Presi in blocco dai riquadri di Wikipedia in inglese (`studi/stadio/capienze.py`, poi `genera.js`); una ventina corretti o aggiunti a memoria, elencati in `genera.js`. Massimo iniziale 70 mila. Forma, sedili e copertura restano stimati dalla grandezza.
- Senza dato (qualche club di San Marino, squadre B, neopromosse dalle serie non giocate): stima dal blasone, tra 0,8 e 1,1 volte i tifosi.
- Tifosi di partenza: `blasone^0,75 x capienza^0,25`, dove «blasone» sono i tifosi stimati dal blasone.
- Se l'utente cambia squadra, cassa e stadio ripartono da quelli del club nuovo.
- Budget annuo previsto: Arsenal 133 milioni, Real 101, Inter 78, Juventus 70, Bologna 31, Lecce 17, Modena 4,3, Crewe 1,5, Tre Fiori 154 mila. In cassa all'inizio il 55%. Tolta la manutenzione, lo stadio dà circa un terzo del budget in Serie A e poco più del 40% dalla Serie B in giù.

## Da risolvere
- Oggi `invecchia` (`src/rosa.js`) fa crescere i giovani solo per età e caso: minuti e rendimento non contano.
- Oggi `riallinea` (`src/rosa.js`) riporta ogni anno la rosa alla forza della squadra con cambi automatici. Per la squadra dell'utente va invertito: la forza deve venire dalla rosa, altrimenti gli acquisti si annullano. Da concordare con la sessione principale.
- Entrate della Serie C e delle altre leghe: misurate solo Premier, Serie A, Serie B, League Two e San Marino.

## Ordine consigliato
1. Forza della squadra dell'utente ricavata dalla rosa (motore, con la sessione principale).
2. Valori e mercato (`docs/MERCATO.md`), con rifiuti e crescita dei giovani.
3. Cassa: quota, premi, costi, prestito.
4. Stadio: lavori, biglietti, tifosi, disegno.
