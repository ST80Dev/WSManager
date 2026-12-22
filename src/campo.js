/* Chi è in campo: formazioni, cartellini, infortuni e sostituzioni della partita seguita, e la vita delle rose durante la stagione.
   Sta tra Rosa (i giocatori) e Carriera (la partita a tratti). Scelte e numeri in docs/ROSE.md, § 6 quater.
   W.rose = {nome: rosa} per tutte le squadre delle leghe; W.pr = ultimo turno preparato (2 x settimana per le coppe, +1 per il campionato).
   In W.live: campo = {h, a}; ogni lato è null se la squadra non ha una rosa (club esteri delle coppe), altrimenti
     {n: squadra, m: modulo, t: [[id, posizione, da]], u: [[id, posizione, da, a, chi è entrato o ""]], r: cambi rimasti, w: interruzioni rimaste,
      s: [attacco, difesa] spostati dai cambi, f0: forza dell'undici iniziale, q: momenti dei cambi ordinari}
   I tempi sono quelli del motore: da 0 a 1, fino a 4/3 nei supplementari. Le rose non cambiano finché la partita non è chiusa. */
var Campo=(function(E,World,Rosa,Coppe,Stat){
"use strict";
var CAMBI=5, FINESTRE=3;
var STANCO=.5, RITARDO=11; /* a partita in corso: oltre RITARDO punti di Condizione spesi, ognuno toglie STANCO punti di livello */
var TIPICO=.62;            /* la stanchezza si misura rispetto a quella di una squadra normale che fa i suoi cambi: così la media gol non cambia */
var PESO_FORMA=.4;         /* quanto un attaccante al posto di un difensore apre la partita, da una parte e dall'altra */
var FORMA_STAG=.875;       /* con il morale attivo la forma stagionale si riduce: 3,5 invece di 4 in Serie A */
var QUANDO=[[.47,.64],[.66,.80],[.82,.96]]; /* i tre momenti dei cambi ordinari: circa 46'-63', 65'-76', 78'-88' */
var SOGLIE=[-1,-2.5,-5];   /* quanto si accetta di perdere, in punti di livello, cambiando un uomo per uomo in quel momento */
var FINE=[.135,.28,.445,.605,.78,1];

function min(t){return t===0?0:t===1?Stat.DUR: Stat.orologio(t,FINE)}
function lim(x,a,b){return x<a?a:x>b?b:x}
function rosaDi(W,n){return W.rose&&Object.prototype.hasOwnProperty.call(W.rose,n)?W.rose[n]:null}
/* giocatori per id, con valore e taglio nel proprio ruolo già calcolati: in un'annata le caratteristiche non cambiano, e annata() crea rose nuove */
var indici=new WeakMap(),FUORI_ROSA="*";
function indice(rosa){
  var o=indici.get(rosa);if(o)return o;o={};var V=o[FUORI_ROSA]={};
  rosa.g.forEach(function(g){o[g.id]=g;V[g.id]=[Rosa.rende(g,g.r),Rosa.taglio(g,g.r)]});indici.set(rosa,o);return o;
}
/* rendimento di oggi in posizione p, spostato un po' verso attacco (v = 1) o difesa (v = -1) */
function adatto(I,g,p,v){
  if(p!==g.r)return Rosa.oggi(g,p)+(v?.12*v*Rosa.taglio(g,p):0);
  var x=I[FUORI_ROSA][g.id];return x[0]-Rosa.calo(g)+.12*v*x[1];
}
function abile(g){return !(g.q>0||g.i>0)}

/* ---- una squadra in campo ---- */
/* formazione e forza del giorno, calcolate alla vigilia e usate una volta sola quando si gioca */
var oggi_=new WeakMap();
function calcola(rosa){var f=Rosa.migliorFormazione(rosa);return {f:f,x:Rosa.forzaDa(f)}}
function schiera(rosa,r){
  var y=oggi_.get(rosa)||calcola(rosa),f=y.f,x=y.x;oggi_.delete(rosa);
  return {n:rosa.n,m:f.modulo,t:f.t.map(function(y){return [y.g.id,y.p,0]}),u:[],r:CAMBI,w:FINESTRE,s:[0,0],f0:[Math.round(1e3*x.attAbs)/1e3,Math.round(1e3*x.difAbs)/1e3],
    q:QUANDO.map(function(q){return Math.round(1e4*(q[0]+(q[1]-q[0])*r()))/1e4})};
}
/* punti di livello persi fin qui da chi gioca dal tempo da */
function fiato(g,da,t){var q=(min(t)-min(da))/Stat.DUR;return STANCO*Math.max(0,Rosa.sforzo(g)*q-RITARDO)}
function tipico(t){return TIPICO*STANCO*Math.max(0,22*min(t)/Stat.DUR-RITARDO)}
function formazione(I,S,t){var k=tipico(t);return {modulo:S.m,t:S.t.map(function(x){return {g:I[x[0]],p:x[1],k:x[1]==="P"?0:fiato(I[x[0]],x[2],t)-k}})}}
/* di quanto sono cambiati attacco e difesa rispetto all'inizio, in punti interni. In dieci è già dentro Rosa.forzaDa */
function scarti(I,S,t){
  if(!S)return [0,0];var x=Rosa.forzaDa(formazione(I,S,t));
  return [x.attAbs-S.f0[0]+PESO_FORMA*40*S.s[0]/11,x.difAbs-S.f0[1]+PESO_FORMA*40*S.s[1]/11];
}
/* chi c'è adesso al posto di id: lui, o chi è entrato per lui; null se quel posto è vuoto */
function alPosto(S,id){for(var n=0;n<30;n++){if(cera(S.t,id))return id;var u=S.u.filter(function(x){return x[0]===id})[0];if(!u||!u[4])return null;id=u[4]}return null}
function cera(l,id){for(var i=0;i<l.length;i++)if(l[i][0]===id)return true;return false}
function panchina(rosa,S){var o=[],i,g;for(i=0;i<rosa.g.length;i++){g=rosa.g[i];if(abile(g)&&!cera(S.t,g.id)&&!cera(S.u,g.id))o.push(g)}return o}
function togli(S,i,t){var x=S.t[i];S.u.push([x[0],x[1],x[2],t,""]);S.t.splice(i,1)}
/* cambio: esce il posto i, entra g in posizione p. forma = vero se sposta l'assetto per scelta */
function cambia(S,i,g,p,t,forma){
  var x=S.t[i];S.u.push([x[0],x[1],x[2],t,g.id]);S.t[i]=[g.id,p,t];S.r--;
  if(forma){S.s[0]=+(S.s[0]+Rosa.PA[p]-Rosa.PA[x[1]]).toFixed(2);S.s[1]=+(S.s[1]+Rosa.PD[p]-Rosa.PD[x[1]]).toFixed(2)}
  return {e:x[0],g:g.id};
}
function verso(att){return att==="o"?1:att==="d"?-1:0}
function migliore(l,f){var b=null,m=-1e9;l.forEach(function(x){var v=f(x);if(v>m){m=v;b=x}});return b&&{x:b,v:m}}
function conta(S,p){return S.t.filter(function(x){return x[1]===p}).length}

/* ---- cambi ordinari ----
   Uomo per uomo nello stesso ruolo: esce chi è più stanco rispetto a chi può entrare. Prima gli ammoniti e, a partita chiusa, un po' tutti.
   A parità, chi entra è più offensivo o più difensivo secondo l'atteggiamento. o = {k: quale momento, d: scarto, att, am: {id ammoniti}, tieni: cambi da lasciare} */
function ordinari(rosa,I,S,t,o){
  var fatti=[],v=verso(o.att),B,n,i;
  if(S.w<=(o.tieni?1:0)||S.r<=(o.tieni||0))return fatti;
  B=panchina(rosa,S);
  for(n=0;n<2&&S.r>(o.tieni||0);n++){
    var su={},val={},j=-1,m=-1e9; /* il migliore in panchina per ogni ruolo */
    for(i=0;i<B.length;i++){var b=B[i];if(b.r==="P")continue;var x=adatto(I,b,b.r,v);if(!su[b.r]||x>val[b.r]){su[b.r]=b;val[b.r]=x}}
    for(i=0;i<S.t.length;i++){var y=S.t[i],p=y[1];if(p==="P"||y[2]>0||!su[p])continue;
      var g=I[y[0]],d=val[p]-(adatto(I,g,p,v)-fiato(g,y[2],t))+(o.am&&o.am[y[0]]?1.5:0)+(Math.abs(o.d)>2?2.5:0);
      if(d>m){m=d;j=i}}
    if(j<0||m<SOGLIE[o.k])break;
    var e=su[S.t[j][1]];fatti.push(cambia(S,j,e,S.t[j][1],t));B.splice(B.indexOf(e),1);
  }
  if(fatti.length)S.w--;return fatti;
}
/* cambio che segue la scelta di gioco: per attaccare più uomini avanti, per difendere più uomini dietro, per l'equilibrio si torna all'assetto di partenza.
   Restituisce {i, g, p} oppure null */
function tattico(rosa,I,S,t,att){
  var v=verso(att),torna=!v;if(torna)v=S.s[0]>.5?-1:S.s[0]<-.5?1:0;
  if(!v||S.r<1||S.w<1||S.s[0]*v>(torna?0:1.7))return null; /* al massimo due spostamenti nello stesso verso */
  var B=panchina(rosa,S),c=[],M={D:3,C:2,A:1};
  (v>0?[["D","A",2],["C","A",1],["D","C",0]]:[["A","D",2],["A","C",1],["C","D",1]]).forEach(function(k){
    if(conta(S,k[0])<=M[k[0]])return;
    S.t.forEach(function(x,i){if(x[1]!==k[0]||x[2]>0)return;var q=Rosa.oggi(I[x[0]],x[1])-fiato(I[x[0]],x[2],t);
      B.forEach(function(b){if(b.r===k[1])c.push({i:i,g:b,p:k[1],v:Rosa.oggi(b,k[1])-q+k[2]})})})});
  var m=migliore(c,function(y){return y.v});return m&&m.v>-5?m.x:null;
}
/* dopo un rosso o un infortunio senza cambio: ci vuole un portiere e almeno tre difensori */
function ripara(rosa,I,S,t){
  var fatti=[],B,i,m,k;
  function peggiore(ruoli){var b=migliore(S.t.map(function(x,i){return i}).filter(function(i){return ruoli.indexOf(S.t[i][1])>=0}),function(i){return -Rosa.oggi(I[S.t[i][0]],S.t[i][1])+fiato(I[S.t[i][0]],S.t[i][2],t)});return b?b.x:-1}
  if(!conta(S,"P")){
    B=panchina(rosa,S).filter(function(g){return g.r==="P"});i=peggiore(conta(S,"A")>1?["A"]:["C","A"]);if(i<0)i=0;
    if(S.r>0&&B.length){m=migliore(B,function(g){return Rosa.oggi(g,"P")});fatti.push(cambia(S,i,m.x,"P",t))}
    else S.t[i]=[S.t[i][0],"P",S.t[i][2]]; /* un giocatore di movimento tra i pali */
  }
  if(conta(S,"D")<3&&S.r>0){
    B=panchina(rosa,S).filter(function(g){return g.r==="D"});k=conta(S,"A")>1?["A"]:["C"];i=peggiore(k);
    if(B.length&&i>=0){m=migliore(B,function(g){return Rosa.oggi(g,"D")});fatti.push(cambia(S,i,m.x,"D",t))}
  }
  return fatti;
}
/* infortunato fuori: entra il migliore per quel posto; senza cambi si resta in meno */
function esceMale(rosa,I,S,i,t){
  var p=S.t[i][1],B=panchina(rosa,S).filter(function(g){return (g.r==="P")===(p==="P")});
  if(S.r>0&&B.length)return [cambia(S,i,migliore(B,function(g){return Rosa.oggi(g,p)}).x,p,t)];
  togli(S,i,t);return ripara(rosa,I,S,t);
}
/* minuti giocati, in parti di 90' */
function parte(da,a){return Math.round(1e3*Math.max(.01,(min(a)-min(da))/Stat.DUR))/1e3}
function giocato(S,fine){var o={},i;for(i=0;i<S.u.length;i++)o[S.u[i][0]]=parte(S.u[i][2],S.u[i][3]);for(i=0;i<S.t.length;i++)o[S.t[i][0]]=parte(S.t[i][2],fine);return o}
/* fine partita per una rosa: voti, morale, squalifiche, fatica e infortuni.
   p = {gf, gs, lf, ls, avv, gol:[id], es:[id], am:[id], inf: {id:settimane} o undefined, fine, lega: solo in campionato, pg} */
function registra(rosa,S,p,r){
  var q=giocato(S,p.fine),I=indice(rosa),ids=[],f={t:[]};
  S.u.concat(S.t).forEach(function(x){var id=x[0];ids.push(id);if(q[id]>=.2||p.gol.indexOf(id)>=0||p.es.indexOf(id)>=0)f.t.push({g:I[id],p:x[1]})}); /* sotto i 18 minuti niente voto */
  var voti=p.voti?Rosa.segnaVoti(rosa,p.voti,p.gol):Rosa.daiVoti(f,{gf:p.gf,gs:p.gs,lf:p.lf,ls:p.ls,marcatori:p.gol,espulsi:p.es,avv:p.avv},r);
  Rosa.aggiornaMorale(rosa,{punti:p.gf>p.gs?3:p.gf===p.gs?1:0,attesi:Rosa.puntiAttesi(p.lf,p.ls),titolari:ids,voti:voti});
  if(p.lega)Rosa.squalifiche(rosa,{espulsi:p.es,ammoniti:p.am,lega:p.lega,pg:p.pg},r);
  Rosa.fatica(rosa,q,r,p.inf);
  return voti;
}

/* ---- partita a tratti (W.live) ---- */
function lati(v){return [["h",v.campo&&v.campo.h],["a",v.campo&&v.campo.a]]}
/* lega = id della lega per la frequenza dei cartellini, "eu" in coppa */
function entra(W,v,h,a,lega,gen){
  var r=gen("campo"),c=[["h",rosaDi(W,h)],["a",rosaDi(W,a)]];v.campo={h:null,a:null};v.rossi=[];v.gialli=[];v.inf=[];
  c.forEach(function(x){if(!x[1])return;var S=v.campo[x[0]]=schiera(x[1],r),f=formazione(indice(x[1]),S,0);
    Rosa.espulsioni(f,lega,r).forEach(function(y){v.rossi.push({t:y.t,c:x[0],g:y.id,u:y.u})});
    Rosa.ammonizioni(f,lega,r,true).forEach(function(y){v.gialli.push({t:y.t,c:x[0],g:y.id})});
    Rosa.infortuni(f,r).forEach(function(y){v.inf.push({t:y.t,c:x[0],g:y.id,s:y.s})})});
  ordina(v);
}
function ordina(v){[v.rossi,v.gialli,v.inf].forEach(function(l){l.sort(function(a,b){return a.t-b.t})})}
/* supplementari: un cambio in più e i cartellini di mezz'ora */
function supplementari(W,v,gen){
  var r=gen("campo2");
  lati(v).forEach(function(x){var S=x[1];if(!S)return;S.r++;S.w++;var f=formazione(indice(rosaDi(W,S.n)),S,1);
    Rosa.espulsioni(f,"eu",r).forEach(function(y){if(r()<1/3&&v.rossi.length<8)v.rossi.push({t:+(1+y.t/3).toFixed(4),c:x[0],g:y.id,u:y.u})});
    Rosa.ammonizioni(f,"eu",r,true).forEach(function(y){if(r()<1/3)v.gialli.push({t:+(1+y.t/3).toFixed(4),c:x[0],g:y.id})});S.q=[+(1.02+.12*r()).toFixed(4),+(1.18+.1*r()).toFixed(4)]});
  ordina(v);
}
/* moltiplicatori [casa, ospiti] dei ritmi di gol al tempo t */
function effetti(W,v,t){
  if(!v.campo)return [1,1];
  var d=lati(v).map(function(x){return x[1]?scarti(indice(rosaDi(W,x[1].n)),x[1],t):[0,0]});
  return [Math.exp((d[0][0]-d[1][1])/40),Math.exp((d[1][0]-d[0][1])/40)];
}
/* prossimo fatto da trattare entro lim: rosso possibile, infortunio, momento dei cambi */
function prossimo(v,fine){
  if(!v.campo)return null;var b=null;
  function prova(t,k,x,c){if(t<=fine&&(!b||t<b.t))b={t:t,k:k,x:x,c:c}}
  v.rossi.forEach(function(x){if(!x.ok)prova(x.t,"rosso",x,x.c)});
  v.inf.forEach(function(x){if(!x.ok)prova(x.t,"inf",x,x.c)});
  lati(v).forEach(function(x){if(x[1]&&x[1].q.length)prova(x[1].q[0],"cambi",null,x[0])});
  return b;
}
function evento(v,I,t,k,c,id,altro){var e={t:t,k:k,c:c,g:id,n:I[id].n};if(altro){e.e=altro;e.x=I[altro].n}v.ev.push(e)}
function mostra(v,I,t,c,l){l.forEach(function(x){evento(v,I,t,"cambio",c,x.g,x.e)})}
function ammoniti(v,c){var o={};v.gialli.forEach(function(x){if(x.ok===1&&x.c===c)o[x.g]=1});return o}
/* esegue il fatto x al tempo t. d = vantaggio di casa, att = {h, a} atteggiamenti, mia = lato dell'utente. Vero se la partita si ferma */
function fatto(W,v,x,t,d,att,mia){
  var S=v.campo[x.c],rosa=rosaDi(W,S.n),I=indice(rosa),s=x.c==="h"?d:-d,chi,i;
  if(x.k==="cambi"){var k=t>1?2:3-S.q.length;S.q.shift();
    mostra(v,I,t,x.c,ordinari(rosa,I,S,t,{k:k,d:s,att:att[x.c],am:ammoniti(v,x.c),tieni:x.c===mia&&k<2?1:0}));return false} /* all'utente resta un cambio per quando decide lui */
  chi=x.k==="rosso"?alPosto(S,x.x.g):x.x.g;i=-1;S.t.forEach(function(y,j){if(y[0]===chi)i=j});
  if(i<0||x.k==="rosso"&&!Rosa.scatta(x.x,s)){x.x.ok=-1;return false}
  x.x.ok=1;x.x.g=chi;
  if(x.k==="rosso"){evento(v,I,t,"rosso",x.c,chi);togli(S,i,t);mostra(v,I,t,x.c,ripara(rosa,I,S,t));return true}
  evento(v,I,t,"infortunio",x.c,chi);mostra(v,I,t,x.c,esceMale(rosa,I,S,i,t));return false;
}
/* gialli fino al tempo t: nessuna pausa. Se il giocatore è già uscito, il giallo tocca a chi è entrato per lui */
function gialli(W,v,t){
  if(!v.campo)return;
  v.gialli.forEach(function(x){if(x.ok||x.t>t)return;var S=v.campo[x.c],chi=alPosto(S,x.g);if(!chi||ammoniti(v,x.c)[chi]){x.ok=-1;return}
    x.ok=1;x.g=chi;evento(v,indice(rosaDi(W,S.n)),x.t,"giallo",x.c,chi)});
}
/* chi segna un gol di c al tempo t: {g, n} o null se la squadra non ha rosa */
function marcatore(W,v,c,t,r){var S=v.campo&&v.campo[c];if(!S)return null;var I=indice(rosaDi(W,S.n)),id=Rosa.marcatori(formazione(I,S,t),1,r)[0];return {g:id,n:I[id].n}}
/* cambio suggerito alla squadra dell'utente se passa all'atteggiamento att, senza farlo: {esce:{id,n,p,v}, entra:{…}} o null */
function proposta(W,v,c,t,att){
  var S=v.campo&&v.campo[c];if(!S)return null;var rosa=rosaDi(W,S.n),I=indice(rosa),x=tattico(rosa,I,S,t,att);if(!x)return null;
  var e=I[S.t[x.i][0]],p=S.t[x.i][1];return {esce:{id:e.id,n:e.n,p:p,v:Math.round(Rosa.oggi(e,p)-fiato(e,S.t[x.i][2],t))},entra:{id:x.g.id,n:x.g.n,p:x.p,v:Math.round(Rosa.oggi(x.g,x.p))}};
}
function tattica(W,v,c,t,att){
  var S=v.campo&&v.campo[c];if(!S)return false;var rosa=rosaDi(W,S.n),I=indice(rosa),x=tattico(rosa,I,S,t,att);if(!x)return false;
  S.w--;mostra(v,I,t,c,[cambia(S,x.i,x.g,x.p,t,true)]);return true;
}
/* ---- pagelle della partita seguita ---- */
/* forza delle avversarie {h, a}: quella che affronta la squadra di casa e quella che affronta l'ospite */
function avversarie(W,v){
  function f(t){return E.forza(t)+(t.oa+t.od)/2||E.forza(t)}var H,A;
  if(v.eu){var I=Coppe.indice(W);H=I[v.eu.h].t;A=I[v.eu.a].t}else{var l=W.leghe[v.id],m=l.cal[v.g][v.k];H=l.teams[m.h];A=l.teams[m.a]}
  return {h:f(A),a:f(H)};
}
function blocco(m){return m<75?m/15:m<=Stat.DUR?5+(m-75)/19:6+(m-Stat.DUR)/15}
/* chi ha giocato nel lato c fino al tempo t, con il voto a ogni blocco di 15 minuti. gen(chiave) = generatore della partita.
   {n, modulo, g: [{id, n, r, da, a, per, gol, am, es, inf, v: [[minuto, voto o null]]}], p: [panchina {n, r}]}; per = id di chi ha sostituito, a = null se è in campo.
   La giornata di ognuno è un numero casuale per blocco: il voto cammina, ma è già scritto e un salvataggio non lo cambia */
function pagella(W,v,c,t,gen){
  var S=v.campo&&v.campo[c];if(!S)return null;
  var rosa=rosaDi(W,S.n),I=indice(rosa),avv=avversarie(W,v)[c],io=c==="h",lf=io?v.st.lh:v.st.la,ls=io?v.st.la:v.st.lh,ora=min(t);
  var tagli=FINE.map(min).concat(v.sup?[Stat.DUR+15,Stat.DUR+30]:[]).filter(function(x){return x<ora-1e-6});if(ora>0)tagli.push(ora);
  var gol=v.ev.filter(function(e){return e.k==="gol"}).map(function(e){return {m:min(e.t),c:e.c,g:e.g}}),per={};
  S.u.forEach(function(x){if(x[4])per[x[4]]=x[0]});
  function mie(l,id){return l.some(function(x){return x.c===c&&x.g===id&&x.ok===1})}
  var g=S.u.map(function(x){return [x[0],x[1],x[2],x[3]]}).concat(S.t.map(function(x){return [x[0],x[1],x[2],null]})).map(function(x){
    var G=I[x[0]],da=min(x[2]),a=x[3]===null?null:min(x[3]),es=mie(v.rossi,x[0]),r=gen("voti"+x[0]),z=[],i;for(i=0;i<8;i++)z.push(Rosa.gauss(r));
    function voto(m){
      var fino=a===null?m:Math.min(a,m),d=(fino-da)/Stat.DUR,o={gf:0,gs:0,lf:lf*d,ls:ls*d,d:d,gol:0,rosso:es&&a<=m,avv:avv},s=0;if(fino<=da+1e-6)return null;
      gol.forEach(function(y){if(y.m>fino+1e-6||da>0&&y.m<=da+1e-6)return;if(y.c===c)o.gf++;else o.gs++;if(y.c===c&&y.g===x[0])o.gol++});
      /* meno di 18 minuti: senza voto, tranne chi segna, chi viene espulso e i titolari ancora in campo */
      if(d<.2&&!o.gol&&!o.rosso&&!(da===0&&fino===m&&m<18.8))return null;
      for(i=0;i<8;i++)s+=z[i]*Math.max(0,Math.min(blocco(fino),i+1)-Math.max(blocco(da),i))/Math.sqrt(6);
      return Rosa.votoOra(G,x[1],o,s);
    }
    return {id:x[0],n:G.n,r:x[1],da:da,a:a,per:per[x[0]]||"",gol:gol.filter(function(y){return y.c===c&&y.g===x[0]}).map(function(y){return y.m}),am:mie(v.gialli,x[0]),es:es,inf:mie(v.inf,x[0]),
      v:tagli.map(function(m){return [m,voto(m)]})};
  });
  return {n:S.n,modulo:S.m,g:g,p:panchina(rosa,S).map(function(y){return {n:y.n,r:y.r}})};
}
/* voti finali {h: {id: voto}, a}, da registrare a partita chiusa */
function votiFinali(W,v,gen){var o={};["h","a"].forEach(function(c){var p=pagella(W,v,c,v.sup?4/3:1,gen);o[c]={};if(p)p.g.forEach(function(x){var y=x.v[x.v.length-1][1];if(y!==null)o[c][x.id]=y})});return o}
/* partita dell'utente finita: aggiorna le due rose. lega e pg solo in campionato; s = [gol casa, gol ospiti] */
function chiudi(W,v,s,forze,lega,pg,r){
  lati(v).forEach(function(x,k){if(!x[1])return;var c=x[0];
    function miei(l){return l.filter(function(z){return z.c===c&&z.ok===1})}function id(z){return z.g}
    var inf={};miei(v.inf).forEach(function(z){inf[z.g]=z.s});
    registra(rosaDi(W,x[1].n),x[1],{gf:s[k],gs:s[1-k],lf:k?v.st.la:v.st.lh,ls:k?v.st.lh:v.st.la,avv:forze[1-k],gol:v.ev.filter(function(e){return e.k==="gol"&&e.c===c&&e.g}).map(id),
      es:miei(v.rossi).map(id),am:miei(v.gialli).map(id),inf:inf,voti:v.voti&&v.voti[c],fine:v.sup?4/3:1,lega:lega,pg:pg},r)});
}

/* ---- le partite tra gli altri: risultato già deciso ---- */
function aCoseFatte(rosa,lega,p,r){
  var S=schiera(rosa,r),I=indice(rosa),f=formazione(I,S,0),camp=lega!=="eu",l=[],am={},es=[],gia=[],gol=[],i;
  Rosa.espulsioniDopo(f,lega,p.gf,p.gs,r).forEach(function(x){l.push({t:x.t,k:"r",g:x.id})});
  Rosa.ammonizioniDopo(f,lega,p.gf,p.gs,r,true).forEach(function(x){l.push({t:x.t,k:"g",g:x.id})});
  for(i=0;i<p.gf;i++)l.push({t:r(),k:"o"});S.q.forEach(function(t,k){l.push({t:t,k:"c",n:k})});
  l.sort(function(a,b){return a.t-b.t}).forEach(function(x){
    var d=Math.round((p.gf-p.gs)*x.t),att=x.t<.78?"e":d>0?"d":d===-1?"o":"e",chi;
    if(x.k==="c"){if(x.n===2&&att!=="e"){var q=tattico(rosa,I,S,x.t,att);if(q){S.w--;cambia(S,q.i,q.g,q.p,x.t,true)}}ordinari(rosa,I,S,x.t,{k:x.n,d:d,att:att,am:am});return}
    if(x.k==="o"){gol.push(Rosa.marcatori({t:S.t.map(function(y){return {g:I[y[0]],p:y[1]}})},1,r)[0]);return}
    chi=alPosto(S,x.g);if(!chi)return;
    if(x.k==="g"){if(!am[chi]){am[chi]=1;gia.push(chi)}return}
    es.push(chi);S.t.forEach(function(y,j){if(y[0]===chi)i=j});togli(S,i,x.t);ripara(rosa,I,S,x.t)});
  registra(rosa,S,{gf:p.gf,gs:p.gs,lf:p.lf,ls:p.ls,avv:p.avv,gol:gol,es:es,am:gia,fine:1,lega:camp?lega:undefined,pg:p.pg},r);
  return S;
}

/* ---- le rose nella stagione ---- */

/* crea le rose che mancano: all'inizio della carriera, o in un salvataggio senza rose */
function assicura(W,LEGHE){
  if(W.rose)return;W.rose={};W.pr=2*W.sett+1;
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){W.rose[t.n]=nuova(W,LEGHE,id,t);t.fa*=FORMA_STAG;t.fd*=FORMA_STAG});
  forze(W);
}
function nuova(W,LEGHE,id,t){return Rosa.genera(t,LEGHE[id].country,World.gen(W,"rosa",t.n),World.RISERVE[t.n]?{giovani:true}:undefined)}
/* porta nel motore la forza di chi può giocare oggi: t.oa e t.od sono gli scarti dalla forza piena, usati da World.inForma.
   Chi non ha una rosa riceve lo scarto medio, altrimenti nelle coppe sarebbe avvantaggiato */
