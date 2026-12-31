var Rosa=(function(){
"use strict";
/* Rose di giocatori inventati, coerenti con la forza tarata della squadra. Scelte e numeri in docs/ROSE.md.
   Tutto è lineare: caratteristiche -> contributo del giocatore nella sua posizione -> attacco e difesa della squadra.
   Per questo la forza si ricava dalla formazione schierata. Ogni casualità passa dal rng ricevuto. */
var N=typeof Nomi!=="undefined"?Nomi:require("./nomi.js");

/* ---- caratteristiche (1-20), uguali per tutti i ruoli ---- */
var CAR=["Parata","Difesa","Passaggio","Tecnica","Tiro","Velocità","Fisico","Carattere"];
var PAR=0,DIF=1,PAS=2,TEC=3,TIR=4,VEL=5,FIS=6,CRT=7;
/* k = chiave, u = utile, e = estranea; ordine come CAR */
var TIPO={P:"kuueeeuu",D:"ekueeuku",C:"eukkuuuu",A:"eeukkuuu"};

/* ---- scala ----
   livello dei giocatori (0-100) = curva LIV della forza in punti interni (sotto). Questi quattro numeri dipendono dal livello: li imposta livella(squadra) */
var COMP=.5;                /* valori per punto interno */
var SD_TIT=6.5, RIS=5.5;    /* ampiezza dentro la squadra; quanto una riserva sta di norma sotto un titolare */
var CAR0=13.3, K_CAR=2;     /* punti oltre i gol = K_CAR x (Carattere medio dei titolari - CAR0) */
var P_CAR=0.08;             /* peso del Carattere nel valore complessivo */
var SOGLIA_E=11, P_EXTRA=0.10; /* le estranee contano solo oltre la soglia: è il premio dei giocatori completi */
var ROSSO={suo:0.55,avv:1.45}; /* in dieci: ritmo dei propri gol e di quelli avversari */
var MAL_P=0.6;              /* portiere schierato in campo: rende il 60% */
var CON={SOGLIA:85,CALO:.20}; /* Condizione: sotto la soglia ogni punto toglie 0,20 punti di livello */
var MOR_MAX=0.75;           /* morale 0 o 100 = -/+ 0,75 punti di livello */


/* LIV(forza) = valore medio dell'undici: curva monotona per questi punti, dritta fuori. INV è l'inversa (tabella). PEN = valori per punto interno in quel livello.
   AMPV = ampiezza dentro la squadra: in basso, dove la curva è piatta, le squadre sono più omogenee. SC = ampiezza rispetto a 6,5 */
var CX=[-70,-30,0,20,40,55,62,71,85,103],CY=[9,15,22,30,41,57,65.5,73,80.5,87],CD=[],CM=[];
(function(){var i,n=CX.length;for(i=0;i<n-1;i++)CD.push((CY[i+1]-CY[i])/(CX[i+1]-CX[i]));for(i=0;i<n;i++)CM.push(i===0?CD[0]:i===n-1?CD[i-1]:2*CD[i-1]*CD[i]/(CD[i-1]+CD[i]))})();
function LIV(f){var n=CX.length-1,i=0;if(f<=CX[0])return CY[0]+(f-CX[0])*CM[0];if(f>=CX[n])return CY[n]+(f-CX[n])*CM[n];while(f>CX[i+1])i++;
  var h=CX[i+1]-CX[i],t=(f-CX[i])/h;return CY[i]*(1+2*t)*(1-t)*(1-t)+h*CM[i]*t*(1-t)*(1-t)+CY[i+1]*t*t*(3-2*t)+h*CM[i+1]*t*t*(t-1)}
var TI=[];(function(){for(var k=0;k<=2400;k++){var v=-10+k*.05,a=-300,b=300;for(var i=0;i<45;i++){var m=(a+b)/2;if(LIV(m)<v)a=m;else b=m}TI.push((a+b)/2)}})();
function INV(v){var x=lim((v+10)/.05,0,2399.999),i=Math.floor(x);return TI[i]+(x-i)*(TI[i+1]-TI[i])}
function PEN(v){var f=INV(v);return (LIV(f+.5)-LIV(f-.5))}
function AMPV(v){return v>=72?6:v>=40?4+(v-40)/16:Math.max(1.6,1.8+(v-9)/31*2.2)}
function SC(v){return AMPV(v)/6.5}
function CART(v){return 5+8.3*v/73}
/* la curva vale per il livello medio della squadra; la differenza tra attacco e difesa segue invece l'ampiezza (13 punti interni per ampiezza),
   altrimenti dove la curva è ripida gli attaccanti di una squadra offensiva starebbero in un'altra categoria rispetto ai suoi difensori */
function PEN2(v){return AMPV(v)/13}
var S1=1,P2=.5;
/* forza della rosa al completo, riposata e col morale neutro */
/* gli undici migliori di ogni modulo e la forza piena si ricordano finché la rosa è la stessa: uomini, lati, secondo reparto e caratteristiche vengono confrontati uno per uno, quindi non possono restare vecchi.
   Se è cambiato solo qualcuno si rifanno i conti di quello (mm = memorie di assegna, una per modulo). Legati all'elenco dei giocatori, fuori dal salvataggio */
var NOTI=new WeakMap();
function noti(G){
  var q=NOTI.get(G),n=G.length,i,j,k=0,g,a,ga,m,uno=false;
  if(q&&q.g.length===n){a=q.a;
    for(i=0;i<n;i++,k+=8){g=G[i];if(q.g[i]!==g)break;ga=g.a;for(j=0;j<8;j++)if(a[k+j]!==ga[j])break;
      if(j<8||q.r2[i]!==g.r2||q.l[i]!==g.l){uno=true;q.r2[i]=g.r2;q.l[i]=g.l;for(j=0;j<8;j++)a[k+j]=ga[j];for(m in q.mm)q.mm[m].x.push(i)}}
    if(i===n){if(uno){q.t={};q.x={}}return q}}
  q={g:G.slice(),r2:[],l:[],a:new Float64Array(8*n),t:{},x:{},mm:{}};for(i=0;i<n;i++){g=G[i];ga=g.a;q.r2.push(g.r2);q.l.push(g.l);for(j=0;j<8;j++)q.a[k++]=ga[j]}
  NOTI.set(G,q);return q;
}
function forzaPiena(rosa){
  var q=noti(rosa.g),x=q.x[rosa.modulo]||(q.x[rosa.modulo]=forzaDa(migliore(rosa,0,0,0,0,q),true));
  return {attAbs:x.attAbs,difAbs:x.difAbs,qualAbs:x.qualAbs,qr:x.qr};
}
function livella(sq){var v=LIV((sq.attAbs+sq.difAbs)/2);COMP=PEN(v);P2=PEN2(v);SD_TIT=AMPV(v);S1=SC(v);RIS=5.5*S1;CAR0=CART(v);return v}
/* fuori categoria: rarissimi giocatori molto sopra la propria squadra, solo sotto il livello delle prime serie forti. Metà ragazzi (17-20 anni) che cresceranno,
   metà a fine carriera (32-35), questi ultimi fragili (g.fr) in due casi su tre. PU = probabilità per squadra alla nascita; negli anni ne arrivano pochi altri */
var PU=.10;
function pUni(v){return UNI*PU*lim((70-v)/8,0,1)}
function stacco(v,rng){return Math.min((3+1.6*Math.abs(gauss(rng)))*AMPV(v),Math.max(1.8*AMPV(v),76-v))}
function unico(g,rng){var gi=rng()<.5;g.eta=gi?17+Math.floor(4*rng()):32+Math.floor(4*rng())+(g.r==="P"?2:0);if(!gi&&rng()<.67)g.fr=1;return g}
var UNI=1;
/* quanto pesa ogni posizione nell'attacco e nella difesa della squadra */
var PA={P:0.10,D:0.45,C:1.25,A:2.05}, PD={P:1.90,D:1.55,C:0.75,A:0.10};
/* con quali caratteristiche (somma 1): PAR DIF PAS TEC TIR VEL FIS */
var OFF={P:[0,0,1,0,0,0,0],D:[0,0,.5,0,0,.25,.25],C:[0,0,.35,.35,.15,.15,0],A:[0,0,.08,.27,.40,.15,.10]};
var DFE={P:[.62,.23,0,0,0,0,.15],D:[0,.55,0,0,0,.20,.25],C:[0,.5,.1,0,0,.1,.3],A:[0,0,0,0,0,.4,.6]};
var RUOLI=["P","D","C","A"];
/* peso di ogni caratteristica nel valore complessivo: media dei due contributi */
var PV={};RUOLI.forEach(function(r){PV[r]=OFF[r].map(function(x,i){return (1-P_CAR)*(PA[r]*x+PD[r]*DFE[r][i])/(PA[r]+PD[r])});PV[r].push(P_CAR)});

var MODULI={"4-4-2":{P:1,D:4,C:4,A:2},"4-3-3":{P:1,D:4,C:3,A:3},"3-5-2":{P:1,D:3,C:5,A:2},"4-5-1":{P:1,D:4,C:5,A:1},"5-3-2":{P:1,D:5,C:3,A:2},"3-4-3":{P:1,D:3,C:4,A:3},
  "4-2-3-1":{P:1,D:4,C:3,A:3},"4-3-1-2":{P:1,D:4,C:4,A:2},"3-4-1-2":{P:1,D:3,C:5,A:2},"3-4-2-1":{P:1,D:3,C:4,A:3}}; /* le varianti hanno gli stessi reparti di un modulo classico (BASE) */
var BASE={"4-2-3-1":"4-3-3","4-3-1-2":"4-4-2","3-4-1-2":"3-5-2","3-4-2-1":"3-4-3"};
/* posti di ogni modulo, da sinistra a destra: lati S, C, D per reparto */
var LATI={"4-4-2":{D:"SCCD",C:"SCCD",A:"CC"},"4-3-3":{D:"SCCD",C:"CCC",A:"SCD"},"3-5-2":{D:"CCC",C:"qCCCQ",A:"CC"},"4-5-1":{D:"SCCD",C:"SCCCD",A:"C"},"5-3-2":{D:"SCCCD",C:"CCC",A:"CC"},"3-4-3":{D:"CCC",C:"SCCD",A:"SCD"},
  "4-2-3-1":{D:"SCCD",C:"mmt",A:"eCE"},"4-3-1-2":{D:"SCCD",C:"CmCt",A:"CC"},"3-4-1-2":{D:"CCC",C:"qCCQt",A:"CC"},"3-4-2-1":{D:"CCC",C:"qCCQ",A:"tCt"}};
/* posti specializzati (26 dicembre 2026, chiesti dall'utente; docs/MODULI.md): t trequartista, m mediano, q e Q quinto a sinistra e a destra, e ed E esterno alto.
   p = reparti in cui il posto esiste, r = i due reparti che servono: chi li ha tutti e due è perfetto e non perde nulla. x = punti persi da chi ne ha uno solo. l = lato */
var TIPI={t:{p:"CA",r:"CA",l:"C",x:{C:2,A:3}},m:{p:"C",r:"DC",l:"C",x:{C:1,D:3}},q:{p:"C",r:"DC",l:"S",x:{C:1.2,D:1.2}},Q:{p:"C",r:"DC",l:"D",x:{C:1.2,D:1.2}},e:{p:"A",r:"CA",l:"S",x:{C:1.5,A:0}},E:{p:"A",r:"CA",l:"D",x:{C:1.5,A:0}}};
function tipo(p,l){var T=TIPI[l];return T&&T.p.indexOf(p)>=0?T:null}
/* lato vero di un posto: S, C, D, s, d */
function latoDi(l){return TIPI[l]?TIPI[l].l:l}
/* come sta g nel posto p, l: "" al suo posto, "adatta" ha uno dei due reparti di un posto specializzato, "due" secondo reparto, "lato", "fuori" */
function come(g,p,l){
  var T=tipo(p,l),a=T&&T.r.indexOf(g.r)>=0;if(p==="P"||g.r==="P")return p===g.r?"":"fuori";
  if(a?T.x[g.r]&&!(g.r2&&T.r.indexOf(g.r2)>=0):g.r!==p)return a?"adatta":g.r2===p?"due":"fuori";
  return l&&fuoriLato(g,l,p)>0?"lato":"";
}
/* g può stare in quel posto senza essere fuori ruolo */
function sa(g,p,l){return g.r===p||g.r2===p||come(g,p,l)!=="fuori"}
var POSTI={};Object.keys(LATI).forEach(function(m){POSTI[m]=[{p:"P",l:"C"}];["D","C","A"].forEach(function(r){var c=LATI[m][r].split("");c.forEach(function(l,i){
  /* i posti centrali accanto a un altro: s = centro-sinistra, d = centro-destra; C resta quello di mezzo */
  var a=c.indexOf("C"),z=c.lastIndexOf("C");if(l==="C"&&a<z)l=i===a?"s":i===z?"d":"C";POSTI[m].push({p:r,l:l})})})});
/* rosa: 22 giocatori, uguale per tutti così ogni modulo è giocabile; il 22° è un difensore o un centrocampista (genera) */
var ROSTER={P:3,D:7,C:6,A:5}, QUOTA_LATI={D:"SSCCCDD",C:"SCCCCD",A:"SCCCD"};
var VICINO={D:["C"],C:["D","A"],A:["C"]};
var MISTI=.26, DUE_LATI=.33, TRE_LATI=.035; /* quanti hanno un secondo reparto; quanti coprono un lato vicino, o tutti e tre */
/* fuori posizione, in punti di livello rispetto al proprio ruolo */
var FUORI={due:[4,1],vicino:8,lontano:16,lato:1.5}; /* secondo reparto: tra -4 e -1; reparto vicino: almeno -8; lontano: almeno -16; ogni lato di distanza: -1,5 */
/* indole del modulo: punti interni in più in attacco e in meno in difesa. NORMA toglie l'effetto del solo conteggio degli uomini sulla media (misurato su 2.958 rose con la curva dei valori, facendo giocare a ognuna tutti i moduli) */
var INDOLE={"4-4-2":0,"4-3-3":1.5,"3-5-2":.5,"4-5-1":-1.5,"5-3-2":-2,"3-4-3":2.5,"4-2-3-1":1,"4-3-1-2":.25,"3-4-1-2":.75,"3-4-2-1":2};
var NORMA={"4-4-2":[.30,-.19],"4-3-3":[-.70,.96],"3-5-2":[-1.20,1.47],"4-5-1":[.74,-1.18],"5-3-2":[.04,0],"3-4-3":[-.61,.77],
  "4-2-3-1":[-.83,1.18],"4-3-1-2":[.03,.25],"3-4-1-2":[-.90,1.24],"3-4-2-1":[-2.27,2.68]};

/* ---- utilità ---- */
function gauss(rng){var u=1-rng(),v=rng();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
function lim(x,a,b){return x<a?a:x>b?b:x}
/* come pesca, su due elenchi: i[k] ha peso w[k] */
function pesca2(i,w,rng){var s=0,k,n=w.length,u;for(k=0;k<n;k++)s+=w[k];var x=rng()*s;for(k=0;k<n;k++){u=i[k];x-=w[k];if(x<0)break}return u}
function pesca(o,rng){var s=0,k;for(k in o)s+=o[k];var x=rng()*s,u;for(k in o){u=k;x-=o[k];if(x<0)break}return u}
/* seme per squadra: stesso seme di partenza + stesso nome = stessa rosa, qualunque sia l'ordine */
function seme(base,testo){var h=(base|0)^2166136261;for(var i=0;i<testo.length;i++){h^=testo.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function forza(t){return 0.4*(t.attAbs+t.difAbs)/2+0.6*t.qualAbs}
function copia(g){var c=Object.assign({},g);c.a=g.a.slice();return c}

/* ---- valore dei giocatori ---- */
var RIF=[0,0,.24,.34,.22,.15,.05];
function off(p,a){if(p!=='A')return OFF[p];var y=0,F=OFF.A;for(var j=1;j<7;j++)y+=(RIF[j]-F[j])*a[j];return y>0?RIF:F}
var ESTR={};RUOLI.forEach(function(r){ESTR[r]=[1,2,3,4,5,6].filter(function(j){return TIPO[r][j]==="e"})});
function extra(a,p){var s=0,E=ESTR[p];for(var i=0;i<E.length;i++)if(a[E[i]]>SOGLIA_E)s+=a[E[i]]-SOGLIA_E;return 5*P_EXTRA*s}
function resa(g,p){return g.r==="P"&&p!=="P"?MAL_P:1}
/* valore 0-100 nella posizione p (se manca, nel suo ruolo) */
/* i conti qui sotto si fanno milioni di volte a stagione: reparti e pesi sono numerati (NR: P, D, C, A) per non cercarli per nome. PVR = pesi del valore per l'attaccante rifinitore, DRIF = differenza tra i pesi del rifinitore e quelli della punta */
var NR={P:0,D:1,C:2,A:3},PVN=RUOLI.map(function(r){return PV[r]}),ESN=RUOLI.map(function(r){return ESTR[r]}),DRIF=RIF.map(function(x,j){return x-OFF.A[j]}),
  PVR=PV.A.map(function(x,j){return x+(j<7?(1-P_CAR)*PA.A*(RIF[j]-OFF.A[j])/(PA.A+PD.A):0)});
/* r, p = numeri del ruolo e della posizione */
function grezzoN(a,r,p){var w=PVN[p],E=ESN[p],s=0,i,x;
  if(p===3){var y=0;for(i=1;i<7;i++)y+=DRIF[i]*a[i];if(y>0)w=PVR}
  for(i=0;i<E.length;i++){x=a[E[i]];if(x>SOGLIA_E)s+=x-SOGLIA_E}
  x=5*(w[0]*a[0]+w[1]*a[1]+w[2]*a[2]+w[3]*a[3]+w[4]*a[4]+w[5]*a[5]+w[6]*a[6]+w[7]*a[7])+5*P_EXTRA*s;if(r===0&&p!==0)x*=MAL_P;return x<100?x:100}
function grezzo(g,p){return grezzoN(g.a,NR[g.r],NR[p])}
/* fuori dal proprio reparto non bastano le caratteristiche: conta l'abitudine. Chi ha quel secondo reparto (g.r2) perde poco */
function fuoriRuolo(g,p,x,v,l){
  var T=tipo(p,l),z0;if(T&&T.r.indexOf(g.r)>=0)return v-(g.r2&&T.r.indexOf(g.r2)>=0?0:T.x[g.r]*SC(v))-x;
  if(T&&p===g.r2)return fuoriRuolo(g,p,x,v)-T.x[p]*SC(v);
  if(p===g.r||p==="P"||g.r==="P")return 0;var z=SC(v);
  return (p===g.r2?lim(x-1,v-FUORI.due[0]*z,v-FUORI.due[1]*z):Math.min(x,v-(VICINO[g.r].indexOf(p)>=0?FUORI.vicino:FUORI.lontano)*z))-x;
}
/* lati coperti: g.l, il primo è quello naturale. Punti persi a giocare sul lato l.
   Nei posti di centro-sinistra e centro-destra (s, d) perde solo chi tende dalla parte opposta: 1 punto se copre anche il centro, 2 se no.
   In attacco (p = "A") s e d dicono solo dove sta l'uomo: le due punte sono tutte e due centrali (dall'utente, 26 dicembre 2026) */
function fuoriLato(g,l,p,v){var x=lato0(g,p==="A"&&(l==="s"||l==="d")?"C":l);return x&&x*SC(v===undefined?grezzo(g,g.r):v)}
/* tabella: posto x lati coperti, riempita la prima volta che serve */
var TL={};
function lato0(g,l){
  if(!l||!g.l||g.r==="P")return 0;var t=TL[l]||(TL[l]={}),x=t[g.l];return x===undefined?t[g.l]=lato1(g,l):x;
}
function lato1(g,l){
  l=latoDi(l);
  if(!l||!g.l||g.r==="P"||g.l.indexOf(l)>=0)return 0;
  if(l==="s"||l==="d"){var qui=l==="s"?"S":"D",la=l==="s"?"D":"S";return g.l.indexOf(qui)>=0||g.l.indexOf(la)<0?0:g.l.indexOf("C")>=0?1:2}
  return FUORI.lato*(l==="C"||g.l.indexOf("C")>=0?1:2);
}
/* rendimento nel reparto p e, se indicato, sul lato l */
/* v (facoltativo) = grezzo(g,g.r) già calcolato */
function valEsatto(g,p,l,v){p=p||g.r;if(v===undefined)v=grezzo(g,g.r);if(p===g.r&&!l)return v;var x=p===g.r?v:grezzo(g,p);return x+fuoriRuolo(g,p,x,v,l)-fuoriLato(g,l,p,v)}
function valore(g,p){return Math.round(valEsatto(g,p))}
function aggiorna(g){g.v=valore(g);return g}
/* giocatore completo: almeno una caratteristica estranea sopra la soglia; a centrocampo, dove non ce ne sono, tutto da 14 in su tranne il Carattere */
function completo(g){for(var j=1;j<7;j++)if(TIPO[g.r][j]==="e"&&g.a[j]>SOGLIA_E)return true;return g.r==="C"&&g.a.slice(1,7).every(function(x){return x>=14})}

/* ---- formazione ---- */
/* mette i giocatori l nei posti P ([{p,l}]) in modo che la somma dei rendimenti sia la più alta possibile (metodo ungherese).
   Restituisce un giocatore, o null, per ogni posto. oggi = vero: conta anche la Condizione.
   mem (facoltativa) = {} da ripassare a ogni chiamata con gli stessi l e P: si rifanno i conti solo dei giocatori in mem.x, un elenco di posizioni in l; senza mem.x si rifanno tutti */
/* si chiama decine di migliaia di volte: gli elenchi di lavoro sono riusati, i valori di ogni giocatore nei reparti si calcolano una volta sola e quello che dipende solo da posto, ruolo e lati sta in tabelle */
var AU=new Float64Array(64),AV=new Float64Array(64),AM=new Float64Array(64),AP=new Int32Array(64),AW=new Int32Array(64),AS=new Uint8Array(64),AX=[0,0,0,0];
/* un tipo di posto {p, l}: k e w = come fuoriRuolo tratta ogni coppia di reparti (5 x ruolo + secondo reparto, 4 = non c'è): 0 niente, 1 posto specializzato con uno dei suoi reparti (w = punti persi), 2 secondo reparto (w = punti persi in più se il posto è specializzato), 3 fuori ruolo (w = punti persi).
   f = lato0 per ogni combinazione di lati (NL) */
var TP={},NL={},NLN=0,PIANI=new WeakMap();
function tipoPosto(p,l){
  var c=p+l,q=TP[c],T=tipo(p,l),i,j,r,r2,n;if(q)return q;q=TP[c]={p:NR[p],l:l,pp:p,k:[],w:[],f:[]};
  for(i=0;i<4;i++)for(j=0;j<5;j++){r=RUOLI[i];r2=RUOLI[j];n=5*i+j;q.k[n]=0;q.w[n]=0;
    if(T&&T.r.indexOf(r)>=0){q.k[n]=1;q.w[n]=r2&&T.r.indexOf(r2)>=0?0:T.x[r]}
    else if(p===r||p==="P"||r==="P")q.k[n]=0;
    else if(p===r2){q.k[n]=2;q.w[n]=T?T.x[p]:0}
    else{q.k[n]=3;q.w[n]=VICINO[r].indexOf(p)>=0?FUORI.vicino:FUORI.lontano}}
  return q;
}
/* i tipi di posto diversi di un elenco P e, per ogni posto, quale */
function piano(P){
  var z=PIANI.get(P),i,k,q;if(z&&z.d.length===P.length)return z;z={T:[],d:[]};
  for(i=0;i<P.length;i++){q=tipoPosto(P[i].p,P[i].l);k=z.T.indexOf(q);if(k<0)k=z.T.push(q)-1;z.d.push(k)}
  PIANI.set(P,z);return z;
}
/* costo del giocatore g in ognuno dei tipi di posto T, scritto nella posizione ig degli elenchi C: 300 (un portiere fuori porta o un altro in porta) o la stanchezza, meno valEsatto */
function costi(T,C,g,ig,oggi){
  var a=g.a,r=NR[g.r],r2=g.r2?NR[g.r2]:4,l=g.l,v=grezzoN(a,r,r),z=SC(v),k=oggi?calo(g):0,st=k?k*PEN(v)/.3:0,X=AX,i,n=5*r+r2,li=-1;
  if(l&&r!==0){li=NL[l];if(li===undefined)li=NL[l]=NLN++}
  X[0]=X[1]=X[2]=X[3]=-1;X[r]=v;
  for(i=0;i<T.length;i++){
    var q=T[i],p=q.p,x=X[p],w=q.w[n],f=0,c;if(x===-1)x=X[p]=grezzoN(a,r,p);
    switch(q.k[n]){case 1:f=v-w*z-x;break;case 2:f=lim(x-1,v-FUORI.due[0]*z,v-FUORI.due[1]*z)-x;if(w)f-=w*z;break;case 3:f=Math.min(x,v-w*z)-x}
    if(li>=0){c=q.f[li];if(c===undefined){while(q.f.length<li)q.f.push(undefined);c=q.f[li]=lato0(g,p===3&&(q.l==="s"||q.l==="d")?"C":q.l)}c*=z}else c=0;
    C[i][ig]=((r===0)!==(p===0)?300:st)-(x+f-c)}
}
function assegna(l,P,oggi,mem){
  var n=P.length,L=l.length,m=Math.max(L,n),i,j,Q,costo,q;
  if(m>=AU.length){AU=new Float64Array(2*m);AV=new Float64Array(2*m);AM=new Float64Array(2*m);AP=new Int32Array(2*m);AW=new Int32Array(2*m);AS=new Uint8Array(2*m)}
  q=piano(P);
  if(mem&&mem.x&&mem.K){Q=mem.K;for(i=0;i<mem.x.length;i++)costi(q.T,Q,l[mem.x[i]],mem.x[i],oggi)}
  else{Q=[];for(i=0;i<q.T.length;i++)Q.push(new Float64Array(L));for(i=0;i<L;i++)costi(q.T,Q,l[i],i,oggi);if(mem)mem.K=Q}
  costo=[];for(i=0;i<n;i++)costo.push(Q[q.d[i]]);
  if(mem)mem.x=[];
  var u=AU,v=AV,p=AP,via=AW,minv=AM,us=AS;
  for(j=0;j<=m;j++){v[j]=0;p[j]=0;via[j]=0}for(i=0;i<=n;i++)u[i]=0;
  for(i=1;i<=n;i++){
    p[0]=i;var j0=0;for(j=0;j<=m;j++){minv[j]=Infinity;us[j]=0}
    do{us[j0]=1;var i0=p[j0],d=Infinity,j1=0,c=costo[i0-1],ui=u[i0];
      for(j=1;j<=m;j++)if(!us[j]){var x=(j<=L?c[j-1]:1e4)-ui-v[j];if(x<minv[j]){minv[j]=x;via[j]=j0}else x=minv[j];if(x<d){d=x;j1=j}}
      if(d!==0)for(j=0;j<=m;j++)if(us[j]){u[p[j]]+=d;v[j]-=d}else minv[j]-=d;
      j0=j1}while(p[j0]);
    do{j1=via[j0];p[j0]=p[j1];j0=j1}while(j0);
  }
  var o=[];for(i=0;i<n;i++)o.push(null);for(j=1;j<=L;j++)if(p[j])o[p[j]-1]=l[j-1];return o;
}
/* undici titolari nei posti del modulo; assenti = elenco facoltativo di id non disponibili.
   Questa non guarda squalifiche, infortuni e Condizione (salvo oggi = vero): serve a taratura e invecchiamento, che non devono dipendere da un rosso */
/* q (facoltativo) = noti(rosa.g) appena chiesto */
function migliore(rosa,modulo,assenti,oggi,mem,q){
  var m=modulo||rosa.modulo,P=POSTI[m],t=[],l;if(!q&&!oggi&&!mem&&!(assenti&&assenti.length))q=noti(rosa.g);if(q){l=q.t[m];mem=q.mm[m]||(q.mm[m]={})}
  if(!l){l=assegna(assenti&&assenti.length?rosa.g.filter(function(g){return assenti.indexOf(g.id)<0}):rosa.g,P,oggi,mem);if(q)q.t[m]=l}
  for(var i=0;i<P.length;i++)if(l[i])t.push({g:l[i],p:P[i].p,l:P[i].l});
  return {modulo:m,t:t};
}
/* chi oggi non può giocare: squalificato (g.q) o infortunato (g.i) */
function fuori(g){return g.q>0||g.i>0}
/* la formazione da mandare in campo: senza squalificati e infortunati, scegliendo chi rende di più con la Condizione di oggi */
function migliorFormazione(rosa,modulo,assenti,eu){ /* eu = coppa: le squalifiche (g.q) valgono solo in campionato */
  return migliore(rosa,modulo,rosa.g.filter(eu?function(g){return g.i>0}:fuori).map(function(g){return g.id}).concat(assenti||[]),true);
}
/* attacco, difesa e qualità equivalenti di una formazione {modulo, t:[{g,p,l}]}, nella scala interna del motore.
   Il morale (50 = neutro) e la Condizione (100 = riposato) spostano di poco il livello di ciascuno; k (facoltativo) = punti di livello persi per la stanchezza a partita in corso. */
/* neutra = vero: tutti col morale a 50 e riposati, qualunque sia il loro stato. È la forza tarata */
/* neutra: 1 = tutti riposati e col morale neutro; 2 = lo stesso, ma resta il calo dei singoli posti (k) */
function forzaDa(f,neutra){
  var ma=0,md=0,sa=0,sd=0,wa=0,wd=0,c=0,n=f.t.length;
  for(var i=0;i<n;i++){
    var g=f.t[i].g,p=f.t[i].p,o=0,d=0,a=g.a,k=resa(g,p),q=neutra===2?-(f.t[i].k||0):neutra?0:MOR_MAX*((g.m===undefined?50:g.m)-50)/50-calo(g)-(f.t[i].k||0),b=extra(a,p)-fuoriLato(g,f.t[i].l,p);
    if(p!==g.r||TIPI[f.t[i].l])b+=fuoriRuolo(g,p,grezzo(g,p),grezzo(g,g.r),f.t[i].l);
    var O=off(p,a);for(var j=0;j<7;j++){o+=O[j]*a[j];d+=DFE[p][j]*a[j]}
    ma+=PA[p]*q;md+=PD[p]*q;sa+=PA[p]*(5*o*k+b);sd+=PD[p]*(5*d*k+b);wa+=PA[p];wd+=PD[p];c+=a[CRT];
  }
  /* in inferiorità numerica: stesso effetto di un'espulsione per ogni uomo in meno (40 = scala del motore) */
  var lm=(sa/wa+sd/wd)/2,lf=INV(lm),lp=(sa/wa-sd/wd)/2/PEN2(lm),k0=Math.max(0,11-n), A=lf+lp+ma/wa/.3+k0*40*Math.log(ROSSO.suo), D=lf-lp+md/wd/.3-k0*40*Math.log(ROSSO.avv), qr=K_CAR*(c/n-CART(lm)), z=INDOLE[f.modulo], N0=NORMA[f.modulo];
  if(N0){A+=z-N0[0];D-=z+N0[1]}
  return {attAbs:A,difAbs:D,qualAbs:(A+D)/2+qr,qr:qr};
}

/* ---- creazione di un giocatore ---- */
/* loc = giocatori del paese: volutamente più che nella realtà, scelta dell'utente. min = squadre forti, max = squadre deboli */
var QUOTE={
 Italia:{loc:"ITA",min:.65,max:.93,altri:{BRA:6,ARG:8,FRA:8,ESP:6,GER:3,POR:4,NED:4,BEL:3,NGA:4,SEN:5,CIV:4,GHA:4,MAR:4,SRB:5,CRO:5,ALB:6,POL:4,SWE:3,DEN:4,URU:3,SUI:3,ROU:3,NOR:2,AUT:2,CZE:2,SVK:2,SVN:2,UKR:2,GRE:2,TUR:2,ALG:2,CMR:2,GUI:1,COL:3,USA:1,BIH:2,MNE:1,MKD:1,KOS:1,FIN:1,ISL:1,PAR:1,CHI:1,ECU:1}},
 Inghilterra:{loc:"ENG",min:.62,max:.92,altri:{SCO:9,IRL:12,WAL:10,FRA:8,NED:5,BEL:4,GER:4,POR:6,ESP:6,BRA:6,ARG:4,NGA:5,SEN:3,CIV:3,GHA:4,MAR:2,DEN:5,SWE:4,SRB:2,CRO:2,POL:3,URU:2,NIR:8,NOR:3,SUI:2,AUT:2,UKR:2,CZE:1,TUR:2,GRE:1,JAM:3,USA:3,CAN:1,AUS:3,JPN:2,KOR:2,ALG:2,CMR:2,COD:2,EGY:1,COL:2,ECU:2,PAR:1,MEX:1,ISL:1,FIN:1,HUN:1,NZL:1}},
 Brasile:{loc:"BRA",min:.90,max:.97,altri:{ARG:10,URU:7,POR:1,PAR:5,COL:5,CHI:3,ECU:3,VEN:2,PER:1,BOL:1}},
 Spagna:{loc:"ESP",min:.72,max:.94,altri:{ARG:10,FRA:8,POR:7,BRA:7,URU:5,COL:4,MAR:5,SEN:3,NGA:2,GHA:2,CIV:2,GER:2,NED:2,BEL:2,CRO:2,SRB:2,ITA:2,ENG:1,DEN:1,SWE:1,VEN:2,ECU:1,PAR:1,CHI:1,MEX:1,CMR:1,ALG:1,CPV:1,GUI:1,NOR:1,SUI:1,ROU:1,UKR:1,GEO:1,SVK:1,SVN:1,TUR:1,MNE:1,USA:1,JPN:1}},
 Germania:{loc:"GER",min:.65,max:.92,altri:{AUT:10,FRA:8,TUR:7,NED:5,DEN:5,CRO:4,BEL:4,POL:4,ESP:3,BRA:3,SWE:3,SRB:3,ALB:3,CIV:3,GHA:3,NGA:3,SEN:2,MAR:2,ENG:2,POR:2,ITA:2,SUI:5,CZE:3,HUN:3,BIH:3,KOS:4,NOR:3,SVN:2,SVK:2,GRE:2,UKR:2,USA:3,JPN:4,KOR:2,COD:2,CMR:2,ALG:1,TUN:1,GUI:1,LUX:1,ISL:1,FIN:1,MKD:1,GEO:1,AUS:1,CAN:1}},
 Francia:{loc:"FRA",min:.65,max:.90,altri:{SEN:10,CIV:8,MAR:6,MLI:7,BRA:6,POR:5,BEL:5,GHA:4,NGA:4,ESP:3,ARG:4,DEN:3,NED:3,ENG:2,CRO:2,SRB:2,SWE:2,URU:1,COL:2,ITA:1,ALG:7,TUN:4,CMR:6,COD:6,GUI:5,BFA:3,CPV:2,SUI:2,LUX:1,NOR:1,POL:1,TUR:1,GRE:1,GEO:1,CZE:1,HUN:1,ROU:1,USA:1,CAN:1,JPN:1,PAR:1,ECU:1,EGY:1}},
 Estonia:{loc:"EST",min:.80,max:.94,altri:{UKR:4,RUS:2,FIN:4,GEO:2,NGA:4,GHA:2,SEN:2,BRA:3,CRO:1,SRB:1,FRA:1,JPN:1}},
 Lituania:{loc:"LTU",min:.70,max:.90,altri:{UKR:5,NGA:4,SEN:3,GHA:2,BRA:4,CRO:3,SRB:2,ESP:2,FRA:3,GEO:2,LVA:2,POR:2,ARG:1}},
 Lettonia:{loc:"LVA",min:.60,max:.88,altri:{SEN:7,NGA:6,UKR:5,BRA:5,SRB:3,CRO:3,GHA:3,CIV:2,FRA:2,GEO:2,LTU:2,COL:1,JPN:1}},
 "Malta":{loc:"MLT",min:.50,max:.72,altri:{BRA:14,ITA:6,ARG:4,SRB:4,NGA:5,COL:4,ALB:2,ENG:2,GHA:2,CRO:2,MNE:1,CIV:2}},
 "Fær Øer":{loc:"FRO",min:.72,max:.90,altri:{DEN:20,NOR:6,SWE:3,ISL:4,SRB:3,NGA:3,SEN:3,POL:2,FIN:1}},
 "Moldavia":{loc:"MDA",min:.52,max:.85,altri:{ROU:6,UKR:6,NGA:5,GHA:3,SEN:3,BRA:6,BFA:2,CIV:2,MLI:2,COL:2,SRB:1,RUS:2,GEO:2}},
 "Singapore":{loc:"SGP",min:.62,max:.85,altri:{MAS:6,JPN:8,KOR:4,AUS:3,BRA:4,SRB:2,CRO:2,ENG:1,NED:1,FRA:1,GER:1,SWE:1}},
 Andorra:{loc:"AND",min:.40,max:.55,altri:{ESP:50,POR:9,FRA:8,ARG:7,BRA:4,COL:3,URU:2,MAR:3,SEN:1,CHI:1}},
 Gibilterra:{loc:"GIB",min:.40,max:.60,altri:{ESP:45,ENG:14,MAR:4,POR:4,ARG:4,ITA:1,BRA:2,SCO:1,IRL:1,NGA:2}},
 "San Marino":{loc:"SMR",min:.60,max:.60,altri:{ITA:50,ALB:3,ARG:2,SEN:1,MAR:1,ROU:1,UKR:1}}
};
/* Paesi senza voce propria (campionati futuri): la nazionalità locale si riconosce dal nome del paese in nomi.js, i pochi stranieri
   vengono dalla zona: prima i vicini, poi il resto. Per ritoccare un paese basta dargli una voce in QUOTE. */
var ZONE={
 nord:[["SWE","NOR","DEN","FIN","ISL"],{NED:2,ENG:2,NGA:3,GHA:3,GUI:1,SEN:2,CIV:1,GER:1,AUS:1,USA:2,SRB:1,BIH:1,KOS:2,JPN:1}],
 ovest:[["NED","BEL","LUX","SUI","AUT","SCO","IRL","NIR","WAL"],{FRA:4,GER:5,ENG:4,ITA:1,ESP:2,DEN:2,SWE:2,CRO:1,SRB:2,BIH:2,ALB:1,KOS:2,TUR:2,MAR:2,GHA:2,NGA:2,CIV:2,SEN:2,CMR:1,COD:2,JPN:2,BRA:2,USA:1,POL:1,HUN:1,CZE:1}],
 iberia:[["POR"],{BRA:20,CPV:6,ESP:5,FRA:4,ARG:4,COL:3,URU:2,SEN:2,NGA:2,GHA:1,CIV:1,MLI:1,MAR:1,VEN:1,MEX:1,ECU:1,DEN:1,SWE:1,JPN:1}],
 est:[["POL","CZE","SVK","HUN","SVN","ROU","BUL","UKR","RUS","BLR","GEO"],{SRB:4,CRO:4,BIH:3,MKD:1,MNE:1,GRE:1,ESP:2,POR:2,BRA:4,ARG:1,COL:1,NGA:2,SEN:1,GHA:1,CIV:1,CMR:1,FRA:2,GER:1}],
 balcani:[["SRB","CRO","BIH","MKD","MNE","KOS","ALB","SVN","GRE","BUL","TUR","CYP","ISR"],{BRA:4,ARG:2,NGA:3,GHA:2,SEN:2,CIV:1,CMR:1,FRA:2,ESP:2,POR:3,ROU:2,POL:1,UKR:1,GEO:1,COL:1,ALG:1}],
 sud:[["ARG","URU","PAR","CHI","BOL","PER","ECU","COL","VEN","BRA"],{ESP:1,MEX:1,PAN:1,CRC:1}],
 america:[["USA","CAN","MEX","CRC","PAN","JAM"],{ARG:5,BRA:5,COL:4,URU:2,PAR:2,ECU:2,VEN:2,CHI:1,PER:1,ENG:3,GER:2,FRA:2,ESP:2,NGA:1,GHA:2,SEN:1,POL:1,DEN:1,JPN:1}],
 golfo:[["KSA","IRQ","IRN"],{EGY:4,MAR:4,ALG:3,TUN:3,BRA:8,ARG:3,POR:4,FRA:4,ESP:3,SEN:3,CIV:2,CMR:1,COL:1,SRB:1,CRO:1,NED:1}],
 africa:[["NGA","SEN","CIV","GHA","MAR","MLI","CMR","ALG","TUN","EGY","COD","GUI","BFA","CPV"],{FRA:2,BRA:2}],
 oriente:[["JPN","KOR","AUS","NZL"],{BRA:8,ESP:1,ENG:3,SCO:1,SRB:2,CRO:2,NED:1,SWE:1,ARG:1,COL:1,POL:1,DEN:1}]};
var LOCALI={ARG:[.88,.96],URU:[.90,.97],COL:[.90,.97],CHI:[.86,.95],PAR:[.88,.96],PER:[.85,.95],ECU:[.86,.95],BOL:[.85,.95],VEN:[.90,.97],USA:[.65,.85],CHN:[.85,.94],MAS:[.70,.90],QAT:[.65,.85],UAE:[.65,.85],UZB:[.88,.96],CAN:[.65,.85],JPN:[.85,.96],KOR:[.86,.96],AUS:[.80,.92],KSA:[.72,.93],LUX:[.60,.85],CYP:[.60,.85]};
var FATTE={};
function quote(paese){
  if(QUOTE[paese])return QUOTE[paese];if(FATTE[paese])return FATTE[paese];
  var c=N.nazioni().filter(function(k){return k===paese||N.etichetta(k)===paese})[0];if(!c)return QUOTE.Italia; /* anche il codice, per i club esteri incontrati nelle coppe */
  var zona={QAT:"KSA",UAE:"KSA",UZB:"KSA",CHN:"JPN",MAS:"JPN"}[c]||c;
  var q={loc:c,min:(LOCALI[c]||[.68])[0],max:(LOCALI[c]||[0,.92])[1],altri:{}},z,k;
  for(z in ZONE)if(ZONE[z][0].indexOf(zona)>=0){ZONE[z][0].forEach(function(v){if(v!==c)q.altri[v]=6});for(k in ZONE[z][1])if(k!==c&&!q.altri[k])q.altri[k]=ZONE[z][1][k]}
  return FATTE[paese]=q;
}
function nazionalita(paese,F,rng){
  var q=quote(paese),x=lim((F-40)/50,0,1);
  return rng()<q.max+(q.min-q.max)*x?q.loc:pesca(q.altri,rng);
}
/* profilo = scarti delle caratteristiche dal livello del giocatore: è ciò che lo rende diverso dagli altri a parità di valore */
function profilo(r,liv,rng){
  var d=[],u=[],j,compl=rng()<0.012+0.10*lim((liv-72)/12,0,1);
  for(j=0;j<8;j++){var T=TIPO[r][j];
    if(j===CRT)d.push(0);
    else if(T==="k")d.push(0.8+1.3*gauss(rng));
    else if(T==="u"){u.push(j);d.push(compl?0.5+1.2*gauss(rng):-0.6+2.6*gauss(rng))}
    else d.push(0);
  }
  if(!compl&&u.length)d[u[Math.floor(rng()*u.length)]]-=2.5+3.5*rng(); /* almeno un punto debole */
  return {d:d,compl:compl};
}
/* caratteristiche per arrivare al valore voluto: si cerca il livello di base che, con quel profilo, dà quel valore */
function caratteristiche(g,liv){
  var lo=-12,hi=34,a=g.a,r=g.r,d=g._p.d,j;
  for(var i=0;i<18;i++){var x=(lo+hi)/2,s=0;
    for(j=0;j<7;j++)if(TIPO[r][j]!=="e")s+=PV[r][j]*(a[j]=lim(x+d[j],1,20));
    if(5*s/(1-P_CAR)<liv)lo=x;else hi=x}
}
function mediaChiave(g){var s=0,n=0;for(var j=0;j<7;j++)if(TIPO[g.r][j]==="k"){s+=g.a[j];n++}return s/n}
/* estranee: non dipendono dal livello (di solito 2-8, mai oltre 11), salvo i completi. Mai sopra le chiave. */
function estranee(g,rng){
  var k=mediaChiave(g),e=[],j;
  for(j=1;j<7;j++)if(TIPO[g.r][j]==="e"){e.push(j);g.a[j]=Math.round(lim(5+2.2*gauss(rng),1,Math.max(2,Math.min(SOGLIA_E,k-2))))}
  if(TIPO[g.r][PAR]==="e")g.a[PAR]=1+Math.floor(3*rng());
  /* chi ha un secondo reparto è meno sprovveduto in ciò che lì serve */
  if(g.r==="D"&&g.r2){g.a[TEC]=Math.round(lim(k-3+1.5*gauss(rng),4,SOGLIA_E));g.a[TIR]=Math.round(lim(k-6+2*gauss(rng),2,SOGLIA_E))}
  if(g.r==="A"&&g.r2)g.a[DIF]=Math.round(lim(k-4+1.5*gauss(rng),4,SOGLIA_E));
  if(g._p.compl&&e.length&&k>=14){var q=e[Math.floor(rng()*e.length)];g.a[q]=Math.round(lim(13+4*rng(),12,k-1))}
}
/* squadre B (rosa.b = 1): quasi tutti sotto i 23 anni */
function eta0(rng,b){var z=gauss(rng);return Math.round(b?lim(20.3+1.8*z,17,25):lim(26+4.6*z,17,37))}
/* lati coperti a partire da quello naturale: sinistra e destra insieme solo passando dal centro */
function copre(l,rng){var x=rng();return x<TRE_LATI?l==="C"?"CSD":l==="S"?"SCD":"DCS":x<TRE_LATI+DUE_LATI?l+(l==="C"?(rng()<.5?"S":"D"):"C"):l}
function giocatore(r,naz,eta,liv,rng,usati,lato){
  var g={id:Math.floor(rng()*1048576).toString(36)+"-"+Math.floor(rng()*1073741824).toString(36),n:N.crea(naz,rng,usati),naz:naz,eta:eta,r:r,a:[1,1,1,1,1,1,1,1],v:0,m:50};
  liv=lim(liv,9,97);var pr=profilo(r,liv,rng);
  g.a[CRT]=lim(CAR0+3.6*gauss(rng),1,20);
  if(r!=="P"){g.l=copre(lato||"C",rng);if(rng()<MISTI)g.r2=VICINO[r][Math.floor(rng()*VICINO[r].length)]}
  g._p=pr;g._l=liv;caratteristiche(g,liv);
  return g;
}
/* da scarti continui a numeri interi, con le estranee */
function chiudi(g,rng){
  for(var j=0;j<8;j++)if(TIPO[g.r][j]!=="e")g.a[j]=lim(Math.floor(g.a[j]+rng()),1,20);
  estranee(g,rng);delete g._l;delete g._p;return aggiorna(g);
}

/* ---- adattamento alla forza voluta ---- */
function errori(f,sq){var x=forzaDa(f,true);return [sq.attAbs-x.attAbs,sq.difAbs-x.difAbs,sq.qualAbs-(sq.attAbs+sq.difAbs)/2-x.qr]}
/* ritocchi di +/-1 sui titolari finché la formazione migliore dà la forza voluta. a[] è condiviso con i giocatori veri. */
/* giovani = vero: chi non ha più di GIOV anni non viene toccato, la sua crescita è sua. Se la squadra deve salire o scendere cambiano gli altri */
var GIOV=24, SAZIO=94; /* da SAZIO-20 in su un giovane cresce sempre meno, anche quelli dell'utente */
function ritocca(rosa,sq,rng,giovani,tetto){livella(sq);
  function alto(g){return tetto&&valEsatto(g)>=tetto+.5} /* oltre il tetto (genera): la mossa si annulla */
  function fermo(g,s){return giovani&&(g.eta<=GIOV||s>0&&g.eta>30)} /* s = verso della mossa: chi ha passato i 30 può calare ma non risale */
  var R=rosa,mem={},f=migliore(R,0,0,0,mem),e=errori(f,sq),toccati={},blocco={},giro,fughe=0,top=1e9,cop;
  function norma(e){return e[0]*e[0]+e[1]*e[1]+e[2]*e[2]}
  function segna(){var n=norma(e);if(n<top){top=n;cop=R.g.map(function(x){return x.a.slice()})}} /* la mossa a caso può peggiorare: alla fine si torna al punto migliore */
  function torna(){R.g.forEach(function(x,i){for(var j=0;j<x.a.length;j++)x.a[j]=cop[i][j]});mem.x=null}
  for(giro=0;giro<900;giro++){
    var n0=norma(e);if(n0<0.02)break;
    var wa=0,wd=0,mosse=[];f.t.forEach(function(x){wa+=PA[x.p];wd+=PD[x.p]});
    f.t.forEach(function(x){if(fermo(x.g))return;var bl=blocco[x.g.id],tc=toccati[x.g.id],TX=TIPO[x.p],TG=TIPO[x.g.r],OP=OFF[x.p],DP=DFE[x.p],pa=PA[x.p],pd=PD[x.p];for(var j=0;j<8;j++){
      if(TX[j]==="e"||TG[j]==="e")continue;
      for(var s=-1;s<=1;s+=2){var v=x.g.a[j]+s,k=2*j+(s>0?1:0);if(fermo(x.g,s)||v<1||v>20||bl&&bl[k])continue;
        var ea=e[0],ed=e[1],eq=e[2];
        if(j===CRT)eq-=s*K_CAR/f.t.length;else{var da=s*2.5*pa*OP[j]/wa,dd=s*2.5*pd*DP[j]/wd;ea-=(da+dd)/COMP+(da-dd)/P2;ed-=(da+dd)/COMP-(da-dd)/P2}
        var n1=ea*ea+ed*ed+eq*eq;
        if(n1<n0-1e-9)mosse.push({x:x,j:j,s:s,k:k,n:n1,c:tc&&tc[j]||0});
      }}});
    if(!mosse.length){ /* bloccati perché ogni ritocco cambia gli undici: una mossa a caso dal punto migliore e si riprova */
      segna();if(n0<.06||fughe++>=(top>.25?40:8))break;torna();var y=f.t[Math.floor(rng()*f.t.length)].g,h=Math.floor(7*rng());
      if(TIPO[y.r][h]!=="e"&&!fermo(y)){var y0=y.a[h];y.a[h]=lim(y0+(rng()<.5?1:-1),1,20);if(y.a[h]>y0&&(alto(y)||fermo(y,1)))y.a[h]=y0}blocco={};f=migliore(R,0,0,0,mem);e=errori(f,sq);continue}
    /* lontano dal bersaglio: mossa a caso tra le utili, per non caricare sempre le stesse caratteristiche; vicino: la migliore */
    var m;
    if(n0>1.5){var mn=Math.min.apply(null,mosse.map(function(q){return q.c}));var l=mosse.filter(function(q){return q.c===mn});m=l[Math.floor(rng()*l.length)]}
    else{m=mosse[0];for(var im=1;im<mosse.length;im++)if(mosse[im].n<m.n)m=mosse[im]}
    m.x.g.a[m.j]+=m.s;var chi=R.g.indexOf(m.x.g);mem.x.push(chi);
    var su=m.s>0&&alto(m.x.g),f2=su?f:migliore(R,0,0,0,mem),e2=su?e:errori(f2,sq);
    if(su||norma(e2)>=n0-1e-9){m.x.g.a[m.j]-=m.s;mem.x.push(chi);(blocco[m.x.g.id]=blocco[m.x.g.id]||{})[m.k]=1;continue}
    var tm=toccati[m.x.g.id]=toccati[m.x.g.id]||{};tm[m.j]=(tm[m.j]||0)+1;f=f2;e=e2;blocco={};
  }
  segna();if(norma(e)>top)torna();
  rosa.g.forEach(aggiorna);
  return Math.sqrt(top);
}
/* di quanto spostare un giocatore se alla squadra mancano ea in attacco ed ed in difesa (punti di livello) */
function quota(r,ea,ed){return COMP*(ea+ed)/2+P2*(ea-ed)/2*(PA[r]-PD[r])/(PA[r]+PD[r])}

/* un modulo secondo la diffusione reale, esclusi quelli in no */
var DIFFUSI={"4-4-2":25,"4-3-3":27,"3-5-2":18,"4-5-1":15,"5-3-2":7,"3-4-3":8};
function pescaModulo(rng){return pesca(DIFFUSI,rng)}
/* un modulo adatto alla rosa: la diffusione conta, ma chi ha gli uomini per un modulo lo gioca più spesso. no = esclusi */
var DIFFUSI2={"4-2-3-1":22,"4-3-1-2":6,"3-4-1-2":6,"3-4-2-1":9},ADATTO=1.2; /* ADATTO = punti interni che moltiplicano per e la probabilità */
function forzaCon(rosa,m){var x=forzaDa(migliore({modulo:m,g:rosa.g}));return (x.attAbs+x.difAbs)/2}
function moduloAdatto(rosa,rng,no){var p={},f={},t=-1e9,m;for(m in MODULI)if(no.indexOf(m)<0)t=Math.max(t,f[m]=forzaCon(rosa,m));for(m in f)p[m]=(DIFFUSI[m]||DIFFUSI2[m])*Math.exp((f[m]-t)/ADATTO);return pesca(p,rng)}
/* lati naturali di un reparto: prima i titolari, secondo il modulo, poi le riserve a coprire gli altri */
function lar(r,modulo,Q,rng){
  if(r==="P")return [];var t=LATI[modulo][r].split("").map(latoDi),q=(QUOTA_LATI[r]+(Q>ROSTER[r]?"SCCD"[Math.floor(4*rng())]:"")).split("");
  t.forEach(function(l){var i=q.indexOf(l);q.splice(i<0?0:i,1)});
  for(var i=q.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),x=q[i];q[i]=q[j];q[j]=x}
  return t.concat(q);
}

/* ---- generazione della rosa ---- */
/* o = {giovani:true} per le squadre B; tetto = valore massimo di un giocatore alla nascita della rosa (carriere con i giocatori reali); limite = vedi in fondo */
var RISPINTA=.3;
function genera(sq,paese,rng,o){
  var B=!!(o&&o.giovani),TT=o&&o.tetto||99;
  var modulo=pescaModulo(rng);
  var F=forza(sq),base=livella(sq),usati={},g=[],M=MODULI[modulo],piu=M.C===5&&rng()<.5?"C":"DCA"[Math.floor(3*rng())],i;
  var uni=rng()<pUni(base)?'DDCCCAAAAP'[Math.floor(10*rng())]:'';
  var riserve=[],spinta={P:0,D:0,C:0,A:0};
  RUOLI.forEach(function(r){
    var z=[];for(i=0;i<M[r];i++)z.push(SD_TIT*lim(gauss(rng),-2.3,2.3));
    var peggio=Math.min.apply(null,z);
    /* riserve: sotto la media dei titolari, ma non sopra il titolare più debole del reparto */
    var Q=ROSTER[r]+(r===piu?1:0),lati=lar(r,modulo,Q,rng);
    for(i=M[r];i<Q;i++)z.push(Math.min(-RIS+4.5*S1*gauss(rng),r==="P"?z[i-1]-(.5+1.2*rng())*SD_TIT:peggio-(0.5+2.5*rng())*S1)); /* ogni portiere sta ben sotto quello che lo precede */
    if(uni===r)z[0]=stacco(base,rng);
    z.forEach(function(x,i){if(i>=M[r])riserve.push(g.length);g.push(giocatore(r,nazionalita(paese,F,rng),Math.max(eta0(rng,B),x>3?(B?19:21):17),Math.min(TT,base+x),rng,usati,lati[i]));if(uni===r&&i===0)unico(g[g.length-1],rng)});
  });
  var rosa={n:sq.n,paese:paese,modulo:modulo,g:g};if(B)rosa.b=1;
  for(var va in BASE)if(BASE[va]===modulo&&forzaCon(rosa,va)>forzaCon(rosa,modulo))rosa.modulo=va; /* la variante, se la rosa ha gli uomini per farla */
  for(i=0;i<14;i++){ /* tutto continuo: si spostano i livelli finché attacco e difesa tornano */
    var e=errori(migliore(rosa),sq);if(Math.abs(e[0])+Math.abs(e[1])<0.3)break;
    var giu=Math.max(9,base-4*SD_TIT),passo=i<7?1.1:.6;RUOLI.forEach(function(r){spinta[r]+=passo*(quota(r,e[0]+0.5*(e[0]-e[1]),e[1]+0.5*(e[1]-e[0]))-COMP*(e[0]+e[1])/2)});g.forEach(function(x){x._l=lim(x._l+passo*quota(x.r,e[0]+0.5*(e[0]-e[1]),e[1]+0.5*(e[1]-e[0])),giu,TT);caratteristiche(x,x._l)});
  }
  /* un reparto più forte degli altri lo è per i titolari: le riserve seguono solo in parte (RISPINTA), se no tre portieri o sette difensori starebbero tutti sopra il miglior attaccante (segnalato dall'utente) */
  riserve.forEach(function(k){var x=g[k],q=(1-RISPINTA)*Math.max(0,spinta[x.r]);if(q){x._l=Math.max(Math.max(9,base-4*SD_TIT),x._l-q);caratteristiche(x,x._l)}});
  g.forEach(function(x){chiudi(x,rng);
    for(var n=0;TT<99&&n<60&&valEsatto(x)>=TT+.5;n++){var j=n%7;if(TIPO[x.r][j]!=="e"&&x.a[j]>1)x.a[j]--}aggiorna(x)});
  ritocca(rosa,sq,rng,false,TT<99?TT:0);
  /* limite(naz, di casa) = valore massimo di un inventato di quella nazionalità (campo.js): chi lo supera prende un'altra nazionalità, non un altro valore, così la forza della squadra resta */
  if(o&&o.limite)g.forEach(function(x){if(x.v<=o.limite(x.naz,x.naz===quote(paese).loc))return;
    var q=quote(paese),p={},k,n=0;for(k in q.altri)if(x.v<=o.limite(k,false)){p[k]=q.altri[k];n++}
    if(x.v<=o.limite(q.loc,true)){p={};p[q.loc]=1;n=1}if(n){x.naz=pesca(p,rng);x.n=N.crea(x.naz,rng,usati)}});
  rosa.g=g.map(copia); /* copie: i campi provvisori cancellati (chiudi) lasciano oggetti lenti, e questi si leggono per tutta la carriera */
  return rosa;
}

/* ---- passaggio di stagione ---- */
/* variazione media annua del livello, in punti su 100, all'età data (portieri: tutto tre anni più tardi) */
/* ognuno invecchia a modo suo (chiesto dall'utente): dai 29 anni l'età che conta si sposta fino a 3 anni prima o dopo quella vera, sempre uguale per lo stesso giocatore. I portieri tre anni più tardi */
/* numero tra 0 e 1 sempre uguale per lo stesso testo */
function sorte(t){var h=2166136261,i;for(i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return (h>>>0)/4294967296}
/* lo stesso a pezzi, senza unire i testi: finito(segue(segue(H0,a),b)) = sorte(a+b) */
var H0=2166136261,CIFRE="0123456789";
function segue(h,t){for(var i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h}
function finito(h){h^=h>>>15;h=Math.imul(h,2246822519);h^=h>>>13;return (h>>>0)/4294967296}
function sorte2(a,b){return finito(segue(segue(H0,a),b))}
function tempra(g){return 6*(sorte2(g.id,"t")-.5)}
function logorio(g,eta){eta=eta===undefined?g.eta:eta;var e=g.r==="P"?eta-3:eta;return e+tempra(g)*lim((e-28)/4,0,1)}
function curva(eta){return eta<=18?4.5:eta<=20?3.2:eta<=22?2.2:eta<=24?1.3:eta<=26?0.6:eta<=29?0:eta<=31?-1.4:eta<=33?-2.8:eta<=35?-4.5:eta<=37?-5.5:-6.5}
/* fisico e velocità calano prima, passaggio e tecnica reggono */
var USURA=[1,0.8,0.4,0.6,0.9,1.8,1.4];
/* probabilità di smettere, mai certa. Si decide a metà stagione (annuncia), così chi gestisce la squadra lo sa prima del mercato di gennaio */
function ritiro(e,v){return e<33?0:lim(.07+.115*(e-33),0,.88)*lim(1-(v-66)/36,.5,1)} /* chi è ancora forte (v) continua più a lungo */
function annuncia(rosa,rng){rosa.z=1;if(rosa.b===1)return;rosa.g.forEach(function(g){if(g.eta>=30&&rng()<ritiro(logorio(g,g.eta+1),g.v))g.z=1})}
/* chi arriva prende il lato naturale di chi parte: la rosa resta coperta */
function arrivo(rosa,r,liv,giovane,rng,lato){
  var usati={};rosa.g.forEach(function(x){usati[x.n.slice(x.n.indexOf(" ")+1)]=1});
  var F=INV(liv),naz=nazionalita(rosa.paese,F,rng);
  return copia(chiudi(giocatore(r,naz,giovane?17+Math.floor(4*rng()):Math.round(lim(24.5+3*gauss(rng),20,31)),liv,rng,usati,lato),rng));
}
function mediaDi(l){return l.reduce(function(s,g){return s+valEsatto(g)},0)/Math.max(1,l.length)}
/* un anno in più: crescita, declino, ritiri e giovani al loro posto. Restituisce una rosa nuova con ritirati e giovani (elenchi di giocatori) */
/* sboccio (facoltativo) = funzione che dice quanto cresce un giovane, 1 = come gli altri: solo per la squadra dell'utente, la cui forza viene dalla rosa.
   In quel caso niente correzioni che tengono la rosa al suo livello, e i giovani arrivano dal vivaio, legato al livello storico del club (vivaio, in punti interni) */
var VIVAIO=14, LOGORIO=.8; /* il vivaio sta VIVAIO punti sotto l'undici tipico del club; LOGORIO = quanto perde ognuno in un anno: senza, una rosa lasciata a sé migliorerebbe da sola */
/* dote (facoltativa) = riuscita nascosta del giovane, per le squadre del computer. extra = quanto la squadra guadagna o perde, in punti interni, perché i suoi titolari giovani
   sono cresciuti più o meno del previsto: in media zero, quindi i livelli delle leghe non si spostano */
/* corta (facoltativa) = {n, P, D, C, A}: chi si ritira viene sostituito solo se la rosa scende sotto questi numeri. Per l'utente, che i giovani li sceglie da sé (affari.js) */
var CORTA={n:18,P:2,D:5,C:5,A:3};
/* i ragazzi del vivaio da offrire all'utente: uno per ruolo, gli altri dove la rosa è più corta. 16-19 anni, due punti sotto il vecchio vivaio perché hanno un anno in più per crescere. g.vv = 1: finché non ha giocato il mercato lo paga poco (mercato.js) */
function primavera(rosa,vivaio,quanti,rng){
  livella(forzaPiena(rosa));var o=[],n={},r,u,rm=mediaDi(rosa.g);RUOLI.forEach(function(k){n[k]=ROSTER[k]-rosa.g.filter(function(g){return g.r===k}).length});
  for(var i=0;i<quanti;i++){
    r=i<4?RUOLI[i]:["D","C","A","P"].map(function(k){return {r:k,x:n[k]+(k==="P"?-1.5:0)+rng()}}).sort(function(a,b){return b.x-a.x})[0].r;n[r]--;u=rng()<pUni(rm)/40;
    var y=arrivo({g:rosa.g.concat(o),paese:rosa.paese},r,u?rm+stacco(rm,rng):lim(LIV(vivaio)+S1*(-VIVAIO-2+6*gauss(rng)),9,97),true,rng,QUOTA_LATI[r]&&QUOTA_LATI[r][Math.floor(rng()*QUOTA_LATI[r].length)]);
    y.eta=16+Math.floor(4*rng());y.vv=1;o.push(y)}
  return o.sort(function(a,b){return RUOLI.indexOf(a.r)-RUOLI.indexOf(b.r)||b.v-a.v});
}
/* ---- crescita a tappe (chiesta dall'utente il 25 dicembre 2026) ---- la crescita o il calo dell'anno non arriva più tutto in estate: ogni quattro settimane (tappa, da Campo.settimana) se ne applica la parte maturata, e invecchia aggiunge solo il resto.
   g.u = punti di valore già ricevuti in questa stagione, assente se nessuno; g.w = valore a inizio stagione, solo per la squadra dell'utente.
   matura = punti dell'anno maturati quando ne è passata la parte f (1 = tutto). seme lega il caso dell'anno alla carriera */
var PASSO_T=2; /* massimo a tappa: chi cambia squadra segue regole diverse e non deve fare salti */
/* esplosione tardiva (chiesta dall'utente il 29 dicembre 2026: ogni tanto succede anche a chi non è più un ragazzo): da 25 a 29 anni, portieri fino a 32, TARDI è la probabilità in un anno di salire di altri 5-9 punti.
   Chi gioca 25 partite la esprime tutta, chi non gioca mai il 40%; meno ampia per chi è già tra i migliori. Viene da giocatore, età e seme: nessun segnale prima e niente nel salvataggio */
var TARDI=.02;
function tardiva(g,v0,f,seme){
  var e=g.eta+1;if(e<=GIOV||e>(g.r==="P"?32:29))return 0;var t=g.id+"x"+g.eta+"/"+seme;if(sorte(t)>=TARDI)return 0;
  var q=g.s?Math.min(1,(g.s[0]||0)/(25*f)):0;return (5+4*sorte(t+"+"))*(.4+.6*q)*lim((SAZIO-v0)/14,.2,1);
}
function matura(g,v0,f,sboccio,dote,caso,seme){
  var k=g.eta+1>GIOV?f:(sboccio?sboccio(g,f):dote?dote(g)*f:f)*(sboccio||dote?lim((SAZIO-v0)/20,.1,1):1);
  return SC(v0)*(curva(logorio(g,g.eta+1))*k+f*(caso-(sboccio?LOGORIO:0)+tardiva(g,v0,f,seme)));
}
function casoAnno(g,seme){var i=0,h=segue(segue(segue(segue(segue(H0,g.id),"c"),""+g.eta),"/"+seme),"/");return 2.2*gauss(function(){return finito(segue(h,""+i++))})}
/* porta il giocatore da u a x punti ricevuti. L'arrotondamento è fissato per giocatore e anno: tante tappe danno lo stesso risultato di una sola */
function sposta(g,u,x){
  if(x===u)return;var h=segue(segue(H0,g.id),"q"),e=""+g.eta,T=TIPO[g.r];
  for(var j=0;j<7;j++)if(T[j]!=="e"){var s=finito(segue(segue(h,CIFRE[j]),e)),q=Math.floor(x/5*(x<0?USURA[j]:1)+s)-Math.floor(u/5*(u<0?USURA[j]:1)+s);if(q)g.a[j]=lim(g.a[j]+q,1,20)}
}
/* f, f0 = parte dell'anno passata adesso e alla tappa prima. Cambia i giocatori sul posto; restituisce quanto guadagna la squadra per i titolari giovani, come extra in invecchia */
function tappa(rosa,f,f0,seme,sboccio,dote){
  var extra=0,M=MODULI[rosa.modulo],n={},l=rosa.g.slice().sort(function(a,b){return b.v-a.v}),ti={};l.forEach(function(g){n[g.r]=(n[g.r]||0)+1;if(n[g.r]<=(g.r==="P"?1:M[g.r]))ti[g.id]=1});
  rosa.g.forEach(function(g){
    var u=g.u||0,v0=valEsatto(g)-u,c=casoAnno(g,seme),s=SC(v0),x=u+lim(matura(g,v0,f,sboccio,dote,c,seme)-u,-PASSO_T*s,PASSO_T*s);
    if(dote&&g.eta<GIOV&&ti[g.id])extra+=(f-f0)*s*(curva(logorio(g,g.eta+1))*(dote(g)*lim((SAZIO-v0)/20,.1,1)-1)+c)/11/PEN(valEsatto(g));
    if(sboccio&&g.w===undefined)g.w=g.v;
    x=Math.round(100*x)/100;sposta(g,u,x);if(x)g.u=x;else delete g.u;aggiorna(g)});
  return extra;
}
/* seme e fatto (facoltativi): come in tappa; fatto = parte dell'anno già arrivata a tappe */
function invecchia(rosa,rng,sboccio,vivaio,dote,corta,seme,fatto){var extra=0;fatto=fatto||0;livella(forzaPiena(rosa));
  var out={n:rosa.n,paese:rosa.paese,modulo:rosa.modulo,g:[]},B=rosa.b===1,via=[],nuovi=[],rm=mediaDi(rosa.g);if(B)out.b=1;
  /* senza correzione ricambi e ritocchi appiattiscono la rosa negli anni: se i titolari si somigliano troppo, i forti crescono un po' di più e i deboli un po' meno */
  var ti={},tt=migliore(rosa).t.map(function(x){ti[x.g.id]=1;return valEsatto(x.g)}),tm=tt.reduce(function(a,b){return a+b},0)/tt.length;
  var ds=Math.sqrt(tt.reduce(function(a,b){return a+(b-tm)*(b-tm)},0)/tt.length),apre=lim((SD_TIT-ds)/S1*0.11,-.15,0.45);
  rosa.g.forEach(function(g0){
    var g=copia(g0);g.eta++;g.m=Math.round(50+(g.m-50)*0.5);
    var e=logorio(g);
    if(B?rng()<(g.eta>=25?1:g.eta>=23?.6:0):rosa.z?g.z:rng()<ritiro(e,g0.v)){via.push(g0);return} /* nelle squadre B chi cresce va altrove */
    var u=g0.u||0,v0=valEsatto(g0)-u,caso=seme===undefined?2.2*gauss(rng):casoAnno(g0,seme),suo=dote&&g.eta<=GIOV,d=matura(g0,v0,1,sboccio,dote,caso,seme)+(sboccio||suo?0:ti[g0.id]?(v0-tm>3*SD_TIT?0:apre*lim(v0-tm,-12,12)):0.2*lim(tm-(g0.r==="P"?15:10.5)*S1-v0,-10,10)); /* le riserve restano a distanza costante */
    if(suo&&ti[g0.id])extra+=(1-fatto)*SC(v0)*(curva(e)*(dote(g0)*lim((SAZIO-v0)/20,.1,1)-1)+caso)/11/COMP;
    g.eta--;sposta(g,u,d);g.eta++;
    if(rng()<0.15)g.a[CRT]=lim(g.a[CRT]+(g.eta<30||rng()<.5?1:-1),1,20); /* il Carattere matura piano */
    if(v0>=74&&g.eta<=28&&!completo(g)&&rng()<0.10){ /* qualche campione giovane diventa completo */
      var es=[],j;for(j=1;j<7;j++)if(TIPO[g.r][j]==="e")es.push(j);
      if(es.length)g.a[es[Math.floor(rng()*es.length)]]=Math.round(lim(13+4*rng(),12,Math.max(12,mediaChiave(g)-1)));
    }
    if(g.i>2*PAUSA)g.i-=2*PAUSA;else delete g.i; /* gli infortuni lunghi proseguono */
    if(g.s||g.h){var s=g.s||[],h=(g.h||[0,0,0,0,0]).map(function(x,j){return Math.round((x+(s[j]||0))/2)});if(h[0])g.h=h;else delete g.h;if(g.vv&&h[0]>=10)delete g.vv}
    delete g.c;delete g.k;delete g.s;delete g.p;delete g.y;delete g.x;delete g.t;delete g.e;delete g.z;delete g.u;delete g.w;if(g.o){g.o=Math.round(70*g.o)/100;if(!g.o)delete g.o} /* la forma resta, attenuata, per il mercato estivo: poi si spegne da sé */ /* presenze, voti, gol e gialli ripartono da zero; le giornate di squalifica no */
    out.g.push(aggiorna(copia(g))); /* copia: dopo tante cancellazioni l'oggetto sarebbe lento per tutta la stagione */
  });
  via.forEach(function(g){if(corta&&out.g.length>=corta.n&&out.g.filter(function(x){return x.r===g.r}).length>=corta[g.r])return;var u=rng()<pUni(rm)/8,y=arrivo(out,g.r,u?rm+stacco(rm,rng):sboccio?lim(LIV(vivaio)+S1*(-VIVAIO+6*gauss(rng)),9,97):rm+S1*(-6+6*gauss(rng))-(g.r==="P"?6*S1:0),true,rng,g.l&&g.l[0]);if(sboccio)y.vv=1; /* squadra dell'utente: ragazzo del vivaio, prezzo pieno solo quando gioca (mercato.js) */ nuovi.push(y);out.g.push(y)});
  out.g.sort(function(a,b){return RUOLI.indexOf(a.r)-RUOLI.indexOf(b.r)});
  return {rosa:out,ritirati:via,giovani:nuovi,extra:extra};
}
/* porta la rosa alla nuova forza della squadra: da 1 a 4 cambi, poi piccoli ritocchi a tutti.
   Restituisce {rosa,partiti,arrivati,errore}; la rosa ricevuta non viene modificata. */
/* di che cosa ha bisogno la rosa per arrivare alla forza sq: livello dell'undici, ampiezza, distacco delle riserve e punti da guadagnare in ogni ruolo */
function bisogno(rosa,sq){var base=livella(sq),e=errori(migliore(rosa),sq),q={};RUOLI.forEach(function(r){q[r]=quota(r,e[0],e[1])});return {base:base,amp:SD_TIT,ris:RIS,s1:S1,q:q,e:(e[0]+e[1])/2}}
/* cambi = numero di sostituzioni con giocatori inventati; se manca si decide qui. Con il mercato vero (mercato.js) è 0: restano solo i ritocchi */
function riallinea(rosa,sq,rng,cambi,giovani){
  var R={n:rosa.n,paese:rosa.paese,modulo:rosa.modulo,g:rosa.g.map(copia)},partiti=[],arrivati=[];if(rosa.b===1)R.b=1;
  var base=livella(sq);
  var e=errori(migliore(R),sq),k=Math.min(4,1+Math.floor((Math.abs(e[0])+Math.abs(e[1]))/2/6+rng()));if(cambi!==undefined)k=cambi;
  for(var i=0;i<k;i++){
    e=errori(migliore(R),sq);
    var ids=migliore(R).t.map(function(x){return x.g.id}),ea=e[0],ed=e[1],tot=ea+ed;
    var l=R.g.filter(function(g){return arrivati.indexOf(g)<0}).map(function(g){
      var tit=ids.indexOf(g.id)>=0,x=valEsatto(g)-base,q=quota(g.r,ea,ed);
      /* se serve crescere esce chi rende meno del dovuto, se serve scendere chi vale di più; le riserve vecchie escono comunque */
      return{g:g,tit:tit,s:(q>0?-x:x)*Math.abs(q)*(tit?1:.4)/S1+(g.eta>(rosa.b===1?22:31)?3:0)+(tit?0:2)+5*rng()}}).sort(function(a,b){return b.s-a.s});
    var c=l[0];if(!c)break;
    /* il sostituto: titolari sparsi quanto i titolari veri, riserve vicine al livello delle riserve */
    var spinta=lim(4*quota(c.g.r,ea,ed),-9*S1,9*S1),liv=c.tit?base+spinta+SD_TIT*lim(gauss(rng),-2,2):base-RIS+S1*(-3+4*gauss(rng));
    var u=c.tit&&rng()<pUni(base)/12;if(u)liv=base+stacco(base,rng);R.g.splice(R.g.indexOf(c.g),1);partiti.push(c.g);
    var y=arrivo(R,c.g.r,lim(liv,9,97),rosa.b===1||rng()<(c.tit?.1:.4),rng,c.g.l&&c.g.l[0]);if(u){unico(y,rng);y.eta=Math.max(32,y.eta)}arrivati.push(y);R.g.push(y);
  }
  /* il resto della distanza, un po' a tutti: +/-1 su alcune caratteristiche a caso */
  for(i=0;i<3;i++){
    e=errori(migliore(R),sq);if(Math.abs(e[0])+Math.abs(e[1])<3)break;
    R.g.forEach(function(g){if(giovani&&g.eta<=GIOV)return;var q=quota(g.r,e[0],e[1])/5;if(giovani&&g.eta>30&&q>0)return;for(var j=0;j<7;j++)if(TIPO[g.r][j]!=="e"&&rng()<Math.abs(q)%1)g.a[j]=lim(g.a[j]+(q>0?1:-1)*Math.ceil(Math.abs(q)),1,20)});
  }
  R.g.sort(function(a,b){return RUOLI.indexOf(a.r)-RUOLI.indexOf(b.r)}); /* prima dei ritocchi: a pari valore gli undici dipendono dall'ordine */
  var err=ritocca(R,sq,rng,giovani);
  return {rosa:R,partiti:partiti,arrivati:arrivati,errore:err};
}
/* rose salvate prima di lati e secondo reparto, con 20 giocatori: ricevono ciò che manca e si ritarano sulla forza della squadra.
   Modifica la rosa sul posto; restituisce vero se era vecchia */
function aggiornaVecchia(rosa,sq,rng){
  if(rosa.g.some(function(g){return g.l||g.r2}))return false;
  var su={},base=livella(sq);
  RUOLI.forEach(function(r){
    var l=rosa.g.filter(function(g){return g.r===r});
    /* almeno ROSTER uomini per reparto; se non si arriva a 22, un attaccante in più. Con troppi centrocampisti si arriva a 23-24 */
    for(var n=ROSTER[r]-l.length+(r==="A"&&rosa.g.length+Math.max(0,ROSTER.A-l.length)<22?1:0);n>0;n--){
      var y=arrivo(rosa,r,lim(Math.min.apply(null,l.map(function(g){return valEsatto(g)}).concat(base-RIS))-(r==="P"?4:1),9,97),rosa.b===1||rng()<.4,rng);rosa.g.push(y);su[y.id]=1}});
  rosa.g.sort(function(a,b){return RUOLI.indexOf(a.r)-RUOLI.indexOf(b.r)});
  RUOLI.forEach(function(r){if(r==="P")return;
    var l=rosa.g.filter(function(g){return g.r===r}).sort(function(a,b){return valEsatto(b)-valEsatto(a)}),t=lar(r,rosa.modulo,l.length,rng);
    l.forEach(function(g,i){g.l=copre(t[i]||"C",rng);if(!su[g.id]&&rng()<MISTI)g.r2=VICINO[r][Math.floor(rng()*VICINO[r].length)]})});
  ritocca(rosa,sq,rng);return true;
}

/* ---- morale (0-100, 50 = neutro) ----
   Non è una caratteristica: cambia durante l'anno. Conta il risultato rispetto a quello atteso, non la vittoria in sé,
   e ogni settimana torna un po' verso 50: così chi è forte non si gonfia da solo. */
var MOR={SQ:3.5,TIT:0,PANCA:-0.5,ESCLUSO:-1.5,VOTO:0.75,RIENTRO:0.10};
/* punti attesi dalla squadra con gol attesi lf contro la squadra con ls */
var PAT={f:NaN,s:NaN,x:0}; /* l'ultimo conto: nella stessa partita serve per ogni uomo */
function puntiAttesi(lf,ls){if(PAT.f!==lf||PAT.s!==ls)PAT={f:lf,s:ls,x:puntiAttesi1(lf,ls)};return PAT.x}
function puntiAttesi1(lf,ls){
  var a=[Math.exp(-lf)],b=[Math.exp(-ls)],v=0,x=0,cb=0,M=Math.max(12,Math.ceil(Math.max(lf,ls)*2+10));
  for(var i=1;i<=M;i++){a.push(a[i-1]*lf/i);b.push(b[i-1]*ls/i)}
  for(i=0;i<=M;i++){x+=a[i]*b[i];v+=a[i]*cb;cb+=b[i]}
  return 3*v+x;
}
/* dopo una partita, modifica il morale dei giocatori della rosa.
   p = {punti, attesi, titolari:[id], voti:{id:voto} facoltativo} */
function aggiornaMorale(rosa,p){
  var minimo={};
  rosa.g.forEach(function(g){if(p.titolari.indexOf(g.id)>=0){var v=valEsatto(g);if(minimo[g.r]===undefined||v<minimo[g.r])minimo[g.r]=v}});
  rosa.g.forEach(function(g){
    var tit=p.titolari.indexOf(g.id)>=0,d=MOR.SQ*(p.punti-p.attesi)*(tit?1:.6);
    d+=tit?MOR.TIT:fuori(g)||calo(g)>0?0:valEsatto(g)>(minimo[g.r]===undefined?101:minimo[g.r])?MOR.ESCLUSO:MOR.PANCA; /* chi meriterebbe il posto e resta fuori la prende peggio; squalificati, infortunati e stanchi sanno perché sono fuori */
    if(p.voti&&p.voti[g.id])d+=MOR.VOTO*(p.voti[g.id]-VOTO0);
    if(d<0)d*=1.5-g.a[CRT]/20; /* chi ha carattere regge meglio i momenti brutti */
    g.m=Math.round(10*lim(50+(g.m-50)*(1-MOR.RIENTRO)+d,0,100))/10;
  });
  return rosa;
}

/* ---- voti (1-10, interi) ----
   Scala volutamente larga: tripletta e vittoria valgono 9-10, un espulso in una difesa travolta 2-3.
   Il voto racconta la partita già giocata: non cambia il risultato. Dipende da risultato rispetto all'atteso, gol segnati e subiti,
   livello del giocatore rispetto all'avversaria e giornata buona o cattiva. */
var ASS0=11.5, PAR0=15; /* livelli tipici di passaggio e tecnica, e di Parata */
var VOTO0=6.2, PESO_GOL={P:0,D:1,C:3,A:6};
/* chi segna: un id per ogni gol, estratto per posizione e Tiro (posizioni e abilità contano più del caso) */
/* x.q (facoltativo) = parte di partita giocata, per chi entra dalla panchina */
function marcatori(f,gol,rng){
  var w=[],n=[],i,o=[],x;if(!(gol>0))return o;for(i=0;i<f.t.length;i++){x=f.t[i];n.push(x.g.id);w.push(PESO_GOL[x.p]*x.g.a[TIR]*(x.q||1))}
  for(i=0;i<gol;i++)o.push(pesca2(n,w,rng));
  return o;
}
/* chi serve il gol di id: un id, o "" se è senza assist (rigore, respinta, azione personale). Circa sette gol su dieci hanno l'assist, un po' di più se la squadra
   sa passare. Contano posizione, Passaggio e Tecnica */
var PESO_ASS={P:.1,D:1.35,C:1.45,A:2.2}, QUOTA_ASS=.70;
function piede(g){return .6*g.a[PAS]+.4*g.a[TEC]}
function assist(f,id,rng){
  var w=[],u=[],s=0,n=0,i,x;for(i=0;i<f.t.length;i++){x=f.t[i];if(x.p!=="P"){s+=piede(x.g);n++}}
  if(!(n&&rng()<lim(QUOTA_ASS+.015*(s/n-ASS0),.6,.8)))return "";
  for(i=0;i<f.t.length;i++){x=f.t[i];if(x.g.id!==id){u.push(x.g.id);w.push(PESO_ASS[x.p]*Math.pow(piede(x.g),1.5)*(x.q||1))}}
  return pesca2(u,w,rng);
}
/* il gol subito è una papera del portiere? In media circa uno su 35; pesano Parata e Carattere */
var PAPERA=.022;
function papera(g,rng){return rng()<lim(PAPERA*Math.exp(-.12*(g.a[PAR]-PAR0)-.06*(g.a[CRT]-13.3)),.008,.15)}
/* in stagione: g.s = [presenze, somma dei voti, gol, assist, MoM] in tutte le partite; g.k = lo stesso nel solo campionato, più le porte inviolate: serve alle classifiche.
   g.h = [presenze, somma dei voti, gol, assist, MoM] delle stagioni passate, dimezzate ogni anno: la fama di un giocatore, per il valore di mercato (mercato.js). Solo i portieri g.p = [porte inviolate, gol subiti, parate, papere] */
function piu(s,v,gol,ass,n){
  if(!s)return n?[1,v,gol,ass,0,0]:[1,v,gol,ass,0];
  s[0]=(s[0]||0)+1;s[1]=(s[1]||0)+v;s[2]=(s[2]||0)+gol;s[3]=(s[3]||0)+ass;s[4]=s[4]||0;if(n)s[5]=s[5]||0;return s;
}
/* gli elenchi si aggiornano sul posto: sono di quel giocatore e di nessun altro */
function segna(g,v,gol,ass,lega){
  g.s=piu(g.s,v,gol,ass);if(lega)g.k=piu(g.k,v,gol,ass,true);
  var e=g.e;if(e){e[0]=Math.round(10*(e[0]+1))/10;e[1]=Math.round(10*(e[1]+v))/10}else g.e=[1,Math.round(10*v)/10,0]; /* resa recente, per il valore di mercato (mercato.js) */
}
/* o = {gs, par, pap, d: parte di partita giocata}. La porta inviolata vale con almeno un'ora in campo */
function segnaPorta(g,o,lega){var s=g.p||[0,0,0,0];if(lega&&g.k&&!o.gs&&o.d>=.66)g.k[5]++;g.p=[s[0]+(!o.gs&&o.d>=.66?1:0),s[1]+o.gs,s[2]+o.par,s[3]+o.pap]}
/* ---- migliore in campo (MoM, chiesto dall'utente il 22 dicembre 2026) ----
   l = [{id, c: 0 casa o 1 ospiti, p: portiere, v: voto prima dell'arrotondamento}], d = differenza reti della casa. Di solito è uno di chi ha vinto, perché la vittoria alza già i voti; con un solo gol di scarto lo può togliere un perdente con una gran partita (circa una volta su 15), con più scarto quasi mai; in pareggio si è alla pari.
   VINCE e GOL = spinta in più a chi ha vinto e per ogni gol di scarto, P = al portiere, che nei voti resta più vicino alla media.
   Restituisce l'elemento scelto, o null. manca = lato senza giocatori conosciuti (coppe): in quel caso il premio può essere andato a loro */
var MOM={VINCE:-.6,GOL:.5,CASO:.3,P:.35};
function migliore1(l,d,rng,manca){
  if(manca!==undefined){var a=manca?d:-d;if(rng()>(a>0?.88:a<0?.12:.5))return null}
  var o=null,m=-9;l.forEach(function(x){var a=x.c?-d:d,y=x.v+(a>0?MOM.VINCE+MOM.GOL*Math.min(a,4):0)+(x.p?MOM.P:0)+MOM.CASO*gauss(rng);if(y>m){m=y;o=x}});return o;
}
function premia(g,lega){if(!g)return;if(g.s)g.s[4]=(g.s[4]||0)+1;if(lega&&g.k)g.k[4]++;if(g.e)g.e[2]=Math.round(10*(g.e[2]+1))/10}
/* gol, assist e lavoro del portiere nel voto. o = {gol, ass, par: parate, att: parate attese, pap: papere} */
function gesti(o){return (o.gol?.35+o.gol:0)+.6*(o.ass||0)+(o.att===undefined?0:.2*lim(o.par-o.att,-4,6))-1.5*(o.pap||0)}
/* pesi del voto di chi non segna, non serve e non para. Rivisti il 22 dicembre 2026 su richiesta dell'utente: il risultato sposta la media della squadra
   ma non decide da solo, e un reparto può andare giù tutto insieme. RIS = punti rispetto all'atteso, SCARTO = differenza reti rispetto all'attesa (uguali per tutti; se è a favore vale metà, se no con un 2-0 fioccano gli 8);
   DIF e ATT = gol subiti e fatti, secondo il reparto; GIOCO = tiri fatti e concessi, solo nella partita seguita; REP = giornata del reparto; CASO = giornata del singolo */
var PESI_VOTO={RIS:.22,SCARTO:.17,DIF:.3,ATT:.2,GIOCO:.3,LIV:.035,REP:.3,CASO:.42,ROSSO:2.35};
/* la parte comune del voto. p.rep = {D, C, A}: giornata dei reparti, il portiere segue la difesa */
function comune(pos,p,w){
  var s=lim(p.gf-p.gs-p.lf+p.ls,-5,4),punti=p.gf>p.gs?3:p.gf===p.gs?1:0,q=PD[pos]/(PA[pos]+PD[pos]),K=PESI_VOTO;
  return VOTO0+0.1+w*K.RIS*(punti-puntiAttesi(p.lf,p.ls))+K.SCARTO*(s>0?.5*s:s)+K.DIF*q*lim(p.ls-p.gs,-5,2)+K.ATT*(1-q)*lim(p.gf-p.lf,-3,4)
    +K.GIOCO*lim(p.gioco||0,-1,1)+K.REP*(p.rep?p.rep[pos==="P"?"D":pos]*(pos==="P"?.5:1):0);
}
function chiudiVoto(v){if(v>8)v=8+(v-8)*0.6;return Math.round(lim(v,1,10))} /* in cima si sale a fatica: 9 e 10 restano speciali */
/* quanto conta la giornata: chi ha carattere è più costante; per il portiere parlano gol e parate */
function caso(g,p){return PESI_VOTO.CASO*(1.65-0.035*g.a[CRT])*(p==="P"?.55:1)}
function quanti(l,id){var n=0;(l||[]).forEach(function(x){if(x===id)n++});return n}
/* p = {gf, gs, lf, ls (gol attesi fatti e subiti), marcatori:[id], assist:[id], porta:{id:{par,att,pap}}, espulsi:[id] facoltativo, avv: forza complessiva dell'avversaria}
   Restituisce {id:voto intero} e aggiorna la stagione di ciascuno */
function daiVoti(f,p,rng){
  var voti={},i,x;vota(f,p,rng);for(i=0;i<f.t.length;i++){x=f.t[i];if(p.fini)p.fini[x.g.id]=x.vf;voti[x.g.id]=x.vt}
  return voti;
}
/* lo stesso, ma scrive in ogni x di f.t il voto (x.vt) e il voto prima dell'arrotondamento (x.vf): così il conto rapido delle squadre lontane non crea elenchi per id.
   p.P, p.o (facoltativi) = il solo portiere e il suo lavoro, al posto di p.porta */
var VUOTO={};
function vota(f,p,rng){
  var liv=LIV(p.avv),K=PESI_VOTO,c={gf:p.gf,gs:p.gs,lf:p.lf,ls:p.ls,rep:{D:gauss(rng),C:gauss(rng),A:gauss(rng)}},B={P:NaN,D:NaN,C:NaN,A:NaN},M=p.marcatori,S=p.assist,E=p.espulsi,i,j,b;
  for(i=0;i<f.t.length;i++){
    var x=f.t[i],g=x.g,n=0,a=0,k=p.P?g===p.P?p.o:VUOTO:p.porta&&p.porta[g.id]||VUOTO;
    if(M)for(j=0;j<M.length;j++)if(M[j]===g.id)n++;if(S)for(j=0;j<S.length;j++)if(S[j]===g.id)a++;
    b=B[x.p];if(b!==b)b=B[x.p]=comune(x.p,c,1);
    var v=b+K.LIV*lim(valEsatto(g,x.p,x.l)-liv,-30,30)
      +((n?.35+n:0)+.6*a+(k.att===undefined?0:.2*lim(k.par-k.att,-4,6))-1.5*(k.pap||0))-(x.p==="A"&&!n&&!a?0.6:0)-(E&&E.indexOf(g.id)>=0?K.ROSSO:0)
      +caso(g,x.p)*gauss(rng);
    x.vf=v;x.vt=v=chiudiVoto(v);
    segna(g,v,n,a,p.lega);
  }
}
/* voto in corso d'opera: la stessa formula di daiVoti, ma sui soli minuti giocati.
   p = {gf, gs, lf, ls: gol e gol attesi mentre era in campo; d: parte di partita giocata; gol e ass: segnati e serviti da lui; par, att, pap: parate, attese e papere; rosso; avv; gioco: tiri fatti meno concessi, da -1 a 1; rep: giornata dei reparti}; z = giornata buona o cattiva fin qui.
   Con d = 1 coincide con daiVoti */
function votoOra(g,pos,p,z){
  var d=Math.min(1,p.d),w=.15+.85*d;
  var v=comune(pos,p,w)+w*PESI_VOTO.LIV*lim(valEsatto(g,pos)-LIV(p.avv),-30,30)+gesti(p)-(pos==="A"&&!p.gol&&!p.ass?0.6*d:0)-(p.rosso?PESI_VOTO.ROSSO:0)+caso(g,pos)*z;
  p.fino=v;return chiudiVoto(v);
}
/* registra voti già dati: v = {id: voto}, gol e ass = [id] */
function segnaVoti(rosa,v,gol,ass,lega){rosa.g.forEach(function(g){if(v[g.id]!==undefined)segna(g,v[g.id],quanti(gol,g.id),quanti(ass,g.id),lega)});return v}
/* media voto della stagione, null se non ha giocato */
function mediaVoto(g){return g.s&&g.s[0]?Math.round(100*g.s[1]/g.s[0])/100:null}
function parolaMorale(m){return m<25?"a terra":m<42?"giù":m<58?"normale":m<75?"buono":"alle stelle"}

/* ---- controllo di una rosa letta da file ----
   Restituisce l'elenco dei problemi (vuoto = valida). Non si fida di nulla: tipi, limiti, id doppi, testi che potrebbero contenere codice HTML. */
function controlla(rosa){
  var er=[],ids={},ch={ri:1,id:1,n:1,naz:1,eta:1,r:1,a:1,v:1,m:1,s:1,k:1,h:1,e:1,o:1,p:1,q:1,y:1,c:1,i:1,r2:1,l:1,fr:1,z:1,x:1,t:1,vv:1,u:1,w:1},portieri=0;
  function ha(o,k){return Object.prototype.hasOwnProperty.call(o,k)}
  function ogg(o){return !!o&&typeof o==="object"&&!Array.isArray(o)}
  function num(x,a,b){return typeof x==="number"&&isFinite(x)&&x>=a&&x<=b}
  function int(x,a,b){return num(x,a,b)&&Math.floor(x)===x}
  function testo(x,l){return typeof x==="string"&&x.length>0&&x.length<=l&&!/[<>"`\u0000-\u001f]/.test(x)}
  if(!ogg(rosa))return ["rosa mancante"];
  if(!testo(rosa.n,60))er.push("nome della squadra non valido");
  if(!testo(rosa.paese,40))er.push("paese non valido");
  if(typeof rosa.modulo!=="string"||!ha(MODULI,rosa.modulo))er.push("modulo non valido");
  if(rosa.b!==undefined&&rosa.b!==1)er.push("indicazione di squadra B non valida");
  if(!Array.isArray(rosa.g)||rosa.g.length<11||rosa.g.length>40){er.push("numero di giocatori non valido");return er}
  for(var i=0;i<rosa.g.length;i++){
    var g=rosa.g[i],q="giocatore "+(i+1)+": ",k;
    if(!ogg(g)){er.push(q+"mancante");continue}
    for(k in g)if(!ha(ch,k)){er.push(q+"campo sconosciuto");break}
    if(typeof g.id!=="string"||!/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(g.id))er.push(q+"id non valido");
    else if(ids[g.id])er.push(q+"id doppio");else ids[g.id]=1;
    if(!testo(g.n,60))er.push(q+"nome non valido");
    if(typeof g.naz!=="string"||!/^[A-Z]{3}$/.test(g.naz))er.push(q+"nazionalità non valida");
    if(!int(g.eta,14,50))er.push(q+"età non valida");
    if(!num(g.m,0,100))er.push(q+"morale non valido");
    if(g.s!==undefined&&!(Array.isArray(g.s)&&(g.s.length===3||(g.s.length===4||g.s.length===5&&int(g.s[4],0,g.s[0]))&&int(g.s[3],0,1000))&&int(g.s[0],0,200)&&int(g.s[1],g.s[0],10*g.s[0])&&int(g.s[2],0,1000)))er.push(q+"voti non validi");
    if([["k",6],["h",5]].some(function(y){var z=g[y[0]];return z!==undefined&&!(Array.isArray(z)&&z.length===y[1]&&z.every(function(x){return int(x,0,5000)}))}))er.push(q+"statistiche non valide");
    if(g.e!==undefined&&!(Array.isArray(g.e)&&g.e.length===3&&g.e.every(function(x){return num(x,0,5000)}))||g.o!==undefined&&!num(g.o,-3,6)||g.ri!==undefined&&!int(g.ri,1,6))er.push(q+"andamento non valido");
    if(g.z!==undefined&&g.z!==1)er.push(q+"ritiro non valido");
    if(g.u!==undefined&&!num(g.u,-60,60)||g.w!==undefined&&!int(g.w,0,120))er.push(q+"crescita non valida");
    if(g.vv!==undefined&&g.vv!==1)er.push(q+"vivaio non valido");
    if(g.p!==undefined&&!(Array.isArray(g.p)&&g.p.length===4&&g.r==="P"&&g.p.every(function(x){return int(x,0,2000)})))er.push(q+"dati del portiere non validi");
    if(g.q!==undefined&&!int(g.q,1,GIORNATE.length))er.push(q+"squalifica non valida");
    if(g.y!==undefined&&!int(g.y,1,99))er.push(q+"ammonizioni non valide");
    if(g.x!==undefined&&!int(g.x,1,99))er.push(q+"espulsioni non valide");
    if(g.t!==undefined&&!(Array.isArray(g.t)&&g.t.length===3&&int(g.t[0],1,200)&&int(g.t[1],1,120*g.t[0])&&int(g.t[2],0,5000)))er.push(q+"minuti non validi");
    if(g.c!==undefined&&!int(g.c,0,99))er.push(q+"condizione non valida");
    if(g.i!==undefined&&!int(g.i,1,2*FERMO[FERMO.length-1][2]+1))er.push(q+"infortunio non valido");
    var okR=RUOLI.indexOf(g.r)>=0,okA=Array.isArray(g.a)&&g.a.length===8;
    for(var j=0;okA&&j<8;j++)okA=int(g.a[j],1,20);
    if(!okR)er.push(q+"ruolo non valido");
    if(!okA)er.push(q+"caratteristiche non valide");
    if(okR&&okA&&g.v!==valore(g))er.push(q+"valore non coerente con le caratteristiche");
    if(g.r2!==undefined&&!(okR&&g.r!=="P"&&/^[DCA]$/.test(g.r2)&&g.r2!==g.r))er.push(q+"secondo ruolo non valido");
    if(g.l!==undefined&&!(typeof g.l==="string"&&/^(?!.*(.).*\1)[SCD]{1,3}$/.test(g.l)))er.push(q+"lati non validi");
    if(g.r==="P")portieri++;
  }
  if(!portieri)er.push("nessun portiere");
  if(rosa.d!==undefined&&!(Array.isArray(rosa.d)&&rosa.d.length===2&&rosa.d.every(function(x){return num(x,-30,30)})))er.push("scarto dalla forza del club non valido");
  var F=rosa.f;if(F!==undefined&&!(ogg(F)&&typeof F.m==="string"&&ha(MODULI,F.m)&&Array.isArray(F.t)&&F.t.length===11&&F.t.every(function(x,k){return x===""||typeof x==="string"&&ha(ids,x)&&F.t.indexOf(x)===k})))er.push("formazione scelta non valida");
  if(rosa.o!==undefined&&!ha(MODULI,rosa.o))er.push("modulo di oggi non valido");
  var A=rosa.k;if(A!==undefined&&!(ogg(A)&&Object.keys(A).every(function(m){return ha(MODULI,m)&&num(A[m],0,100)})))er.push("affiatamento non valido");
  return er;
}

/* ---- espulsioni ----
   Tempo da 0 a 1 come nella partita a tratti del motore. Da quel momento la squadra in dieci segna meno e l'altra di più.
   Frequenza = espulsioni per squadra a partita, da 24.675 partite 2021-2026 (studi/rossi). Leghe senza dati: ROSSI_ALTRI, la media mondiale. */
/* ITA_C: nessun dato, come la B */
var ROSSI={ITA_A:.097,ITA_B:.123,ITA_C:.123,ENG_1:.058,ENG_2:.056,ENG_3:.068,ENG_4:.075,GER_1:.075,GER_2:.092,FRA_1:.125,FRA_2:.114,ESP_1:.129,ESP_2:.127}, ROSSI_ALTRI=.125;
var DOPPIO=.55; /* quanto è probabile il secondo rosso rispetto al primo: doppi reali una volta ogni 108 partite */
var PESO_ROSSO={P:.5,D:3,C:2.2,A:1.3};
/* a cose fatte: chi perde ha più rossi, chi vince largo quasi nessuno. Rapporti con la media, stessi dati, per scarto da -3 a +3 */
/* a partita in corso: quanto è più probabile un rosso secondo il punteggio del momento, da -3 a +3 */
var ROSSO_ORA=[1.03,1.09,1.35,0.99,0.68,0.48,0.13];
var ROSSO_ESITO=[1.75,1.49,1.33,1.00,0.71,0.47,0.20];
function chiEspulso(f,fuori,rng){
  var w={};f.t.forEach(function(x){if(fuori.indexOf(x.g.id)<0)w[x.g.id]=PESO_ROSSO[x.p]*(1.8-0.08*x.g.a[CRT])}); /* poco Carattere = più rischio */
  return pesca(w,rng);
}
/* p = probabilità del primo rosso; il secondo ha DOPPIO x p */
function estraiRossi(f,p,rng){
  var o=[],fuori=[];
  for(var i=0;i<2;i++){
    if(rng()>=(i?DOPPIO*p:p))break;
    var id=chiEspulso(f,fuori,rng);fuori.push(id);
    o.push({t:Math.round(1e4*Math.min(.999,Math.pow(rng(),.55)))/1e4,id:id,u:Math.round(1e4*rng())/1e4}); /* più spesso nel finale */
  }
  return o.sort(function(a,b){return a.t-b.t});
}
/* partita a tratti: rossi POSSIBILI di una squadra, [{t,id,u}] in ordine di tempo. Ne escono più del vero:
   al minuto t decide scatta(), guardando il punteggio. u è il caso già estratto, così la ripresa da un salvataggio non cambia nulla. */
function espulsioni(f,lega,rng){var p=(ROSSI[lega]||ROSSI_ALTRI)*Math.max.apply(null,ROSSO_ORA);return estraiRossi(f,p,rng)}
/* il rosso possibile x diventa vero? scarto = gol fatti meno subiti in quel momento dalla squadra di x */
function scatta(x,scarto){return x.u<ROSSO_ORA[lim(scarto,-3,3)+3]/Math.max.apply(null,ROSSO_ORA)}
/* partite già decise (sampleScore): espulsioni [{t,id,u}] coerenti col risultato, senza cambiarlo; valgono tutte */
function espulsioniDopo(f,lega,gf,gs,rng){var p=(ROSSI[lega]||ROSSI_ALTRI)*ROSSO_ESITO[lim(gf-gs,-3,3)+3];return estraiRossi(f,p/(1+DOPPIO*p),rng)}
/* moltiplicatori [casa, ospiti] dei ritmi di gol con nc uomini in meno in casa e no tra gli ospiti: da moltiplicare a kh e ka */
function effettoRossi(nc,no){return [Math.pow(ROSSO.suo,nc)*Math.pow(ROSSO.avv,no),Math.pow(ROSSO.suo,no)*Math.pow(ROSSO.avv,nc)]}

/* ---- squalifiche ----
   Giornate dopo un rosso: quasi sempre una, sempre più rare due, tre e quattro. Quote stimate. */
var GIORNATE=[.78,.15,.05,.02];
function giornate(rng){var u=rng(),i=0;while(i<GIORNATE.length-1&&(u-=GIORNATE[i])>=0)i++;return i+1}

/* ---- ammonizioni ----
   GIALLI = ammoniti per squadra a partita, stesse 24.675 partite dei rossi (studi/rossi/gialli.js). Un solo giallo a testa per partita: il secondo è un rosso. */
var GIALLI={ITA_A:2.11,ITA_B:2.50,ITA_C:2.50,ENG_1:1.90,ENG_2:1.88,ENG_3:1.84,ENG_4:1.83,GER_1:1.95,GER_2:2.21,FRA_1:1.87,FRA_2:1.85,ESP_1:2.38,ESP_2:2.43}, GIALLI_ALTRI=2.05;
var TITOLARI_G=.85; /* parte dei gialli che tocca ai titolari, quando non si seguono le sostituzioni. Con tutti = true si estrae il 100%:
   chi chiama passa al subentrato il giallo di chi è già uscito (campo.js) */
var PESO_GIALLO={P:.5,D:2,C:2.2,A:1.5};
/* quanto cambiano i gialli secondo lo scarto finale, da -3 a +3: poco, tranne per chi vince largo */
var GIALLO_ESITO=[.92,1.00,1.05,1.04,1.07,.91,.71];
function estraiGialli(f,m,rng,tutti){
  var w=f.t.map(function(x){return PESO_GIALLO[x.p]*(1.4-0.04*x.g.a[CRT])}),s=w.reduce(function(a,b){return a+b},0),o=[];
  f.t.forEach(function(x,i){if(rng()<Math.min(.7,(tutti?1:TITOLARI_G)*m*w[i]/s))o.push({t:Math.round(1e4*Math.min(.999,Math.pow(rng(),.7)))/1e4,id:x.g.id})});
  return o.sort(function(a,b){return a.t-b.t});
}
/* partita a tratti: ammoniti di una squadra [{t,id}] in ordine di tempo; si salta chi in quel momento è già stato espulso */
function ammonizioni(f,lega,rng,tutti){return estraiGialli(f,GIALLI[lega]||GIALLI_ALTRI,rng,tutti)}
/* partite già decise */
function ammonizioniDopo(f,lega,gf,gs,rng,tutti){return estraiGialli(f,(GIALLI[lega]||GIALLI_ALTRI)*GIALLO_ESITO[lim(gf-gs,-3,3)+3],rng,tutti)}
/* somma di gialli: giornate di squalifica quando un giocatore arriva a n gialli in campionato e la squadra ha giocato pg partite.
   a = scaglioni, poi uno ogni `poi` gialli; fino = entro quale partita vale lo scaglione; q = giornate (1 se manca) */
var SOMMA={ITA:{a:[5,10,14,17,19],poi:1},SMR:{a:[4,8,11,13],poi:1},BRA:{a:[],poi:3},
  ENG_1:{a:[5,10,15],fino:[19,32,99],q:[1,2,3]},ENG:{a:[5,10,15],fino:[19,37,99],q:[1,2,3]}}, SOMMA_ALTRI={a:[],poi:5};
function perGialli(lega,n,pg){
  var R=SOMMA[lega]||SOMMA[lega.slice(0,3)]||SOMMA_ALTRI,i=R.a.indexOf(n),u=R.a.length?R.a[R.a.length-1]:0;
  if(i>=0)return R.fino&&pg>R.fino[i]?0:R.q?R.q[i]:1;
  return R.poi&&n>u&&(n-u)%R.poi===0?1:0;
}
/* in diffida: con un giallo nella prossima partita salta quella dopo. pg = partite già giocate dalla squadra */
function diffidato(g,lega,pg){return perGialli(lega,(g.y||0)+1,pg+1)>0}

/* dopo OGNI partita di campionato della squadra, anche senza cartellini: chi era fuori sconta una giornata, poi si aggiungono i nuovi.
   p = {espulsi:[id], ammoniti:[id], lega, pg: partite giocate dalla squadra, questa compresa}.
   Il giallo di chi è stato espulso nella stessa partita non entra nella somma. Modifica g.q (giornate da scontare) e g.y (gialli in campionato);
   restituisce {id:{q:giornate,per:"rosso"|"gialli"}} dei nuovi squalificati */
function squalifiche(rosa,p,rng){
  var nuovi={};
  rosa.g.forEach(function(g){
    if(g.q>1)g.q--;else delete g.q;
    var n=0,per="rosso";
    if(p.espulsi.indexOf(g.id)>=0)n=giornate(rng);
    else if(p.ammoniti.indexOf(g.id)>=0){g.y=(g.y||0)+1;n=perGialli(p.lega,g.y,p.pg);per="gialli"}
    if(n){g.q=n;nuovi[g.id]={q:n,per:per}}
  });
  return nuovi;
}

/* ---- condizione e infortuni ----
   g.c = Condizione da 0 a 100 (campo assente = 100). Cala giocando, risale ogni mezza settimana: bene da giovani, meno con l'età; il Fisico aiuta.
   g.i = mezze settimane di infortunio ancora da passare. Soglie, rischi e durate sono stime. */
var PAUSA=4; /* settimane di pausa estiva scontate dagli infortuni; altre quattro sono nel calendario, prima dei campionati */
var FERMO=[[.60,1,2],[.28,3,6],[.10,8,15],[.02,20,34]]; /* quota, settimane minime e massime */
function cond(g){return g.c===undefined?100:g.c}
function calo(g){return CON.CALO*Math.max(0,CON.SOGLIA-cond(g))}
function mettiCond(g,c){c=Math.round(lim(c,0,100));if(c>=100)delete g.c;else g.c=c}
/* rischio di infortunio in una partita: più alto da stanchi, con l'età e con poco Fisico; il portiere rischia la metà */
function rischio(g){return .0155*(1+.05*Math.max(0,g.eta-24))*(1.25-.02*g.a[FIS])*(1+Math.max(0,CON.SOGLIA-cond(g))/15)*(g.r==="P"?.5:1)*(g.fr?2.5:1)}
function recupero(g){var e=logorio(g),v=e>=32.5;return lim(.55-.018*Math.max(0,e-24)-(v?.03+.004*(e-33):0)+.012*(g.a[FIS]-11),v?.2:.25,.7)}
/* mezza settimana di riposo: per TUTTE le rose, prima del turno infrasettimanale e prima del fine settimana, anche se non si gioca */
function riposo(rosa){ /* dai 33 anni si recupera molto più piano: chi gioca sempre cala, e va fatto riposare */
  rosa.g.forEach(function(g){
    if(g.i>1)g.i--;else delete g.i;
    if(g.c!==undefined)mettiCond(g,g.c+(100-g.c)*recupero(g));
  });
  return rosa;
}
/* condizione persa in una partita intera */
function sforzo(g){return (22-.5*(g.a[FIS]-11))*(g.r==="P"?.5:1)}
function durata(rng){var u=rng(),k=0;while(k<FERMO.length-1&&(u-=FERMO[k][0])>=0)k++;return FERMO[k][1]+Math.floor(rng()*(FERMO[k][2]-FERMO[k][1]+1))}
/* infortuni possibili durante una partita a tratti: [{t, id, s: settimane di stop}] in ordine di tempo; vale solo chi in quel momento è in campo */
function infortuni(f,rng){
  var o=[];f.t.forEach(function(x){if(rng()<rischio(x.g))o.push({t:Math.round(1e4*(.02+.96*rng()))/1e4,id:x.g.id,s:durata(rng)})});
  return o.sort(function(a,b){return a.t-b.t});
}
/* dopo ogni partita, anche di coppa: stanca chi ha giocato e sorteggia gli infortuni.
   giocato = elenco di id (partita intera) oppure {id: parte dei 90 minuti}. gia (facoltativo) = {id: settimane} per gli infortuni già decisi in partita: allora non se ne sorteggiano altri.
   Restituisce {id:settimane di stop} */
function fatica(rosa,giocato,rng,gia){
  var nuovi={},el=Array.isArray(giocato);
  rosa.g.forEach(function(g){
    var q=el?(giocato.indexOf(g.id)>=0?1:0):giocato[g.id]||0,n=0;if(!q)return;
    if(gia)n=gia[g.id]||0;else if(rng()<rischio(g)*q)n=durata(rng);
    if(n){nuovi[g.id]=n;g.i=2*n+1}
    mettiCond(g,cond(g)-sforzo(g)*q);
  });
  return nuovi;
}
/* quanto rende oggi nella posizione p, Condizione compresa; e quanto è più da attacco che da difesa (punti di livello) */
/* punti di valore persi per la stanchezza: a pari Condizione la squadra perde la stessa forza a ogni livello */
function stanchezza(g){var k=calo(g);return k?k*PEN(grezzo(g,g.r))/.3:0}
function oggi(g,p,l){return valEsatto(g,p,l)-stanchezza(g)}
function taglio(g,p){var s=0;for(var j=0;j<7;j++)s+=(OFF[p][j]-DFE[p][j])*g.a[j];return 5*s}
/* settimane di stop ancora da passare, 0 se sta bene */
function settimaneFuori(g){return g.i?Math.max(1,Math.floor(g.i/2)):0}

return {pescaModulo:pescaModulo,moduloAdatto:moduloAdatto,BASE:BASE,TIPI:TIPI,tipo:tipo,latoDi:latoDi,come:come,sa:sa,POSTI:POSTI,INDOLE:INDOLE,NORMA:NORMA,assegna:assegna,fuoriLato:fuoriLato,PAESI:Object.keys(QUOTE),NAZIONI:function(p){var q=quote(p);return [q.loc].concat(Object.keys(q.altri))},CAR:CAR,TIPO:TIPO,MODULI:MODULI,seme:seme,genera:genera,stanchezza:stanchezza,LIV:LIV,INV:INV,PEN:PEN,AMPV:AMPV,migliorFormazione:migliorFormazione,forzaDa:forzaDa,forzaPiena:forzaPiena,valore:valore,completo:completo,
  tappa:tappa,invecchia:invecchia,primavera:primavera,CORTA:CORTA,riallinea:riallinea,arrivo:arrivo,bisogno:bisogno,sorte:sorte,sorte2:sorte2,vota:vota,annuncia:annuncia,logorio:logorio,aggiornaVecchia:aggiornaVecchia,aggiornaMorale:aggiornaMorale,puntiAttesi:puntiAttesi,marcatori:marcatori,assist:assist,papera:papera,segnaPorta:segnaPorta,daiVoti:daiVoti,votoOra:votoOra,migliorInCampo:migliore1,premia:premia,segnaVoti:segnaVoti,gauss:gauss,mediaVoto:mediaVoto,controlla:controlla,espulsioni:espulsioni,scatta:scatta,espulsioniDopo:espulsioniDopo,effettoRossi:effettoRossi,squalifiche:squalifiche,ammonizioni:ammonizioni,ammonizioniDopo:ammonizioniDopo,perGialli:perGialli,diffidato:diffidato,riposo:riposo,fatica:fatica,infortuni:infortuni,sforzo:sforzo,oggi:oggi,rende:valEsatto,calo:calo,taglio:taglio,PA:PA,PD:PD,rischio:rischio,condizione:cond,settimaneFuori:settimaneFuori,parolaMorale:parolaMorale,
  config:function(o){if("VIVAIO" in o)VIVAIO=o.VIVAIO;if("LOGORIO" in o)LOGORIO=o.LOGORIO;if("MOR_MAX" in o)MOR_MAX=o.MOR_MAX;}};
})();
if(typeof module!=="undefined")module.exports=Rosa;
