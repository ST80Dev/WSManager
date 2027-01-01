# Grafica della partita seguita

Aggiornato al 21 dicembre 2026. Codice: `src/partita_stat.js` (dati), `src/partita_vista.js` (grafica), `src/colori.js`, `src/stemmi.js`. Prove: `node src/partita_test.js` (pochi secondi).

## Principio

Le statistiche **raccontano** la partita, non la decidono. Il motore stabilisce i gol; possesso, territorio, tiri, angoli, falli e gialli si ricavano dopo, da gol attesi (`st.lh`, `st.la`), atteggiamenti, punteggio e gol usciti. Usano generatori propri (`World.gen` con chiavi `stat…` e `stile`), mai quello della partita. Conseguenza da ricordare: il giocatore vede l'effetto delle sue scelte su queste barre, ma le barre non anticipano il prossimo gol più di quanto facciano forze e atteggiamenti.

Verificato confrontando il `carriera.js` precedente e il nuovo su 6 carriere di una stagione (228 partite seguite con atteggiamenti variati): gol, minuti, classifiche e carriera identici. `partita_test.js` ripete la prova confrontando statistiche vere e statistiche finte.

## Che cosa si vede

Schermata rifatta il 22 dicembre 2026 su richiesta dell'utente: su tablet e computer tutto ciò che serve per decidere sta in una sola schermata.

