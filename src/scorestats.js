// Statistiche dei punteggi simulati per una lega (stagioni intere, stesse regole della pagina)
const E=require("./engine.js"),L=require("./leagues.js")(),id=process.argv[2]||"ITA_A",N=+(process.argv[3]||1000);
if(process.argv[4])E.config(JSON.parse(process.argv[4]));
const lg=L[id];
if(process.argv[6]){const tgt=+process.argv[6];for(let it=0;it<2;it++){const g=E.montecarlo(lg,150,9).gpm;lg.mu*=tgt/g;}}
const rng=E.mulberry32(42),n=lg.teams.length,opt={mu:lg.mu,homeRatio:lg.homeRatio};
let m=0,g=0,z=0,btts=0,o25=0,u15=0,dr=0,hw=0,aw=0,cs=0,sc={},h1=0,a0=0;
for(let s=0;s<N;s++){const tm=E.seasonForm(lg.teams,rng,lg.sigma),cal=E.schedule(n,rng);
 for(const r of cal)for(const x of r){const e=E.expected(tm[x.h],tm[x.a],opt),[a,b]=E.sampleScore(e[0],e[1],rng,undefined,undefined,E.edge(tm[x.h],tm[x.a]));
  m++;g+=a+b;if(!a&&!b)z++;if(a&&b)btts++;if(a+b>2)o25++;if(a+b<2)u15++;if(a===b)dr++;else if(a>b)hw++;else aw++;if(!a||!b)cs++;const k=a+"-"+b;sc[k]=(sc[k]||0)+1}}
const p=x=>(x/m*100).toFixed(1)+"%";
console.log(id,"partite",m,"| gol/p",(g/m).toFixed(2),"| 0-0",p(z),"| entrambe segnano",p(btts),"| over 2,5",p(o25),"| under 1,5",p(u15),"| 1/X/2",p(hw),p(dr),p(aw));
if(!process.argv[5])console.log("risultati più frequenti:",Object.entries(sc).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,v])=>k+" "+(v/m*100).toFixed(1)+"%").join(", "));
