/* Studio: stagioni intere con la scala di oggi (0) o nuova (1). Uso: node prova.js 0|1 primo_seme quanti -> una riga JSON */
const R=require("./scala.js")(process.argv[2]==="1"),S="../../src/",L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori,World=require(S+"world.js"),Campo=require(S+"campo.js"),E=require(S+"engine.js");
const o={},add=(id,k,v)=>{const x=(o[id]=o[id]||{});x[k]=x[k]||[0,0];x[k][0]+=v;x[k][1]++},max=(id,k,v)=>{const x=(o[id]=o[id]||{});x[k]=Math.max(x[k]===undefined?-1e9:x[k],v)};
for(let n=0;n<+process.argv[4];n++){const W=World.nuovo(L,F,+process.argv[3]+n);Campo.assicura(W,L);
 for(const id in W.leghe)for(const t of W.leghe[id].teams){const r=W.rose[t.n],f=R.migliorFormazione(r),x=R.forzaDa(f),e=Math.max(Math.abs(x.attAbs-t.attAbs),Math.abs(x.difAbs-t.difAbs));add(id,"err",e);max(id,"errMax",e);
  f.t.forEach(q=>add(id,"tit",R.valore(q.g)));const ti=new Set(f.t.map(q=>q.g.id));r.g.forEach(q=>{max(id,"top",R.valore(q));max(id,"_min",-R.valore(q));if(!ti.has(q.id))add(id,"ris",R.valore(q));add(id,"ai1",+(q.a.slice(1,7).some(z=>z===20)))})}
 let sc=0;while(!W.fine){Campo.settimana(W,L);if(W.sett%5===0)for(const id in W.leghe)for(const t of W.leghe[id].teams)add(id,"scarto",(t.oa+t.od)/2)}
 for(const id in W.leghe){for(const g of W.leghe[id].cal)for(const m of g)add(id,"gol",m.gh+m.ga);const c=World.classifica(W,L,id),p=c.map(z=>z.pt===undefined?z.pts:z.pt);add(id,"primo",p[0]);add(id,"ultimo",p[p.length-1]);const mm=p.reduce((a,b)=>a+b,0)/p.length;add(id,"sd",Math.sqrt(p.reduce((a,b)=>a+(b-mm)**2,0)/p.length))
  const ord=W.leghe[id].teams.map((t,i)=>[t.n,E.forza(t)]).sort((a,b)=>b[1]-a[1])[0][0];const nome=c[0].n||W.leghe[id].teams[c[0].i===undefined?0:c[0].i].n;add(id,"favorita",+(nome===ord))}}
const Z=require("./scala.js").SCARTI;console.error("assenze",(Z[0]/Z[2]).toFixed(2),"stanchezza, morale e affiatamento",(Z[1]/Z[2]).toFixed(2));
console.log(JSON.stringify(o));
