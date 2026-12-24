/* Suoni della partita seguita: un sottofondo di stadio continuo (minuti che scorrono, soste, intervallo) con sopra cori e reazioni agli eventi.
   Spento finché l'utente non lo accende: solo allora si scaricano i file di suoni/. Quando suonare lo decide partita_vista.js; qui come. */
var Suoni=(function(){
"use strict";
var FILE={letto:["S1","S2","S3","S4"],coro:["C1","C2","C3","C4","C5","C6"],inizio:["I2"],gol:["G1","G2","G4"],rosso:["E1"],occasione:["M1","M2","M3"],applauso:["F1"],vinta:["F2"],persa:["F3"],attesa:["A1","A2","A3","A4","A5"],corto:["corto"],lungo:["lungo"]};
/* volume del sottofondo: più basso quando l'utente decide */
var LIV={via:1,gioco:1.6,pausa:1.1,intervallo:.75,fine:.9};
var X=null,uscita,letto,gelo,B={},P={},ult={},stato="",el=null,folla=1,giro=0,tCoro=0,tFine=0,occupato=0,vivi=[],guardia=0;
var mem={};
function leggi(k,d){if(k in mem)return mem[k];try{var x=localStorage.getItem(k);return x===null?d:x}catch(e){return d}}
function scrivi(k,v){mem[k]=String(v);try{localStorage.setItem(k,v)}catch(e){}}
function acceso(){return leggi("simcamp_suoni","no")==="si"}
function volume(){var v=+leggi("simcamp_volume","70");return v>=0&&v<=100?v:70}
function carica(n){
  if(P[n])return P[n];
  return P[n]=fetch("suoni/"+n+".mp3").then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){return new Promise(function(si,no){X.decodeAudioData(a,si,no)})}).then(function(b){return B[n]=b},function(){delete P[n]});
}
function avvia(){
  if(X){if(X.state==="suspended")X.resume();return true}
  var A=window.AudioContext||window.webkitAudioContext;if(!A)return false;
  try{X=new A({sampleRate:32000})}catch(e){X=new A()}
  uscita=X.createGain();uscita.gain.value=volume()/100;var c=X.createDynamicsCompressor();uscita.connect(c);c.connect(X.destination);
  letto=X.createGain();letto.gain.value=0;gelo=X.createGain();letto.connect(gelo);gelo.connect(uscita);if(X.state==="suspended")X.resume();return true;
}
function verso(p,v,s){var t=X.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,s/3)}
/* un file a caso del gruppo, mai due volte di fila lo stesso */
function scegli(k){var L=FILE[k].filter(function(n){return n!==ult[k]&&B[n]});if(!L.length)L=FILE[k].filter(function(n){return B[n]});return L.length?ult[k]=L[Math.floor(Math.random()*L.length)]:null}
/* secondi da saltare in testa al file: molte registrazioni hanno uno o due secondi di cori prima del boato o dell'«ohh». Misurati sull'attacco, così la reazione arriva insieme al testo dell'esito */
var ATTACCO={G1:1.6,G2:1.7,G4:.5,M1:1.75,M2:.15,M3:2.35,E1:.6};
/* suona un file del gruppo k: g = volume, d = ritardo in secondi. Le reazioni della folla si sostituiscono sfumando, i fischi si sommano */
function suona(k,g,d,fischio){
  var n=scegli(k);if(!n)return;
  var s=X.createBufferSource(),v=X.createGain(),t=X.currentTime+(d||0),da=ATTACCO[n]||0,V=g*(fischio?.8:folla);s.buffer=B[n];if(da){v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(V,t+.08)}else v.gain.value=V;s.connect(v);v.connect(uscita);
  if(!fischio){vivi.forEach(function(x){verso(x.v.gain,0,1.2);try{x.s.stop(X.currentTime+2)}catch(e){}});vivi=[{s:s,v:v}];occupato=t+B[n].duration-da}
  s.start(t,da);
}
/* n fischi identici e ravvicinati (chiesto dall'utente): sempre lo stesso pezzo dello stesso fischietto, che nel file dura 2 secondi. Restituisce quando finiscono */
var COLPO=.42,PAUSA=.13;
function fischi(n,g,L){L=L||COLPO; /* L = durata di un colpo */
  var b=B.lungo,t=X.currentTime+.03,i;if(b)for(i=0;i<n;i++){var s=X.createBufferSource(),v=X.createGain(),q=t+i*(L+PAUSA);s.buffer=b;s.connect(v);v.connect(uscita);
    v.gain.setValueAtTime(0,q);v.gain.linearRampToValueAtTime(g*.8,q+.015);v.gain.setValueAtTime(g*.8,q+L-.05);v.gain.linearRampToValueAtTime(0,q+L);s.start(q,.08,L+.02)}
  return n*(L+PAUSA);
}
function zitti(){vivi.forEach(function(x){verso(x.v.gain,0,.5);try{x.s.stop(X.currentTime+1)}catch(e){}});vivi=[]}
/* il sottofondo, che ha cori suoi, si abbassa per lasciar sentire la reazione e poi risale */
function largo(s){var t=X.currentTime,g=gelo.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.3,t,.08);g.setTargetAtTime(1,t+s,1)}
/* gol degli ospiti: lo stadio si ammutolisce e riprende piano */
function gela(){zitti();var t=X.currentTime,g=gelo.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.15,t,.15);g.setTargetAtTime(1,t+4.5,1.5);occupato=t+8}
/* attesa del pubblico prima di un'azione che può finire in gol o no: cresce e finisce con la battuta dell'esito, tra s secondi. Uguale per tutti gli esiti */
var tesa=null;
function attesa(s){
  if(!pronto())return;molla(.2);var n=scegli("attesa");if(!n)return;zitti();
  if(B[n].duration<s*.55){n=FILE.attesa.filter(function(k){return B[k]}).sort(function(a,b){return B[b].duration-B[a].duration})[Math.floor(Math.random()*2)]||n;ult.attesa=n} /* attesa lunga: uno dei due più lunghi */
  var D=B[n].duration,t=X.currentTime,p=t+Math.max(0,s-D),o=Math.max(0,D-s),q=X.createBufferSource(),v=X.createGain();q.buffer=B[n];q.connect(v);v.connect(uscita);
  v.gain.setValueAtTime(0,p);v.gain.linearRampToValueAtTime(.55*folla,p+.6);v.gain.linearRampToValueAtTime(1.15*folla,t+s);q.start(p,o);tesa={s:q,v:v};occupato=t+s+1;
}
function molla(f){if(tesa){verso(tesa.v.gain,0,f);try{tesa.s.stop(X.currentTime+f*2)}catch(e){}tesa=null}}
function tappeto(q){
  if(q!==giro||!stato)return;var n=scegli("letto");if(!n)return void setTimeout(function(){tappeto(q)},400);
  var s=X.createBufferSource(),v=X.createGain(),t=X.currentTime,f=3,D=B[n].duration;s.buffer=B[n];s.connect(v);v.connect(letto);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(1,t+f);v.gain.setValueAtTime(1,t+D-f);v.gain.linearRampToValueAtTime(0,t+D);s.start(t);
  setTimeout(function(){tappeto(q)},(D-f)*1000);
}
function cori(){clearTimeout(tCoro);tCoro=setTimeout(function(){if((stato==="pausa"||stato==="gioco"||stato==="via")&&X.currentTime>occupato-1)suona("coro",stato==="gioco"?.9:.65,0);if(stato)cori()},8000+Math.random()*16000)}
function livello(spinta){if(X&&stato)verso(letto.gain,LIV[stato]*folla*(1+.5*Math.min(1,(spinta||0)/70)),stato==="gioco"?.5:1.5)}
function pronto(){return acceso()&&!!X&&!!stato}
/* la partita è a video: s = via, gioco, pausa, intervallo, fine; e = elemento della pagina, posti = capienza dello stadio */
function ambiente(s,e,posti){
  if(e)el=e;if(posti)folla=Math.max(.35,Math.min(1,.35+.65*Math.log(posti/1000)/Math.log(50)));
  var prima=stato;if(!acceso()){ferma();stato="";sospeso=s;return}
  sospeso=s;if(!avvia())return;stato=s;
  if(!prima){Object.keys(FILE).forEach(function(k){FILE[k].forEach(carica)});tappeto(++giro);cori();clearInterval(guardia);guardia=setInterval(function(){if(!el||!el.isConnected||!el.offsetParent&&!el.querySelector("dialog[open]"))ferma()},400)}
  livello();clearTimeout(tFine);if(s==="fine")tFine=setTimeout(function(){if(stato==="fine")verso(letto.gain,.12*folla,8)},15000);
}
var sospeso="";
function ferma(){
  if(!X||!stato)return;molla(.5);stato="";giro++;clearTimeout(tCoro);clearTimeout(tFine);clearInterval(guardia);verso(letto.gain,0,.8);vivi.forEach(function(x){verso(x.v.gain,0,.8);try{x.s.stop(X.currentTime+1.5)}catch(e){}});vivi=[];occupato=0;
}
/* fatto della partita. casa = riguarda la squadra di casa: il pubblico è suo */
function evento(k,casa){
  if(!pronto()||k==="infortunio")return;if(k!=="giallo")molla(.35); /* infortunio: nessun suono; senza questa riga la partita si bloccava */
  if(k==="inizio"){suona("lungo",.7,0,true);suona("inizio",.9,.3)}
  else if(k==="gol"){if(casa){largo(5);suona("gol",1,0)}else gela()}
  else if(k==="rosso"){suona("corto",1,0,true);casa?suona("rosso",1,.5):suona("coro",1.2,.6)}
  else if(k==="giallo"){suona("corto",.45,0,true)}
  else if(k==="occasione"){largo(3.5);suona("occasione",casa?1.5:.6,0)}
  else if(k==="rigore"){fischi(1,1,.95);occupato=X.currentTime+6}
  else if(k==="intervallo"){suona("applauso",.9,fischi(2,.9)+.2)}
  else{suona(k==="pari"?"applauso":k,1,fischi(3,.9)+.2)}
}
function commuta(si){scrivi("simcamp_suoni",si?"si":"no");if(si){if(el&&el.isConnected&&sospeso)ambiente(sospeso)}else ferma()}
function regola(v){scrivi("simcamp_volume",v);if(X)verso(uscita.gain,v/100,.1)}
if(typeof document!=="undefined")document.addEventListener("visibilitychange",function(){if(X)document.hidden?X.suspend():stato&&X.resume()});
var AUTORI=[["Schalke, Arena","studiob",63587,0],["Stadium Sound","cuauh89",163274,3],["St. Pauli-Bochum","ralphloop",492984,0],["Aris: canto e applauso","avakas",263679,4],["Wimbledon: coro ed esultanza","Dan_AudioFile",654084,4],["Charleroi","uglyback",432978,0],["Brentford: gol e cori","paulw2k",196461,4],["Brighton","Urkki69",588617,0],["Southampton","Quistard",237676,3],["Millerntor","itmightgetloud",829454,0],["Barcellona","jordiroquer",148153,4],["Cambuur","Sandermotions",494352,0],["Olympiastadion Helsinki","YleArkisto",316716,4],["Mineirão","felix.blume",612131,0],["Fischietti","joedeshon",78508,4],["Fischietti","Pablo-F",90743,3]];
function autori(){return AUTORI.map(function(a){return '<a href="https://freesound.org/s/'+a[2]+'/" target="_blank" rel="noopener">'+a[0]+'</a> di '+a[1]+' ('+(a[3]?'<a href="https://creativecommons.org/licenses/by/'+a[3]+'.0/" target="_blank" rel="noopener">CC BY '+a[3]+'.0</a>':"CC0")+')'}).join(" · ")+". Registrazioni di Freesound, tagliate e livellate."}
return {FILE:FILE,acceso:acceso,commuta:commuta,volume:volume,regola:regola,ambiente:ambiente,livello:livello,evento:evento,attesa:attesa,ferma:ferma,autori:autori,stato:function(){return {stato:stato,pronti:Object.keys(B).length,x:X&&X.state,ult:ult}}};
})();
if(typeof module!=="undefined")module.exports=Suoni;
