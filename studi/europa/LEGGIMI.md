# Studio per i campionati europei (21 dicembre 2026)

- `classifiche.json`: 24 campionati di 17 nazioni, stagioni 2026-27 e 2025-26 (2026 e 2025 per Norvegia e Svezia), da Wikipedia in inglese. Chiave = lega_annoIniziale; righe: squadra, partite, V, N, P, GF, GS. Tutte complete e coerenti (gol fatti = subiti, vittorie = sconfitte).
- `storia_eu.json`: Spagna, Germania, Francia, Portogallo e Olanda dal 2005-06 al 2024-25 (`scarica_storia.py`). `genera.py` ne ricava `src/eur_data.js` e la parte europea di `studi/blasone/storia.json`.
- `fasce_2026-27.json`: fasce e coefficienti UEFA dei 108 club nelle tre coppe.
- `partecipanti_2026-27.json` (`partecipanti.py`): le 237 iscritte vere alle tre coppe, turno e percorso d'ingresso, coefficiente UEFA di chi parte dai preliminari.
- `partite_uefa.json`: 324 partite della fase campionato di Champions, Europa e Conference League 2026-27 giocate finora (`M`), coefficienti delle federazioni (`CO`).
- `scala.py` (numpy, scipy): mette le 108 squadre sulla nostra scala. Punto di partenza: coefficiente della federazione; correzione: risultati europei; ancora: forze note di italiane e inglesi.
- `clubelo_2026-12-21.json`: classifica letta da clubelo.com/Ranking (l'API non risponde, la pagina sì): 79 nazioni, 1480 squadre, divise per serie, con la media di ogni serie. È la fonte principale dei livelli; mancano San Marino e poche neopromosse.
- Script per aggiungere un paese (`scarica_storia.py`, `attuali.py`, `allungo.js`, `club_fuori.py`, `salvataggi_vecchi.js`, `prove.sh`, `pagina.js`): vedi `docs/NUOVO_PAESE.md`.
- `scala.py` resta come controllo indipendente dei livelli e per le squadre che ClubElo non ha. Le forze delle singole squadre vanno prese dai campionati, non da qui: 6 partite sono poche (es. il Bayern risulta sottostimato).
