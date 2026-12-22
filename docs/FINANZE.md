# Finanze

Disegno in discussione con l'utente, cominciato il 22 dicembre 2026. Non ancora nel gioco.

## Decisioni dell'utente
- È un manageriale, non un gioco finanziario: le finanze servono solo ad avere un **budget per gli acquisti** e a gestire **stadio e merchandising**, che pesano molto più del vero, al posto di altre entrate reali.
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
- **Rata del prestito fissa**, non legata all'incasso: chi perde e svuota lo stadio paga lo stesso.

## Proposte da confermare
- Una cassa sola: quota fissa della società (secondo serie e blasone, già al netto degli stipendi e con la TV compresa) + stadio e merchandising + premi + cessioni - costi di gestione - acquisti - lavori - rata.
- Stadio e merchandising circa metà delle entrate normali (Serie A tipica: quota 16 + stadio 15 - costi 6 = 25 milioni), cessioni e premi esclusi. L'incasso arriva dopo ogni gara in casa.
- Rientro di un lavoro riuscito: 1-2 stagioni. Il freno alla valanga sono i tifosi, che crescono piano con risultati, serie e blasone: i posti oltre i tifosi restano vuoti.
- Qualità del posto da 1 a 5 stelle, ricavata dai pezzi; un prezzo per ogni qualità presente.
- Prestito: uno alla volta, addebito settimanale fisso. In una stagione (interesse 5%) fino a metà del budget annuo, in due (10%) fino a un budget intero.
- Cassa sotto zero: acquisti bloccati; se è ancora sotto zero alla finestra di mercato successiva, la società vende un giocatore a 0,8 volte il valore.
- Costi di gestione: circa 20% delle entrate normali, base fissa per serie più una parte che segue pubblico, coppe e risultati (da -30% a +30%). Un solo addebito a settimana.
- Rifiuto della società: circa un titolare su quattro non è in vendita (rivale diretta, nessun sostituto nel ruolo, uomo simbolo). Si vede prima di offrire e resta uguale per tutta la finestra di mercato.
- Contro la valanga: offerte del computer per i giocatori dell'utente tra 0,7 e 1,1 volte il valore, e più basse per chi non gioca; i migliori chiedono di andare in club più grandi; quota fissa della neopromossa piena solo al terzo anno.
- Giovani fino a 23 anni: riuscita nascosta (circa uno su quattro non sboccia, uno su quattro sboccia molto) x minuti giocati x rendimento. Media generale di crescita uguale a oggi, per non spostare i livelli delle leghe.
- Premi, tabella fissa per competizione e piazzamento, da tarare.
- Contro la caduta: tifosi che calano piano, costi che scendono con la serie.
- Squadre del computer: solo un budget di mercato, nessuno stadio da gestire.

## Da risolvere prima del codice
- Oggi `invecchia` (`src/rosa.js`) fa crescere i giovani solo per età e caso: minuti e rendimento non contano.
- Oggi `riallinea` (`src/rosa.js`) riporta ogni anno la rosa alla forza della squadra con cambi automatici. Per la squadra dell'utente va invertito: la forza deve venire dalla rosa, altrimenti gli acquisti si annullano. Da concordare con la sessione principale.
