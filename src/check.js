const E=require("./engine.js");if(process.env.SIGMA)E.config({SIGMA:+process.env.SIGMA});
const L=require("./leagues.js")(),lg=L[process.env.LG||"ITA_A"],sg=lg.sigma!==undefined?lg.sigma:E.SIGMA;
const rng=E.mulberry32(77),N=1000,pts=[];const sd=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length;return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
function spear(a,b){const ks=Object.keys(a);const ra={},rb={};ks.slice().sort((x,y)=>a[y]-a[x]).forEach((k,i)=>ra[k]=i);ks.slice().sort((x,y)=>b[y]-b[x]).forEach((k,i)=>rb[k]=i);let d=0;ks.forEach(k=>d+=(ra[k]-rb[k])**2);const n=ks.length;return 1-6*d/(n*(n*n-1))}
const pos={};lg.teams.forEach(t=>pos[t.n]=[]);
for(let s=0;s<N;s++){const tm=E.seasonForm(lg.teams,rng,sg),cal=E.schedule(lg.teams.length,rng),ms=[];
 for(const r of cal)for(const x of r){const e=E.expected(tm[x.h],tm[x.a],{mu:lg.mu,homeRatio:lg.homeRatio});const sc=E.sampleScore(e[0],e[1],rng,undefined,undefined,E.edge(tm[x.h],tm[x.a]));ms.push({h:x.h,a:x.a,gh:sc[0],ga:sc[1]})}
 const st=E.standings(lg.teams.length,ms,lg.rule),p={};st.forEach((o,i)=>{p[lg.teams[o.i].n]=o.pt;pos[lg.teams[o.i].n].push(i+1)});pts.push(p)}
const d=[],sp=[];for(let s=0;s+1<N;s+=2){Object.keys(pts[s]).forEach(k=>d.push(pts[s+1][k]-pts[s][k]));sp.push(spear(pts[s],pts[s+1]))}
const per=lg.teams.map(t=>sd(pts.map(p=>p[t.n])));
const champ=pts.map(p=>Math.max(...Object.values(p))),last=pts.map(p=>Math.min(...Object.values(p)));
const avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
console.log(`forma ${sg}: rango ${avg(sp).toFixed(2)}  | dev.std variazione ${sd(d).toFixed(1)}  | dev.std punti squadra ${avg(per).toFixed(1)} | campione ${avg(champ).toFixed(0)} ultima ${avg(last).toFixed(0)}`);
const pr=(n,f)=>!pos[n]?"-":(pos[n].filter(f).length/N*100).toFixed(1)+"%";
const fav=Object.keys(pos).map(n=>[n,pos[n].filter(x=>x===1).length/N]).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]+" "+(x[1]*100).toFixed(0)+"%").join(", ");
console.log("  titolo: "+fav);
if(lg.id==="ITA_A")console.log(`  Inter titolo ${pr("Inter",x=>x===1)} | Cagliari in Champions ${pr("Cagliari",x=>x<=4)} | Atalanta tra le ultime 6 ${pr("Atalanta",x=>x>=15)} | Juve fuori dalle prime 8 ${pr("Juventus",x=>x>8)} | Milan fuori dalle prime 8 ${pr("Milan",x=>x>8)} | Frosinone nelle prime 6 ${pr("Frosinone",x=>x<=6)}`);