- **Tabellone**: una striscia con stemmi, nomi, marcatori, risultato, minuto, competizione e turno.
- **Comandi**: atteggiamento a sinistra (icona e una parola), a destra tempo animato, "Fino alla fine" e **Avanti**. Qui compaiono anche il cambio proposto, con il modulo che ne risulta, e a fine partita il commento con "Continua". Sul telefono la barra resta fissa in basso.
- **Giocatori e voti** delle due squadre affiancate (sul telefono una alla volta). Freccia verde in su = entrato, rossa in giù = uscito, con il minuto. Solo chi è in campo ha la sigla del ruolo: chi esce, per cambio, rosso o infortunio, la perde. Panchina richiudibile.
- **Cronaca**: ogni riga ha minuto, icona, sigla di tre lettere della squadra (`src/sigle.js`, sempre diverse nella stessa partita) e testo; il nome intero del club resta solo per i lettori di schermo. Il nome proprio dei giocatori sparisce nelle righe in cui non ci sta (`accorcia`). Colore della squadra a sinistra; riempie l'altezza disponibile e scorre dentro.
- **Andamento**, **numeri** in righe singole con barre a farfalla, **campo** con fasce e tiri, **altri campi**.
- **Disposizione**: tre colonne da 960 px, due da 600, una sul telefono. Senza una proposta di cambio aperta, la griglia finisce a 885 px di altezza su 1440x900, 764 su 1180x820, 752 su 1024x768. In verticale, telefono e tablet, l'ordine è andamento, giocatori e voti, cronaca, poi il resto (scelta dell'utente, 25 dicembre 2026); sul tablet la cronaca sta accanto a numeri e campo.
- **Tempo che scorre** (24 dicembre 2026): 0,42 secondi al minuto; le azioni importanti fermano l'orologio finché si leggono. Azioni lente per scelta dell'utente (lettura comoda, suspense, suoni non ravvicinati): 50 ms a lettera, circa 10 secondi l'una (velocizzate del 15% il 25 dicembre 2026, chiesto dall'utente); chi ha fretta usa "Salta" o "Fino alla fine" (8 secondi più gol e rossi). Ogni riga di passaggio resta almeno 2,2 secondi (1 più 50 ms a lettera, `lettura`): se intanto arriva un'azione, l'orologio aspetta. In media una partita dura 3 minuti e 20, più le soste (20 partite: da 2 minuti a 4 e mezzo, una da 6 e mezzo; prima 2 minuti e 16; si rimisura con `studi/suoni/durata.js`). L'ultimo quarto d'ora con il recupero dura 19 minuti e fino al 24 dicembre 2026 scorreva per errore come «Fino alla fine»: ora è raccontato come gli altri. Tasto "Salta"; spento con `prefers-reduced-motion`. La partita è salvata prima che parta l'animazione.
- **Recupero** (26 dicembre 2026, chiesto dall'utente): da 2 a 9 minuti, secondo cambi, gol, infortuni e cartellini del secondo tempo (`Stat.recupero`; di solito tra 3 e 7); al 90' una riga lo annuncia. È solo il numero scritto: il motore gioca sempre 4 minuti (`DUR`), quindi risultati, voti e stanchezza non cambiano.
- **Telecronaca** (`src/telecronaca.js`): in una barra larga tutta sua, tra quella dei comandi e i riquadri (dal 24 dicembre 2026). Resta anche a gioco fermo, con l'ultima battuta o «Gioco fermo», così la pagina non salta. Mentre il tempo scorre, l'azione si racconta in 2-4 battute: quella di adesso in grande, le precedenti sopra. La barra dei comandi non cambia mai. Il riquadro della cronaca è la colonna più larga su computer; l'azione poi resta in cronaca, in evidenza. L'esito resta circa 4 secondi, un po' di più o di meno secondo la lunghezza (26 dicembre 2026, chiesto dall'utente; prima circa 6, fino a 8 con un'altra azione vicina). **Rigore**: fallo, poi «RIGORE!» con il fischio su fondo giallo, poi i tiri; in cronaca l'etichetta «Rigore». Regole:
  - le battute prima dell'esito, l'icona e il suono d'attesa sono **uguali per gol, parate e tiri fuori**: non si deve capire prima come finisce;
  - si raccontano tutte le occasioni e un quinto degli altri tiri da 16-30 metri, altrimenti da lontano sarebbero sempre gol;
  - schemi d'azione compresi angoli, punizioni, rigori e rimesse; angolo e punizione solo se risultano nei numeri. Il motore non ha i rigori: è solo racconto, per tiri senza assist da posizione compatibile. Quanti tiri di ogni esito diventano rigori lo dice `QRIG` (31 dicembre 2026): 76% segnati, circa uno ogni 4-5 partite (prima 51%, segnalato dall'utente);
  - le frasi usate si ricordano da una partita all'altra e non tornano finché non sono passati i tre quarti del gruppo;
  - i nomi seguono i **voti già decisi** per quel quarto d'ora: spreca più spesso chi scende, sventa un difensore che sale, serve chi sale. Non cambia risultato né voti;
  - l'esito si legge una volta sola: il grido non ripete la parola della frase (`grido`), la barra non rianima lo stesso testo quando il gioco si ferma, l'elenco Cronaca mostra l'azione solo quando la barra è passata oltre, senza grido; a gioco fermo la mostra subito ma senza racconto;
  - righe di passaggio anche per qualche fallo e angolo, tra quelli contati nei numeri; il minuto è scelto a caso nel tratto;
  - il suono dell'esito parte con la battuta dell'esito, mai prima.

**Cambi a mano**: si tocca un proprio giocatore nell'elenco e si sceglie chi entra; prima chi gioca nello stesso reparto, poi i più in forma. `Carriera.campo` e `Carriera.cambio` (docs/ROSE.md, § 6 quater). I cambi ordinari li fa anche lo staff, finché non si toglie la spunta nelle istruzioni della carriera (`W.mio.regole.cambi`).

**Proposta di cambio**: `Carriera.proposta` può restituire anche `modulo: {da, a}` e `altri: [{esce, entra}]`; se manca `modulo`, la vista lo conta dai reparti.

**Colori delle squadre** (`src/colori.js`): riquadri, barre, campo e icone prendono i colori tipici delle due squadre. Nel confronto a occhio con gli stemmi scaricati i colori risultano coerenti. `Colori.coppia` sceglie, separatamente per tema chiaro e scuro:
1. il primo colore di entrambe; se si somigliano, il secondo degli ospiti; poi il secondo della squadra di casa; poi i secondi di entrambe;
2. se hanno gli stessi colori, gli ospiti cambiano luminosità.

