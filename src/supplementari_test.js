// Prove di supplementari e rigori giocati a tratti. Uso: node supplementari_test.js [prove=3000] [seme=21]
"use strict";require("./manager.js").auto.si=true;
const E=require("./engine.js"),World=require("./world.js"),C=require("./carriera.js"),Q=require("./coppe.js"),Stat=require("./partita_stat.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;
const N=+(process.argv[2]||3000),cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++},som=a=>a.reduce((x,y)=>x+y,0);
/* porta la partita in corso al 90' in parità, contando l'andata */
function parita(W){const v=W.live,s=v.st,a=v.eu.and||[0,0];s.gh=Math.max(0,a[1]-a[0]);s.ga=Math.max(0,a[0]-a[1]);s.t=1;s.fine=true;v.ev=[];
  for(let i=0,h=0,o=0;i<s.gh+s.ga;i++){i<s.gh?h++:o++;v.ev.push({t:.1*(i+1),k:"gol",c:i<s.gh?"h":"a",p:h+"-"+o})}delete v.stat;C.statistiche(W);return W}
/* copia per simulare: passo cambia solo W.live, il resto del mondo si condivide */
const leggera=seed=>Object.assign({},base,{seed,live:cl(base.live)});
const W=World.nuovo(L,F,+process.argv[3]||21),basi=[];C.scegli(W,L,"Inter");let sc=0;
while(basi.length<2&&sc++<400){if(W.fine){if(C.deveScegliere(W))W.mio.fine.scelta=W.mio.fine.off[0];C.prossima(W,L);continue}const P=C.prossimaPartita(W);if(!P){C.settimana(W,L);continue}C.inizia(W,L);
  if(P.eu&&P.eu.leg!==1&&P.eu.t!=="FC"&&!P.eu.dir)basi.push(cl(W));while(!C.passo(W,"e"));C.chiudi(W,L)}
ok("trovate gare a eliminazione: "+basi.map(b=>b.live.eu.t),basi.length===2);
if(process.env.DIAG)console.log("  in sospeso prima del salto al 90':",JSON.stringify({rossi:basi[0].live.rossi,inf:basi[0].live.inf}));
/* rossi e infortuni già sorteggiati per i 90 minuti saltati scatterebbero tutti insieme all'inizio dei supplementari, uguali in ogni prova */
for(const b of basi)b.live.rossi=b.live.inf=[];
const base=parita(cl(basi[0]));
ok("al 90' in parità non è finita e si va ai supplementari",C.manca(base)==="sup"&&!C.finita(base)&&!C.chiudi(cl(base),L));
let err="",g=0,dec=0,rig=0,vh=0,tiri=0,segn=0,ga=0,da=0,lungo=0,v1=0;const r=E.mulberry32(4),I=Q.indice(base),e=base.live.eu,x=Q.attesi(I,e.h,e.a,e.neutro,e.c);
/* le prime 60 con le formazioni in campo, le altre senza: il paragone con il calcolo automatico non deve dipendere dai moduli di questa gara */
for(let i=0;i<N;i++){const w=leggera(1000+i);if(i>=60)delete w.live.campo;while(!C.finita(w)){C.passo(w,"e");if(i<60){const q=C.controlla(cl(w),L);if(q)err=q}}
  const v=w.live,s=v.sup;if(Stat.controlla(v)||v.stat.mo.length!==124||C.adesso(w)!==124)err=err||"statistiche "+v.stat.mo.length;g+=s.gh+s.ga;if(s.gh!==s.ga){dec++;if(v.rig)err="rigori di troppo"}
  else{rig++;const h=som(v.rig.h),a=som(v.rig.a),n=v.rig.h.length+v.rig.a.length;if(h===a||Math.abs(v.rig.h.length-v.rig.a.length)>1)err="rigori "+JSON.stringify(v.rig);vh+=h>a;v1+=(h>a)===(v.rig.p==="h");tiri+=n;segn+=h+a;lungo+=n>10}
  if(i<60){const p=C.passa(w),t=cl(w);C.chiudi(t,L);const m=Q.trovaB(t,e.c,e.t,e.p).g[e.k];if(m.v!==(p==="h"?e.h:e.a)||m.s.join()!==[s.gh,s.ga].join()||!!m.d!==!!v.rig||World.controlla(t,L))err="risultato non passato alla coppa"}}
