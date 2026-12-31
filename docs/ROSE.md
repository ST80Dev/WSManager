# Rose dei giocatori

Generatore di 22 giocatori inventati per squadra, coerenti con la forza tarata. File: `src/rosa.js` (generatore), `src/nomi.js` (nomi), `src/bandiere.js` (mini bandiere), `src/rosa_test.js` (verifiche), `src/campo.js` (chi è in campo: cartellini, infortuni e cambi in partita, vita delle rose nella stagione), `src/campo_test.js`.

## 1. Decisioni dell'utente (dicembre 2026)

- Varietà **ampia** dentro la squadra: anche una squadra debole ha giocatori migliori di alcuni di una grande.
- **8 caratteristiche comuni a tutti i ruoli** (non 6), da 1 a 20.
- Un attaccante fortissimo non è forte anche in ciò che non è da attaccante. Eccezione rara: i **giocatori completi**, riconoscibili.
- Per il portiere **Difesa** (uscite, difesa della porta) e **Passaggio** (gioco con i piedi) sono utili, non estranee.
- **Morale**: stato che varia nell'anno, separato dalle caratteristiche. **Voto** da 1 a 10 a partita e media dell'anno, stile Championship Manager 93/94.
- **Rosa di 22**: 3 portieri, 7 difensori, 6 centrocampisti, 5 attaccanti, più uno a caso tra difesa, centrocampo e attacco (più spesso a centrocampo per chi parte con cinque centrocampisti). Mai meno di 5 attaccanti. Le carriere salvate con le rose da 20 non vengono adeguate: vanno ricominciate.
- **Reparti e lati misti**, solo contigui e per una minoranza (§3 bis). **Modulo e disposizione** scelti prima della partita, con effetto piccolo.
- **Cambi liberi**, al massimo 5, quando vuole l'utente: nessun limite di interruzioni.
- **Nazionalità con mini bandiera**, meno stranieri che nella realtà a favore dei giocatori locali, almeno 60 nazionalità per i campionati futuri (§4 bis).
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
- **Carattere**: media 5 + 8,3 × valore medio dell'undici / 73 (circa 13 in Serie A), ± 3,6; determina i punti oltre i gol.
- **Completi**: probabilità dall'1% all'11% al crescere del livello. Nessun punto debole forzato e un'estranea tra 12 e 17. Dopo i 74 di valore, fino a 28 anni, un giocatore può diventarlo (10% l'anno). Per i centrocampisti, che non hanno estranee oltre a Parata, completo = tutto da 14 in su (Carattere escluso).

## 3. Formule

