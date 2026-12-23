// Quanto le nostre forze schiacciano o allargano le grandi di ogni paese rispetto a ClubElo: valori per ALLUNGO in src/coppe.js.
// Per le squadre sopra la media della prima serie: distanza ClubElo (10 Elo = 1 punto) divisa per la nostra. Uso: node allungo.js [squadre considerate=8]
"use strict";
const R=require("../../src/ratings.json"),C=require("./clubelo_2026-12-21.json"),n=+(process.argv[2]||8);
const P={ENG:"England",ITA:"Italy",ESP:"Spain",GER:"Germany",FRA:"France",POR:"Portugal",NED:"Netherlands",TUR:"Turkey",BEL:"Belgium",POL:"Poland",NOR:"Norway"};
for(const c in P){const id=R[c+"_1"]?c+"_1":c+"_A",T=R[id].teams.map(t=>.4*(t.att+t.dif)/2+.6*t.qual).sort((a,b)=>b-a),e=C[P[c]]["1"],m=e.sq.reduce((s,x)=>s+x[1],0)/e.sq.length,E=e.sq.map(x=>(x[1]-m)/10).sort((a,b)=>b-a);
  const s=a=>a.slice(0,n).filter(x=>x>0).reduce((x,y)=>x+y,0);console.log(c,"allungo",(s(E)/s(T)).toFixed(2)," nostre",T.slice(0,5).map(x=>x.toFixed(1)).join(" "),"| Elo/10",E.slice(0,5).map(x=>x.toFixed(1)).join(" "))}
