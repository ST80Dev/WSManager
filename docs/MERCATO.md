# Valori di mercato

Disegno deciso con l'utente il 22 dicembre 2026. I valori sono nel gioco (`src/mercato.js`, 23 dicembre 2026); acquisti e cessioni no. Vale per la curva dei valori nuova (`studi/rose_reali/LEGGIMI.md`, ramo `claude/rose-giocatori`).

## Decisioni dell'utente
- Yamal circa 150 milioni; un campione di 30 anni (87-90) circa 80-100; in basso curva molto piatta: i migliori di San Marino qualche decina di migliaia di euro, minimo 2.500.
- Kane ha 33 anni: 60-75 milioni.
- In cima la curva resta piatta: anche i migliori del mondo devono restare raggiungibili.
- La fama è già assegnata all'inizio ai giocatori reali famosi.
- Prezzo chiesto tra 0,8 e 1,6 volte il valore (superato il 23 dicembre 2026: vedi «Valore e prezzo chiesto»).
- Mercato: settimane 1-4 e, a metà anno, 25-28 (la rivalutazione della settimana 24 arriva appena prima).
- Rivalutazione ogni 4 settimane, anche per il mercato di metà anno. Chi fa una stagione sorprendente deve avere un aumento riconoscibile, basato sull'andamento medio recente.

## Formula
`valore = max(2500, tabella(v + a x (gioventù + fama + forma)) x età x ruolo)`

I tre numeri qui sotto sono punti aggiunti a `v`: dove la tabella è piatta (in cima) spostano poco, nelle fasce medie molto. Come moltiplicatori portavano i campioni a 189 milioni.

- **Tabella** (interpolata sul logaritmo): 9 = 2.500; 18 = 4 mila; 30 = 25 mila; 42 = 150 mila; 58 = 1,2 mln; 66 = 4; 74 = 13; 82 = 42; 88 = 85; 92 = 106; 96 = 124; 100 = 140; 104 = 155 (oltre resta 155).
- **a** = ampiezza della fascia / 6 (`AMPV` di `scala.js`): 1 da 72 in su, 0,67 a quota 40, circa 0,4 a San Marino.
- **Gioventù**: 17 anni +6; 19 +4,5; 21 +3; 23 +1,5; 25 +0,5; da 26 zero.
- **Età** (moltiplica): fino a 28 anni 1; 29 0,97; 30 0,93; 31 0,85; 32 0,75; 33 0,65; 34 0,5; 35 0,35; 37 0,18; 39 0,1. Portieri: tre anni più tardi.
- **Ruolo** (moltiplica): portiere 0,65; difensore 0,88; centrocampista e attaccante 1.
- **Fama**, da -1,5 a +4: stagioni passate (`g.h`). Cambia solo a fine stagione.
- **Forma**, da -2,5 a +5: ultimi mesi della stagione in corso. Cambia ogni 4 settimane.
- Fama e forma insieme: da -3 a +6.

### Fama
`1,5 x resa` (stessa formula della forma, punto 2) sulle stagioni passate `g.h`. Una formula sola per le due voci, e un MoM isolato di un difensore non basta a spostare il prezzo. All'inizio chi ha almeno 20 anni riceve stagioni passate finte, tipiche per quanto si stacca dai compagni più un po' di caso (`Mercato.passato`): si consumano da sole. I giocatori reali da 85 in su partono già famosi (+1,3 a 85, +4 da 93).

### Forma (ogni 4 settimane)
1. Presenze, voti e MoM recenti: `recente = 0,75 x recente + ultime 4 settimane`. Pesano soprattutto gli ultimi 3-4 mesi.
2. `resa = (MoM - n x m) / radice(n x m + 1) + (media voto - media del ruolo) / deviazione x n / (n + 8)`, con n = presenze recenti e m = MoM per presenza del ruolo.
3. `sorpresa = resa - 0,13 - 0,50 x stacco`, stacco = quanto vale più dei compagni, in ampiezze, tra -2 e 3. Così il campione che gioca da campione non sale: sale chi fa meglio del previsto.
4. `forma = 2 x sorpresa x min(1, presenze in stagione / 8)`, con al massimo 1,5 punti di cambiamento per volta.

