/* Mercato della squadra dell'utente: ricerca, acquisti, cessioni, giocatori fissati, elenco dei trasferimenti. Regole in docs/MERCATO.md. Nessun accesso alla pagina.
   Ogni trattativa ha due cifre segrete, il minimo di chi vende e il massimo di chi compra, calcolate allo stesso modo quando l'utente compra e quando vende. Il caso ha una chiave (annata, finestra, giocatore, club):
   ricaricare non cambia le risposte. Si salvano solo le mosse già fatte, in S.tr: {q: finestra, id, a: club che compra o "" se compra l'utente, p: passo dell'ultima mossa, n: mosse, e: cifra sul tavolo o 0, f: chiusa fino a questo passo, g: giro}
   Stato in W.mio.mer: {des: [{id, n, sq, e: valore quando è stato fissato}], ven: [id in vendita], fer: [id dei punti fermi: solo un promemoria per l'utente, le offerte arrivano lo stesso; restano negli anni], tra: [passaggi dell'utente], est: [passaggi dell'estate tra le altre],
   fuo: [id di chi non rientra nei piani, solo in modalità Allenatore: il club li vende da sé, vedi direttore.js],
   }. Un passaggio = {id, n, r, v, eta, da, a, e: prezzo, f: 1 se deciso dalla società (Allenatore, club in risanamento), k: finestra (chi arriva non si rivende nella stessa)} */
var Affari=(function(World,Rosa,Mercato,Campo,Finanze){
"use strict";
var APERTO=[[1,4],[25,28]],MIN=Rosa.CORTA.n,MAX=30,MINR=Rosa.CORTA,FISSI=60;
function lim(x,a,b){return x<a?a:x>b?b:x}
function stato(W){var M=W.mio;var S=M.mer||(M.mer={des:[],ven:[],tra:[],est:[]});if(!S.vo||S.n!==M.n){S.vo={};S.via=[];S.fer=[];S.n=M.n;S.tr=[];delete S.fuo;delete S.os;delete S.viv;delete S.pr;delete S.pre}if(!S.tr)S.tr=[];if(!S.fer)S.fer=[];return S}
/* 0 = estate, 1 = metà anno, -1 = chiuso */
/* nell'estate della prima stagione il mercato è chiuso (deciso dall'utente il 24 dicembre 2026): le rose sono tarate così, si comincia a comprare e vendere a gennaio */
function finestra(W){var s=W.sett+1;if(W.fine||!W.anno&&s<=APERTO[0][1])return -1;for(var i=0;i<2;i++)if(s>=APERTO[i][0]&&s<=APERTO[i][1])return i;return -1}
/* tra quante settimane apre il mercato: 1 o 2, altrimenti 0. L'estate si apre alla settimana 1 dell'annata dopo */
function arriva(W){if(W.fine)return 0;var s=W.sett+1,d=s<APERTO[1][0]?APERTO[1][0]-s:World.SETT+1-s;return d<=2&&s>APERTO[0][1]?d:0}
function ultima(W){var i=finestra(W);return i>=0&&W.sett+1===APERTO[i][1]}
function chiave(W){return W.sett<4?0:1} /* fuori finestra i prezzi sono quelli della più vicina già vista o in arrivo */
function quale(W){return 2*W.anno+chiave(W)}
function caso(W,che,id){return World.gen(W,che,chiave(W),id)}
/* la finestra ha 8 passi, due per settimana: 0-7. S.h = {a: annata, s: settimana} se si è già alla seconda metà della settimana */
function meta(W){var h=stato(W).h;return h&&h.a===W.anno&&h.s===W.sett?1:0}
function passo(W){var i=finestra(W);return i<0?-1:2*(W.sett+1-APERTO[i][0])+meta(W)}
function avanza(W){if(finestra(W)<0||meta(W))return false;stato(W).h={a:W.anno,s:W.sett};concorrenza(W);return true}
/* squadre per nome: {t, id: lega, b: livello dell'undici, amp, R, g: gerarchia nel ruolo {id giocatore: posto}} */
function club(W,n,id,t){
  var R=W.rose[n],b=Mercato.livello(t,R),o={n:n,t:t,id:id,b:b,amp:Rosa.AMPV(b),R:R,ger:{},top:null},c={},M=Rosa.MODULI[R.modulo];
  R.g.slice().sort(function(x,y){return y.v-x.v}).forEach(function(g){c[g.r]=(c[g.r]||0)+1;o.ger[g.id]=c[g.r];if(!o.top)o.top=g.id});
  o.tit=function(g){return o.ger[g.id]<=M[g.r]};o.ord={};R.g.forEach(function(g){(o.ord[g.r]=o.ord[g.r]||[])[o.ger[g.id]-1]=g.v});
  o.perno=function(r){var l=o.ord[r]||[];return [l[M[r]-1]===undefined?b-2*o.amp:l[M[r]-1],l[M[r]]===undefined?b-2*o.amp:l[M[r]]]}; /* valore del titolare più debole nel ruolo e della prima riserva */
  return o;
}
function mondo(W){var C={};for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){if(W.rose[t.n])C[t.n]=club(W,t.n,id,t)});return C}
function trova(W,id){for(var n in W.rose){var g=W.rose[n].g.filter(function(x){return x.id===id})[0];if(g)return {g:g,sq:n}}return null}
/* gli anziani guardano meno in alto. Chi compra ragiona sulla stima pubblica, non sul valore vero */
function pretesa(g,amp,max){var e=g.r==="P"?g.eta-3:g.eta;return Mercato.stima(g).x-4*lim(e-30,0,max||9)*amp/6}
/* il giocatore più forte che accetta la squadra dell'utente */
function tetto(c){return c.b+c.amp*(1.6+.35*(c.t.sor||0))}
/* ---- le due cifre ---- in volte il valore di mercato; u = caso tra 0 e 1.
   momento: com'è andata la stagione, da -0,6 a 1. Sposta tutte e due le cifre */
