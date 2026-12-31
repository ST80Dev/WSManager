# Aggiungere un paese — procedura

Scritta aggiungendo Portogallo e Olanda (dicembre 2026). Vale per i circa 12 paesi successivi: **quali e quante serie si concordano prima con l'utente**.
Codice del paese = tre lettere, lo stesso della lista UEFA in `studi/europa/coppe_dati.py` (es. `BEL`). Serie = `BEL_1`, `BEL_2`. `$C` = una cartella di appoggio fuori dal progetto.

## Prima di toccare il codice
1. `node studi/europa/salvataggi_vecchi.js scrivi $C/salv`: salvataggi veri fatti con il gioco di adesso, coppe in corso comprese. Dopo è tardi (serve un `git worktree` della versione precedente).
2. Annotare la dimensione di `index.html` e del salvataggio (`node src/world_test.js`, "peso salvataggio").

## 1. Dati
| Che cosa | Comando | Note |
|---|---|---|
| Storico 2005-2024 | voce in `VOCI` di `studi/europa/scarica_storia.py`, poi `python3 studi/europa/scarica_storia.py $C/cache BEL` | elencare tutti i nomi avuti dalla serie negli anni; il controllo dei totali è automatico |
| Ultime due stagioni | `cd studi/europa && python3 attuali.py $C/cache BEL` | scrive `classifiche.json` |
| Nomi unificati | `PAESI` e `ALIAS_P` in `genera.py`, poi `python3 studi/europa/genera.py` | scrive `src/eur_data.js` e `studi/blasone/storia.json` |
| Livello delle serie | `studi/europa/clubelo_2026-12-21.json`, campo `media` | controllare che l'elenco abbia tutte le squadre della serie, comprese le neopromosse |
| Fattore campo, prime serie | `python3 studi/partita/campo.py cartella_csv` | CSV `2122_B1.csv` da `football-data.co.uk/mmz4281/2122/B1.csv`; aggiungere la sigla in `M` |
| Fattore campo, altre serie | `python3 studi/partita/campo_wiki.py $C/cache BEL` | tabelloni di Wikipedia; sulle prime serie dà lo stesso numero dei CSV |

**Il nome di una squadra che gioca già le coppe non si cambia**: è scritto nei salvataggi. Vale quello di `src/coppe_dati.js` (es. "Vitória Guimarães", non "Vitória de Guimarães").

## 2. Regolamento (stagione 2026-27, da verificare ogni volta)
Promosse, retrocesse, spareggi (chi gioca il ritorno in casa), criteri a pari punti, squadre B, posti europei. Fonte: voce Wikipedia della stagione, sezione della tabella (`result1=…`, `class_rules`) e degli spareggi della stagione precedente.
- Pari punti: scontri diretti prima della differenza reti = regola `"ITA"`; differenza reti = `"ENG"`.
- In `src/world.js`: `PIRAMIDI`, `REGOLE` (campi spiegati nel commento), `RISERVE`, `SCOMPARSE`.
- I formati che non ci sono ancora (gironi di titolo e salvezza, punti dimezzati: Belgio, Austria, Svizzera, Scozia, Danimarca, Grecia…) si scelgono con `formula` in `leagues.js` (`docs/PROGETTO.md` §4). `calibrate.js` tara quelle con fase finale divisa su andata e ritorno.

## 3. File da toccare
- `src/ratings.js`: `LEAGUES`, `TRANSITIONS`, `ELO`.
- `src/leagues.js`: `META` (nome, regola, mu, fattore campo, zone, prima retrocessa, spareggio), `SIG`, `SRCLBL`. Le zone europee seguono `posti()` di `coppe.js`.
- `src/blasone.js`: `SOTTO` (stima) e, se serve, `AGGIUNTE`.
- `src/coppe.js`: `SIM` e `ALLUNGO` (`node studi/europa/allungo.js 4`; POR, NED, TUR e BEL ritoccati a mano). `studi/europa/coppe_dati.py`: `SIM`; togliere da `AGG` i club che ora sono simulati.
- `src/nazionali.js`: la coppa nazionale del paese (ultima sezione di `docs/COPPE_NAZIONALI.md`).
- `src/build.js`: `FL`; bandiera in `src/flags/` da flag-icons (4x3).
- `src/page.html`: solo `ORDER`. Il conto di leghe e squadre e la tabella delle qualificate sono automatici.
- `src/colori.js`: due lettere per squadra, anche per quelle fuori dalle serie. `studi/stemmi/voci.json`: voce Wikipedia di ognuna; per le squadre B quella della prima squadra.
- Non toccare `carriera.js`, `rosa.js`, `nomi.js`: segnalare il paese alla sessione delle rose (servono `QUOTE` e nomi).

