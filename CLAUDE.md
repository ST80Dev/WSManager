# WSManager — note per Claude Code

- Lingua: italiano. Vanilla JS/HTML, nessun framework, nessuna dipendenza npm a runtime.
- `index.html` è GENERATO da `src/build.js`: non modificarlo a mano. Modifica `src/page.html`, `src/engine.js`, ecc. e rilancia `node src/build.js`.
- Pipeline dati: `node src/ratings.js` -> `node src/calibrate.js` (ripetere finché i moltiplicatori ~1) -> `node src/blasone.js` -> `node src/build.js`.
- Dopo modifiche al motore o ai dati: `node src/test.js` (gol/partita, campione, ultima vs reale) e `LG=ITA_A node src/check.js` (rimescolamento tra stagioni). Se cambiano stagioni, spareggi o salvataggi: `node src/world_test.js` e `node src/decenni.js`. Se cambia la carriera o la partita a tratti: `node src/carriera_test.js`, `node src/agenda_test.js`, `node src/partita_test.js` e `node src/proposte_test.js`. Se cambiano rose o formazione: `node src/rosa_test.js` e `node src/campo_test.js`, `node src/assist_test.js` e `node src/voti_test.js`. Se cambiano le coppe: `node src/coppe_test.js`, `node src/nazionali_test.js` e `node src/supplementari_test.js`. Se cambiano colori o squadre: `node src/colori_test.js` e `node src/sigle_test.js`. Se cambia la forma dei salvataggi, delle rose o delle leghe: `node src/salvataggi_test.js` (le carriere già iniziate sul sito devono riaprirsi; la conversione è in `Carriera.aggiorna`). **Sospeso dal 22 dicembre 2026**: l'utente non ha ancora carriere da conservare, quindi niente conversioni nuove né questa prova finché non dice che ha cominciato a giocare sul serio.
- Mentre si lavora lanciare solo le prove della parte toccata; il giro completo (`studi/europa/prove.sh`) una volta sola, prima di pubblicare.
- Livelli di lega: medie ClubElo (clubelo.com, scala Elo classica: 100 Elo ≈ 10 punti interni). Non usare elofootball.com: scala ~1,6 volte più larga.
- Classifiche: usare i punti fatti sul campo (al netto delle penalizzazioni amministrative).
- Leggere `docs/PROGETTO.md` (stato, decisioni, tabella di marcia, design di gioco) prima di ogni modifica strutturale, e aggiornarlo quando una decisione cambia o un passo è completato.
- Confermare con l'utente prima di cambiamenti strutturali.
