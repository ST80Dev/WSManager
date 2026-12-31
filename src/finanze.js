/* Finanze e stadio della squadra dell'utente. Regole e decisioni in docs/FINANZE.md. Nessun accesso alla pagina.
   Stato in W.mio.fin: {ver: 2, n: squadra, s: settimane già contate, cassa, T: tifosi, f: andamento da -1 a 1, l: {lato: {p: posti, s: sedili, c: copertura, r: anelli}},
   x: {bar, luc, cam, spg, tab, neg, sui, tet: livelli}, pr: {fascia: prezzo}, lav: [{k: lato o "x", v: che cosa, q: quanto, r: settimane che mancano}], pre: {r: rata, n: settimane che mancano, c: capitale, t: durata} o null,
   spb: sponsor annui senza tabellone, gia: {spo, tv} già incassati dal club prima dell'arrivo dell'utente, tp: {p, n} posto dell'anno prima per i diritti TV, sce: 1 dopo una retrocessione, 2 dopo una promozione, er: posti di troppo ereditati, ps: {n, v, p} gare in casa della stagione, spettatori e posti aperti per fascia, og: {k, m} richiamo già fissato della gara in corso,
   kp, kc: costo di manutenzione dei posti e sconto sui lavori nella categoria di quest'anno, da: settimana di arrivo nel club, sr: stagioni di fila chiuse con la cassa sotto zero, der: 1 se la stagione è in deroga dai requisiti, ng: gare in casa viste (stringe la stima dei tifosi), sa: 1 tra fine stagione e annata nuova se promossa,
   mov: {voce: totale della stagione}, prec: mov dell'anno prima, ult: ultima gara in casa, ap: cassa a inizio stagione, rif0, fam, rif: com'era lo stadio all'inizio (aspetto)}.
   Stato in W.sta: gli stadi degli altri club. {t: {club: tifosi secondo il blasone a inizio carriera}, c: {club: posti, solo se cambiati}, v: {club: {l, x, rif0, fam, rif} lasciato dall'utente quando è andato via}}.
   Non tocca i risultati: usa numeri casuali con chiavi proprie */