- **Curva dei valori** (22 dicembre 2026, voluta dall'utente; sostituisce `44 + 0,30 × forza`): il valore medio dell'undici segue `LIV(forza)`, curva monotona per i punti `CX`/`CY` in testa a `rosa.js`. Medie misurate degli undici: Premier 79, Serie A 74, Serie B 58, Serie C 45, League Two 42, San Marino 18; stelle fino a 95-97. L'ampiezza dentro la squadra (`AMPV`) è 6 in alto, 4 a quota 40, circa 2 a San Marino. Forza delle squadre e risultati non cambiano.
- **Differenza attacco-difesa**: segue l'ampiezza (`PEN2`), non la curva. Morale e stanchezza tolgono la stessa forza a ogni livello, quindi più punti di valore dove la curva è ripida (`stanchezza`). Assenze: peso 2,1 in `campo.js` (`pesoAssenze`), perché ora le riserve sono vicine ai titolari.
- **Fuori categoria**: rari giocatori molto sopra i compagni, nel 10% delle squadre sotto quota 62 e via via meno fino a 70. Metà ragazzi di 17-20 anni, metà di 32-35, due su tre fragili (`g.fr`: infortuni x 2,5). Altri, più rari, arrivano negli anni.
- **Attaccanti**: vale il migliore tra finalizzatore (`OFF.A`) e rifinitore (`RIF`).
- **Attacco** = inversa della curva sul livello medio, più o meno metà della differenza tra i reparti divisa per `PEN2`; **difesa** allo stesso modo. Peso delle posizioni in attacco / difesa: P 0,10/1,90; D 0,45/1,55; C 1,25/0,75; A 2,05/0,10.
- Contributo offensivo e difensivo di ogni posizione: vettori `OFF` e `DFE` in `rosa.js`.
- **Punti oltre i gol** `qr = 2 × (Carattere medio dei titolari − quello tipico del livello)`; **qualità** = media di attacco e difesa + `qr`.
- **Valore complessivo**: media pesata delle caratteristiche chiave e utili (Carattere 8%). Un'estranea conta solo oltre 11: 0,5 punti di valore per ogni punto in più.
- **Portiere schierato in campo**: rende il 60%, altrimenti con Difesa e Fisico alti sarebbe un discreto difensore.
- **Generazione**: 11 titolari sparsi attorno al livello, riserve sotto il titolare più debole del reparto. Si spostano i livelli finché attacco e difesa tornano, si arrotonda, poi ritocchi di ±1 portano l'errore sotto 0,25.
- **Età**: 17-37 anni alla creazione della rosa, almeno 21 per chi parte ben sopra la media della squadra. crescita fino a 26 anni, stabile 27-29, poi declino (Velocità e Fisico per primi). Portieri tre anni più tardi. Ritiro tra 33 e 38 (portieri 36-41). Crescita e calo arrivano a tappe ogni 4 settimane (`Rosa.tappa`, vedi MERCATO.md «Crescita a tappe»).
- **Riallineamento**: 1-4 cambi secondo la distanza dalla nuova forza, poi piccoli ritocchi a tutti.

## 3 bis. Reparti, lati, moduli e affiatamento

- **Riserve dei reparti forti** (29 dicembre 2026, segnalato dall'utente): la differenza tra attacco e difesa di una squadra si legge soprattutto nei titolari; le riserve ne seguono il 30% (`RISPINTA`). Ogni portiere nasce da 0,5 a 1,7 ampiezze (`AMPV`) sotto quello che lo precede, e anche negli anni quelli di scorta tendono a restare più in basso. Terzo portiere almeno pari al miglior attaccante: dal 11,5% al 2,4% delle rose; secondo: dal 22% al 10%. La forza della squadra non cambia.
- **Secondo reparto** (`g.r2`): il 25% dei giocatori di movimento, solo D-C e C-A. Fuori dal proprio reparto si perdono in media 3,3 punti di valore se è il secondo reparto, 9,9 se no; di più da difesa ad attacco. Il portiere non si sposta.
- **Lati** (`g.l`, il primo è quello naturale: `S`, `C`, `D`): un lato solo il 63%, due contigui il 33%, tutti e tre il 3,4%. Mai sinistra e destra senza centro. Sul lato sbagliato si perdono 1,5 punti di valore.
- **Centro-sinistra e centro-destra** (`s`, `d` nei posti; richiesto dall'utente, dicembre 2026): i posti centrali che hanno un altro centrale accanto. Perde solo chi tende dalla parte opposta: 1 punto se copre anche il centro (C/R a centro-sinistra), 2 se no. **In attacco no** (26 dicembre 2026, dall'utente): le due punte sono tutte e due centrali, `s` e `d` dicono solo dove stanno in campo e nei testi; chi copre il centro non perde nulla, chi copre solo le fasce perde come in ogni posto centrale (`fuoriLato(g, l, p)`). `NORMA` rimisurata su 2.958 rose: i sei moduli restano pari in media.
- **Posti**: `Rosa.POSTI[modulo]` = 11 posti `{p, l}`. L'assegnazione automatica è quella di somma massima (metodo ungherese).
- **Posti specializzati e quattro moduli nuovi** (26 dicembre 2026, chiesti dall'utente): 4-2-3-1, 4-3-1-2, 3-4-1-2, 3-4-2-1. Le caratteristiche dei giocatori non cambiano: contano i due reparti e il lato (`TIPI`). Misure in `docs/MODULI.md`.
  - **Trequartista** (`t`): perfetto centrocampista/attaccante centrale. **Mediano** (`m`): difensore/centrocampista centrale. **Quinto** (`q`, `Q`): difensore/centrocampista di lato. **Esterno alto** (`e`, `E`): centrocampista/attaccante di lato, o attaccante di lato.
  - **Perfetto** = nessuna perdita di valore né di affiatamento. Chi ha uno solo dei due reparti è «adattato»: perde da 1 a 3 punti e 1 di affiatamento. Il lato si conta a parte.
  - Il codice sta nel lato del posto (`l`), quindi anche in `S.t[i][3]` e nei salvataggi; `Rosa.latoDi` dà il lato vero, `Rosa.come(g, p, l)` dice come sta un uomo in un posto.
  - Ogni variante ha gli stessi reparti di un modulo classico (`BASE`): se dopo un cambio i conti tornano con più moduli, resta quello in corso, poi quello di partenza, poi il classico. Non si propone di passare da un modulo alla sua variante senza spostare nessuno.
  - Dei sei moduli classici solo il 3-5-2 ha posti specializzati: i due esterni di centrocampo sono quinti (chiesto dall'utente il 26 dicembre 2026). `NORMA` rimisurata perché resti pari agli altri. 3-4-3 e 5-3-2 non cambiano.
- **Indole dei moduli** (`INDOLE`, punti interni spostati tra attacco e difesa): 4-4-2 0; 4-3-3 +1,5; 3-5-2 +0,5; 4-5-1 −1,5; 5-3-2 −2; 3-4-3 +2,5; 4-2-3-1 +1; 4-3-1-2 +0,25; 3-4-1-2 +0,75; 3-4-2-1 +2. Chi attacca di più concede di più.
- **Affiatamento** (rivisto a dicembre 2026 su richiesta dell'utente): dipende da chi si schiera, non solo dal modulo. Si parte da 100 e si tolgono l'abitudine al modulo che manca (`rosa.k`: 100 con quello della squadra, 80 con uno nuovo, sale del 12% di ciò che manca a partita, cala di 0,6 quando non lo si usa, mai sotto 80), 8 punti per ogni uomo fuori ruolo, 3 nel secondo ruolo, 2 sul lato sbagliato. Sulla forza agisce solo l'abitudine (al massimo 1 punto interno in attacco e in difesa): i fuori posto sono già nel valore dei giocatori e non si contano due volte.
- **Moduli delle squadre del computer** (`rosa.o`): ognuna ha il suo e due alternative che cambiano ogni anno; gioca il suo il 55% delle volte. Le alternative si scelgono secondo la rosa (`moduloAdatto`, 26 dicembre 2026): conta la diffusione, ma di più avere gli uomini giusti. Una rosa inventata nasce con la variante del suo modulo se la gioca meglio; quelle reali tengono il modulo che avevano. Quello dell'avversaria non si dichiara prima della partita (deciso dall'utente).
- **Modulo contro modulo** (`SCONTRO`, solo nella partita seguita): fino a ±1,2 punti interni. Le varianti fanno la media di due moduli classici (`MISTO`). Tabella scritta a mano, è una stima: per esempio il 3-5-2 soffre il 4-3-3 e dà fastidio al 4-4-2.
- **Modulo a partita in corso**: con una mossa tattica, o con un cambio a mano che porta a un altro modulo esistente, `S.m` diventa il modulo nuovo: valgono la sua indole e il suo modulo contro modulo, e ognuno prende il lato del posto nuovo. L'affiatamento resta quello del modulo di partenza. Regole delle proposte in § 6 quater.
- **Quanto vale scegliere** (56 stagioni per caso): scegliere ogni volta il modulo migliore invece di tenere sempre lo stesso vale +2,9 punti a stagione per l'Inter, +0,6 per il Torino, +1,9 per il Lecce, con errore di ±1,6. Piccolo, come richiesto.

## 4. Numeri ottenuti (`node src/rosa_test.js`, 60 semi, 2-4 minuti, in parallelo)

| Verifica | Bersaglio | Risultato |
|---|---|---|
| Correlazione media titolari-forza, lega peggiore | > 0,94 | 0,944 (2. Bundesliga; seme peggiore 0,81). Con l'indole dei moduli è più bassa di prima (0,993): soglia abbassata da 0,95 |
| Titolare a caso del Lecce migliore di uno dell'Inter | 15-30% | 19% |
| Il migliore del Lecce supera il mediano dell'Inter | > 60% | 83% |
| Deviazione dentro / tra squadre, Serie A | dentro > tra | 6,7 / 2,8 |
| Idem, San Marino (la più vicina) | dentro > tra | 6,8 / 5,8 |
| Errore forza → rosa → forza (19.320 rose) | < 0,5 | medio 0,10, massimo 0,22 |
| Lo stesso dopo il riallineamento di fine stagione | < 0,5 | massimo 0,20 |
| 30 stagioni: età media | stabile | 26,0 → 26,2 |
| 30 stagioni: titolari (livello atteso) | stabile | 61,1 (61,5) → 61,1 (61,5) |
| 30 stagioni: deviazione dentro la squadra | stabile | 6,6 → 7,1 |
| 30 stagioni: dimensione | 22 | sempre 22, 3 portieri |
| Peso di 322 rose | — | 864.128 byte in JSON, 213.458 compressi |

**Squadre B** (`World.RISERVE`): con `{giovani:true}` la rosa ha `b:1`, età media 20 anni, e resta giovane anche dopo 30 stagioni.

Assenze in Serie A, in punti interni di forza complessiva: senza il migliore −6,5; 5 riserve al posto di 5 titolari a caso −16,1; al posto dei 5 più deboli −8,5.

Completi: 0,6% di tutti, 18% di quelli da 80 in su, 0,2 per squadra in Serie A e Premier.

## 4 bis. Nazionalità

- **80 nazionalità** in `nomi.js`, ognuna con almeno 17 nomi e 19 cognomi correnti e una bandiera in `bandiere.js`: `Bandiere.svg("ITA")` = SVG 4:3 semplificato (stemmi e scritte ridotti a sagome), 16 × 12 pixel, classe `naz`.
- **Locali**, scelta dell'utente: più che nella realtà. Prima → adesso: Italia 64 → 79%, Inghilterra 65 → 82%, Spagna 66 → 82%, Germania 64 → 81%, Francia 58 → 76%, Brasile 91 → 93%, San Marino 42 → 62%. Le squadre forti hanno più stranieri. Quote e provenienze (`QUOTE`) sono stime.
- **Campionati futuri**: se il paese non ha voce in `QUOTE`, la nazionalità locale si riconosce dal nome (`country` in `leagues.js` uguale all'etichetta di `nomi.js`: «Olanda», «Turchia», «Repubblica Ceca», «Stati Uniti», «Arabia Saudita»...), con quota da `LOCALI` e stranieri dalla zona (`ZONE`: prima i vicini). Senza nazionalità corrispondente si ripiega su Italia: mancano per ora Baltici, Malta, Moldova, Armenia, Azerbaigian, Kazakistan, Andorra, Gibilterra, Faer Øer e Liechtenstein.
- Traslitterazioni semplificate per arabo, persiano, greco, cirillico, georgiano, ebraico, giapponese e coreano; nome sempre prima del cognome.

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

**Rivisti il 22 dicembre 2026 su richiesta dell'utente**: il risultato deve contare sulla media della squadra e sui cali di un reparto, senza essere l'unico fattore. Prima la giornata casuale del singolo pesava quasi quanto un 5-0: perdendo di quattro la media era 5,6 e il 55% prendeva almeno 6.

Il voto (`comune` + parti personali, pesi in `PESI_VOTO`) somma:
- **per tutta la squadra**: punti rispetto all'atteso e differenza reti rispetto all'attesa (a favore vale metà); nella partita seguita anche i tiri fatti e concessi, fino a ±0,3, così chi perde una gara equilibrata paga meno di chi è dominato;
- **per reparto**: gol subiti (portiere e difesa), gol fatti (attacco) e una giornata comune ai compagni di reparto;
- **personali**: gol (+1,35 il primo, +1 i successivi), assist, parate e papere, valore rispetto all'avversaria, espulsione (−2,35), attaccante a secco (−0,6), giornata del singolo (più costante con Carattere alto). Sopra l'8 si sale a fatica.

`g.s = [presenze, somma voti, gol, assist]`; `mediaVoto(g)` dà la media, `invecchia` la azzera.

| Scarto (partite seguite) | Media squadra | Almeno 6 | 4 o meno | 8 o più |
|---|---|---|---|---|
| perde di 4 | 5,0 | 28% | 28% | 1% |
| perde di 3 | 5,3 | 42% | 12% | 0% |
| perde di 2 | 5,5 | 51% | 8% | 1% |
| perde di 1 | 5,8 | 65% | 6% | 2% |
| pareggia | 6,2 | 84% | 1% | 7% |
| vince di 1 | 6,8 | 95% | 0% | 20% |
| vince di 2 | 7,1 | 98% | 0% | 31% |
| vince di 4 | 7,5 | 99% | 0% | 48% |

- Media dell'anno 6,30 ± 0,38; il migliore del campionato 7,4. Correlazione con il valore 0,78.
- Il voto **racconta** la partita: il motore non simula le azioni dei singoli. Nella partita seguita contiene in parte la giornata vera del giocatore, che agisce in campo (`docs/STAFF.md`).
- **Espulsioni**: gli id vanno in `espulsi` (§6 bis).
- Capocannoniere 28 gol: alto, perché nella prova i titolari giocano tutte le 38 partite.

### Assist e portieri (chiesti dall'utente, dicembre 2026)
- **Assist**: circa il 70% dei gol, tra 60% e 80% secondo quanto la squadra sa passare; la quota è una stima, non misurata su dati. Chi serve dipende da posizione e da Passaggio (60%) e Tecnica (40%): nelle prove difensori 23%, centrocampisti 50%, attaccanti 27%. Il migliore di Serie A ne fa 15-20. Vale +0,6 nel voto e toglie il malus dell'attaccante a secco.
- **Portieri**: `g.p = [porte inviolate, gol subiti, parate, papere]`. La porta inviolata chiede almeno un'ora in campo. Le parate sono i tiri in porta avversari non entrati: nella partita seguita quelli delle statistiche, nelle altre una stima con la stessa formula. Una papera è un gol già deciso attribuito al portiere (circa 1-2 a stagione, meno con Parata e Carattere alti): non aggiunge gol. Voto: ±0,2 per parata oltre o sotto l'atteso, −1,5 per papera; la giornata casuale pesa circa la metà rispetto agli altri ruoli.
- Il risultato non cambia mai per queste statistiche. Eventi gol: `as`/`an` chi serve, `pp`/`pn` portiere della papera. `W.mio.nov`: `gol:[[id, minuto, id assist o ""]]`, `porta:{id:[gol subiti, parate, papere]}`. I salvataggi di prima restano validi, con assist e parate da zero.
- Prova: `node src/assist_test.js [stagioni]`.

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
  - Senza seguire i cambi, ai titolari ne tocca l'85% (`TITOLARI_G`, stima). Nella carriera i cambi si seguono: si estrae il 100% (`tutti`) e il giallo di chi è già uscito tocca a chi è entrato per lui.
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

## 6 ter. Condizione e infortuni

Approvati dall'utente (dicembre 2026). Un solo stato nuovo, la **Condizione** da 0 a 100 (`g.c`; campo assente = 100). Tutte le soglie, i rischi e le durate sono stime.

- **Cala** di 22 − 0,5 × (Fisico − 11) a partita; il portiere la metà.
- **Risale** ogni mezza settimana di una quota di ciò che manca: 0,55 fino a 24 anni, −0,018 per ogni anno in più, +0,012 per punto di Fisico oltre 11 (tra 0,25 e 0,70). Legata al Fisico e non al valore del giocatore, per non favorire due volte le squadre forti (decisione dell'utente su proposta della sessione).
- **Sotto 85** ogni punto toglie 0,20 punti di livello in `forzaDa` e alza il rischio di infortunio.
- **Condizione a regime** (Fisico 11), una / due gare a settimana: 20 anni 95 / 82; 28 anni 92 / 77; 32 anni 88 / 69; 36 anni 83 / 57.
- **Infortuni** (`g.i`, in mezze settimane): 1,55% a partita per un giovane riposato; più rischio con età, poco Fisico e stanchezza. A 32 anni 2,2% con una gara a settimana, 4,6% con due. Il portiere rischia la metà.
- **Durata**: 1-2 settimane 60%, 3-6 28%, 8-15 10%, 20-34 2% (`FERMO`). Conta il tempo, non le partite: con le coppe se ne saltano di più. Gli infortuni lunghi proseguono la stagione dopo, meno 8 settimane di pausa estiva.
- Nella partita seguita l'infortunato esce subito e viene sostituito (§6 quater). Nelle partite tra gli altri si ferma dalla successiva.
- `migliorFormazione` esclude gli infortunati e sceglie chi rende di più **oggi**: anche le squadre del computer fanno riposare chi è stanco. Infortunati e stanchi non perdono morale per l'esclusione. Taratura e invecchiamento ignorano la Condizione.
- **Serie A, con cartellini e squalifiche** (400 stagioni): 7,1 infortuni a squadra, stop medio 3,8 settimane; 10,3 se tutte giocassero anche 15 turni di coppa. La forza in campo è in media 2,2 punti interni sotto quella piena (3,2 con le coppe), per tutte allo stesso modo: dispersione dei punti 17,9 come prima, campione 84,2 contro 84,8, gol invariati.
- Nella realtà gli infortuni sono molti di più, circa 50 a stagione con rose da 25 (studio UEFA 2001-2008, allenamenti compresi): con 22 giocatori non sarebbero sostenibili.
- **Il turnover conta poco**: in una prova preliminare far riposare gli stanchi valeva 0,1 punti interni in media. Pesa per gli over 30 e nelle settimane di coppa.

## 6 quater. Sostituzioni

Richieste dall'utente (dicembre 2026): automatiche, con criteri coerenti; quando cambia strategia il gioco gli chiede se fare anche un cambio in quel senso. L'utente dà l'indirizzo, non fa l'allenatore in tutto. Soglie e pesi sono stime. File: `src/campo.js`.

- **Quanti**: 5 cambi, uno in più nei supplementari, in qualunque momento: nessun limite di interruzioni (decisione dell'utente). Medie nella partita seguita: circa 4,5 a squadra.
- **Chi riposa riposa** (22 dicembre 2026, segnalato dall'utente): nei cambi dello staff entra solo chi ha Condizione almeno 95 (`FRESCO`), salvo infortuni ed espulsioni. Prima un titolare messo in panchina per riposare entrava nel 91% dei casi, per mezz'ora; ora nell'1%. Vale per tutte le squadre: cambi 4,3 a gara invece di 4,5, gol e infortuni invariati. Le proposte all'utente e i cambi a mano non hanno il limite, ma mostrano la Condizione.
- **Stanchezza in partita**: oltre 11 punti di Condizione spesi, ognuno toglie punti di livello (`STANCO`). Per un giocatore medio pesa da metà gara. È misurata rispetto a una squadra normale che fa i suoi cambi, così la media gol non cambia. Sotto il valore 30 pesa in proporzione al livello (`pesoSt`, 26 dicembre 2026: a San Marino, dove i valori vanno da 8 a 31, un 12 finiva a 4 dopo 75 minuti; ora a 9). Da 30 in su non cambia nulla.
- **Ordinari** (circa 46'-63', 65'-76', 78'-88', momenti sorteggiati): uomo per uomo nello stesso ruolo, al massimo due per volta, dove il guadagno è maggiore. Escono prima gli stanchi, gli ammoniti e, con più di due gol di scarto, un po' tutti. A parità, chi entra è più offensivo o difensivo secondo l'atteggiamento.
- **Obbligati**: infortunio; portiere espulso (entra il secondo, esce una punta); meno di tre difensori dopo un rosso. Finiti i cambi si resta in meno.
- **Tattici** (22 dicembre 2026, richiesta dell'utente): ogni mossa, anche dell'avversaria, porta da un modulo di `Rosa.MODULI` a un altro. Offensivo = più offensivo, difensivo = più difensivo, equilibrato = verso quello di partenza. Almeno 3 difensori, 2 centrocampisti, 1 attaccante; in dieci gli uomini devono stare dentro il modulo.
  - **Soglie**: chi entra può valere fino a 5 punti in meno; all'utente si propone anche fino a 10, e fino a 15 per tornare verso il modulo di partenza, perché vede i valori e decide lui. Prima di arrivare lì si prova a spostare di reparto chi è in campo e lo sa fare, senza usare un cambio. Se l'assetto va già bene, un cambio uomo per uomo (al massimo 5 punti peggiore).
  - **Squadra dell'utente**: `Carriera.proposta(W, att)` dà il cambio suggerito senza farlo, `Carriera.sostituisci(W, att)` lo fa.
  - **Senza seguire la partita** o con «Fino alla fine»: si fa da solo. Così anche l'avversaria.
- **A mano**: `Carriera.campo(W)` dà chi è in campo e in panchina, `Carriera.cambio(W, esce, entra, reparto?)` fa il cambio e restituisce `null` o il motivo del rifiuto. Chi entra prende il reparto di chi esce se è anche il suo, altrimenti il proprio, e l'assetto cambia (almeno 3 difensori, 2 centrocampisti, 1 attaccante). Finché `W.mio.regole.cambi` è vero (predefinito) i cambi ordinari li fa il gioco; con `false` li decide solo l'utente, tranne infortuni e portiere espulso. L'utente lo sceglie nelle opzioni del prepartita.
- **Rossi e gialli** di chi è già uscito toccano a chi è entrato per lui: le frequenze totali non cambiano.
- **Stagioni intere** con tutto attivo (42 contro 200 senza rose): Serie A dispersione 18,0 contro 17,8, campione 85,3 contro 84,5, gol 2,74 contro 2,72; differenze dentro l'errore anche in Serie B, Premier, Brasile e San Marino. Per squadra: 19 giocatori con almeno un voto; capocannoniere di squadra 15 gol; al massimo 42 presenze.
- **Coppe**: chi le gioca perde in media 0,2 punti interni in più degli altri e fa 0,4 punti in meno in campionato, dentro l'errore (±0,4). La stanchezza da coppe esiste ma pesa poco.
- I **club esteri senza rosa** ricevono lo scarto medio delle squadre con rosa (circa −2,6), altrimenti nelle coppe partirebbero avvantaggiati.

### Lo staff dell'utente e le opzioni della partita (25 dicembre 2026, chiesto dall'utente)

File `src/staff.js` (decisioni) e `src/effetti.js` (effetti delle scelte). **Effetti, pesi e misure sono segreti per l'utente**, per sua richiesta: stanno solo in `docs/STAFF.md` e non si riportano qui, nelle schermate, nei messaggi o nei commit.

- **Un solo giudizio** per cambi automatici e proposte della squadra dell'utente: ogni mossa vale i punti attesi secondo il modello gol. Le squadre del computer usano ancora i cambi ordinari e tattici descritti sopra.
- **Opzioni** nel prepartita (`prepartita.js`, `opzioni`), non più in Settimana. Stanno in `W.mio.regole` (`sotto`, `avanti`, `pochi`, `male`, `giovani`, `riposo`, `tieni`, `fisso`, `posto`, `cambi`) e `W.mio.pausaGol`; restano da una partita all'altra e valgono anche senza seguire la gara.
- **Precedenze**: infortuni ed espulsioni; «Pochi cambi» sulle altre, tranne rimonta e chi gioca male; «Non cambiare modulo» lascia rimonta e vantaggio uomo per uomo; il resto si somma. Nel pannello «Pochi cambi» esclude «Risparmia i titolari» e i giovani oltre «A risultato sicuro». `sotto` e `avanti` sono le vecchie regole dopo il 60'.
- **Giovani** (26 dicembre 2026, chiesto dall'utente: avanti di 2 capita poche volte): `regole.giovani` = `sicuro` (predefinito, avanti di due), `puo` (non sotto, dal 60' circa, se non è troppo lontano da chi esce) o `punta` (uno quasi sempre, anche sotto); `regole.cresci` = fino a due giocatori scelti per nome, con la precedenza e protetti dai cambi se già in campo. Fino a 23 anni, come `Mercato.sboccio`; entrano solo in tempo per avere un voto. «Tutto per rimontare» prevale quando si è sotto nel finale.
- **Motivi** delle proposte: solo fatti visibili (stanco, voto, punteggio), mai un effetto previsto.
- **Stato nuovo della partita in corso**: `v.umo` (atteggiamenti presi), `S.mm` e `S.m0` (moduli presi).

## 6 quinquies. Squadre vicine e lontane (23 dicembre 2026, chiesto dall'utente)

Prima ogni settimana si calcolavano formazione, cambi e stanchezza di tutte le 682 squadre: oltre il 90% del tempo. Ora:

- **Vicine** (`Campo.vicine`): il campionato dell'utente e le avversarie delle sue coppe in questa stagione. Tutto come nei paragrafi precedenti.
- **Lontane**: il risultato viene dal motore; `leggera` sceglie undici e subentrati per valore con un po' di rotazione, assegna gol e assist, dà i voti con la stessa formula e il MoM. I gol dei giocatori sommano quelli della squadra. Niente cartellini, infortuni, Condizione, morale: ogni quattro settimane il 9% dei giocatori è semplicemente fuori.
- **Forza del giorno** delle lontane (`aCaso`): scarto casuale con media, ampiezza e durata misurate sul calcolo completo.
- **Cambio di campionato**: le statistiche ci sono già; chi diventa lontano perde acciacchi e squalifiche, anche se l'utente cambia club a stagione in corso (`Campo.cambiata`).
- **Confronto prima / dopo**: gol a partita 2,75-2,79 / 2,77-2,79; dispersione dei punti 0,40 / 0,40; voto medio dei centrocampisti lontani 6,39 / 6,42; dopo 4 stagioni livelli delle leghe uguali, 85+ 153 / 171, 90+ 35 / 31, valore totale 72,6 / 72,3 miliardi.
- **Differenza rimasta**: nelle lontane le presenze sono un po' più distribuite (un centrocampista fisso ne fa 41 invece di 43, una riserva 13 invece di 6).
- **Tempi** (computer): settimana da circa 300 a 80 ms, creazione da 5,5 a 2,5 s, cambio di stagione da 3,8 a 1,7 s. Creazione e cambio sono più rapidi perché `ritocca` rifà i conti solo del giocatore toccato: le rose sono identiche a prima.

## 7. Interfaccia

Il rng è sempre `Engine.mulberry32(seme)`. In pagina `nomi.js` va prima di `rosa.js`.

| Funzione | Restituisce |
|---|---|
| `Rosa.seme(base, testo)` | seme proprio di una squadra, indipendente dall'ordine |
| `Rosa.genera(squadra, paese, rng, {giovani}?)` | `{n, paese, modulo, b?, f?, k?, g:[22 giocatori]}`; `paese` come `country` in `leagues.js` |
| `Rosa.migliorFormazione(rosa, modulo?, assenti?)` | `{modulo, t:[{g, p}]}`; senza modulo usa quello della squadra; `assenti` = elenco di id (infortuni); squalificati e infortunati sono già esclusi, e la scelta tiene conto della Condizione |
| `Rosa.forzaDa(formazione)` | `{attAbs, difAbs, qualAbs, qr}` (con meno di 11 giocatori applica l'effetto di un'espulsione per ogni assente), da passare a `Engine.expected` ed `edge` |
| `Rosa.valore(g, posizione?)`, `Rosa.completo(g)` | valore 0-100; vero/falso |
| `Rosa.tappa(rosa, f, f0, seme, sboccio, dote)` | crescita maturata alla parte `f` dell'anno; cambia i giocatori sul posto |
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
| `Rosa.fatica(rosa, giocato, rng, gia?)` | dopo ogni partita, **anche di coppa**; `giocato` = elenco di id o `{id: parte dei 90'}`; `gia` = infortuni già decisi in partita: abbassa la Condizione e sorteggia gli infortuni; `{id: settimane di stop}` |
| `Rosa.condizione(g)`, `Rosa.settimaneFuori(g)`, `Rosa.rischio(g)` | Condizione 0-100; settimane di stop rimaste (0 = sta bene); probabilità di infortunio nella prossima partita |
| `Rosa.infortuni(formazione, rng)` | infortuni possibili `[{t, id, s: settimane}]` per la partita a tratti |
| `Rosa.aggiornaMorale(rosa, {punti, attesi, titolari, voti})` | modifica `g.m` nella rosa |
| `Rosa.mediaVoto(g)`, `Rosa.parolaMorale(m)` | media o `null`; parola da mostrare |
| `Rosa.controlla(rosa)` | elenco dei problemi di una rosa letta da file; vuoto = valida. Verifica tipi, limiti, id doppi, campi sconosciuti, valore coerente, niente `<`, `>` o virgolette nei testi |
| `Nomi.sostituisci({ITA:{l, n:[], c:[]}})` | carica nomi dell'utente |

Rose e giocatori sono dati JSON semplici, senza funzioni. Mostrare comunque i nomi come testo (escape), perché i file si possono modificare a mano.

Giocatore: `{id, n, naz, eta, r, r2?, l?, a:[8, ordine di Rosa.CAR], v, m, s?, q?, y?, c?, i?}`; `c` = Condizione, `i` = mezze settimane di infortunio (§6 ter); `q` = giornate di squalifica da scontare, da 1 a 4; `y` = gialli in campionato; `x` = espulsioni della stagione, coppe comprese; `t` = `[presenze anche brevi, minuti, palloni recuperati]` della stagione. I recuperi sono ricostruiti a gara finita (`recuperi` in `campo.js`) da minuti, posto, caratteristiche, pressione attesa e voto: non cambiano il risultato.

**Tra due stagioni**: `Engine.evolve` (ed eventuale `sposta`) → `invecchia` → `riallinea` con la squadra evoluta.
**Dopo una partita**: `marcatori` → `daiVoti` → `aggiornaMorale` → `squalifiche` → `fatica` (il morale va prima: deve vedere chi era fuori in questa partita). **Nelle coppe** niente `squalifiche`, che conta solo il campionato; `fatica` sì.

## 8. Limiti

- **Le assenze pesano molto, per scelta.** È la conseguenza della compressione: con rose che si sovrappongono, un punto di valore in un titolare vale circa 0,3 punti interni. Riserve più vicine ai titolari ridurrebbero l'effetto (da 6,3 a circa 4 per il migliore), ma anche la varietà: proposta valutata e scartata dall'utente, si resta a 6,3.
- **Cambiare modulo può convenire**: ad affiatamento pieno il migliore degli altri cinque vale in media +1,3 punti interni, uno a caso −0,4. L'abitudine da costruire frena i cambi continui, meno di prima (1 punto interno invece di 1,5).
- **La mano nei cambi e nel modulo vale solo per l'utente**: le squadre del computer cambiano modulo tra i loro tre a caso, senza adattarlo all'avversaria.
- Tre reparti e tre lati: niente terzini, mediani o trequartisti distinti nelle caratteristiche.
- `riallinea` crea i nuovi arrivati dal nulla: non c'è ancora un mercato in cui un giocatore passa da una squadra all'altra.
- Nomi: gli elenchi sono scritti a memoria, non da una fonte statistica, e nessuno di madrelingua li ha controllati. L'elenco di esclusione (`ESCLUSI`) è scritto a memoria e copre i casi ovvi; qualche omonimo di un calciatore reale può sfuggire. I brasiliani hanno nome e cognome, senza soprannomi.
- I voti non considerano ammonizioni e stanchezza.

## 9. Richieste alla sessione principale

**Collegamento già applicato** su questo ramo e unito a `main` (35edc14).

- **Leggere la squadra dell'utente**: `Carriera.rosa(W, prova?)` → `{modulo, suo, mano, scelta, moduli, aff:{v, modulo, ruolo, secondo, lato, adatta}, att, dif, avv, undici:[{id, p, l, v, come, meno}], g:[{id, n, naz, eta, r, r2, l, v, a, oggi, cond, morale, umore, media, pres, gol, gialli, diffida, squal, stop, abile}]}`. È la squadra come si presenterà alla prossima partita, riposo compreso; non modifica nulla. `null` se le rose non ci sono ancora (salvataggio vecchio): chiamare prima `Campo.assicura(W, LEGHE)`.
- **Provare senza salvare**: `prova = {m: modulo, t: ids}` dà la stessa risposta come se fosse scelta, per confrontare `att` e `dif` (affiatamento compreso). `aff.v` = affiatamento dell'undici, le altre voci dicono che cosa lo abbassa.
- **Bandiere**: `Bandiere.svg(g.naz)` nell'elenco, nella scheda (al posto della sigla) e in partita; `Nomi.etichetta(g.naz)` per il nome del paese.
- **Lati nel campo**: ogni posto ha `l` (`S`, `C`, `D`, `s` = centro-sinistra, `d` = centro-destra, più i posti specializzati); `Campo.latiDi(modulo)` li dà nell'ordine dei posti.
- **Formazione a mano**: `Carriera.schiera(W, modulo, ids)`, 11 id nell'ordine di `Campo.posti(modulo)`; `""` = posto deciso dal gioco. Resta valida finché non si cambia. Chi manca viene sostituito solo per quella partita, poi riprende il posto; se però l'utente ritocca l'undici mentre lui è fuori, vale quello che si vede. `Carriera.riordina(W, modulo, ids)` = gli stessi uomini nei posti di un altro modulo. `Carriera.schiera(W, null)` torna all'automatico. Restituisce `null` se va bene, altrimenti il motivo; a partita in corso rifiuta. Sta in `W.rose[nome].f`.
- **Novità della settimana**: `W.mio.nov`, una voce per partita (coppa prima del campionato): `{pr, eu, casa, avv, gf, gs, gol:[[id, minuto]], voti:{id: voto}, am:[id], es:[id], inf:{id: settimane}, squal:{id: {q, per}}}`; la settimana è `pr >> 1`. Assente finché non si gioca e all'inizio di ogni stagione.
- `World.inForma` somma `t.oa` e `t.od`, lo scarto di chi manca oggi: assenze, Condizione e morale contano in campionato, coppe e spareggi.
- Le rose nascono in `Carriera.scegli` (o alla prima partita di un salvataggio vecchio, anche con una partita in corso) e stanno in `W.rose`. Senza carriera il mondo resta com'era.
- `Campo.settimana` prende il posto di `World.settimana`: riposo, coppe, riposo, campionato, poi voti, morale, squalifiche (solo campionato) e fatica per tutte le squadre. Nelle settimane con entrambe, il turno di coppa si gioca prima di cominciare la partita di campionato.
- Con le rose la forma stagionale si moltiplica per 0,875 (3,5 invece di 4 in Serie A) per compensare il morale: i punti 3 e 4 qui sotto sono già dentro.
- Se una squadra non ha rosa (`campo.h` o `campo.a` null) la partita funziona lo stesso; i suoi gialli restano quelli statistici. Per le altre le statistiche usano i gialli di Rosa, con il nome.
- `passo(W, att, solo)`: `solo` = vero quando non c'è nessuno a cui chiedere, e il cambio tattico si fa da sé.
- Eventi nuovi in `W.live.ev`: `{t, k:"rosso"|"giallo"|"infortunio"|"cambio", c, g: id, n: nome}`; nei cambi anche `e` e `x`, id e nome di chi esce. I gol hanno `g` e `n`.
- **Costi**: una stagione simulata passa da circa 0,05 a 3 secondi sul computer di prova; il salvataggio da 217 KB appena creato a circa 1.370 (340 compressi). `carriera_test.js` dura diversi minuti: conviene dividerlo in processi paralleli o ridurre le stagioni.
- **Proposta**: `Carriera.proposta(W, att)` → `{esce, entra, modulo?:{da, a}}`, oppure `{modulo, sposta:{id, n, da, p}}` senza cambio, oppure `null`. `Carriera.sostituisci(W, att)` la esegue.
- **Squalifiche**: valgono solo in campionato; nelle coppe lo squalificato gioca e la giornata resta da scontare.
- **Prove**: `campo_test`, `carriera_test`, `supplementari_test`, `partita_test`, `coppe_test` e `world_test` superate; pagina provata in Chromium a 390 pixel, nessun errore.
- Restano fuori: cartellini e fatica negli spareggi, e le sostituzioni a mano nella pagina.

- **Schermate**: bandiere, secondo reparto, lati, affiatamento e modulo avversario in Rosa e Formazione; cambi a mano in partita.
- **Salvataggi vecchi**: `Carriera.aggiorna(W, LEGHE, fuori)` prende il posto di `World.aggiorna` nella pagina. Porta le rose da 20 ad almeno 22 giocatori (3-7-6-5 come minimo per reparto), dà lati e secondo reparto, ritara sulla forza della squadra (valore dei giocatori cambiato in media di 0,5 punti, al massimo 6 nei casi provati) e crea le rose dei paesi aggiunti dopo. I giocatori restano gli stessi. Prova: `salvataggi_test.js`.

**Nuovo paese**: aggiungere la voce in `QUOTE` (`rosa.js`) e, se manca, l'elenco in `nomi.js`. Senza voce si ripiega su Italia, ma `rosa_test.js` fallisce.

1. `src/build.js`: già fatto.
2. Salvare le rose nello stato della carriera: dopo la prima stagione non si ricostruiscono dal solo seme.
3. **Doppio conteggio**: se si attiva il morale, abbassare la forma stagionale (`sigma`). In Serie A 3,5 al posto di 4 riporta il campione ai valori senza morale. Nelle altre leghe non è stato verificato: togliere 0,5 è solo il punto di partenza.
4. La forma stagionale va sommata al risultato di `forzaDa`, non alla forza tarata.
5. In pagina: segnare gli squalificati (`g.q`), gli infortunati (`Rosa.settimaneFuori`) e i diffidati (`Rosa.diffidato`).
6. `docs/PROGETTO.md` §7: aggiornare "5-6 attributi" a 8 caratteristiche e aggiungere morale e voti.

## Migliore in campo e classifiche dei giocatori (22 dicembre 2026, chiesto dall'utente)

- **MoM**: un premio per ogni partita con le rose, coppe comprese. `Rosa.migliorInCampo` confronta i voti prima dell'arrotondamento di tutti e 22 (più i subentrati con voto), con una piccola parte di caso. Gli espulsi non lo vincono. Una spinta a parte (`MOM.P`) tiene in gara i portieri, che hanno voti più vicini alla media.
- **Chi lo vince**, su tre stagioni di tutte le leghe: con un gol di scarto uno sconfitto nel 6-8% dei casi, con due gol circa 0,3%, con tre mai; in pareggio alla pari. Per ruolo circa A 43%, M 36%, D 16%, P 5%.
- **Nelle coppe** contro club senza rosa il premio può andare a uno sconosciuto (88% se hanno vinto, 50% in pareggio, 12% se hanno perso) e non si registra.
- **Dati**: `g.s` = [presenze, somma voti, gol, assist, MoM] in tutte le gare; `g.k` = lo stesso nel solo campionato, più le porte inviolate; `g.h` = stagioni passate, dimezzate ogni anno. Partita seguita: `Carriera.mom(W)`; ultima gara in `W.mio.nov[].mom`.
- **Classifiche**: `Campo.graduatoria(W, lega, tipo)` con gol, assist, media voto (almeno metà delle gare), MoM, porte inviolate (almeno un terzo). In pagina sotto la classifica, in Carriera e in Campionati. Funzionano per tutte le 20 leghe, perché in carriera ogni partita ha già i suoi marcatori, assist e voti. Nei Campionati senza squadra non ci sono rose e quindi nemmeno classifiche.
- **Numeri a fine stagione** (Serie A, Premier, Liga; tre semi): capocannoniere 18-28 gol, quinto 13-19, decimo 12-16; primo negli assist 10-16; miglior media voto 7,1-7,6; MoM del primo 8-11.
- **Uso previsto nel mercato** (da fare): il prezzo parte dal valore del giocatore; `g.h` e `g.k` danno la **fama**, cioè quante volte è MoM per presenza rispetto alla media (circa 1 su 26), attenuata se ha giocato poco, più lo scarto della media voto. Così chi ha caratteristiche modeste ma è spesso MoM costa di più e attira squadre più forti.

## Rose reali (23 dicembre 2026, chiesto dall'utente)

- `src/reali.js` è GENERATO da `studi/rose_reali/gioco.js` a partire dalle rose tarate (`tara.js`) e da `correzioni.txt`: non modificarlo a mano. I nomi veri non vengono mai dati ai giocatori inventati (`Nomi.escludi`).
- `W.reali = 1` se la carriera è cominciata con i giocatori reali. `Campo.reale` legge la rosa solo il primo anno; una squadra che rientra nelle serie più avanti ha giocatori inventati.
- **Scarto** `rosa.d` = [attacco, difesa], forza del club meno forza della rosa: i nomi veri non danno sempre la forza misurata del club (quasi zero per il PSG, dopo i 7 punti aggiunti al club il 23 dicembre 2026 su richiesta dell'utente, `AGGIUNTE` in `leagues.js`; Inter +2,2 e +4). Nella prima stagione non cambia i risultati; ogni anno si riduce al 65%. Per le squadre del computer la rosa si avvicina alla forza del club, per quella dell'utente è il club ad avvicinarsi alla rosa.
- Passaggi tra squadre, ritiri e vivaio sono quelli di tutte le squadre (`Mercato.scambi`, `docs/MERCATO.md`). Dopo 3 stagioni sono ancora in gioco circa 2.550 dei 2.845 giocatori.
- **Tetto agli inventati** (`tetto` in `campo.js`, 23 dicembre 2026, chiesto dall'utente, prima 77 poi abbassato): con i giocatori reali nessun inventato delle squadre dei campionati parte più di 5 punti sopra il livello della sua squadra, né sopra 75 (fino a 70 può sempre arrivare: fuori categoria), perché chi vale di più giocherebbe in uno dei club con la rosa vera. Prima ce n'erano circa 40 da 80 in su per mondo, fino a 95. La forza delle squadre non cambia (errore massimo 0,5 su tre mondi). Vale solo alla nascita delle rose. Con i giocatori inventati non cambia nulla.
- **Limite per nazionalità** (`limite` in `campo.js`, 23 dicembre 2026, regola dell'utente): nessun inventato vale più del 30° giocatore vero della sua nazionalità, cioè del giro dei convocati, anche nel campionato di casa. Vale per le nazioni con almeno 40 giocatori veri; con 23-39 si guarda il 23°. In Arabia e nelle nazioni con meno di 40, per chi gioca in casa si guarda l'11°. Sotto i 23 nessun limite: molti nazionali giocano in club senza rosa vera. Chi supera il limite cambia nazionalità e nome, non valore.
- **Mondi mai giocati sempre aggiornati** (24 dicembre 2026, chiesto dall'utente): `W.imp` è l'impronta dei dati (`IMPRONTA`, calcolata da `build.js`) con cui sono nate le rose. Aprendo un mondo senza squadra da guidare e senza settimane giocate, se l'impronta è diversa il mondo rinasce con lo stesso seme e i valori nuovi. Carriere e storie cominciate non cambiano.
- **Giovani promesse aggiunte** (29 dicembre 2026, chiesto dall'utente): `studi/rose_reali/aggiunti.txt`. Nelle squadre con la rosa vera sono un giocatore in più; in quelle inventate (Wigan, Swansea, Avellino, Montpellier) entrano con `promesse` di `campo.js`, solo all'inizio, e la forza del club non cambia (scarto `rosa.d`). Il potenziale dei giovani resta sorteggiato, per scelta dell'utente.
- **Fama** iniziale: chi vale almeno 85 parte già famoso (+1,3 a 85, +4 da 93), gli altri come gli inventati.
- I giocatori veri possono coprire le due fasce senza il centro (`DS`, `SD`) e avere come secondo reparto anche uno lontano (difensore e attaccante).

## Età e ritiri (23 dicembre 2026, chiesto dall'utente)
- **Ognuno invecchia a modo suo** (`tempra`, `logorio` in `rosa.js`): dai 29 anni l'età che conta per calo, recupero e ritiro si sposta fino a 3 anni prima o dopo quella vera. Viene dall'id, non si vede e non cambia. I portieri tre anni più tardi.
- **Calo annuo**: -4,5 dai 34 anni, -5,5 dai 36, -6,5 dai 38, sull'età che conta.
- **Recupero** più lento dai 33: chi gioca sempre cala. Un trentasettenne da 75 rende 69 giocando ogni settimana, 75 riposando una gara su due.
- **Ritiro mai certo** (`ritiro`): dal 7% a 33 anni a non più dell'88%, fino alla metà per chi è ancora forte. Prima dai 38 anni era sicuro.
- **Annuncio** alla settimana 20 (`annuncia`, `g.z`), prima del mercato di gennaio, per tutte le squadre. Chi ha annunciato vale il 35% e nessuno lo compra.
- Misure, giocatori reali: dei 114 da 75 in su con almeno 34 anni ne restano in campo 79 dopo il primo anno (erano 60). Età media invariata il primo anno. Gli over 36 dopo sei anni sono circa 640 su 16 mila (erano 300).
- `LOGORIO` della squadra dell'utente da 1 a 0,8: una rosa lasciata a sé cala di circa 2 punti in 5 anni in Serie A.

**Proposte per attaccare e valori a video** (26 dicembre 2026, dall'utente): passando a Offensivo si va solo verso moduli con una punta in più o un difensore in meno, mai con una punta in meno o un difensore in più (`avanza` in `campo.js`, anche in dieci e per le squadre del computer); il cambio di modulo passa davanti a quello uomo per uomo, come già per l'equilibrio. Nella finestra dei cambi il valore è la qualità in quel posto **senza stanchezza**; la freschezza si legge dalla condizione. Le scelte dello staff tengono conto di entrambe.

## Velocità del calcolo (31 dicembre 2026)
Stesso seme = stessa storia, identica a prima: nessun numero del gioco è cambiato e nel salvataggio non c'è nulla di nuovo. Le memorie stanno fuori da `W` e si ricreano da sole all'apertura.
- `noti` in `rosa.js`: per ogni rosa ricorda undici, forza piena e costi; rifà solo chi ha cambiato caratteristiche, ruolo o lato. **Chi aggiunge un campo che pesa sulla scelta dell'undici pieno deve aggiungerlo al confronto in `noti`**, altrimenti la forza resta vecchia.
- `forzaDa(f, neutra)`: 1 = riposati e col morale neutro, 2 = lo stesso ma con il calo dei posti. Non serve più copiare i giocatori.
- Conti annuali ricavati dal codice del giocatore (`casoAnno`, `sposta`, `tempra`) e semi (`World.gen`): impronta calcolata un pezzo per volta, senza comporre il testo.
- Partite lontane (`leggera`), minuti, voti, staff: si aggiornano gli elenchi sul posto. L'ordine delle chiamate al caso e delle somme non va cambiato, altrimenti cambiano le storie.
- Controllo: impronta di tutto `W` settimana per settimana, 2 stagioni, 3 semi, Manager e Allenatore: 618 confronti uguali. Una carriera iniziata con la versione prima si apre e prosegue uguale.

Browser (Chromium), 50 settimane a velocità piena; tra parentesi CPU rallentata 4 volte:

| | 2d0721e (63 leghe) | prima (81 leghe) | adesso (81 leghe) |
|---|---|---|---|
| 50 settimane (24 se rallentata) | 3,1 s (6,7) | 9,2 s (18,8) | 4,5 s (9,3) |
| settimana normale, mediana | 65 ms (317) | 127 ms (579) | 70 ms (318) |
| settimana di tappa | 77 ms (372) | 352 ms (1629) | 160 ms (722) |
| nuova carriera | 2,3 s (12,2) | 2,8 s (12,8) | 2,1 s (8,6) |
| estate | 1,6 s | 2,1 s | 1,5 s |

Limiti: la tappa di crescita (ogni 4 settimane, circa 28.500 giocatori) costa ancora il doppio di 2d0721e. Salvataggio invariato (5,15 MB in estate, 7,48 a metà stagione): per ridurlo va cambiato il formato. Per saltare intere stagioni conviene salvare una volta sola alla fine.