function momento(g){return lim((g.o||0)/3,-.6,1)}
/* quanto costa al club c perdere g: quanto è meglio di chi lo sostituirebbe. Di più per l'uomo simbolo e per un ragazzo che crescerà, di meno per chi ha passato i 31 anni e per chi vuole andarsene o è troppo forte per la squadra */
function perdita(g,c,vuole){
  var p=c.perno(g.r),x=c.tit(g)?-.35+.6*(g.v-p[1])/c.amp:-.6;if(g.id===c.top)x+=.4;if(vuole||(g.v-c.b)/c.amp>2)x-=.5;if(g.eta>31)x-=.4;if(g.eta<=21)x=Math.max(x+.3,.4);return lim(x,-1,1.5);
}
function minimo(g,c,u,vuole){return Math.max(g.eta<=21?1.05:.7,1+.13*perdita(g,c,vuole)+.08*momento(g)+.1*(u-.5))} /* fino a 21 anni mai sotto 1,05: deciso dall'utente */
/* quanto serve g al club c: quanto migliora il titolare più debole nel ruolo. Il massimo tiene conto anche di quanto conta per chi lo vende (perso): per una riserva nessuno paga come per un titolare */
function bisogno(g,c){return lim(-.3+.6*(pretesa(g,c.amp)-c.perno(g.r)[0])/c.amp,-1,1.2)}
function massimo(g,c,u,perso){return 1+.13*bisogno(g,c)+.1*perso+.1*momento(g)+.1*(u-.5)}

/* chi vende una riserva fuori dai 21 anni su cui non conta si sente offrire fino a SVENDITA in meno (chiesto dall'utente, 29 dicembre 2026): tutto se è in vendita, fuori dai piani o vuole andarsene, metà al massimo se gioca poco e basta.
   n = club interessati adesso: con due lo sconto si dimezza, con tre sparisce. Vale solo per chi vende l'utente: le squadre del computer non mettono in vendita nessuno */
var SVENDITA=.15;
function riserva(g,c){return g.eta>21&&!c.tit(g)}
function svendita(g,c,ven,n){return riserva(g,c)?SVENDITA*(ven?1:.5*(g.ri||0)/6)*Math.max(0,1-.5*(n-1)):0}
/* il valore con cui il club confronta un'offerta */
function equo(W,g,c){return Mercato.valore(g)*(riserva(g,c||mioClub(W))?1-SVENDITA:1)}

