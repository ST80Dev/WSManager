// Verifiche del generatore delle rose (src/rosa.js). Uso: node src/rosa_test.js [semi=60] [sezioni, es. 46; la 7 solo senza sezioni]
// Senza sezioni le esegue tutte, in processi paralleli.
"use strict";
if(!process.argv[3]){
  const t0=Date.now(),{spawn}=require("child_process");
  Promise.all(["1","2","35","4","6","7","9","0","i"].map(z=>new Promise(ok=>{let o="";const c=spawn(process.execPath,[__filename,process.argv[2]||"60",z]);c.stdout.on("data",d=>o+=d);c.stderr.on("data",d=>o+=d);c.on("close",k=>ok([o,k]))})))
    .then(async r=>{
    const uno=a=>new Promise(ok=>{let o="";const c=spawn(process.execPath,[__filename,"1","m",...a.map(String)]);c.stdout.on("data",d=>o+=d);c.on("close",()=>ok(o))}),casi=[[0,4],[.75,4],[.75,3.5]],lav=casi.flatMap((c,i)=>[1,2,3].map(s=>({i,a:[...c,s]}))),R=[[],[],[]];
    await Promise.all([0,1,2,3].map(async()=>{while(lav.length){const l=lav.shift();R[l.i].push(JSON.parse(await uno(l.a))[0])}}));
    const med=R.map(x=>[0,1].map(k=>x.reduce((a,b)=>a+b[k],0)/x.length)),ok7=Math.abs(med[2][0]-med[0][0])<.5&&Math.abs(med[2][1]-med[0][1])<1;
    r.push(["== 7. Morale: Serie A, 900 stagioni per caso\n"+["senza effetto          ","con effetto            ","con effetto, forma 3,5 "].map((n,i)=>`      ${n} dev. punti ${med[i][0].toFixed(1)}, campione ${med[i][1].toFixed(1)}`).join("\n")+`\n  ${ok7?"ok":"NO"}  morale + forma 3,5: dispersione e campione come senza morale (entro 0,5 e 1 punto)\n`,ok7?0:1]);
    console.log(r.map(x=>x[0]).join("\n"));const k=r.filter(x=>x[1]).length;console.log(k?"QUALCHE VERIFICA NON SUPERATA":"tutte le verifiche superate",((Date.now()-t0)/1000).toFixed(0)+" s");process.exitCode=k?1:0});
  return;
}
const vuoi=n=>process.argv[3]==="m"?n==="7":process.argv[3].includes(n);
const E=require("./engine.js"),R=require("./rosa.js"),N=require("./nomi.js"),L=require("./leagues.js")(),RIS=require("./world.js").RISERVE;
const S=+(process.argv[2]||60),T0=Date.now();
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)**2)))};
const corr=(a,b)=>{const p=mean(a),q=mean(b);return mean(a.map((x,i)=>(x-p)*(b[i]-q)))/sd(a)/sd(b)};
const f=(x,d=2)=>x.toFixed(d),pc=x=>(100*x).toFixed(0)+"%";
const rosaDi=(t,l,s)=>R.genera(t,l.country,E.mulberry32(R.seme(s,l.id+t.n)),{giovani:!!RIS[t.n]});
const tit=r=>R.migliorFormazione(r).t.map(x=>x.g), vals=l=>l.map(g=>R.valore(g));
const dist=(t,x)=>Math.max(Math.abs(t.attAbs-x.attAbs),Math.abs(t.difAbs-x.difAbs),Math.abs(t.qualAbs-x.qualAbs));
const A=L.ITA_A;
let ko=0;const esito=(ok,s)=>{if(!ok)ko++;console.log((ok?"  ok  ":"  NO  ")+s)};

