// Frequenza dei cartellini rossi per lega e per scarto finale, dai CSV di football-data.co.uk (colonne HR, AR).
// Uso: scaricare https://football-data.co.uk/mmz4281/<stagione>/<lega>.csv come <stagione>_<lega>.csv in una cartella, poi: node rossi.js <cartella>
// Usati per src/rosa.js: stagioni da 2122 a 2526; I1 I2 E0 E1 E2 E3 D1 D2 F1 F2 SP1 SP2.
const fs=require("fs"),d=process.argv[2],T={},S={},Z={};
for(const f of fs.readdirSync(d)){const l=f.split("_")[1].replace(".csv",""),r=fs.readFileSync(d+"/"+f,"latin1").replace(/^\W+/,"").split(/\r?\n/).map(x=>x.split(",")),h=r[0],i=n=>h.indexOf(n);if(i("HR")<0){console.log("senza rossi",f);continue}
 for(const x of r.slice(1)){const a=+x[i("HR")],b=+x[i("AR")],gh=+x[i("FTHG")],ga=+x[i("FTAG")];if(x[i("HR")]===""||x[i("HR")]===undefined||isNaN(a+b+gh+ga))continue;
  const t=T[l]=T[l]||[0,0,0,0];t[0]++;t[1]+=a+b;t[2]+=(a>1)+(b>1);t[3]+=gh+ga;
  for(const [k,g] of [[a,gh-ga],[b,ga-gh]]){const q=Math.max(-3,Math.min(3,g)),s=S[q]=S[q]||[0,0];s[0]++;s[1]+=k}}}
let n=0,r=0,dd=0;for(const l in T){const t=T[l];n+=t[0];r+=t[1];dd+=t[2];console.log(l,t[0],"rossi/partita",(t[1]/t[0]).toFixed(3),"per squadra",(t[1]/t[0]/2).toFixed(3),"doppi 1 ogni",(t[0]/t[2]).toFixed(0))}
console.log("tutte",n,(r/n).toFixed(3),"doppi 1 ogni",(n/dd).toFixed(0));console.log("per scarto",[-3,-2,-1,0,1,2,3].map(q=>(S[q][1]/S[q][0]/(r/n/2)).toFixed(2)).join(" "));
