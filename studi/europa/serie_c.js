// Controllo breve della Serie C (circa mezzo minuto): solo Italia, senza coppe e senza rose. Uso: node studi/europa/serie_c.js [anni] [storie] [squadra]
const S=(process.env.SRC||"../../src")+"/",C=require(S+"coppe.js");C.nuovo=w=>{w.eu={est:{},sett:99}};const W=require(S+"world.js"),L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori,E=require(S+"engine.js");
{const K=require(S+"nazionali.js").F;for(const c in K)if(c!=="ITA")delete K[c]}
C.fine=()=>null;C.poi=()=>{};for(const p of Object.keys(W.PIRAMIDI))if(p!=="Italia")delete W.PIRAMIDI[p];
const Y=+process.argv[2]||30,H=+process.argv[3]||20,N=process.argv[4]||"Vis Pesaro",serie=W.PIRAMIDI.Italia.serie,md=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=md(a);return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
const liv=serie.map(()=>[]),dis=serie.map(()=>[]),pos=[],pos1=[],dove={},scese1=[];let male=0,resta=0,tot=0,su=0;
for(let h=0;h<H;h++){const w=W.nuovo(L,F,900+h),n0=Object.values(w.leghe).reduce((s,l)=>s+l.teams.length,0)+w.fuori.Italia.length;
  for(let y=0;y<Y;y++){while(W.settimana(w,L));
    const f=w.fine.leghe;serie.forEach((id,i)=>{const T=w.leghe[id].teams,c=W.classifica(w,L,id);(liv[i][y]=liv[i][y]||[]).push(md(T.map(E.forza)));(dis[i][y]=dis[i][y]||[]).push(sd(c.map(x=>x.pt)));
      const p=c.findIndex(x=>T[x.i].n===N);if(p>=0){dove[id]=(dove[id]||0)+1;if(i===2){pos.push(p+1);if(!y){pos1.push(p+1);scese1.push(f[id].giu.includes(N)?1:0)}}}
      if(i&&f[id].su.length!==f[serie[i-1]].giu.length)male++;});
    const u=f[serie[serie.length-1]];if(u.giu.length!==w.fine.entrate.Italia.length||serie.length>2&&(u.giu.length!==3||u.su.length!==4||new Set(u.giu.concat(u.su)).size!==7))male++;
    if(serie.length>2){const e=new Set(w.fine.entrate.Italia);W.prossima(w,L);const s=new Set(w.leghe.ITA_C.teams.map(t=>t.n));tot+=3;for(const n of e)if(s.has(n))resta++}else W.prossima(w,L);
    if(Object.values(w.leghe).some(l=>l.teams.length!==20)||Object.values(w.leghe).reduce((s,l)=>s+l.teams.length,0)+w.fuori.Italia.length!==n0)male++;
  }}
const r=(a,x,y)=>md(a.slice(x,y).flat()).toFixed(1);
serie.forEach((id,i)=>console.log(id,"livello: anno 1",r(liv[i],0,1),"| anni 2-10",r(liv[i],1,10),"| 11-20",r(liv[i],10,20),"| 21-30",r(liv[i],20,30),"  dispersione punti",r(dis[i],0,1),r(dis[i],1,10),r(dis[i],10,20),r(dis[i],20,30)));
console.log("conti sbagliati:",male,"| entrate in C presenti l'anno dopo",resta+"/"+tot);
if(pos.length)console.log(N+": posizione media in C, primo anno",md(pos1).toFixed(1),"(retrocessa",(100*md(scese1)).toFixed(0)+"%), tutti gli anni in C",md(pos).toFixed(1),"| stagioni per serie",JSON.stringify(dove),"su",H*Y);
