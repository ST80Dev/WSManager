/* Coppe nazionali, una per paese: formato vero 2026-27 a partire dal primo turno in cui bastano le squadre del gioco, più qualche club delle serie inferiori.
   Stato in W.cn = {ed:{paese:{e:[chi entra più avanti], o:[ordine del tabellone, solo Italia], turni:[{t,g:[{h,a,r1,r2,s,d,v}]}]}}, albo:[{anno,c:{paese:[vince,perde,risultato]}}]}.
   Le gare hanno la stessa forma di quelle europee e si giocano in coppe.js, nelle settimane che le europee lasciano libere: nessuna squadra ha due coppe nella stessa settimana.
   Fonti (Wikipedia, dicembre 2026) e semplificazioni in docs/COPPE_NAZIONALI.md */
var Nazionali=(function(E){
"use strict";
var X=null; /* funzioni di World: gen, PIRAMIDI, RISERVE, classifica */
/* t = turni con le loro settimane (due = andata e ritorno); dir = turni senza supplementari, subito rigori ("*" = tutti); neutro = oltre alla finale;
   gen = tabellone semplice da 32 squadre (o quante indicate da gen); mu e campo = gol e fattore campo della prima serie (leagues.js) */
var F={
  ITA:{p:"Italia",nome:"Coppa Italia",t:{PR:[9],T1:[10],T2:[12],OT:[22],QF:[32],SF:[35,42],FI:[46]},dir:["PR","T1","T2","OT","QF"],mu:1.25,campo:1.18},
  ENG:{p:"Inghilterra",nome:"FA Cup",t:{T1:[18],T2:[22],T3:[28],T4:[32],T5:[35],QF:[38],SF:[42],FI:[46]},neutro:["SF"],mu:1.29,campo:1.20},
  ESP:{p:"Spagna",nome:"Copa del Rey",t:{T2:[22],SE:[24],OT:[27],QF:[30],SF:[32,35],FI:[41]},mu:1.34,campo:1.30},
  GER:{p:"Germania",nome:"DFB-Pokal",t:{T1:[9],T2:[16],OT:[22],QF:[32],SF:[42],FI:[47]},mu:1.53,campo:1.27},
  FRA:{p:"Francia",nome:"Coupe de France",t:{TR:[25],SE:[28],OT:[32],QF:[35],SF:[42],FI:[46]},dir:"*",mu:1.33,campo:1.20},
  POR:{p:"Portogallo",nome:"Taça de Portugal",t:{T3:[16],T4:[21],OT:[24],QF:[30],SF:[35,42],FI:[47]},mu:1.24,campo:1.21},
  NED:{p:"Olanda",nome:"KNVB Beker",t:{T1:[18],T2:[22],OT:[28],QF:[32],SF:[35],FI:[42]},mu:1.49,campo:1.23},
  TUR:{p:"Turchia",nome:"Türkiye Kupası",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.30,campo:1.26},
  BEL:{p:"Belgio",nome:"Coppa del Belgio",gen:1,t:{SE:[16],OT:[22],QF:[30],SF:[35,38],FI:[46]},mu:1.27,campo:1.23},
  POL:{p:"Polonia",nome:"Puchar Polski",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.35,campo:1.29},
  NOR:{p:"Norvegia",nome:"Coppa di Norvegia",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.47,campo:1.31},
  KSA:{p:"Arabia Saudita",nome:"King's Cup",gen:1,t:{SE:[13],OT:[19],QF:[28],SF:[38],FI:[46]},mu:1.35,campo:1.15},
  CZE:{p:"Rep. Ceca",nome:"MOL Cup",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.37,campo:1.28},
  GRE:{p:"Grecia",nome:"Coppa di Grecia",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.22,campo:1.21},
  AUT:{p:"Austria",nome:"ÖFB-Cup",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.37,campo:1.16},
  SCO:{p:"Scozia",nome:"Scottish Cup",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.36,campo:1.32},
  DEN:{p:"Danimarca",nome:"Coppa di Danimarca",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.4,campo:1.14},
  CRO:{p:"Croazia",nome:"Coppa di Croazia",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.27,campo:1.25},
  SRB:{p:"Serbia",nome:"Coppa di Serbia",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.28,campo:1.2},
  SUI:{p:"Svizzera",nome:"Coppa Svizzera",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.47,campo:1.24},
  SWE:{p:"Svezia",nome:"Coppa di Svezia",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.37,campo:1.23},
  EST:{p:"Estonia",nome:"Coppa d'Estonia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.5,campo:1.15},
  LTU:{p:"Lituania",nome:"Coppa di Lituania",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.3,campo:1.15},
  LVA:{p:"Lettonia",nome:"Coppa di Lettonia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.4,campo:1.15},
  WAL:{p:"Galles",nome:"Coppa del Galles",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.46,campo:1.16},
  MLT:{p:"Malta",nome:"FA Trophy",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.26,campo:1.0},
  NIR:{p:"Irlanda del Nord",nome:"Irish Cup",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.36,campo:1.25},
  FRO:{p:"Fær Øer",nome:"Coppa delle Fær Øer",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.5,campo:1.11},
  MNE:{p:"Montenegro",nome:"Coppa di Montenegro",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.12,campo:1.2},
  LUX:{p:"Lussemburgo",nome:"Coppa di Lussemburgo",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.46,campo:1.14},
  MDA:{p:"Moldavia",nome:"Coppa di Moldavia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.36,campo:1.21},
  KOS:{p:"Kosovo",nome:"Coppa del Kosovo",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.26,campo:1.3},
  MKD:{p:"Macedonia del Nord",nome:"Coppa di Macedonia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.36,campo:1.25},
  IRL:{p:"Irlanda",nome:"FAI Cup",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.21,campo:1.35},
  ALB:{p:"Albania",nome:"Coppa d'Albania",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.12,campo:1.15},
  BIH:{p:"Bosnia ed Erzegovina",nome:"Coppa di Bosnia ed Erzegovina",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.12,campo:1.33},
  ISL:{p:"Islanda",nome:"Coppa d'Islanda",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.75,campo:1.3},
  FIN:{p:"Finlandia",nome:"Coppa di Finlandia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.44,campo:1.13},
  SVN:{p:"Slovenia",nome:"Coppa di Slovenia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.41,campo:1.19},
  SVK:{p:"Slovacchia",nome:"Coppa di Slovacchia",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.42,campo:1.13},
  BUL:{p:"Bulgaria",nome:"Coppa di Bulgaria",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.16,campo:1.24},
  ROU:{p:"Romania",nome:"Coppa di Romania",gen:1,t:{SE:[16],OT:[22],QF:[32],SF:[42],FI:[46]},mu:1.25,campo:1.4},
  HUN:{p:"Ungheria",nome:"Coppa d'Ungheria",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.46,campo:1.1},
  CYP:{p:"Cipro",nome:"Coppa di Cipro",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.31,campo:1.22},
  UKR:{p:"Ucraina",nome:"Coppa di Ucraina",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.21,campo:1.11},
  JPN:{p:"Giappone",nome:"Coppa dell'Imperatore",gen:1,t:{SE:[13],OT:[19],QF:[28],SF:[38],FI:[46]},mu:1.24,campo:1.24},
  AUS:{p:"Australia",nome:"Australia Cup",gen:1,t:{SE:[13],OT:[19],QF:[28],SF:[38],FI:[46]},mu:1.38,campo:1.18},
  SGP:{p:"Singapore",nome:"Singapore Cup",gen:16,t:{OT:[13],QF:[19],SF:[28,38],FI:[46]},mu:1.75,campo:1.02},
  BOL:{p:"Bolivia",nome:"Copa Bolivia",gen:16,t:{OT:[13],QF:[19],SF:[28,38],FI:[46]},mu:1.63,campo:1.5},
  CHI:{p:"Cile",nome:"Copa Chile",gen:16,t:{OT:[13],QF:[19],SF:[28,38],FI:[46]},mu:1.33,campo:1.38},
  URU:{p:"Uruguay",nome:"Copa AUF Uruguay",gen:16,t:{OT:[13],QF:[19],SF:[28,38],FI:[46]},mu:1.14,campo:1.21},
  PAR:{p:"Paraguay",nome:"Copa Paraguay",gen:16,t:{OT:[13],QF:[19],SF:[28,38],FI:[46]},mu:1.18,campo:1.15},
  AND:{p:"Andorra",nome:"Copa Constitució",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.3,campo:1.05},
  GIB:{p:"Gibilterra",nome:"Rock Cup",gen:16,t:{OT:[16],QF:[22],SF:[32,35],FI:[46]},mu:1.7,campo:1.02},
  ARG:{p:"Argentina",nome:"Copa Argentina",gen:1,t:{SE:[13],OT:[19],QF:[28],SF:[38],FI:[46]},mu:1.06,campo:1.31},
  USA:{p:"Stati Uniti",nome:"US Open Cup",gen:1,t:{SE:[13],OT:[19],QF:[28],SF:[38],FI:[46]},mu:1.45,campo:1.36},
  BRA:{p:"Brasile",nome:"Copa do Brasil",t:{T4:[9],T5:[13,16],OT:[28,30],QF:[32,35],SF:[45,46],FI:[49]},dir:"*",mu:1.24,campo:1.45},
  SMR:{p:"San Marino",nome:"Coppa Titano",t:{T1:[10,18],QF:[21,24],SF:[35,38],FI:[46]},mu:1.05,campo:1.05}};
var TURNI={PR:"Turno preliminare",T1:"Primo turno",T2:"Secondo turno",T3:"Terzo turno",T4:"Quarto turno",T5:"Quinto turno",TR:"Trentaduesimi",SE:"Sedicesimi"};
/* 2026-27: chi entra più avanti nella realtà. Italia: teste di serie 1-8; Spagna: Supercoppa; Portogallo e Olanda: chi gioca in Europa; San Marino: la detentrice */
var VERI={ITA:["Inter","Napoli","Roma","Como","Milan","Juventus","Atalanta","Bologna"],ESP:["Barcelona","Real Madrid","Atlético Madrid","Real Sociedad"],
  POR:["Porto","Sporting CP","Benfica","Braga","Torreense"],NED:["Ajax","AZ","Feyenoord","NEC","PSV Eindhoven","Twente"],SMR:["La Fiorita"]};
/* club delle serie inferiori per completare il tabellone dove quelli già nel gioco non bastano */
var MINORI={
  ENG:["Altrincham","Eastleigh","Solihull Moors","Woking","Gateshead","Boreham Wood","Wealdstone","Braintree Town","Tamworth","Brackley Town","Hampton & Richmond","Maidstone United","Dorking Wanderers","Chelmsford City","Curzon Ashton","Weston-super-Mare","Slough Town","Hemel Hempstead Town","Spennymoor Town","Ebbsfleet United","AFC Fylde","Buxton","Chester","Marine"],
  FRA:["Le Puy","Cannes","Fleury 91","Versailles 78","Les Herbiers","Bourges","Bergerac","Granville","Saint-Malo","Avranches","Aubagne","Fréjus Saint-Raphaël","Épinal","Andrézieux"],
  POR:["Lusitano de Évora","Caldas","Amora","Sanjoanense","Leça","Vianense","1º de Dezembro","Louletano","Pevidém","São João de Ver","Paredes","Sintrense","Salgueiros","Lusitânia dos Açores"],
  NED:["Quick Boys","Katwijk","Rijnsburgse Boys","Spakenburg","Koninklijke HFC","AFC Amsterdam","De Treffers","GVVV","HHC Hardenberg","ACV Assen","Excelsior Maassluis","Barendrecht","Noordwijk","Kozakken Boys","IJsselmeervogels","Hoek","RKAV Volendam","Gemert","Sparta Nijkerk","Harkemase Boys","Genemuiden","Kloetinge","Excelsior '31","ROHDA Raalte","VVSB","EVV Echt","Eemdijk","TEC Tiel","Staphorst","ADO '20"],
  TUR:["Bandırmaspor","Boluspor"],BEL:["Patro Eisden","RFC Liège","Francs Borains","Lokeren-Temse","Knokke","Virton","Olympic Charleroi","Houtvenne","Ninove","Tienen","Hoogstraten"],KSA:["Al-Jabalain","Jeddah"],
  CZE:["Táborsko","Vlašim","Chrudim","Prostějov","Varnsdorf","Líšeň","Třinec","Vyškov"],GRE:["Niki Volos","Chania","Ilioupoli","Makedonikos"],AUT:["Austria Salzburg","Leoben","Horn","Lafnitz","Amstetten","Floridsdorfer AC","First Vienna","Liefering","Dornbirn","Stripfing","Bregenz","Voitsberg","Wiener Sport-Club"],
  SCO:["Arbroath","Ayr United","Raith Rovers","Queen's Park","Airdrieonians","Greenock Morton","Queen of the South","Cove Rangers","Montrose","Alloa Athletic","Stirling Albion","Peterhead","Kelty Hearts","Forfar Athletic","Elgin City","East Fife"],
  DEN:["Hillerød","Kolding","Roskilde","Middelfart","Aarhus Fremad","Næstved","B.93","Fremad Amager","Brabrand","Thisted","Skive","Nykøbing"],CRO:["Dugopolje","Jarun","Sesvete","Solin","Orijent","Bijelo Brdo","Croatia Zmijavci","Dubrava","Marsonia","Opatija","Radnik Križevci","Mosor","Grobničan","Zrinski Jurjevac","Zagorec Krapina","Segesta"],SRB:["Grafičar","Loznica","Dubočica"],
  SUI:["Wil","Stade Nyonnais","Étoile Carouge","Rapperswil-Jona","Kriens","Biel-Bienne","Chiasso","Baden","Cham","Brühl","Breitenrain","Bulle","Delémont","Wohlen","Le Mont"],SWE:["Sandvikens IF","Utsikten","Oddevold","Umeå FC","Nordic United"],
  WAL:[],
  FRO:["Hoyvík","Fram Tórshavn","Royn Hvalba"],
  LUX:["Junglinster","Mertert-Wasserbillig","Alisontia Steinsel","Mühlenbach","Berdenia Berbourg"],
  IRL:["Kerry FC","Treaty United"],
  SGP:["Tiong Bahru","Singapore Khalsa","Yishun Sentek Mariners","Police SA","Eunos Crescent","Jungfrau Punggol","Katong","Project Vaults Oxley"],
  NIR:["Bourneview Mill","Coagh United","Oxford Sunnyside","Crumlin Star"],
  LVA:["Alberts","Mārupe","Rēzekne","Smiltene"],EST:["Elva","Viimsi","Tabasalu","Welco","Pärnu JK"],AND:["Sporting Club d'Escaldes"],GIB:[],
  ARG:["Almirante Brown","Ferro Carril Oeste","All Boys","Deportivo Morón"],USA:["Louisville City","Sacramento Republic","Charleston Battery","Tampa Bay Rowdies","Pittsburgh Riverhounds","Phoenix Rising"]};
var ESCLUSE={"San Marino Academy U22":1}; /* non ammessa alla coppa vera */

function mesc(a,r){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function uniche(a){return a.filter(function(x,i){return x&&a.indexOf(x)===i})}
function senza(a,b){return a.filter(function(x){return b.indexOf(x)<0})}
function turni(c){return Object.keys(F[c].t)}
function dopoDi(c,t){var l=turni(c);return l[l.indexOf(t)+1]}
function ultima(c,t){var w=F[c].t[t];return w[w.length-1]}

/* ---- squadre ---- */
/* aggiunge all'elenco o le squadre di tutti i paesi: {t, c, rif, liv: serie, 1 = la prima}.
   I club fuori dalle serie valgono al massimo poco meno della media dell'ultima serie: le loro forze vengono dal passato (Bordeaux, Zaragoza) */
function indice(W,o){
  for(var c in F){var p=F[c].p,s=X.PIRAMIDI[p].serie,som=0,T=null,oa=0,od=0;
    s.forEach(function(id,i){T=W.leghe[id].teams;T.forEach(function(t){o[t.n]={t:t,c:c,rif:W.rif[p],liv:X.livello(id)}})});
    T.forEach(function(t){som+=E.forza(t)});var m=som/T.length;
    W.fuori[p].forEach(function(t){oa=t.oa||0;od=t.od||0;if(o[t.n]&&o[t.n].c===c)return;var d=m-5-E.forza(t);if(d<0){var x={};for(var k in t)x[k]=t[k];t=E.sposta(x,d)}o[t.n]={t:t,c:c,rif:W.rif[p],liv:s.length+1}});
    (MINORI[c]||[]).forEach(function(n){o[n]={t:{n:n,tag:"",attAbs:m-10,difAbs:m-10,qualAbs:m-10,qr:0,blas:m-10,fa:0,fd:0,oa:oa,od:od},c:c,rif:W.rif[p],liv:s.length+2}})}
  return o;
}
function serie(W,c,i){return W.leghe[X.PIRAMIDI[F[c].p].serie[i]].teams.map(function(t){return t.n}).filter(function(n){return !X.RISERVE[n]&&!ESCLUSE[n]})}
/* le squadre del gioco ammesse (niente squadre B), dalla prima serie all'ultima */
function tutte(W,c){return X.PIRAMIDI[F[c].p].serie.reduce(function(a,id,i){return a.concat(serie(W,c,i))},[])}
function forti(W,c){return W.leghe[X.PIRAMIDI[F[c].p].serie[0]].teams.slice().sort(function(a,b){return E.forza(b)-E.forza(a)}).map(function(t){return t.n})}
/* k club delle serie inferiori: i più forti con un po' di sorte, poi i minori */
function esterne(W,c,k,no,r){
  if(k<=0)return[];
  var a=W.fuori[F[c].p].filter(function(t){return !X.RISERVE[t.n]&&no.indexOf(t.n)<0}).map(function(t){return {n:t.n,z:E.forza(t)+16*(r()-.5)}}).sort(function(x,y){return y.z-x.z}).map(function(x){return x.n});
  return a.concat(mesc(senza(MINORI[c]||[],no.concat(a)),r)).slice(0,k);
}

/* Italia: le k squadre di Serie C, tra le più forti con un po' di sorte */
function daC(W,c,k,r){
  var T=W.leghe[X.PIRAMIDI[F[c].p].serie[2]].teams;
  return T.map(function(t){return {n:t.n,z:E.forza(t)+16*(r()-.5)}}).sort(function(x,y){return y.z-x.z}).slice(0,k).map(function(x){return x.n});
}

/* ---- sorteggi ---- */
function vincenti(ed,t){return ed.turni.filter(function(b){return b.t===t})[0].g.map(function(m){return m.v})}
function coppie(a){var g=[];for(var i=0;i<a.length;i+=2)g.push([a[i],a[i+1]]);return g}
/* la prima sorteggiata gioca in casa, salvo che l'altra sia di almeno d serie più in basso */
function casa(I,g,d){return g.map(function(x){var y=d&&I[x[1]].liv-I[x[0]].liv>=d;return y?{h:x[1],a:x[0]}:{h:x[0],a:x[1]}})}
/* due urne: ogni squadra della prima contro una della seconda, chi avanza si affronta */
function urne(a,b,r){a=mesc(a,r);b=mesc(b,r);var n=Math.min(a.length,b.length),g=[];for(var i=0;i<n;i++)g.push([a[i],b[i]]);return g.concat(coppie(a.slice(n).concat(b.slice(n))))}
/* tabellone italiano: posto delle otto teste di serie; ognuna incontra agli ottavi chi esce da un gruppo di quattro */
var SEMI=[1,8,5,4,3,6,7,2];
function sorteggia(W,c,t){
  var ed=W.cn.ed[c],I=indice(W,{}),r=X.gen(W,"cn","sorteggio",c,t),l=turni(c),prima=l[l.indexOf(t)-1],v=prima?vincenti(ed,prima):[],e=ed.e,g,q;
  function liv(n){return I[n].liv}
  function forza(a,b){return E.forza(I[b].t)-E.forza(I[a].t)||(a<b?-1:1)}
  if(c==="ITA"){
    var B=senza(serie(W,c,1),e).sort(forza),A=senza(serie(W,c,0),e),nb=28-A.length;
    if(t==="PR"){q=B.slice(nb);g=q.concat(daC(W,c,8-q.length,r));g=mesc(g.slice(0,4),r).map(function(n,i,a){return {h:n,a:g[4+i]}})}
    else if(t==="T1"){ed.turni[0].g.forEach(function(m){B=senza(B,[m.h,m.a])}); /* le forze cambiano col mercato: chi ha giocato il preliminare non rientra tra le qualificate dirette */
      var o=mesc(A,r).concat(mesc(B.slice(0,nb),r),mesc(v,r));ed.o=e.concat(o);g=[];SEMI.forEach(function(s){var p=9-s;g.push([o[p-1],o[32-p]],[o[16-p],o[15+p]])})}
    else g=t==="OT"?v.map(function(n,i){return [e[SEMI[i]-1],n]}):coppie(v);
    if(t!=="PR")g=t==="SF"?casa(I,g.map(function(x){return mesc(x,r)})):g.map(function(x){return ed.o.indexOf(x[0])<ed.o.indexOf(x[1])?{h:x[0],a:x[1]}:{h:x[1],a:x[0]}}); /* in casa il numero di tabellone più basso */
  }else if(c==="ENG"){
    q=v;if(t==="T1"){q=serie(W,c,2).concat(serie(W,c,3));q=q.concat(esterne(W,c,80-q.length,e,r))}
    if(t==="T3")q=v.concat(serie(W,c,0),serie(W,c,1));
    g=casa(I,coppie(mesc(q,r)));
  }else if(c==="ESP"){
    q=v;if(t==="T2"){q=senza(tutte(W,c),e);q=q.concat(esterne(W,c,2*(32-e.length)-q.length,e,r))}
    if(t==="SE")q=v.concat(e);q=mesc(q,r);
    if(t==="T2"||t==="SE"||t==="OT"){ /* prima quelle di Supercoppa, poi per serie: le più in alto contro le più in basso */
      q=q.map(function(n,i){return {n:n,z:(e.indexOf(n)>=0?0:liv(n))*1e3+i}}).sort(function(a,b){return a.z-b.z}).map(function(x){return x.n});
      g=q.slice(0,q.length/2).map(function(n,i){return mesc([n,q[q.length-1-i]],r)});
    }else g=coppie(q);
    g=g.map(function(x){return t!=="SF"&&t!=="FI"&&liv(x[0])<liv(x[1])?{h:x[1],a:x[0]}:{h:x[0],a:x[1]}});
  }else if(c==="GER"){
    if(t==="T1"){var P=serie(W,c,1).sort(forza),D=serie(W,c,2);q=esterne(W,c,64-18-P.length-D.length,e,r);var n2=32-D.length-q.length; /* urna dei dilettanti: 3. Liga, coppe regionali e le ultime di 2. Bundesliga */
      g=urne(D.concat(q,P.slice(P.length-n2)),serie(W,c,0).concat(P.slice(0,P.length-n2)),r)}
    else if(t==="T2")g=urne(v.filter(function(n){return liv(n)>2}),v.filter(function(n){return liv(n)<=2}),r);
    else g=coppie(mesc(v,r));
    g=g.map(function(x){return t!=="FI"&&t!=="T1"&&liv(x[1])>2&&liv(x[0])<=2?{h:x[1],a:x[0]}:{h:x[0],a:x[1]}});
  }else if(c==="FRA"){
    q=v;if(t==="TR"){q=tutte(W,c);q=q.concat(esterne(W,c,64-q.length,e,r))}
    g=casa(I,coppie(mesc(q,r)),t==="FI"?0:2);
  }else if(c==="POR"){
    if(t==="T3"){var U=senza(serie(W,c,0),e),R=senza(tutte(W,c),e.concat(U));R=R.concat(esterne(W,c,2*(32-e.length)-U.length-R.length,e,r));g=urne(R,U,r).map(function(x){return {h:x[0],a:x[1]}})} /* quelle di prima serie sempre in trasferta */
    else g=casa(I,coppie(mesc(t==="T4"?v.concat(e):v,r)));
  }else if(c==="NED"){
    q=v;if(t==="T1"){q=senza(tutte(W,c),e);q=q.concat(esterne(W,c,2*(32-e.length)-q.length,e,r))}
    g=coppie(mesc(t==="T2"?v.concat(e):q,r)).map(function(x){return t==="T1"&&liv(x[1])>2&&liv(x[0])<=2?{h:x[1],a:x[0]}:{h:x[0],a:x[1]}}); /* primo turno: dilettanti in casa */
  }else if(c==="BRA"){
    if(t==="T4"){q=serie(W,c,1);q=q.concat(serie(W,c,2).sort(forza).slice(0,24-q.length));g=coppie(mesc(q.concat(esterne(W,c,24-q.length,e,r)),r))}
    else if(t==="T5"){q=v.concat(serie(W,c,0)).sort(forza);g=urne(q.slice(0,16),q.slice(16),r).map(function(x){return mesc(x,r)})}
    else g=t==="OT"||t==="QF"?coppie(mesc(v,r)):coppie(v);
    g=casa(I,g);
  }else if(F[c].gen){ /* tabellone semplice: 32 squadre, la prima serie e le più forti fuori; chi è di serie inferiore gioca in casa */
    q=v;if(!prima){var nt=F[c].gen>1?F[c].gen:32;q=tutte(W,c);if(q.length>nt){var q1=serie(W,c,0);q=q1.concat(senza(q,q1).map(function(n){return {n:n,z:E.forza(I[n].t)+16*(r()-.5)}}).sort(function(x,y){return y.z-x.z}).map(function(x){return x.n}).slice(0,nt-q1.length))}q=q.concat(esterne(W,c,nt-q.length,e,r))}
    g=casa(I,coppie(mesc(q,r)),t==="FI"?0:1);
  }else{ /* SMR */
    q=t==="T1"?senza(tutte(W,c),e):t==="QF"?v.concat(e):v;g=casa(I,coppie(mesc(q,r)));
  }
  ed.turni.push({t:t,g:g});
}

/* ---- inizio e passaggio di stagione ---- */
/* T = {paese: chi entra più avanti} */
function avvia(W,T){W.cn.ed={};for(var c in F)apri(W,c,T[c])}
function apri(W,c,e){W.cn.ed[c]={e:(e||[]).slice(),turni:[]};sorteggia(W,c,turni(c)[0])}
/* apre le coppe che mancano (carriera nuova, o paese entrato nel gioco a carriera già avviata) e ne restituisce i codici: i turni già passati li gioca Coppe.recupera */
function nuovo(W){
  if(!W.cn)W.cn={ed:{},albo:[]};var T={},c,I0=indice(W,{}),o=Object.keys(F).filter(function(c){var e=W.cn.ed[c];return !e||!e.turni.length||e.turni[0].t!==turni(c)[0]||e.turni.some(function(b){return b.g.some(function(m){return !I0[m.h]||I0[m.h].c!==c||!I0[m.a]||I0[m.a].c!==c})})}) /* anche quelle con un tabellone cambiato o con club che nel gioco non ci sono più: si rifanno */;if(!o.length)return o;
  for(c in VERI){
    if(!W.anno){T[c]=VERI[c];continue} /* storia già avanti negli anni: si ricava da com'è adesso */
    var z=W.eu&&W.eu.ed?Object.keys(W.eu.ed.naz).filter(function(n){return W.eu.ed.naz[n]===c}):[];
    T[c]=(c==="POR"||c==="NED")&&z.length?z.slice(0,8):forti(W,c).slice(0,VERI[c].length)}
  o.forEach(function(c){apri(W,c,T[c])});return o;
}
function finale(W,c){var ed=W.cn&&W.cn.ed[c],b=ed&&ed.turni.filter(function(b){return b.t==="FI"})[0],m=b&&b.g[0];return m&&m.v?[m.v,m.v===m.h?m.a:m.h]:null}
/* a campionati finiti, prima che le squadre cambino serie: chi entrerà più avanti l'anno dopo. naz = chi gioca in Europa */
function fine(W,LEGHE,naz){
  var T={};for(var c in VERI){var id=X.PIRAMIDI[F[c].p].serie[0],C=X.classifica(W,LEGHE,id).map(function(y){return W.leghe[id].teams[y.i].n}).filter(function(n){return !ESCLUSE[n]}),f=finale(W,c)||[];
    T[c]=c==="ITA"?uniche([f[0]].concat(C)).slice(0,8):c==="ESP"?uniche(C.slice(0,2).concat(f,C)).slice(0,4):c==="SMR"?[f[0]||C[0]]:Object.keys(naz).filter(function(n){return naz[n]===c})}
  return T;
}
function poi(W,T){if(!W.cn)W.cn={ed:{},albo:[]};avvia(W,T)}

/* ---- settimana ---- */
function partite(W,s,n){
  var o=[];if(!W.cn)return o;
  for(var c in W.cn.ed)W.cn.ed[c].turni.forEach(function(b){var w=F[c].t[b.t],l=w.indexOf(s);if(l<0)return;var d=F[c].dir,ne=b.t==="FI"||(F[c].neutro||[]).indexOf(b.t)>=0;
    b.g.forEach(function(m,k){if(n&&m.h!==n&&m.a!==n)return;var x={c:c,t:b.t,p:"",k:k,h:l?m.a:m.h,a:l?m.h:m.a,leg:w.length===1?0:l+1,neutro:ne,and:l&&m.r1?[m.r1[1],m.r1[0]]:null};
      if(x.leg!==1&&d&&(d==="*"||d.indexOf(b.t)>=0))x.dir=true;o.push(x)})});
  return o;
}
function trovaB(W,c,t){return W.cn.ed[c].turni.filter(function(b){return b.t===t})[0]}
/* finito un turno si sorteggia il successivo; dopo la finale si scrive l'albo */
function dopo(W,s,scrivi){
  if(!W.cn)return;
  for(var c in W.cn.ed){var T=W.cn.ed[c].turni,b=T[T.length-1];if(ultima(c,b.t)!==s)continue;
    if(b.t!=="FI"){sorteggia(W,c,dopoDi(c,b.t));continue}
    var a=W.cn.albo[W.cn.albo.length-1];if(!a||a.anno!==W.anno){a={anno:W.anno,c:{}};W.cn.albo.push(a)}
    a.c[c]=scrivi(b.g[0])}
}
/* ultimo turno raggiunto da n: {c,t,v: l'ha vinto, fuori: eliminata}; null se non è (ancora) in tabellone */
function cammino(W,n){
  var o=null;if(!W.cn)return o;
  for(var c in W.cn.ed)W.cn.ed[c].turni.forEach(function(b){b.g.forEach(function(m){if(m.h===n||m.a===n)o={c:c,t:b.t,v:m.v===n,fuori:!!m.v&&m.v!==n}})});
  return o;
}
/* turno in cui n entrerà, se non ha ancora giocato e ne ha diritto: {c,t} */
function entra(W,n){
  if(!W.cn||cammino(W,n)||X.RISERVE[n]||ESCLUSE[n])return null;
  for(var c in W.cn.ed){var i=tutte(W,c).indexOf(n)>=0&&!(c==="ITA"&&serie(W,c,2).indexOf(n)>=0); /* le quattro di C sono già nel turno preliminare, le altre non partecipano */if(!i&&W.cn.ed[c].e.indexOf(n)<0)continue;
    var t={ITA:W.cn.ed[c].e.indexOf(n)>=0?"OT":"T1",ENG:"T3",ESP:"SE",POR:"T4",NED:"T2",BRA:"T5",SMR:"QF"}[c];return t?{c:c,t:t}:null}
  return null;
}

/* ---- controllo dei dati letti da file: I = elenco delle squadre ---- */
function controlla(W,I){
  var N=W.cn;if(N===undefined)return null;
  function int(x){return typeof x==="number"&&isFinite(x)&&x>=0&&x===Math.floor(x)}function ris(x){return Array.isArray(x)&&x.length===2&&x.every(int)}
  function sua(c){return function(n){return typeof n==="string"&&Object.prototype.hasOwnProperty.call(I,n)&&I[n].c===c}}
  var s=W.eu.sett,ok=Array.isArray(N.albo)&&N.albo.every(function(a){return int(a.anno)&&Object.keys(a.c).every(function(c){return !!F[c]&&a.c[c].length===3&&a.c[c].every(function(x){return typeof x==="string"&&x.length<80})})});
  ok=ok&&Object.keys(N.ed).every(function(c){var ed=N.ed[c],l,su;if(!Object.prototype.hasOwnProperty.call(F,c))return false;l=turni(c);su=sua(c);
    if(!ed.e.every(su)||ed.o&&!(ed.o.length===40&&ed.o.every(su)))return false;
    if(ed.turni.length!==l.filter(function(t,i){return !i||ultima(c,l[i-1])<=s}).length)return false;
    return ed.turni.every(function(b,i){var w=F[c].t[b.t],u=w[w.length-1];return b.t===l[i]&&b.g.length>0&&(b.t!=="FI"||b.g.length===1)&&b.g.every(function(m){
      return su(m.h)&&su(m.a)&&m.h!==m.a&&(s<w[0]?!m.r1:ris(m.r1))&&(w.length<2||(s<w[1]?!m.r2:ris(m.r2)))&&(s<u?!m.v:m.v===m.h||m.v===m.a)&&(!m.s||ris(m.s))&&(!m.d||ris(m.d))})})});
  return ok?null:"coppe nazionali non valide";
}
return {usa:function(x){X=x},F:F,TURNI:TURNI,MINORI:MINORI,VERI:VERI,turni:turni,indice:indice,nuovo:nuovo,fine:fine,poi:poi,finale:finale,partite:partite,trovaB:trovaB,dopo:dopo,cammino:cammino,entra:entra,controlla:controlla};
})(typeof module!=="undefined"?require("./engine.js"):Engine);
if(typeof module!=="undefined")module.exports=Nazionali;
