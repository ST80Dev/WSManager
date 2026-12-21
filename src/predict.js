// Quale misura della stagione scorsa predice meglio i PUNTI A PARTITA di quest'anno? (squadre rimaste nella stessa serie)
const fs=require("fs");const src=fs.readFileSync("ratings.js","utf8");
const SRC=eval("("+src.slice(src.indexOf("const SRC = ")+12,src.indexOf("};\n\n// Coppie")+1)+")");
function tab(key){const s=SRC[key];let gf=0,n=0;s.rows.forEach(r=>{gf+=r[2];n+=r[1]});const mu=gf/n,o={};
  s.rows.forEach(([nm,p,GF,GA,pts])=>{o[nm]={p,gd:(GF-GA)/p,net:Math.log(((GF+mu)/(p+1))/mu)-Math.log(((GA+mu)/(p+1))/mu),ppg:pts/p}});return o}
function corr(xs,ys,ws){let sw=0,mx=0,my=0;xs.forEach((x,i)=>{sw+=ws[i];mx+=ws[i]*x;my+=ws[i]*ys[i]});mx/=sw;my/=sw;
  let sxy=0,sxx=0,syy=0;xs.forEach((x,i)=>{const dx=x-mx,dy=ys[i]-my;sxy+=ws[i]*dx*dy;sxx+=ws[i]*dx*dx;syy+=ws[i]*dy*dy});return sxy/Math.sqrt(sxx*syy)}
const z=a=>{const m=a.reduce((x,y)=>x+y,0)/a.length,s=Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/a.length);return a.map(x=>(x-m)/s)};
function run(pairs,label){
  const ws=pairs.map(p=>p.w);
  const rows=[]; // standardizzo dentro ogni lega per confrontare leghe diverse
  const byLg={};pairs.forEach(p=>{(byLg[p.lg]=byLg[p.lg]||[]).push(p)});
  const X1=[],X2=[],Y=[],W=[];
  for(const lg in byLg){const g=byLg[lg];const a=z(g.map(p=>p.prev.net)),b=z(g.map(p=>p.prev.ppg)),c=z(g.map(p=>p.cur.ppg));
    g.forEach((p,i)=>{X1.push(a[i]);X2.push(b[i]);Y.push(c[i]);W.push(p.w)})}
  console.log(`\n${label} (${pairs.length} squadre)`);
  console.log("  correlazione con i punti/partita di quest'anno:");
  console.log("   gol (forza netta) anno scorso :",corr(X1,Y,W).toFixed(3));
  console.log("   punti/partita anno scorso     :",corr(X2,Y,W).toFixed(3));
  let best=null;for(let w=0;w<=1.0001;w+=0.05){const m=X1.map((x,i)=>(1-w)*x+w*X2[i]);const r=corr(m,Y,W);if(!best||r>best.r)best={w,r};
    if(Math.abs(w*100%25)<1e-6)console.log(`   mix ${Math.round((1-w)*100)}% gol + ${Math.round(w*100)}% punti: ${r.toFixed(3)}`)}
  console.log("  peso punti migliore:",best.w.toFixed(2),"r =",best.r.toFixed(3));
}
const all=[];
[["BRA_A_26","BRA_A_25"],["BRA_B_26","BRA_B_25"],["ITA_A_27","ITA_A_26"],["ITA_B_27","ITA_B_26"]].forEach(([c,p])=>{const C=tab(c),P=tab(p);
  for(const n in C)if(P[n])all.push({lg:c,w:C[n].p,cur:C[n],prev:P[n]})});
run(all.filter(p=>p.lg.startsWith("BRA")),"Brasile, 26-28 partite giocate");
run(all,"Tutte e quattro le leghe (Italia solo 6 giornate)");
// bootstrap sul peso ottimo, Brasile
const bra=all.filter(p=>p.lg.startsWith("BRA"));let ws=[];let seed=1;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
for(let b=0;b<1000;b++){const s=bra.map(()=>bra[Math.floor(rnd()*bra.length)]);
  const byLg={};s.forEach(p=>{(byLg[p.lg]=byLg[p.lg]||[]).push(p)});const X1=[],X2=[],Y=[],W=[];
  for(const lg in byLg){const g=byLg[lg];if(g.length<3)continue;const a=z(g.map(p=>p.prev.net)),bb=z(g.map(p=>p.prev.ppg)),c=z(g.map(p=>p.cur.ppg));g.forEach((p,i)=>{X1.push(a[i]);X2.push(bb[i]);Y.push(c[i]);W.push(p.w)})}
  let best=null;for(let w=0;w<=1.0001;w+=0.05){const r=corr(X1.map((x,i)=>(1-w)*x+w*X2[i]),Y,W);if(!best||r>best.r)best={w,r}}ws.push(best.w)}
ws.sort((a,b)=>a-b);console.log("\nBootstrap Brasile, peso punti ottimo: mediana",ws[500].toFixed(2),"intervallo 80%",ws[100].toFixed(2),"-",ws[900].toFixed(2));
// le squadre citate
const T=tab("ITA_A_27"),P=tab("ITA_A_26"),PB=tab("ITA_B_26");
for(const n of ["Lecce","Venezia","Frosinone"])console.log(n,"quest'anno: ppg",T[n].ppg.toFixed(2),"diff reti/partita",T[n].gd.toFixed(2),"| anno scorso: ppg",(P[n]||PB[n]).ppg.toFixed(2),"diff reti/partita",(P[n]||PB[n]).gd.toFixed(2),P[n]?"(A)":"(B)");