## 4. Ordine dei comandi
```
node src/ratings.js                      # prima: tutto il resto legge le leghe da ratings.json
SOLO=BEL node src/calibrate.js           # ripetere con ratings.js finché "molt" è circa 1 (3-4 giri)
node src/ratings.js && node src/blasone.js
python3 studi/europa/club_fuori.py BEL   # club sciolti -> SCOMPARSE in world.js
python3 studi/europa/coppe_dati.py       # i club esteri diventano simulati; si ferma se un nome è doppio o manca
python3 studi/stemmi/cerca.py && python3 studi/stemmi/scarica.py
node src/build.js
```

## 5. Controlli finali
- Di norma basta `node src/rapida_test.js`; solo per un paese nuovo e se l'utente è d'accordo: `bash studi/europa/prove.sh $C/prove BEL`: tutte le prove in parallelo, più `check.js` e `decenni.js` del paese (circa 2 minuti senza rose; con le rose `carriera_test` ne chiede parecchi).
- `node studi/europa/salvataggi_vecchi.js prova $C/salv`: ogni salvataggio si apre, riceve il paese, tiene le coppe in corso e va avanti due stagioni.
- `node studi/europa/pagina.js $C/img Belgio --salvataggio $C/salv/salv_3_22.json`: computer e telefono. Guardare le immagini, non solo l'esito.
- `ratings.json` e `blasone.json` dei paesi già presenti devono restare identici.
- `check.js`: il rango simulato deve stare un po' sopra quello reale tra una stagione e l'altra. `decenni.js`: confrontare con le 20 stagioni vere. Se negli anni la dispersione dei punti supera quella vera, aggiungere la prima serie alla lista `freno` di `leagues.js` e scegliere la scossa con `dominio.js Paese 80 2.4`. Per titoli e campioni usare `node studi/europa/dominio.js Paese`, 120 storie o più: con 12 il rumore inganna.
- Aggiornare `docs/PROGETTO.md` (§2, §4, §6) e riportare dimensione di pagina e salvataggio.

## Trappole incontrate
- **Ordine**: `coppe_dati.py` e `cerca.py` leggono le leghe da `ratings.json`. Lanciati prima di `ratings.js` falliscono con un errore che non c'entra.
- **Wikipedia**: classifiche in quattro formati (modulo, modello vecchio, tabella a mano, modello a parte "2012–13 Primeira Liga table"); refusi di un gol; squadre fallite a metà stagione (Haarlem 2010, Veendam e AGOVV 2013); 2019-20 interrotto. `scarica_storia.py` li gestisce. Oltre un certo numero di richieste risponde 429: aspettare.
- **Stessa squadra, nomi diversi** negli anni (AFS/AVS, Omniworld/Almere City) e **squadre diverse con lo stesso nome** (Belenenses e la B-SAD, separate dal 2018).
- **Mezza stagione anomala**: in Eredivisie 2026-27 si segnano 3,64 gol contro 3,11 in sei anni. Da qui in poi la media gol è su quattro stagioni a peso uguale.
- **Formati validi un solo anno**: non copiare gli spareggi della stagione prima senza un riscontro sulla stagione giusta.
- **Serie chiuse** (Eerste Divisie, nessuna retrocessione): se scende una prima squadra la sua squadra B deve uscire lo stesso. Tre retrocesse insieme rompevano il calcolo; ora c'è una prova in `world_test.js`.
- **football-data.co.uk** risponde con un reindirizzamento: `curl -L`.
- **Rete**: `knvb.nl`, `vi.nl` e `commons.wikimedia.org` non sono raggiungibili dalla sessione cloud.

