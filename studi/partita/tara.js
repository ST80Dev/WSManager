// Misura su partite reali come tiri, tiri in porta, angoli, falli e gialli dipendono dai gol attesi.
// Uso: node tara.js cartella-con-i-csv   (file di football-data.co.uk, es. I1-2425.csv; non sono nel repository)
"use strict";
const fs=require("fs"),dir=process.argv[2];
const P=(l,k)=>{let p=Math.exp(-l);for(let i=1;i<=k;i++)p*=l/i;return p};
const over=T=>1-P(T,0)-P(T,1)-P(T,2);
function bis(f,a,b){for(let i=0;i<40;i++){const m=(a+b)/2;if(f(m)>0)b=m;else a=m}return(a+b)/2}
function diff(h,a){let x=0;const A=[],H=[];for(let i=0;i<11;i++){H.push(P(h,i));A.push(P(a,i))}for(let i=0;i<11;i++)for(let j=0;j<11;j++)x+=H[i]*A[j]*Math.sign(i-j);return x}
const R=[];
for(const f of fs.readdirSync(dir).filter(f=>/\.csv$/.test(f))){const L=fs.readFileSync(dir+"/"+f,"utf8").replace(/^\uFEFF/,"").trim().split(/\r?\n/).map(r=>r.split(",")),h=L[0],g=(r,n)=>+r[h.indexOf(n)];
  for(const r of L.slice(1)){const v={};for(const n of ["FTHG","FTAG","HS","AS","HST","AST","HC","AC","HF","AF","HY","AY","HR","AR","AvgH","AvgD","AvgA","Avg>2.5","Avg<2.5"])v[n]=g(r,n);
    if(!(v.HS>0)||!(v.AvgH>1)||!(v["Avg>2.5"]>1))continue;
    const s=1/v.AvgH+1/v.AvgD+1/v.AvgA,d=(1/v.AvgH-1/v.AvgA)/s,o=(1/v["Avg>2.5"])/(1/v["Avg>2.5"]+1/v["Avg<2.5"]),T=bis(x=>over(x)-o,.5,8),S=bis(x=>diff((T+x)/2,(T-x)/2)-d,-T+.05,T-.05);
    v.l=f.slice(0,2);v.lh=(T+S)/2;v.la=(T-S)/2;R.push(v)}}
const m=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const u=m(a);return Math.sqrt(m(a.map(x=>(x-u)**2)))},co=(a,b)=>{const u=m(a),w=m(b);return m(a.map((x,i)=>(x-u)*(b[i]-w)))/sd(a)/sd(b)};
const q=(n,k)=>R.map(r=>r[n]).concat(R.map(r=>r[k]));
console.log("partite",R.length,"gol attesi casa/ospiti",m(R.map(r=>r.lh)).toFixed(2),m(R.map(r=>r.la)).toFixed(2),"sd ln(lh/la)",sd(R.map(r=>Math.log(r.lh/r.la))).toFixed(2));
const lp=R.map(r=>Math.log(r.lh)).concat(R.map(r=>Math.log(r.la))),lc=R.map(r=>Math.log(r.la)).concat(R.map(r=>Math.log(r.lh)));
// regressione di Poisson: ln media = a + b ln(gol attesi propri) + c ln(gol attesi avversari)
function pois(y){let b=[Math.log(m(y)),0,0];for(let it=0;it<25;it++){const H=[[0,0,0],[0,0,0],[0,0,0]],g=[0,0,0];y.forEach((v,i)=>{const x=[1,lp[i],lc[i]],u=Math.exp(b[0]+b[1]*x[1]+b[2]*x[2]);for(let j=0;j<3;j++){g[j]+=(v-u)*x[j];for(let k=0;k<3;k++)H[j][k]+=u*x[j]*x[k]}});
  const M=H.map((r,i)=>r.concat(g[i]));for(let i=0;i<3;i++){const p=M[i][i];for(let k=i;k<4;k++)M[i][k]/=p;for(let j=0;j<3;j++)if(j!==i){const f=M[j][i];for(let k=i;k<4;k++)M[j][k]-=f*M[i][k]}}b=b.map((x,i)=>x+M[i][3])}
  const e=y.map((v,i)=>Math.exp(b[0]+b[1]*lp[i]+b[2]*lc[i]));return {b,disp:m(y.map((v,i)=>(v-e[i])**2))/m(e)}}
for(const [n,a,b] of [["gol","FTHG","FTAG"],["tiri","HS","AS"],["in porta","HST","AST"],["angoli","HC","AC"],["falli","HF","AF"],["gialli","HY","AY"],["rossi","HR","AR"]]){const y=q(a,b),r=pois(y);
  console.log(n.padEnd(9),"casa",m(R.map(r=>r[a])).toFixed(2),"ospiti",m(R.map(r=>r[b])).toFixed(2),"sd",sd(y).toFixed(2),"| ln =",r.b.map(x=>x.toFixed(3)).join(" "),"| var residua/media",r.disp.toFixed(2),"| corr casa-ospiti",co(R.map(r=>r[a]),R.map(r=>r[b])).toFixed(2))}
const S=q("HS","AS"),T=q("HST","AST"),G=q("FTHG","FTAG");
console.log("in porta/tiri",(m(T)/m(S)).toFixed(3),"tra i non gol",((m(T)-m(G))/(m(S)-m(G))).toFixed(3),"corr tiri-gol",co(S,G).toFixed(2),"tiri-angoli",co(S,q("HC","AC")).toFixed(2),"tiri < in porta",S.filter((x,i)=>x<T[i]).length,"in porta < gol",T.filter((x,i)=>x<G[i]).length);
const d=R.map(r=>r.HS-r.AS),e=R.map(r=>Math.sign(r.FTHG-r.FTAG));console.log("chi vince tira di più nel",(100*R.filter((r,i)=>e[i]&&d[i]*e[i]>0).length/e.filter(x=>x).length).toFixed(0)+"%");
for(const l of [...new Set(R.map(r=>r.l))]){const Q=R.filter(r=>r.l===l),k=(a,b)=>((m(Q.map(r=>r[a]))+m(Q.map(r=>r[b])))/2).toFixed(1);console.log(l,"tiri",k("HS","AS"),"porta",k("HST","AST"),"angoli",k("HC","AC"),"falli",k("HF","AF"),"gialli",k("HY","AY"))}
