// Tara per ogni lega: mu (media gol) e ampiezza k degli scarti, sui dati dell'ultima stagione completa
process.env.TARA="1"; // leagues.js: senza SMORZA
const E=require("./engine.js"), build=require("./leagues.js"), fs=require("fs");
if(process.env.SIGMA)E.config({SIGMA:+process.env.SIGMA});
// formule con fase finale divisa: si tara su andata e ritorno, come i dati veri (nella fase finale le forti giocano tra loro e i punti si avvicinano)
const tara=()=>{const L=build();for(const k in L)if(/^(poule|seiotto|tregiri)$/.test(L[k].formula))delete L[k].formula;return L};
const FULL={ // punti finali ultima stagione completa
  BRA_A:[82,75,72,63,60,58,56,53,53,52,49,47,47,44,44,44,43,41,32,25],
  BRA_B:[73,71,66,65,62,61,59,58,58,57,53,51,48,47,46,44,43,35,29,15],
  ITA_A:[87,76,73,71,70,69,59,56,54,50,49,45,45,43,42,41,38,34,21,18],
  ITA_B:[82,81,76,72,59,55,51,49,46,46,46,44,44,42,41,41,40,37,35,35],
  SMR:[73,72,70,62,57,49,46,42,37,35,32,31,22,16,11,7],
  ENG_1:[85,78,71,65,60,57,54,53,53,52,52,49,49,47,45,44,41,39,22,20],
  ENG_2:[95,84,83,80,80,73,71,69,65,64,64,62,60,60,58,57,55,55,53,52,53,47,52,18],
  ENG_3:[103,91,77,77,75,75,74,73,67,65,63,63,60,60,59,56,54,53,53,52,49,42,41,35],
  ENG_4:[87,86,82,81,80,79,78,76,75,68,67,66,65,62,61,53,53,52,49,43,41,40,39,36]}; // San Marino 2025-26 al netto delle penalizzazioni
// dispersione tipica dei punti su più stagioni (una stagione sola è troppo rumorosa)
const TYPICAL={BRA_A:13.7,BRA_B:12.4,ITA_A:18.5,ITA_B:13.1,SMR:null,ENG_1:18.2,ENG_2:15.9,ENG_3:17.3,ENG_4:14.0}; // Inghilterra: media reale 2023-24..2025-26 // Serie B: media reale 2022-23..2025-26 // Serie A: media reale 2022-23..2025-26 // San Marino: una sola stagione disponibile // Brasile: media reale 2023..2026
const GPM={BRA_A:2.62,BRA_B:2.30,ITA_A:2.74,ITA_B:2.62,SMR:2.82,ENG_1:2.85,ENG_2:2.58,ENG_3:2.60,ENG_4:2.68}; // gol/partita: Italia e Brasile media pesata stagione in corso (1) e scorsa (0,5); Inghilterra media di più stagioni complete
// Paesi di eur_data.js: ricavati dalle classifiche di eur_data.js. Punti dell'ultima stagione completa, dispersione media di tre stagioni,
// gol/partita come per l'Italia (stagione in corso 1, scorsa 0,5)
{const X=require("./eur_data.js"),sd0=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
const FORMULE=tara();for(const id of [...new Set(Object.keys(X).map(k=>k.slice(0,5)))]){const r=y=>(X[id+"_"+y]||X[id+"_26"]).rows,g=y=>r(y).reduce((s,t)=>s+t[2],0),p=y=>r(y).reduce((s,t)=>s+t[1],0)/2;
  FULL[id]=r(26).map(t=>t[4]);
  // se il numero di giornate è cambiato (Belgio 30 -> 34, Turchia 38 -> 34) la dispersione dei punti si riporta a quelle di oggi: cresce poco meno che in proporzione
  const G=E.gareMedie(r(27).length,(FORMULE[id]||{}).formula),q=y=>Math.pow(G/(p(y)*2/r(y).length),.8);
  TYPICAL[id]=+([26,25,24].reduce((s,y)=>s+sd0(r(y).map(t=>t[4]))*q(y),0)/3).toFixed(1);
  // dal Portogallo in poi: media semplice di quattro stagioni, perché mezza stagione anomala sposta troppo (Eredivisie 2026-27: 3,64 gol contro 3,11 in sei anni)
  const y=/^(ESP|GER|FRA)/.test(id)?[[27,1],[26,.5]]:[[27,1],[26,1],[25,1],[24,1]];GPM[id]=+(y.reduce((s,[a,w])=>s+w*g(a),0)/y.reduce((s,[a,w])=>s+w*p(a),0)).toFixed(2);}}
