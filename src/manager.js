/* Il manager e il suo mercato: progetto dei club, verifica della fiducia ogni 4 settimane, ultimatum, fama, offerte, albo d'oro.
   Stato in W.mio.man: {nome, naz, fama: 0-100, da: settimana di arrivo nel club, v: settimana dell'ultima verifica, ult: settimana dell'ultimatum o 0,
   mod: modalità di partenza, base, forma, viva, max: vedi «fama»,
   ver: [{s: settimana, d: variazione, f: fiducia, pt: punti fatti meno attesi dall'inizio}] della stagione, off: [club interessati fino alla prossima verifica], no: [club da non riproporre in stagione],
   gia: [coppe già vinte dal club prima dell'arrivo]}. W.mio.eso = {n, pos, off} dopo un esonero a stagione in corso, finché non si sceglie il nuovo club.
   Nessun accesso alla pagina. Numeri casuali con chiavi proprie: non tocca i risultati */
var Manager=(function(E,World,Agenda,Finanze){
"use strict";
var OGNI=4,PRIMA_USCITA=17,ULTIMA_OFF=40,FERMO=12,FID_ULT=24; /* PRIMA_USCITA: niente esonero prima di 12 settimane di campionato (cominciano alla 5) */
var PROG={alto:{n:"Puntare in alto",p:.36,a:.08},cresce:{n:"Crescere con calma",p:.5,a:0},conti:{n:"Rimettere in ordine i conti",p:.64,a:-.06}}; /* p: probabilità minima dell'obiettivo, a: punti a partita attesi in più */
function lim(x,a,b){return x<a?a:x>b?b:x}
function squadra(W,n){var q=Agenda.trova(W,n);return q&&W.leghe[q.id].teams[q.i]}
/* prestigio di un club sulla scala della fama: il voto di chi ci lavora ottenendo quello che ci si aspetta */
function presti(t){return tra(E.forza(t),[-40,0,30,40,50,61,70,82,92,103],[3,6,15,21,28,40,52,63,74,80])}

/* ---- conti e progetto ---- */
/* salute dei conti da -1 a 1 di un club non allenato dall'utente: resta la stessa per tre anni, poi cambia */
function salute(W,n){
  var f=Math.floor(World.gen({seed:W.seed,anno:0},"fase",n)()*3),r=World.gen({seed:W.seed,anno:Math.floor((W.anno+f)/3)},"conti",n);
  return lim((r()+r()+r()-1.5)*1.3,-1,1);
}
/* per il club dell'utente contano i soldi veri: con quanta cassa chiuderà la stagione, in giocatori che migliorano la squadra (stessa scala della riserva iniziale, finanze.js) */
function conti(W,LEGHE,n){
  var M=W.mio,F=M&&M.n===n&&M.fin,p;if(!F||F.n!==n||!W.rose)return salute(W,n);
  p=Finanze.colpo(W,n);var Q=Finanze.quota(W);return p>0?lim((Finanze.finale(W,LEGHE)/p-Q[0])/Q[1],-1,1):salute(W,n);
}
/* si punta al meglio quando soldi e forza lo permettono; chi è sotto il proprio blasone ha più fretta; con i conti in rosso nessuna follia */
function progetto(W,LEGHE,n,sal){ /* sal: conti già noti, facoltativi */
  var t=squadra(W,n),c=sal===undefined?conti(W,LEGHE,n):sal,b=t.blas===undefined?0:lim((t.blas-E.forza(t))/10,-.6,.6),x=.6*c+.5*b+.9*(World.gen(W,"progetto",n)()-.45);
  return {k:x>.3&&c>-.3?"alto":x<-.35||c<-.75?"conti":"cresce",c:+c.toFixed(2),b:+b.toFixed(2)};
}
function parola(c){return c>.35?"in salute":c<-.35?"in difficoltà":"in pari"}
function frase(p,ob){
  if(ob&&/^Salvarsi/.test(ob.testo))return p.k==="alto"?"Vogliono salvarsi e poi crescere: i soldi per provarci ci sono.":p.k==="conti"?"Pochi soldi: chiedono solo la salvezza.":"Prima la salvezza, poi si vedrà.";
  if(ob&&/^Non arrivare/.test(ob.testo)&&p.k==="alto")return "I mezzi per crescere ci sono: per ora basta non arrivare ultimi.";
  return p.k==="alto"?(p.b>.2?"Vogliono tornare dove la loro storia dice che devono stare.":"Hanno mezzi e ambizione: chiedono un salto di qualità."):p.k==="conti"?(p.c<-.35?"Devono sistemare i conti: obiettivi prudenti e poche spese.":"Preferiscono non rischiare: obiettivi prudenti."):p.c>.35?"Conti solidi e nessuna fretta: si cresce un passo alla volta.":"Vogliono migliorare senza fare il passo più lungo della gamba.";
}

/* ---- rendimento rispetto alle attese ---- */
function phi(z){var t=1/(1+.2316419*Math.abs(z)),p=.3989423*Math.exp(-z*z/2)*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p}
/* per ogni squadra di una lega, nelle settimane da s0 (esclusa) a s1: d = punti fatti meno attesi, v = varianza, g = gare. Le attese sono quelle delle forze in campo */
function rendimento(W,LEGHE,id,s0,s1){
  var l=W.leghe[id],L=LEGHE[id],o=l.teams.map(function(){return {d:0,v:0,g:0}});
  for(var k=0;k<l.played;k++)if(l.sett[k]>s0&&l.sett[k]<=s1)l.cal[k].forEach(function(m){
    var e=E.expected(l.teams[m.h],l.teams[m.a],{mu:L.mu,homeRatio:L.homeRatio}),d=e[0]-e[1],s=Math.sqrt(1.12*(e[0]+e[1])),h=phi((d-.5)/s),a=phi((-d-.5)/s),x=1-h-a;
    [[m.h,h,m.gh-m.ga],[m.a,a,m.ga-m.gh]].forEach(function(y){var z=o[y[0]],q=3*y[1]+x;z.d+=(y[2]>0?3:y[2]?0:1)-q;z.v+=9*y[1]+x-q*q;z.g++})});
  return o;
}
function zeta(x,a){return x.g?(x.d-(a||0)*x.g)/Math.sqrt(x.v):0}
/* variazione della fiducia: metà le ultime 4 settimane, metà tutto il cammino. Più di 8 punti per volta mai */
function variazione(rec,tot,a){return Math.round(lim(2.2*zeta(rec,a)+1.4*zeta(tot,a)+.25,-8,8))}
/* che cosa decide la società: "" niente, "ult" ultimatum, "via" esonero, "ok" ultimatum ritirato */
/* pre: settimane di anticipo del primo giudizio */
function decide(fid,d,ult,s,da,pre){
  if(s<Math.max(PRIMA_USCITA,da+FERMO)-(pre||0))return"";
  if(ult)return d>=2||fid>=FID_ULT+4?"ok":d<=0?"via":"";
  return fid<FID_ULT&&d<=0?"ult":"";
}

/* ---- credito ---- come un club accoglie chi è meno famoso di lui e come cambia. Disegno, pesi e misure in docs/CREDITO.md: SEGRETO PER L'UTENTE, che vuole giocarci senza conoscere la soluzione. Non descriverlo altrove.
   A.cr = {n: club, d: all'arrivo, s, b, p: che cosa resta oggi, ts, tb, tp: tendenza, k: serie, ok: 1 se chiuso}. Senza A.cr, o con d = 0, è tutto normale.
   Ogni ingresso in un club passa da arriva(W, fiducia di partenza), dopo aver messo W.mio.n, W.mio.man e le rose. Nient'altro da fare per chi la usa */
var ACC=["Rispettato","Sotto esame","Contestato","Uno sconosciuto"],PARTI=["s","b","p"],TEMPO=.021;
/* mod = modalità con cui si comincia (solo Semi-Pro e Pro, solo primo club): all'esordio basta meno per essere guardati con sospetto */
function distacco(t,fama,mod){var p=presti(t),x=p-fama-.6*Math.max(0,28-p),d=tra(x,[16,26,44,70],[0,.35,.65,1]);if((mod==="gav"||mod==="int")&&x>=4)d=Math.max(d,tra(x,[4,10],[.15,.35]));return d<.15?0:+d.toFixed(3)}
function grado(d){return d<=0?0:d<.45?1:d<.78?2:3}
/* accoglienza che il club n (nel mondo V) darebbe a un manager con questa fama: testo */
function accoglienza(V,n,fama,mod){var t=squadra(V,n);return t?ACC[grado(distacco(t,fama,mod))]:""}
function credito(W){var M=W.mio,c=M&&M.man&&M.man.cr;return c&&c.n===M.n&&c.d>0&&!c.ok?c:null}
function resta(W,k){var c=credito(W);return c?c[k]:0}
function medio(c){return (c.s+c.b+c.p)/3}
function carattere(W,n){
  var r=World.gen({seed:W.seed,anno:0},"carattere",n);function uno(l){return l[Math.floor(r()*l.length)]}
  return {s:uno(["esperti","freschi","reazione"]),b:uno(["posto","ragazzi","ordine"]),p:uno(["gol","casa","grandi"]),v:[.85+.35*r(),.85+.35*r(),.85+.35*r()]};
}
/* quanto pesa su ciascuno: [giocatore, peso] */
function spogliatoio(R){var l=R.g.slice().sort(function(a,b){return b.v-a.v});return l.map(function(g,i){return [g,(1.3-.8*i/Math.max(1,l.length-1))*(g.eta<=21?.65:1)]})}
function morale(g,x){g.m=Math.round(10*lim(g.m+x,0,100))/10}
function arriva(W,base,esordio){
  var M=W.mio,A=M.man,d=A.tif?0:distacco(squadra(W,M.n),A.fama,esordio?A.mod:""),r=World.gen(W,"accoglienza",M.n);function p(){return +Math.min(1,d*(.88+.2*r())).toFixed(3)}
  A.cr={n:M.n,d:d,s:p(),b:p(),p:p(),ts:0,tb:0,tp:0,k:0};M.fid=Math.round(base-24*A.cr.b);
  if(d&&W.rose&&W.rose[M.n])spogliatoio(W.rose[M.n]).forEach(function(x){if(x[0].m>20)morale(x[0],-Math.min(x[0].m-20,26*A.cr.s*x[1]))});
  return grado(d);
}
/* le partite dell'ultima settimana */
function giornata(W,LEGHE){
  var c=credito(W);if(!c)return;var M=W.mio,s=W.sett,n=M.n,q=Agenda.trova(W,n),L=LEGHE[q.id],T=W.leghe[q.id].teams,io=T[q.i],C=carattere(W,n),R=W.rose&&W.rose[n],
    l=Agenda.partite(W,n).filter(function(x){return x.fatta&&x.sett===s}),x0=Agenda.posto(W,LEGHE,n),f=x0.r.pg>4;
  l.forEach(function(x){
    var a=x.casa?x.a:x.h,qa=Agenda.trova(W,a),A=qa&&W.leghe[qa.id].teams[qa.i],gf=x.casa?x.gh:x.ga,gs=x.casa?x.ga:x.gh,pt=gf>gs?3:gf===gs?1:0,at=1.35,N=(M.nov||[]).filter(function(y){return y.avv===a&&y.voti})[0],B={s:0,b:0,p:0};
    if(A){var e=E.expected(x.casa?io:A,x.casa?A:io,{mu:L.mu,homeRatio:L.homeRatio,neutral:x.neutro}),d=(e[0]-e[1])*(x.casa?1:-1),sd=Math.sqrt(1.12*(e[0]+e[1])),v=phi((d-.5)/sd);at=2*v+1-phi((-d-.5)/sd)}
    var z=pt-at,g=N&&R?R.g.filter(function(y){return N.voti[y.id]!==undefined}):[],vic=A&&qa.id===q.id&&f&&Math.abs(Agenda.posto(W,LEGHE,a).p-x0.p)<=2,forte=A&&E.forza(A)>E.forza(io)+2;
    if(C.s==="esperti"&&R){var cap=R.g.filter(function(y){return y.eta>=28}).sort(function(y,w){return w.v-y.v}).slice(0,4);if(g.filter(function(y){return cap.indexOf(y)>=0}).length>=3)B.s=.012}
    if(C.s==="freschi"&&g.length&&g.reduce(function(y,w){return y+(w.c===undefined?100:w.c)},0)/g.length>84)B.s=.012;
    if(C.s==="reazione"&&c.k<0&&pt===3)B.s=.05;
    if(C.b==="posto"&&f)B.b=x0.p<=M.ob.pos?.014:-.004;
    if(C.b==="ragazzi"&&g.filter(function(y){return y.eta<=21}).length>=2)B.b=.014;
    if(C.b==="ordine"&&gs<=(z>=0?1:0))B.b=.014;
    if(C.p==="gol"&&gf>=2)B.p=gf>2?.03:.016;
    if(C.p==="casa"&&x.casa&&pt===3)B.p=.028;
    if((vic||forte)&&pt)B.p+=(C.p==="grandi"?.045:.02)*(pt===3?1:.35);
    if(x.eu&&x.passa)PARTI.forEach(function(k){B[k]+=.02});
    c.k=pt===3?Math.max(0,c.k)+1:pt?0:Math.min(0,c.k)-1;var serie=c.k>=3?.014:c.k<=-3?-.045:0;
    var D={s:TEMPO+.085*z*C.v[0]+B.s+serie,b:.95*TEMPO+.07*z*C.v[1]+B.b,p:.85*TEMPO+.088*z*C.v[2]+B.p+serie};
    if(c.p>.6&&D.b>0)D.b*=.8;if(!c.p&&D.s>0)D.s*=1.15;
    PARTI.forEach(function(k){var era=c[k];if(!era)return;D[k]=lim(D[k],-.11,.2);c["t"+k]=+(.6*c["t"+k]+D[k]).toFixed(3);c[k]=+lim(era-D[k],0,Math.min(1,c.d+.12)).toFixed(3);
      if(!c[k]){if(k==="b")M.fid=Math.min(100,M.fid+5);if(k==="s"&&R)R.g.forEach(function(y){morale(y,6)})}})});
  if(medio(c)<.05){c.ok=1;c.s=c.b=c.p=0;return}
  if(c.s&&R)spogliatoio(R).forEach(function(x){if(x[0].m>20)morale(x[0],-Math.min(x[0].m-20,2.4*c.s*x[1]*Math.max(.35,l.length?1:.35)))});
}
/* parte dei soldi e delle richieste che la società concede */
function apertura(W){return 1-.45*resta(W,"b")}
/* parte del merito che va al manager quando il club è molto più grande di lui */
function merito(t,fama,att){var g=presti(t)-fama;return Math.min(1,tra(g,[24,60],[1,.35])*(att===undefined||g<16?1:tra(att,[.45,.9],[.6,1.25])))}
var VOCI={s:[["I giocatori ti seguono.","I giocatori ti seguono."],["Lo spogliatoio comincia ad ascoltarti.","Nello spogliatoio c'è ancora chi ha dubbi."],["Qualcuno nello spogliatoio inizia a crederci.","I giocatori fanno il minimo e si parlano tra loro."],["Ti guardano ancora da lontano, ma con più curiosità.","Nello spogliatoio nessuno sa bene chi sei."]],
  b:[["La società è dalla tua parte.","La società è dalla tua parte."],["In società si comincia a parlare bene di te.","La società aspetta conferme."],["Un dirigente ti difende, gli altri osservano.","Più di un dirigente avrebbe scelto un altro."],["In società hanno smesso di pentirsi, per ora.","In società c'è chi conta i giorni."]],
  p:[["La piazza è con te.","La piazza è con te."],["Allo stadio qualcuno canta il tuo nome.","La piazza non si sbilancia."],["I fischi sono diventati mormorii.","La piazza mugugna."],["I tifosi hanno imparato il tuo nome.","I tifosi si chiedono da dove arrivi."]]};
/* come il manager è visto oggi: {t: stato, l: reazioni in parole}. Solo segnali: niente numeri né consigli */
function visto(W){
  var M=W.mio,A=M.man,c=A&&A.cr;if(!c||c.n!==M.n||!c.d)return {t:ACC[0],l:[]};if(c.ok)return {t:"Conquistato",l:[]};
  return {t:ACC[Math.max(1,grado(medio(c)))],l:PARTI.map(function(k){return VOCI[k][c[k]?Math.max(1,grado(c[k])):0][c["t"+k]>.075?0:1]})};
}

/* ---- verifica ogni 4 settimane ---- */
function famaIniziale(mod,t){return mod==="lib"?Math.round(Math.min(MODI.lib.f,presti(t))):MODI[mod].f}
function nuovoMan(W,n,chi){var mod=chi&&MODI[chi.mod]?chi.mod:"lib",b=famaIniziale(mod,squadra(W,n));var A={nome:chi&&chi.nome||"Allenatore",naz:chi&&chi.naz||"ITA",mod:mod,base:b,forma:0,viva:0,fama:b,max:b,da:0,v:0,ult:0,ver:[],off:[],no:[],gia:[]};if(chi&&chi.gest==="all"){A.gest="all";if(chi.tif)A.tif=1}return A}
/* ---- i conti nel giudizio ---- (dell'utente, 29 dicembre 2026) solo in modalità Manager. A ogni verifica: con risultati sopra le attese pesano la metà, sotto le attese il doppio */
var PESO=[0,0,-1,-2],MALUS=[0,0,3,6];
function libero_(W){return !(W.mio.man&&W.mio.man.gest==="all")}
function pesoConti(W,LEGHE,z){var p=libero_(W)&&W.mio.fin?PESO[Finanze.societa(W,LEGHE).k]:0;return z>.5?Math.ceil(p/2):z<-.5?2*p:p}
/* a stagione finita: punti di fiducia persi per una chiusura in rosso, di più se si ripete */
function chiusura(W,LEGHE,ok){var F=W.mio.fin,n;if(!libero_(W)||!F||!(F.cassa<0))return 0;n=6*F.sr+(F.cassa<-.1*Finanze.stipendi(W,LEGHE)?6:0);return Math.round(Math.min(40,ok?n/2:1.5*n))}
/* chi lascia un club in rosso: punti di fama persi e club meno interessati */
function malus(W,LEGHE){return libero_(W)&&W.mio.fin?MALUS[Finanze.societa(W,LEGHE).k]:0}
function strascico(W,LEGHE,s){var m=malus(W,LEGHE);if(m){s.e=+((s.e||0)-m).toFixed(1);s.co=1;rifai(W)}}
/* dopo ogni settimana. Restituisce "via" se la società esonera: il resto lo fa Carriera */
function settimana(W,LEGHE){
  var M=W.mio,A=M&&M.man,s=W.sett;if(!A||W.fine)return"";giornata(W,LEGHE);if(s%OGNI||s<=A.v)return"";
  var q=Agenda.trova(W,M.n),rec=rendimento(W,LEGHE,q.id,A.v,s)[q.i],tot=rendimento(W,LEGHE,q.id,A.da,s)[q.i],a=PROG[M.ob.prog?M.ob.prog.k:"cresce"].a,v0=A.v;A.v=s;A.off=[];
  if(tot.g){
    var co=Agenda.partite(W,M.n).filter(function(x){return x.eu&&x.passa&&x.sett>v0&&x.sett<=s}).length,d=lim((rec.g?variazione(rec,tot,a):0)+Math.min(2,co)+pesoConti(W,LEGHE,zeta(tot,a)),-8,8),cb=resta(W,"b"),f;d=lim(Math.round(d*(1+(d<0?.4:.2)*cb))-(resta(W,"p")>.7&&d<3?1:0),-9,9);f=lim(M.fid+d,0,100); /* i turni superati possono solo aiutare */
    d=f-M.fid;M.fid=f;A.ver.push({s:s,d:d,f:f,pt:+tot.d.toFixed(1)});A.viva=lim(.12*A.ver.reduce(function(a,v){return a+v.d},0),-4,4);A.viva=+(A.viva*(A.viva>0?merito(W.leghe[q.id].teams[q.i],A.base):1)).toFixed(1);rifai(W);
    var x=decide(f,d,A.ult,s,A.da,cb>.5?4:0);if(x==="ult")A.ult=s;else if(x==="ok")A.ult=0;else if(x==="via"&&s<=World.ULTIMA&&!vicino(W,LEGHE,q))return x; /* a campionato finito, o poco sotto l'obiettivo, decide il giudizio di fine stagione */
  }
  A.off=interessi(W,LEGHE,q,zeta(tot,0));return"";
}

/* ---- com'è andata e che cosa ne segue ---- un solo criterio per fine stagione, esonero in corso e offerte. Pesi e misure in docs/CREDITO.md (segreto per l'utente)
   grado: 0 obiettivo centrato, fino a 1 poco sotto, da 1 in su molto sotto */
function sotto(M,p,n,ok,att,scende){if(ok)return 0;return +Math.max(.1,(p-M.ob.pos)/Math.max(2,.25*n),scende||att<.08?1:0).toFixed(2)}
/* a stagione in corso: poco sotto l'obiettivo e fuori dall'ultimo quarto della classifica, la società aspetta la fine */
function vicino(W,LEGHE,q){var n=W.leghe[q.id].teams.length,p=Agenda.posto(W,LEGHE,W.mio.n).p;return p<=.75*n&&sotto(W.mio,p,n,p<=W.mio.ob.pos,1,false)<1}
/* a stagione mancata: la società conferma? */
function conferma(W,LEGHE,g,fid){
  if(!g)return true;var c=libero_(W)&&W.mio.fin?Finanze.societa(W,LEGHE).k:0,b=resta(W,"b");
  return World.gen(W,"conferma",W.mio.n)()<(g<1?lim(.98-.25*g+.009*(fid-35)-.15*b-(c>1?.2:0),.15,.97):lim(.5-.22*(g-1)+.011*(fid-36)-.2*b-(c>1?.15:0),.04,.75));
}
/* stagioni molto sotto le attese, o finite male, tra le ultime tre prima di questa */
function cadute(M){return M.storia.slice(-4,-1).filter(function(s){return s.es||s.gr>=1}).length}
/* livello dei club che si fanno avanti dopo una stagione mancata: parte dalla panchina di oggi, la fama corregge di poco */
function livello(W,LEGHE,g){
  var M=W.mio,A=M.man,mio=presti(squadra(W,M.n)),k=lim(mio/45,.35,1),s=(g<1?2+2*g:12+3*Math.min(2,g-1))+5*cadute(M),w=g<1?.05:.14;
  return Math.max(3,(1-w)*(mio-k*s)+w*Math.min(A.fama,mio)-malus(W,LEGHE));
}
/* forza contrattuale: fama e panchina insieme, secondo l'ultima stagione */
function peso(W,LEGHE){var M=W.mio,A=M.man,mio=presti(squadra(W,M.n)),g=M.fine&&M.fine.gr||0;return Math.max(A.fama,A.fama+(g?g<1?.55:.4:.7)*(mio-A.fama))-malus(W,LEGHE)}

/* ---- offerte ---- */
/* club che vanno peggio del previsto: sono quelli che cambiano allenatore a stagione in corso */
function incrisi(W,LEGHE){
  var o=[];Object.keys(W.leghe).forEach(function(id){rendimento(W,LEGHE,id,0,W.sett).forEach(function(x,i){if(x.g>=7&&zeta(x)<-1.4&&!World.RISERVE[W.leghe[id].teams[i].n])o.push({n:W.leghe[id].teams[i].n,id:id,p:presti(W.leghe[id].teams[i])})})});return o;
}
/* ---- fascia bassa: club di prestigio sotto BASSO ---- (chiesto dall'utente il 23 dicembre 2026)
   Tra i campionati piccoli gli allenatori girano di più: bastano una stagione discreta, si guarda fino a 15 punti sopra (salto: 11 per i più grandi della fascia) il proprio club e anche un po' sotto, e si preferisce chi viene da un altro campionato */
var BASSO=24;function salto(mio){return tra(mio,[8,BASSO],[15,11])}
function interessi(W,LEGHE,q,z){
  var M=W.mio,A=M.man,s=W.sett;if(s<12||s>ULTIMA_OFF||s-A.da<FERMO)return[];
  var r=World.gen(W,"interessi",s,M.n),mio=presti(W.leghe[q.id].teams[q.i]),fa=A.fama-malus(W,LEGHE);if(r()>lim(.27+.15*z+.012*(fa-mio),.03,.7))return[];
  /* quanto in alto si guarda dipende dai risultati di questa stagione (chiesto dall'utente il 25 dicembre 2026): chi va peggio del previsto non fa salti, quello pieno arriva solo con un andamento molto sopra le attese */
  var su=tra(z,[-1,0,1,2],[-6,0,6,11]),tetto=Math.max(fa+su,mio+Math.min(0,su),mio<BASSO&&z>0?mio+Math.min(1,z)*salto(mio):0);
  return scelti(incrisi(W,LEGHE).filter(function(c){return c.n!==M.n&&A.no.indexOf(c.n)<0&&c.p>=Math.max(Math.min(fa,mio)-7,mio-20)&&c.p<=tetto}),q.id,mio,r,r()<.2?2:1,mio<BASSO);
}
/* fuori = vero: prima i club di altri campionati */
function scelti(l,id,mio,r,n,fuori){
  return l.map(function(c){return {n:c.n,z:r()+(c.p>mio?.45:0)+(fuori?c.id===id?-2:0:c.id.slice(0,3)===id.slice(0,3)?.35:0)}}).sort(function(a,b){return b.z-a.z}).slice(0,n).map(function(c){return c.n});
}
/* n club (3) per chi ha perso la panchina o è in bilico: prima quelli in crisi, poi gli altri, attorno al livello che gli spetta e sotto il suo. g: quanto è andata male */
function ripieghi(W,LEGHE,crisi,g,n){
  n=n||3;
  var M=W.mio,A=M.man,q=Agenda.trova(W,M.n),r=World.gen(W,"ripieghi",W.sett),l=tutti(W,M.n),o=[];
  var mio=presti(squadra(W,M.n)),lv=livello(W,LEGHE,g===undefined?1:g),alto=Math.min(lv+3,mio>8?mio-.5:mio);
  function dentro(c){return c.p<=alto&&c.p>=lv-6}
  if(crisi)o=scelti(incrisi(W,LEGHE).filter(function(c){return c.n!==M.n&&dentro(c)}),q.id,101,r,n);
  if(o.length<n)o=o.concat(scelti(l.filter(function(c){return dentro(c)&&o.indexOf(c.n)<0}),q.id,101,r,n-o.length));
  if(o.length<n)o=o.concat(l.filter(function(c){return o.indexOf(c.n)<0}).sort(function(a,b){return Math.abs(a.p-lv)-Math.abs(b.p-lv)}).slice(0,n-o.length).map(function(c){return c.n}));
  return o;
}
/* tutti i club che l'anno prossimo saranno ancora nel gioco */
function tutti(W,mia){
  var o=[];Object.keys(W.leghe).forEach(function(k){
    var ultima=!World.inferiore(k),fuori=ultima&&W.fine?W.fine.leghe[k].giu:[];
    W.leghe[k].teams.forEach(function(t){if(t.n!==mia&&fuori.indexOf(t.n)<0&&!World.RISERVE[t.n])o.push({n:t.n,id:k,p:presti(t)})})});return o;
}
/* fine stagione: chi ha fatto molto bene, o è ormai più famoso del suo club, viene cercato da club più grandi */
function estate(W,peggio,ok,LEGHE){
  var M=W.mio,A=M.man,q=Agenda.trova(W,M.n),mio=presti(W.leghe[q.id].teams[q.i]),r=World.gen(W,"offerte"),fa=A.fama-malus(W,LEGHE),g=M.fine&&M.fine.gr||0,p=ok&&peggio>.8?.85:ok&&fa>mio+4?.5:.08;
  if(mio<BASSO){ /* una buona stagione basta quasi sempre, una così così spesso, una cattiva di rado */
    if(r()>(ok&&peggio>.6?.95:ok||peggio>.45?.7:.25))return[];
    var l=tutti(W,M.n),su=scelti(l.filter(function(c){return c.p>mio&&c.p<=Math.max(fa+7,mio+salto(mio)*(ok?1:.5))}),q.id,101,r,ok&&peggio>.6?2:1,1),giu=scelti(l.filter(function(c){return c.p<=mio&&c.p>=mio-10}),q.id,101,r,1,1);
    return su.concat(giu.filter(function(){return !su.length||r()<.5}));
  }
  if(g)return r()<(g<1?.75:.9)?ripieghi(W,LEGHE,false,g,r()<.5?2:1):[]; /* in bilico: chiama chi sta un po' più in basso */
  if(r()>p)return[];
  return scelti(tutti(W,M.n).filter(function(c){return c.p>mio+2&&c.p<=Math.max(fa+7,mio+5)&&c.p>=fa-10}),q.id,101,r,2);
}
/* ---- fama: voto di ogni stagione, senza accumulo ----
   A.base = valore costruito in carriera: si avvicina al voto della stagione, di un quarto se il voto è più alto, di un decimo se è più basso.
   A.forma = spinta temporanea delle ultime quattro stagioni (exploit, delusioni, esoneri). A.viva = andamento della stagione in corso. A.fama = la somma, da 0 a 100 */
function tra(x,X,Y){var i=0,n=X.length-1;if(x<=X[0])return Y[0];if(x>=X[n])return Y[n];while(x>X[i+1])i++;return Y[i]+(Y[i+1]-Y[i])*(x-X[i])/(X[i+1]-X[i])}
var SU=.25,GIU=.1,SU0=.4,NOTO=30,PESI=[1,.6,.3,.1],TETTO=20,ESO=-12;
/* punti di ogni coppa: vinta, finale, semifinale, quarti, ottavi */
/* sotto NOTO punti di fama tutto si muove più in fretta e fa meno male: il primo risultato pesa di più (SU0) e una delusione o un esonero tolgono da metà in su */
function sale(b){return tra(b,[0,NOTO],[SU0,SU])}
function male(e,b){return e<0?+(e*tra(b,[0,NOTO],[.4,1])).toFixed(1):e}
var PUNTI={CL:[100,90,82,74,64],EL:[80,70,60,52,40],CO:[68,58,50,42,32],C4:[50,42,36,30,22],LIB:[78,68,60,50,40],SUD:[62,52,44,36,28],ACL:[62,52,44,36,28],AC2:[45,38,30,24,18],CNC:[56,46,38,30,22]};
/* punti di chi vince un campionato: Premier 86, Serie A 80, B 50, C 36, San Marino 25. Le prime serie sotto quota 70 hanno 5 punti in più.
   I campionati piccoli pesano più di quanto direbbe la loro forza (deciso dall'utente il 23 dicembre 2026): chi comincia lì deve poterne uscire */
function titolo(LEGHE,id){var l=LEGHE[id].level,p=World.PIRAMIDI[LEGHE[id].country].serie[0]===id;return tra(l,[-30,20,35,42,55,62,70,75,85],[20,25,30,36,50,57,72,80,86])+(p&&l<70?5:0)}
/* punti della posizione p su n; r = {camp, sale, scende} */
function piazza(LEGHE,id,p,n,r){var T=titolo(LEGHE,id),q=(p-1)/Math.max(1,n-1);return T*(r.camp?1:r.scende?.35:Math.max(r.sale?.93:0,tra(q,[0,.05,.16,.3,.5,.85,1],[.92,.9,.85,.75,.62,.52,.42])))}
function vinta(x){return !!(x&&x.v&&x.t==="FI")}
function coppaP(LEGHE,id,x,naz){
  if(!x)return 0;var i=vinta(x)?0:["FI","SF","QF","OT"].indexOf(x.t)+1;if(!i&&!vinta(x))return 0;
  if(naz)return [.75,.6,.48,0,0][i]*titolo(LEGHE,World.PIRAMIDI[LEGHE[id].country].serie[0]);return (PUNTI[x.c]||PUNTI.AC2)[i];
}
/* voto della stagione s (riga di M.storia): {v: 0-100, e: spinta temporanea, r: quante volte aveva già vinto lo stesso con lo stesso club, t: true se il voto viene da un titolo}. att = quota di stagioni che sarebbero andate peggio */
function voto(LEGHE,st,s,n,att,scende){
  var T=titolo(LEGHE,s.id),l=[{k:"L",id:s.id,v:lim(piazza(LEGHE,s.id,s.pos,n,{camp:s.camp,sale:s.sale,scende:scende})+30*(att-.5)*Math.min(1,T/80),0,100),t:s.camp},
    {k:"E",v:coppaP(LEGHE,s.id,s.eu),t:vinta(s.eu)},{k:"N",v:coppaP(LEGHE,s.id,s.cn,1),t:vinta(s.cn)}];
  function gia(x){return st.filter(function(y){return y!==s&&!y.tf&&y.n===s.n&&(x.k==="L"?y.camp&&y.id===s.id:x.k==="E"?vinta(y.eu)&&y.eu.c===s.eu.c:vinta(y.cn)&&y.cn.c===s.cn.c)}).length}
  var e=10*(att-.5)+(s.ok?1.5:-3)+(s.sale&&!s.camp?3:0);
  l.forEach(function(x){x.r=x.t?gia(x):0;if(x.t)e+=(x.k==="L"?3:x.k==="N"?2:s.eu.c==="CL"?7:s.eu.c==="C4"?3:4)/Math.pow(2,x.r)});
  l.sort(function(a,b){return b.v/Math.pow(1.15,b.r)-a.v/Math.pow(1.15,a.r)}); /* a parità quasi piena conta il risultato nuovo */
  return {v:+l[0].v.toFixed(1),r:l[0].r,t:!!l[0].t,e:+lim(s.es?Math.min(e,0)+ESO:e,-16,12).toFixed(1)};
}
/* rifà A.forma e A.fama dalla storia. L'età di una stagione si conta dall'ultima finita */
function rifai(W){
  var M=W.mio,A=M.man,u=W.fine?W.anno:W.anno-1,f=0;M.storia.forEach(function(s){var p=PESI[Math.max(0,u-s.anno)];if(p&&s.e)f+=p*s.e});
  A.forma=+lim(f,-TETTO,TETTO).toFixed(1);A.fama=+lim(A.base+A.forma+A.viva,0,100).toFixed(1);A.max=Math.max(A.max||0,A.fama);
}
/* a fine stagione, sull'ultima riga della storia */
function bilancio(W,LEGHE,att,f){
  var M=W.mio,A=M.man,s=M.storia[M.storia.length-1],x=voto(LEGHE,M.storia,s,W.leghe[s.id].teams.length,att,f.scende),quota=(World.SETT-A.da)/World.SETT; /* chi è arrivato a stagione in corso ne risponde in parte */
  var me=merito(squadra(W,s.n),A.base,att);s.v=x.v;s.e=male(x.e>0?+(x.e*me).toFixed(1):x.e,A.base);A.viva=0;
  if(x.v>A.base)A.base+=me*sale(A.base)*quota*(x.v-A.base)/Math.pow(2,x.r);else if(!x.t)A.base-=GIU*quota*(A.base-x.v);A.base=+A.base.toFixed(2);rifai(W);
}
/* esonero a stagione in corso */
function cacciato(W,s){W.mio.man.viva=0;s.e=male(ESO,W.mio.man.base);rifai(W)}
/* confronto tra carriere: media dei voti delle cinque stagioni migliori */
function migliori(M){var l=M.storia.filter(function(s){return typeof s.v==="number"}).map(function(s){return s.v}).sort(function(a,b){return b-a}).slice(0,5);return {n:l.length,m:l.length?l.reduce(function(a,b){return a+b},0)/l.length:0}}

/* ---- modalità di partenza: cambiano solo i club tra cui scegliere e la fama iniziale ---- */
/* min e smax = fascia del sorteggio facoltativo. max = Overall mostrato (0-100, non la scala interna) più alto che si può scegliere all'inizio */
/* caso = il club non si sceglie: si sorteggia tra quelli ammessi; dove un paese ne ha più di pp ne entrano nell'urna pp presi a caso con il seme della storia (l'utente non lo vede: niente scritte). min = da quale Overall parte il sorteggio facoltativo: sono i club che le modalità più basse non hanno */
var MODI={roo:{n:"Rookie",t:"Il club te lo assegna il sorteggio, tra i club più deboli del gioco: Overall fino a 42. Nessuno ti conosce: fama 0.",max:42,f:0,caso:1,pp:10},gav:{n:"Semi-Pro",t:"Club fino a Overall 61: campionati piccoli, quarte serie e fondo delle terze. Nessuno ti conosce: fama 0.",max:61,min:43,f:0},int:{n:"Pro",t:"Club fino a Overall 72: terze serie, metà bassa delle seconde, campionati medi. Fama iniziale 25.",max:72,min:62,f:25},lib:{n:"Elite",t:"Tutti i club, con un nome già avviato: la fama iniziale dipende dal club, fino a 40.",max:999,min:73,f:40}};
function permesso(mod,overall){return Math.round(overall)<=MODI[mod].max}

/* ciò che si sa di un club prima di accettare. Conti e budget sono quelli che si trovano davvero arrivando adesso */
function dettagli(W,LEGHE,n){
  var q=Agenda.trova(W,n),t=W.leghe[q.id].teams[q.i],F=Finanze.stima(W,LEGHE,n),p=progetto(W,LEGHE,n),x=Agenda.posto(W,LEGHE,n),
    fz=W.leghe[q.id].teams.filter(function(y){return E.forza(y)>E.forza(t)}).length+1;
  function tondo(v){var k=Math.pow(10,Math.max(3,Math.floor(Math.log10(Math.max(1,v)))-1))*5;return v<k?Math.round(v/1e3)*1e3:Math.round(v/k)*k}
  return {n:n,id:q.id,pos:x.p,pt:x.r.pt,pg:x.r.pg,su:W.leghe[q.id].teams.length,t:t,rango:fz,prog:p,conti:parola(p.c),cassa:tondo(F.ap),posti:Finanze.posti(F),stadio:Finanze.nome(n)};
}

/* ---- mercato delle panchine, a stagione finita. D = mondo della stagione nuova (Carriera.domani) ---- */
/* il club è contento del suo allenatore? 1 cerca un cambio, 0 ci pensa, -1 se lo tiene stretto */
function panchina(W,LEGHE,n){var q=Agenda.trova(W,n);if(!q)return 0;var z=zeta(rendimento(W,LEGHE,q.id,0,W.sett)[q.i]);return z<-.7?1:z>.8?-1:0}
/* probabilità che il club dica sì: fama del manager contro prestigio del club, e quanto è libera la panchina */
function possibile(W,LEGHE,D,n){
  var t=squadra(D,n);if(!t)return 0;var g=peso(W,LEGHE)-presti(t),b=panchina(W,LEGHE,n);return 1/(1+Math.exp(-(g+(b>0?4:b<0?-7:-1))/4));
}
function speranza(p){return p>.6?"buone":p>.3?"discrete":p>.1?"scarse":"quasi nulle"}
function libero(W,D,n){var f=W.mio.fine;return n!==W.mio.n&&!World.RISERVE[n]&&!!Agenda.trova(W,n)&&!!Agenda.trova(D,n)&&f.off.indexOf(n)<0&&!(f.cand||[]).some(function(x){return x.n===n})}
/* il manager si propone a un club: al massimo tre volte per estate, risposta subito. null se non può */
var CAND=3,ANNUNCIO=5;
function candida(W,LEGHE,D,n){
  var f=W.mio.fine;f.cand=f.cand||[];if(f.cand.length>=CAND||!libero(W,D,n))return null;
  var x={n:n,si:World.gen(W,"candidatura",n)()<possibile(W,LEGHE,D,n)};f.cand.push(x);if(x.si)f.off.push(n);return x;
}
/* il manager annuncia di essere sul mercato: si fanno avanti fino a tre club, secondo la fama. Se ha ancora un club, la fiducia scende */
function annuncia(W,LEGHE,D){
  var M=W.mio,f=M.fine;if(f.mer)return null;f.mer=1;if(!f.es&&!f.via)M.fid=Math.max(0,M.fid-ANNUNCIO);
  var r=World.gen(W,"annuncio"),fa=peso(W,LEGHE),mio=f.es||f.via?0:presti(squadra(W,M.n))-(f.gr?10:0),q=Agenda.trova(W,M.n),o=[];
  scelti(tutti(D,M.n).filter(function(c){return c.p>=mio-5&&c.p<=fa+9&&c.p>=fa-15&&libero(W,D,c.n)}),q.id,101,r,8).forEach(function(n){if(o.length<3&&r()<.6*possibile(W,LEGHE,D,n))o.push(n)});
  f.off=f.off.concat(o);return o;
}

/* ---- storia ---- */
/* titoli e promozioni di tutta la carriera: [{t: tipo, c: coppa o lega, n: club, anno}], dal più recente */
function albo(M){
  var o=[];M.storia.filter(function(s){return !!s.tf===!!(M.man&&M.man.tif)}).forEach(function(s){if(s.camp)o.push({t:"camp",c:s.id,n:s.n,anno:s.anno,id:s.id});else if(s.sale)o.push({t:"sale",c:s.id,n:s.n,anno:s.anno,id:s.id});
    [s.eu,s.cn].forEach(function(x){if(x&&x.v&&x.t==="FI")o.push({t:"coppa",c:x.c,n:s.n,anno:s.anno,id:s.id})})});return o.reverse();
}
/* club allenati, in ordine: [{n, da: anno, a: anno, st: stagioni, ok: obiettivi centrati}] */
function club(M,anno){
  var o=[];M.storia.filter(function(s){return !!s.tf===!!(M.man&&M.man.tif)}).forEach(function(s){var u=o[o.length-1];if(!u||u.n!==s.n)o.push(u={n:s.n,id:s.id,da:s.anno,a:s.anno,st:0,ok:0,es:0});u.a=s.anno;u.st++;if(s.ok)u.ok++;if(s.es)u.es=1});
  var u=o[o.length-1];if(!M.fine&&!M.eso){if(!u||u.n!==M.n||u.es)o.push({n:M.n,da:anno,a:null,st:0,ok:0,es:0});else u.a=null}return o;
}
function controlla(W){
  var M=W.mio,A=M.man;function num(x){return typeof x==="number"&&isFinite(x)}function c(n){return typeof n==="string"&&!!Agenda.trova(W,n)}
  if(!A)return null; /* carriere cominciate prima del manager */
  if(typeof A.nome!=="string"||!A.nome||A.nome.length>40||!/^[A-Z]{3}$/.test(A.naz)||M.fine&&(M.fine.cand&&!(Array.isArray(M.fine.cand)&&M.fine.cand.every(function(x){return x&&c(x.n)}))||M.fine.ob&&!Object.keys(M.fine.ob).every(function(n){var o=M.fine.ob[n];return o&&num(o.pos)&&(o.cassa===undefined||num(o.cassa))&&typeof o.testo==="string"&&o.testo.length<120&&o.prog&&!!PROG[o.prog.k]}))||!MODI[A.mod]||![A.base,A.forma,A.viva,A.max].every(num)||!M.storia.every(function(s){return [s.v,s.e].every(function(x){return x===undefined||num(x)})})||A.cr!==undefined&&!(A.cr&&typeof A.cr.n==="string"&&["d","s","b","p"].every(function(k){return num(A.cr[k])&&A.cr[k]>=0&&A.cr[k]<=1})&&["ts","tb","tp","k"].every(function(k){return num(A.cr[k])}))||!num(A.fama)||A.fama<0||A.fama>100||![A.da,A.v,A.ult].every(num)||!Array.isArray(A.off)||!A.off.every(c)||!Array.isArray(A.no)||!Array.isArray(A.gia)||!Array.isArray(A.ver)||!A.ver.every(function(x){return [x.s,x.d,x.f,x.pt].every(num)}))return "manager non valido";
  if(M.eso&&!(M.eso.n===M.n&&num(M.eso.pos)&&Array.isArray(M.eso.off)&&M.eso.off.length&&M.eso.off.every(c)&&!W.live&&!W.fine))return "esonero non valido";
  return null;
}
return {sotto:sotto,conferma:conferma,livello:livello,arriva:arriva,accoglienza:accoglienza,visto:visto,resta:resta,apertura:apertura,carattere:carattere,famaIniziale:famaIniziale,distacco:distacco,chiusura:chiusura,strascico:strascico,PROG:PROG,CAND:CAND,ANNUNCIO:ANNUNCIO,conti:conti,panchina:panchina,possibile:possibile,speranza:speranza,libero:libero,candida:candida,annuncia:annuncia,OGNI:OGNI,auto:{si:false},salute:salute,progetto:progetto,parola:parola,frase:frase,rendimento:rendimento,zeta:zeta,variazione:variazione,decide:decide,nuovo:nuovoMan,settimana:settimana,rifai:rifai,cacciato:cacciato,voto:voto,titolo:titolo,migliori:migliori,MODI:MODI,permesso:permesso,ripieghi:ripieghi,estate:estate,bilancio:bilancio,dettagli:dettagli,albo:albo,club:club,controlla:controlla,presti:presti,incrisi:incrisi};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./agenda.js"):Agenda,typeof module!=="undefined"?require("./finanze.js"):Finanze);
if(typeof module!=="undefined")module.exports=Manager;
