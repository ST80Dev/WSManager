# Rose reali (studio, non ancora nel gioco)

Obiettivo: modalità con giocatori reali per le 96 squadre di ITA_A, ENG_1, ESP_1, GER_1, FRA_1. Circa 25 per squadra (minimo 22), nomi nelle squadre giuste, ruoli G/D/M/A e lati abbastanza corretti. Il mercato non va rispettato.

## Decisioni dell'utente
- Scala più ripida, che abbassa le serie minori: valore atteso dell'undici = 34,5 + 0,50 x forza (`COMP .5, LIV0 34.5, CAR0 13.3, SD_TIT 6.5`; oggi nel gioco 0,30 e 44).
- Riferimenti: Messi e Yamal al top 95-97, Lautaro 85-88, Barella 79-82, Bellingham almeno 85.
- Doti tipiche esaltate (Lautaro: Carattere 20, Velocità 16, Fisico 18).
- Spiccano solo 3-4 giocatori per rosa; gli altri ravvicinati.
- Centrocampisti alzati in Serie A (22 dicembre 2026): i titolari erano in media 68,9 contro 71-74 degli altri ruoli, ora circa 71. Controllare questa media per ruolo in ogni nuovo campionato.
- Prima si fissano le stelle, poi si adattano gli altri. Le ultime riserve (sconosciuti, giovani, a fine carriera) possono scendere.

## Regole
1. Profili a mano in `<squadra>.txt`: `nome|naz|nato|ruolo|2° ruolo|lati|8 caratteristiche|presenze|posizione|segno`. Caratteristiche: PAR DIF PAS TEC TIR VEL FIS CAR; `*` = dote tipica (si sposta al massimo di 1). Segno `S` = stella (il valore quasi non si muove), `R` = ultima riserva, `T` = tenuto (titolare da non abbassare, meno rigido di `S`).
2. Centrali puri solo `C` nei lati: con `CD` o `SC` il gioco li mette terzini.
3. **La forza si tara su titolari e riserve** (deciso dall'utente): i titolari pesano l'82,4%, la prima riserva di ogni ruolo il 17,6%, portiere escluso. È la quota di minuti misurata su una stagione di tutte le squadre (16.659 gare, uguale con due semi). Il confronto è con lo stacco normale di una panchina inventata: riserve forti = titolari un po' più bassi, riserve deboli = titolari più alti. Panchina 20 punti più debole = circa 6,5 di forza in meno (65 Elo).
   - Ordine: stelle `S` quasi ferme, poi si muovono soprattutto le riserve (penalità un quarto), infine gli altri titolari.
   - Chi sta oltre la seconda scelta non gioca quasi mai e non compensa nulla.
   - Se resta uno scarto: cambiare modulo o accettarlo fino a circa 2 per voce. Il Real nel gioco è già 51 Elo sotto ClubElo (PROGETTO.md, §8).
   - Un campionato intero: `lega.js ITA_A` (4 processi alla volta, circa un minuto); una sola squadra: `SQ="Nome"` con `tara.js`.
4. Carattere alto solo a chi lo ha come dote: è la causa più comune di scarto.
5. Attaccanti: vale il migliore tra i pesi di oggi (finalizzatore) e quelli da rifinitore (`RIF` in `tara.js`). Da portare in `rosa.js` se si adotta la scala.

## Dati
`wiki_lega.py` scarica un campionato intero, una richiesta per volta, e riprende da dove era rimasto. `wiki.py` legge da Wikipedia rose, date di nascita, posizioni e presenze. I profili sono stime. `moduli.txt` elenca le squadre pronte; `pagina.js` fa la pagina unica di un campionato per il telefono.

## Stagione di prova con la scala nuova (22 dicembre 2026)
`scala.js` carica `rosa.js` con la scala nuova; `prova.js` gioca stagioni intere; `anni.js` segue le rose per 15 anni.
- 12 stagioni per scala, 20 leghe: gol e punti di prima e ultima uguali entro il rumore, anche nelle serie minori. Serie A: gol 2,77→2,76, prima 83,9→83,8, ultima 23,8→21,9.
- Errore di forza massimo 0,14 punti interni, tranne San Marino.
- Assenze, stanchezza e morale pesavano meno della metà. **Deciso dall'utente: riportarli al peso di oggi.** In `scala.js` stanchezza e morale valgono x 5/3 (`CON.CALO`, `MOR_MAX`, `STANCO`) e le assenze x 2,3 (`ASS`: undici di oggi contro undici pieno, a parità di Condizione e morale, solo nello scarto del giorno, `giorno` di `campo.js`). Il fattore serve perché con la scala nuova le riserve sono più vicine ai titolari; così non cambiano né le rose né lo stacco normale della panchina usato da `tara.js`.
- Misura su 6 stagioni: scarto medio in Serie A -2,56 (oggi -2,72), in tutte le leghe -2,58 (-2,50); gol 2,74 (2,71), prima 84,2 (82,0), ultima 25,2 (25,2). I cambi a partita in corso non hanno il fattore delle assenze.

## Da fare
- San Marino con la scala nuova: errore di forza fino a 5,6 punti interni il primo anno (la squadra più debole starebbe sotto il minimo), rientrato al quinto anno. Abbassare il minimo o accettarlo.
- Portare in `src/` anche i pesi di stanchezza, morale e assenze. `NORMA` dei moduli va rimisurata se la scala entra nel gioco.
- Quando la modalità entra nel gioco, portare la stessa regola in `ritocca` di `rosa.js` (oggi tara solo sull'undici).
- Promosse e squadre senza dati: giocatori inventati. Scelta «reali / inventati» a inizio carriera.
- Serie A pronta (20 squadre, scarto massimo circa 2 punti interni per voce), in attesa dell'approvazione dell'utente; poi un campionato alla volta.
- Età stimate, date non trovate: Thomas Pompei, Raphael Kofler, Marlon Ubani.
