// Prove di chi è in campo: cambi, cartellini, infortuni, ripresa da salvataggio. Uso: node campo_test.js
"use strict";require("./manager.js").auto.si=true;
const S="./", World=require(S+"world.js"),C=require(S+"carriera.js"),L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori;
const cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
const a=World.nuovo(L,F,21);C.scegli(a,L,"Inter");let b=cl(a),err="",gare=0,eu=0,ce={},prop=0,som=0;
for(let i=0;i<30;i++){for(const w of [a,b]){const P=C.prossimaPartita(w);C.inizia(w,L);if(w===a){gare++;eu+=!!P.eu}
   let k=0;while(!C.finita(w)){const at=["e","o","d"][(i+k++)%3];const p=C.proposta(w,at);if(p){const pre=JSON.stringify(w);C.proposta(w,at);if(pre!==JSON.stringify(w))err="la proposta modifica la partita";if(k%2&&at!==w.live.att){C.sostituisci(w,at);if(w===a)prop++;if(p.entra&&!w.live.ev.some(e=>e.k==="cambio"&&e.g===p.entra.id&&e.e===p.esce.id))err="cambio diverso dalla proposta"}}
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
// proposte: anche tornando all'equilibrio, sempre dentro un modulo esistente
{const w0=World.nuovo(L,F,8),R=require(S+"rosa.js");C.scegli(w0,L,"Torino");let er="",n={o:0,d:0,e:0},pr={o:0,d:0,e:0},mo={o:0,d:0,e:0},sp=0,fuori=0,rientri=0,torna=0,via=0;
 const K=t=>["D","C","A"].map(r=>t.filter(x=>x[1]===r).length),dentro=x=>K(x.t).every((k,i)=>k<=R.MODULI[x.m]["DCA"[i]]);
 for(let i=0;i<200;i++){const w=w0,M=Object.keys(R.MODULI)[i%6];if(!C.prossimaPartita(w)){if(C.deveScegliere(w))w.mio.fine.scelta=w.mio.n;while(!w.fine)C.settimana(w,L);if(w.mio.fine&&C.deveScegliere(w))w.mio.fine.scelta=w.mio.fine.off[0];C.prossima(w,L);continue}
  C.schiera(w,M,[]);C.inizia(w,L);const v=w.live,x=v.campo[v.casa?"h":"a"],q=w.rose[x.n];if(!v.eu&&x.t.some(z=>q.g.find(g=>g.id===z[0]).q>0))er="squalificato in campionato";
  C.passo(w,"e");C.passo(w,"e");C.passo(w,"e");
  for(const at of i%2?["o","e"]:["d","e"]){if(C.finita(w))break;const prima=x.m,rossi=v.rossi.some(z=>z.ok===1)||v.inf.some(z=>z.ok===1),p=C.proposta(w,at);n[at]++;if(at==="e"&&x.m!==M&&!rossi){fuori++;if(p&&p.modulo)rientri++}if(p){pr[at]++;if(p.modulo)mo[at]++;if(p.sposta)sp++;C.sostituisci(w,at);
     if(p.modulo&&!rossi&&(x.m!==p.modulo.a||prima!==p.modulo.da)||!p.modulo&&x.m!==prima)er="modulo diverso dalla proposta";
     if(!rossi&&!dentro(x))er="troppi uomini in un reparto "+x.m+" "+K(x.t);if(at==="e"&&p.modulo&&prima!==M){via++;torna+=x.m===M}
     const c=C.controlla(cl(w),L);if(c)er=c}
   C.passo(w,at)}
  while(!C.passo(w,w.live.att));C.chiudi(w,L)}
 console.log("     proposte su richieste",JSON.stringify(pr),JSON.stringify(n),"con modulo nuovo",JSON.stringify(mo),"solo spostamento",sp,"ritorni al modulo di partenza",torna+"/"+via,"proposte di rientro",rientri+"/"+fuori);
 ok("proposte coerenti con i moduli "+er,!er&&rientri>.6*fuori&&torna===via)}
// squalifica: fuori in campionato, disponibile in coppa
{const w=World.nuovo(L,F,8);C.scegli(w,L,"Inter");let e=0,l=0,er=0;const S0=w.rose.Inter;while(!(e&&l)&&C.prossimaPartita(w)){const P=C.prossimaPartita(w),g=S0.g.find(x=>x.id===C.rosa(w).undici[5].id);g.q=1;const x=C.rosa(w).g.find(y=>y.id===g.id).abile;C.inizia(w,L);
  const c=w.live.campo[w.live.casa?"h":"a"],d=C.campo(w),in_=d.campo.concat(d.panchina).some(y=>y.id===g.id);if(!!P.eu!==in_&&!g.i||x!==!!P.eu&&!g.i)er++;P.eu?e++:l++;if(C.controlla(cl(w),L))er++;C.finoAllaFine(w);C.chiudi(w,L)}
 ok("squalificati fuori in campionato e disponibili in coppa "+[l,e,er],e&&l&&!er)}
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
// cambi liberi dell'utente e affiatamento
{const w=World.nuovo(L,F,44);C.scegli(w,L,"Roma");w.mio.regole.cambi=false;let er="",fatti=0,spost=0,gare=0;const K=require(S+"campo.js");
 C.schiera(w,Object.keys(require(S+"rosa.js").POSTI).find(m=>m!==w.rose.Roma.modulo));const m=C.rosa(w).modulo,ab=x=>K.affiatamento(w.rose.Roma,x),a0=ab(m),s0=ab(w.rose.Roma.modulo);
 for(let i=0;i<14;i++){C.inizia(w,L);const c=w.live.casa?"h":"a";let k=0;gare++;
  while(!C.finita(w)){const q=C.campo(w),per=k++===1?5:0; /* cinque cambi tutti nella stessa pausa: nessun limite di interruzioni */
   if(k===1&&(!C.cambio(w,"x",q.panchina[0].id)||!C.cambio(w,q.campo[0].id,q.panchina.find(x=>x.r!=="P").id)))er="cambio impossibile accettato";
   for(let j=0;j<per;j++){const x=C.campo(w),es=x.campo.filter(y=>y.p!=="P")[(i+3*j)%9],en=x.panchina.filter(y=>y.r!=="P")[(i+j)%3];if(!en||!x.restano)break;const e=C.cambio(w,es.id,en.id);if(e)er=e;else{fatti++;const z=C.campo(w).campo.find(y=>y.id===en.id);if(!z||C.campo(w).campo.find(y=>y.id===es.id))er="cambio non fatto";if(z.p!==es.p)spost++}}
   if(C.campo(w).restano===0&&C.cambio(w,C.campo(w).campo[2].id,C.campo(w).panchina[0].id)!=="cambi finiti")er="sesto cambio";
   const n=C.campo(w).campo;for(const [r,mn] of [["D",3],["C",2],["A",1]])if(n.length===11&&n.filter(y=>y.p===r).length<mn)er="reparto scoperto";
   if(C.controlla(cl(w),L))er=C.controlla(cl(w),L);C.passo(w,"e")}
  const mie=w.live.ev.filter(e=>e.k==="cambio"&&e.c===c).length;if(mie>5+!!w.live.sup)er="troppi cambi";C.chiudi(w,L)}
 const a1={[m]:ab(m),[w.rose.Roma.modulo]:ab(w.rose.Roma.modulo)};ok(`cambi liberi: ${fatti} in ${gare} gare, ${spost} con cambio d'assetto ${er}`,!er&&fatti>40&&spost>0);
 ok(`affiatamento con il modulo nuovo ${a0} -> ${a1[m]}, con quello della squadra ${s0} -> ${a1[w.rose.Roma.modulo]}`,a1[m]>a0+15&&a1[w.rose.Roma.modulo]<s0);
 const pre=JSON.stringify(w),p=C.rosa(w,{m:"4-3-3"});ok("prova di un modulo senza cambiarlo: "+[p.att,p.dif,p.aff.v],p.modulo==="4-3-3"&&JSON.stringify(w)===pre);
 // con tutti al loro posto un modulo nuovo vale 80; ogni uomo fuori posto toglie qualcosa
 {const v=World.nuovo(L,F,45);C.scegli(v,L,"Roma");const R=v.rose.Roma,nu=Object.keys(require(S+"rosa.js").POSTI).filter(x=>x!==R.modulo),q0=C.rosa(v),t=q0.undici.map(x=>x.id),i=q0.undici.findIndex(x=>x.p==="D"),j=q0.undici.findIndex(x=>x.p==="A");
  const P=K.posti(R.modulo),o=P.map(()=>""),us={};q0.undici.forEach(x=>{const z=P.findIndex((p,k)=>p===x.p&&!o[k]);o[z]=x.id});const d=P.indexOf("D"),a=P.indexOf("A");[o[d],o[a]]=[o[a],o[d]];const s=C.rosa(v,{m:R.modulo,t:o}).aff,n=nu.map(x=>C.rosa(v,{m:x}).aff);
  ok("affiatamento: undici dello staff "+q0.aff.v+", un difensore e un attaccante scambiati "+s.v+", moduli nuovi "+n.map(x=>x.v),q0.aff.v>=90&&s.ruolo+s.secondo>=2&&s.v<q0.aff.v-5&&n.every(x=>x.modulo===20&&x.v>=60))}
 // centro-sinistra a tre: chi copre centro e destra perde un punto, affiatamento e media calano; cambiando modulo gli uomini scelti restano
 {const Rx=require(S+"rosa.js"),g=l=>({r:"C",l});ok("centro-sinistra: punti persi per lati",[["C",0],["S",0],["SC",0],["CD",1],["DC",1],["D",2]].every(([l,x])=>Rx.fuoriLato(g(l),"s")===x)&&Rx.fuoriLato(g("CS"),"d")===1&&["SC","DC","C"].every(l=>!Rx.fuoriLato(g(l),"s","A")&&!Rx.fuoriLato(g(l),"d","A"))&&Rx.fuoriLato(g("S"),"s","A")>0&&Rx.POSTI["4-3-3"].filter(x=>x.p==="C").map(x=>x.l).join("")==="sCd");
  const v=World.nuovo(L,F,47);C.scegli(v,L,"Roma");const P=K.posti("4-3-3"),q=C.rosa(v,{m:"4-3-3"}),t=P.map(()=>"");q.undici.forEach(x=>{t[P.findIndex((p,k)=>p===x.p&&!t[k])]=x.id});C.schiera(v,"4-3-3",t);const t2=C.riordina(v,"3-5-2",t),e=C.schiera(v,"3-5-2",t2),u=C.rosa(v).undici.map(x=>x.id);
  ok("cambio di modulo: stessi uomini",!e&&u.slice().sort().join()===t.slice().sort().join())}
 // le squadre del computer cambiano modulo, quella dell'utente no
 {const v=World.nuovo(L,F,46);C.scegli(v,L,"Roma");const u={},T={};let n=0,s=0;while(v.sett<30){C.settimana(v,L);for(const k in v.rose){const R=v.rose[k],x=R.o||R.modulo;if(k==="Roma"){if(R.o)u.Roma=9;continue}(u[k]=u[k]||new Set()).add(x);T[x]=(T[x]||0)+1;n++;s+=!R.o}}
  const c=Object.values(u).map(x=>x.size);ok("moduli delle avversarie: il solito "+Math.round(100*s/n)+"%, a testa "+Math.min(...c)+"-"+Math.max(...c)+", in tutto "+Object.keys(T).map(x=>x+" "+Math.round(100*T[x]/n)+"%").join(", "),!u.Roma&&Math.min(...c)>=2&&Math.max(...c)<=3&&Math.max(...Object.values(T))/n<.35&&!C.controlla(cl(v),L))}
 // senza la regola "cambi" nessun cambio ordinario automatico
 C.inizia(w,L);const c=w.live.casa?"h":"a";while(!C.passo(w,"e"));const obb=w.live.ev.filter(e=>e.c===c&&(e.k==="infortunio"||e.k==="rosso")).length;ok("cambi solo dell'utente",w.live.ev.filter(e=>e.k==="cambio"&&e.c===c).length<=2*obb)}
process.exit(ko?1:0);
