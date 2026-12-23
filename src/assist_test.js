// Prove di assist e portieri su stagioni intere di un paese. Uso: node assist_test.js [stagioni=2]
"use strict";require("./manager.js").auto.si=true;
const World=require("./world.js"),C=require("./carriera.js"),Rosa=require("./rosa.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++},N=+process.argv[2]||2,cl=x=>JSON.parse(JSON.stringify(x));
const m=a=>a.reduce((x,y)=>x+y,0)/a.length,cor=(a,b)=>{const x=m(a),y=m(b);let s=0,u=0,v=0;a.forEach((q,i)=>{s+=(q-x)*(b[i]-y);u+=(q-x)**2;v+=(b[i]-y)**2});return s/Math.sqrt(u*v)};
let gol=0,ass=0,per={P:0,D:0,C:0,A:0},gr={P:0,D:0,C:0,A:0},pi=[],as38=[],max=[],mg=[],P=[],voti={P:[],D:[],C:[],A:[]},err="",seg=0,conA=0,pap=0,noAss=0,senza=0,byL={};
for(let y=0;y<N;y++){const W=World.nuovo(L,F,40+y);C.scegli(W,L,"Bologna");
  while(!W.fine){const Q=C.prossimaPartita(W);if(!Q||Q.sett!==W.sett+1){C.settimana(W,L);continue}
    C.inizia(W,L);C.finoAllaFine(W);const v=W.live,c=v.casa?"h":"a",g=v.ev.filter(e=>e.k==="gol"),pg=C.pagelle(W);
    g.forEach(e=>{if(e.pp)pap++;if(!e.g)return;seg++;if(e.as){conA++;if(e.as===e.g)err="assist a se stesso";if(e.pp)err="papera con assist";if(!e.an)err="assist senza nome"}else noAss++});
    for(const k of ["h","a"])if(pg[k]){const n=g.filter(e=>e.c===k&&e.as).length;if(pg[k].g.reduce((s,x)=>s+x.ass.length,0)!==n)err="assist persi nelle pagelle";const pa=pg[k].g.reduce((s,x)=>s+(x.par?x.par.length:0),0),st=v.stat.ti.filter(t=>t.e==="p"&&t.c!==k).length;const po=pg[k].g.filter(x=>x.r==="P");if(pa!==st&&po.every(x=>x.par))err="parate diverse dai tiri in porta: "+pa+" "+st;if(!po.every(x=>x.par))senza++ /* un giocatore di movimento in porta: i portieri sono tutti fuori */}
    C.chiudi(W,L);const x=W.mio.nov[W.mio.nov.length-1],mie=g.filter(e=>e.c===c);if(x.gol.filter(z=>z[2]).length!==mie.filter(e=>e.as).length)err="assist persi nelle novità";const s=C.controlla(cl(W),L);if(s)err=s}
  for(const id in W.leghe)for(const t of W.leghe[id].teams){const R=W.rose[t.n],g1=R.g.reduce((s,g)=>s+(g.s?g.s[2]:0),0),a1=R.g.reduce((s,g)=>s+(g.s&&g.s[3]||0),0);gol+=g1;ass+=a1;const b=byL[id]=byL[id]||[0,0];b[0]+=g1;b[1]+=a1;
    for(const g of R.g){if(!g.s)continue;per[g.r]+=g.s[3]||0;gr[g.r]+=g.s[2];if(g.s[0]>=20){voti[g.r].push(Rosa.mediaVoto(g));if(g.r==="C"){pi.push(.6*g.a[2]+.4*g.a[3]);as38.push(38*(g.s[3]||0)/g.s[0])}}
      if(g.p&&g.s[0]>=25&&id==="ITA_A")P.push({v:g.a[0],p:g.p,n:g.s[0]})}
    if(id==="ITA_A"){max.push(...R.g.map(g=>g.s&&g.s[3]||0));mg.push(...R.g.map(g=>g.s?g.s[2]:0))}}
}
const pc=(o,t)=>Object.keys(o).map(k=>k+" "+(100*o[k]/t).toFixed(0)+"%").join(" ");
console.log(`  gol con assist ${(100*ass/gol).toFixed(1)}% (nelle partite seguite ${(100*conA/seg).toFixed(1)}% di ${seg}); assist per ruolo ${pc(per,ass)}; gol per ruolo ${pc(gr,gol)}`);
console.log("  per lega "+Object.keys(byL).map(k=>k+" "+(100*byL[k][1]/byL[k][0]).toFixed(0)+"%").join(" "));
max.sort((a,b)=>b-a);mg.sort((a,b)=>b-a);console.log("  Serie A, migliori assistman "+max.slice(0,5*N).join(" ")+"; marcatori "+mg.slice(0,5*N).join(" "));
console.log("  media voto: "+Object.keys(voti).map(k=>k+" "+m(voti[k]).toFixed(2)).join(", "));
const s=i=>m(P.map(x=>38*x.p[i]/x.n)).toFixed(1),q=P.map(x=>x.p[2]/(x.p[1]+x.p[2]));
console.log(`  portieri di Serie A su 38 gare: inviolate ${s(0)}, subiti ${s(1)}, parate ${s(2)} (${(100*m(q)).toFixed(0)}%), papere ${s(3)} da ${Math.min(...P.map(x=>x.p[3]))} a ${Math.max(...P.map(x=>x.p[3]))}; Parata e % parate ${cor(P.map(x=>x.v),q).toFixed(2)}`);
const c=cor(pi,as38);console.log("  centrocampisti: passaggio e tecnica contro assist, correlazione "+c.toFixed(2));
ok("ogni gol ha un assist o ne è senza, coerente ovunque; gare con un giocatore di movimento in porta: "+senza+" "+err,!err);
ok("tra il 65% e il 76% dei gol ha un assist",ass/gol>.65&&ass/gol<.76);ok("chi passa meglio serve di più",c>.15);ok("i ruoli hanno medie voto vicine",Math.max(...Object.keys(voti).map(k=>m(voti[k])))-Math.min(...Object.keys(voti).map(k=>m(voti[k])))<.6);
process.exit(ko?1:0);
