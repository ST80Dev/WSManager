/* Suoni della partita seguita: un sottofondo di stadio continuo (minuti che scorrono, soste, intervallo) con sopra cori e reazioni agli eventi.
   Spento finché l'utente non lo accende: solo allora si scaricano i file di suoni/. Quando suonare lo decide partita_vista.js; qui come. */
var Suoni=(function(){
"use strict";
var FILE={letto:["S2","S3","S5","S6","S7"],coro:["C1","C2","C4","C5","C6","C7","C8","C9","C10"],inizio:["I2"],gol:["G1","G2","G4"],golo:["T1","T2","T3"],rosso:["E1","P1","P2"],occasione:["M1","M3","M8"],protesta:["P1","P2"],spinta:["N1","N2"],sollievo:["F1","F5","F6","N2"],applauso:["F1","F5","F6"],vinta:["F2","F4"],persa:["F3"],attesa:["A1","A2","A3","A4"],corto:["corto"],lungo:["lungo"]};
/* fondi e cori sono i file più pesanti: a ogni partita se ne scaricano solo alcuni, a caso, così le partite sono anche diverse tra loro */
var QUANTI={letto:3,coro:6};
/* volume del sottofondo: basso, perché le reazioni devono stare 8-10 dB sopra (chiesto dall'utente). In più respira: vedi livello */
var LIV={via:.85,gioco:.95,pausa:.7,intervallo:.5,fine:.8};
/* le registrazioni di fondo hanno livelli diversi: qui si pareggiano */
var PARI={S2:1.25,S3:1.2,S5:1.05,S6:.87,S7:1.45};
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
  uscita=X.createGain();uscita.gain.value=volume()/100;var c=X.createDynamicsCompressor();
  /* solo un limite per i gol: con i valori di fabbrica (soglia -24, 12 a 1) schiacciava le reazioni al livello del fondo */
  c.threshold.value=-10;c.knee.value=6;c.ratio.value=12;c.attack.value=.003;c.release.value=.2;uscita.connect(c);c.connect(X.destination);
  letto=X.createGain();letto.gain.value=0;gelo=X.createGain();
  /* il fondo è filtrato: meno acuti, sembra più lontano e lascia davanti cori e reazioni */
  var q=X.createBiquadFilter();q.type="lowpass";q.frequency.value=1500;q.Q.value=.5;letto.connect(gelo);gelo.connect(q);q.connect(uscita);if(X.state==="suspended")X.resume();return true;
}
function verso(p,v,s){var t=X.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,s/3)}
/* un file a caso del gruppo, mai due volte di fila lo stesso */
function scegli(k,va){va=va||function(n){return B[n]};var L=FILE[k].filter(function(n){return n!==ult[k]&&va(n)});if(!L.length)L=FILE[k].filter(va);return L.length?ult[k]=L[Math.floor(Math.random()*L.length)]:null}
/* secondi da saltare in testa al file: molte registrazioni hanno uno o due secondi di cori prima del boato o dell'«ohh». Misurati sull'attacco, così la reazione arriva insieme al testo dell'esito */
var ATTACCO={G1:1.6,G2:1.7,G4:.5,T1:.4,T2:1.2,T3:.35,M1:1.75,M3:2.35,M8:.75,E1:.6,N1:2.75}; /* N1: si saltano due fischi della folla */
/* suona un file del gruppo k: g = volume, d = ritardo in secondi. Le reazioni della folla si sostituiscono sfumando, i fischi si sommano */
function suona(k,g,d,fischio,breve,lontano,va){
  var n=scegli(k,va);if(!n)return;
  var s=X.createBufferSource(),v=X.createGain(),t=X.currentTime+(d||0),da=ATTACCO[n]||0,V=g*(fischio?.8:folla);s.buffer=B[n];if(da){v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(V,t+.08)}else v.gain.value=V;s.connect(v);
  if(lontano){var q=X.createBiquadFilter();q.type="lowpass";q.frequency.value=1300;q.Q.value=.5;v.connect(q);q.connect(uscita)}else v.connect(uscita); /* lontano = settore ospiti: meno acuti */
  if(!fischio){vivi.forEach(function(x){verso(x.v.gain,0,1.2);try{x.s.stop(X.currentTime+2)}catch(e){}});vivi=[{s:s,v:v}];occupato=t+B[n].duration-da}
  /* breve = dopo tanti secondi sfuma: i fatti di passaggio non devono attaccarsi l'uno all'altro */
  if(breve){v.gain.setTargetAtTime(0,t+breve,.6);occupato=t+breve+2}
  s.start(t,da);if(breve)s.stop(t+breve+3);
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
function largo(s,q){var t=X.currentTime,g=gelo.gain;g.cancelScheduledValues(t);g.setTargetAtTime(q||.3,t,.08);g.setTargetAtTime(1,t+s,1)}
/* gol degli ospiti: lo stadio si ammutolisce e riprende piano; si sente solo l'esultanza del settore ospiti (chiesta dall'utente) */
function gela(){zitti();var t=X.currentTime,g=gelo.gain;g.cancelScheduledValues(t);g.setTargetAtTime(.15,t,.15);g.setTargetAtTime(1,t+4.5,1.5);suona("golo",.72,.1,false,4.5,true);occupato=t+8}
/* attesa del pubblico prima di un'azione che può finire in gol o no: cresce e finisce con la battuta dell'esito, tra s secondi. Uguale per tutti gli esiti.
   casa = attacca la squadra di casa: il pubblico incita e trattiene il fiato, non fischia. OSTILI = registrazioni con fischi della folla (misurate con studi/suoni/fischi.py): solo per gli attacchi degli ospiti */
var tesa=null,OSTILI=["A4"];
function attesa(s,casa){
  if(!pronto())return;molla(.2);zitti();
  function adatta(k){return B[k]&&!(casa&&OSTILI.indexOf(k)>=0)}
  var n=scegli("attesa",adatta);if(!n)return;
  if(B[n].duration<s*.55){n=FILE.attesa.filter(adatta).sort(function(a,b){return B[b].duration-B[a].duration})[Math.floor(Math.random()*2)]||n;ult.attesa=n} /* attesa lunga: uno dei due più lunghi */
  var D=B[n].duration,t=X.currentTime,p=t+Math.max(0,s-D),o=Math.max(0,D-s),q=X.createBufferSource(),v=X.createGain();q.buffer=B[n];q.connect(v);v.connect(uscita);
  v.gain.setValueAtTime(0,p);v.gain.linearRampToValueAtTime(.22*folla,p+.6);v.gain.linearRampToValueAtTime(.8*folla,t+s);q.start(p,o);largo(s,.6);
  if(casa&&s-D>1.5)suona("spinta",.35,0,false,Math.min(3,s-D),false,adatta); /* registrazione più corta dell'azione: all'inizio il pubblico incita */
  tesa={s:q,v:v};occupato=t+s+1;
}
/* comincia un'azione raccontata: quello che il pubblico faceva prima (proteste, fischi) sfuma subito */
function calma(){if(pronto())zitti()}
function molla(f){if(tesa){verso(tesa.v.gain,0,f);try{tesa.s.stop(X.currentTime+f*2)}catch(e){}tesa=null}}
function tappeto(q){
  if(q!==giro||!stato)return;var n=scegli("letto");if(!n)return void setTimeout(function(){tappeto(q)},400);
  var s=X.createBufferSource(),v=X.createGain(),t=X.currentTime,f=3,D=B[n].duration;s.buffer=B[n];s.connect(v);v.connect(letto);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(PARI[n]||1,t+f);v.gain.setValueAtTime(PARI[n]||1,t+D-f);v.gain.linearRampToValueAtTime(0,t+D);s.start(t);
  setTimeout(function(){tappeto(q)},(D-f)*1000);
}
/* un coro ogni 18-42 secondi, poco sopra il fondo: tra l'uno e l'altro si deve sentire lo stadio che si calma */
function cori(){clearTimeout(tCoro);tCoro=setTimeout(function(){if((stato==="pausa"||stato==="gioco"||stato==="via")&&X.currentTime>occupato-1)suona("coro",stato==="gioco"?.6:.45,0);if(stato)cori()},18000+Math.random()*24000)}
/* il fondo segue la partita (preme: 0-1, quanto spinge una squadra) e respira da solo: ogni 4-9 secondi sale o cala un po' */
var preme=0,fiato=1,tFiato=0;
function livello(spinta){if(spinta!==undefined)preme=Math.min(1,spinta/70);if(X&&stato)verso(letto.gain,LIV[stato]*folla*(stato==="gioco"?.65+.75*preme:1)*fiato,4)}
function respira(){clearTimeout(tFiato);if(!stato)return;fiato=.6+.6*Math.random();livello();tFiato=setTimeout(respira,4000+Math.random()*5000)}
function pronto(){return acceso()&&!!X&&!!stato}
/* la partita è a video: s = via, gioco, pausa, intervallo, fine; e = elemento della pagina, posti = capienza dello stadio */
function ambiente(s,e,posti){
  if(e)el=e;if(posti)folla=Math.max(.35,Math.min(1,.35+.65*Math.log(posti/1000)/Math.log(50)));
  var prima=stato;if(!acceso()){ferma();stato="";sospeso=s;return}
  sospeso=s;if(!avvia())return;stato=s;
  if(!prima){Object.keys(FILE).forEach(function(k){(QUANTI[k]?FILE[k].slice().sort(function(){return Math.random()-.5}).slice(0,QUANTI[k]):FILE[k]).forEach(carica)});tappeto(++giro);cori();respira();clearInterval(guardia);guardia=setInterval(function(){if(!el||!el.isConnected||!el.offsetParent&&!el.querySelector("dialog[open]"))ferma()},400)}
  livello(s==="gioco"?undefined:0);clearTimeout(tFine);if(s==="fine")tFine=setTimeout(function(){if(stato==="fine")verso(letto.gain,.12*folla,8)},15000);
}
var sospeso="";
function ferma(){
  if(!X||!stato)return;molla(.5);stato="";giro++;clearTimeout(tCoro);clearTimeout(tFiato);clearTimeout(tFine);clearInterval(guardia);verso(letto.gain,0,.8);vivi.forEach(function(x){verso(x.v.gain,0,.8);try{x.s.stop(X.currentTime+1.5)}catch(e){}});vivi=[];occupato=0;
}
/* occasione o tiro falliti: «ohh» di delusione solo se attaccava la squadra di casa; se attaccavano gli ospiti il pubblico è sollevato e applaude (segnalato dall'utente) */
/* fatto della partita. casa = riguarda la squadra di casa (nei falli: li ha subiti): il pubblico è suo.
   Fallo, angolo, tiro, cambio e giallo sono fatti di passaggio: non interrompono l'attesa e non coprono una reazione in corso */
function evento(k,casa){
  if(!pronto())return;var libero=X.currentTime>occupato-3;
  if(k==="fallo"){suona("corto",.75,0,true);largo(3,.6);return suona(casa?"spinta":"protesta",casa?.4:.6,.35,false,2.8)}
  if(k==="giallo"){suona("corto",.85,0,true);largo(3,.6);return suona(casa?"protesta":"spinta",casa?.85:.5,.4,false,3.5)}
  if(k==="angolo"){if(casa){largo(3,.6);suona("spinta",.6,0,false,3.5)}return}
  if(k==="tiro"){if(libero){largo(2.5,.5);casa?suona("occasione",.55,0,false,2):suona("sollievo",.45,0,false,2)}return}
  if(k==="cambio"){if(libero&&casa)suona("applauso",.6,0,false,3.5);return}
  molla(.35);
  if(k==="inizio"){suona("lungo",.9,0,true);suona("inizio",1.1,.3)}
  else if(k==="gol"){if(casa){largo(6);suona("gol",1.35,0)}else gela()}
  else if(k==="rosso"){largo(5);suona("corto",1.1,0,true);casa?suona("rosso",1.1,.5):suona("spinta",1.3,.5)}
  else if(k==="occasione"){largo(4);casa?suona("occasione",1.5,0):suona("sollievo",1.1,0,false,4.5)}
  else if(k==="rigore"){fischi(1,1.1,.95);largo(4);suona(casa?"spinta":"protesta",1.2,.7)}
  else if(k==="infortunio"){suona("corto",.75,0,true);largo(3);suona("applauso",.8,1)}
  else if(k==="intervallo"){suona("applauso",1.1,fischi(2,1.1)+.2)}
  else if(k==="vinta"||k==="persa"||k==="pari"){suona(k==="pari"?"applauso":k,1.2,fischi(3,1.1)+.2)}
}
function commuta(si){scrivi("simcamp_suoni",si?"si":"no");if(si){if(el&&el.isConnected&&sospeso)ambiente(sospeso)}else ferma()}
function regola(v){scrivi("simcamp_volume",v);if(X)verso(uscita.gain,v/100,.1)}
if(typeof document!=="undefined")document.addEventListener("visibilitychange",function(){if(X)document.hidden?X.suspend():stato&&X.resume()});
var AUTORI=[["Stadium Sound","cuauh89",163274,3],["St. Pauli-Bochum","ralphloop",492984,0],["Aris: canto e applauso","avakas",263679,4],["Wimbledon: coro ed esultanza","Dan_AudioFile",654084,4],["Brentford: gol e cori","paulw2k",196461,4],["Brighton","Urkki69",588617,0],["Millerntor: occasione mancata","itmightgetloud",829452,0],["Millerntor: gol","itmightgetloud",829455,0],["Messico-Olanda: grido del gol","felix.blume",241630,0],["Pubblico che applaude","FoolBoyMedia",397434,0],["Millerntor: umori del pubblico","itmightgetloud",829456,0],["Aris: proteste contro l'arbitro","avakas",263680,4],["Barcellona","jordiroquer",148153,4],["Cambuur","Sandermotions",494352,0],["Olympiastadion Helsinki","YleArkisto",316716,4],["Elche-Granada","EL.......RUIDERO",112543,4],["Partita in Norvegia","habbis92",206003,0],["Valencia-Betis","Dani_S.T.",800654,0],["West Ham","zedkah",133833,0],["Southampton: coro","Quistard",237681,3],["Tifosi inglesi a Euro 2024","imagefilm.berlin",746441,4],["Cambuur-Utrecht","escortmarius",204680,4],["Mineirão","felix.blume",612131,0],["Fischietti","joedeshon",78508,4],["Fischietti","Pablo-F",90743,3]];
function autori(){return AUTORI.map(function(a){return '<a href="https://freesound.org/s/'+a[2]+'/" target="_blank" rel="noopener">'+a[0]+'</a> di '+a[1]+' ('+(a[3]?'<a href="https://creativecommons.org/licenses/by/'+a[3]+'.0/" target="_blank" rel="noopener">CC BY '+a[3]+'.0</a>':"CC0")+')'}).join(" · ")+". Registrazioni di Freesound, tagliate e livellate."}
return {FILE:FILE,acceso:acceso,commuta:commuta,volume:volume,regola:regola,ambiente:ambiente,livello:livello,evento:evento,attesa:attesa,calma:calma,ferma:ferma,autori:autori,stato:function(){return {stato:stato,pronti:Object.keys(B).length,x:X&&X.state,ult:ult}}};
})();
if(typeof module!=="undefined")module.exports=Suoni;