Due colori "si somigliano" sotto 18 di distanza OKLab, o sotto 9 per chi non distingue rosso e verde. Ogni tinta si scurisce o schiarisce fino a un contrasto di 3 a 1 con lo sfondo; il bianco si usa solo nel tema scuro, il nero solo in quello chiaro. Verificato su tutti gli abbinamenti di campionato (`node src/colori_test.js`). I colori delle squadre, comprese le 306 che giocano solo le coppe, sono inseriti a memoria: per correggerne uno si cambiano due lettere. Posizione (sinistra/destra, sopra/sotto) e nomi ripetono sempre l'informazione del colore.

**Stemmi** (`src/stemmi.js`, cartella `stemmi/`): file separati dalla pagina, scelta dell'utente (dicembre 2026) che ha accettato la questione dei diritti. Presenti 937 stemmi su 953 (mancano Juvenes/Dogana, Pennarossa, dieci club di riserva e quattro che giocano solo le coppe: Brann, Hradec Králové, KF Malisheva, FK Maxline Vitebsk); peso totale 6,2 MB, ognuno caricato solo quando serve. Dove manca il file c'è uno scudetto disegnato con i colori della squadra. Compaiono in partita, prossima partita, scelta della squadra, classifica, risultati e scheda Europa (`nomeEu` in `page.html`). `STEMMI_DENTRO=file.html node src/build.js` scrive anche una copia unica con gli stemmi incorporati, da aprire senza la cartella.

Icone: 20 disegni propri in SVG, griglia 24, tratto 2.

## Formule

**Misurate** su 8.049 partite vere (football-data.co.uk, stagioni 2023-24, 2024-25 e 2025-26 di Serie A e B, Premier, Championship, Liga, Bundesliga, Ligue 1). I gol attesi vengono dalle quote medie. Si rifanno con `node studi/partita/tara.js cartella-csv` (i CSV non sono nel repository). Regressione di Poisson, ln media = a + b·ln(gol attesi propri) + c·ln(gol attesi avversari):

| | a | b | c |
|---|---|---|---|
| Tiri | 2,409 | 0,531 | −0,126 |
| Angoli | 1,489 | 0,496 | −0,202 |
| Falli | 2,630 | −0,332 | −0,219 |

Tra i tiri che non sono gol, il 26% è in porta. I tiri si moltiplicano per 0,94, perché nel gioco si aggiungono la spinta di chi è sotto e le mosse dell'avversaria. I gol sono sempre anche tiri in porta. Ogni fallo vale un giallo con probabilità media 17%, crescente nella partita.

**Stimate da me, senza una misura dietro**:
- Possesso: 49 + 17,6·tanh(ln(lh/la)/1,6) + dominio della giornata (deviazione 6,8) + stile delle squadre (±4, fisso per stagione) ± atteggiamento − 2,5 a chi è avanti. Tra 17 e 83.
- Atteggiamento su tiri propri, tiri avversari, possesso: offensivo ×1,20, ×1,18, +3; difensivo ×0,72, ×0,95, −7.
- Territorio: dipende da possesso, rapporto tra i tiri, atteggiamento e caso. Percentuale mostrata = fasce nella metà avversaria più metà di quella centrale.
- Posizione dei tiri, occasioni nitide, andamento al minuto.

Espulsioni, gialli con il nome, infortuni e cambi vengono da `campo.js` (docs/ROSE.md, § 6 quater).

## Numeri ottenuti

6.000 partite con atteggiamento equilibrato, tra parentesi il vero:

| | Casa | Ospiti | Deviazione | Correlazione casa-ospiti |
|---|---|---|---|---|
| Tiri | 13,6 (13,9) | 11,7 (11,3) | 5,2 (5,2) | −0,35 (−0,31) |
| In porta | 4,7 (4,7) | 4,0 (3,9) | 2,4 (2,4) | −0,15 (−0,13) |
| Angoli | 5,7 (5,4) | 4,8 (4,3) | 2,8 (2,8) | −0,28 (−0,26) |
| Falli | 11,9 (11,8) | 12,3 (12,2) | 4,0 (4,0) | 0,20 (0,13) |
| Gialli | 2,0 (1,9) | 2,1 (2,2) | 1,5 (1,4) | 0,02 (0,17) |

