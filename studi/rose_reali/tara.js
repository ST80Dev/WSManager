/* Studio, non nel gioco: porta profili scritti a mano alla forza della squadra senza toccare le stelle. Uso: [SQ="Real Madrid"] USCITA=cartella node studi/rose_reali/tara.js [1 = mostra le caratteristiche] */
const fs=require("fs"),D=__dirname+"/../../src/",S=process.env.USCITA||require("os").tmpdir(),R=require("./scala.js")(true);
const L=require(D+"leagues.js")();
const eta=d=>{const [y,m,g]=d.split("-").map(Number);return 2026-y-(m>12||12===m&&22<g?1:0)};
const N=e=>e[0]**2+e[1]**2+e[2]**2,B=(o,z)=>o.sort((a,b)=>z(b)-z(a));
const out={},PEN=.1,SQ0=process.env.SQ; // MOL: dove la curva è ripida gli stessi punti di forza chiedono spostamenti più ampi, quindi pesano meno
/* Rosa intera: le riserve (il miglior undici senza i titolari di movimento) giocano il 17,6% dei minuti, misurato su una stagione di tutte le squadre.
   Contano per quanto si staccano dai titolari rispetto a una panchina normale del gioco (NORM): chi ha riserve forti ha titolari un po' più bassi, e viceversa. */
