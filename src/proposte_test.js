// Prove dei cambi proposti quando si cambia atteggiamento. Uso: node proposte_test.js
"use strict";require("./manager.js").auto.si=true;
const S="./", World=require(S+"world.js"),C=require(S+"carriera.js"),L=require(S+"leagues.js")(),F=require(S+"blasone.json").fuori;
const cl=x=>JSON.parse(JSON.stringify(x));let ko=0;const ok=(n,c)=>{console.log((c?"ok  ":"KO  ")+n);if(!c)ko++};
// proposte: solo moduli veri, anche tornando all'equilibrio; con l'assetto di partenza un cambio uomo per uomo
{const M=require(S+"rosa.js").MODULI,K=require(S+"campo.js");let er="",senza=0,fermi=0,rientri=0,torna=0,pari=0,modu=0,vie={};const nm=Object.keys(M),punte=x=>M[x]?M[x].A:+x.split("-")[2];
 for(const seme of [57,58]){const w=World.nuovo(L,F,seme);C.scegli(w,L,"Torino"); // due storie: in una sola i casi rari sono troppo pochi
 for(let i=0;i<36&&C.prossimaPartita(w);i++){const e0=C.schiera(w,nm[i%nm.length]);if(e0)er=e0;C.inizia(w,L);const v=w.live,c=v.casa?"h":"a",S0=v.campo[c],k=()=>{const n=["D","C","A"].map(p=>S0.t.filter(x=>x[1]===p).length),m=M[S0.m];return n.join()===[m.D,m.C,m.A].join()?S0.m:n.join("-")}; // nome del modulo: le varianti hanno gli stessi reparti del modulo classico
  const via=[["o","e"],["d","e"],["e","o","e"],["o","d","e"]][i%4];let n=0;const base=k();
  while(!C.finita(w)){const at=via[Math.min(n++,via.length-1)],pr=C.proposta(w,at),undici=S0.t.length===11,prima=k();
   if(v.st.t>0&&at!==v.att&&S0.r>0&&at==="e"&&prima!==base&&undici&&!pr)senza++; // con il modulo di partenza lo staff può non avere niente da consigliare
   if(pr&&at!==v.att){if(undici&&!M[prima])er="assetto fuori dai moduli "+prima;C.sostituisci(w,at);const dopo=k();
    if(undici&&!M[dopo])er="modulo inesistente "+dopo;if(pr.modulo?pr.modulo.da!==prima||pr.modulo.a!==dopo:prima!==dopo)er="modulo diverso dalla proposta "+prima+" "+dopo;
    if(pr.modulo){modu++;vie[prima+">"+dopo]=1}else pari++;if(at==="e"){torna++;if(undici&&prima!==base&&!pr.modulo)fermi++;if(undici&&dopo===base&&prima!==base)rientri++;if(punte(dopo)>Math.max(punte(prima),M[S0.m].A))er="attaccanti in più del modulo"}}
   C.passo(w,at)}
  const q=C.controlla(cl(w),L);if(q)er=q;C.chiudi(w,L)}}
 ok("proposte solo tra moduli veri: "+torna+" tornando all'equilibrio, "+modu+" con cambio di modulo ("+Object.keys(vie).join(" ")+"), "+pari+" uomo per uomo, "+rientri+" ritorni al modulo di partenza e "+fermi+" mancati, "+senza+" senza nessuno all'altezza "+er,!er&&senza<torna/5&&rientri>5&&fermi<=rientri/4&&torna>10&&modu>10&&pari>1)}
process.exit(ko?1:0);
