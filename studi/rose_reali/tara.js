/* Studio, non nel gioco: porta profili scritti a mano alla forza della squadra senza toccare le stelle. Uso: USCITA=cartella node studi/rose_reali/tara.js [1 = mostra le caratteristiche] */
const fs=require("fs"),M=require("module"),D=__dirname+"/../../src/",S=process.env.USCITA||require("os").tmpdir(),COMP=.5,LIV=34.5;
let src=fs.readFileSync(D+"rosa.js","utf8");const rep=(a,b)=>{if(!src.includes(a))throw a;src=src.replace(a,b)};
rep("COMP=0.30, LIV0=44","COMP="+COMP+", LIV0="+LIV);rep("CAR0=10.5","CAR0=13.3");rep("SD_TIT=8.6","SD_TIT=6.5");
rep("genera:genera","genera:genera,_e:errori,_m:migliore,_v:valEsatto,_T:TIPO");
// attaccanti: finalizzatore (pesi di oggi) o rifinitore, vale il migliore dei due
rep("function extra(a,p)","var RIF=[0,0,.24,.34,.22,.15,.05];\nfunction off(p,a){if(p!=='A')return OFF[p];var x=0,y=0;for(var j=0;j<7;j++){x+=OFF.A[j]*a[j];y+=RIF[j]*a[j]}return y>x?RIF:OFF.A}\nfunction extra(a,p)");
rep("function grezzo(g,p){var s=0;for(var j=0;j<8;j++)s+=PV[p][j]*g.a[j];","function grezzo(g,p){var s=0,O=off(p,g.a);for(var j=0;j<8;j++)s+=(PV[p][j]+(j<7?(1-P_CAR)*PA[p]*(O[j]-OFF[p][j])/(PA[p]+PD[p]):0))*g.a[j];");
rep("for(var j=0;j<7;j++){o+=OFF[p][j]*a[j]","var O=off(p,a);for(var j=0;j<7;j++){o+=O[j]*a[j]");
const x=new M(D+"rosa.js",module);x.filename=D+"rosa.js";x.paths=M._nodeModulePaths(D);x._compile(src,x.filename);const R=x.exports;
const L=require(D+"leagues.js")();
const eta=d=>{const [y,m,g]=d.split("-").map(Number);return 2026-y-(m>12||12===m&&22<g?1:0)};
const N=e=>e[0]**2+e[1]**2+e[2]**2,B=(o,z)=>o.sort((a,b)=>z(b)-z(a));
const out={},PEN=.1;
// squadre: elenco in moduli.txt (squadra|lega|modulo); SQ="Inter,Lazio" ne sceglie alcune
const SQ=process.env.SQ&&process.env.SQ.split(","),ELENCO=fs.readFileSync(__dirname+"/moduli.txt","utf8").trim().split("\n").map(l=>l.split("|")).filter(e=>(!SQ||SQ.includes(e[0]))&&fs.existsSync(__dirname+"/"+e[0].toLowerCase().replace(/ /g,"_")+".txt"));
for(const [n,lg,mod] of ELENCO){
 const T=fs.readFileSync(__dirname+"/"+n.toLowerCase().replace(/ /g,"_")+".txt","utf8").trim().split("\n").map(l=>l.split("|")),sq=L[lg].teams.find(t=>t.n===n);
 const raw=T.map(t=>t[6].trim().split(/ +/).map(z=>parseInt(z))),fix=T.map(t=>t[6].trim().split(/ +/).map(z=>z.endsWith("*")));raw.forEach((r,i)=>{if(r.length!==8)throw T[i][0]+r.length});
 const g=T.map((t,i)=>{const o={id:"r"+i,n:t[0],naz:t[1],eta:eta(t[2]),r:t[3],a:raw[i].slice(),v:0,m:50};if(t[4])o.r2=t[4];if(t[5])o.l=t[5];return o}),rosa={n,modulo:mod,g};
 const E=()=>R._e(R._m(rosa),sq),val=()=>g.forEach(q=>q.v=Math.round(R._v(q)));let e=E(),mosse=0;const s0=e.map(z=>z.toFixed(1)).join(" "),to={};
 const v0=g.map(q=>R._v(q)),tot=()=>{let c=N(E());g.forEach((q,i)=>{const d=R._v(q)-v0[i];c+=PEN*(T[i][9]==='S'?20:1)*d*d;for(let j=0;j<8;j++)c+=.12*(q.a[j]-raw[i][j])**2});return c};
 if(n!=="Inter"){let c=tot();for(let k=0;k<150;k++){let b=null;const t=R._m(rosa).t.map(y=>g.indexOf(y.g));for(const i of t)for(let j=0;j<8;j++){if(g[i].r==="P"&&j>2&&j<6||j===0&&g[i].r!=="P")continue;for(const s of [-1,1]){const w=g[i].a[j]+s;if(w>20||Math.abs(w-raw[i][j])>(fix[i][j]?1:2))continue;g[i].a[j]=w;const m=tot();if(!b||m<b.m)b={m,i,j,s};g[i].a[j]-=s}}if(!b||b.m>=c-1e-6)break;g[b.i].a[b.j]+=b.s;c=b.m;mosse++}e=E()}
 // ultime riserve (R): 1 punto in meno nelle caratteristiche chiave, solo se non sono titolari
 const pr=E(),un=R._m(rosa).t.map(y=>g.indexOf(y.g)),CH={P:[0,1],D:[1,5,6],C:[1,2,3],A:[3,4,5]};
 g.forEach((q,i)=>{if(T[i][9]==="R"&&!un.includes(i))CH[q.r].forEach(j=>q.a[j]--)});
 e=E();console.log("\nultime riserve: forza prima",pr.map(z=>z.toFixed(2)).join(" "),"dopo",e.map(z=>z.toFixed(2)).join(" "));
 val();const f=R._m(rosa),ti={};f.t.forEach(q=>ti[q.g.id]=q.p+q.l);
 console.log("\n##",n,"| scarto profili",s0,"| ritocchi",mosse,"resto",E().map(z=>z.toFixed(1)).join(" "),"errore",Math.sqrt(N(e)).toFixed(2),"|",f.modulo,"media",(f.t.reduce((a,q)=>a+R._v(q.g,q.p,q.l),0)/11).toFixed(1));
 console.log(g.map(q=>(ti[q.id]?"*":"")+q.n.split(" ").pop()+" "+q.v+(process.argv[2]?" ("+q.a.join(" ")+")":"")).join(process.argv[2]?"\n":", "));
 out[n]={g,T,ti,fix,media:(f.t.reduce((a,q)=>a+R._v(q.g,q.p,q.l),0)/11).toFixed(0),mod:f.modulo};
}
for(const [n,a] of [["Yamal",[1,7,20,20,19,19,13,18]],["Messi",[1,5,20,20,20,18,13,19]],["Haaland",[1,6,12,16,20,18,20,17]]])console.log("rif",n,R._v({r:"A",l:"C",a,m:50}).toFixed(0));
fs.writeFileSync(S+"/rose_reali.json",JSON.stringify(out));
