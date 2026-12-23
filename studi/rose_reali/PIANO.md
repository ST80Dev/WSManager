# Piano: modalità con le rose reali nel gioco

Stato: **approvato e fatto il 23 dicembre 2026** (risultato in `docs/ROSE.md`). Il mercato tra le squadre è arrivato da `main` (`Mercato.scambi`), quindi il ponte del passo 5 non è servito. Aggiunto su richiesta dell'utente: il livello dei paesi si muove negli anni (`docs/PROGETTO.md`). Misure fatte su `main` 1383dc5.

## Deciso dall'utente
- Niente retrocompatibilità: le carriere salvate possono non funzionare più, nessuna conversione.
- In modalità reale le squadre senza rosa censita hanno giocatori inventati.

## Situazione
- 416 squadre nel gioco: 109 con rosa reale, 307 inventate.
- La curva dei valori è già in `src/rosa.js`: i 2.845 giocatori danno lo stesso identico valore dello studio.
- La partita usa la forza del club più lo scarto di chi manca oggi (`giorno` in `campo.js`): con le rose reali la prima stagione resta tarata com'è.
- Scarto tra rosa reale e forza del club: -1,1 punti in media; oltre 3 per Inter, Lazio, Como, Brighton, Aston Villa, Newcastle (sotto) e Paris Saint-Germain (+5,8).

## Passi
1. **Unire `main`** nel ramo (qui `src/` non è stato toccato).
2. **Dati**: `src/reali.js`, generato da uno script a partire dai profili tarati; circa 160 KB in più su una pagina di 790. Bandiere nuove da `pagina.js` a `src/bandiere.js`. Un solo elenco di squadre: aggiungere un club = aggiungere il suo file e rigenerare.
3. **Creazione**: `W.reali = 1`; `nuova` in `campo.js` prende la rosa reale se c'è, altrimenti `Rosa.genera`. I nomi reali entrano negli esclusi di `nomi.js`, così un inventato non è mai omonimo.
4. **Scelta**: creando una carriera o ricominciando una storia, "Giocatori reali" o "Giocatori inventati"; reali già selezionati. Non si cambia a carriera iniziata. La scelta si vede nella Home.
5. **Fine stagione**
   - `riallinea` riporta la rosa alla forza del club: con lo scarto di oggi il Paris Saint-Germain perderebbe subito qualche stella. Si salva lo scarto iniziale nella rosa e lo si riduce poco alla volta.
   - Oggi chi viene sostituito (1-4 per squadra all'anno) sparisce. In modalità reale passa a un'altra squadra: prima di inventare un nuovo arrivo si cerca tra chi è uscito un giocatore dello stesso ruolo e di valore vicino. È un ponte fino al mercato vero (`docs/MERCATO.md`), che poi lo sostituisce.
   - I ritiri restano per età; al loro posto giovani inventati.
6. **Prove** (regola di CLAUDE.md): `node src/rapida_test.js`, uno sguardo alla pagina su telefono, una misura breve di alcune stagioni (stelle sparite, dimensione delle rose, morale delle panchine lunghe).
7. **Documenti**: `docs/PROGETTO.md` e `docs/ROSE.md`. Pubblicazione su `main` tramite MAIN 1.

## Fuori dal piano
Mercato con trattative, fama iniziale dei giocatori veri, club dei paesi nuovi (si aggiungono al passo 2 quando i loro campionati sono su `main`).
