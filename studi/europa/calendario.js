// Scheletro del calendario delle coppe europee: 36 posti divisi in fasce. Uso: node calendario.js -> stampa i due modelli per src/coppe_dati.js
// Champions/Europa League: 4 fasce da 9, 8 giornate, due avversarie per fascia (una in casa, una fuori). Conference: 6 fasce da 6, 6 giornate, una per fascia.
// Si cerca un'assegnazione ai turni in cui nessuno gioca tre volte di fila in casa o fuori, e le prime due e le ultime due sono una in casa e una fuori.
"use strict";
const E=require("../../src/engine.js"),rng=E.mulberry32(+process.argv[2]||1);
const mesc=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function archi(tipo){const g=[];
  if(tipo==="CL"){for(let i=0;i<4;i++){const c=mesc([...Array(9).keys()]);for(let k=0;k<9;k++)g.push([i*9+c[k],i*9+c[(k+1)%9]]);
      for(let j=i+1;j<4;j++){const p=mesc([...Array(9).keys()]),s=1+Math.floor(rng()*8);for(let k=0;k<9;k++){g.push([i*9+k,j*9+p[k]]);g.push([j*9+p[(k+s)%9],i*9+k])}}}return g}
  for(let i=0;i<6;i++){const c=mesc([...Array(6).keys()]);for(let k=0;k<6;k+=2)g.push([i*6+c[k],i*6+c[k+1]]);
    for(let j=i+1;j<6;j++){const p=mesc([...Array(6).keys()]);for(let k=0;k<6;k++)g.push([i*6+k,j*6+p[k]])}}return g}
// Conference: si orientano le gare in modo che ognuno ne abbia 3 in casa (circuiti euleriani: ogni posto ha grado 6)
function orienta(g){const ad=Array.from({length:36},()=>[]);g.forEach((e,i)=>{ad[e[0]].push(i);ad[e[1]].push(i)});const u=g.map(()=>0),o=[];
  for(let s=0;s<36;s++)for(;;){let v=s,passi=0;for(;;){const i=ad[v].find(i=>!u[i]);if(i===undefined)break;u[i]=1;const w=g[i][0]===v?g[i][1]:g[i][0];o.push([v,w]);v=w;passi++}if(!passi)break}return o}
// colorazione degli archi con T colori (turni) con catene di Kempe
function colora(g,T){const at=Array.from({length:36},()=>Array(T).fill(-1)),col=Array(g.length).fill(-1);let coda=mesc([...g.keys()]),giri=0;
  while(coda.length&&giri++<60000){const i=coda.pop(),[a,b]=g[i],la=[],lb=[];for(let t=0;t<T;t++){if(at[a][t]<0)la.push(t);if(at[b][t]<0)lb.push(t)}
    const c=la.filter(t=>lb.includes(t));let t;if(c.length)t=c[Math.floor(rng()*c.length)];
    else{const x=la[Math.floor(rng()*la.length)],y=lb[Math.floor(rng()*lb.length)];/* catena x/y da b */
      let v=b,q=x;const cat=[];for(;;){const e=at[v][q];if(e<0||cat.includes(e))break;cat.push(e);v=g[e][0]===v?g[e][1]:g[e][0];q=q===x?y:x}
      if(v===a){/* bloccata: toglie un arco a caso */const e=at[b][x];col[e]=-1;at[g[e][0]][x]=-1;at[g[e][1]][x]=-1;coda.unshift(e);t=x}
      else{cat.forEach(e=>{at[g[e][0]][col[e]]=-1;at[g[e][1]][col[e]]=-1});cat.forEach(e=>{col[e]=col[e]===x?y:x;});cat.forEach(e=>{at[g[e][0]][col[e]]=e;at[g[e][1]][col[e]]=e});t=x}}
    col[i]=t;at[a][t]=i;at[b][t]=i}
  return coda.length?null:col}
function costo(g,col,ord){const T=ord.length,s=Array.from({length:36},()=>Array(T));g.forEach((e,i)=>{const t=ord[col[i]];s[e[0]][t]=1;s[e[1]][t]=0});let c=0;
  s.forEach(x=>{for(let t=2;t<T;t++)if(x[t]===x[t-1]&&x[t]===x[t-2])c+=3;if(x[0]===x[1])c++;if(x[T-1]===x[T-2])c++});return c}
// miglioramento: scambia due turni lungo una catena alterna
function migliora(g,col,T){let ord=[...Array(T).keys()],c=costo(g,col,ord),temp=2;const at=Array.from({length:36},()=>Array(T));g.forEach((e,i)=>{at[e[0]][col[i]]=i;at[e[1]][col[i]]=i});
  for(let n=0;n<120000&&c;n++){temp=Math.max(.15,temp*.99995);const x=Math.floor(rng()*T);let y=Math.floor(rng()*(T-1));if(y>=x)y++;const s=Math.floor(rng()*36),cat=[];let v=s,q=x;
    do{const e=at[v][q];cat.push(e);v=g[e][0]===v?g[e][1]:g[e][0];q=q===x?y:x}while(v!==s);
    const gira=()=>{cat.forEach(e=>{col[e]=col[e]===x?y:x});cat.forEach(e=>{at[g[e][0]][col[e]]=e;at[g[e][1]][col[e]]=e})};gira();const d=costo(g,col,ord);
    if(d<=c||rng()<Math.exp((c-d)/temp))c=d;else gira()}
  return c}
for(const [tipo,T] of [["CL",8],["CO",6]]){let best=null;const t0=Date.now();
  while(Date.now()-t0<20000){let g=archi(tipo);if(tipo==="CO")g=orienta(g);const col=colora(g,T);if(!col)continue;const c=migliora(g,col,T);if(!best||c<best.c)best={c,g,col:col.slice()};if(!c)break}
  const r=Array.from({length:T},()=>[]);best.g.forEach((e,i)=>r[best.col[i]].push(e));
  console.error(tipo,"difetti",best.c,r.map(x=>x.length).join());console.log(tipo+":"+JSON.stringify(r.map(x=>x.flat())))}
