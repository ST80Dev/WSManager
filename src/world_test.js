// Prove del mondo di gioco: calendario comune, numero di squadre, salvataggio a metà stagione, ripetibilità, file danneggiati
"use strict";
const W=require("./world.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori,E=require("./engine.js");
let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
for(const G of [30,38,46]){const s=W.settimane(G);ok(`${G} giornate: settimane distinte, crescenti, ultima = ${W.SETT}`,s.length===G&&s[G-1]===W.SETT&&s.every((x,i)=>!i||x>s[i-1]));}
const fine=w=>{while(W.settimana(w,L));return w},cl=x=>JSON.parse(JSON.stringify(x));
const a=W.nuovo(L,F,123),b=W.nuovo(L,F,123);const n0=Object.keys(L).map(k=>L[k].teams.length).join();
let giusti=true,unici=true,catena=true;const visti=new Set();
for(let y=0;y<30;y++){for(let i=0;i<23;i++)W.settimana(b,L);const c=cl(b);fine(a);fine(c);fine(b);
  if(JSON.stringify(a)!==JSON.stringify(c)||JSON.stringify(a)!==JSON.stringify(b))catena=false;
  if(W.controlla(cl(a),L)){giusti=false;console.log(W.controlla(cl(a),L))}
  const f=a.fine.leghe;[["ITA_A","ITA_B"],["ENG_1","ENG_2"],["ENG_2","ENG_3"],["ENG_3","ENG_4"],["BRA_A","BRA_B"]].forEach(([s,g])=>{if(f[s].giu.length!==f[g].su.length||new Set(f[g].su).size!==f[g].su.length)giusti=false});
  Object.values(a.fine.entrate).flat().forEach(n=>visti.add(n));
  W.prossima(a,L);W.prossima(b,L);
  if(Object.keys(L).map(k=>a.leghe[k].teams.length).join()!==n0)giusti=false;
  const t=Object.values(a.leghe).flatMap(l=>l.teams.map(t=>t.n)).concat(Object.values(a.fuori).flat().map(t=>t.n));if(new Set(t).size!==t.length)unici=false;}
ok("30 annate: serie sempre complete, scambi pari",giusti);ok("nessuna squadra doppia",unici);ok("salvataggio a metà stagione e stesso seme = stessa storia",catena);
ok("seme diverso = storia diversa",JSON.stringify(fine(W.nuovo(L,F,124)).albo)!==JSON.stringify(fine(W.nuovo(L,F,123)).albo));
const m=cl(a);m.leghe.ITA_A.teams[0].attAbs="<b>";ok("file danneggiato rifiutato",!!W.controlla(m,L)&&!!W.controlla({},L)&&!!W.controlla(null,L)&&!W.controlla(cl(a),L));
const z=fine(W.nuovo(L,F,5));console.log("peso salvataggio",Math.round(JSON.stringify(z).length/1024),"KB; salite dalle serie non simulate in 30 anni:",visti.size);
for(const k of ["ITA_B","ENG_2","BRA_B"])console.log(k,z.fine.leghe[k].gare.map(g=>`${g.nome}: ${g.a}-${g.b} ${g.ris} ${g.nota} → ${g.v}`).join(" | "),"SU",z.fine.leghe[k].su.join(", "),"GIÙ",z.fine.leghe[k].giu.join(", "));
process.exit(ko?1:0);
