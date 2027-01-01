/* Statistiche della partita seguita: possesso, zone di campo, tiri, angoli, falli, gialli, andamento minuto per minuto.
   Non decidono niente: si RICAVANO da gol attesi, atteggiamenti, punteggio e gol già usciti, con generatori propri
   (World.gen con chiavi "stat…"), quindi il risultato della partita non cambia mai. Formule e numeri: docs/GRAFICA_PARTITA.md.
   Stato in W.live.stat, JSON semplice:
     tr tratti  {m: minuto di fine, p: possesso di casa %, z: gioco in 5 fasce dalla porta di casa a quella ospite (somma 100),
                 an: angoli [casa,ospiti], fa: falli, a: atteggiamento di casa, b: degli ospiti}
     ti tiri    {m, c: "h"|"a", e: "g" gol | "p" parato | "f" fuori o respinto, x: metri dalla porta, y: 0-68 metri, o: 1 se occasione nitida, n: nome (facoltativo)}
     gi gialli  {m, c, n: nome (facoltativo)}
     mo andamento: un numero per minuto, da -100 (ospiti) a 100 (casa) */
var PartitaStat=(function(){
"use strict";
var DUR=94; /* 90 minuti più 4 di recupero, come Carriera.minuto */
/* quote dei gol per quarto d'ora cumulate -> minuti giocati, senza arrotondare. Oltre t=1 (supplementari): t=4/3 vale 30 minuti in più */
function orologio(t,FINE){
  if(t>1)return DUR+(t-1)*90;
  var i=0;while(i<5&&t>FINE[i])i++;var a=i?FINE[i-1]:0;return i*15+(t-a)/(FINE[i]-a)*(i===5?19:15);
}
/* recupero mostrato, da 2 a 9 minuti (chiesto dall'utente). Il motore ne gioca sempre 4: cambia solo il numero scritto, i minuti interni 90-94 si allungano o si accorciano.
   Dipende da ciò che è successo nel secondo tempo fino al 90', quindi quando si legge non cambia più */
var REC=4;
function recupero(chiave,ev,gialli){
  var h=0,i,n=.3,f={};for(i=0;i<chiave.length;i++)h=(h*31+chiave.charCodeAt(i))%100003;
  function qui(e){return e.m>45&&e.m<=90+1e-6}
  ev.filter(qui).forEach(function(e){if(e.k==="cambio"){var k=e.c+e.m;if(!f[k]){f[k]=1;n+=.35}}else n+={gol:.35,infortunio:1,rosso:.8}[e.k]||0});
  n+=.15*gialli.filter(qui).length+3.4*(h%997)/997;return REC=stringi(Math.round(n),2,9);
}
function etichetta(m){var q=m-90;m=Math.max(1,Math.ceil(m-1e-9));return m<=90?String(m):m<=DUR?"90+"+Math.max(1,Math.ceil(q*REC/4-1e-9)):String(Math.min(120,m-4))}

/* regressioni su 8.049 partite vere (studi/partita/tara.js): ln media = a + b ln(gol attesi propri) + c ln(gol attesi avversari) */
var TIRI=[2.409,.531,-.126], ANGOLI=[1.489,.496,-.202], FALLI=[2.630,-.332,-.219], PORTA=.26, GIALLO=.17;
/* effetto dell'atteggiamento su [tiri propri, tiri avversari, possesso, territorio]: stima, non misura */
var ATT={e:[1,1,0,0],o:[1.2,1.18,3,.16],d:[.72,.95,-7,-.24]};
var SPINTA=.36, ONDA=.34;
var FASCE=[.13,.22,.30,.22,.13];

function gauss(r){return Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r())}
function pois(l,r){if(l>30)return Math.max(0,Math.round(l+Math.sqrt(l)*gauss(r)));var p=Math.exp(-l),s=p,k=0,u=r();while(u>s&&k<99){k++;p*=l/k;s+=p}return k}
function stringi(x,a,b){return Math.max(a,Math.min(b,x))}
function media(k,l,o){return Math.min(50,Math.exp(k[0]+k[1]*Math.log(Math.max(.05,l))+k[2]*Math.log(Math.max(.05,o))))}
/* parate che ci si aspetta da un portiere, dati i gol attesi subiti (l) e fatti (o): i tiri in porta che non diventano gol */
function parate(l,o){var t=.94*media(TIRI,l,o);return PORTA*Math.max(.3*t,t-l)}
function cento(v){ /* interi che sommano a 100 */
  var s=v.reduce(function(a,b){return a+b},0),q=v.map(function(x){return 100*x/s}),o=q.map(Math.floor),m=100-o.reduce(function(a,b){return a+b},0);
  q.map(function(x,i){return [x-o[i],i]}).sort(function(a,b){return b[0]-a[0]||a[1]-b[1]}).slice(0,m).forEach(function(x){o[x[1]]++});return o;
}
function su2(m){return Math.ceil(m*100-1e-7)/100}

/* posizione di un tiro: i gol nascono più vicini alla porta */
function tiro(r,m,c,e){
  var d=stringi((e==="g"?10:e==="p"?16:18)+(e==="g"?4.5:6.5)*gauss(r),3,34),y=stringi(34+gauss(r)*(3.5+d*.45),6,62),o=r()<(e==="g"?.65:e==="p"?.14:.08);
  if(o)d=Math.min(d,14);
  var t={m:su2(m),c:c,e:e,x:Math.round(d),y:Math.round(y)};if(o)t.o=1;return t;
}
/* Aggiunge un tratto. v = W.live; gen(chiave) = generatore casuale della partita;
   T = {i: numero del tratto, m0, m1: minuti, dt: durata sulla scala dei gol, a, b: atteggiamenti di casa e ospiti,
        d: vantaggio di casa durante il tratto, gol: [{m,c}] segnati nel tratto, stile: [casa, ospiti]} */
function tratto(v,gen,T){
  var S=v.stat||(v.stat={tr:[],ti:[],gi:[],mo:[]}),st=v.st,r0=gen("stat"),r=gen("stat"+T.i);
  var dom=.2*gauss(r0),piglio=1+.11*gauss(r0),verso=.13*gauss(r0),A=ATT[T.a],B=ATT[T.b],ln=Math.log(st.lh/st.la);
  var kh=A[0]*B[1]*(T.d<0&&T.d>-3?1.15:1),ka=B[0]*A[1]*(T.d>0&&T.d<3?1.15:1);
  /* .94: le partite del motore hanno in più la spinta di chi è sotto e le mosse dell'avversaria */
  var th=.94*media(TIRI,st.lh,st.la),ta=.94*media(TIRI,st.la,st.lh),nh=Math.max(.3*th,th-st.lh)*kh*Math.exp(dom),na=Math.max(.3*ta,ta-st.la)*ka*Math.exp(-dom);
  /* possesso: divario tecnico, dominio della giornata, stile delle due squadre, atteggiamento, punteggio */
  var p=49+11*Math.tanh(ln/1.6)*1.6+34*dom+(T.stile?T.stile[0]-T.stile[1]:0)+A[2]-B[2]+(T.d?-Math.sign(T.d)*2.5:0)+3*gauss(r);
  p=Math.round(stringi(p,17,83));
  var ter=stringi((p-50)/50*.75+.28*Math.log(nh/na)+A[3]-B[3]+verso+.09*gauss(r),-1.4,1.4);
  var z=cento(FASCE.map(function(f,i){return f*Math.exp(.42*ter*(i-2))*(1+.05*gauss(r))}));
  var dm=(T.m1-T.m0)/DUR,nuovi=[];
  [["h",nh],["a",na]].forEach(function(q){for(var k=pois(q[1]*T.dt,r);k>0;k--){nuovi.push(tiro(r,T.m0+(T.m1-T.m0)*r(),q[0],r()<PORTA?"p":"f"))}});
  T.gol.forEach(function(g){var t=tiro(r,g.m,g.c,"g");if(g.n)t.n=g.n;nuovi.push(t)});
  nuovi.sort(function(x,y){return x.m-y.m});S.ti=S.ti.concat(nuovi);
  var an=[pois(media(ANGOLI,st.lh,st.la)*kh*Math.exp(dom)*T.dt,r),pois(media(ANGOLI,st.la,st.lh)*ka*Math.exp(-dom)*T.dt,r)];
  var fa=[pois(media(FALLI,st.lh,st.la)*piglio*dm,r),pois(media(FALLI,st.la,st.lh)*piglio*dm,r)],gi=[];
  fa.forEach(function(n,s){for(var k=0;k<n;k++){var m=T.m0+(T.m1-T.m0)*r();if(r()<GIALLO*(.5+1.0*m/DUR))gi.push({m:su2(m),c:s?"a":"h"})}});
  /* le squadre con una rosa hanno gialli veri, con il nome: T.gialli = [{m,c,n}], T.veri = {h,a} */
  if(T.gialli){gi=gi.filter(function(x){return !T.veri[x.c]}).concat(T.gialli.map(function(x){return {m:su2(x.m),c:x.c,n:x.n}}));["h","a"].forEach(function(c,i){fa[i]=Math.max(fa[i],gi.filter(function(x){return x.c===c}).length)})}
  gi.sort(function(x,y){return x.m-y.m});S.gi=S.gi.concat(gi);
  /* andamento: territorio e possesso del tratto, un'onda che si trascina da un minuto all'altro, i tiri del minuto. Chi si chiude o attacca lo si vede anche qui.
     SPINTA e ONDA tarate perché la quota di minuti a favore somigli ai numeri mostrati (dall'utente, 1 gennaio 2027: prima col 58% di territorio aveva l'82% dei minuti) */
  var fondo=SPINTA*(.5*ter+.5*(p-50)/22)+.3*(A[3]-B[3]),onda=S.mo.length?S.mo[S.mo.length-1]/100-fondo:0,ini=S.mo.length;
  for(var m=ini+1;m<=Math.ceil(T.m1-1e-9);m++){
    onda=.66*onda+ONDA*gauss(r);var x=fondo+onda;
    nuovi.forEach(function(t){if(Math.ceil(t.m)===m)x+=(t.c==="h"?1:-1)*(t.e==="g"?.7:t.e==="p"?.4:.25)});
    S.mo.push(Math.round(100*Math.tanh(x)));
  }
  S.tr.push({m:su2(T.m1),p:p,z:z,an:an,fa:fa,a:T.a,b:T.b});
  v.tiri=[0,0];S.ti.forEach(function(t){v.tiri[t.c==="h"?0:1]++});
  v.press=stringi(50+Math.round(40*ter),10,90);
  return S;
}
/* Partita salvata prima che esistessero le statistiche: si ricostruisce il già giocato da gol e punteggio */
function ricostruisci(v,gen,FINE,stile){
  var t=v.st.t,gol=v.ev.filter(function(e){return e.k==="gol"}),tagli=FINE.filter(function(x){return x<t-1e-9}).concat(gol.map(function(e){return e.t}),[t]);
  tagli=tagli.filter(function(x,i){return x>0&&tagli.indexOf(x)===i}).sort(function(a,b){return a-b});
  v.stat={tr:[],ti:[],gi:[],mo:[]};var t0=0,d=0;
  tagli.forEach(function(x,i){var g=gol.filter(function(e){return e.t===x}),m1=orologio(x,FINE);
    tratto(v,gen,{i:"r"+i,m0:orologio(t0,FINE),m1:m1,dt:x-t0,a:"e",b:"e",d:d,stile:stile,gol:g.map(function(e){return {m:m1,c:e.c}})});
    g.forEach(function(e){d+=e.c==="h"?1:-1});t0=x});
  return v.stat;
}
/* Riassunto fino al minuto m (per l'avanzamento animato); senza m, tutta la partita giocata */
function riassunto(S,m){
  if(m===undefined)m=1e9;
  var o={poss:[50,50],zone:[13,22,30,22,13],terr:[50,50],tiri:[0,0],porta:[0,0],occ:[0,0],angoli:[0,0],falli:[0,0],gialli:[0,0]},a=0,tot=0,p=0,z=[0,0,0,0,0],an=[0,0],fa=[0,0];
  S.tr.forEach(function(t){var f=Math.min(t.m,m)-a,q=t.m>a?stringi(f/(t.m-a),0,1):m>=t.m?1:0;
    if(f>0){tot+=f;p+=f*t.p;t.z.forEach(function(x,i){z[i]+=f*x})}
    for(var k=0;k<2;k++){an[k]+=Math.floor(t.an[k]*q+1e-9);fa[k]+=Math.floor(t.fa[k]*q+1e-9)}a=t.m});
  if(tot>0){p=Math.round(p/tot);o.poss=[p,100-p];o.zone=cento(z);var h=Math.round(o.zone[3]+o.zone[4]+o.zone[2]/2);o.terr=[h,100-h]}
  o.angoli=an;o.falli=fa;
  S.ti.forEach(function(t){if(t.m>m)return;var k=t.c==="h"?0:1;o.tiri[k]++;if(t.e!=="f")o.porta[k]++;if(t.o)o.occ[k]++});
  S.gi.forEach(function(t){if(t.m<=m)o.gialli[t.c==="h"?0:1]++});
  return o;
}
/* solo un intervallo di gioco, per confrontare l'ultimo tratto con il totale */
function intervallo(S,da,a){
  var T={tr:[],ti:S.ti.filter(function(t){return t.m>da&&t.m<=a}),gi:S.gi.filter(function(t){return t.m>da&&t.m<=a}),mo:[]};
  S.tr.forEach(function(t,i){var prima=i?S.tr[i-1].m:0,q=(Math.min(t.m,a)-Math.max(prima,da))/(t.m-prima||1),parte=function(n){return Math.round(n*q)};
    if(t.m>da&&prima<a&&q>0)T.tr.push({m:t.m-da,p:t.p,z:t.z,an:t.an.map(parte),fa:t.fa.map(parte)})});
  return riassunto(T);
}
/* controllo dei dati letti da file: null se va bene */
function controlla(v){
  var S=v.stat;if(S===undefined)return null;
  function num(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x<=200}function int(x){return num(x)&&x===Math.floor(x)}
  function lato(x){return x==="h"||x==="a"}function due(x){return Array.isArray(x)&&x.length===2&&x.every(int)}function nome(x){return x===undefined||typeof x==="string"&&x.length<80}
  function ord(a){return a.every(function(x,i){return !i||x.m>=a[i-1].m})}
  try{
    var g=[0,0],n=[0,0];
    if(!S||!Array.isArray(S.tr)||!Array.isArray(S.ti)||!Array.isArray(S.gi)||!Array.isArray(S.mo)||S.tr.length>200||S.ti.length>400||S.gi.length>200||S.mo.length>140)return "statistiche non valide";
    if(!S.tr.every(function(t){return num(t.m)&&int(t.p)&&t.p<=100&&t.z.length===5&&t.z.every(int)&&t.z.reduce(function(a,b){return a+b},0)===100&&due(t.an)&&due(t.fa)&&ATT.hasOwnProperty(t.a)&&ATT.hasOwnProperty(t.b)})||!ord(S.tr))return "statistiche non valide";
    if(!S.ti.every(function(t){if(!lato(t.c))return false;var k=t.c==="h"?0:1;n[k]++;if(t.e==="g")g[k]++;return num(t.m)&&/^[gpf]$/.test(t.e)&&int(t.x)&&t.x<=52&&int(t.y)&&t.y<=68&&(t.o===undefined||t.o===1)&&nome(t.n)})||!ord(S.ti))return "statistiche non valide";
    if(!S.gi.every(function(t){return num(t.m)&&lato(t.c)&&nome(t.n)})||!ord(S.gi)||!S.mo.every(function(x){return typeof x==="number"&&x===Math.floor(x)&&x>=-100&&x<=100}))return "statistiche non valide";
    var u=v.sup||{gh:0,ga:0};if(g[0]!==v.st.gh+u.gh||g[1]!==v.st.ga+u.ga||n[0]!==v.tiri[0]||n[1]!==v.tiri[1])return "statistiche diverse dal punteggio";
    return null;
  }catch(e){return "statistiche non valide"}
}
return {parate:parate,pois:pois,DUR:DUR,orologio:orologio,etichetta:etichetta,recupero:recupero,tratto:tratto,ricostruisci:ricostruisci,riassunto:riassunto,intervallo:intervallo,controlla:controlla};
})();
if(typeof module!=="undefined")module.exports=PartitaStat;
