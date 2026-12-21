# Studio per i campionati europei (21 dicembre 2026)

- `classifiche.json`: 24 campionati di 17 nazioni, stagioni 2026-27 e 2025-26 (2026 e 2025 per Norvegia e Svezia), da Wikipedia in inglese. Chiave = lega_annoIniziale; righe: squadra, partite, V, N, P, GF, GS. Tutte complete e coerenti (gol fatti = subiti, vittorie = sconfitte).
- `partite_uefa.json`: 324 partite della fase campionato di Champions, Europa e Conference League 2026-27 giocate finora (`M`), coefficienti delle federazioni (`CO`).
- `scala.py` (numpy, scipy): mette le 108 squadre sulla nostra scala. Punto di partenza: coefficiente della federazione; correzione: risultati europei; ancora: forze note di italiane e inglesi.
- Uso previsto: livello delle prime serie al posto di ClubElo (non raggiungibile). Le forze delle singole squadre vanno prese dai campionati, non da qui: 6 partite sono poche (es. il Bayern risulta sottostimato).