function forze(W){
  var n=0,s=0,id;
  for(id in W.leghe)W.leghe[id].teams.forEach(function(t){var y=calcola(W.rose[t.n]),f=y.x;oggi_.set(W.rose[t.n],y);t.oa=Math.round(100*(f.attAbs-t.attAbs))/100;t.od=Math.round(100*(f.difAbs-t.difAbs))/100;s+=t.oa+t.od;n+=2});
  s=+(s/n).toFixed(2);function m(t){t.oa=t.od=s}
  for(id in W.fuori)W.fuori[id].forEach(m);if(W.eu)for(id in W.eu.est)W.eu.est[id].forEach(m);
}
/* vigilia di un turno: mezza settimana di riposo per tutti, poi le forze del giorno. k = 2 x settimana (coppe) o 2 x settimana + 1 (campionato) */
function prepara(W,k){if(W.pr>=k)return;while(W.pr<k){W.pr++;for(var n in W.rose){Rosa.riposo(W.rose[n]);oggi_.delete(W.rose[n])}}if(k%2||W.eu&&W.eu.sett<k/2&&Coppe.partite(W,k/2).length)forze(W)}
/* turno di coppa della settimana s, se non è già stato giocato. esito e v: partita dell'utente */
function coppa(W,s,esito,v){
  if(!W.rose){if(W.eu)while(W.eu.sett<s)Coppe.gioca(W,W.eu.sett+1===s?esito:undefined);return}
  prepara(W,2*s);if(!W.eu)return;
  while(W.eu.sett<s){
    var q=W.eu.sett+1,L=Coppe.partite(W,q),I=L.length?Coppe.indice(W):null,x=L.map(function(m){return Coppe.attesi(I,m.h,m.a,m.neutro)}),f=function(n){var t=I[n].t;return E.forza(t)+(t.oa+t.od)/2||E.forza(t)};
    var avv=L.map(function(m){return [f(m.h),f(m.a)]}),mia=-1;L.forEach(function(m,k){if(esito&&q===s&&m.h===esito.h&&m.a===esito.a)mia=k});
    Coppe.gioca(W,q===s?esito:undefined);
    L.forEach(function(m,k){
      var r=World.gen(W,"campo","eu",q,m.c,m.t,m.p,k),R=[rosaDi(W,m.h),rosaDi(W,m.a)];if(!R[0]&&!R[1])return;
      if(k===mia){chiudi(W,v,[esito.gh+(esito.s?esito.s[0]:0),esito.ga+(esito.s?esito.s[1]:0)],avv[k],undefined,0,r);return}
      var b=m.t==="FC"?null:Coppe.trovaB(W,m.c,m.t,m.p).g[m.k],y=b?m.leg===2?b.r2:b.r1:W.eu.ed.fase[m.c].ris[m.g][m.k];
      R.forEach(function(z,j){if(z)aCoseFatte(z,"eu",{gf:y[j],gs:y[1-j],lf:x[k][j],ls:x[k][1-j],avv:avv[k][1-j]},r)})});
  }
}
/* una settimana del mondo con le rose: prende il posto di World.settimana. esito e v: partita di campionato dell'utente */
function settimana(W,LEGHE,esito,v){
  if(!W.rose)return World.settimana(W,LEGHE,esito);
  if(W.sett>=World.SETT)return false;
  var s=W.sett+1,att={};coppa(W,s);prepara(W,2*s+1);
  Object.keys(W.leghe).forEach(function(id){var l=W.leghe[id];if(l.played>=l.cal.length||l.sett[l.played]!==s)return;
    att[id]=l.cal[l.played].map(function(m){var H=l.teams[m.h],A=l.teams[m.a];return [E.expected(World.inForma(H),World.inForma(A),{mu:LEGHE[id].mu,homeRatio:LEGHE[id].homeRatio}),[E.forza(H)+(H.oa+H.od)/2,E.forza(A)+(A.oa+A.od)/2]]})});
  if(!World.settimana(W,LEGHE,esito))return false;
  Object.keys(att).forEach(function(id){var l=W.leghe[id],g=l.played-1;
    l.cal[g].forEach(function(m,k){var r=World.gen(W,"campo",id,g,k),x=att[id][k];
      if(v&&esito&&esito.id===id&&esito.k===k&&v.campo){chiudi(W,v,[m.gh,m.ga],x[1],id,g+1,r);return}
      [[m.h,m.gh,m.ga],[m.a,m.ga,m.gh]].forEach(function(y,j){aCoseFatte(rosaDi(W,l.teams[y[0]].n),id,{gf:y[1],gs:y[2],lf:x[0][j],ls:x[0][1-j],avv:x[1][1-j],pg:g+1},r)})})});
  return true;
}
/* annata nuova, dopo World.prossima: un anno in più, ritiri, giovani e pochi cambi. Chi entra nelle serie riceve una rosa, chi esce la perde */
function annata(W,LEGHE){
  if(!W.rose)return;var R={};
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){var r=World.gen(W,"rosa",t.n),x=rosaDi(W,t.n);
    R[t.n]=x?Rosa.riallinea(Rosa.invecchia(x,r).rosa,t,r).rosa:nuova(W,LEGHE,id,t);t.fa*=FORMA_STAG;t.fd*=FORMA_STAG});
  W.rose=R;W.pr=1;forze(W);
}