- Chi vince ha tirato di più nel 64% dei casi (vero 59%); chi vince ha avuto meno possesso nel 42%.
- Possesso di casa: media 51, 90% delle partite tra 35 e 67. Non confrontato con dati reali: la fonte non lo riporta.
- Casa sempre difensiva / equilibrata / offensiva: possesso 44 / 51 / 54, territorio 43 / 51 / 55, tiri 9,6 / 13,3 / 16,2.

Limiti: angoli degli ospiti 11% sopra il vero; i gialli delle due squadre sono quasi indipendenti, nella realtà un po' legati; stesse formule per tutti i campionati, mentre in Serie B i falli veri sono 14,4 a squadra e in Bundesliga 10,8.

## Stato e salvataggio

`W.live.stat` (circa 4 KB al massimo, sparisce a fine partita): struttura in testa a `partita_stat.js`. Lo verifica `PartitaStat.controlla`, chiamata da `Carriera.controlla`. Nelle partite salvate senza `stat` il già giocato si ricostruisce da gol e punteggio, supponendo atteggiamento equilibrato. `W.live.tiri` e `W.live.press` restano e si ricavano da qui.

## Agganci

- `carriera.js`: `passo` chiama `Stat.tratto` alla fine; nuova `Carriera.statistiche(W)`; una riga in `controlla`.
- `page.html`: `renderLive` prepara i dati e chiama `PartitaVista.mostra`; `daMin` è il minuto da cui far scorrere il tempo.
- `build.js`: incorpora i file nuovi e l'elenco degli stemmi presenti.
- `page.html`: `Stemmi.di(nome, "p")` in classifica, risultati e scheda del club.

### Supplementari e rigori
Nelle gare a eliminazione in parità (contando l'andata) la partita dell'utente prosegue, scelta sua del 21 dicembre 2026. Codice: `oltre`, `manca`, `rigori` in `carriera.js`; prove: `node src/supplementari_test.js`.
- **Supplementari** (`W.live.sup`): stesso motore, con un terzo dei gol attesi come nel calcolo automatico di `coppe.js`. Pause al 90', al 105', al 120' e dopo i gol. L'avversaria usa le sue due regole solo nel secondo tempo supplementare.
- **Rigori** (`W.live.rig`): cinque a testa, fermandosi quando la serie è decisa, poi a oltranza. Comincia una squadra a caso. Ogni tiro entra nel 75% dei casi (stima, in linea con il 70-75% delle fonti trovate), uguale per tutte. Si mostrano uno alla volta; l'utente non ha scelte da fare.
- Il risultato dei 90 minuti non cambia. Cambiano, rispetto a prima, gli esiti delle parità dell'utente, che ora si giocano.
- Su 3.000 supplementari equilibrati: 1,04 gol (automatico 1,02), 53% decisi prima dei rigori (53%), ai rigori 51% alla squadra di casa, 75% di tiri segnati.
- `Coppe.gioca` riceve in più `s` (supplementari) e `d` (rigori). Nelle gare delle altre squadre tutto resta come prima.
- Nel ritorno l'avversaria e le regole automatiche dell'utente (avanti difendi, sotto attacca) decidono sul risultato complessivo, `vantaggio` in `carriera.js` (corretto il 21 dicembre 2026: prima guardavano solo la partita).

## Formazione

`src/formazione.js` disegna la scheda Formazione della carriera (scelte e controlli restano in `carFormazione`, `page.html`): campo in verticale dalla propria porta alla trequarti avversaria, con le proporzioni vere tranne l'altezza, ridotta del 20%. Tessere e panchinari mostrano bandiera, reparto principale (pieno) e secondo (contorno), lati coperti, condizione (barra) e valore. "Fuori ruolo" e "fuori lato" si segnalano sulla tessera. **Sigle** (scelta dell'utente, 22 dicembre 2026): G/D/M/A per i reparti e L/C/R per i lati, in tutte le schermate; in italiano D e C avrebbero avuto due significati. Nei dati restano P/D/C/A e S/C/D.

