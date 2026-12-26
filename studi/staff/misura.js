// Confronto tra due modi di gestire i cambi, sulle stesse partite. Si lancia con giro.sh. Bracci "staff:politica[:ATTESA]", staff 0 = di prima, 1 = nuovo; politica = e, adatta, noprop, solo, staff. VERO=1 usa il motore senza gol accoppiati
const R=__dirname+"/../../src/";require(R+"manager.js").auto.si=true;
const L=require(R+"leagues.js")(),F=require(R+"blasone.json").fuori,World=require(R+"world.js"),C=require(R+"carriera.js"),K=require(R+"campo.js");
const [,,parte,sec,pol,lin]=process.argv,cl=x=>JSON.parse(JSON.stringify(x));
const sq=["Inter","Torino","Lecce","Palermo"][+parte%4];const W=World.nuovo(L,F,100+ +parte);C.scegli(W,L,sq);

const E=require(R+"engine.js");let MARC=null;
// stessi gol possibili per i due staff: un gol c'è se il suo segno sta sotto il ritmo del momento. Così la differenza misurata dipende solo dalle scelte (trascura la regolarità tra i gol e la correzione dei punteggi bassi)
const LA=E.liveAvanti;if(process.env.VERO!=="1")E.liveAvanti=(st,t1,r,kh,ka)=>{if(!MARC)return LA(st,t1,r,kh,ka);if(st.fine)return"";const q=E.ritmi(st,st.gh,st.ga,kh,ka);
  for(const m of MARC){if(m.t<=st.t||m.t>t1)continue;if(m.y<q[m.c]){st.t=m.t;if(m.c)st.ga++;else st.gh++;return m.c?"a":"h"}}st.t=t1;return""};
function segni(k){const r=E.mulberry32(k*31+7),o=[];for(const c of [0,1]){let t=0;for(;;){t-=Math.log(1-r())/14;if(t>1)break;o.push({t,c,y:14*r()})}}return o.sort((a,b)=>a.t-b.t)}
const BR=pol.includes(":")?pol.split(","):["0:"+pol,"1:"+pol];const PS=require(R+"partita_stat.js"),FI=C.FINE,ad=(W)=>{const v=W.live,d=(v.st.gh-v.st.ga)*(v.casa?1:-1);return d<0&&v.st.t>=FI[3]-1e-9?"o":d>0&&v.st.t>=FI[3]-1e-9?"d":"e"};
const T=[[],[]],ex=[{},{}].map(()=>({cambi:0,min:0,inf:0,pt:0,n:0,ms:0,cond:0}));
const t0=Date.now();let s0=0;const base=W.seed;
// stati: 6 momenti della stagione
const stati=[];for(let i=0;i<6;i++){for(let j=0;j<(i?5:3);j++)C.settimana(W,L);stati.push(cl(W))}
const t1=Date.now();let k=0;
const W0=w=>Object.fromEntries(w.rose[w.mio.n].g.map(g=>[g.id,g]));while(Date.now()-t1<+sec*1000){const st=stati[k%6];
  MARC=segni(k+1e6*+parte);for(const m of [0,1]){const [sf,pl,pa,fo,sta]=BR[m].split(":");require(R+"effetti.js").config({FORZA:+(fo||1)});K.config({STANCO:+(sta||.75)});const Z=require(R+"staff.js");Z.config({ATTESA:+(pa||.001)});K.config({STAFF:+sf});st.mio.regole=Object.assign({avanti:false,sotto:false,cambi:pl!=="mai"},m&&lin?JSON.parse(lin):{});if(st.mio.regole.nomi){delete st.mio.regole.nomi;st.mio.regole.cresci=st.rose[st.mio.n].g.filter(g=>g.eta<=23&&g.r!=="P").sort((a,b)=>b.v-a.v).slice(-2).map(g=>g.id)}const w=st;const p0=w.pr,rose=w._r;
    // la partita non tocca il mondo se non si chiude: si prepara una volta sola
    w.live=null;if(!w._ok){C.inizia(w,L);w._ok=1;w.live=null}
    w.seed=base+7919*k;const a=process.hrtime.bigint();C.inizia(w,L);const v=w.live;
    if(pl==="solo")while(!C.passo(w,ad(w),true));else if(pl==="auto")C.finoAllaFine(w);
    else while(!C.finita(w)){const at=pl==="e"||pl==="mai"?"e":pl==="o"||pl==="d"?pl:pl==="regole"?C.auto(w):pl==="staff"?C.indirizzo(w).att:ad(w);if(pl!=="noprop"&&pl!=="o"&&pl!=="d"&&at!==v.att&&v.st.t>0&&C.proposta(w,at))C.sostituisci(w,at);C.passo(w,at)}
    const d=(v.st.gh-v.st.ga)*(v.casa?1:-1),e=ex[m];e.ms+=Number(process.hrtime.bigint()-a)/1e6;T[m].push(d>0?3:d?0:1);
    const S=v.campo[v.casa?"h":"a"],lato=v.casa?"h":"a";e.n++;{const I=W0(w);for(const x of S.u)if(x[4]&&I[x[4]].eta<=23&&PS.orologio(x[3],FI)<=75){e.gv=(e.gv||0)+1;if((w.mio.regole.cresci||[]).includes(x[4]))e.nm=(e.nm||0)+1}}e.cond+=v.st.gh+v.st.ga;for(const x of S.u)if(x[4]){const q=PS.orologio(x[3],FI);e.min+=q;if(q<56)e.pt++;};e.cambi+=S.u.filter(x=>x[4]).length;e.inf+=v.ev.filter(x=>x.k==="infortunio"&&x.c===lato).length;
    w.live=null;w.seed=base}
  k++}
let q=0,q2=0;for(let i=0;i<k;i++){const x=T[1][i]-T[0][i];q+=x;q2+=x*x}
console.log("#"+JSON.stringify({sq,k,m:q/k,v:(q2/k-(q/k)**2)/k,p:[0,1].map(m=>T[m].reduce((a,b)=>a+b,0)/k),cambi:ex.map(e=>e.cambi/k),inf:ex.map(e=>e.inf/k),qm:ex.map(e=>e.min/e.cambi),pr:ex.map(e=>e.pt/k),gol:ex.map(e=>e.cond/k),gv:ex.map(e=>(e.gv||0)/k),nm:ex.map(e=>(e.nm||0)/k),ms:ex.map(e=>e.ms/k)}));
