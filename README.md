# WSManager

Simulatore di campionati di calcio con squadre reali, in una sola pagina HTML/JS senza dipendenze.

- Leghe: Serie A e B, Premier League, Championship, League One, League Two, Liga e Segunda, Bundesliga, 2. Bundesliga e 3. Liga, Ligue 1 e 2, Brasileirão e Série B, San Marino.
- Forze delle squadre da gol, punti e storia delle ultime stagioni; livelli delle leghe ancorati alle medie ClubElo.
- Indice 0-100 (Attacco, Difesa, Qualità, Overall); motore partita gol per gol tarato su dati reali.

`index.html` è la pagina giocabile (generata). I sorgenti sono in `src/`: vedi `src/LEGGIMI.md`. Stato, decisioni e tabella di marcia: `docs/PROGETTO.md`.

```
cd src
node ratings.js && node calibrate.js   # ripetere 2-3 volte finché converge
node blasone.js                        # forza storica dei club
node build.js                          # rigenera ../index.html
node test.js                           # banco di prova
```
