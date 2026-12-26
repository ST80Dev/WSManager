// Prove delle coppe europee. Uso: node src/coppe_test.js [anni=12] [storie=4]
"use strict";
const LEGHE=require("./leagues.js")(),E=require("./engine.js"),C=require("./coppe.js"),W_=require("./world.js"),D=require("./coppe_dati.js"),FUORI=require("./blasone.json").fuori;
const Y=+process.argv[2]||12,N=+process.argv[3]||4,ok=(n,v,x)=>{console.log((v?"ok  ":"NO  ")+n+(x===undefined?"":" "+x));if(!v)process.exitCode=1};
const pct=x=>(100*x).toFixed(0)+"%";
// 1) modelli di calendario
for(const [c,f,G] of [["CL",9,8],["CO",6,6]])for(const M of D.cal[c]){const casa=Array(36).fill(0),av=Array.from({length:36},()=>[]),seq=Array.from({length:36},()=>"");let giusto=M.length===G;
  M.forEach(g=>{if(new Set(g).size!==36)giusto=false;for(let i=0;i<36;i+=2){casa[g[i]]++;av[g[i]].push([g[i+1],1]);av[g[i+1]].push([g[i],0]);seq[g[i]]+="C";seq[g[i+1]]+="F"}});
  for(let i=0;i<36;i++){if(casa[i]!==G/2||new Set(av[i].map(x=>x[0])).size!==G)giusto=false;const k={};av[i].forEach(([x,h])=>{const p=Math.floor(x/f);(k[p]=k[p]||[]).push(h)});
    for(let p=0;p<36/f;p++)if(!k[p]||(c==="CL"?k[p].slice().sort().join()!=="0,1":k[p].length!==1))giusto=false}
  ok("calendario "+c+": fasce, casa/fuori, nessuna ripetizione",giusto,"| tre di fila: "+seq.filter(s=>/CCC|FFF/.test(s)).length)}
// 2) storie intere
const st={rotti:0,der:0,tre:0,sort:0,gol:0,n:0,h:0,a:0,e:[0,0,0],per:{CL:[0,0],EL:[0,0],CO:[0,0],C4:[0,0]}},vin={CL:{},EL:{},CO:{},C4:{}},q4={n:0,der:0,ko:"",P1:{},P2:{},mis:{}},naz={},ext={};let conta=true,ctrl=null,salv=0,terzi=0,pari=[0,0,0],top={},pr=0,cl24=[];
for(let n=0;n<N;n++){const W=W_.nuovo(LEGHE,FUORI,7000+n);
  for(let y=0;y<Y;y++){
    if(y){const l=W.eu.ed;const num=l.liste;if(Object.keys(l.naz).length<230)conta=false;if(l.extra)l.extra.forEach(x=>ext[x]=(ext[x]||0)+1)}
    while(W_.settimana(W,LEGHE)){if(n===0&&W.sett%7===3){const e=W_.controlla(JSON.parse(JSON.stringify(W)),LEGHE);if(e&&!ctrl)ctrl=y+"/"+W.sett+" "+e}
      if(W.sett===8)for(const c of ["CL","EL","CO"]){const F=W.eu.ed.fase[c],z=W.eu.ed.naz,cal=C.calendario(c,F);st.sort++;if(new Set(F.sq).size!==36){conta=false;continue}
        const k=F.sq.map(()=>({}));let d=0,t=0;{const f=c==="CO"?6:9,av=F.sq.map(()=>[]);cal.forEach(g=>{for(let i=0;i<36;i+=2){av[g[i]].push([g[i+1],1]);av[g[i+1]].push([g[i],0])}});av.forEach(a=>{const p={};a.forEach(([x,h])=>(p[Math.floor(x/f)]=p[Math.floor(x/f)]||[]).push(h));if(new Set(a.map(x=>x[0])).size!==a.length||Object.keys(p).length!==36/f||(c!=="CO"&&Object.values(p).some(x=>x.sort().join()!=="0,1")))st.rotti++})}cal.forEach(g=>{for(let i=0;i<36;i+=2){const a=z[F.sq[g[i]]],b=z[F.sq[g[i+1]]];if(a===b)d++;k[g[i]][b]=(k[g[i]][b]||0)+1;k[g[i+1]][a]=(k[g[i+1]][a]||0)+1}});k.forEach(x=>{for(const q in x)if(x[q]>2)t++});st.der+=d;st.tre+=t}}
    const tutti={};C.COPPE.forEach(c=>W.eu.ed.fase[c].sq.forEach(x=>{if(tutti[x])conta=false;tutti[x]=1}));
    if(y)["Q1","Q2","Q3","PO"].forEach(()=>0);
    { /* quarta coppa: 96 squadre, conti dei turni, connazionali, nessuna delle cinque grandi */
      const ed=W.eu.ed,F=ed.fase.C4,z=ed.naz;q4.n++;if(new Set(F.sq).size!==96||F.sq.some(x=>["ENG","ITA","ESP","GER","FRA","RUS"].includes(z[x])))q4.ko=q4.ko||"gironi "+n+"/"+y;
      for(let g=0;g<24;g++){const c=F.sq.slice(4*g,4*g+4).map(x=>z[x]);q4.der+=4-new Set(c).size}
      if(y)["P1","P2"].forEach(t=>{const k=C.trovaB(W,"C4",t,"").g.length;q4[t][k]=(q4[t][k]||0)+1});const k=Object.keys(ed.nu).length;q4.mis[k]=(q4.mis[k]||0)+1;
      const G=C.gironi(W,"C4");if(G.length!==24||G.some(g=>g.length!==4||g.some(t=>t.pg!==6)))q4.ko=q4.ko||"partite "+n+"/"+y;
      if(y&&k!==33)q4.ko=q4.ko||"nuove "+k;const P=C.punti(W).club;for(const m in ed.nu)if(P[m]>2.5)q4.ko=q4.ko||"punti di "+m}
    for(const c of ["CL","EL","CO"])W.eu.ed.fase[c].ris.forEach(R=>R.forEach(x=>{st.gol+=x[0]+x[1];st.h+=x[0];st.a+=x[1];st.n++;st.e[x[0]>x[1]?0:x[0]===x[1]?1:2]++;st.per[c][0]+=x[0]+x[1];st.per[c][1]++}));
    const T=C.classifica(W,"CL");cl24.push([T[7].pt,T[23].pt]);
    const al=W.eu.albo[W.eu.albo.length-1];C.COPPE.forEach(c=>{const v=al.c[c][0];vin[c][v]=(vin[c][v]||0)+1;const q=W.eu.ed.naz[v];naz[c+q]=(naz[c+q]||0)+1});
    if(n===0&&y===2){salv=JSON.stringify(W).length;console.log("ranking:",C.ranking(W).naz.slice(0,10).map(x=>x.c+" "+x.t.toFixed(1)).join(", "),"|",C.ranking(W).club.slice(0,8).map(x=>x.n+" "+x.t.toFixed(1)).join(", "))}
    W_.prossima(W,LEGHE)}}
