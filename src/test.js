const E=require("./engine.js"), L=require("./leagues.js")();
// calendario
const rng=E.mulberry32(7);const cal=E.schedule(20,rng);const pr={};let ok=true;
cal.forEach(g=>{const s=new Set();g.forEach(m=>{pr[m.h+"-"+m.a]=(pr[m.h+"-"+m.a]||0)+1;if(s.has(m.h)||s.has(m.a))ok=false;s.add(m.h);s.add(m.a)})});
console.log("calendario ok:",ok&&Object.keys(pr).length===380&&Object.values(pr).every(v=>v===1));
// avulsa: A,B,C a pari punti
const ms=[{h:0,a:1,gh:1,ga:0},{h:1,a:0,gh:0,ga:0},{h:2,a:0,gh:3,ga:0},{h:0,a:2,gh:0,ga:0},{h:1,a:2,gh:2,ga:0},{h:2,a:1,gh:0,ga:0}];
console.log("avulsa:",E.standings(3,ms,"ITA").map(t=>t.i+":"+t.pt+"/"+t.hp+"/"+t.hd).join(" "));
for(const k of Object.keys(L)){
  const lg=L[k],t0=Date.now(),mc=E.montecarlo(lg,1000,99);
  console.log(`\n${k} (${Date.now()-t0}ms) gol/p ${mc.gpm.toFixed(2)} [reale ${lg.real.gpm}]  1/X/2 ${(mc.hw*100).toFixed(0)}/${(mc.dr*100).toFixed(0)}/${(mc.aw*100).toFixed(0)}  campione ${mc.champ.toFixed(1)} (${mc.champLo}-${mc.champHi}) [reale ${lg.real.champ}]  ultima ${mc.last.toFixed(1)} [reale ${lg.real.last}]`);
  console.log(mc.teams.slice(0,4).map(t=>lg.teams[t.i].n+" "+(t.title*100).toFixed(0)+"%").join(", "));
}
const a=L.ITA_A.teams.find(t=>t.n==="Inter"),b=L.BRA_A.teams.find(t=>t.n==="Flamengo"),c=L.ITA_B.teams.find(t=>t.n==="Palermo"),d=L.ITA_A.teams.find(t=>t.n==="Lecce");
function vs(H,A){const e=E.expected(H,A,{mu:Math.sqrt(1.27*1.30),neutral:true});const o=E.outcome(e[0],e[1]);console.log(H.n,"-",A.n,e.map(x=>x.toFixed(2)).join("-"),(o.p1*100).toFixed(0),(o.px*100).toFixed(0),(o.p2*100).toFixed(0))}
vs(a,b);vs(c,d);
