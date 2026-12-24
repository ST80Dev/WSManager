# WSManager — note per Claude Code

- Lingua: italiano. Vanilla JS/HTML, nessun framework, nessuna dipendenza npm a runtime.
- `index.html` è GENERATO da `src/build.js`: non modificarlo a mano. Modifica `src/page.html`, `src/engine.js`, ecc. e rilancia `node src/build.js`.
- Pipeline dati: `node src/ratings.js` -> `node src/calibrate.js` (ripetere finché i moltiplicatori ~1) -> `node src/blasone.js` -> `node src/build.js`.
- **Prove: il meno possibile** (deciso dall'utente il 22 dicembre 2026: è un gioco per divertimento, non deve essere perfetto e le prove lunghe sprecano tempo e token). Di norma, anche prima di pubblicare, solo `node src/rapida_test.js` (meno di un minuto) e, se cambia la grafica, uno sguardo alla pagina su telefono. In più, al massimo UNA prova `src/*_test.js` della parte toccata, solo se la modifica è delicata e se dura meno di due minuti.
- Il giro completo (`studi/europa/prove.sh`), `carriera_test`, `rosa_test`, `partita_test`, `campo_test`, `agenda_test` e `decenni` solo se l'utente lo chiede. Niente prove nuove per ogni modifica. Non ripetere una prova già passata.
- **Controllo su GitHub** (`.github/workflows/pubblica.yml`, 24 dicembre 2026): a ogni push verifica che `index.html` corrisponda ai sorgenti e lancia `rapida_test`; il sito si aggiorna da `main` solo se passa. Dopo un push su `main` dire «pubblicato» solo quando «Controllo e pubblicazione» è riuscito. Online vanno solo `index.html` e `stemmi/`: una cartella nuova usata dalla pagina va aggiunta lì.
- Compatibilità delle carriere salvate: sospesa finché l'utente non dice che ha cominciato a giocare sul serio. Niente conversioni nuove.
- Livelli di lega: medie ClubElo (clubelo.com, scala Elo classica: 100 Elo ≈ 10 punti interni). Non usare elofootball.com: scala ~1,6 volte più larga.
- Classifiche: usare i punti fatti sul campo (al netto delle penalizzazioni amministrative).
- Leggere `docs/PROGETTO.md` (stato, decisioni, tabella di marcia, design di gioco) prima di ogni modifica strutturale, e aggiornarlo quando una decisione cambia o un passo è completato.
- Confermare con l'utente prima di cambiamenti strutturali.
