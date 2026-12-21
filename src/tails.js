const E=require("./engine.js"),L=require("./leagues.js")(),ease=+process.argv[2];
for(const k of ["ITA_A","BRA_A","ITA_B"]){const lg=L[k],rng=E.mulberry32(9);let m5=0,m7=0,g=0,n=0,dr=0,N=200;
 for(let s=0;s<N;s++){const tm=E.seasonForm(lg.teams,rng,lg.sigma);for(let i=0;i<20;i++)for(let j=0;j<20;j++){if(i===j)continue;
  const e=E.expected(tm[i],tm[j],{mu:lg.mu,homeRatio:lg.homeRatio}),sc=E.sampleScore(e[0],e[1],rng,undefined,ease),d=Math.abs(sc[0]-sc[1]);if(d>=5)m5++;if(d>=7)m7++;g+=sc[0]+sc[1];n++;if(!d)dr++}}
 console.log(" ",k,"scarto>=5:",(m5/N).toFixed(1),"| >=7:",(m7/N).toFixed(2),"| gol/p",(g/n).toFixed(2),"| pareggi",(dr/n*100).toFixed(0)+"%")}
const f=(lg,n)=>L[lg].teams.find(t=>t.n===n);const H=f("ITA_A","Inter"),A=f("SMR","Murata");
const e=E.expected(H,A,{mu:Math.sqrt(L.ITA_A.mu*L.SMR.mu),neutral:true});const rng=E.mulberry32(1);let s=0,a=[];for(let i=0;i<20000;i++){const x=E.sampleScore(e[0],e[1],rng,undefined,ease);s+=x[0];a.push(x[0])}a.sort((x,y)=>x-y);
console.log("  Inter-Murata media",(s/20000).toFixed(1),"90%:",a[1000]+"-"+a[19000]);
