// Salvataggi veri fatti PRIMA di aggiungere un paese: si aprono, ricevono il paese, tengono le coppe in corso e vanno avanti.
// 1) prima di toccare il codice:  node salvataggi_vecchi.js scrivi cartella
// 2) dopo aver aggiunto il paese: node salvataggi_vecchi.js prova cartella
"use strict";
const S="../../src/",W=require(S+"world.js"),C=require(S+"carriera.js"),Q=require(S+"coppe.js"),L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori,fs=require("fs"),[,,che,dir]=process.argv,cl=x=>JSON.parse(JSON.stringify(x)),lega=l=>JSON.stringify(l,(k,x)=>k==="oa"||k==="od"?undefined:x); /* oa, od: forza del giorno, si ricalcola */let ko=0;
if(che==="scrivi"){fs.mkdirSync(dir,{recursive:true});
  for(const [a,s,sq,live] of [[0,12,"Lecce",1],[0,30,"Bahia",1],[0,0,"Inter"],[0,3,""],[0,8,"Real Madrid"],[0,25,"Inter"],[0,42,""],[0,50,""],[1,50,""],[2,0,""],[2,2,""],[2,5,"Lens"],[2,8,""],[3,22,"Inter"],[3,37,""],[2,50,""]]){const w=W.nuovo(L,F,40+a+s);
    for(let y=0;y<a;y++){while(W.settimana(w,L));W.prossima(w,L)}while(w.sett<s)W.settimana(w,L);if(sq)C.scegli(w,L,sq);if(live){while(!C.prossimaPartita(w))C.settimana(w,L);C.inizia(w,L);C.passo(w,"e",true);C.passo(w,"e",true)}if(C.controlla(cl(w),L))throw s;fs.writeFileSync(`${dir}/salv_${a}_${s}.json`,JSON.stringify(w))}}
else{for(const f of fs.readdirSync(dir).filter(x=>/^salv_.*json$/.test(x))){const v=JSON.parse(fs.readFileSync(dir+"/"+f)),w=cl(v),prima=!!C.controlla(cl(w),L);C.aggiorna(w,L,F);
    const nuove=Object.keys(L).filter(k=>!v.leghe[k]),err=[],e=C.controlla(cl(w),L);if(e)err.push(e);
    if(Object.keys(v.leghe).some(k=>lega(v.leghe[k])!==lega(w.leghe[k])))err.push("leghe vecchie cambiate");
    const z=x=>x.eu&&x.eu.ed?JSON.stringify([x.eu.ed,x.eu.albo,x.eu.vinc,x.eu.club]):"";if(z(v)!==z(w))err.push("coppe in corso cambiate");
    if(nuove.some(k=>w.leghe[k].played!==w.leghe[k].sett.filter(s=>s<=w.sett).length))err.push("giornate non recuperate");
    if(v.fine&&nuove.some(k=>!w.fine.leghe[k]))err.push("fine stagione senza le leghe nuove");
    const tutte=Object.values(w.leghe).flatMap(l=>l.teams.map(t=>t.n)).concat(Object.values(w.fuori).flat().map(t=>t.n),Object.values(w.eu.est).flat().map(t=>t.n));if(new Set(tutte).size!==tutte.length)err.push("squadre doppie");
    if(w.rose&&nuove.some(k=>w.leghe[k].teams.some(t=>!w.rose[t.n])))err.push("squadre senza rosa");if(v.rose&&Object.keys(v.rose).some(n=>v.rose[n].g.some(g=>!w.rose[n].g.some(x=>x.id===g.id&&x.n===g.n&&x.eta===g.eta))))err.push("giocatori persi");
    if(w.eu.ed)for(const n in w.eu.ed.naz)if(!Q.indice(w)[n])err.push("manca "+n);
    for(let y=0;y<2;y++){if(w.live){while(!C.passo(w,"e"));C.chiudi(w,L)}while(!w.fine)C.settimana(w,L);if(w.mio&&C.deveScegliere(w))w.mio.fine.scelta=w.mio.fine.off[0];if(!C.prossima(w,L))W.prossima(w,L);const c=C.controlla(cl(w),L);if(c)err.push("dopo "+(y+1)+" stagioni: "+c)}
    if(err.length||!prima)ko++;console.log((err.length?"KO  ":"ok  ")+f,"leghe nuove",nuove.length,prima?"":"(il salvataggio non era vecchio)",err.join("; "),(v.mio?v.mio.n:""))}process.exit(ko?1:0)}
