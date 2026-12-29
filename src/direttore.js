/* Modalità Allenatore: quello che fa il club al posto dell'utente. Direttore sportivo, biglietti, osservatori, lavori obbligatori. Disegno in docs/ALLENATORE.md. Nessun accesso alla pagina.
   Un motore solo: qui si chiamano le stesse funzioni che in Manager chiama l'utente (affari.js, finanze.js). Il club compra alla cifra richiesta e vende alla prima offerta: per questo rende meno di chi tratta a mano.
   Stato: W.mio.man.gest = "all" (Allenatore) oppure assente (Manager); W.mio.ds = {n: club, q: finestra, max: acquisti possibili, f: acquisti fatti, x: 1 se l'allenatore ha chiuso il mercato, no: [titolari che non si vendono in questa finestra],
   nomi: {ruolo: [{id, t: tipo}]}, via: [ruoli già sistemati o scartati], u: riserve vendute, fv: venduti tra chi non rientra nei piani} */
var Direttore=(function(World,Mercato,Finanze,Affari,Agenda){
"use strict";
/* per finestra (dell'utente, 29 dicembre 2026: in media 5 movimenti, ma 7-9 quando servono o si vuole rifare la rosa, come dopo una promozione o una retrocessione): fino a 9 acquisti e 9 fuori dai piani. CESSIONI = riserve che il club vende di sua iniziativa. Il freno vero è il budget */
var ACQUISTI=9,CESSIONI=3,FERMI=5,FUORI_MAX=9,ROSA_MIN=23,RUOLI=["P","D","C","A"],TIPI={pronto:"Pronto",giovane:"Giovane",economico:"Economico"};
function si(W){return !!(W.mio&&W.mio.man&&W.mio.man.gest==="all")}
function stato(W){
  var M=W.mio,q=Affari.quale(W),S=M.ds;if(!S||S.n!==M.n||S.q!==q)S=M.ds={n:M.n,q:q,max:ACQUISTI,f:0,x:0,no:[],nomi:{},via:[],u:0};return S;
}
/* si può cambiare gestione solo a stagione finita o prima che cominci */
function cambiabile(W){return !!(W.mio&&W.mio.man&&!W.live&&(W.fine||W.sett===0))}
function imposta(W,LEGHE,all){
  if(!cambiabile(W)||all===si(W))return false;var A=W.mio.man;if(all)A.gest="all";else{delete A.gest;if(W.mio.mer)delete W.mio.mer.fuo}delete W.mio.ds;
  if(W.mio.fin)W.mio.fin.sr=0; /* i conti in rosso dell'altra gestione non pesano */
  if(W.mio.fine)delete W.mio.fine.ob;else settimana(W,LEGHE);return true;
}

/* ---- soldi ---- */
/* quanto il club mette sul mercato: il margine meno una riserva, ma almeno QUOTA della spesa che in Manager la società autorizza anche con i conti in rosso (cessioni comprese). Senza questo minimo un club in perdita non comprava mai e la rosa si svuotava (segnalato dall'utente, 29 dicembre 2026).
   MINIMA = euro a stagione che bastano per un giocatore dei più economici, per i club piccolissimi */
var QUOTA=.75,MINIMA=4000;
function budget(W,LEGHE){var m=W.mio.fin.mov;return Math.max(0,Finanze.margine(W,LEGHE)-.06*Finanze.stipendi(W,LEGHE),QUOTA*Finanze.autorizzato(W),MINIMA+(m.ces||0)+(m.acq||0))}
/* stipendio annuo in più che i conti reggono: l'avanzo di un anno, il migliore tra quello normale (senza coppe) e quello vero dell'anno prima, più una parte della riserva */
var FUORI=["ces","acq","lav","cap","pst","rat"];
function avanzo(m){var s=0;for(var k in m)if(FUORI.indexOf(k)<0)s+=m[k];return s}
function reggibile(W,LEGHE){var P=W.mio.fin.prec,a=avanzo(Finanze.annoTipo(W,LEGHE));if(P)a=Math.max(a,avanzo(P));return Math.max(.05*Finanze.stipendi(W,LEGHE),a)+.25*budget(W,LEGHE)}
function prezzi(W,LEGHE,L){var F=W.mio.fin,A=Finanze.fasce(F,1);Finanze.ORF.forEach(function(b){if(A.p[b])Finanze.prezzo(W,b,Finanze.giusto(F,L,b,A),1)})}
/* osservatori: il livello più alto che costa al massimo l'1,5% dei ricavi. Si sceglie a inizio stagione */
function osservatori(W,LEGHE){
  var a=Finanze.annoTipo(W,LEGHE),r=a.tv+a.spo+a.big+a.neg,l=Finanze.OSS.length-1,o;while(l>0&&Finanze.OSS[l]>.015*r)l--;
  o=Affari.stato(W).os;if(!o||o.d!==l)Affari.osserva(W,l);
}
/* lavori per restare in regola con campionato e coppe, e nessun altro. Le gare di coppa delle prossime tre settimane non contano: nessun lavoro finirebbe in tempo. Se la cassa non basta li paga la proprietà: chi allena non deve finire in affitto per scelte non sue */
function lavori(W,LEGHE,L){
  var F=W.mio.fin,g=Finanze.grado(L);Agenda.partite(W,W.mio.n).forEach(function(x){if(x.casa&&!x.fatta&&!x.neutro&&(!x.eu||x.sett>W.sett+3))g=Math.max(g,Finanze.gradoGara(L,x))});
  function fai(k,v){var x=Finanze.lavori(W,k).filter(function(y){return y.v===v})[0];if(!x||x.no&&x.no!=="Cassa insufficiente")return false;if(F.cassa<x.c)Finanze.muovi(F,"cap",x.c-F.cassa);return Finanze.costruisci(W,k,v,1)}
  Finanze.manca(F,g).forEach(function(m){
    if(m.k==="cop")return fai("t",F.l.t.s?"c":"s");
    if(m.k!=="posti")return fai("x",m.k);
    var n=Finanze.posti(F);F.lav.forEach(function(y){if(y.v==="p")n+=y.q});
    ["c","d","t"].forEach(function(k){if(n<m.v){var p=F.lav.length;if(fai(k,"p")&&F.lav.length>p)n+=F.lav[p].q}})});
}

/* ---- ruoli e nomi ---- */
/* quanto serve un rinforzo in ogni ruolo, dal più urgente */
function ruoli(W){
  var c=Affari.club(W);if(!c)return[];
  return RUOLI.map(function(r){var p=c.perno(r),v=c.R.g.filter(function(g){return g.r===r&&c.tit(g)}),x=(c.b-p[0])/c.amp+.35*(c.b-c.amp-p[1])/c.amp;
    v.forEach(function(g){if((r==="P"?g.eta-3:g.eta)>=32)x+=.5/v.length+.15;if(Affari.chiede(W,g.id)||fuori(W,g.id))x+=.4});return {r:r,x:x}}).sort(function(a,b){return b.x-a.x}).map(function(y){return y.r});
}
/* tre nomi diversi per un ruolo, già alla portata del club, stipendio compreso. Il club non conosce tutti: ogni finestra vede un giocatore su due. Restano gli stessi per tutta la finestra */
function nomi(W,LEGHE,r){
  var S=stato(W),c=Affari.club(W),l,o=[],presi={};if(Affari.finestra(W)<0||!c)return[];
  function vivo(y){var x=Affari.di(W,y.id);return x&&!x.mio&&(!x.perche||x.perche==="Cassa insufficiente")?{id:y.id,t:y.t,x:x}:null}
  if(!S.nomi[r]||!S.nomi[r].length){ /* una ricerca a vuoto si rifà: intanto possono essere entrati soldi */
    var B=budget(W,LEGHE)*(S.max-S.f>1?.8:1),rg=reggibile(W,LEGHE),pg=Finanze.stipendi(W,LEGHE,1),p=c.perno(r);
    l=!B?[]:Affari.cerca(W,{r:r,p:B,si:true},"v").filter(function(x){return x.g.r===r&&!x.g.z&&x.v>p[1]&&World.gen(W,"visto",S.q,x.id)()<.5});
    function regge(x){var i=Affari.ingaggio(W,LEGHE,x.g,null,pg);return i<=rg&&x.e+i*(1-W.sett/World.SETT)<=B}
    function primo(t,f){for(var i=0;i<l.length;i++)if(!presi[l[i].id]&&f(l[i])&&regge(l[i])){presi[l[i].id]=1;o.push({id:l[i].id,t:t});return}}
    var vec=r==="P"?3:0;
    primo("pronto",function(x){return x.g.eta>=23&&x.g.eta<=30+vec});
    primo("giovane",function(x){return x.g.eta<=22});
    primo("economico",function(x){return x.e<=.35*B&&x.g.eta>=23&&x.g.eta<=33+vec});
    S.nomi[r]=o;
  }
  return S.nomi[r].map(vivo).filter(Boolean);
}
/* serve davvero? Migliora un titolare, oppure è un ricambio molto migliore di quello di oggi e costa poco */
function utile(W,LEGHE,x){var c=Affari.club(W),p=c.perno(x.g.r),v=Affari.occhio(W,x.g).v;return v>=p[0]+1||v>=p[1]+.5*c.amp&&x.e<=.5*budget(W,LEGHE)}
/* quanto x migliora il titolare più debole del ruolo, come lo vede il club */
function guadagno(W,x){var c=Affari.club(W);return Affari.occhio(W,x.g).v-c.perno(x.g.r)[0]}
function aperto(W){var S=stato(W);return Affari.finestra(W)>=0&&!S.x&&S.f<S.max&&W.rose[W.mio.n].g.length<Affari.MAX}
function compra(W,LEGHE,r,id){
  var S=stato(W),x=aperto(W)&&nomi(W,LEGHE,r).filter(function(y){return y.id===id})[0],F=W.mio.fin;if(!x)return false;if(F.cassa<x.x.e)Finanze.muovi(F,"cap",x.x.e-F.cassa); /* i soldi ci sono nel budget ma non ancora in cassa: li anticipa la proprietà */
  if(Affari.offri(W,id,x.x.e).r!=="si")return false;
  S.f++;S.nomi={};S.ric=(S.ric||[]).filter(function(y){return y!==r});return true; /* nello stesso ruolo se ne può prendere un altro */ /* il budget è cambiato: gli altri nomi si rifanno */
}
/* nessuno dei tre: per questo ruolo si aspetta la prossima finestra */
function scarta(W,r){var S=stato(W);if(S.via.indexOf(r)<0)S.via.push(r)}
/* fai tu: il miglior rinforzo tra i tre, se lo è davvero. Restituisce il nome o "" */
function scegliTu(W,LEGHE,r){
  var l=nomi(W,LEGHE,r).filter(function(y){return utile(W,LEGHE,y.x)}).sort(function(a,b){return guadagno(W,b.x)-guadagno(W,a.x)})[0];
  if(l&&compra(W,LEGHE,r,l.id))return l.x.g.n;scarta(W,r);return"";
}
/* l'allenatore indica un ruolo e basta: se non sceglie un nome, all'ultima settimana lo cerca il direttore */
function indica(W,r,si_){var S=stato(W);S.ric=(S.ric||[]).filter(function(x){return x!==r});if(si_)S.ric.push(r)}
function liberi(W){var S=stato(W);return ruoli(W).filter(function(r){return S.via.indexOf(r)<0})}
function chiudi(W){stato(W).x=1}

/* ---- cessioni ---- */
/* chi non rientra nei piani (chiesto dall'utente, 25 dicembre 2026): si segna quando si vuole, anche a mercato chiuso, e il club lo vende appena può, senza chiedere. Al massimo FUORI_MAX per finestra, contando i venduti. Intanto il suo morale resta basso (Affari.umori) */
function fuori(W,id){return Affari.fuori(W).indexOf(id)>=0}
function postiFuori(W){return Math.max(0,FUORI_MAX-Affari.fuori(W).length-(Affari.finestra(W)>=0&&stato(W).fv||0))} /* a finestra chiusa si segna già per la prossima */
function segnaFuori(W,id){
  if(!si(W)||W.live)return false;var A=Affari.stato(W),via=fuori(W,id),g=W.rose[W.mio.n].g.filter(function(x){return x.id===id})[0];if(!via&&(!g||g.z||!postiFuori(W)))return false;
  if(via)A.ven=A.ven.filter(function(x){return x!==id});else A.fer=A.fer.filter(function(x){return x!==id});
  A.fuo=via?A.fuo.filter(function(x){return x!==id}):Affari.fuori(W).concat(id);return true;
}
/* il reparto è già al minimo: prima di vendere serve un altro giocatore */
function minimo(W,g){var R=W.rose[W.mio.n].g;return R.length<=Affari.MIN||R.filter(function(x){return x.r===g.r}).length<=Affari.MINR[g.r]}
/* un'offerta da almeno 0,85 volte il valore si accetta subito; nella seconda metà della finestra va bene qualsiasi cifra. Con il reparto al minimo si aspetta metà finestra, per trovare un sostituto; poi si vende lo stesso e sale un ragazzo (Affari.via). Un titolare venduto dà diritto a un acquisto in più, come in rispondi */
function vendiFuori(W){
  var S=stato(W),A=Affari.stato(W),c=Affari.club(W),l=c.R.g.filter(function(g){return fuori(W,g.id)&&!g.z&&!Affari.resta(W,g)}),O;if(!l.length)return;
  l.forEach(function(g){if(A.ven.indexOf(g.id)<0)A.ven.push(g.id)});O=Affari.offerte(W);
  l.forEach(function(g){var o=O[g.id],t=conta(c,g);if(!o||minimo(W,g)&&Affari.passo(W)<4||o[0].e<.85*Mercato.valore(g)&&Affari.passo(W)<4||!Affari.vendi(W,g.id,o[0].a))return;S.fv=(S.fv||0)+1;S.nomi={};if(t){S.max++;S.x=0;S.via=S.via.filter(function(r){return r!==g.r})}});
}
function fermo(W,id){return Affari.stato(W).fer.indexOf(id)>=0}
/* titolari e riserve di pari livello: il club non li vende senza chiedere */
function conta(c,g){return c.tit(g)||g.v>=c.perno(g.r)[0]-.4*c.amp}
/* offerte per i titolari che aspettano un sì o un no: [{g, o: offerta migliore, vuole}] */
function domande(W){
  if(!si(W)||W.live||Affari.finestra(W)<0)return[];var S=stato(W),c=Affari.club(W),O=Affari.offerte(W);
  return c.R.g.filter(function(g){var o=O[g.id];return o&&conta(c,g)&&!fuori(W,g.id)&&!fermo(W,g.id)&&S.no.indexOf(g.id)<0&&!Affari.resta(W,g)&&(Affari.chiede(W,g.id)||o[0].e>=.95*Mercato.valore(g))}).map(function(g){return {g:g,o:O[g.id][0],vuole:Affari.chiede(W,g.id)}});
}
/* chi parte può essere sostituito: un acquisto in più */
function rispondi(W,id,vende){
  var S=stato(W),d=domande(W).filter(function(y){return y.g.id===id})[0];if(!d)return false;if(!vende){S.no.push(id);return true}
  if(!Affari.vendi(W,id,d.o.a))return false;S.max++;S.x=0;S.nomi={};S.via=S.via.filter(function(r){return r!==d.g.r});return true;
}
/* riserve: si vendono quelle in età tranne la prima di ogni ruolo, o tutte se i conti sono in rosso, e chi vuole andarsene. Mai i ragazzi fino a 21 anni, i punti fermi e l'ultimo di un reparto */
function riserve(W,LEGHE){
  var S=stato(W),A=Affari.stato(W),c=Affari.club(W),rosso=Finanze.margine(W,LEGHE)<0,n={},O;c.R.g.forEach(function(g){n[g.r]=(n[g.r]||0)+1});
  var l=c.R.g.filter(function(g){return !conta(c,g)&&!fuori(W,g.id)&&!g.z&&!fermo(W,g.id)&&!Affari.resta(W,g)&&(Affari.chiede(W,g.id)||g.eta>21&&(c.tit(c.R.g.filter(function(x){return x.r===g.r&&c.ger[x.id]===c.ger[g.id]-1})[0]||g)?rosso:g.eta>=(g.r==="P"?31:28)))}).sort(function(a,b){return b.eta-a.eta});
  A.ven=l.map(function(g){return g.id});if(!l.length)return;O=Affari.offerte(W);
  l.forEach(function(g){var o=O[g.id],R=W.rose[W.mio.n].g;if(!o||S.u>=CESSIONI||R.length<=ROSA_MIN||n[g.r]<=Affari.MINR[g.r]+1||o[0].e<.85*Mercato.valore(g)&&!Affari.chiede(W,g.id)&&!rosso)return;if(Affari.vendi(W,g.id,o[0].a)){S.u++;n[g.r]--}});
}

/* il club ha appena cambiato serie: è il momento di rifare la rosa */
function cambiata(W){var s=W.mio.storia[W.mio.storia.length-1],q=Agenda.trova(W,W.mio.n);return !!(s&&q&&s.n===W.mio.n&&s.anno===W.anno-1&&s.id!==q.id)}
/* quanti acquisti fa il direttore se l'allenatore non dice nulla: 2, di più con la rosa corta o dopo un cambio di serie */
function daSolo(W){return Math.min(6,Math.max(2,24-W.rose[W.mio.n].g.length)+(cambiata(W)?2:0))}

/* ---- ogni settimana, e appena si arriva in un club ---- */
function settimana(W,LEGHE){
  if(!si(W)||W.fine||W.live||W.mio.eso||!W.rose)return;Finanze.assicura(W,LEGHE);var q=Agenda.trova(W,W.mio.n),L=q&&LEGHE[q.id];if(!L)return;
  prezzi(W,LEGHE,L);if(W.sett===0)osservatori(W,LEGHE);lavori(W,LEGHE,L);
  var i=Affari.finestra(W);if(i<0){Affari.stato(W).ven=[];return}
  /* le due metà della settimana: l'allenatore vede le offerte della seconda. Alla prima settimana non si vende: deve poter scegliere i punti fermi */
  var prima=Affari.passo(W)<2;function giro(){if(!prima)riserve(W,LEGHE);vendiFuori(W)}giro();if(Affari.avanza(W))giro();
  /* all'ultima settimana il direttore cerca nei ruoli indicati e non ancora coperti; se l'allenatore non ha risposto affatto, sceglie lui i ruoli, uno alla volta dal più urgente */
  var S=stato(W),ric=(S.ric||[]).filter(function(r){return S.via.indexOf(r)<0});if(Affari.passo(W)<6||S.x)return;if(ric.length||risposto(W))return ric.forEach(function(r){if(aperto(W))scegliTu(W,LEGHE,r)});
  for(var k=daSolo(W),r;k>0&&aperto(W)&&(r=liberi(W)[0]);)if(scegliTu(W,LEGHE,r))k--;
}
/* l'allenatore ha già detto qualcosa sul mercato in entrata: non lo si ferma più ogni settimana */
function risposto(W){var S=stato(W);return S.f>0||S.via.length>0||(S.ric||[]).length>0}
/* c'è qualcosa che aspetta l'allenatore? */
function aspetta(W){return si(W)&&!W.live&&!W.fine&&!W.mio.eso&&(aperto(W)&&!risposto(W)||domande(W).length>0)}
function controlla(W){
  var M=W.mio,A=M&&M.man,S=M&&M.ds;function ids(l){return Array.isArray(l)&&l.length<=60&&l.every(function(x){return typeof x==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(x)})}function int(x){return typeof x==="number"&&x>=0&&x<1e6&&x===Math.floor(x)}
  if(A&&A.gest!==undefined&&A.gest!=="all")return "gestione non valida";if(!S)return null;
  return typeof S.n==="string"&&[S.q,S.max,S.f,S.x,S.u,S.fv||0].every(int)&&ids(S.no)&&Array.isArray(S.via)&&S.via.every(function(r){return RUOLI.indexOf(r)>=0})&&(S.ric===undefined||Array.isArray(S.ric)&&S.ric.every(function(r){return RUOLI.indexOf(r)>=0}))&&!!S.nomi&&Object.keys(S.nomi).every(function(r){return RUOLI.indexOf(r)>=0&&Array.isArray(S.nomi[r])&&ids(S.nomi[r].map(function(y){return y&&y.id}))&&S.nomi[r].every(function(y){return Object.prototype.hasOwnProperty.call(TIPI,y.t)})})?null:"mercato del club non valido";
}
return {FUORI_MAX:FUORI_MAX,fuori:fuori,postiFuori:postiFuori,segnaFuori:segnaFuori,minimo:minimo,FERMI:FERMI,TIPI:TIPI,si:si,stato:stato,cambiabile:cambiabile,imposta:imposta,ruoli:ruoli,liberi:liberi,nomi:nomi,guadagno:guadagno,aperto:aperto,compra:compra,scarta:scarta,indica:indica,scegliTu:scegliTu,chiudi:chiudi,domande:domande,rispondi:rispondi,settimana:settimana,aspetta:aspetta,controlla:controlla};
})(typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./mercato.js"):Mercato,typeof module!=="undefined"?require("./finanze.js"):Finanze,typeof module!=="undefined"?require("./affari.js"):Affari,typeof module!=="undefined"?require("./agenda.js"):Agenda);
if(typeof module!=="undefined")module.exports=Direttore;
