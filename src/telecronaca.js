/* Telecronaca delle azioni importanti: frasi in due-quattro battute, l'ultima è l'esito.
   Regola prima: le battute prima dell'esito vengono dagli STESSI schemi per gol, parate e tiri fuori, così non si indovina come finisce.
   Non decide nulla: chi segna, chi serve, distanza, esito e cartellini sono quelli della partita. Per i tiri senza gol il nome di chi serve è scelto tra chi è in campo.
   Ogni gruppo di frasi ricorda le ultime usate, anche da una partita all'altra (localStorage), e non le ripete finché non ne ha passate i tre quarti.
   Segnaposto: {n} chi tira, {a} chi serve, {c} altro compagno, {p} portiere avversario, {d} difensore avversario, {s} squadra, {v} avversari, {m} metri.
   I nomi delle squadre vanno senza articolo e mai dopo una preposizione. */
var Telecronaca=(function(){
"use strict";
var F={
/* ---- azione manovrata: avvio ---- */
giro:["{s} fa girare palla con pazienza, {c} cerca il varco…","Manovra avvolgente, {c} apre il gioco sulla fascia…","{c} esce palla al piede dalla difesa e alza la testa…","Lungo possesso, {s} aspetta il momento giusto…","{c} e {a} si scambiano la palla, {v} arretra…","Cambio di gioco di {c}, si accende la fascia opposta…","Tocco di {c}, palla che torna a {a} sulla trequarti…","{c} si abbassa a prendere palla e detta il ritmo…","Triangolo a centrocampo, {s} guadagna campo…","{a} riceve tra le linee e si gira…"],
/* avvio quando la squadra spinge da qualche minuto, e quando invece stava subendo: così il racconto non dice il contrario dell'andamento */
girof:["{s} chiude gli avversari nella loro metà campo…","{v} si chiude davanti all'area, {s} insiste…","{s} continua a premere, {c} cerca il varco…","Altra palla riconquistata da {s}, {c} riparte subito…","{v} non riesce a uscire, {c} rimette dentro…"],
giroc:["{s} mette il naso fuori, {c} porta avanti il pallone…","Finalmente {s} riesce a salire, {c} alza la testa…","{s} respira e prova a costruire con {c}…","{v} lascia campo, {c} ne approfitta…","Sortita di {s}, {a} si propone tra le linee…","{c} recupera palla e {s} riparte con calma…"],
fascia:["{a} punta {d} sulla fascia…","{a} scappa via in velocità sulla corsia…","Sovrapposizione, {a} arriva sul fondo…","{a} finta di rientrare e va sull'esterno…","Palla larga per {a}, c'è spazio…","{a} salta {d} e guarda in mezzo…","{c} allarga per {a}, che ha un metro di vantaggio…","{a} tiene viva una palla che sembrava persa sul fondo…","{d} scivola, {a} ha via libera sulla fascia…","{a} si beve {d} con un tunnel…"],
cross:["Cross teso, {n} attacca il primo palo…","Traversone morbido, {n} sale in cielo…","Palla in mezzo, {n} si stacca da {d}…","Cross a rientrare, {n} arriva a rimorchio…","Pallone sul secondo palo, dove c'è {n}…","{a} pennella per {n}, che anticipa {d}…","Cross di prima, {n} ci va di testa…","Palla alta nel cuore dell'area, {n} contro {d}…","Il cross supera tutti, spunta {n}…","{a} mette dentro, {n} si tuffa…"],
dietro:["{a} arriva sul fondo e la mette dietro per {n}…","Palla arretrata, {n} arriva in corsa…","{a} non crossa, serve {n} a rimorchio…","Tocco all'indietro di {a}, {n} calcia di prima…","{a} attira due uomini e scarica per {n}…","Passaggio rasoterra all'altezza del dischetto, c'è {n}…","{n} finta, lascia scorrere e poi calcia…","{a} vede {n} libero e gliela appoggia…"],
filtro:["Filtrante di {a}, {n} è scattato sul filo del fuorigioco…","{a} infila la difesa, {n} davanti a {p}…","Che palla di {a}! {n} è solo…","Imbucata di {a}, {n} controlla in corsa…","{a} la tocca appena, {n} si trova davanti a {p}…","{n} detta il passaggio, {a} lo vede…","{a} aspetta l'attimo e lancia {n} nello spazio…","{d} sbaglia il fuorigioco, {n} va…","No-look di {a}, {n} è libero in area…","{a} taglia fuori due uomini, {n} punta la porta…"],
lancio:["Lancio di quaranta metri di {a}…","{a} vede il movimento e verticalizza…","Palla lunga di {a} a scavalcare la difesa…","{a} rilancia in avanti, {d} buca l'intervento…","Un solo tocco di {a} e la difesa è tagliata fuori…","{a} prova la giocata lunga, {v} è sbilanciata…"].map(function(x){return x.replace("{v} è sbilanciata","difesa altissima")}),
aggancio:["{n} aggancia al volo, è davanti a {p}…","{n} brucia {d} sullo scatto e calcia…","{n} se la porta avanti di petto…","{n} arriva un attimo prima di {p}…","Il pallone rimbalza, {n} lo colpisce al volo…","{n} resiste alla carica di {d} e tira…","{n} controlla spalle alla porta e si gira…","{n} addomestica il pallone e prende la mira…"],
ripart:["Palla recuperata, {s} riparte in tre contro due…","Contropiede! {a} ha campo davanti…","{c} ruba palla e lancia la ripartenza…","{v} era tutta avanti, {a} vola…","Attacco fermato dall'altra parte, {a} riparte…","{a} intercetta e parte in campo aperto…","Ribaltamento di fronte, {a} corre centralmente…","{c} anticipa tutti, subito palla ad {a}…","Tre passaggi e {s} è già al limite…"],
finerip:["{a} aspetta e serve {n}…","{a} alza la testa, dentro per {n}…","{a} allarga per {n}, che entra in area…","{n} chiede palla sulla corsa, eccola…","Scarico per {n}, {d} non rientra…","{a} finge il tiro e appoggia a {n}…","Due contro uno, {a} dà a {n}…","{n} accompagna l'azione e riceve in area…"],
scambio:["Uno-due tra {n} e {a}…","{n} dà e va, {a} gliela restituisce di tacco…","Dialogo stretto {n}–{a} al limite dell'area…","{a} di prima per {n}, difesa saltata…","{n} appoggia ad {a} e si butta dentro…","Combinazione rapida, {a} libera {n}…","{a} fa da sponda, {n} arriva a rimorchio…","Velo di {c}, {a} serve {n}…"],
/* ---- da solo ---- */
solo1:["{n} prende palla e parte…","{n} salta il primo avversario…","{n} si accentra dalla fascia…","{n} rientra sul piede buono…","{n} riceve spalle alla porta, {d} addosso…","{n} sfida {d} nell'uno contro uno…","{n} porta palla per trenta metri, nessuno lo affronta…","Numero di {n}, che semina {d}…","{n} difende palla con il fisico…","{n} si fa largo tra due maglie…","{n} strappa il pallone a {d}…"],
solo2:["{n} si gira in un fazzoletto e calcia…","{n} sposta il pallone e tira…","{n} salta anche {d}, può concludere…","{n} si apre lo specchio della porta…","Finta di {n}, {d} a terra, tiro…","{n} entra in area e incrocia…","{n} alza la testa, vede {p} fuori posizione…","{n} calcia prima che {d} chiuda…","{n} guadagna mezzo metro, gli basta…","{n} prova la conclusione sul primo palo…"],
errore:["Disimpegno sbagliato di {d}…","Retropassaggio corto di {d}…","{d} si addormenta con il pallone…","Pressing alto, {s} ruba palla sulla trequarti…","Incomprensione tra {d} e {p}…","{p} rinvia male, palla vagante…","{d} perde il controllo al limite dell'area…"],
appr:["{n} ne approfitta e punta la porta…","{n} è il più svelto di tutti…","{n} ci crede e arriva per primo…","Il pallone finisce a {n}, tutto solo…","{n} ringrazia e calcia…","{n} si avventa sul pallone…"],
mischia1:["Pallone alto in area, nessuno riesce a liberare…","Batti e ribatti davanti alla porta…","Rimpallo in area, palla che resta lì…","Cross di {c} ribattuto, il pallone schizza via…","{p} esce ma non trattiene…","Difesa in affanno, {d} rinvia addosso a {c}…","Flipper in area piccola…"],
mischia2:["{n} è lì, a due passi…","{n} ci mette la punta del piede…","{n} si gira nella mischia e calcia…","{n} spunta tra le gambe di tutti…","Sul pallone si avventa {n}…","{n} ci prova in scivolata…","{n} arriva prima di {d}…"],
torre:["Lancio per {a}, che salta più in alto di tutti…","{c} cerca la testa di {a}…","{a} vince il duello aereo con {d}…","Rilancio lungo di {s}, {a} la prolunga…","{a} stoppa di petto, spalle alla porta…"],
sponda:["Torre di {a}, {n} arriva in corsa…","{a} appoggia di testa per {n}…","Sponda perfetta, {n} calcia al volo…","{a} la lascia lì per {n}…","{a} prolunga, {n} si infila alle spalle di {d}…","{a} protegge e scarica, tocca a {n}…"],
/* ---- da lontano ---- */
fuori1:["{s} non trova spazi in area…","Difesa schierata, palla a {n} sulla trequarti…","Respinta corta di {d}, il pallone arriva a {n}…","{n} riceve a {m} metri dalla porta, nessuno esce…","{n} avanza centralmente, la difesa arretra…","{c} appoggia per {n}, che ha spazio…","Pallone che rotola verso {n}, fuori area…"],
fuori1a:["{a} scarica fuori per {n}…","{a} non vede varchi e torna da {n}…","Tocco corto di {a} per {n}…","{a} attira la difesa, {n} è libero al limite…","{a} appoggia, {n} arriva in corsa da dietro…"],
fuori2:["{n} carica il destro…","{n} si coordina e lascia partire il sinistro…","{n} prova da {m} metri…","Botta di {n}…","{n} ci pensa un attimo e calcia…","Tiro a giro di {n}…","{n} esplode il tiro di collo pieno…","{n} vede {p} avanti e ci prova…","{n} calcia di prima intenzione, pallone teso…","Rasoterra di {n}, velenoso…","{n} non ci pensa due volte…"],
/* ---- calci piazzati ---- */
ang1:["Calcio d'angolo per {s}, sale anche la difesa…","Angolo: {c} sistema il pallone sulla lunetta…","Corner conquistato da {c}, area affollata…","Angolo per {s}, spinte e trattenute in area, l'arbitro richiama tutti…","Dalla bandierina, {s} porta sei uomini in area…","Angolo guadagnato con insistenza da {c}, il pubblico si alza in piedi…","{p} sistema i suoi: arriva un calcio d'angolo…"],
ang2a:["{a} dalla bandierina, {n} stacca più in alto di tutti…","Batte {a}, traiettoria tesa sul primo palo, {n} ci arriva…","Corner di {a} a uscire, {n} arriva da dietro…","{a} cerca il secondo palo, {n} è rimasto solo…","Schema: {a} la gioca sul dischetto, dove sbuca {n}…","Angolo corto, poi {a} la mette in mezzo per {n}…","{a} la spizza sul primo palo, {n} è pronto sul secondo…","Palla a rientrare di {a}, {n} si libera di {d}…"],
ang2:["{p} respinge di pugno, il pallone resta in area, {n}…","Nessuno la prende, il pallone cade davanti a {n}…","Mischia furibonda, il pallone arriva a {n}…","{d} la tocca male, {n} è a due passi…","Il primo pallone viene ribattuto, si avventa {n}…","Rimpallo, {n} si ritrova il pallone tra i piedi…"],
ang3:["Il corner viene respinto fuori area, arriva {n}…","{d} libera di testa, ma il pallone è di {n} al limite…","Schema: palla bassa all'indietro, {n} prende la rincorsa…","{p} smanaccia lontano, da fuori c'è {n}…"],
pun1:["Fallo di {d} sulla trequarti, punizione per {s}…","{c} viene steso sulla fascia, punizione pericolosa…","L'arbitro fischia: punizione laterale per {s}…","Fallo ingenuo di {d}, tutti in area per la punizione…","Punizione per {s}, {a} parla con {c} sul pallone…","Trattenuta su {c}: punizione, i saltatori vanno in area…"],
pun2:["{a} la calcia tesa, {n} taglia davanti a {d}…","Pallone di {a} sul secondo palo, {n} è tutto solo…","{a} scodella in area, {n} colpisce…","Traiettoria velenosa di {a}, {n} sfiora…","Schema su punizione: {a} sorprende tutti e trova {n}…","{a} la mette tra difesa e portiere, si tuffa {n}…","{a} alza un pallone morbido, svetta {n}…"],
dir1:["Fallo su {c} al limite: punizione da {m} metri…","{n} si guadagna una punizione da ottima posizione…","Punizione dal limite, {p} sistema la barriera…","Intervento falloso di {d}: punizione centrale per {s}…","Tocco di mano fuori area, l'arbitro indica il punto…"],
dir2:["Sul pallone ci sono {n} e {c}…","{n} posa il pallone e conta i passi…","Barriera a cinque, {n} guarda la porta…","{n} aspetta il fischio, stadio in silenzio…"],
dir3:["Parte {n}, sopra la barriera…","Calcia {n}, a giro…","{n}, forte sul palo di {p}…","{n} la fa girare intorno alla barriera…","{n} prende la rincorsa… botta…","{n} calcia, il pallone si abbassa…"],
rig1:["{n} entra in area, {d} lo tocca: a terra!","Trattenuta di {d} in area, {n} cade…","{d} in ritardo su {c}, contatto in area…","Tiro di {c}, {d} ci mette la mano…","{p} esce e travolge {c}…","{c} salta {d} e finisce a terra in area…","Spinta di {d} su {n} in area, tutti guardano l'arbitro…"],
/* il fischio: battuta a sé, comincia sempre con RIGORE! (vedi rigore) */
rigf:["RIGORE! L'arbitro fischia e indica il dischetto.","RIGORE! Penalty per {s}, {v} protesta.","RIGORE! Nessun dubbio per l'arbitro: tiro dal dischetto per {s}.","RIGORE! Fischio deciso, {d} si mette le mani nei capelli.","RIGORE! {s} dagli undici metri."],
rig2:["{n} sistema il pallone sul dischetto…","Va {n}. {p} saltella sulla linea…","{n} contro {p}, undici metri…","Proteste finite, sul dischetto c'è {n}…","{n} si asciuga le mani e guarda la porta…","{p} prova a innervosire {n}…"],
rig3:["Rincorsa di {n}…","{n} parte lento…","{n} prende una rincorsa lunga… calcia…","Fischio dell'arbitro, {n} va…","{n} rallenta, guarda {p}…"],
rim1:["Rimessa laterale lunga di {c}, come un cross…","{c} si asciuga le mani: rimessa in area…","Rimessa vicino alla bandierina, {s} riempie l'area…","{c} prende la rincorsa per la rimessa lunga…"],
rim2:["Spizzata, il pallone arriva a {n}…","{d} la tocca all'indietro, {n} è lì…","Nessuno libera, {n} si coordina…","Palla che rimbalza in area, {n}…"],
rim2a:["Spizzata di {a}, {n} sul secondo palo…","{a} la prolunga di testa per {n}…","{a} vince il contrasto e la appoggia a {n}…"],
/* ---- esiti: gol ---- */
gpiede:["{n} la mette nell'angolino, {p} non ci arriva","{n} infila {p} sul primo palo","{n} non sbaglia, palla in fondo alla rete","{n} la piazza con freddezza","{n} supera {p} con un tocco sotto","{n} incrocia ed è imprendibile","{n} la spinge dentro","Il tiro di {n} passa sotto le braccia di {p}","{n} fredda {p}","Palo interno e rete, firma {n}","{n} la mette sotto la traversa","{p} la tocca ma non basta, segna {n}","{n} spiazza {p}","{n} trova l'unico spiraglio possibile"],
gtesta:["Incornata di {n}, {p} battuto","{n} di testa, all'angolino","{n} la schiaccia a terra e il pallone si infila","Colpo di testa di {n}, sotto l'incrocio","{n} svetta e insacca","{n} la gira di testa, palla in rete","{n} anticipa tutti e la mette dentro","Pallonetto di testa di {n}, {p} resta a guardare","{n} colpisce indisturbato, è rete"],
glont:["Il tiro di {n} si infila all'incrocio","Bomba di {n}, {p} non la vede neanche","{n} pesca il jolly dalla distanza","Il pallone tocca terra davanti a {p} ed entra","{n} trova l'angolo da {m} metri","Conclusione perfetta di {n}, palla nel sette","Traiettoria imparabile di {n}","Rasoterra di {n} nell'angolo più lontano"],
gpun:["{n} la toglie dalle ragnatele","Barriera superata, {p} immobile: segna {n}","{n} la mette all'incrocio su punizione","{n} beffa {p} sul suo palo","Il pallone sbatte sul palo ed entra, magia di {n}"],
grig:["{n} spiazza {p} dal dischetto","{n} la mette sotto la traversa","{p} intuisce ma non ci arriva, segna {n}","{n} la tocca al centro, {p} era già a terra","Rigore perfetto di {n}, rasoterra all'angolo"],
gmisc:["{n} la butta dentro, conta solo questo","Tocco sporco di {n}, il pallone rotola in rete","{n} la spinge oltre la linea","{n} trova il corridoio in mezzo a un bosco di gambe","{n} risolve la mischia","Zampata di {n}"],
papera:["{p} se la lascia sfuggire! Ringrazia {n}","Il pallone passa tra le gambe di {p}, segna {n}","{p} la tocca male e se la butta dentro, il gol è di {n}","Errore di {p}, il tiro di {n} finisce in rete","Presa sbagliata di {p}, gol di {n}"],
/* papera in uscita: solo su cross e mischie, mai da lontano */
paperusc:["{p} esce a vuoto, {n} segna","{p} esce male e la manca, segna {n}"],
/* papera su rigore: il portiere è sulla linea, quindi niente uscite (segnalato dall'utente) */
paperig:["{p} indovina l'angolo, ma il pallone gli sfugge: segna {n}","Il rigore di {n} passa in mezzo alle gambe di {p}","{p} ci arriva, ma la palla gli scivola sotto il corpo","{p} la tocca e se la trascina dentro, rigore di {n} a segno","Rigore centrale di {n}, {p} se lo lascia sfuggire dalle mani","{p} respinge male, il pallone gli carambola addosso ed entra"],
/* ---- esiti: parata ---- */
ppiede:["{p} si distende e devia","{p} esce basso e chiude lo specchio a {n}","{p} ci mette il piede, che riflesso","{p} blocca a terra","{p} resta in piedi fino all'ultimo e dice no a {n}","{p} respinge con i pugni","Tiro di {n} troppo centrale, {p} la fa sua","{p} vola e la toglie dall'angolo","Mano aperta di {p}, palla lontana","{n} gli calcia addosso, {p} respinge","{p} ipnotizza {n}","{p} con la punta delle dita"],
ptesta:["{p} la alza sopra la traversa","{p} salva sulla linea di porta","{n} la schiaccia, {p} ci arriva d'istinto","Colpo di testa centrale, {p} blocca","{p} vola a togliere il pallone dall'angolo","Miracolo di {p} su {n} da due passi","{p} la inchioda sulla linea"],
plont:["{p} vola sotto l'incrocio","{p} respinge con i pugni il tiro di {n}","{p} la vede all'ultimo e devia","{p} accompagna in due tempi","Tiro forte ma centrale, {p} c'è","{p} si allunga e tocca con la punta delle dita"],
prig:["{p} indovina l'angolo e respinge! {n} si dispera","{p} para il rigore di {n}","{p} resta fermo, {n} calcia al centro e se la fa parare","{p} si allunga e ci arriva, rigore respinto"],
/* ---- esiti: fuori o respinto ---- */
fpiede:["{n} apre troppo il piattone, palla a lato","{n} la manda alta da ottima posizione","Palo pieno di {n}","Fuori di un soffio, {n} si mette le mani nei capelli","{n} cicca il pallone","{n} calcia sull'esterno della rete","Il diagonale di {n} sfila a un palmo dal palo","{n} la spara in curva","{n} incrocia troppo, il pallone esce","Traversa! {n} non ci crede","{n} perde l'attimo e calcia male"],
ftesta:["{n} di testa, alto di poco","Il colpo di testa di {n} sfiora il palo","{n} non trova la porta da due passi","{n} colpisce di spalla, palla fuori","Traversa piena di {n}","{n} arriva scoordinato, palla sul fondo","{n} la colpisce troppo sotto, alta"],
flont:["Pallone alto sopra la traversa","Il tiro di {n} esce di mezzo metro","{n} la spedisce in tribuna","Traversa! Il tiro di {n} fa tremare la porta","Il tiro di {n} si allarga e sfiora il palo","{n} strozza la conclusione, palla larga"],
fpun:["{n} colpisce in pieno la barriera","{n} la alza di poco sopra l'incrocio","Il pallone gira troppo tardi, fuori","Palo esterno su punizione di {n}","{n} cerca la potenza e la manda alta"],
frig:["{n} lo calcia fuori! Rigore sprecato","Traversa! {n} fallisce il rigore","{n} la manda alle stelle dal dischetto","Palo! {n} sbaglia il rigore"],
/* ---- esiti: sventa un difensore ---- */
dpiede:["{d} si immola e respinge","{d} salva sulla linea","Scivolata provvidenziale di {d}","{d} recupera e gli soffia il pallone sul più bello","{d} legge tutto e chiude in angolo","Muro di {d}, il tiro di {n} non passa","{d} ci mette la gamba all'ultimo istante","{d} rientra di corsa e mura {n}","Chiusura perfetta di {d}","{d} non abbocca alla finta e porta via il pallone","Diagonale difensiva da manuale di {d}","{n} si vede sbucare {d} da dietro, palla persa"],
dtesta:["{d} anticipa {n} di testa","{d} svetta e allontana","{d} toglie il pallone dalla testa di {n}","{d} si mette davanti a {n} e spazza","{d} libera in rovesciata","{d} disturba {n} quanto basta, pallone a lato","Stacco imperioso di {d}, pericolo sventato"],
dlont:["{d} ci mette il corpo e devia sul fondo","{d} esce in tempo e mura {n}","Il tiro di {n} sbatte su {d}","{d} si butta e respinge la conclusione","{d} ci mette la testa e ferma il pallone"],
/* ---- grida ---- */
urlo:["GOOOL!","RETE!","GOL!","È GOL!","GOL GOL GOL!","ECCOLO!"],gelo:["Gol {s}.","Rete {s}.","Gol subìto.","Segna {s}."],
par:["PARATA!","RESPINTA!","CHE PARATA!","SALVATAGGIO!","NIENTE DA FARE!"],fuo:["NIENTE!","SFUMATO!","NO!","CHE OCCASIONE!","PECCATO!"],fud:["NIENTE!","MURATO!","CHE INTERVENTO!","RESPINTO!","CHE CHIUSURA!","SALVATAGGIO!"],fuoa:["PERICOLO SCAMPATO!","FUORI!","CHE BRIVIDO!","NIENTE!","PASSATA!"],
/* ---- cartellini e infortuni ---- */
ros1:["Entrata durissima di {n} a centrocampo…","{n} arriva in netto ritardo sull'avversario…","{n} perde la testa e reagisce…","{n} entra a piedi uniti…","{n} ferma {d} lanciato a rete…","Gioco fermo, {n} a muso duro con {d}…","{n} alza troppo il gomito nel contrasto…"],
ros1b:["{n}, già ammonito, trattiene {d}…","Altro fallo di {n}, che ha già un giallo…","{n} ferma la ripartenza, ed è già ammonito…"],
ros2:["L'arbitro non ha dubbi, mano al taschino…","L'arbitro corre verso il punto del fallo…","Tutti intorno all'arbitro…","L'arbitro chiama {n}…","Le panchine sono in piedi…"],
inf1:["{n} si accascia dopo un contrasto…","{n} si ferma e si tocca la coscia…","{n} resta a terra…","{n} appoggia male il piede…","Scontro di gioco, {n} non si rialza…"],
inf2:["Si è fatto male, entrano i medici","{n} scuote la testa: non ce la fa","Infortunio per {n}","I medici fanno segno alla panchina"],
/* ---- righe di passaggio ---- */
lotta:["Si lotta a centrocampo","Tanti contrasti, poco spettacolo","Fase di studio","Gioco spezzettato","{c} e {d} si contendono ogni pallone","Ritmi bassi, le squadre rifiatano","Il pallone resta lontano dalle porte","Lanci lunghi da una parte e dall'altra","{c} prova a dare ordine","Nessuna delle due vuole scoprirsi"],
tiene:["{s} tiene palla","{c} detta i tempi","{s} prova a salire","{s} cerca varchi","{c} chiede il pallone tra le linee","Cross di {c}, libera {d}","{c} si propone sulla fascia","Fraseggio di {s}, manca l'ultimo passaggio","{c} chiuso da {d}","{s} gioca nella metà campo avversaria"],
preme:["{s} spinge forte","{v} non riesce a uscire","Assedio di {c} e compagni","{s} chiude gli avversari in area","{d} libera come può","{c} guida il pressing, {v} in affanno","Pallone in area, spazza {d}","Lo stadio sente il momento, {s} insiste"],
tpar:["Tiro di {n}, {p} blocca","{n} ci prova, {p} attento","Conclusione di {n}, nessun problema per {p}","{n} calcia debole, para {p}","{p} controlla il tiro di {n}"],
gia:["Giallo per {n}","Ammonito {n}","{n} finisce sul taccuino dell'arbitro","Cartellino giallo, {n} protesta","Fallo tattico di {n}, ammonito"],
/* fallo: {c} e {s} lo commettono */
fal:["Fallo di {c}, punizione per {v}","{c} trattiene {d}, l'arbitro fischia","Intervento in ritardo di {c} su {d}","{c} ferma {d} con le cattive, punizione","Gioco fermo, fallo di {c} a centrocampo","{d} a terra, fallo di {c}"],
ang:["Calcio d'angolo per {s}, {v} libera","Angolo per {s}, nulla di fatto","{c} conquista un angolo, la difesa allontana","Corner per {s}, {p} esce e blocca","Angolo di {c}, spazza {d}"]
};
/* schemi: se(d, x) dice se l'azione può venire da lì (d = metri), a = serve chi passa (true), non serve (false); g = peso; b = battute; e = famiglia dell'esito.
   ang / pun: l'azione nasce da un angolo o da una punizione, che devono risultare nei numeri della partita */
var SCH=[
{a:true,g:5,se:function(d){return d<=12},b:["giro","fascia","cross"],e:"testa"},
{a:true,g:3,se:function(d){return d<=15},b:["giro","fascia","dietro"],e:"piede"},
{a:true,g:4,se:function(d){return d<=17},b:["giro","filtro"],e:"piede"},
{a:true,g:2,se:function(d){return d<=17},b:["lancio","aggancio"],e:"piede"},
{a:true,g:4,se:function(d){return d<=18},b:["ripart","finerip"],e:"piede"},
{a:true,g:3,se:function(d){return d>=6&&d<=20},b:["giro","scambio"],e:"piede"},
{a:true,g:2,se:function(d){return d<=16},b:["torre","sponda"],e:"piede"},
{a:true,g:6,se:function(d){return d>=17},b:["giro","fuori1a","fuori2"],e:"lont"},
{a:true,g:5,ang:1,se:function(d){return d<=12},b:["ang1","ang2a"],e:"testa"},
{a:true,g:4,pun:1,se:function(d){return d<=13},b:["pun1","pun2"],e:"testa"},
{a:true,g:1,se:function(d){return d<=10},b:["rim1","rim2a"],e:"misc"},
{a:false,g:5,se:function(d){return d<=20},b:["solo1","solo2"],e:"piede"},
{a:false,g:3,se:function(d){return d<=18},b:["errore","appr"],e:"piede"},
{a:false,g:3,se:function(d){return d<=9},b:["mischia1","mischia2"],e:"misc"},
{a:false,g:4,ang:1,se:function(d){return d<=11},b:["ang1","ang2"],e:"misc"},
{a:false,g:1,se:function(d){return d<=10},b:["rim1","rim2"],e:"misc"},
{a:false,g:5,se:function(d){return d>=17},b:["fuori1","fuori2"],e:"lont"},
{a:false,g:3,ang:1,se:function(d){return d>=16},b:["ang1","ang3","fuori2"],e:"lont"},
{a:false,g:7,pun:1,se:function(d){return d>=17},b:["dir1","dir2","dir3"],e:"pun"},
{a:false,g:0,pun:1,se:function(d,y){return d>=8&&d<=14&&Math.abs(y-34)<=7},b:["rig1","rigf","rig2","rig3"],e:"rig"}];
/* rigori: l'esito del tiro è già deciso, quindi si sceglie quanti tiri di ogni esito raccontare come rigore, tra quelli da posizione adatta.
   Quote tarate per circa 1 rigore ogni 4-5 partite, segnato 76 volte su 100, come nel calcio vero (segnalato dall'utente, 31 dicembre 2026: prima 51 su 100) */
var RIG=SCH.length-1,QRIG={g:.6,p:.1,f:.04};
var K="simcamp_telecronaca",M=null;
function mem(){if(M)return M;try{M=JSON.parse(localStorage.getItem(K))}catch(e){}if(!M||!M.u||!M.t)M={g:"",t:{},u:{}};return M}
function salva(){try{localStorage.setItem(K,JSON.stringify(M))}catch(e){}}
/* una voce tra n, evitando le ultime usate del gruppo */
function pesca(k,n){
  var u=mem().u[k];if(!Array.isArray(u))u=[];u=u.filter(function(i){return i>=0&&i<n});var l=[];for(var i=0;i<n;i++)if(u.indexOf(i)<0)l.push(i);
  if(!l.length)l=[u[0]||0];var x=l[Math.floor(Math.random()*l.length)];u.push(x);while(u.length>Math.floor(n*.75))u.shift();M.u[k]=u;return x;
}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function cognome(n){var i=n.indexOf(" ");return i<1?n:n.slice(i+1)}
function frase(k,N){return scrivi(F[k][pesca(k,F[k].length)],N)}
function scrivi(t,N){
  t=t.replace(/\{(\w)\}/g,function(q,c){return esc(N[c])});
  /* senza rose i nomi diventano "il portiere", "un difensore": preposizioni articolate; "ad" davanti alla a */
  t=t.replace(/\b(di|a|da|su) il /g,function(q,p){return {di:"del ",a:"al ",da:"dal ",su:"sul "}[p]}).replace(/\bad? (?=[AÀÁaàá])/g,"ad ").replace(/\bad (?=[^AÀÁaàá])/g,"a ");
  return t.replace(/(^|[.!] )([a-zà-ù])/g,function(q,p,c){return p+c.toUpperCase()});
}
/* il grido prima dell'esito. Non deve dire la stessa cosa della frase che segue («RESPINTA! … respinge», segnalato dall'utente): si scartano i gridi con una parola in comune. Se la frase è già un'esclamazione («Traversa! …») basta quella */
var STESSE=[/\bpar(a|at[ao]|are)\b/i,/respin/i,/\bsalv/i,/\bgol\b/i,/\brete\b/i,/\bsegna/i,/\bmur[ao]/i,/chiu[ds]/i,/scampat|pericolo/i,/\bfuori\b/i];
function grido(ur,fr,N){
  if(ur!=="urlo"&&ur!=="gelo"&&/^[^ ]{3,12}!/.test(fr))return fr;
  var l=F[ur].filter(function(t){return !STESSE.some(function(r){return r.test(t)&&r.test(fr)})});if(!l.length)return fr;
  var u=mem().u[ur+"_"]||[],f=l.filter(function(t){return u.indexOf(F[ur].indexOf(t))<0}),t=(f.length?f:l)[Math.floor(Math.random()*(f.length||l.length))];
  u.push(F[ur].indexOf(t));while(u.length>2)u.shift();M.u[ur+"_"]=u;return scrivi(t,N)+" "+fr;
}
/* chi è in campo: g = [{n, r, da, a, v: [[minuto, voto]]}] o null; peso per reparto; seg = 1 favorisce chi in quel quarto d'ora sale di voto, -1 chi scende: i voti li ha già decisi il motore della partita */
function voto(x,m){var l=(x.v||[]).filter(function(y){return typeof y[1]==="number"}),d=l.filter(function(y){return y[0]>=m-1e-6})[0]||l[l.length-1];return d?d[1]:6}
function salto(x,m){var l=(x.v||[]).filter(function(y){return typeof y[1]==="number"}),i=0;while(i<l.length&&l[i][0]<m-1e-6)i++;return i<l.length?l[i][1]-(i?l[i-1][1]:6):0}
function scelto(g,m,peso,no,seg){
  var l=[];(g||[]).forEach(function(x){if(no.indexOf(x.n)<0&&x.da<=m&&(x.a===null||x.a>=m))for(var k=Math.min(60,Math.round((peso[x.r]||0)*3*Math.pow(2.6,(seg||0)*(1.6*salto(x,m)+.5*(voto(x,m)-6)))));k>0;k--)l.push(x.n)});
  return l.length?l[Math.floor(Math.random()*l.length)]:"";
}
var DIF={D:4,C:1},COM={D:1,C:4,A:2},PAS={D:1,C:4,A:3};
function nomi(x,err){
  var N={s:x.sq,v:x.av,m:x.d,n:x.n?cognome(x.n):"un attaccante"},no=[x.n];
  var a=x.an||scelto(x.io,x.m,PAS,no,1);no.push(a);N.a=a?cognome(a):"un compagno";
  var c=scelto(x.io,x.m,COM,no);N.c=c?cognome(c):"un centrocampista";
  var d=scelto(x.loro,x.m,DIF,[],err?-1:0);N.d=d?cognome(d):"un difensore";
  var p=x.pn||scelto(x.loro,x.m,{P:1},[]);N.p=p?cognome(p):"il portiere";return N;
}
/* partita nuova: si dimentica il racconto della precedente, non le frasi usate */
function partita(g,nuova){var q=mem();if(q.g!==g||nuova&&Object.keys(q.t).length){q.g=g;q.t={};salva()}}
function tieni(k,f){var q=mem();if(!Array.isArray(q.t[k])){q.t[k]=f();salva()}return q.t[k]}
/* tiro raccontato. x = {m, c, spinta: andamento dei minuti prima visto dalla squadra che tira, e: g/p/f, d, y, n, an, pn, gol: true, sq, av, io, loro (giocatori), mia, dopo: frase sul punteggio, ang, pun} */
function azione(x){return tieni("t"+x.m+x.c,function(){
  var con=x.e==="g"?!!x.an||!!x.pn&&Math.random()<.6:Math.random()<.72,l=[];
  SCH.forEach(function(s,i){if(s.a===con&&s.se(x.d,x.y)&&(!s.ang||x.ang)&&(!s.pun||x.pun))for(var k=s.g;k>0;k--)l.push(i)});
  if(!l.length)l=[11];
  var R=SCH[RIG],rig=!(x.e==="g"&&x.an)&&x.pun&&R.se(x.d,x.y)&&Math.random()<QRIG[x.e];
  /* mai due volte di fila lo stesso schema, se si può */
  var u=mem().u._s||[],f=l.filter(function(i){return u.indexOf(i)<0});if(f.length)l=f;var i=rig?RIG:l[Math.floor(Math.random()*l.length)],S=SCH[i];u.push(i);while(u.length>4)u.shift();M.u._s=u;
  var N=nomi(x,S.b[0]==="errore"),b=S.b.slice(),o;if(b.length===3&&(b[0]==="giro"||S.e==="lont")&&Math.random()<.55)b.shift();
  o=b.map(function(k){return frase(k!=="giro"?k:x.spinta<-10?"giroc":x.spinta>18&&Math.random()<.5?"girof":k,N)});
  /* chi vince largo non è «tutto avanti» */
  if(x.sotto>=2)o=o.map(function(t,j){for(var q=0;q<6&&/era tutta avanti/.test(t);q++)t=frase(b[j],N);return t});
  var fam=S.e,k=x.e+fam,ur=x.e==="g"?x.mia?"urlo":"gelo":x.e==="p"?"par":x.mia?"fuo":"fuoa";
  /* occasione sfumata: se un difensore in quel quarto d'ora sale di voto, di norma è merito suo */
  if(x.e==="f"&&fam!=="pun"&&fam!=="rig"){var su=(x.loro||[]).filter(function(y){return (y.r==="D"||y.r==="C")&&salto(y,x.m)>0}),eroe=scelto(su,x.m,{D:4,C:1},[],1);
    if(eroe&&Math.random()<.7){N.d=cognome(eroe);k="d"+fam;ur="fud"}}
  if(x.e==="g"&&x.pn)k=fam==="rig"?"paperig":(fam==="testa"||fam==="misc")&&Math.random()<.3?"paperusc":"papera";if(!F[k])k=k.charAt(0)+({misc:"piede",pun:"lont"}[fam]||"piede");
  o.push(grido(ur,frase(k,N),N)+(x.dopo?". "+x.dopo:""));return o;
})}
/* l'azione comincia da fermo? Si guarda la prima battuta: "angolo", "fallo" o "" */
function fermo(t){return /^Rimessa/.test(t)?"":/angolo\b|corner|bandierina/i.test(t)?"angolo":/punizione|\bfallo\b|mano fuori area/i.test(t)?"fallo":""}
/* l'esito senza il grido, per l'elenco della cronaca */
function pacato(t){return t.replace(/^[^a-zà-ù]{2,}! (?=.)/,"")}
/* il racconto r è quello di un rigore? */
function rigore(t){return /^RIGORE!/.test(t)}
function rosso(x){return tieni("r"+x.m+x.c,function(){var N=nomi(x);return [frase(x.due?"ros1b":"ros1",N),frase("ros2",N),"CARTELLINO ROSSO! "+esc(x.sq)+" in "+x.resta]})}
function infortunio(x){return tieni("i"+x.m+x.c,function(){var N=nomi(x);return [frase("inf1",N),frase("inf2",N)]})}
/* chi ha sprecato o si è fatto parare un tiro: attaccanti più dei difensori, e tra loro chi in quel momento gioca male */
function tiratore(g,m,fuori){return scelto(g,m,{D:1,C:3,A:7},[],fuori?-1:0)}
/* righe brevi: k = lotta, tiene, preme, tpar, gia, fal, ang */
function riga(k,x){return frase(k,nomi(x))}
return {F:F,SCH:SCH,azione:azione,rigore:rigore,fermo:fermo,pacato:pacato,rosso:rosso,infortunio:infortunio,riga:riga,tiratore:tiratore,partita:partita};
})();
if(typeof module!=="undefined")module.exports=Telecronaca;
