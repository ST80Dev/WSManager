/* Classifica mondiale dei club (chiesta dall'utente, 25 dicembre 2026): forza (Overall) ed Elo di tutte le squadre che giocano nel mondo di gioco.
   L'Elo ha la scala di ClubElo, la stessa da cui nascono le forze (100 Elo = 10 punti interni, Serie A 1739 = 74,8), ma dopo l'inizio cambia solo con i risultati: campionati, coppe e spareggi.
   È soltanto una misura: non entra mai nelle partite. Stato in W.elo = {a: annata, b: {club: [Elo, forza a inizio stagione]}, s: [[annata, club dell'utente, posto Elo, Elo, posto per forza]]}.
   L'Elo di oggi si ricava ripassando in ordine le partite della stagione, quindi vale anche per una partita ricaricata. */
var Elo=(function(E,Coppe,Spareggi){
"use strict";
var K=20,CASA=33,RIENTRO=1/3,RIENTRO_EST=2/3; /* CASA: fattore campo delle coppe. RIENTRO = quanto ogni estate l'Elo si riavvicina alla forza vera (mercato, livello dei paesi); di più per i club di cui si giocano solo le coppe */
function daForza(t){return 1739+10*((t.attAbs+t.difAbs)/2-74.8)}
/* squadre in classifica: quelle dei campionati e quelle straniere che giocano solo le coppe. {nome: {t, c: paese, id: lega o ""}} */
function squadre(W){
  var o={};Object.keys(W.leghe).forEach(function(id){W.leghe[id].teams.forEach(function(t){o[t.n]={t:t,c:id.slice(0,3),id:id}})});
  if(W.eu)Object.keys(W.eu.est).forEach(function(c){W.eu.est[c].forEach(function(t){if(!o[t.n])o[t.n]={t:t,c:c,id:""}})});return o;
}
function apri(W,prima){
  var Q=squadre(W),b={};Object.keys(Q).forEach(function(n){var f=daForza(Q[n].t),p=prima&&prima[n];b[n]=[Math.round(typeof p!=="number"?f:p+(Q[n].id?RIENTRO:RIENTRO_EST)*(f-p)),Math.round(10*E.forza(Q[n].t))/10]});
  W.elo={a:W.anno,b:b,s:W.elo&&W.elo.s||[]};
}
function assicura(W){if(!W.elo||W.elo.a!==W.anno)apri(W,null)}
/* una partita: si guadagna quello che l'avversaria perde, di più se il risultato è inatteso o lo scarto è largo */
function gioca(e,h,a,gh,ga,campo){
  if(e[h]===undefined||e[a]===undefined)return;var x=1/(1+Math.pow(10,(e[a]-e[h]-campo)/400)),d=gh-ga,v=K*Math.max(1,Math.sqrt(Math.abs(d)))*((d>0?1:d<0?0:.5)-x);e[h]+=v;e[a]-=v;
}
/* Elo di tutte le squadre dopo le date fino a "fino" (2 x settimana, +1 nel fine settimana); senza, a oggi */
function oggi(W,LEGHE,fino){
  assicura(W);var e={},b=W.elo.b,k,g={},T=[];for(k in b)e[k]=b[k][0];if(fino===undefined)fino=999;
  function in_(s,f){if(s<=fino)(g[s]=g[s]||[]).push(f)}
  Object.keys(W.leghe).forEach(function(id){var l=W.leghe[id],c=400*Math.log(LEGHE[id].homeRatio)/2;
    l.cal.slice(0,l.played).forEach(function(q,j){in_(2*l.sett[j]+(l.sett[j+1]===l.sett[j]?0:1),function(){q.forEach(function(m){gioca(e,l.teams[m.h].n,l.teams[m.a].n,m.gh,m.ga,c)})})})});
  if(W.eu)for(k=1;k<=W.eu.sett;k++)(function(s){in_(2*s,function(){Coppe.partite(W,s).forEach(function(m){
    var r=null,q;if(m.t==="FC"){r=W.eu.ed.fase[m.c].ris[m.g];r=r&&r[m.k]}else{q=Coppe.trovaB(W,m.c,m.t,m.p).g[m.k];r=m.leg===2?q.r2:q.r1}
    if(r)gioca(e,m.h,m.a,r[0],r[1],m.neutro?0:CASA)})})})(k);
  if(W.sp)for(k=0;k<W.sp.f;k++)(function(s){in_(s,function(){Spareggi.partite(W,s).forEach(function(m){var q=Spareggi.trova(W,m),r=q&&(m.leg===2?q.r2:q.r1);if(r)gioca(e,m.h,m.a,r[0],r[1],m.neutro?0:CASA)})})})(Spareggi.slot(k));
  T=Object.keys(g).map(Number).sort(function(x,y){return x-y});T.forEach(function(s){g[s].forEach(function(f){f()})});return e;
}
/* classifica: [{n, c, id, elo, f: forza, pe, pf: posti di oggi per Elo e per forza, ve, vf: posti a inizio stagione, e0: Elo a inizio stagione}], in ordine di Elo */
function classifica(W,LEGHE){
  var e=oggi(W,LEGHE),Q=squadre(W),b=W.elo.b,l=Object.keys(Q).filter(function(n){return b[n]}).map(function(n){return {n:n,c:Q[n].c,id:Q[n].id,elo:e[n],f:E.forza(Q[n].t),e0:b[n][0],f0:b[n][1]}});
  function posti(k,p){l.sort(function(x,y){return y[k]-x[k]||y.f-x.f||(x.n<y.n?-1:1)}).forEach(function(x,i){x[p]=i+1})}
  posti("f0","vf");posti("f","pf");posti("e0","ve");posti("elo","pe");return l;
}
/* da chiamare prima e dopo il cambio di annata */
function chiudi(W,LEGHE){
  var l=classifica(W,LEGHE),m=W.mio&&l.filter(function(x){return x.n===W.mio.n})[0],o={};
  if(m)W.elo.s.push([W.anno,m.n,m.pe,Math.round(m.elo),m.pf]);l.forEach(function(x){o[x.n]=x.elo});return o;
}
function controlla(W){
  function num(x){return typeof x==="number"&&isFinite(x)}var x=W.elo;if(x===undefined)return null;
  return x&&num(x.a)&&x.b&&typeof x.b==="object"&&Object.keys(x.b).length<4000&&Object.keys(x.b).every(function(n){var y=x.b[n];return Array.isArray(y)&&y.length===2&&y.every(num)})&&Array.isArray(x.s)&&x.s.every(function(y){return Array.isArray(y)&&y.length===5&&typeof y[1]==="string"&&y[1].length<60&&[0,2,3,4].every(function(i){return num(y[i])})})?null:"classifica mondiale non valida";
}
return {classifica:classifica,oggi:oggi,assicura:assicura,apri:apri,chiudi:chiudi,controlla:controlla};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./spareggi.js"):Spareggi);
if(typeof module!=="undefined")module.exports=Elo;
