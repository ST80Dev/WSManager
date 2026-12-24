// L'unica prova da fare di norma: una stagione intera di due carriere, coppe comprese, più il passaggio d'anno. Uso: node src/rapida_test.js
"use strict";
const L=require("./leagues.js")(),F=require("./blasone.json").fuori,World=require("./world.js"),C=require("./carriera.js"),fs=require("fs");
let ko=0;require("./manager.js").auto.si=true;const ok=(n,v)=>{console.log((v?"ok  ":"KO  ")+n);if(!v)ko++},cl=x=>JSON.parse(JSON.stringify(x));
for(const [sq,seme] of [["Lecce",3],["Porto",4]]){let e="",gare=0,gol=0,n=0;
  try{const W=World.nuovo(L,F,seme);C.scegli(W,L,sq,sq==="Porto"?{gest:"all"}:undefined); /* Porto in modalità Allenatore */
    while(!W.fine){if(C.prossimaPartita(W)&&W.sett%4===0&&C.inizia(W,L)){C.passo(W,"o",true);C.finoAllaFine(W);C.pagelle(W);gare++;C.chiudi(W,L)}else C.settimana(W,L);if(W.sett%10===0)e=e||C.controlla(cl(W),L)||""}
    for(const l of Object.values(W.leghe))for(const g of l.cal)for(const m of g){gol+=m.gh+m.ga;n++}
    if(C.deveScegliere(W))W.mio.fine.scelta=W.mio.fine.off[0];C.prossima(W,L);for(let i=0;i<5;i++)C.settimana(W,L);e=e||C.controlla(cl(W),L)||""}catch(x){e=x.stack}
  ok(sq+": stagione completa, "+gare+" gare seguite, gol a partita "+(gol/n).toFixed(2)+" "+e,!e&&gare>5&&gol/n>2.3&&gol/n<3.2)}
// la pagina generata: tutti gli script si leggono
{let e="";const h=fs.readFileSync(__dirname+"/../index.html","utf8");for(const m of h.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g))try{new Function(m[1])}catch(x){e=x.message}ok("pagina senza errori di scrittura "+e,!e)}
process.exit(ko?1:0);
