# Rose dei giocatori

Generatore di 20 giocatori inventati per squadra, coerenti con la forza tarata. File: `src/rosa.js` (generatore), `src/nomi.js` (nomi), `src/rosa_test.js` (verifiche). Non ancora collegato alla pagina.

## 1. Decisioni dell'utente (dicembre 2026)

- Varietà **ampia** dentro la squadra: anche una squadra debole ha giocatori migliori di alcuni di una grande.
- **8 caratteristiche comuni a tutti i ruoli** (non 6), da 1 a 20.
- Un attaccante fortissimo non è forte anche in ciò che non è da attaccante. Eccezione rara: i **giocatori completi**, riconoscibili.
- Per il portiere **Difesa** (uscite, difesa della porta) e **Passaggio** (gioco con i piedi) sono utili, non estranee.
- **Morale**: stato che varia nell'anno, separato dalle caratteristiche. **Voto** da 1 a 10 a partita e media dell'anno, stile Championship Manager 93/94.
- Ancora da confermare: le formule di morale e voto (§5, §6), proposte da questa sessione.

## 2. Caratteristiche

| | P | D | C | A |
|---|---|---|---|---|
| Parata | chiave | estranea | estranea | estranea |
| Difesa | utile | chiave | utile | estranea |
| Passaggio | utile | utile | chiave | utile |
| Tecnica | estranea | estranea | chiave | chiave |
| Tiro | estranea | estranea | utile | chiave |
| Velocità | estranea | utile | utile | utile |
| Fisico | utile | chiave | utile | utile |
| Carattere | utile | utile | utile | utile |

- **Chiave**: seguono il livello del giocatore (scarto +0,8 ± 1,3).
- **Utili**: più sparse (−0,6 ± 2,6); una a caso scende di altri 2,5-6: è il punto debole che ognuno ha.
- **Estranee**: non dipendono dal livello, 5 ± 2,2, mai oltre 11 né vicine alle chiave. Parata 1-3 per chi non è portiere.
- **Carattere**: 10,5 ± 3,6, non dipende dal livello; determina i punti oltre i gol.
- **Completi**: probabilità dall'1% all'11% al crescere del livello. Nessun punto debole forzato e un'estranea tra 12 e 17. Dopo i 74 di valore, fino a 28 anni, un giocatore può diventarlo (10% l'anno). Per i centrocampisti, che non hanno estranee oltre a Parata, completo = tutto da 14 in su (Carattere escluso).

## 3. Formule

- **Livello medio dei giocatori** (0-100) = `44 + 0,30 × forza interna`. Lo 0,30 è la **compressione**: 30 punti tra Inter e Lecce diventano circa 8 punti di valore, contro una deviazione dentro la squadra di circa 7,4.
- **Attacco** = (media dei contributi offensivi × 5 − 44) / 0,30; **difesa** allo stesso modo. Peso delle posizioni in attacco / difesa: P 0,10/1,90; D 0,45/1,55; C 1,25/0,75; A 2,05/0,10.
- Contributo offensivo e difensivo di ogni posizione: vettori `OFF` e `DFE` in `rosa.js`.
- **Punti oltre i gol** `qr = 2 × (Carattere medio dei titolari − 10,5)`; **qualità** = media di attacco e difesa + `qr`.
- **Valore complessivo**: media pesata delle caratteristiche chiave e utili (Carattere 8%). Un'estranea conta solo oltre 11: 0,5 punti di valore per ogni punto in più.
- **Portiere schierato in campo**: rende il 60%, altrimenti con Difesa e Fisico alti sarebbe un discreto difensore.
- **Generazione**: 11 titolari sparsi attorno al livello, riserve sotto il titolare più debole del reparto. Si spostano i livelli finché attacco e difesa tornano, si arrotonda, poi ritocchi di ±1 portano l'errore sotto 0,25.
- **Età**: 17-37 anni alla creazione della rosa, almeno 21 per chi parte ben sopra la media della squadra. crescita fino a 26 anni, stabile 27-29, poi declino (Velocità e Fisico per primi). Portieri tre anni più tardi. Ritiro tra 33 e 38 (portieri 36-41).
- **Riallineamento**: 1-4 cambi secondo la distanza dalla nuova forza, poi piccoli ritocchi a tutti.

