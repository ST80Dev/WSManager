// Prove dei colori: ogni coppia di squadre ha due tinte visibili e distinte, in chiaro e in scuro. Uso: node colori_test.js
"use strict";
const C=require("./colori.js"),L=require("./leagues.js")(),F=require("./blasone.json").fuori;let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
const T=Object.values(L).flatMap(l=>l.teams.map(t=>t.n)),CD=require("./coppe_dati.js"),EU=Object.keys(CD.club).concat(Object.values(CD.est).flatMap(a=>a.map(x=>x[0]))),X=[...new Set(T.concat(Object.values(F).flatMap(Object.keys),EU))];
const senza=X.filter(n=>!C.ha(n));ok("tutte le "+X.length+" squadre hanno i loro colori "+senza,!senza.length);
let n=0,vis=0,dis=0,primo=0,es=[];const S={chiaro:"#FFFFFF",scuro:"#1A1F19"};
for(const l of Object.values(L))for(const a of l.teams)for(const b of l.teams)if(a!==b){const p=C.coppia(a.n,b.n);for(const t in S){n++;const [x,y]=p[t];if(C.contrasto(x,S[t])<2.99||C.contrasto(y,S[t])<2.99)vis++;if(!C.distinti(x,y)){dis++;es.push(a.n+"-"+b.n+" "+t+" "+x+y)}}}
ok(n+" abbinamenti di campionato: contrasto con lo sfondo almeno 3 a 1, mancati "+vis,!vis);ok("tinte sempre distinte, anche per chi non distingue rosso e verde, mancati "+dis+" "+es.slice(0,5),!dis);
for(const [a,b] of [["Inter","Milan"],["Juventus","Udinese"],["Lazio","Napoli"],["Bologna","Genoa"],["Real Madrid","Sevilla"],["Liverpool","Arsenal"],["Celta Vigo","Málaga"]])console.log("  "+a+"-"+b,JSON.stringify(C.coppia(a,b)));
process.exit(ko?1:0);