TYPICAL.WAL_2=TYPICAL.WAL_3=12.5; // le prime tre del 2025-26, salite, e le ultime non ci sono più: la classifica vera è più larga del campionato di oggi
TYPICAL.BRA_D=TYPICAL.BRA_C; // della D ci sono solo gironi diversi, non una classifica comune
{const X=require("./ita_c.js");FULL.ITA_C=X.PUNTI;TYPICAL.ITA_C=X.SD;GPM.ITA_C=X.GOL;}
const sd=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
function apply(lg,k,mu){
  const L=JSON.parse(JSON.stringify(lg));L.mu=mu;
  L.teams.forEach(t=>{t.att*=k;t.dif*=k;t.attAbs=L.level+t.att;t.difAbs=L.level+t.dif;});return L;}
function muFor(lg,k){ // media gol attesa con mu=1, poi riscala
  const L=apply(lg,k,1);let s=0,n=0;
  L.teams.forEach((h,i)=>L.teams.forEach((a,j)=>{if(i!==j){const e=E.expected(h,a,{mu:1,homeRatio:L.homeRatio});s+=e[0]+e[1];n++;}}));
  return GPM[lg.id]/(s/n)/Math.exp(E.SIGMA*E.SIGMA/(E.SC*E.SC));} // corregge il rialzo da forma stagionale
function simSd(lg,k,seeds){
  const L=apply(lg,k,muFor(lg,k));
  return E.montecarlo(L,seeds,4242).sd;}
let OLD={};try{OLD=JSON.parse(fs.readFileSync(__dirname+"/calib.json"))}catch(e){}
const L=tara(),out={};
// SOLO=ESP,GER,FRA node calibrate.js -> tara solo quelle leghe e lascia le altre come sono
const SOLO=process.env.SOLO?process.env.SOLO.split(","):null;
for(const id of Object.keys(L)){
  if(SOLO&&!SOLO.some(p=>id.startsWith(p))){if(OLD[id])out[id]=OLD[id];continue;}
  const last=sd(FULL[id]), target=TYPICAL[id]||+last.toFixed(1);let lo=0.5,hi=2.5;
  for(let it=0;it<14;it++){const mid=(lo+hi)/2;if(simSd(L[id],mid,200)<target)lo=mid;else hi=mid;}
  const m=(lo+hi)/2,kOld=(OLD[id]&&OLD[id].k)||1,k=+(kOld*m).toFixed(3);
  // correzione finale della media gol simulando davvero (rallentamento sulle goleade, saturazione)
  let mu=muFor(L[id],m); for(let it=0;it<2;it++){const g=E.montecarlo(apply(L[id],m,mu),300,777).gpm; mu*=GPM[id]/g;} mu=+mu.toFixed(4);
  out[id]={k,m:+m.toFixed(3),mu,sdTarget:target,sdLast:+last.toFixed(1)};
  console.log(id,"sd tipica",target,"ultima",last.toFixed(1),"-> molt",m.toFixed(3),"ampiezza",k,"mu",mu,"(sd con k=1:",simSd(L[id],1,200).toFixed(1)+")");
}
fs.writeFileSync(__dirname+"/calib.json",JSON.stringify(out));