## Giocatori e voti in partita

Richiesti dall'utente il 22 dicembre 2026: elenco dei giocatori nella schermata della partita, con voti che cambiano a ogni blocco di 15 minuti, subentrati compresi. Prove: `node src/voti_test.js` (circa 25 secondi).

- **Cosa si vede**: le due squadre affiancate (sul telefono una alla volta, la propria per prima); per ognuno ruolo, nome, minuto di entrata o uscita, gol, cartellini, infortunio. Chi entra sta sotto chi sostituisce; in fondo la panchina. I club esteri delle coppe non hanno una rosa: lo si dice.
- **Dati**: `Carriera.pagelle(W)` → `Campo.pagella`. Non modifica la partita e non salva nulla: i voti si ricalcolano dallo stato, sempre uguali.
- **Formula** (`Rosa.votoOra`): quella di `daiVoti`, sui soli minuti giocati. Risultato rispetto all'atteso e livello pesano 0,15 + 0,85 × parte di partita giocata (stima). La giornata buona o cattiva è un numero per quarto d'ora che si somma ai precedenti. Con 90 minuti giocati coincide con `daiVoti`.
- **Chi esce** tiene il voto del momento. **Senza voto** (s.v.) sotto i 18 minuti, salvo gol o rosso; i titolari ancora in campo ce l'hanno dal 15'.
- **Voto finale**: `Carriera.chiudi` registra nella rosa gli stessi voti mostrati (`v.voti`), quindi media stagionale e morale partono da lì. Per le partite delle altre squadre resta `daiVoti`.
- **Pesi ridotti** (`PESI_VOTO` in `rosa.js`, 22 dicembre 2026): l'utente ha segnalato che in un 2-0 i vincitori prendevano quasi tutti 8-10 e gli sconfitti 3-4. Pesano meno risultato, gol subiti e fatti, livello e sorte; gol, assist, parate e papere come prima; l'espulsione un po' di più. Titolari, 120 partite di 4 squadre:

| Scarto | Media prima | Media ora | 8 o più, prima | ora | 4 o meno, prima | ora |
|---|---|---|---|---|---|---|
| +2 | 7,4 | 7,0 | 48% | 33% | 2% | 0% |
| +1 | 7,2 | 6,8 | 46% | 26% | 3% | 1% |
| 0 | 6,2 | 6,3 | 18% | 13% | 12% | 4% |
| −1 | 5,5 | 5,9 | 9% | 6% | 25% | 7% |
| −2 | 5,3 | 5,7 | 6% | 3% | 29% | 10% |

  Con un 2-0, tra chi vince senza gol né assist prende 8 o più il 20%.
- I voti raccontano la partita, non la decidono. Non tengono conto dei gialli.

**Eccezione (assist e portieri)**: le parate della partita seguita entrano nel voto del portiere, quindi nel morale e, di poco, nelle partite dopo. Il risultato della partita in corso non cambia mai.

## Presentazione e calcio d'inizio (22 dicembre 2026, chiesto dall'utente)

