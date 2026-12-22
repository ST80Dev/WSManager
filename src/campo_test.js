// Prove di chi è in campo: cambi, cartellini, infortuni, ripresa da salvataggio. Uso: node campo_test.js
// Funziona solo dopo aver applicato docs/innesto_campo.diff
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
process.exit(ko?1:0);
