# Staff ed effetti delle scelte

> **CONTIENE GLI EFFETTI NASCOSTI.** L'utente ha chiesto di non conoscerli: non riportare nulla di questo file nelle schermate, nei messaggi, nelle immagini o nei commit.

## Che cosa ha chiesto l'utente (dicembre 2026)

Sostituzioni e opzioni più incisive; ogni scelta ha un lato buono e uno cattivo; l'esito è aleatorio, non lineare e prestabilito; niente scelta uguale effetto; nessun limite dichiarato a quanto si può influire. La lettura operativa è della sessione principale.

## Come funziona (`src/effetti.js`)

- `lista(q)` ricava dalle scelte fatte una serie di onde in punti interni di attacco e difesa: inizio, salita, durata, calo, resto. `Campo.nascosti` le somma ai ritmi di gol (`Campo.effetti`). Vale per tutte e due le squadre, solo nella partita seguita.
- **Estrazione** (`tira`): 35% nulla; altrimenti |z|^1,7 per la dimensione `s`, tagliata a 14 punti. Il contesto sposta la probabilità che vada bene (`m`, al massimo ±0,4), non l'esito.
- **Prestabilita**: `World.gen` con partita, lato, mossa e momento. Rifare la stessa mossa dopo aver ricaricato dà lo stesso esito; una mossa diversa ne ha uno suo.
- **Lo staff** usa `medio`: conosce le medie, mai l'estrazione. Conosce però il ritmo di gol vero della gara, giornata di squadra compresa.

| Scelta | Va meglio se | Va peggio se |
|---|---|---|
| Chi entra | Carattere alto, si insegue | prima dell'intervallo, ultimi minuti, poco riposato, fuori ruolo; under 21 più variabile, over 31 meno |
| Togliere un uomo di Carattere 15+ | | quasi sempre un po' di guida persa |
| Più cambi insieme | energia, soprattutto se si insegue | intesa, soprattutto se si è avanti; dal quarto cambio in poi resta un costo |
| Cambio di modulo | sorpresa, se il verso è quello giusto per il punteggio e il modulo nuovo è adatto all'avversaria | ordine nei primi minuti, di più se il modulo è poco provato |
| Offensivo | si insegue, dal 70' circa, squadra superiore, forze fresche | in vantaggio, presto, squadra inferiore: dopo qualche minuto ci si scopre |
| Difensivo | si è avanti, dal 78' circa, squadra inferiore | in parità o sotto, presto, squadra superiore: ci si fa schiacciare |
| Non toccare nulla fino al 66' | si è avanti | si insegue |
| Più di tre atteggiamenti | | confusione |
| Pochi cambi | intesa | panchina scontenta nella ripresa |
| Fuori chi gioca male | undici di Carattere alto | undici di Carattere basso |
| Non cambiare modulo | primo tempo | ultima mezz'ora |
| Giovani entrati a risultato sicuro, Risparmia i titolari | crescita e riposo; undici di Carattere alto | calo di attenzione dal secondo gol di vantaggio |
| Giovani: quando si può, punta su di loro | crescita; undici di Carattere alto | ripresa fragile, soprattutto se si insegue; più ampio con «punta» |
| Fai crescere | crescita concentrata, ingressi più ampi nel bene | ingressi più ampi nel male, un po' di pressione |
| Tieni un cambio | si è avanti | si insegue: la squadra aspetta forze che non arrivano |
| Solo il suo ruolo | primo tempo | ripresa, soprattutto se non si è avanti |
| Anche fuori posto | ripresa, se si insegue | primo tempo e in vantaggio |

- **Giornata** (`giornata`): 1,1 × z × |z| punti di livello, tagliata a 5, meno ampia con Carattere alto. Il voto la contiene per 0,6 e il resto è caso, quindi all'inizio dice poco. Lo staff ne legge 0,45 punti di livello per ogni voto di scarto dai compagni.
- **Stanchezza** (`STANCO`) da 0,5 a 0,75; **atteggiamenti** (`ATT`): offensivo 1,23 / 1,42, difensivo 0,65 / 0,82; dal 1° gennaio 2027 **1,27 / 1,34 e 0,66 / 0,68**, perché difensivo faceva perdere punti anche agli sfavoriti (−0,08 a gara) e offensivo riempiva la porta di gol. Ora, in punti attesi: difensivo +0,07 da sfavoriti e +0,12 avanti di uno a mezz'ora dalla fine; offensivo +0,06 sotto di uno.

- **Nessuna proporzione fissa** (1 gennaio 2027, dall'utente): `ATT` è solo la media, quella che conosce lo staff. `Carriera.pesoAtt` estrae per ogni scelta quanto si spinge, quanto ci si scopre e chi ne approfitta, con una parte che cambia da un tratto all'altro; una scelta può riuscire molto, per niente o al contrario. Vale per le due squadre ed è prestabilito dal seme. Si somma alle onde di `effetti.js`.

## Pesi delle linee (`src/staff.js`)

`PESI`: pochi = punti di stanchezza che servono per uscire; le altre sono punti di classifica aggiunti alla mossa.

## Misure (25 dicembre 2026, `studi/staff`)

Punti a stagione, ± un errore standard, gare accoppiate, due gruppi di carriere di Inter, Torino, Lecce, Palermo dove indicato. Rumore tra una carriera e l'altra maggiore dell'errore dichiarato.

| Confronto | Punti |
|---|---|
| Staff contro nessun cambio ordinario | +3,2 ± 0,3 (prima dell'ultima taratura degli atteggiamenti) |
| Adattare l'atteggiamento dal 60' contro restare equilibrati | da +1,2 ± 0,4 a +2,5 ± 0,5 |
| Atteggiamento scelto dallo staff contro restare equilibrati | +2,5 ± 0,7 |
| Attaccare sempre / difendere sempre | −4,8 ± 1,0 / −7,3 ± 0,9 (prima dell'ultima taratura) |
| Tutto per rimontare | +0,8 ± 0,2 in media; per squadra da −0,3 a +2,3 |
| Proteggi il vantaggio | +0,5 ± 0,2 in media; per squadra da −0,7 a +1,3 |
| Linee rese più incisive (ultima taratura): Pochi −0,3 ± 0,4; Fuori chi gioca male +0,2 ± 0,4; Non cambiare modulo +0,3 ± 0,3; Tieni 0,0 ± 0,1; Solo il suo ruolo +0,3 ± 0,2; Anche fuori posto +0,2 ± 0,3; Giovani e Risparmia 0,0 (prima di raddoppiarne il calo di attenzione) | per squadra da −1,8 a +1,0 |
| Giovani quando si può / punta su di loro | −0,6 ± 0,3 / 0,0 ± 0,4; con due nomi −0,4 ± 0,3 / −0,2 ± 0,4 |

Ingressi di under 23 in tempo per il voto, a gara: 1,8 a risultato sicuro, 2,4 quando si può, 2,9 puntando su di loro; i due scelti insieme 1,5 e 1,9 (squadre con pochi giovani in panchina, prima ottava parte di stagione). Il guadagno di crescita non è stato misurato su stagioni intere.

**Limite aperto**: rimonta e vantaggio in media restano un po' favorevoli rispetto a non fare nulla; diventano neutre o negative secondo squadra e avversaria.

**Il mondo intorno**: gol della partita seguita uguali con effetti accesi e spenti (3,10 e 3,11). Serie A, 8 stagioni per caso, prima e dopo: dispersione dei punti 19,3 ± 0,6 e 19,3 ± 0,7, gol 2,75 e 2,77, campione 88 e 89. Le altre gare non passano da questi effetti.
