const fs=require("fs");
const SRC={};Object.assign(SRC,require("./eng_data.js"));
const src=fs.readFileSync("ratings.js","utf8");
const base=eval("("+src.slice(src.indexOf("const SRC = ")+12,src.indexOf("};\n\n")+1)+")");Object.assign(SRC,base);
const pts=(k,n)=>{const r=SRC[k]&&SRC[k].rows.find(x=>x[0]===n);return r?r[4]/r[1]:null};
const pos=(k,n)=>{const r=SRC[k].rows.slice().sort((a,b)=>b[4]/b[1]-a[4]/a[1]);return r.findIndex(x=>x[0]===n)+1};
for(const [A,B,T] of [["ENG_1","ENG_2",[["26","25"],["25","24"]]],["ENG_2","ENG_3",[["26","25"],["25","24"]]],["ITA_A","ITA_B",[["26","25"],["25","24"]]]]){
 console.log("\n"+A+" / "+B);
 for(const [sn,so] of T){const nA=SRC[A+"_"+sn],nB=SRC[B+"_"+sn],oA=SRC[A+"_"+so],oB=SRC[B+"_"+so];if(!nA||!nB||!oA||!oB)continue;
  nA.rows.forEach(r=>{if(oB.rows.find(x=>x[0]===r[0]))console.log("  promossa "+sn+": "+r[0].padEnd(20)+" pos. in "+B+" "+pos(B+"_"+so,r[0])+" -> pos. in "+A+" "+pos(A+"_"+sn,r[0])+"/"+nA.rows.length)});
  nB.rows.forEach(r=>{if(oA.rows.find(x=>x[0]===r[0]))console.log("  retrocessa "+sn+": "+r[0].padEnd(18)+" pos. in "+A+" "+pos(A+"_"+so,r[0])+" -> pos. in "+B+" "+pos(B+"_"+sn,r[0])+"/"+nB.rows.length)});}}
