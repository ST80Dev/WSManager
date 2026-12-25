# World Soccer Manager — sorgenti

Pipeline (Node.js, nessuna dipendenza esterna):

1. `node ratings.js`   calcola le forze delle squadre (da SRC in ratings.js ed eng_data.js) -> ratings.json
2. `node calibrate.js` tara ampiezza e media gol per lega -> calib.json
   (ripetere 1 e 2 due-tre volte finché i moltiplicatori convergono a ~1)
3. `node blasone.js`   forza storica dei club da ../studi/blasone/storia.json -> blasone.json
4. `node build.js`     costruisce la pagina unica ../index.html da page.html + engine.js + dati + bandiere

Verifiche: `node test.js` (banco di prova per lega), `node scorestats.js ITA_A 400` (0-0, gol/gol...),
`LG=ITA_A node check.js` (rimescolamento tra stagioni), `node world_test.js` (calendario, scambi, salvataggi), `node decenni.js` (decenni di fila; circa 30 secondi), `node tails.js 0.72` (goleade).

Per aggiungere un paese: ../docs/NUOVO_PAESE.md. Prova normale: `node rapida_test.js` (20 secondi). Giro completo, solo su richiesta: `bash ../studi/europa/prove.sh cartella POR NED`.

File principali
- carriera.js   carriera dell'utente: partita a tratti, atteggiamento, obiettivo, fiducia, offerte (prove: node carriera_test.js)
- partita_stat.js   statistiche della partita seguita, ricavate senza toccare il risultato (prove: node partita_test.js)
- partita_vista.js  grafica della partita seguita: icone, campo, andamento, barre, tempo che scorre (docs/GRAFICA_PARTITA.md)
- colori.js     colori tipici delle squadre e scelta di due tinte distinte (prove: node colori_test.js)
- impianti.js   nome dello stadio di ogni squadra (generato da studi/stadio/nomi.js)
- sigle.js      sigle di tre lettere dei club, per la cronaca (prove: node sigle_test.js)
- stemmi.js     stemmi dalla cartella ../stemmi, con scudetto disegnato quando mancano
- voti_test.js  prove dei voti dei giocatori durante la partita
- supplementari_test.js  prove di supplementari e rigori giocati a tratti
- nomi.js, rosa.js  giocatori: nomi, caratteristiche, voti, morale, condizione (docs/ROSE.md; prove: node rosa_test.js)
- campo.js      formazioni, cambi, cartellini, infortuni e vita delle rose nella stagione (prove: node campo_test.js)
- assist_test.js  prove di assist e statistiche dei portieri
- agenda.js      partite, notizie e bilanci della carriera settimana per settimana (prove: node agenda_test.js)
- formazione.js  grafica della scheda Formazione: campo, tessere, panchinari
- logo.js       titolo del gioco con il mondo di bandiere e il pallone, inserito da build.js
- world.js      stato di gioco: settimane, spareggi, promozioni, passaggio d'anno, controllo dei salvataggi
- coppe.js      coppe europee: accesso, preliminari, fasce, calendario, tabellone, ranking (prove: node coppe_test.js)
- spareggi.js   playoff, playout e spareggi come partite vere, settimane 47-50
- nazionali.js  coppe nazionali: formati, sorteggi, squadre (docs/COPPE_NAZIONALI.md; prove: node nazionali_test.js)
- coppe_dati.js GENERATO da studi/europa/coppe_dati.py (federazioni, club esteri, fasce 2026-27, modelli di calendario)
- engine.js     motore partita (gol per gol, Dixon-Coles, rallentamento, spinta di chi è sotto, qualità)
- ratings.js    forze squadra: gol + punti, storia, promosse/retrocesse, livelli di lega (ClubElo)
- leagues.js    configurazione leghe (zone, regole, forma stagionale)
- calibrate.js  taratura su dispersione dei punti e media gol reali
- eur_data.js   classifiche di Spagna, Germania, Francia, Portogallo e Olanda, generate da ../studi/europa/genera.py (SOLO=ESP,GER,FRA node calibrate.js tara solo quelle)
- eng_data.js   classifiche inglesi; elo_ef.js dati elofootball (non usati per i livelli: scala diversa)
- page.html     interfaccia; flags/ bandiere flag-icons (MIT)
