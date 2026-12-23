// Prove dei voti in partita. Uso: node voti_test.js [partite=40]
"use strict";require("./manager.js").auto.si=true;
const World=require("./world.js"),C=require("./carriera.js"),Rosa=require("./rosa.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori,Stat=require("./partita_stat.js");
const N=+(process.argv[2]||40),cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++},m=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>Math.sqrt(m(a.map(x=>(x-m(a))**2)));
const bl={};let err="",sub=[],tit=[],sc={},rp=[],mosse=0,tot=0,sv=0,vint=[],pers=[],marc=[],inp=[],salti=0;
for(const [sq,seme] of [["Inter",21],["Lecce",5],["Palermo",6],["Bahia",7]]){const W=World.nuovo(L,F,seme);C.scegli(W,L,sq);
  for(let i=0;i<N/4;i++){C.inizia(W,L);const pre={};let k=0;
    while(!C.finita(W)){C.passo(W,"edo"[(i+k++)%3],true);const s=JSON.stringify(W),P=C.pagelle(W);if(JSON.stringify(W)!==s)err="le pagelle modificano la partita";
      if(JSON.stringify(C.pagelle(cl(W)))!==JSON.stringify(P))err="voti diversi dopo un salvataggio";
      for(const c of ["h","a"]){if(!P[c])continue;const g=P[c].g,id=g.map(x=>x.id);if(new Set(id).size!==id.length)err="giocatore doppio";
        if(g.filter(x=>x.da===0).length!==11)err="titolari "+g.filter(x=>x.da===0).length;
        for(const x of g){if(x.v.some(y=>y[1]!==null&&(y[1]<1||y[1]>10||y[1]%1)))err="voto fuori scala";if(x.da>0&&!x.per)err="entrato al posto di nessuno";
          // un voto già dato a una pausa fissa non si riscrive
          for(const y of x.v.slice(0,-1)){const q=c+x.id+y[0].toFixed(3);if(q in pre&&pre[q]!==y[1])err="voto passato riscritto";pre[q]=y[1]}}}}
    const P=C.pagelle(W),v=W.live,nomi=[v.campo.h&&v.campo.h.n,v.campo.a&&v.campo.a.n],T=C.totale(v),prima={};for(const n of nomi)if(n)prima[n]=cl(W.rose[n]);
    ["h","a"].forEach((c,j)=>{if(!P[c])return;const d=T[j]-T[1-j];const k=Math.max(-3,Math.min(3,d));P[c].g.forEach(x=>{const f=x.v[x.v.length-1][1];if(f===null){sv++;return}if(!x.es&&!x.pap.length)(sc[k]=sc[k]||[]).push(f);(x.da?sub:tit).push(f);(d>0?vint:d<0?pers:inp).push(f);if(x.gol.length)marc.push(f);
      const s=x.v.map(y=>y[1]).filter(y=>y!==null);for(let q=1;q<s.length;q++){tot++;if(s[q]!==s[q-1])mosse++;salti=Math.max(salti,Math.abs(s[q]-s[q-1]))}if(x.a!==null&&s.length>1&&x.v.filter(y=>y[0]>=x.a).some(y=>y[1]!==f))err="cambia dopo l'uscita"})});
    for(const c of ["h","a"])if(P[c])P[c].g.forEach(x=>{if(!x.per)x.v.forEach(y=>{const q=Math.round(y[0]);if(y[1]!==null&&(x.a===null||x.a>=y[0]))(bl[q]=bl[q]||[]).push(y[1])})});
    C.chiudi(W,L);["h","a"].forEach((c,j)=>{if(!P[c])return;const n=nomi[j];P[c].g.forEach(x=>{const f=x.v[x.v.length-1][1],a=prima[n].g.find(g=>g.id===x.id).s||[0,0,0],b=W.rose[n].g.find(g=>g.id===x.id).s||[0,0,0];if(b[0]-a[0]!==(f!==null?1:0)||b[1]-a[1]!==(f||0)||f!==null&&b[2]-a[2]!==x.gol.length)err="voto registrato diverso da quello mostrato"})})}}
ok("voti interi da 1 a 10, ripetibili, mai riscritti, uguali a quelli registrati "+err,!err);
const f=x=>x.toFixed(2);console.log(`  titolari ${f(m(tit))} (dev. ${f(sd(tit))}), subentrati ${f(m(sub))}, senza voto ${sv}; chi vince ${f(m(vint))}, pareggia ${f(m(inp))}, perde ${f(m(pers))}; marcatori ${f(m(marc))}`);
console.log(`  da un blocco all'altro il voto cambia nel ${(100*mosse/tot).toFixed(0)}% dei casi, al massimo di ${salti}`);
console.log("  titolari in campo, media e dispersione per blocco: "+[15,30,45,60,75,94].map(q=>q+"' "+f(m(bl[q]))+" ± "+f(sd(bl[q]))).join(", "));
ok("chi vince prende più di chi perde, i marcatori più di tutti, media vicina a 6",m(vint)>m(inp)&&m(inp)>m(pers)&&m(marc)>m(vint)&&Math.abs(m(tit)-6.2)<.4);
// il risultato sposta la media della squadra, ma non decide da solo (richiesta dell'utente)
{const q=k=>sc[k]||[0],ma=k=>m(q(k)),suf=k=>q(k).filter(x=>x>=6).length/q(k).length;console.log("  per scarto di gol, media e sufficienti: "+Object.keys(sc).sort((a,b)=>a-b).map(k=>k+": "+f(ma(k))+" "+Math.round(100*suf(k))+"%").join(", "));
 ok("perdendo di tre o più la maggioranza è insufficiente, ma non tutti; perdendo di uno o due niente 3",suf(-3)<.5&&suf(-3)>.1&&ma(-3)<ma(-1)&&ma(-1)<ma(1)&&ma(1)<ma(3)&&q(-1).concat(q(-2)).filter(x=>x<=3).length<=1&&q(2).filter(x=>x>=8).length/q(2).length<.4)}
// con una partita intera votoOra è la stessa formula di daiVoti
{const W=World.nuovo(L,F,3);C.scegli(W,L,"Inter");const R=W.rose.Inter,fo=Rosa.migliorFormazione(R);let d=0;for(const [gf,gs,lf,ls] of [[3,0,1.4,1.1],[0,4,.8,2],[1,1,1.5,1.5]]){const p={gf,gs,lf,ls,avv:70,marcatori:gf?[fo.t[10].g.id]:[]},seq=[];let i=0;const u=()=>[.3,.6,.9,.2,.7][i++%5];
  const a=Rosa.daiVoti({t:fo.t.map(x=>({g:cl(x.g),p:x.p}))},p,u);i=0;const rep={D:Rosa.gauss(u),C:Rosa.gauss(u),A:Rosa.gauss(u)};for(const x of fo.t){const z=Rosa.gauss(u);if(Rosa.votoOra(x.g,x.p,{gf,gs,lf,ls,avv:70,d:1,rep,gol:p.marcatori.filter(y=>y===x.g.id).length},z)!==a[x.g.id])d++}}ok("a partita intera coincide con la formula delle rose",!d)}
process.exit(ko?1:0);
