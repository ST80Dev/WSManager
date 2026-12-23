// Prove delle statistiche di partita. Uso: node partita_test.js [partite=6000] [tutte|risultati|numeri]
// 1) i risultati non cambiano; 2) numeri coerenti e credibili; 3) salvataggi vecchi e file manomessi
"use strict";require("./manager.js").auto.si=true;
const E=require("./engine.js"),World=require("./world.js"),Stat=require("./partita_stat.js"),C=require("./carriera.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
const N=+(process.argv[2]||6000),COSA=process.argv[3]||"tutte",cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
if(COSA!=="numeri"){
  // stessa carriera con le statistiche vere e con i soli tiri: entrano nei voti e quindi nel morale, il resto (possesso, falli, angoli) non deve contare
  const storia=()=>[["Bologna",8],["Barnet",9],["Flamengo",10],["Murata",11]].map(([n,s])=>{const W=World.nuovo(L,F,s),o=[];C.scegli(W,L,n);
    for(let y=0;y<2;y++){for(let k=0;!W.fine;k++){if(k%3===0&&C.prossimaPartita(W)&&C.inizia(W,L)){let i=0;while(!C.passo(W,"edo"[(i+++k)%3]));o.push(W.live.st,W.live.ev);C.chiudi(W,L)}else C.settimana(W,L)}
      if(C.deveScegliere(W))W.mio.fine.scelta=W.mio.fine.off[0];C.prossima(W,L)}
    return JSON.stringify([o,W])});
  const vera=storia(),t=Stat.tratto;Stat.tratto=(v,g,T)=>{const z=cl(v);t(z,g,T);v.stat={tr:[],ti:z.stat.ti,gi:[],mo:[]}};const finta=storia();Stat.tratto=t;
  ok("con tutte le statistiche o con i soli tiri, stessi gol, minuti, classifiche e carriera",vera.every((x,i)=>x===finta[i]));
}
if(COSA!=="risultati"){
  const R=[],sc=a=>a==="o"?1:a==="d"?-1:0,m=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const u=m(a);return Math.sqrt(m(a.map(x=>(x-u)**2)))},co=(a,b)=>{const u=m(a),w=m(b);return m(a.map((x,i)=>(x-u)*(b[i]-w)))/sd(a)/sd(b)};
  // partite singole tra squadre della stessa lega, senza far avanzare il mondo
  const ids=["ITA_A","ITA_B","ENG_1","ENG_2","ESP_1","GER_1","FRA_1"],W=World.nuovo(L,F,5),dice=E.mulberry32(3);let male="",peso=0;
  function gioca(id,att){const l=W.leghe[id],g=Math.floor(dice()*l.cal.length),k=Math.floor(dice()*l.cal[g].length),x=l.cal[g][k],H=l.teams[x.h],A=l.teams[x.a],e=E.expected(H,A,{mu:L[id].mu,homeRatio:L[id].homeRatio});
    W.seed=Math.floor(dice()*1e9);W.mio={n:H.n,att:"e",regole:{}};W.live={id,g,k,casa:true,st:E.liveInizio(e[0],e[1],World.gen(W,"x"),E.edge(H,A)),att:"e",cpu:"e",passi:0,ev:[],tiri:[0,0],press:50,altre:[]};
    while(!C.passo(W,att));const v=W.live,o=Stat.riassunto(v.stat);
    const err=Stat.controlla(cl(v));if(err)male=err;for(const s of [0,1]){const gol=s?v.st.ga:v.st.gh;if(!(o.tiri[s]>=o.porta[s]&&o.porta[s]>=gol))male="tiri < in porta < gol"}
    if(o.poss[0]+o.poss[1]!==100||o.terr[0]+o.terr[1]!==100)male="somme";if(v.stat.mo.length!==94)male="andamento "+v.stat.mo.length;
    let u=Stat.riassunto(v.stat,0);for(let q=3;q<=96;q+=3){const w=Stat.riassunto(v.stat,q);for(const c of ["tiri","porta","angoli","falli","gialli"])for(const s of [0,1])if(w[c][s]<u[c][s])male="torna indietro: "+c;u=w}
    peso=Math.max(peso,JSON.stringify(v.stat).length);return {o,gh:v.st.gh,ga:v.st.ga,ln:Math.log(e[0]/e[1])}}
  for(let i=0;i<N;i++)R.push(gioca(ids[i%7],"e"));
  ok("possesso e territorio sommano a 100, tiri >= in porta >= gol, contatori mai all'indietro "+male,!male);
  const VERI={tiri:[13.94,11.32,5.21,-.31],porta:[4.73,3.87,2.40,-.13],angoli:[5.44,4.34,2.84,-.26],falli:[11.81,12.23,3.97,.13],gialli:[1.91,2.20,1.38,.17]};
  console.log(N+" partite, atteggiamento equilibrato (tra parentesi: 8.049 partite vere)");
  for(const c of ["tiri","porta","angoli","falli","gialli","occ","poss","terr"]){const h=R.map(r=>r.o[c][0]),a=R.map(r=>r.o[c][1]),V=VERI[c],x=[m(h),m(a),sd(h.concat(a)),co(h,a)];
    console.log("  "+c.padEnd(7),["casa","ospiti","dev","corr"].map((n,i)=>n+" "+x[i].toFixed(2)+(V?" ("+V[i].toFixed(2)+")":"")).join("  "));
    if(V)ok(c+": medie entro il 12% e dispersione entro il 15% del vero",Math.abs(x[0]/V[0]-1)<.12&&Math.abs(x[1]/V[1]-1)<.12&&Math.abs(x[2]/V[2]-1)<.15)}
  const p=R.map(r=>r.o.poss[0]),t=R.map(r=>r.o.terr[0]),dt=R.map(r=>r.o.tiri[0]-r.o.tiri[1]),dg=R.map(r=>Math.sign(r.gh-r.ga)),q=p.slice().sort((a,b)=>a-b);
  console.log("  possesso di casa, 5° e 95° percentile:",q[Math.floor(N*.05)],q[Math.floor(N*.95)]," corr possesso-territorio",co(p,t).toFixed(2)," territorio-differenza tiri",co(t,dt).toFixed(2)," forza-possesso",co(R.map(r=>r.ln),p).toFixed(2));
  const v=R.filter((r,i)=>dg[i]);console.log("  chi vince ha tirato di più nel",(100*v.filter(r=>(r.o.tiri[0]-r.o.tiri[1])*(r.gh-r.ga)>0).length/v.length).toFixed(0)+"% (59%)  chi vince ha avuto meno possesso nel",(100*v.filter(r=>(r.o.poss[0]-50)*(r.gh-r.ga)<0).length/v.length).toFixed(0)+"%");
  const med={};for(const a of ["d","e","o"]){const X=[];for(let i=0;i<N/4;i++)X.push(gioca(ids[i%7],a));med[a]=["poss","terr","tiri"].map(c=>m(X.map(r=>r.o[c][0])));console.log("  casa sempre "+{d:"difensiva",e:"equilibrata",o:"offensiva"}[a]+": possesso",med[a][0].toFixed(1),"territorio",med[a][1].toFixed(1),"tiri",med[a][2].toFixed(1),"subiti",m(X.map(r=>r.o.tiri[1])).toFixed(1))}
  ok("chi attacca di più ha più territorio, possesso e tiri",[0,1,2].every(i=>med.d[i]<med.e[i]&&med.e[i]<med.o[i]));
  console.log("  peso massimo nel salvataggio:",peso,"byte");
}
if(COSA!=="numeri"){
  const W=World.nuovo(L,F,8);C.scegli(W,L,"Bologna");C.inizia(W,L);for(let i=0;i<4;i++)C.passo(W,"o");
  const buono=cl(W);ok("salvataggio con statistiche valido",!C.controlla(cl(W),L));
  const z=cl(W);delete z.live.stat;z.live.tiri=[3,2];const g=cl(z.live.st);ok("salvataggio vecchio senza statistiche accettato",!C.controlla(z,L));
  C.statistiche(z);ok("statistiche ricostruite coerenti col punteggio",!C.controlla(cl(z),L)&&JSON.stringify(z.live.st)===JSON.stringify(g)&&z.live.stat.mo.length===buono.live.stat.mo.length);
  while(!C.passo(z,"e"));while(!C.passo(W,"e"));ok("la partita vecchia finisce con lo stesso risultato",JSON.stringify(z.live.st)===JSON.stringify(W.live.st)&&!Stat.controlla(z.live));
  const guasti=[s=>s.tr[0].p=140,s=>s.tr[0].z[0]++,s=>s.ti[0].c="<b>",s=>s.ti.push({m:50,c:"h",e:"g",x:5,y:30}),s=>s.mo[0]="<img>",s=>s.gi=[{m:1,c:"h",n:{}}],s=>s.tr[0].a="constructor",s=>s.ti=null];
  ok("statistiche manomesse rifiutate",guasti.every(f=>{const x=cl(buono);f(x.live.stat);return !!C.controlla(x,L)}));
}
process.exit(ko?1:0);