## 4. Numeri ottenuti (`node src/rosa_test.js`, 60 semi, circa un minuto, in parallelo)

| Verifica | Bersaglio | Risultato |
|---|---|---|
| Correlazione media titolari-forza, lega peggiore | > 0,95 | 0,993 (seme peggiore 0,988) |
| Titolare a caso del Lecce migliore di uno dell'Inter | 15-30% | 22% |
| Il migliore del Lecce supera il mediano dell'Inter | > 60% | 83% |
| Deviazione dentro / tra squadre, Serie A | dentro > tra | 7,4 / 2,8 |
| Idem, San Marino (la più vicina) | dentro > tra | 7,6 / 5,8 |
| Errore forza → rosa → forza | < 0,5 | medio 0,10, massimo 0,21 |
| 30 stagioni: età media | stabile | 26,0 → 26,1 |
| 30 stagioni: titolari (livello atteso) | stabile | 60,8 (61,5) → 60,3 (61,0) |
| 30 stagioni: deviazione dentro la squadra | stabile | 7,3 → 7,0 |
| 30 stagioni: dimensione | 20 | sempre 20, 2 portieri |
| Peso di 322 rose | — | 728.394 byte in JSON, 187.359 compressi |

Omonimi tra squadre diverse: 321 su 6.440. Giocatori locali: Brasile 91%, Spagna 66%, Inghilterra 65%, Italia e Germania 64%, Francia 58%, San Marino 42% (quote stimate, `QUOTE`; più bassa è la forza, più locali ci sono).

**Squadre B** (`World.RISERVE`): con `{giovani:true}` la rosa ha `b:1`, età media 20 anni, e resta giovane anche dopo 30 stagioni (20,3).

Assenze in Serie A, in punti interni di forza complessiva: senza il migliore −6,3; 5 riserve al posto di 5 titolari a caso −15,6; al posto dei 5 più deboli −8,0.

Completi: 0,7% di tutti, 21% di quelli da 80 in su, 0,3 per squadra in Serie A e Premier.

## 5. Morale

Da 0 a 100, 50 neutro; `g.m`. Cambia dopo ogni partita con `aggiornaMorale`:
- **squadra**: 3,5 × (punti fatti − punti attesi). Conta il risultato rispetto all'atteso: battere una squadra debole vale poco, così chi è forte non si gonfia da solo;
- **personale**: 0,75 × (voto − 6,2); chi resta fuori perde 0,5, chi meriterebbe il posto 1,5;
- **Carattere** alto riduce i cali; ogni partita si torna del 10% verso 50; a fine stagione la distanza da 50 si dimezza.

Effetto: al massimo ±0,75 punti di livello, cioè ±2,5 punti interni se tutta la squadra è a 0 o a 100. Di norma la media di squadra oscilla di ±13, cioè circa ±0,65 punti interni.

Serie A, 900 stagioni per caso, forze del 21 dicembre 2026:

| | Dispersione punti | Punti del campione |
|---|---|---|
| Senza morale, forma 4 | 18,0 | 85,2 |
| Con morale, forma 4 | 18,2 | 85,5 |
| Con morale, forma 3,5 | 18,2 | 85,3 |

La prima versione aveva un effetto doppio (±1,5): nemmeno con la forma a 2,5 la dispersione tornava a 18,0 (18,3). Per questo è stato dimezzato. Il peso è `MOR_MAX`.

## 6. Voti

Decisione dell'utente: voti **interi** da 1 a 10 e **scala larga**, non quella dei quotidiani. Il voto deve far vedere la diversità delle prestazioni.

`daiVoti` dà il voto ai titolari dopo la partita: risultato rispetto all'atteso, gol segnati (+1,35 il primo, +1 i successivi), gol subiti (soprattutto P e D), valore rispetto al livello dell'avversaria, espulsione (−2), attaccante a secco (−0,6) e giornata casuale (più costante con Carattere alto). Sopra l'8 si sale a fatica. `g.s = [presenze, somma voti, gol]`; `mediaVoto(g)` dà la media, `invecchia` la azzera.

