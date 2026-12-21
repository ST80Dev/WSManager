// Quanto la stagione scorsa predice quella in corso: squadre rimaste nella stessa serie vs squadre che hanno cambiato serie
const fs=require("fs");const src=fs.readFileSync("ratings.js","utf8");
const SRC=eval("("+src.slice(src.indexOf("const SRC = ")+12,src.indexOf("};\n\n// Coppie")+1)+")");
function devs(key){const s=SRC[key];let gf=0,n=0;s.rows.forEach(r=>{gf+=r[2];n+=r[1]});const mu=gf/n,o={};
  s.rows.forEach(([nm,p,GF,GA,pts])=>{o[nm]={p,net:Math.log(((GF+mu)/(p+1))/mu)-Math.log(((GA+mu)/(p+1))/mu),ppg:pts/p}});return o}
function fit(pairs){let sw=0,sx=0,sy=0,sxx=0,sxy=0;pairs.forEach(([x,y,w])=>{sw+=w;sx+=w*x;sy+=w*y;sxx+=w*x*x;sxy+=w*x*y});
  const b=(sw*sxy-sx*sy)/(sw*sxx-sx*sx);return {b:+b.toFixed(2),c:+((sy-b*sx)/sw).toFixed(2),n:pairs.length,w:sw}}
const sets={same:[],moved:[]};const lab=[];
[["BRA_A_26","BRA_A_25","BRA_B_25"],["BRA_B_26","BRA_B_25","BRA_A_25"],["ITA_A_27","ITA_A_26","ITA_B_26"],["ITA_B_27","ITA_B_26","ITA_A_26"]].forEach(([c,p1,p2])=>{
  const C=devs(c),P1=devs(p1),P2=devs(p2);
  for(const n in C){if(P1[n])sets.same.push([P1[n].net,C[n].net,C[n].p,c]);else if(P2[n]){sets.moved.push([P2[n].net,C[n].net,C[n].p,c]);lab.push([n,c,P2[n].net.toFixed(2),C[n].net.toFixed(2),P2[n].ppg.toFixed(2)])}}});
const bra=a=>a.filter(x=>x[3].startsWith("BRA"));
console.log("\nPersistenza (pendenza forza attuale ~ forza stagione scorsa, solo Brasile: 26-28 partite):");
console.log(" stessa serie :",fit(bra(sets.same)));
console.log(" serie cambiata:",fit(bra(sets.moved)));
console.log("Tutte le leghe (Italia solo 6 partite, rumorosa):");
console.log(" stessa serie :",fit(sets.same));
console.log(" serie cambiata:",fit(sets.moved));
console.log("\nsquadra, lega attuale, forza netta anno scorso (nella vecchia serie), forza netta ora, ppg anno scorso");lab.forEach(r=>console.log(" ",r.join("  ")));
