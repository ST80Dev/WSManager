// Costruisce la configurazione delle leghe da ratings.json (usato dal test e dal build)
const R=require("./ratings.json");
let BL={squadre:{}};try{BL=require("./blasone.json")}catch(e){}
/* prime serie: chi è lontano dal suo blasone oltre LONTANO punti (una stagione di grazia o una disastrosa) vi si riavvicina di QUOTA della parte in più, al massimo MASSIMO punti. Le altre squadre non si toccano */
const LONTANO=4,QUOTA=.4,MASSIMO=6;
function verso(l){const f=t=>.4*(t.attAbs+t.difAbs)/2+.6*t.qualAbs,
  s=x=>Math.sign(x)*Math.min(MASSIMO,Math.max(0,QUOTA*(Math.abs(x)-LONTANO)));
  l.teams.forEach(t=>{if(t.blas===undefined)return;const d=s(t.blas-f(t));["att","dif","qual","attAbs","difAbs","qualAbs"].forEach(k=>t[k]+=d)})}
/* correzioni volute dall'utente, in punti di attacco e difesa: il blasone resta quello storico, così il vantaggio può calare negli anni. PSG (23 dicembre 2026): la misura, fatta solo sul campionato, lo dava 13° club; ClubElo, che conta anche le coppe, 5°. Ora vale quanto la sua rosa vera. Con questa aggiunta ALLUNGO.FRA in coppe.js è più basso */
/* Slavia Praha (23 dicembre 2026): i risultati recenti sono un'eccezione, la misura la dava pari al Siviglia; resta la prima ceca, poco sopra lo Sparta */
/* Como (24 dicembre 2026): 8° per la misura, ma 5° nella classifica vera dopo 16 giornate e con la terza rosa della Serie A */
/* campionati in cui le più forti sono avvicinate alle altre: quota che resta della distanza dalla media, per forza e blasone; il livello scende di conseguenza. Singapore (chiesto dall'utente il 30 dicembre 2026). La tara (calibrate.js) lavora senza, sui risultati veri */
const SMORZA={SGP_1:.4};
const AGGIUNTE={"Paris Saint-Germain":[10,4],"Slavia Praha":[-5,-5],"Como":[3,3]};
let CAL={};try{CAL=require("./calib.json")}catch(e){}
const META={
  BRA_A:{name:"Série A",country:"Brasile",season:"2026",rule:"BRA",mu:1.30,homeRatio:1.45,
    zones:[{to:7,cls:"z1",label:"Libertadores"},{to:13,cls:"z2",label:"Sudamericana"}],relFrom:17,playout:null,
    real:{season:"2026",gpm:2.66,champ:82,last:25},
    tags:{"Flamengo":"RJ","Palmeiras":"SP","Athletico Paranaense":"PR","Bahia":"BA","Fluminense":"RJ","Cruzeiro":"MG","Atlético Mineiro":"MG","Santos":"SP","Coritiba":"PR","Red Bull Bragantino":"SP","Botafogo":"RJ","São Paulo":"SP","Vitória":"BA","Corinthians":"SP","Mirassol":"SP","Grêmio":"RS","Vasco da Gama":"RJ","Internacional":"RS","Remo":"PA","Chapecoense":"SC"}},
  BRA_B:{name:"Série B",country:"Brasile",season:"2026",rule:"BRA",mu:1.13,homeRatio:1.45,
    zones:[{to:2,cls:"z1",label:"Promozione diretta"},{to:6,cls:"z2",label:"Playoff promozione"}],relFrom:17,playout:null,
    real:{season:"2026",gpm:2.35,champ:73,last:15},
    tags:{"Criciúma":"SC","Novorizontino":"SP","Juventude":"RS","Vila Nova":"GO","Fortaleza":"CE","CRB":"AL","Atlético Goianiense":"GO","Sport":"PE","Náutico":"PE","Operário Ferroviário":"PR","Athletic":"MG","Goiás":"GO","Cuiabá":"MT","São Bernardo":"SP","Botafogo-SP":"SP","Avaí":"SC","Ceará":"CE","Londrina":"PR","América Mineiro":"MG","Ponte Preta":"SP"}},
  ITA_A:{name:"Serie A",country:"Italia",season:"2026-27",rule:"ITA",mu:1.27,homeRatio:1.18,
    zones:[{to:4,cls:"z1",label:"Champions League"},{to:6,cls:"z2",label:"Europa League"},{to:7,cls:"z3",label:"Conference League"}],relFrom:18,playout:null,
    real:{season:"2025-26",gpm:2.43,champ:87,last:18},
    tags:{"Inter":"MI","Lazio":"RM","Roma":"RM","Cagliari":"CA","Milan":"MI","Juventus":"TO","Como":"CO","Napoli":"NA","Frosinone":"FR","Atalanta":"BG","Sassuolo":"MO","Torino":"TO","Lecce":"LE","Bologna":"BO","Udinese":"UD","Monza":"MB","Genoa":"GE","Parma":"PR","Fiorentina":"FI","Venezia":"VE"}},
  ITA_B:{name:"Serie B",country:"Italia",season:"2026-27",rule:"ITA",mu:1.29,homeRatio:1.25,
    zones:[{to:2,cls:"z1",label:"Promozione diretta"},{to:8,cls:"z2",label:"Playoff promozione"}],relFrom:18,playout:[16,17],
    real:{season:"2025-26",gpm:2.56,champ:82,last:35},
    tags:{"Palermo":"PA","Mantova":"MN","Modena":"MO","Südtirol":"BZ","Ascoli":"AP","Avellino":"AV","Pisa":"PI","Benevento":"BN","Hellas Verona":"VR","Cesena":"FC","Padova":"PD","Arezzo":"AR","Empoli":"FI","Virtus Entella":"GE","Cremonese":"CR","Vicenza":"VI","Carrarese":"MS","Sampdoria":"GE","Catanzaro":"CZ","Juve Stabia":"NA"}}
};
META.ITA_C={name:"Serie C",country:"Italia",season:"2026-27",rule:"ITA",mu:1.2,homeRatio:1.15, // fattore campo: 662 gare di C 2025-27
    zones:[{to:3,cls:"z1",label:"Promozione diretta"},{to:7,cls:"z2",label:"Playoff promozione"}],relFrom:19,playout:[17,18],
    real:{season:"2025-26",gpm:2.37,champ:89,last:23},
    tags:{}};