var Finanze=(function(E,World,Agenda,Stadi,Famosi){
"use strict";
/* m = posti per anello, k = costo rispetto alla curva, q = stelle di partenza, w = settimane di lavori */
var LATI={t:{n:"Tribuna centrale",m:[12000,7000,9000],k:2.2,q:3,w:8},d:{n:"Distinti",m:[12000,7000,9000],k:1.5,q:2,w:6},o:{n:"Curva ovest",m:[9000,5000,6000],k:1,q:1,w:4},e:{n:"Curva est",m:[9000,5000,6000],k:1,q:1,w:4},a:{n:"Angoli",m:[4000],k:1.5,q:2,w:4},c:{n:"Curve",m:[18000,10000,12000],k:1,q:1,w:4}};
/* i dati restano divisi per lato (servono al disegno e agli stadi famosi); per l'utente i settori sono tre: le due curve si costruiscono e si migliorano insieme, e gli angoli nascono dall'allargamento delle curve (26 dicembre 2026) */
var SETT=["t","d","c"],CURVE=["o","e","a"];
var ORD=["t","d","o","e","a"],QUATTRO=["t","d","o","e"],M=null;
function mercato(){return M||(M=(typeof module!=="undefined"?require("./mercato.js"):Mercato))} /* caricato dopo questo file */
/* fasce di prezzo: q = qualità (prezzo giusto = q x prezzo della lega), man = manutenzione annua di un posto finito in uno stadio da 36 mila posti, in euro. Nel primo anello sedili e copertura alzano tutte e due */
var FASCE={s:{n:"Suite",q:7,man:1300},p:{n:"Poltronissime",q:3.3,man:600},t:{n:"Tribuna centrale",q:2.2,man:400},d:{n:"Distinti",q:1.25,man:200},c:{n:"Curve",q:.8,man:120},r2:{n:"2° anello",q:.75,man:75},r3:{n:"3° anello",q:.55,man:55}},ORF=["s","p","t","d","c","r2","r3"],DI={t:"t",d:"d",a:"c",o:"c",e:"c",c:"c"},SUITE=120;
var FIN=[.5,.2,.3]; /* quota di qualità: gradoni, sedili, copertura */
/* elementi dello stadio con un livello: min = livello di partenza, l = nomi dei livelli, c = costo rispetto al valore dello stadio (cresce col livello se p è 1), w = settimane */
var EXTRA={bar:{n:"Bar",min:1,max:4,c:.05,w:3,p:1,l:["","Chiosco","Bar","Tavola calda","Ristorante"]},luc:{n:"Illuminazione",min:1,max:4,c:.07,w:4,p:1,l:["","Lampioni","Fari","Torri faro","Luci da TV"]},
  cam:{n:"Terreno di gioco",min:1,max:3,c:.08,w:4,p:1,l:["","Spelacchiato","Curato","Professionale"]},spg:{n:"Spogliatoi",min:0,max:3,c:.05,w:5,p:1,l:["Prefabbricato","Semplici","Moderni","Da professionisti"]},
  tab:{n:"Tabellone",min:0,max:3,c:.05,w:2},neg:{n:"Negozi",min:0,max:5,c:.1,w:4},sui:{n:"Suite",min:0,max:4,c:.1,w:6},tet:{n:"Copertura totale",min:0,max:1,c:.18,w:12,l:["Settore per settore","Su tutte le tribune"]}};
var TET=.12; /* qualità in più di ogni posto, suite escluse, con la copertura totale */
var RISTORO=[0,0,.04,.08,.13]; /* incasso del bar per spettatore, rispetto al prezzo della lega */
/* requisiti minimi per giocare in casa (approvati dall'utente): r = livelli, cop = tribuna coperta. Chi non li ha gioca in uno stadio in affitto */
var REQ=[{n:"Campionati dilettanti",p:0,r:{}},{n:"Serie C, League Two e simili",p:1500,r:{luc:2,cam:2,spg:1}},{n:"Serie B e simili, preliminari delle coppe",p:4500,cop:1,r:{luc:3,cam:2,spg:2}},{n:"Serie A e simili, gironi delle coppe",p:8000,cop:1,r:{luc:4,cam:3,spg:3,bar:2,tab:1}}];
/* dal livello della lega: diritti TV medi, costi di gestione fissi, premio dello scudetto e prezzo di riferimento di un biglietto. San Marino, League Two, Serie B, Serie A, Premier */
var LIV=[-26,39.7,55.1,74.8,84.7],TV=[5e3,.9e6,7.5e6,52e6,105e6],GEST=[7e3,.8e6,3.5e6,14e6,24e6],SCUD=[8e3,.14e6,.81e6,5e6,11.9e6],P3=[3,6,10,20,26];
/* PREST = settimane: [interesse, quanto al massimo rispetto al budget annuo] */
/* tifosi di partenza dal blasone */
var BX=[-60,-26,0,20,40,47,60,71,80,90,100],BY=[180,380,1100,2100,4500,7500,14000,25000,40000,68000,88000];
var PREST={10:[.02,.2],25:[.04,.4],50:[.08,.8]},TETTO=70000;
var EU={CL:{FC:3e6,vit:.5e6,OT:2e6,QF:3e6,SF:4e6,FI:4e6,v:5e6},EL:{FC:1e6,vit:.2e6,OT:.8e6,QF:1.2e6,SF:1.6e6,FI:1.6e6,v:2.2e6},CO:{FC:.4e6,vit:.1e6,OT:.3e6,QF:.5e6,SF:.6e6,FI:.7e6,v:.9e6},C4:{FC:6e4,vit:3e4,OT:9e4,QF:15e4,SF:18e4,FI:21e4,v:27e4}};
/* coppe degli altri continenti: premi in proporzione a quelli europei (stima) */
[["LIB","EL",1.2],["SUD","CO",1.3],["ACL","EL",1.2],["AC2","CO",1],["CNC","CO",1.3]].forEach(function(x){var o=EU[x[0]]={};for(var k in EU[x[1]])o[k]=Math.round(EU[x[1]][k]*x[2])});
var PREL=2e4,TPREL=["Q1","Q2","Q3","PO","P1","P2"];
function prel(c){return c==="C4"?PREL/2:PREL} /* premio per un preliminare superato */
var VOCI=[["tv","Diritti TV"],["spo","Sponsor e proprietà"],["big","Biglietti e suite"],["neg","Negozi e bar"],["pre","Premi"],["sti","Stipendi"],["ges","Costi di gestione"],["oss","Osservatori"],["man","Manutenzione dello stadio"],["ces","Cessioni"],["acq","Acquisti"],["lav","Lavori allo stadio"],["cap","Apporto della proprietà"],["pst","Prestito ricevuto"],["rat","Rate e rimborsi"]];
function lim(x,a,b){return x<a?a:x>b?b:x}
function log(x,X,Y){var n=X.length-1,i=0;if(x<=X[0])return Y[0];if(x>=X[n])return Y[n];while(x>X[i+1])i++;return Y[i]*Math.pow(Y[i+1]/Y[i],(x-X[i])/(X[i+1]-X[i]))}
var LG=null; /* i campionati, tenuti da assicura: servono a chi chiede il budget senza averli */
function squadra(W){var q=World&&Agenda.trova(W,W.mio.n);return q&&{id:q.id,t:W.leghe[q.id].teams[q.i]}}
function blas(t){return t.blas===undefined?E.forza(t):t.blas}
function p3(L){return log(L.level,LIV,P3)}
function inEuropa(W){return !!(W.eu&&W.eu.ed&&W.eu.ed.naz&&W.eu.ed.naz[W.mio.n]&&!(W.eu.ed.nu&&W.eu.ed.nu[W.mio.n]))} /* la quarta coppa porta poco: per gli sponsor non conta */
/* posto in classifica: quello di oggi, o quello previsto dalle forze prima che si giochi */
function posto(W,LEGHE){var q=squadra(W),l=W.leghe[q.id],n=l.teams.length,p;if(l.played>2)p=Agenda.posto(W,LEGHE,W.mio.n).p;else{p=1;l.teams.forEach(function(t){if(E.forza(t)>E.forza(q.t))p++})}return {p:p,n:n}}
/* diritti TV di un anno: metà uguale per tutti, metà secondo il posto dell'anno prima (F.tp = {p, n}; il primo anno quello previsto dalle forze; ultimo per le promosse, primo per le retrocesse) */
function tv(L,x){return log(L.level,LIV,TV)*(.5+.5*(1.7-1.4*(x.p-1)/Math.max(1,x.n-1)))}
function sponsor(F){return F.spb*(1+.03*F.x.tab)}
/* sponsor di un anno secondo campionato e blasone, tabellone escluso: SPV per un club col blasone pari al livello della lega, SPK = quanto pesa ogni punto di blasone in più o in meno. Curve ricavate dai 734 club */
var SPL=[-26,-16,14,24,35,48,60,75,85],SPV=[1.5e4,1.5e4,9.2e4,4.1e5,9.4e5,4.1e6,22.5e6,54e6,59e6],SKL=[-26,14,30,60,85],SPK=[.036,.11,.095,.084,.023];
/* tetto = 1: oltre STACCO punti sopra il livello della lega il blasone non conta più. Serve per la crescita: chi domina un campionato piccolo o medio ha già raccolto quasi tutto quello che quel mercato può dare */
var STACCO=14;
function mercatoSpo(L,t,tetto){var i=0,x=lim(L.level,SKL[0],SKL[4]);while(x>SKL[i+1])i++;return log(L.level,SPL,SPV)*Math.exp((SPK[i]+(SPK[i+1]-SPK[i])*(x-SKL[i])/(SKL[i+1]-SKL[i]))*(tetto?Math.min(STACCO,blas(t)-L.level):blas(t)-L.level))}
/* stipendio annuo di un giocatore: dipende da bravura ed età, non dal prezzo. Dopo una retrocessione (sce = 1) scende verso il livello della serie, ma mai sotto il 60%; dopo una promozione (sce = 2) chi resta chiede un aumento: fino al 20%, ma non oltre lo stipendio tipico della nuova serie (chiesto dall'utente) */
/* v = valore a 27 anni in euro, PAGQ = quota che ne prende in un anno: quasi gratis tra i dilettanti, mai sopra l'80% (corretto il 24 dicembre 2026: tra 35 e 50 di overall superava il valore). Da 3,4 milioni in su 0,97 x milioni^0,65 */
var PAGX=[1e3,3.4e3,1.2e4,2.1e4,5.3e4,1.1e5,4.2e5,8e5,1.6e6,3.4e6],PAGQ=[.2,.28,.38,.42,.64,.8,.8,.8,.76,.632];
function paga(v){return v>=3.4e6?.97e6*Math.pow(v/1e6,.65):v*log(v,PAGX,PAGQ)}
/* a parità di bravura (chiesto dall'utente): un po' meno da ragazzi (dal 25 dicembre 2026 lo sconto è più piccolo: comprare giovani conveniva sempre), massimo a 29-32 anni, poi scende ma mai sotto il 75%. Portieri tre anni dopo. Il totale di una rosa tipica resta quello di prima */
var ETAX=[19,21,23,25,27,29,32,34,36,38],ETAY=[.75,.81,.86,.92,.98,1.05,1.05,.94,.83,.75];
/* oltre i 32 anni i più forti (campione in mercato.js: per intero da 80 in su) non calano, anzi chiedono un po' di più (chiesto dall'utente). v = bravura come la vede l'utente, se il giocatore è di altri */
var ANZX=[32,35],ANZY=[1.05,1.13];
function eta(g,v){if(g.eta===undefined)return 1;var e=g.r==="P"?g.eta-3:g.eta,x=log(e,ETAX,ETAY);return e<=32?x:x+(log(e,ANZX,ANZY)-x)*mercato().campione(v===undefined?g.v:v)}
/* ---- contratti (dell'utente, 29 dicembre 2026) ---- F.con = {id giocatore: euro l'anno per la sua bravura quando è stato firmato}. Si rivedono solo in estate, di RINNOVO[1] al massimo in su e RINNOVO[0] in giù: chi cresce a metà stagione non costa di più fino a luglio */
var RINNOVO=[.8,1.25];
function firma(W,estate){
  var F=W.mio.fin,R=W.rose&&W.rose[W.mio.n],c=F.con||{},o={};if(!R)return;
  R.g.forEach(function(g){var x=paga(mercato().base(g.v)),y=c[g.id];o[g.id]=Math.round(y===undefined?x:estate?lim(x,RINNOVO[0]*y,RINNOVO[1]*y):y)});F.con=o;
}
/* per sola bravura; k = contratto già firmato */
function stipendio(g,L,sce,k){var x=k===undefined?paga(mercato().base(g.v)):k;if(!sce)return x;var t=paga(mercato().base(LEV(L)));return sce===2?Math.max(x,Math.min(AUMENTO*x,t)):Math.max(.6*x,Math.min(x,1.5*t))}
var AUMENTO=1.2;
function LEV(L){return ROSA().LIV(L.level)}
function MAN(){return typeof module!=="undefined"?require("./manager.js"):Manager}
function ROSA(){return typeof module!=="undefined"?require("./rosa.js"):Rosa}
/* gli stipendi seguono la gerarchia (deciso dall'utente), in ordine di bravura e non di paga, così un ragazzo forte non passa per riserva: i primi tre della rosa prendono di più, dal dodicesimo si scende in fretta, dal ventunesimo pochissimo. Il totale di una rosa normale resta quello di prima.
   Con lo stesso metro per tutti, vendere le ultime cinque riserve faceva risparmiare il 10% degli stipendi, e la rosa corta conveniva sempre */
var GERARCHIA=[[3,1.45],[11,1.2],[16,.75],[20,.4],[99,.2]];
/* bravura = 1: senza l'età, serve a ricavare lo stipendio di un nuovo arrivo (ingaggio in affari.js) */
function stipendi(W,LEGHE,bravura){
  var R=W.rose&&W.rose[W.mio.n],q=squadra(W),c=W.mio.fin&&W.mio.fin.con||{};if(!R)return 0;
  return R.g.map(function(g){return [stipendio(g,LEGHE[q.id],W.mio.fin&&W.mio.fin.sce,c[g.id]),bravura?1:eta(g)]}).sort(function(a,b){return b[0]-a[0]}).reduce(function(s,x,i){var k=0;while(i>=GERARCHIA[k][0])k++;return s+x[0]*x[1]*GERARCHIA[k][1]},0);
}
/* costi di gestione: fissi dal livello della lega (GEST), poi più alti per i club sopra la media di una lega medio-alta (personale, trasferte, organizzazione). Conta il più alto tra forza e blasone: chi cresce spende di più, non solo chi è grande da sempre */
var GRANDE=.05,GMAX=2.6;
function gestBase(L){return log(L.level,LIV,GEST)}
function gestione(W,LEGHE){var q=squadra(W),L=LEGHE[q.id];return gestBase(L)*Math.min(GMAX,Math.exp(GRANDE*lim((L.level-35)/25,0,1)*Math.max(0,Math.max(E.forza(q.t),blas(q.t))-L.level)))}
/* ogni gara di coppa internazionale costa, vinta o persa, in casa o fuori. Le gare della prima fase insieme costano quanto il premio d'ingresso, più una parte che cresce con la grandezza del club: chi non fa punti non si arricchisce (chiesto dall'utente) */
var GARE={CL:8,EL:8},QUOTAG=.015;
/* preliminari di tutte le coppe, senza premio d'ingresso: trasferte in proporzione al club, al massimo un quinto del premio di un turno. Quarta coppa: metà della parte che cresce col club */
/* Discovery League (deciso dall'utente, 26 dicembre 2026): i premi sono uguali per tutti e per un club minuscolo una vittoria valeva più di un quarto dei ricavi di un anno. PARTITA = quota dei premi per vittorie e turni che va a giocatori e staff (il premio d'ingresso è già pari ai costi delle sei gare); CASA = quota dei biglietti che va nell'organizzazione */
var PARTITA=.7,CASA=.5;
function costoCoppa(m,ges){return !m||!EU[m.c]?0:TPREL.indexOf(m.t)>=0?Math.min(.2*PREL,.1*ges):m.c==="C4"?EU.C4.FC/6+QUOTAG/2*ges:EU[m.c].FC/(GARE[m.c]||6)+QUOTAG*ges}

/* ---- stadio ---- */
function posti(F){return ORD.reduce(function(a,k){return a+F.l[k].p},0)}
function base(F){return Math.max(20,40*Math.pow(posti(F)/1000,.65))*(F.kc||1)} /* costo di un posto in curva: cresce con lo stadio, un po' meno caro nelle categorie dove il biglietto costa poco (F.kc), se no non si ripagherebbe mai */
function vale(F){return base(F)*posti(F)}
/* le poltronissime nascono quando la tribuna centrale ha sedili, copertura e almeno 3 mila posti in uno stadio da 10 mila: sono il suo quinto migliore. Il resto della tribuna vale un po' meno (RESTO), così il valore di tutta la tribuna non cambia */
var QPOL=.2,RESTO=.875;
function pol(F){var t=F.l.t;return !!(t.s&&t.c&&Math.min(t.p,LATI.t.m[0])>=3000&&posti(F)>=1e4)}
/* posti di ogni fascia; chiusi = conta anche i lati chiusi per lavori. qual = qualità media della fascia, da 0,5 (gradoni scoperti) a 1 */
function fasce(F,chiusi){
  var o={},q={};ORF.forEach(function(b){o[b]=0;q[b]=0});
  ORD.forEach(function(k){if(!chiusi&&chiuso(F,k))return;var l=F.l[k],m=LATI[k].m,b=DI[k],x=Math.min(l.p,m[0]),y=Math.max(0,Math.min(l.p-m[0],m[1]||0)),z=Math.max(0,l.p-m[0]-(m[1]||0));
    o[b]+=x;q[b]+=x*(FIN[0]+(l.s?FIN[1]:0)+(l.c?FIN[2]:0));o.r2+=y;o.r3+=z});
  var P=pol(F);if(P){o.p=Math.round(QPOL*o.t);q.p=o.p;o.t-=o.p;q.t=RESTO*o.t}
  o.s=!chiusi&&chiuso(F,"t")?0:F.x.sui*SUITE;ORF.forEach(function(b){q[b]=(b==="s"||b[0]==="r"||!o[b]?1:q[b]/o[b])*(b!=="s"&&F.x.tet?1+TET:1)});return {p:o,q:q};
}
/* costo fisso annuo, pieno o vuoto: dipende da quanti posti e di che qualità, e dalla grandezza del primo anello. er = posti di troppo ereditati all'inizio: finché restano di troppo non si pagano; quelli costruiti dopo sì */
/* spese fisse annue per livello, anche nel campetto più piccolo: erba, attrezzatura degli spogliatoi, luci (almeno 2.000 euro in tutto, chiesto dall'utente) */
var CURA={cam:[0,1400,5000,6e4],spg:[400,1000,6000,25e3],luc:[0,200,800,6000,2e4]};
function cura(F){var s=0;for(var k in CURA)s+=CURA[k][F.x[k]]||0;return s}
function manutenzione(F){return cura(F)+postiMan(F)}
/* i posti di troppo ereditati (er) si tolgono al costo di un gradone semplice: così aggiungerne altri non cambia nulla per quelli che ci sono */
/* posti: quanto costa ogni posto dipende dalla categoria (F.kp, tabella MANL sul livello della lega), non da quanti ce ne sono: ampliare non fa rincarare quelli già costruiti (26 dicembre 2026: tra 1.000 e 3.000 posti uno nuovo costava il doppio) */
var MANX=[-26,16,27,37,45,55,65,75,85],MANL=[.045,.09,.22,.31,.41,.57,.75,.95,1.07];
function postiMan(F){var A=fasce(F,1),n=posti(F),u=0;ORF.forEach(function(b){u+=A.p[b]*FASCE[b].man*A.q[b]});return (F.kp||.5)*Math.max(0,u-lim(n-1.2*F.T,0,F.er||0)*FASCE.c.man*FIN[0])}
function listino(W,LEGHE){var L=LEGHE[squadra(W).id],F=W.mio.fin;F.kp=+log(L.level,MANX,MANL).toFixed(4);F.kc=+lim(.11+.027*p3(L),.28,.8).toFixed(3)}
/* quanto deve essere pieno lo stadio, in media, per pagarsi la manutenzione in g gare in casa; più di 1 = in perdita anche se pieno */
function pari(F,L,g){var A=fasce(F),z=0;ORF.forEach(function(b){z+=A.p[b]*F.pr[b]});z=(z+posti(F)*(F.x.neg*.05+RISTORO[F.x.bar||0])*p3(L))*g;return z>0?manutenzione(F)/z:9}
/* ---- requisiti ---- */
function grado(L){return L.level<30?0:L.level<52?1:L.level<66?2:3}
/* requisiti che la gara x (Agenda.partite, o {eu}) chiede: lega, preliminari o fase finale delle coppe internazionali. Le coppe nazionali non chiedono nulla */
function gradoGara(L,x){var m=x.eu;return !m?grado(L):m.c==="C4"?0:EU[m.c]?TPREL.indexOf(m.t)>=0?2:3:0} /* nella Discovery League nessun requisito: è fatta per le squadre piccole (deciso dall'utente, 26 dicembre 2026) */
/* che cosa manca per il grado g: [testo] vuoto = in regola */
function manca(F,g){
  var R=REQ[g],o=[];if(posti(F)<R.p)o.push({k:"posti",v:R.p});if(R.cop&&!F.l.t.c)o.push({k:"cop",v:1});
  for(var j in R.r)if(F.x[j]<R.r[j])o.push({k:j,v:R.r[j]});return o;
}
/* 1 se la gara in casa x si gioca in affitto. In campionato c'è una stagione di deroga (F.der) dopo una promozione e all'arrivo in un club; nelle coppe no */
function affitto(W,LEGHE,x){var F=W.mio&&W.mio.fin,q=F&&squadra(W);if(!q||!F.x.luc)return 0;return (x.eu||!F.der)&&manca(F,gradoGara(LEGHE[q.id],x)).length?1:0}
/* porta gli elementi almeno al livello che la lega chiede: i club partono in regola, tranne che per i posti */
function dota(F,L){F.x.tet=F.x.tet||0;var g=grado(L),R=REQ[g];["bar","luc","cam","spg"].forEach(function(j){F.x[j]=Math.max(F.x[j]||0,EXTRA[j].min,R.r[j]||0)});if(R.r.tab)F.x.tab=Math.max(F.x.tab,R.r.tab);if(R.cop&&F.l.t.p)F.l.t.s=F.l.t.c=1}
/* forbice sui tifosi: larga all'inizio, si stringe a ogni gara in casa (F.ng). Il centro non è mai quello esatto */
function forbice(W){
  var F=W.mio.fin,w=Math.max(.06,.36/(1+.3*(F.ng||0))),c=F.T*(1+w*(1.2*World.gen(W,"tifosi",W.mio.n)()-.6)),p=Math.pow(10,Math.max(1,Math.floor(Math.log(c*w)/Math.LN10)));
  return [Math.max(p,Math.round(c*(1-w)/p)*p),Math.round(c*(1+w)/p)*p];
}
/* [nome, capienza] se la capienza si conosce (stadi.js); nome = sempre, per ogni squadra */
function vero(n){return Object.prototype.hasOwnProperty.call(Stadi,n)&&Stadi[n][1]?Stadi[n]:null}
function nome(n){return Object.prototype.hasOwnProperty.call(Stadi,n)?Stadi[n][0]:""}
function tocca(k,j){return k===j||j==="c"&&CURVE.indexOf(k)>=0||k==="c"&&CURVE.indexOf(j)>=0}
function incorso(F,k){return F.lav.some(function(x){return x.k!=="x"&&tocca(k,x.k)})}
function chiuso(F,k){return F.lav.some(function(x){return x.k!=="x"&&tocca(k,x.k)&&(x.v==="s"||x.v==="r")})} /* sedili e anelli chiudono il lato */
/* il settore k come lo vede l'utente: le curve sono la somma delle parti costruite */
function settore(F,k){
  if(k!=="c")return F.l[k];var l=CURVE.map(function(j){return F.l[j]}).filter(function(x){return x.p}),o=F.l.o,e=F.l.e;
  function tutti(v){return l.length&&l.every(function(x){return x[v]})?1:0}return {p:posti({l:{t:{p:0},d:{p:0},o:o,e:e,a:F.l.a}}),s:tutti("s"),c:tutti("c"),r:Math.min(o.p?o.r:9,e.p?e.r:9)%9||1,a:F.l.a.p};
}
/* esegue sullo stadio il lavoro v del settore k: usata a fine lavori e per i conti in anticipo */
function fatto(F,k,v,q){
  var l=F.l[k];if(k!=="c"){if(v==="p")l.p+=q;else if(v==="r"){l.p+=q;l.r++}else l[v]=1;return}
  var o=F.l.o,e=F.l.e,a=F.l.a,R=settore(F,"c").r;function spazio(j){var x=F.l[j],m=0;for(var i=0;i<x.r;i++)m+=LATI[j].m[i];return m-x.p}
  if(v==="p"){var so=spazio("o"),se=spazio("e"),x=Math.min(so,Math.max(q-se,Math.round(q/2)));o.p+=x;e.p+=Math.min(se,q-x)}
  else if(v==="a"){var S0=settore(F,"c");a.p+=q;a.s=S0.s;a.c=S0.c}
  else if(v==="r")[o,e].forEach(function(x){if(x.r===R){x.p+=LATI.o.m[x.r];x.r++}});
  else [o,e,a].forEach(function(x){if(x.p)x[v]=1});
}
function giusto(F,L,b,A){return p3(L)*FASCE[b].q*(A||fasce(F,1)).q[b]}
/* chi va allo stadio: 2 x T persone con disponibilità diverse (PORTA) guardano prezzo e qualità di ogni fascia e scelgono quella che conviene di più, o restano a casa; se è piena passano alla seconda scelta.
   Una fascia a poco prezzo si riempie, ma toglie clienti alle altre */
var PORTA=[];(function(){for(var i=0;i<16;i++){var u=(i+.5)/16;PORTA.push(Math.pow(u/(1-u),.275))}})();
function vendi(F,L,m){
  var A=fasce(F),P=p3(L),n=PORTA.length,o={},re={},c=[],d=[],i,g,b,k,B=ORF.filter(function(b){o[b]=0;re[b]=A.p[b];return A.p[b]>0});
  for(i=0;i<n;i++){d.push(2*F.T*(m||1)/n);c.push(B.map(function(b){return Math.exp(3*(FASCE[b].q*A.q[b]*PORTA[i]-F.pr[b]/P)-(b==="s"?.3:0))}))}
  for(g=0;g<9;g++){var w=[],tot=B.map(function(){return 0}),su=0;
    for(i=0;i<n;i++){k=4.5;B.forEach(function(b,j){if(re[b]>=1)k+=c[i][j]});w.push(B.map(function(b,j){var x=re[b]>=1?d[i]*c[i][j]/k:0;tot[j]+=x;return x}))}
    for(i=0;i<n;i++)d[i]=0;
    B.forEach(function(b,j){if(!tot[j])return;var f=Math.min(1,re[b]/tot[j]);o[b]+=tot[j]*f;re[b]-=tot[j]*f;if(f<1){su=1;for(i=0;i<n;i++)d[i]+=w[i][j]*(1-f)}});if(!su)break}
  B.forEach(function(b){o[b]=Math.min(A.p[b],Math.round(o[b]))});return {v:o,p:A.p};
}
/* quota di posti occupati nel lato k, anello i (0 = primo) */
function pieno(F,L,k,i){if(chiuso(F,k)||!F.l[k].p)return 0;var x=vendi(F,L,1),b=i?"r"+(i+1):DI[k];return x.p[b]?x.v[b]/x.p[b]:0}
/* una gara in casa: spettatori, biglietti, negozi */
function gara(F,L,m){
  var x=vendi(F,L,m),o={sp:0,big:0,v:x.v,p:x.p};ORF.forEach(function(b){o.sp+=x.v[b];o.big+=x.v[b]*F.pr[b]});o.big=Math.round(o.big);
  o.neg=Math.round(o.sp*(F.x.neg*.05+RISTORO[F.x.bar||0])*p3(L));o.tot=o.big+o.neg;return o;
}
/* quanto i prezzi si allontanano da quelli giusti, in media sui posti: 1 = giusti */
function caro(F,L){var A=fasce(F,1),n=0,s=0;ORF.forEach(function(b){if(b!=="s"){n+=A.p[b];s+=A.p[b]*F.pr[b]/giusto(F,L,b,A)}});return n?s/n:1}
function dieci(x){return x<2000?Math.round(x/50)*50:Math.round(x/250)*250}
/* stadio di partenza per N posti (al massimo TETTO): oltre i 46 mila c'è il secondo anello, il terzo mai */
function impianto(N){
  function la(p,s,c,r){return {p:p,s:p&&s?1:0,c:p&&c?1:0,r:r||1}}var l,x,i,k,q,v;N=Math.min(TETTO,Math.round(N));
  if(N>46000){q=(N-46000)/24000;x=QUATTRO.map(function(k){return LATI[k].m[0]+Math.round(LATI[k].m[1]*q)});x[1]+=N-4000-x[0]-x[1]-x[2]-x[3];x[1]=Math.min(19000,x[1]);
    l={t:la(x[0],1,1,2),d:la(x[1],1,1,2),o:la(x[2],1,0,2),e:la(x[3],1,0,2),a:la(4000,1,0)}}
  else if(N<1500){v=dieci(N*.7);l={t:la(v,N>300,0),d:la(N-v,0,0),o:la(0),e:la(0),a:la(0)}}
  else{var a=N>36000?4000:0,R=N-a;x=[.32,.28,.2,.2].map(function(z){return dieci(R*z)});q=R-x[0]-x[1]-x[2]-x[3];x[1]+=q;
    for(i=0,v=0;i<4;i++){k=LATI[QUATTRO[i]].m[0];if(x[i]>k){v+=x[i]-k;x[i]=k}}for(i=0;i<4;i++){k=Math.min(v,LATI[QUATTRO[i]].m[0]-x[i]);x[i]+=k;v-=k}
    l={t:la(x[0],1,N>2500),d:la(x[1],N>2500,N>32000),o:la(x[2],N>12000,0),e:la(x[3],N>12000,0),a:la(a,a,0)}}
  return {l:l,x:{tab:N>40000?2:N>5000?1:0,neg:N>40000?3:N>18000?2:N>3000?1:0,sui:N>40000?2:N>18000?1:0}};
}
/* aspetto: ricorda com'era lo stadio all'inizio, così il disegno sa che cosa ha aggiunto il manager. rif0 = posti; per gli stadi famosi fam = squadra e rif = {lato: {p, r}}.
   Lo stadio famoso parte con i tetti del progetto vero (deciso con l'utente, 25 dicembre 2026) e sempre con gli angoli */
function aspetto(F,n,L){
  var f=Famosi.di(n),R={};
  if(f){if(!F.l.a.p){var v=4000,l=F.l;QUATTRO.forEach(function(k){var q=Math.min(l[k].p-500,1000);if(q>0&&v>0){l[k].p-=q;v-=q}});l.a={p:4000-v,s:1,c:0,r:1}}
    QUATTRO.concat("a").forEach(function(k){if(F.l[k].p&&(f.tet||(f.cop||"").indexOf(k)>=0))F.l[k].s=F.l[k].c=1});if(f.tet)F.x.tet=1;
    else QUATTRO.concat("a").forEach(function(k){if((f.cop||"").indexOf(k)<0&&!(k==="t"&&REQ[grado(L)].cop))F.l[k].c=0}); /* scoperto dove lo è davvero, ma la tribuna resta coperta se il campionato lo chiede */
    QUATTRO.concat("a").forEach(function(k){R[k]={p:F.l[k].p,r:F.l[k].r}});F.fam=n;F.rif=R}
  F.rif0=posti(F);return F}
var EFF={bar:"Più incasso per ogni spettatore",luc:"Serve per salire di categoria e per le coppe",cam:"Serve per salire di categoria e per le coppe",spg:"Serve per salire di categoria e per le coppe",tab:"Sponsor +3%",neg:"Più incasso per ogni spettatore",sui:SUITE+" posti di lusso",tet:"Un anello unico sopra tutte le tribune, il campo resta aperto: ogni posto vale di più"};
/* costo per passare dal livello n al successivo, con lo stadio di oggi */
/* il tabellone porta sponsor in percentuale: costa almeno 1,2 anni di quello che rende, se no nei club con sponsor ricchi si ripagherebbe in pochi mesi */
function costoEl(F,j,n){var X=EXTRA[j];return Math.max(500,j==="tab"?1.2*.03*F.spb:0,X.c*vale(F)*(X.p?1+.6*(n-X.min):1))}
/* tutti i livelli di un elemento: {n, t: nome, c: costo per arrivarci dal precedente, e: che cosa dà}. Non dipende dalla cassa */
function livelli(F,L,j){
  var X=EXTRA[j],o=[],P=p3(L),gp=-1;function eur(x){return x.toFixed(2).replace(".",",")+" € a spettatore"}
  for(var n=X.min;n<=X.max;n++){
    var g=-1;REQ.forEach(function(q,i){if(q.r[j]&&n>=q.r[j]&&(!REQ[i-1].r[j]||REQ[i-1].r[j]<q.r[j]||g===i-1))g=i});
    var e=j==="bar"?(RISTORO[n]?eur(RISTORO[n]*P):"Nessun incasso in più"):j==="neg"?(n?eur(n*.05*P):"Nessun incasso"):j==="tab"?(n?"Sponsor +"+3*n+"%":"Nessun effetto"):j==="sui"?(n?n*SUITE+" posti di lusso":"Nessun effetto"):j==="tet"?(n?"Ogni posto vale il "+Math.round(TET*100)+"% in più":"Nessun effetto"):g<0?"Basta per i dilettanti":"";
    if(g>gp)e+=(e?". ":"")+"Basta per "+REQ[g].n;gp=g; /* solo al livello che apre la categoria */
    o.push({n:n,t:X.l?X.l[n]:j==="sui"?(n?10*n+" suite":"Nessuna suite"):n?"Livello "+n:"Non c'è",c:n>X.min?Math.round(costoEl(F,j,n-1)):0,e:e})}
  return o}
/* ampliare conviene solo dove i posti si riempiono: lo dice l'ultima gara in casa */
function folla(F,k){var u=F.ult,b=DI[k],q=u&&u.p&&u.p[b]?u.v[b]/u.p[b]:-1;return q<0?"":q>.95?". All'ultima in casa era esaurito":q<.75?". All'ultima in casa c'erano posti liberi: ampliare non conviene":""}
function passo(p){return p<500?100:p<2000?250:p<5000?1000:2000}
/* lavori possibili in un lato, o tra gli extra con k = "x": {v, q, t: titolo, e: effetto, c: costo, w: settimane, no: perché non si può} */
/* prezzi al posto in quote di base(): LATI.pr per i posti nuovi, sedili e copertura. Abbassati il 26 dicembre 2026: un lavoro adatto al momento deve rientrare in circa un anno, se no l'utente compra solo giocatori */
var COSTO={s:.35,c:.5};LATI.t.pr=1.8;LATI.d.pr=1.1;LATI.o.pr=LATI.e.pr=LATI.c.pr=LATI.a.pr=.7;
function lavori(W,k){
  var F=W.mio.fin,c=base(F),o=[],l=F.l[k],d=LATI[k];
  if(k==="x")for(var j in EXTRA){var X=EXTRA[j],n=F.x[j],su=X.l&&X.l[n+1];o.push({v:j,q:1,t:j==="sui"?"10 suite":X.n+(n>=X.max?"":su?": "+su.toLowerCase().replace("tv","TV"):(j==="neg"?", livello ":" ")+(n+1)),e:EFF[j],c:costoEl(F,j,n),w:X.w,
    no:n>=X.max?"Già al massimo":j==="sui"&&posti(F)<1e4?"Servono almeno 10 mila posti":j==="sui"&&!F.l.t.c?"Serve la tribuna coperta":j==="tet"&&!ORD.every(function(z){return F.l[z].p&&F.l[z].c})?"Prima vanno coperti tutti i settori, angoli compresi":""})}
  else if(k==="c"){
    var A=F.l.a,oe=[F.l.o,F.l.e],R=settore(F,k).r,sp=0;l=settore(F,k);oe.forEach(function(y){for(var i=0;i<y.r;i++)sp+=LATI.o.m[i];sp-=y.p});
    function manca_(v){return CURVE.reduce(function(z,j){var y=F.l[j];return z+(y.p&&!y[v]?y.p:0)},0)}
    var due=oe[0].p+oe[1].p,qp=Math.min(sp,2*passo(due/2)),ms=manca_("s"),mc=manca_("c"),alza=oe.filter(function(y){return y.p&&y.r===R}),qr=alza.length*(LATI.o.m[R]||0);
    /* gli angoli non sono un lavoro a parte (dell'utente, 26 dicembre 2026): appena i quattro lati li reggono, il prossimo aumento di posti delle curve li chiude */
    var an=LATI.a.m[0]-A.p,reg=QUATTRO.every(function(j){return F.l[j].p>=.4*LATI[j].m[0]}),qz=function(x){return x*c*((R>1?1:d.pr)+l.s*COSTO.s+l.c*COSTO.c)};
    if(an>0&&(reg||sp<=0))o.push({v:"a",q:an,t:"posti",e:"Le curve si allargano e chiudono gli angoli"+folla(F,k),c:qz(an),w:6,no:reg?"":"Per allargarsi agli angoli servono tribuna e distinti almeno al 40%"});
    else if(sp>0)o.push({v:"p",q:qp,t:"posti",e:(due?"Stessa qualità del settore":"Settore nuovo")+folla(F,k),c:qz(qp),w:4,no:""});
    if(ms)o.push({v:"s",q:1,t:"Sedili",e:"Si sta meglio: viene più gente e puoi alzare il biglietto. Settore chiuso",c:ms*c*COSTO.s,w:2,no:""});
    if(mc)o.push({v:"c",q:1,t:"Copertura",e:"Si sta meglio: viene più gente e puoi alzare il biglietto",c:mc*c*COSTO.c,w:6,no:l.s?"":"Prima servono i sedili"});
    if(due&&R<3)o.push({v:"r",q:qr,t:(R+1)+"° anello",e:"Settore chiuso durante i lavori"+folla(F,k),c:qr*c,w:R===1?12:16,no:sp>0||an>0?"Prima il settore va portato al massimo":l.s?"":"Prima servono i sedili"});
  }
  else{
    var pieni=0;for(var i=0;i<l.r;i++)pieni+=d.m[i];var r=pieni-l.p,q=Math.min(r,k==="a"?r:passo(l.p));
    if(r>0)o.push({v:"p",q:q,t:"posti",e:(l.p?"Stessa qualità del settore":"Settore nuovo")+folla(F,k),c:q*c*((l.r>1?1:d.pr)+l.s*COSTO.s+l.c*COSTO.c),w:d.w,no:k==="a"&&!QUATTRO.every(function(j){return F.l[j].p>=.4*LATI[j].m[0]})?"Servono i quattro lati almeno al 40%":""});
    if(l.p&&!l.s)o.push({v:"s",q:1,t:"Sedili",e:"Si sta meglio: viene più gente e puoi alzare il biglietto. Settore chiuso",c:l.p*c*COSTO.s,w:2,no:""});
    if(l.p&&!l.c)o.push({v:"c",q:1,t:"Copertura",e:"Si sta meglio: viene più gente e puoi alzare il biglietto",c:l.p*c*COSTO.c,w:6,no:l.s?"":"Prima servono i sedili"});
    if(l.p&&k!=="a"&&l.r<3)o.push({v:"r",q:d.m[l.r],t:(l.r+1)+"° anello",e:"Settore chiuso durante i lavori"+folla(F,k),c:d.m[l.r]*c,w:l.r===1?12:16,no:l.p<pieni?"Prima il settore va portato al massimo":l.s?"":"Prima servono i sedili"});
  }
  o.forEach(function(x){x.c=Math.round(x.c);if(k!=="x"||x.v==="sui"||(x.v==="tet"||CURA[x.v])&&F.x[x.v]<EXTRA[x.v].max){var m=manutenzione(F),z=F.x,l0;if(k==="x"){z[x.v]+=x.q;x.m=Math.max(0,manutenzione(F)-m);z[x.v]-=x.q}else{l0=F.l;F.l=JSON.parse(JSON.stringify(l0));fatto(F,k,x.v,x.q);x.m=Math.max(0,manutenzione(F)-m);F.l=l0}} /* manutenzione in più all'anno */
    if(!x.no)x.no=(k==="x"?F.lav.some(function(y){return y.k==="x"&&y.v===x.v}):incorso(F,k))?"Lavoro già in corso":F.cassa<x.c?"Cassa insufficiente":""});return o;
}
/* modalità Allenatore: lavori e prezzi li decide solo il club (direttore.js, club = 1), prestiti mai */
function bloccato(W,club){return !club&&!!(W.mio.man&&W.mio.man.gest==="all")}
/* club = 1: lo decide la società in modalità Allenatore; 2: lavoro obbligatorio, si fa anche senza soldi in cassa */
function costruisci(W,k,v,club){if(bloccato(W,club))return false;var F=W.mio.fin,x=lavori(W,k).filter(function(y){return y.v===v})[0];if(!x||x.no&&!(club===2&&x.no==="Cassa insufficiente"))return false;muovi(F,"lav",-x.c);F.lav.push({k:k,v:v,q:x.q,r:x.w});return true}
function finito(F,x){if(x.k==="x"){F.x[x.v]+=x.q;return}var P=pol(F);fatto(F,x.k,x.v,x.q);if(!P&&pol(F))F.pr.p=Math.max(1,Math.round(FASCE.p.q/FASCE.t.q/RESTO*F.pr.t))}
function prezzo(W,b,p,club){if(FASCE[b]&&!bloccato(W,club))W.mio.fin.pr[b]=lim(Math.round(p),1,2000)}

/* ---- cassa ---- */
function muovi(F,v,x){x=Math.round(x);if(!x)return;F.cassa+=x;F.mov[v]=(F.mov[v]||0)+x}
/* ---- quando arrivano i soldi (deciso dall'utente) ----
   A inizio stagione tutti i diritti TV e la prima quota degli sponsor, poi le rate. Stipendi, gestione e manutenzione ogni settimana, premi quando si conquistano.
   F.gia = quanto il club aveva già incassato prima che arrivasse l'utente */
var RATE=[15,25,35];
/* sponsor a tappe (dell'utente, 24 dicembre 2026): una quota a inizio stagione, poi quattro rate uguali alle settimane RATE e a fine stagione. alto() = 0 tra i dilettanti, 1 nei campionati alti: lì la quota iniziale scende dal 70 al 60% e ogni rata dipende per tre quarti dalla classifica di quel momento */
function alto(L){return lim((L.level-35)/25,0,1)}
function subito(L){return .7-.1*alto(L)}
/* rendimento rispetto all'obiettivo: 1 = centrato, fino a 1,25 se si fa molto meglio, 0 un quarto di classifica più giù */
/* pn = obiettivo normale: in modalità Allenatore ai club più forti se ne chiede uno più alto, che non deve costare soldi */
function merito(W,p,n){var o=W.mio.ob,z=o&&(o.pn||o.pos);return z?lim(1-(p-z)/Math.max(2,n/4)*(p>z?1:.25),0,1.25):1}
function rata(L,F,m){return (1-subito(L))/4*sponsor(F)*(1-.75*alto(L)*(1-m))}
function ora(W,LEGHE){var q=squadra(W),x;if(W.leghe[q.id].played<5)return 1;x=posto(W,LEGHE);return merito(W,x.p,x.n)}
function preso(F,v){return (F.mov[v]||0)+(F.gia&&F.gia[v]||0)}
function anticipo(W,LEGHE){var F=W.mio.fin;muovi(F,"spo",subito(LEGHE[squadra(W).id])*sponsor(F));muovi(F,"tv",tv(LEGHE[squadra(W).id],F.tp))}
/* cassa con cui si chiuderà la stagione, secondo la stima di oggi */
function finale(W,LEGHE){var F=W.mio.fin,o,s;if(W.fine)return F.cassa;o=stimaAnno(W,LEGHE);s=F.ap;for(var k in o)s+=o[k];return Math.round(s)}
/* budget: quanto si può spendere adesso chiudendo comunque la stagione a zero (schema dell'utente, 24 dicembre 2026): riserva + entrate fisse + incassi stimati - costi. Negativo = si chiuderà in rosso. Mai più della cassa di oggi */
function margine(W,LEGHE){var x=finale(W,LEGHE);return x>0?Math.min(x,Math.max(0,W.mio.fin.cassa)):x}
/* prezzo di un giocatore che migliora il club n: 2 punti sopra la media dei suoi undici più forti */
function colpo(W,n){var R=W.rose&&W.rose[n],v;if(!R)return 0;v=R.g.map(function(g){return g.v}).sort(function(a,b){return b-a}).slice(0,11);return mercato().base(v.reduce(function(a,b){return a+b},0)/v.length+2)}
/* il budget (margine: riserva più utile stimato, cessioni comprese) è un consiglio, non un divieto (dell'utente, 29 dicembre 2026, ribadito il 31): in Manager si può comprare in deficit con la cassa del momento, fino a SFORO, sapendo di doverlo coprire entro fine anno con più incassi o vendendo. Chi non rientra ne risponde nella fiducia. In modalità Allenatore decide il club (direttore.js) */
var SFORO=1;
function tetto(W){return bloccato(W)?Infinity:Math.max(0,margine(W,LG),SFORO*W.mio.fin.cassa)*MAN().apertura(W)}
/* ---- che cosa pensa la società dei conti ---- {k: 0 soddisfatta, 1 prudente, 2 preoccupata, 3 sfiducia, t: perché}. Conta come si chiuderà la stagione, in quote degli stipendi, e quante di fila si sono già chiuse in rosso (F.sr). A stagione finita F.sr la comprende già */
var UMORE=["Soddisfatta","Prudente","Preoccupata","Sfiducia"];
function societa(W,LEGHE){
  var F=W.mio.fin,q=finale(W,LEGHE)/Math.max(1,stipendi(W,LEGHE)),r=(F.sr||0)-(W.fine&&F.cassa<0?1:0);
  if(q<0&&r>=2)return {k:3,t:"Sarebbe la terza stagione di fila in rosso."};if(q<-.3)return {k:3,t:"Il rosso previsto è troppo grande per il club."};
  if(q<0&&r)return {k:2,t:"Sarebbe la seconda stagione di fila in rosso."};if(q<-.1)return {k:2,t:"La stagione è avviata a un forte rosso."};
  return q<0?{k:1,t:"La stagione è avviata a un piccolo rosso."}:r?{k:1,t:"L'ultima stagione era in rosso, ora i conti tornano."}:{k:0,t:"La stagione è avviata a chiudersi in attivo."};
}
/* conto di un anno normale con i giocatori e i prezzi di oggi, voce per voce, senza coppe */
function annoTipo(W,LEGHE){
  var q=squadra(W),L=LEGHE[q.id],F=W.mio.fin,g=gara(F,L,1),n=W.leghe[q.id].cal.length/2,x=posto(W,LEGHE);if(affitto(W,LEGHE,{}))g={big:0,neg:0,tot:0};
  return {tv:tv(L,F.tp),spo:sponsor(F),big:n*g.big,neg:n*g.neg,pre:quotaPremio(x.p,x.n)*log(L.level,LIV,SCUD),sti:-stipendi(W,LEGHE),ges:-gestione(W,LEGHE),man:-manutenzione(F)};
}
/* stima di fine stagione, rifatta ogni settimana: quello che è già successo più il resto. Costi, TV e sponsor sono noti; gli incassi delle gare in casa che mancano partono dalla stima dei tifosi (forbice) e si correggono con la media vera di quelle giocate; il premio di campionato e le rate degli sponsor sono quelli del posto di oggi. Delle coppe solo le gare già in calendario: costi, incassi in casa e premio d'ingresso, non le vittorie. Mercato e lavori futuri no */
function stimaAnno(W,LEGHE){
  var q=squadra(W),L=LEGHE[q.id],F=W.mio.fin,o={},c4=0,r=(World.SETT-F.s)/World.SETT,k=0,n=0,fc=0,x=posto(W,LEGHE),f=forbice(W),T=F.T,g;
  VOCI.forEach(function(v){o[v[0]]=F.mov[v[0]]||0});if(W.fine)return o;
  Agenda.partite(W,W.mio.n).forEach(function(p){if(p.eu&&EU[p.eu.c]&&(p.eu.t==="FC"||p.eu.t==="G1")&&!fc++&&!p.fatta)o.pre+=EU[p.eu.c].FC;if(!p.fatta)o.ges-=costoCoppa(p.eu,gestione(W,LEGHE));if(p.casa&&!p.neutro){if(!p.fatta){n++;if(p.eu&&p.eu.c==="C4")c4++}else if(!affitto(W,LEGHE,p)&&p.sett>(F.da||0))k++}});
  F.T=(f[0]+f[1])/2;g=gara(F,L,1);F.T=T;if(affitto(W,LEGHE,{}))n=c4=0;o.ges-=CASA*c4*g.big;
  o.tv+=Math.max(0,tv(L,F.tp)-preso(F,"tv"));o.spo+=(RATE.filter(function(s){return s>F.s}).length+1)*rata(L,F,ora(W,LEGHE));
  ["big","neg"].forEach(function(v){o[v]+=n*((F.mov[v]||0)+3*g[v])/(k+3)});
  o.sti-=stipendi(W,LEGHE)*r;o.ges-=gestione(W,LEGHE)*r;o.man-=manutenzione(F)*r;o.pre+=quotaPremio(x.p,x.n)*log(L.level,LIV,SCUD);
  if(F.pre)o.rat-=F.pre.r*Math.min(F.pre.n,World.SETT-F.s);return o;
}
/* osservatori: euro a stagione per livello, da 0 (gratis) a 6 (valore esatto), uguali per tutti i club (deciso dall'utente). Si pagano in anticipo: scelta e rinnovo in affari.js, effetto sulle stime in campo.js */
var OSS=[0,1e4,1e5,7e5,4e6,15e6,5e7];
/* misura della società per i prestiti: un quinto dei ricavi di un anno */
function budget(W,LEGHE){var a=annoTipo(W,LEGHE);return .2*(a.tv+a.spo+a.big+a.neg)}
function massimo(W,LEGHE,n){return !PREST[n]||W.mio.fin.pre?0:Math.round(budget(W,LEGHE)*PREST[n][1]/100)*100}
/* pre = {r: rata, n: settimane che mancano, c: somma ricevuta, t: durata} */
function prestito(W,LEGHE,x,n){if(bloccato(W))return false;var F=W.mio.fin;x=Math.round(x);if(!PREST[n]||!(x>0)||x>massimo(W,LEGHE,n))return false;F.pre={r:Math.ceil(x*(1+PREST[n][0])/n),n:n,c:x,t:n};muovi(F,"pst",x);return true}
/* quanto serve per chiudere subito il prestito: il capitale che resta, senza gli interessi futuri */
function residuo(F){var p=F.pre;return !p?0:p.c?Math.ceil(p.c*p.n/p.t):p.r*p.n}
function estingui(W){if(bloccato(W))return false;var F=W.mio.fin,x=residuo(F);if(!x||F.cassa<x)return false;muovi(F,"rat",-x);F.pre=null;return true}

/* si può andare sotto zero durante l'anno: conta come si chiude. Dopo una chiusura in rosso la proprietà mette fino a CAPIT degli stipendi, nelle due modalità; il resto del debito passa all'anno dopo. F.sr = chiusure in rosso di fila */
var CAPIT=.1;
var UTILE=.08,PROP=.06; /* UTILE = risultato tipico di un anno normale in quote degli stipendi, PROP = quanto può spostarsi in su o in giù (24 dicembre 2026: l'utente non vuole un gioco sempre in perdita) */
/* riserva di partenza in "colpi" [club in pari, quanto pesa la salute, massimo]. Nella prima stagione è la metà: i soldi dell'estate sono già nella rosa vera */
function quota(W){return W.anno?[.55,.8,1.4]:[.28,.4,.7]}
var PARI=.15;
/* ---- stadi degli altri club (deciso dall'utente, 26 dicembre 2026) ----
   Il club lasciato tiene lo stadio com'era. Quelli del computer si ampliano se il club cresce: al ritmo dei tifosi, partendo dal rapporto vero tra posti e tifosi, e fino ai posti chiesti dalla sua categoria. Non si rimpiccioliscono mai */
function forte(t){return Math.max(blas(t),(blas(t)+E.forza(t))/2)}
function tutti(W,f){for(var k in W.leghe)W.leghe[k].teams.forEach(f);if(W.eu&&W.eu.est)for(k in W.eu.est)W.eu.est[k].forEach(f)}
function stadi(W){if(!W.sta){var S=W.sta={t:{},c:{},v:{}};tutti(W,function(t){S.t[t.n]=Math.round(log(forte(t),BX,BY))})}return W.sta}
/* posti di oggi: quelli costruiti in carriera, o quelli veri; 0 = non noti */
function capienza(W,n){var V=vero(n);return W.sta&&W.sta.c[n]||(V?V[1]:0)}
/* livello che decide gli elementi e i posti minimi: quello della lega, o quello del club se è molto più forte */
function livello(L,t){return {level:Math.max(L?L.level:-99,forte(t)-8)}}
function deposita(W){
  var F=W.mio&&W.mio.fin;if(!F||!F.l||!F.n)return;var S=stadi(W);F.lav.forEach(function(x){finito(F,x)});F.lav=[]; /* i lavori già pagati si finiscono */
  S.v[F.n]=JSON.parse(JSON.stringify({l:F.l,x:F.x,rif0:F.rif0,fam:F.fam,rif:F.rif}));S.c[F.n]=posti(F);
}
/* una volta l'anno, dopo il cambio di stagione */
function crescita(W,LEGHE){
  if(!W.mio)return;var S=stadi(W);
  function uno(t,L){
    if(t.n===W.mio.n)return;var c=capienza(W,t.n),T=log(forte(t),BX,BY),T0=S.t[t.n]||(S.t[t.n]=Math.round(T)),V=vero(t.n),r=World.gen(W,"ampliamento",t.n);
    if(!c)c=Math.round(.9*T0);var q=Math.min(1.1,(V?V[1]:.9*T0)/T0),su=Math.max(0,Math.log(T/T0));
    if(q<.85)q+=(.85-q)*Math.min(1,su); /* chi aveva uno stadio piccolo per i suoi tifosi lo adegua solo se cresce davvero */
    var m=REQ[grado(livello(L,t))].p,z=Math.max(T>1.25*T0?q*T:0,m),N;if(z<1.12*c||c>=TETTO||r()>Math.min(.75,c<m?.75:.12+.6*Math.log(z/c)))return; /* più lo stadio è inadeguato, prima si amplia */
    N=dieci(Math.min(TETTO,z,c+Math.max(800,.15*c,.4*(z-c))));if(N<=c)return;S.c[t.n]=N;
    if(S.v[t.n]){var l=S.v[t.n].l,I=impianto(N).l;ORD.forEach(function(k){["p","s","c","r"].forEach(function(j){l[k][j]=Math.max(l[k][j],I[k][j])})});S.c[t.n]=posti(S.v[t.n])}
  }
  for(var k in W.leghe)W.leghe[k].teams.forEach(function(t){uno(t,LEGHE[k])});
  if(W.eu&&W.eu.est)for(k in W.eu.est)W.eu.est[k].forEach(function(t){uno(t,null)});
}
/* mon = stipendi che la proprietà sostiene, al posto di quelli di oggi, e tp = posto per i diritti TV (sostegno) */
function nuovo(W,LEGHE,mon,tp){
  var q=squadra(W),L=LEGHE[q.id],r=World.gen(W,"stadio",W.mio.n),V=capienza(W,W.mio.n),sv=W.sta&&W.sta.v[W.mio.n],T=log(blas(q.t),BX,BY),I;T=Math.round(V?Math.pow(T,.75)*Math.pow(V,.25):T);I=sv?JSON.parse(JSON.stringify(sv)):impianto(V||T*(.8+.3*r()));
  var F=W.mio.fin={ver:2,n:W.mio.n,s:W.sett,da:W.sett,cassa:0,T:T,f:0,l:I.l,x:I.x,pr:{},lav:[],pre:null,spb:0,sce:0,mov:{},prec:null,ult:null,ap:0,der:1,ng:0,tp:tp||posto(W,LEGHE)};listino(W,LEGHE);dota(F,W.sta&&W.sta.c[W.mio.n]&&!sv?livello(L,q.t):L);if(sv){["rif0","fam","rif"].forEach(function(k){if(I[k]!==undefined)F[k]=I[k]})}else{aspetto(F,W.mio.n,L);if(F.fam&&W.sta&&W.sta.c[F.n]){var o=vero(F.n);if(o)F.rif=aspetto({l:impianto(o[1]).l,x:{}},F.n,L).rif}} /* stadio famoso ampliato: il disegno mostra che cosa si è aggiunto a quello vero */
  F.er=Math.round(Math.max(0,posti(F)-1.2*T));var A=fasce(F,1);ORF.forEach(function(b){F.pr[b]=Math.max(1,Math.round(giusto(F,L,b,A)))});
  /* sponsor: secondo campionato e blasone (mercatoSpo). u = utile o di un anno normale, in quote degli stipendi: la proprietà copre la rosa di partenza, chi ha una rosa cara per il suo blasone parte in pari. L'utile resta sotto i tre quarti degli incassi dello stadio: senza spettatori si chiude in rosso (chiesto dall'utente) */
  var a=annoTipo(W,LEGHE),x=posto(W,LEGHE),w=mon||-a.sti,sal=MAN().salute(W,W.mio.n),eu=!inEuropa(W)?0:L.level>70&&x.p<=4?8e6:L.level>55?4e6:0;
  var al=a.ges+a.man+a.tv+a.big+a.neg+a.pre+eu,tb=1+.03*F.x.tab,u=Math.min(.66*(a.big+a.neg)/w,UTILE+PROP*Math.tanh((mercatoSpo(L,q.t)*tb+al-w)/w/.35));
  F.spb=Math.round(Math.max(.12*w,(1+u)*w-al)/tb);if(mon)return F;F.mon=Math.round(w);firma(W);
  /* riserva: l'avanzo dell'anno prima, secondo i conti del club: in salute circa un giocatore che migliora la squadra, in pari mezzo, in difficoltà quasi nulla */
  var Q=quota(W);F.cassa=Math.round(lim(Q[0]+Q[1]*sal,0,Q[2])*colpo(W,W.mio.n));F.ap=F.cassa;
  if(!F.s)anticipo(W,LEGHE);else{var u=F.s/World.SETT;F.gia={spo:Math.round(subito(L)*sponsor(F)+RATE.filter(function(s){return s<=F.s}).length*rata(L,F,1)),tv:Math.round(a.tv)};F.cassa+=Math.round(F.gia.spo-sponsor(F)*u+F.gia.tv-a.tv*u);F.ap=F.cassa}
  /* prima stagione: senza mercato d'estate non si può rimediare vendendo, quindi chi non tocca nulla deve poter chiudere almeno in pari (stima, con un margine) */
  if(!W.anno){var g=Math.round(PARI*colpo(W,W.mio.n)-finale(W,LEGHE));if(g>0){F.cassa+=g;F.ap+=g}}
  return F;
}
/* solo la forma di uno stadio da N posti, per disegnarlo: club fuori dai campionati del gioco */
function sagoma(N,L,n){var I=impianto(N),F={l:I.l,x:I.x,lav:[],pr:{},T:N};dota(F,L);return aspetto(F,n,L)}
/* finanze che l'utente troverebbe arrivando adesso nel club n. Non modifica nulla */
function stima(W,LEGHE,n){var V={};for(var k in W)V[k]=W[k];V.mio={n:n};return nuovo(V,LEGHE)}
function assicura(W,LEGHE){
  LG=LEGHE;if(!W.mio||!squadra(W))return;stadi(W);var V=W.mio.fin,F0=V;if(V&&V.ver===2&&V.n===W.mio.n&&V.x.luc){V.x.tet=V.x.tet||0;if(!V.kp||!V.kc)listino(W,LEGHE);if(V.pr.p===undefined)V.pr.p=Math.max(1,Math.round(FASCE.p.q/FASCE.t.q/RESTO*V.pr.t));if(!F0.mon){firma(W);F0.mon=Math.round(stipendi(W,LEGHE))}return}nuovo(W,LEGHE);
  if(V&&V.ver!==2&&V.n===W.mio.n){var F=W.mio.fin;["cassa","T","lav","er","ap"].forEach(function(k){if(V[k]!==undefined)F[k]=V[k]})} /* prima versione: restano cassa, stadio e tifosi */
}
/* richiamo della partita x: avversaria forte o coppa europea portano più gente, un momento buono anche */
function richiamo(W,x,F,mia){var m=1+.12*F.f,q=Agenda.trova(W,x.casa?x.a:x.h);if(x.eu&&EU[x.eu.c])m+=.15;else if(q)m+=lim((E.forza(W.leghe[q.id].teams[q.i])-mia)/120,-.15,.2);return m}
/* pubblico della gara in casa x. Con fissa = true (gara seguita) il richiamo resta scritto, così il numero visto in partita è quello che poi finisce nei conti */
function pubblico(W,LEGHE,x,fissa){
  var F=W.mio.fin,q=squadra(W),k=x.slot+"|"+x.a,m=F.og&&F.og.k===k?F.og.m:richiamo(W,x,F,E.forza(q.t))*(.96+.08*World.gen(W,"pubblico",x.slot)());
  if(fissa)F.og={k:k,m:m};return gara(F,LEGHE[q.id],m);
}
/* posti aperti in vendita, posti di lusso compresi */
function aperti(p){return ORF.reduce(function(a,b){return a+(p[b]||0)},0)}
/* conta le settimane passate dall'ultima volta: quota, gestione, rata, lavori, gare in casa e premi di coppa */
function aggiorna(W,LEGHE){
  if(!W.mio||!squadra(W))return;assicura(W,LEGHE);var F=W.mio.fin;if(F.s>=W.sett)return;firma(W);
  var q=squadra(W),L=LEGHE[q.id],P=Agenda.partite(W,W.mio.n).filter(function(x){return x.fatta});
  while(F.s<W.sett){var s=++F.s;
    if(RATE.indexOf(s)>=0)muovi(F,"spo",rata(L,F,ora(W,LEGHE)));
    muovi(F,"sti",-stipendi(W,LEGHE)/World.SETT);
    muovi(F,"ges",-gestione(W,LEGHE)/World.SETT);muovi(F,"man",-manutenzione(F)/World.SETT);
    if(F.pre){muovi(F,"rat",-F.pre.r);if(--F.pre.n<=0)F.pre=null}
    P.filter(function(x){return x.sett===s}).forEach(function(x){
      var pr0=F.mov.pre||0,bi0=F.mov.big||0;
      if(x.casa&&!x.neutro&&affitto(W,LEGHE,x))F.ult={sp:0,big:0,neg:0,s:s,av:x.a,af:1}; /* in affitto: nessun incasso */
      else if(x.casa&&!x.neutro){var g=pubblico(W,LEGHE,x),Z=F.ps=F.ps||{n:0,v:{},p:{}};delete F.og;Z.n++;ORF.forEach(function(b){Z.v[b]=(Z.v[b]||0)+g.v[b];Z.p[b]=(Z.p[b]||0)+g.p[b]});
        muovi(F,"big",g.big);muovi(F,"neg",g.neg);F.ult={sp:g.sp,big:g.big,neg:g.neg,s:s,av:x.a,v:g.v,p:g.p};F.ng=Math.min(20,(F.ng||0)+1);F.T=Math.max(60,Math.round(F.T*(1+lim(.012*(1-caro(F,L)),-.012,.004*(g.sp>.8*posti(F)?1:0)))))}
      F.f=Math.round(1000*(.85*F.f+.15*(x.e==="v"?1:x.e==="p"?-1:0)))/1000;F.T=Math.max(60,Math.round(F.T*(x.e==="v"?1.003:x.e==="p"?.9975:1)));
      coppa(F,x,P,L);muovi(F,"ges",-costoCoppa(x.eu,gestione(W,LEGHE)));
      if(x.eu&&x.eu.c==="C4")muovi(F,"ges",-PARTITA*((F.mov.pre||0)-pr0-(x.eu.t==="G1"?EU.C4.FC:0))-CASA*((F.mov.big||0)-bi0))});
    F.lav.forEach(function(x){if(--x.r<=0)finito(F,x)});F.lav=F.lav.filter(function(x){return x.r>0});
  }
}
function coppa(F,x,P,L){
  var m=x.eu,p=m&&EU[m.c],z;if(!m)return;
  if(!p){if(/^[A-Z]{3}$/.test(m.c)){z=log(L.level,LIV,SCUD);if(m.leg!==2&&{SF:1,FI:1}[m.t])muovi(F,"pre",{SF:.05,FI:.07}[m.t]*z);if(m.t==="FI"&&x.passa)muovi(F,"pre",.18*z)}return} /* coppa nazionale: si incassa al turno raggiunto */
  if(m.t==="FC"){if(x.e==="v")muovi(F,"pre",p.vit);if(!P.some(function(y){return y.eu&&y.eu.c===m.c&&y.eu.t==="FC"&&y.slot<x.slot}))muovi(F,"pre",p.FC);return}
  if(/^G\d$/.test(m.t)){if(x.e==="v")muovi(F,"pre",p.vit);if(m.t==="G1")muovi(F,"pre",p.FC);return}
  if(m.leg===2){if(x.passa&&TPREL.indexOf(m.t)>=0)muovi(F,"pre",prel(m.c));return}
  if(TPREL.indexOf(m.t)>=0){if(x.passa)muovi(F,"pre",prel(m.c));return}
  if(p[m.t])muovi(F,"pre",p[m.t]);if(m.t==="FI"&&x.passa)muovi(F,"pre",p.v);
}
function quotaPremio(p,n){return p===1?1:p===2?.7:p===3?.5:p===4?.4:p<=n/2?.2:0}
/* niente doppio malus (chiesto dall'utente): dove le rate dipendono dalla classifica una cattiva stagione non abbassa anche lo sponsor dell'anno dopo; il calo, fino all'8%, resta solo dove le rate sono fisse */
/* fine stagione: premi di classifica e di coppa nazionale, tifosi. fine = W.mio.fine, meglio = quota di stagioni in cui sarebbe andata peggio */
function chiudi(W,LEGHE,fine,meglio){
  aggiorna(W,LEGHE);var F=W.mio.fin,q=squadra(W);if(!F||!q)return;
  var L=LEGHE[q.id],Z=log(L.level,LIV,SCUD),n=W.leghe[q.id].teams.length,p=fine.pos,c=fine.cn,v=c&&c.v&&c.t==="FI";
  var x=fine.camp?1:quotaPremio(p,n);if(fine.sale)x=Math.max(x,.8);
  muovi(F,"pre",x*Z);muovi(F,"spo",rata(L,F,fine.scende?0:fine.camp||fine.sale?Math.max(1,merito(W,p,n)):merito(W,p,n)));F.sr=F.cassa<0?(F.sr||0)+1:0;F.tp={p:fine.sale?n:fine.scende?1:p,n:n};
  var t=.2*(meglio-.5)+(fine.sale?.2:0)-(fine.scende?.12:0)+(p===1?.06:0)+(v?.03:0),e=fine.eu;if(e)t+=e.v&&e.t==="FI"?.12:{FI:.08,SF:.06,QF:.04,OT:.03,FC:.02,GI:.02}[e.t]||0;
  F.T=Math.max(60,Math.round(F.T*(1+Math.min(fine.sale?.2:.12,t))));F.sc0=F.sce;F.pro=fine.sale||fine.camp?2:fine.ok?1:0;if(fine.sale||fine.scende)F.sce=fine.scende?1:2;F.sa=fine.sale?1:0;
}
/* ---- quanto mette la proprietà (dell'utente, 29 dicembre 2026) ---- F.mon = monte stipendi che sostiene. Ogni estate segue per intero crescita, età e cambi di serie della rosa; degli stipendi aggiunti o tolti sul mercato solo una parte, secondo i risultati (SOST: obiettivo mancato, centrato, promozione o titolo; tagli).
   Lo sponsor si rifà poi come per un club appena preso, con lo stadio che il club avrebbe di suo: quello che l'utente ha costruito resta un guadagno in più. Prima restava quasi fermo mentre gli stipendi correvano, e dal secondo anno i conti andavano alla deriva in su o in giù */
var SOST=[.1,.35,.6],TAGLI=.35;
function sostegno(W,LEGHE,prima){ /* prima = contratti dell'anno finito */
  var F=W.mio.fin,ora=F.con,sce=F.sce,w=stipendi(W,LEGHE),a,b,m,d,V={},k;
  F.sce=F.sc0===undefined?sce:F.sc0;a=stipendi(W,LEGHE);F.con=prima||ora;b=stipendi(W,LEGHE);F.con=ora;F.sce=sce; /* a = rosa di oggi senza il cambio di serie, b = la stessa con i contratti di prima */
  m=((F.mon||b)+a-b)*w/Math.max(1,a);d=w-m;F.mon=Math.round(Math.max(.6*w,m+d*(d>0?SOST[F.pro||0]:TAGLI)));delete F.sc0;delete F.pro;
  for(k in W)V[k]=W[k];V.mio={n:W.mio.n};F.spb=nuovo(V,LEGHE,F.mon,F.tp).spb;
}
/* annata nuova, dopo World.prossima */
function annata(W,LEGHE){
  if(!W.mio)return;var F=W.mio.fin;if(!F||F.n!==W.mio.n){deposita(W);W.mio.fin=null;assicura(W,LEGHE);return}
  F.s=0;delete F.da;F.prec=F.mov;F.mov={};F.ap=F.cassa;F.ult=null;delete F.ps;delete F.og;F.der=F.sa?1:0;delete F.sa;F.ng=Math.floor((F.ng||0)/2);delete F.gia;listino(W,LEGHE);var c0=F.con;firma(W,1);sostegno(W,LEGHE,c0);if(F.cassa<0)muovi(F,"cap",Math.min(-F.cassa,CAPIT*stipendi(W,LEGHE)));anticipo(W,LEGHE);
}
/* controllo dei dati letti da file: null se va bene */
function controlla(W){
  if(W.sta!==undefined)try{var S=W.sta,num=function(o){return Object.keys(o).every(function(k){return k.length<80&&typeof o[k]==="number"&&o[k]===Math.floor(o[k])&&o[k]>=0&&o[k]<3e5})};
    if(!num(S.t)||!num(S.c)||!Object.keys(S.v).every(function(n){var v=S.v[n];return n.length<80&&(v.fam===undefined||typeof v.fam==="string"&&v.fam.length<80)&&(v.rif===undefined||num(QUATTRO.concat("a").reduce(function(o,k){o[k+"p"]=v.rif[k].p;o[k+"r"]=v.rif[k].r;return o},{})))&&num({r:v.rif0})&&ORD.every(function(k){return num(v.l[k])&&v.l[k].r>=1&&v.l[k].r<=LATI[k].m.length&&v.l[k].s<2&&v.l[k].c<2})&&Object.keys(EXTRA).every(function(k){return v.x[k]>=EXTRA[k].min&&v.x[k]<=EXTRA[k].max&&v.x[k]===Math.floor(v.x[k])})}))return "stadi non validi"}catch(e){return "stadi non validi"}
  var F=W.mio&&W.mio.fin;if(!F)return null;
  function int(x,a,b){return typeof x==="number"&&x===Math.floor(x)&&x>=a&&x<=b}function soldi(x){return int(x,-1e13,1e13)}
  function voci(m){return !!m&&typeof m==="object"&&Object.keys(m).every(function(k){return VOCI.some(function(v){return v[0]===k})&&soldi(m[k])})}
  try{var ok=F.ver===2&&F.n===W.mio.n&&soldi(F.spb)&&F.spb>=0&&int(F.sce,0,2)&&!!F.tp&&int(F.tp.p,1,60)&&int(F.tp.n,1,60)&&(F.gia===undefined||soldi(F.gia.spo)&&soldi(F.gia.tv))&&int(F.s,0,World.SETT)&&soldi(F.cassa)&&soldi(F.ap)&&int(F.T,0,1e8)&&(F.ps===undefined||int(F.ps.n,1,99)&&ORF.every(function(b){return int(F.ps.v[b]||0,0,1e9)&&int(F.ps.p[b]||0,0,1e9)}))&&(F.og===undefined||typeof F.og.k==="string"&&F.og.k.length<80&&F.og.m>0&&F.og.m<9)&&(F.er===undefined||int(F.er,0,1e5))&&typeof F.f==="number"&&Math.abs(F.f)<=1&&voci(F.mov)&&(F.prec===null||voci(F.prec))
    &&ORD.every(function(k){var l=F.l[k],m=0;for(var i=0;i<l.r;i++)m+=LATI[k].m[i];return int(l.r,1,LATI[k].m.length)&&int(l.p,0,m)&&int(l.s,0,1)&&int(l.c,0,1)})&&Object.keys(EXTRA).every(function(k){return int(F.x[k],EXTRA[k].min,EXTRA[k].max)})
    &&ORF.every(function(b){return b==="p"&&F.pr[b]===undefined||int(F.pr[b],1,2000)})&&F.lav.length<=12&&int(F.der,0,1)&&int(F.ng,0,20)&&(F.da===undefined||int(F.da,0,World.SETT))&&(F.sr===undefined||int(F.sr,0,50))&&(F.mon===undefined||int(F.mon,0,1e12))&&(F.sc0===undefined||int(F.sc0,0,2))&&(F.pro===undefined||int(F.pro,0,2))&&(F.con===undefined||!!F.con&&Object.keys(F.con).length<=60&&Object.keys(F.con).every(function(k){return /^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(k)&&int(F.con[k],0,1e12)}))&&(F.kc===undefined||typeof F.kc==="number"&&F.kc>=.1&&F.kc<=1)&&(F.kp===undefined||typeof F.kp==="number"&&F.kp>0&&F.kp<=2)&&(F.sa===undefined||int(F.sa,0,1))&&F.lav.every(function(x){return int(x.r,1,16)&&int(x.q,1,12000)&&(x.k==="x"?!!EXTRA[x.v]:!!LATI[x.k]&&/^[pscra]$/.test(x.v))})
    &&(F.pre===null||int(F.pre.r,1,1e12)&&int(F.pre.n,1,100)&&(F.pre.c===undefined||int(F.pre.c,1,1e12)&&int(F.pre.t,F.pre.n,100)))&&(F.ult===null||["sp","big","neg","s"].every(function(k){return int(F.ult[k],0,1e10)})&&typeof F.ult.av==="string"&&F.ult.av.length<60&&(F.ult.af===undefined||F.ult.af===1)&&(F.ult.v===undefined||ORF.every(function(b){return int(F.ult.v[b]||0,0,1e6)&&int(F.ult.p[b]||0,0,1e6)})));
    return ok?null:"finanze non valide"}catch(e){return "finanze non valide"}
}
/* 1,2 mln €; 850 mila €; 2.500 € */
function scrivi(x){var a=Math.abs(x),s=x<0?"−":"";return s+(a>=999500?(a/1e6).toFixed(a<1e8?1:0).replace(".",",").replace(",0","")+" mln €":a>=1e4?Math.round(a/1e3)+" mila €":String(Math.round(a)).replace(/(\d)(\d{3})$/,"$1.$2")+" €")}
return {capienza:capienza,deposita:deposita,crescita:crescita,fatto:fatto,SETT:SETT,CURVE:CURVE,settore:settore,tetto:tetto,societa:societa,UMORE:UMORE,quota:quota,alto:alto,subito:subito,eta:eta,stimaAnno:stimaAnno,livelli:livelli,finale:finale,colpo:colpo,margine:margine,RATE:RATE,preso:preso,REQ:REQ,grado:grado,gradoGara:gradoGara,manca:manca,affitto:affitto,forbice:forbice,vero:vero,nome:nome,stima:stima,sagoma:sagoma,richiamo:richiamo,pubblico:pubblico,aperti:aperti,OSS:OSS,muovi:muovi,LATI:LATI,ORD:ORD,FASCE:FASCE,ORF:ORF,EXTRA:EXTRA,VOCI:VOCI,PREST:PREST,residuo:residuo,estingui:estingui,posti:posti,fasce:fasce,incorso:incorso,chiuso:chiuso,pieno:pieno,gara:gara,giusto:giusto,caro:caro,manutenzione:manutenzione,pari:pari,lavori:lavori,costruisci:costruisci,prezzo:prezzo,stipendio:stipendio,stipendi:stipendi,gestione:gestione,annoTipo:annoTipo,budget:budget,massimo:massimo,prestito:prestito,assicura:assicura,aggiorna:aggiorna,chiudi:chiudi,annata:annata,controlla:controlla,scrivi:scrivi};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./agenda.js"):Agenda,typeof module!=="undefined"?require("./stadi.js"):Stadi,typeof module!=="undefined"?require("./stadi_famosi.js"):StadiFamosi);
if(typeof module!=="undefined")module.exports=Finanze;
