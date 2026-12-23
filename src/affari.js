/* Mercato della squadra dell'utente: ricerca, acquisti, cessioni, giocatori fissati, elenco dei trasferimenti. Regole in docs/MERCATO.md. Nessun accesso alla pagina.
   Prezzi chiesti, rifiuti e offerte vengono da numeri casuali con chiave (annata, finestra, giocatore): restano uguali per tutta la finestra e non si salvano.
   Stato in W.mio.mer: {des: [{id, n, sq, e: valore quando è stato fissato}], ven: [id in vendita], tra: [passaggi dell'utente], est: [passaggi dell'estate tra le altre],
   ros: 1 se a fine finestra la cassa era sotto zero}. Un passaggio = {id, n, r, v, eta, da, a, e: prezzo, f: 1 se vendita forzata, k: finestra dell'acquisto (non si rivende nella stessa)} */
var Affari=(function(World,Rosa,Mercato,Campo,Finanze){
"use strict";
var PROMESSA=21,APERTO=[[1,4],[25,28]],MIN=20,MAX=30,MINR={P:2,D:5,C:5,A:3},FISSI=60;
var NOMER={P:"portieri",D:"difensori",C:"centrocampisti",A:"attaccanti"};
function lim(x,a,b){return x<a?a:x>b?b:x}
function stato(W){var M=W.mio;return M.mer||(M.mer={des:[],ven:[],tra:[],est:[]})}
/* 0 = estate, 1 = metà anno, -1 = chiuso */
function finestra(W){var s=W.sett+1;if(W.fine)return -1;for(var i=0;i<2;i++)if(s>=APERTO[i][0]&&s<=APERTO[i][1])return i;return -1}
function chiave(W){return W.sett<4?0:1} /* fuori finestra i prezzi sono quelli della più vicina già vista o in arrivo */
function caso(W,che,id){return World.gen(W,che,chiave(W),id)}
/* squadre per nome: {t, id: lega, b: livello dell'undici, amp, R, g: gerarchia nel ruolo {id giocatore: posto}} */
function club(W,n,id,t){
  var R=W.rose[n],b=Mercato.livello(t,R),o={n:n,t:t,id:id,b:b,amp:Rosa.AMPV(b),R:R,ger:{},top:null},c={},M=Rosa.MODULI[R.modulo];
  R.g.slice().sort(function(x,y){return y.v-x.v}).forEach(function(g){c[g.r]=(c[g.r]||0)+1;o.ger[g.id]=c[g.r];if(!o.top)o.top=g.id});
  o.tit=function(g){return o.ger[g.id]<=M[g.r]};return o;
}
function mondo(W){var C={};for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){if(W.rose[t.n])C[t.n]=club(W,t.n,id,t)});return C}
function trova(W,id){for(var n in W.rose){var g=W.rose[n].g.filter(function(x){return x.id===id})[0];if(g)return {g:g,sq:n}}return null}
/* gli anziani guardano meno in alto */
function pretesa(g,amp,max){var e=g.r==="P"?g.eta-3:g.eta;return g.v-4*lim(e-30,0,max||9)*amp/6}
/* il giocatore più forte che accetta la squadra dell'utente */
function tetto(c){return c.b+c.amp*(1.6+.35*(c.t.sor||0))}
/* prezzo chiesto e rifiuti per il giocatore g del club c; mio = club dell'utente */
function richiesta(W,g,c,mio){
  var r=caso(W,"prezzo",g.id),a=r(),b=r(),tit=c.tit(g),riv=c.id===mio.id&&Math.abs(c.b-mio.b)<6,k=(tit?1.22:.92)+.25*(a-.5)+(g.id===c.top?.15:0)+(c.id===mio.id?.05:0)-(g.eta>31?.1:0);
  k=lim(k,g.eta<=PROMESSA?1.05:.8,1.6); /* nessuno svende un ragazzo: comprare riserve giovani a sconto e rivenderle rendeva troppo */
  var no=pretesa(g,mio.amp,1)>tetto(mio)?"Non accetta un club del tuo livello":"";
  if(!no){var q=g.id===c.top?.6:!tit?0:riv?.5:c.R.g.filter(function(x){return x.r===g.r&&x!==g&&x.v>=g.v-2*c.amp}).length?.21:.6;
    if(b<q)no=g.id===c.top?"Il club non lo vende: è il suo uomo simbolo":riv?"Il club non vende a una rivale":"Il club non lo vende";}
  return {e:Mercato.tondo(Mercato.valore(g)*k),no:no,tit:tit};
}
/* perché l'utente non può comprare adesso, "" se può */
function blocco(W,x){
  var F=W.mio.fin,R=W.rose[W.mio.n];
  return x.no?x.no:finestra(W)<0?"Mercato chiuso: si compra nelle settimane 1-4 e 25-28":W.live?"C'è una partita in corso":R.g.length>=MAX?"La rosa è al completo ("+MAX+")":F.cassa<x.e?"Cassa insufficiente":"";
}
/* f = {r: ruolo, e0, e1: età, v: valore minimo, p: prezzo massimo, l: lega o paese, t: testo, si: solo chi è disponibile}, ord = "v" | "e" | "eta" */
function cerca(W,f,ord){
  var C=mondo(W),mio=C[W.mio.n],o=[],t=(f.t||"").toLowerCase().trim();
  for(var n in C){var c=C[n];if(c===mio||f.l&&c.id.indexOf(f.l)!==0)continue;var nome=t&&n.toLowerCase().indexOf(t)>=0;
    c.R.g.forEach(function(g){
      if(f.r&&g.r!==f.r&&g.r2!==f.r||f.e0&&g.eta<f.e0||f.e1&&g.eta>f.e1||f.v&&g.v<f.v||t&&!nome&&g.n.toLowerCase().indexOf(t)<0)return;
      var x=richiesta(W,g,c,mio);if(f.p&&x.e>f.p||f.si&&x.no)return;o.push({id:g.id,g:g,sq:n,lega:c.id,e:x.e,no:x.no,tit:x.tit})})}
  return o.sort(function(a,b){return ord==="e"?a.e-b.e||b.g.v-a.g.v:ord==="eta"?a.g.eta-b.g.eta||b.g.v-a.g.v:b.g.v-a.g.v||a.e-b.e});
}
function di(W,id){var x=trova(W,id);if(!x)return null;x.id=id;var q=null;for(var l in W.leghe)W.leghe[l].teams.forEach(function(t){if(t.n===x.sq)q={id:l,t:t};});x.lega=q.id;x.mio=x.sq===W.mio.n;
  if(!x.mio){var m=null,ml;for(l in W.leghe)W.leghe[l].teams.forEach(function(t){if(t.n===W.mio.n){m=t;ml=l}});var y=richiesta(W,x.g,club(W,x.sq,q.id,q.t),club(W,W.mio.n,ml,m));x.e=y.e;x.no=y.no;x.tit=y.tit;x.perche=blocco(W,x)}return x}