/* ---- controllo dei dati letti da file: null se va bene ---- */
function controlla(W){
  var R=W.rose,v=W.live,n=0,id,i;if(R===undefined)return v&&v.campo?"rose mancanti":null;
  function num(x){return typeof x==="number"&&isFinite(x)}function int(x,a,b){return num(x)&&x===Math.floor(x)&&x>=a&&x<=b}function tempo(x){return num(x)&&x>=0&&x<=1.3334}
  if(!R||typeof R!=="object"||Array.isArray(R)||!int(W.pr,0,2*World.SETT+3))return "rose non valide";
  for(id in W.leghe)for(i=0;i<W.leghe[id].teams.length;i++){var t=W.leghe[id].teams[i],x=rosaDi(W,t.n);n++;if(!x||x.n!==t.n||Rosa.controlla(x).length)return "rosa di "+t.n+" non valida"}
  if(Object.keys(R).length!==n)return "rose non valide";
  if(!v||!v.campo)return null;
  var C=v.campo;
  function lato(S,nome){
    if(S===null)return !rosaDi(W,nome);var r=rosaDi(W,S.n);if(!r||S.n!==nome||r.modulo!==S.m)return false;var I=indice(r),vis={};
    function uomo(y,k){if(!Array.isArray(y)||y.length!==k||!Object.prototype.hasOwnProperty.call(I,y[0])||vis[y[0]]||!/^[PDCA]$/.test(y[1])||!tempo(y[2]))return false;vis[y[0]]=1;return true}
    return Array.isArray(S.t)&&S.t.length>0&&S.t.length<=11&&S.t.every(function(y){return uomo(y,3)})&&Array.isArray(S.u)&&S.u.every(function(y){return uomo(y,5)&&tempo(y[3])&&(y[4]===""||Object.prototype.hasOwnProperty.call(I,y[4]))})
      &&int(S.r,0,CAMBI+1)&&int(S.w,0,FINESTRE+1)&&S.s.length===2&&S.s.every(num)&&S.f0.length===2&&S.f0.every(num)&&S.q.length<=3&&S.q.every(tempo);
  }
  var c=v.eu?[v.eu.h,v.eu.a]:(function(){var m=W.leghe[v.id].cal[v.g][v.k],T=W.leghe[v.id].teams;return [T[m.h].n,T[m.a].n]})();
  if(!lato(C.h,c[0])||!lato(C.a,c[1]))return "formazione in campo non valida";
  function carta(max,k){return function(l){return Array.isArray(l)&&l.length<=max&&l.every(function(x){return (x.c==="h"||x.c==="a")&&C[x.c]&&tempo(x.t)&&indice(rosaDi(W,C[x.c].n))[x.g]&&(x.ok===undefined||x.ok===1||x.ok===-1)&&(!k||num(x[k]))})}}
  if(!carta(8,"u")(v.rossi)||!carta(44)(v.gialli)||!carta(22,"s")(v.inf)||!v.inf.every(function(x){return int(x.s,1,34)}))return "cartellini non validi";
  return null;
}
return {assicura:assicura,settimana:settimana,coppa:coppa,prepara:prepara,annata:annata,controlla:controlla,entra:entra,supplementari:supplementari,effetti:effetti,prossimo:prossimo,fatto:fatto,gialli:gialli,marcatore:marcatore,
  proposta:proposta,tattica:tattica,pagella:pagella,votiFinali:votiFinali,rosaDi:rosaDi,schiera:schiera,aCoseFatte:aCoseFatte,giocato:giocato,fiato:fiato,config:function(o){if("PESO_FORMA" in o)PESO_FORMA=o.PESO_FORMA;if("STANCO" in o)STANCO=o.STANCO;if("TIPICO" in o)TIPICO=o.TIPICO}};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./rosa.js"):Rosa,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat);
if(typeof module!=="undefined")module.exports=Campo;
