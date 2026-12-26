/* Coppe. Quelle nazionali stanno in nazionali.js e passano da qui per calendario, gare e salvataggi.
   Coppe europee, formato 2026-27: preliminari, fase campionato a 36 con fasce, spareggi, ottavi, quarti, semifinali, finale.
   Stato in W.eu: {sett, naz:{cod:[5 stagioni]}, club:{nome:[5 stagioni]}, est:{cod:[squadre]}, vinc:{CL,EL,CO}, ed:edizione in corso, albo}.
   Quarta coppa (codice C4, dalla stagione 2026-27 del gioco, non esiste nella realtà): due preliminari per chi esce dalla Conference e per una squadra in più delle federazioni oltre il 20° posto, 24 gironi da 4 (ed.fase.C4 = {sq: quattro per girone in ordine di fascia, r: campi di ogni girone, ris}), poi eliminazione diretta tra le 24 prime. ed.nu = squadre che giocano solo quella.
   Posti delle federazioni dal ranking su cinque stagioni, con un anno di ritardo (ordine); il primo anno giocano le iscritte vere, preliminari compresi (D.vere); per il secondo vale la lista d'accesso 2026-27 con Portogallo e Olanda scambiati (ordine vero dal 2027-28). Posti extra in Champions alle due federazioni migliori della stagione prima. */