/* trattativa salvata per il giocatore id con il club a ("" = compra l'utente) in questa finestra */
function trattativa(W,id,a){return stato(W).tr.filter(function(x){return x.id===id&&x.a===a&&x.q===quale(W)})[0]}
function apri(W,id,a){var S=stato(W),x=trattativa(W,id,a);if(!x){S.tr=S.tr.filter(function(y){return y.q===quale(W)}).slice(-150);x={q:quale(W),id:id,a:a,p:-1,n:0,e:0,f:0,g:0};S.tr.push(x)}return x}
/* che cosa chiede il club c per g, quanto accetterebbe davvero (m) e perché non tratta */
function richiesta(W,g,c,mio){
  var T=trattativa(W,g.id,""),r=World.gen(W,"minimo",chiave(W),T?T.g:0,g.id),u=r(),z=r(),m=minimo(g,c,u,false),V=Mercato.valore(g),I=perdita(g,c,false);
  var no=g.pp?"È in prestito: non si può comprare":pretesa(g,mio.amp,1)>tetto(mio)?"Non accetta un club del tuo livello":I>.55&&z<.5+.5*(I-.55)?"Il club non vuole perderlo":T&&T.f>Math.max(0,passo(W))&&finestra(W)>=0?"Trattativa chiusa: il club può riaprirla più avanti":"";
  return {e:Mercato.tondo(V*m*(1.04+.1*r())),m:V*m,no:no,tit:c.tit(g)};
}
/* perché l'utente non può comprare adesso, "" se può */
function blocco(W,x){
  var F=W.mio.fin,R=W.rose[W.mio.n];
  return x.no?x.no:finestra(W)<0?"Mercato chiuso: si compra nelle settimane "+(W.anno?"1-4 e 25-28":"25-28"):W.live?"C'è una partita in corso":R.g.length>=MAX?"La rosa è al completo ("+MAX+")":F.cassa<.75*x.e?"Cassa insufficiente":Finanze.tetto(W)<.75*x.e?"Più di quanto la società ti lascia spendere: per comprarlo devi prima vendere":"";
}
/* stipendio di un anno di g se arriva, visto con la stima: comprende chi nella gerarchia gli lascia il posto, per sola bravura, poi conta la sua età. base = Finanze.stipendi(W,LEGHE,1) già calcolato */
function ingaggio(W,LEGHE,g,q,base){
  var R=W.rose[W.mio.n],z={v:(q||occhio(W,g)).v},b=base===undefined?Finanze.stipendi(W,LEGHE,1):base,n;R.g.push(z);try{n=Finanze.stipendi(W,LEGHE,1)}finally{R.g.pop()}return (n-b)*Finanze.eta(g,z.v);
}
/* f = {r: ruolo, e0, e1: età, v, v1: valore minimo e massimo, come li vede l'utente, m: quanto si può spendere, stipendio fino a fine stagione compreso, p: prezzo massimo, l: lega o paese, t: testo, si: solo chi è disponibile}, ord = "v" | "e" | "eta" */
function cerca(W,f,ord,LEGHE){
  var paga=f.m!==undefined&&LEGHE?Finanze.stipendi(W,LEGHE,1):0,resto=1-W.sett/World.SETT;
  var C=mondo(W),mio=C[W.mio.n],o=[],t=(f.t||"").toLowerCase().trim();
  for(var n in C){var c=C[n];if(c===mio||f.l&&c.id.indexOf(f.l)!==0)continue;var nome=t&&n.toLowerCase().indexOf(t)>=0;
    c.R.g.forEach(function(g){
      if(f.r&&g.r!==f.r&&g.r2!==f.r||f.e0&&g.eta<f.e0||f.e1&&g.eta>f.e1||t&&!nome&&g.n.toLowerCase().indexOf(t)<0)return;
      var q=occhio(W,g);if(f.v&&q.v<f.v||f.v1&&q.v>f.v1)return;var x=richiesta(W,g,c,mio);if(f.p&&x.e>f.p||f.si&&x.no||f.m!==undefined&&(x.e>f.m||x.e+resto*ingaggio(W,LEGHE,g,q,paga)>f.m))return;o.push({id:g.id,g:g,v:q.v,sq:n,lega:c.id,e:x.e,no:x.no,tit:x.tit})})}
  return o.sort(function(a,b){return ord==="e"?a.e-b.e||b.v-a.v:ord==="eta"?a.g.eta-b.g.eta||b.v-a.v:b.v-a.v||a.e-b.e});
}
function di(W,id){var x=trova(W,id);if(!x)return null;x.id=id;var q=null;for(var l in W.leghe)W.leghe[l].teams.forEach(function(t){if(t.n===x.sq)q={id:l,t:t};});x.lega=q.id;x.mio=x.sq===W.mio.n;
  if(!x.mio){var m=null,ml;for(l in W.leghe)W.leghe[l].teams.forEach(function(t){if(t.n===W.mio.n){m=t;ml=l}});var y=richiesta(W,x.g,club(W,x.sq,q.id,q.t),club(W,W.mio.n,ml,m));x.e=y.e;x.no=y.no;x.m=y.m;x.tit=y.tit;x.perche=blocco(W,x)}return x}

