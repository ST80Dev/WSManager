# WSManager — documento di progetto

Stato, decisioni, tabella di marcia e idee di gioco. Aggiornato al 22 dicembre 2026.
Leggere prima di ogni modifica strutturale. Le regole tecniche brevi sono in `CLAUDE.md`, la pipeline in `src/LEGGIMI.md`.

---

## 1. Visione

Un simulatore di calcio con squadre reali, giocabile nel browser (vanilla JS, GitHub Pages).

- **Fase 1 – spettatore** (in corso): campionati simulati in modo realistico, stagioni che si susseguono, coppe europee.
- **Fase 2 – giocatore**: l'utente guida una squadra, con poche scelte che contano molto, sul modello di Championship Manager 93/94. Niente Football Manager complicato e niente IA avversaria sofisticata.

Principio guida: il realismo viene dalla **taratura sui dati veri**; la giocabilità viene dal **design dell'esperienza**, non da un motore complicato.

---

## 2. Stato attuale

### Leghe (81, 1.268 squadre)

| Lega | Squadre | Livello ClubElo (13/10/2026) | Media indice |
|---|---|---|---|
| Premier League | 20 | 1.838 | 87 |
| Serie A | 20 | 1.739 | 82 |
| La Liga | 20 | 1.766 | 83 |
| Bundesliga | 18 | 1.751 | 83 |
| Ligue 1 | 18 | 1.715 | 81 |
| Segunda División | 22 | 1.618 | 76 |
| 2. Bundesliga | 18 | 1.594 | 75 |
| Ligue 2 | 18 | 1.541 | 72 |
| 3. Liga | 20 | 1.471 | 69 |
| Primeira Liga | 18 | 1.597 | 75 |
| Eredivisie | 18 | 1.562 | 73 |
| Liga Portugal 2 | 18 | 1.423 | 66 |
| Eerste Divisie | 20 | 1.318 | 61 |
| Süper Lig | 18 | 1.616 | 76 |
| Pro League belga | 18 | 1.606 | 75 |
| Ekstraklasa | 18 | 1.540 | 72 |
| Eliteserien | 16 | 1.521 | 71 |
| Saudi Pro League | 18 | 1.474 | 69 |
| Brasileirão Série A | 20 | 1.718 | 81 |
| Brasile Série B | 20 | 1.611 | 76 |
| Championship | 24 | 1.606 | 76 |
| Serie B | 20 | 1.542 | 72 |
| Serie C (girone unico) | 20 | 1.416 (21/12) | 66 |
| League One | 24 | 1.493 | 70 |
| League Two | 24 | 1.388 | 65 |
| San Marino | 16 | Virtus 1.136, La Fiorita 1.102, Tre Fiori 966 | 31 |

Classifiche aggiornate al **21 dicembre 2026** (Wikipedia in inglese): 16 giornate in Serie A e Premier, 17-22 nelle altre serie italiane e inglesi, stagione 2026 completa in Brasile. San Marino usa ancora il 2025-26 (la stagione 2026-27 non ha una pagina su Wikipedia). I livelli ClubElo sono del 13 ottobre 2026 per Italia, Inghilterra e Brasile (il 21 dicembre differivano al massimo di 11 punti) e del 21 dicembre per Spagna, Germania, Francia, Portogallo e Olanda.

