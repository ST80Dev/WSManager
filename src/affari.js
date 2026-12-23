/* Mercato della squadra dell'utente: ricerca, acquisti, cessioni, giocatori fissati, elenco dei trasferimenti. Regole in docs/MERCATO.md. Nessun accesso alla pagina.
   Prezzi chiesti, rifiuti e offerte vengono da numeri casuali con chiave (annata, finestra, giocatore): restano uguali per tutta la finestra e non si salvano.
   Stato in W.mio.mer: {des: [{id, n, sq, e: valore quando è stato fissato}], ven: [id in vendita], tra: [passaggi dell'utente], est: [passaggi dell'estate tra le altre],
   ros: 1 se a fine finestra la cassa era sotto zero}. Un passaggio = {id, n, r, v, eta, da, a, e: prezzo, f: 1 se vendita forzata, c: 1 se aveva chiesto la cessione, k: finestra (chi arriva non si rivende nella stessa)} */
var Affari=(function(World,Rosa,Mercato,Campo,Finanze){
"use strict";
var PROMESSA=21,APERTO=[[1,4],[25,28]],MIN=20,MAX=30,MINR={P:2,D:5,C:5,A:3},FISSI=60;
function lim(x,a,b){return x<a?a:x>b?b:x}
function stato(W){var M=W.mio;var S=M.mer||(M.mer={des:[],ven:[],tra:[],est:[]});if(!S.vo||S.n!==M.n){S.vo={};S.via=[];S.n=M.n}return S}
/* 0 = estate, 1 = metà anno, -1 = chiuso */
function finestra(W){var s=W.sett+1;if(W.fine)return -1;for(var i=0;i<2;i++)if(s>=APERTO[i][0]&&s<=APERTO[i][1])return i;return -1}
function chiave(W){return W.sett<4?0:1} /* fuori finestra i prezzi sono quelli della più vicina già vista o in arrivo */
function caso(W,che,id){return World.gen(W,che,chiave(W),id)}
/* la finestra ha 8 passi, due per settimana: 0-7. S.h = {a: annata, s: settimana} se si è già alla seconda metà della settimana */
function meta(W){var h=stato(W).h;return h&&h.a===W.anno&&h.s===W.sett?1:0}
function passo(W){var i=finestra(W);return i<0?-1:2*(W.sett+1-APERTO[i][0])+meta(W)}
function avanza(W){if(finestra(W)<0||meta(W))return false;stato(W).h={a:W.anno,s:W.sett};return true}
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
/* quante volte il valore si paga g, venduto dal club v al club c: lo stesso metro quando l'utente compra e quando vende, centrato su 1 (deciso dall'utente). u = caso tra 0 e 1.
   Più caro il titolare, l'uomo simbolo, chi va in un club dello stesso campionato e chi è più forte dell'undici che lo compra; meno la riserva e chi ha passato i 31 anni. Nessuno svende un ragazzo */
function metro(g,v,c,u){
  var k=1+(v.tit(g)?.05:-.05)+(g.id===v.top?.1:0)+(v.id===c.id?.03:0)+.06*lim((g.v-c.b)/c.amp,0,2)-(g.eta>31?.1:0)+.2*(u-.5);
  return lim(k,g.eta<=PROMESSA?1.05:.8,1.35);
}
/* fino a 10 acquisti e 10 cessioni nella stessa finestra non cambia nulla: dopo una promozione, una retrocessione o una crisi rifare la rosa è normale (deciso dall'utente). Dall'undicesima operazione, 2% a sfavore ciascuna, al massimo 10%.
   Non conta chi aveva chiesto la cessione (x.c). che = "a" acquisti, "da" cessioni */
function troppi(W,che){return Math.min(.1,.02*Math.max(0,stato(W).tra.filter(function(x){return x[che]===W.mio.n&&x.k===quale(W)&&!x.c}).length-10))}
/* prezzo chiesto e rifiuti per il giocatore g del club c; mio = club dell'utente */
function richiesta(W,g,c,mio){
  var r=caso(W,"prezzo",g.id),a=r(),b=World.gen(W,"rifiuto",chiave(W),passo(W)>3?1:0,g.id)(),tit=c.tit(g),riv=c.id===mio.id&&Math.abs(c.b-mio.b)<6,k=metro(g,c,mio,a)+troppi(W,"a");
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
/* perché g non può lasciare la squadra dell'utente, "" se può. La rosa non è mai troppo corta per vendere: se serve arriva un giovane del vivaio, altrimenti chi è in debito resterebbe bloccato */
function quale(W){return 2*W.anno+chiave(W)}
function resta(W,g){if(stato(W).tra.some(function(x){return x.id===g.id&&x.k===quale(W)&&x.a===W.mio.n}))return "Appena acquistato: si può vendere dalla prossima finestra";return "";}
/* chi comprerebbe g: club per cui sarebbe un titolare o quasi, i più vicini al suo livello. Restituisce i nomi dal più adatto */
function interessati(W,C,g,r){
  var o=[];for(var n in C){var c=C[n];if(n===W.mio.n||c.R.b===1)continue;var d=(pretesa(g,c.amp)-c.b)/c.amp;if(d>1.45||d<-1.3)continue;
    o.push({n:n,s:Math.abs(d)+(c.id.slice(0,3)===C[W.mio.n].id.slice(0,3)?0:.5)+.9*r()})}
  return o.sort(function(a,b){return a.s-b.s}).map(function(x){return x.n});
}
/* offerte arrivate al passo t: chi è in vendita ne riceve da 0 a 2 per passo, gli altri di rado. Sono sempre gli stessi club, che possono tornare con una cifra diversa */
function offertePer(W,C,g,club_,t){
  var S=stato(W),chiede_=S.via.indexOf(g.id)>=0,ven=chiede_||S.ven.indexOf(g.id)>=0,r=World.gen(W,"offerta",chiave(W),g.id,t),u=r(),n=ven?u<.4?0:u<.85?1:2:u<.018?1:0,o=[];if(!n)return o;
  var l=club_(),io=C[W.mio.n],giu=troppi(W,"da")+(chiede_?.07:0); /* chi vuole andare via vale un po' meno */
  for(var i=0;i<n&&l.length;i++){var c=l.splice(Math.floor(Math.min(6,l.length)*r()),1)[0];
    o.push({id:g.id,a:c,lega:C[c].id,t:t,e:Mercato.tondo(Mercato.valore(g)*(metro(g,io,C[c],r())-giu))})}
  return o;
}
/* offerte valide adesso per i giocatori dell'utente: {id giocatore: [{a, e, t}]}. Un'offerta vale per il passo in cui arriva e per il successivo */
function offerte(W){
  if(finestra(W)<0)return {};var C=mondo(W),o={},p=passo(W);
  W.rose[W.mio.n].g.forEach(function(g){var tutti=null,l=[];function k(){return (tutti=tutti||interessati(W,C,g,caso(W,"interesse",g.id))).slice()}
    [p,p-1].forEach(function(t){if(t>=0)offertePer(W,C,g,k,t).forEach(function(x){if(!l.some(function(y){return y.a===x.a}))l.push(x)})});
    if(l.length)o[g.id]=l.sort(function(a,b){return b.e-a.e})});return o;
}
function vendita(W,id){var S=stato(W),i=S.ven.indexOf(id);if(i>=0)S.ven.splice(i,1);else S.ven.push(id)}
function via(W,g,a,e,forzata){
  var S=stato(W),v=voce(g,W.mio.n,a,e);v.k=quale(W);if(forzata)v.f=1;if(chiede(W,g.id))v.c=1;S.tra.unshift(v);S.tra.length=Math.min(60,S.tra.length);S.ven=S.ven.filter(function(x){return x!==g.id});S.via=S.via.filter(function(x){return x!==g.id});delete S.vo[g.id];
  var R=W.rose[W.mio.n],corta=R.g.length<=MIN||R.g.filter(function(x){return x.r===g.r}).length<=MINR[g.r];
  Campo.passa(W,g.id,W.mio.n,a,corta);Finanze.muovi(W.mio.fin,"ces",e);
}
function vendi(W,id,a){
  var x=trova(W,id);if(!x||x.sq!==W.mio.n||W.live||resta(W,x.g))return false;var o=(offerte(W)[id]||[]).filter(function(y){return y.a===a})[0];if(!o)return false;via(W,x.g,a,o.e);return true;
}
/* ---- voglia di restare ---- da 0 a 100, solo per i giocatori dell'utente (S.vo); sotto CHIEDE il giocatore chiede la cessione (S.via) finché non risale sopra RESTA */
var CHIEDE=30,RESTA=42,NORMALE=70;
function voglia(W,g){var x=stato(W).vo[g.id];return x===undefined?NORMALE:x}
function chiede(W,id){return stato(W).via.indexOf(id)>=0}
function cambiaVoglia(W,g,d){
  var S=stato(W),x;if(d<0)d*=1.4-g.a[7]/25; /* chi ha carattere resiste di più */
  x=Math.round(10*lim(voglia(W,g)+d,0,100))/10;S.vo[g.id]=x;var i=S.via.indexOf(g.id);
  if(x<CHIEDE&&i<0)S.via.push(g.id);else if(x>RESTA&&i>=0)S.via.splice(i,1);
}
function mioClub(W){for(var id in W.leghe){var t=W.leghe[id].teams.filter(function(x){return x.n===W.mio.n})[0];if(t)return club(W,W.mio.n,id,t)}}
/* ogni 4 settimane: contano presenze, livello della squadra e morale */
function umori(W){
  var c=mioClub(W),G=c&&W.leghe[c.id].played;if(!c||G<4)return;
  c.R.g.forEach(function(g){
    var q=(g.s?g.s[0]:0)/G,x=(g.v-c.b)/c.amp,d=.08*(NORMALE-12*Math.max(0,x-1.4)-voglia(W,g))+(g.m-50)/15;
    if(!g.i){if(c.tit(g))d+=q<.35?-9:q<.55?-4:q>.7?3:0;else if(g.eta>22)d+=q<.25?-3:0;else d+=q<.1?-2:q>.3?2:0}
    cambiaVoglia(W,g,d);if(chiede(W,g.id))g.m=Math.min(g.m,40)});
}
/* a fine stagione. sotto = lega in cui si scende, "" se non si scende. Con la retrocessione chiedono la cessione i più forti sopra il livello della nuova serie: 5-7 in tutto, contando chi voleva già andarsene, e comunque almeno due */
function bilancioVoglia(W,fine,sotto){
  var c=mioClub(W),b=0,T=fine.scende&&W.leghe[sotto]?W.leghe[sotto].teams:null,via_={};if(!c)return;
  if(T){T.forEach(function(t){b+=Mercato.medio(t)/T.length});c.R.g.filter(function(g){return g.v>b&&!chiede(W,g.id)}).sort(function(x,y){return y.v-x.v}).slice(0,Math.max(2,5+Math.floor(3*World.gen(W,"retrocessi")())-stato(W).via.length)).forEach(function(g){via_[g.id]=1})}
  c.R.g.forEach(function(g){if(via_[g.id])cambiaVoglia(W,g,-100);else cambiaVoglia(W,g,(fine.ok?4:-6)+(fine.sale?12:0)-(fine.scende?5:0));if(via_[g.id])stato(W).vo[g.id]=20});
}
/* dopo ogni settimana: a fine finestra, se la cassa è sotto zero come alla fine di quella prima, la società vende un giocatore a 0,8 volte il valore */
function settimana(W){
  if(W.mio&&W.rose&&W.sett%4===0&&!W.fine)umori(W);
  if(!W.mio||!W.mio.fin||W.sett!==APERTO[0][1]&&W.sett!==APERTO[1][1])return;var S=stato(W),F=W.mio.fin;
  if(F.cassa>=0){delete S.ros;return}if(!S.ros){S.ros=1;return}
  var C=mondo(W),r=caso(W,"forzata",""),l=W.rose[W.mio.n].g.filter(function(g){return !resta(W,g)}).map(function(g){return {g:g,e:Mercato.tondo(.8*Mercato.valore(g))}}).sort(function(a,b){return a.e-b.e});
  var x=l.filter(function(y){return y.e>=-F.cassa})[0]||l[l.length-1];if(!x)return;var a=interessati(W,C,x.g,r)[0];if(!a)return;via(W,x.g,a,x.e,true);if(F.cassa>=0)delete S.ros;
}
/* annata nuova: mosse = passaggi tra le altre squadre (Campo.annata). Restano i più cari, quelli dei giocatori fissati e quelli della lega dell'utente */
function annata(W,mosse){
  var S=stato(W),L={},io=W.mio.n;for(var id in W.leghe)if(W.leghe[id].teams.some(function(t){return t.n===io}))W.leghe[id].teams.forEach(function(t){L[t.n]=1});
  var l=(mosse||[]).map(function(m){return voce(m.g,m.da,m.a,Mercato.valore(m.g))}).sort(function(a,b){return b.e-a.e});
  S.est=l.filter(function(x,i){return i<40||L[x.da]||L[x.a]||fissato(W,x.id)}).slice(0,160);S.ven=[];delete S.h;
  var qui={};W.rose[io].g.forEach(function(g){qui[g.id]=1});for(id in S.vo)if(!qui[id])delete S.vo[id];S.via=S.via.filter(function(x){return qui[x]});
}
function controlla(W){
  var S=W.mio&&W.mio.mer;if(!S)return null;
  function id(x){return typeof x==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(x)}function num(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x<1e12}function str(x){return typeof x==="string"&&x.length<=60&&!/[<>"`]/.test(x)}
  function pass(l,n){return Array.isArray(l)&&l.length<=n&&l.every(function(x){return x&&id(x.id)&&str(x.n)&&/^[PDCA]$/.test(x.r)&&num(x.v)&&num(x.eta)&&str(x.da)&&str(x.a)&&num(x.e)&&(x.k===undefined||num(x.k))&&(x.c===undefined||x.c===1)})}
  return Array.isArray(S.des)&&S.des.length<=FISSI&&S.des.every(function(x){return x&&id(x.id)&&str(x.n)&&str(x.sq)&&num(x.e)})&&Array.isArray(S.ven)&&S.ven.length<=60&&S.ven.every(id)&&(S.vo===undefined||!!S.vo&&Object.keys(S.vo).every(function(k){return id(k)&&num(S.vo[k])&&S.vo[k]<=100})&&Array.isArray(S.via)&&S.via.length<=60&&S.via.every(id)&&(S.n===undefined||str(S.n)))&&(S.h===undefined||num(S.h.a)&&num(S.h.s))&&pass(S.tra,60)&&pass(S.est,160)?null:"mercato non valido";
}
return {passo:passo,avanza:avanza,voglia:voglia,chiede:chiede,bilancioVoglia:bilancioVoglia,MIN:MIN,MAX:MAX,stato:stato,finestra:finestra,cerca:cerca,di:di,fissa:fissa,fissato:fissato,compra:compra,resta:resta,offerte:offerte,vendita:vendita,vendi:vendi,settimana:settimana,annata:annata,controlla:controlla};
})(typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./rosa.js"):Rosa,typeof module!=="undefined"?require("./mercato.js"):Mercato,typeof module!=="undefined"?require("./campo.js"):Campo,typeof module!=="undefined"?require("./finanze.js"):Finanze);
if(typeof module!=="undefined")module.exports=Affari;
