// Quanto rimescola la classifica: reale (stagioni consecutive) vs simulatore
const E=require("./engine.js"),L=require("./leagues.js")();
const S={ // punti finali Serie A (Juve 22-23 senza penalizzazione: 72)
 s23:{Napoli:90,Lazio:74,Inter:72,Milan:70,Atalanta:64,Roma:63,Juventus:72,Fiorentina:56,Bologna:54,Torino:53,Monza:52,Udinese:46,Sassuolo:45,Empoli:43,Salernitana:42,Lecce:36,Spezia:31,"Hellas Verona":31,Cremonese:27,Sampdoria:19},
 s24:{Inter:94,Milan:75,Juventus:71,Atalanta:69,Bologna:68,Roma:63,Lazio:61,Fiorentina:60,Torino:53,Napoli:53,Genoa:49,Monza:45,"Hellas Verona":38,Lecce:38,Udinese:37,Cagliari:36,Empoli:36,Frosinone:35,Sassuolo:30,Salernitana:17},
 s25:{Napoli:82,Inter:81,Atalanta:74,Juventus:70,Roma:69,Fiorentina:65,Lazio:65,Milan:63,Bologna:62,Como:49,Torino:44,Udinese:44,Genoa:43,"Hellas Verona":37,Cagliari:36,Parma:36,Lecce:34,Empoli:31,Venezia:29,Monza:18},
 s26:{Inter:87,Napoli:76,Roma:73,Como:71,Milan:70,Juventus:69,Atalanta:59,Bologna:56,Lazio:54,Udinese:50,Sassuolo:49,Torino:45,Parma:45,Cagliari:43,Fiorentina:42,Genoa:41,Lecce:38,Cremonese:34,"Hellas Verona":21,Pisa:18}};
const sd=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
function rank(o){const k=Object.keys(o).sort((a,b)=>o[b]-o[a]);const r={};k.forEach((n,i)=>r[n]=i+1);return r}
function spear(a,b){const ks=Object.keys(a).filter(k=>k in b);const ra={},rb={};ks.slice().sort((x,y)=>a[y]-a[x]).forEach((k,i)=>ra[k]=i);ks.slice().sort((x,y)=>b[y]-b[x]).forEach((k,i)=>rb[k]=i);
 const n=ks.length;let d=0;ks.forEach(k=>d+=(ra[k]-rb[k])**2);return 1-6*d/(n*(n*n-1))}
console.log("REALE: variazione punti tra stagioni consecutive (squadre rimaste in A)");
let allD=[],sp=[];
[["s23","s24"],["s24","s25"],["s25","s26"]].forEach(([a,b])=>{const ks=Object.keys(S[a]).filter(k=>k in S[b]);const d=ks.map(k=>S[b][k]-S[a][k]);allD.push(...d);sp.push(spear(S[a],S[b]));
 const big=ks.map(k=>[k,S[b][k]-S[a][k]]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,3).map(x=>x[0]+" "+(x[1]>0?"+":"")+x[1]).join(", ");
 console.log(`  ${a}->${b}: dev.std variazione ${sd(d).toFixed(1)} punti, correlazione di rango ${spear(S[a],S[b]).toFixed(2)} | più grandi: ${big}`)});
console.log(`  media: dev.std ${sd(allD).toFixed(1)}, rango ${(sp.reduce((x,y)=>x+y)/sp.length).toFixed(2)}`);

// SIMULATORE: due stagioni indipendenti con le stesse forze = variazione "da sola fortuna + forma"
function sim(sigma,N){const lg=L.ITA_A,n=20,rng=E.mulberry32(5),seasons=[];
 for(let s=0;s<N;s++){const r=E.montecarlo(lg,1,Math.floor(rng()*1e9),sigma);} // warm
 const pts=[];for(let s=0;s<N;s++){const tm=E.seasonForm(lg.teams,rng,sigma),cal=E.schedule(n,rng),ms=[];
  for(const r of cal)for(const x of r){const e=E.expected(tm[x.h],tm[x.a],{mu:lg.mu,homeRatio:lg.homeRatio});const sc=E.sampleScore(e[0],e[1],rng,undefined,undefined,E.edge(tm[x.h],tm[x.a]));ms.push({h:x.h,a:x.a,gh:sc[0],ga:sc[1]})}
  const st=E.standings(n,ms,"ITA"),p={};st.forEach(o=>p[lg.teams[o.i].n]=o.pt);pts.push(p)}
 const d=[],spr=[];for(let s=0;s+1<N;s+=2){const a=pts[s],b=pts[s+1];Object.keys(a).forEach(k=>d.push(b[k]-a[k]));spr.push(spear(a,b))}
 // per squadra: dev std punti in una stagione
 const per={};lg.teams.forEach(t=>{const v=pts.map(p=>p[t.n]);per[t.n]=sd(v)});
 return {sdD:sd(d),rho:spr.reduce((x,y)=>x+y)/spr.length,perTeam:sd(Object.values(per))?Object.values(per).reduce((x,y)=>x+y)/20:0}}
console.log("\nSIMULATORE (stesse forze, due stagioni indipendenti):");
for(const sg of [6,4,3,0]){const r=sim(sg,600);console.log(`  forma stagionale ${sg}: dev.std variazione ${r.sdD.toFixed(1)} punti, correlazione di rango ${r.rho.toFixed(2)}, dev.std punti di una squadra in una stagione ${r.perTeam.toFixed(1)}`)}
