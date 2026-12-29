/* Scrive src/reali.js, le rose reali usate dal gioco, dalle rose tarate.
   Uso: USCITA=cartella node studi/rose_reali/tara.js; node studi/rose_reali/gioco.js cartella/rose_reali.json
   Se il file ha solo alcune squadre, le altre già in src/reali.js restano com'erano.
   Alla fine applica sempre correzioni.txt; senza argomenti applica solo quelle. */
const fs=require("fs"),F=__dirname+"/../../src/reali.js",T=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],"utf8")):{};
const D=fs.existsSync(F)?{...require(F).DATI}:{};
for(const n in T)D[n]=T[n].mod+";"+T[n].g.map(g=>[g.n,g.naz,g.eta,g.r,g.r2||"",g.l||"",g.a.map(x=>String.fromCharCode(96+x)).join("")].join(",")).join(";");
for(const r of fs.readFileSync(__dirname+"/correzioni.txt","utf8").trim().split("\n")){if(r[0]==="#")continue;
 const [q,n,c]=r.split("|"),l=D[q].split(";"),i=l.findIndex(x=>x.split(",")[0]===n);if(i<1){if(c!=="via")throw Error("non trovato: "+r);continue}
 if(c==="via")l.splice(i,1);else{const x=l[i].split(","),a=c.split(" ").map(Number);if(a.length!==8||!a.every(z=>z>=1&&z<=20))throw Error(r);x[6]=a.map(z=>String.fromCharCode(96+z)).join("");l[i]=x.join(",")}D[q]=l.join(";")}
/* aggiunti.txt: giovani in più. Nelle squadre con la rosa vera entrano nei DATI, nelle altre restano in AGGIUNTI */
const A={},eta=d=>{const [y,m,g]=d.split("-").map(Number);return 2026-y-(m>12||12===m&&22<g?1:0)};
for(const r of fs.readFileSync(__dirname+"/aggiunti.txt","utf8").trim().split("\n")){if(r[0]==="#")continue;
 const [q,n,z,d,o,o2,l,c]=r.split("|"),a=c.split(" ").map(Number);if(a.length!==8)throw Error(r);const x=[n,z,eta(d),o,o2,l,a.map(v=>String.fromCharCode(96+v)).join("")].join(",");
 if(!D[q])A[q]=A[q]?A[q]+";"+x:x;else D[q]=D[q].split(";").filter(y=>y.split(",")[0]!==n).concat(x).sort((a,b)=>" PDCA".indexOf(a.split(",")[3]||" ")-" PDCA".indexOf(b.split(",")[3]||" ")).join(";")}
fs.writeFileSync(F,`/* Rose reali della stagione 2026-27, GENERATO da studi/rose_reali/gioco.js: non modificare a mano. Regole in docs/ROSE.md.
   squadra: "modulo;nome,nazionalità,età,ruolo,secondo ruolo,lati,otto caratteristiche (a = 1, t = 20);..." */
var Reali=(function(Nomi){
"use strict";
var DATI={
${Object.keys(D).sort().map(n=>JSON.stringify(n)+":"+JSON.stringify(D[n])).join(",\n")}
};
/* veri aggiunti a squadre con la rosa inventata, stesso formato senza modulo */
var AGGIUNTI=${JSON.stringify(A)};
function riga(r){var y=r.split(","),g={n:y[0],naz:y[1],eta:+y[2],r:y[3],a:y[6].split("").map(function(c){return c.charCodeAt(0)-96})};if(y[4])g.r2=y[4];if(y[5])g.l=y[5];return g}
function aggiunti(n){return Object.prototype.hasOwnProperty.call(AGGIUNTI,n)?AGGIUNTI[n].split(";").map(riga):[]}
/* il giocatore di nome g nella squadra n è vero? */
function vero(n,g){return !!DATI[n]||aggiunti(n).some(function(x){return x.n===g})}
function leggi(n){
  if(!Object.prototype.hasOwnProperty.call(DATI,n))return null;var x=DATI[n].split(";");
  return {modulo:x[0],g:x.slice(1).map(riga)};
}
/* i giocatori inventati non prendono mai il nome di uno vero */
Object.keys(DATI).forEach(function(n){Nomi.escludi(leggi(n).g.map(function(g){return g.n}))});
Object.keys(AGGIUNTI).forEach(function(n){Nomi.escludi(aggiunti(n).map(function(g){return g.n}))});
return {DATI:DATI,leggi:leggi,aggiunti:aggiunti,vero:vero};
})(typeof module!=="undefined"?require("./nomi.js"):Nomi);
if(typeof module!=="undefined")module.exports=Reali;
`);
console.log(Object.keys(D).length+" squadre, "+Math.round(fs.statSync(F).size/1024)+" KB");