META.SMR={name:"Campionato",country:"San Marino",season:"2026-27",rule:"ITA",mu:1.41,homeRatio:1.05,
    zones:[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:3,cls:"z3",label:"Conference League (preliminari)"}],relFrom:99,playout:null,
    real:{season:"2025-26",gpm:2.82,champ:73,last:7},
    tags:{}};
const ENGZ={promo:(d,p)=>[{to:d,cls:"z1",label:"Promozione diretta"},{to:p,cls:"z2",label:"Playoff promozione"}]};
META.ENG_1={name:"Premier League",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.4,homeRatio:1.2,
    zones:[{to:4,cls:"z1",label:"Champions League"},{to:6,cls:"z2",label:"Europa League"},{to:7,cls:"z3",label:"Conference League"}],relFrom:18,playout:null,
    real:{season:"2025-26",gpm:2.75,champ:85,last:20},tags:{}};
META.ENG_2={name:"Championship",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.3,homeRatio:1.26,
    zones:ENGZ.promo(2,8),relFrom:22,playout:null,real:{season:"2025-26",gpm:2.61,champ:95,last:18},tags:{}};
META.ENG_3={name:"League One",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.3,homeRatio:1.22,
    zones:ENGZ.promo(2,6),relFrom:21,playout:null,real:{season:"2025-26",gpm:2.63,champ:103,last:35},tags:{}};
META.ENG_4={name:"League Two",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.3,homeRatio:1.21,
    zones:ENGZ.promo(3,7),relFrom:23,playout:null,real:{season:"2025-26",gpm:2.58,champ:87,last:36},tags:{}};
