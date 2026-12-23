/* Il manager e il suo mercato: progetto dei club, verifica della fiducia ogni 4 settimane, ultimatum, fama, offerte, albo d'oro.
   Stato in W.mio.man: {nome, naz, fama: 0-100, da: settimana di arrivo nel club, v: settimana dell'ultima verifica, ult: settimana dell'ultimatum o 0,
   ver: [{s: settimana, d: variazione, f: fiducia, pt: punti fatti meno attesi dall'inizio}] della stagione, off: [club interessati fino alla prossima verifica], no: [club da non riproporre in stagione],
   gia: [coppe già vinte dal club prima dell'arrivo]}. W.mio.eso = {n, pos, off} dopo un esonero a stagione in corso, finché non si sceglie il nuovo club.
   Nessun accesso alla pagina. Numeri casuali con chiavi proprie: non tocca i risultati */
var Manager=(function(E,World,Agenda,Finanze){
"use strict";
var OGNI=4,PRIMA_USCITA=17,ULTIMA_OFF=40,FERMO=12,FID_ULT=24; /* PRIMA_USCITA: niente esonero prima di 12 settimane di campionato (cominciano alla 5) */
var PROG={alto:{n:"Puntare in alto",p:.36,c:.08,a:.08},cresce:{n:"Crescere con calma",p:.5,c:0,a:0},conti:{n:"Rimettere in ordine i conti",p:.64,c:0,a:-.06}}; /* p: probabilità minima dell'obiettivo, c: cassa in più in quote degli stipendi, a: punti a partita attesi in più */
function lim(x,a,b){return x<a?a:x>b?b:x}
function squadra(W,n){var q=Agenda.trova(W,n);return q&&W.leghe[q.id].teams[q.i]}
function presti(t){return lim(E.forza(t),0,100)}

/* ---- conti e progetto ---- */
/* salute dei conti da -1 a 1 di un club non allenato dall'utente: resta la stessa per tre anni, poi cambia */
function salute(W,n){
  var f=Math.floor(World.gen({seed:W.seed,anno:0},"fase",n)()*3),r=World.gen({seed:W.seed,anno:Math.floor((W.anno+f)/3)},"conti",n);
  return lim((r()+r()+r()-1.5)*1.3,-1,1);
}
/* per il club dell'utente contano i soldi veri: cassa rispetto agli stipendi di un anno */
function conti(W,LEGHE,n){
  var M=W.mio,F=M&&M.n===n&&M.fin;if(!F||F.n!==n||!W.rose)return salute(W,n);
  var s=Finanze.stipendi(W,LEGHE);return s>0?lim((F.cassa/s-.22)/.3,-1,1):salute(W,n);
}
/* si punta al meglio quando soldi e forza lo permettono; chi è sotto il proprio blasone ha più fretta; con i conti in rosso nessuna follia */
function progetto(W,LEGHE,n,sal){ /* sal: conti già noti, facoltativi */
  var t=squadra(W,n),c=sal===undefined?conti(W,LEGHE,n):sal,b=t.blas===undefined?0:lim((t.blas-E.forza(t))/10,-.6,.6),x=.6*c+.5*b+.9*(World.gen(W,"progetto",n)()-.45);
  return {k:x>.3&&c>-.3?"alto":x<-.35||c<-.75?"conti":"cresce",c:+c.toFixed(2),b:+b.toFixed(2)};
}
function parola(c){return c>.35?"in salute":c<-.35?"in difficoltà":"in pari"}
function frase(p,ob){
  if(ob&&/^Salvarsi/.test(ob.testo))return p.k==="alto"?"Vogliono salvarsi e poi crescere: i soldi per provarci ci sono.":p.k==="conti"?"Pochi soldi: chiedono solo la salvezza.":"Prima la salvezza, poi si vedrà.";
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
function decide(fid,d,ult,s,da){
  if(s<Math.max(PRIMA_USCITA,da+FERMO))return"";
  if(ult)return d>=2||fid>=FID_ULT+4?"ok":d<=0?"via":"";
  return fid<FID_ULT&&d<=0?"ult":"";
}

/* ---- verifica ogni 4 settimane ---- */
function nuovoMan(W,n,chi){return {nome:chi&&chi.nome||"Allenatore",naz:chi&&chi.naz||"ITA",fama:Math.round(.85*presti(squadra(W,n))),da:0,v:0,ult:0,ver:[],off:[],no:[],gia:[]}}
/* dopo ogni settimana. Restituisce "via" se la società esonera: il resto lo fa Carriera */
function settimana(W,LEGHE){
  var M=W.mio,A=M&&M.man,s=W.sett;if(!A||W.fine||s%OGNI||s<=A.v)return"";
  var q=Agenda.trova(W,M.n),rec=rendimento(W,LEGHE,q.id,A.v,s)[q.i],tot=rendimento(W,LEGHE,q.id,A.da,s)[q.i],a=PROG[M.ob.prog?M.ob.prog.k:"cresce"].a,v0=A.v;A.v=s;A.off=[];
  if(tot.g){
    var co=Agenda.partite(W,M.n).filter(function(x){return x.eu&&x.passa&&x.sett>v0&&x.sett<=s}).length,d=lim((rec.g?variazione(rec,tot,a):0)+Math.min(2,co),-8,8),f=lim(M.fid+d,0,100); /* i turni superati possono solo aiutare */
    d=f-M.fid;M.fid=f;A.ver.push({s:s,d:d,f:f,pt:+tot.d.toFixed(1)});fama(A,.12*d);
    var x=decide(f,d,A.ult,s,A.da);if(x==="ult")A.ult=s;else if(x==="ok")A.ult=0;else if(x==="via")return x;
  }
  A.off=interessi(W,LEGHE,q,zeta(tot,0));return"";
}
function fama(A,d){A.fama=+lim(A.fama+d,0,100).toFixed(1)}

/* ---- offerte ---- */
/* club che vanno peggio del previsto: sono quelli che cambiano allenatore a stagione in corso */
function incrisi(W,LEGHE){
  var o=[];Object.keys(W.leghe).forEach(function(id){rendimento(W,LEGHE,id,0,W.sett).forEach(function(x,i){if(x.g>=7&&zeta(x)<-1.4&&!World.RISERVE[W.leghe[id].teams[i].n])o.push({n:W.leghe[id].teams[i].n,id:id,p:presti(W.leghe[id].teams[i])})})});return o;
}
function interessi(W,LEGHE,q,z){
  var M=W.mio,A=M.man,s=W.sett;if(s<12||s>ULTIMA_OFF||s-A.da<FERMO)return[];
  var r=World.gen(W,"interessi",s,M.n),mio=presti(W.leghe[q.id].teams[q.i]);if(r()>lim(.27+.09*z+.008*(A.fama-.85*mio),.05,.7))return[];
  return scelti(incrisi(W,LEGHE).filter(function(c){return c.n!==M.n&&A.no.indexOf(c.n)<0&&c.p>=Math.min(A.fama,mio)-10&&c.p<=A.fama+16}),q.id,mio,r,r()<.2?2:1);
}
function scelti(l,id,mio,r,n){
  return l.map(function(c){return {n:c.n,z:r()+(c.p>mio?.45:0)+(c.id.slice(0,3)===id.slice(0,3)?.35:0)}}).sort(function(a,b){return b.z-a.z}).slice(0,n).map(function(c){return c.n});
}
/* tre club per chi è stato esonerato: prima quelli in crisi, poi gli altri; mai più prestigiosi della sua fama, se si può */
function ripieghi(W,LEGHE,crisi){
  var M=W.mio,A=M.man,q=Agenda.trova(W,M.n),r=World.gen(W,"ripieghi",W.sett),l=tutti(W,M.n),o=[];
  function dentro(c){return c.p<=A.fama&&c.p>=A.fama-16}
  if(crisi)o=scelti(incrisi(W,LEGHE).filter(function(c){return c.n!==M.n&&dentro(c)}),q.id,101,r,3);
  if(o.length<3)o=o.concat(scelti(l.filter(function(c){return dentro(c)&&o.indexOf(c.n)<0}),q.id,101,r,3-o.length));
  if(o.length<3)o=o.concat(l.filter(function(c){return o.indexOf(c.n)<0}).sort(function(a,b){return Math.abs(a.p-A.fama)-Math.abs(b.p-A.fama)}).slice(0,3-o.length).map(function(c){return c.n}));
  return o;
}
/* tutti i club che l'anno prossimo saranno ancora nel gioco */
function tutti(W,mia){
  var o=[];Object.keys(W.leghe).forEach(function(k){
    var ultima=Object.keys(World.PIRAMIDI).some(function(p){var s=World.PIRAMIDI[p].serie;return s[s.length-1]===k}),fuori=ultima&&W.fine?W.fine.leghe[k].giu:[];
    W.leghe[k].teams.forEach(function(t){if(t.n!==mia&&fuori.indexOf(t.n)<0&&!World.RISERVE[t.n])o.push({n:t.n,id:k,p:presti(t)})})});return o;
}
/* fine stagione: chi ha fatto molto bene, o è ormai più famoso del suo club, viene cercato da club più grandi */
function estate(W,peggio,ok){
  var M=W.mio,A=M.man,q=Agenda.trova(W,M.n),mio=presti(W.leghe[q.id].teams[q.i]),r=World.gen(W,"offerte"),p=ok&&peggio>.8?.85:ok&&A.fama>mio+4?.5:.08;
  if(r()>p)return[];
  return scelti(tutti(W,M.n).filter(function(c){return c.p>mio+2&&c.p<=Math.max(A.fama+10,mio+8)&&c.p>=A.fama-12}),q.id,101,r,2);
}
/* fama a fine stagione: quanto si è andati oltre le attese, titoli secondo il livello, e un po' il nome del club */
function bilancio(W,LEGHE,peggio,f){
  var A=W.mio.man,q=Agenda.trova(W,W.mio.n),p=presti(W.leghe[q.id].teams[q.i]),liv=lim(LEGHE[q.id].level,5,90)/90,c=f.eu,n=f.cn;
  fama(A,8*(peggio-.5)+.1*(p-A.fama)+(f.camp?6*liv:0)+(f.sale?3:0)-(f.scende?2:0)+(c&&c.v&&c.t==="FI"?7:c&&c.t==="FI"?3:0)+(n&&n.v&&n.t==="FI"?4*liv:0));
}
/* ciò che si sa di un club prima di accettare. Conti e budget sono quelli che si trovano davvero arrivando adesso */
function dettagli(W,LEGHE,n){
  var q=Agenda.trova(W,n),t=W.leghe[q.id].teams[q.i],F=Finanze.stima(W,LEGHE,n),p=progetto(W,LEGHE,n),x=Agenda.posto(W,LEGHE,n),
    fz=W.leghe[q.id].teams.filter(function(y){return E.forza(y)>E.forza(t)}).length+1;
  function tondo(v){var k=Math.pow(10,Math.max(3,Math.floor(Math.log10(Math.max(1,v)))-1))*5;return v<k?Math.round(v/1e3)*1e3:Math.round(v/k)*k}
  return {n:n,id:q.id,pos:x.p,pt:x.r.pt,pg:x.r.pg,su:W.leghe[q.id].teams.length,t:t,rango:fz,prog:p,conti:parola(p.c),cassa:tondo(F.cassa),posti:Finanze.posti(F),stadio:(Finanze.vero(n)||[""])[0]};
}

/* ---- mercato delle panchine, a stagione finita. D = mondo della stagione nuova (Carriera.domani) ---- */
/* il club è contento del suo allenatore? 1 cerca un cambio, 0 ci pensa, -1 se lo tiene stretto */
function panchina(W,LEGHE,n){var q=Agenda.trova(W,n);if(!q)return 0;var z=zeta(rendimento(W,LEGHE,q.id,0,W.sett)[q.i]);return z<-.7?1:z>.8?-1:0}
/* probabilità che il club dica sì: fama del manager contro prestigio del club, e quanto è libera la panchina */
function possibile(W,LEGHE,D,n){
  var t=squadra(D,n);if(!t)return 0;var g=W.mio.man.fama-.85*presti(t),b=panchina(W,LEGHE,n);return 1/(1+Math.exp(-(g+(b>0?4:b<0?-8:-1))/5));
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
  var r=World.gen(W,"annuncio"),A=M.man,mio=f.es||f.via?0:presti(squadra(W,M.n)),q=Agenda.trova(W,M.n),o=[];
  scelti(tutti(D,M.n).filter(function(c){return c.p>=mio-6&&c.p<=A.fama/.85+12&&c.p>=A.fama-20&&libero(W,D,c.n)}),q.id,101,r,8).forEach(function(n){if(o.length<3&&r()<.6*possibile(W,LEGHE,D,n))o.push(n)});
  f.off=f.off.concat(o);return o;
}

/* ---- storia ---- */
/* titoli e promozioni di tutta la carriera: [{t: tipo, c: coppa o lega, n: club, anno}], dal più recente */
function albo(M){
  var o=[];M.storia.forEach(function(s){if(s.camp)o.push({t:"camp",c:s.id,n:s.n,anno:s.anno,id:s.id});else if(s.sale)o.push({t:"sale",c:s.id,n:s.n,anno:s.anno,id:s.id});
    [s.eu,s.cn].forEach(function(x){if(x&&x.v&&x.t==="FI")o.push({t:"coppa",c:x.c,n:s.n,anno:s.anno,id:s.id})})});return o.reverse();
}
/* club allenati, in ordine: [{n, da: anno, a: anno, st: stagioni, ok: obiettivi centrati}] */
function club(M,anno){
  var o=[];M.storia.forEach(function(s){var u=o[o.length-1];if(!u||u.n!==s.n)o.push(u={n:s.n,id:s.id,da:s.anno,a:s.anno,st:0,ok:0,es:0});u.a=s.anno;u.st++;if(s.ok)u.ok++;if(s.es)u.es=1});
  var u=o[o.length-1];if(!M.fine&&!M.eso){if(!u||u.n!==M.n||u.es)o.push({n:M.n,da:anno,a:null,st:0,ok:0,es:0});else u.a=null}return o;
}
function controlla(W){
  var M=W.mio,A=M.man;function num(x){return typeof x==="number"&&isFinite(x)}function c(n){return typeof n==="string"&&!!Agenda.trova(W,n)}
  if(!A)return null; /* carriere cominciate prima del manager */
  if(typeof A.nome!=="string"||!A.nome||A.nome.length>40||!/^[A-Z]{3}$/.test(A.naz)||M.fine&&(M.fine.cand&&!(Array.isArray(M.fine.cand)&&M.fine.cand.every(function(x){return x&&c(x.n)}))||M.fine.ob&&!Object.keys(M.fine.ob).every(function(n){var o=M.fine.ob[n];return o&&num(o.pos)&&(o.cassa===undefined||num(o.cassa))&&typeof o.testo==="string"&&o.testo.length<120&&o.prog&&!!PROG[o.prog.k]}))||!num(A.fama)||A.fama<0||A.fama>100||![A.da,A.v,A.ult].every(num)||!Array.isArray(A.off)||!A.off.every(c)||!Array.isArray(A.no)||!Array.isArray(A.gia)||!Array.isArray(A.ver)||!A.ver.every(function(x){return [x.s,x.d,x.f,x.pt].every(num)}))return "manager non valido";
  if(M.eso&&!(M.eso.n===M.n&&num(M.eso.pos)&&Array.isArray(M.eso.off)&&M.eso.off.length&&M.eso.off.every(c)&&!W.live&&!W.fine))return "esonero non valido";
  return null;
}
return {PROG:PROG,CAND:CAND,ANNUNCIO:ANNUNCIO,conti:conti,panchina:panchina,possibile:possibile,speranza:speranza,libero:libero,candida:candida,annuncia:annuncia,OGNI:OGNI,auto:{si:false},salute:salute,progetto:progetto,parola:parola,frase:frase,rendimento:rendimento,zeta:zeta,variazione:variazione,decide:decide,nuovo:nuovoMan,settimana:settimana,fama:fama,ripieghi:ripieghi,estate:estate,bilancio:bilancio,dettagli:dettagli,albo:albo,club:club,controlla:controlla,presti:presti,incrisi:incrisi};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./agenda.js"):Agenda,typeof module!=="undefined"?require("./finanze.js"):Finanze);
if(typeof module!=="undefined")module.exports=Manager;