- **Salvataggi con le rose**: le squadre del paese nuovo devono ricevere la rosa all'apertura (`Carriera.aggiorna`, usata dalla pagina, non `World.aggiorna`). Provare sempre salvataggi fatti con la versione **pubblicata**, con una carriera e una partita a metà: `salvataggi_vecchi.js scrivi` li crea. La prima volta la prova usava salvataggi senza rose e non vedeva che il gioco si bloccava.
- **Rose**: finché in `rosa.js` manca la voce `QUOTE` del paese le squadre ricevono giocatori italiani e `rosa_test.js` fallisce apposta. Il paese non va pubblicato prima.
- **Una prova che fallisce dopo aver aggiunto un paese** può essere fragile da prima: i sorteggi cambiano e con loro la partita di prova. Riprovarla su main con altri semi prima di cercare il difetto nei dati nuovi (successo con `supplementari_test.js`, poi corretta).

## Sudamerica e serie inferiori (Brasile, Galles, Irlanda del Nord, Norvegia): scelte, stime, semplificazioni
- **Livelli ClubElo** (30 dicembre 2026): Bolivia 1465 e Uruguay 1547 (tutte le squadre), Cile e Paraguay dalle prime 7 e 8 (`ELO_CIMA`). Interni: 47, 56, 60, 58.
- **Brasile C e D più deboli del vero, per scelta dell'utente** (31 dicembre 2026: la D deve essere una gavetta come le nazioni piccolissime europee e i regionali australiani): 1370 e 1050, cioè 38 e 6 interni. I dati direbbero altro: Copa do Brasil 2023-2026, 360 gare, C 14 e D 32 punti sotto la A (qui 35 e 67); ClubElo segue due club di C, circa 1555. Overall: C 58-68, D 36-56.
- **Divari misurati** (`DIVARI` in `ratings.js`): Norvegia 1ª-2ª 16 e 2ª-3ª 13,5; Irlanda del Nord 18; Galles 18,5. Misurati con `gapPair` sulle squadre che hanno cambiato serie nel 2023-2026 e poi fissati: ricalcolati a ogni giro crescono con le ampiezze.
- **Série D**: 96 squadre in 16 gironi nella realtà. Qui le otto dei quarti 2026, Portuguesa e América de Natal, più dieci squadre vere dal centro al fondo delle 96 (le ultime tre: Guarany de Bagé, Laguna, Humaitá), con i risultati di gironi ed eliminazione diretta; dispersione dei punti fissata a 19. 38 giornate, come la C (vere: 19 più la fase finale).
- **Formule**: `poule` per Bolivia, Cile, Uruguay (vere 30, 30, 37), `tregiri` per il Paraguay (vere 44). Niente Apertura e Clausura: classifica annuale. Retrocessioni: Bolivia 1 e spareggio, Cile 2, Uruguay 3, Paraguay 2.
- **Galles B 2026-27**: classifica non trovata. Partecipanti veri (Wikipedia), risultati 2025-26; per otto squadre appena arrivate poche partite **stimate**. Dispersione dei punti fissata a 12,5.
- **Terza norvegese**: i gironi cambiano ogni anno; nel gioco le retrocesse vanno in quello con più posto. Fuori le squadre B.
- **Blasone** (`SCALA` in `blasone.js`): dove le serie basse sono note solo da pochi anni, chi manca vale poco meno della serie più bassa nota quell'anno, mai più della più alta in cui si è visto; le decadute non superano di 12 punti il livello della loro serie.
- **Coppe**: posti in Libertadores e Sudamericana come prima, ora dalla classifica. Coppa nordirlandese a 32. Al quarto turno della Copa do Brasil entrano club della Série C.
- **Carriere già iniziate**: `aggiornaPaesi` in `world.js` aggiunge le serie nuove a un paese che c'era già, senza doppioni.
- Storico: mancano Bolivia 2012-2017, Cile 2005-2009 e 2013-2017, Uruguay prima del 2017 (salvo poco), Paraguay 2005, 2007, 2008. Colori, `SOTTO`, forma e scossa stimati.

