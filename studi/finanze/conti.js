// Prova dei conti: qualche stagione per club, voce per voce.
// Uso: node conti.js Palermo,Modena semi=11,12 modo=all|man|rifa|spende stagioni=5 k=1 fisso=1 > righe JSON (una per stagione)
// all = Allenatore muto; chiede = Allenatore che vuole due rinforzi a finestra; rifa = Allenatore che chiede ogni ruolo e segna fuori dai piani tutti quelli che può; man = Manager che non tocca nulla;
// deficit = Manager che in estate spende fino alla quota k della cassa (o al budget, se è più alto) e a gennaio vende finché la stagione non torna in pari;
// spende = Manager che a ogni finestra compra i migliori rinforzi finché ha soldi. k = quota del budget concessa (riserva + utile stimato, più le cessioni), "cassa" = fino alla cassa. fisso = 1: nessun esonero (la fiducia vera si segna in fid)
"use strict";
const S=__dirname+"/../../src/",L=require(S+"leagues.js")(),B=require(S+"blasone.json").fuori,World=require(S+"world.js"),C=require(S+"carriera.js"),F=require(S+"finanze.js"),D=require(S+"direttore.js"),A=require(S+"affari.js"),E=require(S+"engine.js"),M_=require(S+"mercato.js");
require(S+"manager.js").auto.si=true;
const o={semi:"11",modo:"all",stagioni:"5",k:"1",fisso:"1",nomi:""};process.argv.slice(3).forEach(x=>{const [k,v]=x.split("=");o[k]=v});
const dove=(W,n)=>{for(const id in W.leghe){const t=W.leghe[id].teams.find(t=>t.n===n);if(t)return {id,t}}return null},md=a=>{a=a.slice().sort((x,y)=>x-y);return a[a.length>>1]};
F.tetto=W=>{const G=W.mio.fin,m=G.mov,n=(m.ces||0)+(m.acq||0);if(o.modo==="deficit")return Math.max(0,F.margine(W,L),+o.k*G.cassa);if(o.modo!=="spende")return Infinity;if(o.k==="cassa")return Math.max(0,G.cassa);const b=F.finale(W,L)-n;return Math.max(0,Math.min(G.cassa,(b>0?+o.k*b:b)+n))};
// compra: a ogni passo il rinforzo che migliora di più un titolare, prezzo e resto dello stipendio dentro il budget; vende le riserve in esubero
function spendi(W,n){
  for(let giro=0;giro<4;giro++){const bud=F.tetto(W);if(!(bud>0)||W.rose[n].g.length>=A.MAX)return;
    const c=A.club(W),r=1-W.sett/World.SETT,l=A.cerca(W,{p:bud,si:true},"v").filter(x=>x.v>c.perno(x.g.r)[0]+1).slice(0,25);let best=null;
    for(const x of l){const i=o.k==="cassa"||o.modo==="deficit"?0:A.ingaggio(W,L,x.g)*r;if(x.e+i>bud)continue;const u=(A.occhio(W,x.g).v-c.perno(x.g.r)[0]);if(!best||u>best.u)best={x,u}}
    if(!best||A.offri(W,best.x.id,best.x.e).r!=="si")return}
}
// rientra: da metà anno, se la stagione è avviata al rosso, mette in vendita chi copre il buco e accetta le offerte da almeno 0,85 volte il valore (a fine finestra qualsiasi)
function rientra(W,n){
  if(F.finale(W,L)>=0)return;const r=1-W.sett/World.SETT,l=W.rose[n].g.filter(g=>!g.z&&!A.resta(W,g)).sort((a,b)=>M_.valore(b)-M_.valore(a)).slice(0,8);l.forEach(g=>{if(A.stato(W).ven.indexOf(g.id)<0)A.vendita(W,g.id)});
  const O=A.offerte(W),x=l.map(g=>({g,o:(O[g.id]||[])[0]})).filter(y=>y.o&&(y.o.e>=.85*M_.valore(y.g)||A.passo(W)>5)).sort((a,b)=>a.o.e-b.o.e);
  while(x.length&&F.finale(W,L)<0){const b=-F.finale(W,L),i=x.findIndex(y=>y.o.e>=b),y=x.splice(i<0?x.length-1:i,1)[0];A.vendi(W,y.g.id,y.o.a)}
  l.forEach(g=>{if(A.stato(W).ven.indexOf(g.id)>=0)A.vendita(W,g.id)});
}
function vendiRiserve(W,n){const c=A.club(W),R=W.rose[n].g;if(R.length<=23)return;const O=A.offerte(W);R.filter(g=>!c.tit(g)&&!g.z&&!A.resta(W,g)&&g.eta>22).sort((a,b)=>b.eta-a.eta).slice(0,4).forEach(g=>{if(A.stato(W).ven.indexOf(g.id)<0)A.vendita(W,g.id);const x=O[g.id];if(x&&W.rose[n].g.length>22)A.vendi(W,g.id,x[0].a)})}
for(const n of process.argv[2].split(","))for(const seme of o.semi.split(",")){
  const W=World.nuovo(L,B,+seme);if(o.reali)W.reali=1;C.scegli(W,L,n,["man","spende","deficit"].includes(o.modo)?undefined:{gest:"all"});let fv=60;
  for(let y=1;y<=+o.stagioni;y++){
    const q=dove(W,n),M=W.mio,ri=M.fin,r={n,seme:+seme,modo:o.modo+(o.modo==="spende"||o.modo==="deficit"?" "+o.k:""),y,id:q.id,liv:+L[q.id].level.toFixed(1),f:+E.forza(q.t).toFixed(1),b:+(q.t.blas||0).toFixed(1),ob:M.ob.pos,ap:ri.ap,sti0:Math.round(F.stipendi(W,L)),spb:ri.spb};
    const T=F.annoTipo(W,L);r.tipo=Math.round(Object.values(T).reduce((a,b)=>a+b,0));r.ric=Math.round(T.tv+T.spo+T.big+T.neg+T.pre);const prima=new Set(W.rose[n].g.map(g=>g.id));r.st="";
    while(!W.fine&&!M.eso){
      if(o.fisso==="1"){M.man.ult=0;const f0=M.fid;M.fid=70;C_(W);fv=Math.max(0,Math.min(100,fv+M.fid-70))}else C_(W);
      function C_(W){if(A.finestra(W)>=0){
        if(o.modo==="rifa"){W.rose[n].g.slice().sort((a,b)=>a.v-b.v).forEach(g=>{if(!D.fuori(W,g.id)&&!A.resta(W,g)&&D.postiFuori(W)>0)D.segnaFuori(W,g.id)});["P","D","C","A"].forEach(z=>{for(let k=0;k<3;k++)if(!D.scegliTu(W,L,z))break});D.stato(W).via=[]}
        if(o.modo==="chiede")D.liberi(W).slice(0,2).forEach(z=>{const S=D.stato(W),n0=S.f;if(!S.due)S.due=0;if(S.due<2&&D.scegliTu(W,L,z))S.due++;S.via=[]});
        if(o.modo==="deficit"){if(A.finestra(W)===0){vendiRiserve(W,n);spendi(W,n)}else rientra(W,n)}
        if(o.modo==="spende"){vendiRiserve(W,n);spendi(W,n)}
        if(D.si(W)&&D.stato(W).st&&!r.st.endsWith(D.stato(W).st.k)&&W.sett%24<5)r.st+=D.stato(W).st.k}
      C.settimana(W,L)}}
    if(M.eso||M.n!==n){console.log(JSON.stringify({...r,fine:"cacciato in corso"}));break}
    const dopo=new Set(W.rose[n].g.map(g=>g.id));r.via=[...prima].filter(x=>!dopo.has(x)).length;r.nuovi=[...dopo].filter(x=>!prima.has(x)).length;
    r.pos=M.fine.pos;r.sale=!!M.fine.sale;r.scende=!!M.fine.scende;r.camp=!!M.fine.camp;r.cassa=M.fin.cassa;r.f1=+E.forza(q.t).toFixed(1);r.sti1=Math.round(F.stipendi(W,L));r.sr=M.fin.sr;r.mov={...M.fin.mov};r.mon=M.fin.mon;
    if(o.fisso==="1"){fv=Math.max(0,Math.min(100,fv+M.fine.delta));M.fine.es=false}r.fid=o.fisso==="1"?fv:M.fid;r.con=M.fine.con||0;r.soc=F.societa(W,L).k;r.riv=+md(W.leghe[q.id].teams.filter(t=>t.n!==n).map(E.forza)).toFixed(1);r.nl=W.leghe[q.id].teams.length;r.rosa=W.rose[n].g.length;r.nf=(M.mer.tra||[]).filter(x=>x.f).length;
    console.log(JSON.stringify(r));
    if(C.deveScegliere(W))break;if(y<+o.stagioni){const e=C.controlla(JSON.parse(JSON.stringify(W)),L);if(e)console.error(n,seme,o.modo,y,e);if(o.fisso==="1")M.fid=70;C.prossima(W,L)}if(M.n!==n)break;
  }}
