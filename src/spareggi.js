/* Playoff, playout e spareggi tra le serie, giocati davvero nelle ultime quattro settimane: due date a settimana, infrasettimanale e fine settimana.
   Le regole di ogni paese stanno in world.js (chiudiPaese), che dopo ogni data si ripassa da capo: le gare già giocate danno il risultato, quelle che ora hanno le due squadre entrano in programma.
   Stato in W.sp = {f: date già passate, g: [{id: lega, i: ordine, nome, h, a, due, neutro, dir, pz, t: data d'inizio, r1, r2, s, d, v}]}.
   h e a come nella prima gara; pz = a parità passa la meglio piazzata, che gioca in casa l'ultima gara. k = 2 x settimana (metà settimana) o 2 x settimana + 1.
   Le gare hanno la forma di quelle di coppa, con il codice "S" + lega. */
var Spareggi=(function(){
"use strict";
var INIZIO=47,DATE=8,LG={};
var NOMI=["Turno preliminare","Primo turno","Ottavo di finale","Quarto di finale","Semifinale","Finale","Finale scudetto","Playoff","Playout","Spareggio promozione","Spareggio tra le serie","Playoff Conference League","Finale playoff Conference League","Finale regionale","Finale tra le seconde"];
function data(k){return k-2*INIZIO}
function slot(t){return 2*INIZIO+t}
/* nomi, gol e fattore campo di ogni lega: servono alle coppe e alla pagina */
function nomina(LEGHE,NOMI){for(var id in LEGHE){LG["S"+id]={mu:LEGHE[id].mu,campo:LEGHE[id].homeRatio};NOMI["S"+id]="Spareggi "+LEGHE[id].name.split(" · ")[0]}}
/* gare della data k nella forma di quelle di coppa: m.k = posizione tra quelle dello stesso paese */
function partite(W,k,n){
  var o=[],c={},t=data(k);if(!W.sp)return o;
  W.sp.g.forEach(function(m){var l=t-m.t;if(l<0||l>(m.due?1:0))return;var p=m.id.slice(0,3),j=c[p]=(c[p]===undefined?-1:c[p])+1;
    if(n&&m.h!==n&&m.a!==n)return;
    var x={c:"S"+m.id,t:m.nome,p:String(k),k:j,h:l?m.a:m.h,a:l?m.h:m.a,leg:m.due?l+1:0,neutro:!!m.neutro,and:l&&m.r1?[m.r1[1],m.r1[0]]:null,sett:k>>1,slot:k,sp:m.i};
    if(x.leg!==1&&m.dir)x.dir=true;if(x.leg!==1&&m.pz)x.pz=true;o.push(x)});
  return o;
}
function trova(W,m){var id=m.c.slice(1);return W.sp.g.filter(function(x){return x.id===id&&x.i===m.sp})[0]}
function stessoTurno(W,m){return partite(W,m.slot).filter(function(x){return x.c.slice(0,4)===m.c.slice(0,4)})}
function prossima(W,n){
  if(W.sp)for(var t=W.sp.f;t<DATE;t++){var x=partite(W,slot(t),n).filter(function(m){return m.leg!==2||m.and})[0];if(x)return x}
  return null;
}
/* tutte le gare di una squadra, giocate e da giocare: [{m, r: risultato o null, q: la sfida}] */
function di(W,n){
  var o=[];if(W.sp)for(var t=0;t<DATE;t++)partite(W,slot(t),n).forEach(function(m){var q=trova(W,m);o.push({m:m,q:q,r:t<W.sp.f?(m.leg===2?q.r2:q.r1)||null:null})});
  return o;
}
function inCorso(W,k){return !!W.sp&&W.sp.f===data(k)}
function controlla(W,I){
  var S=W.sp;if(S===undefined)return null;
  function int(x){return typeof x==="number"&&x>=0&&x===Math.floor(x)}function ris(x){return Array.isArray(x)&&x.length===2&&x.every(int)}
  var d=2*(W.sett-INIZIO+1);
  return S&&int(S.f)&&(S.f===d||S.f===d+1)&&S.f<=DATE&&Array.isArray(S.g)&&S.g.length<200&&S.g.every(function(m){var u=m.t+(m.due?1:0);
    return !!LG["S"+m.id]&&int(m.i)&&int(m.t)&&NOMI.indexOf(m.nome)>=0&&[m.h,m.a].every(function(n){return typeof n==="string"&&Object.prototype.hasOwnProperty.call(I,n)})&&m.h!==m.a
      &&(m.t<S.f?ris(m.r1):!m.r1)&&(!m.due||(u<S.f?ris(m.r2):!m.r2))&&(u<S.f?m.v===m.h||m.v===m.a:!m.v)&&(!m.s||ris(m.s))&&(!m.d||ris(m.d))})?null:"spareggi non validi";
}
return {INIZIO:INIZIO,DATE:DATE,LG:LG,NOMI:NOMI,data:data,slot:slot,nomina:nomina,partite:partite,trova:trova,stessoTurno:stessoTurno,prossima:prossima,di:di,inCorso:inCorso,controlla:controlla};
})();
if(typeof module!=="undefined")module.exports=Spareggi;
