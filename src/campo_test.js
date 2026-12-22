// Prove di chi è in campo: cambi, cartellini, infortuni, ripresa da salvataggio. Uso: node campo_test.js
"use strict";
const S="./", World=require(S+"world.js"),C=require(S+"carriera.js"),L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori;
const cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
const a=World.nuovo(L,F,21);C.scegli(a,L,"Inter");let b=cl(a),err="",gare=0,eu=0,ce={},prop=0,som=0;
for(let i=0;i<30;i++){for(const w of [a,b]){const P=C.prossimaPartita(w);C.inizia(w,L);if(w===a){gare++;eu+=!!P.eu}
   let k=0;while(!C.finita(w)){const at=["e","o","d"][(i+k++)%3];const p=C.proposta(w,at);if(p){const pre=JSON.stringify(w);C.proposta(w,at);if(pre!==JSON.stringify(w))err="la proposta modifica la partita";if(k%2&&at!==w.live.att){C.sostituisci(w,at);if(w===a)prop++;if(!w.live.ev.some(e=>e.k==="cambio"&&e.g===p.entra.id&&e.e===p.esce.id))err="cambio diverso dalla proposta"}}
     C.passo(w,at);if(w===b)b=b;const c=C.controlla(cl(w),L);if(c)err=c;if(w===b){const z=cl(b);for(const q in b)delete b[q];Object.assign(b,z)}}
   if(w===a){const v=w.live;w.live.ev.forEach((e,j,l)=>{ce[e.k]=(ce[e.k]||0)+1;if(j&&e.t<l[j-1].t-1e-9)err="ordine eventi "+l[j-1].k+" "+e.k});
     for(const c of ["h","a"])if(v.campo[c]){const s=v.campo[c],cam=v.ev.filter(e=>e.k==="cambio"&&e.c===c).length,ros=v.ev.filter(e=>e.k==="rosso"&&e.c===c).length;if(cam>5+!!v.sup||s.r+cam!==5+!!v.sup)err="numero cambi";if(s.t.length<11-ros-1)err="uomini";
       const nomi=v.ev.filter(e=>e.c===c&&e.k==="gol").every(e=>e.n);if(!nomi)err="gol senza nome";const g=v.ev.filter(e=>e.k==="giallo"&&e.c===c).length,sg=v.stat.gi.filter(e=>e.c===c).length;if(g!==sg)err="gialli diversi tra statistiche ed eventi";
       const fu=new Set();v.ev.filter(e=>e.c===c&&e.g).forEach(e=>{if(fu.has(e.g))err="fuori ma presente: "+e.k;if(e.k==="cambio")fu.add(e.e);if(e.k==="rosso")fu.add(e.g)})}else som++}
   C.chiudi(w,L)}
  if(JSON.stringify(a)!==JSON.stringify(b)){err="ripresa diversa a "+i;break}}
