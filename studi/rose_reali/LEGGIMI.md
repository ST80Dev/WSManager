# Rose reali (studio, non ancora nel gioco)

Obiettivo: modalità con giocatori reali per le 96 squadre di ITA_A, ENG_1, ESP_1, GER_1, FRA_1. Circa 25 per squadra (minimo 22), nomi nelle squadre giuste, ruoli G/D/M/A e lati abbastanza corretti. Il mercato non va rispettato.

## Decisioni dell'utente
- Scala più ripida, che abbassa le serie minori: valore atteso dell'undici = 34,5 + 0,50 x forza (`COMP .5, LIV0 34.5, CAR0 13.3, SD_TIT 6.5`; oggi nel gioco 0,30 e 44).
- Riferimenti: Messi e Yamal al top 95-97, Lautaro 85-88, Barella 79-82, Bellingham almeno 85.
- Doti tipiche esaltate (Lautaro: Carattere 20, Velocità 16, Fisico 18).
- Spiccano solo 3-4 giocatori per rosa; gli altri ravvicinati.
- Prima si fissano le stelle, poi si adattano gli altri. Le ultime riserve (sconosciuti, giovani, a fine carriera) possono scendere.

## Regole
1. Profili a mano in `<squadra>.txt`: `nome|naz|nato|ruolo|2° ruolo|lati|8 caratteristiche|presenze|posizione|segno`. Caratteristiche: PAR DIF PAS TEC TIR VEL FIS CAR; `*` = dote tipica (si sposta al massimo di 1). Segno `S` = stella (il valore quasi non si muove), `R` = ultima riserva.
2. Centrali puri solo `C` nei lati: con `CD` o `SC` il gioco li mette terzini.
3. `tara.js` ritocca i titolari non stelle finché attacco, difesa e Carattere danno la forza della squadra. La forza dipende SOLO dagli undici titolari: abbassare le riserve non compensa una stella (verificato: scarto identico). Il debito va sui titolari meno noti; se non basta, meglio cambiare modulo o accettare uno scarto fino a circa 2 punti (il Real nel gioco è già 51 Elo sotto ClubElo: vedi PROGETTO.md, §8).
4. Carattere alto solo a chi lo ha come dote: è la causa più comune di scarto.
5. Attaccanti: vale il migliore tra i pesi di oggi (finalizzatore) e quelli da rifinitore (`RIF` in `tara.js`). Da portare in `rosa.js` se si adotta la scala.

## Dati
`wiki_lega.py` scarica un campionato intero, una richiesta per volta, e riprende da dove era rimasto. `wiki.py` legge da Wikipedia rose, date di nascita, posizioni e presenze. I profili sono stime. `moduli.txt` elenca le squadre pronte; `pagina.js` fa la pagina unica di un campionato per il telefono.

## Stagione di prova con la scala nuova (22 dicembre 2026)
`scala.js` carica `rosa.js` con la scala nuova; `prova.js` gioca stagioni intere; `anni.js` segue le rose per 15 anni.
- 12 stagioni per scala, 20 leghe: gol e punti di prima e ultima uguali entro il rumore, anche nelle serie minori. Serie A: gol 2,77→2,76, prima 83,9→83,8, ultima 23,8→21,9.
- Errore di forza massimo 0,14 punti interni, tranne San Marino.
- Assenze, stanchezza e morale pesano meno della metà: scarto medio in Serie A da -2,5 a -1,15 punti interni.

## Da fare
- San Marino con la scala nuova: errore di forza fino a 5,6 punti interni il primo anno (la squadra più debole starebbe sotto il minimo), rientrato al quinto anno. Abbassare il minimo o accettarlo.
- Peso delle assenze (vedi sotto): decide l'utente. `NORMA` dei moduli va rimisurata se la scala entra nel gioco.
- Promosse e squadre senza dati: giocatori inventati. Scelta «reali / inventati» a inizio carriera.
- Serie A pronta (20 squadre, scarto massimo 2,3 punti interni), in attesa dell'approvazione dell'utente; poi un campionato alla volta.
- Età stimate, date non trovate: Thomas Pompei, Raphael Kofler, Marlon Ubani.
