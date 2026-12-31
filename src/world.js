/* Mondo di gioco: annata a settimane comuni, spareggi, promozioni e retrocessioni, evoluzione delle forze.
   Nessun accesso alla pagina: lo stato W è un oggetto semplice, salvabile in JSON.
   Ogni casualità nasce da (seme, anno, lega, giornata): stesso seme = stessa storia, anche dopo un salvataggio. */
var World=(function(E,Coppe,Sp){
"use strict";
/* Ogni settimana ha un turno infrasettimanale (coppe, coppe.js e nazionali.js) e poi un fine settimana (campionati).
   Settimane 1-4: pausa estiva, con i primi preliminari europei. Dalla PRIMA alla ULTIMA: campionati. Dopo: playoff, playout e spareggi (spareggi.js).
   SOSTE: fine settimana senza campionato, in ordine di precedenza: chi ha 38 giornate usa le prime quattro, chi ne ha 34 tutte. */
var RISULTATI=.5; /* parte della variazione annua della forza che viene dai risultati (chiesto dall'utente il 23 dicembre 2026); il resto è caso. La variazione totale resta quella misurata sui dati */
var VERSIONE=1, SETT=50, PRIMA=5, ULTIMA=46, SOSTE=[10,14,19,38,25,26,30,41];
/* piramidi: serie dall'alto in basso e regole di scambio. giu = retrocesse dirette, po = spareggi promozione, pout = playout,
   spar = spareggio in due gare tra la prima squadra sopra le retrocesse dirette e la sfidante della serie sotto ("alta": ritorno in casa
   della squadra di serie superiore, "bassa": ritorno in casa della sfidante); sfida = come si sceglie la sfidante; riserve = le squadre B non salgono;
   eu = playoff per l'ultimo posto europeo tra le quattro squadre che partono da quel posto;
   titolo = playoff scudetto a 16 con le prime otto di ogni girone ("incrocio": primo turno contro l'altro girone);
   pari = campionati affiancati, tutti dello stesso livello e in fondo alla piramide: sale la vincitrice di ognuno (escluse le squadre B) e le seconde si giocano lo spareggio con la serie sopra;
   unica = sale al massimo una: le vincitrici si sfidano e chi passa affronta l'ultima della serie sopra (Australia);
   entranoB = serie chiusa: un posto si libera solo se una squadra B deve uscire, e da fuori entrano per prime altre squadre B */
var PIRAMIDI={
  "Italia":{c:"ITA",serie:["ITA_A","ITA_B","ITA_C"]},
  "Inghilterra":{c:"ENG",serie:["ENG_1","ENG_2","ENG_3","ENG_4"]},
  "Spagna":{c:"ESP",serie:["ESP_1","ESP_2"]},
  "Germania":{c:"GER",serie:["GER_1","GER_2","GER_3"]},
  "Francia":{c:"FRA",serie:["FRA_1","FRA_2"]},
  "Portogallo":{c:"POR",serie:["POR_1","POR_2"]},
  "Olanda":{c:"NED",serie:["NED_1","NED_2"]},
  "Turchia":{c:"TUR",serie:["TUR_1"]},
  "Belgio":{c:"BEL",serie:["BEL_1"]},
  "Polonia":{c:"POL",serie:["POL_1"]},
  "Norvegia":{c:"NOR",serie:["NOR_1","NOR_2","NOR_3","NOR_4"],pari:["NOR_3","NOR_4"]},
  "Arabia Saudita":{c:"KSA",serie:["KSA_1"]},
  "Rep. Ceca":{c:"CZE",serie:["CZE_1"]},
  "Grecia":{c:"GRE",serie:["GRE_1"]},
  "Austria":{c:"AUT",serie:["AUT_1"]},
  "Scozia":{c:"SCO",serie:["SCO_1"]},
  "Danimarca":{c:"DEN",serie:["DEN_1"]},
  "Croazia":{c:"CRO",serie:["CRO_1"]},
  "Serbia":{c:"SRB",serie:["SRB_1"]},
  "Svizzera":{c:"SUI",serie:["SUI_1"]},
  "Svezia":{c:"SWE",serie:["SWE_1"]},
  "Estonia":{c:"EST",serie:["EST_1"]},
  "Lituania":{c:"LTU",serie:["LTU_1"]},
  "Lettonia":{c:"LVA",serie:["LVA_1"]},
  "Galles":{c:"WAL",serie:["WAL_1","WAL_2","WAL_3"],pari:["WAL_2","WAL_3"]},
  "Malta":{c:"MLT",serie:["MLT_1"]},
  "Irlanda del Nord":{c:"NIR",serie:["NIR_1","NIR_2"]},
  "Fær Øer":{c:"FRO",serie:["FRO_1"]},
  "Montenegro":{c:"MNE",serie:["MNE_1"]},
  "Lussemburgo":{c:"LUX",serie:["LUX_1"]},
  "Moldavia":{c:"MDA",serie:["MDA_1"]},
  "Kosovo":{c:"KOS",serie:["KOS_1"]},
  "Macedonia del Nord":{c:"MKD",serie:["MKD_1"]},
  "Irlanda":{c:"IRL",serie:["IRL_1"]},
  "Albania":{c:"ALB",serie:["ALB_1"]},
  "Bosnia ed Erzegovina":{c:"BIH",serie:["BIH_1"]},
  "Islanda":{c:"ISL",serie:["ISL_1"]},
  "Finlandia":{c:"FIN",serie:["FIN_1"]},
  "Slovenia":{c:"SVN",serie:["SVN_1"]},
  "Slovacchia":{c:"SVK",serie:["SVK_1"]},
  "Bulgaria":{c:"BUL",serie:["BUL_1"]},
  "Romania":{c:"ROU",serie:["ROU_1"]},
  "Ungheria":{c:"HUN",serie:["HUN_1"]},
  "Cipro":{c:"CYP",serie:["CYP_1"]},
  "Ucraina":{c:"UKR",serie:["UKR_1"]},
  "Giappone":{c:"JPN",serie:["JPN_1","JPN_2"]},
  "Australia":{c:"AUS",serie:["AUS_1","AUS_2","AUS_3"],pari:["AUS_2","AUS_3"],unica:true},
  "Singapore":{c:"SGP",serie:["SGP_1"]},
  "Bolivia":{c:"BOL",serie:["BOL_1"]},
  "Cile":{c:"CHI",serie:["CHI_1"]},
  "Uruguay":{c:"URU",serie:["URU_1"]},
  "Paraguay":{c:"PAR",serie:["PAR_1"]},
  "Andorra":{c:"AND",serie:["AND_1"]},
  "Gibilterra":{c:"GIB",serie:["GIB_1"]},
  "Argentina":{c:"ARG",serie:["ARG_1"]},
  "Stati Uniti":{c:"USA",serie:["USA_1"]},
  "Brasile":{c:"BRA",serie:["BRA_A","BRA_B","BRA_C","BRA_D"]},
  "San Marino":{c:"SMR",serie:["SMR"]}};
var REGOLE={
  ITA_A:{giu:3}, ITA_B:{su:2,po:"ITA",giu:3,pout:true}, ITA_C:{su:3,po:"ENG4",giu:2,pout:true},
  ENG_1:{giu:3}, ENG_2:{su:2,po:"ENG6",giu:3}, ENG_3:{su:2,po:"ENG4",giu:4}, ENG_4:{su:3,po:"ENG4",giu:2},
  ESP_1:{giu:3}, ESP_2:{su:2,po:"ENG4",giu:4,riserve:true},
  GER_1:{giu:2,spar:"bassa"}, GER_2:{su:2,sfida:"terza",giu:2,spar:"bassa"}, GER_3:{su:2,sfida:"terza",giu:4,riserve:true},
  FRA_1:{giu:2,spar:"alta"}, FRA_2:{su:2,sfida:"FRA",giu:2,spar:"alta"},
  POR_1:{giu:2,spar:"bassa"}, POR_2:{su:2,sfida:"terza",giu:2,spar:"bassa",riserve:true},
  NED_1:{giu:2,spar:"alta",eu:true}, NED_2:{su:2,sfida:"NED",giu:0,riserve:true,entranoB:true},
  TUR_1:{giu:3}, BEL_1:{giu:2}, POL_1:{giu:3}, NOR_1:{giu:2,spar:"alta"}, NOR_2:{su:2,sfida:"FRA",giu:2,spar:"alta"}, NOR_3:{giu:2}, NOR_4:{giu:2}, KSA_1:{giu:3},
  CZE_1:{giu:1,spar:"alta"}, GRE_1:{giu:2}, AUT_1:{giu:1}, SCO_1:{giu:1,spar:"alta"}, DEN_1:{giu:2}, CRO_1:{giu:1,spar:"alta"}, SRB_1:{giu:2}, SUI_1:{giu:1,spar:"alta"}, SWE_1:{giu:2,spar:"alta"}, EST_1:{giu:1,spar:"alta"}, LTU_1:{giu:1,spar:"alta"}, LVA_1:{giu:1,spar:"alta"}, BOL_1:{giu:1,spar:"alta"}, CHI_1:{giu:2}, URU_1:{giu:3}, PAR_1:{giu:2}, SGP_1:{giu:0}, JPN_1:{giu:3}, JPN_2:{su:2,po:"ENG4",giu:3}, AUS_1:{giu:0,spar:"alta"}, AUS_2:{giu:2,riserve:true}, AUS_3:{giu:3,riserve:true}, CYP_1:{giu:3}, UKR_1:{giu:2,spar:"alta"}, SVK_1:{giu:1,spar:"alta"}, BUL_1:{giu:1,spar:"alta"}, ROU_1:{giu:2,spar:"alta"}, HUN_1:{giu:1,spar:"alta"}, BIH_1:{giu:2}, ISL_1:{giu:2}, FIN_1:{giu:1,spar:"alta"}, SVN_1:{giu:1,spar:"alta"}, KOS_1:{giu:2}, MKD_1:{giu:2}, IRL_1:{giu:1,spar:"alta"}, ALB_1:{giu:2}, MNE_1:{giu:1,spar:"alta"}, LUX_1:{giu:2,spar:"alta"}, MDA_1:{giu:1,spar:"alta"}, WAL_1:{giu:2,spar:"alta"}, WAL_2:{giu:2}, WAL_3:{giu:2}, MLT_1:{giu:2}, NIR_1:{giu:1,spar:"alta"}, NIR_2:{su:1,sfida:"terza",giu:2}, FRO_1:{giu:2}, AND_1:{giu:1,spar:"alta"}, GIB_1:{giu:0}, ARG_1:{giu:2,titolo:"incrocio"}, USA_1:{giu:0,titolo:"gironi"},
  BRA_A:{giu:4}, BRA_B:{su:2,po:"BRA",giu:4}, BRA_C:{su:2,po:"BRA",giu:4}, BRA_D:{su:2,po:"BRA",giu:4}, SMR:{}};
/* squadre B e loro prima squadra: non possono stare nella stessa serie, e non salgono nelle serie simulate */
var RISERVE={"Real Sociedad B":"Real Sociedad","Celta Fortuna":"Celta Vigo","Barcelona B":"Barcelona","Real Madrid Castilla":"Real Madrid","Bilbao Athletic":"Athletic Bilbao","Sevilla Atlético":"Sevilla","Villarreal B":"Villarreal","Málaga B":"Málaga",
  "Bayern München II":"Bayern München","Borussia Dortmund II":"Borussia Dortmund","Hannover 96 II":"Hannover 96","Mainz 05 II":"Mainz 05","SC Freiburg II":"SC Freiburg","TSG Hoffenheim II":"TSG Hoffenheim","VfB Stuttgart II":"VfB Stuttgart","Werder Bremen II":"Werder Bremen",
  "Benfica B":"Benfica","Porto B":"Porto","Sporting CP B":"Sporting CP","Braga B":"Braga","Vitória Guimarães B":"Vitória Guimarães","Marítimo B":"Marítimo",
  "Jong Ajax":"Ajax","Jong PSV":"PSV Eindhoven","Jong AZ":"AZ","Jong FC Utrecht":"Utrecht","Jong FC Twente":"Twente","Jong Sparta":"Sparta Rotterdam","Jong Almere City":"Almere City",
  "Sydney FC Youth":"Sydney FC","Western Sydney Wanderers Youth":"Western Sydney Wanderers","Central Coast Mariners Academy":"Central Coast Mariners","Macarthur Academy":"Macarthur","Melbourne City Youth":"Melbourne City","Melbourne Victory Youth":"Melbourne Victory"};
/* Australia: le neozelandesi non possono scendere in un campionato regionale australiano; club dello Stato di Victoria, gli altri vanno nel Nuovo Galles del Sud */
var FERME=["Auckland FC","Wellington Phoenix"],VICTORIA=["Altona Magic","Avondale","Bentleigh Greens","Bulleen Lions","Caroline Springs George Cross","Dandenong City","Dandenong Thunder","Frankston Pines","Green Gully","Heidelberg United","Hume City","Kingston City","Manningham United","Melbourne City Youth","Melbourne Knights","Melbourne Victory Youth","Moreland City","Moreland Zebras","Northcote City","Oakleigh Cannons","Pascoe Vale","Port Melbourne","Preston Lions","Richmond","South Melbourne","Southern Stars","Springvale White Eagles","St Albans Saints","Western Suburbs","Melbourne City","Melbourne Victory"];
/* Galles: club del Nord; tutti gli altri giocano al Sud */
var NORD=["The New Saints","Connah's Quay Nomads","Colwyn Bay","Bala Town","Caernarfon Town","Airbus UK Broughton","Flint Town United","Llandudno","Holywell Town","Newtown","Rhyl","Rhyl 1879","Bangor City","Bangor City 1876","Prestatyn Town","Cefn Druids","Welshpool Town","Caersws","Porthmadog","Guilsfield","Penrhyncoch","Brickfield Rangers","Buckley Town","Denbigh Town","Gresford Athletic","Holyhead Hotspur","Llanuwchllyn","Mold Alexandra","Ruthin Town","Flint Mountain","Llangefni Town","Prestatyn Sports","Llay Welfare","Conwy Borough","Chirk AAA","Llanidloes Town","Bodedern Athletic"];
/* campionato affiancato del club n nella piramide P; null = nessuna regola, si va dove c'è posto */
function regione(P,n){if(P.c==="AUS")return P.pari[VICTORIA.indexOf(n)>=0?1:0];if(P.c==="WAL")return P.pari[NORD.indexOf(n)>=0?0:1];return null}
function piramide(id){for(var p in PIRAMIDI)if(PIRAMIDI[p].serie.indexOf(id)>=0)return PIRAMIDI[p]}
/* livello della lega (1 = prima serie) e serie in cui finisce chi retrocede: "" = fuori dal gioco */
function livello(id){var P=piramide(id),i=P.serie.indexOf(id);return (P.pari&&P.pari.indexOf(id)>=0?P.serie.indexOf(P.pari[0]):i)+1}
function inferiore(id){var P=piramide(id),i=P.serie.indexOf(id);return P.pari&&P.pari.indexOf(id)>=0?"":P.serie[i+1]||""}
/* club dello storico che non esistono più con quella società o quel nome: non risalgono */
var SCOMPARSE=["Bangor City","Rhyl","Cwmbran Town","Sparta Sarpsborg","Sarpsborg Sparta","Nest-Sotra","Øygarden","Manglerud Star","Stavanger","Løv-Ham","Brann 2","Viking 2","Vålerenga 2","Rosenborg 2","Molde 2","Strømsgodset 2","Odd 2","Stabæk 2","Bodø/Glimt 2","Chievo","Pordenone","Portogruaro","Gallipoli","Virtus Lanciano","Feralpisalò","Bury","Rushden & Diamonds","Hereford United","Chester City","Grêmio Barueri","Guaratinguetá",
  "Ciudad de Murcia","Granada 74","Alicante","Lorca Deportiva","Lorca FC","Poli Ejido","Salamanca","Reus","Extremadura","Lleida","Xerez","Vecindario","Evian","Libourne-Saint-Seurin","Gazélec Ajaccio","CA Bastia","Arles-Avignon",
  "Boavista","B-SAD","Naval 1º de Maio","Desportivo das Aves","União da Madeira","Maia","Marco","Vilafranquense","Cova da Piedade","Haarlem","Veendam",
  "Gaziantepspor","Karabükspor","Bucaspor","Hacettepe","Kayseri Erciyesspor","Mersin İdman Yurdu","Orduspor","Manisaspor","Diyarbakırspor","Lokeren","Oostende","Mouscron","Roeselare","Brussels","Mons","Lierse","Amica Wronki","Dyskobolia",
  "Blšany","Most","Bohemians Střížkov","Akratitos","AEL Kalloni","Panthrakikos","Thrasyvoulos","Gretna","Austria Kärnten","Pasching","Mattersburg","Kamen Ingrad","RNK Split","Međimurje","Croatia Sesvete","Hajduk Kula","Banat Zrenjanin","Proleter Novi Sad","Chivas USA","Assyriska","Infonet Tallinn","TVMK Tallinn","Maag","Warrior","Merkuur","Dünamo Tallinn","Lootus","Sillamäe Kalev",
  "Ekranas","FBK Kaunas","Atletas","Interas-AE","Vėtra","FK Vilnius","REO","Kruoja","Stumbras","LKKA ir Teledema","Utenis","Skonto","Ventspils","Liepājas Metalurgs","Daugava Daugavpils","Daugava Rīga","Dinaburg","Ditton","Dižvanagi","FK Rīga","Olimps Rīga","Jaunība Rīga","Blāzma Rēzekne","Tranzīts Ventspils","Valmiera","Venta","Spartaks Jūrmala","Jūrmala-VV","Noah Jurmala","Real Mamoré","Sport Boys","Atlético Palmaflor","Palmaflor del Trópico","Unión Central","Deportes Melipilla","Rocha","Beijing Guoan Talent","DPMM","Dalian Shide Siwu","Harimau Muda A","Harimau Muda B","Liaoning Guangyuan","Paya Lebar Punggol","Sinchi FC","Sporting Afrique","Super Reds","Étoile FC","New Zealand Knights","North Queensland Fury","Gold Coast United","Western United","Australian Institute of Sport","VTC Football","AEK Kouklia","AEP Paphos","APOP Kinyras","Alki Larnaca","Alki Oroklini","Atromitos Yeroskipou","THOI Lakatamia","FC Kharkiv 2005","Arsenal Kyiv","Desna Chernihiv","Dnipro","Dnipro-1","Mariupol","Hoverla Uzhhorod","Metalurh Donetsk","Olimpik Donetsk","Stal Kamianske","Stal Alchevsk","Sevastopol","Lviv","Mynai","Senica","Sereď","Senec","Naftex Burgas","Rodopa Smolyan","Kaliakra","Lyubimets","Tsarsko Selo","Vereya","Vitosha Bistritsa","Krumovgrad","Astra Giurgiu","ACS Poli Timișoara","Academica Clinceni","Unirea Urziceni","Vaslui","Victoria Brănești","Național București","Otopeni","Internațional Curtea de Argeș","Juventus București","Turnu Severin","Săgeata Năvodari","Voința Sibiu","Pandurii Târgu Jiu","Târgu Mureș","FCU 1948 Craiova","Corona Brașov","Pápa","Sopron","Rákospalota","Balmazújváros","Dunaújváros","Metalleghe-BSI","Olimpic Sarajevo","Mladost Velika Obarska","Vitez","Žepče","Mladost Doboj Kakanj","Zvijezda Gradačac","AC Allianssi","FC KooTeePee","FC Viikingit","TP-47","Honka","PK-35 Vantaa","PS Kemi Kings","Interblock","Livar","Zavrč","Ankaran","Domžale","Besiana","Hysi","2 Korriku","Shqiponja","Lepenci","Cementarnica 55","Metalurg","Napredok","Milano","Pobeda","Euromilk Gorno Lisiche","Sporting Fingal","Limerick","Pogradeci","Gramozi","Zora","Bar","Mogren","SC Steinfort","Academia Chișinău","Rapid Ghidighici","Dacia Chișinău","Tiraspol","Iskra-Stal Rîbnița","Tiligul-Tiras","Politehnica Chișinău","Veris Chișinău","Viitorul Orhei","Costuleni","Zaria Bălți","Dinamo Bender","Neath","Cardiff Grange Quins","Rhyl","Donegal Celtic","Lisburn Distillery","GÍ Gøta","VB Vágur"];

/* impronta del testo "a|b|c", calcolata un pezzo per volta senza comporlo */
function unisci(h,x){x=x===undefined||x===null?"":""+x;for(var i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,16777619)}return h}
function chiudiSeme(h){h^=h>>>13;h=Math.imul(h,1540483477);return (h^h>>>15)>>>0}
function seme(){var h=2166136261,i;for(i=0;i<arguments.length;i++){if(i)h=Math.imul(h^124,16777619);h=unisci(h,arguments[i])}return chiudiSeme(h)}
function gen(W){var h=unisci(Math.imul(unisci(2166136261,W.seed)^124,16777619),W.anno),i;for(i=1;i<arguments.length;i++)h=unisci(Math.imul(h^124,16777619),arguments[i]);return E.mulberry32(chiudiSeme(h))}
function media(a){return a.reduce(function(x,y){return x+y},0)/a.length}

/* settimane in cui gioca una lega con G giornate: tutte cominciano alla PRIMA e finiscono alla ULTIMA.
   Oltre 42 giornate alcune sono a metà settimana, dove il paese c e l'Europa non hanno coppe: quella settimana compare due volte, prima l'infrasettimanale. */
function settimane(G,c){
  var tot=ULTIMA-PRIMA+1,norm=[],i,no=SOSTE.slice(0,Math.max(0,tot-G));for(i=PRIMA;i<=ULTIMA;i++)if(no.indexOf(i)<0)norm.push(i);
  function sparse(a,n){var r=[];for(var j=0;j<n;j++)r.push(a[n===1?a.length-1:Math.round(j*(a.length-1)/(n-1))]);return r}
  if(G<=norm.length)return sparse(norm,G);
  return norm.concat(sparse(norm.filter(function(s){return s<42&&!Coppe.occupata(s,c)}),G-tot)).sort(function(a,b){return a-b});
}
function squadra(t){return {n:t.n,tag:t.tag||"",attAbs:t.attAbs,difAbs:t.difAbs,qualAbs:t.qualAbs,qr:t.qr||0,blas:t.blas,fa:0,fd:0}}

function nuovo(LEGHE,fuori,seed){
  var W={v:VERSIONE,seed:seed||Math.floor(Math.random()*9e8)+1e8,anno:0,sett:0,leghe:{},fuori:{},rif:{},fine:null,albo:[]};
  Object.keys(PIRAMIDI).forEach(function(p){paese(W,LEGHE,fuori,p)});
  Sp.nomina(LEGHE,Coppe.NOMI);avvia(W,LEGHE);Coppe.nuovo(W,true);return W;
}
function nuoviFuori(fuori,P){var f=(fuori&&fuori[P.c])||{};
  return Object.keys(f).filter(function(n){return SCOMPARSE.indexOf(n)<0}).map(function(n){var z=[].concat(f[n]);return squadra({n:n,attAbs:z[0],difAbs:z[0],qualAbs:z[0],blas:z[z.length-1]})})}
function paese(W,LEGHE,fuori,p){
  var P=PIRAMIDI[p];P.serie.forEach(function(id){W.leghe[id]={teams:LEGHE[id].teams.map(squadra)}});
  W.rif[p]=media(W.leghe[P.serie[0]].teams.map(E.forza));
    W.fuori[p]=nuoviFuori(fuori,P);
}
/* salvataggi fatti prima che un paese entrasse nel gioco: lo aggiunge e lo porta alla settimana in corso */
function aggiorna(W,LEGHE,fuori){
  Sp.nomina(LEGHE,Coppe.NOMI);
  try{
    if(!W||W.v!==VERSIONE||!W.leghe||!(W.sett>=0&&W.sett<=SETT))return W;
    aggiornaPaesi(W,LEGHE,fuori);
    if(!W.eu)Coppe.nuovo(W,W.anno===0&&W.sett===0);else Coppe.aggiorna(W); /* storie già cominciate: le nazionali e le continentali che mancano si recuperano subito, le europee dalla stagione dopo */
  }catch(e){}
  return W;
}
function aggiornaPaesi(W,LEGHE,fuori){
    /* serie inferiori aggiunte a un paese che c'era già: le squadre che in questa storia stanno già altrove non si duplicano, i posti vuoti vanno alle più forti rimaste fuori */
    Object.keys(PIRAMIDI).forEach(function(p){var s=PIRAMIDI[p].serie,m=s.filter(function(id){return !W.leghe[id]}),c={};if(!m.length||m.length===s.length)return;
      s.forEach(function(id){if(W.leghe[id])W.leghe[id].teams.forEach(function(t){c[t.n]=1})});
      m.forEach(function(id){W.leghe[id]={teams:LEGHE[id].teams.filter(function(t){return !c[t.n]}).map(squadra)};W.leghe[id].teams.forEach(function(t){c[t.n]=1})});
      m.forEach(function(id){var l=W.leghe[id];W.fuori[p].filter(function(t){return !c[t.n]&&!RISERVE[t.n]}).sort(function(a,b){return E.forza(b)-E.forza(a)}).slice(0,LEGHE[id].teams.length-l.teams.length).forEach(function(t){l.teams.push(t);c[t.n]=1})});
      W.fuori[p]=W.fuori[p].filter(function(t){return !c[t.n]&&SCOMPARSE.indexOf(t.n)<0});W.fuori[p].forEach(function(t){c[t.n]=1});
      W.fuori[p]=W.fuori[p].concat(nuoviFuori(fuori,PIRAMIDI[p]).filter(function(t){return !c[t.n]}));avviaLeghe(W,LEGHE,m);
      m.forEach(function(id){var l=W.leghe[id];while(l.played<l.cal.length&&l.sett[l.played]<=W.sett)giornata(W,LEGHE,id)});
      if(W.fine)chiudiPaese(W,LEGHE,p,W.fine,W.albo[W.albo.length-1])});
    var P=Object.keys(PIRAMIDI).filter(function(p){return PIRAMIDI[p].serie.every(function(id){return !W.leghe[id]})});
    if(!P.length||P.length===Object.keys(PIRAMIDI).length)return;
    P.forEach(function(p){paese(W,LEGHE,fuori,p);avviaLeghe(W,LEGHE,PIRAMIDI[p].serie);
      PIRAMIDI[p].serie.forEach(function(id){var l=W.leghe[id];while(l.played<l.cal.length&&l.sett[l.played]<=W.sett)giornata(W,LEGHE,id)})});
    P.forEach(function(p){if(W.fine)chiudiPaese(W,LEGHE,p,W.fine,W.albo[W.albo.length-1]);});
}
/* forma, calendario e contatori della nuova annata */
function avvia(W,LEGHE){
  W.sett=0;W.fine=null;delete W.sp;avviaLeghe(W,LEGHE,Object.keys(W.leghe));
}
function avviaLeghe(W,LEGHE,ids){
  ids.forEach(function(id){
    var l=W.leghe[id],r=gen(W,id,"avvio");
    l.teams=E.seasonForm(l.teams.map(function(t){t.fa=0;t.fd=0;return t}),r,LEGHE[id].sigma).map(function(f,i){
      var t=l.teams[i];t.fa=f.fa;t.fd=f.fd;return t}); /* la forza resta pulita: la forma si somma solo in partita */
    if(LEGHE[id].formula==="gironi")l.gr=E.sorteggiaGironi(l.teams.map(nome),LEGHE[id].est,gen(W,id,"gironi"));else delete l.gr;
    l.cal=E.calendario(l.teams.length,LEGHE[id].formula,r,l.gr);l.sett=settimane(l.cal.length,id.slice(0,3));l.played=0;});
}
function inForma(t){return {attAbs:t.attAbs+t.fa+(t.oa||0),difAbs:t.difAbs+t.fd+(t.od||0),qr:t.qr} /* oa, od: chi manca oggi (campo.js) */}
function partita(H,A,L,r,neutro){
  var e=E.expected(inForma(H),inForma(A),{mu:L.mu,homeRatio:L.homeRatio,neutral:neutro});
  return {e:e,s:E.sampleScore(e[0],e[1],r,undefined,undefined,E.edge(H,A))};
}
/* risultati della prossima giornata di una lega, senza registrarli: sempre gli stessi per lo stesso stato */
function turno(W,LEGHE,id){
  var l=W.leghe[id],r=gen(W,id,"g"+l.played);
  return l.cal[l.played].map(function(m){return partita(l.teams[m.h],l.teams[m.a],LEGHE[id],r).s});
}
/* avanza di una settimana: giocano tutte le leghe che hanno una giornata in programma.
   esito (facoltativo) = {id,k,gh,ga}: risultato della partita giocata dall'utente, la k-esima della giornata */
function settimana(W,LEGHE,esito){
  if(W.sett>=SETT)return false;
  mezza(W,LEGHE);W.sett++;
  inData(W,2*W.sett+1).forEach(function(id){giornata(W,LEGHE,id,esito)});
  spareggi(W,LEGHE,2*W.sett+1,esito);
  if(W.sett===Sp.INIZIO-1&&Object.keys(W.leghe).every(function(id){return W.leghe[id].played===W.leghe[id].cal.length})){W.sp={f:0,g:[]};programma(W,LEGHE)}
  if(W.sett===SETT)chiudi(W,LEGHE);
  return true;
}
/* metà settimana: coppe, turni infrasettimanali di campionato e spareggi. Quello che è già stato giocato non si ripete */
function mezza(W,LEGHE,esito){
  var s=W.sett+1;if(s>SETT)return;
  if(W.eu)while(W.eu.sett<s)Coppe.gioca(W);
  inData(W,2*s).forEach(function(id){giornata(W,LEGHE,id,esito)});
  spareggi(W,LEGHE,2*s,esito);
}
/* k = 2 x settimana (metà settimana) o 2 x settimana + 1 (fine settimana): data della giornata g della lega l, e leghe che giocano la prossima in quella data */
function quando(l,g){return 2*l.sett[g]+(l.sett[g+1]===l.sett[g]?0:1)}
function inData(W,k){return Object.keys(W.leghe).filter(function(id){var l=W.leghe[id];return l.played<l.cal.length&&quando(l,l.played)===k})}
function spareggi(W,LEGHE,k,esito){if(!Sp.inCorso(W,k))return;Coppe.giocaSpareggi(W,k,esito);if(W.sp.f<Sp.DATE)programma(W,LEGHE)}
/* mette in programma le gare di cui ora si conoscono le due squadre */
function programma(W,LEGHE){Object.keys(PIRAMIDI).forEach(function(p){regole(W,LEGHE,p,false)})}
function giornata(W,LEGHE,id,esito){
  var l=W.leghe[id],x=turno(W,LEGHE,id);
  if(esito&&esito.id===id)x[esito.k]=[esito.gh,esito.ga];
  l.cal[l.played].forEach(function(m,i){m.gh=x[i][0];m.ga=x[i][1]});
  l.played++;
  var n=l.teams.length,f=LEGHE[id].formula,p=E.prima(n,f); /* finita la prima fase si conoscono i gruppi di quella finale */
  if(l.played===p&&l.cal.length>p){var x=E.fineFase(n,f,classifica(W,LEGHE,id).map(function(o){return o.i}),gen(W,id,"finale"));l.gr=x.gr;l.cal=l.cal.slice(0,p).concat(x.cal)}
}
/* classifica dopo k giornate (tutte quelle giocate, se manca) */
function classifica(W,LEGHE,id,k){
  var l=W.leghe[id],L=LEGHE[id],n=l.teams.length,o=[],i,q=k===undefined?l.played:Math.min(k,l.played);for(i=0;i<q;i++)o=o.concat(l.cal[i]);
  return E.ordina(E.standings(n,o,L.rule,l.teams.map(nome)),L.formula,L.formula==="gironi"||q>=E.prima(n,L.formula)?l.gr:null);
}

/* ---- spareggi ---- */
/* c = {W, n: gare già viste per lega, attesa: manca un risultato, subito: niente attese, si gioca adesso}. Una gara senza le due squadre o non ancora giocata non ha vincitrice (vince = null) */
function gara(c,id,o){
  var i=c.n[id]=(c.n[id]===undefined?-1:c.n[id])+1,W=c.W,S=W.sp,m=S.g.filter(function(x){return x.id===id&&x.i===i})[0];
  if(!m&&o.a&&o.b){
    m={id:id,i:i,nome:o.nome,h:o.due?o.b.n:o.a.n,a:o.due?o.a.n:o.b.n,t:S.f};["due","neutro","dir","pz"].forEach(function(k){if(o[k])m[k]=true});
    if(c.subito)m.t=Sp.DATE-(m.due?2:1);S.g.push(m);if(c.subito)Coppe.giocaSubito(W,m);
  }
  if(!m||!m.v){c.attesa=true;return {vince:null}}
  var a=o.a&&(o.a.n===m.h||o.a.n===m.a)?o.a:null,b=o.b&&(o.b.n===m.h||o.b.n===m.a)?o.b:null,v=a&&a.n===m.v?a:b&&b.n===m.v?b:squadraDi(W,m.v),x=m.r1,y=m.r2;
  return {nome:m.nome,a:m.due?m.a:m.h,b:m.due?m.h:m.a,ris:m.due?x[1]+"-"+x[0]+", "+y[0]+"-"+y[1]:(x[0]+(m.s?m.s[0]:0))+"-"+(x[1]+(m.s?m.s[1]:0)),
    nota:m.d?"ai rigori ("+m.d.join("-")+")":passaPz(m)?"passa la meglio piazzata":m.s?m.due?"dopo i supplementari ("+m.s.join("-")+")":"dopo i supplementari":"",v:m.v,vince:v};
}
function passaPz(m){var h=m.due?m.r2[0]+m.r1[1]:m.r1[0]+(m.s?m.s[0]:0),a=m.due?m.r2[1]+m.r1[0]:m.r1[1]+(m.s?m.s[1]:0);return !!m.pz&&h===a}
function squadraDi(W,n){var o=null;function f(t){if(t.n===n)o=t}for(var id in W.leghe)W.leghe[id].teams.forEach(f);if(!o)for(var p in W.fuori)W.fuori[p].forEach(f);return o}
/* gara secca. a = meglio piazzata, in casa salvo campo neutro. Pari: supplementari, poi "piazzata" (passa a) oppure rigori */
function secca(c,id,nome,a,b,neutro,pari){return gara(c,id,{nome:nome,a:a,b:b,neutro:neutro,pz:pari==="piazzata"})}
/* andata in casa della peggio piazzata, ritorno in casa della migliore. "piazzata": a parità passa a, senza supplementari */
function doppia(c,id,nome,a,b,pari){return gara(c,id,{nome:nome,a:a,b:b,due:true,pz:pari==="piazzata",dir:pari==="piazzata"})}
/* ord = squadre in ordine di classifica, tab = righe della classifica. Restituisce le promosse e le gare */
function playoff(tipo,ord,tab,c,id,dirette){
  var g=[],pos=function(t){return ord.indexOf(t)};
  function gioca(x){g.push(x);return x.vince}
  function due(f,nome,a,b){return pos(a)<pos(b)?f(nome,a,b):f(nome,b,a)}
  var R=function(n,a,b){return gioca(doppia(c,id,n,a,b,"rigori"))},Z=function(n,a,b){return gioca(doppia(c,id,n,a,b,"piazzata"))},F=function(n,a,b){return gioca(secca(c,id,n,a,b,true,"rigori"))};
  if(tipo==="ITA"){
    if(tab[2].pt-tab[3].pt>=15)return {su:[ord[2]],gare:g}; /* terza con più di 14 punti di vantaggio: niente playoff */
    var q1=gioca(secca(c,id,"Turno preliminare",ord[4],ord[7],false,"piazzata")),q2=gioca(secca(c,id,"Turno preliminare",ord[5],ord[6],false,"piazzata"));
    return {su:[due(Z,"Finale",Z("Semifinale",ord[2],q2),Z("Semifinale",ord[3],q1))],gare:g};
  }
  if(tipo==="ENG4"){var d=dirette;return {su:[due(F,"Finale",R("Semifinale",ord[d],ord[d+3]),R("Semifinale",ord[d+1],ord[d+2]))],gare:g}}
  if(tipo==="ENG6"){
    var e1=gioca(secca(c,id,"Primo turno",ord[4],ord[7],false,"rigori")),e2=gioca(secca(c,id,"Primo turno",ord[5],ord[6],false,"rigori"));
    var alta=pos(e1)<pos(e2)?e1:e2,bassa=alta===e1?e2:e1; /* la terza affronta la peggio piazzata rimasta */
    return {su:[due(F,"Finale",R("Semifinale",ord[2],bassa),R("Semifinale",ord[3],alta))],gare:g};
  }
  return {su:[R("Spareggio promozione",ord[2],ord[5]),R("Spareggio promozione",ord[3],ord[4])],gare:g}; /* BRA */
}
/* fine annata: classifiche finali, spareggi, elenco di chi sale e chi scende, albo d'oro */
function chiudi(W,LEGHE){
  var F={leghe:{},entrate:{}},alb={anno:W.anno,c:{}};
  Object.keys(PIRAMIDI).forEach(function(p){chiudiPaese(W,LEGHE,p,F,alb)});
  W.fine=F;W.albo.push(alb);
}
function chiudiPaese(W,LEGHE,p,F,alb){if(!W.sp)W.sp={f:Sp.DATE,g:[]};regole(W,LEGHE,p,true,F,alb)}
/* classifiche, spareggi, chi sale e chi scende in un paese. ultima = false: a spareggi in corso, serve solo a mettere in programma le gare; true: scrive il risultato in F e alb, giocando subito le gare che mancano */
function regole(W,LEGHE,p,ultima_,F,alb){
  var c={W:W,n:{},attesa:false,subito:ultima_};
  var s=PIRAMIDI[p].serie,X={},ult=s[s.length-1];
  s.forEach(function(id){
    var L=LEGHE[id],R=REGOLE[id],tab=classifica(W,LEGHE,id),ord=tab.map(function(x){return W.leghe[id].teams[x.i]}),n=ord.length;
    var giu=R.giu?ord.slice(n-R.giu):[],gare=[],sfida=null,eu=null,camp=null;
    var puo=R.riserve?ord.filter(function(t){return !RISERVE[t.n]}):ord,su=puo.slice(0,R.su||0); /* le squadre B lasciano il posto a chi segue */
    if(R.po){var q=playoff(R.po,puo,tab,c,id,R.su);su=su.concat(q.su);gare=q.gare}
    if(R.sfida==="terza")sfida=puo[R.su];
    if(R.sfida==="FRA"){ /* 4ª-5ª, poi la vincente in casa della 3ª: chi passa sfida la 16ª di Ligue 1 */
      var f1=secca(c,id,"Playoff",ord[3],ord[4],false,"rigori"),f2=secca(c,id,"Playoff",ord[2],f1.vince,false,"rigori");gare.push(f1,f2);sfida=f2.vince}
    if(R.sfida==="NED"){ /* nacompetitie, tutto in due gare: 5ª-8ª e 6ª-7ª, poi 4ª e 3ª contro le vincenti, poi la finale: chi vince sfida la 16ª di Eredivisie */
      var N=function(nm,a,b){if(ord.indexOf(a)>ord.indexOf(b)){var w=a;a=b;b=w}var g=doppia(c,id,nm,a,b,"rigori");gare.push(g);return g.vince},
        n1=N("Primo turno",puo[4],puo[7]),n2=N("Primo turno",puo[5],puo[6]),n3=N("Quarto di finale",puo[2],n2),n4=N("Quarto di finale",puo[3],n1);sfida=N("Semifinale",n3,n4)}
    if(R.eu){ /* gare secche in casa della meglio piazzata; il posto in palio è l'ultimo europeo della federazione */
      var e0=Coppe.quantiPosti(W,PIRAMIDI[p].c)-1,qe=Coppe.conCoppa(W,PIRAMIDI[p].c,ord.map(nome)).slice(e0,e0+4).map(function(n){return ord.filter(function(t){return t.n===n})[0]}),Z=function(nm,a,b){if(ord.indexOf(a)>ord.indexOf(b)){var w=a;a=b;b=w}var g=secca(c,id,nm,a,b,false,"rigori");gare.push(g);return g.vince};
      eu=Z("Finale playoff Conference League",Z("Playoff Conference League",qe[0],qe[3]),Z("Playoff Conference League",qe[1],qe[2]))}
    if(R.titolo){ /* playoff per il titolo: le prime otto di ogni girone, gare secche in casa della meglio piazzata. "incrocio" = primo turno contro l'altro girone (Argentina), altrimenti i gironi si incontrano solo in finale */
      var gr=W.leghe[id].gr,K=[0,1].map(function(k){return tab.filter(function(x){return gr[x.i]===k}).slice(0,8).map(function(x){return W.leghe[id].teams[x.i]})}),inc=R.titolo==="incrocio",
        T=function(nm,a,b,ne){if(ord.indexOf(a)>ord.indexOf(b)){var w=a;a=b;b=w}var g=secca(c,id,nm,a,b,ne,"rigori");gare.push(g);return g.vince},v=[];
      [0,1].forEach(function(k){[[0,7],[3,4],[1,6],[2,5]].forEach(function(z,j){var q=inc&&j%2?1-k:k;v.push(T("Ottavo di finale",K[q][z[0]],K[inc?1-q:q][z[1]]))})});
      v=[0,2,4,6].map(function(i){return T("Quarto di finale",v[i],v[i+1])});v=[0,2].map(function(i){return T("Semifinale",v[i],v[i+1])});camp=T("Finale scudetto",v[0],v[1],inc);
      if(camp){var fs=gare[gare.length-1];camp=[camp,ord.filter(function(t){return t.n===(fs.v===fs.a?fs.b:fs.a)})[0]]}}
    if(R.pout){var a=n-R.giu-2,b=a+1; /* quartultima contro quintultima, salvo 5 o più punti di distacco */
      if(tab[a].pt-tab[b].pt>4)giu=[ord[b]].concat(giu);
      else{var d=doppia(c,id,"Playout",ord[a],ord[b],"piazzata");gare.push(d);giu=[d.vince===ord[a]?ord[b]:ord[a]].concat(giu)}}
    X[id]={id:id,R:R,ord:ord,su:su,giu:giu,gare:gare,sfida:sfida,eu:eu,camp:camp,ceduta:[]};
    if(alb){var pr=camp||ord;alb.c[id]=[pr[0].n,tab[ord.indexOf(pr[0])].pt,pr[1].n,tab[ord.indexOf(pr[1])].pt]}});
  /* spareggi tra due serie: chi vince gioca nella serie superiore */
  function spareggio(x,sfida,sotto){
    var alta=x.ord[x.ord.length-x.R.giu-1],bassa=x.R.spar==="bassa",g=doppia(c,x.id,"Spareggio tra le serie",bassa?sfida:alta,bassa?alta:sfida,"rigori");if(!g.vince)return false;
    x.gare.push(g);if(sotto)sotto.gare.push(g);
    if(g.vince===sfida){x.giu=[alta].concat(x.giu);if(sotto)sotto.su=sotto.su.concat([sfida]);return true}
    return false;
  }
  /* campionati affiancati (pari): cima = la serie sopra, ip = posto del primo */
  var P=PIRAMIDI[p],pari=P.pari,ip=pari?s.indexOf(pari[0]):s.length,cima=pari?X[s[ip-1]]:null;
  function vere(id){return X[id].ord.filter(function(t){return !RISERVE[t.n]})}
  s.forEach(function(id,i){if(X[id].R.spar&&i<ip-1&&s[i+1])spareggio(X[id],X[s[i+1]].sfida,X[s[i+1]])});
  if(pari){
    var k0=P.unica?0:1; /* unica (Australia): sale al massimo una; altrimenti salgono tutte le vincitrici e si sfidano le seconde */
    if(k0)pari.forEach(function(id){X[id].su=[vere(id)[0]]});
    if(cima.R.spar){
      var vr=pari.map(function(id){return vere(id)[k0]}),fr=secca(c,pari[0],k0?"Finale tra le seconde":"Finale regionale",vr[0],vr[1],true,"rigori");
      pari.forEach(function(id){X[id].gare.push(fr)});
      if(fr.vince){var xr=X[pari[vr.indexOf(fr.vince)]];
        if(k0)spareggio(cima,fr.vince,xr);
        else{var lo=cima.ord.filter(function(t){return FERME.indexOf(t.n)<0}),gs=doppia(c,cima.id,"Spareggio tra le serie",lo[lo.length-1],fr.vince,"piazzata");
          if(gs.vince){cima.gare.push(gs);xr.gare.push(gs);if(gs.vince===fr.vince){cima.giu=[lo[lo.length-1]];xr.su=[fr.vince]}}}}
    }
  }
  /* se la prima squadra arriva nella serie della sua squadra B, questa retrocede al posto della meno peggio tra le retrocesse */
  function cedi(x,arrivi){arrivi.forEach(function(t){x.ord.forEach(function(b){if(RISERVE[b.n]===t.n&&x.giu.indexOf(b)<0){
    var li=x.ord.filter(function(y){return x.giu.indexOf(y)>=0&&x.ceduta.indexOf(y)<0}),via=li.filter(function(y){return !RISERVE[y.n]})[0]||li[0];x.ceduta.push(b);
    x.giu=x.giu.filter(function(y){return y!==via}).concat([b])}})})} /* ceduta = squadre B già costrette a uscire: non si salvano al posto di un'altra */
  s.forEach(function(id,i){if(X[id].R.riserve&&i&&i<ip)cedi(X[id],X[s[i-1]].giu)});
  if(c.attesa)return; /* il resto dipende da gare ancora da giocare */
  if(pari){if(F)regionali();return}
  function regionali(){
    /* va = dove finisce ogni club che arriva in un campionato affiancato: chi scende dalla serie sopra e chi entra da fuori, finché ogni campionato è pieno */
    var va={},arr={},usati={},E1=[],r=gen(W,p,"fuori");pari.forEach(function(id){arr[id]=[]});
    cima.giu.forEach(function(t){var id=regione(P,t.n)||pari.slice().sort(function(a,b){return arr[a].length-arr[b].length||pari.indexOf(a)-pari.indexOf(b)})[0];arr[id].push(t);va[t.n]=id});
    pari.forEach(function(id){if(X[id].R.riserve)cedi(X[id],arr[id])});
    var cand=W.fuori[p].map(function(t){return {t:t,z:E.forza(t)+5*(r()+r()-1)}}).sort(function(a,b){return b.z-a.z}).map(function(c){return c.t});
    pari.forEach(function(id){var x=X[id],qui={},n=arr[id].length;
      x.ord.forEach(function(t){if(x.su.indexOf(t)<0&&x.giu.indexOf(t)<0){qui[t.n]=1;n++}});arr[id].forEach(function(t){qui[t.n]=1});
      function prendi(libero){cand.forEach(function(t){if(n>=x.ord.length||usati[t.n]||qui[RISERVE[t.n]]||!libero&&regione(P,t.n)&&regione(P,t.n)!==id)return;usati[t.n]=1;va[t.n]=id;E1.push(t.n);n++})}
      prendi(false);prendi(true)});
    scrivi();F.entrate[p]=E1;F.va=F.va||{};F.va[p]=va;
  }
  function scrivi(){s.forEach(function(id){var x=X[id];F.leghe[id]={su:x.su.map(nome),giu:x.giu.map(nome),gare:x.gare.map(function(g){return {nome:g.nome,a:g.a,b:g.b,ris:g.ris,nota:g.nota,v:g.v}})};if(x.eu)F.leghe[id].eu=x.eu.n;if(x.camp)F.leghe[id].camp=x.camp[0].n})}
  /* chi sale dalle serie non simulate: le più forti, con un po' di sorte; le squadre B solo se la prima squadra non gioca lì */
  var u=X[ult],r=gen(W,p,"fuori"),ultima={};
  u.ord.forEach(function(t){if(u.su.indexOf(t)<0)ultima[t.n]=1});if(s.length>1)X[s[s.length-2]].giu.forEach(function(t){ultima[t.n]=1});
  var cand=W.fuori[p].map(function(t){return {t:t,z:E.forza(t)+5*(r()+r()-1)}}).sort(function(a,b){return b.z-a.z}).map(function(c){return c.t});
  if(u.R.entranoB)cand=cand.filter(function(t){return RISERVE[t.n]}).concat(cand.filter(function(t){return !RISERVE[t.n]}));
  cand.slice(0,u.giu.length+1).forEach(function(t){ultima[t.n]=1});cand=cand.filter(function(t){return !ultima[RISERVE[t.n]]});
  if(u.R.spar){var k=u.R.giu,terza=cand[k];if(spareggio(u,terza,null))cand=cand.slice(0,k).concat([terza])}
  if(c.attesa||!F)return;
  if(u.R.riserve)cedi(u,cand.slice(0,u.giu.length));
  scrivi();
  F.entrate[p]=cand.slice(0,u.giu.length).map(nome);
}
function nome(t){return t.n}
/* il livello medio di ogni paese si muove negli anni: W.der[c] = [spostamento dal livello di partenza, spinta dell'ultimo anno].
   La spinta dura (SPINTA) e nasce per metà dal caso e per metà da come sono andati i suoi club in Europa rispetto agli anni prima (solo caso nei primi 4 anni: lo storico vero non è paragonabile); TORNA è il richiamo verso il livello di partenza.
   La media di tutti i paesi resta ferma. Restituisce di quanto cambia quest'anno ogni paese. Da chiamare dopo Coppe.fine, che aggiorna il ranking */
/* ---- ondate (chieste dall'utente il 26 dicembre 2026) ---- ogni tanto in un paese un gruppo di club della prima serie sale o scende insieme per qualche stagione. Vale per tutti i paesi con un campionato nel gioco.
   W.ond = [{p: paese, s: 1 o -1, a: estati che restano, c: [[club, punti a estate]]}], una per paese. Spostano la forza prevista, cioè l'ambizione sul mercato, mai la squadra dell'utente;
   il blasone segue piano, quindi a ondata finita il richiamo del blasone riporta indietro una parte. Le positive toccano meno i primi due, per non allargare il divario.
   Il paese intero si sposta di conseguenza (deriva). Restituisce {spinte per club, spostamento medio per paese} */
var OND={P:.12,ANNI:[2,4],PUNTI:[1.5,3.5]};
function onde(W){
  var o={club:{},paese:{}},io=W.mio&&W.mio.n;W.ond=(W.ond||[]).filter(function(x){return x.a>0});
  Object.keys(PIRAMIDI).forEach(function(p){
    var r=gen(W,p,"ondate"),x=W.ond.filter(function(y){return y.p===p})[0],T=W.leghe[PIRAMIDI[p].serie[0]].teams;
    if(!x&&r()<OND.P){
      var s=r()<.5?-1:1,n=Math.min(2+Math.floor(4*r()),Math.floor(T.length/4)),l=T.slice().sort(function(a,b){return E.forza(b)-E.forza(a)}).map(function(t,i){return {n:t.n,k:r()/(s>0&&i<2?.35:i<T.length*.6?1:.5)}}).filter(function(y){return y.n!==io}).sort(function(a,b){return a.k-b.k}).slice(0,n);
      if(l.length)W.ond.push(x={p:p,s:s,a:OND.ANNI[0]+Math.floor((OND.ANNI[1]-OND.ANNI[0]+1)*r()),c:l.map(function(y){return [y.n,Math.round(10*(OND.PUNTI[0]+(OND.PUNTI[1]-OND.PUNTI[0])*r()))/10]})})}
    if(!x)return;x.a--;var k=PIRAMIDI[p].c,m=0;x.c.forEach(function(y){if(y[0]===io)return;o.club[y[0]]=x.s*y[1];if(T.some(function(t){return t.n===y[0]}))m+=x.s*y[1]/T.length});o.paese[k]=m});
  return o;
}
var DER={SPINTA:.4,TORNA:.25,SD:1.8,MAX:8};
/* ---- traino (chiesto dall'utente il 26 dicembre 2026) ---- nelle nazioni oltre il posto DA del ranking i turni superati in Europa alzano piano tutto il campionato; chi ne supera meno di quanto ci si aspetta dalla forza del suo campionato scende.
   Attesa = retta dei turni superati quell'anno secondo la forza media del campionato, tra le sole piccole. Provate e scartate: la media semplice (premia chi è già forte) e il posto nel ranking (il traino si spegne appena la nazione sale).
   La somma tra tutte resta zero: se no salirebbero tutte insieme. W.tra[c] = di quanto si è spostato il livello a cui il paese tende; ogni anno se ne perde una parte (TIENE), quindi per restare su bisogna continuare a vincere. Restituisce {d: spostamento dell'anno, g: le piccole di quest'anno} */
var TRA={DA:33,K:1.8,TIENE:.9,MAX:20,MIN:.5};
function traino(W){
  var T=W.tra=W.tra||{},ed=W.eu&&W.eu.ed,o={},R={d:o,g:[]},x={},g=[],m=0,z=0,a=0,b=0;if(!ed)return R;
  Coppe.ranking(W).naz.forEach(function(y,i){if(i>=TRA.DA&&y.c!=="RUS"&&y.c!=="LIE"){g.push(y.c);x[y.c]=0}});
  ed.turni.forEach(function(b){if(b.t!=="SP")b.g.forEach(function(q){var c=q.v&&ed.naz[q.v];if(x[c]!==undefined)x[c]+=b.c==="C4"?.25:1})}); /* un turno della quarta coppa vale un quarto, come i suoi punti nel ranking */
  g.forEach(function(c){m+=x[c]/g.length});var f={},h;Object.keys(PIRAMIDI).forEach(function(p){f[PIRAMIDI[p].c]=media(W.leghe[PIRAMIDI[p].serie[0]].teams.map(E.forza))});g.forEach(function(c){if(f[c]===undefined)f[c]=media(W.eu.est[c].map(E.forza))});
  h=media(g.map(function(c){return f[c]}));g.forEach(function(c){a+=(f[c]-h)*x[c];b+=(f[c]-h)*(f[c]-h)});var su=0,giu=0;
  g.forEach(function(c){x[c]-=Math.max(TRA.MIN,m+(b?a/b:0)*(f[c]-h));if(x[c]>0)su+=x[c];else giu-=x[c]}); /* attesa minima MIN: chi non supera turni non guadagna mai, e un turno ogni tanto non basta */
  g.forEach(function(c){x[c]*=su&&giu?(su+giu)/2/(x[c]>0?su:giu):0}); /* tanto sale chi sale, tanto scende chi scende */ /* turni in più o in meno dell'attesa: somma zero */
  Object.keys(T).concat(g).forEach(function(c){if(o[c]===undefined){o[c]=-(T[c]||0);T[c]=Math.max(-TRA.MAX,Math.min(TRA.MAX,TRA.TIENE*(T[c]||0)+(x[c]===undefined?0:TRA.K*x[c])));z+=T[c]}});
  for(var c in o){if(x[c]!==undefined)T[c]-=z/g.length;T[c]=Math.round(1000*T[c])/1000;o[c]+=T[c]}
  R.g=g;return R;
}
function deriva(W,ond,tra){
  var D=W.der=W.der||{},c=Object.keys(PIRAMIDI).map(function(p){return PIRAMIDI[p].c}).concat(W.eu?Object.keys(W.eu.est):[]),o={},m=0;
  c.forEach(function(k){var d=D[k]||[0,0],r=gen(W,k,"deriva"),z=W.eu&&W.eu.naz[k],x=E.gauss(r),y=E.gauss(r);
    if(z&&W.anno>=4&&!(tra&&tra.g.indexOf(k)>=0)){ /* per le piccole i risultati contano già nel traino */var a=media(z.slice(0,4));if(a>0)y=Math.max(-2,Math.min(2,(z[4]-a)/Math.max(3,.3*a)))}
    var v=DER.SPINTA*d[1]+DER.SD*Math.SQRT1_2*(x+y);D[k]=[d[0],v];o[k]=v-DER.TORNA*d[0]+(ond&&ond.paese[k]||0);m+=o[k]/c.length});
  c.forEach(function(k){var u=Math.max(-DER.MAX,Math.min(DER.MAX,D[k][0]+o[k]-m));o[k]=u-D[k][0];D[k]=[Math.round(1000*u)/1000,Math.round(1000*D[k][1])/1000]});
  return o;
}
/* tetto: 110 punti interni sono 100 di Overall. Da TETTO[0] in su la forza si comprime ogni anno e non arriva mai a TETTO[1]: niente dominio totale. Vale anche per il blasone, non per la squadra dell'utente, la cui forza viene dalla rosa */
var TETTO=[96,110];
function sotto(x){var a=TETTO[0],l=TETTO[1]-a;return x>a?a+l*Math.tanh((x-a)/l):x}
function tetto(t){var f=E.forza(t),b=t.blas;if(f>TETTO[0])E.sposta(t,sotto(f)-f);if(b!==undefined)t.blas=sotto(b)}
/* passa all'annata successiva: scambi tra le serie, evoluzione delle forze, livello dei paesi che si sposta piano */
function prossima(W,LEGHE){
  if(!W.fine)return false;
  var F=W.fine,A=Coppe.fine(W,LEGHE),ond=onde(W),tra=traino(W),der=deriva(W,ond,tra);Object.keys(tra.d).forEach(function(c){der[c]=(der[c]||0)+tra.d[c]});
  if(W.eu)Object.keys(W.eu.est).forEach(function(c){W.eu.est[c].forEach(function(t){E.sposta(t,der[c])})});
  var sor={};Object.keys(W.leghe).forEach(function(id){var T=W.leghe[id].teams,P=[],z;classifica(W,LEGHE,id).forEach(function(x){P[x.i]=x.pt});z=E.sorpresa(T.map(E.forza),P);T.forEach(function(t,i){sor[t.n]=z[i]})});
  Object.keys(PIRAMIDI).forEach(function(p){
    var s=PIRAMIDI[p].serie,tutte={},r=gen(W,p,"evoluzione"),dove={};
    s.forEach(function(id){W.leghe[id].teams.forEach(function(t){tutte[t.n]=t;dove[t.n]=id})});
    W.fuori[p].forEach(function(t){tutte[t.n]=t;dove[t.n]=""});
    var pari=PIRAMIDI[p].pari||[],ip=pari.length?s.indexOf(pari[0]):s.length,va=F.va&&F.va[p]||{};
    s.forEach(function(id,i){if(i)F.leghe[id].su.forEach(function(n){dove[n]=s[Math.min(i,ip)-1]});F.leghe[id].giu.forEach(function(n){dove[n]=i>=ip?"":va[n]||s[i+1]||""})});
    F.entrate[p].forEach(function(n){dove[n]=va[n]||s[s.length-1]});
    var nuove={};Object.keys(tutte).sort().forEach(function(n){var x=sor[n],k=LEGHE[s[0]].scossa;nuove[n]=E.evolve(tutte[n],r,{SHOCK:x===undefined?k:k*Math.sqrt(1-RISULTATI*RISULTATI)});if(x!==undefined){var b=nuove[n].blas;E.sposta(nuove[n],k*RISULTATI*x);nuove[n].blas=b;nuove[n].sor=Math.round(100*x)/100}else delete nuove[n].sor;if(ond.club[n]){var bo=nuove[n].blas;E.sposta(nuove[n],ond.club[n]);nuove[n].blas=bo}});
    function in_(id){return Object.keys(nuove).filter(function(n){return dove[n]===id}).map(function(n){return nuove[n]})}
    s.forEach(function(id){W.leghe[id].teams=in_(id)});W.fuori[p]=in_("");
    W.rif[p]+=der[PIRAMIDI[p].c];var d=W.rif[p]-media(W.leghe[s[0]].teams.map(E.forza));
    Object.keys(nuove).forEach(function(n){E.sposta(nuove[n],d)});
    /* freno (solo dove la lega ha un divario massimo): neopromosse deboli e media tenuta ferma gonfiano le grandi anno dopo anno.
       Se le forze della prima serie sono più sparse del divario di partenza, ogni squadra si riavvicina alla media in proporzione. Il blasone non si tocca */
    var mx=LEGHE[s[0]].divario,T=W.leghe[s[0]].teams.filter(function(t){return !W.mio||t.n!==W.mio.n}); /* la squadra dell'utente ha la forza della sua rosa e non deve frenare le altre */
    if(mx){var v=Math.sqrt(media(T.map(function(t){return Math.pow(E.forza(t)-W.rif[p],2)})));if(v>mx)T.forEach(function(t){var b=t.blas;E.sposta(t,(mx/v-1)*(E.forza(t)-W.rif[p]));t.blas=b})}
    Object.keys(nuove).forEach(function(n){tetto(nuove[n])})});
  if(W.eu)Object.keys(W.eu.est).forEach(function(c){W.eu.est[c].forEach(tetto)});
  W.anno++;avvia(W,LEGHE);Coppe.poi(W,A);return true;
}
/* controlla un salvataggio letto da file: restituisce null se va bene, altrimenti il motivo */
function controlla(W,LEGHE){
  function num(x){return typeof x==="number"&&isFinite(x)}
  function int(x){return num(x)&&x===Math.floor(x)&&x>=0}
  function sq(t){return t&&typeof t.n==="string"&&t.n.length<60&&typeof t.tag==="string"&&["attAbs","difAbs","qualAbs","qr","fa","fd"].every(function(k){return num(t[k])})&&(t.blas===undefined||num(t.blas))&&(t.oa===undefined||num(t.oa)&&num(t.od))}
  try{
    if(!W||W.v!==VERSIONE)return "versione del salvataggio non riconosciuta";
    if(!int(W.seed)||!int(W.anno)||!int(W.sett)||W.sett>SETT||!Array.isArray(W.albo))return "dati generali non validi";
    var ids=Object.keys(REGOLE);
    if(Object.keys(W.leghe).sort().join()!==ids.slice().sort().join())return "leghe diverse da quelle del gioco";
    for(var i=0;i<ids.length;i++){var l=W.leghe[ids[i]],n=LEGHE[ids[i]].teams.length;
      if(l.teams.length!==n||!l.teams.every(sq)||!int(l.played)||l.cal.length!==E.giornate(n,LEGHE[ids[i]].formula)||(l.gr!==undefined&&(l.gr.length!==n||!l.gr.every(function(x){return int(x)&&x<4})))||l.played>l.cal.length||l.sett.length!==l.cal.length||!l.sett.every(int))return "lega "+ids[i]+" non valida";
      for(var g=0;g<l.cal.length;g++)if((l.cal[g].length!==n/2&&(!LEGHE[ids[i]].formula||l.cal[g].length>n/2||!l.cal[g].length&&g<=l.played))||!l.cal[g].every(function(m){return int(m.h)&&int(m.a)&&m.h<n&&m.a<n&&(g>=l.played||int(m.gh)&&int(m.ga))}))return "calendario "+ids[i]+" non valido";}
    if(W.der!==undefined&&!(W.der&&Object.keys(W.der).every(function(c){return Array.isArray(W.der[c])&&W.der[c].length===2&&W.der[c].every(num)}))||W.tra!==undefined&&!(W.tra&&typeof W.tra==="object"&&Object.keys(W.tra).every(function(c){return num(W.tra[c])&&Math.abs(W.tra[c])<40}))||W.reali!==undefined&&W.reali!==1)return "dati generali non validi";
    for(var p in PIRAMIDI)if(!num(W.rif[p])||!W.fuori[p].every(sq))return "squadre fuori dalle serie non valide";
    if(!W.albo.every(function(a){return int(a.anno)&&ids.every(function(id){var c=a.c[id];return c===undefined||typeof c[0]==="string"&&int(c[1])&&typeof c[2]==="string"&&int(c[3])})}))return "albo d'oro non valido";
    if(W.sp!==undefined){var spe=Sp.controlla(W,Coppe.indice(W));if(spe)return spe}
    if((W.sett===SETT)!==!!W.fine)return "fine stagione non valida";
    if(W.fine){var ts=function(a){return Array.isArray(a)&&a.every(function(x){return typeof x==="string"})};
      if(!ids.every(function(id){var f=W.fine.leghe[id];return ts(f.su)&&ts(f.giu)&&[f.eu,f.camp].every(function(z){return z===undefined||W.leghe[id].teams.some(function(t){return t.n===z})})&&f.gare.every(function(g){return ts([g.nome,g.a,g.b,g.ris,g.nota,g.v])})})||!Object.keys(PIRAMIDI).every(function(p){return ts(W.fine.entrate[p])}))return "fine stagione non valida"}
    return Coppe.controlla(W);
  }catch(e){return "file incompleto o danneggiato"}
}
Coppe.usa({livello:livello,gen:gen,inForma:inForma,PIRAMIDI:PIRAMIDI,RISERVE:RISERVE,classifica:classifica});
return {livello:livello,regione:regione,inferiore:inferiore,SETT:SETT,PRIMA:PRIMA,ULTIMA:ULTIMA,mezza:mezza,quando:quando,inData:inData,SOSTE:SOSTE,gen:gen,turno:turno,PIRAMIDI:PIRAMIDI,REGOLE:REGOLE,settimane:settimane,nuovo:nuovo,aggiorna:aggiorna,RISERVE:RISERVE,settimana:settimana,classifica:classifica,prossima:prossima,controlla:controlla,inForma:inForma};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./spareggi.js"):Spareggi);
if(typeof module!=="undefined")module.exports=World;
