/* Studio: 15 anni di rose con la scala di oggi (0) o nuova (1): errore di forza e varietà dei titolari */
const R=require("./scala.js")(process.argv[2]==="1"),S="../../src/",L=require(S+"leagues.js")(),E=require(S+"engine.js");
for(const id of process.argv[3].split(",")){const rng=E.mulberry32(5);let st=L[id].teams.map(t=>({t,r:R.genera(t,L[id].country,rng)}));const o=[];
 for(let y=0;y<=15;y++){if(y)st=st.map(x=>{const t=E.evolve(x.t,rng,{SHOCK:L[id].scossa});return{t,r:R.riallinea(R.invecchia(x.r,rng).rosa,t,rng).rosa}});
  if(y%5===0){let e=[],sd=[],top=0;for(const {t,r} of st){const f=R.migliorFormazione(r),x=R.forzaDa(f),v=f.t.map(q=>R.valore(q.g)),m=v.reduce((a,b)=>a+b)/11;e.push(Math.max(Math.abs(x.attAbs-t.attAbs),Math.abs(x.difAbs-t.difAbs)));sd.push(Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/11));top=Math.max(top,...v)}
   o.push("anno "+y+": errore medio "+(e.reduce((a,b)=>a+b)/e.length).toFixed(2)+" max "+Math.max(...e).toFixed(2)+", sd titolari "+(sd.reduce((a,b)=>a+b)/sd.length).toFixed(1)+", top "+top)}}
 console.log(process.argv[2],id,"\n  "+o.join("\n  "))}