ok("quarta coppa: 24 gironi da 4, sei partite a testa, niente cinque grandi, punti dei club entro 2,5",!q4.ko,q4.ko);console.log("quarta coppa: connazionali nello stesso girone",q4.der,"in",q4.n,"edizioni | gare del 1º preliminare",JSON.stringify(q4.P1),"del 2º",JSON.stringify(q4.P2),"| squadre solo di questa coppa",JSON.stringify(q4.mis));
ok("partecipanti: 36 per coppa, nessuna squadra in due coppe",conta);ok("fasce e casa/fuori rispettate in ogni sorteggio, nessuna avversaria ripetuta",!st.rotti);ok("nessun derby tra connazionali",!st.der,st.der+" su "+st.sort+" sorteggi");ok("al massimo due avversarie della stessa federazione",st.tre<=st.sort*.25,st.tre+" squadre su "+st.sort*36+" con una terza (combinazione non trovata)");
ok("salvataggi validi in ogni fase",!ctrl,ctrl||"");
const g=st.gol/st.n;ok("gol per partita vicini ai veri (3,24)",Math.abs(g-3.24)<.12,g.toFixed(2)+" | casa/fuori "+(st.h/st.a).toFixed(2)+" (vero 1,19) | 1X2 "+st.e.map(x=>pct(x/st.n)).join(" ")+" (vero 48 18 34)");
console.log("per coppa (veri 3,69 3,16 2,87):",["CL","EL","CO"].map(c=>c+" "+(st.per[c][0]/st.per[c][1]).toFixed(2)).join(", "));
const m=i=>(cl24.reduce((s,x)=>s+x[i],0)/cl24.length).toFixed(1);console.log("Champions: punti della 8ª",m(0),"e della 24ª",m(1),"(veri: 16 e 11 nel 2024-25, 16 e 9 nel 2025-26)");
C.COPPE.forEach(c=>console.log("vincitrici",c,Object.entries(vin[c]).sort((a,b)=>b[1]-a[1]).slice(0,14).map(x=>x.join(" ")).join(", ")));
console.log("per federazione",Object.entries(naz).sort((a,b)=>b[1]-a[1]).map(x=>x.join(" ")).join(", "));console.log("posti extra",JSON.stringify(ext),"| salvataggio",(salv/1024).toFixed(0)+" KB");
// 3) stesso seme, stessa storia; ripresa a metà
{const g=(s,taglio)=>{let W=W_.nuovo(LEGHE,FUORI,s);for(let y=0;y<2;y++){while(W_.settimana(W,LEGHE))if(taglio&&W.sett%11===5)W=JSON.parse(JSON.stringify(W));if(y<1)W_.prossima(W,LEGHE)}return JSON.stringify(W,(k,v)=>v&&typeof v==="object"&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v)};ok("ripresa da salvataggio identica",g(99,false)===g(99,true))}
{const W=W_.nuovo(LEGHE,FUORI,5);for(let i=0;i<20;i++)W_.settimana(W,LEGHE);delete W.eu;W_.aggiorna(W,LEGHE,FUORI);let e=W_.controlla(W,LEGHE);while(W_.settimana(W,LEGHE));W_.prossima(W,LEGHE);for(let i=0;i<12;i++)W_.settimana(W,LEGHE);ok("salvataggio di prima delle coppe: partono dalla stagione dopo",!e&&!!W.eu.ed.fase.CL&&!W_.controlla(W,LEGHE),e||W_.controlla(W,LEGHE)||"")}
