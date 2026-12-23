// Prove delle coppe nazionali: formato, sorteggi, posto in Europa, salvataggi, partite dell'utente. Uso: node nazionali_test.js [anni=5] [storie=3]
"use strict";require("./manager.js").auto.si=true;
const L=require("./leagues.js")(),FU=require("./blasone.json").fuori,W_=require("./world.js"),C=require("./coppe.js"),N=require("./nazionali.js"),K=require("./carriera.js"),D=require("./coppe_dati.js");
const Y=+process.argv[2]||5,H=+process.argv[3]||3,cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,v,x)=>{if(!v)ko++;console.log((v?"ok  ":"NO  ")+n+(x===undefined?"":" "+x))};
const PAESE=Object.fromEntries(Object.entries(W_.PIRAMIDI).map(([p,x])=>[x.c,x.serie]));
// 1) dati: una coppa per paese, nomi unici, settimane libere dalle europee, gol della prima serie
ok("una coppa sola per ogni paese",Object.keys(N.F).sort().join()===Object.keys(PAESE).sort().join());
{const v={},d=[];for(const c in PAESE)for(const n of new Set([...PAESE[c].flatMap(id=>L[id].teams.map(t=>t.n)),...Object.keys(FU[c]||{}),...(N.MINORI[c]||[])])){if(v[n])d.push(n);v[n]=c}
 for(const c in D.est)D.est[c].forEach(x=>{if(v[x[0]])d.push(x[0])});for(const c in N.MINORI)N.MINORI[c].forEach(n=>{if((FU[c]||{})[n])d.push(n)});ok("nessun nome ripetuto tra i paesi",!d.length,d.join(", "));}
{const e=new Set([...Object.values(C.SETT).flat(),...C.FASE]),b=[];for(const c in N.F){const w=Object.values(N.F[c].t).flat();if(w.some(s=>e.has(s)||s>49)||w.some((s,i)=>i&&s<=w[i-1]))b.push(c)}ok("settimane in ordine e mai insieme alle europee",!b.length,b.join())}
{const b=Object.keys(N.F).filter(c=>{const l=L[PAESE[c][0]];return Math.abs(l.mu-N.F[c].mu)>.03||Math.abs(l.homeRatio-N.F[c].campo)>.03});ok("gol e fattore campo della prima serie",!b.length,b.join())}
// 2) storie intere
const GARE={ITA:"4 16 8 8 4 2 1",ENG:"40 20 32 16 8 4 2 1",ESP:"28 16 8 4 2 1",GER:"32 16 8 4 2 1",FRA:"32 16 8 4 2 1",NED:"* 16 8 4 2 1",POR:"* 16 8 4 2 1",BRA:"12 16 8 4 2 1",SMR:"7 4 2 1"};
const er={},no=(k,x)=>{er[k]=er[k]||x},st={},vin={};let serie2=0,posti=0,gareT=0;
for(let h=0;h<H;h++){const W=W_.nuovo(L,FU,500+h);
  for(let y=0;y<Y;y++){
    const inizio=cl(W.cn.ed);while(W_.settimana(W,L))if(h===0&&W.sett%3===y%3){const e=W_.controlla(cl(W),L);if(e)no("salvataggi validi",y+"/"+W.sett+" "+e)}
    const I=C.indice(W),A=C.accesso(W,L);
    for(const c in N.F){const ed=W.cn.ed[c],liv=n=>I[n].liv,T=Object.fromEntries(ed.turni.map(b=>[b.t,b.g])),n=ed.turni.map(b=>b.g.length);
      if(!GARE[c].split(" ").every((x,i)=>x==="*"||+x===n[i])||n.length!==GARE[c].split(" ").length)no("numero di gare",c+" "+n);
      const vive=new Map();ed.turni.forEach(b=>{const q=new Set(b.g.flatMap(m=>[m.h,m.a]));if(q.size!==2*b.g.length)no("una gara a turno per squadra",c+b.t);q.forEach(x=>{if(vive.get(x)===false)no("chi perde esce",x)});b.g.forEach(m=>{vive.set(m.v,true);vive.set(m.v===m.h?m.a:m.h,false);gareT++;
        const s=(st[c]=st[c]||{n:0,g:0,p:0,su:0,ri:0,up:0,dv:0});s.n++;s.g+=m.r1[0]+m.r1[1];const a=liv(m.h),z=liv(m.a);if(Math.min(a,z)===1&&Math.max(a,z)>1&&!m.r2){s.dv++;if(liv(m.v)>1)s.up++}if(m.s)s.su++;if(m.d)s.ri++;
        const dir=N.F[c].dir;if(dir&&(dir==="*"||dir.includes(b.t))&&m.s)no("niente supplementari dove non ci sono",c+b.t);if(m.d&&!m.s&&!(dir&&(dir==="*"||dir.includes(b.t))))no("supplementari prima dei rigori",c+b.t)})});
      const am=PAESE[c].flatMap(id=>W.leghe[id].teams.map(t=>t.n)).filter(n=>!W_.RISERVE[n]&&n!=="San Marino Academy U22");
      if(!am.every(x=>vive.has(x)))no("giocano tutte le squadre del paese",c+" "+am.filter(x=>!vive.has(x)));if([...vive.keys()].some(x=>W_.RISERVE[x]))no("niente squadre B",c);
      if(c==="ITA"){if(!T.OT.every((m,i)=>ed.e.includes(m.h)&&!ed.e.includes(m.a)))no("Italia: teste di serie in casa agli ottavi",y);if(!T.PR.every(m=>liv(m.h)===2))no("Italia: turno preliminare",y)}
      if(c==="GER"&&(!T.T1.every(m=>liv(m.h)>1&&liv(m.a)<3)||T.T2.some(m=>liv(m.a)>2&&liv(m.h)<3)))no("Germania: piccole in casa",y);
      if(c==="POR"&&T.T3.some(m=>liv(m.h)===1||ed.e.includes(m.h)||ed.e.includes(m.a)))no("Portogallo: prima serie in trasferta",y);
      if(c==="NED"&&T.T1.some(m=>ed.e.includes(m.h)||ed.e.includes(m.a)))no("Olanda: le europee entrano dopo",y);
      if(c==="ESP"&&[T.T2,T.SE,T.OT,T.QF].flat().some(m=>liv(m.h)<liv(m.a)))no("Spagna: in casa la serie inferiore",y);
      if(c==="FRA"&&[T.TR,T.SE,T.OT].flat().some(m=>liv(m.a)-liv(m.h)>1))no("Francia: due serie più in basso, in casa",y);
      const v=T.FI[0].v;(vin[c]=vin[c]||{})[v]=(vin[c][v]||0)+1;if(liv(v)>1)serie2++;
      if(c!=="BRA"){posti++;const d=["CL","EL","C","P","E","K"].filter(k=>A[k].some(x=>x.n===v));if(d.length!==1||A.naz[v]!==c)no("la vincitrice va in Europa",c+" "+v);
        if(["ENG","ITA","ESP","GER","FRA"].includes(c)&&!["CL","EL","P","C"].includes(d[0]))no("nelle prime cinque federazioni almeno in Europa League",c+" "+v+" "+d);
        const q=Object.values(A.naz).filter(x=>x===c).length,extra=new Set([...Object.values(W.eu.vinc)]).size;if(q<C.quantiPosti(W,c)||q>C.quantiPosti(W,c)+3)no("numero di posti europei",c+" "+q)}}
    W_.prossima(W,L);
    const e=W.cn.ed;if(!e.ESP.e.includes(W.cn.albo[W.cn.albo.length-1].c.ESP[0])||e.ITA.e[0]!==W.cn.albo[W.cn.albo.length-1].c.ITA[0]||e.SMR.e[0]!==W.cn.albo[W.cn.albo.length-1].c.SMR[0])no("la detentrice entra più avanti l'anno dopo",y);
    if(e.NED.e.some(n=>W.eu.ed.naz[n]!=="NED")||e.POR.e.some(n=>W.eu.ed.naz[n]!=="POR"))no("Olanda e Portogallo: entrano dopo quelle in Europa",y)}}
