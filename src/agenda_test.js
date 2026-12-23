// Prove dell'agenda: ogni partita dell'utente compare una volta, nella settimana giusta e col risultato vero; le settimane avanzano una alla volta
"use strict";require("./manager.js").auto.si=true;
const L=require("./leagues.js")(),F=require("./blasone.json").fuori,W_=require("./world.js"),C=require("./carriera.js"),A=require("./agenda.js"),Coppe=require("./coppe.js");
let ko=0;const ok=(n,c,x="")=>{console.log((c?"ok  ":"KO  ")+n+" "+x);if(!c)ko++};
const err={},no=(k,x)=>{err[k]=err[k]||x},tipi={};let sett=0,eu=0,vuote=0,doppie=0,note=0;
const anni=+process.argv[2]||2;
["Inter","Lecce","Real Madrid","Borussia Dortmund","Flamengo","Leyton Orient","Murata","Lille"].forEach((n,k)=>{
  const w=W_.nuovo(L,F,500+k);if(!C.scegli(w,L,n)){no("squadra "+n,1);return}
  for(let y=0;y<anni;y++){
    while(!w.fine){
      const ora=w.sett+1,P=C.prossimaPartita(w),l=A.partite(w,w.mio.n),x=l.find(p=>!p.fatta),s=A.settimana(w,w.mio.n,ora);sett++;
      if(!P!==!x||P&&(P.sett!==x.sett||!!P.eu!==!!x.eu||P.casa!==x.casa))no("la prossima partita non coincide",[n,ora,JSON.stringify(P),JSON.stringify(x)]);
      if(l.some(p=>p.fatta&&p.sett>ora||!p.fatta&&p.sett<ora))no("partita nella settimana sbagliata",[n,ora]);
      if(l.some(p=>p.h!==w.mio.n&&p.a!==w.mio.n||p.casa!==(p.h===w.mio.n)))no("partita di altri",[n,ora]);
      if(new Set(l.map(p=>p.sett+(p.eu?"e":"l"))).size!==l.length)no("due partite nello stesso turno",[n,ora]);
      if(!s.eu&&!s.lega)vuote++;if(s.eu&&s.lega)doppie++;
      A.notizie(w,L,w.mio.n,w.mio.ob).forEach(z=>{note++;tipi[z.k]=(tipi[z.k]||0)+1;if(/undefined|NaN|null/.test(z.t))no("notizia rotta",z.t)});
      if(P&&P.sett===ora){const prima=l.filter(p=>p.fatta).length;C.inizia(w,L);C.finoAllaFine(w);const v=w.live,g=[v.st.gh,v.st.ga];if(v.eu)eu++;C.chiudi(w,L);
        const d=A.partite(w,w.mio.n).filter(p=>p.fatta),u=d[d.length-1];
        if(d.length!==prima+1||u.gh!==g[0]||u.ga!==g[1]||u.sett!==ora)no("risultato non riportato",[n,ora]);
        if(v.eu&&v.eu.t!=="FC"&&v.eu.leg!==1&&u.passa===undefined)no("passaggio del turno mancante",[n,ora]);
      }else{C.settimana(w,L);if(w.sett!==ora)no("la settimana vuota non avanza di una",[n,ora])}}
    const x=A.posto(w,L,w.mio.n),b=A.bilancio(w,w.mio.n);
    if(b.casa.pt+b.fuori.pt!==x.r.pt||b.casa.g!==b.fuori.g||b.casa.gf+b.fuori.gf!==x.r.gf)no("bilancio diverso dalla classifica",[n,y]);
    if(w.mio.fine.off.length)w.mio.fine.scelta=w.mio.fine.off[0];C.prossima(w,L)}});
ok("partite, settimane, risultati e bilanci coerenti",!Object.keys(err).length,JSON.stringify(err).slice(0,600));
ok("notizie presenti",note>sett/2&&tipi.su&&tipi.giu&&tipi.ob,JSON.stringify(tipi));
console.log("  "+sett+" passi, "+eu+" gare europee, "+vuote+" settimane vuote, "+doppie+" con due partite");
process.exit(ko?1:0);