### Pagina
- In alto: nazione (con bandiera, flag-icons MIT, incorporate) → serie.
- **Rosa** (22 dicembre 2026, chiesto dall'utente): una sola tabella larga quanto la pagina, con dati di base e statistiche della stagione; ogni colonna si ordina, un tocco sul giocatore apre la scheda. La condizione si vede solo in Formazione.
- **Formazione** (rifatta il 22 dicembre 2026, chiesto dall'utente): campo stretto e alto a sinistra, con le tessere dello stesso reparto sfalsate, a destra tutti i giocatori, prima i titolari e poi le riserve, con condizione, valore, presenze, voto medio, gol e assist. Si cambia toccando due giocatori, sul campo o nell'elenco, in qualunque ordine. Le tabelle con più di 12 righe tengono ferma l'intestazione (`intestazioni` in `page.html`).
- Vista **Campionati** (in carriera senza comandi): classifica, risultati per giornata (con la settimana), comandi (giornata, +5, fino alla fine, stagione successiva), spareggi e promozioni a fine anno, sezioni chiuse "Albo d'oro e movimenti", "Partita salvata" e "Overall delle squadre".
- **Scelta della nazione** (chiesta dall'utente il 23 dicembre 2026): in Campionati e nelle coppe nazionali due elenchi collegati, continente e nazione (`dueElenchi`), di partenza sul paese in cui si allena. Per scegliere la squadra c'è un planisfero con al centro lo zoom su Europa e Arabia Saudita (sul telefono in alto a destra) e le bandiere da toccare (`planisfero`, contorni in `src/mappa.js`, generato da `studi/mappa/genera.js` con dati Natural Earth), più gli stessi due elenchi. Un paese nuovo va aggiunto lì (nome e posto della bandiera) e, se non è europeo, in `CONTINENTI`. La carta non si deforma (una prova di ingrandire i Balcani è stata scartata dall'utente): dove i paesi sono fitti si spostano le bandiere, con i posti già tenuti per i prossimi (`B` in `studi/mappa/genera.js`).
- **Squadre vicine e lontane** (23 dicembre 2026, chiesto dall'utente): il dettaglio uomo per uomo (undici, cambi, stanchezza, cartellini, infortuni, morale) si calcola solo per il campionato dell'utente e per le avversarie delle sue coppe. Per tutte le altre il risultato resta quello del motore e le statistiche si ricavano con un conto rapido. Nessun giocatore viene eliminato. Dettagli in `docs/ROSE.md`, § 6 quinquies.
- **Testi essenziali** (26 dicembre 2026, chiesto dall'utente, che è il solo a giocare): nelle schermate solo dati, avvisi, motivi per cui un pulsante è bloccato e conseguenze che non si annullano. Niente spiegazioni delle regole né istruzioni d'uso, anche nelle schermate nuove: le regole stanno nei documenti.
- **Effetti delle scelte segreti** (25 dicembre 2026, chiesto dall'utente): sostituzioni, atteggiamento, modulo e linee dello staff hanno un lato buono e uno cattivo, con esito incerto. Numeri e regole solo in `docs/STAFF.md`: non dirli all'utente, non metterli nelle schermate né nei commit.
- **Tre livelli di gioco** (31 dicembre 2026, chiesto dall'utente): Tifoso, Allenatore, Manager, presentati insieme nella Home. I vecchi «Campionati» senza squadra sono ora «Nessun club: guardo solo il mondo» dentro Tifoso (`apriCampi`): una storia a sé, in uno dei tre posti, dove si fa avanzare il gioco da Mondo, Campionati e Coppe. Le storie già salvate senza club si aprono come prima.
- **Curva dei valori dei giocatori** (22 dicembre 2026, voluta dall'utente): nel gioco con giocatori inventati i valori vanno da circa 8 (San Marino) a 97 (stelle), con rari fuori categoria nelle serie minori. Forze, gol e classifiche invariati. È la base per i valori di mercato (`docs/MERCATO.md`, ramo `claude/valori-mercato`). Dettagli in `docs/ROSE.md` §3.
- **Valori di mercato** (23 dicembre 2026): prezzo in euro di ogni giocatore, rivalutato ogni 4 settimane con la forma recente. Le squadre del computer si scambiano giocatori veri ogni estate e la loro forza segue anche i risultati; la forza della squadra dell'utente viene dalla rosa. Scheda Mercato: ricerca tutto l'anno, giocatori fissati, acquisti e cessioni nelle due finestre, trasferimenti. Tutto in `docs/MERCATO.md`.
- **MoM e classifiche dei giocatori** (22 dicembre 2026, chiesto dall'utente): migliore in campo a ogni partita, contato per ogni giocatore; marcatori, assist, media voto, MoM e portieri di ogni campionato sotto la classifica. Dettagli e uso previsto nel mercato in `docs/ROSE.md`.
- Un seed per tutta la storia: stesso seed = stessi calendari, risultati e stagioni, anche dopo aver ricaricato un salvataggio.

### Indice 0-100
- Scala interna logaritmica: `gol attesi = mu × exp((attacco − difesa avversaria)/40)`.
- Indice mostrato = trasformazione lineare con `IDX_LO = −88.2`, `IDX_HI = 110`: l'ultima di San Marino (Murata) ≈ 15, la squadra più forte al mondo ≈ 100. 10 punti di indice ≈ gol attesi ×1,64.
- **Overall** = 40% forza dai gol (media di attacco e difesa) + 60% Qualità. Nella carriera resta fermo per tutta la stagione: il prepartita mostra anche il **valore medio dell'undici di oggi** delle due squadre (22 dicembre 2026, chiesto dall'utente), su una scala più stretta (`COMP` in `rosa.js`): si confronta tra le due squadre, non con l'Overall. Il fattore campo non è più scritto nel prepartita.
- Ricordare: se cambiano i livelli o la squadra più debole, `IDX_LO` in `page.html` va ricalcolato perché Murata resti ≈ 15.

---

## 3. Come sono calcolate le forze (`src/ratings.js`)

Forza assoluta = **livello della lega** + **scarto della squadra** nella lega.

**Scarto della squadra**
- Attacco e difesa da gol fatti/subiti (log rispetto alla media della lega, con una partita fittizia di smussamento).
- **Qualità** = forza ricavata dai punti a partita (regressione punti→forza dentro ogni lega). Nel motore conta lo scarto Qualità − forza dai gol ("punti oltre i gol").
- Pesi per partita: stagione in corso 1; precedente 0,5; due e tre anni prima 0,25 e 0,125 (solo Italia e Inghilterra); 10 partite fittizie "nella media" (N0).
- **Promosse e retrocesse**: la stagione precedente pesa 0,15 per partita (in altra serie non predice quasi nulla); il punto di partenza è la promossa/retrocessa *tipica* misurata su ogni confine (es. le retrocesse dalla Premier finiscono quasi sempre in alto in Championship).
- Neopromosse dalla serie non simulata (es. dalla Serie C, che ha forze da ClubElo e non storico delle classifiche): punto di partenza −0,15 (per lato) sotto la media.
- Compressione morbida degli outlier: `tanh` con soglia = 1,7 × dispersione degli scarti della propria lega (evita Inter campione all'80%+).

**Livello della lega**
- Ancorato alle medie **ClubElo** (scala Elo classica: 100 Elo ≈ 10 punti interni ≈ 0,25 log per lato). Serie A come riferimento.
- San Marino: livello fissato perché la media delle 3 squadre coperte da ClubElo coincida con il loro Elo medio.
- Il divario misurato da promosse/retrocesse (`gapPair`) resta nel codice: serve per i punti di partenza tipici, non più per i livelli.

**Taratura (`src/calibrate.js`)**
- Ampiezza `k` di ogni lega: la dispersione dei punti in classifica simulata = dispersione reale tipica (Serie A 18,5; Serie B 13,1; Premier 18,2; Championship 15,9; League One 17,3; League Two 14,0; Brasileirão 13,7; Série B 12,4 (media 2023-2026); San Marino dalla stagione 2025-26).
- `mu` di ogni lega: media gol a partita reale (Serie A 2,74; Serie B 2,62; Brasileirão 2,62; Série B 2,30; Premier 2,85; San Marino 2,82; …). Italia e Brasile: media pesata tra stagione in corso (peso 1) e scorsa (0,5); Inghilterra: media di più stagioni complete.
- Ripetere `ratings.js` → `calibrate.js` finché i moltiplicatori convergono a ~1.

---

## 4. Motore partita (`src/engine.js`)

- Partita simulata **gol per gol** sui 90': ritmi di gol delle due squadre, punteggio che si aggiorna.
- Correzione **Dixon-Coles** sui punteggi bassi (`RHO = −0,08`).
- **Chi è sotto di 1-2 gol spinge** (`TRAIL = 1,2`): sistema "entrambe segnano" e 0-0.
- **Gol più regolari di un Poisson puro** (attese Gamma, `WAITK = 1,3`).
- **Chi è avanti di oltre 2 gol rallenta** (`EASE = 0,72`), meno quando i gol attesi sono altissimi (contro dilettanti si continua a segnare).
- **Saturazione morbida** dei gol attesi (`SAT = 18`), nessun tetto fisso: Inter–Murata ≈ 15-0 (90% tra 9 e 22).
- **Fattore casuale della partita** (lognormale, `NOISE = 0,15`).
- **Forma stagionale** per squadra (deviazione per lega: 4 di base; Premier e League One 5; Serie B 6).
- **Qualità**: nelle partite pari o con un gol di scarto, la squadra con più "punti oltre i gol" ha una probabilità in più di segnare il gol decisivo (`BETA = 1,15`, tarato perché aggiunga i punti attribuiti dai dati).
- Fattore campo per lega (forte in Brasile, quasi nullo a San Marino). Verificato su circa 26.000 partite vere 2021-2026 (`studi/partita/campo.py`): rapporto gol casa/fuori 1,15-1,35 secondo la lega; Championship, League One e Two corretti a 1,26, 1,22 e 1,21.
- **Calendario**: alternanza casa/fuori con il metodo del cerchio, circa 2,7 ripetizioni a squadra in una stagione, mai più di tre di fila (nei campionati veri da 2 a 13 ripetizioni, serie massime da 2 a 5). Fino a dicembre 2026 un errore dava anche un girone intero in casa. Le stagioni già cominciate tengono il calendario vecchio.
- Classifiche: Italia/San Marino punti → classifica avulsa → differenza reti → gol fatti; Inghilterra punti → differenza reti → gol fatti; Brasile punti → vittorie → differenza reti → gol fatti.

### Mondo di gioco (`src/world.js`)
- Stato in un oggetto JSON, senza accesso alla pagina; ogni casualità nasce da (seed, anno, lega, giornata).
- Annata di **50 settimane** (calendario rifatto il 22 dicembre 2026, chiesto dall'utente), ognuna con una data a metà settimana e un fine settimana. **1-4**: pausa estiva, con i primi due preliminari europei (qui andrà il mercato). **5-46**: tutti i campionati, che cominciano e finiscono insieme; chi ha 38 giornate riposa 4 fine settimana, chi ne ha 34 otto (`SOSTE`), chi ne ha 42 mai; chi ne ha 46 (Championship, League One e Two) gioca anche 4 turni infrasettimanali, dove non ci sono coppe. **47-50**: playoff, playout e spareggi.
- **Spareggi giocabili** (`src/spareggi.js`, stato `W.sp`): 8 date (4 a metà settimana, 4 nel fine settimana), partite vere anche per l'utente, con andata e ritorno, supplementari e rigori; dove conta il piazzamento (Serie B) a parità passa la meglio piazzata. Le regole dei paesi restano in `regole` di `src/world.js`, che si ripassa dopo ogni data e mette in programma le gare di cui si conoscono le due squadre. Le squalifiche di campionato lì non contano. Il giudizio della società arriva alla settimana 50.
- **Coppe europee: 25 turni infrasettimanali** già collocati (`SETT` e `FASE` in `src/coppe.js`): 8 di preliminari + 17 di Champions (8 di fase campionato, spareggi, ottavi, quarti, semifinali in due gare, finale; formato 2026-27). Le altre 25 sono delle coppe nazionali (`docs/COPPE_NAZIONALI.md`). Tutte finiscono alla settimana 50 e giocano in parallelo.
- **Scambi**: Serie A 3 retrocesse; Serie B 2 + playoff 3ª-8ª, 3 retrocesse + playout; Serie C 3 + playoff 4ª-7ª, 2 retrocesse + playout; Premier 3; Championship 2 + playoff 3ª-8ª (formato nuovo dal 2026-27); League One 2 + playoff, 4 retrocesse; League Two 3 + playoff, 2 retrocesse; Brasile 4 su e 4 giù (2 dirette + due spareggi 3ª-6ª e 4ª-5ª).
- **Spagna**: 3 retrocesse; Segunda 2 + playoff 3ª-6ª, 4 retrocesse. **Germania**: 2 retrocesse + spareggio della 16ª contro la 3ª della serie sotto (vale anche tra 2. Bundesliga e 3. Liga), 4 retrocesse dalla 3. Liga. **Francia**: 2 retrocesse + spareggio della 16ª contro chi vince i playoff 3ª-5ª di Ligue 2; la 16ª di Ligue 2 sfida un club delle serie non simulate.
- **Portogallo**: 2 retrocesse + spareggio della 16ª contro la 3ª della serie sotto, in entrambe le serie. **Olanda**: 2 retrocesse + la 16ª contro chi vince la nacompetitie (3ª-8ª di Eerste Divisie); Eerste Divisie senza retrocessioni; playoff per il posto in Conference League. Stime e semplificazioni in `docs/NUOVO_PAESE.md`.
- **Formule del campionato** (`formula` in `leagues.js`, codice in `engine.js`, richieste dall'utente il 23 dicembre 2026 per avere 34-38 giornate): i punti della prima fase restano interi e dopo la divisione nessuno esce dal suo gruppo.
  - `gironi` (Argentina, Stati Uniti, 30 squadre): 28 gare nel girone, 6 contro l'altro, poi playoff per il titolo a gara secca con le prime otto di ognuno (`titolo` in `REGOLE`). In classifica vengono prima le 16 qualificate. Gironi: Conference vere in MLS, sorteggio ogni anno in Argentina.
  - `poule` (Rep. Ceca, Norvegia, Svezia, Galles, Lussemburgo, Romania, Ucraina, NPL Nuovo Galles del Sud, Bolivia, Cile, Uruguay, OBOS-ligaen, Cymru North e South, Championship nordirlandese, 16): 30 giornate, poi quattro gironi da quattro (6). `quattro` (Croazia, Estonia, Lituania, Lettonia, Andorra, Fær Øer, Montenegro, Kosovo, Macedonia del Nord, Irlanda, Albania, Bosnia, Slovenia, 10): 36. `cinque` (Moldavia, Singapore, 8): 35. `tregiri` (Danimarca, Scozia, Austria, Svizzera, Gibilterra, Malta, Irlanda del Nord, Islanda, Finlandia, Slovacchia, Ungheria, Australia, Paraguay, 12): 33 + 5. `seiotto` (Grecia, Serbia, Bulgaria, Cipro, NPL Victoria, 2. divisjon norvegese, 14): 26, poi le prime sei altre 10 e le ultime otto 7.
  - Le giornate della fase finale sono vuote in `l.cal` finché non si conoscono i gruppi; `l.gr` = gruppo di ogni squadra.
- **Paesi del 23 dicembre 2026**: retrocesse Rep. Ceca, Scozia e Croazia 1 più lo spareggio, Austria 1, Grecia, Danimarca, Serbia e Argentina 2, MLS nessuna. Le formule e il numero di retrocesse sono in parte scelte di gioco, non i regolamenti veri.
- **Turchia, Belgio, Polonia, Norvegia, Arabia Saudita**: solo la prima serie. Retrocesse 3, 2, 3, 2 e 3, sostituite dai club più forti fuori dalle serie; in Norvegia la 14ª gioca anche lo spareggio. L'Arabia è fuori dalle coppe europee. Dettagli in `docs/NUOVO_PAESE.md`.
- **Squadre B** (`RISERVE`): non salgono nelle serie simulate; se la prima squadra arriva nella loro serie, retrocedono.
- **Salvataggi vecchi** (`aggiorna`): i paesi aggiunti dopo entrano nell'anno in corso e recuperano le giornate fino alla settimana del salvataggio.
- Championship: si assume che la 3ª trovi in semifinale la peggio piazzata rimasta (da verificare sul regolamento).
- **Cuscinetto**: club reali dello storico 2005-2026 fuori dalle serie; salgono i più forti con un po' di sorte. Esclusi alcuni club scomparsi (`SCOMPARSE`).
- Prove: `node src/world_test.js`.

### Serie C italiana (22 dicembre 2026, chiesta dall'utente)
- **Girone unico di 20 squadre**, non i tre gironi veri; niente seconde squadre. Dati in `src/ita_c.js`: Spezia, Brescia, Ravenna, Bari, Catania, Salernitana, Pescara, Reggiana, Cosenza, Torres, Campobasso, Perugia, Forlì, Gubbio, Livorno, Vis Pesaro, Pro Vercelli, Carpi, Sambenedettese, Foggia. Scelte per seguito, regioni diverse e zone vicine a Pesaro, con abbastanza squadre al livello della Vis Pesaro. «Brescia» è l'attuale Union Brescia, nata dal Feralpisalò (ora in `SCOMPARSE`).
- **Forze da ClubElo**, tutte e venti vere (21 dicembre 2026): le classifiche dei gironi non sono confrontabili tra loro e servono solo a dividere attacco e difesa. Ampiezza tarata come nelle altre leghe (0,84): gli scarti si stringono un po' e la Vis Pesaro ci guadagna circa 1 punto interno.
- **Scambi**: con la B 4 e 4 (3 dirette + playoff 4ª-7ª, formato inglese); verso il basso 3 (2 dirette + playout 17ª-18ª), la proporzione vera della C (3 su 20 per girone).
- **Sotto**: 31 squadre. Undici con Elo vero, ma nessuna vale più della media della C meno 5 punti, quindi Cittadella, Treviso, Lecco, Latina, Crotone, Potenza, Trento, Casertana e AlbinoLeffe sono abbassate; venti con forza **ipotizzata** (`STIMA`), anche Ancona, Fermana, Fano, Maceratese e Rimini.
- **Blasone**: gli anni fuori da A e B valgono al massimo la forza di oggi. In `blasone.json` i club sotto la C hanno [forza, blasone]. Forze e blasone di A e B non sono cambiati.
- **Stimati**: cartellini (quelli della B), forma stagionale 5, colori. Coppa Italia: le quattro di C del preliminare escono dalla Serie C del gioco; le altre 16 non partecipano.
- **Controllo** (`node studi/europa/serie_c.js [anni] [storie]`, pochi secondi): 60 storie di 30 anni, scambi sempre pari; livello della C 42,5 il primo anno, 43,8 negli anni 2-10, 42,9 negli anni 21-30; la B passa da 55,1 a 54,0 (prima saliva a 56,5). Vis Pesaro: 15ª in media nel primo anno, retrocessa nel 29% dei casi (600 storie).
- Chi guida una squadra che retrocede dalla C deve sceglierne un'altra, come in ogni ultima serie.

### Tra una stagione e l'altra (`evolve`, `sposta`)
- **Blasone** (`src/blasone.js`): media delle classifiche 2005-2026, peso dimezzato ogni 10 anni. San Marino non ha dati: blasone = forza iniziale.
- Forza += **5%** × (blasone − forza) + **scossa casuale** (deviazione 3,4 punti interni; 2,8 in Brasile). La scossa è un po' sotto la stima dei dati (4,1; Brasile 3,1) perché con quella i divari si allargano troppo nei decenni.
- Il blasone segue la forza del 3% l'anno. Stile (attacco contro difesa) e punti oltre i gol si rinnovano in fretta (0,7 l'anno).
- **Il livello di ogni paese si muove negli anni** (`deriva` in `world.js`, 23 dicembre 2026, chiesto dall'utente: i rapporti di forza tra paesi non devono restare identici per decenni). Prima era fermo. Ogni paese ha una spinta che dura più anni, metà caso e metà risultati europei dei suoi club rispetto agli anni prima (dal quinto anno), con un richiamo debole verso il livello di partenza e al massimo 12 punti di spostamento; la media di tutti i paesi resta ferma. Misurato su 10 mondi: spostamento tipico 2-5 punti dopo 10 anni e 3-7 dopo 20. L'Inghilterra resta prima dopo 10 anni in tutti i mondi e dopo 20 in 9 su 10; Spagna, Germania, Italia, Francia e Brasile si scambiano i posti. Il PSG (13° all'inizio tra i club in questa misura, poi alzato di 7 punti) dopo 10 anni sta tra il 2° e il 103° posto; in un mondo su 10 dopo 20 anni è fuori dalle due serie francesi.
- **Prepartita più grande** (26 dicembre 2026, chiesto dall'utente): stadio più alto ovunque, disegnato sempre a piena luminosità, senza sfumature ai bordi né buio di notte; su tablet in verticale (700-899 px) squadre nella metà sinistra e stadio nella destra, e il campo con le formazioni animate, prima solo da 900 px, a tutta larghezza sopra gli elenchi. Uniti anche i suoni scelti dall'utente il 25 dicembre, compresa l'esultanza ospite.
- **Uno stadio per ogni club** (26 dicembre 2026, deciso dall'utente): anche chi nella realtà condivide lo stadio (Lazio e Roma, Inter e Milan, Cailungo e Domagnano) ne ha uno suo, con lo stesso nome e lavori indipendenti. Quando si affrontano, il prepartita dice di chi è lo stadio.
- **Gli stadi degli altri club cambiano** (26 dicembre 2026, chiesto dall'utente): lo stadio di un club che l'utente lascia resta com'era, lavori già pagati compresi, e lo ritrova se torna o se ci gioca contro. Gli stadi del computer si ampliano quando il club cresce: tifosi secondo il blasone rispetto a inizio carriera, e almeno i posti chiesti dalla categoria o dal suo livello. Più lo stadio è inadeguato, prima e più in fretta si amplia; non si rimpicciolisce mai; massimo 70 mila posti. Disegno, posti mostrati, spettatori, conti e offerte leggono tutti lo stesso dato (`W.sta`, `Finanze.capienza`, `crescita`, `deposita`). Circa 15 club l'anno su oltre mille.
- **Pubblico** (26 dicembre 2026, chiesto dall'utente): spettatori e percentuale nella testata della partita, sotto lo stadio (in casa sono quelli veri dell'incasso, `Finanze.pubblico`; altrove scenografici). In Stadio la tabella «Pubblico»: totale e settori, ultima in casa e media della stagione (`F.ps`), su posti aperti con le suite.
- **Ranking per nazioni nella scheda Mondo** (26 dicembre 2026, chiesto dall'utente): «Nazioni europee» accanto a «Club»: posto e movimento da inizio stagione, punti della stagione in corso, totale su cinque stagioni, posti nelle coppe dell'anno dopo con «+1 CL» alle due migliori della stagione. I posti di base seguono il ranking (voce sotto). Regole già presenti: chi vince Champions o Europa League va in Champions, chi vince la Conference va in Europa League.
- **Paesi più mobili e ondate** (26 dicembre 2026, chiesto dall'utente: gli equilibri europei cambiavano poco). Ora `DER` ha spinte più forti e più brevi (0,4 e 1,8), richiamo più forte (0,25) e al massimo 8 punti di spostamento: i numeri della voce sopra valgono per la taratura di prima. **Ondate** (`onde`, `W.ond`): in ogni paese con un campionato nel gioco, a caso, da 2 a 5 club della prima serie salgono o scendono insieme per 2-4 estati e spostano anche il livello del paese; mai la squadra dell'utente. Bersaglio: ranking UEFA vero per nazioni 2016-2026 (tabelle di Wikipedia), primi cinque campionati: 8 scambi di posto in 10 anni, in 5 anni su 10, un cambio al primo posto. Nel gioco, media di 4 carriere: 7,8 scambi, in 5,3 anni, 0,8 cambi al primo posto; prima 3,7 scambi, in 3,7 anni, 0,3 (3 carriere). Alzare solo la spinta, con il richiamo debole, allontana i paesi invece di farli scambiare: non rifarlo.
- Verifica con `node src/decenni.js` (usa il mondo di gioco vero). Correlazione di rango tra stagioni consecutive, simulata / reale 22 anni: Serie A 0,75/0,72; Serie B 0,24/0,28; Premier 0,69/0,71; Championship 0,46/0,35; League One 0,36/0,35; League Two 0,34/0,36; Brasileirão 0,53/0,39; Série B 0,24/0,17.
- Nuove leghe, simulata / reale: La Liga 0,69/0,70; Segunda 0,30/0,25; Bundesliga 0,71/0,55; 2. Bundesliga 0,37/0,44; 3. Liga 0,26/0,20; Ligue 1 0,65/0,57; Ligue 2 0,30/0,26. In 20 anni, campioni diversi e titoli della più vincente: Spagna 4,3 e 11,5 (reale 3 e 11); Germania 4,6 e 11,4 (5 e 15); Francia 4,8 e 11,2 (7 e 12).
- Portogallo e Olanda, simulata / reale: Primeira Liga 0,74/0,67; Liga Portugal 2 0,32/0,20; Eredivisie 0,70/0,77; Eerste Divisie 0,58/0,45. In 20 anni, campioni diversi e titoli della più vincente: Portogallo 3,3 e 11,7 (reale 3 e 10); Olanda, dopo la correzione, circa 5 e 9,6 (5 e 8).
- **Freno sui divari** (`freno` in `leagues.js`; Spagna, Germania, Portogallo, Olanda, Argentina e Stati Uniti, deciso dall'utente il 22 dicembre 2026; Francia dal 23 dicembre): neopromosse deboli e media della lega tenuta ferma gonfiavano la prima squadra anno dopo anno (in Olanda 8 punti in vent'anni). Se le forze della prima serie superano l'ampiezza di partenza si riavvicinano alla media; il blasone non si tocca. Scossa 2,4 in Spagna, Portogallo e Olanda, 3,4 in Germania. Italia, Inghilterra e Brasile non hanno il freno. In Francia, dopo il PSG alzato: titoli della più vincente in 30 anni, su 4 mondi, 15-27 senza freno (media 20) e 12-24 col freno (media 17).
- **Tetto alla forza** (`TETTO` in `world.js`, 23 dicembre 2026, chiesto dall'utente: niente dominio totale). 110 punti interni sono 100 di Overall; prima, nel 44% degli anni simulati la squadra più forte del mondo li superava, fino a 131. Ora da 96 in su forza e blasone si comprimono ogni anno e non arrivano mai a 110. Su 120 anni simulati: nessun superamento, massimo 108 (99 di Overall), di solito 103 (97); distacco tra prima e quinta da 11-14 punti a 5-6. Non vale per la squadra dell'utente, la cui forza viene dalla rosa.
- **Stagioni di grazia e stagioni no** (`verso` in `leagues.js`, 23 dicembre 2026, chiesto dall'utente): nelle prime serie chi parte a più di 4 punti interni dal suo blasone vi si riavvicina del 40% della parte in più, al massimo 6 punti. Overall prima / dopo: Brighton 91 / 88, Leeds e Brentford 89 / 86, Como 88 / 85, Elversberg 81 / 78, Aston Villa 91 / 90; Manchester United 85 / 88, Tottenham 84 / 86. L'Inter (91) è ora 8ª, Aston Villa 13ª, Brighton 18°.
- Effetto, prima / ora / vero su 20 anni (`node studi/europa/dominio.js Paese`, almeno 120 storie). Dispersione dei punti: Spagna 18,9 / 17,4 / 17,1; Germania 17,9 / 16,4 / 15,0; Portogallo 19,3 / 18,5 / 17,5; Olanda 19,4 / 16,9 / 17,0. Titoli della più vincente: 11,7 / 11,2 / 11; 11,1 / 10,0 / 15; 11,5 / 10,9 / 10; 10,5 / 9,6 / 8. Rango tra stagioni: 0,69 / 0,66 / 0,70; 0,69 / 0,63 / 0,54; 0,73 / 0,72 / 0,67; 0,76 / 0,70 / 0,77. In Germania il gioco non riproduce il dominio del Bayern (15 titoli su 20): con il freno ci si allontana ancora un po'.
- 12 storie non bastano per giudicare i titoli della più vincente (deviazione circa 3): usarne almeno 120.
- In 2. Bundesliga la dispersione dei punti passa da 11,2 a 14,6 in dieci anni.
- In 20 anni, campioni diversi e titoli della più vincente: Italia 6,1 e 8,3 (reale 4 e 9); Inghilterra 4,9 e 10,5 (6 e 8); Brasile 6,9 e 7,7 (8 e 5); San Marino 3,9 e 10,6.
- Limite noto: in 60 anni la dispersione dei punti sale (Serie A 18,5 → 20,4; Premier 17,5 → 20,7; Brasileirão 13,6 → 16,0).

### Verifiche raggiunte (banco di prova)
- Serie A (dati di dicembre): 0-0 6,4%, entrambe segnano 53,0%, over 2,5 52%, pareggi 26%, 1-1 13%. Sono appena fuori dagli intervalli delle stagioni passate (0-0 7-9,5%; entrambe segnano 45-52%) perché la media gol è salita da 2,54 a 2,74: nel 2026-27 si segnano 3,11 gol a partita. Con 2,54 erano 8,0% e 49,6%. Da ricontrollare a fine stagione.
- Rimescolamento tra due stagioni con le stesse forze: correlazione di rango 0,79 contro 0,78 reale tra stagioni consecutive (deve restare un po' sotto il reale, perché non simuliamo il mercato).
- Serie B reale: correlazione di rango tra stagioni ≈ 0 → forma più alta.
- Inghilterra: rimescolamento simulato sotto o in linea con il reale in tutte e quattro le serie.
- Favorite attuali (circa): Inter ~50%, Roma 15%, Milan 10%, Lazio 5%; Premier City/Arsenal ~40% ciascuna; Flamengo ~42%; Palermo ~32% in Serie B. Sono probabilità di una stagione giocata da capo, non della classifica in corso: la Lazio, prima a dicembre, ha dietro stagioni molto più modeste.

---

## 5. Decisioni prese (e perché)

- **ClubElo per i livelli delle leghe, valutazioni nostre per le squadre.** L'Elo collega le federazioni con coppe e confronti europei; dentro ogni lega le nostre valutazioni seguono l'Elo molto da vicino (correlazioni 0,79-0,98) e incorporano gol, punti e storia.
- **elofootball.com scartato**: scala ~1,6 volte più larga dell'Elo classico, divari esagerati (San Marino troppo in basso).
- **Punti a partita pesano più dei gol** (60/40): sui dati, i punti dell'anno scorso predicono quelli di quest'anno un po' meglio dei gol (0,63 contro 0,57 in Brasile).
- **Le stagioni passate contano** (forza storica): senza, Juve e Milan finivano dietro Frosinone e Torino troppo spesso.
- **Nessun tetto ai gol**: le goleade estreme vengono da saturazione e rallentamento, non da un limite fisso.
- **Indice ancorato a 15 e 100** (non 0): una squadra a 0 suggerirebbe "non sa giocare".
- Il divario dentro San Marino è reale (Murata 1V 4N 25P, 20-83) e non va compresso.
- Punti delle classifiche **al netto delle penalizzazioni amministrative**.
- **Pubblicazione** (24 dicembre 2026, approvata dall'utente): controllo automatico leggero su GitHub, senza PR obbligatorie; il sito si aggiorna solo se passa. Regole in `CLAUDE.md`.
- **Stemmi** reali nella cartella `stemmi/` (937 squadre su 953), pubblicati per scelta dell'utente: i diritti sono dei club. Per toglierli: `stemmi/LEGGIMI.md`; restano scudetti disegnati con i colori.
- **Bandiere** incorporate come SVG (le emoji non si vedono su Windows; la pagina pubblicata blocca le immagini esterne).
- **Blasone al 5%** (scelto dall'utente, dicembre 2026): il valore più fedele ai dati; dal 15% in su i dati lo contraddicono e le scalate alla Como o all'Atalanta sparirebbero.
- **Stagioni allineate**: tutte le leghe (anche Brasile e nordiche) giocano nella stessa annata, senza date reali.

---

## 6. Tabella di marcia (fase spettatore)

1. **Annata a turni comuni** — FATTO (dicembre 2026, `world.js`). I turni di coppa sono collocati ma ancora vuoti.
2. **Stagioni che si susseguono** — FATTO: promozioni, retrocessioni, playoff, playout, cuscinetto, blasone.
3. **Salvataggi** — FATTO (dal 23 dicembre 2026 compressi: da 3,7 MB a 0,9; si scrive prima il testo intero, poi la copia compressa, per non perdere nulla se la pagina si chiude): tre carriere in IndexedDB con salvataggio automatico, gestite dalla Home (deciso dall'utente il 22 dicembre 2026). La carriera sostituita o eliminata resta da parte, una per posto, e si può ripristinare. Copia fuori dal browser in un file `.txt` (`WSM1:` + gzip in base64, circa 0,5 MB): sul telefono apre il menu Condividi, sul computer scarica; il file si mette nel cloud a mano. Alla ripresa si vede che cosa contiene e se è più vecchio della carriera presente. Nessun collegamento diretto a un cloud: accessi e conflitti tra dispositivi non valgono la complicazione.
4. **Nuove nazioni, una alla volta**, con la stessa procedura (classifiche dalle ultime 3-4 stagioni da Wikipedia, livello ClubElo, taratura, verifiche). Proposta di profondità, **da confermare con l'utente**:
   - 3-4 livelli: Inghilterra, Italia
   - Spagna (2), Germania (3), Francia (2): **FATTE** (dicembre 2026, dati in `studi/europa/`)
   - Portogallo (2), Olanda (2): **FATTE** (dicembre 2026)
   - Turchia, Belgio, Polonia, Norvegia, Arabia Saudita (1 ciascuna): **FATTE** (23 dicembre 2026)
   - Rep. Ceca, Grecia, Austria, Scozia, Danimarca, Croazia, Serbia, Argentina, Stati Uniti (1 ciascuna): **FATTE** (23 dicembre 2026)
   - Svizzera, Svezia (1 ciascuna): **FATTE** (23 dicembre 2026)
   - Estonia, Lituania, Lettonia, Andorra, Gibilterra (1 ciascuna): **FATTE** (23 dicembre 2026), gradini per la gavetta, con giocatori inventati anche nella modalità con giocatori reali.
   - **Tutte le prime serie europee mancanti, a gruppi di quattro, dal basso** (deciso dall'utente il 23 dicembre 2026; niente serie inferiori per ora, extra Europa a parte). Ogni gruppo si pubblica dopo il suo sì; giocatori inventati in entrambe le modalità.
     1. Galles, Malta, Irlanda del Nord, Fær Øer: **FATTE**
     2. Montenegro, Lussemburgo, Moldavia: **FATTE**
     3. Kosovo, Macedonia del Nord, Irlanda, Albania: **FATTE**
     4. Bosnia, Islanda, Finlandia, Slovenia: **FATTE**
     5. Slovacchia, Bulgaria, Romania, Ungheria: **FATTE**
     6. Cipro, Ucraina: **FATTE** (prime serie europee complete)
     7. Fuori dall'Europa (piano approvato dall'utente il 29 dicembre 2026): Giappone (J1 e J2) e Australia (A-League più due campionati regionali affiancati, Nuovo Galles del Sud e Victoria): **FATTI**. Promozione dai regionali **inventata**: le due vincitrici si sfidano, chi passa affronta l'ultima di A-League (`pari` in `world.js`).
     8. Singapore: **FATTO**, con le squadre più forti abbassate (`SMORZA` in `leagues.js`, chiesto dall'utente il 30 dicembre 2026). Proposti e non scelti: Bhutan, Mongolia, Maldive, Lesotho.
     9. Scelte dall'utente il 30 dicembre 2026: Brasile C e D, Bolivia, Cile, Uruguay, Paraguay; seconde serie di Galles (Nord e Sud affiancate) e Irlanda del Nord; seconda e terza norvegese (due gironi affiancati): **FATTE**. `pari` in `world.js` ora vale per qualsiasi ultimo livello diviso in campionati affiancati: salgono le vincitrici, le seconde si giocano lo spareggio; in Australia (`unica`) sale al massimo una.
     - Senza campionato, solo club per le coppe europee (deciso dall'utente il 23 dicembre 2026): Georgia (era stata aggiunta, poi ritirata), Armenia, Azerbaigian, Kazakistan, Israele, Bielorussia. Esclusi anche Russia (fuori dalle coppe) e Liechtenstein (non ha un campionato).
   - Brasile e San Marino restano (Brasile fuori dalle coppe europee).
5. **Procedura "nuovo paese"** — FATTA: `docs/NUOVO_PAESE.md`, con script in `studi/`.
6. **Coppe europee — FATTE** (Champions, Europa, Conference League; vedi sotto): qualificate dalle classifiche simulate, fase a girone unico poi eliminazione diretta, incastrate nel calendario. Ai preliminari anche club di federazioni non simulate per intero, con il solo rating ClubElo.

---

## 7. Fase giocatore (rose collegate alla carriera; dettagli in `docs/ROSE.md`)

### Coppe europee — FATTE (dicembre 2026, `src/coppe.js`, dati in `src/coppe_dati.js`)
- **Traino delle nazioni piccole** (26 dicembre 2026, chiesto dall'utente; `traino` in `world.js`, `W.tra`): oltre il 33° posto, i turni superati in Europa spostano piano il livello di tutto il campionato. Conta la differenza con i turni attesi dalla forza media del campionato (retta tra le sole piccole, almeno 0,5): chi fa di più sale, chi fa di meno scende della stessa quantità (somma zero, dell'utente: se no salirebbero tutte). Ogni anno se ne perde il 10%, limite 20 punti. Per queste nazioni i risultati europei non contano più in `deriva`, per non contarli due volte. Scartati: punti in più nel ranking a ogni turno (le ultime dieci si muovono come prima), attesa come media semplice (premia chi è già forte), attesa dal posto nel ranking (il traino si spegne appena si sale), nessuna attesa minima (San Marino saliva da solo in 40 anni). Misure: club di San Marino tenuto a forza da Serie C, campionato +8-10 punti in 5 anni e +17-19 in 12, San Marino dal 55° a circa 40°; il guadagno dovuto al solo traino è quasi nullo nei primi 6-7 anni e di circa 3-6 posti dopo 10-12 (poche carriere, misura incerta). Movimento delle ultime dieci: circa 3,8 posti in 5 anni (vero 2016-2026: circa 5).
- **Posti per nazione dal ranking** (26 dicembre 2026, deciso dall'utente; prima erano fissi): i posti di una stagione dipendono dal ranking su cinque stagioni di due stagioni prima (`ordine` in `coppe.js`: ranking di fine stagione scorsa per le coppe dell'anno dopo). Russia e Liechtenstein restano fuori dall'ordine, così il numero di squadre per turno non cambia. Le zone colorate della classifica, gli obiettivi e la colonna Posti di Mondo usano i posti veri dell'anno (`Coppe.zone`), senza contare il posto in più in Champions. Nello stesso giro `ALLUNGO` ritoccato: Belgio 1,22 -> 1,10, Turchia 0,96 -> 0,80, Portogallo 1,11 -> 1,20, Olanda 1,12 -> 1,08. Punti a stagione in 4 carriere da 10 anni: Belgio ~15,5 (vero 13,5), Turchia ~15,6 (10,7), Portogallo ~16,8 (18,4), Olanda ~12,1 (12,6): Belgio e Turchia restano un po' sopra.
- **Deciso dall'utente**: ranking leggero. Il primo anno i posti sono quelli della lista d'accesso 2026-27, con Portogallo e Olanda scambiati (deciso il 22 dicembre 2026: è l'ordine vero dal 2027-28); il ranking dei club su cinque stagioni decide le fasce; le due federazioni migliori della stagione hanno un posto in più in Champions.
- Formato 2026-27: 53-55 federazioni, preliminari in quattro turni con percorso campioni e piazzate, retrocessioni da una coppa all'altra, fase campionato a 36 (4 fasce da 9 e 8 partite; in Conference 6 fasce da 6 e 6 partite), spareggi, ottavi, quarti, semifinali, finale neutra.
- **2026-27 con i preliminari giocati** (26 dicembre 2026, deciso dall'utente; prima si partiva dalla fase campionato vera): le 237 iscritte vere, ognuna dal turno e dal percorso in cui è entrata (`vere` in `coppe_dati.js`, da Wikipedia con `studi/europa/partecipanti.py`), poi decide il gioco. I conti dei turni coincidono con quelli reali senza aggiustamenti e nessun club è stato sostituito; Vaduz gioca per il Liechtenstein (`ospiti`). Teste di serie e fasce dal coefficiente UEFA vero di ogni club, diviso in cinque stagioni. Contano solo i risultati del gioco: il parziale vero e `VERE` restano per le carriere cominciate prima (`ed.vera`). In media 35 squadre su 108 della fase campionato sono in una coppa diversa dalla realtà (4 in Champions, 12 in Europa League, 19 in Conference; 50 prove) e 15 nella realtà non ci sono arrivate. Dalla stagione dopo tutto nasce dalle classifiche simulate; per le altre federazioni ci sono circa 290 club con forza ClubElo, che evolvono di anno in anno e hanno una classifica stimata (non un campionato giocato).
- **Calendario**: cinque modelli per Champions/Europa League e uno per la Conference, calcolati da `studi/europa/calendario.js` (due avversarie per fascia, casa e fuori alternate, mai tre di fila uguali). Il sorteggio assegna i posti rispettando le federazioni: mai derby; una terza avversaria della stessa federazione resta in circa lo 0,4% delle squadre (42 su 10.908), quasi solo in Champions.
- **Semplificazioni**: coefficienti delle stagioni passate esatti per i primi 25 club, per gli altri il totale diviso in cinque; supplementari e rigori giocati a tratti nella partita dell'utente, automatici nelle altre; nessuna stanchezza da doppio impegno.
- Taratura: 3,2 gol a partita (vero 3,24 su 324 partite), vittorie in casa 44% (vero 48%), pareggi 23% (vero 18%). Tra le coppe la differenza di gol è minore del vero (3,2 / 3,1 / 3,2 contro 3,69 / 3,16 / 2,87).
- Nella Carriera la partita europea si gioca come quelle di campionato; il cammino europeo può solo aiutare la fiducia della società.
- Prove: `node src/coppe_test.js [anni] [storie]`.

### Discovery League, quarta coppa europea — FATTA (26 dicembre 2026, approvata dall'utente, `src/coppe.js`, codice `C4`)
- Non esiste nella realtà. Nome scelto dall'utente: sta solo in `NOMI` di `coppe.js`.
- **Preliminari** (settimane 5-6 e 7-8): eliminate al 1° turno di Conference + una squadra nuova per ogni federazione dal 21° posto in giù (33, senza Russia e Liechtenstein: la prima non qualificata); poi le vincenti + le eliminate al 2° turno, percorso piazzate. **Gironi**: 24 da 4, sei partite nelle settimane della Conference, con le vincenti e le eliminate di 2° turno (campioni), 3° turno e playoff di Conference. Inghilterra, Italia, Spagna, Germania e Francia non entrano mai: i posti vanno alle migliori eliminate del 2° preliminare. Passano le 24 prime: 8 agli ottavi, 16 agli spareggi.
- **Conti dei turni**: le eliminate dalla Conference cambiano un po' ogni anno. Se al 1° preliminare sono poche, le migliori lo saltano; se sono troppe, le ultime una o due del percorso campioni passano dal 2° preliminare. Le nuove restano sempre 33 e le squadre dei gironi 96 (verificato su 36 stagioni).
- **Chi vince** parte dai playoff di Conference, se non è già lì o in una coppa migliore. In quel caso la quinta federazione comincia dal 2° turno di Conference, perché i posti ai playoff restano cinque.
- **2026-27**: schema pieno già dalla prima stagione. Le 33 nuove sono la più forte della prima serie rimasta fuori in ogni federazione oltre il 20° posto, perché non c'è una classifica d'arrivo.
- **Ranking**: nazioni 0,5 a vittoria e 0,25 a pareggio, metà nei preliminari, nessun premio; le nuove (`ed.nu`) non aumentano il divisore. Club: stessi punti senza preliminari, al massimo 2,5 e mai sommati al minimo garantito. Nel traino delle piccole un turno superato vale un quarto. Dopo 8 stagioni (9 carriere, prima / dopo): le nazioni medie guadagnano 5-11 punti sul totale di cinque anni, le posizioni si muovono di 0-2 posti, al massimo 4 (campione piccolo).
- **Soldi**: ingresso 60 mila, vittoria 30 mila, vincerla tutta circa 0,9 milioni oltre alle vittorie nei gironi; preliminare superato 10 mila. Nei preliminari la trasferta costa in proporzione al club. **Stadio**: nessun requisito, si gioca sempre nel proprio (deciso dall'utente).
- Fama: vinta 50, finale 42, semifinale 36, quarti 30, ottavi 22. Le carriere cominciate prima si aprono e la trovano dalla stagione dopo.
- Peso: salvataggio +11 KB su 6,1 MB, nessun rallentamento misurabile della stagione.

### Coppe nazionali — FATTE (dicembre 2026, `src/nazionali.js`, dettagli in `docs/COPPE_NAZIONALI.md`)
- **Deciso dall'utente**: una sola per paese, quella nazionale, con i turni veri a partire da quello per cui bastano le squadre del gioco, più qualche nome per completare il tabellone.
- La vincitrice prende il primo posto europeo dopo quelli di Champions. Nella Carriera si giocano come le altre partite e il cammino può solo aiutare la fiducia della società.
- Prove: `node src/nazionali_test.js [anni] [storie]`.

### Coppe degli altri continenti — FATTE (23 dicembre 2026, `src/continenti.js`)
- Libertadores, Sudamericana, Champions asiatica e asiatica 2 (32 squadre, otto gironi), Champions Cup nordamericana (16 squadre: otto MLS e otto messicane, quattro gironi). Andata e ritorno dagli ottavi, finale unica alla settimana 44. Est e ovest dell'Asia si incontrano solo dai quarti; le terze di Libertadores passano alla Sudamericana.
- Formula uguale e posti fissi per paese: semplificazioni volute. Stimati, perché assenti da ClubElo: dieci club di Iran, Emirati, Uzbekistan e Malesia (commento in `EST`).
- I club esteri stanno in `W.eu.est`. Le loro rose si creano quando affrontano l'utente (`rosaGara` in `campo.js`), uguali per tutta l'annata e mai salvate: vale anche per le coppe europee e per i club di serie inferiore.

### Prima versione manageriale — FATTA (dicembre 2026, `src/carriera.js`)
- **Partita a tratti** (`liveInizio`, `liveAvanti`, `liveRecupero` in `engine.js`): a ogni pausa si simula il resto della partita e se ne tiene solo il tratto giocato, quindi senza interventi i risultati sono distribuiti come nel motore tarato.
- **Pause** a 15', 30', 45', 60', 75' e dopo ogni gol (disattivabile). Quote dei gol per quarto d'ora: 13,5 - 14,5 - 16,5 - 16 - 17,5 - 22%, stimate e non ancora verificate su dati reali.
- **Atteggiamento** (ritmo gol propri / avversari): offensivo 1,25/1,32; difensivo 0,70/0,72. Rispetto a giocare sempre equilibrato, adattarsi alla situazione vale 2-4 punti a stagione; ripetere sempre la stessa scelta va da +2 a -5.
- **Avversaria**: dal 75' attacca se perde, si chiude se è avanti di uno (solo nelle partite dell'utente: per chi resta passivo costa 1-2 punti a stagione).
- **Regole automatiche** per le partite non seguite: avanti dopo il 60' difendi, sotto dopo il 60' attacca.
- **Obiettivo**: il traguardo più alto con almeno il 50% di probabilità su 200 stagioni simulate (la salvezza basta il 20%).
- **Fiducia** 0-100, parte da 60 (regole di oggi più sotto, «Manager e suo mercato»). Nella prima versione, senza interventi: obiettivo centrato nel 64% delle stagioni, esonero nell'11% (240 stagioni, con le rose). Dopo l'esonero tre offerte da squadre più deboli; dopo una stagione molto sopra le attese, offerte da più forti.
- **Manager e suo mercato** (23 dicembre 2026, chiesto dall'utente, `src/manager.js`; sostituisce le regole precedenti su fiducia e offerte):
  - *Fiducia*: verifica ogni 4 settimane, al massimo ±8: punti fatti meno punti attesi contro le avversarie affrontate (ultime 4 settimane e tutto il cammino), più i turni di coppa superati. Il giudizio di fine stagione pesa la metà di prima.
  - *I conti nella fiducia* (29 dicembre 2026, deciso dall'utente): in Manager al posto dell'esonero automatico alla terza chiusura in rosso; regole e prova dei budget in `docs/FINANZE.md`. In Allenatore i conti sono tutti del club (`docs/ALLENATORE.md`).
  - *Esonero anche a stagione in corso* (deciso dall'utente): sotto 24 arriva l'ultimatum, alla verifica dopo l'esonero se non c'è ripresa; mai prima della settimana 17 né nelle prime 12 settimane in un club. A fine stagione sotto 20. Chi è esonerato sceglie subito tra tre club: non si resta senza squadra.
  - *Offerte*: a stagione in corso chiamano solo i club che vanno peggio delle attese (cambiano allenatore), grandi o piccoli, tra le settimane 12 e 40; **chi accetta passa subito** (deciso dall'utente). Quanto in alto chiamano dipende dai risultati (25 dicembre 2026, dall'utente: un'offerta migliore dopo poche settimane scarse in Serie C era irreale): peggio delle attese solo club di livello pari o più basso, in linea fino alla propria fama, 11 punti sopra solo con un andamento molto migliore; prima erano 11 per tutti. Salto medio in Serie C con risultati scarsi: da +8 a -2. Dopo un cambio niente offerte per 12 settimane; un'offerta scade alla verifica successiva; rifiutare non costa. A fine stagione offerte per chi è andato molto oltre le attese o è più famoso del suo club.
  - *Fine stagione in tre pagine* (chiesto dall'utente): Verdetto, Competizioni chiuse, Panchine. Nelle Panchine si confrontano il proprio club e le offerte con l'**obiettivo della stagione nuova** (`Carriera.domani` calcola in anticipo serie, forze e calendari, già decisi dal seme; `Carriera.promessa` fissa obiettivo e cassa mostrati, che poi valgono davvero). Ci si può mettere sul mercato (una volta, fino a tre club secondo la fama, -5 di fiducia se si ha un club) o proporsi a un club (tre volte per estate, in privato, risposta secondo fama, prestigio e soddisfazione del club per il suo allenatore; possibilità mostrate a parole).
  - *Due valutazioni distinte* (confermato dall'utente): fiducia = quanto è soddisfatta la società, fama = quanto vale il manager. Stanno insieme nella scheda Manager.
  - *Progetto del club* (deciso dall'utente): puntare in alto, crescere con calma, rimettere in ordine i conti. Dipende da conti, distanza dal blasone e caso; cambia l'obiettivo richiesto (probabilità minima 36%, 50%, 64%), la cassa e le attese. Per il club dell'utente contano i soldi veri.
  - *Fama* 0-100, a punteggio e **senza accumulo** (deciso dall'utente). Ogni stagione riceve un voto: il migliore tra campionato (Premier vinta 86, Serie A 80, B 50, C 36, San Marino 25; piazzamenti in proporzione; ±15 secondo le attese, meno nelle serie basse), coppe internazionali (Champions 100, finale 90; Europa League 80; Conference 68) e coppa nazionale (75% del titolo del paese). Tabelle in `src/manager.js`.
    - *Costruita* (`base`): si avvicina al voto, di un quarto della distanza se è più alto, di un decimo se è più basso. Rivincere lo stesso titolo con lo stesso club dà metà, un quarto... della spinta; vincere non fa mai scendere.
    - *Ultime stagioni* (`forma`, da -20 a +20, temporanea): exploit, delusioni ed esoneri (-12) delle ultime quattro stagioni, con pesi 1; 0,6; 0,3; 0,1. Due esoneri recenti cancellano uno scudetto di dieci anni prima.
    - Per confrontare carriere: fama massima e media dei voti delle cinque stagioni migliori, con la modalità accanto.
  - *Fascia bassa* (23 dicembre 2026, chiesto dall'utente: chi comincia in un campionato piccolo deve poterne uscire). Sotto 30 di fama i primi risultati pesano di più (fino al 40% del voto invece del 25%) e delusioni ed esoneri tolgono meno (dal 40%). Nei club di prestigio sotto 24 bastano stagioni discrete per avere offerte (95% buona, 70% così così, 25% cattiva), da club fino a 15 punti sopra (11 per i più grandi della fascia) e, a volte, fino a 10 sotto, di preferenza in un altro campionato; a stagione in corso si guarda altrettanto in alto se si va molto meglio del previsto, in proporzione se solo un po'. Vale da sé per i campionati minori che si aggiungeranno.
    - Misura con 11 punti per tutti (16 manager per caso, Gavetta, senza rose), prima / dopo: club medio di San Marino con obiettivo centrato, offerte da altri campionati in estate 7% / 80%, fama 3 / 8; con il titolo fama 11 / 20; senza alcuna offerta dopo 3 anni 7 su 16 / 0; partendo da San Marino e accettando il club migliore, dopo 8 anni fama mediana 11 / 17 e ancora a San Marino 9 su 16 / 3.
  - *Nomi delle modalità* (25 dicembre 2026, dall'utente, in inglese): **Rookie** (nuova), **Semi-Pro** (era Gavetta), **Pro** (era Intermedia), **Elite** (era Libera). Rookie: Overall fino a 42, oggi 73 club (Galles 32, San Marino 12, Gibilterra 9, Irlanda del Nord 8, Fær Øer 4, Australia 3, Brasile 3, Andorra 2); nell'urna al massimo 10 per paese, presi a caso con il seme della storia e non più i più deboli (deciso dall'utente il 31 dicembre 2026: la preselezione non si dice nella pagina), quindi 49; niente squadre riserve, perché non possono salire; fama 0; il club si sorteggia con il seme della storia e non si può risorteggiare cambiando modalità. Il sorteggio si vede (`sorteggio` in page.html, chiesto dall'utente): una ruota di nomi che rallenta in 6,5 secondi e un riquadro che salta sulle bandiere della cartina; si può saltare. Nelle altre modalità lo stesso sorteggio è facoltativo («Sorteggia una squadra», tranne le squadre riserve) e si può ripetere: pesca solo nella fascia propria della modalità, cioè tra i club che le modalità più basse non hanno (tre fasce quasi uguali per numero di club, deciso dall'utente: Semi-Pro 43-61, 204 club; Pro 62-72, 371; Elite da 73, 368. Prima erano tre parti uguali, poi l'utente ha chiesto la Pro un po' più in basso; i limiti di Semi-Pro e Pro valgono anche per la scelta a mano, prima 50 e 70); a mano si può sempre scegliere anche un club più debole.
  - *Classifica mondiale* (25 dicembre 2026, chiesta dall'utente per avere paragoni e soddisfazioni continue): scheda Mondo della carriera, `src/elo.js`. 1.163 club (i 986 dei campionati e 177 stranieri che giocano solo le coppe) per Elo e per forza, con posto nel mondo, nel continente e nel paese, club superati e posti guadagnati da inizio stagione. Filtri (chiesti dall'utente): paese o continente, serie, coppa dell'anno, fascia di Elo e di forza, rispetto al proprio club (vicini, superati, che hanno superato, avversarie, allenati); ordine per Elo, forza, posti guadagnati o persi. Il posto si conta dentro paese, serie e coppa scelti. In carriera il posto mondiale per Elo sta anche nella testata con il nome della squadra e la settimana; toccandolo si apre la scheda. L'Elo parte dalla forza sulla scala ClubElo e poi cambia solo con i risultati (K 20, scarto a radice, fattore campo della lega); ogni estate si riavvicina di un terzo alla forza vera. È una misura: non entra nelle partite. In `W.elo` si salvano solo i valori di inizio stagione e la storia dei posti. Misura su 4 stagioni: correlazione con la forza 0,98, media ferma (1.461 / 1.470).
  - *Presentazione prepartita* (25 dicembre 2026, chiesta dall'utente «come una partita televisiva», per tutte le partite): `src/prepartita.js`, al posto di «Come vuoi cominciare?». Stadio del club di casa in 3D con meteo e luci, giorno e ora, arbitro inventato, spettatori attesi (tutto **solo scenografico**, uguale per la stessa partita), posto in classifica e nel mondo, forma con frecce verdi e rosse, formazioni, ultime cinque partite, scontri diretti, uomo chiave, assenti e diffidati. Su computer le formazioni entrano una coppia alla volta su un campo visto dall'alto (circa 10 secondi, si salta con un tocco, solo CSS, una volta per partita); **su telefono niente animazione né campo**, solo gli elenchi. I comandi ci sono sempre da subito. Scontri diretti: solo quelli giocati in carriera, conservati a fine stagione in `W.mio.sco` (ultime 600 partite); mai precedenti reali inventati. Ogni club ha un nome di stadio: quello trovato o, dove non si trova, uno verosimile per paese e livello (`docs/FINANZE.md`, «Stadi veri»); la capienza stimata è scritta «circa». Finale in campo neutro: uno dei quattro stadi più grandi del paese, o dei dodici più grandi del gioco tra club di paesi diversi.
  - *Sorteggi delle coppe* (25 dicembre 2026, chiesti dall'utente, per la suspense): `Agenda.sorteggi/pronto/estrazioni` in agenda.js, `ruota` e `carSorteggio` in page.html. Quando una coppa comincia per il club dell'utente, due settimane prima della prima gara (o appena l'accoppiamento esiste) la scheda Settimana mostra il sorteggio con la ruota: coppa nazionale e preliminari europei un'avversaria, fase campionato 8 (6 in Conference) fascia per fascia, gironi degli altri continenti 3. I turni seguenti non hanno ruota. Gli accoppiamenti sono gli stessi di prima, decisi dal gioco: la ruota li mostra soltanto, e fino ad allora calendario, notizie e pagina della coppa non li dicono. «Avanti veloce» si ferma. Già visti in `W.mio.sor`.
  - *Modalità* (decise dall'utente, si scelgono all'inizio): **Libera** tutti i club, fama secondo il club fino a 60; **Intermedia** club fino a Overall 70 (521 club, 49 paesi), fama 25; **Gavetta** fino a Overall 50 (78 club, 12 paesi), fama 0. Soglie sull'Overall mostrato dal 24 dicembre 2026: prima erano 62 e 42 sulla scala interna, cioè circa 75 e 65 a schermo. Cambiano solo queste due cose: partite, mercato e pazienza della società sono uguali.
  - *Accoglienza* (31 dicembre 2026, chiesto dall'utente): il **blocco sui club resta** nelle carriere cominciate dalla Home (Semi-Pro fino a Overall 61, fama 0; Pro fino a 72, fama 25; confermato dall'utente lo stesso giorno), Elite li ha tutti. Vale solo per il primo club. In Semi-Pro e Pro i club più forti tra quelli disponibili accolgono «Sotto esame» già all'inizio. Chi è molto meno famoso del club parte in salita: Rispettato, Sotto esame, Contestato, Uno sconosciuto. Si vede prima di scegliere e poi nella scheda Società, solo a parole. Vale per ogni ingresso in un club (`Manager.arriva`). Le carriere già iniziate restano Rispettato dove sono. Fama iniziale in Elite al massimo 40. Chi comincia ad allenare da **Tifoso** parte sempre da fama 0 e può prendere qualunque club, anche il suo. A fine stagione: obiettivo centrato, conferma sicura; mancato di poco, riconferma in bilico e offerte da club leggermente più bassi; mancato di molto, rischio di esonero e offerte da club abbastanza più bassi. Le offerte partono dalla panchina attuale, non dalla sola fama, e i fallimenti ripetuti le abbassano ogni volta. L'utente **non vuole conoscere il funzionamento**: chi lavora sul codice lo trova in `docs/CREDITO.md`, da non riportare altrove.
  - Misura (24 manager per modalità, 10 anni, senza rose, sempre il club migliore disponibile): fama mediana dopo 10 anni 42 in Libera, 44 in Intermedia, 32 in Gavetta; massimo 97, 78, 58; esoneri 0,11-0,21 l'anno.
  - Scheda Manager: nome e nazionalità (scelti all'inizio), fama, offerte, verifiche, albo d'oro, club allenati, stagioni.
  - Misure (tutti i club, 6.138 stagioni senza rose): esonero 11-12,6% delle stagioni, circa metà a stagione in corso; offerte in corso d'anno in media 2,4 a stagione (716 stagioni), soprattutto da club più forti.
- Prove: `node src/carriera_test.js` (4 processi insieme, qualche minuto con le rose).
- **Carriera a settimane (dicembre 2026, chiesta dall'utente)**: si avanza una settimana alla volta, comprese quelle senza partite; prima il turno europeo, poi il campionato. Testata fissa con settimana, posizione, fiducia e striscia delle settimane vicine; schede Settimana (impegni, confronto con l'avversaria, notizie, prossime, ultime, mini classifica), Calendario, Classifica, Società. Da aggiungere Rosa e Formazione con il collegamento delle rose.
  - `src/agenda.js` ricava tutto dallo stato del mondo: non salva nulla e non cambia i risultati. Prova: `node src/agenda_test.js`.
- **Posti specializzati e moduli nuovi** (26 dicembre 2026, chiesto dall'utente): fatti 4-2-3-1, 4-3-1-2, 3-4-1-2 e 3-4-2-1 con trequartista, mediano, quinti ed esterni alti; il computer sceglie le alternative secondo la rosa; dei moduli classici cambia solo il 3-5-2, con due quinti sulle fasce. Le due punte sono centrali e alla pari, anche nel disegno. Regole in `docs/ROSE.md` § 3 bis, studio e misure in `docs/MODULI.md`.
- **Rosa e Formazione (dicembre 2026)**: due schede nuove nella Carriera. *Rosa*: giocatori ordinabili, otto caratteristiche, condizione, morale, media voto, gol, diffide, squalifiche, infortuni. *Formazione*: modulo e undici scelti a mano oppure lasciati allo staff; chi manca è sostituito da solo e poi riprende il posto. La scheda Settimana mostra indisponibili, diffidati, stanchi, marcatori e voti. Una sola logica, in `campo.js` (`Carriera.rosa`, `Carriera.schiera`, `W.mio.nov`): la pagina mostra soltanto. Si usa il **valore medio dell'undici**, sulla scala dei giocatori, non l'Overall di squadra, che è su un'altra scala. **Assist e portieri** (chiesti dall'utente): circa il 70% dei gol ha un assist, secondo ruolo, Passaggio e Tecnica; per i portieri porte inviolate, gol subiti, parate e papere; tutto visibile in cronaca, pagelle, scheda Settimana e scheda Rosa (`docs/ROSE.md` §6). Limite noto: chi è squalificato in campionato resta fuori anche in coppa.
- **Punto di partenza (dicembre 2026)**: la pagina si apre sulla Home (Allena una squadra / Continua / Campionati). La scelta va per nazione, serie e squadra, con forza e obiettivo della società prima di confermare. Se una storia è già cominciata la carriera parte da una nuova, e la vecchia si perde solo alla conferma.

### Suoni della partita — IN PROVA (24 dicembre 2026, `src/suoni.js`, dettagli in `docs/SUONI.md`)

### Finanze e stadio — PRIMA PARTE FATTA (23 dicembre 2026, `src/finanze.js`, `src/stadio_vista.js`, dettagli in `docs/FINANZE.md`)

Dal 25 dicembre 2026 stadi ovali, con pista, per paese e famosi disegnati uno per uno, ampliabili (`docs/FINANZE.md`, «Aspetto degli stadi»). Altri famosi in una sessione dedicata.
- **Deciso dall'utente**: un bilancio con le voci principali, stipendi automatici e sei prezzi dei biglietti; lo stadio conta ma non è l'entrata predominante, perché la manutenzione cresce con la grandezza. Schede Stadio (lavori, biglietti, disegno) e Finanze (cassa, prestito) nella Carriera.
- Elementi dello stadio a livelli toccabili nel disegno, requisiti per serie e coppe (chi non li ha gioca in affitto), tifosi stimati con una forbice, entrate e uscite con i tempi veri (23 dicembre 2026).
- La cassa serve per il mercato (`src/affari.js`, `docs/MERCATO.md`) e per lo stadio.

### Sezione «Mondo» (31 dicembre 2026, chiesta dall'utente)
- Voce fissa del menu (Home, Carriera, Mondo), uguale in tutte le modalità e senza club, solo da guardare: è sempre il mondo della carriera in corso. Quattro parti (`MONDO` in `page.html`): **Campionati**, **Coppe**, **Giocatori**, **Classifiche**.
- **Giocatori**: con un club i valori e le caratteristiche sono le stime dei suoi osservatori (`stimato`, le stesse del mercato); senza club sono esatti.
- **Classifiche** (`renderCla`): club per Elo, forza, salita, discesa e ranking europeo; nazioni e campionati per forza e ranking europeo, con i posti nelle coppe. Forza di una nazione = media dei suoi cinque club più forti; di un campionato = media di tutte le squadre. Il ranking europeo non sta più nella pagina Coppe.
- La carriera tiene solo il proprio club: la scheda «Ranking» (era «Mondo») ha il riquadro del club e il collegamento a tutte le classifiche.

### Modalità Tifoso (31 dicembre 2026, chiesta dall'utente: «il livello ipersemplificato di gioco»; dettagli in `docs/ALLENATORE.md`)
- Si segue un club qualunque senza decidere nulla. Niente fiducia, fama, esonero e offerte. In estate si cambia club. Il passaggio ad allenatore è spento finché non se ne decidono le regole.

### Modalità Allenatore (24 dicembre 2026, `src/direttore.js`, dettagli in `docs/ALLENATORE.md`)
- **Deciso dall'utente**: all'inizio si sceglie anche quanto gestire. **Manager** = tutto, come prima; **Allenatore** = solo la squadra, mentre soldi, stadio e trattative li segue il club con le stesse funzioni. Si cambia solo tra una stagione e l'altra.
- **Non rientra nei piani** (25 dicembre 2026, chiesto dall'utente): in Allenatore si segnalano fino a tre giocatori per finestra, anche da inizio stagione; il club li vende da solo appena apre il mercato.
- La partita è identica nelle due modalità. Tra una partita e l'altra c'è «Vai alla prossima partita», che salta le settimane vuote e si ferma se c'è da decidere.

### Regole di fondo
- **Chi non fa niente peggiora**: lasciare andare le cose fa perdere forza alla squadra.
- **Avviso del mercato** (31 dicembre 2026, chiesto dall'utente): riquadro in cima a Settimana due settimane prima di ogni apertura, la settimana prima, alla prima e all'ultima di mercato (in mezzo una riga), con i dati per decidere cessioni e acquisti; pallino sulla scheda Mercato per tutto il periodo. «Vai alla prossima partita» si ferma la settimana prima dell'apertura. I giocatori messi in vendita restano tali anche nella stagione nuova. Codice: `avvisoMer`, `Affari.arriva`. Non in Tifoso.
- **Crescita a tappe** (25 dicembre 2026, dall'utente): il valore dei giocatori cambia ogni 4 settimane, non solo a fine stagione, per tutte le squadre; il totale annuo resta lo stesso; in estate le squadre del computer si rifanno comprando, non con ritocchi ai giocatori calati (docs/MERCATO.md).
- **La crescita non è una linea retta**: le scelte non hanno sempre effetto positivo; niente palla di neve che porta automaticamente al vertice. Scalata possibile ma lunga (molte stagioni), come Como o Atalanta.
- Le scelte valgono poco per singola partita e molto sulla stagione: la strategia migliore ≈ 3-6 punti a stagione rispetto al giocare sempre equilibrato (da verificare con il banco di prova).
- Scala assoluta e nessun tetto legato alla lega: una crescita costruita in basso conta anche dopo la promozione.
- Al giocatore non si spiegano i meccanismi esatti (vuole restare un po' all'oscuro).

### Blasone
Caratteristica del club, lenta (decenni), ricavata dalla storia vera (titoli, piazzamenti degli ultimi 20-30 anni, Europa, dimensione). Fa da **richiamo debole**: 5% l'anno della distanza tra forza e blasone (vedi §4 e `studi/blasone/`). L'idea iniziale, "una grande in crisi risale in una o due stagioni", non regge sui dati: in Italia succede nel 19% dei casi, in Brasile nel 53%, in Inghilterra nell'83%. La squadra del giocatore costruisce lentamente il proprio blasone (metà strada in circa 23 anni).

### Comandi del giocatore (in ordine di introduzione)
1. **Atteggiamento** per partita (offensivo / equilibrato / difensivo) e comportamento in vantaggio (gestire / chiudere).
2. **Obiettivo della società** calcolato dal banco di prova (salvezza, Europa, titolo) con giudizio a fine stagione ed esonero.
3. **Condizione e turnover** (barra di condizione; ruotare costa forza oggi e la recupera).
4. **Mercato semplice** tra le stagioni (budget per lega e piazzamento; costo crescente quanto più si è forti) e carriera tra le serie.
- **Deciso**: si guida una qualsiasi delle 396 squadre; dopo l'esonero la carriera continua con offerte da squadre più deboli; il mercato arriva per ultimo; coppe e nuove nazioni dopo la carriera.
- Le avversarie non hanno IA: atteggiamento equilibrato e mercato automatico verso la forza storica; in partita due o tre regole (sotto dopo il 70' attacca, sopra di uno nel finale si chiude).

### Partita gestita a tratti
- Il motore è già gol per gol: basta spezzarlo in tratti con lo stato portato avanti (anche l'attesa Gamma).
- **Pause fisse** al 15', 30', 45', 60', 75' + **pausa dopo ogni gol** (disattivabile); recupero aggiunto all'ultimo tratto.
- Comodità: "continua senza fermarti", regola automatica impostabile prima del match (es. "se sono avanti dopo il 75', chiudi").
- Ritmo per quarto d'ora tarato sulla distribuzione reale (più gol nel secondo tempo, ultimo quarto d'ora più carico).
- A ogni pausa: punteggio, minuto, parziali delle altre partite, barra di pressione; effetto di ogni opzione spiegato a parole.

### Ispirazione Championship Manager 93/94
Dalle fonti pubbliche (nessuna analisi del codice, che è proprietario):
- **Stili di gioco a sasso-carta-forbice** (palla lunga, palla a terra, contropiede, gioco diretto, continentale): vantaggio piccolo se scegli lo stile giusto contro quello avversario.
- **Commento testuale a singhiozzo** generato dagli eventi del motore.
- **Premio partita** (spinta temporanea con un costo), **capitano** con influenza (legato alla Qualità).
- **Voti dei giocatori** dopo la partita e all'intervallo (ciclo causa-effetto), **morale e carattere**.
- Da NON prendere: il motore sfruttabile (formazioni da 10-0).
- Perché funzionava: causa-effetto visibile, scelta semplice ma sempre diversa, persone e non numeri, probabilità nascoste.

### Giocatori singoli e database
- **Deciso (dicembre 2026): giocatori inventati e coerenti**, nomi in un file separato e sostituibile. **Varianza ampia dentro ogni squadra**: anche una piccola può avere un giocatore migliore di molti titolari di una grande; è la media a rispecchiare la forza. 20 giocatori, 6 attributi 1-20.
- **Rose reali nel gioco** (23 dicembre 2026, chiesto dall'utente): cominciando una carriera si sceglie tra giocatori reali (già selezionato) e inventati; dopo non si cambia. 159 squadre con la rosa vera (le prime 109, più quattro turche, tre belghe, quattro saudite, due norvegesi, una polacca, quattro argentine, tre statunitensi, tre greche, due scozzesi, due ceche, due danesi, una croata, una serba, una austriaca e altre dodici europee: Sparta Praha, PAOK, Gent, Genk, Başakşehir, AGF, Brøndby, Rapid Wien, Hajduk Split, Hearts, Young Boys, Malmö; più cinque brasiliane: Bahia, Athletico Paranaense, Santos, Atlético Mineiro, São Paulo) (prime serie dei cinque grandi campionati, 5 olandesi, 4 portoghesi, 4 brasiliane), inventate le altre. Funzionamento in `docs/ROSE.md`, dati e regole di compilazione in `studi/rose_reali/LEGGIMI.md`. Lista decisa dall'utente completata, salvo lo Shakhtar (manca il campionato ucraino).
- **Giocatori del mondo** (23 dicembre 2026, chiesto dall'utente): nella modalità Campionati, scheda Giocatori con tutti i giocatori (circa 18 mila), rose reali o inventate a scelta finché non si gioca. Filtri: nome o squadra, paese e serie in cui gioca, nazionalità, ruolo principale (pulsanti con il conto), età, valore, rose reali o inventate. Si ordina per età, valore, prezzo e ognuna delle otto caratteristiche. Valori esatti; niente condizione, morale e statistiche. In Carriera la scheda non c'è, perché lì i valori sono stime (osservatori). I Campionati hanno quindi le rose anche nella simulazione, con marcatori e mercato; una storia già cominciata senza rose le riceve al primo avanzamento.
- **Valore dei giocatori in evidenza** (dicembre 2026, chiesto dall'utente): riquadro colorato in rosa, formazione, mercato e scheda del giocatore. Il colore cambia a ogni punto, uguale per tutti i campionati: viola e blu nelle serie minori, turchese verso 60, verde verso 65-70, giallo a 75, arancio a 80-83, rosso a 87, viola intenso oltre 90; sotto 15 solo il bordo. I gradini larghi sono stati scartati: troppe squadre restavano a tinta unita. Tappe in `VAL`, `valC` e `valB` in `src/page.html`. Dove il valore è una stima degli osservatori il colore segue la stima.
- **Rosa: vendita, morale e fedeltà** (24 dicembre 2026, chiesto dall'utente): cartellino ambra (in vendita) o stellina (punto fermo) subito a destra del nome, nella Rosa e nella tabella della Formazione, non sul campo. **Morale** = il momento, cinque livelli, disegnati come le tacche del telefono (da rosso a giallo caldo a verde, grigie quelle non raggiunte), soglie di `Rosa.parolaMorale`. **Fedeltà** (così si chiama a schermo la voglia di restare, colonna ordinabile) = il legame con la squadra, tre icone (porta con freccia, maglia, cuore), una fascia di 15 punti attorno a 70 (`Affari.legame`); nella scheda del giocatore c'è anche il motivo (`Affari.motivo`), che usa solo ciò che conta davvero in `umori`. Paga e rapporto con l'allenatore non contano, per scelta dell'utente: niente complicazioni. Ogni anno circa un giocatore per rosa vuole cambiare aria anche se gioca e sta bene (`altrove` in `src/affari.js`), senza effetto sul morale. Provato un morale più smorzato e tolto lo stesso giorno: l'utente controlla la variabilità giocando (valori in docs/ROSE.md §5).
- **Tabella della Rosa larga come le altre schermate** (chiesto dall'utente): tre colonne doppie, col significato per i portieri tra parentesi nel titolo: Gol (Subiti), Assist (Inviolate), Rec/90 (Parate/90). Pres · Min = presenze, con i minuti a partita in piccolo. Voto e medie su 90 minuti sono in piccolo e grigio per chi ha meno di 30 minuti per ogni partita della squadra o meno di 270 in tutto (`MINIMO`), ma in ordine stanno con le altre. Minuti, voto (accanto ▲ = ▼: media recente da `g.e` contro quella della stagione, soglia 0,15), MoM, gialli e rossi sono comuni a tutti; le papere si vedono nella scheda del portiere. Le espulsioni della stagione sono in `g.x`. Intestazioni sempre ferme sotto la barra della pagina, anche nelle tabelle che scorrono di lato (`copiaTesta`).
- Gli attributi reali non esistono come dato: vanno generati (per ruolo, età, importanza in rosa).
- **Dati di partenza** in JSON distribuiti col gioco (come i "data disk" di CM); **salvataggio** in IndexedDB, tre carriere, con versione dello schema.
- Schema indicativo: giocatori, contratti, squadre, stagioni_squadra, stagioni_giocatore, partite ed eventi, trasferimenti. Una carriera di 20 stagioni < 10 MB.
- Ciclo dei giocatori: crescita, picco 27-29 anni, declino, ritiro, nuovi giocatori generati; mercato delle squadre CPU. Verifica: 30 stagioni di fila senza deriva (gol, punti del campione stabili).
- Sincronizzazione su Supabase solo in un secondo momento, se serve.

---

## 8. Punti aperti

- Profondità per ogni nazione (proposta al §6, da confermare).
- Screenshot di CM 93/94 dal PC dell'utente: scheda giocatore, tattiche, partita e intervallo (per attributi e opzioni esatti).
- Livelli ClubElo: l'API non risponde dalla sessione cloud, ma si legge la pagina https://clubelo.com/Ranking (tutte le squadre, divise per serie).
- **Superpotenze sottostimate rispetto a ClubElo**: il Paris Saint-Germain (-102 Elo) è stato alzato di 7 punti il 23 dicembre 2026 (la forza, non il blasone: così il vantaggio può calare negli anni), su richiesta dell'utente (`AGGIUNTE` in `leagues.js`, con `ALLUNGO.FRA` portato a 1). Restano Barcelona -84, Real Madrid -51 (le altre grandi entro ~35). Dentro il campionato i punti tornano; nelle coppe si allunga la distanza dalla media della lega (`ALLUNGO` in `coppe.js`).
- Ligue 1: a parità di punti si usa differenza reti e poi gol fatti; il regolamento mette gli scontri diretti prima dei gol fatti.
- Premier e Brasileirão simulati su 20 anni sono più dominati da una sola squadra che nella realtà.
- La partita tra leghe a campo neutro usa `mu` medio delle due leghe: da rivedere quando arriveranno le coppe.

---

## 9. Errori già incontrati (da ricordare)

- **elofootball** usa una scala Elo diversa da ClubElo: non mescolare le fonti.
- ClubElo a volte elenca le neopromosse nella serie vecchia: ricalcolare le medie con le squadre giuste.
- **Penalizzazioni**: usare i punti fatti sul campo.
- Le squadre che cambiano serie sono **selezionate sugli estremi** (fortuna inclusa): ridimensionare la loro stagione vecchia con la persistenza misurata (0,6).
- Nel pannello metodo di `page.html` le stringhe JS sono tra apici singoli: proteggere gli apostrofi (`\'`), altrimenti lo script non parte.
- La forma stagionale va passata esplicitamente (`seasonForm(teams, rng, L.sigma)`): la pagina usava 4 per tutte le leghe, diversamente dal banco di prova (corretto a dicembre 2026).
- Una sola stagione reale è troppo rumorosa per la taratura: usare medie di 3-4 stagioni.
- Verificare sempre la sintassi della pagina generata (`new Function` su ogni `<script>`) prima di pubblicare.

## Fonti principali
- ClubElo: https://clubelo.com (pagine per nazione, medie per livello)
- Classifiche: Wikipedia (stagioni 2023-24 → 2026-27), Sky Sport, calcioetotocalcio.it (statistiche Serie A)
- Opta Power Rankings (classifica dei campionati), elofootball.com (scartato per i livelli)
- Championship Manager 93/94: StrategyWiki, Wikipedia, recensioni e diari della comunità
