// Prove della carriera, divise in 4 processi alla volta. Uso: node carriera_test.js [stagioni per squadra=60] [parte: p, r, e, 0-7]
// 1) peso delle scelte sul gioco vero; 2) obiettivi, esoneri; 3) salvataggio a metà partita
"use strict";require("./manager.js").auto.si=true;
const E=require("./engine.js"),World=require("./world.js"),C=require("./carriera.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
const N=+(process.argv[2]||60),cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
const Z=process.argv[3];
if(!Z){const {spawn}=require("child_process"),coda=["p","e","r","0","1","2","3","4","5","6","7"],tot=[0,0,0,0,0];let ko=0;
  const uno=()=>{const z=coda.shift();if(!z)return Promise.resolve();return new Promise(fatto=>{let o="";const c=spawn(process.execPath,[__filename,String(N),z]);c.stdout.on("data",d=>o+=d);c.stderr.on("data",d=>o+=d);
    c.on("close",k=>{if(k)ko=1;o=o.replace(/^#(.*)\n/m,(_,x)=>{JSON.parse(x).forEach((v,i)=>tot[i]+=v);return""});process.stdout.write(o);fatto()})}).then(uno)};
  Promise.all([uno(),uno(),uno(),uno()]).then(()=>{const [st,cen,es,via,su]=tot;console.log(`Senza interventi, ${st} stagioni: obiettivo centrato ${(100*cen/st).toFixed(0)}%, esoneri ${(100*es/st).toFixed(0)}%, uscite dalle serie ${via}, offerte da squadre più forti ${(100*su/st).toFixed(0)}%`);process.exit(ko)});
}else{
const FI=C.FINE;
const STRAT={equilibrio:()=>"e",attacco:()=>"o",difesa:()=>"d","si adatta":(d,t,s)=>d<0?"o":d>0?"d":s<0?"d":t>=FI[3]-1e-9?"o":"e"};
// punti a stagione giocando 2N campionati interi contro le stesse avversarie, con le regole vere della partita
function punti(id,n,f){let tot=0,R=8*N;const T=L[id].teams,i=T.findIndex(t=>t.n===n),me=T[i],med=T.reduce((a,t)=>a+E.forza(t),0)/T.length;
  const r=E.mulberry32(9);const fr=(t,g)=>({attAbs:t.attAbs+L[id].sigma*g(),difAbs:t.difAbs+L[id].sigma*g()}),g=()=>Math.sqrt(-2*Math.log(1-r()))*Math.cos(2*Math.PI*r());
  for(let k=0;k<R;k++)for(const o of T){if(o===me)continue;for(const casa of [true,false]){const H=casa?me:o,A=casa?o:me,e=E.expected(fr(H,g),fr(A,g),{mu:L[id].mu,homeRatio:L[id].homeRatio}),st=E.liveInizio(e[0],e[1],r,E.edge(H,A));
    for(const t of FI)while(st.t<t){const d=casa?st.gh-st.ga:st.ga-st.gh,a=C.ATT[f(d,st.t,E.forza(me)-med+4)],c=C.ATT[C.sceltaCpu(d,st.t)],m=a[0]*c[1],s=a[1]*c[0];E.liveAvanti(st,t,r,casa?m:s,casa?s:m)}
    E.liveRecupero(st,r);const d=casa?st.gh-st.ga:st.ga-st.gh;tot+=d>0?3:d?0:1}}
  return tot/R}
if(Z==="p"){console.log("Punti a stagione per strategia:");
for(const [id,n] of [["ITA_A","Inter"],["ITA_A","Torino"],["ITA_A","Venezia"],["ITA_B","Palermo"],["SMR","Murata"]]){const b=punti(id,n,STRAT.equilibrio);
  console.log("  "+n.padEnd(9),"equilibrio",b.toFixed(1),Object.keys(STRAT).slice(1).map(s=>{const x=punti(id,n,STRAT[s])-b;return s+" "+(x>0?"+":"")+x.toFixed(1)}).join("  "))}
// carriere intere senza interventi
}if(Z==="p"){const W0=World.nuovo(L,F,77);console.log("Obiettivi:",["Inter","Juventus","Torino","Venezia","Palermo","Arezzo","Coventry City","Barnet","Flamengo","Tre Fiori","Murata","Real Madrid","Getafe","Borussia Dortmund","Union Berlin","Hertha BSC","SC Verl","Marseille","Angers","Reims"].map(n=>n+": "+C.obiettivo(W0,L,n).testo).join(" | "));
}if(/\d/.test(Z)){let es=0,st=0,cen=0,via=0,su=0,bad="";
for(const n of ["Inter","Torino","Arezzo","Barnet","Bahia","Murata","SC Verl","Angers"].slice(+Z,+Z+1))for(let s=0;s<3;s++){const W=World.nuovo(L,F,300+s);C.scegli(W,L,n);
  for(let y=0;y<Math.max(8,N/6);y++){while(!W.fine)C.settimana(W,L);const f=W.mio.fine;st++;es+=f.es;cen+=f.ok;via+=f.via;su+=f.off.length>0&&!f.es&&!f.via;
    const c=C.controlla(cl(W),L);if(c)bad=c;if(f.es||f.via){if(C.prossima(W,L))bad="passa senza scegliere";if(f.off.length!==3)bad="offerte "+f.off.length;f.scelta=f.off[0]}
    if(!C.prossima(W,L))bad="bloccato"}}
console.log("#"+JSON.stringify([st,cen,es,via,su]));
ok("carriere lunghe senza intoppi "+["Inter","Torino","Arezzo","Barnet","Bahia","Murata","SC Verl","Angers"][Z]+" "+bad,!bad);}if(Z==="r"){
const a=World.nuovo(L,F,8);C.scegli(a,L,"Bologna");for(let i=0;i<9;i++)C.settimana(a,L);C.inizia(a,L);C.passo(a,"o");C.passo(a,"d");const b=cl(a);ok("salvataggio a metà partita valido",!C.controlla(cl(a),L));
while(!C.passo(a,"e"));while(!C.passo(b,"e"));C.chiudi(a,L);C.chiudi(b,L);ok("ripresa a metà partita identica",JSON.stringify(a)===JSON.stringify(b));
const z=World.nuovo(L,F,8);C.scegli(z,L,"Bologna");C.inizia(z,L);z.live.st.gh="<img>";ok("partita manomessa rifiutata",!!C.controlla(z,L));
}if(Z==="e"){
// coppe europee: gara seguita a tratti, salvataggio a metà, tutte le gare di una stagione
const Q=require("./coppe.js"),e1=World.nuovo(L,F,21);C.scegli(e1,L,"Inter");let gare=0,meta="",sup=0;
for(let y=0;y<3;y++){while(!e1.fine){const P=C.prossimaPartita(e1);if(!P){C.settimana(e1,L);continue}C.inizia(e1,L);if(P.eu){gare++;C.passo(e1,"o");const c=C.controlla(cl(e1),L);if(c)meta=c+" "+P.eu.t}
    while(!C.passo(e1,"e"));C.chiudi(e1,L);if(P.eu&&P.eu.leg!==1&&P.eu.t!=="FC"){const m=Q.trovaB(e1,P.eu.c,P.eu.t,P.eu.p).g[P.eu.k];if(!m.v)meta="turno senza vincitrice";if(m.s)sup++}const c=C.controlla(cl(e1),L);if(c)meta=c+" dopo "+(P.eu?P.eu.t:P.g)}
  const f=e1.mio.fine;console.log("  Inter",y+1+"ª stagione:",f.pos+"ª,",f.eu?(f.eu.v?"vince ":"")+Q.TURNI[f.eu.t]+" di "+Q.NOMI[f.eu.c]:"niente coppe");if(C.deveScegliere(e1))f.scelta=f.off[0];C.prossima(e1,L)}
ok("partite europee seguite: "+gare+", supplementari "+sup+" "+meta,gare>=24&&!meta);
}process.exit(ko?1:0);}
