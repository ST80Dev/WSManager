/* Effetti nascosti delle scelte in partita. NON si raccontano all'utente, né nelle schermate né nei messaggi: spiegazione e numeri in docs/STAFF.md.
   Ogni scelta apre una o più onde {t: inizio, su: salita, tiene, cala, resta: quota finale, a, d: punti interni in attacco e difesa}, estratte con il seme della partita: rifare la stessa mossa dà lo stesso esito.
   Con medio = vero si ottiene invece il valore atteso: è ciò che sa lo staff. Le regole sono le stesse per le due squadre */
var Effetti=(function(Rosa){
"use strict";
var CRT=Rosa.CAR.indexOf("Carattere"),FORZA=1,GIORNO=1.1,NULLA=.35,ESP=1.7,E_ESP=.906,TOPPO=5;
function lim(x,a,b){return x<a?a:x>b?b:x}
/* spesso nulla o poco, di rado molto. m sposta la probabilità che vada bene, s la dimensione */
function tira(r,m,s){
  m=lim(m,-.4,.4);if(!r)return FORZA*(1-NULLA)*2*m*E_ESP*s;
  var u=r(),v=r(),z=Math.min(TOPPO,Math.pow(Math.abs(Rosa.gauss(r)),ESP));return u<NULLA?0:lim(FORZA*(v<.5+m?1:-1)*z*s,-14,14);
}
function onda(w,t){var x=t-w.t;if(x<=0)return 0;if(x<w.su)return x/w.su;x-=w.su;if(x<w.tiene)return 1;x-=w.tiene;return x<w.cala?1-(1-w.resta)*x/w.cala:w.resta}
function somma(l,t){var a=0,d=0;for(var i=0;i<l.length;i++){var k=onda(l[i],t);if(k){a+=k*l[i].a;d+=k*l[i].d}}return [a,d]}
/* giornata di un giocatore, in punti di livello: z normale. Chi ha carattere è più costante */
function giornata(g,z){return FORZA*lim(GIORNO*z*Math.abs(z),-5,5)*(1.65-.035*g.a[CRT])/1.25}

/* q = {I, S, scarto(t), att: [[t, atteggiamento]], linee, gen(chiave) o null, fine, intesa(m), da: modulo di partenza, contro(m), forte: logaritmo del rapporto tra i gol attesi, due: tempo in cui si è andati avanti di due, o null} */
function lista(q){
  var S=q.S,I=q.I,L=q.linee||{},o=[],n=0,G=q.gen,F=lim(q.forte||0,-1,1); /* F = quanto la squadra è superiore all'altra */
  function tir(k,m,s){return tira(G&&G(k),m,s)}
  function on(t,su,tiene,cala,resta,a,d){if(a||d)o.push({t:t,su:su,tiene:tiene,cala:cala,resta:resta,a:a,d:d})}
  /* chi entra, e chi lascia il campo */
  var E=S.u.filter(function(x){return x[4]}).map(function(x){return {e:x[0],p:x[1],t:x[3],g:x[4]}}).sort(function(x,y){return x.t-y.t}),posto={},bene={};
  S.t.concat(S.u).forEach(function(x){posto[x[0]]=x[1]});S.t.forEach(function(x){if(Rosa.tipo(x[1],x[3])&&Rosa.come(I[x[0]],x[1],x[3])==="")bene[x[0]]=1}); /* perfetto in un posto specializzato: non è fuori ruolo */
  E.forEach(function(x){
    var g=I[x.g],e=I[x.e],p=posto[x.g]||x.p,d=q.scarto(x.t),k=x.g+"/"+x.e+"/"+x.t;if(p==="P")return;
    var m=.018*(g.a[CRT]-11)+(x.t<.44?-.16:0)+(q.fine-x.t<.1?-.1:0)+(d<0?.07:d>=2?.03:0)+(Rosa.condizione(g)<85?-.1:0)+(g.r!==p&&!bene[x.g]?-.1:0)+(L.tieni&&x.t>=.78?.05:0)-((L.cresci||[]).indexOf(x.g)>=0?.05:0),
      v=tir("entra"+k,m,2.8*(g.eta<=21?1.6:g.eta<=23?1.3:g.eta>=31?.7:1)*((L.cresci||[]).indexOf(x.g)>=0?1.2:1));
    on(x.t,.01,.18,.15,.3,v*Rosa.PA[p]/11/.3,v*Rosa.PD[p]/11/.3);
    if(e.a[CRT]>=15&&q.fine-x.t>.1){v=tir("guida"+k,-.13,.8);on(x.t,.03,.2,.2,.4,.4*v,v)}
  });
  /* più cambi insieme: energia e intesa */
  for(var i=0;i<E.length;i=j){var j=i+1;while(j<E.length&&E[j].t-E[i].t<.03)j++;n=j-i;if(n<2)continue;
    var t=E[j-1].t,d=q.scarto(t),k=n+"/"+t,x=tir("intesa"+k,-.13*(n-1)-(d>0?.08:0),1.1*Math.pow(n-1,.7)),y=tir("energia"+k,.1*(n-1)+(d<0?.1:-.06),1.2*Math.pow(n-1,.5));
    on(t,.02,.1,.12,0,.6*x,x);on(t,.03,.18,.15,.1,y,.2*y)}
  if(E.length>=4)on(E[3].t,.05,1,.1,1,.5*(x=tir("tanti"+E[3].t,-.08,.8)),x);
  /* modulo cambiato in corsa */
  (S.mm||[]).forEach(function(z,i){
    var prima=i?S.mm[i-1][1]:q.da,v=Rosa.INDOLE[z[1]]-Rosa.INDOLE[prima],d=q.scarto(z[0]),k=z[1]+"/"+z[0],c=tir("ordine"+k,-.14-(100-q.intesa(z[1]))/160-.05*i,1.1);
    on(z[0],.01,.06,.08,0,.6*c,c);
    c=tir("sorpresa"+k,.06+.06*(q.contro(z[1])-q.contro(prima))+(v*d<0?.1:v*d>0?-.12:0)+(q.fine-z[0]<.08?-.1:0),1.9);
    on(z[0]+.05,.05,.25,.2,.2,v>=0?c:.3*c,v>=0?.3*c:c)});
  function vecchi(t){return E.reduce(function(n,x){return x.t<=t+.01?n-1:n},10)} /* quanti sono in campo dall'inizio */
  /* atteggiamento: rende se il momento è giusto, e a lungo si paga */
  var A=q.att||[];A.forEach(function(z,i){
    var t=z[0],b=i+1<A.length?A[i+1][0]:9,d=q.scarto(t),k=z[1]+"/"+t,c,e,l=[];if(z[1]==="e"||b-t<.02)return;
    if(z[1]==="o"){c=tir("spinta"+k,(d<0?.15:d===0?.01:-.2)+(t>.68?.05:-.07)+.45*(F+.1),5);e=tir("scoperti"+k,-.32+(d<0&&t>.72?.24:0)+.2*F-.03*(vecchi(t)-8),5+8*Math.max(0,-F));l=[[t,.1,c,.15*c],[t+.07,.1,.45*e,e]]}
    else{c=tir("muro"+k,(d>0?.13:d===0?-.02:-.2)+(t>.75?.08:-.1)-.45*(F+.15),5);e=tir("schiacciati"+k,-.34+(d>0&&t>.77?.24:0)-.2*F,5+8*Math.max(0,F));l=[[t,.1,.15*c,c],[t+.07,.1,.5*e,e]]}
    l.forEach(function(w){if(w[0]<b)on(w[0],w[1],Math.max(0,b-w[0]-w[1]),.06,0,w[2],w[3])})});
  if(A.length>3)on(A[3][0],.03,1,.1,1,.7*(x=tir("confusi"+A[3][0],-.15,1)),x);
  /* non toccare nulla è una scelta: chi è avanti tiene gli automatismi, chi insegue può spegnersi */
  var T=.66;if((!E.length||E[0].t>T)&&!(A.length>1&&A[1][0]<T)&&!(S.mm&&S.mm.length&&S.mm[0][0]<T)){d=q.scarto(T);x=tir("fermi",d<0?-.14:d>0?.09:-.01,1.1);on(T,.05,E.length?Math.max(0,E[0].t-T-.05):1,.05,.2,x,x)}
  /* il clima che creano le linee date allo staff */
  var c=0,h=0;S.t.concat(S.u).forEach(function(x){if(x[2]===0){c+=I[x[0]].a[CRT];h++}});c=h?c/h:11;
  d=q.scarto(.6);var ragazzi=E.some(function(x){return I[x.g].eta<=23&&q.due!==null&&x.t>=q.due});
  if(L.giovani==="punta"||L.giovani==="puo"){x=tir("nido",-.05+.03*(c-12)+(d<0?-.05:.02),L.giovani==="punta"?3:1.8);on(.55,.1,1,.1,1,.7*x,x)}
  if(L.male){x=tir("severi",.06*(c-12),3);on(.1,.1,1,.1,1,x,.8*x)}
  if(L.pochi){x=tir("fiducia",.05,2.4);on(.05,.1,.4,.1,0,.5*x,x);x=tir("panchina",-.05+(d>0?.09:d<0?-.09:0),2.8);on(.6,.1,1,.1,1,x,.5*x)}
  if(L.fisso){x=tir("automatismi",.06,2.2);on(.05,.1,.45,.1,.2,x,.7*x);x=tir("prevedibili",-.06+(d>0?.1:d<0?-.08:0),2.8);on(.6,.1,1,.1,1,x,.4*x)}
  if(L.tieni){x=tir("attesa",-.04+(d>0?.05:d<0?-.08:.02),2.2);on(.6,.05,.2,.1,0,x,.6*x)}
  if(L.posto==="mai"){x=tir("ruoli",.05,1.8);on(.05,.1,.5,.1,0,.6*x,x);x=tir("rigidi",-.06+(d>0?.06:0),2.2);on(.62,.1,1,.1,1,x,.5*x)}
  if(L.posto==="si"){x=tir("duttili",-.05,1.8);on(.05,.1,.5,.1,0,.6*x,x);x=tir("imprevedibili",.03+(d<0?.06:d>0?-.08:0),2.4);on(.62,.1,1,.1,1,x,.5*x)}
  if(q.due!==null&&q.due!==undefined&&(ragazzi||L.riposo)){x=tir("cali"+q.due,-.06*((ragazzi?1:0)+(L.riposo?1:0))+.03*(c-12),6);on(q.due,.1,1,.1,1,.4*x,x)}
  return o;
}
return {lista:lista,somma:somma,giornata:giornata,config:function(o){if("FORZA" in o)FORZA=o.FORZA}};
})(typeof module!=="undefined"?require("./rosa.js"):Rosa);
if(typeof module!=="undefined")module.exports=Effetti;