## Singapore: scelte, stime, semplificazioni
- **Livello stimato** (ClubElo non copre nessun club): 1040 di media per le cinque più deboli. Media di lega 11.
- **Tre forti abbassate** (`SMORZA`: resta il 40% della distanza dalla media, per forza e blasone): Lion City Sailors, Tampines Rovers, FC Jurong. La tara (`calibrate.js`) lavora sui risultati veri, senza questa correzione. Con il **freno** (`freno:1`) i divari non si riaprono.
- **Formula** `cinque` (35 giornate; vere 21 o più). Nessuna retrocessione, come nella realtà. Fattore campo 1,02: si gioca quasi sempre in stadi condivisi (nei dati 0,97).
- **FC Jurong** è l'ex Albirex Niigata (S); i Lion City Sailors l'ex Home United. Fuori dal gioco le squadre straniere del passato (DPMM, Étoile, Harimau Muda...).
- Un posto nella Champions League Two asiatica, tolto alla Cina. Coppa da 16: le otto, quattro club inattivi e quattro della serie inferiore. Nomi dei giocatori creati a mano; colori, `SOTTO`, forma e scossa stimati. Manca il 2009.

## Giappone e Australia: scelte, stime, semplificazioni
- **Livello**: J1 e A-League medie ClubElo (1589 e 1426). J2 da tre club soli (le retrocesse): 40. Campionati regionali australiani **stimati**, senza fonte: 6 e 10, con le migliori a 21-26. Fattore campo e gol dai risultati di Wikipedia (due stagioni).
- **Formule**: J1 e J2 vere (38 giornate; J2: due promosse, spareggi dal 3º al 6º posto, tre retrocesse). A-League `tregiri` invece di 26 giornate; niente finali: vince la prima. NPL `poule` e `seiotto` invece di 30 e 26 giornate.
- **Campionati affiancati** (`pari` in `world.js`): finale regionale in gara unica, poi andata e ritorno con l'ultima di A-League; a parità resta su la A-League. La retrocessa va nel campionato lasciato libero, anche se è di un altro Stato (semplificazione). Auckland e Wellington non retrocedono (`FERME`). Le squadre B (`RISERVE`) non salgono. Dal basso ogni Stato riceve i suoi club (`VICTORIA`). Nelle prove la sfidante sale circa due volte su cinque, compresi i ritorni di chi era appena sceso.
- **Blasone**: di J2 e NPL mancano stagioni intere: un club conta solo negli anni in cui la sua serie è nota e, in Australia, da quando compare.
- **Coppe**: Coppa dell'Imperatore e Australia Cup con 32 squadre (prima serie e le più forti delle altre). I posti nelle due coppe asiatiche restano quelli di prima, ora dalla classifica.
- Colori, `SOTTO`, forma e scossa stimati. Mancano J2 2020 e 2021, NPL NSW prima del 2023 (salvo il 2010) e parecchie stagioni di Victoria.

## Cipro e Ucraina: scelte, stime, semplificazioni
- **Livello** (`ELO_CIMA`): media ClubElo delle prime otto. Medie di lega: 40 e 42. Fattore campo e gol dalle partite di Wikipedia delle ultime due stagioni (in Ucraina si gioca spesso in campo neutro: 1,11).
- **Formule**: Cipro `seiotto` (vera: 26, poi gruppi da 6 e 8), tre retrocesse. Ucraina `poule` (vera: 30 giornate), due retrocesse e la 14ª allo spareggio (vera: anche la 13ª).
- **Nomi**: il Kharkiv è l'ex Metalist 1925; il FC Kharkiv del 2005-2009 e il vecchio Metalist sono altri club. I club ucraini sciolti (Dnipro, Mariupol, Desna...) sono fuori dal gioco. Manca l'Ucraina 2021-22, interrotta.
- **Freno** non necessario. Titoli della prima in 20 anni, gioco/vero: Cipro 13/10, Ucraina 14/14. Colori, `SOTTO`, forma e scossa stimati.