Medie misurate (MoM per presenza; voto; deviazione): P 0,031; 6,26; 0,35. D 0,018; 6,31; 0,31. C 0,039; 6,41; 0,36. A 0,070; 6,18; 0,48.

A fine stagione la forma si azzera: quello che ha fatto passa nella fama.

## Valore e prezzo chiesto
**Un solo metro per comprare e vendere, centrato sul valore** (deciso dall'utente il 23 dicembre 2026: niente scompensi tra acquisti e vendite, niente prezzi gonfiati di partenza). Funzione `metro` in `src/affari.js`, uguale nei due sensi: titolare +5%, riserva -5%, uomo simbolo +10%, stesso campionato +3%, più forte dell'undici che lo compra fino a +12%, oltre 31 anni -10%, caso ±10%; tra 0,8 e 1,35.
- Misurato: titolari in media 1,05-1,07 comprando e 1,05-1,09 vendendo; riserve 0,96-0,98 e 0,99-1,02. Chi aspetta gli 8 passi vende in media a circa 1,10.
- **Fino a 21 anni almeno 1,05 volte il valore**, anche questo nei due sensi. Dieci ragazzi comprati e tenuti due anni, stipendi tolti: prima il Bologna guadagnava 17 milioni scegliendo riserve scontate, ora va circa in pari.
- **Fino a 10 cessioni (e 10 acquisti) per finestra nessuna penalità** (deciso dall'utente: retrocessioni, promozioni e crisi possono richiedere di rifare la rosa). Dall'undicesima 2% a sfavore ciascuna, al massimo 10%; chi aveva chiesto la cessione non conta. Chi vuole andare via vale il 7% in meno.

### Collegamenti con le finanze
Regole complete in `docs/FINANZE.md` (ramo `claude/finanze`); formula e prezzo chiesto non cambiano.
- Il giocatore può rifiutare un club di livello troppo più basso, la società può rifiutare qualunque offerta.
- I giovani non migliorano per forza: contano caso, minuti e rendimento. Il +24% l'anno a 17-19 anni resta la media, molto più dispersa. Il premio gioventù resta uguale per tutti: la riuscita è nascosta e non deve leggersi dal prezzo.
- Cassa ancora sotto zero alla finestra successiva: vendita forzata a 0,8 volte il valore.

## Numeri misurati
- Rose inventate, totale di lega: Premier 10,7 mld; Serie A 6,7; Serie B 625 mln; Serie C 118; League Two 69; San Marino 1,6. Serie A con le rose reali: 5,7 mld (Inter 609 mln, Lecce 63).
- Esempi: Yamal 142-153 mln (96), Kane 62-75 (90), Lautaro 73, Barella 41; titolare medio di A 13, B 1,2, C 170 mila, San Marino circa 4 mila.
- Forma, due stagioni di tutte le leghe, giocatori con almeno 12 presenze a metà anno: metà sta tra -12% e +11%; uno su 20 sale almeno del 40%, uno su 100 almeno del 73%, uno su 20 scende almeno del 23%. In 4 settimane di solito tra -5% e +4%, uno su 20 almeno +19%. Over 88: massimo 155 mln.
- Variazione tipica in un anno per età: +24% a 17-19, circa 0 a 26-28, -20% a 29-31, -40% a 32-34.
- 30 anni: Premier, Serie A e San Marino senza deriva. Serie B raddoppia e League Two sale da 2 a 6 volte, in una prova senza promozioni e retrocessioni: da ricontrollare nel gioco.

Nel gioco (due mondi, `src/mercato.js`): settimana 24, metà dei giocatori tra -12% e +10%, uno su 20 almeno +39%, massimo 150 mln; totale di Serie A 5,9-6,4 mld all'inizio e 6,6-6,8 dopo un anno. La Serie B dopo un anno è salita da 0,6 a 0,8-1,2 mld: da seguire.

## Nel gioco
- `g.e` = [presenze, somma voti, MoM] recenti, `g.o` = forma in punti; il prezzo non si salva, si ricava. `Mercato.rivaluta(W)` a ogni settimana multipla di 4, da `Campo.settimana`.
- `Carriera.rosa(W)` dà `euro` e `spinta` (percentuale dovuta alla forma) per ogni giocatore.
- In pagina: colonna Prezzo nella Rosa, con una freccia se la forma sposta almeno il 10%, valore della rosa intera e riga nella scheda del giocatore.

## Forza della squadra dell'utente (confermato dall'utente il 23 dicembre 2026)
- La forza viene dalla rosa: `Campo.misura(W, nome)` a inizio stagione (undici migliore, riposato, morale neutro). Va richiamata a ogni acquisto o cessione. Niente `riallinea` per la squadra che l'utente tiene; se cambia club, il vecchio torna alla regola delle altre e il nuovo comincia dalla rosa che trova.
- Giovani fino a 23 anni (`Mercato.sboccio`): crescita x riuscita nascosta (un quarto 0,15, metà 1, un quarto 1,8) x minuti (da 0,35 senza giocare a 1,3 con 25 presenze) x rendimento (0,6-1,5). La riuscita viene dall'id del giocatore e non cambia mai.
- **Giovani delle squadre del computer** (deciso dall'utente il 23 dicembre 2026): la crescita è loro e non viene tolta se la squadra cala. `Rosa.invecchia` riceve `Mercato.dote` (la stessa riuscita nascosta, senza minuti e rendimento) e `riallinea`/`ritocca` non toccano chi ha fino a 24 anni (`GIOV`): se la squadra sale o scende cambiano gli altri. Metà della crescita imprevista dei titolari giovani resta alla squadra (`QUOTA_GIOV` in `campo.js`, in media zero), il resto lo pagano i compagni. Da 74 in su la crescita rallenta (`SAZIO`), perché i ritocchi non la frenano più. Prima, se la squadra calava, 6 volte su 10 un giovane esploso perdeva almeno metà della crescita. Le squadre B restano alla regola vecchia. Misurato su 3 storie di 10 stagioni, con e senza: forza delle leghe invariata, giocatori da 85 in su da 186 a 226 in media (+20%), da 90 in su da 46 a 57; circa 2 squadre su 100 l'anno non arrivano alla forza prevista per più di un punto.
- Chi si ritira è sostituito da un giovane di 17-20 anni, in media 14 punti sotto l'undici tipico del club (blasone): il vivaio dipende dalla storia, non dalla rosa di oggi.
- Senza interventi la rosa migliorava da sola di circa un punto interno l'anno (Serie A +10 in 12 anni). Con vivaio a -14 e `LOGORIO` 1 una rosa lasciata a sé resta quasi ferma o cala piano.

## Squadre del computer (approvato dall'utente il 23 dicembre 2026)
La forza del club resta il bersaglio della taratura e la rosa la segue, ma ora:
- **Risultati** (`RISULTATI` in `world.js`, `E.sorpresa`): metà della deviazione della scossa annua viene da come è andata la stagione rispetto alla forza, il resto è caso. La scossa totale resta quella misurata sui dati. Conta la sorpresa, non la vittoria: la favorita che vince non si rafforza.
- **Trasferimenti veri** (`Mercato.scambi`): ogni club lascia andare 2-5 giocatori e li sostituisce, ruolo per ruolo, con quelli lasciati dagli altri, di preferenza nello stesso paese. Nessuno viene inventato: i nuovi arrivano solo dal vivaio, al posto dei ritirati. Circa 1.150 passaggi l'anno. Poi `riallinea` fa solo piccoli ritocchi.
- **Tetto**: un club prende al massimo chi sta 1,1 ampiezze sopra il suo undici (circa 6-7 punti), 1,9 dopo una stagione molto sopra le attese, 0,3 dopo un fallimento. La squadra B e quella dell'utente restano fuori.
- **Anziani**: da 31 anni ognuno perde 4 punti l'anno agli occhi di chi compra, quindi scende di livello.

**Equilibrio misurato** (12 anni, grandi cinque leghe, giocatori da 74 in su, all'anno): entrano 37 dalle altre leghe e 92 crescono dentro; escono 7 anziani e 4 più giovani verso le altre leghe, 14 si ritirano e 114 calano. Totale 129 contro 139. Il 62% di chi si trasferisce dopo i 32 anni va in un club più debole, contro il 16% degli altri.
**Valanga**: in 20 anni e tre mondi i giocatori da 80 in su restano 435-485, i divari tra le squadre sono uguali o minori di prima e il club più vincente di Serie A, Premier e Liga prende 8-16 titoli su 20, contro 10-11 prima (un solo mondo di confronto).

## Mercato dell'utente (approvato il 23 dicembre 2026, `src/affari.js`, scheda Mercato)
- **Cerca, tutto l'anno** (chiesto dall'utente): nome o squadra, ruolo, età, valore minimo, prezzo massimo, campionato, solo disponibili. Si compra e si vende solo nelle settimane 1-4 e 25-28.
- **Fissati** (chiesto dall'utente): da qualsiasi scheda di giocatore si tocca Fissa; fino a 60. L'elenco mostra squadra, prezzo di oggi e quanto è cambiato il valore da allora. Le schede si aprono da Rosa, ricerca, trasferimenti e classifiche dei giocatori.
- **Prezzo chiesto**: `metro`, vedi «Valore e prezzo chiesto». Niente rilanci.
- **Rifiuti**, visibili prima di offrire: il giocatore non viene se sta più di 1,6 ampiezze sopra l'undici dell'utente (circa 10 punti in Serie A), un po' di più o di meno secondo l'ultima stagione; circa un titolare su quattro non è in vendita (uomo simbolo, rivale, nessun sostituto).
- **8 passi per finestra**, due a settimana (chiesto dall'utente il 23 dicembre 2026, `passo` e `avanza` in `affari.js`): a ogni passo arrivano offerte nuove, così si compra in base a quello che si riesce a vendere. Chi va avanti di settimana salta il secondo passo.
- **Offerte**: a ogni passo chi è in vendita ne riceve da 0 a 2, con lo stesso `metro` degli acquisti; ogni tanto ne arriva una non richiesta. Valgono per due passi. Sono sempre gli stessi club, che possono tornare con una cifra diversa.
- Il club che rifiuta può ripensarci a metà finestra.
- **Voglia di restare** (0-100, parte da 70; `umori` e `bilancioVoglia`): ogni 4 settimane contano le presenze rispetto al ruolo in squadra, il livello della squadra e il morale; a fine stagione obiettivo, promozione e retrocessione. Sotto 30 il giocatore chiede la cessione, finché non risale sopra 42: il morale resta basso e le offerte arrivano da sole, ma decide sempre l'utente. Dopo una retrocessione la chiedono i più forti, 5-7 in tutto.
- **Limiti**: massimo 30 in rosa; vendendo sotto i 20, o sotto 2 portieri, 5 difensori, 5 centrocampisti e 3 attaccanti, arriva un giovane del vivaio (prima la vendita era vietata, e un club in debito restava bloccato); niente acquisti senza cassa; chi è appena arrivato non si rivende nella stessa finestra, altrimenti si guadagnava comprando riserve e rivendendole subito.
- Prezzi, rifiuti e offerte sono casuali ma fissi per tutta la finestra (`World.gen` con annata, finestra e giocatore): non si salvano e non cambiano ricaricando.
- `Campo.passa` sposta un giocatore: la forza dell'utente cambia subito; chi vende promuove un giovane e resta più debole fino all'estate; chi compra lascia andare il più debole del ruolo.
- **Vendita forzata**: cassa sotto zero alla fine di due finestre di fila, la società vende a 0,8 il giocatore più economico che copre il debito.
- **Trasferimenti**: i passaggi dell'utente e, dalla seconda stagione, quelli estivi più importanti delle altre squadre.

### Prova con il bilancio nuovo (tre stagioni, giocatori reali)
- Col metro unico (gestione semplice, 2 acquisti e 3-9 cessioni l'anno, un mondo per squadra): Inter da 92 a 101 di forza e cassa da 39 a 93 milioni; Bologna da 78 a 80, cassa da 24 a 20; Lecce da 62 a 62, una retrocessione e una promozione, cassa tra -15 e +6. Le righe sotto sono con i coefficienti di prima.
- Gestione tranquilla, 3-4 acquisti l'anno: Inter da 87 a 90-92 di forza, Bologna da 77 a 81, Lecce da 60 a 62. Conti in pari.
- Gestione spietata, 10-15 cessioni l'anno e sempre l'acquisto migliore al mondo: Inter da 87 a 98, Bologna da 77 a 93. È il limite alto.
- Lecce retrocesso due volte: la cassa resta tra -5 e +35 milioni, senza spirale.

## Aperto
- Le squadre del computer a metà anno (settimane 25-28): per ora si muovono solo in estate.
