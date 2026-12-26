/* Agenda della carriera: partite della squadra dell'utente settimana per settimana, andamento, serie e notizie.
   Tutto si ricava dallo stato del mondo: non salva nulla (tranne i sorteggi già visti, W.mio.sor) e non usa numeri casuali. Nessun accesso alla pagina.
   W.sett = settimane concluse: quella di gioco è W.sett + 1. In ogni settimana prima le gare di metà settimana, poi il fine settimana: x.slot = 2 x settimana, +1 nel fine settimana. */
var Agenda=(function(E,World,Coppe,Spareggi){
"use strict";
function trova(W,n){for(var id in W.leghe)for(var i=0;i<W.leghe[id].teams.length;i++)if(W.leghe[id].teams[i].n===n)return {id:id,i:i};return null}
function esito(x){var d=(x.gh-x.ga)*(x.casa?1:-1);return d>0?"v":d<0?"p":"n"}

/* partite di campionato della squadra n */
function diLega(W,n){
  var q=trova(W,n),l,o=[];if(!q)return o;l=W.leghe[q.id];
  l.cal.forEach(function(g,k){g.forEach(function(m){if(m.h!==q.i&&m.a!==q.i)return;
    var x={sett:l.sett[k],slot:World.quando(l,k),id:q.id,g:k,h:l.teams[m.h].n,a:l.teams[m.a].n,casa:m.h===q.i,fatta:k<l.played};
    if(x.fatta){x.gh=m.gh;x.ga=m.ga;x.e=esito(x)}o.push(x)})});
  return o;
}
/* partite di coppa già note, europee e nazionali: quelle giocate e quelle con l'avversaria decisa. x.eu = descrizione della gara, come in Coppe.partite */
function europee(W,n){
  var o=[],eu=W.eu,s;if(!eu)return o;
  for(s=1;s<=50;s++)Coppe.partite(W,s,n).forEach(function(m){
    var x={sett:s,slot:2*s,eu:m,g:s,h:m.h,a:m.a,casa:m.h===n,neutro:m.neutro,fatta:s<=eu.sett},r=null,q;
    if(m.t==="FC"){var R=eu.ed.fase[m.c].ris[m.g];r=R&&R[m.k]}
    else{q=Coppe.trovaB(W,m.c,m.t,m.p).g[m.k];r=m.leg===2?q.r2:q.r1;
      if(x.fatta&&m.leg!==1&&q.v){x.passa=q.v===n;if(q.s)x.s=q.s;if(q.d)x.d=q.d}}
    if(x.fatta&&!r)return;
    if(x.fatta){x.gh=r[0];x.ga=r[1];x.e=esito(x)}
    o.push(x)});
  return o;
}
/* playoff, playout e spareggi già in programma o giocati */
function spareggi(W,n){
  return Spareggi.di(W,n).map(function(y){var m=y.m,q=y.q,x={sett:m.sett,slot:m.slot,eu:m,g:m.slot,h:m.h,a:m.a,casa:m.h===n,neutro:m.neutro,fatta:!!y.r};
    if(y.r){x.gh=y.r[0];x.ga=y.r[1];x.e=esito(x);if(m.leg!==1&&q.v){x.passa=q.v===n;if(q.s)x.s=q.s;if(q.d)x.d=q.d}}return x});
}
function partite(W,n){
  return europee(W,n).concat(diLega(W,n),spareggi(W,n)).sort(function(a,b){return a.slot-b.slot||(a.eu?0:1)-(b.eu?0:1)});
}
function ultime(W,n,k){return partite(W,n).filter(function(x){return x.fatta}).slice(-k)}
function prossime(W,n,k){return partite(W,n).filter(function(x){return !x.fatta}).slice(0,k)}
/* una settimana: le gare di metà settimana e quella del fine settimana (null se non si gioca) */
function settimana(W,n,s){
  var l=partite(W,n).filter(function(x){return x.sett===s}),o={s:s,mezza:[],fine:null};
  l.forEach(function(x){if(x.slot%2)o.fine=x;else o.mezza.push(x)});return o;
}

/* classifica di una lega dopo k giornate */
function dopo(W,LEGHE,id,k){
  return World.classifica(W,LEGHE,id,k);
}
function posto(W,LEGHE,n,k){
  var q=trova(W,n),t=dopo(W,LEGHE,q.id,k===undefined?1e3:k);
  for(var p=0;p<t.length;p++)if(t[p].i===q.i)return {p:p+1,r:t[p],tab:t,id:q.id};
}
/* bilancio in campionato, diviso tra casa e fuori */
function bilancio(W,n){
  function v(){return {g:0,v:0,n:0,p:0,gf:0,gs:0,pt:0}}
  var o={casa:v(),fuori:v()};
  diLega(W,n).forEach(function(x){if(!x.fatta)return;var b=o[x.casa?"casa":"fuori"];
    b.g++;b[x.e]++;b.gf+=x.casa?x.gh:x.ga;b.gs+=x.casa?x.ga:x.gh;b.pt+=x.e==="v"?3:x.e==="n"?1:0});
  return o;
}
/* serie aperta, coppe comprese: vittorie, sconfitte, senza sconfitte, senza vittorie */
function serie(W,n){
  var l=partite(W,n).filter(function(x){return x.fatta}).map(function(x){return x.e}).reverse();
  function conta(f){var k=0;while(k<l.length&&f(l[k]))k++;return k}
  return {v:conta(function(e){return e==="v"}),p:conta(function(e){return e==="p"}),
    sp:conta(function(e){return e!=="p"}),sv:conta(function(e){return e!=="v"})};
}

/* notizie della settimana, dalla più importante. Ognuna è {k:tipo, t:testo}; i testi contengono nomi da proteggere in pagina */
function notizie(W,LEGHE,n,ob){ /* le gare ancora da sorteggiare non si nominano */
  var o=[],q=trova(W,n),l=W.leghe[q.id],G=l.cal.length,x=posto(W,LEGHE,n),u=ultime(W,n,1)[0],P=prossime(W,n,9).filter(function(x){return !nascosta(W,x)}).slice(0,3),restano=l.cal.slice(l.played).filter(function(g){return !g.length||g.some(function(m){return m.h===q.i||m.a===q.i})}).length,ora=W.sett+1;
  function metti(k,t){o.push({k:k,t:t})}
  function gior(k){return k===1?"1 giornata":k+" giornate"}
  function pti(k){return k===1?"1 punto":k+" punti"}
  var c=Coppe.cammino(W,n);
  if(u&&u.passa!==undefined&&u.sett>=W.sett)
    metti(u.passa?"su":"giu",u.eu.t==="FI"?(u.passa?"Avete vinto la "+Coppe.NOMI[u.eu.c]+"!":"Finale di "+Coppe.NOMI[u.eu.c]+" persa.")
      :(u.passa?"Turno superato in ":"Eliminati in ")+Coppe.NOMI[u.eu.c]+": "+Coppe.TURNI[u.eu.t].toLowerCase()+"."+(!u.passa&&c&&c.c==="C4"&&!c.fuori&&u.eu.t!=="FI"?" Si continua in "+Coppe.NOMI.C4+".":""));
  if(c&&c.t==="FC"&&W.eu.sett>=31&&W.eu.sett<=33)metti(c.fuori?"giu":"su",Coppe.NOMI[c.c]+": fase campionato chiusa al "+c.pos+"º posto"+(c.pos<=8?", agli ottavi senza spareggio.":c.fuori?", eliminati.":", si va agli spareggi."));
  if(c&&c.t==="GI"&&W.eu.sett>=26&&W.eu.sett<=28)metti(c.fuori?"giu":"su",Coppe.NOMI[c.c]+": girone chiuso al "+c.pos+"º posto"+(c.fuori?", eliminati.":", turno superato."));
  if(l.played){
    var t=x.tab,io=x.r,mg=3*restano;
    if(restano>0&&x.p===1&&t[1]&&io.pt-t[1].pt>mg)metti("su",(LEGHE[q.id].formula==="gironi"?"Primo posto in classifica sicuro con ":"Siete campioni con ")+gior(restano)+" di anticipo.");
    /* solo se il campionato si è giocato nell'ultima settimana conclusa */
    if(l.played>1&&l.sett[l.played-1]===W.sett){var pr=posto(W,LEGHE,n,l.played-1).p;
      if(pr!==x.p)metti(x.p<pr?"su":"giu",(x.p<pr?"Salite":"Scendete")+" dal "+pr+"º al "+x.p+"º posto.")}
    if(ob&&l.played>=5&&restano>0){var d=ob.pos;
      if(x.p<=d){var sotto=t[d]?io.pt-t[d].pt:null;metti("ob","Obiettivo ("+ob.testo+"): siete in linea"+(sotto===null?".":", con "+pti(sotto)+" sulla "+(d+1)+"ª."))}
      else metti("ob","Obiettivo ("+ob.testo+"): siete "+(io.pt===t[d-1].pt?"a pari punti con la ":"a "+pti(t[d-1].pt-io.pt)+" dalla ")+d+"ª.")}
  }
  if(P[0]&&P[0].eu&&P[0].eu.slot&&!P[0].eu.and)metti("ob",Coppe.NOMI[P[0].eu.c]+": vi aspetta "+(P[0].casa?P[0].a:P[0].h)+", "+Coppe.TURNI[P[0].eu.t].toLowerCase()+".");
  var s=serie(W,n);
  if(s.v>=3)metti("su",s.v+" vittorie di fila.");else if(s.sp>=5)metti("su",s.sp+" partite senza sconfitte.");
  if(s.p>=3)metti("giu",s.p+" sconfitte di fila.");else if(s.sv>=5)metti("giu",s.sv+" partite senza vittorie.");
  if(P[0]&&P[0].sett===ora&&P[1]&&P[1].sett===ora)metti("info","Settimana piena: due partite, a metà settimana e nel fine settimana.");
  if(P[0]&&!P[0].eu&&l.played>=6){var av=P[0].casa?P[0].a:P[0].h,pa=posto(W,LEGHE,av);
    if(Math.abs(pa.p-x.p)<=2)metti("info","Scontro diretto: "+av+" è "+pa.p+"ª, "+(pa.r.pt===x.r.pt?"a pari punti con voi.":"a "+pti(Math.abs(pa.r.pt-x.r.pt))+(pa.r.pt>x.r.pt?" sopra di voi.":" sotto di voi.")))}
  if(l.played&&restano>0&&restano<=5)metti("info",restano===1?"Ultima giornata di campionato.":"Mancano "+gior(restano)+" alla fine del campionato.");
  if(!l.played&&!u&&ob)metti("ob","La società chiede: "+ob.testo+".");
  return o;
}
/* ---- sorteggi ---- (chiesto dall'utente, 25 dicembre 2026) Gli accoppiamenti sono già decisi dal gioco: qui si dice quando mostrarli al club dell'utente. Un sorteggio per ogni coppa che comincia: l'avversaria del primo turno
   (coppa nazionale, preliminari europei), le tre del girone (altri continenti), le otto o sei della fase campionato. Si vede ANTICIPO settimane prima della prima gara, o appena si conosce; fino ad allora la pagina nasconde quelle gare.
   Evento = {k: chiave, c: coppa, t: turno, tipo: "uno" | "girone" | "fase", s: settimana della prima gara, x: le gare}. W.mio.sor = chiavi "annata|club|k" già viste */
var ANTICIPO=2;
function tipoDi(x){var m=x.eu;return Coppe.nazionali[m.c]?"uno":Coppe.continentali[m.c]?/^G\d$/.test(m.t)?"girone":"":m.t==="FC"?"fase":/^(Q\d|PO|P\d)$/.test(m.t)?"uno":/^G\d$/.test(m.t)?"girone":""}
function eventi(W){
  var M=W.mio,o={},l=[],prel=0;if(!M||W.fine)return l;
  europee(W,M.n).forEach(function(x){
    var t=tipoDi(x),m=x.eu,naz=!!Coppe.nazionali[m.c],k=naz||t==="girone"?m.c:t==="fase"?m.c+"FC":"PREL";if(!t)return;
    if(!o[k]){o[k]={k:k,c:m.c,t:m.t,p:m.p,tipo:t,s:x.sett,via:x.fatta,x:[]};l.push(o[k])}
    if(t!=="uno"||o[k].c===m.c&&o[k].t===m.t)o[k].x.push(x)});
  return l.filter(function(e){return !e.via&&(M.sor||[]).indexOf(W.anno+"|"+M.n+"|"+e.k)<0}).sort(function(a,b){return a.s-b.s});
}
function pronto(W){return eventi(W).filter(function(e){return W.sett+1>=e.s-ANTICIPO})[0]||null}
function nascosta(W,x){return !!x.eu&&!x.fatta&&!x.eu.slot&&eventi(W).some(function(e){return e.x.some(function(y){return y.sett===x.sett&&y.eu.c===x.eu.c})})}
/* il turno t della coppa c non si può ancora mostrare */
function coperto(W,c,t){return eventi(W).some(function(e){return e.c===c&&(e.tipo==="uno"?e.t===t:e.tipo==="fase"?t==="FC":/^G/.test(t))})}
function visto(W,e){var M=W.mio;M.sor=(M.sor||[]).filter(function(x){return x.indexOf(W.anno+"|")===0});M.sor.push(W.anno+"|"+M.n+"|"+e.k)}
/* le estrazioni di un evento: [{n: estratta, x: le sue gare, vaso: nome dell'urna, urna: nomi che potevano uscire, compresa n}] */
function estrazioni(W,e){
  var n=W.mio.n,ed=W.eu.ed,I=Coppe.indice(W),o=[],per={};
  e.x.forEach(function(x){var a=x.casa?x.a:x.h;if(!per[a]){per[a]={n:a,x:[]};o.push(per[a])}per[a].x.push(x)});
  if(e.tipo==="fase"){
    var F=ed.fase[e.c],q=e.c==="CO"?6:9,fuori={}; /* F.sq va per fasce */
    o.forEach(function(y){y.f=Math.floor(F.sq.indexOf(y.n)/q)});o.sort(function(a,b){return a.f-b.f||a.x[0].sett-b.x[0].sett});
    o.forEach(function(y){y.vaso="Fascia "+(y.f+1);y.urna=F.sq.slice(y.f*q,y.f*q+q).filter(function(m){return m!==n&&!fuori[m]&&(m===y.n||ed.naz[m]!==ed.naz[n])});fuori[y.n]=1});
  }else if(e.tipo==="girone"&&e.c==="C4"){
    var F4=ed.fase.C4.sq,io=F4.indexOf(n);function fa(m){return F4.indexOf(m)%4} /* le squadre di ogni girone sono in ordine di fascia */
    o.sort(function(a,b){return fa(a.n)-fa(b.n)});
    o.forEach(function(y,i){y.vaso="Fascia "+(fa(y.n)+1);y.urna=F4.filter(function(m){return m===y.n||fa(m)===fa(y.n)&&Math.floor(F4.indexOf(m)/4)!==io>>2&&ed.naz[m]!==ed.naz[n]})});
  }else if(e.tipo==="girone"){
    var sq=W.ct.ed[e.c].sq,mt=Coppe.continentali[e.c].meta,g=Math.floor(sq.indexOf(n)/4),mia=mt&&mt.indexOf(I[n].c)>=0,via={};
    o.forEach(function(y,i){y.vaso=(i+1)+"ª avversaria";y.urna=sq.filter(function(m){return m!==n&&!via[m]&&(m===y.n||I[m].c!==I[n].c&&Math.floor(sq.indexOf(m)/4)!==g&&(!mt||mt.indexOf(I[m].c)>=0===mia))});via[y.n]=1});
  }else{
    /* le avversarie possibili: chi sta nell'altra urna. Per le nazionali, chi è toccato alle squadre come la nostra (stessa serie, o entrate insieme a turno inoltrato) */
    var G=Coppe.trovaB(W,e.c,e.t,e.p).g,tutte=[],u=[];G.forEach(function(m){tutte.push(m.h,m.a)});
    if(Coppe.nazionali[e.c]){
      var E0=W.cn.ed[e.c].e,ins=E0.indexOf(n)>=0;function pari(m){return ins?E0.indexOf(m)>=0:I[m].liv===I[n].liv}
      G.forEach(function(m){if(pari(m.h))u.push(m.a);if(pari(m.a))u.push(m.h)});u=u.filter(function(m,i){return m!==n&&u.indexOf(m)===i});if(u.length<4)u=tutte.filter(function(m){return m!==n});
    }else{
      var z=tutte.slice().sort(function(a,b){return Coppe.coef(W,b)-Coppe.coef(W,a)||(a<b?-1:1)}),me=z.length/2,su=z.indexOf(n)<me;
      u=(su?z.slice(me):z.slice(0,me)).filter(function(m){return m===o[0].n||ed.naz[m]!==ed.naz[n]});if(u.indexOf(o[0].n)<0)u.push(o[0].n);
    }
    o[0].vaso=Coppe.TURNI[e.t];o[0].urna=u;
  }
  return o;
}
return {sorteggi:eventi,pronto:pronto,nascosta:nascosta,coperto:coperto,visto:visto,estrazioni:estrazioni,ANTICIPO:ANTICIPO,partite:partite,ultime:ultime,prossime:prossime,settimana:settimana,dopo:dopo,posto:posto,bilancio:bilancio,serie:serie,notizie:notizie,trova:trova};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./spareggi.js"):Spareggi);
if(typeof module!=="undefined")module.exports=Agenda;