## Slovacchia, Bulgaria, Romania, Ungheria: scelte, stime, semplificazioni
- **Livello** (`ELO_CIMA`): media ClubElo delle prime otto di ogni paese. Medie di lega: 37, 37, 45, 48. Fattore campo e gol dalle partite di Wikipedia delle ultime due stagioni; Romania 1,4 (calcolato 1,43).
- **Formule**: Slovacchia e Ungheria `tregiri` (vere: 22+10 e 33), Bulgaria `seiotto`, Romania `poule` (vera: 30, poi gruppi da 6 e 10). Le forze usano la stagione regolare.
- **Retrocessioni**: Slovacchia e Ungheria ultima giù e penultima allo spareggio; Romania due giù e la 14ª allo spareggio (vera: anche la 13ª); Bulgaria ultima giù e 13ª allo spareggio, **stimato**.
- **Club con più eredi**: FCSB comprende la Steaua fino al 2016; Farul comprende il Viitorul; il FCU 1948 Craiova è separato dall'Universitatea e fuori dal gioco. Mancano Bulgaria 2006 e 2015.
- **Freno** non necessario: divari quasi fermi in 12 anni. Titoli della prima in 20 anni, gioco/vero: Slovacchia 13/11, Bulgaria 12/13, Romania 10/7, Ungheria 11/8. Colori, `SOTTO`, forma e scossa stimati.

## Bosnia, Islanda, Finlandia, Slovenia: scelte, stime, semplificazioni
- **Livello** (`ELO_CIMA`): media ClubElo delle prime (5 in Bosnia e Finlandia, 4 in Islanda, 8 in Slovenia). Medie di lega: 27, 33, 35, 39. Fattore campo e gol dalle partite di Wikipedia delle ultime due stagioni.
- **Islanda e Finlandia**: anno solare, 12 squadre; nella realtà 22 giornate più 5 o 10, qui `tregiri` (33+5) per arrivare a 38. Le forze usano le prime 22 giornate. Finlandia: ultima retrocessa, penultima allo spareggio; Islanda: due retrocesse.
- **Slovenia**: il Domžale, sciolto durante il 2025-26, è fuori dal gioco. Manca l'Islanda 2014.
- **Freno** non necessario: in 12 anni i divari restano quasi fermi. In Bosnia e Islanda la prima vince un po' più del vero (circa 12 titoli su 20 contro 8, e 9 contro 7). Colori, `SOTTO`, forma e scossa stimati.

## Kosovo, Macedonia del Nord, Irlanda, Albania: scelte, stime, semplificazioni
- Tutte a dieci squadre e 36 giornate, come nella realtà (la Macedonia dal 2026-27; prima dodici). Livello con `ELO_CIMA` (3-5 club ciascuna). Fattore campo dai tabelloni di Wikipedia, con pochi dati in Irlanda (90 partite) e Albania (100), ritoccati verso la media; Macedonia **stimato** 1,25.
- Retrocesse 2 (Irlanda 1 e lo spareggio): in parte scelta di gioco. In Albania manca la fase finale a quattro, e c'è un freno parziale (`freno:1.8`): parte molto equilibrata (2,6) e in 12 anni saliva a 7,4.

## Montenegro, Lussemburgo, Moldavia: scelte, stime, semplificazioni
- Livello con `ELO_CIMA`: Montenegro 18, Lussemburgo 16, Moldavia 20. Fattore campo dai tabelloni di Wikipedia, tranne il Montenegro (**stimato** 1,20).
- **Moldavia**: otto squadre, formula nuova `cinque` (tutte contro tutte cinque volte, 35 giornate). Nella realtà 21 giornate e poi una seconda fase: gli storici usano la prima.
- **Lussemburgo**: Swift Hesperange conta i punti fatti sul campo, senza la penalizzazione di 12.
- Bandiere di Montenegro e Moldavia ridisegnate semplici.
- `scarica_storia.py` ora legge anche le classifiche che Wikipedia calcola dai risultati, le stagioni con una gara in meno e, per i campionati piccoli, quelle da 14 giornate.

