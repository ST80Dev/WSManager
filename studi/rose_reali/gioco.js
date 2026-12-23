/* Scrive src/reali.js, le rose reali usate dal gioco, dalle rose tarate.
   Uso: USCITA=cartella node studi/rose_reali/tara.js; node studi/rose_reali/gioco.js cartella/rose_reali.json
   Se il file ha solo alcune squadre, le altre già in src/reali.js restano com'erano. */
const fs=require("fs"),F=__dirname+"/../../src/reali.js",T=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));
const D=fs.existsSync(F)?{...require(F).DATI}:{};
for(const n in T)D[n]=T[n].mod+";"+T[n].g.map(g=>[g.n,g.naz,g.eta,g.r,g.r2||"",g.l||"",g.a.map(x=>String.fromCharCode(96+x)).join("")].join(",")).join(";");
fs.writeFileSync(F,`/* Rose reali della stagione 2026-27, GENERATO da studi/rose_reali/gioco.js: non modificare a mano. Regole in docs/ROSE.md.
   squadra: "modulo;nome,nazionalità,età,ruolo,secondo ruolo,lati,otto caratteristiche (a = 1, t = 20);..." */
var Reali=(function(Nomi){
"use strict";
var DATI={
${Object.keys(D).sort().map(n=>JSON.stringify(n)+":"+JSON.stringify(D[n])).join(",\n")}
};
function leggi(n){
  if(!Object.prototype.hasOwnProperty.call(DATI,n))return null;var x=DATI[n].split(";");
  return {modulo:x[0],g:x.slice(1).map(function(r){var y=r.split(","),g={n:y[0],naz:y[1],eta:+y[2],r:y[3],a:y[6].split("").map(function(c){return c.charCodeAt(0)-96})};if(y[4])g.r2=y[4];if(y[5])g.l=y[5];return g})};
}
/* i giocatori inventati non prendono mai il nome di uno vero */
Object.keys(DATI).forEach(function(n){Nomi.escludi(leggi(n).g.map(function(g){return g.n}))});
return {DATI:DATI,leggi:leggi};
})(typeof module!=="undefined"?require("./nomi.js"):Nomi);
if(typeof module!=="undefined")module.exports=Reali;
`);
console.log(Object.keys(D).length+" squadre, "+Math.round(fs.statSync(F).size/1024)+" KB");
