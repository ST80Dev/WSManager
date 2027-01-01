# Posti specializzati e moduli nuovi: studio (26 dicembre 2026)

> **Fatti i primi quattro** (scelta dell'utente, 26 dicembre 2026): 3-4-1-2, 4-2-3-1, 4-3-1-2, 3-4-2-1. Gli altri no; quinti anche nel 3-5-2 (chiesto subito dopo), non in 3-4-3 e 5-3-2; il computer sceglie secondo la rosa. Regole in vigore in `docs/ROSE.md` § 3 bis; il resto di questo file, dopo l'esito, è lo studio di partenza.
> Contiene misure di equilibrio: all'utente si parla di posti e moduli, non di quanto pesano sulla partita.

## Esito nel gioco

Perdite di chi si adatta: trequartista C 2, A 3; mediano D 3 (C puro 1 fino al 31 dicembre 2026, poi niente); quinto 1,2; esterno alto C 1,5. Quante volte ogni modulo è il migliore, su 986 rose inventate e 159 reali:

| | 4-4-2 | 4-3-3 | 3-5-2 | 4-5-1 | 5-3-2 | 3-4-3 | 4-2-3-1 | 4-3-1-2 | 3-4-1-2 | 3-4-2-1 |
|---|---|---|---|---|---|---|---|---|---|---|
| inventate | 4% | 9% | 2% | 28% | 15% | 22% | 9% | 3% | 0,6% | 7,5% |
| reali | 0,6% | 30% | 4% | 11% | 20% | 7,5% | 6% | 2,5% | 0% | 18% |

Misure con i quinti anche nel 3-5-2. Nessuno domina. Con i quinti il 3-5-2 è il migliore più di rado nelle rose inventate (prima 10,5%) e un po' più spesso nelle reali (prima 2,5%); le undici squadre reali che lo giocano restano in media alla forza di prima (+0,1 punti interni). 3-4-1-2 e 4-3-1-2 convengono di rado: servono gli uomini giusti in più posti insieme. Restano da fare: moduli veri dei club reali (tutti ancora sui sei classici) e, se servirà, i mediani veri senza il doppio reparto.

**Mediano puro senza perdite** (1 gennaio 2027, scelto dall'utente): un centrocampista puro al centro fa il mediano senza malus; il difensore puro perde ancora 3. Prima il 4-2-3-1 senza nessun malus riusciva all'1% delle rose reali, ora al 55% (inventate dal 3 al 13%); il 4-3-1-2 dal 14 al 31% (inventate dal 14 al 23%). `NORMA` ritarata per questi due moduli con `studi/moduli/norma.js`, a metà tra rose inventate e reali: in livello il 4-2-3-1 sta a −0,1 dalla media dei classici nelle prime e a +0,1 nelle seconde, il 4-3-1-2 entro 0,05. È il modulo migliore per il 4-7% delle rose, il 4-3-1-2 per l'1-3%. Portare i secondi ruoli dal 26 al 45% non sarebbe servito (4-2-3-1 inventate dal 3 al 6%).

## Idea

Un posto specializzato è un **codice nuovo nel campo `l`** del posto, che oggi vale `S C D s d`. Quel codice passa già da `Rosa.POSTI`, `assegna`, `valEsatto`, `forzaDa`, `S.t[i][3]` e dai salvataggi, quindi non serve un dato in più. Il reparto `p` resta D, C o A: pesi del motore, voti, gol e mercato non cambiano. Le caratteristiche dei giocatori non cambiano.

| Codice | Posto | Perfetto | Si adatta, perdendo poco |
|---|---|---|---|
| `t` | trequartista | C con secondo A, o A con secondo C, centrale | C puro (2 punti), A puro (3) |
| `m` | mediano | C con secondo D, o D con secondo C, centrale | C puro (1), D puro (4) |
| `q` `Q` | quinto sinistro, destro | D con secondo C, o C con secondo D, di fascia | D o C puro (1,5) |
| `e` `E` | esterno alto sinistro, destro | A di fascia, anche puro, o C con secondo A | C puro (2) |

Le perdite sono ipotesi da tarare. Il lato si conta a parte, come oggi. Il guadagno sta nel fatto che chi ha due reparti nel posto giusto **non perde nulla**, mentre oggi nel secondo reparto perde da 1 a 4 punti.

## Moduli candidati

Lo schieramento per reparti (D-C-A) conta perché cambi, rossi e mosse tattiche ragionano su quello.

| Modulo | D | C | A | Stessi reparti del |
|---|---|---|---|---|
| 3-4-1-2 | centrali | q, 2 centrali, Q, t | 2 punte | 3-5-2 |
| 3-4-2-1 | centrali | q, 2 centrali, Q | t, punta, t | 3-4-3 |
| 4-2-3-1 | linea a 4 | m, m, t | e, punta, E | 4-3-3 |
| 4-3-1-2 | linea a 4 | centrale, m, centrale, t | 2 punte | 4-4-2 |
| 4-4-1-1 | linea a 4 | linea a 4 | t, punta | 4-4-2 |
| 4-1-4-1 | linea a 4 | m e linea a 4 | punta | 4-5-1 |
| 3-1-4-2 | centrali | m, q, 2 centrali, Q | 2 punte | 3-5-2 |
| 5-4-1 | q, 3 centrali, Q | linea a 4 | punta | nessuno: assetto nuovo |

## Misure (prototipo fuori dal repository, 986 rose inventate e 159 reali)

- **Chi c'è in rosa**, in media: trequartisti 1,7 nelle inventate e 2,9 nelle reali; mediani 1,8 e 0,9; quinti 1,9 e 2,9; esterni alti 3,8 e 5,3. **Senza nemmeno un mediano il 36% delle rose reali**; senza trequartista il 18% delle inventate.
- **Posti coperti da un uomo perfetto**, inventate e reali: trequartista 37-49% e 52-81%; quinto 35-40% e 74-81%; mediano 26-49% e 16-38%; esterno alto 64% e 88%.
- **Quante volte ogni modulo sarebbe il migliore**, dopo aver tolto la media con `NORMA`:

| | 4-4-2 | 4-3-3 | 3-5-2 | 4-5-1 | 5-3-2 | 3-4-3 | 3-4-1-2 | 3-4-2-1 | 4-2-3-1 | 4-3-1-2 | 4-4-1-1 | 4-1-4-1 | 3-1-4-2 | 5-4-1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| inventate | 1,5% | 7% | 9,5% | 14% | 12% | 17,5% | 0,5% | 5% | 9% | 2% | 2% | 5% | 5% | 10% |
| reali | 0,6% | 27% | 2,5% | 6% | 17% | 7% | 0% | 18% | 6% | 2,5% | 0% | 0,6% | 4% | 8% |

- **`NORMA` è indispensabile**: senza, 3-4-2-1 e 3-1-4-2 si scostano dalla media di 1,5-2,7 punti per voce, 3-4-1-2, 4-2-3-1 e 5-4-1 di circa 1.
- **Tempo**: `rapida_test` 41 s con sei moduli, 42 s con quattordici. Nel prototipo le squadre del computer partivano però con i sei moduli di oggi e usavano gli altri solo a partita in corso; sceglierli prima della gara non aggiunge calcoli, perché si calcola solo il modulo scelto.

## Punti del codice da toccare

- **`rosa.js`**: `MODULI`, `LATI`, `POSTI` (codici nuovi, e la posizione nel disegno per ogni posto); `fuoriRuolo` e `fuoriLato` (perdite dei posti specializzati); `INDOLE` e `NORMA` (otto righe, `NORMA` da misurare); `DIFFUSI` (quanto li usa il computer); `lar` (lato e, volendo, secondo reparto dei titolari alla nascita della rosa).
- **`campo.js`**: `insieme` (un perfetto non è «nel secondo ruolo»); `uomo` e `squadra` (avvisi); `adatto` (oggi usa i valori per reparto già pronti); `SCONTRO`; la verifica dei codici nella partita salvata.
- **Moduli con gli stessi reparti**: `sistema` cerca il modulo dal conteggio e prenderebbe sempre il primo. Regola proposta: resta quello in corso, poi quello di partenza, poi quello base. `tattico` e `staff.js` (`diModulo`) scartano i passaggi senza spostare nessuno: per andare dal 4-3-3 al 4-2-3-1 serve una mossa nuova, solo modulo.
- **Proposte**: `tattico` e `diModulo` ordinano chi entra con il lato del posto lasciato, non di quello nuovo. Oggi pesa poco, con i posti specializzati no: va usato il posto d'arrivo.
- **`formazione.js`**: `QUOTA` e `SFALSO` ragionano per numero di uomini nel reparto; un 4-2-3-1 verrebbe disegnato come un 4-3-3. Servono coordinate per posto. Nomi dei posti anche in `partita_vista.js`, dove `mod` ricava il nome del modulo dal conteggio e va sostituito con il modulo vero.
- **`page.html`**: quattordici pulsanti su telefono sono circa quattro righe; meglio raggrupparli per difesa a 3, 4 e 5.
- **Moduli delle squadre reali**: `reali.js` è generato da `studi/rose_reali/gioco.js` con `moduli.txt`, che ha solo i sei di oggi (106 squadre su 159 nel 4-3-3). Le varianti vere vanno riviste squadra per squadra; il 4-2-3-1 è quello che manca di più.
- **Salvataggi**: formato invariato. Le carriere vecchie si aprono; una carriera con un modulo nuovo non si apre con una versione precedente del gioco. L'abitudine (`rosa.k`) prende le voci nuove da sola.

## Rischi di equilibrio

1. **Più scelta conviene a chi sceglie**: l'utente prende il migliore di quattordici, il computer pesca tra tre. Rimedio: alternative del computer scelte tra i moduli più adatti alla sua rosa, non a caso; si calcola una volta l'anno.
2. **3-4-1-2 e 4-4-1-1 non convengono quasi mai** con queste perdite, 3-4-2-1 e 4-3-3 troppo spesso alle rose reali. Da ritoccare con perdite e `NORMA`.
3. **Mediani scarsi nelle rose reali**: 4-2-3-1, 4-1-4-1 e 3-1-4-2 partono svantaggiati. Si può abbassare la perdita del C puro o rivedere il secondo reparto dei mediani veri.
4. **`SCONTRO` passa da 15 a 91 coppie**: scriverle a mano è fragile. Proposta: ogni variante eredita dal modulo base con gli stessi reparti, con poche eccezioni; il 5-4-1 dal 5-3-2.
5. **Abitudine**: passare a una variante dello stesso modulo base dovrebbe costare meno che passare a un modulo estraneo.

## Consiglio

- **Primo gruppo**: 3-4-1-2, 4-2-3-1, 4-3-1-2, 3-4-2-1. Coprono i quattro posti nuovi e sono i più diversi da quelli di oggi.
- **Secondo gruppo**: 5-4-1 (unico assetto davvero nuovo, utile per difendere), 4-1-4-1, 3-1-4-2.
- **Da lasciare fuori**: 4-4-1-1, quasi uguale al 4-4-2.

## Da far scegliere all'utente

1. Quali moduli.
2. Se gli esterni di 3-5-2, 3-4-3 e 5-3-2 diventano quinti anche nei moduli di oggi. È coerente, ma cambia l'equilibrio dei sei.
3. Se il computer sceglie i moduli secondo la rosa.