## Galles, Malta, Irlanda del Nord, Fær Øer: scelte, stime, semplificazioni
- Livello con `ELO_CIMA` (4-6 club ciascuno): Malta 18, Irlanda del Nord 15, Fær Øer 11, Galles 3. Fattore campo dai tabelloni di Wikipedia; Malta 1,00 perché si gioca in pochi stadi comuni. Freno non necessario.
- Il Galles ha 16 squadre dal 2026-27: gli storici sono a 12. Malta: due mini campionati veri, qui uno solo con la tabella annuale. Retrocesse: 2, 2, 1 più spareggio, 2 (in parte scelte di gioco).
- Coppa del Galles da 32 squadre, le altre da 16. Bandiere di Malta e Irlanda del Nord ridisegnate semplici. Sulla mappa il Galles ha solo la bandiera: il contorno è unito all'Inghilterra.

## Lituania e Lettonia: scelte, stime, semplificazioni
- Formula vera: dieci squadre, 36 giornate. Livello con `ELO_CIMA`, cinque club ciascuna: Lituania 25, Lettonia 23. Fattore campo dai tabelloni di Wikipedia (180 e 146 partite). Freno non necessario. Colori, forma e scossa stimati.
- **Lituania**: il Riteriai si è ritirato prima del 2026; resta con i numeri del 2025 per avere dieci squadre.
- `scarica_storia.py`: per i campionati piccoli accetta anche classifiche da otto squadre.

## Estonia, Andorra, Gibilterra: scelte, stime, semplificazioni
- **Livello** (`ELO_CIMA` in `ratings.js`): ClubElo copre solo le prime, quindi il livello della lega è quello che dà a quelle squadre la loro media. Estonia quattro club, Andorra due (il sito scrive "Santa Coloma": intesa la FC). Gibilterra **stimata** (1180 per le prime tre). Medie: Estonia 13, Andorra 15, Gibilterra -16, San Marino -26. Andorra davanti all'Estonia è coerente con il coefficiente UEFA.
- **Andorra**: classifica 2025-26, la nuova non è ancora su Wikipedia. Il Pas de la Casa, espulso quell'anno, resta con i numeri del 2024-25 per avere dieci squadre.
- **Gibilterra**: le undici del 2026-27 più il Manchester 62, sciolto nel 2026, per avere un numero pari. Nessuna retrocessione.
- Coppe nazionali: tabellone da 16 (`gen:16`). Fattore campo stimato in Andorra e Gibilterra, quello estone da 181 partite. Freno non necessario. Colori, forma e scossa stimati.

## Svizzera e Svezia: scelte, stime, semplificazioni
- Svizzera: 12ª retrocessa, 11ª allo spareggio. Svezia: due retrocesse, 14ª allo spareggio. Livelli ClubElo; fattore campo da football-data.co.uk; `SOTTO`, colori, forma e scossa stimati. Manca la Svizzera 2011-12.
- **Freno parziale in Svizzera** (`freno:1.4`): senza, la dispersione delle forze quasi raddoppiava (4,3 -> 8,2); pieno, i titoli erano troppo divisi rispetto alla storia vera. In Svezia non serve.
- **Vaduz** gioca nel campionato svizzero: nelle coppe europee il Liechtenstein è rappresentato dal Balzers, con forza stimata. Semplificazione.