console.log(gare,"gare,",eu,"europee, avversarie senza rosa",som,"proposte accettate",prop,JSON.stringify(ce));ok("al massimo 5 cambi, chi esce non torna, eventi in ordine, gialli uguali alle statistiche, ripresa identica "+err,!err);
C.inizia(a,L);C.passo(a,"e");C.passo(a,"e");
const g=[w=>w.live.campo.h.t[0][0]="x",w=>w.live.campo.h=null,w=>w.live.campo.h.r=99,w=>delete w.rose,w=>delete w.rose.Inter,w=>w.rose.Inter.g[0].n="<b>",w=>w.live.rossi=[{t:.5,c:"h",g:"zz",u:.1}],w=>w.live.inf=5,w=>w.leghe.ITA_A.teams[0].oa="a",w=>w.live.ev.push({t:.1,k:"gol",c:"h",n:{}})];
ok("manomissioni rifiutate "+g.map(f=>{const w=cl(a);f(w);return !!C.controlla(w,L)}).join(),!C.controlla(cl(a),L)&&g.every(f=>{const w=cl(a);f(w);return !!C.controlla(w,L)}));
// salvataggio di prima delle rose, con partita in corso
{const w=cl(a);delete w.rose;delete w.pr;delete w.live.campo;delete w.live.rossi;delete w.live.gialli;delete w.live.inf;for(const id in w.leghe)w.leghe[id].teams.forEach(t=>{delete t.oa;delete t.od});const c=C.controlla(cl(w),L);while(!C.passo(w,"e",true));C.chiudi(w,L);const m=!!w.rose;for(let i=0;i<4;i++)C.settimana(w,L);ok("salvataggio vecchio con partita in corso "+c+" "+C.controlla(cl(w),L)+" "+m,!c&&!C.controlla(cl(w),L)&&w.rose)}
// formazione a mano, squadra prevista e novità della settimana
{const w=World.nuovo(L,F,33);C.scegli(w,L,"Milan");let er="",gare=0,coperti=0,nEu=0,rie=0;
 const K=require(S+"campo.js"),R=require(S+"rosa.js"),scegli=m=>{const q=C.rosa(w),u=new Set();return K.posti(m).map((p,i)=>{if(i%4===3)return "";const g=q.g.find(x=>x.r===p&&!u.has(x.id))||q.g.find(x=>x.r!=="P"&&!u.has(x.id));u.add(g.id);return g.id})};
 for(let i=0;i<45&&C.prossimaPartita(w);i++){
  if(i%9===0){const m=["3-4-3","4-3-3","5-3-2","4-5-1","3-5-2"][i/9];const e=C.schiera(w,m,scegli(m));if(e)er=e}
  const pre=JSON.stringify(w),q=C.rosa(w);if(JSON.stringify(w)!==pre)er="C.rosa modifica il mondo";
  if(q.undici.length!==11||new Set(q.undici.map(x=>x.id)).size!==11||!q.mano||q.undici.some(x=>!q.g.find(g=>g.id===x.id).abile))er="undici non valido";
  q.scelta.forEach((id,k)=>{if(!id)return;const g=q.g.find(x=>x.id===id);if(g.abile&&q.undici[k].id!==id)er="scelta non rispettata";if(!g.abile)coperti++});
  C.inizia(w,L);const v=w.live,c=v.casa?"h":"a";if(JSON.stringify(v.campo[c].t.map(x=>x[0]))!==JSON.stringify(q.undici.map(x=>x.id)))er="in campo diversi dal previsto "+i;
  if(!C.schiera(w,"4-4-2"))er="formazione cambiata a partita in corso";if(C.controlla(cl(w),L))er=C.controlla(cl(w),L);
  while(!C.passo(w,"e",true));const eu=!!v.eu,gol=v.ev.filter(e=>e.k==="gol"&&e.c===c).length;C.chiudi(w,L);gare++;nEu+=eu;
  const n=w.mio.nov,x=n[n.length-1];if(!!x.eu!==eu||x.gol.length!==gol||n.length>2||n.length===2&&!(n[0].eu&&!n[1].eu))er="novità sbagliate";
  const g=C.rosa(w).g;Object.keys(x.voti).forEach(id=>{if(!g.find(y=>y.id===id))er="voto a chi non c'è"});if(C.controlla(cl(w),L))er=C.controlla(cl(w),L)}
 const g=C.rosa(w).g,P=g.filter(x=>x.r==="P")[0].id,A=g.filter(x=>x.r==="A")[0].id;
 ok("formazione a mano: "+gare+" gare, "+nEu+" europee, "+coperti+" assenti coperti "+er,!er&&coperti>0);
 ok("scelte sbagliate rifiutate",[["9-9-9"],["__proto__"],["4-4-2",[A]],["4-4-2",[P,P]],["4-4-2",["",A,A]],["4-4-2",["zz"]],["4-4-2",Array(12).fill("")]].every(a=>typeof C.schiera(w,a[0],a[1])==="string"));
 const man=[x=>x.rose.Milan.f.m="z",x=>x.rose.Milan.f.t[1]="q-q",x=>x.rose.Milan.f.t.pop(),x=>x.mio.nov[0].avv="<b>",x=>x.mio.nov={},x=>x.mio.nov[0].voti={"<":3}];
 ok("manomissioni di formazione e novità rifiutate",man.every(f=>{const x=cl(w);f(x);return !!C.controlla(x,L)}));
 while(!w.fine)C.settimana(w,L);if(w.mio.fine&&C.deveScegliere(w)){w.mio.fine.scelta=w.mio.fine.off[0]}const n0=w.mio.n;C.prossima(w,L);
 ok("anno nuovo "+C.controlla(cl(w),L),!C.controlla(cl(w),L)&&!w.mio.nov&&(w.mio.n!==n0||!!w.rose[n0].f)&&C.rosa(w).undici.length===11);
 C.schiera(w,null);ok("ritorno all'automatico",!C.rosa(w).mano&&C.rosa(w).modulo===w.rose[w.mio.n].modulo)}
process.exit(ko?1:0);