// Spagna, Germania, Francia. Fattore campo dai tabelloni 2021-2026 (gol in casa / fuori). spar = posto dello spareggio contro la serie sotto
const EUR=(name,country,rule,mu,homeRatio,zones,relFrom,spar)=>({name,country,season:"2026-27",rule,mu,homeRatio,zones,relFrom,playout:spar?[spar,spar]:null,playoutNome:spar?"Spareggio salvezza":null,tags:{}});
const EU3=(a,b,c)=>[{to:a,cls:"z1",label:"Champions League"},{to:b,cls:"z2",label:"Europa League"},{to:c,cls:"z3",label:"Conference League"}];
const SPA3=[{to:2,cls:"z1",label:"Promozione diretta"},{to:3,cls:"z2",label:"Spareggio promozione"}];
META.ESP_1=EUR("La Liga","Spagna","ITA",1.3,1.30,EU3(4,6,7),18);
META.ESP_2=EUR("Segunda División","Spagna","ITA",1.2,1.35,ENGZ.promo(2,6),19);
META.GER_1=EUR("Bundesliga","Germania","ENG",1.5,1.27,EU3(4,6,7),17,16);
META.GER_2=EUR("2. Bundesliga","Germania","ENG",1.5,1.23,SPA3,17,16);
META.GER_3=EUR("3. Liga","Germania","ENG",1.5,1.20,SPA3,17);
META.FRA_1=EUR("Ligue 1","Francia","ENG",1.4,1.20,[{to:3,cls:"z1",label:"Champions League"},{to:4,cls:"z4",label:"Champions League (preliminari)"},{to:6,cls:"z2",label:"Europa League"},{to:7,cls:"z3",label:"Conference League"}],17,16);
META.FRA_2=EUR("Ligue 2","Francia","ENG",1.2,1.20,ENGZ.promo(2,5),17,16);
// terza e quarta serie del Brasile: venti squadre e 38 giornate. La D vera ha 96 squadre in gironi: qui le venti arrivate più avanti nel 2026
{const Z=[{to:2,cls:"z1",label:"Promozione"},{to:6,cls:"z2",label:"Spareggi promozione"}];
META.BRA_C=EUR("Série C","Brasile","BRA",1.13,1.4,Z,17);META.BRA_D=EUR("Série D","Brasile","BRA",1.17,1.4,Z,17);META.BRA_C.season=META.BRA_D.season="2026";}
// Portogallo e Olanda. Fattore campo misurato su 2021-2026 (studi/partita/campo.py e campo_wiki.py). Zone europee secondo i posti usati in coppe.js
META.POR_1=EUR("Primeira Liga","Portogallo","ITA",1.3,1.21,[{to:2,cls:"z1",label:"Champions League"},{to:3,cls:"z4",label:"Champions League (preliminari)"},{to:5,cls:"z2",label:"Europa League"},{to:6,cls:"z3",label:"Conference League"}],17,16);
META.POR_2=EUR("Liga Portugal 2","Portogallo","ITA",1.2,1.14,SPA3,17,16);
META.NED_1=EUR("Eredivisie","Olanda","ENG",1.5,1.23,[{to:1,cls:"z1",label:"Champions League"},{to:2,cls:"z4",label:"Champions League (preliminari)"},{to:4,cls:"z2",label:"Europa League"},{to:8,cls:"z3",label:"Playoff per la Conference League"}],17,16);
// Turchia, Belgio, Polonia, Norvegia, Arabia Saudita: solo la prima serie. Fattore campo 2021-2026 da football-data.co.uk (Arabia: tabelloni di Wikipedia)
META.TUR_1=EUR("Süper Lig","Turchia","ITA",1.4,1.26,[{to:1,cls:"z1",label:"Champions League"},{to:2,cls:"z4",label:"Champions League (preliminari)"},{to:4,cls:"z2",label:"Europa League"},{to:5,cls:"z3",label:"Conference League"}],16);
META.BEL_1=EUR("Pro League","Belgio","BRA",1.4,1.23,[{to:1,cls:"z1",label:"Champions League"},{to:2,cls:"z4",label:"Champions League (preliminari)"},{to:4,cls:"z2",label:"Europa League"},{to:5,cls:"z3",label:"Conference League"}],17);
META.POL_1=EUR("Ekstraklasa","Polonia","ITA",1.35,1.29,[{to:2,cls:"z4",label:"Champions League (preliminari)"},{to:3,cls:"z2",label:"Europa League"},{to:5,cls:"z3",label:"Conference League"}],16);
META.NOR_1=Object.assign(EUR("Eliteserien","Norvegia","ENG",1.5,1.31,[{to:2,cls:"z4",label:"Champions League (preliminari)"},{to:4,cls:"z2",label:"Europa League"},{to:5,cls:"z3",label:"Conference League"}],15,14),{season:"2026"});
META.KSA_1=EUR("Saudi Pro League","Arabia Saudita","ITA",1.45,1.15,[{to:5,cls:"z1",label:"Champions League asiatica"},{to:7,cls:"z2",label:"Champions League Two asiatica"}],16);
{ // formule con gironi o fase finale: engine.js, FORME
const Z=(cl,p,el,co)=>[cl&&{to:cl,cls:"z1",label:"Champions League"},{to:p,cls:"z4",label:"Champions League (preliminari)"},{to:el,cls:"z2",label:"Europa League"},{to:co,cls:"z3",label:"Conference League"}].filter(Boolean),F=(k,f,...a)=>{META[k]=Object.assign(EUR(...a),{formula:f})};
F("CZE_1","poule","Chance Liga","Rep. Ceca","ITA",1.4,1.28,Z(1,2,4,5),16,15);
F("GRE_1","seiotto","Super League","Grecia","ITA",1.25,1.21,Z(0,2,4,5),13);
F("AUT_1","tregiri","Bundesliga","Austria","ITA",1.4,1.16,Z(0,2,3,5),12);
F("SCO_1","tregiri","Premiership","Scozia","ENG",1.4,1.32,Z(0,2,3,5),12,11);
F("DEN_1","tregiri","Superliga","Danimarca","ENG",1.45,1.14,Z(0,1,2,4),11);
F("CRO_1","quattro","HNL","Croazia","ITA",1.3,1.25,Z(0,1,2,4),10,9); // fattore campo stimato
F("SUI_1","tregiri","Super League","Svizzera","ENG",1.5,1.24,Z(0,1,2,4),12,11);
F("SWE_1","poule","Allsvenskan","Svezia","ENG",1.4,1.23,Z(0,1,2,4),15,14);
F("EST_1","quattro","Meistriliiga","Estonia","ITA",1.55,1.16,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],10,9); // dieci squadre, 36 giornate: formula vera
F("LTU_1","quattro","A Lyga","Lituania","ITA",1.3,1.20,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],10,9);
F("LVA_1","quattro","Virsliga","Lettonia","ITA",1.45,1.17,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],10,9);
F("WAL_1","poule","Cymru Premier","Galles","ENG",1.5,1.16,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],15,14);
F("WAL_2","poule","Cymru North","Galles","ENG",1.73,1.25,[{to:1,cls:"z1",label:"Promozione"},{to:2,cls:"z2",label:"Finale tra le seconde e spareggio"}],15); // campo: 1,47 e 1,09 nei due gironi
F("WAL_3","poule","Cymru South","Galles","ENG",1.53,1.25,[{to:1,cls:"z1",label:"Promozione"},{to:2,cls:"z2",label:"Finale tra le seconde e spareggio"}],15);
F("MLT_1","tregiri","Premier League","Malta","ITA",1.3,1.0,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],11);
F("NIR_1","tregiri","Premiership","Irlanda del Nord","ENG",1.4,1.25,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],12,11);
F("NIR_2","poule","Championship nordirlandese","Irlanda del Nord","ENG",1.5,1.08,[{to:1,cls:"z1",label:"Promozione"},{to:2,cls:"z2",label:"Spareggio promozione"}],15);
F("FRO_1","quattro","Premier League","Fær Øer","ENG",1.55,1.11,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],9);
F("MNE_1","quattro","Prva Liga","Montenegro","ITA",1.15,1.2,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],10,9);
F("LUX_1","poule","BGL Ligue","Lussemburgo","ENG",1.5,1.14,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],15,14);
F("MDA_1","cinque","Super Liga","Moldavia","ITA",1.4,1.21,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],8,7);
F("KOS_1","quattro","Superliga","Kosovo","ITA",1.3,1.3,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],9);
F("MKD_1","quattro","Prva Liga","Macedonia del Nord","ENG",1.4,1.25,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:3,cls:"z3",label:"Conference League (preliminari)"}],9);
F("IRL_1","quattro","Premier Division","Irlanda","ENG",1.25,1.35,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],10,9);
F("ALB_1","quattro","Kategoria Superiore","Albania","ITA",1.15,1.15,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],9);
F("BIH_1","quattro","Premier Liga","Bosnia ed Erzegovina","ITA",1.15,1.33,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],9);
F("ISL_1","tregiri","Besta deild","Islanda","ENG",1.8,1.3,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],11);
F("FIN_1","tregiri","Veikkausliiga","Finlandia","ENG",1.48,1.13,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],12,11);
F("SVN_1","quattro","PrvaLiga","Slovenia","ITA",1.45,1.19,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:4,cls:"z3",label:"Conference League (preliminari)"}],10,9);
F("SVK_1","tregiri","Niké liga","Slovacchia","ITA",1.46,1.13,[{to:1,cls:"z4",label:"Champions League (preliminari)"},{to:2,cls:"z2",label:"Europa League"},{to:4,cls:"z3",label:"Conference League"}],12,11);
F("BUL_1","seiotto","Parva Liga","Bulgaria","ITA",1.2,1.24,[{to:1,cls:"z4",label:"Champions League (preliminari)"},{to:2,cls:"z2",label:"Europa League"},{to:4,cls:"z3",label:"Conference League"}],14,13);
F("ROU_1","poule","SuperLiga","Romania","ITA",1.29,1.4,[{to:1,cls:"z4",label:"Champions League (preliminari)"},{to:2,cls:"z2",label:"Europa League"},{to:4,cls:"z3",label:"Conference League"}],15,14);
F("HUN_1","tregiri","Nemzeti Bajnokság","Ungheria","ITA",1.5,1.1,[{to:1,cls:"z4",label:"Champions League (preliminari)"},{to:2,cls:"z2",label:"Europa League"},{to:4,cls:"z3",label:"Conference League"}],12,11);
F("CYP_1","seiotto","First Division","Cipro","ITA",1.35,1.22,[{to:1,cls:"z4",label:"Champions League (preliminari)"},{to:2,cls:"z2",label:"Europa League"},{to:4,cls:"z3",label:"Conference League"}],12);
F("UKR_1","poule","Premier Liga","Ucraina","ITA",1.25,1.11,[{to:1,cls:"z4",label:"Champions League (preliminari)"},{to:2,cls:"z2",label:"Europa League"},{to:4,cls:"z3",label:"Conference League"}],15,14);
META.JPN_1=EUR("J1 League","Giappone","ENG",1.28,1.24,[{to:4,cls:"z1",label:"Champions League asiatica"},{to:8,cls:"z2",label:"Champions League Two asiatica"}],18);
META.JPN_2=EUR("J2 League","Giappone","ENG",1.32,1.16,ENGZ.promo(2,6),18);
F("AUS_1","tregiri","A-League","Australia","ENG",1.42,1.18,[{to:3,cls:"z1",label:"Champions League asiatica"},{to:7,cls:"z2",label:"Champions League Two asiatica"}],99,12); // vere: 26 giornate e finali; promozione e retrocessione inventate (chieste dall'utente)
F("AUS_2","poule","NPL Nuovo Galles del Sud","Australia","ENG",1.45,1.1,[{to:1,cls:"z1",label:"Finale regionale, poi spareggio con la A-League"}],15);
F("AUS_3","seiotto","NPL Victoria","Australia","ENG",1.57,1.1,[{to:1,cls:"z1",label:"Finale regionale, poi spareggio con la A-League"}],12);
META.AUS_1.playoutNome="Spareggio con la vincente dei campionati regionali";
F("SGP_1","cinque","Premier League","Singapore","ENG",1.8,1.02,[{to:1,cls:"z2",label:"Champions League Two asiatica"}],99);
F("BOL_1","poule","División Profesional","Bolivia","BRA",1.68,1.5,[{to:2,cls:"z1",label:"Copa Libertadores"},{to:4,cls:"z2",label:"Copa Sudamericana"}],16,15);
F("CHI_1","poule","Liga de Primera","Cile","BRA",1.37,1.38,[{to:2,cls:"z1",label:"Copa Libertadores"},{to:5,cls:"z2",label:"Copa Sudamericana"}],15);
F("URU_1","poule","Liga AUF","Uruguay","BRA",1.18,1.21,[{to:3,cls:"z1",label:"Copa Libertadores"},{to:6,cls:"z2",label:"Copa Sudamericana"}],14);
F("PAR_1","tregiri","Copa de Primera","Paraguay","BRA",1.22,1.15,[{to:3,cls:"z1",label:"Copa Libertadores"},{to:6,cls:"z2",label:"Copa Sudamericana"}],11);
F("AND_1","quattro","Primera Divisió","Andorra","ITA",1.35,1.05,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:3,cls:"z3",label:"Conference League (preliminari)"}],10,9); // fattore campo stimato: si gioca su pochi campi comuni
F("GIB_1","tregiri","Football League","Gibilterra","ITA",1.75,1.02,[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:3,cls:"z3",label:"Conference League (preliminari)"}],99); // fattore campo stimato: uno stadio per tutti. Nessuna retrocessione
F("SRB_1","seiotto","SuperLiga","Serbia","ITA",1.3,1.20,Z(0,1,2,4),13);
F("ARG_1","gironi","Liga Profesional","Argentina","ENG",1.1,1.31,[{to:6,cls:"z1",label:"Libertadores e playoff scudetto"},{to:12,cls:"z2",label:"Sudamericana e playoff scudetto"},{to:16,cls:"z3",label:"Playoff scudetto"}],29);
F("USA_1","gironi","MLS","Stati Uniti","BRA",1.5,1.36,[{to:8,cls:"z1",label:"Champions Cup e playoff scudetto"},{to:16,cls:"z3",label:"Playoff scudetto"}],99); // nessuna retrocessione
META.NOR_1.formula="poule";META.ARG_1.season=META.USA_1.season=META.SWE_1.season=META.EST_1.season=META.LTU_1.season=META.FRO_1.season=META.IRL_1.season=META.ISL_1.season=META.FIN_1.season=META.LVA_1.season=META.BOL_1.season=META.CHI_1.season=META.URU_1.season=META.PAR_1.season=META.AUS_2.season=META.AUS_3.season="2026";
F("NOR_2","poule","OBOS-ligaen","Norvegia","ENG",1.6,1.2,[{to:2,cls:"z1",label:"Promozione"},{to:5,cls:"z2",label:"Playoff promozione"}],15,14);
F("NOR_3","seiotto","2. divisjon, girone 1","Norvegia","ENG",1.7,1.25,[{to:1,cls:"z1",label:"Promozione"},{to:2,cls:"z2",label:"Finale tra le seconde e spareggio"}],13);
F("NOR_4","seiotto","2. divisjon, girone 2","Norvegia","ENG",1.7,1.25,[{to:1,cls:"z1",label:"Promozione"},{to:2,cls:"z2",label:"Finale tra le seconde e spareggio"}],13);
META.NOR_2.season=META.NOR_3.season=META.NOR_4.season="2026";
META.USA_1.gironi=["Eastern Conference","Western Conference"];META.USA_1.est=["Atlanta United","Charlotte","Chicago Fire","FC Cincinnati","Columbus Crew","D.C. United","Inter Miami","Montréal","Nashville SC","New England Revolution","New York City","New York Red Bulls","Orlando City","Philadelphia Union","Toronto FC"];
}
// freno: i divari di forza non superano quelli di partenza (world.js, prossima); senza, la prima squadra si gonfiava anno dopo anno
for(const k of ["ESP_1","GER_1","FRA_1","POR_1","NED_1","ARG_1","USA_1"])META[k].freno=1;
META.SGP_1.freno=1;META.SUI_1.freno=1.4;META.ALB_1.freno=1.8; // un po' di spazio: la storia vera è dominata da una o due squadre
META.NED_2=EUR("Eerste Divisie","Olanda","ENG",1.5,1.25,ENGZ.promo(2,8),99); // nessuna retrocessione
{const X=require("./eur_data.js");for(const id of Object.keys(META))if(X[id+"_26"]){const r=X[id+"_26"].rows,p=r.map(t=>t[4]);
  META[id].real={season:/^(NOR|ARG|USA|SWE|EST|LTU|LVA|FRO|IRL|ISL|FIN|JPN|AUS_[23]|BOL|CHI|URU|PAR)/.test(id)?"2025":"2025-26",gpm:+(2*r.reduce((s,t)=>s+t[2],0)/r.reduce((s,t)=>s+t[1],0)).toFixed(2),champ:Math.max(...p),last:Math.min(...p)};}}
