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

- **Tabella** (interpolata sul logaritmo): 9 = 2.500; 18 = 4 mila; 30 = 25 mila; 42 = 150 mila; 58 = 1,2 mln; 66 = 4; 74 = 13; 82 = 42; 88 = 85; 92 = 112; 96 = 134; 100 = 150; 104 = 160 (oltre resta 160).
- **a** = ampiezza della fascia / 6 (`AMPV` di `scala.js`): 1 da 72 in su, 0,67 a quota 40, circa 0,4 a San Marino.
- **Gioventù**: 17 anni +6; 19 +4,5; 21 +3; 23 +1,5; 25 +0,5; da 26 zero.
- **Età** (moltiplica): fino a 28 anni 1; 29 0,97; 30 0,93; 31 0,87; 32 0,8; 33 0,74; 34 0,55; 35 0,37; 37 0,18; 39 0,1. Portieri: tre anni più tardi.
- **Ruolo** (moltiplica): portiere 0,65; difensore 0,88; centrocampista e attaccante 1.
- **Fama**, da -1,5 a +4: stagioni passate (`g.h`). Cambia solo a fine stagione.
- **Forma**, da -2,5 a +5: ultimi mesi della stagione in corso. Cambia ogni 4 settimane.
- Fama e forma insieme: da -3 a +6 punti, ma il loro effetto sul prezzo è ridotto (`MODA` 0,45) e mai oltre il 25% (deciso dall'utente): prima potevano raddoppiarlo, e bastava comprare chi era fuori moda e rivenderlo in vetrina (De Cuyper da 32 a 72 milioni restando 82).
- `v` è la **stima pubblica**, non il valore vero (vedi sotto).

### Fama
`1,5 x resa` (stessa formula della forma, punto 2) sulle stagioni passate `g.h`. Una formula sola per le due voci, e un MoM isolato di un difensore non basta a spostare il prezzo. All'inizio chi ha almeno 20 anni riceve stagioni passate finte, tipiche per quanto si stacca dai compagni più un po' di caso (`Mercato.passato`): si consumano da sole. I giocatori reali da 85 in su partono già famosi (+1,3 a 85, +4 da 93).

### Forma (ogni 4 settimane)
1. Presenze, voti e MoM recenti: `recente = 0,75 x recente + ultime 4 settimane`. Pesano soprattutto gli ultimi 3-4 mesi.
2. `resa = (MoM - n x m) / radice(n x m + 1) + (media voto - media del ruolo) / deviazione x n / (n + 8)`, con n = presenze recenti e m = MoM per presenza del ruolo.
3. `sorpresa = resa - 0,13 - 0,50 x stacco`, stacco = quanto vale più dei compagni, in ampiezze, tra -2 e 3. Così il campione che gioca da campione non sale: sale chi fa meglio del previsto.
4. `forma = 2 x sorpresa x min(1, presenze in stagione / 8)`, con al massimo 1,5 punti di cambiamento per volta.

Medie misurate (MoM per presenza; voto; deviazione): P 0,031; 6,26; 0,35. D 0,018; 6,31; 0,31. C 0,039; 6,41; 0,36. A 0,070; 6,18; 0,48.

A fine stagione la forma si azzera: quello che ha fatto passa nella fama.

## Valore stimato e osservatori (chiesto dall'utente il 23 dicembre 2026)
- **Nessuno conosce il valore esatto**, nemmeno dei propri giocatori. `Mercato.stima(g, k)` dà il numero mostrato: cade a caso entro uno scarto massimo attorno al valore vero.
- **Ampiezza**: circa 10 punti fino a 20 anni, 6 a 25-30, un po' di più dopo i 33; meno per chi ha giocato molto ed è famoso; in proporzione all'ampiezza della fascia. L'errore è quasi tutto fisso per giocatore, quindi con gli anni la stima si avvicina al vero senza salti.
- **Prezzi, richieste e offerte nascono dalla stima pubblica** (k = 1), uguale per tutti: dal prezzo non si ricava il valore vero.
- **Osservatori** (scheda Società): sette livelli a prezzo fisso, uguale per tutti i club (deciso dall'utente): 0, 10 mila, 100 mila, 700 mila, 4, 15 e 50 milioni a stagione. Il dubbio resta 1 / 0,85 / 0,7 / 0,55 / 0,4 / 0,2 / 0: all'ultimo si vede il valore esatto. Per i propri giocatori ancora x 0,6. Si paga subito l'intera stagione e la precisione arriva all'istante; salendo durante l'anno si paga la differenza, scendendo si cambia dalla stagione dopo. In estate si rinnova da solo, al livello più alto che la cassa permette. Così non basta pagare durante il mercato. Giocare o fissare un giocatore non cambia la stima.
- **L'intervallo non si mostra mai** (deciso dall'utente il 24 dicembre 2026): ovunque c'è un numero solo, spostato della stessa quantità in tutti i posti (`Campo.scosta`). Anche le caratteristiche mostrate sono stimate (`Mercato.carte`).
- Lo staff, quando sceglie l'undici da solo, usa i valori veri.

## Trattative: un motore solo (approvato dall'utente il 23 dicembre 2026, `src/affari.js`)
Sostituisce le percentuali separate per titolari, riserve, rivali, giovani, troppe cessioni e chi vuole andare via. Ogni trattativa ha due cifre segrete, in volte il valore, uguali quando l'utente compra e quando vende:
- **Minimo di chi vende** = 1 + 0,13 x perdita + 0,08 x momento + caso (±0,05). La perdita dice quanto il giocatore è meglio di chi lo sostituirebbe; sale per l'uomo simbolo e per chi ha fino a 21 anni, scende dopo i 31, per chi vuole andare via e per chi è troppo forte per la squadra. Fino a 21 anni il minimo non va mai sotto 1,05 volte il valore.
- **Massimo di chi compra** = 1 + 0,13 x bisogno + 0,1 x perdita di chi vende + 0,1 x momento + caso (±0,05). Il bisogno dice quanto migliora il titolare più debole nel ruolo.
- **Momento**, da -0,6 a 1: la forma. A fine stagione resta al 70% e si spegne dopo il mercato estivo; prima si azzerava e in estate una grande annata non si vedeva.

**Quando l'utente vende**: la prima offerta è l'88% del massimo, fino al 97% per chi viene da una grande stagione (spesso già sopra il valore). Si accetta, si chiede di più (sale di circa metà della distanza dal massimo) o si aspetta. Chiedendo troppo il club si ritira.
**Quando l'utente compra**: il club chiede il 4-14% più del suo minimo. Si offre l'80%, il 90% o tutto: accetta, fa una controproposta o non risponde. Dopo tre mosse chiude, e può riaprire due passi dopo. Un altro club può arrivare prima.
**Tempi** (chiesti dall'utente): un club resta interessato 1-3 passi, poi cambia obiettivo; può tornare più avanti con un'altra cifra. Una mossa per passo. Nessuno è obbligato a usare tutti gli 8 passi.
**Non trattano**: circa un titolare su cinque, tra quelli difficili da sostituire. Il giocatore rifiuta sempre un club troppo debole.
**Tra le squadre del computer** i rilanci non si simulano: il prezzo mostrato è il valore, spostato da momento e caso (±8%).

Misure: titolare comprato al minimo 1,01 volte il valore (mediana), venduto al meglio 1,01; riserva 0,92 comprando. Prima offerta ricevuta 0,85, in forma 1,0-1,06. Tre stagioni con l'Inter (da 87), forma e fama limitate e valori stimati: gestione tranquilla 88, programma spietato (oltre 20 operazioni l'anno, sempre il migliore al mondo) 94 (era 103).

### Riserve (chiesto dall'utente il 29 dicembre 2026)
- **Chi gioca poco vale meno** (`Mercato.panca`, `minuti`; contatore `g.ri` da 1 a 6): sotto metà delle presenze di chi gioca di più in squadra il valore scende, fino a -20% in circa sei mesi, e risale con lo stesso passo quando torna a giocare. La forma positiva si riduce insieme. Vale per tutte le squadre. Niente fino a 21 anni (i minuti pesano già sulla crescita), graduale fino a 24, portieri x 0,4; fermo durante gli infortuni; conta la quota migliore tra ultimi mesi e stagione, così chi è appena arrivato da titolare non paga subito. Forza e stipendi non cambiano.
- **Chi vende una riserva riceve meno** (`Affari.svendita`): fino al 15%, intero se è in vendita, fuori dai piani o vuole andarsene, metà al massimo se gioca poco e basta. Con due club interessati lo sconto si dimezza, con tre sparisce. Non riguarda titolari e ragazzi fino a 21 anni. Le squadre del computer non mettono in vendita nessuno, quindi quando compri conta solo la prima regola.
- Le due percentuali sono stime: nessun dato reale cercato.
- **Ragazzi arrivati da soli** (`Affari.via`, `Campo.passa`): chi scende al minimo di rosa riceve un ragazzo al posto del venduto. Ora segue le regole dei promossi (non si vende in quella stagione, prezzo pieno solo quando gioca) e i ragazzi veri sono al massimo 3 a stagione, contando i promossi; oltre arrivano riempitivi deboli. Prima erano 5-6 l'anno, rivenduti per circa 50 milioni in cinque anni: era questa la causa per cui rifare la rosa rendeva sempre, non il prezzo delle riserve.
- Misure. Prima offerta rispetto a un pari titolare: riserva 0,68-0,72 (prima 0,85), trattando 0,85-0,90 (prima 1,00), titolare 0,93 e 1,09 come prima. Allenatore che rifà la rosa a ogni finestra, forza in 5 anni rispetto a chi sta fermo, media di 3 storie: Palermo +0,1 (prima +6,4), Lecce +0,7 (+4,2), Modena +0,5 (+3,8), Stoke +2,5 (+7,2). Chi sta fermo: anni in rosso 14% come prima (sei club, anche Carrarese e Murata). Comprare riserve scontate e rivenderle: tolti gli stipendi circa zero (-1,9 / +0,3 milioni in 4 anni), come prima. Pochi passaggi osservati.

### Prestiti (approvati dall'utente il 29 dicembre 2026, solo in uscita)
- Al massimo 4 (`PRESTITI`), a mercato aperto, fino a fine stagione. Nessun richiamo, nessun incasso; lo stipendio lo paga chi lo prende. Decide l'utente, anche in Allenatore.
- Fino a tre club (`Affari.ospiti`) dove sarebbe titolare: mai nella serie dell'utente, uno solo per club, livello non troppo lontano dal suo, prima lo stesso paese.
- Il giocatore passa davvero nell'altra rosa, segnato con `g.pp`: gioca, recupera il valore perso in panchina e cresce secondo i minuti come se fosse rimasto a casa (`Rosa.tappa`). Nessuno lo compra né lo sposta. Il più debole del ruolo lascia quel club, come per un acquisto.
- Rientrano tutti prima di ogni cambio di stagione e quando l'utente cambia club (`Affari.rientri`), anche oltre i 30 in rosa. Il prezzo ridotto dei promossi dal vivaio resta finché non arrivano a 12 presenze.
- Non partono infortunati, chi si ritira e chi lascerebbe la rosa sotto il minimo. Nei club più deboli (Murata) può non esserci nessuno interessato.
- Misura: 9 giovani riserve di cinque club, stesso mondo, valore 61 milioni; dopo un anno 59 in prestito, 68 tenuti in rosa (dove però avevano giocato quasi quanto fuori). Nessun guadagno automatico; campione piccolo.
- Esclusi per ora: prestiti in entrata, richiamo a gennaio, riscatto.

### Collegamenti con le finanze
Regole complete in `docs/FINANZE.md` (ramo `claude/finanze`); formula e prezzo chiesto non cambiano.
- Il giocatore può rifiutare un club di livello troppo più basso, la società può rifiutare qualunque offerta.
- I giovani non migliorano per forza: contano caso, minuti e rendimento. Il +24% l'anno a 17-19 anni resta la media, molto più dispersa. Il premio gioventù resta uguale per tutti: la riuscita è nascosta e non deve leggersi dal prezzo.
- Vendita forzata a 0,8 volte il valore: vedi sotto.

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
- **Campioni oltre i 30 anni** (chiesto dall'utente il 25 dicembre 2026, `CALOC`): da 80 in su il prezzo cala meno con l'età (0,58 a 35 anni invece di 0,37; 0,38 a 37 invece di 0,18; 0,22 da 39 invece di 0,1); tra 70 e 80 graduale.
- Giovani fino a 23 anni (`Mercato.sboccio`): crescita x esito dell'anno x minuti (da 0,35 senza giocare a 1,3 con 25 presenze) x rendimento (0,6-1,5). **Esito dell'anno** (chiesto dall'utente il 25 dicembre 2026: con la crescita costante comprare giovani rendeva sempre): regredisce -1, fermo 0, cresce 0,95, esplode 3,6. Il talento nascosto sposta solo le probabilità: basso 25/40/31/4%, medio 15/35/38/12%, alto 8/27/42/23%. Chi gioca regredisce di meno. Da 74 in su la crescita rallenta anche per l'utente (`SAZIO`). Titolari fissi fino a 21 anni, dopo tre anni: sotto il prezzo pagato il 43-47% (prima 27-30%), 65% da 78 in su (prima 36%); almeno il doppio il 19-28% (prima 26-37%).
- **Esplosione tardiva** (chiesta dall'utente il 29 dicembre 2026; `tardiva` in `rosa.js`): da 25 a 29 anni, portieri fino a 32, circa 2 giocatori su 100 l'anno salgono di altri 5-9 punti. Chi gioca 25 partite la esprime tutta, chi non gioca il 40%; meno ampia sopra 80. Arriva a tappe, senza segnali prima. Per i giovani restano gli esiti dell'anno qui sopra. Vale per tutte le squadre.
- **Crescita a tappe** (chiesta dall'utente il 25 dicembre 2026; `Rosa.tappa`, `Campo.tappa`): la crescita o il calo dell'anno arriva ogni 4 settimane, non più tutto in estate. A ogni tappa si calcola quanto è maturato (`Rosa.matura`: età, e per i giovani dell'utente presenze e rendimento fin lì) e si applica la differenza; `invecchia` in estate aggiunge solo il resto, quindi il totale annuo è quello di prima. Vale per tutte le squadre e per tutte le età. Il caso dell'anno è fissato da giocatore, età e seme della carriera (`casoAnno`), l'arrotondamento da giocatore ed età. In salvataggio `g.u` = punti già ricevuti, `g.w` = valore a inizio stagione (solo squadra dell'utente: è il segno accanto a Val). La squadra dell'utente cambia forza con la rosa (`misura`); anche le altre, in meglio o in peggio, al netto della media della lega (chiesto dall'utente); la quota per i giovani (`QUOTA_GIOV`) resta, il resto (`t.tp`) in estate si toglie (`Campo.estate`) perché quei club si rinnovano sul mercato. Misurato con Lecce e Porto, 3 stagioni, prima e dopo: forza media e ampiezza delle squadre, gol a partita e valori per età in linea.
- **L'estate non cancella le tappe** (deciso dall'utente il 25 dicembre 2026; `tieni` in `campo.js`): per le squadre del computer la forza prevista è solo l'ambizione con cui vanno sul mercato; chi è calato cambia più giocatori (fino a 6), poi la sua forza è quella della rosa che ha davvero. I ritocchi finali servono solo a due correzioni di lega: la media resta ferma e si toglie il vantaggio sistematico che il mercato dà ai più forti. Chi ha più di 30 anni non viene mai fatto risalire. Senza la seconda correzione in 10 anni il divario della Serie A passava da 10 a 20. Misurato su 3 carriere di 10 stagioni, prima e dopo: divario finale Serie A 12,3 e 14,0, Premier 9,9 e 10,7; campioni diversi in 10 anni Serie A 3,0 e 3,7, Premier 3,7 e 4,7; over 30 rimasti nei club calati che in estate guadagnano almeno 2 punti: dal 17% al 3%.
- **Giovani delle squadre del computer** (deciso dall'utente il 23 dicembre 2026): la crescita è loro e non viene tolta se la squadra cala. `Rosa.invecchia` riceve `Mercato.dote` (la stessa riuscita nascosta, senza minuti e rendimento) e `riallinea`/`ritocca` non toccano chi ha fino a 24 anni (`GIOV`): se la squadra sale o scende cambiano gli altri. Metà della crescita imprevista dei titolari giovani resta alla squadra (`QUOTA_GIOV` in `campo.js`, in media zero), il resto lo pagano i compagni. Da 74 in su la crescita rallenta (`SAZIO`), perché i ritocchi non la frenano più. Prima, se la squadra calava, 6 volte su 10 un giovane esploso perdeva almeno metà della crescita. Le squadre B restano alla regola vecchia. Misurato su 3 storie di 10 stagioni, con e senza: forza delle leghe invariata, giocatori da 85 in su da 186 a 226 in media (+20%), da 90 in su da 46 a 57; circa 2 squadre su 100 l'anno non arrivano alla forza prevista per più di un punto.
- Chi si ritira è sostituito da un giovane di 17-20 anni, in media 14 punti sotto l'undici tipico del club (blasone): il vivaio dipende dalla storia, non dalla rosa di oggi.
- Senza interventi la rosa migliorava da sola di circa un punto interno l'anno (Serie A +10 in 12 anni). Con vivaio a -14 e `LOGORIO` 1 una rosa lasciata a sé resta quasi ferma o cala piano.

## Squadre del computer (approvato dall'utente il 23 dicembre 2026)
La forza del club resta il bersaglio della taratura e la rosa la segue, ma ora:
- **Risultati** (`RISULTATI` in `world.js`, `E.sorpresa`): metà della deviazione della scossa annua viene da come è andata la stagione rispetto alla forza, il resto è caso. La scossa totale resta quella misurata sui dati. Conta la sorpresa, non la vittoria: la favorita che vince non si rafforza.
- **Trasferimenti veri** (`Mercato.scambi`): ogni club lascia andare 2-5 giocatori e li sostituisce, ruolo per ruolo, con quelli lasciati dagli altri, di preferenza nello stesso paese. Nessuno viene inventato: i nuovi arrivano solo dal vivaio, al posto dei ritirati. Circa 1.150 passaggi l'anno. Poi `riallinea` fa solo piccoli ritocchi.
- **Metà anno** (chiesto dall'utente il 23 dicembre 2026, `Campo.inverno`): alla fine della settimana 26, da 0 a 2 cambi per club, uno in più per chi va molto meglio o molto peggio del previsto; gli infortunati restano. Conta l'andamento di questa stagione. Chi si rinforza sale davvero e chi vende scende, al massimo 3 punti (deviazione 0,8). L'elenco si vede in Trasferimenti.
- **Tetto**: un club prende al massimo chi sta 1,1 ampiezze sopra il suo undici (circa 6-7 punti), 1,9 dopo una stagione molto sopra le attese, 0,3 dopo un fallimento. La squadra B e quella dell'utente restano fuori.
- **Anziani**: da 31 anni ognuno perde 4 punti l'anno agli occhi di chi compra, quindi scende di livello.

**Equilibrio misurato** (12 anni, grandi cinque leghe, giocatori da 74 in su, all'anno): entrano 37 dalle altre leghe e 92 crescono dentro; escono 7 anziani e 4 più giovani verso le altre leghe, 14 si ritirano e 114 calano. Totale 129 contro 139. Il 62% di chi si trasferisce dopo i 32 anni va in un club più debole, contro il 16% degli altri.
**Valanga**: in 20 anni e tre mondi i giocatori da 80 in su restano 435-485, i divari tra le squadre sono uguali o minori di prima e il club più vincente di Serie A, Premier e Liga prende 8-16 titoli su 20, contro 10-11 prima (un solo mondo di confronto).

## Mercato dell'utente (approvato il 23 dicembre 2026, `src/affari.js`, scheda Mercato)
- **Cerca, tutto l'anno** (chiesto dall'utente): nome o squadra, ruolo, età, valore minimo e massimo (da 10 in su), prezzo massimo, campionato, solo disponibili. Si compra e si vende solo nelle settimane 1-4 e 25-28. **Prima stagione: solo a gennaio** (25-28; deciso dall'utente il 24 dicembre 2026): rose e forze sono tarate sulla stagione vera, e d'estate le squadre del computer sono ferme. Restano ricerca, Fissati e osservatori. Nessuna vendita forzata in quella stagione.
- **Fissati** (chiesto dall'utente): da qualsiasi scheda di giocatore si tocca Fissa; fino a 60. L'elenco mostra squadra, prezzo di oggi e quanto è cambiato il valore da allora. Le schede si aprono da Rosa, ricerca, trasferimenti e classifiche dei giocatori.
- **Punto fermo** (chiesto dall'utente il 24 dicembre 2026, `fermo`): stellina su un proprio giocatore, dalla sua scheda. È solo un promemoria: le offerte arrivano lo stesso. Esclude «in vendita» e resta negli anni finché non lo si toglie.
- **8 passi per finestra**, due a settimana (chiesto dall'utente il 23 dicembre 2026, `passo` e `avanza` in `affari.js`): a ogni passo arrivano offerte nuove, così si compra in base a quello che si riesce a vendere. Chi va avanti di settimana salta il secondo passo.
- **Voglia di restare** (a schermo «Fedeltà»; 0-100, parte da 70; `umori` e `bilancioVoglia`): ogni 4 settimane contano le presenze rispetto al ruolo in squadra, il livello della squadra e il morale; a fine stagione obiettivo, promozione e retrocessione. Sotto 30 il giocatore chiede la cessione, finché non risale sopra 42: il morale resta basso e le offerte arrivano da sole, ma decide sempre l'utente. Dopo una retrocessione la chiedono i più forti, 5-7 in tutto. Dal 24 dicembre 2026 ogni anno circa un giocatore per rosa (5%, metà dopo i 31 anni) vuole andare altrove a prescindere: metà di loro arriva a chiedere la cessione, gli altri ci pensano soltanto; il loro morale non cala per questo.
- **Vivaio dell'utente** (deciso dall'utente il 24 dicembre 2026; `Rosa.primavera`, `Affari.vivaio`, `promuovi`): a ogni inizio stagione dalla seconda, 8 ragazzi di 16-19 anni (uno per ruolo, gli altri dove la rosa è corta); se ne promuovono al massimo 3 entro la settimana 4, gli altri vanno via. Chi si ritira non è più sostituito da solo, se non sotto il minimo (`Rosa.CORTA`): chi resta corto compra. Un promosso non si vende per una stagione e fino a 12 presenze il mercato lo paga dal 35% in su (`g.vv`), se no converrebbe promuovere per rivendere. In modalità Allenatore il ricambio resta automatico.
- **Limite di spesa** (`Finanze.tetto`; dal 31 dicembre 2026): la cassa del momento. Il budget (margine: riserva più utile stimato, cessioni comprese) è un consiglio: oltre si compra in deficit, e la scheda del giocatore dice quanto trovare entro fine stagione. Nel filtro del prezzo «Alla mia portata» resta nel budget, stipendio compreso; «Anche in deficit» arriva alla cassa. Regole e prove in `docs/FINANZE.md`.
- **Limiti**: massimo 30 in rosa; vendendo sotto i 18, o sotto 2 portieri, 5 difensori, 5 centrocampisti e 3 attaccanti, arriva un giovane del vivaio (prima la vendita era vietata, e un club in debito restava bloccato); niente acquisti senza cassa; chi è appena arrivato non si rivende nella stessa finestra, altrimenti si guadagnava comprando riserve e rivendendole subito.
- `Campo.passa` sposta un giocatore: la forza dell'utente cambia subito; chi vende promuove un giovane e resta più debole fino all'estate; chi compra lascia andare il più debole del ruolo.
- **Vendita forzata**: tolta in Manager il 29 dicembre 2026 (dell'utente). Resta solo in Allenatore, per il club in risanamento (`Affari.cedi`, `docs/ALLENATORE.md`).
- **Prezzo e stipendio** (deciso dall'utente il 24 dicembre 2026): negli elenchi il prezzo e, sotto, lo stipendio di un anno intero («+ 2,5 mln € / a»), arrotondati a scalini (`Mercato.scalino`: 1; 1,1 … 1,9; 2; 2,5 … 4,5; 5; 6 … 9), al massimo 11% dal vero. Nella scheda il prezzo è esatto. Lo stipendio mostrato conta l'età di chi arriva, non quella dei compagni che scalano nella gerarchia (`Affari.ingaggio`).
- **Quanto si può spendere**: il Mercato mostra `Finanze.margine`, cioè quanto si può spendere chiudendo comunque la stagione in pari secondo la stima (biglietti compresi), non la cassa, perché TV e sponsor entrano a inizio stagione ma servono per gli stipendi. È una riserva da spendere una volta sola, non un utile annuo. Scheda e filtro «Alla mia portata» contano anche lo stipendio del nuovo fino a fine stagione (`Affari.ingaggio`, con la stima, per non rivelare il valore vero). È un avviso: si può spendere di più se poi si vende.
- **Costo del primo anno** (chiesto dall'utente): in lista, sotto il prezzo, lo stipendio in più fino a fine stagione; nella scheda la somma.
- **Trasferimenti**: i passaggi dell'utente e, dalla seconda stagione, quelli estivi più importanti delle altre squadre.

### Prova con il bilancio nuovo (tre stagioni, giocatori reali)
- Gestione tranquilla, 3-4 acquisti l'anno: Inter da 87 a 90-92 di forza, Bologna da 77 a 81, Lecce da 60 a 62. Conti in pari.
- Gestione spietata, 10-15 cessioni l'anno e sempre l'acquisto migliore al mondo: Inter da 87 a 98, Bologna da 77 a 93. È il limite alto.
- Lecce retrocesso due volte: la cassa resta tra -5 e +35 milioni, senza spirale.

## Aperto
