// Quanto ogni modulo si scosta dalla media dei sei classici, tolta l'INDOLE, con l'undici migliore di ogni rosa. Serve a tarare NORMA in rosa.js: [A, D] si sommano alle due voci del modulo.
// Uso: node studi/moduli/norma.js [0 inventate | 1 reali] [seme]. Dà anche quante rose lo schierano senza malus e quante lo hanno come migliore
"use strict";const P=__dirname+"/../../src/",R=require(P+"rosa.js"),W=require(P+"world.js"),L=require(P+"leagues.js")(),K=require(P+"carriera.js"),F=require(P+"blasone.json").fuori,reali=+process.argv[2]||0;
const veri=new Set(Object.keys(require(P+"reali.js").DATI)),w=W.nuovo(L,F,+process.argv[3]||1);if(reali)w.reali=1;K.scegli(w,L,"Torino");
const M=Object.keys(R.MODULI),CL=6,o=M.map(()=>[0,0,0,0]);let n=0;
for(const r of Object.values(w.rose)){if(reali&&!veri.has(r.n))continue;n++;
  const x=M.map(m=>{const f=R.migliorFormazione(r,m),y=R.forzaDa(f);return [y.attAbs-R.INDOLE[m],y.difAbs+R.INDOLE[m],f.t.every(z=>Math.round(R.rende(z.g,z.g.r))<=Math.round(R.rende(z.g,z.p,z.l)))?1:0]});
  const a=x.slice(0,CL).reduce((s,y)=>s+y[0],0)/CL,d=x.slice(0,CL).reduce((s,y)=>s+y[1],0)/CL,t=x.map(y=>y[0]+y[1]),b=Math.max(...t);
  x.forEach((y,i)=>{o[i][0]+=y[0]-a;o[i][1]+=y[1]-d;o[i][2]+=y[2];if(t[i]===b)o[i][3]++})}
console.log((reali?"reali ":"inventate ")+n+" rose\n"+M.map((m,i)=>m.padEnd(8)+" A "+(o[i][0]/n).toFixed(2)+" D "+(o[i][1]/n).toFixed(2)+"  senza malus "+(100*o[i][2]/n).toFixed(0)+"%  migliore "+(100*o[i][3]/n).toFixed(0)+"%").join("\n"));
