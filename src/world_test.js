// Prove del mondo di gioco: calendario comune, numero di squadre, salvataggio a metà stagione, ripetibilità, file danneggiati
"use strict";
const W=require("./world.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori,E=require("./engine.js"),Q=require("./coppe.js");
let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
for(const G of [30,34,38,42,46]){const s=W.settimane(G,"ENG"),due=s.filter((x,i)=>x===s[i-1]);ok(`${G} giornate: dalla settimana ${W.PRIMA} alla ${W.ULTIMA}, infrasettimanali ${due.join(", ")||"nessuno"}`,s.length===G&&s[0]===W.PRIMA&&s[G-1]===W.ULTIMA&&due.length===Math.max(0,G-42)&&!due.some(x=>Q.occupata(x,"ENG"))&&s.every((x,i)=>!i||x>=s[i-1]));}
{let mx=0,bene=true;for(const n of [16,18,20,24])for(let s=0;s<100;s++){const q=Array(n).fill(""),v=new Set();E.schedule(n,E.mulberry32(s)).forEach(g=>g.forEach(m=>{q[m.h]+="C";q[m.a]+="F";v.add(m.h+"-"+m.a)}));
  if(v.size!==n*(n-1)||q.some(x=>x.length!==2*n-2||x.replace(/F/g,"").length!==n-1))bene=false;q.forEach(x=>x.match(/C+|F+/g).forEach(y=>mx=Math.max(mx,y.length)))}
 ok("calendario: ogni coppia andata e ritorno, casa e fuori alternate, al massimo 3 di fila (trovate "+mx+")",bene&&mx<=3)}
const fine=w=>{while(W.settimana(w,L));return w},cl=x=>JSON.parse(JSON.stringify(x));
const a=W.nuovo(L,F,123),b=W.nuovo(L,F,123);const n0=Object.keys(L).map(k=>L[k].teams.length).join();
let salgonoB=false,postoEu=true,giusti=true,unici=true,catena=true;const visti=new Set();
for(let y=0;y<30;y++){for(let i=0;i<23;i++)W.settimana(b,L);const c=cl(b);fine(a);fine(c);fine(b);
  if(JSON.stringify(a)!==JSON.stringify(c)||JSON.stringify(a)!==JSON.stringify(b))catena=false;
  if(W.controlla(cl(a),L)){giusti=false;console.log(W.controlla(cl(a),L))}
  const f=a.fine.leghe;Object.values(W.PIRAMIDI).filter(p=>!p.pari).flatMap(p=>p.serie.slice(1).map((g,i)=>[p.serie[i],g])).forEach(([s,g])=>{if(f[s].giu.length!==f[g].su.length||new Set(f[g].su).size!==f[g].su.length)giusti=false});
  for(const l of Object.values(a.leghe)){const s=new Set(l.teams.map(t=>t.n));for(const n of s)if(W.RISERVE[n]&&s.has(W.RISERVE[n]))unici=false}
  Object.values(a.fine.entrate).flat().forEach(n=>visti.add(n));
  for(const p of Object.values(W.PIRAMIDI))if(a.leghe[p.serie[0]].teams.some(t=>W.RISERVE[t.n]))salgonoB=true;
  {const A=Q.accesso(a,L),v=f.NED_1.eu,dove=["CL","EL","C","P","E","K"].filter(k=>A[k].some(x=>x.n===v)),n=Object.keys(A.naz).filter(x=>A.naz[x]==="NED").length;if(!v||dove.length!==1||n<Q.quantiPosti(a,"NED"))postoEu=false}
  W.prossima(a,L);W.prossima(b,L);
  if(Object.keys(L).map(k=>a.leghe[k].teams.length).join()!==n0)giusti=false;
  const t=Object.values(a.leghe).flatMap(l=>l.teams.map(t=>t.n)).concat(Object.values(a.fuori).flat().map(t=>t.n));if(new Set(t).size!==t.length)unici=false;}
ok("30 annate: serie sempre complete, scambi pari",giusti);ok("nessuna squadra doppia, nessuna squadra B con la prima squadra",unici);ok("salvataggio a metà stagione e stesso seme = stessa storia",catena);
ok("nessuna squadra B nelle prime serie",!salgonoB);ok("chi vince il playoff europeo olandese va nelle coppe",postoEu);
{const w=fine(W.nuovo(L,F,31)),x=c=>Q.accesso(w,L).extra.includes(c)?1:0,A=Q.accesso(w,L),cl=c=>A.CL.filter(y=>y.c===c&&[1,2].includes(y.pos)).length;
 ok("posti europei: due diretti in Champions al Portogallo, uno all'Olanda (extra "+A.extra+")",cl("POR")===2&&(cl("NED")===1||x("NED")===1||A.P.every(y=>y.c!=="NED"))&&Q.quantiPosti(w,"POR")===6+x("POR")&&Q.quantiPosti(w,"NED")===5+x("NED"))}
// Olanda, serie chiusa: retrocedono insieme le prime squadre di due Jong; al loro posto entrano altre squadre B
{const w=W.nuovo(L,F,6);["Ajax","PSV Eindhoven","Utrecht"].forEach(n=>{const t=w.leghe.NED_1.teams.find(x=>x.n===n);t.attAbs=t.difAbs=t.qualAbs=-60});fine(w);const z=w.fine,jong=z.leghe.NED_2.giu.slice(),e=z.entrate["Olanda"].slice();W.prossima(w,L);const n=w.leghe.NED_2.teams.map(t=>t.n);
 ok("Olanda: "+z.leghe.NED_1.giu.join(", ")+" retrocesse, escono "+jong.join(", ")+", entrano "+e.join(", "),jong.length>=2&&jong.every(x=>W.RISERVE[x])&&n.length===20&&!n.some(x=>n.includes(W.RISERVE[x]))&&!W.controlla(cl(w),L))}
ok("seme diverso = storia diversa",JSON.stringify(fine(W.nuovo(L,F,124)).albo)!==JSON.stringify(fine(W.nuovo(L,F,123)).albo));
// salvataggio di quando c'erano meno paesi: a metà stagione e a stagione finita
const TOGLI=(process.env.TOGLI||"Spagna,Germania,Francia;Portogallo,Olanda").split(";").map(x=>x.split(","));
for(const via of TOGLI)for(const sett of [23,50]){const v=W.nuovo(L,F,9);fine(v);W.prossima(v,L);while(v.sett<sett)W.settimana(v,L);const u=cl(v),ita=JSON.stringify(v.leghe.ITA_A);
  for(const p of via){W.PIRAMIDI[p].serie.forEach(id=>{delete u.leghe[id];u.albo.forEach(x=>delete x.c[id]);if(u.fine)delete u.fine.leghe[id]});if(u.sp)u.sp.g=u.sp.g.filter(m=>u.leghe[m.id]);delete u.fuori[p];delete u.rif[p];if(u.fine)delete u.fine.entrate[p]}
  const prima=!!W.controlla(cl(u),L);W.aggiorna(u,L,F);const dopo=W.controlla(cl(u),L);fine(u);W.prossima(u,L);ok(`salvataggio senza ${via.join(", ")} portato avanti (settimana ${sett}) ${dopo||""}`,prima&&!dopo&&JSON.stringify(v.leghe.ITA_A)===ita&&!W.controlla(cl(u),L));}
const m=cl(a);m.leghe.ITA_A.teams[0].attAbs="<b>";ok("file danneggiato rifiutato",!!W.controlla(m,L)&&!!W.controlla({},L)&&!!W.controlla(null,L)&&!W.controlla(cl(a),L));
const z=fine(W.nuovo(L,F,5));console.log("peso salvataggio",Math.round(JSON.stringify(z).length/1024),"KB; salite dalle serie non simulate in 30 anni:",visti.size);
for(const k of ["ITA_B","ENG_2","BRA_B","ESP_2","GER_1","GER_2","GER_3","FRA_1","FRA_2","POR_1","POR_2","NED_1","NED_2"])console.log(k,z.fine.leghe[k].gare.map(g=>`${g.nome}: ${g.a}-${g.b} ${g.ris} ${g.nota} → ${g.v}`).join(" | "),"SU",z.fine.leghe[k].su.join(", "),"GIÙ",z.fine.leghe[k].giu.join(", "));
process.exit(ko?1:0);
