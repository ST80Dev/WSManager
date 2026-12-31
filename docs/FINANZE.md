# Finanze

Disegno chiuso con l'utente il 22 dicembre 2026. Nel gioco dal 23 dicembre 2026: cassa e stadio (vedi «Nel gioco»), acquisti, cessioni, rifiuti e vendita forzata (`src/affari.js`, dettagli in `docs/MERCATO.md`). Le regole valgono, le cifre sono di partenza e vanno tarate.

## Decisioni dell'utente
- È un manageriale, non un gioco finanziario: le finanze servono solo ad avere un **budget per gli acquisti** e a gestire **stadio e merchandising**, che pesano più del vero. Dal 23 dicembre 2026 lo stadio **non deve essere l'entrata predominante** (vedi manutenzione).
- Niente gestione degli stipendi, niente paracadute per le retrocesse, niente bilancio dettagliato.
- Stadio di partenza: ogni club col suo livello. Si amplia a pezzi (posti, tabellone, copertura, curve, distinti, secondo anello, suite, negozi).
- Prezzi dei biglietti decisi a mano, diversi per qualità del posto (tribuna, distinti, curva; coperto o no; con sedili o no).
- Prestito sì.
- La spesa per lo stadio deve rientrare in fretta, non in molti anni: il giocatore deve vederne l'effetto.
- **Costi di gestione**: una sola voce generica tra le uscite (trasferte, amministrazione, marketing), senza dettagli, che cambia con la serie e con l'andamento.
- **Rifiuti**: un giocatore può rifiutare un club di livello troppo più basso; anche la società venditrice può rifiutare, qualunque sia l'offerta.
- **Nessun tetto alla cassa.**
- **Giovani**: non migliorano per forza. Qualcuno a caso non sboccia; chi gioca poco e rende poco non esprime il potenziale e non aumenta di valore.
- **Premi fissi**, uguali per tutti, non proporzionati a entrate o uscite.
- **Rata del prestito fissa**, non legata all'incasso: chi perde e svuota lo stadio paga lo stesso. **Prestiti brevi e rimborso anticipato** (23 dicembre 2026): due anni bloccavano il gioco troppo a lungo.
- **Schema del bilancio** (dell'utente, 24 dicembre 2026): si parte dalla riserva dell'anno prima; diritti TV e sponsor entrano a inizio anno e pagano quasi tutta la gestione; stadio e premi colmano il resto o creano margine. Il margine di un anno vale meno di un giocatore che migliora la squadra: gli acquisti si pagano soprattutto con le cessioni.
- **Da dove deve venire la soddisfazione** (dell'utente, 24 dicembre 2026): far crescere giovani, usarli per vincere e poi venderli. Restare a un certo livello con sponsor e vittorie scontate non deve arricchire: al massimo tiene in pari. **Non è una regola ferrea** (precisato dall'utente, 24 dicembre 2026): è una strategia possibile in più, non l'unica strada; non va imposta né usata per ritarare tutto il resto.
- **Ringiovanire non dev'essere una strategia fissa** (dell'utente, 25 dicembre 2026): deve costare risultati, e se un ragazzo sboccia o esplode dev'essere molto più incerto. Misurato su sei club, tre stagioni (`studi/finanze/ringiovanire.js`): vendendo 5 titolari da 27 anni in su per 5 ragazzi si perdono 1-5 punti di forza, si risparmia fino a 46 milioni l'anno di stipendi e Inter, Napoli e Porto finiscono con 130-180 milioni invece di 6-15. Correzione affidata alla sessione Valori di mercato (stipendi per età, crescita). Rimisurato dopo la correzione (PR #19) su quattro club: rosa più cassa dopo tre anni, vantaggio di chi ringiovanisce da circa 550 a 425 milioni in tutto. Va letta la somma delle due: la cassa da sola inganna, perché la rosa venduta vale di meno.
- **Rosso**: andare sotto zero durante l'anno è lecito, conta come si chiude. Dopo una chiusura in rosso la proprietà mette un apporto (fino al 10% degli stipendi), nelle due modalità; il resto del debito passa all'anno dopo.
- **Motore dei conti rifatto** (deciso dall'utente, 29 dicembre 2026: niente toppe). Prima lo sponsor si tarava sugli stipendi solo il primo giorno, poi restava quasi fermo mentre gli stipendi seguivano subito la bravura: dal secondo anno i conti andavano alla deriva (Palermo in Allenatore -12,4 milioni a stagione in B).
  - **Contratti** (`F.con`, `firma`): lo stipendio cambia solo in estate, tra -20% e +25% per giocatore; chi arriva firma per quello che vale.
  - **Quanto sostiene la proprietà** (`F.mon`, `sostegno`): ogni estate segue per intero rinnovi, età e cambi di serie; degli stipendi aggiunti sul mercato il 10% se l'obiettivo è mancato, il 35% se è centrato, il 60% con promozione o titolo; di quelli tolti il 35%. Lo sponsor si rifà poi come per un club appena preso, con lo stadio che avrebbe di suo: ciò che l'utente ha costruito resta un guadagno in più.
  - **Anno normale** tra +2% e +14% degli stipendi (`UTILE`, `PROP`), con i costi di gestione veri: quasi nessuno dei 986 club parte in perdita. In rosso si va per risultati e scelte. Stipendi sui ricavi: 48% tra i dilettanti, 55% in terza serie, 71% in seconda, 76% in cima.
  - **Rate degli sponsor** sull'obiettivo normale (`ob.pn`), anche quando in Allenatore se ne chiede uno più ambizioso.
- **Manager: libero ma giudicato** (dell'utente, stessa data). Nessuna vendita decisa dalla società e nessun esonero automatico per i conti. `Finanze.societa`: soddisfatta, prudente, preoccupata, sfiducia, con il motivo. Entra nella fiducia: a ogni verifica 0, 0, -1, -2 punti, la metà con risultati sopra le attese, il doppio sotto; a fine stagione una chiusura in rosso toglie 6 punti per ogni rosso di fila, 6 in più se supera il 10% degli stipendi, metà con l'obiettivo centrato, una volta e mezza se mancato, al massimo 40. Chi lascia un club in rosso perde 3 o 6 punti di fama e riceve meno offerte (`malus`, `strascico`).
- **Budget** (prova chiesta dall'utente): un solo budget, il margine, cioè riserva più utile stimato, cessioni comprese. Un giocatore automatico che spende tutto, 6 club, 2 storie, 5 stagioni:

| Regola | Chiuse in rosso | Rosso oltre il 10% degli stipendi | Tre di fila | Titoli |
|---|---|---|---|---|
| Fino alla cassa | 100% | 58 su 58 | 34 | 4 |
| 100% del budget | 55% | 4 su 56 | 6 | 3 |
| 70% | 32% | 5 su 56 | 4 | 2 |
| 40% | 13% | 3 su 56 | 1 | 1 |
| Club fermo | 4% | 0 su 56 | 0 | 4 |

  Questa prova misurava solo chi spende tutto e non rimedia mai: il tetto al 100% che ne era uscito è stato tolto il 31 dicembre 2026.
- **Acquisti in deficit** (dell'utente, 29 dicembre 2026, ribadito e pubblicato il 31): in Manager il budget è un consiglio, non un divieto. Si può spendere fino alla cassa del momento (`SFORO` = 1), mai oltre, sapendo di dover coprire il deficit entro fine anno con più incassi o vendendo. La scheda del giocatore dice quanto bisogna trovare; chi non rientra ne risponde nella fiducia. Prova con un manager automatico che spende d'estate e a gennaio vende per rientrare (5 club, una storia, 3-5 stagioni): stagioni con acquisti in deficit chiuse in rosso 3 su 12 con tutta la cassa, 4 su 12 con tre quarti; nessuno domina, anzi le squadre di solito si indeboliscono perché devono cedere i migliori.
- **Premi europei alti**: vincere la Champions vale almeno 4-5 volte lo scudetto di Serie A, abbastanza per gran parte di un giocatore sopra 80 (82 = 42 milioni).
- **Terzo anello**: lo stadio può arrivare a 100 mila posti, perché anche i top club abbiano motivo di ampliarlo.
- **Top club**: partono al massimo da 70 mila posti con il secondo anello già presente, anche se quello vero è più grande o ha un terzo anello.
- **Tifosi**: nessun limite basso al numero massimo di spettatori, né nelle serie piccole né tra i top club.
- **Manutenzione dello stadio** (23 dicembre 2026): costo fisso legato alla capienza, pieno o vuoto. Uno stadio grande rende solo se si riempie con continuità: 100 mila posti in un campionato medio o piccolo, pieni solo per le poche gare europee, non devono convenire.

- **Bilancio vero, non dettagliatissimo** (23 dicembre 2026): voci principali, compromesso tra realtà e gioco. La vecchia «quota della società» arricchiva tutti ogni anno ed era incomprensibile. In un anno normale l'utile è piccolo: il mercato si finanzia soprattutto con le cessioni.
- **Stipendi**: una riga automatica, niente contratti. Dopo una retrocessione scendono verso il livello della serie, con un minimo.
- **Economia dei dilettanti** (23 dicembre 2026): a San Marino si gioca quasi gratis e poche migliaia di euro devono bastare per un giocatore. Sotto i 100 mila euro di valore lo stipendio scende più in fretta (`paga`): a San Marino il giocatore medio vale 3.400 euro e ne prende circa 950 l'anno. Club tipico delle serie dilettanti: stipendi 24 mila (cifre riviste il 24 dicembre 2026, vedi «Stipendi»). Tifosi, gestione, manutenzione e lavori ridotti di conseguenza; da Serie C in su cambia poco.
- **Costi di gestione fissi** per serie, non in percentuale: se i ricavi calano deve intervenire l'utente.
- **Tre settori, fasce che nascono con lo stadio** (dell'utente, 26 dicembre 2026): si costruisce su tribuna centrale, distinti e curve (insieme). Uno stadio piccolo ha solo questi tre prezzi; le poltronissime nascono con la tribuna coperta da almeno 3 mila posti in uno stadio da almeno 10 mila (un quinto della tribuna), 2° anello, 3° anello e suite quando si costruiscono. Gli angoli non sono un lavoro a parte: quando i quattro lati sono almeno al 40%, l'aumento di posti delle curve chiude gli angoli, con prezzo e migliorie delle curve. Contano i prezzi del primo anello, gli altri fanno volume. Un settore a poco prezzo si riempie e può togliere clienti agli altri. Posti di qualità costano più manutenzione: 20 mila di qualità quasi come 50 mila semplici.
- **Elementi toccabili** (23 dicembre 2026): bar, luci, campo, spogliatoi, tabellone e negozi si toccano nel disegno, anche nello stadio più piccolo, e si migliorano a livelli con costi proporzionati.
- **Requisiti per giocare in casa**: insieme di posti, copertura ed elementi sopra un certo livello. Chi non è in regola **non è escluso**: gioca in uno stadio in affitto, senza incasso e con meno vantaggio del campo. Una stagione di deroga dopo una promozione, nessuna nelle coppe internazionali. Le squadre del computer sono fuori da queste regole. Nella Discovery League non c'è nessun requisito: si gioca sempre nel proprio stadio.
- **Discovery League** (26 dicembre 2026, deciso dall'utente): il premio d'ingresso è pari ai costi delle sei gare; il 70% dei premi per vittorie e turni va a giocatori e staff (`PARTITA`) e metà dei biglietti in organizzazione (`CASA`), tutto nei costi di gestione. Un costo in proporzione all'incasso e non fisso, così chi perde sempre non va in rosso per aver partecipato.
- **Tifosi e riempimento non esatti**: una forbice e giudizi a parole; i numeri veri si vedono dopo la partita in casa.
- **Soldi cadenzati come nella realtà**: a inizio stagione si vede già quanto c'è per il mercato; costi ogni settimana, premi quando si conquistano. **Colonna «stima a fine anno»** (24 dicembre 2026: tolta il giorno prima, rimessa su sua richiesta): una stima che si corregge ogni settimana con i dati veri, non un risultato già scritto (`stimaAnno`).
- **L'anno può chiudere in utile o in rosso** (23 dicembre 2026) secondo spettatori, classifica e scelte. Senza spettatori si va in rosso.

## Regole
- **Bilancio** (`src/finanze.js`): diritti TV e prima quota degli sponsor a inizio stagione, poi quattro rate alle settimane 15, 25, 35 e a fine stagione (dall'utente, 24 dicembre 2026). Tra i dilettanti 70% subito e rate fisse; salendo, la quota iniziale cala al 60% e ogni rata dipende per tre quarti dalla classifica di quel momento rispetto all'obiettivo (`merito`): piena se è centrato, fino a un quinto in più se si fa molto meglio, un quarto della rata un quarto di classifica più giù; stipendi, gestione e manutenzione ogni settimana; biglietti a ogni gara in casa; premi delle coppe al turno raggiunto, di campionato a fine stagione. La cassa di inizio stagione contiene quindi anche i soldi degli stipendi: il budget è un'altra cifra (`margine`).
  - Sponsor e proprietà (`mercatoSpo`): dal livello del campionato e dal blasone; la proprietà copre quello che manca agli stipendi che sostiene. Dal 29 dicembre 2026 vale «Motore dei conti rifatto» qui sopra.
  - Diritti TV: media di lega dal livello (Serie A 52 milioni, B 7,5, League Two 0,9, Premier 105), metà uguale per tutti e metà secondo il piazzamento dell'anno prima (promossa = ultima, retrocessa = prima; il primo anno, posto previsto).
  - Poi ogni anno: al massimo +5% per i buoni risultati; una cattiva stagione non lo abbassa, perché costa già le rate (niente doppio malus, dall'utente). Solo dove le rate sono fisse, tra i dilettanti, può calare fino all'8%, +20% dopo una promozione, -25% dopo una retrocessione; la crescita si ferma quando lo sponsor supera di un quarto quello di campionato e blasone (contati al massimo 14 punti sopra la lega), e ogni anno ci si avvicina del 5% in su o del 2% in giù. Il tabellone vale +3% per livello. Dimezzata il 24 dicembre 2026: vincendo sempre, l'Inter guadagnava 16 milioni in più in quattro anni di soli sponsor.
  - **Stipendi** (rivisti con l'utente il 24 dicembre 2026): quota del valore per sola bravura a 27 anni (`PAGX`, `PAGQ`): 28% a 3.400 euro, 42% a 21 mila, 80% tra 110 e 800 mila, 76% a 1,6 milioni; da 3,4 milioni in su 0,97 x milioni^0,65. Prima, tra 35 e 50 di overall, lo stipendio superava il valore.
  - **Età** (`ETAX`, `ETAY`, chiesto dall'utente, rivista il 25 dicembre 2026): a parità di bravura x 0,75 fino a 19 anni, 0,86 a 23, 0,98 a 27, massimo 1,05 a 29-32, 0,94 a 34, 0,75 da 38; portieri tre anni dopo. Prima i ragazzi partivano da 0,55 e ringiovanire la rosa conveniva sempre.
  - **Campioni anziani** (chiesto dall'utente il 25 dicembre 2026, `ANZY`): oltre i 32 anni chi vale 80 o più non cala, sale fino a 1,13; tra 70 e 80 l'effetto è graduale. Misurato con crescita e regresso dei giovani su 986 club: stipendi tipici per fascia tra -1% e +5%, quota di club in rosso in un anno normale tra -4 e +2 punti rispetto a prima; nessuno parte con budget sotto zero. Tre stagioni provate solo su pochi club.
  - Dopo la revisione sponsor (`SPV`) e diritti TV delle serie minori sono scesi in proporzione.
  - **Gerarchia** (deciso dall'utente il 23 dicembre 2026): in ordine di bravura (non di paga, così un ragazzo forte non passa per riserva), i primi 3 x 1,45, fino all'11° x 1,2, fino al 16° x 0,75, fino al 20° x 0,4, dal 21° x 0,2. Il totale di una rosa resta in media quello di prima (Serie A -4%, B +8%). Le ultime cinque riserve pesano il 2-4% invece del 10%: la rosa corta fa risparmiare poco e resta una scelta, non la più conveniente per tutti. Se parte un titolare, chi ne prende il posto guadagna di più.
  - Retrocessa: ogni stipendio scende verso 1,5 volte quello tipico della serie, mai sotto il 60%.
  - Promossa (chiesto dall'utente il 25 dicembre 2026, `AUMENTO`): chi resta chiede fino al 20% in più (provato anche 30%: chi sale e scende spesso finiva sotto zero), ma non oltre lo stipendio tipico della nuova serie. Vale finché non si cambia di nuovo serie.
  - Costi di gestione (`gestione`, rivisti con l'utente il 24 dicembre 2026 perché il gioco non diventi facile in alto): fissi dal livello della lega (A 14 milioni, B 3,5), più alti per i club sopra la media di una lega medio-alta, fino a 2,6 volte (Inter 33, Real Madrid 42, Lecce 14). Conta il più alto tra forza e blasone.
  - Ogni gara di coppa internazionale ha un costo, vinta o persa (`costoCoppa`): nei preliminari il 10% della gestione di un anno, al massimo 4.000 euro; le gare della prima fase insieme costano quanto il premio d'ingresso, più 1,5% della gestione a gara. Con zero punti restano solo i biglietti: caso posto dall'utente (lo Shakhtar che domina in casa, perde sempre in Champions e si arricchisce lo stesso).
  - Scartati dall'utente: premi alla rosa in percentuale (uguale a premi più bassi) e costi in proporzione agli stipendi (uguale ad alzarli). Centro medico a livelli: rimandato. Rinnovi automatici e centro sportivo, proposti per frenare la cassa: annullati dall'utente il 25 dicembre 2026, al loro posto valgono stipendi per età, campioni anziani e aumenti da promozione.
  - Riserva iniziale: secondo i conti del club (`salute`, visibile prima di sceglierlo), in prezzi di un giocatore che migliora la squadra (`colpo`, 2 punti sopra la media degli undici più forti): in salute circa 1, in pari mezzo, in difficoltà quasi zero. Per l'utente la salute si misura sulla cassa stimata a fine stagione (`finale`). **Prima stagione** (`quota`, deciso dall'utente il 24 dicembre 2026): la metà, perché i soldi dell'estate sono già nella rosa vera e il mercato apre a gennaio; in più la riserva è alzata quanto serve perché, senza fare nulla, la stima di fine anno sia almeno in pari (`PARI`).
  - Osservatori: spesa scelta dall'utente nella scheda Società, da 0 a 50 milioni l'anno, uguale per tutti i club (`osservatori`, effetto in `docs/MERCATO.md`).
- **Biglietti** (`vendi`): 2 x tifosi persone con disponibilità diverse confrontano qualità e prezzo di ogni fascia e scelgono, o restano a casa. Prezzo giusto = prezzo della lega (A 20 euro) x qualità: suite 7, poltronissime 3,3, tribuna centrale 2,2 (1,925 quando ci sono le poltronissime: il valore totale non cambia), distinti 1,25, curve e angoli 0,8, 2° anello 0,75, 3° 0,55; nel primo anello x 0,5 sui gradoni scoperti, +0,2 con i sedili, +0,3 con la copertura.
- **Prezzi e tifosi**: più cari del giusto, i tifosi calano (fino a -1,2% a gara in casa); popolari e stadio pieno oltre l'80%, crescono (fino a +0,4%).
- **Manutenzione**: tutta fissa, pieno o vuoto, **mai legata agli incassi** (ribadito dall'utente il 24 dicembre 2026: pulizia, apertura e sicurezza si pagano per il pienone). È il conto da fare prima di ampliare. Euro l'anno per posto finito in un campionato come la Serie A: suite 1.300, poltronissime 400, distinti 200, curve 120, 2° anello 75, 3° 55, per un fattore che dipende dalla categoria (`MANL`: San Marino 0,045, Serie C 0,39, B 0,57, A 0,95). Ogni posto costa uguale, vecchio o nuovo (26 dicembre 2026): prima dipendeva dalla grandezza, e tra mille e tremila posti uno aggiunto costava il doppio perché faceva rincarare anche gli altri. In più una spesa fissa per livello di campo, spogliatoi e luci (`CURA`), almeno 2.000 euro l'anno anche nel campetto più piccolo (chiesto dall'utente): campo 1.400, 5.000, 60 mila; spogliatoi 400, 1.000, 6.000, 25 mila; luci 200, 800, 6.000, 20 mila. I posti di troppo ereditati all'inizio (Bari) non si pagano finché restano di troppo.
- **Costi dei lavori** abbassati due volte il 26 dicembre 2026 (`kc`, da 0,28 nelle categorie basse a 0,8 in cima): l'utente fa notare che chi resta uno o due anni in un club, o gioca dove c'è una sola serie, con rientri di 2-5 anni non costruirebbe mai. Con lo stadio pieno (tifosi al 140% dei posti) quasi tutto rientra in circa un anno in basso e in 1-2,5 in alto. Con meno tifosi che posti ampliare non si ripaga; sedili, copertura, bar e negozi sì.
- **Il lavoro adatto al momento rientra in circa un anno** (dell'utente, 26 dicembre 2026: con due anni «non vale la candela» e la scelta tra giocatori e stadio sarebbe finta). Misurato coi prezzi dei biglietti ritoccati dopo il lavoro: a stadio pieno 0,2-1,3 anni (solo gli angoli nelle serie medie 1,8); a stadio mezzo vuoto i posti nuovi non rientrano mai. A comandare il riempimento restano i risultati.
- Il freno non è il costo ma il pubblico: finiti i tifosi, altri posti non rendono. Il tabellone costa almeno 1,2 anni di quello che porta.
- Limite noto: con pochi posti rispetto ai tifosi conviene alzare i prezzi più che ampliare; il freno è il calo dei tifosi.
- Prestito: uno alla volta, rata settimanale fissa. 10 settimane (+2%, fino al 20% di un quinto dei ricavi annui), 25 (+4%, 40%), 50 (+8%, 80%). Si può rimborsare tutto in ogni momento pagando solo il capitale che resta, e chiederne subito un altro.
- Cassa sotto zero: niente acquisti né lavori finché non risale; il prestito si può chiedere.
- Rientro misurato a stadio pieno: 250 posti alla Carrarese 1,2 anni; copertura dei distinti a Lecce 1,8; secondo anello a Bologna 3,5; terzo anello all'Inter 3,7.
- Rifiuto della società: circa un titolare su quattro non è in vendita (rivale diretta, nessun sostituto nel ruolo, uomo simbolo). Si vede prima di offrire e resta uguale per tutta la finestra di mercato.
- Contro la valanga: comprare e vendere con lo stesso motore (`docs/MERCATO.md`), giovani mai sotto 1,05 volte il valore; i migliori chiedono di andare in club più grandi.
- Giovani fino a 23 anni: riuscita nascosta (circa uno su quattro non sboccia, uno su quattro sboccia molto) x minuti giocati x rendimento. Media generale di crescita uguale a oggi, per non spostare i livelli delle leghe.
- Premi (milioni): scudetto 5. Champions 25 in tutto: ingresso 3, vittoria nella fase campionato 0,5 (8 gare), ottavi 2, quarti 3, semifinale 4, finale 4, coppa 5. Europa League 10 (1; 0,2; 0,8; 1,2; 1,6; 1,6; 2,2). Conference 4 (0,4; 0,1 per 6 gare; 0,3; 0,5; 0,6; 0,7; 0,9). Turno preliminare superato 20 mila euro.
- Contro la caduta: tifosi che calano piano, costi che scendono con la serie.
- Pagina Finanze: ricavi, costi, mercato e lavori, prestiti; colonne «finora», «stima a fine anno» e stagione scorsa. Il budget (`margine`) è la cassa stimata a fine stagione.
- Squadre del computer: solo un budget di mercato, nessuno stadio da gestire.

## Stadio
Per l'utente tre settori: tribuna centrale, distinti, curve. Nei dati restano quattro lati e gli angoli, perché servono al disegno e agli stadi famosi. Ogni lato ha posti, sedili, copertura, secondo anello.

**Costo base a posto** `c = max(20, 40 x (posti totali / 1000)^0,65) x kc` euro: cresce con la grandezza dello stadio. È anche un freno alla valanga.

| Pezzo | Costo | Settimane | Condizione |
|---|---|---|---|
| Curve | 0,7 c a posto | 4 | le due insieme |
| Distinti | 1,1 c | 6 | |
| Tribuna centrale | 1,8 c | 8 | |
| Angoli (dentro l'aumento delle curve) | 0,7 c | 6 | quattro lati almeno al 40% |
| Sedili | 0,35 c | 2 | lato chiuso |
| Copertura | 0,5 c | 6 | sedili |
| Secondo anello | 1 c | 12, lato chiuso | sedili, lato al massimo |
| Terzo anello | 1 c | 16, lato chiuso | secondo anello |
| Tabellone (3 livelli) | 5% del valore dello stadio | 2 | |
| Negozi (5 livelli) | 10% | 4 | |
| Bar (chiosco, bar, tavola calda, ristorante) | 5% | 3 | |
| Luci (lampioni, fari, torri, da TV) | 7% | 4 | |
| Campo (spelacchiato, curato, professionale) | 8% | 4 | |
| Spogliatoi (prefabbricato, semplici, moderni, da professionisti) | 5% | 5 | |
| Suite (10 per volta) | 10% | 6 | tribuna coperta, 10 mila posti |
| Copertura totale | 18% | 12 | tutti i settori coperti, angoli compresi |

Bar, luci, campo e spogliatoi: +60% per ogni livello oltre il primo salto, almeno 500 euro. Elementi diversi si possono fare insieme.

**Copertura totale** (chiesta dall'utente il 23 dicembre 2026): un anello unico sopra tutte le tribune, campo aperto. Ogni posto vale il 12% in più, suite escluse, e la manutenzione cresce uguale. Rientro misurato a stadio pieno: 3,5-5,5 anni.

**Requisiti** (`REQ`, `grado`):

| Livello | Posti | Altro |
|---|---|---|
| Dilettanti | – | – |
| Serie C e simili | 1.500 | fari, campo curato, spogliatoi semplici |
| Serie B e simili | 4.500 | tribuna coperta, torri faro, spogliatoi moderni |
| Serie A e simili | 8.000 | tribuna coperta, luci da TV, campo professionale, spogliatoi da professionisti, bar, tabellone |

In affitto (`affitto`): incasso zero e vantaggio del campo ridotto a un terzo. All'inizio tutti i club sono in regola con gli elementi; sette non lo sono per i posti (Carrarese, Pau, Eyüpspor, KFUM, Kristiansund, Kalamata, Deportivo Riestra) e hanno la prima stagione di deroga.

**Forbice dei tifosi** (`forbice`): larga all'inizio, si stringe a ogni gara in casa.

Valore dello stadio = c x posti. Posti per anello: tribuna e distinti 12, 7 e 9 mila; curve 9, 5 e 6 mila; angoli 4 mila in tutto. Totali: 46 mila, 70 mila, 100 mila.

**Tifosi**: il blasone e la serie danno solo il punto di partenza; poi crescono con i risultati, piano ma senza tetto. A stadio troppo grande l'incasso non cresce.

**Partenza**: capienza vera dove si trova (fino a 70 mila), altrimenti stimata da blasone e serie.

**Aspetto** (chiesto dall'utente: 3D curato anche ai livelli bassi, rustico, caratteristico, non banale): assonometria ruotata, disegnata a pezzi con i colori del club; si tocca un lato per vederlo e ampliarlo.
- Sotto 3.500 posti: paese con campanile, casali, cipressi, vigna e grano; gradinate di legno e mattoni, tetto di lamiera color ruggine, campo spelacchiato, chiosco del bar, tabellone di legno.
- Poi: muri intonacati ad archi, palazzi, strada, parcheggio, torri faro.
- Con il secondo e il terzo anello: arena color crema con finestre, più alta a ogni anello (14, 33 e 55 metri); con tre anelli su tutti i lati anche le torri cilindriche, stile San Siro.
- Coperture sospese, senza pilastri in mezzo alle tribune.
- Tabellone in diagonale nell'angolo (provato a metà curva: di lato non si leggeva): appeso al tetto se l'angolo è coperto, sul bordo dell'ultima fila se è scoperto, a terra senza angoli; al terzo livello anche nell'angolo destro. Spalti a tinta unita del club con l'ultima fila del secondo colore, pubblico tenue nelle arene. Luci lungo il bordo del tetto dove c'è la copertura, pali solo dove manca, a ridosso della struttura e rivolti al campo; palazzi ai due lati della strada, muro dello stadio color crema per staccarlo dall'asfalto (23 dicembre 2026).
- **Segnalini** (chiesti dall'utente il 23 dicembre 2026): tondo verde su ogni lato ed elemento che si può migliorare, arancione se ci sono lavori in corso, nessuno se è già al massimo. Il colore non dipende dai soldi: la finestrella mostra sempre tutti i livelli con costo ed effetto (`livelli`).
- Il pubblico disegnato segue il riempimento vero del settore; durante i lavori c'è la gru.

Bozza giocabile: `studi/stadio/bozza.html`. Le funzioni del disegno stanno tra `/* disegno` e `const T0` e non dipendono dal resto della pagina, tranne lo stato `S`.

**Stadi degli altri club** (26 dicembre 2026): regole in `docs/PROGETTO.md`. Da ampliati hanno almeno illuminazione, terreno e spogliatoi della loro categoria o del loro livello (`livello`). Chi prende un club cresciuto trova lo stadio cresciuto; la cassa e gli sponsor si ricalcolano come sempre all'arrivo.

## Nel gioco
- `src/finanze.js`: tutto il calcolo, stato in `W.mio.fin`. `Carriera` lo chiama dopo ogni settimana (`aggiorna`), a fine stagione (`chiudi`) e all'annata nuova (`annata`). Non cambia i risultati delle partite.
- `src/stadio_vista.js`: il disegno. Schede Stadio e Finanze in `src/page.html`.
- Premi di campionato: primo = 31% della quota tipica della lega (Serie A 5 milioni, Serie B 0,8), 2° 70%, 3° 50%, 4° 40%, prima metà 20%, promossa almeno 80%. Coppa nazionale: vinta 30%, finale 12%, semifinale 5%, pagati al turno.
- Tifosi: +0,3% a vittoria, -0,25% a sconfitta; a fine stagione secondo le attese, promozione, titoli ed Europa, al massimo +20%.
- **Stadi veri** (chiesti dall'utente il 23 dicembre 2026): nome e capienza in `src/stadi.js`, dal 25 dicembre 2026 per tutte le 2.113 squadre, anche esterne e di riserva: 2.013 dalle voci o a memoria, 100 con nome verosimile per paese e livello (modelli `PAESI` in `genera.js`; anche una trentina di voci che davano solo la città). Presi in blocco dai riquadri di Wikipedia in inglese (`studi/stadio/capienze.py`, poi `genera.js`); quelli corretti o aggiunti a memoria sono elencati in `genera.js`. Massimo iniziale 70 mila. Forma, sedili e copertura restano stimati dalla grandezza.
- **Aspetto degli stadi** (approvato dall'utente sulle prove, 25 dicembre 2026). Il tipo cambia solo il disegno, mai i numeri, ed è sempre lo stesso per la stessa squadra:
  - `src/stadi_tipi.js`: inglese in mattoni, catino in cemento, arena, sudamericano, Golfo, nordico... secondo paese, posti di partenza e nome; elenco a memoria degli stadi con la pista (`PISTA`). I piccoli restano quelli di sempre.
  - `src/stadi_famosi.js`: progetti uno per uno, con i loro tratti; in testa al file c'è come si scrivono. Tavola di prova: `studi/stadio/tavola.js`.
  - `src/stadio_vista.js`: due costruttori. Quattro lati dritti, oppure la «conca»: una curva (ovale, pista da 400 m, rettangolo smussato) e anelli, muro e tetto a distanza costante. Gli angoli sono quattro varchi che si chiudono quando si costruiscono.
  - **Ampliare uno stadio famoso** (chiesto dall'utente): `F.rif` ricorda posti e anelli di partenza. I posti in più allungano l'ultimo anello, un anello nuovo sta sopra il progetto con un sopralzo in vetro e acciaio, e tetto, torri e piloni si alzano con lui; palchi, luci, tabelloni, negozi e bar si aggiungono come negli altri. Con un ampliamento grosso cambia fisionomia: va bene così.
  - Gli stadi famosi partono con i tetti che hanno davvero (`tet`, `cop`) e con gli angoli; unica eccezione, la tribuna è coperta se il campionato lo chiede, altrimenti il club non sarebbe in regola. Quelli coperti: valgono un po' di più e costano di più di manutenzione. Il massimo iniziale resta 70 mila.
  - **Piazzale** (approvato dall'utente sulle prove, 26 dicembre 2026). Tutto in `src/stadio_vista.js`, da `faseIn` a `impianto`; costi e incassi non cambiano. Cresce in cinque fasi:
    - fino a 1.500 posti campetto con staccionata; fino a 6 mila chioschi e palazzina d'ingresso; fino a 12 mila edificio basso con bar, ingresso e negozio; fino a 25 mila primo impianto moderno; oltre, con i negozi almeno al livello 3, impianto grande.
    - Il livello del bar alza l'ala sinistra, quello dei negozi la destra (maxischermo, secondo volume, vetrate); gli spogliatoi stanno in fondo a destra.
    - Negli stadi in comune (Milan e Inter, Roma e Lazio…) piazzale e bandiere hanno i colori del club che si allena (`S.q`), lo stadio i suoi (`S.c`).
    - Quattro stili dal medio in su (`stileFronte`): 0 vetro e metallo, 1 bianco curvo, 2 mattoni e acciaio, 3 nero spigoloso. Seguono la facciata dello stadio, altrimenti il nome della squadra: sempre lo stesso per la stessa squadra.
    - Dalla terza fase i distinti sono larghi quanto il campo e, con un anello solo, rialzati (`rialzo`) perché si vedano dietro gli edifici. Il nome dello stadio passa sull'atrio.
    - Niente fontane e ombrelloni: l'utente vuole architettura da impianto moderno americano. Prova: `studi/stadio/tavola.js fronte fasi`.
- Senza dato (qualche club di San Marino, squadre B, neopromosse dalle serie non giocate): stima dal blasone, tra 0,8 e 1,1 volte i tifosi.
- Tifosi di partenza: `blasone^0,75 x capienza^0,25`, dove «blasone» sono i tifosi stimati dal blasone.
- Se l'utente cambia squadra, cassa e stadio ripartono da quelli del club nuovo.

## Da risolvere
- Entrate della Serie C e delle altre leghe: misurate solo Premier, Serie A, Serie B, League Two e San Marino.

## Prossimo passo
**Scelta prudente o ambiziosa** a inizio stagione: più soldi dalla proprietà in cambio di un obiettivo più alto (proposta, da confermare). Mercato in 8 passi e voglia di restare sono fatti: `docs/MERCATO.md`.