const W2=.176,seconda=q=>R._m(q,null,R._m(q).t.filter(y=>y.g.r!=="P").map(y=>y.g.id));
const stacco=(q,sq)=>{const a=R._e(R._m(q),sq),b=R._e(seconda(q),sq);return a.map((z,i)=>b[i]-z)};
let sm=5;const rg=()=>(sm=sm*16807%2147483647)/2147483647,NORMA=[0,0,0];let nn=0;
// lo stacco è in punti interni: si misura in ampiezze di squadra, poi si riporta al livello di ciascuna
const passo=sq=>{const v=R.LIV((sq.attAbs+sq.difAbs)/2);return R.AMPV(v)/R.PEN(v)};
if(process.env.NORMA)JSON.parse(process.env.NORMA).forEach((z,i)=>NORMA[i]=z);else{for(const k of ["ITA_A","ENG_1","ESP_1"])for(const t of L[k].teams){stacco(R.genera(t,L[k].country,rg),t).forEach((z,i)=>NORMA[i]+=i<2?z/passo(t):z);nn++}
NORMA.forEach((z,i)=>NORMA[i]=z/nn)}if(SQ0==="-"){console.log(JSON.stringify(NORMA));process.exit()}console.log("stacco normale della panchina (attacco e difesa in ampiezze di squadra, Carattere)",NORMA.map(z=>z.toFixed(2)).join(" "));
// squadre: elenco in moduli.txt (squadra|lega|modulo); SQ="Inter,Lazio" ne sceglie alcune
const SQ=process.env.SQ&&process.env.SQ.split(","),ELENCO=fs.readFileSync(__dirname+"/moduli.txt","utf8").trim().split("\n").map(l=>l.split("|")).filter(e=>(!SQ||SQ.includes(e[0]))&&fs.existsSync(__dirname+"/"+e[0].toLowerCase().replace(/ /g,"_").replace("/","-")+".txt"));
// quarto campo di moduli.txt: punti di attacco e difesa concessi oltre la forza del gioco, dove i nomi famosi non ci stanno
for(const [n,lg,mod,ecc] of ELENCO){
 const T=fs.readFileSync(__dirname+"/"+n.toLowerCase().replace(/ /g,"_").replace("/","-")+".txt","utf8").trim().split("\n").map(l=>l.split("|")),sq=(x=>{const [A,F]=(ecc||"0 0").split(" ").map(Number);return A||F?{...x,attAbs:x.attAbs+A,difAbs:x.difAbs+F,qualAbs:x.qualAbs+(A+F)/2}:x})(L[lg].teams.find(t=>t.n===n)),NORM=NORMA.map((z,i)=>i<2?z*passo(sq):z);
 const raw=T.map(t=>t[6].trim().split(/ +/).map(z=>parseInt(z))),fix=T.map(t=>t[6].trim().split(/ +/).map(z=>z.endsWith("*")));raw.forEach((r,i)=>{if(r.length!==8)throw T[i][0]+r.length});
 const g=T.map((t,i)=>{const o={id:"r"+i,n:t[0],naz:t[1],eta:eta(t[2]),r:t[3],a:raw[i].slice(),v:0,m:50};if(t[4])o.r2=t[4];if(t[5])o.l=t[5];return o}),rosa={n,modulo:mod,g};
 const E=()=>{const a=R._e(R._m(rosa),sq),b=stacco(rosa,sq);return a.map((z,i)=>z+W2*(b[i]-NORM[i]))},val=()=>g.forEach(q=>q.v=Math.round(R._v(q)));const un0=R._m(rosa).t.map(y=>g.indexOf(y.g)),CH={P:[0,1],D:[1,5,6],C:[1,2,3],A:[3,4,5]};
 // ultime riserve (R): 1 punto in meno nelle caratteristiche chiave, prima della taratura
 g.forEach((q,i)=>{if(T[i][9]==='R'&&!un0.includes(i))CH[q.r].forEach(j=>raw[i][j]=--q.a[j])});
 // i profili sono scritti per la vecchia scala lineare: prima della taratura tutta la rosa, stelle escluse, si sposta insieme di quanto manca in media (riserve comprese, anche chi non gioca)
 const LIM=/ITA_A|ENG_1/.test(lg)?99:2,scritto=raw.map(r=>r.slice()); // dalla Liga in poi nessuna caratteristica si allontana più di 2 punti dal profilo né supera 17 senza dote (Serie A e Premier già approvate restano com'erano)
 const porta=(q,i,w,k)=>{const J=[1,2,3,4,5,6].filter(j=>R.TIPO[q.r][j]!=="e"&&!fix[i][j]);if(q.r==="P")J.push(0);const o=(i+k)%J.length;
  for(let n=0;n<40&&Math.abs(w-R._v(q))>.6;n++){const j=J[(o+n)%J.length],x=q.a[j]+Math.sign(w-R._v(q));if(x<1||x>19||Math.abs(x-scritto[i][j])>LIM||LIM<9&&x>17&&x>scritto[i][j])continue;const p=q.a[j],u=Math.abs(w-R._v(q));q.a[j]=x;if(Math.abs(w-R._v(q))>u)q.a[j]=p}raw[i]=q.a.slice()};
 const ini=E().map(z=>z.toFixed(1)).join(" ");let spinta=0;
 for(let k=0;k<4;k++){const z=E(),lv=R.LIV((sq.attAbs+sq.difAbs)/2),s1=R.PEN(lv)*(z[0]+z[1])/2,s2=R.AMPV(lv)/13*(z[0]-z[1])/2;if(Math.abs(s1)<.3)break;spinta+=s1;
  g.forEach((q,i)=>{if(T[i][9]==="S")return;const d=s1+s2*{P:-.3,D:-.4,C:.15,A:.5}[q.r];porta(q,i,R._v(q)+d,k)})}
 let e=E(),mosse=0;const s0=e.map(z=>z.toFixed(1)).join(" "),to={};
 // panchine vere più forti di quelle inventate: chi non è titolare né ultima riserva recupera il 35% della distanza dalla media dell'undici, senza superare il titolare più debole del suo ruolo
 {const m=R._m(rosa).t.map(y=>y.g),me=m.reduce((a,q)=>a+R._v(q),0)/11,lo={};m.forEach(q=>lo[q.r]=Math.min(lo[q.r]||99,R._v(q)));
  g.forEach((q,i)=>{const v=R._v(q);if(m.includes(q)||q.r==="P"||T[i][9])return;const w=Math.min(v+.35*(me-v),(lo[q.r]||99)-.5);if(w>v+.6)porta(q,i,w,2)})}
 // segno L (locale, Arabia): la riserva può stare molto sotto i titolari, quindi né recupero né limite ai salti
 // niente salti in fondo alla rosa: ogni riserva sta al massimo 3 punti sotto chi la precede nel ruolo (se non è già a -3 dalla media dell'undici) e mai oltre 9 sotto la media; fino a 19 anni 6 e 13; terzo portiere 10 sotto il secondo
 {const m=R._m(rosa).t.map(y=>y.g),me=m.reduce((a,q)=>a+R._v(q),0)/11;for(const ruolo of "PDCA"){const l=g.map((q,i)=>[q,i]).filter(x=>x[0].r===ruolo).sort((a,b)=>R._v(b[0])-R._v(a[0]));
  l.forEach(([q,i],k)=>{if(!k||m.includes(q)||T[i][9]==="S"||T[i][9]==="L")return;const pr=R._v(l[k-1][0]),y=q.eta<=19,w=ruolo==="P"?(k>1?pr-10:0):y?Math.max(me-13,Math.min(pr-6,me-10)):Math.max(me-9,Math.min(pr-3,me-3));if(w>R._v(q)+.6)porta(q,i,w,1)})}}
 // oltre 2,5 punti dal profilo il costo sale in fretta: lo scarto non si scarica su un giocatore solo
 const v0=g.map(q=>R._v(q)),MOL=Math.min(1.3,(.5/R.PEN(R.LIV((sq.attAbs+sq.difAbs)/2)))**2),tot=()=>{let c=0;g.forEach((q,i)=>{const d=R._v(q)-v0[i];c+=PEN*(T[i][9]==='S'?20:T[i][9]==='T'?6:un0.includes(i)?1:.25)*d*d+2*Math.max(0,Math.abs(d)-2.5)**2;for(let j=0;j<8;j++)c+=(un0.includes(i)?.12:.04)*(q.a[j]-raw[i][j])**2});return N(E())+MOL*c};
 {let c=tot();for(let k=0;k<150;k++){let b=null;const t=[...new Set([...R._m(rosa).t,...seconda(rosa).t].map(y=>g.indexOf(y.g)))];for(const i of t)for(let j=0;j<8;j++){if(g[i].r==="P"&&j>2&&j<6||j===0&&g[i].r!=="P")continue;for(const s of [-1,1]){const w=g[i].a[j]+s;if(w>20||Math.abs(w-raw[i][j])>(fix[i][j]?1:un0.includes(i)?2:LIM<9?1:3)||LIM<9&&w>17&&w>scritto[i][j]&&!fix[i][j])continue;g[i].a[j]=w;const m=tot();if(!b||m<b.m)b={m,i,j,s};g[i].a[j]-=s}}if(!b||b.m>=c-1e-6)break;g[b.i].a[b.j]+=b.s;c=b.m;mosse++}e=E()}
 {const c=g.map(q=>q.a.slice()),u=R._m(rosa).t.map(y=>y.g),z=E();g.forEach(q=>{if(!u.includes(q))q.a=q.a.map(v=>Math.max(1,v-4))});const k=E();g.forEach((q,i)=>q.a=c[i]);console.log("\npanchina -20 punti: la squadra perde",((k[0]+k[1]-z[0]-z[1])/2).toFixed(1),"di forza")}
 console.log("stacco finale",stacco(rosa,sq).map((z,i)=>(i<2?z/passo(sq):z).toFixed(2)).join(" "));
 val();const f=R._m(rosa),ti={};f.t.forEach(q=>ti[q.g.id]=q.p+q.l);
 console.log("\n##",n,"| scarto profili",ini,"spinta",spinta.toFixed(1),"dopo",s0,"| ritocchi",mosse,"resto",E().map(z=>z.toFixed(1)).join(" "),"errore",Math.sqrt(N(e)).toFixed(2),"|",f.modulo,"media",(f.t.reduce((a,q)=>a+R._v(q.g,q.p,q.l),0)/11).toFixed(1));
 console.log(g.map(q=>(ti[q.id]?"*":"")+q.n.split(" ").pop()+" "+q.v+(process.argv[2]?" ("+q.a.join(" ")+")":"")).join(process.argv[2]?"\n":", "));
 out[n]={g,T,ti,fix,media:(f.t.reduce((a,q)=>a+R._v(q.g,q.p,q.l),0)/11).toFixed(0),mod:f.modulo};
}
for(const [n,a] of [["Yamal",[1,7,20,20,19,19,13,18]],["Messi",[1,5,20,20,20,18,13,19]],["Haaland",[1,6,12,16,20,18,20,17]]])console.log("rif",n,R._v({r:"A",l:"C",a,m:50}).toFixed(0));
fs.writeFileSync(S+"/rose_reali.json",JSON.stringify(out));