- **Scheda Settimana**: la prossima partita è una presentazione televisiva (`presenta` in `page.html`, classi `.tv`), sempre scura anche nel tema chiaro: fascia con competizione e giornata, due metà nei colori delle squadre (`Colori.coppia(...).scuro`), stemmi grandi, forma. Il confronto della forza (barre contrapposte) dal 26 dicembre 2026 sta nel prepartita, sotto gli stemmi (scelta dell'utente). L'oro segna solo il dato migliore e l'azione principale. La tua squadra è un riquadro a parte (`squadraOggi`).
- **«Vai alla partita» non gioca nulla**: apre la schermata al minuto 0 (`D.via`, `Carriera.daIniziare`) con le formazioni e «Come vuoi cominciare?». «Calcio d'inizio» gioca il primo tratto. La scelta resta l'abitudine della squadra (`W.mio.att`).
- **«Cambia formazione»** annulla l'ingresso in campo (`Carriera.annulla`) solo prima del calcio d'inizio; rientrando con lo stesso undici la partita è identica.
- L'atteggiamento nelle «Opzioni della partita» serve solo per «Solo il risultato» e per le settimane simulate.

## Cambi e portieri (22 dicembre 2026, chiesto dall'utente)

- **Proposte e cambi a mano**: di ogni giocatore si vedono ruoli e lati suoi, il posto che prende davvero, l'avviso «2º ruolo / fuori lato / fuori ruolo» con i punti persi, il valore in quel posto e la differenza con chi esce. I dati vengono da `Campo.candidati` e `Campo.proposta`, che provano il cambio su una copia dell'assetto.
- **Finestra dei cambi** (22 dicembre 2026, chiesto dall'utente): proposta e scelta a mano si aprono in una finestra sopra la partita, con chi esce e chi entra affiancati e ogni numero con la sua scritta. La riga dentro la barra dei comandi era troppo larga e i valori non si capivano.
- **Secondo portiere**: se il titolare è espulso entra la riserva e lascia il campo un attaccante o un centrocampista. La cronaca lo dice («serviva un portiere») e nell'elenco il secondo portiere sta sotto il primo. Se tra i pali va un giocatore di movimento, la cronaca lo segnala.
- **Senza voto**: chi gioca meno di 18 minuti compare nei voti finali con «s.v.» (`nov.sv`).

**Rigori finali** (`rigoriVista` in `partita_vista.js`, 22 dicembre 2026, scelta dell'utente: niente porta né figure, solo spunte e X grandi con i tiratori per nome): finestra a tutto schermo, una riga per coppia di tiri. Attesa di 2,6 secondi prima di ogni tiro, 3,9 se decide (`ATTESA`, `DECISIVO`), poi 1,6 per l'esito. "Tira subito" salta l'attesa, "Salta" va alla fine. Si aprono anche con il tempo animato spento e anche premendo "Salta" durante i minuti. I tiratori (`Campo.tiratori`) sono chi è in campo alla fine, dal migliore per Tiro, Carattere e Tecnica, portiere per ultimo: danno solo un nome, l'esito resta quello di `Carriera.rigori`.

**Ferma o in corso** (25 dicembre 2026, dall'utente): mentre si gioca la barra dei comandi dice "Si gioca" e "Salta" è un pulsante neutro tratteggiato; a gioco fermo la barra ha bordo e fondo oro, dice a che minuto è ferma e "Avanti" è oro e pulsa. Per 0,45 secondi dopo la fermata "Avanti" non risponde: un tocco su "Salta" arrivato tardi non fa ripartire la partita.

**Nome dello stadio** (25 dicembre 2026, dall'utente): anche sotto il risultato, mentre si gioca. Viene da `src/stadi.js` (unico elenco dei nomi); in campo neutro è lo stesso scelto dalla presentazione (`Prepartita.impianto`).

**Nomi sul campo del prepartita** (31 dicembre 2026, dall'utente): `distendi` in `prepartita.js` sfalsa in altezza le carte vicine, allarga ognuna quanto chiede il nome e, se non basta, riduce appena il carattere. Il modulo resta leggibile: spostamenti di al massimo un decimo del campo.

**Andamento in accordo con i numeri** (1 gennaio 2027, dall'utente): il grafico esagerava, col 58% di territorio una squadra aveva l'82% dei minuti. Ora il fondo del grafico è metà territorio e metà possesso, più contenuto e con più alti e bassi (`SPINTA`, `ONDA` in `partita_stat.js`). Su 230 partite: territorio oltre il 58% = circa 70% dei minuti, 53-58% = 57%, parità = 47%; una squadra con almeno l'80% dei minuti nel 3% delle partite invece del 20%. Chi si chiude o attacca sposta anche il grafico. I numeri non sono cambiati. Nel racconto delle azioni l'avvio dipende dall'andamento degli 8 minuti prima (`girof` chi sta spingendo, `giroc` chi stava subendo): prima poteva dire che si chiudeva la squadra che dominava.
