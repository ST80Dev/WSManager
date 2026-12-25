# Coppe nazionali

Una per paese, mai la coppa di lega. Codice in `src/nazionali.js` (formati, sorteggi, squadre), giocate da `src/coppe.js` insieme alle europee. Prove: `node src/nazionali_test.js [anni] [storie]`.

**Regola decisa dall'utente (dicembre 2026)**: una sola coppa per paese, quella nazionale, con i turni veri; si parte dal primo turno vero per cui bastano le squadre del gioco, più qualche nome per completare il tabellone.

| Paese | Coppa | Si parte da | Turni (squadre) | Chi entra dopo | Regole proprie |
|---|---|---|---|---|---|
| Italia | Coppa Italia | inizio | preliminare 8, 32, 16, ottavi 16… | le 8 teste di serie agli ottavi | tabellone fisso; subito rigori fino ai quarti; semifinali A/R |
| Inghilterra | FA Cup | primo turno | 80, 40, 64, 32, 16… | Premier e Championship al terzo turno | sorteggio libero; semifinali in campo neutro |
| Spagna | Copa del Rey | secondo turno | 56, 32, 16… | le 4 di Supercoppa ai sedicesimi | in casa la serie inferiore; semifinali A/R |
| Germania | DFB-Pokal | inizio | 64, 32, 16… | nessuna | primo turno: piccole in casa contro grandi |
| Francia | Coupe de France | trentaduesimi | 64, 32, 16… | nessuna | mai supplementari; in casa chi è due serie più in basso |
| Portogallo | Taça de Portugal | terzo turno | poi 32, 16… | chi gioca in Europa al quarto turno | prima serie in trasferta al terzo turno; semifinali A/R |
| Olanda | KNVB Beker | primo turno | poi 32, 16… | chi gioca in Europa al secondo turno | gara unica anche in semifinale |
| Brasile | Copa do Brasil | quarto turno | 24, 32, 16… | la Série A al quinto turno | A/R dal quinto turno alle semifinali; mai supplementari |
| San Marino | Coppa Titano | inizio | 14, 8, 4, 2 | la detentrice ai quarti | A/R fino alle semifinali |

La finale è sempre gara unica in campo neutro. Le squadre B non giocano. In Portogallo e Olanda il numero del primo turno dipende da quante squadre giocano in Europa.

**Fonti**: voci Wikipedia in inglese delle edizioni 2025-26 e 2026-27 di ogni coppa e voce generale sul regolamento, lette a dicembre 2026.

## Semplificazioni
- **Date**: le coppe occupano solo le settimane lasciate libere dalle europee, quindi alcuni turni cadono qualche settimana prima o dopo il vero. Nessuna squadra ha mai due coppe nella stessa settimana.
- **Accoppiamenti**: il 2026-27 parte con le squadre vere che entrano più avanti (Italia, Spagna, Portogallo, Olanda, San Marino), ma il sorteggio è del gioco.
- **Italia**: le quattro di Serie C del preliminare sono prese tra le più forti della C del gioco, con un po' di sorte.
- **Germania**: entra tutta la 3. Liga (senza squadre B) e le quattro "ultime di 2. Bundesliga" dell'urna bassa sono scelte per forza.
- **Club aggiunti** (`MINORI`): 82 tra Inghilterra, Francia, Portogallo e Olanda; negli altri paesi bastano quelli già nel gioco. Forza fissa: media dell'ultima serie simulata meno 10 punti. I club retrocessi fuori dalle serie valgono al massimo quella media meno 5. Nelle partite hanno colori e scudetto generici.

## Posto in Europa
La vincitrice prende il primo posto dopo quelli di Champions (Europa League, o Conference dove il paese non ne ha). Se è già qualificata a una coppa migliore, il posto va a chi segue in campionato. Vale anche per chi vince da una serie inferiore. Il Brasile è fuori dalle coppe europee.

## Verifica (90 coppe simulate)
Quante volte una squadra di prima serie esce contro una di serie inferiore, e il vero contato dai risultati delle voci 2025-26 e 2026-27:

| | gioco | vero |
|---|---|---|
| Italia | 27% | 6 su 34 (18%) |
| Inghilterra | 16% | 6 su 30 (20%) |
| Spagna | 20% | 19 su 96 (20%) |
| Francia | 25% | 3 su 27 (11%) |
| Portogallo | 28% | 19 su 59 (32%) |
| Olanda | 16% | 4 su 19 (21%) |

I campioni veri sono piccoli: Italia e Francia sembrano un po' più sorprendenti del vero, ma con 34 e 27 gare la differenza può essere caso. Nelle voci il grassetto non indica sempre chi ha passato il turno: contare dal punteggio.

## Salvataggi
Stato in `W.cn`. Se a una carriera già avviata mancano delle coppe (paesi arrivati dopo nel gioco), `Coppe.recupera` le apre e gioca subito i turni delle settimane passate, come già succede per i campionati (dall'utente, 25 dicembre 2026). Vale anche per le coppe degli altri continenti. Prima partivano dalla stagione dopo.

## Turchia, Belgio, Polonia, Norvegia, Arabia Saudita
Tabellone semplice (`gen` in `F`): si parte dai sedicesimi con 32 squadre, la prima serie più i club più forti fuori dalle serie; chi è di serie inferiore gioca in casa. Confrontato con le voci di Wikipedia 2026-27: in Arabia e Polonia i sedicesimi sono proprio così (in Polonia comprese le cinque squadre europee), in Norvegia corrispondono al terzo turno, in Belgio le semifinali sono in due gare. **Semplificazioni**: niente turni prima dei sedicesimi, date diverse dal vero (in Norvegia la coppa vera scavalca l'anno) e in Turchia niente fase a gironi.

## Nuovo paese
Aggiungere una voce in `F` (turni, settimane libere, `mu` e `campo` della prima serie), il sorteggio in `avvia`/`sorteggia`, se serve `VERI` e `MINORI`, e in `src/page.html` la frase in `REGOLE_NAZ`. `nazionali_test.js` segnala un paese senza coppa.

## Paesi del 23 dicembre 2026
Rep. Ceca, Grecia, Austria, Scozia, Danimarca, Croazia, Serbia, Svizzera, Svezia, Argentina (Copa Argentina) e Stati Uniti (US Open Cup): stesso tabellone semplice da 32 della Turchia, non confrontato con i formati veri.
