/* Valori di mercato in euro. Disegno, decisioni e numeri in docs/MERCATO.md.
   Ogni giocatore ha: g.h = stagioni passate (fama), g.e = [presenze, somma voti, MoM] recenti, che a ogni rivalutazione si riducono a RESTA,
   g.o = forma in punti, ricalcolata ogni OGNI settimane. Il valore in euro non si salva: si ricava da questi */
var Mercato=(function(Rosa){
"use strict";
var MIN=2500,OGNI=4,RESTA=.75;
/* valore del giocatore (0-100) -> euro, interpolato sul logaritmo; piatta in cima perché anche i migliori restino raggiungibili */
var VX=[9,18,30,42,58,66,74,82,88,92,96,100,104],VY=[2.5e3,4e3,25e3,150e3,1.2e6,4e6,13e6,42e6,85e6,106e6,124e6,140e6,155e6].map(Math.log);
var GIOV=[[17,19,21,23,25,26],[6,4.5,3,1.5,.5,0]];                              /* punti in più ai giovani */
var CALO=[[28,29,30,31,32,33,34,35,37,39],[1,.97,.93,.85,.75,.65,.5,.35,.18,.1]]; /* calo per età, portieri tre anni dopo */
var RUOLO={P:.65,D:.88,C:1,A:1};
/* attese per ruolo: MoM per presenza, media voto, deviazione tra giocatori */
var ATT={P:[.0315,6.26,.35],D:[.0176,6.31,.31],C:[.0391,6.41,.36],A:[.0702,6.18,.48]};
var FAMA=[-1.5,4],FORMA=[-2.5,5],INSIEME=[-3,6],PASSO=1.5,ATTESA=[.13,.5];
function lim(x,a,b){return x<a?a:x>b?b:x}
function linea(x,X,Y){var n=X.length-1,i=0;if(x<=X[0])return Y[0];if(x>=X[n])return Y[n];while(x>X[i+1])i++;return Y[i]+(Y[i+1]-Y[i])*(x-X[i])/(X[i+1]-X[i])}
/* quanto ha reso rispetto a un giocatore normale del ruolo; vale meno se ha giocato poco. n, v, m = presenze, somma dei voti, MoM */
function resa(r,n,v,m,k){var a=ATT[r];return n?(m-n*a[0])/Math.sqrt(n*a[0]+1)+(v/n-a[1])/a[2]*n/(n+k):0}
function fama(g){var h=g.h;return h?lim(1.5*resa(g.r,h[0],h[1],h[4]||0,8),FAMA[0],FAMA[1]):0}
function punti(g,forma){return lim(fama(g)+forma,INSIEME[0],INSIEME[1])}
function euro(g,forma){
  var a=Rosa.AMPV(g.v)/6,e=g.r==="P"&&g.eta>28?Math.max(28,g.eta-3):g.eta;
  return Math.max(MIN,Math.exp(linea(g.v+a*(linea(g.eta,GIOV[0],GIOV[1])+punti(g,forma)),VX,VY))*linea(e,CALO[0],CALO[1])*RUOLO[g.r]);
}
/* due cifre significative, tre da 100 in su: 5,8 milioni, 120 mila */
function tondo(x){var p=Math.pow(10,Math.floor(Math.log(x)/Math.LN10+1e-9)-1);return Math.round(x/p)*p}
function valore(g){return tondo(euro(g,g.o||0))}
/* di quanto la forma di questa stagione sposta il valore, in percentuale */
function spinta(g){return g.o?Math.round(100*(euro(g,g.o)/euro(g,0)-1)):0}
/* livello medio della squadra t e stacco del giocatore dai compagni, in ampiezze */
function stacco(g,m){return lim((g.v-m)/Rosa.AMPV(m),-2,3)}
function medio(t){return Rosa.LIV((t.attAbs+t.difAbs)/2)}
/* ogni OGNI settimane: conta chi fa meglio del previsto, non chi è forte (quello è già nel valore) */
function rivaluta(W){
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){var R=W.rose[t.n],m=medio(t);if(R)R.g.forEach(function(g){
    var e=g.e,o=g.o||0,f=0;if(!e&&!o)return;
    if(e)f=2*(resa(g.r,e[0],e[1],e[2],8)-ATTESA[0]-ATTESA[1]*stacco(g,m))*Math.min(1,(g.s?g.s[0]:0)/8);
    f=Math.round(100*lim(lim(f,FORMA[0],FORMA[1]),o-PASSO,o+PASSO))/100;if(f)g.o=f;else delete g.o;
    if(e){e=e.map(function(x){return Math.round(10*RESTA*x)/10});if(e[0]>=.5)g.e=e;else delete g.e}})});
}
/* rosa appena inventata: chi ha già giocato riceve un passato tipico per quanto si stacca dai compagni, scritto come stagioni finte che si consumano da sé */
function passato(rosa,t,rng){
  var m=medio(t);rosa.g.forEach(function(g){if(g.h||g.eta<20)return;
    var a=ATT[g.r],x=.45*stacco(g,m)+.5*Rosa.gauss(rng),n=20,p=n*a[0]*Math.exp(.6*x);
    g.h=[n,Math.round(n*(a[1]+.7*a[2]*x)),0,0,Math.floor(p+rng())]});
  return rosa;
}
/* quanto cresce un giovane (fino a 23 anni) della squadra dell'utente: riuscita nascosta x minuti x rendimento. Un quarto non sboccia, un quarto sboccia molto.
   La riuscita viene dall'id, quindi non cambia mai e non occupa posto nel salvataggio */
function riuscita(id){var h=2166136261,i;for(i=0;i<id.length;i++){h^=id.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;var u=(h>>>0)/4294967296;return u<.25?.15:u<.75?1:1.8}
function sboccio(g){var s=g.s||[0,0,0,0,0],q=Math.min(1,s[0]/25);return riuscita(g.id)*(.35+.95*q)*lim(1+.25*resa(g.r,s[0],s[1],s[4]||0,8),.6,1.5)}
/* 1,2 mln; 850 mila; 2.500 */
function scrivi(x){return x>=1e6?(x/1e6).toFixed(x<1e7&&x%1e6?1:0).replace(".",",")+" mln":x>=1e4?Math.round(x/1e3)+" mila":String(Math.round(x)).replace(/(\d)(\d{3})$/,"$1.$2")}
return {MIN:MIN,OGNI:OGNI,ATT:ATT,resa:resa,fama:fama,euro:euro,valore:valore,spinta:spinta,rivaluta:rivaluta,riuscita:riuscita,sboccio:sboccio,passato:passato,stacco:stacco,medio:medio,scrivi:scrivi};
})(typeof module!=="undefined"?require("./rosa.js"):Rosa);
if(typeof module!=="undefined")module.exports=Mercato;
