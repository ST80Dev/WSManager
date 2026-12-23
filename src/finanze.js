/* Finanze e stadio della squadra dell'utente. Regole e decisioni in docs/FINANZE.md. Nessun accesso alla pagina.
   Stato in W.mio.fin: {n: squadra, s: settimane già contate, cassa, T: tifosi, er: posti di troppo ereditati, pz: [spettatori, posti] delle gare in casa della stagione, f: andamento da -1 a 1, l: {lato: {p: posti, s: sedili, c: copertura, r: anelli}},
   x: {tab, neg, sui}, pr: {stelle: prezzo}, lav: [{k: lato o "x", v: che cosa, q: quanto, r: settimane che mancano}], pre: {r: rata, n: settimane che mancano, c: capitale, t: durata} o null,
   sal: anni nella serie dopo una promozione, mov: {voce: totale della stagione}, prec: mov dell'anno prima, ult: ultima gara in casa, ap: cassa a inizio stagione}.
   Non tocca i risultati: usa numeri casuali con chiavi proprie */
var Finanze=(function(E,World,Agenda,Stadi){
"use strict";
/* m = posti per anello, k = costo rispetto alla curva, q = stelle di partenza, w = settimane di lavori */
var LATI={t:{n:"Tribuna",m:[12000,7000,9000],k:2.2,q:3,w:8},d:{n:"Distinti",m:[12000,7000,9000],k:1.5,q:2,w:6},o:{n:"Curva ovest",m:[9000,5000,6000],k:1,q:1,w:4},e:{n:"Curva est",m:[9000,5000,6000],k:1,q:1,w:4},a:{n:"Angoli",m:[4000],k:1.5,q:2,w:4}};
var ORD=["t","d","o","e","a"],QUATTRO=["t","d","o","e"],STELLE=[0,.5,.75,1,1.5,2.2]; /* prezzo giusto rispetto alle 3 stelle */
var EXTRA={tab:{n:"Tabellone",max:3,c:.05,w:2},neg:{n:"Negozi",max:5,c:.1,w:4},sui:{n:"Suite",max:4,c:.1,w:6}};
/* dal livello della lega: quota annua della società, premio dello scudetto e prezzo giusto di un posto a 3 stelle. San Marino, League Two, Serie B, Serie A, Premier */
var LIV=[-26,39.7,55.1,74.8,84.7],QUOTA=[48e3,.9e6,3.9e6,30e6,66e6],SCUD=[8e3,.14e6,.81e6,5e6,11.9e6],P3=[4,6,10,20,26];
/* manutenzione: ogni anno una parte del valore dello stadio, pieno o vuoto, più una piccola parte degli incassi. Uno stadio enorme rende solo se si riempie con continuità */
var MX=[3e3,1e4,2e4,4e4],MY=[.15,.2,.27,.36],MVAR=.12;
/* PREST = settimane: [interesse, quanto al massimo rispetto al budget annuo] */
/* tifosi di partenza dal blasone */
var BX=[-60,-26,0,20,40,47,60,71,80,90,100],BY=[500,800,1500,2200,4500,7500,14000,25000,40000,68000,88000];
var NEOP=[.6,.8,1],PREST={10:[.02,.2],25:[.04,.4],50:[.08,.8]},TETTO=70000;
var EU={CL:{FC:3e6,vit:.5e6,OT:2e6,QF:3e6,SF:4e6,FI:4e6,v:5e6},EL:{FC:1e6,vit:.2e6,OT:.8e6,QF:1.2e6,SF:1.6e6,FI:1.6e6,v:2.2e6},CO:{FC:.4e6,vit:.1e6,OT:.3e6,QF:.5e6,SF:.6e6,FI:.7e6,v:.9e6}};
/* coppe degli altri continenti: premi in proporzione a quelli europei (stima) */
[["LIB","EL",1.2],["SUD","CO",1.3],["ACL","EL",1.2],["AC2","CO",1],["CNC","CO",1.3]].forEach(function(x){var o=EU[x[0]]={};for(var k in EU[x[1]])o[k]=Math.round(EU[x[1]][k]*x[2])});
var PREL=2e4,TPREL=["Q1","Q2","Q3","PO"];
var VOCI=[["quota","Quota della società"],["big","Biglietti"],["neg","Negozi"],["spo","Sponsor e suite"],["pre","Premi"],["ces","Cessioni"],["pst","Prestito"],["ges","Costi di gestione"],["man","Manutenzione dello stadio"],["acq","Acquisti"],["lav","Lavori allo stadio"],["rat","Rate e rimborsi"]];
function lim(x,a,b){return x<a?a:x>b?b:x}
function log(x,X,Y){var n=X.length-1,i=0;if(x<=X[0])return Y[0];if(x>=X[n])return Y[n];while(x>X[i+1])i++;return Y[i]*Math.pow(Y[i+1]/Y[i],(x-X[i])/(X[i+1]-X[i]))}
function squadra(W){var q=World&&Agenda.trova(W,W.mio.n);return q&&{id:q.id,t:W.leghe[q.id].teams[q.i]}}
function blas(t){return t.blas===undefined?E.forza(t):t.blas}
function p3(L){return log(L.level,LIV,P3)}
function quotaLega(L){return log(L.level,LIV,QUOTA)}
function quota(W,LEGHE){var q=squadra(W),L=LEGHE[q.id];return quotaLega(L)*lim(Math.exp((blas(q.t)-L.level)/20),.45,2.5)*NEOP[lim(W.mio.fin.sal,0,2)]}

/* ---- stadio ---- */
function posti(F){return ORD.reduce(function(a,k){return a+F.l[k].p},0)}
function base(F){return Math.max(60,40*Math.pow(posti(F)/1000,.65))} /* costo di un posto in curva: cresce con lo stadio */
function vale(F){return base(F)*posti(F)}
/* parte dello stadio che si usa davvero: uno troppo grande per i tifosi non costa e non attira sponsor per intero */
function usato(F){return base(F)*Math.min(posti(F),1.2*F.T)}
/* costo fisso annuo. er = posti in più dei tifosi già ereditati all'inizio: finché restano di troppo non si pagano; quelli costruiti dopo si pagano sempre */
function manutenzione(F){var n=posti(F),x=n-lim(n-1.2*F.T,0,F.er||0);return base(F)*x*log(n,MX,MY)}
/* quanto deve essere pieno lo stadio, in media, per pagarsi la manutenzione in g gare in casa; più di 1 = in perdita anche se pieno */
function pari(F,L,g){var T=F.T,z;F.T=1e9;z=gara(F,L,1).tot*(1-MVAR)*g;F.T=T;return z>0?manutenzione(F)/z:9}
/* [nome, capienza] veri, se si conoscono (stadi.js) */
function vero(n){return Object.prototype.hasOwnProperty.call(Stadi,n)?Stadi[n]:null}
function stelle(F,k){return LATI[k].q+F.l[k].s+F.l[k].c}
function incorso(F,k){return F.lav.some(function(x){return x.k===k})}
function chiuso(F,k){return F.lav.some(function(x){return x.k===k&&(x.v==="s"||x.v==="r")})} /* sedili e anelli chiudono il lato */
function giusto(L,s){return p3(L)*STELLE[s]}
/* quota di posti occupati nel lato k; m = richiamo della partita */
function pieno(F,L,k,m){if(chiuso(F,k)||!F.l[k].p)return 0;var s=stelle(F,k),n=0;ORD.forEach(function(j){if(!chiuso(F,j))n+=F.l[j].p});return lim(F.T*(m||1)/n*(1.8-.8*F.pr[s]/giusto(L,s)),0,1)}
/* una gara in casa: spettatori, biglietti, negozi, sponsor e suite */
function gara(F,L,m){
  var o={sp:0,big:0};ORD.forEach(function(k){var n=Math.round(F.l[k].p*pieno(F,L,k,m));o.sp+=n;o.big+=n*F.pr[stelle(F,k)]});
  o.neg=Math.round(o.sp*F.x.neg*.05*p3(L));o.spo=Math.round(usato(F)/19*(F.x.tab*.035+F.x.sui*.065));o.tot=o.big+o.neg+o.spo;return o;
}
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
function passo(p){return p<500?100:p<2000?250:p<5000?1000:2000}
/* lavori possibili in un lato, o tra gli extra con k = "x": {v, q, t: titolo, e: effetto, c: costo, w: settimane, no: perché non si può} */
function lavori(W,k){
  var F=W.mio.fin,c=base(F),o=[],l=F.l[k],d=LATI[k];
  if(k==="x")for(var j in EXTRA){var X=EXTRA[j],n=F.x[j];o.push({v:j,q:1,t:j==="sui"?"10 suite":X.n+(j==="neg"?", livello ":" ")+(n+1),e:j==="tab"?"Più sponsor":j==="neg"?"Più incasso per ogni spettatore":"Incasso fisso a ogni gara",c:X.c*vale(F),w:X.w,
    no:n>=X.max?"Già al massimo":j==="sui"&&posti(F)<1e4?"Servono almeno 10 mila posti":j==="sui"&&!F.l.t.c?"Serve la tribuna coperta":""})}
  else{
    var pieni=0;for(var i=0;i<l.r;i++)pieni+=d.m[i];var r=pieni-l.p,q=Math.min(r,k==="a"?r:passo(l.p));
    if(r>0)o.push({v:"p",q:q,t:"posti",e:l.p?"Stessa qualità del settore":"Settore nuovo",c:q*c*((l.r>1?1.6:d.k)+l.s*.5+l.c*.8),w:d.w,no:k==="a"&&!QUATTRO.every(function(j){return F.l[j].p>=.4*LATI[j].m[0]})?"Servono i quattro lati almeno al 40%":""});
    if(l.p&&!l.s)o.push({v:"s",q:1,t:"Sedili",e:"Una stella in più. Settore chiuso",c:l.p*c*.5,w:2,no:""});
    if(l.p&&!l.c)o.push({v:"c",q:1,t:"Copertura",e:"Una stella in più",c:l.p*c*.8,w:6,no:l.s?"":"Prima servono i sedili"});
    if(l.p&&k!=="a"&&l.r<3)o.push({v:"r",q:d.m[l.r],t:(l.r+1)+"° anello",e:"Settore chiuso durante i lavori",c:d.m[l.r]*c*1.6,w:l.r===1?12:16,no:l.p<pieni?"Prima il settore va portato al massimo":l.s?"":"Prima servono i sedili"});
  }
  o.forEach(function(x){x.c=Math.round(x.c);if(x.v==="p"||x.v==="r"){var m=manutenzione(F);l.p+=x.q;x.m=Math.max(0,manutenzione(F)-m);l.p-=x.q} /* manutenzione in più all'anno */
    if(!x.no)x.no=incorso(F,k)?"Un lavoro per volta qui":F.cassa<x.c?"Cassa insufficiente":""});return o;
}
function costruisci(W,k,v){var F=W.mio.fin,x=lavori(W,k).filter(function(y){return y.v===v})[0];if(!x||x.no)return false;muovi(F,"lav",-x.c);F.lav.push({k:k,v:v,q:x.q,r:x.w});return true}
function finito(F,x){if(x.k==="x"){F.x[x.v]+=x.q;return}var l=F.l[x.k];if(x.v==="p")l.p+=x.q;else if(x.v==="r"){l.p+=x.q;l.r++}else l[x.v]=1}
function prezzo(W,s,p){if(!(s>=1&&s<=5))return;W.mio.fin.pr[s]=lim(Math.round(p),1,500)}

/* ---- cassa ---- */
function muovi(F,v,x){x=Math.round(x);if(!x)return;F.cassa+=x;F.mov[v]=(F.mov[v]||0)+x}
function gestione(W,LEGHE){var F=W.mio.fin,eu=W.eu&&W.eu.ed&&W.eu.ed.naz&&W.eu.ed.naz[W.mio.n];return .2*quota(W,LEGHE)*lim(1+.15*F.f+(eu?.15:0),.7,1.3)}
/* quanto resta in un anno normale, senza premi e cessioni: misura anche il prestito massimo */
function budget(W,LEGHE){var q=squadra(W),F=W.mio.fin,g=gara(F,LEGHE[q.id]),n=W.leghe[q.id].cal.length/2;return Math.max(0,quota(W,LEGHE)+(1-MVAR)*n*g.tot-manutenzione(F)-gestione(W,LEGHE))}
function massimo(W,LEGHE,n){return !PREST[n]||W.mio.fin.pre||W.mio.fin.cassa<0?0:Math.round(budget(W,LEGHE)*PREST[n][1]/1000)*1000}
/* pre = {r: rata, n: settimane che mancano, c: somma ricevuta, t: durata} */
function prestito(W,LEGHE,x,n){var F=W.mio.fin;x=Math.round(x);if(!PREST[n]||!(x>0)||x>massimo(W,LEGHE,n))return false;F.pre={r:Math.ceil(x*(1+PREST[n][0])/n),n:n,c:x,t:n};muovi(F,"pst",x);return true}
/* quanto serve per chiudere subito il prestito: il capitale che resta, senza gli interessi futuri */
function residuo(F){var p=F.pre;return !p?0:p.c?Math.ceil(p.c*p.n/p.t):p.r*p.n}
function estingui(W){var F=W.mio.fin,x=residuo(F);if(!x||F.cassa<x)return false;muovi(F,"rat",-x);F.pre=null;return true}

function nuovo(W,LEGHE){
  var q=squadra(W),L=LEGHE[q.id],r=World.gen(W,"stadio",W.mio.n),V=vero(W.mio.n),T=log(blas(q.t),BX,BY),I;T=Math.round(V?Math.pow(T,.75)*Math.pow(V[1],.25):T);I=impianto(V?V[1]:T*(.8+.3*r()));var F=W.mio.fin={n:W.mio.n,s:W.sett,cassa:0,T:T,f:0,l:I.l,x:I.x,pr:{},lav:[],pre:null,sal:2,mov:{},prec:null,ult:null,ap:0};
  F.er=Math.round(Math.max(0,posti(F)-1.2*T));for(var s=1;s<=5;s++)F.pr[s]=Math.max(1,Math.round(giusto(L,s)));
  F.cassa=Math.round(.55*budget(W,LEGHE)+(W.sett?.4*quota(W,LEGHE):0));F.ap=F.cassa;return F;
}
function assicura(W,LEGHE){if(W.mio&&(!W.mio.fin||W.mio.fin.n!==W.mio.n)&&squadra(W))nuovo(W,LEGHE)}
/* richiamo della partita x: avversaria forte o coppa europea portano più gente, un momento buono anche */
function richiamo(W,x,F,mia){var m=1+.12*F.f,q=Agenda.trova(W,x.casa?x.a:x.h);if(x.eu&&EU[x.eu.c])m+=.15;else if(q)m+=lim((E.forza(W.leghe[q.id].teams[q.i])-mia)/120,-.15,.2);return m}
/* conta le settimane passate dall'ultima volta: quota, gestione, rata, lavori, gare in casa e premi di coppa */
function aggiorna(W,LEGHE){
  if(!W.mio||!squadra(W))return;assicura(W,LEGHE);var F=W.mio.fin;if(F.s>=W.sett)return;
  var q=squadra(W),L=LEGHE[q.id],mia=E.forza(q.t),P=Agenda.partite(W,W.mio.n).filter(function(x){return x.fatta});
  while(F.s<W.sett){var s=++F.s;
    if(s===1||s===25)muovi(F,"quota",quota(W,LEGHE)*(s===1?.6:.4)); /* i soldi arrivano prima delle due finestre di mercato */
    muovi(F,"ges",-gestione(W,LEGHE)/World.SETT);
    muovi(F,"man",-manutenzione(F)/World.SETT);
    if(F.pre){muovi(F,"rat",-F.pre.r);if(--F.pre.n<=0)F.pre=null}
    P.filter(function(x){return x.sett===s}).forEach(function(x){
      if(x.casa&&!x.neutro){var g=gara(F,L,richiamo(W,x,F,mia)*(.96+.08*World.gen(W,"pubblico",x.slot)()));
        muovi(F,"big",g.big);muovi(F,"neg",g.neg);muovi(F,"spo",g.spo);muovi(F,"man",-MVAR*g.tot);F.pz=[(F.pz?F.pz[0]:0)+g.sp,(F.pz?F.pz[1]:0)+posti(F)];F.ult={sp:g.sp,big:g.big,neg:g.neg,spo:g.spo,s:s,av:x.a}}
      F.f=Math.round(1000*(.85*F.f+.15*(x.e==="v"?1:x.e==="p"?-1:0)))/1000;F.T=Math.max(200,Math.round(F.T*(x.e==="v"?1.003:x.e==="p"?.9975:1)));
      coppa(F,x,P)});
    F.lav.forEach(function(x){if(--x.r<=0)finito(F,x)});F.lav=F.lav.filter(function(x){return x.r>0});
  }
}
function coppa(F,x,P){
  var m=x.eu,p=m&&EU[m.c];if(!p)return;
  if(m.t==="FC"){if(x.e==="v")muovi(F,"pre",p.vit);if(!P.some(function(y){return y.eu&&y.eu.c===m.c&&y.eu.t==="FC"&&y.slot<x.slot}))muovi(F,"pre",p.FC);return}
  if(/^G\d$/.test(m.t)){if(x.e==="v")muovi(F,"pre",p.vit);if(m.t==="G1")muovi(F,"pre",p.FC);return}
  if(m.leg===2){if(x.passa&&TPREL.indexOf(m.t)>=0)muovi(F,"pre",PREL);return}
  if(TPREL.indexOf(m.t)>=0){if(x.passa)muovi(F,"pre",PREL);return}
  if(p[m.t])muovi(F,"pre",p[m.t]);if(m.t==="FI"&&x.passa)muovi(F,"pre",p.v);
}
/* fine stagione: premi di classifica e di coppa nazionale, tifosi. fine = W.mio.fine, meglio = quota di stagioni in cui sarebbe andata peggio */
function chiudi(W,LEGHE,fine,meglio){
  aggiorna(W,LEGHE);var F=W.mio.fin,q=squadra(W);if(!F||!q)return;
  var Z=log(LEGHE[q.id].level,LIV,SCUD),n=W.leghe[q.id].teams.length,p=fine.pos,c=fine.cn,v=c&&c.v&&c.t==="FI";
  var x=p===1||fine.camp?1:p===2?.7:p===3?.5:p===4?.4:p<=n/2?.2:0;if(fine.sale)x=Math.max(x,.8);
  if(c)x+=v?.3:{FI:.12,SF:.05}[c.t]||0;muovi(F,"pre",x*Z);
  var t=.2*(meglio-.5)+(fine.sale?.2:0)-(fine.scende?.12:0)+(p===1?.06:0)+(v?.03:0),e=fine.eu;if(e)t+=e.v&&e.t==="FI"?.12:{FI:.08,SF:.06,QF:.04,OT:.03,FC:.02,GI:.02}[e.t]||0;
  F.T=Math.max(200,Math.round(F.T*(1+Math.min(.2,t))));F.sal=fine.sale?-1:fine.scende?2:F.sal;
}
/* annata nuova, dopo World.prossima */
function annata(W,LEGHE){
  if(!W.mio)return;var F=W.mio.fin;if(!F||F.n!==W.mio.n){W.mio.fin=null;assicura(W,LEGHE);return}
  F.sal=Math.min(2,F.sal+1);F.s=0;F.prec=F.mov;F.mov={};F.ap=F.cassa;F.ult=null;delete F.pz;
}
/* controllo dei dati letti da file: null se va bene */
function controlla(W){
  var F=W.mio&&W.mio.fin;if(!F)return null;
  function int(x,a,b){return typeof x==="number"&&x===Math.floor(x)&&x>=a&&x<=b}function soldi(x){return int(x,-1e13,1e13)}
  function voci(m){return !!m&&typeof m==="object"&&Object.keys(m).every(function(k){return VOCI.some(function(v){return v[0]===k})&&soldi(m[k])})}
  try{var ok=F.n===W.mio.n&&int(F.s,0,World.SETT)&&soldi(F.cassa)&&soldi(F.ap)&&int(F.T,0,1e8)&&(F.pz===undefined||F.pz.length===2&&F.pz.every(function(x){return int(x,0,1e9)}))&&(F.er===undefined||int(F.er,0,1e5))&&typeof F.f==="number"&&Math.abs(F.f)<=1&&int(F.sal,-1,2)&&voci(F.mov)&&(F.prec===null||voci(F.prec))
    &&ORD.every(function(k){var l=F.l[k],m=0;for(var i=0;i<l.r;i++)m+=LATI[k].m[i];return int(l.r,1,LATI[k].m.length)&&int(l.p,0,m)&&int(l.s,0,1)&&int(l.c,0,1)})&&Object.keys(EXTRA).every(function(k){return int(F.x[k],0,EXTRA[k].max)})
    &&[1,2,3,4,5].every(function(s){return int(F.pr[s],1,500)})&&F.lav.length<=6&&F.lav.every(function(x){return int(x.r,1,16)&&int(x.q,1,9000)&&(x.k==="x"?!!EXTRA[x.v]:!!LATI[x.k]&&/^[pscr]$/.test(x.v))})
    &&(F.pre===null||int(F.pre.r,1,1e12)&&int(F.pre.n,1,100)&&(F.pre.c===undefined||int(F.pre.c,1,1e12)&&int(F.pre.t,F.pre.n,100)))&&(F.ult===null||["sp","big","neg","spo","s"].every(function(k){return int(F.ult[k],0,1e10)})&&typeof F.ult.av==="string"&&F.ult.av.length<60);
    return ok?null:"finanze non valide"}catch(e){return "finanze non valide"}
}
/* 1,2 mln €; 850 mila €; 2.500 € */
function scrivi(x){var a=Math.abs(x),s=x<0?"−":"";return s+(a>=999500?(a/1e6).toFixed(a<1e8?1:0).replace(".",",").replace(",0","")+" mln €":a>=1e4?Math.round(a/1e3)+" mila €":String(Math.round(a)).replace(/(\d)(\d{3})$/,"$1.$2")+" €")}
return {vero:vero,muovi:muovi,LATI:LATI,ORD:ORD,EXTRA:EXTRA,VOCI:VOCI,PREST:PREST,residuo:residuo,estingui:estingui,posti:posti,stelle:stelle,incorso:incorso,chiuso:chiuso,pieno:pieno,gara:gara,giusto:giusto,lavori:lavori,costruisci:costruisci,prezzo:prezzo,quota:quota,gestione:gestione,manutenzione:manutenzione,pari:pari,budget:budget,massimo:massimo,prestito:prestito,assicura:assicura,aggiorna:aggiorna,chiudi:chiudi,annata:annata,controlla:controlla,scrivi:scrivi};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./agenda.js"):Agenda,typeof module!=="undefined"?require("./stadi.js"):Stadi);
if(typeof module!=="undefined")module.exports=Finanze;
