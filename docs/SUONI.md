# Suoni della partita (24 dicembre 2026)

Spenti finché l'utente non li accende: pulsante con l'altoparlante accanto a «Avanti», volume in «Opzioni della partita». I file si scaricano solo allora (3,7 MB).

- **Sottofondo** (S1-S4, dissolvenza tra uno e l'altro): basso e che respira (24 dicembre 2026, l'utente lo trovava «troppo dominante e continuo»). Sale quando una squadra spinge, cala nelle fasi morte, e ogni 4-9 secondi cambia un po' da solo (`fiato`); più basso nelle soste e nell'intervallo. `PARI` pareggia i quattro file; un filtro toglie gli acuti e lo allontana.
- **Compressore in uscita**: solo limite per i gol (soglia -10). Con i valori di fabbrica schiacciava le reazioni e alzava il fondo: era la causa principale del «non si sente altro». Non rimettere quelli.
- **Livelli misurati in uscita** (volume 70, stadio medio): fondo tra -23 e -30 dB quando non reagisce nessuno, «ohh» di casa -11/-12, fischio e reazione a un fallo -14, attesa da circa -30 a -18/-20. Prima fondo -15/-19 e «ohh» -12. Si rimisura con `studi/suoni/ascolta.js`.
- **Cori** (C1-C6) ogni 18-42 secondi, anche nelle soste, mai sopra una reazione.
- **Eventi**: inizio, gol di casa (boato), gol ospite (lo stadio si ammutolisce e si sente l'esultanza del settore ospiti: gli stessi file dei gol, più bassi, senza acuti, circa 5 secondi; chiesto dall'utente il 25 dicembre 2026, prima c'era solo silenzio), rosso di casa (fischi) o ospite (incitamento), occasione mancata, insieme alla battuta dell'esito, intervallo, fine secondo il risultato, rigori finali. Intervallo = due fischi, fine = tre, identici e ravvicinati (0,42 secondi l'uno, 0,13 di pausa), tutti dal file `lungo`: prima si mescolavano due fischietti diversi. Rigore: un fischio lungo sulla battuta «RIGORE!», poi comincia l'attesa.
- **Fatti di passaggio** (24 dicembre 2026), che sfumano dopo 2-3,5 secondi: fallo (fischio, poi proteste se è contro la squadra di casa, incitamento se è a favore), angolo di casa (incitamento), tiro senza pericolo («ohh» breve), giallo (fischio e reazione), cambio di casa (applauso), infortunio (fischio e applauso). Rigore: dopo il fischio esultanza o proteste. Nelle azioni raccontate angolo e punizione suonano sulla prima battuta, mai in modo diverso secondo l'esito.
- **File nuovi**: M6-M8 «ohh» da un'occasione mancata (M2 tolto: rumore continuo), P1-P2 proteste, N1-N3 incitamento. Scelti dalla descrizione e dalla forma dell'onda, non a orecchio: **da confermare dall'utente**.
- **Tempismo** (24 dicembre 2026): `ATTACCO` salta i secondi di cori in testa ai file, così boato e «ohh» arrivano entro 0,3-0,5 secondi dal testo dell'esito; `largo` abbassa il sottofondo mentre il pubblico reagisce.
- **Attesa** (A1-A5): i secondi prima di un'azione, presi dalle stesse registrazioni; cresce e finisce esattamente con l'esito. Uguale per gol e occasione mancata.
- Il pubblico è sempre quello **di casa**. Il volume della folla dipende dalla capienza dello stadio.
- Scelti dall'utente ascoltandoli: scartati I1, G3, O1, O2, E2, E3, M5; M4 (Mineirão) usato come coro (C6). Non rimetterli.
- A caso tra le varianti, mai due volte di fila la stessa.

Codice: `src/suoni.js` (come suonano), `src/partita_vista.js` (quando). File: `suoni/`, generati da `studi/suoni/genera.py` dagli originali di Freesound. Licenze CC0 e CC BY: gli autori vanno citati (elenco `AUTORI`, mostrato nelle opzioni); se si aggiunge o toglie un file, aggiornarlo.
