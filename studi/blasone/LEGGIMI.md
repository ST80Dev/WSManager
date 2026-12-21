# Studio sul blasone (dicembre 2026) — approvato il richiamo al 5%, realizzato in `src/blasone.js` e `src/engine.js` (`evolve`)

Dati: `storia.json`, classifiche 2005-2026 da Wikipedia (Serie A/B, quattro serie inglesi, Série A/B brasiliane; mancano League One e Two 2010-11).
Righe: squadra, partite, V, N, P, GF, GS. Script Python (numpy, scipy): `panel.py`, `dinamica.py`, `crisi.py`.
Scala: Elo equivalente = media della serie (ClubElo, tenuta fissa nel tempo) + scarto dei punti a partita / 0,0041. 100 Elo = 10 punti interni.

## Risultati
- Pesi per prevedere la stagione dopo: ultima 0,39-0,57; storia di 4-11 anni prima 0,10-0,14. L'errore di previsione migliora solo dello 0,3-0,6%.
- Richiamo stimato: **5% l'anno** della distanza dal blasone (non separabile da un blasone fisso o molto lento), scossa annua 41 Elo (~4 punti interni).
- Perdita di verosimiglianza rispetto al 5%: 10% -> 6; 15% -> 19; 25% -> 61; 40% -> 154. Nessun richiamo: 13.
- Senza richiamo la dispersione delle forze cresce senza fine (Italia: 99 -> 174 Elo in 60 anni); con il richiamo si ferma intorno a 115-130.
- Limiti: rumore di stagione fissato a 53 Elo (dal motore), squadre fuori dalle serie coperte messe a un livello convenzionale, livelli delle serie costanti nel tempo.

## Proposta (i valori finali sono in docs/PROGETTO.md §4)
1. Blasone = media dei 22 anni, peso dimezzato ogni 10 anni; da ricalcolare a ogni stagione simulata (si muove lentamente).
2. A fine stagione: forza += 5% x (blasone - forza) + scossa casuale (~4 punti interni), con taratura finale sul motore vero.
3. Verifica su 20 e 60 anni: campioni diversi, titoli della più vincente, dispersione stabile.
