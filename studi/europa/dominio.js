// Quanto una prima serie è dominata da poche squadre: gioco contro storia vera (2005-2024). Simula solo quel paese, senza coppe: veloce.
// Uso: node dominio.js Olanda [storie=150] [scossa] [forma]      (gli ultimi due per provare valori diversi da quelli di leagues.js)
"use strict";
const S="../../src/",C=require(S+"coppe.js");C.nuovo=()=>{};const W=require(S+"world.js"),L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori,H=require("../blasone/storia.json"),E=require(S+"engine.js");
const [,,p,N=150,sc,fo]=process.argv;const NF=require(S+"nazionali.js").F;for(const x in W.PIRAMIDI)if(x!==p){delete NF[W.PIRAMIDI[x].c];delete W.PIRAMIDI[x]}
const id=W.PIRAMIDI[p].serie[0],m=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const u=m(a);return Math.sqrt(a.reduce((s,x)=>s+(x-u)**2,0)/(a.length-1))};
if(sc)W.PIRAMIDI[p].serie.forEach(k=>L[k].scossa=+sc);if(fo)L[id].sigma=+fo;
const rango=(a,b)=>{const k=Object.keys(a).filter(n=>n in b),r=x=>{const q={};k.slice().sort((i,j)=>x[j]-x[i]).forEach((n,i)=>q[n]=i);return q},u=r(a),v=r(b);return 1-6*k.reduce((s,n)=>s+(u[n]-v[n])**2,0)/(k.length*(k.length**2-1))};
// P = stagioni: [{squadra: punti}]
function misura(P){const c=P.map(x=>Object.keys(x).sort((a,b)=>x[b]-x[a])),t={},g=c.map(x=>x[0]);g.forEach(n=>t[n]=(t[n]||0)+1);const v=Object.values(t).sort((a,b)=>b-a);
  return [v.length,v[0],v[1]||0,m(g.slice(1).map((n,i)=>+(n===g[i]))),new Set(c.flatMap(x=>x.slice(0,3))).size,m(P.slice(1).map((x,i)=>rango(P[i],x))),m(P.map(x=>sd(Object.values(x)))),m(P.map((x,i)=>x[c[i][0]])),m(P.map((x,i)=>x[c[i][0]]-x[c[i][1]]))]}
const Y=Object.keys(H).filter(k=>k.startsWith(id)&&H[k].length).sort().slice(-20),R=misura(Y.map(k=>Object.fromEntries(H[k].map(r=>[r[0],(3*r[2]+r[3])*(2*H[k].length-2)/r[1]]))));
const X=[];for(let n=0;n<N;n++){const w=W.nuovo(L,F,900+n),P=[];for(let y=0;y<20;y++){while(W.settimana(w,L));const T=w.leghe[id].teams;P.push(Object.fromEntries(W.classifica(w,L,id).map(t=>[T[t.i].n,t.pt])));W.prossima(w,L)}X.push(misura(P))}
console.log(`${id} scossa ${L[id].scossa} forma ${L[id].sigma}, ${N} storie di 20 anni: media (dev.) | vero`);
["campioni diversi","titoli della prima","titoli della seconda","conferme","diverse nelle prime 3","rango anno dopo","dispersione punti","punti campione","distacco sulla seconda"].forEach((n,i)=>{const a=X.map(x=>x[i]),q=a.filter(x=>i===1?x<=R[i]:x>=R[i]).length/N;console.log("  "+n.padEnd(24),m(a).toFixed(2),"("+sd(a).toFixed(2)+")","|",R[i].toFixed(2),i===1?` storie con al massimo ${R[1]}: ${Math.round(100*q)}%`:"")});
