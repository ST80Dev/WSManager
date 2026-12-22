// Prova di lungo periodo sul mondo di gioco vero (world.js): stagioni di fila con spareggi, promozioni, blasone ed evoluzione.
// Uso: node decenni.js [ITA|ENG|...|tutte, anche più d'uno: POR,NED] [ripetizioni=30] [anni=60] [scossa]
"use strict";
const E=require("./engine.js"),World=require("./world.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
const quale=process.argv[2]||"tutte",N=+(process.argv[3]||30),Y=+(process.argv[4]||60);
if(process.argv[5])for(const k in L)L[k].scossa=+process.argv[5];
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))},f=(x,d=1)=>x.toFixed(d);
function spear(a,b){const k=Object.keys(a).filter(n=>n in b),r=x=>{const q={};k.slice().sort((i,j)=>x[j]-x[i]).forEach((n,i)=>q[n]=i);return q},p=r(a),q=r(b);let d=0;k.forEach(n=>d+=(p[n]-q[n])**2);return 1-6*d/(k.length*(k.length**2-1))}
const ids=Object.keys(L).filter(k=>quale==="tutte"||quale.split(",").some(q=>k.startsWith(q))),R={},D={},C={},push=(o,k,v)=>(o[k]=o[k]||[]).push(v);
ids.forEach(k=>{R[k]={};D[k]={};C[k]=[]});
for(let n=0;n<N;n++){const W=World.nuovo(L,F,5000+n),st={},ch={},q4={};ids.forEach(k=>{st[k]=[];ch[k]=[];q4[k]=[]});
  for(let y=0;y<Y;y++){while(World.settimana(W,L));
    ids.forEach(k=>{const T=W.leghe[k].teams,t=World.classifica(W,L,k),p={};t.forEach(x=>p[T[x.i].n]=x.pt);st[k].push(p);ch[k].push(T[t[0].i].n);q4[k].push(t.slice(0,4).map(x=>T[x.i].n));
      if([0,9,19,39,59].includes(y))push(D[k],y+1,[sd(T.map(E.forza)),mean(T.map(E.forza)),sd(t.map(x=>x.pt)),2*t.reduce((s,x)=>s+x.gf,0)/t.reduce((s,x)=>s+x.pg,0),t[0].pt])});
    World.prossima(W,L);}
  ids.forEach(k=>{[1,5].forEach(g=>{for(let y=0;y+g<Math.min(Y,21);y++)push(R[k],g,spear(st[k][y],st[k][y+g]))});
    const c=ch[k].slice(0,20),q=q4[k].slice(0,20),cn=[...new Set(c)].map(x=>c.filter(z=>z===x).length);
    C[k].push([cn.length,Math.max(...cn),mean(c.slice(1).map((x,i)=>+(x===c[i]))),new Set(q.flat()).size]);});}
ids.forEach(k=>{const c=C[k][0].map((_,i)=>mean(C[k].map(x=>x[i])));
  console.log(`${k}  rango anno+1 ${f(mean(R[k][1]),2)} anno+5 ${f(mean(R[k][5]),2)} | 20 anni: campioni diversi ${f(c[0])}, titoli della più vincente ${f(c[1])}, conferme ${f(c[2],2)}, diverse nelle prime 4 ${f(c[3])}`);
  console.log("   anno: sd forza/livello/sd punti/gol/campione  "+Object.keys(D[k]).map(y=>y+": "+[1,1,1,2,0].map((d,j)=>f(mean(D[k][y].map(v=>v[j])),d)).join("/")).join("  "))});
