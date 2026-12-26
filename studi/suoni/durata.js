/* Durata delle partite seguite e tempo di lettura delle righe, con l'orologio accelerato (senza audio).
   Uso: NODE_PATH=$(npm root -g) node studi/suoni/durata.js <cartella di copia_prova.py> [partite, 20] */
const {chromium}=require("playwright");(async()=>{const b=await chromium.launch(),p=await b.newPage(),E=[];p.on("pageerror",e=>E.push(e.message));
await p.addInitScript(()=>{window.TF=0;Date.now=()=>1.7e12+TF;const q=[];window.requestAnimationFrame=f=>{q.push(f);return 1};window.GIRA=()=>{let n=0;while(q.length&&n++<60000){TF+=33;const l=q.splice(0);l.forEach(f=>f(TF))}}});
await p.goto("file://"+process.argv[2]+"/wsm_dbg.html");await p.waitForTimeout(500);
const r=await p.evaluate(N=>EV(`(()=>{W=World.nuovo(LEAGUES,FUORI,7);Carriera.scegli(W,LEAGUES,"Bologna");setView("car");const D=[],R=[],K={},G=[],DOP=[],RIP=[],TOR=[],REC=[];const rc=PartitaStat.recupero;PartitaStat.recupero=function(){return W.RR=rc.apply(this,arguments)};let ult=null,EL=null,VISTI={};
const ev=Suoni.evento;Suoni.evento=(k,c)=>{K[k]=(K[k]||0)+1};
const vedi=()=>{const e=document.querySelector(".tele"),t=e?e.querySelector("span").textContent:"";if(e&&e!==EL){if(/colpo/.test(e.className)){const k=e.querySelector("b").textContent+t;if(EL&&ult&&ult.t===t){if(!/fermo/.test(e.className))RIP.push(k)}else if(VISTI[k])TOR.push(k);VISTI[k]=1}EL=e}if(!ult||t!==ult.t){if(ult&&!/gro/.test(ult.c)&&!/Gioco fermo|Intervallo|Partita finita/.test(ult.t))R.push([Math.round(TF-ult.q),ult.t]);ult={t,q:TF,c:e?e.className:""};
 if(/colpo/.test(ult.c)){G.push(t)}}
 if(/colpo/.test(ult.c)){const s=t.replace(/^[^a-z]+! /,"").slice(0,25);if([...document.querySelectorAll(".crn .tx")].some(x=>x.textContent.includes(s))&&!DOP.includes(t))DOP.push(t)}};
const raf=window.requestAnimationFrame;window.requestAnimationFrame=f=>raf(t=>{f(t);vedi()});
for(let i=0;i<${N};i++){while(!Carriera.prossimaPartita(W)&&!W.fine)Carriera.settimana(W,LEAGUES);if(W.fine)break;Carriera.inizia(W,LEAGUES);const a=TF;ult=null;EL=null;VISTI={};renderCar();let g=0;while(W.live&&g++<60){const x=document.querySelector('[data-z="riprendi"]');if(!x)break;TF+=500;x.click();GIRA()}D.push(Math.round((TF-a)/1000));REC.push(W.RR);delete W.RR;const z=document.querySelector("dialog[open]");if(z)z.remove();if(W.live){Carriera.finoAllaFine(W);Carriera.chiudi(W,LEAGUES)}}
R.sort((x,y)=>x[0]-y[0]);return {recuperi:REC.join(" "),durate:D,media:D.reduce((a,b)=>a+b,0)/D.length,righe:R.length/D.length,sotto1:R.filter(x=>x[0]<1000).length,sotto2:R.filter(x=>x[0]<2000).length,mediana:R[R.length>>1][0],corte:R.slice(0,6),suoni:K,riapparsi:RIP.length,esempiRiapparsi:RIP.slice(0,5),tornatiDopoAltro:TOR,doppi:DOP,esiti:G.length,es:G.slice(-8)}})()`),+process.argv[3]||20);
console.log(JSON.stringify(r,null,1),E);await b.close()})()
