const R=__dirname+"/../../src/";require(R+"manager.js").auto.si=true;const L=require(R+"leagues.js")(),F=require(R+"blasone.json").fuori,World=require(R+"world.js"),C=require(R+"carriera.js"),K=require(R+"campo.js"),Ef=require(R+"effetti.js");
const T0=Date.now(),z=+process.argv[2];let o={v:[],n:[]};
for(let s=0;Date.now()-T0<48000;s++)for(const m of ["v","n"]){Ef.config({FORZA:m==="v"?.0001:1});K.config({STANCO:m==="v"?.5:.75,STAFF:m==="v"?0:1});
 const W=World.nuovo(L,F,900+z*100+s);C.scegli(W,L,"Torino");let e="";W.mio.regole.sotto=W.mio.regole.avanti=W.mio.regole.giovani=m==="n";while(!W.fine)C.settimana(W,L);
 const l=W.leghe.ITA_A,p=l.teams.map(_=>0);let g=0,n=0;for(const gi of l.cal)for(const x of gi){g+=x.gh+x.ga;n++;if(x.gh>x.ga)p[x.h]+=3;else if(x.gh<x.ga)p[x.a]+=3;else{p[x.h]++;p[x.a]++}}
 const M=p.reduce((a,b)=>a+b)/p.length;o[m].push([Math.sqrt(p.reduce((a,b)=>a+(b-M)**2,0)/(p.length-1)),g/n,Math.max(...p)])}
console.log(JSON.stringify(o))