/* come l'utente vede un giocatore: la stima pubblica ristretta dagli osservatori, di più per i suoi. k = dubbio rimasto */
function occhio(W,g){var k=W.rose[W.mio.n].g.indexOf(g)>=0?Campo.noto(W,g):Campo.precisione(W),y=Mercato.stima(g,k);y.k=k;return y}
/* osservatori: chi sale di livello paga subito la differenza per tutta la stagione e vede meglio all'istante; chi scende lo fa dalla stagione dopo. false se la cassa non basta */
function osserva(W,l){
  var S=stato(W),F=W.mio.fin,o=S.os||{l:0,d:0},c;if(!(l>=0&&l<Finanze.OSS.length&&l===Math.floor(l)))return false;
  if(l>o.l){c=Finanze.OSS[l]-Finanze.OSS[o.l];if(F.cassa<c)return false;Finanze.muovi(F,"oss",-c);o.l=l}o.d=l;S.os=o;return true;
}
/* a inizio stagione si rinnova il livello scelto, o il più alto che i conti permettono fino a fine stagione */
function rinnova(W,LEGHE){var o=stato(W).os,F=W.mio.fin,l,m;if(!o)return;l=o.d;m=LEGHE?Finanze.margine(W,LEGHE):F.cassa;while(l>0&&Finanze.OSS[l]>m)l--;o.l=o.d=l;if(l)Finanze.muovi(F,"oss",-Finanze.OSS[l])}
/* ---- giocatori fissati ---- */
function fissato(W,id){return stato(W).des.some(function(x){return x.id===id})}
function fissa(W,id){
  var S=stato(W);if(fissato(W,id)){S.des=S.des.filter(function(x){return x.id!==id});return true}
  var x=trova(W,id);if(!x||S.des.length>=FISSI)return false;S.des.push({id:id,n:x.g.n,sq:x.sq,e:Mercato.valore(x.g)});return true;
}
/* ---- acquisti e cessioni ---- */
function voce(g,da,a,e){return {id:g.id,n:g.n,r:g.r,v:Mercato.stima(g).v,eta:g.eta,da:da,a:a,e:e}}
function prendi(W,x,e){
  var S=stato(W),v=voce(x.g,x.sq,W.mio.n,e);v.k=quale(W);S.tra.unshift(v);S.tra.length=Math.min(60,S.tra.length);S.tr=S.tr.filter(function(y){return y.id!==x.id});
  Campo.passa(W,x.id,x.sq,W.mio.n);Finanze.muovi(W.mio.fin,"acq",-e);
}
/* le tre cifre che l'utente può mettere sul tavolo, o la controproposta ancora valida */
function proposte(W,x){var T=trattativa(W,x.id,""),o=[.8,.9,1].map(function(k){return Mercato.tondo(k*x.e)});return {l:o,contro:T&&T.e&&T.p>=passo(W)-1?T.e:0,attesa:!!T&&T.p===passo(W)}}
/* l'utente offre e per il giocatore id. Restituisce {r: "si" | "contro" | "basso" | "chiusa" | "no", e}. Una mossa per passo, tranne accettare la controproposta */
function offri(W,id,e){
  var x=di(W,id);if(!x||x.mio||x.perche||!(e>0)||e>W.mio.fin.cassa||e>Finanze.tetto(W))return {r:"no"};var P=proposte(W,x),T;
  if(P.contro&&e>=P.contro){prendi(W,x,P.contro);return {r:"si",e:P.contro}}
  if(P.attesa)return {r:"no"};if(e>=x.m){prendi(W,x,e);return {r:"si",e:e}}
  T=apri(W,id,"");var bassa=e<.85*x.m;T.n+=bassa?2:1;T.p=passo(W);T.e=bassa||T.n>2?0:Mercato.tondo(x.m+(x.e-x.m)*(T.n>1?.3:.6));
  if(T.n>2){T.f=T.p+2;T.n=0;T.g++;return {r:"chiusa"}}return bassa?{r:"basso"}:{r:"contro",e:T.e};
}
/* a ogni passo un altro club può portare via un giocatore che l'utente sta trattando */
function concorrenza(W){
  if(finestra(W)<0)return;var S=stato(W),p=passo(W),C=null;
  S.tr.slice().forEach(function(T){if(T.a||T.q!==quale(W)||T.f>p||T.p<p-2)return;var x=trova(W,T.id);if(!x||x.sq===W.mio.n)return;
    var r=World.gen(W,"concorrenza",chiave(W),p,T.id);if(r()>.05+.15*Math.max(0,momento(x.g)))return;C=C||mondo(W);var a=interessati(W,C,x.g,r).filter(function(n){return n!==x.sq})[0];if(!a)return;
    S.est.unshift(voce(x.g,x.sq,a,Mercato.tondo(Mercato.valore(x.g)*(1+.1*momento(x.g)))));S.est.length=Math.min(160,S.est.length);S.tr=S.tr.filter(function(y){return y!==T});Campo.passa(W,T.id,x.sq,a)});
}
/* perché g non può lasciare la squadra dell'utente, "" se può. La rosa non è mai troppo corta per vendere: se serve arriva un giovane del vivaio, altrimenti chi è in debito resterebbe bloccato */
function resta(W,g){if(stato(W).tra.some(function(x){return x.id===g.id&&x.k===quale(W)&&x.a===W.mio.n}))return "Appena acquistato: si può vendere dalla prossima finestra";if((stato(W).pr||{})[g.id]===W.anno)return "Promosso dal vivaio quest'anno: si può vendere dalla prossima stagione";return "";}
/* chi comprerebbe g: club per cui sarebbe un titolare o quasi, i più vicini al suo livello. Restituisce i nomi dal più adatto */
function interessati(W,C,g,r){
  var o=[];if(g.z)return o; /* nessuno compra chi sta per ritirarsi */
  for(var n in C){var c=C[n];if(n===W.mio.n||c.R.b===1)continue;var d=(pretesa(g,c.amp)-c.b)/c.amp;if(d>1.45||d<-1.3)continue;
    o.push({n:n,s:Math.abs(d)+(c.id.slice(0,3)===C[W.mio.n].id.slice(0,3)?0:.5)+.9*r()})}
  return o.sort(function(a,b){return a.s-b.s}).map(function(x){return x.n});
}
/* quando il club k si interessa a g: uno o due giri brevi, da 1 a 3 passi, poi cambia obiettivo; può tornare più avanti con un'altra cifra. Restituisce il giro in corso al passo p, o null */
function giro(W,g,k,p,cercato){
  var r=World.gen(W,"interesse",chiave(W),g.id,k),da=Math.floor(9*r())-1,a=da+1+Math.floor(3*r()),u=r(),torna=r()<.45,da2=a+1+Math.floor(2*r()),a2=da2+1+Math.floor(2*r()),u2=r();
  if(r()>cercato)return null;return p>=da&&p<a?{g:0,u:u}:torna&&p>=da2&&p<a2?{g:1,u:u2}:null;
}
/* offerte sul tavolo adesso per i giocatori dell'utente: {id giocatore: [{a, lega, e, ult: 1 se non sale più}]} */
function offerte(W){
  if(finestra(W)<0)return {};var C=mondo(W),o={},p=passo(W),S=stato(W);
  W.rose[W.mio.n].g.forEach(function(g){
    var vuole=chiede(W,g.id),ven=vuole||S.ven.indexOf(g.id)>=0,l=[],V=Mercato.valore(g),M=momento(g),q=ven?1:.06+.25*Math.max(0,M),r=caso(W,"cercato",g.id);
    if(!ven&&r()>2*q)return;
    var io=C[W.mio.n],att=interessati(W,C,g,r).slice(0,ven?4:2).map(function(k){return {k:k,G:giro(W,g,k,p,ven?1:.5),T:trattativa(W,g.id,k)}}).filter(function(y){return y.G&&!(y.T&&y.T.g>y.G.g)}); /* T.g oltre il giro: il club si è ritirato */
    var sc=svendita(g,io,ven,att.length);att.forEach(function(y){
      var k=y.k,G=y.G,T=y.T,m,e;m=massimo(g,C[k],G.u,perdita(g,io,vuole))-sc;e=T&&T.g===G.g&&T.e?T.e:Mercato.tondo(V*m*(.88+.09*Math.max(0,M)));
      l.push({id:g.id,a:k,lega:C[k].id,e:e,m:V*m,g:G.g,n:T&&T.g===G.g?T.n:0,ult:e>=.97*V*m?1:0,sc:sc,attesa:!!T&&T.p===p})});
    if(l.length)o[g.id]=l.sort(function(a,b){return b.e-a.e})});return o;
}
/* l'utente chiede di più al club a: "sale" con la cifra nuova, oppure "via" se il club si ritira. Una richiesta per passo */
function rilancia(W,id,a){
  var o=(offerte(W)[id]||[]).filter(function(y){return y.a===a})[0];if(!o||o.attesa)return {r:"no"};var T=apri(W,id,a),r=World.gen(W,"rilancio",chiave(W),id,a,o.g,o.n);if(T.g!==o.g){T.g=o.g;T.n=0}
  T.p=passo(W);if(r()<(o.ult?.5:.08)+.14*o.n){T.g=o.g+1;T.n=0;T.e=0;return {r:"via"}}T.n=o.n+1;T.e=o.ult?o.e:Mercato.tondo(o.e+.55*(o.m-o.e));return {r:o.ult?"fermo":"sale",e:T.e};
}
function segna(l,altra,id){var i=l.indexOf(id);if(i>=0)l.splice(i,1);else{l.push(id);i=altra.indexOf(id);if(i>=0)altra.splice(i,1)}} /* un segno esclude l'altro */
function fuori(W){return stato(W).fuo||[]}
function vendita(W,id){var S=stato(W);segna(S.ven,S.fer,id)}
function fermo(W,id){var S=stato(W);segna(S.fer,S.ven,id);if(S.fuo&&S.fer.indexOf(id)>=0)S.fuo=S.fuo.filter(function(x){return x!==id})}
function via(W,g,a,e,forzata){
  var S=stato(W),v=voce(g,W.mio.n,a,e);v.k=quale(W);if(forzata)v.f=1;S.tr=S.tr.filter(function(x){return x.id!==g.id});S.tra.unshift(v);S.tra.length=Math.min(60,S.tra.length);S.ven=S.ven.filter(function(x){return x!==g.id});S.fer=S.fer.filter(function(x){return x!==g.id});S.via=S.via.filter(function(x){return x!==g.id});if(S.fuo)S.fuo=S.fuo.filter(function(x){return x!==g.id});delete S.vo[g.id];
  var R=W.rose[W.mio.n],corta=R.g.length<=MIN||R.g.filter(function(x){return x.r===g.r}).length<=MINR[g.r];
  /* il ragazzo che sale al suo posto segue le regole dei promossi (g.vv, S.pr): se no bastava vendere tutti per ricevere ragazzi gratis da rivendere alla finestra dopo: 25-30 in cinque anni, 50 milioni al Palermo. Vale anche il limite di PROMOSSI a stagione: oltre, arrivano solo riempitivi */
  var y=Campo.passa(W,g.id,W.mio.n,a,corta?Object.keys(S.pr||{}).length<PROMOSSI?1:2:0);if(typeof y==="string")(S.pr=S.pr||{})[y]=W.anno;Finanze.muovi(W.mio.fin,"ces",e);
}
function vendi(W,id,a){
  var x=trova(W,id);if(!x||x.sq!==W.mio.n||W.live||resta(W,x.g))return false;var o=(offerte(W)[id]||[]).filter(function(y){return y.a===a})[0];if(!o)return false;via(W,x.g,a,o.e);return true;
}
/* vendita e acquisto insieme (chiesto dall'utente, 1 gennaio 2027): id va al club a e arriva nuovo alla cifra richiesta. O tutte e due o nessuna: le due cifre sono quelle di adesso, prima che la rosa cambi */
function scambia(W,id,a,nuovo){
  var x=trova(W,id),y=di(W,nuovo),o=x&&x.sq===W.mio.n&&(offerte(W)[id]||[]).filter(function(z){return z.a===a})[0];
  if(!o||!y||y.mio||y.no||W.live||finestra(W)<0||resta(W,x.g)||W.mio.fin.cassa+o.e<y.e)return false;prendi(W,y,y.e);via(W,x.g,a,o.e);return true;
}
/* ---- prestiti ---- (chiesti dall'utente, 29 dicembre 2026) solo in uscita, PRESTITI al massimo, fino a fine stagione. Il giocatore passa davvero nell'altra rosa con g.pp = 1: gioca, cresce secondo i minuti (Rosa.tappa) e nessuno lo compra o lo sposta.
   Lo stipendio lo paga chi lo prende e l'utente non incassa altro. Niente richiamo. S.pre = [{id, a: club, vv: 1 se era un promosso ancora senza prezzo pieno}] */
