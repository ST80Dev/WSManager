/* Coppe continentali fuori dall'Europa: Libertadores, Sudamericana, le due asiatiche e quella nordamericana. Gironi da 4 (andata e ritorno), poi eliminazione diretta in due gare e finale unica in campo neutro.
   Partecipano le leghe del gioco e club di altri paesi, con le forze di ClubElo (21 dicembre 2026; "stimati" = assenti da ClubElo). Posti fissi per paese, formula uguale per tutte: semplificazioni volute (docs/PROGETTO.md).
   I club degli altri paesi stanno in W.eu.est insieme a quelli europei. Stato in W.ct = {ed:{coppa:{sq:[squadre girone per girone], turni:[{t,g:[{h,a,r1,r2,s,d,v}]}]}}, albo:[{anno,c:{coppa:[vince,perde,risultato]}}]}.
   Le gare hanno la forma di quelle nazionali e si giocano in coppe.js. Settimane: quelle europee, che i paesi interessati non usano; le coppe nazionali di Brasile, Argentina, Stati Uniti e Arabia Saudita ne hanno altre. */
var Continenti=(function(E,Naz){
"use strict";
var X=null; /* funzioni di World */
var S1={G1:[11],G2:[14],G3:[17],G4:[20],G5:[23],G6:[26],OT:[33,34],QF:[36,37],SF:[39,40],FI:[44]};
/* posti = squadre per paese, dalle leghe del gioco (nell'ordine d'arrivo) e dagli altri paesi (le più forti, con un po' di sorte). dopo = coppa che ha la precedenza sulle stesse federazioni.
   meta = paesi della prima metà del tabellone (ovest dell'Asia): le due metà si incontrano dai quarti. terze = coppa da cui arrivano le terze dei gironi. dir = subito ai rigori, tranne in finale */
var F={
  LIB:{nome:"Copa Libertadores",gir:8,t:S1,posti:{BRA:7,ARG:6,URU:3,COL:3,ECU:3,PAR:3,CHI:2,PER:2,BOL:2,VEN:1},dir:["OT","QF","SF"],mu:1.25,campo:1.42},
  SUD:{nome:"Copa Sudamericana",gir:8,dopo:"LIB",terze:"LIB",t:{G1:[11],G2:[14],G3:[17],G4:[20],G5:[23],G6:[26],SP:[29,31],OT:[33,34],QF:[36,37],SF:[39,40],FI:[44]},posti:{BRA:6,ARG:6,URU:3,COL:3,CHI:3,PAR:3,ECU:2,PER:2,BOL:2,VEN:2},dir:["SP","OT","QF","SF"],mu:1.2,campo:1.42},
  ACL:{nome:"Champions League asiatica",gir:8,t:S1,meta:["KSA","QAT","IRN","UAE","UZB"],posti:{KSA:5,QAT:3,IRN:3,UAE:3,UZB:2,JPN:4,KOR:4,AUS:3,CHN:3,MAS:2},mu:1.4,campo:1.25},
  AC2:{nome:"Champions League Two asiatica",gir:8,dopo:"ACL",t:S1,meta:["KSA","QAT","IRN","UAE","UZB"],posti:{KSA:2,QAT:4,UAE:4,IRN:3,UZB:3,JPN:4,KOR:4,AUS:4,CHN:3,MAS:1},mu:1.4,campo:1.25},
  CNC:{nome:"Champions Cup nordamericana",gir:4,t:{G1:[11],G2:[14],G3:[17],G4:[20],G5:[23],G6:[26],QF:[36,37],SF:[39,40],FI:[44]},posti:{USA:8,MEX:8},mu:1.4,campo:1.35}};
var COPPE=Object.keys(F);
var NOSTRI={BRA:"Brasile",ARG:"Argentina",KSA:"Arabia Saudita",USA:"Stati Uniti"};
var NAZ={URU:"Uruguay",COL:"Colombia",CHI:"Cile",ECU:"Ecuador",PAR:"Paraguay",PER:"Perù",BOL:"Bolivia",VEN:"Venezuela",MEX:"Messico",JPN:"Giappone",KOR:"Corea del Sud",AUS:"Australia",CHN:"Cina",QAT:"Qatar",IRN:"Iran",UAE:"Emirati Arabi",UZB:"Uzbekistan",MAS:"Malesia"};
/* nome, Elo. Stimati: gli ultimi due di Iran ed Emirati, gli ultimi quattro dell'Uzbekistan, gli ultimi due della Malesia */
var EST={
  URU:[["Peñarol",1698],["Nacional Montevideo",1642],["Montevideo City Torque",1597],["Liverpool Montevideo",1591],["Racing Montevideo",1579],["Deportivo Maldonado",1563],["Albion Montevideo",1535],["Defensor Sporting",1531]],
  COL:[["Atlético Nacional",1720],["Independiente Medellín",1670],["América de Cali",1665],["Millonarios",1662],["Santa Fe",1660],["Atlético Bucaramanga",1655],["Deportes Tolima",1636],["Junior",1623]],
  CHI:[["Colo-Colo",1697],["Universidad de Chile",1692],["Universidad Católica",1650],["Coquimbo Unido",1639],["Audax Italiano",1574],["O'Higgins",1570],["Ñublense",1567]],
  ECU:[["Independiente del Valle",1773],["LDU Quito",1708],["Universidad Católica Quito",1671],["Macará",1663],["Barcelona SC",1647],["Aucas",1636],["Libertad Loja",1610]],
  PAR:[["Olimpia",1692],["Cerro Porteño",1644],["Nacional Asunción",1632],["Club Guaraní",1615],["Club Libertad",1606],["Sportivo Trinidense",1596],["Recoleta",1540],["2 de Mayo",1535]],
  PER:[["Alianza Lima",1635],["Universitario",1610],["Sporting Cristal",1563],["Melgar",1557],["Cienciano",1514],["Cusco FC",1512]],
  BOL:[["Bolívar",1687],["Always Ready",1644],["The Strongest",1589],["Real Potosí",1534],["Nacional Potosí",1501],["Aurora",1476]],
  VEN:[["Deportivo Táchira",1570],["Carabobo",1557],["Metropolitanos",1487],["Deportivo La Guaira",1483],["Universidad Central",1464]],
  MEX:[["Cruz Azul",1732],["Toluca",1703],["Club América",1691],["Chivas Guadalajara",1677],["Monterrey",1661],["Pachuca",1660],["Tigres UANL",1655],["Pumas UNAM",1619],["Tijuana",1611],["Club León",1574],["Atlas",1573],["Atlético San Luis",1550],["Querétaro",1543],["Necaxa",1530],["Santos Laguna",1518],["Juárez",1513],["Puebla",1490],["Atlante",1480]],
  JPN:[["Sanfrecce Hiroshima",1698],["Kashima Antlers",1697],["Machida Zelvia",1693],["Vissel Kobe",1679],["FC Tokyo",1668],["Kashiwa Reysol",1645],["Yokohama F. Marinos",1625],["Kawasaki Frontale",1615],["Gamba Osaka",1586],["Urawa Red Diamonds",1579]],
  KOR:[["FC Seoul",1602],["Jeonbuk Hyundai Motors",1601],["Daejeon Hana Citizen",1580],["Gangwon",1559],["Gimcheon Sangmu",1538],["Ulsan HD",1537],["Incheon United",1536],["Jeju SK",1520],["Pohang Steelers",1491]],
  AUS:[["Auckland FC",1508],["Melbourne City",1491],["Sydney FC",1472],["Melbourne Victory",1469],["Wellington Phoenix",1423],["Western Sydney Wanderers",1412],["Macarthur",1406],["Newcastle Jets",1401],["Adelaide United",1390]],
  CHN:[["Shanghai Port",1562],["Beijing Guoan",1554],["Shanghai Shenhua",1527],["Chengdu Rongcheng",1523],["Shandong Taishan",1506],["Dalian Yingbo",1452],["Zhejiang",1439]],
  QAT:[["Al-Sadd",1522],["Al-Rayyan",1487],["Al-Duhail",1471],["Al-Shamal",1388],["Lusail City",1366],["Al-Arabi Doha",1350],["Al-Gharafa",1345],["Al-Wakrah",1341]],
  IRN:[["Esteghlal",1547],["Persepolis",1540],["Tractor",1488],["Sepahan",1462],["Foolad",1410],["Gol Gohar",1400]],
  UAE:[["Al-Ain FC",1560],["Shabab Al-Ahli",1552],["Al-Wasl",1510],["Al-Wahda Abu Dhabi",1483],["Sharjah",1421],["Al-Jazira",1440],["Al-Nasr Dubai",1420]],
  UZB:[["Pakhtakor",1419],["Nasaf",1398],["Neftchi Fergana",1390],["Navbahor",1390],["AGMK",1370],["Bunyodkor",1350]],
  MAS:[["Johor Darul Ta'zim",1592],["Selangor",1400],["Kuching City",1370]]};
/* prima edizione: classifiche vere dell'ultima stagione completa (Brasile, Argentina e Stati Uniti 2026; per l'Arabia Saudita la classifica del 21 dicembre 2026) */
var VERI={
  BRA:["Flamengo","Palmeiras","Cruzeiro","Fluminense","Bahia","Athletico Paranaense","Santos","Red Bull Bragantino","Vasco da Gama","Atlético Mineiro","São Paulo","Corinthians","Coritiba"]};
var PARI=[[[0,3],[1,2]],[[2,0],[3,1]],[[0,1],[2,3]]]; /* tre giornate del girone, poi a campi invertiti */

function mesc(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function turni(c){return Object.keys(F[c].t)}
function girone(t){return /^G\d$/.test(t)}
function ultima(c,t){var w=F[c].t[t];return w[w.length-1]}
function trovaB(W,c,t){return W.ct.ed[c].turni.filter(function(b){return b.t===t})[0]}
function nomi(l){return l.map(function(t){return t.n})}
/* le più forti di un elenco, con un po' di sorte */
function forti(l,r){return nomi(l.map(function(t){return {n:t.n,z:E.forza(t)+5*(r()+r()-1)}}).sort(function(a,b){return b.z-a.z||(a.n<b.n?-1:1)}))}

/* ---- partecipanti ---- */
/* squadre del paese c in ordine di merito: detentrici, campione, coppa nazionale, classifica. LEGHE manca a storia appena cominciata */
function ordine(W,LEGHE,c){
  var r=X.gen(W,"ct","ordine",c),p=NOSTRI[c],e=W.ct&&W.ct.albo[W.ct.albo.length-1],o=[];
  if(e&&e.anno===W.anno&&LEGHE)COPPE.forEach(function(k){if(e.c[k])o.push(e.c[k][0])}); /* chi vince si qualifica, nei posti del suo paese */
  function pulisci(a,T){return a.filter(function(n,i){return a.indexOf(n)===i&&T.indexOf(n)>=0})}
  if(!p)return pulisci(o.concat(forti(W.eu.est[c],r)),nomi(W.eu.est[c]));
  var id=X.PIRAMIDI[p].serie[0],T=nomi(W.leghe[id].teams);
  if(!LEGHE)return W.anno||!VERI[c]?W.anno?forti(W.leghe[id].teams,r):T.slice():pulisci(VERI[c].concat(T),T);
  var f=Naz.finale(W,c),l=W.fine&&W.fine.leghe[id];
  if(l&&l.camp)o.push(l.camp);
  var C=X.classifica(W,LEGHE,id).map(function(y){return W.leghe[id].teams[y.i].n});o.push(C[0]);if(f)o.push(f[0]);
  return pulisci(o.concat(C),T);
}
function qualificate(W,LEGHE){
  var O={},P={};
  COPPE.forEach(function(k){P[k]={};for(var c in F[k].posti){O[c]=O[c]||ordine(W,LEGHE,c);var da=F[k].dopo?F[F[k].dopo].posti[c]||0:0;P[k][c]=O[c].slice(da,da+F[k].posti[c])}});
  return P;
}
/* gironi: quattro fasce per forza; mai due dello stesso paese nel girone, se si può. Con meta ogni metà ha i suoi gironi */
function sorteggia(W,k,P){
  var I=X.indice(W),z={},r=X.gen(W,"ct","gironi",k),f=F[k],sq=[],c;
  for(c in P)P[c].forEach(function(n){z[n]=c});
  function gruppo(l,g){
    var o=l.sort(function(a,b){return E.forza(I[b].t)-E.forza(I[a].t)||(a<b?-1:1)}),best=null,min=1e9;
    for(var giro=0;giro<400&&min;giro++){var G=[],d=0,i;for(i=0;i<g;i++)G.push([]);
      for(i=0;i<4;i++)mesc(o.slice(i*g,i*g+g),r).forEach(function(n){ /* ognuna nel primo girone libero senza connazionali */
        var q=G.filter(function(x){return x.length===i}),b=q.filter(function(x){return x.every(function(y){return z[y]!==z[n]})})[0];if(!b){d++;b=q[0]}b.push(n)});
      if(d<min){min=d;best=G}}
    best.forEach(function(x){sq=sq.concat(mesc(x,r))});
  }
  var tutte=Object.keys(z);
  if(f.meta){var a=tutte.filter(function(n){return f.meta.indexOf(z[n])>=0});gruppo(a,4);gruppo(tutte.filter(function(n){return a.indexOf(n)<0}),4)}else gruppo(tutte,f.gir);
  var T=[];for(var g=0;g<6;g++){var b=[];for(var i=0;i<f.gir;i++)PARI[g%3].forEach(function(m){var h=sq[4*i+m[0]],a=sq[4*i+m[1]];b.push(g<3?{h:h,a:a}:{h:a,a:h})});T.push({t:"G"+(g+1),g:b})}
  W.ct.ed[k]={sq:sq,turni:T};
}
function avvia(W,Q){W.ct.ed={};COPPE.forEach(function(k){sorteggia(W,k,Q[k])})}
/* come Nazionali.nuovo: se mancano le apre e ne restituisce i codici */
function nuovo(W){if(!W.ct)W.ct={ed:{},albo:[]};if(Object.keys(W.ct.ed).length)return[];avvia(W,qualificate(W));return COPPE.slice()}
function poi(W,Q){if(!W.ct)W.ct={ed:{},albo:[]};avvia(W,Q)}

/* ---- gironi ---- */
/* classifiche dei gironi: [[{n,pg,v,x,p,gf,gs,pt}] per girone] : punti, differenza reti, gol, vittorie */
function gironi(W,k){
  var ed=W.ct&&W.ct.ed[k],o=[],D={};if(!ed)return o;
  ed.sq.forEach(function(n,i){var x=D[n]={n:n,pg:0,v:0,x:0,p:0,gf:0,gs:0,pt:0};(o[i>>2]=o[i>>2]||[]).push(x)});
  ed.turni.forEach(function(b){if(girone(b.t))b.g.forEach(function(m){if(!m.r1)return;[[m.h,0],[m.a,1]].forEach(function(y){var t=D[y[0]],f=m.r1[y[1]],s=m.r1[1-y[1]];t.pg++;t.gf+=f;t.gs+=s;if(f>s){t.v++;t.pt+=3}else if(f===s){t.x++;t.pt++}else t.p++})})});
  o.forEach(function(g){g.sort(function(a,b){return b.pt-a.pt||(b.gf-b.gs)-(a.gf-a.gs)||b.gf-a.gf||b.v-a.v||(a.n<b.n?-1:1)})});
  return o;
}
function posto(W,k,p){return gironi(W,k).map(function(g){return g[p].n})}

/* ---- turni ---- */
/* a = in casa al ritorno (meglio piazzate), b = le altre: accoppiate a caso, evitando se si può due squadre dello stesso girone */
function urne(W,k,t,a,b){
  var r=X.gen(W,"ct","sorteggio",k,t),sq=W.ct.ed[k].sq,best=b,min=1e9;
  function g(n){var i=sq.indexOf(n);return i<0?-1:i>>2}
  for(var q=0;q<60&&min;q++){var c=mesc(b,r),d=a.filter(function(n,i){return g(n)===g(c[i])}).length;if(d<min){min=d;best=c}}
  return a.map(function(n,i){return {h:best[i],a:n}});
}
function crea(W,k,t){
  var f=F[k],l=turni(k),pr=l[l.indexOf(t)-1],v=girone(pr)?null:trovaB(W,k,pr).g.map(function(m){return m.v}),g,A,B,r=X.gen(W,"ct","coppie",k,t);
  if(t==="SP")g=urne(W,k,t,posto(W,k,1),posto(W,f.terze,2));
  else if(!v||pr==="SP"){A=posto(W,k,0);B=v||posto(W,k,1);g=f.meta?urne(W,k,t+1,A.slice(0,4),B.slice(0,4)).concat(urne(W,k,t+2,A.slice(4),B.slice(4))):urne(W,k,t,A,B)}
  else{v=mesc(v,r);g=[];for(var i=0;i<v.length;i+=2)g.push({h:v[i],a:v[i+1]})}
  W.ct.ed[k].turni.push({t:t,g:g});
}
function partite(W,s,n){
  var o=[];if(!W.ct)return o;
  COPPE.forEach(function(k){var ed=W.ct.ed[k],f=F[k];if(ed)ed.turni.forEach(function(b){var w=f.t[b.t],l=w.indexOf(s);if(l<0)return;
    b.g.forEach(function(m,i){if(n&&m.h!==n&&m.a!==n)return;var x={c:k,t:b.t,p:"",k:i,h:l?m.a:m.h,a:l?m.h:m.a,leg:w.length===1?0:l+1,neutro:b.t==="FI",and:l&&m.r1?[m.r1[1],m.r1[0]]:null};
      if(x.leg!==1&&f.dir&&f.dir.indexOf(b.t)>=0)x.dir=true;o.push(x)})})});
  return o;
}
/* finito un turno si prepara il successivo; dopo la finale si scrive l'albo */
function dopo(W,s,scrivi){
  if(!W.ct)return;
  COPPE.forEach(function(k){var ed=W.ct.ed[k],l=turni(k),b=ed&&ed.turni[ed.turni.length-1];if(!b||ultima(k,b.t)!==s)return;
    if(b.t!=="FI")return crea(W,k,l[l.indexOf(b.t)+1]);
    var a=W.ct.albo[W.ct.albo.length-1];if(!a||a.anno!==W.anno){a={anno:W.anno,c:{}};W.ct.albo.push(a)}a.c[k]=scrivi(b.g[0])});
}
/* ultimo turno raggiunto da n: {c,t,v,fuori}; ai gironi t = "GI" e pos = posizione. Chi scende dalla Libertadores continua nella Sudamericana */
function cammino(W,n){
  var o=null;if(!W.ct)return o;
  COPPE.forEach(function(k){var ed=W.ct.ed[k];if(!ed)return;var i=ed.sq.indexOf(n),fatti=ed.turni.length>6;
    if(i>=0){var p=nomi(gironi(W,k)[i>>2]).indexOf(n)+1;o={c:k,t:"GI",v:false,pos:p,gir:i>>2,fuori:fatti&&p>2}}
    ed.turni.forEach(function(b){if(!girone(b.t))b.g.forEach(function(m){if(m.h===n||m.a===n)o={c:k,t:b.t,v:m.v===n,fuori:!!m.v&&m.v!==n}})})});
  return o;
}

/* ---- controllo dei dati letti da file: I = elenco delle squadre ---- */
function controlla(W,I){
  var N=W.ct;if(N===undefined)return null;
  function int(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x===Math.floor(x)}function ris(x){return Array.isArray(x)&&x.length===2&&x.every(int)}function sua(n){return typeof n==="string"&&Object.prototype.hasOwnProperty.call(I,n)}
  var s=W.eu.sett,ok=Array.isArray(N.albo)&&N.albo.every(function(a){return int(a.anno)&&Object.keys(a.c).every(function(c){return !!F[c]&&a.c[c].length===3&&a.c[c].every(function(x){return typeof x==="string"&&x.length<80})})});
  ok=ok&&Object.keys(N.ed).every(function(k){if(!Object.prototype.hasOwnProperty.call(F,k))return false;var ed=N.ed[k],l=turni(k);
    if(ed.sq.length!==4*F[k].gir||!ed.sq.every(sua)||ed.turni.length!==l.filter(function(t,i){return i<6||ultima(k,l[i-1])<=s}).length)return false;
    return ed.turni.every(function(b,i){var w=F[k].t[b.t],u=w&&w[w.length-1];return b.t===l[i]&&b.g.length>0&&b.g.every(function(m){
      return sua(m.h)&&sua(m.a)&&m.h!==m.a&&(s<w[0]?!m.r1:ris(m.r1))&&(w.length<2||(s<w[1]?!m.r2:ris(m.r2)))&&(girone(b.t)||s<u?!m.v:m.v===m.h||m.v===m.a)&&(!m.s||ris(m.s))&&(!m.d||ris(m.d))})})});
  return ok?null:"coppe continentali non valide";
}
return {usa:function(x){X=x},F:F,COPPE:COPPE,NAZ:NAZ,EST:EST,VERI:VERI,NOSTRI:NOSTRI,turni:turni,girone:girone,qualificate:qualificate,nuovo:nuovo,poi:poi,partite:partite,trovaB:trovaB,gironi:gironi,dopo:dopo,cammino:cammino,controlla:controlla};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./nazionali.js"):Nazionali);
if(typeof module!=="undefined")module.exports=Continenti;