for(const k of ["salvataggi validi","numero di gare","una gara a turno per squadra","chi perde esce","giocano tutte le squadre del paese","niente squadre B","niente supplementari dove non ci sono","supplementari prima dei rigori","Italia: teste di serie in casa agli ottavi","Italia: turno preliminare","Germania: piccole in casa","Portogallo: prima serie in trasferta","Olanda: le europee entrano dopo","Spagna: in casa la serie inferiore","Francia: due serie più in basso, in casa","la vincitrice va in Europa","nelle prime cinque federazioni almeno in Europa League","numero di posti europei","la detentrice entra più avanti l'anno dopo","Olanda e Portogallo: entrano dopo quelle in Europa"])ok(k,!(k in er),er[k]||"");
console.log("     "+gareT+" gare; vincitrici fuori dalla prima serie",serie2,"su",H*Y*9);
for(const c in st){const s=st[c];console.log("     "+c+": gol "+(s.g/s.n).toFixed(2)+", la squadra di prima serie esce contro una inferiore "+Math.round(100*s.up/s.dv)+"% ("+s.dv+" gare), supplementari "+Math.round(100*s.su/s.n)+"%, rigori "+Math.round(100*s.ri/s.n)+"% | "+Object.entries(vin[c]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x.join(" ")).join(", "))}
// 3) una vincitrice di seconda serie prende il posto in Europa League
{const W=W_.nuovo(L,FU,9);while(W.sett<45)W_.settimana(W,L);const f=W.cn.ed.ITA.turni[W.cn.ed.ITA.turni.length-1].g[0];f.h="Palermo";W.leghe.ITA_B.teams.find(t=>t.n==="Palermo").attAbs=200;W_.settimana(W,L);while(W_.settimana(W,L));const A=C.accesso(W,L);
 ok("coppa vinta da una squadra di Serie B: Europa League, e in campionato resta un posto in meno",A.EL.concat(A.E).some(x=>x.n==="Palermo")&&Object.values(A.naz).filter(x=>x==="ITA").length>=C.quantiPosti(W,"ITA"),Object.keys(A.naz).filter(n=>A.naz[n]==="ITA").join(", "))}