const tutte=[];for(const k in L)for(const t of L[k].teams)tutte.push({l:L[k],t,r:rosaDi(t,L[k],1)});
const uno=()=>{console.log("== 1. Tutte le squadre, un seme: errori, andata e ritorno, peso");
const strut=tutte.every(({t,r})=>r.n===t.n&&r.g.length===22&&["P","D","C","A"].map(q=>r.g.filter(g=>g.r===q).length).join("")in{"3865":1,"3775":1,"3766":1}&&new Set(r.g.map(g=>g.id)).size===22&&r.g.every(g=>g.a.length===8&&g.a.every(x=>Number.isInteger(x)&&x>=1&&x<=20)&&g.v===R.valore(g)&&g.v>=0&&g.v<=100&&!N.escluso(g.n)));
const SQ=Object.values(L).reduce((a,l)=>a+l.teams.length,0),GI=22*SQ,paesi=[...new Set(Object.values(L).map(l=>l.country))];
esito(paesi.every(p=>N.etichetta(R.NAZIONI(p)[0])===p),"ogni paese di leagues.js ha le sue quote di nazionalità: "+paesi.join(", "));
const Ba=require("./bandiere.js"),cod=N.nazioni();
esito(cod.length>=60&&cod.every(k=>Ba.svg(k))&&Ba.CODICI.every(k=>cod.includes(k)),cod.length+" nazionalità (almeno 60), ognuna con la sua bandiera");
esito(cod.every(k=>{const p=N.etichetta(k),z=R.NAZIONI(p);return z[0]===k||R.PAESI.includes(p)}),"ogni nazionalità sa fare da paese ospitante di un campionato futuro");
esito(cod.every(k=>{const z=R.NAZIONI(N.etichetta(k));return z.length>3&&z.every(x=>cod.includes(x))}),"ogni paese ha stranieri previsti, tutti con il loro elenco di nomi");
esito(R.PAESI.every(p=>R.NAZIONI(p).every(k=>N.nazioni().includes(k))),"ogni nazionalità usata ha il suo elenco di nomi");
esito(tutte.length===SQ&&strut,`${tutte.length} squadre, 22 giocatori (3 portieri, 7-8 difensori, 6-7 centrocampisti, 5-6 attaccanti), caratteristiche intere 1-20, nessun nome escluso`);
esito(JSON.stringify(tutte.map(x=>x.r))===JSON.stringify(tutte.map(x=>rosaDi(x.t,x.l,1))),"stesso seme = stesse rose");
esito(new Set(tutte.flatMap(x=>x.r.g.map(g=>g.id))).size===GI,"id tutti diversi tra le squadre");
const R0=tutte[0].r,guasta=h=>{const r=JSON.parse(JSON.stringify(R0));const z=h(r);return R.controlla(z===undefined?r:z).length>0};
const guasti=[()=>null,()=>[],r=>{r.g=[]},r=>{r.g[0]=null},r=>{r.modulo="toString"},r=>{r.n="<img>"},r=>{r.g[1].n="<b>x"},r=>{r.g[1].id=r.g[0].id},r=>{r.g[2].a[3]=21},r=>{r.g[2].a[3]="9"},r=>{r.g[2].a.pop()},r=>{r.g[3].eta=null},r=>{r.g[3].v++},r=>{r.g[4].m=101},r=>{delete r.g[4].m},r=>{r.g[5].s=[1,11,0]},r=>{r.g[5].r="X"},r=>{r.g[6].naz="it"},r=>{r.g[6].q=0},r=>{r.g[6].q=5},r=>{r.g[6].q="1"},r=>{r.g[6].y=0},r=>{r.g[6].y="<b>"},r=>{r.g[6].c=100},r=>{r.g[6].c="80"},r=>{r.g[6].i=0},r=>{r.g[6].i=1.5},r=>{r.g[6].extra=1},r=>{r.g=r.g.filter(g=>g.r!=="P")}];
esito(tutte.every(x=>!R.controlla(JSON.parse(JSON.stringify(x.r))).length)&&guasti.every(guasta),`controlla: accetta le ${SQ} rose rilette da JSON, rifiuta ${guasti.length} rose guaste diverse`);
const J=JSON.stringify(tutte.map(x=>x.r)),zip=require("zlib").gzipSync(J).length;
console.log(`      peso di tutte le rose: ${Buffer.byteLength(J)} byte in JSON (${Math.round(Buffer.byteLength(J)/GI)} a giocatore), ${zip} compressi; omonimi: ${GI-new Set(tutte.flatMap(x=>x.r.g.map(g=>g.n))).size}`);
for(const p of paesi){const g=tutte.filter(x=>x.l.country===p).flatMap(x=>x.r.g);console.log(`      ${p}: locali ${pc(g.filter(x=>x.naz===R.NAZIONI(p)[0]).length/g.length)}, omonimi ${g.length-new Set(g.map(x=>x.n)).size} su ${g.length}`)}
const eb=b=>mean(tutte.filter(x=>!!x.r.b===b).flatMap(x=>x.r.g.map(g=>g.eta)));if(tutte.some(x=>x.r.b))esito(eb(true)<22&&eb(false)>25,`squadre B più giovani: ${f(eb(true),1)} anni contro ${f(eb(false),1)}`);
};if(vuoi("1"))uno();
if(vuoi("2")){console.log(`== 2. Per lega, ${S} semi`);
console.log("      lega   corr. media titolari-forza (peggior seme) | dev. dentro / tra squadre (titolari) | errore medio e massimo");
let cMin=1,cSeme=1,eMax=0,dentroOk=true;const mediaTit={};
for(const k in L){const c=[],de=[],tr=[],er=[];
  for(let s=0;s<S;s++){const m=[],F=[];for(const t of L[k].teams){const r=rosaDi(t,L[k],s),v=vals(tit(r));m.push(mean(v));F.push(E.forza(t));de.push(sd(v)**2);er.push(dist(t,R.forzaDa(R.migliorFormazione(r))))}
    c.push(corr(m,F));tr.push(sd(m)**2)}
  const a=Math.sqrt(mean(de)),b=Math.sqrt(mean(tr));cMin=Math.min(cMin,mean(c));cSeme=Math.min(cSeme,...c);eMax=Math.max(eMax,...er);if(a<=b)dentroOk=false;
  console.log(`      ${k}  ${f(mean(c),3)} (${f(Math.min(...c),3)}) | ${f(a,1)} / ${f(b,1)} | ${f(mean(er))} ${f(Math.max(...er))}`)}
esito(cMin>.94,`correlazione media > 0,94 in ogni lega: la più bassa ${f(cMin,3)} (singolo seme peggiore ${f(cSeme,3)})`);
esito(dentroOk,"deviazione dentro la squadra maggiore di quella tra squadre, in ogni lega");
esito(eMax<.5,`andata e ritorno: errore massimo ${f(eMax)} punti interni (limite 0,5)`);
}
if(vuoi("3")){console.log("== 3. Inter e Lecce, 1000 semi");
const inter=A.teams.find(t=>t.n==="Inter"),lecce=A.teams.find(t=>t.n==="Lecce");
let p=0,n=0,q=0;const mi=[],ml=[],bi=[],bl=[];
for(let s=0;s<1000;s++){const a=vals(tit(rosaDi(inter,A,s))).sort((x,y)=>x-y),b=vals(tit(rosaDi(lecce,A,s))).sort((x,y)=>x-y);
  a.forEach(x=>b.forEach(y=>{n++;p+=y>x?1:y===x?.5:0}));if(b[10]>a[5])q++;mi.push(mean(a));ml.push(mean(b));bi.push(a[10]);bl.push(b[10])}
console.log(`      media titolari: Inter ${f(mean(mi),1)}, Lecce ${f(mean(ml),1)}; migliore: ${f(mean(bi),1)} e ${f(mean(bl),1)}`);
esito(p/n>=.15&&p/n<=.30,`titolare a caso del Lecce migliore di uno dell'Inter: ${pc(p/n)} (bersaglio 15-30%)`);
esito(q/1000>.6,`il migliore del Lecce supera il titolare mediano dell'Inter: ${pc(q/1000)} dei semi (bersaglio > 60%)`);
}
if(vuoi("4")){console.log("== 3 bis. Secondo reparto, lati e moduli, 322 squadre");
 const M=Object.keys(R.POSTI),rs=[];for(const id in L)L[id].teams.forEach((t,i)=>rs.push(R.genera(t,L[id].country,E.mulberry32(R.seme(5,t.n)))));
 const mov=rs.flatMap(r=>r.g.filter(g=>g.r!=="P")),q=mean(mov.map(g=>+!!g.r2)),d=mean(mov.map(g=>+(g.l.length===2))),tr=mean(mov.map(g=>+(g.l.length===3)));
 console.log(`      secondo reparto ${(100*q).toFixed(0)}%, due lati ${(100*d).toFixed(0)}%, tre lati ${(100*tr).toFixed(1)}%`);
 esito(q>.22&&q<.30&&d>.28&&d<.38&&tr<.06&&mov.every(g=>!(g.r2&&"DA".includes(g.r)&&g.r2!=="C")&&!/^(SD|DS)$/.test(g.l)),"solo reparti e lati contigui, per una minoranza");
 const due=mov.filter(g=>g.r2).map(g=>R.rende(g,g.r2)-R.rende(g)),no=mov.map(g=>R.rende(g,g.r==="C"?(g.r2==="D"?"A":"D"):"C")-R.rende(g)).filter((x,i)=>mov[i].r2!==(mov[i].r==="C"?(mov[i].r2==="D"?"A":"D"):"C"));
 esito(Math.max(...due)<-.99&&Math.min(...due)>-4.01&&Math.max(...no)<=-7.99,`fuori reparto: ${mean(due).toFixed(1)} punti con il secondo reparto, ${mean(no).toFixed(1)} senza`);
 let peggio=0,mis=0,tot=0;const gu=[];for(const r of rs){const f0=R.forzaDa(R.migliorFormazione(r)),v0=(f0.attAbs+f0.difAbs)/2;for(const m of M){const f=R.migliorFormazione(r,m);tot+=11;mis+=f.t.filter(x=>x.p!==x.g.r&&x.p!==x.g.r2).length;if(f.t.length!==11)peggio++;if(m!==r.modulo){const x=R.forzaDa(f);gu.push((x.attAbs+x.difAbs)/2-v0)}}}
 console.log(`      altro modulo, ad affiatamento pieno: ${mean(gu).toFixed(2)} punti interni in media (dev. ${sd(gu).toFixed(1)}); uomini in un reparto non loro ${(100*mis/tot).toFixed(1)}%`);
 esito(!peggio&&mis/tot<.02&&Math.abs(mean(gu))<1,"ogni squadra può giocare tutti e sei i moduli con uomini del reparto");
console.log("== 4. Assenze, turnover, modulo e fuori ruolo (perdita di forza complessiva in punti interni, Serie A)");
{const best=[],ris=[],deb=[],mod=[],fr=[],crossGain=[],maxG=[];const rng=E.mulberry32(5);
 for(let s=0;s<20;s++)for(const t of A.teams){const r=rosaDi(t,A,s),F0=E.forza(R.forzaDa(R.migliorFormazione(r))),xi=R.migliorFormazione(r).t.map(x=>x.g);
  const perde=ids=>F0-E.forza(R.forzaDa(R.migliorFormazione(r,null,ids)));
  const ord=xi.filter(g=>g.r!=="P").sort((a,b)=>R.valore(b)-R.valore(a));best.push(perde([ord[0].id]));
  const c=xi.filter(g=>g.r!=="P").sort(()=>0).map(g=>[rng(),g]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,5);ris.push(perde(c.map(g=>g.id)));deb.push(perde(ord.slice(-5).map(g=>g.id)));
  let g=-99;for(const m in R.MODULI){const d=E.forza(R.forzaDa(R.migliorFormazione(r,m)))-F0;if(m!==r.modulo){mod.push(d);g=Math.max(g,d)}}maxG.push(g);
  r.g.forEach(g=>["P","D","C","A"].forEach(x=>{if(x!==g.r)(fr[g.r+">"+x]=fr[g.r+">"+x]||[]).push(R.valore(g,x)-R.valore(g))}))}
 console.log(`      senza il migliore: ${f(mean(best),1)} (dev. ${f(sd(best),1)}); 5 riserve al posto di 5 titolari a caso: ${f(mean(ris),1)}; dei 5 più deboli: ${f(mean(deb),1)}`);
 console.log(`      altro modulo a caso: ${f(mean(mod),1)}; il migliore degli altri 5 moduli: ${f(mean(maxG),1)} (dev. ${f(sd(maxG),1)})`);
 console.log("      cambio di valore fuori ruolo: "+Object.keys(fr).map(k=>k+" "+f(mean(fr[k]),0)).join(", "));}
}
if(vuoi("5")){console.log("\n== 5. Varietà delle caratteristiche");
{const g=[];for(let s=0;s<10;s++)for(const k in L)if(k!=="SMR")for(const t of L[k].teams)g.push(...rosaDi(t,L[k],s).g);
 const top=g.filter(x=>x.v>=80),est=(x)=>[1,2,3,4,5,6].filter(j=>R.TIPO[x.r][j]==="e").map(j=>x.a[j]),spread=x=>Math.max(...x.a.slice(1))-Math.min(...x.a.slice(1));
 const at=top.filter(x=>x.r==="A"),nc=at.filter(x=>!R.completo(x));
 console.log(`      giocatori da 80 in su: ${pc(top.length/g.length)} del totale; attaccanti da 80: Tiro medio ${f(mean(at.map(x=>x.a[4])),1)}, Difesa media ${f(mean(at.map(x=>x.a[1])),1)}`);
 console.log(`      distanza media tra la caratteristica migliore e la peggiore (Parata esclusa): ${f(mean(g.map(spread)),1)}`);
 esito(nc.every(x=>x.a[1]<=11),"attaccante forte non completo: Difesa mai oltre 11");
 console.log(`      completi: ${f(100*g.filter(R.completo).length/g.length,1)}% di tutti, ${f(100*top.filter(R.completo).length/top.length,1)}% di quelli da 80 in su; per squadra di Serie A e Premier in media ${f(mean([].concat(...["ITA_A","ENG_1"].map(k=>L[k].teams.map(t=>rosaDi(t,L[k],3).g.filter(R.completo).length)))),2)}`);
 const x=at.filter(R.completo)[0];if(x)console.log("      esempio: "+x.n+" ("+x.r+", "+x.v+") "+R.CAR.map((c,i)=>c+" "+x.a[i]).join(", "));if(nc[0])console.log("      normale: "+nc[0].n+" ("+nc[0].v+") "+R.CAR.map((c,i)=>c+" "+nc[0].a[i]).join(", "));}
}
if(vuoi("6")){console.log(`== 6. 30 stagioni di fila (evoluzione della forza, invecchiamento, riallineamento), ${tutte.length} squadre`);
{const rng=E.mulberry32(77);let st=tutte.map(x=>({t:Object.assign({},x.t),r:x.r,l:x.l}));const righe=[];let cambi=0,rit=0,em=0,nn=0,dv=0;
 const riga=y=>{const g=st.flatMap(x=>x.r.g),tt=st.map(x=>tit(x.r)),ti=tt.flat(),ids=new Set(ti.map(z=>z.id)),ri=g.filter(z=>!ids.has(z.id));
   righe.push({y,eta:mean(g.map(x=>x.eta)),v:mean(ti.map(z=>z.v)),att:mean(st.map(x=>44+.3*E.forza(x.t))),ris:mean(ri.map(z=>z.v)),de:Math.sqrt(mean(tt.map(l=>sd(l.map(z=>z.v))**2))),n:st.every(x=>x.r.g.length===22&&x.r.g.filter(z=>z.r==="P").length===3),c:100*mean(g.map(z=>+R.completo(z))),sp:mean(g.map(z=>Math.max(...z.a.slice(1))-Math.min(...z.a.slice(1))))})};
 riga(0);
 for(let y=1;y<=30;y++){st=st.map(x=>{const t=E.evolve(x.t,rng,{SHOCK:x.l.scossa}),i=R.invecchia(x.r,rng),a=R.riallinea(i.rosa,t,rng);cambi+=a.arrivati.length;rit+=i.ritirati.length;const e=dist(t,R.forzaDa(R.migliorFormazione(a.rosa)));em=Math.max(em,e);nn++;
     const old={};x.r.g.forEach(g=>old[g.id]=g.v);dv+=mean(a.rosa.g.filter(g=>g.id in old).map(g=>Math.abs(g.v-old[g.id])));return{t,r:a.rosa,l:x.l}});if([1,5,10,20,30].includes(y))riga(y)}
 console.log("      anno  età   titolari (livello atteso)  riserve  dev.dentro  completi%  distanza migliore-peggiore");
 righe.forEach(r=>console.log(`      ${String(r.y).padStart(4)}  ${f(r.eta,1)}  ${f(r.v,1)} (${f(r.att,1)})  ${f(r.ris,1)}  ${f(r.de,1)}  ${f(r.c,1)}  ${f(r.sp,1)}`));
 console.log(`      per squadra e stagione: ${f(cambi/nn,1)} acquisti, ${f(rit/nn,1)} ritiri; chi resta cambia in media di ${f(dv/nn,1)} punti di valore`);
 const a=righe[0],z=righe[righe.length-1];
 const eB=mean(st.filter(x=>x.r.b).flatMap(x=>x.r.g.map(g=>g.eta)));esito(!(eB>=22.5),`le squadre B restano giovani: ${f(eB,1)} anni`);
 esito(righe.every(r=>r.n),"sempre 22 giocatori con 3 portieri");
 esito(Math.abs(a.eta-z.eta)<1.5,`età media stabile: ${f(a.eta,1)} -> ${f(z.eta,1)}`);
 esito(Math.abs((z.v-z.att)-(a.v-a.att))<1.5,"valore medio dei titolari stabile rispetto al livello atteso");
 esito(righe.every(r=>r.de>6.5),`la varietà dentro la squadra non si perde: ${f(a.de,1)} -> ${f(z.de,1)} (minimo ${f(Math.min(...righe.map(r=>r.de)),1)}, limite 6,5)`);
 esito(st.every(x=>!R.controlla(x.r).length),"dopo 30 stagioni tutte le rose passano controlla");
 esito(em<.5,`errore massimo dopo il riallineamento ${f(em)} punti interni`);}
}
if(vuoi("7")){
{const scene=()=>{const rng=E.mulberry32(4),r=rosaDi(A.teams.find(t=>t.n==="Bologna"),A,1),fo=R.migliorFormazione(r),avv=E.forza(A.teams.find(t=>t.n==="Torino")),id=p=>fo.t.filter(x=>x.p===p)[p==="D"?1:0].g.id,at=id("A"),df=id("D");
  const prova=(n,quale,p)=>{const v=[];for(let i=0;i<4000;i++)v.push(R.daiVoti(fo,Object.assign({lf:1.4,ls:1.3,avv},p),rng)[quale]);v.sort((a,b)=>a-b);console.log(`      ${n}: media ${f(mean(v),1)}, 80% dei casi tra ${v[400]} e ${v[3600]}`);return mean(v)};
  const tr=prova("tripletta, 3-1",at,{gf:3,gs:1,marcatori:[at,at,at]}),d2=prova("doppietta, 2-0",at,{gf:2,gs:0,marcatori:[at,at]});prova("un gol, 1-1",at,{gf:1,gs:1,marcatori:[at]});prova("attaccante a secco, 0-1",at,{gf:0,gs:1});prova("difensore, 1-0",df,{gf:1,gs:0});const q=prova("difensore, 0-4",df,{gf:0,gs:4}),es=prova("difensore espulso, 0-4",df,{gf:0,gs:4,espulsi:[df]});
  esito(tr>=9.2&&tr>d2,"tripletta: in media almeno 9,2, e più della doppietta");esito(es>=1.5&&es<=3&&q>es,"espulso in una difesa da 4 gol subiti: in media tra 1,5 e 3")};
 let ult;const H=Array(11).fill(0),SM=[],MV=[];const giro=(mm,sig,sm)=>{R.config({MOR_MAX:mm});const rng=E.mulberry32(sm),sp=[],ch={},M=[],cs=[],gm=[];
  for(let s=0;s<300;s++){const rs=A.teams.map(t=>rosaDi(t,A,s%5)),fm=rs.map(r=>R.migliorFormazione(r)),ids=fm.map(x=>x.t.map(y=>y.g.id)),fo=E.seasonForm(A.teams.map(t=>Object.assign({},t)),rng,sig),ms=[];
   for(const g of E.schedule(20,rng)){const F=fm.map((x,i)=>{const z=R.forzaDa(x);z.attAbs+=fo[i].fa;z.difAbs+=fo[i].fd;return z});
    for(const m of g){const o={mu:A.mu,homeRatio:A.homeRatio},e=E.expected(F[m.h],F[m.a],o),e0=E.expected(A.teams[m.h],A.teams[m.a],o),x=E.sampleScore(e[0],e[1],rng,undefined,undefined,E.edge(F[m.h],F[m.a]));ms.push({h:m.h,a:m.a,gh:x[0],ga:x[1]});
     [[m.h,x[0],x[1],e0[0],e0[1]],[m.a,x[1],x[0],e0[1],e0[0]]].forEach(([i,gf,gs,lf,ls])=>{const mk=R.marcatori(fm[i],gf,rng),voti=R.daiVoti(fm[i],{gf,gs,lf,ls,marcatori:mk,avv:E.forza(A.teams[i===m.h?m.a:m.h])},rng);
      if(mm){const z=Object.values(voti);z.forEach(v=>H[v]++);SM.push(Math.max(...z)-Math.min(...z))}R.aggiornaMorale(rs[i],{punti:gf>gs?3:gf===gs?1:0,attesi:R.puntiAttesi(lf,ls),titolari:ids[i],voti})})}}
   rs.forEach((r,i)=>{const z=r.g.filter(g=>ids[i].includes(g.id)).map(g=>g.m);M.push(...z);gm.push(mean(z));if(mm&&sig===A.sigma)r.g.forEach(g=>{if(g.s)MV.push({mv:R.mediaVoto(g),gol:g.s[2],v:g.v,r:g.r,t:r.n,s})})});
   const st=E.standings(20,ms,"ITA");sp.push(sd(st.map(x=>x.pt)));cs.push(st[0].pt);ch[A.teams[st[0].i].n]=(ch[A.teams[st[0].i].n]||0)+1}
  R.config({MOR_MAX:0.75});ult=[mean(sp),mean(cs)];return `dev. punti ${f(mean(sp),1)}, campione ${f(mean(cs),1)}, titoli Inter ${pc((ch.Inter||0)/300)}; morale titolari a fine anno ${f(mean(M),0)} (dev. ${f(sd(M),0)}, medie di squadra dev. ${f(sd(gm),0)})`};
 if(process.argv[3]==="m"){const [mm,sg,sm]=process.argv.slice(4).map(Number);const x=giro(mm,sg,sm);console.log(JSON.stringify([ult,x]));return}
 /* 900 stagioni per caso, in quattro processi alla volta: con 300 il campione medio oscilla di 0,4 punti solo per il caso */
 giro(0.75,A.sigma,9); console.log("== 8. Voti e media voto (stesse stagioni)");
 const T=H.reduce((a,b)=>a+b);console.log("      voti dati: "+H.map((x,i)=>i?i+": "+f(100*x/T,1)+"%":"").filter(Boolean).join(", ")+`; media ${f(mean(MV.map(x=>x.mv)))}; distanza media tra il migliore e il peggiore in campo della stessa squadra ${f(mean(SM),1)}`);
 scene();
 const best=[],goal=[];for(let s=0;s<300;s++){const l=MV.filter(x=>x.s===s);best.push(Math.max(...l.map(x=>x.mv)));goal.push(Math.max(...l.map(x=>x.gol)))}
 console.log(`      media voto a fine anno: ${f(mean(MV.map(x=>x.mv)))} (dev. ${f(sd(MV.map(x=>x.mv)))}), migliore del campionato ${f(mean(best))}; per ruolo ${["P","D","C","A"].map(r=>r+" "+f(mean(MV.filter(x=>x.r===r).map(x=>x.mv)))).join(", ")}`);
 console.log(`      Inter ${f(mean(MV.filter(x=>x.t==="Inter").map(x=>x.mv)))}, Lecce ${f(mean(MV.filter(x=>x.t==="Lecce").map(x=>x.mv)))}; capocannoniere ${f(mean(goal),1)} gol`);
 esito(corr(MV.map(x=>x.mv),MV.map(x=>x.v))>.5,`la media voto segue il valore del giocatore: correlazione ${f(corr(MV.map(x=>x.mv),MV.map(x=>x.v)))}`);}
}
if(vuoi("9")){console.log("== 9. Espulsioni");
 const rng=E.mulberry32(21),T=A.teams.map(t=>R.migliorFormazione(rosaDi(t,A,1))),N1=600000,real=[1.75,1.49,1.33,1,.71,.47,.2],tot=Array(7).fill(0),ros=Array(7).fill(0),ruoli={P:0,D:0,C:0,A:0},car=[];let n=0,tardi=0,dop=0,gol=0;
 /* partite a tratti di Serie A con i rossi possibili, decisi sul punteggio del momento */
 for(let i=0;i<N1;i++){const h=i%20,a=(h+1+Math.floor(rng()*19))%20,e=E.expected(A.teams[h],A.teams[a],A),st=E.liveInizio(e[0],e[1],rng,E.edge(A.teams[h],A.teams[a])),m=[0,0];
  const ev=[h,a].flatMap((x,c)=>R.espulsioni(T[x],"ITA_A",rng).map(y=>({y,c}))).sort((x,y)=>x.y.t-y.y.t);
  while(st.t<1){const t1=ev.length?ev[0].y.t:1,k=R.effettoRossi(m[0],m[1]);if(E.liveAvanti(st,t1,rng,k[0],k[1]))continue;if(!ev.length)break;
   const {y,c}=ev.shift();if(R.scatta(y,c?st.ga-st.gh:st.gh-st.ga)){m[c]++;n++;const g=T[c?a:h].t.find(x=>x.g.id===y.id).g;ruoli[g.r]++;car.push(g.a[7]);if(y.t>.605)tardi++}}
  E.liveRecupero(st,rng);gol+=st.gh+st.ga;if(m[0]>1)dop++;if(m[1]>1)dop++;[[st.gh-st.ga,m[0]],[st.ga-st.gh,m[1]]].forEach(([d,q])=>{d=Math.max(-3,Math.min(3,d))+3;tot[d]++;ros[d]+=q})}
 const rap=ros.map((x,i)=>x/tot[i]/(n/2/N1));
 console.log(`      Serie A: ${f(n/N1)} espulsioni a partita, doppie nella stessa squadra una volta ogni ${Math.round(N1/dop)} partite, gol a partita ${f(gol/N1)}; negli ultimi 30 minuti ${pc(tardi/n)}; per ruolo ${Object.keys(ruoli).map(r=>r+" "+pc(ruoli[r]/n)).join(", ")}`);
 console.log(`      rossi rispetto alla media, per scarto finale da -3 a +3: ${rap.map(x=>f(x)).join(" ")} (reale ${real.map(x=>f(x)).join(" ")})`);
 console.log(`      Carattere medio degli espulsi ${f(mean(car),1)}, dei titolari ${f(mean(T.flatMap(x=>x.t.map(y=>y.g.a[7]))),1)}`);
 esito(Math.abs(n/N1-.193)<.01,"Serie A come nei dati reali: 0,193 a partita");
 esito(rap.every((x,i)=>Math.abs(x-real[i])<.12),"chi perde ne prende di più e chi vince largo quasi nessuno, come nella realtà");
 const quote=(gf,gs)=>{let k=0;for(let i=0;i<40000;i++)k+=R.espulsioniDopo(T[i%20],"ITA_A",gf,gs,rng).length;return k/40000};const p1=quote(0,3),v1=quote(3,0);
 esito(p1>6*v1&&p1<12*v1,`partite già decise: chi perde 0-3 ha più rossi di chi vince 3-0 (${f(p1,3)} contro ${f(v1,3)})`);
 const fo=T[0],f0=R.forzaDa(fo),dieci={modulo:fo.modulo,t:fo.t.filter((x,i)=>i!==fo.t.findIndex(y=>y.p==="C"))},f1=R.forzaDa(dieci),k=R.effettoRossi(1,0);
 console.log(`      ritmi con un uomo in meno in casa: propri gol x${f(k[0])}, avversari x${f(k[1])}; forzaDa in dieci: attacco ${f(f1.attAbs-f0.attAbs,0)}, difesa ${f(f1.difAbs-f0.difAbs,0)} punti interni`);
 esito(f1.attAbs<f0.attAbs-10&&f1.difAbs<f0.difAbs-5,"in dieci forzaDa cala in attacco e in difesa");

}
if(vuoi("0")){console.log("== 10. Ammonizioni e squalifiche: 40 stagioni per lega");
 const g=E.mulberry32(31),dur=[0,0,0,0],q0=[];let male=0,gare=0,senza=0,residue=0,costoA=[],senzaA=0,gareA=0,attesiOk=true;
 for(const id in L){const l=L[id],Tm=l.teams,n=Tm.length,NS=id==="ITA_A"?120:40;let gl=0,gg=0,rosso=0,gialli=0,max=[];
  for(let s=0;s<NS;s++){const rs=Tm.map(t=>rosaDi(t,l,s%4)),deve={},conto={},pg=Tm.map(()=>0);
   for(const gio of E.schedule(n,g))for(const m of gio){const x=E.expected(Tm[m.h],Tm[m.a],l),y=E.sampleScore(x[0],x[1],g);
    [[m.h,y[0],y[1]],[m.a,y[1],y[0]]].forEach(([i,gf,gs])=>{const fz=R.migliorFormazione(rs[i]),ids=new Set(fz.t.map(z=>z.g.id));gare++;gg++;pg[i]++;
     const fuori=rs[i].g.filter(z=>deve[z.id]>0);
     if(ids.size!==11||fuori.some(z=>ids.has(z.id))||rs[i].g.some(z=>(z.q||0)!==(deve[z.id]||0)||(z.y||0)!==(conto[z.id]||0)))male++;
     if(fuori.length)senza++;if(id==="ITA_A"){gareA++;if(fuori.length){senzaA++;costoA.push(E.forza(Tm[i])-E.forza(R.forzaDa(fz)))}}
     fuori.forEach(z=>deve[z.id]--);
     const es=R.espulsioniDopo(fz,id,gf,gs,g).map(z=>z.id),am=R.ammonizioniDopo(fz,id,gf,gs,g).map(z=>z.id);gl+=am.length;
     const diff=rs[i].g.filter(z=>R.diffidato(z,id,pg[i]-1)).map(z=>z.id);
     am.forEach(z=>{if(!es.includes(z))conto[z]=(conto[z]||0)+1});
     const nu=R.squalifiche(rs[i],{espulsi:es,ammoniti:am,lega:id,pg:pg[i]},g);
     if(am.some(z=>!es.includes(z)&&diff.includes(z)!==!!nu[z]))male++;
     for(const k in nu){deve[k]=nu[k].q;if(nu[k].per==="rosso"){rosso++;dur[nu[k].q-1]++}else gialli++}})}
   max.push(Math.max(...Object.values(conto)));
   rs.forEach(r=>{if(R.controlla(JSON.parse(JSON.stringify(r))).length)male++;if(id==="ITA_A"){const k=r.g.filter(z=>z.q).length;residue+=k;if(k&&q0.length<40)q0.push(r)}})}
  if(id==="ITA_A"&&Math.abs(gl/gg-2.11*.85)>.05)attesiOk=false;
  console.log(`      ${id.padEnd(5)} gialli per squadra a partita ${f(gl/gg)}; squalifiche per squadra a stagione: rosso ${f(rosso/NS/n,1)}, somma di gialli ${f(gialli/NS/n,1)}; il più ammonito ${f(mean(max),1)}`)}
 const n=dur.reduce((a,b)=>a+b),d=dur.map(x=>x/n);
 console.log(`      dopo un rosso, giornate 1, 2, 3, 4: ${d.map(x=>f(100*x,1)+"%").join(", ")}; media ${f(d.reduce((a,x,i)=>a+x*(i+1),0))}`);
 console.log(`      Serie A: partite con almeno uno squalificato ${pc(senzaA/gareA)}, costo medio in quelle ${f(mean(costoA),1)} punti interni, su tutte ${f(mean(costoA)*senzaA/gareA,2)}; squalificati a fine stagione ${f(residue/120,1)} su 400`);
 esito(!male,`${gare} partite: undici sempre completo, nessuno squalificato in campo, conti dei gialli, diffide e rientri esatti`);
 esito(attesiOk,"Serie A: 1,79 ammoniti a partita tra i titolari, l'85% dei 2,11 reali");
 esito([.78,.15,.05,.02].every((x,i)=>Math.abs(d[i]-x)<.015),"dopo un rosso una giornata quasi sempre, poi sempre più rare fino a quattro");
 const sc=(id,pg)=>[...Array(20)].map((_,i)=>R.perGialli(id,i+1,pg)).map((q,i)=>q?(i+1)+(q>1?"x"+q:""):"").filter(Boolean).join(" ");
 esito(sc("ITA_A",30)==="5 10 14 17 19 20"&&sc("ENG_1",19)==="5 10x2 15x3"&&sc("ENG_1",33)==="15x3"&&sc("ENG_2",37)==="10x2 15x3"&&sc("GER_1",9)==="5 10 15 20"&&sc("BRA_A",9)==="3 6 9 12 15 18"&&sc("SMR",9)==="4 8 11 13 14 15 16 17 18 19 20","soglie dei gialli secondo la regola di ogni campionato");
 const senzaQ=r=>{const c=JSON.parse(JSON.stringify(r));c.g.forEach(z=>{delete z.q;delete z.y});return c},anno=r=>{const h=E.mulberry32(5),t=A.teams.find(z=>z.n===r.n);return R.riallinea(R.invecchia(r,h).rosa,t,h).rosa};
 esito(q0.every(r=>JSON.stringify(senzaQ(anno(r)))===JSON.stringify(anno(senzaQ(r)))&&!anno(r).g.some(z=>z.y))&&q0.some(r=>anno(r).g.some(z=>z.q)),"tra una stagione e l'altra: gialli azzerati, giornate residue conservate, rosa non alterata");
}
if(vuoi("i")){console.log("== 11. Condizione e infortuni, con cartellini: Serie A");
 const g0=(eta,fis)=>({id:"a-1",eta,r:"C",m:50,a:[1,1,1,1,1,1,fis,10]}),fermo=()=>1,reg=(eta,fis,k)=>{const r={g:[g0(eta,fis)]};for(let i=0;i<80;i++){R.riposo(r);if(k===1)R.riposo(r);if(i<79)R.fatica(r,["a-1"],fermo)}return r.g[0]};
 for(const e of [20,24,28,32,36])console.log(`      ${e} anni, prima della partita con una / due gare a settimana: `+[8,11,16].map(x=>`Fisico ${x}: `+[1,2].map(k=>{const y=reg(e,x,k);return `${R.condizione(y)} (${f(100*R.rischio(y),1)}%)`}).join(" / ")).join("; "));
 const c=(e,x,k)=>R.condizione(reg(e,x,k));
 esito(c(20,11,1)>c(32,11,1)&&c(20,11,2)>c(32,11,2)+8&&c(28,16,2)>c(28,8,2)+5,"i giovani e chi ha Fisico recuperano meglio");
 /* campionati interi: 50 settimane; con coppa = tutte giocano anche 15 turni infrasettimanali */
 const SOS=[6,10,14,18,22,26,30,34,38,41,44,47],EU=[11,14,17,20,23,26,29,31,33,34,36,37,39,40,43];let male=0,ris={};
 const giro=(nome,pieno,coppa,NS,sm)=>{const g=E.mulberry32(sm);let inf=0,sett=0,ass=0,gare=0,cc=[],stanchi=0,nogk=0,meno=0,pt=[],cam=[],gol=0,np=0,forza=[],vecchi=0,residui=0;
  for(let s=0;s<NS;s++){const rs=A.teams.map(t=>rosaDi(t,A,s%8)),fo=E.seasonForm(A.teams.map(t=>Object.assign({},t)),g,A.sigma),cal=E.schedule(20,g),ms=[],pg=Array(20).fill(0);let gi=0;
   const gioca=(m,lega)=>{const F=[m.h,m.a].map(i=>{const z=R.migliorFormazione(rs[i]);gare++;ass+=rs[i].g.filter(y=>y.i).length;if(z.t.some(y=>y.g.i||y.g.q))male++;if(z.t.length<11)meno++;if(!z.t.some(y=>y.p==="P"&&y.g.r==="P"))nogk++;z.t.forEach(y=>{const k=R.condizione(y.g);cc.push(k);if(k<70)stanchi++});const w=R.forzaDa(z);forza.push(E.forza(w)-E.forza(A.teams[i]));w.attAbs+=fo[i].fa;w.difAbs+=fo[i].fd;return [z,w]});
     const e=E.expected(F[0][1],F[1][1],A),x=E.sampleScore(e[0],e[1],g,undefined,undefined,E.edge(F[0][1],F[1][1]));if(lega){ms.push({h:m.h,a:m.a,gh:x[0],ga:x[1]});gol+=x[0]+x[1];np++}
     if(pieno)[[m.h,x[0],x[1]],[m.a,x[1],x[0]]].forEach(([i,gf,gs],k)=>{const z=F[k][0];if(lega)R.squalifiche(rs[i],{espulsi:R.espulsioniDopo(z,"ITA_A",gf,gs,g).map(y=>y.id),ammoniti:R.ammonizioniDopo(z,"ITA_A",gf,gs,g).map(y=>y.id),lega:"ITA_A",pg:++pg[i]},g);
       const nu=R.fatica(rs[i],z.t.map(y=>y.g.id),g);for(const id in nu){inf++;sett+=nu[id];const y=rs[i].g.find(q=>q.id===id);if(R.settimaneFuori(y)!==nu[id])male++}})};
   for(let w=1;w<=50;w++){rs.forEach(R.riposo);if(coppa&&EU.includes(w)){const o=[...Array(20).keys()].sort(()=>g()-.5);for(let i=0;i<20;i+=2)gioca({h:o[i],a:o[i+1]},false)}rs.forEach(R.riposo);if(!SOS.includes(w))for(const m of cal[gi++])gioca(m,true)}
   rs.forEach(r=>{if(R.controlla(JSON.parse(JSON.stringify(r))).length)male++;residui+=r.g.filter(y=>y.i).length;const a=R.invecchia(r,E.mulberry32(3)).rosa;if(a.g.some(y=>y.c!==undefined))male++});
   const st=E.standings(20,ms,"ITA");pt.push(sd(st.map(y=>y.pt)));cam.push(st[0].pt)}
  ris[nome]={dev:mean(pt),cam:mean(cam),gol:gol/np,inf:inf/NS/20,forza:mean(forza),nogk,meno,gare};
  console.log(`      ${nome}: dev. punti ${f(mean(pt),1)}, campione ${f(mean(cam),1)}, gol ${f(gol/np)}, forza rispetto alla piena ${f(mean(forza),1)}`+(pieno?`; infortuni a squadra ${f(inf/NS/20,1)}, stop medio ${f(sett/inf,1)} settimane, infortunati per partita ${f(ass/gare,1)}, Condizione media ${f(mean(cc),0)}, sotto 70 il ${f(100*stanchi/cc.length,1)}%; senza portiere di ruolo ${nogk}, in meno di 11 ${meno} su ${gare}`:""))};
 giro("senza nulla           ",false,false,400,5);giro("tutto, una a settimana",true,false,400,5);giro("tutto, con le coppe   ",true,true,150,5);
 const a=ris["senza nulla           "],b=ris["tutto, una a settimana"],d=ris["tutto, con le coppe   "];
 esito(!male,"nessun infortunato o squalificato in campo, durate esatte, rose valide, Condizione piena a inizio stagione");
 esito(!b.meno&&!d.meno&&b.nogk+d.nogk<(b.gare+d.gare)/2000,"sempre undici in campo, quasi sempre con un portiere di ruolo");
 esito(b.inf>6&&b.inf<9&&d.inf>b.inf+2,"circa 7 infortuni a squadra per stagione, di più con le coppe");
 esito(Math.abs(b.dev-a.dev)<.8&&Math.abs(b.cam-a.cam)<1.5&&Math.abs(b.gol-a.gol)<.05,"classifica e gol come senza assenze (entro 0,8 punti di dispersione, 1,5 del campione, 0,05 gol)");
}
process.exitCode=ko?1:0;
