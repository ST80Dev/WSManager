// Costruisce la configurazione delle 4 leghe da ratings.json (usato dal test e dal build)
const R=require("./ratings.json");
let BL={squadre:{}};try{BL=require("./blasone.json")}catch(e){}
let CAL={};try{CAL=require("./calib.json")}catch(e){}
const META={
  BRA_A:{name:"Série A",country:"Brasile",season:"2026",rule:"BRA",mu:1.30,homeRatio:1.45,
    zones:[{to:5,cls:"z1",label:"Libertadores"},{to:11,cls:"z2",label:"Sudamericana"}],relFrom:17,playout:null,
    real:{season:"2026",gpm:2.66,champ:82,last:25},
    tags:{"Flamengo":"RJ","Palmeiras":"SP","Athletico Paranaense":"PR","Bahia":"BA","Fluminense":"RJ","Cruzeiro":"MG","Atlético Mineiro":"MG","Santos":"SP","Coritiba":"PR","Red Bull Bragantino":"SP","Botafogo":"RJ","São Paulo":"SP","Vitória":"BA","Corinthians":"SP","Mirassol":"SP","Grêmio":"RS","Vasco da Gama":"RJ","Internacional":"RS","Remo":"PA","Chapecoense":"SC"}},
  BRA_B:{name:"Série B",country:"Brasile",season:"2026",rule:"BRA",mu:1.13,homeRatio:1.45,
    zones:[{to:2,cls:"z1",label:"Promozione diretta"},{to:6,cls:"z2",label:"Playoff promozione"}],relFrom:17,playout:null,
    real:{season:"2026",gpm:2.35,champ:73,last:15},
    tags:{"Criciúma":"SC","Novorizontino":"SP","Juventude":"RS","Vila Nova":"GO","Fortaleza":"CE","CRB":"AL","Atlético Goianiense":"GO","Sport":"PE","Náutico":"PE","Operário Ferroviário":"PR","Athletic":"MG","Goiás":"GO","Cuiabá":"MT","São Bernardo":"SP","Botafogo-SP":"SP","Avaí":"SC","Ceará":"CE","Londrina":"PR","América Mineiro":"MG","Ponte Preta":"SP"}},
  ITA_A:{name:"Serie A",country:"Italia",season:"2026-27",rule:"ITA",mu:1.27,homeRatio:1.18,
    zones:[{to:4,cls:"z1",label:"Champions League"},{to:5,cls:"z2",label:"Europa League"},{to:6,cls:"z3",label:"Conference League"}],relFrom:18,playout:null,
    real:{season:"2025-26",gpm:2.43,champ:87,last:18},
    tags:{"Inter":"MI","Lazio":"RM","Roma":"RM","Cagliari":"CA","Milan":"MI","Juventus":"TO","Como":"CO","Napoli":"NA","Frosinone":"FR","Atalanta":"BG","Sassuolo":"MO","Torino":"TO","Lecce":"LE","Bologna":"BO","Udinese":"UD","Monza":"MB","Genoa":"GE","Parma":"PR","Fiorentina":"FI","Venezia":"VE"}},
  ITA_B:{name:"Serie B",country:"Italia",season:"2026-27",rule:"ITA",mu:1.29,homeRatio:1.25,
    zones:[{to:2,cls:"z1",label:"Promozione diretta"},{to:8,cls:"z2",label:"Playoff promozione"}],relFrom:18,playout:[16,17],
    real:{season:"2025-26",gpm:2.56,champ:82,last:35},
    tags:{"Palermo":"PA","Mantova":"MN","Modena":"MO","Südtirol":"BZ","Ascoli":"AP","Avellino":"AV","Pisa":"PI","Benevento":"BN","Hellas Verona":"VR","Cesena":"FC","Padova":"PD","Arezzo":"AR","Empoli":"FI","Virtus Entella":"GE","Cremonese":"CR","Vicenza":"VI","Carrarese":"MS","Sampdoria":"GE","Catanzaro":"CZ","Juve Stabia":"NA"}}
};
META.SMR={name:"Campionato",country:"San Marino",season:"2026-27",rule:"ITA",mu:1.41,homeRatio:1.05,
    zones:[{to:1,cls:"z1",label:"Champions League (preliminari)"},{to:11,cls:"z2",label:"Playoff Conference League"}],relFrom:99,playout:null,
    real:{season:"2025-26",gpm:2.82,champ:73,last:7},
    tags:{}};
const ENGZ={promo:(d,p)=>[{to:d,cls:"z1",label:"Promozione diretta"},{to:p,cls:"z2",label:"Playoff promozione"}]};
META.ENG_1={name:"Premier League",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.4,homeRatio:1.2,
    zones:[{to:4,cls:"z1",label:"Champions League"},{to:5,cls:"z2",label:"Europa League"},{to:6,cls:"z3",label:"Conference League"}],relFrom:18,playout:null,
    real:{season:"2025-26",gpm:2.75,champ:85,last:20},tags:{}};
META.ENG_2={name:"Championship",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.3,homeRatio:1.2,
    zones:ENGZ.promo(2,8),relFrom:22,playout:null,real:{season:"2025-26",gpm:2.61,champ:95,last:18},tags:{}};
META.ENG_3={name:"League One",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.3,homeRatio:1.2,
    zones:ENGZ.promo(2,6),relFrom:21,playout:null,real:{season:"2025-26",gpm:2.63,champ:103,last:35},tags:{}};
META.ENG_4={name:"League Two",country:"Inghilterra",season:"2026-27",rule:"ENG",mu:1.3,homeRatio:1.2,
    zones:ENGZ.promo(3,7),relFrom:23,playout:null,real:{season:"2025-26",gpm:2.58,champ:87,last:36},tags:{}};
// forma stagionale per lega: in Serie B le rose cambiano molto e l'incertezza è più alta
const SIG=Object.assign({BRA_A:4,BRA_B:4,ITA_A:4,ITA_B:6,SMR:4,ENG_1:5,ENG_2:4,ENG_3:5,ENG_4:4},process.env.SIGB?{ITA_B:+process.env.SIGB}:{},process.env.SIGE?JSON.parse(process.env.SIGE):{});
// scossa = variazione casuale della forza tra una stagione e l'altra (vedi evolve in engine.js e decenni.js)
const SRCLBL={BRA_A_25:"Série A 2025",BRA_B_25:"Série B 2025",ITA_A_26:"Serie A 25-26",ITA_B_26:"Serie B 25-26",ENG_1_26:"Premier 25-26",ENG_2_26:"Championship 25-26",ENG_3_26:"League One 25-26",ENG_4_26:"League Two 25-26"};
function build(){
  const out={};
  for(const k of Object.keys(META)){
    const m=META[k],r=R[k];
    out[k]=Object.assign({},m,{id:k,sigma:SIG[k],scossa:k.startsWith("BRA")?2.8:3.4,level:r.level,k:r.k,gap:r.gap,mu:(CAL[k]&&CAL[k].mu)||m.mu,teams:r.teams.map(t=>({
      n:t.n,tag:m.tags[t.n]||"",att:t.att,dif:t.dif,attAbs:r.level+t.att,difAbs:r.level+t.dif,
      qual:t.qual,qr:t.qr,blas:(BL.squadre[k]||{})[t.n],qualAbs:r.level+t.qual,gcur:t.gcur,gprev:t.gprev,older:t.older||0,prev:t.prev?SRCLBL[t.prev]:null,curLbl:k==="SMR"?"2025-26":null,lg:k}))});
    delete out[k].tags;
  }
  return out;
}
module.exports=build;
