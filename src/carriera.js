/* Carriera dell'utente: squadra scelta, partita a tratti, atteggiamento, obiettivo della società, fiducia, esonero e offerte.
   Stato in W.mio (carriera) e W.live (partita in corso), salvati insieme al mondo. Nessun accesso alla pagina. */
var Carriera=(function(E,World,Stat,Coppe,Campo,Spareggi,Finanze,Affari,Manager,Agenda,Direttore,Elo){
"use strict";
/* effetto dell'atteggiamento: [ritmo dei propri gol, ritmo di quelli avversari]. Tarato con carriera_test.js:
   adattarsi alla situazione vale 2-4 punti a stagione, ripetere sempre la stessa scelta non rende */
/* [gol propri, gol avversari]. Ogni scelta ha il suo momento (dall'utente, 1 gennaio 2027: prima difensivo toglieva il 35% ai propri gol e solo il 18% agli altri, e non conveniva mai): difensivo giova a chi è sfavorito o avanti, offensivo a chi insegue; a parità di forze e di punteggio costano poco tutti e due */
var ATT={e:[1,1],o:[1.27,1.34],d:[0.66,0.68]};
/* quota dei gol per quarto d'ora: più gol nella ripresa, soprattutto nel finale */
var QUOTE=[0.135,0.145,0.165,0.16,0.175,0.22], FINE=[];QUOTE.reduce(function(a,q,i){return FINE[i]=i===5?1:a+q},0);
var FID0=60, FID_NUOVA=55, FID_MIN=20, GIUD=.5;

function minuto(t){var i=0;while(i<5&&t>FINE[i])i++;var a=i?FINE[i-1]:0,m=i*15+(t-a)/(FINE[i]-a)*(i===5?19:15);m=Math.max(1,Math.ceil(m));return m>90?"90+"+(m-90):String(m)}
function trova(W,n){for(var id in W.leghe)for(var i=0;i<W.leghe[id].teams.length;i++)if(W.leghe[id].teams[i].n===n)return {id:id,i:i};return null}

/* ---- obiettivo della società ---- */
/* probabilità di ogni piazzamento, giocando la stagione 200 volte senza interventi */
function piazzamenti(W,LEGHE,id,i){
  var L=LEGHE[id],l=W.leghe[id],T=l.teams,n=T.length,r=World.gen(W,id,"obiettivo"),d=[],N=200,k;for(k=0;k<n;k++)d.push(0);
  if(l.played&&!W.fine){ /* a stagione in corso si parte dai punti già fatti */
    var fatte=[],resto=[];l.cal.forEach(function(g,j){(j<l.played?fatte:resto).push.apply(j<l.played?fatte:resto,g)});
    for(k=0;k<N;k++)E.ordina(E.standings(n,fatte.concat(resto.map(function(m){var H=T[m.h],A=T[m.a],e=E.expected(H,A,{mu:L.mu,homeRatio:L.homeRatio}),s=E.sampleScore(e[0],e[1],r,undefined,undefined,E.edge(H,A));return {h:m.h,a:m.a,gh:s[0],ga:s[1]}})),L.rule),L.formula,L.formula==="gironi"||l.played>=E.prima(n,L.formula)?l.gr:null).forEach(function(x,p){if(x.i===i)d[p]+=1/N});
    return d.map(function(x){return +x.toFixed(3)});
  }
  for(k=0;k<N;k++){var f=E.seasonForm(T,r,L.sigma);
    E.stagione({teams:T,formula:L.formula,est:L.est,rule:L.rule},r,function(h,a){var e=E.expected(f[h],f[a],{mu:L.mu,homeRatio:L.homeRatio});return E.sampleScore(e[0],e[1],r,undefined,undefined,E.edge(f[h],f[a]))}).forEach(function(x,p){if(x.i===i)d[p]+=1/N});}
  return d.map(function(x){return +x.toFixed(3)});
}
function traguardi(L,R,n,due,Z){
  var o=[{p:1,t:R.titolo?"Chiudere in testa alla classifica":"Vincere il campionato"}];
  if(due&&!R.su)o.push({p:2,t:"Arrivare almeno secondi"});
  if(R.su){o.push({p:R.su,t:"Promozione diretta"});o.push({p:L.zones[1].to,t:R.sfida==="terza"?"Arrivare almeno allo spareggio promozione":"Arrivare ai playoff"})}
  else Z.forEach(function(z){if(z.to>1)o.push({p:z.to,t:"Qualificarsi per: "+z.label})});
  if(!R.su&&!R.giu)o.push({p:4,t:"Finire tra le prime quattro"});
  o.push({p:Math.floor(n/2),t:"Finire nella prima metà della classifica"});
  if(R.giu||R.spar)o.push({p:n-R.giu-(R.pout?2:R.spar?1:0),t:R.pout?"Salvarsi senza passare dai playout":R.spar?"Salvarsi senza passare dallo spareggio":"Salvarsi",salvezza:true});
  o.push({p:n-1,t:"Non arrivare ultimi"});
  return o.sort(function(a,b){return a.p-b.p}).filter(function(x,i,a){return !i||x.p>a[i-1].p});
}
/* sal: salute dei conti già nota, facoltativa. all = modalità Allenatore: ai club più forti di ogni campionato (circa il 15%) si chiede di puntare in alto, qualunque siano i conti */
function obiettivo(W,LEGHE,n,sal,all){
  var q=trova(W,n),L=LEGHE[q.id],d=piazzamenti(W,LEGHE,q.id,q.i),T=W.leghe[q.id].teams,big=!!all&&T.filter(function(t){return E.forza(t)>E.forza(T[q.i])}).length<Math.max(1,Math.round(.15*T.length)),o=traguardi(L,World.REGOLE[q.id],d.length,big,Coppe.zone(W,q.id,L)),g=Manager.progetto(W,LEGHE,n,sal),min=big?Manager.PROG[g.k="alto"].p:Manager.PROG[g.k].p,i;
  function pr(p){var s=0;for(var k=0;k<p;k++)s+=d[k];return s}
  for(i=0;i<o.length;i++)if(pr(o[i].p)>=min||(o[i].salvezza&&pr(o[i].p)>=(W.leghe[q.id].played&&!W.fine?.08:.2)))break;
  if(i===o.length)i--;var x={pos:o[i].p,testo:o[i].t,dist:d,prog:g};if(big)x.pn=obiettivo(W,LEGHE,n,sal).pos;
  return x;
}
/* chi = {nome, naz} del manager, facoltativo */
function scegli(W,LEGHE,n,chi){
  if(!trova(W,n))return false;
  Campo.assicura(W,LEGHE);W.live=null;if(W.mio)Campo.imposta(W,W.mio.n,null);
  W.mio={n:n,fid:FID0,ob:obiettivo(W,LEGHE,n,undefined,!!chi&&chi.gest==="all"),att:"e",regole:{avanti:false,sotto:false,cambi:true},pausaGol:true,storia:[],fine:null,man:Manager.nuovo(W,n,chi)};Manager.arriva(W,FID0,true);Finanze.assicura(W,LEGHE);Direttore.settimana(W,LEGHE);return true;
}

/* ---- partita ---- */
/* prossima partita dell'utente: {id,g,k,m,sett,slot,casa}, oppure una gara di coppa o di spareggio se viene prima: {id,eu:gara,g,k,sett,slot,casa}.
   slot = 2 x settimana se si gioca a metà settimana, +1 nel fine settimana */
function prossimaPartita(W){
  var P=diLega(W),n=W.mio.n,e=Coppe.prossima(W,n),s=Spareggi.prossima(W,n);
  if(s&&!(e&&2*e.sett<=s.slot))return {id:trova(W,n).id,eu:s,g:s.slot,k:s.k,casa:s.h===n,sett:s.sett,slot:s.slot};
  if(e&&(!P||2*e.sett<=P.slot))return {id:trova(W,n).id,eu:e,g:e.sett,k:e.k,casa:e.h===n,sett:e.sett,slot:2*e.sett};
  return P;
}
function diLega(W){
  var q=trova(W,W.mio.n);if(!q)return null;var l=W.leghe[q.id];if(l.played>=l.cal.length)return null;
  for(var r=l.played;r<l.cal.length;r++){var g=l.cal[r];for(var k=0;k<g.length;k++)if(g[k].h===q.i||g[k].a===q.i)return {id:q.id,g:r,k:k,m:g[k],casa:g[k].h===q.i,sett:l.sett[r],slot:World.quando(l,r)}}
  return null;
}
/* rosa, formazione prevista e disponibilità della squadra dell'utente per la prossima partita (Campo.squadra) e l'avversaria.
   prova = {m, t} facoltativo: come sarebbe con quella scelta. Non modifica nulla */
function rosa(W,prova){var q=trova(W,W.mio.n),P=prossimaPartita(W),o=q&&Campo.squadra(W,W.mio.n,P?P.slot:W.pr,q.id,W.leghe[q.id].played,prova,P?P.eu?1:0:undefined);
  if(o){o.avv=P?P.eu?P.eu.h===o.n?P.eu.a:P.eu.h:W.leghe[P.id].teams[P.casa?P.m.a:P.m.h].n:""}
  return o}
/* formazione scelta a mano (Campo.imposta): resta valida finché l'utente non la cambia. m null = di nuovo automatica. null se va bene, altrimenti il motivo */
/* gli stessi undici nei posti di un altro modulo, ognuno dove rende di più */
function riordina(W,m,ids){return Campo.riordina(W,W.mio.n,m,ids)}
function schiera(W,m,ids){return Campo.imposta(W,W.mio.n,m,ids)}
/* in affitto (requisiti dello stadio, finanze.js) il vantaggio del campo si riduce a un terzo. Solo per le gare in casa dell'utente */
function fuoriCasa(W,LEGHE,P){return P.casa&&!(P.eu&&P.eu.neutro)&&!!Finanze.affitto(W,LEGHE,P.eu?{eu:P.eu}:{})}
function attesiEu(W,m,af){var I=Coppe.indice(W),e=Coppe.attesi(I,m.h,m.a,m.neutro,m.c);if(!af)return e;var z=Coppe.attesi(I,m.h,m.a,true,m.c);return [(e[0]+2*z[0])/3,(e[1]+2*z[1])/3]}
/* porta il mondo alla vigilia della partita e la fa cominciare */
function inizia(W,LEGHE){
  var P=prossimaPartita(W);if(!P||W.live||W.mio.eso)return false;
  Campo.assicura(W,LEGHE);while(W.sett<P.sett-1)Campo.settimana(W,LEGHE);
  if(P.eu&&!P.eu.slot){Campo.prepara(W,P.slot);return iniziaEuropa(W,P,LEGHE)}
  Campo.coppa(W,P.sett);if(P.slot%2)Campo.mezza(W,LEGHE);Campo.prepara(W,P.slot); /* le gare di metà settimana vengono prima: stancano chi gioca */
  if(P.eu)return iniziaEuropa(W,P,LEGHE);
  var l=W.leghe[P.id],H=l.teams[P.m.h],A=l.teams[P.m.a],L=LEGHE[P.id],af=fuoriCasa(W,LEGHE,P),e=E.expected(World.inForma(H),World.inForma(A),{mu:L.mu,homeRatio:af?1+(L.homeRatio-1)/3:L.homeRatio});
  W.live={id:P.id,g:P.g,k:P.k,casa:P.casa,st:E.liveInizio(e[0],e[1],World.gen(W,P.id,"mia"+P.g),E.edge(H,A)),att:W.mio.att,cpu:"e",passi:0,ev:[],tiri:[0,0],press:50,af:af?1:0,
    altre:World.turno(W,LEGHE,P.id).map(function(x,k){return minutiAltre(World.gen(W,P.id,"altre"+P.g,k),x)})};
  Campo.entra(W,W.live,H.n,A.n,P.id,genCampo(W));return true;
}
function iniziaEuropa(W,P,LEGHE){
  var m=P.eu,I=Coppe.indice(W),af=fuoriCasa(W,LEGHE,P),e=attesiEu(W,m,af),c="eu"+m.c;
  W.live={id:P.id,eu:m,g:P.g,k:P.k,casa:P.casa,st:E.liveInizio(e[0],e[1],World.gen(W,c,"mia"+P.g),E.edge(I[m.h].t,I[m.a].t)),att:W.mio.att,cpu:"e",passi:0,ev:[],tiri:[0,0],press:50,af:af?1:0,
    altre:Coppe.stessoTurno(W,m,m.sett).map(function(x,k){return minutiAltre(World.gen(W,c,"altre"+P.g,k),Coppe.risultato(W,I,x,m.sett))})};
  Campo.entra(W,W.live,m.h,m.a,"eu",genCampo(W));return true;
}
/* chiave dei generatori casuali della partita: la lega, o la coppa */
function chiave(v){return v.eu?"eu"+v.eu.c:v.id}
/* gli altri risultati sono già decisi: qui si dà solo un minuto a ogni gol, per i parziali */
function minutiAltre(r,x){var o=[],i;for(i=0;i<x[0]+x[1];i++)o.push({t:+r().toFixed(4),c:i<x[0]?"h":"a"});return o.sort(function(a,b){return a.t-b.t})}
/* l'avversaria ha solo due regole: nel finale attacca se perde, si chiude se è avanti di uno */
function sceltaCpu(d,t){return t<FINE[4]-1e-9?"e":d>0?"o":d===-1?"d":"e"}
/* statistiche della partita (partita_stat.js): casualità con chiavi proprie, non toccano il risultato */
function genStat(W){var v=W.live;return function(k){return World.gen(W,chiave(v),"stat"+v.g,k)}}
function genCampo(W){var v=W.live;return function(k){return World.gen(W,chiave(v),k+v.g)}}
/* gioca s (90 minuti o supplementari) fino a lim, a un gol o a un rosso. ora = dal tempo di s a quello della partita (0-4/3), suo = il contrario.
   Lungo la strada escono gialli, infortuni e cambi, senza fermarsi. Restituisce "h", "a", "rosso" o "" */
function gioca(W,s,lim,ora,suo,k,c,r,rg,solo){
  var v=W.live,mia=v.casa?"h":"a",chi0=solo?"":W.mio.regole.cambi===false?"-"+mia:mia; /* senza la regola "cambi" i cambi ordinari li fa solo l'utente */
  for(;;){
    var x=Campo.prossimo(v,ora(lim)),t=x?Math.max(s.t,Math.min(lim,suo(x.t))):lim,f=Campo.effetti(W,v,(ora(s.t)+ora(t))/2),chi=E.liveAvanti(s,t,r,k[0]*f[0],k[1]*f[1]);
    Campo.gialli(W,v,ora(s.t));if(chi){gol(W,chi,ora(s.t),rg);return chi}if(!x)return"";
    var q=totale(v);if(Campo.fatto(W,v,x,ora(s.t),q[0]-q[1],v.casa?{h:v.att,a:c}:{h:c,a:v.att},chi0,perStaff(W)))return"rosso";
  }
}
function gol(W,chi,t,rg){var v=W.live,e={t:t,k:"gol",c:chi,p:totale(v).join("-")},m=Campo.marcatore(W,v,chi,t,rg);for(var k in m)e[k]=m[k];v.ev.push(e)}
/* atteggiamento per il prossimo tratto. solo = nessuno a cui chiedere: il cambio che lo accompagna si fa da sé */
/* quello che serve allo staff dell'utente per decidere (Campo.quadro) */
var pausa_=new WeakMap();
function perStaff(W){
  var v=W.live,k=pausa_.get(v);if(k===undefined){var s=v.eu?v.eu.slot||2*v.eu.sett:World.quando(W.leghe[v.id],v.g),p=Agenda.partite(W,W.mio.n).filter(function(x){return !x.fatta&&x.slot>s})[0];k=p?p.slot-s:0;pausa_.set(v,k)}
  var voti=null,c=v.casa?"h":"a";
  return {c:c,ATT:ATT,poi:k,linee:W.mio.regole,cpu:function(d,t){return t>1&&t<1+.5/3?"e":sceltaCpu(d,t)},
    voto:function(id){if(!voti){voti={};var p=Campo.pagella(W,v,c,tempo(v),genCampo(W));if(p)p.g.forEach(function(x){voti[x.id]=x.v.length?x.v[x.v.length-1][1]:null})}return voti[id]===undefined?null:voti[id]}};
}
function prendi(W,att,solo){var v=W.live;if(!ATT[att])return;if(solo&&att!==v.att&&tempo(v)>0)Campo.tattica(W,v,v.casa?"h":"a",tempo(v),att,false,perStaff(W));v.att=att}
/* pagelle fin qui: {h, a}, ognuna null se la squadra non ha una rosa */
function pagelle(W){var v=W.live;return {h:Campo.pagella(W,v,"h",tempo(v),genCampo(W)),a:Campo.pagella(W,v,"a",tempo(v),genCampo(W))}}
/* migliore in campo della partita seguita, a gara finita */
function mom(W){return Campo.mom(W,W.live,genCampo(W))}
function tempo(v){return v.sup?1+v.sup.t/3:v.st.t}
/* mossa da proporre all'utente se sceglie att (Campo.proposta): cambio, modulo nuovo o tutti e due; null se non c'è. Non modifica nulla */
function proposta(W,att){var v=W.live;return v&&ATT[att]&&!finita(W)&&manca(W)!=="rig"?Campo.proposta(W,v,v.casa?"h":"a",tempo(v),att,perStaff(W)):null}
/* il consiglio dello staff in questo momento, atteggiamento compreso (Campo.indirizzo); null se non c'è una partita in corso */
function indirizzo(W){var v=W.live;return v&&!finita(W)&&manca(W)!=="rig"?Campo.indirizzo(W,v,v.casa?"h":"a",tempo(v),v.att,perStaff(W)):null}
/* l'utente accetta: atteggiamento e cambio insieme */
function sostituisci(W,att){if(!proposta(W,att))return false;var v=W.live;Campo.tattica(W,v,v.casa?"h":"a",tempo(v),att,true,perStaff(W));v.att=att;return true}
/* chi è in campo e chi può entrare, adesso (Campo.distinta); null senza rosa */
function campo(W){var v=W.live;return v&&Campo.distinta(W,v,v.casa?"h":"a",tempo(v))}
function candidati(W,esce){var v=W.live;return v&&Campo.candidati(W,v,v.casa?"h":"a",tempo(v),esce)}
/* cambio voluto dall'utente, a ogni pausa: al massimo 5, uno in più nei supplementari. null se fatto, altrimenti il motivo */
function cambio(W,esce,entra,p){var v=W.live;return !v||finita(W)||manca(W)==="rig"?"partita finita":Campo.cambio(W,v,v.casa?"h":"a",tempo(v),esce,entra,p)}
/* l'avversaria cambia piano e, dall'intervallo in poi, anche un uomo */
function mossaCpu(W,c){var v=W.live,t=tempo(v);if(c===v.cpu)return;v.cpu=c;if(c!=="e")v.ev.push({t:t,k:c==="o"?"cpuo":"cpud"});if(t>.5)Campo.tattica(W,v,v.casa?"a":"h",t,c)}
function segna(v,c){if(!v.campo)return;var t=tempo(v);Campo.segnaAtt(v,v.casa?"h":"a",t,v.att);Campo.segnaAtt(v,v.casa?"a":"h",t,c)}
/* dati dei cartellini e dei gol appena usciti, per le statistiche */
function perStat(v,ng,min){var n=v.ev.slice(ng),f=function(k){return n.filter(function(e){return e.k===k}).map(function(e){return {m:min(e.t),c:e.c,n:e.n}})};return {gol:f("gol"),gialli:f("giallo"),veri:{h:!!(v.campo&&v.campo.h),a:!!(v.campo&&v.campo.a)}}}
function stili(W){var v=W.live;if(v.eu)return [v.eu.h,v.eu.a].map(function(n){return 8*World.gen(W,"stile",n)()-4});if(!W.leghe[v.id])return undefined;var m=W.leghe[v.id].cal[v.g][v.k],T=W.leghe[v.id].teams;return [m.h,m.a].map(function(i){return 8*World.gen(W,"stile",T[i].n)()-4})}
function statistiche(W){var v=W.live;return v.stat||(v.st.t>0?Stat.ricostruisci(v,genStat(W),FINE,stili(W)):v.stat={tr:[],ti:[],gi:[],mo:[]})}
/* vantaggio dell'utente in questo momento: nel ritorno di coppa conta il risultato complessivo */
function vantaggio(v){var an=v.eu&&v.eu.and||[0,0],s=v.sup||{gh:0,ga:0};return (v.st.gh+s.gh+an[0]-v.st.ga-s.ga-an[1])*(v.casa?1:-1)}
/* prima del calcio d'inizio: si può tornare alla formazione e ricominciare da capo, il mondo è fermo alla vigilia */
function daIniziare(W){var v=W.live;return !!v&&!v.passi&&!v.st.t}
function annulla(W){if(!daIniziare(W))return false;W.live=null;return true}
/* gioca fino alla prossima pausa: fine del tratto, oppure un gol. Restituisce true se la partita è finita */
function lim(x,a,b){return x<a?a:x>b?b:x}
/* quanto pesa davvero un atteggiamento in questa gara: ATT è solo la media. Ogni volta che si sceglie cambia quanto si spinge, quanto ci si scopre e chi ne approfitta (dall'utente, 1 gennaio 2027: nessuna proporzione fissa da scoprire e sfruttare); un po' varia anche da un tratto all'altro. Prestabilito dal seme, uguale per le due squadre */
function pesoAtt(W,v,c,a){
  if(a==="e")return ATT.e;
  var l=(v.umo&&v.umo[c])||[],z=l[l.length-1],r=World.gen(W,chiave(v),"peso"+v.g,c+a+(z&&z[1]===a?z[0]:0)),s=World.gen(W,chiave(v),"peso"+v.g,c+"p"+v.passi);
  function g(q){return Math.sqrt(-2*Math.log(1-q()))*Math.cos(2*Math.PI*q())}
  var k=.25+1.5*r(),j=.25+1.5*r(),e=.16*g(r)+.07*g(s),b=.1*g(r);
  return [lim(Math.exp(Math.log(ATT[a][0])*k+e+b-.03),.45,1.8),lim(Math.exp(Math.log(ATT[a][1])*j-e+b-.03),.45,1.8)];
}
function passo(W,att,solo){
  var v=W.live,st=v.st;if(finita(W))return true;statistiche(W);if(st.fine)return oltre(W,att,solo);var ng=v.ev.length;
  prendi(W,att,solo);
  var r=World.gen(W,chiave(v),"mia"+v.g,"p"+v.passi),rg=World.gen(W,chiave(v),"gol"+v.g,v.passi),np=v.passi,i=0;v.passi++;
  while(i<5&&st.t>=FINE[i]-1e-9)i++;
  var d=vantaggio(v),c=sceltaCpu(d,st.t);
  mossaCpu(W,c);segna(v,c);
  var mi=v.casa?"h":"a",X=pesoAtt(W,v,mi,v.att),Y=pesoAtt(W,v,mi==="h"?"a":"h",c),mio=X[0]*Y[1],suo=X[1]*Y[0],kh=v.casa?mio:suo,ka=v.casa?suo:mio,t0=st.t,d0=st.gh-st.ga;
  var id=function(t){return t},chi=gioca(W,st,FINE[i],id,id,[kh,ka],c,r,rg,solo);
  if(!chi&&st.t>=1){chi=E.liveRecupero(st,r);if(chi)gol(W,chi,1,rg)}
  var min=function(t){return Stat.orologio(t,FINE)},P=perStat(v,ng,min);
  Stat.tratto(v,genStat(W),{i:np,m0:min(t0),m1:min(st.t),dt:st.t-t0,a:v.casa?v.att:c,b:v.casa?c:v.att,d:d0,stile:stili(W),
    gol:P.gol,gialli:P.gialli,veri:P.veri});
  return finita(W);
}
/* ---- dopo il 90' nelle gare a eliminazione ----
   v.sup = stato del motore per i 30 minuti (gol attesi / 3, come nel calcolo automatico di coppe.js; t da 0 a 1),
   v.rig = {p: chi comincia, h: [1,0,…], a: […]}. I 90 minuti restano in v.st. */
function pari(v){var e=v.eu,s=v.sup;return !!e&&!/^(FC|G\d)$/.test(e.t)&&e.leg!==1&&!(e.pz&&(s?s.fine:e.dir&&v.st.fine))&&v.st.gh+(e.and?e.and[0]:0)+(s?s.gh:0)===v.st.ga+(e.and?e.and[1]:0)+(s?s.ga:0)}
/* v.eu.dir: niente supplementari, subito rigori (Coppa Italia fino ai quarti, coppe di Francia e Brasile) */
/* che cosa manca: "" = finita, "90" = tempi regolamentari, "sup" = supplementari, "rig" = rigori */
function manca(W){var v=W.live;return !v.st.fine?"90":v.sup&&!v.sup.fine?"sup":!pari(v)||v.rig?"":v.sup||v.eu.dir?"rig":"sup"}
function finita(W){return !manca(W)}
function adesso(W){var v=W.live;return v.sup?Stat.DUR+30*v.sup.t:Stat.orologio(v.st.t,FINE)}
/* minuto della prossima pausa fissa */
function pausa(W){var v=W.live,k=manca(W),i=0;if(k==="90"){while(i<5&&v.st.t>=FINE[i]-1e-9)i++;return Stat.orologio(FINE[i],FINE)}return Stat.DUR+(k==="sup"&&(!v.sup||v.sup.t<.5-1e-9)?15:30)}
function totale(v){return [v.st.gh+(v.sup?v.sup.gh:0),v.st.ga+(v.sup?v.sup.ga:0)]}
/* chi passa il turno, "h" o "a"; "" se la gara non lo decide o non è finita */
function passa(W){var v=W.live,e=v.eu;if(!e||/^(FC|G\d)$/.test(e.t)||e.leg===1||!finita(W))return"";var s=totale(v),d=s[0]-s[1]+(e.and?e.and[0]-e.and[1]:0);if(!d)d=v.rig?somma(v.rig.h)-somma(v.rig.a):1; /* negli spareggi con la regola del piazzamento passa chi gioca in casa */return d>0?"h":"a"}
function somma(a){return a.reduce(function(x,y){return x+y},0)}
function oltre(W,att,solo){
  var v=W.live,e=v.eu;if(manca(W)!=="rig")prendi(W,att,solo);
  if(manca(W)==="rig"){v.rig=rigori(World.gen(W,chiave(v),"rigori"+v.g));v.passi++;return true}
  if(!v.sup){var x=attesiEu(W,e,v.af);v.sup=E.liveInizio(x[0]/3,x[1]/3,World.gen(W,chiave(v),"sup"+v.g));Campo.supplementari(W,v,genCampo(W))}
  var s=v.sup,ng=v.ev.length,np=v.passi++,r=World.gen(W,chiave(v),"mia"+v.g,"p"+np),t0=s.t,d0=s.gh-s.ga,d=v.casa?d0:-d0;
  var c=t0<.5-1e-9?"e":d>0?"o":d===-1?"d":"e";mossaCpu(W,c);segna(v,c);
  var mi=v.casa?"h":"a",X=pesoAtt(W,v,mi,v.att),Y=pesoAtt(W,v,mi==="h"?"a":"h",c),mio=X[0]*Y[1],suo=X[1]*Y[0],m=function(t){return Stat.DUR+30*t};
  var chi=gioca(W,s,t0<.5-1e-9?.5:1,function(t){return 1+t/3},function(t){return 3*(t-1)},v.casa?[mio,suo]:[suo,mio],c,r,World.gen(W,chiave(v),"gol"+v.g,np),solo),P=perStat(v,ng,function(t){return Math.max(m(t0),Math.min(m(s.t),m(3*(t-1))))});
  if(!chi&&s.t>=1)s.fine=true;
  Stat.tratto(v,genStat(W),{i:np,m0:m(t0),m1:m(s.t),dt:(s.t-t0)/3,a:v.casa?v.att:c,b:v.casa?c:v.att,d:d0,stile:stili(W),gol:P.gol,gialli:P.gialli,veri:P.veri});
  return finita(W);
}
/* cinque a testa fermandosi quando è già decisa, poi a oltranza. Ogni rigore entra nel 75% dei casi: nessuna delle due è favorita */
function rigori(r){
  var o={p:r()<.5?"h":"a",h:[],a:[]},A=o.p,B=A==="h"?"a":"h",n=0;
  for(;;){var x=n%2?B:A,y=n%2?A:B;o[x].push(r()<.75?1:0);n++;
    var d=somma(o[x])-somma(o[y]),rx=Math.max(0,5-o[x].length),ry=Math.max(0,5-o[y].length);
    if(n<=10?d>ry||-d>rx:n%2===0&&d)return o}
}
/* atteggiamento secondo le regole automatiche dell'utente */
function auto(W){
  var v=W.live,st=v.st,d=vantaggio(v),R=W.mio.regole;
  if(R.avanti&&d>0&&st.t>=FINE[3]-1e-9)return"d";
  if(R.sotto&&d<0&&st.t>=FINE[3]-1e-9)return"o";
  return W.mio.att;
}
function finoAllaFine(W){while(!passo(W,auto(W),true));}
/* registra il risultato: la settimana si completa per tutte le leghe. In Europa si passano anche supplementari e rigori */
function chiudi(W,LEGHE){
  var v=W.live;if(!v||!finita(W))return false;v.voti=Campo.votiFinali(W,v,genCampo(W));v.mom=Campo.mom(W,v,genCampo(W)); /* restano i voti mostrati */
  var x=v.eu?{h:v.eu.h,a:v.eu.a,gh:v.st.gh,ga:v.st.ga,s:v.sup?[v.sup.gh,v.sup.ga]:null,d:v.rig?[somma(v.rig.h),somma(v.rig.a)]:null}:{id:v.id,k:v.k,gh:v.st.gh,ga:v.st.ga},k=v.eu?v.eu.slot||2*v.eu.sett:World.quando(W.leghe[v.id],v.g);
  W.live=null;
  if(v.eu&&!v.eu.slot)Campo.coppa(W,v.eu.sett,x,v);else if(k%2===0)Campo.mezza(W,LEGHE,x,v); /* la settimana finisce con il fine settimana */
  else{Campo.settimana(W,LEGHE,x,v);Finanze.aggiorna(W,LEGHE);Affari.settimana(W,LEGHE);verifica(W,LEGHE);giudizio(W,LEGHE);Direttore.settimana(W,LEGHE)}
  return true;
}
/* una settimana senza fermarsi: se c'è la partita dell'utente la gioca con le regole automatiche */
function settimana(W,LEGHE){
  if(!W.mio)return Campo.settimana(W,LEGHE);
  if(W.mio.eso){if(!Manager.auto.si)return false;accetta(W,LEGHE,W.mio.eso.off[0])} /* esonerato: prima si sceglie il nuovo club */
  Campo.assicura(W,LEGHE);Elo.assicura(W);
  var s0=W.sett;for(;;){var P=W.live||prossimaPartita(W);
    if(!W.live&&!(P&&P.sett===W.sett+1))break;
    if(!W.live)inizia(W,LEGHE);finoAllaFine(W);chiudi(W,LEGHE);if(W.sett>s0)return true}
  var x=Campo.settimana(W,LEGHE);Finanze.aggiorna(W,LEGHE);Affari.settimana(W,LEGHE);verifica(W,LEGHE);giudizio(W,LEGHE);Direttore.settimana(W,LEGHE);return x;
}
/* salta le settimane senza partite fino alla prossima, o a fine stagione. Si ferma prima se c'è qualcosa da decidere o da vedere: sorteggi, mercato, ultimatum, offerte di panchina, esonero. Restituisce le settimane passate */
function avanti(W,LEGHE){
  var M=W.mio,n=0,P,u=M.man.ult,so=!!Agenda.pronto(W);
  do{if(!settimana(W,LEGHE))break;n++;P=W.fine?null:prossimaPartita(W)}while(!W.fine&&!M.eso&&!(P&&P.sett===W.sett+1)&&!M.man.off.length&&M.man.ult===u&&(so||!Agenda.pronto(W))&&Affari.arriva(W)!==1&&!(Direttore.si(W)?Direttore.aspetta(W):Affari.finestra(W)>=0)); /* ci si ferma anche la settimana prima del mercato (dell'utente, 31 dicembre 2026) */
  return n;
}

/* Tifoso: passano n settimane, partite comprese. vede(W, P) = vero se l'utente vuole fermarsi prima di questa settimana (P = la sua partita o null). Restituisce le settimane passate */
function corri(W,LEGHE,n,vede,gia){
  var k=0,P;while(!W.fine&&k<n){P=prossimaPartita(W);if((k||gia)&&vede&&vede(W,P&&P.sett===W.sett+1?P:null))break;if(!settimana(W,LEGHE))break;k++}return k;
}
/* club che il tifoso può seguire l'anno prossimo: tutti quelli che ci saranno ancora, squadre riserve comprese (dell'utente, 31 dicembre 2026) */
function seguibile(W,LEGHE,n){return !!trova(W,n)&&!!trova(domani(W,LEGHE),n)}
function segui(W,LEGHE,n){var M=W.mio;if(!Direttore.tifoso(W)||!M.fine||n!==M.n&&!seguibile(W,LEGHE,n)||n===M.n&&M.fine.via)return false;M.fine.scelta=n===M.n?null:n;return true}
/* a stagione finita il tifoso comincia ad allenare: sempre da sconosciuto, fama 0, e qualunque club, anche il suo (dell'utente, 31 dicembre 2026). chi = {nome, naz, gest}. L'accoglienza arriva con l'annata nuova (prossima) */
function allena(W,LEGHE,n,chi){
  var M=W.mio;if(!segui(W,LEGHE,n))return false;M.man=Manager.nuovo(W,n,{nome:chi.nome,naz:chi.naz,mod:"gav",gest:chi.gest});M.fid=FID0;M.fine.nuovo=1;M.fine.off=M.fine.scelta?[M.fine.scelta]:[];delete M.fine.ob;delete M.ds;if(M.fin)M.fin.sr=0;return true;
}

/* ---- a stagione in corso: verifica ogni 4 settimane, esonero, cambio di club ---- */
function breve(x){return x?{c:x.c,t:x.t,v:!!x.v}:null}
/* coppe vinte dal club prima che arrivasse l'utente: non sono sue */
function cammini(W){
  var M=W.mio,g=M.man?M.man.gia:[];
  return [Coppe.cammino(W,M.n),Coppe.camminoNaz(W,M.n)].map(function(x){return x&&x.v&&x.t==="FI"&&g.indexOf(x.c)>=0?null:x});
}
/* riga della storia per una stagione lasciata a metà. come: "es" esonero, "via" passaggio a un altro club */
function lascia(W,LEGHE,come){
  var M=W.mio,x=Agenda.posto(W,LEGHE,M.n),c=cammini(W);
  M.storia.push({anno:W.anno,n:M.n,id:x.id,pos:x.p,pt:x.r.pt,ob:M.ob.testo,ok:false,ge:Direttore.si(W)?1:0,es:come==="es",via:come==="via",da:M.man.da,al:W.sett,eu:breve(c[0]),cn:breve(c[1]),f:Math.round(M.man.fama)});return x;
}
function verifica(W,LEGHE){
  if(W.fine||Direttore.tifoso(W)||Manager.settimana(W,LEGHE)!=="via")return;
  var M=W.mio,x=lascia(W,LEGHE,"es"),s=M.storia[M.storia.length-1];Manager.cacciato(W,s);Manager.strascico(W,LEGHE,s);s.f=Math.round(M.man.fama);M.eso={n:M.n,pos:x.p,off:Manager.ripieghi(W,LEGHE,true,1)};M.man.off=[];
}
/* passa subito al club n, dopo un esonero o accettando un'offerta */
function accetta(W,LEGHE,n){
  var M=W.mio,A=M&&M.man;if(!A||W.live||W.fine||(M.eso?M.eso.off:A.off).indexOf(n)<0)return false;
  if(!M.eso){lascia(W,LEGHE,"via");Manager.strascico(W,LEGHE,M.storia[M.storia.length-1])}
  Affari.rientri(W);Campo.imposta(W,M.n,null);A.no.push(M.n);delete M.eso;delete M.nov;M.n=n;Campo.cambiata(W);
  A.da=A.v=W.sett;A.ult=0;A.viva=0;Manager.rifai(W);Manager.arriva(W,FID_NUOVA);A.ver=[];A.off=[];A.gia=[];A.gia=cammini(W).filter(function(x){return x&&x.v&&x.t==="FI"}).map(function(x){return x.c});
  M.ob=obiettivo(W,LEGHE,n,undefined,Direttore.si(W));Finanze.deposita(W);M.fin=null;Finanze.assicura(W,LEGHE);Direttore.settimana(W,LEGHE);return true;
}
function rifiuta(W,n){var A=W.mio.man,i=A.off.indexOf(n);if(i<0)return false;A.off.splice(i,1);A.no.push(n);return true}

/* ---- giudizio di fine stagione ---- */
function giudizio(W,LEGHE){
  var M=W.mio;if(!M||!W.fine||M.fine)return;
  var q=trova(W,M.n),tab=World.classifica(W,LEGHE,q.id),p=0,F=W.fine.leghe[q.id];while(tab[p].i!==q.i)p++;
  var sale=F.su.indexOf(M.n)>=0,vince=W.albo[W.albo.length-1].c[q.id][0]===M.n, /* campione: primo posto o finale scudetto */
    scende=F.giu.indexOf(M.n)>=0,ok=p+1<=M.ob.pos||sale||vince,peggio=M.ob.dist[p]/2;
  if(scende&&/^Salvarsi/.test(M.ob.testo))ok=false;
  for(var k=p+1;k<M.ob.dist.length;k++)peggio+=M.ob.dist[k];var att=peggio;if(vince)peggio=1; /* quota di stagioni in cui sarebbe andata peggio */
  var cc=cammini(W),eu=cc[0],cn=cc[1],premio=(eu?(eu.v&&eu.t==="FI"?15:{FI:10,SF:6,QF:3}[eu.t]||0):0)+(cn?(cn.v&&cn.t==="FI"?10:{FI:5,SF:2}[cn.t]||0):0); /* le coppe possono solo aiutare */
  /* pesa meno di prima: buona parte del giudizio è già arrivata durante l'anno */
  var T=Direttore.tifoso(W),delta=T?0:Math.round(GIUD*(50*(peggio-.5)+(ok?12:-15)+(sale||vince?10:0)+premio)),fid=Math.max(0,Math.min(100,M.fid+delta)),gr=T?0:Manager.sotto(M,p+1,tab.length,ok,att,scende);
  var via=scende&&W.leghe[q.id].teams.length&&!sotto(q.id),es,bil=0;if(!T&&!gr)fid=Math.max(fid,FID_MIN+5); /* obiettivo centrato: conferma sicura */
  es=!T&&fid<FID_MIN;if(!T&&gr&&!es){if(Manager.conferma(W,LEGHE,gr,fid))bil=1;else es=true}
  M.storia.push({anno:W.anno,n:M.n,id:q.id,pos:p+1,pt:tab[p].pt,ob:M.ob.testo,ok:ok,ge:Direttore.si(W)?1:0,es:es,camp:vince,sale:sale,da:M.man?M.man.da:0,eu:breve(eu),cn:breve(cn)});if(T)M.storia[M.storia.length-1].tf=1;
  M.fine={pos:p+1,pt:tab[p].pt,ok:ok,sale:sale,scende:scende,camp:vince,delta:fid-M.fid,eu:breve(eu),cn:breve(cn),es:es,via:!!via,off:[],scelta:null};if(gr)M.fine.gr=M.storia[M.storia.length-1].gr=gr;if(bil)M.fine.bil=1;M.fid=fid;
  Finanze.chiudi(W,LEGHE,M.fine,peggio);var rosso=Manager.chiusura(W,LEGHE,ok); /* i conti entrano nella fiducia, solo in modalità Manager */
  if(rosso){var f0=fid;fid=Math.max(0,fid-rosso);M.fine.delta+=fid-f0;M.fine.con=f0-fid;M.fid=fid;if(fid<FID_MIN&&!es){es=true;delete M.fine.bil;M.fine.es=true;M.fine.fal=1;M.storia[M.storia.length-1].es=true}}
  Affari.bilancioVoglia(W,M.fine,sotto(q.id));
  if(T)return; /* Tifoso: nessuna fama, nessuna offerta */
  if(!M.man)M.man=Manager.nuovo(W,M.n);
  Manager.bilancio(W,LEGHE,att,M.fine);M.man.off=[];M.storia[M.storia.length-1].f=Math.round(M.man.fama);
  M.fine.off=es||via?Manager.ripieghi(W,LEGHE,false,gr):Manager.estate(W,peggio,ok,LEGHE);
}
function sotto(id){return World.inferiore(id)}
function deveScegliere(W){var f=W.mio&&W.mio.fine;return !!(W.mio&&W.mio.eso||f&&(f.es||f.via)&&!f.scelta)}
/* a stagione finita: il mondo come sarà alla prima settimana della prossima (serie, forze e calendari sono già decisi). Serve solo a guardare */
var DOM={f:null,d:null};
function domani(W,LEGHE){
  if(DOM.f===W.fine)return DOM.d;var V={},k;for(k in W)if(k!=="rose"&&k!=="mio"&&k!=="live")V[k]=W[k];
  V=JSON.parse(JSON.stringify(V));V.mio={n:W.mio.n};Campo.estate(V);World.prossima(V,LEGHE);V.rose=W.rose;delete V.mio;DOM={f:W.fine,d:V};return V;
}
/* obiettivo che il club n chiederà nella prossima stagione e, se è un club nuovo, la cassa: quello mostrato è quello che poi vale */
function promessa(W,LEGHE,n){
  var f=W.mio.fine,P=f.ob=f.ob||{},o;if(!P[n]){o=obiettivo(domani(W,LEGHE),LEGHE,n,n===W.mio.n?Manager.conti(W,LEGHE,n):undefined,Direttore.si(W));P[n]={pos:o.pos,testo:o.testo,prog:o.prog};if(n!==W.mio.n)P[n].cassa=Finanze.stima(domani(W,LEGHE),LEGHE,n).ap}return P[n];
}
/* passa all'annata successiva, con la nuova squadra se l'utente ha accettato un'offerta */
/* partite giocate con i club allenati, per gli scontri diretti: [anno, casa, ospiti, gol, gol, competizione]. Le più vecchie si perdono */
var RICORDI=600;
function ricordi(W){return (W.mio.sco||[]).concat(Agenda.partite(W,W.mio.n).filter(function(x){return x.fatta}).map(function(x){return [W.anno,x.h,x.a,x.gh,x.ga,x.eu?x.eu.c:x.id]})).slice(-RICORDI)}
function prossima(W,LEGHE){
  if(!W.fine||deveScegliere(W))return false;if(W.mio&&W.rose)Affari.rientri(W); /* prima di tutto: i calcoli dell'estate vogliono ognuno nella sua rosa */
  if(W.mio&&W.mio.fine&&!Direttore.tifoso(W)&&!W.mio.fine.nuovo&&W.mio.fine.scelta&&W.mio.fine.scelta!==W.mio.n)Manager.strascico(W,LEGHE,W.mio.storia[W.mio.storia.length-1]);
  Campo.estate(W);var M=W.mio,pro=M&&M.fine?promessa(W,LEGHE,M.fine.scelta||M.n):null;var el=M?Elo.chiudi(W,LEGHE):null,sco=M?ricordi(W):null;if(!World.prossima(W,LEGHE))return false;if(M)M.sco=sco;
  var mosse=Campo.annata(W,LEGHE);if(el)Elo.apri(W,el);
  if(M){var nuo=M.fine&&M.fine.nuovo,arr=nuo;if(M.fine&&M.fine.scelta&&M.fine.scelta!==M.n){M.n=M.fine.scelta;arr=1}M.fine=null;var A=M.man;if(arr)Manager.arriva(W,nuo?FID0:FID_NUOVA);A.da=A.v=A.ult=0;A.ver=[];A.off=[];A.no=[];A.gia=[];M.ob=obiettivo(W,LEGHE,M.n);M.ob.pn=M.ob.pos;M.ob.pos=pro.pos;M.ob.testo=pro.testo;M.ob.prog=pro.prog;Finanze.annata(W,LEGHE);if(pro.cassa!==undefined){M.fin.cassa+=pro.cassa-M.fin.ap;M.fin.ap=pro.cassa}Affari.annata(W,mosse,LEGHE);Direttore.settimana(W,LEGHE)}
  Finanze.crescita(W,LEGHE);return true;
}

/* controllo dei dati letti da file */
/* un salvataggio di una versione precedente, portato a quella di oggi: mondo e coppe, poi rose */
function aggiorna(W,LEGHE,fuori){W=World.aggiorna(W,LEGHE,fuori);try{Campo.aggiorna(W,LEGHE);Finanze.assicura(W,LEGHE);if(W.mio&&!(W.mio.man&&W.mio.man.mod)){W.mio.man=Manager.nuovo(W,W.mio.n);W.mio.man.da=W.mio.man.v=W.sett}}catch(e){}return W}
function controlla(W,LEGHE){
  var e=World.controlla(W,LEGHE);if(e)return e;
  try{e=Campo.controlla(W)}catch(x){e="rose non valide"}if(e)return e;e=Finanze.controlla(W);if(e)return e;e=Affari.controlla(W);if(e)return e;e=Direttore.controlla(W);if(e)return e;e=Elo.controlla(W);if(e)return e;if(W.mio){e=Manager.controlla(W);if(e)return e}
  function num(x){return typeof x==="number"&&isFinite(x)}function int(x){return num(x)&&x>=0&&x===Math.floor(x)}function str(x){return typeof x==="string"&&x.length<120}
  function europa(x){return !x||!!(Coppe.NOMI[x.c]&&Coppe.TURNI[x.t])}
  try{
    var M=W.mio,v=W.live;if(!M){W.mio=null;W.live=null;return null}
    var q=trova(W,M.n);
    if(!q||!num(M.fid)||M.fid<0||M.fid>100||!ATT[M.att]||!M.regole||typeof M.regole!=="object"||!Object.keys(M.regole).every(function(k){var x=M.regole[k];return k==="posto"?/^(mai|secondo|si)$/.test(x):k==="giovani"?/^(sicuro|puo|punta)$/.test(x):k==="cresci"?Array.isArray(x)&&x.length<=2&&x.every(function(y){return typeof y==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(y)}):typeof M.regole[k]==="boolean"})||!M.ob||!int(M.ob.pos)||!str(M.ob.testo)||M.ob.dist.length!==W.leghe[q.id].teams.length||!M.ob.dist.every(num)||M.sor!==undefined&&!(Array.isArray(M.sor)&&M.sor.length<20&&M.sor.every(str))||M.sco!==undefined&&!(Array.isArray(M.sco)&&M.sco.length<=RICORDI&&M.sco.every(function(y){return Array.isArray(y)&&y.length===6&&int(y[0])&&str(y[1])&&str(y[2])&&int(y[3])&&int(y[4])&&str(y[5])})))return "carriera non valida";
    if(!M.storia.every(function(s){return int(s.anno)&&str(s.n)&&LEGHE[s.id]&&int(s.pos)&&int(s.pt)&&str(s.ob)&&europa(s.eu)&&europa(s.cn)}))return "storia della carriera non valida";
    if(!!M.fine!==!!W.fine)return "carriera non valida";
    if(M.fine&&!(europa(M.fine.eu)&&europa(M.fine.cn)&&int(M.fine.pos)&&int(M.fine.pt)&&num(M.fine.delta)&&M.fine.off.every(function(n){return !!trova(W,n)})&&(M.fine.scelta===null||Direttore.tifoso(W)&&!!trova(W,M.fine.scelta)||M.fine.off.indexOf(M.fine.scelta)>=0)))return "carriera non valida";
    if(v){var P=prossimaPartita(W),s=v.st;
      if(!P||P.id!==v.id||!!P.eu!==!!v.eu||(P.eu&&["c","t","p","g","k","h","a","leg","sett"].some(function(k){return P.eu[k]!==v.eu[k]}))||P.g!==v.g||P.k!==v.k||P.casa!==v.casa||P.sett!==W.sett+1||!ATT[v.att]||!ATT[v.cpu]||!int(v.passi)||!["lh","la","q","t","u"].every(function(k){return num(s[k])})||!int(s.gh)||!int(s.ga)||s.t<0||s.t>1||!num(v.press)||!v.tiri.every(int)
        ||!v.ev.every(function(x){return num(x.t)&&str(x.k)&&[x.p,x.g,x.n,x.e,x.x,x.as,x.an,x.pp,x.pn].every(function(y){return y===undefined||str(y)})})||v.altre.length!==(P.eu?Coppe.stessoTurno(W,P.eu,P.sett).length:W.leghe[v.id].teams.length/2)||!v.altre.every(function(a){return a.every(function(x){return num(x.t)})}))return "partita in corso non valida";
      var u=v.sup,z=v.rig,bit=function(a){return Array.isArray(a)&&a.length>0&&a.length<60&&a.every(function(x){return x===0||x===1})};
      if(u!==undefined){v.sup=undefined;var era=pari(v)&&s.fine;v.sup=u;if(!era||!u||!["lh","la","q","t","u"].every(function(k){return num(u[k])})||!int(u.gh)||!int(u.ga)||u.t<0||u.t>1||typeof u.fine!=="boolean"||!v.stat)return "supplementari non validi"}
      if(z!==undefined&&!((v.eu&&v.eu.dir?s.fine&&!u:u&&u.fine)&&pari(v)&&z&&(z.p==="h"||z.p==="a")&&bit(z.h)&&bit(z.a)&&somma(z.h)!==somma(z.a)))return "rigori non validi";
      if(Stat.controlla(v))return Stat.controlla(v);
    }else W.live=null;
    return null;
  }catch(x){return "carriera incompleta o danneggiata"}
}
return {ATT:ATT,pesoAtt:pesoAtt,FINE:FINE,minuto:minuto,statistiche:statistiche,trova:trova,obiettivo:obiettivo,scegli:scegli,prossimaPartita:prossimaPartita,inizia:inizia,daIniziare:daIniziare,annulla:annulla,passo:passo,pagelle:pagelle,mom:mom,proposta:proposta,indirizzo:indirizzo,sostituisci:sostituisci,rosa:rosa,schiera:schiera,riordina:riordina,campo:campo,candidati:candidati,cambio:cambio,manca:manca,finita:finita,adesso:adesso,pausa:pausa,totale:totale,passa:passa,rigori:rigori,auto:auto,finoAllaFine:finoAllaFine,chiudi:chiudi,settimana:settimana,avanti:avanti,corri:corri,seguibile:seguibile,segui:segui,allena:allena,deveScegliere:deveScegliere,accetta:accetta,domani:domani,promessa:promessa,rifiuta:rifiuta,prossima:prossima,controlla:controlla,aggiorna:aggiorna,sceltaCpu:sceltaCpu};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./campo.js"):Campo,typeof module!=="undefined"?require("./spareggi.js"):Spareggi,typeof module!=="undefined"?require("./finanze.js"):Finanze,typeof module!=="undefined"?require("./affari.js"):Affari,typeof module!=="undefined"?require("./manager.js"):Manager,typeof module!=="undefined"?require("./agenda.js"):Agenda,typeof module!=="undefined"?require("./direttore.js"):Direttore,typeof module!=="undefined"?require("./elo.js"):Elo);
if(typeof module!=="undefined")module.exports=Carriera;