| Prestazione (4.000 prove) | Voto medio | 80% dei casi |
|---|---|---|
| Tripletta, 3-1 | 9,8 | 9-10 |
| Doppietta, 2-0 | 9,3 | 8-10 |
| Un gol, 1-1 | 7,5 | 6-9 |
| Difensore, 1-0 | 7,9 | 6-9 |
| Attaccante a secco, 0-1 | 4,8 | 3-6 |
| Difensore, 0-4 | 4,2 | 2-6 |
| Difensore espulso, 0-4 | 2,4 | 1-4 |

- Distribuzione: 1-3 nel 6,5% dei casi, 4 nell'11%, 5 nel 17,5%, 6 nel 20%, 7 nel 18,5%, 8 nel 17%, 9 nell'8%, 10 nell'1,7%. Tra il migliore e il peggiore della stessa squadra ci sono in media 4,4 punti.
- Media dell'anno 6,21 ± 0,56; il migliore del campionato 7,8. Inter 6,59, Lecce 5,99. Correlazione con il valore 0,81.
- Il voto **racconta** la partita, non la decide: il motore non simula le azioni dei singoli. Agisce sul futuro solo attraverso il morale.
- **Espulsioni**: gli id vanno in `espulsi` (§6 bis).
- Capocannoniere 28 gol: alto, perché nella prova i titolari giocano tutte le 38 partite.

## 6 bis. Espulsioni

Approvate dall'utente (dicembre 2026), con effetto vero: dal minuto del rosso la squadra in dieci segna meno e l'altra di più. L'effetto passa dai moltiplicatori `kh` e `ka` della partita a tratti, quindi `engine.js` non cambia.

