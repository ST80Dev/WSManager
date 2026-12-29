// Esame dei conti: tre stagioni per club, voce per voce, senza che l'utente decida nulla.
// Uso: node conti.js Palermo,Modena semi=11,12 modo=all|man|rifa stagioni=3 > righe JSON (una per stagione)
// all = Allenatore muto, man = Manager che non tocca nulla, rifa = Allenatore che chiede ogni ruolo e vende tutti i posti possibili
"use strict";
const S=__dirname+"/../../src/",L=require(S+"leagues.js")(),B=require(S+"blasone.json").fuori,World=require(S+"world.js"),C=require(S+"carriera.js"),F=require(S+"finanze.js"),D=require(S+"direttore.js"),A=require(S+"affari.js"),E=require(S+"engine.js");
require(S+"manager.js").auto.si=true;
const o={semi:"11",modo:"all",stagioni:"3"};process.argv.slice(3).forEach(x=>{const [k,v]=x.split("=");o[k]=v});
const dove=(W,n)=>{for(const id in W.leghe){const t=W.leghe[id].teams.find(t=>t.n===n);if(t)return {id,t}}return null};
for(const n of process.argv[2].split(","))for(const seme of o.semi.split(",")){
  const W=World.nuovo(L,B,+seme);C.scegli(W,L,n,o.modo==="man"?undefined:{gest:"all"});
  for(let y=1;y<=+o.stagioni;y++){
    const q=dove(W,n),M=W.mio,ri=M.fin,r={n,seme:+seme,modo:o.modo,y,id:q.id,liv:+L[q.id].level.toFixed(1),f:+E.forza(q.t).toFixed(1),b:+q.t.blas.toFixed(1),ob:M.ob.pos,ap:ri.ap,sti0:Math.round(F.stipendi(W,L)),spb:ri.spb,sce:ri.sce,merc:Math.round(F.annoTipo(W,L).spo)};
    const T=F.annoTipo(W,L);r.tipo=Math.round(Object.values(T).reduce((a,b)=>a+b,0));let acq=0,ven=0,prima=new Set(W.rose[n].g.map(g=>g.id));
    while(!W.fine&&!M.eso){
      if(o.modo==="rifa"&&A.finestra(W)>=0){W.rose[n].g.slice().sort((a,b)=>a.v-b.v).forEach(g=>{if(!D.fuori(W,g.id)&&D.postiFuori(W)>0)D.segnaFuori(W,g.id)});["P","D","C","A"].forEach(z=>{for(let k=0;k<3;k++)if(!D.scegliTu(W,L,z))break});D.stato(W).via=[]}
      C.settimana(W,L)}
    if(M.eso||M.n!==n){console.log(JSON.stringify({...r,fine:"cacciato in corso"}));break}
    const m={...M.fin.mov};if(M.fin.gia)for(const k in M.fin.gia)m["gia_"+k]=M.fin.gia[k];
    const dopo=new Set(W.rose[n].g.map(g=>g.id));r.via=[...prima].filter(x=>!dopo.has(x)).length;r.nuovi=[...dopo].filter(x=>!prima.has(x)).length;
    r.pos=M.fine.pos;r.sale=!!M.fine.sale;r.scende=!!M.fine.scende;r.eu=M.fine.eu?M.fine.eu.c:"";r.cassa=M.fin.cassa;r.f1=+E.forza(q.t).toFixed(1);r.sti1=Math.round(F.stipendi(W,L));r.sr=M.fin.sr;r.mov=m;r.fal=M.fine.fal||0;
    console.log(JSON.stringify(r));
    if(C.deveScegliere(W))break;if(y<+o.stagioni)C.prossima(W,L);if(M.n!==n)break;
  }}
