// Prove del mondo di gioco: calendario comune, numero di squadre, salvataggio a metà stagione, ripetibilità, file danneggiati
"use strict";
const W=require("./world.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori,E=require("./engine.js");
let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
for(const G of [30,38,46]){const s=W.settimane(G);ok(`${G} giornate: settimane distinte, crescenti, ultima = ${W.SETT}`,s.length===G&&s[G-1]===W.SETT&&s.every((x,i)=>!i||x>s[i-1]));}
{let mx=0,bene=true;for(const n of [16,18,20,24])for(let s=0;s<100;s++){const q=Array(n).fill(""),v=new Set();E.schedule(n,E.mulberry32(s)).forEach(g=>g.forEach(m=>{q[m.h]+="C";q[m.a]+="F";v.add(m.h+"-"+m.a)}));
  if(v.size!==n*(n-1)||q.some(x=>x.length!==2*n-2||x.replace(/F/g,"").length!==n-1))bene=false;q.forEach(x=>x.match(/C+|F+/g).forEach(y=>mx=Math.max(mx,y.length)))}
 ok("calendario: ogni coppia andata e ritorno, casa e fuori alternate, al massimo 3 di fila (trovate "+mx+")",bene&&mx<=3)}
const fine=w=>{while(W.settimana(w,L));return w},cl=x=>JSON.parse(JSON.stringify(x));
const a=W.nuovo(L,F,123),b=W.nuovo(L,F,123);const n0=Object.keys(L).map(k=>L[k].teams.length).join();
let giusti=true,unici=true,catena=true;const visti=new Set();
for(let y=0;y<30;y++){for(let i=0;i<23;i++)W.settimana(b,L);const c=cl(b);fine(a);fine(c);fine(b);
  if(JSON.stringify(a)!==JSON.stringify(c)||JSON.stringify(a)!==JSON.stringify(b))catena=false;
  if(W.controlla(cl(a),L)){giusti=false;console.log(W.controlla(cl(a),L))}
  const f=a.fine.leghe;[["ITA_A","ITA_B"],["ENG_1","ENG_2"],["ENG_2","ENG_3"],["ENG_3","ENG_4"],["BRA_A","BRA_B"],["ESP_1","ESP_2"],["GER_1","GER_2"],["GER_2","GER_3"],["FRA_1","FRA_2"]].forEach(([s,g])=>{if(f[s].giu.length!==f[g].su.length||new Set(f[g].su).size!==f[g].su.length)giusti=false});
  for(const l of Object.values(a.leghe)){const s=new Set(l.teams.map(t=>t.n));for(const n of s)if(W.RISERVE[n]&&s.has(W.RISERVE[n]))unici=false}
  Object.values(a.fine.entrate).flat().forEach(n=>visti.add(n));
  W.prossima(a,L);W.prossima(b,L);
  if(Object.keys(L).map(k=>a.leghe[k].teams.length).join()!==n0)giusti=false;
  const t=Object.values(a.leghe).flatMap(l=>l.teams.map(t=>t.n)).concat(Object.values(a.fuori).flat().map(t=>t.n));if(new Set(t).size!==t.length)unici=false;}
ok("30 annate: serie sempre complete, scambi pari",giusti);ok("nessuna squadra doppia, nessuna squadra B con la prima squadra",unici);ok("salvataggio a metà stagione e stesso seme = stessa storia",catena);
ok("seme diverso = storia diversa",JSON.stringify(fine(W.nuovo(L,F,124)).albo)!==JSON.stringify(fine(W.nuovo(L,F,123)).albo));
// salvataggio di quando c'erano meno paesi: a metà stagione e a stagione finita
for(const sett of [23,50]){const v=W.nuovo(L,F,9);fine(v);W.prossima(v,L);while(v.sett<sett)W.settimana(v,L);const u=cl(v),ita=JSON.stringify(v.leghe.ITA_A);
  for(const p of ["Spagna","Germania","Francia"]){W.PIRAMIDI[p].serie.forEach(id=>{delete u.leghe[id];u.albo.forEach(x=>delete x.c[id]);if(u.fine)delete u.fine.leghe[id]});delete u.fuori[p];delete u.rif[p];if(u.fine)delete u.fine.entrate[p]}
  const prima=!!W.controlla(cl(u),L);W.aggiorna(u,L,F);const dopo=W.controlla(cl(u),L);fine(u);W.prossima(u,L);ok(`salvataggio vecchio portato avanti (settimana ${sett}) ${dopo||""}`,prima&&!dopo&&JSON.stringify(v.leghe.ITA_A)===ita&&!W.controlla(cl(u),L));}
const m=cl(a);m.leghe.ITA_A.teams[0].attAbs="<b>";ok("file danneggiato rifiutato",!!W.controlla(m,L)&&!!W.controlla({},L)&&!!W.controlla(null,L)&&!W.controlla(cl(a),L));
const z=fine(W.nuovo(L,F,5));console.log("peso salvataggio",Math.round(JSON.stringify(z).length/1024),"KB; salite dalle serie non simulate in 30 anni:",visti.size);
for(const k of ["ITA_B","ENG_2","BRA_B","ESP_2","GER_1","GER_2","GER_3","FRA_1","FRA_2"])console.log(k,z.fine.leghe[k].gare.map(g=>`${g.nome}: ${g.a}-${g.b} ${g.ris} ${g.nota} → ${g.v}`).join(" | "),"SU",z.fine.leghe[k].su.join(", "),"GIÙ",z.fine.leghe[k].giu.join(", "));
process.exit(ko?1:0);