/* il confronto col calcolo automatico si fa senza formazioni: quelle di una sola partita, stanche e senza cambi, spostano i gol anche del 20%. Resta un +3-6% dalle mosse della avversaria nel secondo tempo supplementare */
g=0;dec=0;for(let i=0;i<N;i++){const w=leggera(1000+i);w.live.campo=null;w.live.rossi=w.live.gialli=w.live.inf=undefined;while(!C.finita(w))C.passo(w,"e");const s=w.live.sup;g+=s.gh+s.ga;dec+=s.gh!==s.ga}
for(let i=0;i<4*N;i++){const y=E.sampleScore(x[0]/3,x[1]/3,r);ga+=(y[0]+y[1])/4;da+=(y[0]!==y[1])/4}
ok("salvataggi, statistiche, minuti e passaggio alla coppa in "+N+" supplementari "+err,!err);
console.log(`  gol nei supplementari ${(g/N).toFixed(2)} (calcolo automatico ${(ga/N).toFixed(2)}), decisi prima dei rigori ${(100*dec/N).toFixed(0)}% (${(100*da/N).toFixed(0)}%)`);
ok("equilibrati, i supplementari rendono come il calcolo automatico",Math.abs(g-ga)/N<.1&&Math.abs(dec-da)/N<.04);
console.log(`  rigori: ${rig} serie, vince casa ${(100*vh/rig).toFixed(0)}%, chi comincia ${(100*v1/rig).toFixed(0)}%, segnati ${(100*segn/tiri).toFixed(0)}%, tiri a serie ${(tiri/rig).toFixed(1)}, a oltranza ${(100*lungo/rig).toFixed(0)}%`);
ok("ai rigori nessuna delle due è favorita",Math.abs(vh/rig-.5)<.05&&Math.abs(v1/rig-.5)<.05);
/* salvataggio di prima delle rose, fermo al 90' */
{const z=leggera(3);delete z.live.campo;delete z.live.rossi;delete z.live.gialli;delete z.live.inf;let e="";try{while(!C.passo(z,"e"));}catch(x){e=x.message}ok("supplementari anche in un salvataggio senza rose "+e,!e&&C.finita(z))}
const a=cl(base);C.passo(a,"o");const b=cl(a);while(!C.passo(a,"e"));while(!C.passo(b,"e"));ok("ripresa a metà supplementari identica",JSON.stringify(a)===JSON.stringify(b));
/* ritorno: al 75' l'avversaria guarda il complessivo. diff = vantaggio complessivo dell'utente */
{const io=base.live.casa,scelta=(and,mio,suo)=>{const z=leggera(5),v=z.live,s=v.st;v.eu.and=io?and:[and[1],and[0]];s.fine=false;s.t=C.FINE[4];s.gh=io?mio:suo;s.ga=io?suo:mio;v.cpu="e";v.stat={tr:[],ti:[],gi:[],mo:[]};C.passo(z,"e");return v.cpu};
ok("nel ritorno l'avversaria ragiona sul complessivo",scelta([3,0],0,1)==="o"&&scelta([0,3],1,0)==="e"&&scelta([0,1],0,0)==="d"&&scelta([1,0],0,1)==="e"&&scelta([0,0],0,1)==="d"&&scelta([0,2],3,0)==="o");}
/* le regole automatiche dell'utente seguono lo stesso criterio, nei 90 minuti e nei supplementari */
{const io=base.live.casa,regola=(and,mio,suo,t,sup)=>{const z=leggera(5),v=z.live,s=v.st;z.mio=Object.assign({},base.mio,{att:"e",regole:{avanti:true,sotto:true}});v.eu.and=io?and:[and[1],and[0]];s.t=t;s.gh=io?mio:suo;s.ga=io?suo:mio;if(sup)v.sup={gh:io?sup[0]:sup[1],ga:io?sup[1]:sup[0]};return C.auto(z)},t=C.FINE[3];
ok("le regole automatiche ragionano sul complessivo",regola([0,3],1,0,t)==="o"&&regola([3,0],0,1,t)==="d"&&regola([0,1],1,0,t)==="e"&&regola([0,3],1,0,.1)==="e"&&regola([0,0],1,0,t)==="d"&&regola([1,0],0,1,1,[1,0])==="d"&&regola([1,0],0,1,1,[0,1])==="o");}
let w=leggera(1);for(w.seed=1;!w.live.rig;w.seed++){w=leggera(w.seed);while(!C.passo(w,"e"));}
const guasti=[v=>v.rig.h=["<b>"],v=>v.rig.h=v.rig.a=[1],v=>v.rig.p="x",v=>v.sup.gh++,v=>v.sup.t=7,v=>delete v.stat,v=>v.sup=null];ok("supplementari e rigori manomessi rifiutati",!C.controlla(cl(w),L)&&guasti.every(f=>{const z=cl(w);f(z.live);return !!C.controlla(z,L)}));
if(process.env.SCRIVI)require("fs").writeFileSync(process.env.SCRIVI,JSON.stringify([base,w,parita(cl(basi[1]))]));
process.exit(ko?1:0);