// forma stagionale per lega: in Serie B le rose cambiano molto e l'incertezza è più alta
const SIG=Object.assign({BRA_A:4,BRA_B:4,BRA_C:4,BRA_D:4,ITA_A:4,ITA_B:6,ITA_C:5,SMR:4,ENG_1:5,ENG_2:4,ENG_3:5,ENG_4:4,ESP_1:4,ESP_2:5,GER_1:4,GER_2:5,GER_3:5,FRA_1:4,FRA_2:5,POR_1:4,POR_2:5,NED_1:4,NED_2:5,TUR_1:4,BEL_1:4,POL_1:4,NOR_1:4,NOR_2:5,NOR_3:5,NOR_4:5,KSA_1:4,CZE_1:4,GRE_1:4,AUT_1:4,SCO_1:4,DEN_1:4,CRO_1:4,SRB_1:4,ARG_1:4,USA_1:4,SUI_1:4,SWE_1:4,EST_1:4,LTU_1:4,LVA_1:4,BOL_1:4,CHI_1:4,URU_1:4,PAR_1:4,SGP_1:4,JPN_1:4,JPN_2:5,AUS_1:4,AUS_2:5,AUS_3:5,CYP_1:4,UKR_1:4,SVK_1:4,BUL_1:4,ROU_1:4,HUN_1:4,BIH_1:4,ISL_1:4,FIN_1:4,SVN_1:4,KOS_1:4,MKD_1:4,IRL_1:4,ALB_1:4,MNE_1:4,LUX_1:4,MDA_1:4,WAL_1:4,WAL_2:5,WAL_3:5,MLT_1:4,NIR_1:4,NIR_2:5,FRO_1:4,AND_1:4,GIB_1:4},process.env.SIGB?{ITA_B:+process.env.SIGB}:{},process.env.SIGE?JSON.parse(process.env.SIGE):{});
// scossa = variazione casuale della forza tra una stagione e l'altra (vedi evolve in engine.js e decenni.js); Spagna, Portogallo e Olanda 2,4: con il freno, il valore che si avvicina di più alla storia vera (studi/europa/dominio.js)
const SRCLBL={BRA_A_25:"Série A 2025",BRA_B_25:"Série B 2025",BRA_C_25:"Série C 2025",BRA_D_25:"Série D 2025",ITA_A_26:"Serie A 25-26",ITA_B_26:"Serie B 25-26",ENG_1_26:"Premier 25-26",ENG_2_26:"Championship 25-26",ENG_3_26:"League One 25-26",ENG_4_26:"League Two 25-26",ESP_1_26:"La Liga 25-26",ESP_2_26:"Segunda 25-26",GER_1_26:"Bundesliga 25-26",GER_2_26:"2. Bundesliga 25-26",GER_3_26:"3. Liga 25-26",FRA_1_26:"Ligue 1 25-26",FRA_2_26:"Ligue 2 25-26",POR_1_26:"Primeira Liga 25-26",POR_2_26:"Liga Portugal 2 25-26",NED_1_26:"Eredivisie 25-26",NED_2_26:"Eerste Divisie 25-26",TUR_1_26:"Süper Lig 25-26",BEL_1_26:"Pro League 25-26",POL_1_26:"Ekstraklasa 25-26",NOR_1_26:"Eliteserien 2025",NOR_2_26:"OBOS-ligaen 2025",NOR_3_26:"2. divisjon 2025",NOR_4_26:"2. divisjon 2025",KSA_1_26:"Saudi Pro League 25-26",CZE_1_26:"Chance Liga 25-26",GRE_1_26:"Super League 25-26",AUT_1_26:"Bundesliga 25-26",SCO_1_26:"Premiership 25-26",DEN_1_26:"Superliga 25-26",CRO_1_26:"HNL 25-26",SRB_1_26:"SuperLiga 25-26",ARG_1_26:"Liga Profesional 2025",USA_1_26:"MLS 2025",SUI_1_26:"Super League 25-26",SWE_1_26:"Allsvenskan 2025",EST_1_26:"Meistriliiga 2025",LTU_1_26:"A Lyga 2025",LVA_1_26:"Virsliga 2025",BOL_1_26:"División Profesional 25-26",CHI_1_26:"Liga de Primera 25-26",URU_1_26:"Liga AUF 25-26",PAR_1_26:"Copa de Primera 25-26",SGP_1_26:"Premier League 25-26",JPN_1_26:"J1 League 2025",JPN_2_26:"J2 League 2025",AUS_1_26:"A-League 25-26",AUS_2_26:"NPL 2025",AUS_3_26:"NPL 2025",CYP_1_26:"First Division 25-26",UKR_1_26:"Premier Liga 25-26",SVK_1_26:"Niké liga 25-26",BUL_1_26:"Parva Liga 25-26",ROU_1_26:"SuperLiga 25-26",HUN_1_26:"Nemzeti Bajnokság 25-26",BIH_1_26:"Premier Liga 25-26",ISL_1_26:"Besta deild 2025",FIN_1_26:"Veikkausliiga 2025",SVN_1_26:"PrvaLiga 25-26",KOS_1_26:"Superliga 25-26",MKD_1_26:"Prva Liga 25-26",IRL_1_26:"Premier Division 2025",ALB_1_26:"Kategoria Superiore 25-26",MNE_1_26:"Prva Liga 25-26",LUX_1_26:"BGL Ligue 25-26",MDA_1_26:"Super Liga 25-26",WAL_1_26:"Cymru Premier 25-26",WAL_2_26:"Cymru North 25-26",WAL_3_26:"Cymru South 25-26",MLT_1_26:"Premier League 25-26",NIR_1_26:"Premiership 25-26",NIR_2_26:"Championship 25-26",FRO_1_26:"Premier League 2025",AND_1_25:"Primera Divisió 24-25",GIB_1_26:"Football League 25-26"};
function build(){
  const out={};
  for(const k of Object.keys(META)){
    const m=META[k],r=R[k];
    out[k]=Object.assign({},m,{id:k,sigma:SIG[k],scossa:k.startsWith("BRA")?2.8:/^(ESP|POR|NED)/.test(k)?2.4:3.4,level:r.level,k:r.k,gap:r.gap,mu:(CAL[k]&&CAL[k].mu)||m.mu,teams:r.teams.map(t=>({
      n:t.n,tag:m.tags[t.n]||"",att:t.att,dif:t.dif,attAbs:r.level+t.att,difAbs:r.level+t.dif,
      qual:t.qual,qr:t.qr,blas:(BL.squadre[k]||{})[t.n],qualAbs:r.level+t.qual,gcur:t.gcur,gprev:t.gprev,older:t.older||0,prev:t.prev?SRCLBL[t.prev]:null,curLbl:k==="SMR"||k==="AND_1"?"2025-26":null,lg:k}))});
    if(/_(1|A)$/.test(k))verso(out[k]);
    for(const t of out[k].teams)if(AGGIUNTE[t.n]){const [a,d]=AGGIUNTE[t.n],q=(a+d)/2;t.att+=a;t.attAbs+=a;t.dif+=d;t.difAbs+=d;t.qual+=q;t.qualAbs+=q}
    if(SMORZA[k]&&!process.env.TARA){const T=out[k].teams,q=1-SMORZA[k],u=T.reduce((a,t)=>a+.2*(t.attAbs+t.difAbs)+.6*t.qualAbs,0)/T.length,ab=["attAbs","difAbs","qualAbs"];
      T.forEach(t=>{const d=q*Math.max(0,.2*(t.attAbs+t.difAbs)+.6*t.qualAbs-u);ab.forEach(x=>{t[x]-=d});if(t.blas!==undefined)t.blas-=q*Math.max(0,t.blas-u)});
      const n=T.reduce((a,t)=>a+.2*(t.attAbs+t.difAbs)+.6*t.qualAbs,0)/T.length;out[k].level=+(out[k].level+n-u).toFixed(2);T.forEach(t=>{t.att=t.attAbs-out[k].level;t.dif=t.difAbs-out[k].level;t.qual=t.qualAbs-out[k].level})}
    if(m.freno){const v=out[k].teams.map(t=>.4*(t.attAbs+t.difAbs)/2+.6*t.qualAbs),u=v.reduce((a,b)=>a+b,0)/v.length;out[k].divario=+(m.freno*Math.sqrt(v.reduce((a,x)=>a+(x-u)**2,0)/v.length)).toFixed(2)}
    delete out[k].tags;
  }
  return out;
}
module.exports=build;