var PRESTITI=4;
function prestiti(W){return stato(W).pre||[]}
/* perché g non può partire, "" se può */
function fermaPrestito(W,g){
  var R=W.rose[W.mio.n].g;
  return finestra(W)<0?"Prestiti solo a mercato aperto":W.live?"C'è una partita in corso":prestiti(W).length>=PRESTITI?"Hai già "+PRESTITI+" giocatori in prestito":g.z?"Sta per ritirarsi":g.i?"È infortunato":R.length<=MIN||R.filter(function(x){return x.r===g.r}).length<=MINR[g.r]?"La rosa resterebbe troppo corta":"";
}
/* fino a tre club dove sarebbe titolare: non nella serie dell'utente, uno solo a testa, mai di livello molto più alto o più basso, prima lo stesso paese e il livello più alto. Uguali per tutta la finestra */
function ospiti(W,id){
  var x=trova(W,id),io=W.mio.n,g=x&&x.g,C,o=[],r;if(!x||x.sq!==io||fermaPrestito(W,g))return o;C=mondo(W);r=caso(W,"prestito",id);
  for(var n in C){var c=C[n],u=r();if(c.id===C[io].id||c.R.b===1||u>.3||(g.v-c.b)/c.amp>1.5||(g.v-c.b)/c.amp<-1||g.v<c.perno(g.r)[0]+1||prestiti(W).some(function(y){return y.a===n}))continue;o.push({a:n,lega:c.id,s:c.b+(c.id.slice(0,3)===C[io].id.slice(0,3)?2*c.amp:0)})}
  return o.sort(function(a,b){return b.s-a.s}).slice(0,3);
}
function presta(W,id,a){
  if(!ospiti(W,id).some(function(y){return y.a===a}))return false;var S=stato(W),g=trova(W,id).g,y={id:id,a:a};function no(x){return x!==id}
  if(g.vv)y.vv=1;S.pre=prestiti(W).concat(y);S.tr=S.tr.filter(function(x){return x.id!==id});S.ven=S.ven.filter(no);S.via=S.via.filter(no);if(S.fuo)S.fuo=S.fuo.filter(no);
  g.pp=1;Campo.passa(W,id,W.mio.n,a,0);return true;
}
/* tutti a casa: a fine stagione e quando l'utente cambia club, sempre prima che cambi W.mio.n */
function rientri(W){
  var S=stato(W),l=prestiti(W);if(!l.length)return;delete S.pre;
  l.forEach(function(y){var x=trova(W,y.id);if(!x||!x.g.pp)return;delete x.g.pp;if(x.sq!==S.n)Campo.passa(W,y.id,x.sq,S.n);if(y.vv&&(x.g.s?x.g.s[0]:0)<12)x.g.vv=1});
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
/* come si mostra la voglia: 0 = vorrebbe cambiare, 1 = normale, 2 = legato alla squadra. Una fascia uguale sopra e sotto NORMALE */
var FASCIA=15;
function legame(W,g){var x=voglia(W,g);return chiede(W,g.id)||x<NORMALE-FASCIA?0:x<NORMALE+FASCIA?1:2}
/* perché, a parole: usa solo quello che conta davvero in umori */
function motivo(W,g){
  var c=mioClub(W),l=legame(W,g),G=c?W.leghe[c.id].played:0,q=G?(g.s?g.s[0]:0)/G:0;if(!c)return "";
  var tit=c.tit(g),forte=(g.v-c.b)/c.amp>1.4,poco=G>=4&&!g.i&&q<(tit?.55:g.eta>22?.25:.1);
  if(l===0)return altrove(W,g)?"Vuole provare un'esperienza altrove: non dipende da come va qui.":forte?"È troppo forte per questa squadra: vuole un club più grande.":poco?"Gioca meno di quanto si aspetta.":g.m<42?"Il morale basso lo sta allontanando.":"Da qualche tempo ha la testa altrove.";
  if(l===2)return (tit&&q>.7?"Gioca con continuità e si sente al centro della squadra.":"Sta bene qui e non pensa a cambiare.")+(tit&&g.eta>=24&&g.a[7]>=17?" Ha la stoffa del capitano.":"");
  return forte?"Sta bene, ma potrebbe puntare a un club più grande.":poco?"Per ora resta volentieri, ma vorrebbe giocare di più.":"Nessun problema con la squadra.";
}
/* ogni anno qualcuno vuole cambiare aria anche se gioca e sta bene (chiesto dall'utente): circa uno per rosa, da una settimana a caso. Il punto a cui scende la voglia: 20 = chiede la cessione, 45 = ci pensa soltanto; 0 = non è il suo caso */
function altrove(W,g){var r=World.gen(W,"altrove",g.id),si=r()<(g.eta>31?.025:.05),da=8+Math.floor(30*r());return si&&W.sett>=da?r()<.5?20:45:0}
/* ogni 4 settimane: contano presenze, livello della squadra e morale */
function umori(W){
  var c=mioClub(W),G=c&&W.leghe[c.id].played;if(!c||G<4)return;
  c.R.g.forEach(function(g){
    var q=(g.s?g.s[0]:0)/G,x=(g.v-c.b)/c.amp,d=.08*(NORMALE-12*Math.max(0,x-1.4)-voglia(W,g))+(g.m-50)/15;
    if(!g.i){if(c.tit(g))d+=q<.35?-9:q<.55?-4:q>.7?3:0;else if(g.eta>22)d+=q<.25?-3:0;else d+=q<.1?-2:q>.3?2:0}
    var A=altrove(W,g);if(A)d=Math.min(d,.5*(A-voglia(W,g)));
    cambiaVoglia(W,g,d);if(chiede(W,g.id)&&!A||fuori(W).indexOf(g.id)>=0)g.m=Math.min(g.m,40)});
}
/* a fine stagione. sotto = lega in cui si scende, "" se non si scende. Con la retrocessione chiedono la cessione i più forti sopra il livello della nuova serie: 5-7 in tutto, contando chi voleva già andarsene, e comunque almeno due */
function bilancioVoglia(W,fine,sotto){
  var c=mioClub(W),b=0,T=fine.scende&&W.leghe[sotto]?W.leghe[sotto].teams:null,via_={};if(!c)return;
  if(T){T.forEach(function(t){b+=Mercato.medio(t)/T.length});c.R.g.filter(function(g){return g.v>b&&!chiede(W,g.id)}).sort(function(x,y){return y.v-x.v}).slice(0,Math.max(2,5+Math.floor(3*World.gen(W,"retrocessi")())-stato(W).via.length)).forEach(function(g){via_[g.id]=1})}
  c.R.g.forEach(function(g){if(via_[g.id])cambiaVoglia(W,g,-100);else cambiaVoglia(W,g,(fine.ok?4:-6)+(fine.sale?12:0)-(fine.scende?5:0));if(via_[g.id])stato(W).vo[g.id]=20});
}
/* a metà della finestra di metà anno si muovono anche le altre squadre */
var INVERNO=26;
function settimana(W,LEGHE){
  if(W.mio&&W.rose&&W.sett===INVERNO&&LEGHE){var via_={},mosse=Campo.inverno(W,LEGHE);mosse.forEach(function(m){via_[m.g.id]=1});var S0=stato(W);S0.tr=S0.tr.filter(function(x){return x.a||!via_[x.id]});elenco(W,mosse);S0.pe=1}
  if(W.mio&&W.rose&&W.sett%4===0&&!W.fine)umori(W);if(W.mio&&W.rose)concorrenza(W);
}
/* solo modalità Allenatore, club in risanamento: g parte all'offerta migliore o, se nessuno si è fatto avanti, a 0,8 volte il valore. Il Manager vende solo di sua mano */
function cedi(W,id){
  var x=trova(W,id),o,a;if(!x||x.sq!==W.mio.n||x.g.z||W.live||finestra(W)<0||resta(W,x.g))return false;o=(offerte(W)[id]||[])[0];if(o){via(W,x.g,o.a,o.e,true);return true}
  a=interessati(W,mondo(W),x.g,caso(W,"forzata",id))[0];if(!a)return false;via(W,x.g,a,Mercato.tondo(.8*equo(W,x.g)),true);return true;
}
/* mosse = passaggi tra le altre squadre (Campo.annata, Campo.inverno); S.pe = 1 se sono quelli di metà anno. Restano i più cari, quelli dei giocatori fissati e quelli della lega dell'utente */
function elenco(W,mosse){
  var S=stato(W),L={},io=W.mio.n;for(var id in W.leghe)if(W.leghe[id].teams.some(function(t){return t.n===io}))W.leghe[id].teams.forEach(function(t){L[t.n]=1});
  var l=(mosse||[]).map(function(m){var u=World.gen(W,"prezzo",m.g.id)();return voce(m.g,m.da,m.a,Mercato.tondo(Mercato.valore(m.g)*(1+.1*momento(m.g)+.16*(u-.5))))}).sort(function(a,b){return b.e-a.e});
  S.est=l.filter(function(x,i){return i<40||L[x.da]||L[x.a]||fissato(W,x.id)}).slice(0,160);
}
/* ---- vivaio ---- (dell'utente, 24 dicembre 2026) a ogni inizio stagione, dalla seconda, GIOVANI ragazzi da cui sceglierne al massimo PROMOSSI, fino alla fine del mercato estivo. Chi resta fuori se ne va. Nessuno rimpiazza da sé chi si ritira: chi resta corto compra.
   S.viv = {a: annata, n: promossi, g: [ragazzi]}, S.pr = {id: annata in cui è stato promosso}: non si vende in quella stagione */
var GIOVANI=8,PROMOSSI=3;
function vivaio(W){var S=W.mio&&W.rose?stato(W):null,v=S&&S.viv;return v&&v.a===W.anno&&finestra(W)===0?{g:v.g,n:v.n,max:PROMOSSI,resta:Math.max(0,Math.min(PROMOSSI-v.n,MAX-W.rose[W.mio.n].g.length))}:null}
function promuovi(W,id){
  var x=vivaio(W),S=stato(W),g=x&&x.g.filter(function(y){return y.id===id})[0];if(!g||W.live||!x.resta)return false;
  S.viv.g=S.viv.g.filter(function(y){return y!==g});S.viv.n++;(S.pr=S.pr||{})[id]=W.anno;Campo.aggiungi(W,W.mio.n,g);return true;
}
/* quanto crescerà, secondo lo staff: 0 poco, 1 nella media, 2 molto. Senza osservatori ci prende una volta su due oltre al caso, con i migliori quasi sempre */
function promessa(W,g){var u=Rosa.sorte(g.id+"p"),v=u<.5+.4*(1-Campo.precisione(W))?Mercato.riuscita(g.id):Mercato.riuscita(g.id+"q");return v<.5?0:v>1.4?2:1}
function annata(W,mosse,LEGHE){
  var S=stato(W),io=W.mio.n,id;elenco(W,mosse);delete S.pe;delete S.h;delete S.pr;delete S.viv;rinnova(W,LEGHE);
  var c=mioClub(W);if(c&&!(W.mio.man&&W.mio.man.gest==="all"))S.viv={a:W.anno,n:0,g:Rosa.primavera(c.R,c.t.blas===undefined?(c.t.attAbs+c.t.difAbs)/2:c.t.blas,GIOVANI,World.gen(W,"vivaio",io))};
  var qui={};W.rose[io].g.forEach(function(g){qui[g.id]=1});for(id in S.vo)if(!qui[id])delete S.vo[id];S.via=S.via.filter(function(x){return qui[x]});S.ven=S.ven.filter(function(x){return qui[x]});S.fer=S.fer.filter(function(x){return qui[x]});if(S.fuo)S.fuo=S.fuo.filter(function(x){return qui[x]});
}
function controlla(W){
  var S=W.mio&&W.mio.mer;if(!S)return null;
  function id(x){return typeof x==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(x)}function num(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x<1e12}function str(x){return typeof x==="string"&&x.length<=60&&!/[<>"`]/.test(x)}
  function pass(l,n){return Array.isArray(l)&&l.length<=n&&l.every(function(x){return x&&id(x.id)&&str(x.n)&&/^[PDCA]$/.test(x.r)&&num(x.v)&&num(x.eta)&&str(x.da)&&str(x.a)&&num(x.e)&&(x.k===undefined||num(x.k))})}
  return Array.isArray(S.des)&&S.des.length<=FISSI&&S.des.every(function(x){return x&&id(x.id)&&str(x.n)&&str(x.sq)&&num(x.e)})&&(S.os===undefined||!!S.os&&num(S.os.l)&&S.os.l<=6&&S.os.l===Math.floor(S.os.l)&&num(S.os.d)&&S.os.d<=6&&S.os.d===Math.floor(S.os.d))&&Array.isArray(S.ven)&&S.ven.length<=60&&S.ven.every(id)&&(S.fer===undefined||Array.isArray(S.fer)&&S.fer.length<=60&&S.fer.every(id))&&(S.pre===undefined||Array.isArray(S.pre)&&S.pre.length<=PRESTITI&&S.pre.every(function(x){return x&&id(x.id)&&str(x.a)&&!!W.rose[x.a]}))&&(S.fuo===undefined||Array.isArray(S.fuo)&&S.fuo.length<=9&&S.fuo.every(id))&&(S.vo===undefined||!!S.vo&&Object.keys(S.vo).every(function(k){return id(k)&&num(S.vo[k])&&S.vo[k]<=100})&&Array.isArray(S.via)&&S.via.length<=60&&S.via.every(id)&&(S.n===undefined||str(S.n)))&&(S.h===undefined||num(S.h.a)&&num(S.h.s))&&(S.tr===undefined||Array.isArray(S.tr)&&S.tr.length<=200&&S.tr.every(function(x){return x&&id(x.id)&&str(x.a)&&num(x.q)&&num(x.p+1)&&num(x.n)&&num(x.e)&&num(x.f)&&num(x.g)}))&&(S.pe===undefined||S.pe===1)&&(S.pr===undefined||!!S.pr&&typeof S.pr==="object"&&Object.keys(S.pr).every(function(k){return id(k)&&num(S.pr[k])}))&&(S.viv===undefined||!!S.viv&&num(S.viv.a)&&num(S.viv.n)&&S.viv.n<=PROMOSSI&&Array.isArray(S.viv.g)&&S.viv.g.length<=GIOVANI&&(function(R){return !R||!Rosa.controlla({n:R.n,paese:R.paese,modulo:R.modulo,g:R.g.concat(S.viv.g)}).length})(W.rose&&W.rose[W.mio.n]))&&pass(S.tra,60)&&pass(S.est,160)?null:"mercato non valido";
}
return {arriva:arriva,ultima:ultima,scambia:scambia,PRESTITI:PRESTITI,prestiti:prestiti,fermaPrestito:fermaPrestito,ospiti:ospiti,presta:presta,rientri:rientri,equo:equo,fuori:fuori,vivaio:vivaio,promuovi:promuovi,promessa:promessa,club:mioClub,quale:quale,MINR:MINR,legame:legame,motivo:motivo,passo:passo,avanza:avanza,voglia:voglia,chiede:chiede,bilancioVoglia:bilancioVoglia,MIN:MIN,MAX:MAX,stato:stato,finestra:finestra,cerca:cerca,ingaggio:ingaggio,occhio:occhio,osserva:osserva,di:di,fissa:fissa,fissato:fissato,offri:offri,proposte:proposte,rilancia:rilancia,momento:momento,resta:resta,offerte:offerte,vendita:vendita,fermo:fermo,vendi:vendi,cedi:cedi,settimana:settimana,annata:annata,controlla:controlla};
})(typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./rosa.js"):Rosa,typeof module!=="undefined"?require("./mercato.js"):Mercato,typeof module!=="undefined"?require("./campo.js"):Campo,typeof module!=="undefined"?require("./finanze.js"):Finanze);
if(typeof module!=="undefined")module.exports=Affari;