var Coppe=(function(E,D,Naz,Sp,Ct){
"use strict";
var X=null; /* funzioni di World: gen, inForma, PIRAMIDI, classifica */
var NOMI={CL:"Champions League",EL:"Europa League",CO:"Conference League",C4:"Discovery League"},COPPE=["CL","EL","CO","C4"]; /* nome scelto dall'utente il 26 dicembre 2026: solo qui. Nei commenti è «quarta coppa» */
var TURNI={Q1:"Primo turno preliminare",Q2:"Secondo turno preliminare",Q3:"Terzo turno preliminare",PO:"Playoff di qualificazione",P1:"Primo turno preliminare",P2:"Secondo turno preliminare",FC:"Fase campionato",SP:"Spareggi",OT:"Ottavi",QF:"Quarti",SF:"Semifinali",FI:"Finale"};
var SETT={Q1:[1,2],Q2:[3,4],Q3:[5,6],PO:[7,8],SP:[33,34],OT:[36,37],QF:[39,40],SF:[43,44],FI:[48],P1:[5,6],P2:[7,8]},FASE=[11,14,17,20,23,26,29,31];FASE.slice(0,6).forEach(function(s,g){SETT["G"+(g+1)]=[s]});
var GRANDI={ENG:1,ITA:1,ESP:1,GER:1,FRA:1},GIR=24,PICCOLE=20,CAMPI=[[[0,3],[1,2]],[[2,0],[3,1]],[[0,1],[2,3]]],DIRETTI=["SP","OT","QF","SF","FI"]; /* quarta coppa: chi non entra mai, quanti gironi, oltre quale posto c'è una squadra in più, tre giornate poi a campi invertiti */
/* gol e fattore campo tarati sulle 324 partite vere della fase campionato 2026-27 (coppe_test.js) */
var MU=1.45,CAMPO=1.25;
/* le nostre forze, ricavate dai campionati, schiacciano o allargano le grandi rispetto a ClubElo: correzione della distanza dalla media della lega, solo in Europa (si calcola con studi/europa/allungo.js 4). FRA = 1 perché il PSG è già corretto in leagues.js (AGGIUNTE). POR, NED, TUR e BEL ritoccati il 26 dicembre 2026 sui punti UEFA veri a stagione: Belgio e Turchia rendevano troppo, il Portogallo troppo poco */
var ALLUNGO={ENG:0.91,ITA:0.95,ESP:1.14,GER:1.05,FRA:1,POR:1.2,NED:1.08,TUR:0.8,BEL:1.1,POL:1.68,NOR:1.28};
var SIM={ENG:"Inghilterra",ITA:"Italia",ESP:"Spagna",GER:"Germania",FRA:"Francia",POR:"Portogallo",NED:"Olanda",TUR:"Turchia",BEL:"Belgio",POL:"Polonia",NOR:"Norvegia",CZE:"Rep. Ceca",GRE:"Grecia",AUT:"Austria",SCO:"Scozia",DEN:"Danimarca",CRO:"Croazia",SRB:"Serbia",SUI:"Svizzera",SWE:"Svezia",EST:"Estonia",LTU:"Lituania",LVA:"Lettonia",CYP:"Cipro",UKR:"Ucraina",SVK:"Slovacchia",BUL:"Bulgaria",ROU:"Romania",HUN:"Ungheria",BIH:"Bosnia ed Erzegovina",ISL:"Islanda",FIN:"Finlandia",SVN:"Slovenia",KOS:"Kosovo",MKD:"Macedonia del Nord",IRL:"Irlanda",ALB:"Albania",MNE:"Montenegro",LUX:"Lussemburgo",MDA:"Moldavia",WAL:"Galles",MLT:"Malta",NIR:"Irlanda del Nord",FRO:"Fær Øer",AND:"Andorra",GIB:"Gibilterra",SMR:"San Marino"};
/* squadre iscritte davvero nel 2026-27, dove non coincidono con i posti usati dalla stagione dopo. Serve solo alle carriere cominciate quando il 2026-27 partiva dalla fase campionato (ed.vera): lì contano anche i punti veri dei preliminari */
var VERE={NED:6,POR:5};
var RANGO={},NAZ={};D.naz.forEach(function(x,i){RANGO[x[0]]=i+1;NAZ[x[0]]=x[1]});for(var cn0 in Naz.F)if(!NAZ[cn0])NAZ[cn0]=Naz.F[cn0].p;for(cn0 in Ct.NAZ)NAZ[cn0]=Ct.NAZ[cn0];
/* coppe nazionali (nazionali.js): stessi nomi, stesse funzioni, il codice della coppa è quello del paese */
var NF=Naz.F;for(var cn_ in NF)NOMI[cn_]=NF[cn_].nome;for(var tn_ in Naz.TURNI)TURNI[tn_]=Naz.TURNI[tn_];
/* coppe continentali degli altri continenti (continenti.js): anche i loro club stanno in eu.est */
var CF=Ct.F;for(cn_ in CF)NOMI[cn_]=CF[cn_].nome;for(cn_ in Ct.EST)D.est[cn_]=Ct.EST[cn_];TURNI.GI="Fase a gironi";for(tn_=1;tn_<7;tn_++)TURNI["G"+tn_]="Gironi, "+tn_+"ª giornata";
/* spareggi di campionato (spareggi.js): codice "S" + lega, il turno è il suo nome */
Sp.NOMI.forEach(function(n){TURNI[n]=n});
function sett(c,t){return (NF[c]||CF[c]||{t:SETT}).t[t]}

function somma(a){return a.reduce(function(x,y){return x+y},0)}
function mesc(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function tre(x){return Math.round(x*1000)/1000}
function coef(eu,n,c){return Math.max(somma(eu.club[n]||[0]),0.2*somma(eu.naz[c]||[0]))}

/* ---- squadre ---- */
function indice(W){
  var o=Naz.indice(W,{});
  if(W.eu)for(var c in W.eu.est)W.eu.est[c].forEach(function(t){o[t.n]={t:t,c:c,rif:0}});
  return o;
}
function inEuropa(q){var f=X.inForma(q.t),k=ALLUNGO[q.c];if(k){var d=Math.max(0,E.forza(q.t)-q.rif)*(k-1);f.attAbs+=d;f.difAbs+=d}return f}
/* c = coppa: per quelle nazionali valgono gol e fattore campo del paese, senza correzioni tra leghe */
function attesi(I,h,a,neutro,c){var q=NF[c]||CF[c]||Sp.LG[c];if(q)return E.expected(X.inForma(I[h].t),X.inForma(I[a].t),{mu:q.mu,homeRatio:q.campo,neutral:neutro});return E.expected(inEuropa(I[h]),inEuropa(I[a]),{mu:MU,homeRatio:CAMPO,neutral:neutro})}
function forma(W){for(var c in W.eu.est){var r=X.gen(W,"eu","forma",c);W.eu.est[c].forEach(function(t){t.fa=tre(3*gauss(r));t.fd=tre(3*gauss(r))})}}
function gauss(r){var u=1-r(),v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}

/* ---- inizio ---- */
function nuovo(W,subito){
  var eu=W.eu={sett:W.sett,naz:{},club:{},est:{},vinc:{CL:null,EL:null,CO:null,C4:null},ed:null,albo:[]};
  D.naz.forEach(function(x){eu.naz[x[0]]=x[2].slice()});
  Object.keys(D.club).forEach(function(n){eu.club[n]=D.club[n].slice()});
  Object.keys(D.est).forEach(function(c){eu.est[c]=D.est[c].map(function(x){var f=74.8+(x[1]-1739)/10;return {n:x[0],tag:"",attAbs:f,difAbs:f,qualAbs:f,qr:0,blas:f,fa:0,fd:0}})});
  forma(W);
  if(subito){ /* 2026-27: iscritte vere, ognuna dal turno in cui è entrata nella realtà; i preliminari si giocano. In più le nuove della quarta coppa */
    var I=indice(W),z={},nu={},l={};
    for(var k in D.vere)l[k]=D.vere[k].slice().map(function(n){z[n]=D.ospiti[n]||I[n].c;return n});
    l.NU=nuove(W,I,z);l.NU.forEach(function(n){z[n]=I[n].c;nu[n]=1});
    eu.ed={naz:z,nu:nu,extra:[],turni:[],fase:{},liste:l,vera:false};primi(W);
  }
  recupera(W);
}
/* apre le coppe nazionali e continentali che mancano e gioca subito i turni delle settimane già passate, così ogni paese ha la sua stagione completa anche se è entrato nel gioco a carriera avviata (dall'utente, 25 dicembre 2026) */
function recupera(W){
  var o=Naz.nuovo(W).concat(Ct.nuovo(W));if(!o.length)return;
  for(var s=1;s<=W.eu.sett;s++){gare(W,Naz.partite(W,s).concat(Ct.partite(W,s)).filter(function(m){return o.indexOf(m.c)>=0}),s);Naz.dopo(W,s,scrivi);Ct.dopo(W,s,scrivi)}
}

/* prima stagione, quando non c'è una classifica d'arrivo: per ogni federazione che ha un posto la più forte della prima serie rimasta fuori */
function nuove(W,I,z){
  var o={};Object.keys(I).forEach(function(n){var q=I[n],c=q.c;if(z[n]||D.ospiti[n]||q.liv>1||!RANGO[c]||!quarta(W,c))return;var f=E.forza(q.t),m=o[c]&&E.forza(I[o[c]].t);if(!o[c]||f>m||f===m&&n<o[c])o[c]=n});
  return Object.keys(o).map(function(c){return o[c]});
}

/* ---- accesso ---- */
/* posti di ogni federazione, dal migliore al peggiore. La vincitrice della coppa nazionale prende il primo posto dopo quelli di Champions; se è già qualificata meglio, il posto va a chi segue in campionato.
   CL = fase campionato; C, P = preliminari Champions (campioni, piazzate); E, K = Europa e Conference League con la precedenza di ingresso */
function posti(r,cod){
  if(cod==="RUS")return[];if(cod==="LIE")return["K1"];
  if(r<=4)return["CL","CL","CL","CL","E1","E1","K0"];
  if(r===5)return["CL","CL","CL","P","E1","E1","K0"];
  if(r===6)return["CL","CL","P","E1","E4","K1"];
  if(r<=10)return["CL","P",r===7?"E1":"E2","E4","K1"];
  if(r<=12)return["C","P","E2","E4","K1"];
  if(r<=15)return["C","P","E3","K1","K1"];
  if(r<=20)return["C","E4","K1","K1"];
  if(r<=33)return["C","E5","K1",r<=29?"K1":"K2"];
  return r<=44?["C","K1","K2","K2"]:r<=50?["C","K2","K2","K2"]:["C","K2","K2"];
}
/* posto di ogni federazione per i posti nella stagione che si prepara: conta il ranking di fine stagione scorsa, come nella realtà (chi sale o scende quest'anno lo vede tra due stagioni).
   Russia e Liechtenstein hanno posti loro e restano dov'erano, così il numero di squadre per turno non cambia mai */
function ordine(W){
  if(!W.eu||!W.anno)return RANGO;var o={},fissi={RUS:1,LIE:1},l=D.naz.map(function(x){return x[0]}).filter(function(c){return !fissi[c]}).map(function(c){return [c,somma(W.eu.naz[c]||[0])]}).sort(function(a,b){return b[1]-a[1]||RANGO[a[0]]-RANGO[b[0]]}),j=0;
  D.naz.forEach(function(x,i){if(fissi[x[0]])o[x[0]]=i+1;else o[l[j++][0]]=i+1});return o;
}
/* zone europee della classifica della lega id: come in leagues.js il primo anno, poi dai posti della federazione, senza il posto in più in Champions */
function zone(W,id,L){
  var c=null,o=[];if(!W.eu)return L.zones;for(var k in SIM)if(X.PIRAMIDI[SIM[k]].serie[0]===id)c=k;if(!c)return L.zones;
  if(!W.anno)return quarta(W,c)&&!/^Playoff/.test(L.zones[L.zones.length-1].label)?L.zones.concat([{to:L.zones[L.zones.length-1].to+1,cls:"z5",label:NOMI.C4}]):L.zones;
  var T={CL:["z1","Champions League"],C:["z4","Champions League (preliminari)"],P:["z4","Champions League (preliminari)"],E:["z2","Europa League"],K:["z3","Conference League"]},v=L.zones[L.zones.length-1],p=posti(ordine(W)[c],c);
  p.forEach(function(x,i){var t=T[x==="CL"?"CL":x[0]],u=o[o.length-1];if(u&&u.label===t[1])u.to=i+1;else o.push({to:i+1,cls:t[0],label:t[1]})});
  if(/^Playoff/.test(v.label)){var u=o[o.length-1];u.label=v.label;u.to=p.length+3} /* l'ultimo posto si gioca in quattro */
  else if(quarta(W,c))o.push({to:p.length+1,cls:"z5",label:NOMI.C4});
  return o;
}
/* la federazione ha una squadra in più nella quarta coppa: quella dopo le qualificate */
function quarta(W,c){return ordine(W)[c]>PICCOLE&&c!=="RUS"&&c!=="LIE"}
/* quante squadre porta una federazione nella stagione che si prepara, posto in più in Champions compreso */
function quantiPosti(W,c){var i=ordine(W)[c],eu=W.eu,ex=eu?extra(eu.ed?punti(W).naz:ultima(eu.naz)):[];return posti(i,c).length+(ex.indexOf(c)>=0?1:0)}
/* nomi in ordine d'arrivo, con la vincitrice della coppa nazionale al posto che le spetta */
function conCoppa(W,c,nomi){
  var f=Naz.finale(W,c),p=posti(ordine(W)[c],c),j=-1;if(!f)return nomi;
  p.forEach(function(x,i){if(j<0&&x[0]==="E")j=i});p.forEach(function(x,i){if(j<0&&x[0]==="K")j=i});j+=quantiPosti(W,c)-p.length;
  var i=nomi.indexOf(f[0]);if(i>=0&&i<=j)return nomi;
  nomi=nomi.filter(function(n){return n!==f[0]});nomi.splice(j,0,f[0]);return nomi;
}
/* squadre di ogni federazione in ordine d'arrivo, a campionati finiti */
function arrivi(W,LEGHE){
  var o={};
  D.naz.forEach(function(x){var c=x[0];if(c==="RUS")return;
    if(SIM[c]){var id=X.PIRAMIDI[SIM[c]].serie[0];o[c]=X.classifica(W,LEGHE,id).map(function(y){return W.leghe[id].teams[y.i].n});o[c]=conCoppa(W,c,o[c]);
      var v=W.fine&&W.fine.leghe[id].eu;if(v){o[c].splice(o[c].indexOf(v),1);o[c].splice(quantiPosti(W,c)-1,0,v)}} /* chi vince il playoff europeo prende l'ultimo posto */
    else{var r=X.gen(W,"eu","ordine",c);o[c]=W.eu.est[c].map(function(t){return {n:t.n,z:E.forza(t)+(t.fa+t.fd)/2+2.5*gauss(r)}}).sort(function(a,b){return b.z-a.z}).map(function(t){return t.n})}});
  return o;
}
/* le due federazioni con la stagione migliore: un posto in più in Champions */
function extra(naz){return Object.keys(naz).sort(function(a,b){return naz[b]-naz[a]||RANGO[a]-RANGO[b]}).slice(0,2)}
/* chi va dove nella stagione successiva: {naz, CL:[29], EL:[13], liste per i preliminari} */
function accesso(W,LEGHE){
  var eu=W.eu,arr=arrivi(W,LEGHE),P=punti(W),st=eu.ed?P.naz:ultima(eu.naz),ex=extra(st),rk=ordine(W),naz={},L={CL:[],C:[],P:[],E:[],K:[]};
  D.naz.forEach(function(x){var c=x[0],p=posti(rk[c],c);
    if(ex.indexOf(c)>=0){var k=p.lastIndexOf("CL");if(k<0)p[0]="CL";else p.splice(k+1,0,"CL")}
    p.forEach(function(s,j){var n=arr[c][j];if(!n)return;naz[n]=c;var l=s==="CL"?"CL":s[0];L[l].push({n:n,c:c,pos:j+1,pr:+s[1]||0})})});
  L.E.sort(function(a,b){return a.pr-b.pr||rk[a.c]-rk[b.c]||a.pos-b.pos});L.K.sort(function(a,b){return a.pr-b.pr||rk[a.c]-rk[b.c]||a.pos-b.pos});
  function dove(n){for(var l in L)for(var i=0;i<L[l].length;i++)if(L[l][i].n===n)return [l,i];return null}
  var I=indice(W),K=function(x){return somma((eu.club[x.n]||[0,0,0,0,0]).slice(1))+(P.club[x.n]||0)};
  /* posto della detentrice: se è già dentro passa alla squadra con il coefficiente migliore tra campioni (Champions) o piazzate (Europa League) */
  [["CL","C"],["EL","P"]].forEach(function(z){var h=eu.vinc[z[0]],d=h&&I[h]?dove(h):null;
    if(h&&I[h]&&(!d||d[0]!=="CL")){if(d)L[d[0]].splice(d[1],1);naz[h]=I[h].c;L.CL.push({n:h,c:I[h].c,pos:0,det:z[0]});return}
    var b=L[z[1]].slice().sort(function(a,b){return K(b)-K(a)})[0];L[z[1]].splice(L[z[1]].indexOf(b),1);L.CL.push(b)});
  var h=eu.vinc.CO,d=h&&I[h]?dove(h):null;
  if(h&&I[h]&&(!d||d[0]==="K"||d[0]==="E")){if(d)L[d[0]].splice(d[1],1);naz[h]=I[h].c;L.E.unshift({n:h,c:I[h].c,pos:0,det:"CO"})}
  /* chi vince la quarta coppa parte dai playoff di Conference, se non è già lì o in una coppa migliore */
  h=eu.vinc.C4;d=h&&I[h]?dove(h):null;
  if(h&&I[h]&&(!d||d[0]==="K"&&d[1]>=5)){if(d)L.K.splice(d[1],1);naz[h]=I[h].c;L.K.unshift({n:h,c:I[h].c,pos:0,det:"C4"})}
  var A={naz:naz,extra:ex,CL:L.CL,EL:L.E.splice(0,13),C:L.C,P:L.P,E:L.E,K:L.K,nu:{},N:[]};
  /* le nuove della quarta coppa: una per federazione oltre il 20° posto, la prima non qualificata */
  D.naz.forEach(function(x){var c=x[0],n=quarta(W,c)&&arr[c].filter(function(n){return !naz[n]})[0];if(n)A.N.push({n:n,c:c,pos:arr[c].indexOf(n)+1})});
  A.N.forEach(function(x){naz[x.n]=x.c;A.nu[x.n]=1});
  return A;
}
function ultima(naz){var o={};for(var c in naz)o[c]=naz[c][naz[c].length-1];return o}

/* ---- preliminari ---- */
/* i turni alti si riempiono per primi; chi resta parte dal primo turno in numero tale da far tornare i conti */
function avvia(W,A){
  var eu=W.eu,N=function(a){return a.map(function(x){return x.n})},C=N(A.C),P=N(A.P),EE=N(A.E),K=N(A.K),l={},x;
  eu.sett=0;eu.ed={naz:A.naz,nu:A.nu,extra:A.extra,turni:[],fase:{},liste:l,vera:false};
  l.CL=N(A.CL);l.EL=N(A.EL);l.NU=N(A.N);
  l.CPO=C.splice(0,4);x=2*(C.length-24);l.CQ1=C.splice(C.length-x,x);l.CQ2=C;
  x=2*(P.length-8);l.PQ2=P.splice(P.length-x,x);l.PQ3=P;
  l.EPO=EE.splice(0,5);l.EQ3=EE.splice(0,5-x/2);x=2*(EE.length-18);l.EQ1=EE.splice(EE.length-x,x);l.EQ2=EE;
  l.KPO=K.splice(0,5);x=2*(K.length+x/2-86);l.KQ1=K.splice(K.length-x,x);l.KQ2=K;
  primi(W);
}
function primi(W){var l=W.eu.ed.liste;blocco(W,"CL","Q1","C",l.CQ1);blocco(W,"EL","Q1","",l.EQ1);blocco(W,"CO","Q1","P",l.KQ1)}
/* teste di serie per coefficiente contro le altre, mai due della stessa federazione (se possibile) */
function blocco(W,c,t,p,nomi){
  var eu=W.eu,z=eu.ed.naz,r=X.gen(W,"eu","sorteggio",c,t,p);
  var o=nomi.slice().sort(function(a,b){return coef(eu,b,z[b])-coef(eu,a,z[a])||(a<b?-1:1)}),m=Math.floor(o.length/2),s=o.slice(0,m),b=mesc(o.slice(m),r),i,j;
  for(var g=0;g<6;g++)for(i=0;i<m;i++)if(z[s[i]]===z[b[i]])for(j=0;j<m;j++)if(z[s[i]]!==z[b[j]]&&z[s[j]]!==z[b[i]]){var q=b[i];b[i]=b[j];b[j]=q;break}
  eu.ed.turni.push({c:c,t:t,p:p,g:s.map(function(n,i){return r()<.5?{h:n,a:b[i]}:{h:b[i],a:n}})});
}
function trovaB(W,c,t,p){return c==="C4"&&Ct.girone(t)?girata(W,+t[1]-1):NF[c]?Naz.trovaB(W,c,t):CF[c]?Ct.trovaB(W,c,t):W.eu.ed.turni.filter(function(b){return b.c===c&&b.t===t&&b.p===p})[0]}
function vinti(W,c,t,p){return trovaB(W,c,t,p).g.map(function(m){return m.v})}
function persi(W,c,t,p){return trovaB(W,c,t,p).g.map(function(m){return m.v===m.h?m.a:m.h})}

/* ---- fase campionato ---- */
var CAL=typeof WeakMap!=="undefined"?new WeakMap():null;
function calendario(c,F){
  if(c==="C4"){var o=CAL&&CAL.get(F);if(o)return o;o=[];for(var g=0;g<6;g++){var x=[];for(var i=0;i<GIR;i++)CAMPI[g%3].forEach(function(m){var h=4*i+(m[0]+F.r[i])%4,a=4*i+(m[1]+F.r[i])%4;if(g<3)x.push(h,a);else x.push(a,h)});o.push(x)}if(CAL)CAL.set(F,o);return o}
  return D.cal[c==="CO"?"CO":"CL"][F.mod]}
/* giornata g dei gironi nella forma degli altri turni: solo da leggere, i risultati stanno in fase.C4.ris */
var GIRATE=CAL&&new WeakMap(); /* già pronte: si rifanno quando arrivano i risultati */
function girata(W,g){var F=W.eu.ed.fase.C4,x=calendario("C4",F)[g],R=F.ris[g],o=[],V=GIRATE&&(GIRATE.get(F)||[]);if(V&&V[g]&&V[g].R===R)return V[g].b;for(var k=0;k<x.length/2;k++){var m={h:F.sq[x[2*k]],a:F.sq[x[2*k+1]]};if(R)m.r1=R[k];o.push(m)}var b={c:"C4",t:"G"+(g+1),p:"",g:o};if(V&&(!R||R.length===x.length/2)){V[g]={R:R,b:b};GIRATE.set(F,V)}return b}
function perCoef(W){var eu=W.eu,z=eu.ed.naz,I=indice(W);return function(a,b){return coef(eu,b,z[b])-coef(eu,a,z[a])||E.forza(I[b].t)-E.forza(I[a].t)||(a<b?-1:1)}}
/* gironi della quarta coppa: una squadra per fascia (coefficiente), due dello stesso paese solo se non si può evitare */
function gruppi(W,nomi){
  var z=W.eu.ed.naz,r=X.gen(W,"eu","fase","C4"),o=nomi.slice().sort(perCoef(W)),best=null,min=1e9;
  for(var giro=0;giro<40&&min;giro++){var G=[],d=0,g,f;for(g=0;g<GIR;g++)G.push([]);
    var ci=function(g,n){return G[g].some(function(y){return z[y]===z[n]})};
    for(f=0;f<4;f++){var l=mesc(o.slice(f*GIR,f*GIR+GIR),r);
      for(g=0;g<GIR;g++)if(ci(g,l[g]))for(var q=0;q<GIR;q++)if(!ci(g,l[q])&&!ci(q,l[g])){var t=l[g];l[g]=l[q];l[q]=t;break}
      for(g=0;g<GIR;g++){if(ci(g,l[g]))d++}for(g=0;g<GIR;g++)G[g].push(l[g])}
    if(d<min){min=d;best=G}}
  W.eu.ed.fase.C4={sq:[].concat.apply([],mesc(best,r)),r:best.map(function(){return Math.floor(4*r())}),ris:[]};
}
function ampiezza(c){return c==="CO"?6:9}
/* nomi in ordine di fascia: ogni squadra prende un posto della sua fascia nel calendario, senza derby tra connazionali e con al massimo due avversarie della stessa federazione */
function sorteggia(W,c,nomi){
  var ed=W.eu.ed,r=X.gen(W,"eu","fase",c),n=ampiezza(c),mod=D.cal[c==="CO"?"CO":"CL"],i,g,s;
  function avversarie(cal){var v=[];for(var i=0;i<36;i++)v.push([]);cal.forEach(function(x){for(i=0;i<36;i+=2){v[x[i]].push(x[i+1]);v[x[i+1]].push(x[i])}});return v}
  /* si scambiano due squadre della stessa fascia finché i vincoli sono rispettati; si tiene comunque la prova migliore.
     K[i*36+y] = avversarie della federazione y per il posto i; il costo si aggiorna solo dove cambia */
  var cod={},nc=0,z={},meglio=null,quale=0,min=1e9,primo=Math.floor(r()*mod.length);nomi.forEach(function(x){var y=ed.naz[x];if(cod[y]===undefined)cod[y]=nc++;z[x]=cod[y]});
  for(var giro=0;giro<60&&min;giro++){
    var im=(primo+giro)%mod.length,avv=avversarie(mod[im]);
    s=[];for(i=0;i<36;i+=n)s=s.concat(mesc(nomi.slice(i,i+n),r));
    var N=s.map(function(x){return z[x]}),K=new Int8Array(36*36),t=0,caldo=2;
    var metti=function(p,y,v){var a=avv[p],d=0;for(var q=0;q<a.length;q++){var x=a[q]*36+y,u=K[x];if(v>0){if(u>=2)d++}else if(u>2)d--;K[x]=u+v}return d};
    var prop=function(p){return 8*K[p*36+N[p]]};
    for(i=0;i<36;i++)t+=metti(i,N[i],1);for(i=0;i<36;i++)t+=prop(i);
    for(var k=0;k<9000;k++){if(t<min){min=t;meglio=s.slice();quale=im}if(!t)break;caldo=Math.max(.45,caldo*.998);
      var a=Math.floor(r()*36),b=Math.floor(a/n)*n+Math.floor(r()*n),A=N[a],B=N[b];if(A===B)continue;
      var scambia=function(A,B){var d=0,V=[a,b].concat(avv[a],avv[b]).filter(function(x,i,l){return l.indexOf(x)===i});V.forEach(function(x){d-=prop(x)});
        d+=metti(a,A,-1)+metti(b,B,-1)+metti(a,B,1)+metti(b,A,1);N[a]=B;N[b]=A;V.forEach(function(x){d+=prop(x)});return d};
      var d=scambia(A,B);if(d<=0||r()<Math.exp(-d/caldo)){t+=d;g=s[a];s[a]=s[b];s[b]=g}else scambia(B,A)}
  }
  s=meglio;
  ed.fase[c]={mod:quale,sq:s,fasce:nomi.slice(),ris:[]};
}
function fasce(W,c,nomi){
  var eu=W.eu,z=eu.ed.naz,I=indice(W),o=nomi.slice().sort(function(a,b){return coef(eu,b,z[b])-coef(eu,a,z[a])||E.forza(I[b].t)-E.forza(I[a].t)}),h=eu.vinc.CL,i=o.indexOf(h);
  if(c==="CL"&&i>0){o.splice(i,1);o.unshift(h)}
  /* con più di metà fascia della stessa federazione i derby sarebbero inevitabili: l'ultima in eccesso scambia posto con la più vicina della fascia accanto */
  var n=ampiezza(c),mx=Math.floor(n/2);
  for(var f=0;f<36/n;f++)for(;;){var k={},ec=-1,j;for(j=f*n;j<f*n+n;j++){k[z[o[j]]]=(k[z[o[j]]]||0)+1;if(k[z[o[j]]]>mx)ec=j}
    if(ec<0)break;var su=f===36/n-1,q=su?f*n-1:f*n+n;while(z[o[q]]===z[o[ec]])q+=su?-1:1;var t=o[q];o[q]=o[ec];o[ec]=t}
  return o;
}
/* classifica unica: punti, differenza reti, gol, gol fuori, vittorie, vittorie fuori, punti delle avversarie, coefficiente */
function classifica(W,c){
  var F=W.eu.ed&&W.eu.ed.fase[c];if(!F)return[];var cal=calendario(c,F),z=W.eu.ed.naz;
  var T=F.sq.map(function(n,i){return {i:i,n:n,c:z[n],pg:0,v:0,x:0,p:0,gf:0,gs:0,pt:0,ft:0,vt:0,av:0}});
  F.ris.forEach(function(R,g){R.forEach(function(s,k){var h=T[cal[g][2*k]],a=T[cal[g][2*k+1]];h.pg++;a.pg++;h.gf+=s[0];h.gs+=s[1];a.gf+=s[1];a.gs+=s[0];a.ft+=s[1];
    if(s[0]>s[1]){h.v++;h.pt+=3;a.p++}else if(s[0]<s[1]){a.v++;a.vt++;a.pt+=3;h.p++}else{h.x++;a.x++;h.pt++;a.pt++}})});
  F.ris.forEach(function(R,g){R.forEach(function(s,k){var h=T[cal[g][2*k]],a=T[cal[g][2*k+1]];h.av+=a.pt;a.av+=h.pt})});
  function meglio(a,b){return b.pt-a.pt||(b.gf-b.gs)-(a.gf-a.gs)||b.gf-a.gf||b.ft-a.ft||b.v-a.v||b.vt-a.vt||b.av-a.av||coef(W.eu,b.n,b.c)-coef(W.eu,a.n,a.c)||(a.n<b.n?-1:1)}
  if(c!=="C4")return T.sort(meglio);
  for(var i=0;i<GIR;i++)T.slice(4*i,4*i+4).sort(meglio).forEach(function(t,p){t.pos=p+1;t.gir=i}); /* quarta coppa: prima le 24 prime, poi le seconde e così via */
  return T.sort(function(a,b){return a.pos-b.pos||meglio(a,b)});
}
function gironi(W,c){if(c!=="C4")return Ct.gironi(W,c);var o=[];classifica(W,c).forEach(function(t){(o[t.gir]=o[t.gir]||[]).push(t)});return o}

/* ---- settimana ---- */
/* gare di coppa della settimana s, europee e nazionali: {c,t,p,g,k,h,a,leg,neutro,and,dir}. dir = pari al 90': subito rigori. n (facoltativo) = solo quelle di una squadra */
function partite(W,s,n){
  var ed=W.eu&&W.eu.ed,o=Naz.partite(W,s,n).concat(Ct.partite(W,s,n));if(!ed||n&&!ed.naz[n])return o;
  ed.turni.forEach(function(b){var l=SETT[b.t].indexOf(s);if(l<0)return;
    b.g.forEach(function(m,k){if(n&&m.h!==n&&m.a!==n)return;o.push({c:b.c,t:b.t,p:b.p,k:k,h:l?m.a:m.h,a:l?m.h:m.a,leg:SETT[b.t].length===1?0:l+1,neutro:b.t==="FI",and:l&&m.r1?[m.r1[1],m.r1[0]]:null})})});
  var g=FASE.indexOf(s);if(g>=0)COPPE.forEach(function(c){var F=ed.fase[c],x=F&&calendario(c,F)[g];if(!x)return;
    for(var k=0;k<x.length/2;k++)if(!n||F.sq[x[2*k]]===n||F.sq[x[2*k+1]]===n)o.push({c:c,t:c==="C4"?"G"+(g+1):"FC",p:"",g:g,k:k,h:F.sq[x[2*k]],a:F.sq[x[2*k+1]],leg:0,neutro:false,and:null})});
  return o;
}
/* prossima gara di coppa già in programma per la squadra n */
function prossima(W,n){
  if(!W.eu)return null;
  for(var s=W.eu.sett+1;s<=50;s++){var x=partite(W,s,n).filter(function(m){return m.leg!==2||m.and})[0]; /* il ritorno si conosce dopo l'andata */
    if(x){x.sett=s;return x}}
  return null;
}
/* risultato al 90' di una gara, sempre lo stesso per lo stesso stato */
function risultato(W,I,m,s){var r=X.gen(W,"eu","gara",m.c,m.t,m.p,s,m.k),e=attesi(I,m.h,m.a,m.neutro,m.c);return E.sampleScore(e[0],e[1],r,undefined,undefined,E.edge(I[m.h].t,I[m.a].t))}
/* gare dello stesso turno e della stessa coppa: la posizione nell'elenco è m.k */
function stessoTurno(W,m,s){if(m.slot)return Sp.stessoTurno(W,m);return partite(W,s).filter(function(x){return x.c===m.c&&x.t===m.t&&x.p===m.p})}
var RIG=[[4,2],[4,3],[5,4],[3,2],[5,3],[4,1],[6,5],[7,6]];
/* gioca la settimana di coppa successiva. esito (facoltativo) = {h,a,gh,ga,s,d}: gara dell'utente, risultato al 90' e, se li ha giocati, supplementari e rigori */
function gioca(W,esito){
  var eu=W.eu;if(!eu)return;eu.sett++;
  var L=partite(W,eu.sett),s=eu.sett;if(!L.length)return;gare(W,L,s,esito);
  if(eu.ed)dopo(W,s);Naz.dopo(W,s,scrivi);Ct.dopo(W,s,scrivi);
}
function gare(W,L,s,esito){
  if(!L.length)return;var eu=W.eu,I=indice(W);
  L.forEach(function(m){
    var x=risultato(W,I,m,s),e=attesi(I,m.h,m.a,m.neutro,m.c);
    if(esito&&esito.h===m.h&&esito.a===m.a)x=[esito.gh,esito.ga];
    if(m.g>=0){var R=eu.ed.fase[m.c].ris;(R[m.g]=R[m.g]||[])[m.k]=x;return}
    if(Ct.girone(m.t)){trovaB(W,m.c,m.t,m.p).g[m.k].r1=x;return}
    decidi(trovaB(W,m.c,m.t,m.p).g[m.k],m,x,e,X.gen(W,"eu","supplementari",m.c,m.t,m.p,m.k),esito);});
}
/* scrive il risultato x della gara m nella sfida q e, se è quella che decide, chi passa: supplementari, rigori o, negli spareggi con m.pz, la squadra di casa */
function decidi(q,m,x,e,r3,esito){
    if(m.leg===1){q.r1=x;return}
    if(m.leg===2)q.r2=x;else q.r1=x;
    var h=x[0]+(m.and?m.and[0]:0),a=x[1]+(m.and?m.and[1]:0);
    if(h===a&&m.dir&&m.pz)h++;
    else if(h===a&&m.dir){var z0=RIG[Math.floor(r3()*RIG.length)];q.d=esito&&esito.d&&esito.h===m.h&&esito.a===m.a?esito.d:r3()<.5?z0.slice():[z0[1],z0[0]];h=q.d[0];a=q.d[1]}
    else if(h===a){var suo=esito&&esito.s&&esito.h===m.h&&esito.a===m.a;q.s=suo?esito.s:E.sampleScore(e[0]/3,e[1]/3,r3);h+=q.s[0];a+=q.s[1];if(h===a&&suo&&esito.d){q.d=esito.d;h=q.d[0];a=q.d[1]}else if(h===a&&m.pz)h++;else if(h===a){var z=RIG[Math.floor(r3()*RIG.length)];q.d=r3()<.5?z.slice():[z[1],z[0]];h=q.d[0];a=q.d[1]}}
    q.v=h>a?m.h:m.a;
}
/* gioca adesso tutta la sfida q (stagioni cominciate con il vecchio calendario) */
function giocaSubito(W,q){for(var l=0;l<(q.due?2:1);l++){var I=indice(W),m=Sp.partite(W,Sp.slot(q.t+l)).filter(function(x){return Sp.trova(W,x)===q})[0];
  decidi(q,m,risultato(W,I,m,m.sett),attesi(I,m.h,m.a,m.neutro,m.c),X.gen(W,"eu","supplementari",m.c,m.t,m.p,m.k))}}
/* settimana in cui il paese c o l'Europa hanno un turno di coppa */
function occupata(s,c){function f(o){for(var t in o)if(o[t].indexOf(s)>=0)return true;return false}return FASE.indexOf(s)>=0||f(SETT)||!!NF[c]&&f(NF[c].t)}
/* gioca le gare di spareggio della data k. esito come in gioca */
function giocaSpareggi(W,k,esito){
  var L=Sp.partite(W,k),I=L.length?indice(W):null;
  L.forEach(function(m){var x=risultato(W,I,m,m.sett),e=attesi(I,m.h,m.a,m.neutro,m.c);if(esito&&esito.h===m.h&&esito.a===m.a)x=[esito.gh,esito.ga];
    decidi(Sp.trova(W,m),m,x,e,X.gen(W,"eu","supplementari",m.c,m.t,m.p,m.k),esito)});
  W.sp.f++;
}
/* finale per l'albo: [vince, perde, risultato dalla parte di chi vince] */
function scrivi(m){var g=m.v===m.h?0:1,t=[m.r1[g]+(m.s?m.s[g]:0),m.r1[1-g]+(m.s?m.s[1-g]:0)];return [m.v,g?m.h:m.a,t.join("-")+(m.d?" ("+m.d[g]+"-"+m.d[1-g]+" ai rigori)":m.s?" dopo i supplementari":"")]}
function dopo(W,s){
  var eu=W.eu,l=eu.ed.liste,CC=COPPE.filter(function(c){return eu.ed.fase[c]}),v=function(c,t,p){return vinti(W,c,t,p)},x=function(c,t,p){return persi(W,c,t,p)};
  if(s===2){
    blocco(W,"CL","Q2","C",l.CQ2.concat(v("CL","Q1","C")));blocco(W,"CL","Q2","P",l.PQ2);blocco(W,"EL","Q2","",l.EQ2.concat(v("EL","Q1","")));
    var z=eu.ed.naz,k=x("CL","Q1","C").sort(function(a,b){return coef(eu,b,z[b])-coef(eu,a,z[a])}),n=16-k.length;l.KCQ3=k.splice(0,n);
    blocco(W,"CO","Q2","C",k);blocco(W,"CO","Q2","P",l.KQ2.concat(v("CO","Q1","P"),x("EL","Q1","")));
    if(l.NU){ /* quarta coppa: chi passa e chi arriva dal secondo turno di Conference deve lasciare 96 squadre ai gironi. Se al primo turno sono poche, le migliori lo saltano; se sono troppe si rimedia al turno dopo */
      var q=ammesse(W,x("CO","Q1","P")).concat(l.NU).sort(perCoef(W)),w=2*(42-trovaB(W,"CO","Q2","C").g.length)-trovaB(W,"CO","Q2","P").g.length;
      l.QP=q.splice(0,Math.max(q.length%2,2*w-q.length));blocco(W,"C4","P1","",q)}
  }else if(s===4){
    blocco(W,"CL","Q3","C",v("CL","Q2","C"));blocco(W,"CL","Q3","P",l.PQ3.concat(v("CL","Q2","P")));
    blocco(W,"EL","Q3","C",x("CL","Q2","C"));blocco(W,"EL","Q3","P",l.EQ3.concat(v("EL","Q2",""),x("CL","Q2","P")));
    blocco(W,"CO","Q3","C",l.KCQ3.concat(v("CO","Q2","C")));blocco(W,"CO","Q3","P",v("CO","Q2","P").concat(x("EL","Q2","")));
    if(l.QP){ /* se le squadre sono troppe, le ultime eliminate del percorso campioni passano dal secondo preliminare invece che andare ai gironi */
      q=ammesse(W,x("CO","Q2","C")).sort(perCoef(W));var a=l.QP.length+trovaB(W,"C4","P1","").g.length+ammesse(W,x("CO","Q2","P")).length+2*(q.length+54)-8*GIR;
      l.QM=q.splice(Math.max(0,q.length-Math.max(0,a)));l.QC=q}
  }else if(s===6){
    blocco(W,"CL","PO","C",l.CPO.concat(v("CL","Q3","C")));blocco(W,"CL","PO","P",v("CL","Q3","P"));
    blocco(W,"EL","PO","",l.EPO.concat(v("EL","Q3","C"),v("EL","Q3","P"),x("CL","Q3","C")));
    blocco(W,"CO","PO","C",v("CO","Q3","C").concat(x("EL","Q3","C")));blocco(W,"CO","PO","P",l.KPO.concat(v("CO","Q3","P"),x("EL","Q3","P")));
    if(l.QP){q=l.QP.concat(v("C4","P1",""),ammesse(W,x("CO","Q2","P")),l.QM).sort(perCoef(W));l.QG=q.splice(0,q.length%2);blocco(W,"C4","P2","",q)}
  }else if(s===8){
    var A={CL:l.CL.concat(v("CL","PO","C"),v("CL","PO","P")),EL:l.EL.concat(v("EL","PO",""),x("CL","PO","C"),x("CL","Q3","P"),x("CL","PO","P")),CO:v("CO","PO","C").concat(v("CO","PO","P"),x("EL","PO",""))};
    ["CL","EL","CO"].forEach(function(c){sorteggia(W,c,fasce(W,c,A[c]))});
    if(l.QG){ /* i posti che restano vanno alle migliori eliminate del secondo preliminare */
      q=l.QG.concat(v("C4","P2",""),l.QC,ammesse(W,x("CO","Q3","C").concat(x("CO","Q3","P"),x("CO","PO","C"),x("CO","PO","P"))));
      gruppi(W,q.concat(x("C4","P2","").sort(perCoef(W)).slice(0,4*GIR-q.length)))}
    eu.ed.liste=null;
  }else if(s===26){if(eu.ed.fase.C4)spareggi(W,"C4")}
  else if(s===31)["CL","EL","CO"].forEach(function(c){spareggi(W,c)});
  else if(s===34)CC.forEach(function(c){ottavi(W,c)});
  else if(s===37)CC.forEach(function(c){avanti(W,c,"OT","QF")});
  else if(s===40)CC.forEach(function(c){avanti(W,c,"QF","SF")});
  else if(s===44)CC.forEach(function(c){avanti(W,c,"SF","FI")});
  else if(s===48){var alb={anno:W.anno,c:{}};CC.forEach(function(c){var m=trovaB(W,c,"FI","").g[0];eu.vinc[c]=m.v;alb.c[c]=scrivi(m)});eu.albo.push(alb)}
}
/* i cinque campionati maggiori non scendono mai nella quarta coppa */
function ammesse(W,l){return l.filter(function(n){return !GRANDI[W.eu.ed.naz[n]]})}
/* tabellone: la gara i degli spareggi porta alla gara i degli ottavi; 1ª e 2ª in metà opposte, e così le coppie seguenti.
   Il ritorno è in casa della meglio piazzata nella fase campionato */
var TAB=[[0,14,16],[6,8,22],[2,12,18],[4,10,20]];
function due(a,r){return r()<.5?a:[a[1],a[0]]}
function spareggi(W,c){
  var T=classifica(W,c),r=X.gen(W,"eu","tabellone",c),g=[];
  TAB.forEach(function(x,i){var a=due([T[x[1]].n,T[x[1]+1].n],r),b=due([T[x[2]].n,T[x[2]+1].n],r);g[i]={h:b[0],a:a[0]};g[i+4]={h:b[1],a:a[1]}});
  W.eu.ed.turni.push({c:c,t:"SP",p:"",g:g});
}
function ottavi(W,c){
  var T=classifica(W,c),r=X.gen(W,"eu","ottavi",c),v=vinti(W,c,"SP",""),g=[];
  TAB.forEach(function(x,i){var a=due([T[x[0]].n,T[x[0]+1].n],r);g[i]={h:v[i],a:a[0]};g[i+4]={h:v[i+4],a:a[1]}});
  W.eu.ed.turni.push({c:c,t:"OT",p:"",g:g});
}
function avanti(W,c,da,a){
  var v=vinti(W,c,da,""),T=classifica(W,c).map(function(x){return x.n}),g=[],i;
  for(i=0;i<v.length;i+=2)g.push(T.indexOf(v[i])<T.indexOf(v[i+1])?{h:v[i+1],a:v[i]}:{h:v[i],a:v[i+1]});
  W.eu.ed.turni.push({c:c,t:a,p:"",g:g});
}

/* ---- ranking ---- */
/* punti della stagione in corso, regole UEFA: 2 vittoria, 1 pari (metà nei preliminari e solo per la federazione), premi di partecipazione,
   di piazzamento e di turno. Il punteggio della federazione è la somma divisa per le squadre iscritte */
function punti(W){
  var ed=W.eu&&W.eu.ed,club={},naz={},num={},c;if(!ed)return {club:club,naz:naz};
  var z=ed.naz,nz={},min={},P={CL:1.5,EL:1,CO:0.5},q4={},Q=.25,MASSIMO=2.5; /* quarta coppa: un quarto dei punti e nessun premio. Per i club non si somma al minimo già preso (vale il più alto) e non supera quello della Conference */
  function piu(o,k,v){o[k]=(o[k]||0)+v}
  function gara(h,a,x,f,pre,c){var k=c==="C4"?Q:1;var p=x[0]>x[1]?[2,0]:x[0]<x[1]?[0,2]:[1,1];[h,a].forEach(function(n,i){piu(nz,z[n],p[i]*f*k);if(!pre)piu(k<1?q4:club,n,p[i]*k)})}
  var USC={Q1:1,Q2:1.5,Q3:2,PO:2.5};
  ed.turni.forEach(function(b){var pre=!!USC[b.t]||b.t==="P1"||b.t==="P2";b.g.forEach(function(m){
    if(m.r1)gara(m.h,m.a,m.r1,pre?.5:1,pre,b.c);if(m.r2)gara(m.a,m.h,m.r2,pre?.5:1,pre,b.c);
    if(pre&&b.c==="CO"&&m.v)min[m.v===m.h?m.a:m.h]=USC[b.t];
    if(!pre&&b.t!=="SP"&&b.c!=="C4")[m.h,m.a].forEach(function(n){piu(club,n,P[b.c]);piu(nz,z[n],P[b.c])})})});
  COPPE.forEach(function(c){var F=ed.fase[c];if(!F)return;var cal=calendario(c,F);
    F.ris.forEach(function(R,g){R.forEach(function(x,k){gara(F.sq[cal[g][2*k]],F.sq[cal[g][2*k+1]],x,1,false,c)})});if(c==="C4")return;
    var fatta=F.ris.length===cal.length;
    classifica(W,c).forEach(function(t,i){var p=i+1,b=c==="CL"?6:0;if(fatta){if(c==="CO")b+=p<=8?2+(9-p)*.25:p<=24?(25-p)*.125:0;else if(p<=24)b+=(25-p)*.25}piu(club,t.n,b);piu(nz,z[t.n],b);
      if(fatta&&c!=="CL")min[t.n]=c==="EL"?3:2.5})});
  Object.keys(min).forEach(function(n){club[n]=Math.max(club[n]||0,min[n])});
  for(var n4 in q4)club[n4]=Math.max(club[n4]||0,Math.min(MASSIMO,q4[n4]));
  if(ed.vera)D.naz.forEach(function(x,i){num[x[0]]=VERE[x[0]]||posti(i+1,x[0]).length+(x[0]==="ENG"||x[0]==="ESP"?1:0)});else for(var n in z)if(!ed.nu||!ed.nu[n])piu(num,z[n],1);
  D.naz.forEach(function(x){c=x[0];naz[c]=num[c]?tre((nz[c]||0)/num[c]):0;if(ed.vera)naz[c]=Math.max(naz[c],x[3]||0)}); /* 2026-27: i preliminari veri sono nel dato UEFA */
  return {club:club,naz:naz};
}
/* ranking su cinque stagioni, l'ultima è quella in corso: {club:[{n,c,t}],naz:[{c,nome,s,t,v,e,p}]}: v = posto a fine stagione scorsa, e = ora avrebbe il posto in più in Champions, p = posti nelle coppe della prossima stagione */
function ranking(W){
  var eu=W.eu,P=punti(W),in_=!!eu.ed,I=indice(W);
  function t(a,x){a=a||[0,0,0,0,0];return in_?a.slice(1).concat([x||0]):a}
  var nz=D.naz.map(function(x){var s=t(eu.naz[x[0]],P.naz[x[0]]);return {c:x[0],nome:x[1],s:s,t:somma(s)}}).sort(function(a,b){return b.t-a.t}),nt={};nz.forEach(function(x){nt[x.c]=x.t});
  var ex=extra(in_?P.naz:ultima(eu.naz)),rk=ordine(W);nz.slice().sort(function(a,b){return somma(eu.naz[b.c])-somma(eu.naz[a.c])}).forEach(function(x,i){x.v=i+1;x.e=ex.indexOf(x.c)>=0;x.p=posti(rk[x.c],x.c).length+(x.e?1:0);x.q=quarta(W,x.c)});
  var nomi={};Object.keys(eu.club).concat(Object.keys(P.club)).forEach(function(n){if(I[n])nomi[n]=1});
  var cl=Object.keys(nomi).map(function(n){var s=t(eu.club[n],P.club[n]);return {n:n,c:I[n].c,s:s,t:Math.max(somma(s),.2*nt[I[n].c])}}).sort(function(a,b){return b.t-a.t||(a.n<b.n?-1:1)});
  return {club:cl,naz:nz};
}

/* ---- passaggio di stagione: prima = con le classifiche finali e le forze vecchie; poi = a mondo aggiornato ---- */
function fine(W,LEGHE){
  var eu=W.eu;if(!eu)return null;var A=accesso(W,LEGHE),P=punti(W);var sue={};for(var n in A.naz)if(!A.nu[n])sue[n]=A.naz[n];A.cn=Naz.fine(W,LEGHE,sue);A.ct=Ct.qualificate(W,LEGHE);
  if(eu.ed){Object.keys(P.club).forEach(function(n){eu.club[n]=eu.club[n]||[0,0,0,0,0]});
    Object.keys(eu.club).forEach(function(n){eu.club[n]=eu.club[n].slice(1).concat([tre(P.club[n]||0)]);if(!somma(eu.club[n]))delete eu.club[n]});
    Object.keys(eu.naz).forEach(function(c){eu.naz[c]=eu.naz[c].slice(1).concat([P.naz[c]||0])})}
  Object.keys(eu.est).forEach(function(c){var r=X.gen(W,"eu","evoluzione",c),T=eu.est[c],m=somma(T.map(E.forza))/T.length;
    T=T.map(function(t){return E.evolve(t,r)});var d=m-somma(T.map(E.forza))/T.length;
    T.forEach(function(t){E.sposta(t,d);["attAbs","difAbs","qualAbs","qr","blas"].forEach(function(k){t[k]=tre(t[k])})});eu.est[c]=T});
  return A;
}
/* salvataggi di quando un paese aveva solo club esteri: ora le stesse squadre, con lo stesso nome, stanno nelle leghe simulate */
function aggiorna(W){if(W.eu)recupera(W);
  if(W.eu&&W.eu.est)Object.keys(W.eu.est).forEach(function(c){if(SIM[c]&&!D.est[c])delete W.eu.est[c]})}
function poi(W,A){if(!A)return;forma(W);avvia(W,A);Naz.poi(W,A.cn);Ct.poi(W,A.ct)}

/* ---- controllo dei dati letti da file ---- */
function controlla(W){
  var eu=W.eu;if(eu===undefined||eu===null)return null;
  function num(x){return typeof x==="number"&&isFinite(x)}function int(x){return num(x)&&x>=0&&x===Math.floor(x)}function str(x){return typeof x==="string"&&x.length<80}
  function ris(x){return Array.isArray(x)&&x.length===2&&x.every(int)}
  try{
    if(!int(eu.sett)||eu.sett<W.sett||eu.sett>W.sett+1||!Array.isArray(eu.albo))return "coppe europee non valide";
    if(!D.naz.every(function(x){return eu.naz[x[0]].length===5&&eu.naz[x[0]].every(num)})||!Object.keys(eu.club).every(function(n){return str(n)&&eu.club[n].length===5&&eu.club[n].every(num)}))return "ranking europeo non valido";
    if(Object.keys(eu.est).sort().join()!==Object.keys(D.est).sort().join()||!Object.keys(eu.est).every(function(c){return eu.est[c].length===D.est[c].length&&eu.est[c].every(function(t){return str(t.n)&&["attAbs","difAbs","qualAbs","qr","blas","fa","fd"].every(function(k){return num(t[k])})})}))return "squadre europee non valide";
    var I=indice(W),nz=Naz.controlla(W,I)||Ct.controlla(W,I);if(nz)return nz;
    function manca(c,x){return c==="C4"&&x===undefined} /* carriere cominciate prima della quarta coppa: parte dalla stagione dopo */
    if(!COPPE.every(function(c){return eu.vinc[c]===null||manca(c,eu.vinc[c])||str(eu.vinc[c])})||!eu.albo.every(function(a){return int(a.anno)&&COPPE.every(function(c){return manca(c,a.c[c])||a.c[c].length===3&&a.c[c].every(str)})}))return "albo europeo non valido";
    var ed=eu.ed;if(!ed)return null;
    if(!Object.keys(ed.naz).every(function(n){return I[n]&&RANGO[ed.naz[n]]}))return "partecipanti alle coppe non validi";
    var ok=ed.turni.every(function(b){var w=SETT[b.t];return NOMI[b.c]&&w&&str(b.p)&&b.g.every(function(m){
      return ed.naz[m.h]&&ed.naz[m.a]&&(eu.sett<w[0]||ris(m.r1))&&(w.length<2||eu.sett<w[1]||ris(m.r2))&&(eu.sett<w[w.length-1]||m.v===m.h||m.v===m.a)&&(!m.s||ris(m.s))&&(!m.d||ris(m.d))})});
    ok=ok&&COPPE.every(function(c){var F=ed.fase[c];if(!F)return eu.sett<8||c==="C4";var n=FASE.filter(function(s,i){return s<=eu.sett&&i<(c==="CO"||c==="C4"?6:8)}).length;
      if(c==="C4")return F.sq.length===4*GIR&&F.sq.every(function(x){return ed.naz[x]})&&F.r.length===GIR&&F.r.every(function(x){return int(x)&&x<4})&&F.ris.length===n&&F.ris.every(function(R){return R.length===2*GIR&&R.every(ris)});
      return D.cal[c==="CO"?"CO":"CL"][F.mod]&&F.sq.length===36&&F.sq.every(function(x){return ed.naz[x]})&&F.fasce.slice().sort().join()===F.sq.slice().sort().join()&&F.ris.length===n&&F.ris.every(function(R){return R.length===18&&R.every(ris)})});
    if(eu.sett<8)ok=ok&&(ed.vera||["CL","EL","CPO","CQ2","PQ2","PQ3","EPO","EQ3","EQ2","KPO","KQ2"].every(function(k){return ed.liste[k].every(function(n){return ed.naz[n]})}));
    return ok?null:"edizione europea in corso non valida";
  }catch(e){return "coppe europee incomplete o danneggiate"}
}
/* cammino di una squadra nell'edizione in corso: ultimo turno e coppa, per il giudizio e la pagina */
function cammino(W,n){
  var ed=W.eu&&W.eu.ed,o=null;if(!ed||!ed.naz[n])return Ct.cammino(W,n);
  COPPE.forEach(function(c){var F=ed.fase[c];if(F&&F.sq.indexOf(n)>=0)o={c:c,t:c==="C4"?"GI":"FC",v:false}});
  ed.turni.forEach(function(b){b.g.forEach(function(m){if((m.h===n||m.a===n)&&(!o||o.t!=="FC"&&o.t!=="GI"&&DIRETTI.indexOf(o.t)<0||DIRETTI.indexOf(b.t)>=0))o={c:b.c,t:b.t,p:b.p,v:m.v===n,fuori:!!m.v&&m.v!==n}})});
  if(W.eu.sett<8&&ed.liste&&ed.liste.NU){ /* la quarta coppa aspetta: le nuove, e chi è appena uscito dalla Conference */
    if(!o&&ed.nu[n])o={c:"C4",t:"P1",v:false};
    else if(o&&o.c==="CO"&&o.fuori&&!GRANDI[ed.naz[n]])o={c:"C4",t:o.t==="Q1"||o.t==="Q2"&&(o.p==="P"||(ed.liste.QM||[]).indexOf(n)>=0)?"P2":"GI",v:false}}
  if(o&&o.t==="GI"){var x=classifica(W,"C4").filter(function(y){return y.n===n})[0];if(x){o.pos=x.pos;o.gir=x.gir;o.fuori=W.eu.sett>=26&&x.pos>1}}
  if(o&&o.t==="FC"){var i=classifica(W,o.c).map(function(x){return x.n}).indexOf(n)+1;o.pos=i;o.fuori=W.eu.sett>=31&&i>24}
  return o;
}
return {coef:function(W,n){return coef(W.eu,n,W.eu.ed.naz[n])},usa:function(x){X=x;Naz.usa(x);x.indice=indice;Ct.usa(x)},nazionali:NF,continentali:CF,gironi:gironi,turniDi:Naz.turni,camminoNaz:Naz.cammino,entra:Naz.entra,conCoppa:conCoppa,sett:sett,NOMI:NOMI,COPPE:COPPE,TURNI:TURNI,calendario:calendario,SETT:SETT,FASE:FASE,NAZ:NAZ,campo:function(c){return (NF[c]||CF[c]||Sp.LG[c]||{campo:CAMPO}).campo},config:function(o){if(o.MU)MU=o.MU;if(o.CAMPO)CAMPO=o.CAMPO},
  nuovo:nuovo,aggiorna:aggiorna,quantiPosti:quantiPosti,zone:zone,simulate:function(){return Object.keys(SIM)},accesso:accesso,partite:partite,risultato:risultato,stessoTurno:stessoTurno,arrivo:function(W,n){return cammino(W,n)},prossima:prossima,gioca:gioca,classifica:classifica,punti:punti,ranking:ranking,fine:fine,poi:poi,controlla:controlla,cammino:cammino,indice:indice,giocaSpareggi:giocaSpareggi,giocaSubito:giocaSubito,occupata:occupata,attesi:attesi,trovaB:trovaB};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe_dati.js"):CoppeDati,typeof module!=="undefined"?require("./nazionali.js"):Nazionali,typeof module!=="undefined"?require("./spareggi.js"):Spareggi,typeof module!=="undefined"?require("./continenti.js"):Continenti);
if(typeof module!=="undefined")module.exports=Coppe;
