// Frequenza dei cartellini gialli per squadra, per lega e per scarto finale, dagli stessi CSV di rossi.js (colonne HY, AY).
// Uso: node gialli.js <cartella>
const fs=require("fs"),d=process.argv[2],T={},S={},I=Array(12).fill(0),C=[0,0,0];let n=0,s1=0,s2=0,ab=0;
for(const f of fs.readdirSync(d)){const l=f.split("_")[1].replace(".csv",""),r=fs.readFileSync(d+"/"+f,"latin1").replace(/^\W+/,"").split(/\r?\n/).map(x=>x.split(",")),h=r[0],i=n=>h.indexOf(n);if(i("HY")<0){console.log("senza gialli",f);continue}
 for(const x of r.slice(1)){const v=["HY","AY","FTHG","FTAG","HR","AR"].map(k=>x[i(k)]);if(v.some(z=>z===""||z===undefined||isNaN(+z)))continue;const [a,b,gh,ga,ra,rb]=v.map(Number);
  const t=T[l]=T[l]||{n:0,g:0,c:0,q:0,s:{}},y=t.s[f.slice(0,4)]=t.s[f.slice(0,4)]||[0,0];t.n++;t.g+=a+b;t.c+=a;t.q+=a*a+b*b;y[0]++;y[1]+=a+b;n++;s1+=a+b;s2+=a*a+b*b;ab+=a*b;
  for(const [k,g] of [[a,gh-ga],[b,ga-gh]]){const q=Math.max(-3,Math.min(3,g)),s=S[q]=S[q]||[0,0];s[0]++;s[1]+=k;I[Math.min(11,k)]++}}}
for(const l in T){const t=T[l],m=t.g/t.n/2;console.log(l.padEnd(3),t.n,"per squadra",m.toFixed(2),"casa",(t.c/t.n).toFixed(2),"varianza/media",((t.q/t.n/2-m*m)/m).toFixed(2),"stagioni",Object.values(t.s).map(y=>(y[1]/y[0]/2).toFixed(2)).join(" "))}
const m=s1/n/2;console.log("tutte",n,"per squadra",m.toFixed(3),"covarianza tra le due squadre",(ab/n-m*m).toFixed(2));
console.log("per scarto",[-3,-2,-1,0,1,2,3].map(q=>(S[q][1]/S[q][0]/m).toFixed(2)).join(" "));console.log("per numero 0-11+",I.map(x=>(50*x/n).toFixed(1)).join(" "));
