// Riassunto di conti.js. Uso: node conti_tabella.js cartella (con i file .jsonl)
"use strict";
const fs=require("fs"),D=process.argv[2]+"/",R=[];for(const f of fs.readdirSync(D))if(/jsonl$/.test(f))for(const l of fs.readFileSync(D+f,"utf8").split("\n"))if(l)R.push(JSON.parse(l));
const m=x=>(x/1e6).toFixed(1),md=a=>{a=a.slice().sort((x,y)=>x-y);return a.length?a[a.length>>1]:NaN};
// gestione = tutto tranne mercato, lavori, apporti e prestiti; netto = variazione di cassa senza apporti
const FU=["ces","acq","lav","cap","pst","rat"];R.forEach(r=>{if(!r.mov)return;const v=r.mov;r.g=0;r.net=0;for(const k in v){if(k.startsWith("gia_"))continue;if(!FU.includes(k))r.g+=v[k];if(k!=="cap")r.net+=v[k]}r.merc=(v.ces||0)+(v.acq||0)});
for(const modo of ["all","man","rifa"]){console.log("\n=== "+modo);
  for(const n of [...new Set(R.filter(r=>r.modo===modo).map(r=>r.n))])for(const s of [...new Set(R.filter(r=>r.n===n&&r.modo===modo).map(r=>r.seme))]){
    console.log((n+" "+s).padEnd(18),R.filter(r=>r.n===n&&r.modo===modo&&r.seme===s).map(r=>r.fine?r.fine:`${r.id} ${r.pos}°/${r.ob}${r.sale?"↑":r.scende?"↓":""} gest ${m(r.g)} merc ${m(r.merc)} lav ${m(r.mov.lav||0)} cap ${m(r.mov.cap||0)} cassa ${m(r.cassa)} (sti ${m(r.sti0)}>${m(r.sti1)} f${r.f}>${r.f1} +${r.nuovi})`).join(" | "))}}
console.log("\nper modalità e serie: stagioni, quota chiusa con cassa<0, quota gestione<0, gestione/stipendi mediana, stipendi fine/inizio mediana");
const K={};R.filter(r=>r.mov).forEach(r=>{const k=r.modo+" "+r.id+" anno"+(r.y>1?"2-3":"1");(K[k]=K[k]||[]).push(r)});
for(const k of Object.keys(K).sort()){const a=K[k];console.log(k.padEnd(22),a.length,(100*a.filter(r=>r.cassa<0).length/a.length).toFixed(0)+"%",(100*a.filter(r=>r.g<0).length/a.length).toFixed(0)+"%",(100*md(a.map(r=>r.g/-r.mov.sti))).toFixed(0)+"%",md(a.map(r=>r.sti1/r.sti0)).toFixed(2))}
