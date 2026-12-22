// Prove delle sigle: tre caratteri, uniche in ogni campionato, diverse in ogni partita possibile. Uso: node sigle_test.js [tutte]
"use strict";
const G=require("./sigle.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori,CD=require("./coppe_dati.js");let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
const T=Object.values(L).flatMap(l=>l.teams.map(t=>t.n)),X=[...new Set(T.concat(Object.values(F).flatMap(Object.keys),Object.keys(CD.club),Object.values(CD.est).flatMap(a=>a.map(x=>x[0]))))];
const no=X.filter(n=>!/^[A-Z0-9]{3}$/.test(G.di(n)));ok(X.length+" squadre con tre lettere o cifre "+no,!no.length);
const dop=[];for(const k in L){const v={};L[k].teams.forEach(t=>{const s=G.di(t.n);if(v[s])dop.push(k+" "+s+": "+v[s]+"/"+t.n);v[s]=t.n})}ok("nessun doppione nello stesso campionato "+dop.join(", "),!dop.length);
let n=0,ug=0;for(const a of X)for(const b of X)if(a!==b){n++;const c=G.coppia(a,b);if(c.h===c.a||!/^[A-Z0-9]{3}$/.test(c.a))ug++}ok(n+" partite possibili, sigle uguali "+ug,!ug);
if(process.argv[2])for(const k in L)console.log(k,L[k].teams.map(t=>t.n+"="+G.di(t.n)).join(" "));
process.exit(ko?1:0);
