# Rose reali (studio, non ancora nel gioco)

Obiettivo: modalità con giocatori reali per le 96 squadre di ITA_A, ENG_1, ESP_1, GER_1, FRA_1. Da 22 a 26 per squadra, nomi nelle squadre giuste, ruoli G/D/M/A e lati abbastanza corretti. Il mercato non va rispettato.

## Decisioni dell'utente
- **Curva dei valori** (decisa dall'utente il 22 dicembre 2026, sostituisce la scala lineare 34,5 + 0,50 x forza): vedi sotto.
- Riferimenti: Messi e Yamal al top 95-97, Lautaro 85-88, Barella 79-82, Bellingham almeno 85.
- Doti tipiche esaltate (Lautaro: Carattere 20, Velocità 16, Fisico 18).
- Spiccano solo 3-4 giocatori per rosa; gli altri ravvicinati.
- Centrocampisti alzati in Serie A (22 dicembre 2026): i titolari erano in media 68,9 contro 71-74 degli altri ruoli, ora circa 71. Controllare questa media per ruolo in ogni nuovo campionato.
- Prima si fissano le stelle, poi si adattano gli altri. Le ultime riserve (sconosciuti, giovani, a fine carriera) possono scendere.

## Curva e fuori categoria
Forza di squadra e risultati non cambiano: cambia solo quanto valgono i giocatori a ogni livello. Tutto in testa a `scala.js`.
- Punti forza -> media dell'undici: -70:9, -30:15, 0:22, 20:30, 40:41, 55:57, 62:65,5, 71:73, 85:80,5, 103:87 (curva monotona).
- Medie misurate degli undici: Premier 79, Serie A 74, 2ª inglese 64, Olanda 59, Serie B 58, 3ª inglese 53, 4ª inglese 42 (nessun titolare da 70), 2ª olandese 38, San Marino 18. Austria, da fare: circa 56 (vale la Serie B per ClubElo).
- Ampiezza nella squadra: 6 in alto, 4 a quota 40, circa 2 a San Marino. Crescita, declino, ricambi e fuori ruolo seguono l'ampiezza; morale e stanchezza pesano in punti di forza come oggi.
- La curva vale per il livello medio della squadra; la differenza tra attacco e difesa segue l'ampiezza (`PEN2`), altrimenti nelle serie medie i reparti finivano in categorie diverse.
- Assenze: fattore 2,1 per ampiezza/pendenza sul livello medio, fisso sulla differenza attacco-difesa (se no in Serie B i gol salivano a 3,6).
- **Fuori categoria** (richiesta dell'utente): 10% delle squadre sotto quota 62, da 62 a 70 sempre meno, nessuna sopra. Metà 17-20 anni che crescono, metà 32-35 anni, due su tre fragili (`g.fr`: rischio di infortunio x 2,5). Almeno 3 ampiezze sopra i compagni. Altri, più rari, arrivano negli anni. In 12 anni restano di solito 1-3 per campionato, fino a 5-6 in Serie B e a San Marino. I compagni sono un po' più bassi, perché la forza della squadra è fissa.
- 4 stagioni per scala, tutte le leghe: gol 2,78 oggi e 2,80 con la curva, prima 80,4 e 80,9, ultima 26,0 e 25,8, scarto medio -2,53 e -2,51 (Serie A -2,81 e -2,19). Errore di forza massimo 0,5, San Marino 0,3.
- Serie A tarata: titolari 73,0 di media, riserve di movimento (senza le ultime) 68,6: il 97% vale più del titolare medio di Serie B. Scarto fino a circa 1 punto interno per voce, tranne Napoli (1,7) e Como (2,9 in difesa), lasciato per non gonfiare i difensori.
- **Panchine** (richiesta dell'utente): chi non è titolare né ultima riserva recupera il 35% della distanza dalla media dell'undici. Oltre la seconda scelta non costa nulla ai titolari: i giovani forti che giocano poco (Vergara 71) si fissano con `S`.
- **Niente salti in fondo alla rosa** (richiesta dell'utente): una riserva sta al massimo 3 punti sotto chi la precede nel ruolo e mai oltre 9 sotto la media dell'undici; fino a 19 anni 6 e 13; il terzo portiere 10 sotto il secondo.
- **Rendimento della stagione**: per ogni campionato confrontare i valori con marcatori e porte inviolate della pagina Wikipedia della stagione prima di mostrarli (Varela, 13 gol col Monza, era a 66: ora 76).
- **Portieri**: abbassati (Milinković-Savić e Butez 80); riferimenti Maignan 86, Donnarumma circa 88-89 quando si farà il City, Courtois 91.
- **Premier tarata**: undici 78,6 di media (P 79,9, D 78,6, C 78,1, A 78,8), riserve di movimento 73,4. Presenze e gol per tutte le squadre: chi ha almeno 5 gol è primo del suo ruolo, o alla pari, tranne Cherki dietro Haaland, Ødegaard dietro Rice e Havertz dietro Saka. Scarto sotto 1 punto per voce, tranne il Carattere di Brentford (1,1) e Brighton (1,8).
- Metodo dalla Premier in poi: valore voluto per ogni giocatore, poi `porta.js` sposta tutta la rosa, stelle comprese, e inclina i profili; solo dopo `lega.js`. Con le stelle ferme lo scarto finiva tutto sugli altri e le riserve diventavano tutte uguali.
- **Liga tarata**: undici 74,9 di media (P 77,5, D 74,0, C 74,2, A 76,7), riserve di movimento 69,7. Presenze complete solo per Real Madrid, Atlético e Siviglia; gol completi per queste tre e per i primi 11 marcatori, per gli altri quelli trovati nei tabellini. Scarto fino a 1 punto per voce, tranne l'attacco di Barcellona e Athletic (1,6). `tara.js` dalla Liga in poi non sposta una caratteristica di più di 2 punti e non supera 17 senza dote: prima Gavi arrivava a Difesa 20. Ferme in `porta.js` Yamal, Mbappé e Raphinha. Data stimata: Rafael Romero Morilla (Siviglia).
- **Bundesliga tarata**: 479 giocatori, undici 74,3 di media (P 74,5, D 74,4, C 73,9, A 74,8), riserve di movimento 68,6. Presenze per 8 squadre su 18, gol da 109 partite su 126 (completi per i primi 11 marcatori). Scarti oltre 1 punto, tutti in eccesso (rosa più forte di quanto chieda il gioco): attacco del Bayern (2,0) e di Colonia (1,2), Carattere di Colonia e Mainz (1,5), Gladbach (1,3) e Bayern (1,2). Ferme in `porta.js` anche Olise, Kane, Luis Díaz e Füllkrug. Luis Díaz 82 per scelta dell'utente (stagione sotto tono). Anno di nascita stimato (data 1 gennaio) per 17 giocatori senza pagina, quasi tutti giovani: nei profili cercare `-01-01`.
- **Rose da 26 al massimo** (richiesta dell'utente, 23 dicembre 2026), con almeno un under 20 ciascuna: tolti 127 giocatori, ora 2.791 in 109 squadre. Esce il valore più basso del reparto più affollato, mai un titolare, una `S` o uno dei due migliori under 20; i giovani promettenti e i nomi famosi hanno la precedenza. Dove mancava un under 20: tre veri dalla rosa Wikipedia (Przyborek, Nuredini, Gray), 21 inventati con `src/nomi.js`, segnati `inventato` nel nono campo (al massimo 70 di valore). Aggiunto anche Milosavljević al Bournemouth. Everton da 21 a 25 con quattro suoi giocatori veri in prestito altrove (Campbell, Samuels-Smith, Morgan, Catesby). Per i club nuovi partire subito da 25-26. Ritaratura: 98% dei valori entro 1 punto da prima, 3 squadre su 109 scendono di 1 di media.
- Segno dello scarto in `lega.js`: forza del gioco meno forza della rosa. **Negativo = rosa troppo forte**, non troppo debole.
- **Ligue 1 tarata**: 481 giocatori, undici 72,3 di media (P 73,2, D 72,0, C 71,8, A 73,0), riserve di movimento 66,0. Presenze per 5 squadre, gol da 80 partite su 126 (completi per i primi 12 marcatori). Scarto sotto 1 punto per voce tranne il Paris Saint-Germain. Il quarto campo di `moduli.txt` concede punti di attacco e difesa oltre la forza del gioco: soprattutto per il Paris Saint-Germain (8 e 4, più 2,4 di scarto in attacco), che il gioco mette alla pari di Leverkusen e Dortmund; senza, le stelle finivano a 80-84. Doué fermo a 86 per scelta dell'utente. Anno di nascita stimato (`-01-01`) per 29 giocatori, tutti di fondo rosa.
- **Olanda, Portogallo e Brasile tarati**: 13 squadre, 367 giocatori, pagina unica (`pagina.js NED_1,POR_1,BRA_A`). Media undici: PSV 75, Ajax 73, Twente e Feyenoord 71, AZ 68; Porto, Benfica e Sporting 79, Braga 72; Flamengo 80, Palmeiras 79, Cruzeiro 77, Fluminense 76. Scarto fino a circa 1 punto per voce (Fluminense 1,2 in attacco), quasi sempre in eccesso. Concessi in `moduli.txt` 3 e 1 ad Ajax, 2 e 0 a Flamengo, per non schiacciare le stelle. Presenze solo per Ajax, Benfica e Sporting; gol solo dei primi marcatori e di chi li aveva sulla pagina della squadra. Data stimata per Cornecion, Gerritsen, João Afonso, Marcelo Eráclito, Vitor Lamounier Rego e Marquinhos del Cruzeiro. Rose brasiliane a fine stagione 2026: contratti e prestiti possono cambiare a gennaio.
- **Ritocchi alle stelle** dopo il confronto tra i cinque campionati (approvati dall'utente): conta anche la fama. Giù Jackson 82, Alysson 80, Groß 81, Verbruggen 83, Vušković 82, Barnes 82, Trafford 81; su Vinícius 88, Pedri 88, Valverde 87, Rodri 86, Isak 86, Julián Alvarez 86, Musiala 85. Per non spostare i compagni, `moduli.txt` concede alle loro squadre fino a 2,5 punti in più o in meno.
- Freno in `tara.js`: oltre 2,5 punti dal profilo il costo sale in fretta, così lo scarto non finisce su un giocatore solo.
- `fasce.js` misura le fasce. `tara.js` sposta prima tutta la rosa, stelle escluse, della differenza tra profili e curva, poi ritocca.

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

## Stagione di prova con la vecchia scala lineare (superata dalla curva)
`scala.js` carica `rosa.js` con la scala nuova; `prova.js` gioca stagioni intere; `anni.js` segue le rose per 15 anni.
- 12 stagioni per scala, 20 leghe: gol e punti di prima e ultima uguali entro il rumore, anche nelle serie minori. Serie A: gol 2,77→2,76, prima 83,9→83,8, ultima 23,8→21,9.
- Errore di forza massimo 0,14 punti interni, tranne San Marino.
- Assenze, stanchezza e morale pesavano meno della metà. **Deciso dall'utente: riportarli al peso di oggi.** In `scala.js` stanchezza e morale valgono x 5/3 (`CON.CALO`, `MOR_MAX`, `STANCO`) e le assenze x 2,3 (`ASS`: undici di oggi contro undici pieno, a parità di Condizione e morale, solo nello scarto del giorno, `giorno` di `campo.js`). Il fattore serve perché con la scala nuova le riserve sono più vicine ai titolari; così non cambiano né le rose né lo stacco normale della panchina usato da `tara.js`.
- Misura su 6 stagioni: scarto medio in Serie A -2,56 (oggi -2,72), in tutte le leghe -2,58 (-2,50); gol 2,74 (2,71), prima 84,2 (82,0), ultima 25,2 (25,2). I cambi a partita in corso non hanno il fattore delle assenze.

## Da fare
- Con il mercato: far vedere e trattare i fuori categoria.
- Portare in `src/` la curva, i fuori categoria e i pesi di stanchezza, morale e assenze. `NORMA` dei moduli va rimisurata se la scala entra nel gioco.
- Quando la modalità entra nel gioco, portare la stessa regola in `ritocca` di `rosa.js` (oggi tara solo sull'undici).
- Promosse e squadre senza dati: giocatori inventati. Scelta «reali / inventati» a inizio carriera.
- Serie A **approvata dall'utente** (22 dicembre 2026). Premier League **approvata dall'utente** (22 dicembre 2026). Liga **approvata dall'utente** (22 dicembre 2026), con Gavi e Gabriel Jesus alzati e Fariñas abbassato su sua richiesta. Bundesliga **approvata dall'utente** (22 dicembre 2026) con Schick abbassato da 88 a 83 su sua richiesta: conta anche la fama, non solo i gol della stagione. Ligue 1 **approvata dall'utente** (23 dicembre 2026). Olanda, Portogallo e Brasile tarati; l'utente ha chiesto solo di accorciare le rose, fatto.
- **Limite deciso dall'utente** (22 dicembre 2026): dopo la Bundesliga la Ligue 1 completa, poi Olanda 5 (PSV, Ajax, Twente, Feyenoord, AZ), Portogallo 4 (Porto, Benfica, Sporting, Braga), Brasile 4 (Flamengo, Palmeiras, Cruzeiro, Fluminense). Solo dopo che la sessione dei campionati li avrà creati: Turchia 4, Belgio 3, Grecia 3, Scozia, Norvegia, Rep. Ceca e Danimarca 2, Croazia, Serbia, Polonia, Ucraina e Austria 1; fuori Europa Argentina 4, Arabia Saudita 4, Stati Uniti 3 (deciso dall'utente).
- Bandiere di UZB, MOZ e HAI: per ora solo in `pagina.js`, da portare in `src/bandiere.js`.
- Età stimate, date non trovate: Thomas Pompei, Raphael Kofler, Marlon Ubani, Alex Borto.