/* ---- giocatori fissati ---- */
function fissato(W,id){return stato(W).des.some(function(x){return x.id===id})}
function fissa(W,id){
  var S=stato(W);if(fissato(W,id)){S.des=S.des.filter(function(x){return x.id!==id});return true}
  var x=trova(W,id);if(!x||S.des.length>=FISSI)return false;S.des.push({id:id,n:x.g.n,sq:x.sq,e:Mercato.valore(x.g)});return true;
}
/* ---- acquisti e cessioni ---- */
function voce(g,da,a,e){return {id:g.id,n:g.n,r:g.r,v:g.v,eta:g.eta,da:da,a:a,e:e}}
function compra(W,id){
  var x=di(W,id);if(!x||x.mio||x.perche)return false;var S=stato(W);
  var v=voce(x.g,x.sq,W.mio.n,x.e);v.k=quale(W);S.tra.unshift(v);S.tra.length=Math.min(60,S.tra.length);Campo.passa(W,id,x.sq,W.mio.n);Finanze.muovi(W.mio.fin,"acq",-x.e);return true;
}
/* perché g non può lasciare la squadra dell'utente, "" se può */
function quale(W){return 2*W.anno+chiave(W)}
function resta(W,g){if(stato(W).tra.some(function(x){return x.id===g.id&&x.k===quale(W)&&x.a===W.mio.n}))return "Appena acquistato: si può vendere dalla prossima finestra";var R=W.rose[W.mio.n],n=R.g.filter(function(x){return x.r===g.r}).length;return R.g.length<=MIN?"In rosa servono almeno "+MIN+" giocatori":n<=MINR[g.r]?"Servono almeno "+MINR[g.r]+" "+NOMER[g.r]:""}
/* chi comprerebbe g: club per cui sarebbe un titolare o quasi, i più vicini al suo livello. Restituisce i nomi dal più adatto */
function interessati(W,C,g,r){
  var o=[];for(var n in C){var c=C[n];if(n===W.mio.n||c.R.b===1)continue;var d=(pretesa(g,c.amp)-c.b)/c.amp;if(d>1.45||d<-1.3)continue;
    o.push({n:n,s:Math.abs(d)+(c.id.slice(0,3)===C[W.mio.n].id.slice(0,3)?0:.5)+.9*r()})}
  return o.sort(function(a,b){return a.s-b.s}).map(function(x){return x.n});
}
function offertePer(W,C,g){
  var ven=stato(W).ven.indexOf(g.id)>=0,r=caso(W,"offerta",g.id),u=r(),n=ven?u<.12?0:u<.45?1:u<.8?2:3:u<.07?1:0;if(!n)return [];
  var G=W.leghe[C[W.mio.n].id].played,poco=W.sett>20&&(!g.s||g.s[0]<G/3)?.15:0;
  return interessati(W,C,g,r).slice(0,n).map(function(k){return {id:g.id,a:k,lega:C[k].id,e:Mercato.tondo(Mercato.valore(g)*lim((ven?.72:.85)+.33*r()-poco,.7,1.1))}}).sort(function(a,b){return b.e-a.e});
}
/* offerte arrivate per i giocatori dell'utente: {id giocatore: [{a, e}]} */
function offerte(W){if(finestra(W)<0)return {};var C=mondo(W),o={};W.rose[W.mio.n].g.forEach(function(g){var l=offertePer(W,C,g);if(l.length)o[g.id]=l});return o}
function vendita(W,id){var S=stato(W),i=S.ven.indexOf(id);if(i>=0)S.ven.splice(i,1);else S.ven.push(id)}
function via(W,g,a,e,forzata){
  var S=stato(W),v=voce(g,W.mio.n,a,e);if(forzata)v.f=1;S.tra.unshift(v);S.tra.length=Math.min(60,S.tra.length);S.ven=S.ven.filter(function(x){return x!==g.id});
  Campo.passa(W,g.id,W.mio.n,a);Finanze.muovi(W.mio.fin,"ces",e);
}
function vendi(W,id,a){
  var x=trova(W,id);if(!x||x.sq!==W.mio.n||W.live||resta(W,x.g))return false;var o=(offerte(W)[id]||[]).filter(function(y){return y.a===a})[0];if(!o)return false;via(W,x.g,a,o.e);return true;
}
/* dopo ogni settimana: a fine finestra, se la cassa è sotto zero come alla fine di quella prima, la società vende un giocatore a 0,8 volte il valore */
function settimana(W){
  if(!W.mio||!W.mio.fin||W.sett!==APERTO[0][1]&&W.sett!==APERTO[1][1])return;var S=stato(W),F=W.mio.fin;
  if(F.cassa>=0){delete S.ros;return}if(!S.ros){S.ros=1;return}
  var C=mondo(W),r=caso(W,"forzata",""),l=W.rose[W.mio.n].g.filter(function(g){return !resta(W,g)}).map(function(g){return {g:g,e:Mercato.tondo(.8*Mercato.valore(g))}}).sort(function(a,b){return a.e-b.e});
  var x=l.filter(function(y){return y.e>=-F.cassa})[0]||l[l.length-1];if(!x)return;var a=interessati(W,C,x.g,r)[0];if(!a)return;via(W,x.g,a,x.e,true);if(F.cassa>=0)delete S.ros;
}
/* annata nuova: mosse = passaggi tra le altre squadre (Campo.annata). Restano i più cari, quelli dei giocatori fissati e quelli della lega dell'utente */
function annata(W,mosse){
  var S=stato(W),L={},io=W.mio.n;for(var id in W.leghe)if(W.leghe[id].teams.some(function(t){return t.n===io}))W.leghe[id].teams.forEach(function(t){L[t.n]=1});
  var l=(mosse||[]).map(function(m){return voce(m.g,m.da,m.a,Mercato.valore(m.g))}).sort(function(a,b){return b.e-a.e});
  S.est=l.filter(function(x,i){return i<40||L[x.da]||L[x.a]||fissato(W,x.id)}).slice(0,160);S.ven=[];
}
function controlla(W){
  var S=W.mio&&W.mio.mer;if(!S)return null;
  function id(x){return typeof x==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(x)}function num(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x<1e12}function str(x){return typeof x==="string"&&x.length<=60&&!/[<>"`]/.test(x)}
  function pass(l,n){return Array.isArray(l)&&l.length<=n&&l.every(function(x){return x&&id(x.id)&&str(x.n)&&/^[PDCA]$/.test(x.r)&&num(x.v)&&num(x.eta)&&str(x.da)&&str(x.a)&&num(x.e)&&(x.k===undefined||num(x.k))})}
  return Array.isArray(S.des)&&S.des.length<=FISSI&&S.des.every(function(x){return x&&id(x.id)&&str(x.n)&&str(x.sq)&&num(x.e)})&&Array.isArray(S.ven)&&S.ven.length<=60&&S.ven.every(id)&&pass(S.tra,60)&&pass(S.est,160)?null:"mercato non valido";
}
return {MIN:MIN,MAX:MAX,stato:stato,finestra:finestra,cerca:cerca,di:di,fissa:fissa,fissato:fissato,compra:compra,resta:resta,offerte:offerte,vendita:vendita,vendi:vendi,settimana:settimana,annata:annata,controlla:controlla};
})(typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./rosa.js"):Rosa,typeof module!=="undefined"?require("./mercato.js"):Mercato,typeof module!=="undefined"?require("./campo.js"):Campo,typeof module!=="undefined"?require("./finanze.js"):Finanze);
if(typeof module!=="undefined")module.exports=Affari;
