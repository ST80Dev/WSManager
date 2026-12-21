// Prova di lungo periodo con il motore vero: stagioni di fila con promozioni, retrocessioni, blasone ed evoluzione delle forze.
// Uso: node decenni.js ITA|ENG|BRA [ripetizioni=40] [anni=60] ['{"PULL":0.05,"SHOCK":3.4,"B_LENTO":0.03}']
"use strict";
const E=require("./engine.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
const c=process.argv[2]||"ITA",N=+(process.argv[3]||40),Y=+(process.argv[4]||60),o=JSON.parse(process.argv[5]||"{}"),S0=o.FORMA;
if(o.SHOCK===undefined)o.SHOCK=L[c==="ITA"?"ITA_A":c+(c==="ENG"?"_1":"_A")].scossa;
const P={ITA:{s:["ITA_A","ITA_B"],giu:[3,3]},ENG:{s:["ENG_1","ENG_2","ENG_3","ENG_4"],giu:[3,3,4,2]},BRA:{s:["BRA_A","BRA_B"],giu:[4,4]}}[c];
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
function spear(a,b){const k=Object.keys(a).filter(n=>n in b),r=x=>{const q={};k.slice().sort((i,j)=>x[j]-x[i]).forEach((n,i)=>q[n]=i);return q},p=r(a),q=r(b);let d=0;k.forEach(n=>d+=(p[n]-q[n])**2);return 1-6*d/(k.length*(k.length**2-1))}
function stagione(l,T,rng){const tm=E.seasonForm(T,rng,S0===undefined?l.sigma:S0),opt={mu:l.mu,homeRatio:l.homeRatio},ms=[];
  for(const g of E.schedule(T.length,rng))for(const m of g){const e=E.expected(tm[m.h],tm[m.a],opt),x=E.sampleScore(e[0],e[1],rng,undefined,undefined,E.edge(tm[m.h],tm[m.a]));ms.push({h:m.h,a:m.a,gh:x[0],ga:x[1]})}
  return {st:E.standings(T.length,ms,l.rule),gol:mean(ms.map(m=>m.gh+m.ga))}}
const R=P.s.map(()=>({})),camp=[],D=P.s.map(()=>({}));
const push=(m,k,v)=>(m[k]=m[k]||[]).push(v);
for(let n=0;n<N;n++){
  const rng=E.mulberry32(1000+n);let lv=P.s.map(k=>L[k].teams.map(t=>Object.assign({},t)));
  let fuori=Object.entries(F[c]).map(([n,b])=>({n,attAbs:b,difAbs:b,qualAbs:b,qr:0,blas:b}));
  const st=P.s.map(()=>[]),ch=[],q4=[];
  for(let y=0;y<Y;y++){
    lv.forEach((T,i)=>{const r=stagione(L[P.s[i]],T,rng),pt={};r.st.forEach(x=>pt[T[x.i].n]=x.pt);st[i].push(pt);
      if([0,9,19,39,59].includes(y)){push(D[i],y+1,[sd(T.map(E.forza)),mean(T.map(E.forza)),sd(r.st.map(x=>x.pt)),r.gol,r.st[0].pt])}
      lv[i]=r.st.map(x=>T[x.i]);});
    ch.push(lv[0][0].n);q4.push(lv[0].slice(0,4).map(t=>t.n));
    const S=lv.map(l=>l.slice()); // scambi: le ultime scendono, le prime salgono (l'ultima promozione va ai playoff, a caso tra le quattro dopo)
    for(let i=0;i<P.s.length;i++){const g=P.giu[i],giu=S[i].slice(-g);let su;
      if(i+1<P.s.length){const d=c==="BRA"?g:g-1;su=S[i+1].slice(0,d);if(d<g)su.push(S[i+1][d+Math.floor(rng()*4)]);lv[i+1]=lv[i+1].filter(t=>!su.includes(t)).concat(giu)}
      else{fuori.sort((a,b)=>(E.forza(b)+(b.z||0))-(E.forza(a)+(a.z||0)));su=fuori.splice(0,g);fuori=fuori.concat(giu)}
      lv[i]=lv[i].filter(t=>!giu.includes(t)).concat(su);}
    lv=lv.map(l=>l.map(t=>E.evolve(t,rng,o)));fuori=fuori.map(t=>{const x=E.evolve(t,rng,o);x.z=5*(rng()+rng()-1);return x});
    const d=L[P.s[0]].level-mean(lv[0].map(E.forza));lv.forEach(l=>l.forEach(t=>E.sposta(t,d)));fuori.forEach(t=>E.sposta(t,d));
  }
  st.forEach((s,i)=>[1,5].forEach(g=>{for(let y=0;y+g<Math.min(Y,21);y++)push(R[i],g,spear(s[y],s[y+g]))}));
  const c20=ch.slice(0,20),cn=[...new Set(c20)].map(x=>c20.filter(z=>z===x).length);
  camp.push([cn.length,Math.max(...cn),mean(c20.slice(1).map((x,i)=>+(x===c20[i]))),mean(q4.slice(0,19).map((x,i)=>x.filter(t=>q4[i+1].includes(t)).length/4)),new Set(q4.slice(0,20).flat()).size]);
}
const f=(x,d=1)=>x.toFixed(d);
console.log(c,JSON.stringify(o),"| 20 anni:",["campioni diversi","titoli della più vincente","campione confermato","prime 4 confermate","diverse nelle prime 4"].map((l,i)=>l+" "+f(mean(camp.map(x=>x[i])),i===2||i===3?2:1)).join(", "));
P.s.forEach((k,i)=>console.log("  "+k,"rango anno+1",f(mean(R[i][1]),2),"anno+5",f(mean(R[i][5]),2),"| anno: sd forza/livello/sd punti/gol/campione",Object.keys(D[i]).map(y=>y+": "+[0,1,2,3,4].map(j=>f(mean(D[i][y].map(v=>v[j])),j===3?2:j===4?0:1)).join("/")).join("  ")));