## Rep. Ceca, Grecia, Austria, Scozia, Danimarca, Croazia, Serbia, Argentina, Stati Uniti: scelte, stime, semplificazioni
- **Livelli** ClubElo del 21 dicembre 2026. Stimati: Austria Lustenau (1400) e Rudeš (1350), assenti dal sito.
- **Fattore campo**: football-data.co.uk (Grecia, Scozia, Danimarca, Austria, Argentina, Stati Uniti) e tabelloni di Wikipedia (Rep. Ceca, Serbia); Croazia **stimato** 1,25. Colori a memoria, `SOTTO`, forma e scossa stimati.
- **Storico**: stagione regolare. Mancano Argentina 2005-06, 2010-2014 e 2020, MLS 2020, Grecia 2014, Croazia 2011, Serbia 2005. MLS 2025 e 2026 ricostruite dal CSV di football-data.co.uk (prime 510 gare: la stagione regolare). Argentina: tabella annuale.
- **Freno** in Argentina e MLS (`leagues.js`): partono molto equilibrate (dispersione delle forze 3,5 e 5,2) e in 12 anni salivano a 7,8 e 10,1. Con il freno restano ferme e la dispersione dei punti è quella vera. Le altre sette non crescono in modo importante (Austria da 7,1 a 9,1, lasciata così). I giocatori da 80 in su in Argentina passano comunque da 15 a circa 26 in nove anni (senza freno 37): tante squadre stanno appena sotto quella soglia.
- **Bandiere** di Croazia e Serbia ridisegnate semplici: le originali pesavano 41 e 184 KB.

## Turchia, Belgio, Polonia, Norvegia, Arabia Saudita: scelte, stime, semplificazioni
- **Una sola serie**: ClubElo copre poche squadre delle seconde serie.
- **Stimato**: livello di chi entra da fuori (`SOTTO` 10-12), colori (a memoria), forma stagionale 4 e scossa 3,4 ovunque. Freno non necessario tranne, forse, in Polonia (dispersione dei punti 13,5; vera 10,9, ma quasi sempre con 30 giornate invece di 34).
- **Belgio**: dal 2026-27 niente playoff. Lo storico usa la stagione regolare; il 2005-06 manca (la classifica di Wikipedia non quadra).
- **Turchia**: media ClubElo rifatta con il Çorum (1.616), che il sito elencava nella serie sotto.
- **Norvegia**: anno solare, allineata alle altre come il Brasile; 2026 completo. I file `NOR1_2026` sono la stagione 2026.
- **Arabia Saudita**: fuori dall'UEFA, quindi niente coppe internazionali, come il Brasile. Gli storici 2005-2010 hanno 12 squadre e 22 giornate.
- **Dispersione dei punti**: se il numero di giornate cambia, `calibrate.js` la riporta a quello di oggi.
- **football-data.co.uk**: Polonia, Norvegia e altri paesi "extra" stanno in un file solo (`/new/POL.csv`); `campo.py` li legge.

## Portogallo e Olanda: scelte, stime, semplificazioni
- **Stimato**: livello di chi viene da fuori (`SOTTO` 9 punti sotto la seconda serie), forza di Jong Sparta e Jong Almere City, forma stagionale (4 nelle prime serie, 5 nelle seconde), colori (a memoria).
- **Nacompetitie olandese**: tabellone del 2025-26 (terza e quarta saltano il primo turno, la 16ª di Eredivisie gioca solo la finale). Per il 2026-27 lo conferma una fonte sola (Ziggo); il regolamento KNVB non è stato letto. Al posto delle quattro vincitrici di periodo entrano le classificate dalla terza all'ottava, senza le Jong.
- **Eerste Divisie senza retrocessioni**: vero per le prime squadre. Lo scambio possibile tra l'ultima Jong e una Jong della Tweede Divisie non è simulato.
- **Playoff per la Conference League**: le quattro squadre dall'ultimo posto europeo in giù (5ª-8ª, senza coppa nazionale), gara secca in casa della meglio piazzata.
- **Posti europei**: lista d'accesso 2026-27 con i due paesi scambiati, come dal 2027-28 nella realtà (deciso dall'utente). Portogallo: due posti diretti in Champions, uno ai preliminari, due in Europa League, uno in Conference. Olanda: uno, uno, due e il playoff.
- **Nazionalità**: due righe `QUOTE` in `rosa.js` con i valori calcolati dal ramo delle rose; si tolgono quando quel ramo arriva, perché ricava i paesi da solo.
- **Eredivisie**: freno sui divari e scossa 2,4 (`docs/PROGETTO.md` §4).
- **Salvataggi vecchi**: i due paesi entrano con le forze iniziali, non con quelle che i loro club avevano raggiunto come esteri; il ranking europeo resta.
