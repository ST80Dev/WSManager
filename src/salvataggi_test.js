// Una carriera salvata con una versione precedente si apre, riceve ciò che manca e va avanti.
// Il salvataggio vecchio si ricava da uno nuovo: rose da 20 senza lati né secondo reparto, partita in corso senza lati, niente Portogallo e Olanda.
"use strict";require("./manager.js").auto.si=true;
const World=require("./world.js"),C=require("./carriera.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
let ko=0;const cl=x=>JSON.parse(JSON.stringify(x)),dice=(ok,t)=>{if(!ok)ko++;console.log((ok?"ok  ":"NO  ")+t)};
for(const [sq,sett,live] of [["Lecce",0,0],["Inter",6,1],["Bahia",10,0]]){
  const W=World.nuovo(L,F,11);C.scegli(W,L,sq);
  while(W.sett<sett)C.settimana(W,L);
  if(live){while(!C.prossimaPartita(W))C.settimana(W,L);C.inizia(W,L);C.passo(W,"e",true);C.passo(W,"e",true)}
  const v=cl(W),inCampo={};
  if(v.live&&v.live.campo)["h","a"].forEach(c=>{const S=v.live.campo[c];if(!S)return;S.t.forEach(y=>{y.length=3;inCampo[y[0]]=1});S.u.forEach(y=>inCampo[y[0]]=1);delete S.k;S.w=0});
  for(const p of ["POR","NED"])for(const s of [1,2]){v.leghe[p+"_"+s].teams.forEach(t=>delete v.rose[t.n]);delete v.leghe[p+"_"+s]}
  for(const n in v.rose){const g=v.rose[n].g;g.forEach(x=>{delete x.l;delete x.r2});delete v.rose[n].k;
    for(const [r,k] of [["P",2],["D",7],["C",6],["A",5]]){const l=g.filter(x=>x.r===r).sort((a,b)=>a.v-b.v);while(l.length>k){const i=l.findIndex(x=>!inCampo[x.id]);if(i<0)break;g.splice(g.indexOf(l[i]),1);l.splice(i,1)}}}
  dice(!!C.controlla(cl(v),L),sq+": il salvataggio è davvero vecchio");
  const prima=cl(v.rose),w=C.aggiorna(cl(v),L,F),e=C.controlla(cl(w),L);
  dice(!e,sq+": si apre "+(e||""));
  dice(Object.keys(prima).every(n=>prima[n].g.every(g=>w.rose[n].g.some(x=>x.id===g.id&&x.n===g.n&&x.eta===g.eta))),sq+": gli stessi giocatori");
  dice(Object.values(w.rose).every(r=>r.g.length>=22&&r.g.every(g=>g.r==="P"||g.l)&&[["P",3],["D",7],["C",6],["A",5]].every(x=>r.g.filter(g=>g.r===x[0]).length>=x[1])),sq+": rose complete, con i lati");
  const s=JSON.stringify(w);C.aggiorna(w,L,F);dice(s===JSON.stringify(w),sq+": riaprirlo non cambia altro");
  if(w.live){C.finoAllaFine(w);C.chiudi(w,L)}while(!w.fine)C.settimana(w,L);
  if(C.deveScegliere(w))w.mio.fine.scelta=w.mio.fine.off[0];C.prossima(w,L);C.settimana(w,L);
  const f=C.controlla(cl(w),L);dice(!f,sq+": arriva alla stagione dopo "+(f||""));
}
console.log(ko?ko+" KO":"tutto ok");process.exit(ko?1:0);