- **Ritmi in dieci**: propri gol × 0,55, avversari × 1,45 (`ROSSO`). A 30 minuti dalla fine costano 0,47 gol di differenza (400.000 partite). Riferimento: 0,39 in trasferta e 0,50 in casa, da 1.826 partite dei cinque grandi campionati (Annals of Operations Research, 2023, doi 10.1007/s10479-022-04733-0); lo studio sui Mondiali di Červený, van Ours e van Tuijl trova −47% sui propri gol. Letti dai riassunti, non dagli articoli completi.
- **Frequenza**: misurata su 24.675 partite, 5 stagioni 2021-2026 (football-data.co.uk, `studi/rossi/rossi.js`). Espulsioni a partita, due squadre insieme: Serie A 0,19; Serie B 0,25; Premier 0,12; Championship 0,11; League One 0,14; League Two 0,15; Bundesliga 0,15; 2. Bundesliga 0,19; Ligue 1 0,25; Ligue 2 0,23; Liga 0,26; Segunda 0,25. **Brasile, San Marino e le altre leghe non hanno dati**: usano 0,25, la media mondiale CIES.
- **Doppi rossi** nella stessa squadra: uno ogni 108 partite nei dati (Serie A 79, Premier 271).
- **Chi**: difensori 47%, centrocampisti 38%, attaccanti 13%, portieri 2%; più rischio con Carattere basso. Ripartizione stimata.
- **Quando**: più spesso nel finale, il 60% negli ultimi 30 minuti (stima).
- **Media gol**: invariata (2,71 con e senza): il meno di una squadra compensa il più dell'altra. Non serve ritarare.
- **Partite già decise** (`sampleScore`): `espulsioniDopo` assegna i rossi a risultato noto, con i rapporti reali per scarto da −3 a +3: 1,75, 1,49, 1,33, 1,00, 0,71, 0,47, 0,20 volte la media. Il risultato non cambia.
- **Partita a tratti**: `espulsioni` estrae prima dell'inizio i rossi *possibili*; al loro minuto `scatta(x, scarto)` guarda il punteggio e decide se scattano (`ROSSO_ORA`). Il caso è già estratto, quindi ricaricare un salvataggio non cambia l'esito. Rapporti ottenuti per scarto finale da −3 a +3: 1,82, 1,52, 1,33, 1,00, 0,67, 0,46, 0,20, contro i reali appena sopra.
- **Squalifiche** (richieste dall'utente, dicembre 2026: quasi sempre una giornata, limite sfumato fino a quattro): 1 giornata 78%, 2 il 15%, 3 il 5%, 4 il 2% (`GIORNATE`), media 1,3. Quote stimate, non misurate.
  - Le giornate da scontare stanno in `g.q` (campo assente = disponibile). `migliorFormazione` esclude da sola gli squalificati; `invecchia` e `riallinea` non ne tengono conto per la taratura.
  - Le giornate non scontate passano alla stagione dopo. Chi è squalificato non perde morale per l'esclusione.
- **Ammonizioni** (richieste dall'utente, dicembre 2026). Frequenza dalle stesse 24.675 partite (`studi/rossi/gialli.js`), ammoniti per squadra a partita: Serie A 2,11; Serie B 2,50; Premier 1,90; Championship 1,88; League One 1,84; League Two 1,83; Bundesliga 1,95; 2. Bundesliga 2,21; Ligue 1 1,87; Ligue 2 1,85; Liga 2,38; Segunda 2,43. Leghe senza dati: 2,05, la media.
  - Ai titolari ne tocca l'85% (`TITOLARI_G`, stima): il resto nella realtà va ai subentrati, che il gioco non ha.
  - Più esposti centrocampisti e difensori e chi ha poco Carattere; più spesso nella ripresa (stime). Il giallo non cambia la partita.
  - Il punteggio finale conta poco: da 0,92 (sconfitta larga) a 1,07 volte la media, 0,71 per chi vince con 3 o più gol di scarto. Vale solo nelle partite già decise.
  - Un giocatore ammonito e poi espulso si legge come doppia ammonizione; quel giallo non entra nella somma.
- **Somma di gialli** (`SOMMA`), solo campionato; i gialli si azzerano a fine stagione, le giornate da scontare no:

| Campionato | Una giornata ai gialli | Fonte |
|---|---|---|
| Italia | 5, 10, 14, 17, 19, poi ognuno | art. 9 CGS come riportato dalla stampa (5, poi ogni 5, 4, 3, 2, 1) |
| Premier | 5 entro la 19ª; 10 entro la 32ª (2 giornate); 15 (3 giornate) | stampa e sito della lega |
| Altre inglesi | come sopra, ma 10 entro la 37ª | tabella della federazione riportata dalla stampa |
| Germania, Spagna, Francia | ogni 5 (in Francia dal 2025-26) | stampa e sito Ligue 1; per 2. Bundesliga e 3. Liga supposto uguale |
| Brasile | ogni 3 | stampa brasiliana |
| San Marino | 4, 8, 11, 13, poi ognuno | 4+4+3 da un comunicato FSGC del 2022 per un altro torneo; il resto è supposto |

- **Peso in Serie A**: a squadra per stagione 3,7 squalifiche per rosso e 8,8 per somma di gialli; almeno un assente nel 29% delle partite, costo medio 3,5 punti interni in quelle e 1,0 su tutte. Le squalifiche per gialli sono probabilmente più del vero, perché nel gioco i titolari non riposano mai: scenderanno con turnover e infortuni. Il Brasile, con la soglia a 3, arriva a 17,5; la Premier si ferma a 1,9.
- Manca la sostituzione dopo il rosso.

## 6 ter. Condizione e infortuni

Approvati dall'utente (dicembre 2026). Un solo stato nuovo, la **Condizione** da 0 a 100 (`g.c`; campo assente = 100). Tutte le soglie, i rischi e le durate sono stime.

- **Cala** di 22 − 0,5 × (Fisico − 11) a partita; il portiere la metà.
- **Risale** ogni mezza settimana di una quota di ciò che manca: 0,55 fino a 24 anni, −0,018 per ogni anno in più, +0,012 per punto di Fisico oltre 11 (tra 0,25 e 0,70). Legata al Fisico e non al valore del giocatore, per non favorire due volte le squadre forti (decisione dell'utente su proposta della sessione).
- **Sotto 85** ogni punto toglie 0,20 punti di livello in `forzaDa` e alza il rischio di infortunio.
- **Condizione a regime** (Fisico 11), una / due gare a settimana: 20 anni 95 / 82; 28 anni 92 / 77; 32 anni 88 / 69; 36 anni 83 / 57.
- **Infortuni** (`g.i`, in mezze settimane): 1,55% a partita per un giovane riposato; più rischio con età, poco Fisico e stanchezza. A 32 anni 2,2% con una gara a settimana, 4,6% con due. Il portiere rischia la metà.
- **Durata**: 1-2 settimane 60%, 3-6 28%, 8-15 10%, 20-34 2% (`FERMO`). Conta il tempo, non le partite: con le coppe se ne saltano di più. Gli infortuni lunghi proseguono la stagione dopo, meno 8 settimane di pausa estiva.
- L'infortunato finisce la partita e si ferma dalla successiva: il gioco non ha sostituzioni.
- `migliorFormazione` esclude gli infortunati e sceglie chi rende di più **oggi**: anche le squadre del computer fanno riposare chi è stanco. Infortunati e stanchi non perdono morale per l'esclusione. Taratura e invecchiamento ignorano la Condizione.
- **Serie A, con cartellini e squalifiche** (400 stagioni): 7,1 infortuni a squadra, stop medio 3,8 settimane; 10,3 se tutte giocassero anche 15 turni di coppa. La forza in campo è in media 2,2 punti interni sotto quella piena (3,2 con le coppe), per tutte allo stesso modo: dispersione dei punti 17,9 come prima, campione 84,2 contro 84,8, gol invariati.
- Nella realtà gli infortuni sono molti di più, circa 50 a stagione con rose da 25 (studio UEFA 2001-2008, allenamenti compresi): con 20 giocatori non sarebbero sostenibili.
- **Il turnover conta poco**: in una prova preliminare far riposare gli stanchi valeva 0,1 punti interni in media. Pesa per gli over 30 e nelle settimane di coppa.

## 7. Interfaccia

Il rng è sempre `Engine.mulberry32(seme)`. In pagina `nomi.js` va prima di `rosa.js`.

| Funzione | Restituisce |
|---|---|
| `Rosa.seme(base, testo)` | seme proprio di una squadra, indipendente dall'ordine |
| `Rosa.genera(squadra, paese, rng, {giovani}?)` | `{n, paese, modulo, b?, g:[20 giocatori]}`; `paese` come `country` in `leagues.js` |
| `Rosa.migliorFormazione(rosa, modulo?, assenti?)` | `{modulo, t:[{g, p}]}`; senza modulo usa quello della squadra; `assenti` = elenco di id (infortuni); squalificati e infortunati sono già esclusi, e la scelta tiene conto della Condizione |
| `Rosa.forzaDa(formazione)` | `{attAbs, difAbs, qualAbs, qr}` (con meno di 11 giocatori applica l'effetto di un'espulsione per ogni assente), da passare a `Engine.expected` ed `edge` |
| `Rosa.valore(g, posizione?)`, `Rosa.completo(g)` | valore 0-100; vero/falso |
| `Rosa.invecchia(rosa, rng)` | `{rosa, ritirati, giovani}`, rosa nuova |
| `Rosa.riallinea(rosa, squadra, rng)` | `{rosa, partiti, arrivati, errore}`, rosa nuova |
| `Rosa.puntiAttesi(lf, ls)` | punti attesi dai gol attesi |
| `Rosa.marcatori(formazione, gol, rng)` | elenco di id, uno per gol |
| `Rosa.daiVoti(formazione, {gf, gs, lf, ls, marcatori, espulsi?, avv}, rng)` | `{id: voto}`, aggiorna `g.s`; `avv` = forza dell'avversaria |
| `Rosa.espulsioni(formazione, lega, rng)` | rossi possibili `[{t, id, u}]` per la partita a tratti; `t` da 0 a 1; `lega` = id come `ITA_A` |
| `Rosa.scatta(x, scarto)` | vero se il rosso possibile `x` scatta con quello scarto (gol fatti meno subiti dalla sua squadra) |
| `Rosa.espulsioniDopo(formazione, lega, gf, gs, rng)` | lo stesso per una partita già decisa |
| `Rosa.effettoRossi(menoCasa, menoOspiti)` | `[kh, ka]` da moltiplicare ai ritmi |
| `Rosa.ammonizioni(formazione, lega, rng)` | ammoniti `[{t, id}]` per la partita a tratti; saltare chi in quel momento è già espulso |
| `Rosa.ammonizioniDopo(formazione, lega, gf, gs, rng)` | lo stesso per una partita già decisa |
| `Rosa.squalifiche(rosa, {espulsi, ammoniti, lega, pg}, rng)` | dopo **ogni** partita di campionato della squadra, anche senza cartellini: sconta una giornata a chi era fuori, conta i gialli, squalifica; `pg` = partite giocate, questa compresa; `{id: {q: giornate, per: "rosso" o "gialli"}}` dei nuovi |
| `Rosa.diffidato(g, lega, pg)` | vero se con un giallo nella prossima partita salta quella dopo; `pg` = partite già giocate |
| `Rosa.perGialli(lega, n, pg)` | giornate di squalifica all'n-esimo giallo |
| `Rosa.riposo(rosa)` | mezza settimana di recupero: per **tutte** le rose, due volte a settimana (prima del turno infrasettimanale e prima del fine settimana), anche se non si gioca |
| `Rosa.fatica(rosa, titolari, rng)` | dopo ogni partita, **anche di coppa**: abbassa la Condizione e sorteggia gli infortuni; `{id: settimane di stop}` |
| `Rosa.condizione(g)`, `Rosa.settimaneFuori(g)`, `Rosa.rischio(g)` | Condizione 0-100; settimane di stop rimaste (0 = sta bene); probabilità di infortunio nella prossima partita |
| `Rosa.aggiornaMorale(rosa, {punti, attesi, titolari, voti})` | modifica `g.m` nella rosa |
| `Rosa.mediaVoto(g)`, `Rosa.parolaMorale(m)` | media o `null`; parola da mostrare |
| `Rosa.controlla(rosa)` | elenco dei problemi di una rosa letta da file; vuoto = valida. Verifica tipi, limiti, id doppi, campi sconosciuti, valore coerente, niente `<`, `>` o virgolette nei testi |
| `Nomi.sostituisci({ITA:{l, n:[], c:[]}})` | carica nomi dell'utente |

Rose e giocatori sono dati JSON semplici, senza funzioni. Mostrare comunque i nomi come testo (escape), perché i file si possono modificare a mano.

Giocatore: `{id, n, naz, eta, r, a:[8, ordine di Rosa.CAR], v, m, s?, q?, y?, c?, i?}`; `c` = Condizione, `i` = mezze settimane di infortunio (§6 ter); `q` = giornate di squalifica da scontare, da 1 a 4; `y` = gialli in campionato.

**Tra due stagioni**: `Engine.evolve` (ed eventuale `sposta`) → `invecchia` → `riallinea` con la squadra evoluta.
**Dopo una partita**: `marcatori` → `daiVoti` → `aggiornaMorale` → `squalifiche` → `fatica` (il morale va prima: deve vedere chi era fuori in questa partita). **Nelle coppe** niente `squalifiche`, che conta solo il campionato; `fatica` sì.

## 8. Limiti

- **Le assenze pesano molto, per scelta.** È la conseguenza della compressione: con rose che si sovrappongono, un punto di valore in un titolare vale circa 0,3 punti interni. Riserve più vicine ai titolari ridurrebbero l'effetto (da 6,3 a circa 4 per il migliore), ma anche la varietà: proposta valutata e scartata dall'utente, si resta a 6,3.
- **Cambiare modulo può convenire**: il migliore degli altri cinque vale in media +2,1 punti interni, perché la taratura è fatta sul modulo della squadra. Uno a caso −0,5.
- **Centrocampisti in attacco**: perdono solo 1 punto di valore in media, quindi sono molto duttili. Un attaccante a centrocampo ne perde 9.
- Un solo tipo di difensore e di centrocampista: niente terzini, mediani o trequartisti.
- `riallinea` crea i nuovi arrivati dal nulla: non c'è ancora un mercato in cui un giocatore passa da una squadra all'altra.
- Nomi: l'elenco di esclusione (`ESCLUSI`) è scritto a memoria e copre i casi ovvi; qualche omonimo di un calciatore reale può sfuggire. I brasiliani hanno nome e cognome, senza soprannomi.
- I voti non considerano ammonizioni e stanchezza; i subentrati non esistono nel gioco.

## 9. Richieste alla sessione principale

**Attenzione**: `docs/innesto_espulsioni.diff` vale solo per `src/carriera.js` del commit 354b6e6. Va rifatto sulla versione con coppe, supplementari e rigori, aggiungendo `riposo` e `fatica`: lo farà questa sessione quando quella versione sarà pronta.

**Nuovo paese**: aggiungere la voce in `QUOTE` (`rosa.js`) e, se manca, l'elenco in `nomi.js`. Senza voce si ripiega su Italia, ma `rosa_test.js` fallisce.

1. `src/build.js`: incorporare `nomi.js` e `rosa.js` come `engine.js`, in quest'ordine, togliendo la riga `if(typeof module...`.
2. Salvare le rose nello stato della carriera: dopo la prima stagione non si ricostruiscono dal solo seme.
3. **Doppio conteggio**: se si attiva il morale, abbassare la forma stagionale (`sigma`). In Serie A 3,5 al posto di 4 riporta il campione ai valori senza morale. Nelle altre leghe non è stato verificato: togliere 0,5 è solo il punto di partenza.
4. La forma stagionale va sommata al risultato di `forzaDa`, non alla forza tarata.
5. **Espulsioni** (approvate dall'utente): applicare `docs/innesto_espulsioni.diff` a `src/carriera.js` (fatto sul commit 001ce13). Serve una funzione `formazione(W, LEGHE, squadra)` che dia la formazione dalla rosa salvata, e `Rosa` tra le dipendenze. Provato su una copia: `carriera_test.js` superato, 456 partite senza rossi persi né pause a vuoto, ripresa da salvataggio identica. L'innesto è cambiato dopo il commit 22afec8: usare questa versione. In pagina va mostrato l'evento `{t, k:"rosso", c, g}`. Le partite in corso nei salvataggi vecchi non hanno `rossi`: vanno rifiutate o completate con `[]`. Contare l'uomo in meno una volta sola: o `effettoRossi` o `forzaDa` con dieci giocatori, non entrambi.
6. **Ammonizioni e squalifiche** (richieste dall'utente): sono nello stesso `docs/innesto_espulsioni.diff`, che sostituisce le versioni precedenti e si applica a `src/carriera.js` fino al commit 354b6e6. La nuova funzione `avanza` prende il posto di `World.settimana` e, dopo ogni giornata, assegna cartellini e squalifiche in tutte le partite, anche tra squadre del computer. Oltre a `formazione` serve `rosaDi(W, squadra)`, che dà la rosa salvata: deve coprire anche le squadre che entrano da fuori con le promozioni. Prova su una copia: 228 partite dell'utente in tre campionati, nessun cartellino perso, conti esatti, nessuna pausa a vuoto; `carriera_test.js` superato.
   - **Perché l'assenza pesi, la forza in partita deve venire da `forzaDa(formazione(...))` più la forma**, sia in `inizia` sia in `World.partita`. Con la forza tarata lo squalificato resta fuori solo sulla carta.
   - Gli spareggi si giocano dentro `World.chiudi`: lì cartellini e squalifiche non sono contati.
   - In pagina: mostrare l'evento `{t, k:"giallo", c, g}`, segnare gli squalificati con `g.q` e i diffidati con `Rosa.diffidato`, non far schierare i primi. Le partite in corso salvate prima non hanno `gialli`: rifiutarle o completarle con `[]`.
7. `docs/PROGETTO.md` §7: aggiornare "5-6 attributi" a 8 caratteristiche e aggiungere morale e voti.
