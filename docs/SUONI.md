# Suoni della partita (24 dicembre 2026)

Spenti finché l'utente non li accende: pulsante con l'altoparlante accanto a «Avanti», volume in «Opzioni della partita». I file si scaricano solo allora (3,4 MB).

- **Sottofondo continuo** (S1-S4, dissolvenza tra uno e l'altro): non si interrompe mai dall'arrivo allo stadio alla fine. Pieno quando scorrono i minuti, e di più se una squadra spinge; più basso nelle soste, mentre l'utente decide; al minimo nell'intervallo; dopo la fine cala.
- **Cori** (C1-C6) sopra il sottofondo, ogni 8-24 secondi, anche nelle soste, mai sopra una reazione.
- **Eventi**: inizio, gol di casa (boato), gol ospite (nessun file: lo stadio si ammutolisce per qualche secondo), rosso di casa (fischi) o ospite (un coro), giallo (solo fischio), occasione mancata, insieme alla battuta dell'esito, intervallo, fine secondo il risultato, rigori finali. Intervallo = due fischi, fine = tre, identici e ravvicinati (0,42 secondi l'uno, 0,13 di pausa), tutti dal file `lungo`: prima si mescolavano due fischietti diversi. Rigore: un fischio lungo sulla battuta «RIGORE!», poi comincia l'attesa.
- **Tempismo** (24 dicembre 2026): `ATTACCO` salta i secondi di cori in testa ai file, così boato e «ohh» arrivano entro 0,3-0,5 secondi dal testo dell'esito; `largo` abbassa il sottofondo mentre il pubblico reagisce.
- **Attesa** (A1-A5): i secondi prima di un'azione, presi dalle stesse registrazioni; cresce e finisce esattamente con l'esito. Uguale per gol e occasione mancata.
- Il pubblico è sempre quello **di casa**. Il volume della folla dipende dalla capienza dello stadio.
- Scelti dall'utente ascoltandoli: scartati I1, G3, O1, O2, E2, E3, M5; M4 (Mineirão) usato come coro (C6). Non rimetterli.
- A caso tra le varianti, mai due volte di fila la stessa.

Codice: `src/suoni.js` (come suonano), `src/partita_vista.js` (quando). File: `suoni/`, generati da `studi/suoni/genera.py` dagli originali di Freesound. Licenze CC0 e CC BY: gli autori vanno citati (elenco `AUTORI`, mostrato nelle opzioni); se si aggiunge o toglie un file, aggiornarlo.