// 4) salvataggi di prima: entrano le coppe non ancora cominciate, le altre l'anno dopo
for(const s of [0,20,33]){const W=W_.nuovo(L,FU,11);K.scegli(W,L,"Lecce");while(W.sett<s)K.settimana(W,L);const v=cl(W);delete v.cn;const w=K.aggiorna(v,L,FU),e=K.controlla(cl(w),L),n=Object.keys(w.cn.ed).join();while(!w.fine)K.settimana(w,L);if(K.deveScegliere(w))w.mio.fine.scelta=w.mio.fine.off[0];K.prossima(w,L);const e2=K.controlla(cl(w),L);
 ok("salvataggio senza coppe nazionali alla settimana "+s,!e&&!e2&&Object.keys(w.cn.ed).length===9,(e||e2||"")+"subito: "+(n||"nessuna"))}
// 5) l'utente gioca la coppa: ripresa a metà identica, rigori subito dove è così, esito registrato
{let gare=0,dir=0,err="",vis={};for(const [sq,seme] of [["Lecce",3],["Palermo",4],["Lorient",5],["Bromley",6],["Vitória",7],["Lecce",8]]){const W=W_.nuovo(L,FU,seme);if(!K.scegli(W,L,sq)){err="squadra "+sq;continue}
  while(!W.fine){const P=K.prossimaPartita(W);if(!P||!P.eu||!N.F[P.eu.c]){K.settimana(W,L);continue}
    K.inizia(W,L);const v=W.live;gare++;vis[P.eu.c]=1;
    if(P.eu.dir){v.st.gh=1;v.st.ga=P.eu.and?P.eu.and[0]-P.eu.and[1]+1:1;if(v.st.ga<0){v.st.gh-=v.st.ga;v.st.ga=0}v.st.t=1;v.st.fine=true;v.ev=[];v.stat={tr:[],ti:[],gi:[],mo:[]};if(K.manca(W)!=="rig")err="mancano i rigori";K.passo(W,"e",true);if(!v.rig||v.sup||!K.finita(W))err="rigori";dir++}
    else{K.passo(W,"o",true);const x=cl(W),e=K.controlla(x,L);if(e)err=sq+" "+e;K.finoAllaFine(W);K.finoAllaFine(x);if(JSON.stringify(x.live)!==JSON.stringify(W.live))err="ripresa diversa"}
    const pas=K.passa(W),e1=P.eu.dir?null:K.controlla(cl(W),L);if(e1)err=e1;K.chiudi(W,L);const m=C.trovaB(W,P.eu.c,P.eu.t,"").g[P.eu.k];if(P.eu.leg!==1&&m.v!==(pas==="h"?P.eu.h:P.eu.a))err="passa la squadra sbagliata";const e=K.controlla(cl(W),L);if(e)err=e}
  if(!W.mio.storia[0].cn&&sq!=="Bromley")err="cammino mancante "+sq}
 ok("partite di coppa dell'utente: "+gare+" ("+dir+" ai rigori diretti) in "+Object.keys(vis).join(),!err&&gare>8&&dir>1,err)}
console.log(ko?ko+" KO":"tutto ok");process.exit(ko?1:0);
