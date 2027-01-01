/* Modalità Allenatore: quello che fa il club al posto dell'utente. Direttore sportivo, biglietti, osservatori, lavori obbligatori. Disegno in docs/ALLENATORE.md. Nessun accesso alla pagina.
   Un motore solo: qui si chiamano le stesse funzioni che in Manager chiama l'utente (affari.js, finanze.js). Il club compra alla cifra richiesta e vende alla prima offerta: per questo rende meno di chi tratta a mano.
   Stato: W.mio.man.gest = "all" (Allenatore) oppure assente (Manager); W.mio.man.tif = 1 con gest "all" = Tifoso: si guarda e basta, anche le domande all'allenatore le decide il club; W.mio.ds = {n: club, q: finestra, max: acquisti possibili, f: acquisti fatti, x: 1 se l'allenatore ha chiuso il mercato, no: [titolari che non si vendono in questa finestra],
   nomi: {ruolo: [{id, t: tipo}]}, via: [ruoli già sistemati o scartati], u: riserve vendute, fv: venduti tra chi non rientra nei piani} */
var Direttore=(function(World,Mercato,Finanze,Affari,Agenda){
"use strict";
/* per finestra (dell'utente, 29 dicembre 2026: in media 5 movimenti, ma 7-9 quando servono o si vuole rifare la rosa, come dopo una promozione o una retrocessione): fino a 9 acquisti e 9 fuori dai piani. CESSIONI = riserve che il club vende di sua iniziativa. Il freno vero è il budget */
var ACQUISTI=9,CESSIONI=3,FERMI=5,FUORI_MAX=9,ROSA_MIN=23,ROSA_VEN=20,RUOLI=["P","D","C","A"],TIPI={pronto:"Pronto",giovane:"Giovane",economico:"Economico"};
function MAN(){return typeof module!=="undefined"?require("./manager.js"):Manager} /* caricato dopo questo file */
function si(W){return !!(W.mio&&W.mio.man&&W.mio.man.gest==="all")}
function tifoso(W){return si(W)&&!!W.mio.man.tif}
function stato(W){
  var M=W.mio,q=Affari.quale(W),S=M.ds;if(!S||S.n!==M.n||S.q!==q)S=M.ds={n:M.n,q:q,max:ACQUISTI,f:0,x:0,no:[],nomi:{},via:[],u:0};return S;
}
/* si può cambiare gestione solo a stagione finita o prima che cominci */
function cambiabile(W){return !!(W.mio&&W.mio.man&&!W.live&&(W.fine||W.sett===0))}
function imposta(W,LEGHE,all){
  if(!cambiabile(W)||all===si(W)||tifoso(W))return false;var A=W.mio.man;if(all)A.gest="all";else{delete A.gest;if(W.mio.mer)delete W.mio.mer.fuo}delete W.mio.ds;
  if(W.mio.fin)W.mio.fin.sr=0; /* i conti in rosso dell'altra gestione non pesano */
  if(W.mio.fine)delete W.mio.fine.ob;else settimana(W,LEGHE);return true;
}

/* ---- come sta il club ---- (dell'utente, 29 dicembre 2026) si decide quando la finestra si apre, dai conti veri, e vale fino alla chiusura; fuori finestra si ricalcola ogni volta. k: 0 in crescita, 1 in equilibrio, 2 attenta, 3 in risanamento; t: perché.
   PAGHE = quanto il monte stipendi può superare quello che la proprietà sostiene (F.mon in finanze.js), SPESA = quota del margine per il mercato, REINV = quota delle cessioni che torna comunque sul mercato, OSSQ = quota dei ricavi per gli osservatori */
var SITUA=["In crescita","In equilibrio","Attenta alle spese","In risanamento"],PAGHE=[.1,.04,0,-.08],REINV=[1,.9,.7,.5],SPESA=[1,.85,.5,0],OSSQ=[.025,.015,.007,0];
function conti(W,LEGHE){
  var F=W.mio.fin,w=Math.max(1,Finanze.stipendi(W,LEGHE)),q=Finanze.finale(W,LEGHE)/w,r=(F.sr||0)-(W.fine&&F.cassa<0?1:0);
  if(q<-.1)return {k:3,t:"I ricavi non bastano per questi stipendi."};if(r&&q<0)return {k:3,t:"Un'altra chiusura in rosso è in vista."};
  if(r)return {k:2,t:"L'ultima stagione si è chiusa in rosso."};if(q<.02)return {k:2,t:"La stagione chiuderà con poco o niente in cassa."};
  return q>.15&&avanzo(Finanze.annoTipo(W,LEGHE))>0?{k:0,t:"I ricavi superano i costi e c'è una buona riserva."}:{k:1,t:"I ricavi coprono i costi."};
}
function situazione(W,LEGHE){
  var S;if(Affari.finestra(W)<0)return conti(W,LEGHE);S=stato(W);return S.st||(S.st=conti(W,LEGHE));
}
/* ---- soldi ---- */
/* quanto il club mette sul mercato: una quota del margine, e comunque una parte di quello che ha incassato vendendo. Chi è in risanamento compra solo così. Mai più della cassa */
function budget(W,LEGHE){
  var F=W.mio.fin,m=F.mov,k=situazione(W,LEGHE).k,a=SPESA[k]*Finanze.margine(W,LEGHE);
  return MAN().apertura(W)*Math.max(0,Math.min(F.cassa,Math.max(a,REINV[k]*(m.ces||0)+(m.acq||0))));
}
/* risultato di un conto senza mercato, lavori, apporti e prestiti */
var FUORI=["ces","acq","lav","cap","pst","rat"];
function avanzo(m){var s=0;for(var k in m)if(FUORI.indexOf(k)<0)s+=m[k];return s}
/* stipendio annuo in più che il club accetta ancora in questa finestra: così rifare la rosa ogni anno non gonfia gli stipendi. Con la rosa corta un sostituto economico è sempre permesso */
function reggibile(W,LEGHE){var k=situazione(W,LEGHE).k,w=Finanze.stipendi(W,LEGHE);return Math.max(W.rose[W.mio.n].g.length<ROSA_MIN?.03*w:0,(W.mio.fin.mon||w)*(1+PAGHE[k])-w)}
function prezzi(W,LEGHE,L){var F=W.mio.fin,A=Finanze.fasce(F,1);Finanze.ORF.forEach(function(b){if(A.p[b])Finanze.prezzo(W,b,Finanze.giusto(F,L,b,A),1)})}
/* osservatori: il livello più alto che sta nella quota dei ricavi. Si sceglie a inizio stagione */
function osservatori(W,LEGHE){
  var a=Finanze.annoTipo(W,LEGHE),r=a.tv+a.spo+a.big+a.neg,l=Finanze.OSS.length-1,o;while(l>0&&Finanze.OSS[l]>OSSQ[situazione(W,LEGHE).k]*r)l--;
  o=Affari.stato(W).os;if(!o||o.d!==l)Affari.osserva(W,l);
}
/* lavori per restare in regola con campionato e coppe, e nessun altro. Le gare di coppa delle prossime tre settimane non contano: nessun lavoro finirebbe in tempo. Si fanno anche se la cassa va sotto zero: chi allena non deve finire in affitto per scelte non sue. Un club in crescita con lo stadio quasi pieno ne aggiunge uno all'estate, tra quelli che costano al massimo un terzo del margine */
function lavori(W,LEGHE,L){
  var F=W.mio.fin,g=Finanze.grado(L);Agenda.partite(W,W.mio.n).forEach(function(x){if(x.casa&&!x.fatta&&!x.neutro&&(!x.eu||x.sett>W.sett+3))g=Math.max(g,Finanze.gradoGara(L,x))});
  function fai(k,v){var x=Finanze.lavori(W,k).filter(function(y){return y.v===v})[0];if(!x||x.no&&x.no!=="Cassa insufficiente")return false;return Finanze.costruisci(W,k,v,2)}
  Finanze.manca(F,g).forEach(function(m){
    if(m.k==="cop")return fai("t",F.l.t.s?"c":"s");
    if(m.k!=="posti")return fai("x",m.k);
    var n=Finanze.posti(F);F.lav.forEach(function(y){if(y.v==="p")n+=y.q});
    ["c","d","t"].forEach(function(k){if(n<m.v){var p=F.lav.length;if(fai(k,"p")&&F.lav.length>p)n+=F.lav[p].q}})});
  if(W.anno&&W.sett===4&&!F.lav.length&&situazione(W,LEGHE).k===0&&Finanze.gara(F,L,1).sp>.92*Finanze.posti(F)){
    var mx=Finanze.margine(W,LEGHE)/3,o=[];Finanze.SETT.forEach(function(k){Finanze.lavori(W,k).forEach(function(x){if((x.v==="p"||x.v==="a")&&!x.no&&x.c<=mx)o.push({k:k,v:x.v,c:x.c/x.q})})});
    o.sort(function(a,b){return a.c-b.c});if(o[0])Finanze.costruisci(W,o[0].k,o[0].v,1)}
}

/* ---- ruoli e nomi ---- */
/* quanto serve un rinforzo in ogni ruolo, dal più urgente */
function ruoli(W){
  var c=Affari.club(W);if(!c)return[];
  return RUOLI.map(function(r){var p=c.perno(r),v=c.R.g.filter(function(g){return g.r===r&&c.tit(g)}),x=(c.b-p[0])/c.amp+.35*(c.b-c.amp-p[1])/c.amp;
    v.forEach(function(g){if((r==="P"?g.eta-3:g.eta)>=32)x+=.5/v.length+.15;if(Affari.chiede(W,g.id)||fuori(W,g.id))x+=.4});return {r:r,x:x}}).sort(function(a,b){return b.x-a.x}).map(function(y){return y.r});
}
/* tre nomi diversi per un ruolo, già alla portata del club, stipendio compreso. Il club non conosce tutti: ogni finestra vede un giocatore su due. Restano gli stessi per tutta la finestra.
   Ogni nome può costare al massimo PEZZO di quello che resta, prezzo e stipendio: prima il primo acquisto si prendeva tre quarti del budget e per gli altri ruoli non si trovava più nessuno (segnalato dall'utente, 1 gennaio 2027).
   I posti vuoti dei tre nomi vanno ai ricambi, a cui basta essere più forti dell'ultimo del reparto. Solo se non c'è proprio nessuno si cerca con tutto il budget */
var PEZZO=.5;
function nomi(W,LEGHE,r){
  var S=stato(W),c=Affari.club(W),l,o=[],presi={};if(Affari.finestra(W)<0||!c)return[];
  function vivo(y){var x=Affari.di(W,y.id);return x&&!x.mio&&(!x.perche||x.perche==="Cassa insufficiente")?{id:y.id,t:y.t,x:x}:null}
  if(!S.nomi[r]||!S.nomi[r].length){ /* una ricerca a vuoto si rifà: intanto possono essere entrati soldi */
    var T=budget(W,LEGHE),R=reggibile(W,LEGHE),pg=Finanze.stipendi(W,LEGHE,1),p=c.perno(r),B=T,rg=R,vec=r==="P"?3:0,tutti,ult=(c.ord[r]||[]).slice(-1)[0];
    tutti=!T?[]:Affari.cerca(W,{r:r,p:T,si:true},"v").filter(function(x){return x.g.r===r&&!x.g.z&&World.gen(W,"visto",S.q,x.id)()<.5});
    function regge(x){var i=Affari.ingaggio(W,LEGHE,x.g,null,pg);return i<=rg&&x.e+i*(1-W.sett/World.SETT)<=B}
    function primo(t,f){if(o.some(function(y){return y.t===t}))return;for(var i=0;i<l.length;i++)if(!presi[l[i].id]&&f(l[i])&&regge(l[i])){presi[l[i].id]=1;o.push({id:l[i].id,t:t});return}}
    function cerca(q,v){
      B=q*T;rg=R>0?q*R:R;l=tutti.filter(function(x){return x.v>v&&x.e<=B});
      primo("pronto",function(x){return x.g.eta>=23&&x.g.eta<=30+vec});
      primo("giovane",function(x){return x.g.eta<=22});
      primo("economico",function(x){return x.e<=.35*B&&x.g.eta>=23&&x.g.eta<=33+vec});
    }
    ult=ult===undefined?p[1]:Math.min(ult,p[1]);cerca(PEZZO,p[1]);cerca(PEZZO,ult);if(!o.length)cerca(1,p[1]);if(!o.length)cerca(1,ult);
    S.nomi[r]=o;
  }
  var o2=S.nomi[r].map(vivo).filter(Boolean);if(o2.length>2&&MAN().resta(W,"b")>.5)o2.splice(Math.floor(3*World.gen(W,"ascolto",S.q,r)()),1);return o2;
}
/* perché per il ruolo non c'è nessun nome, in parole per l'allenatore */
function perche(W,LEGHE){
  var w=Finanze.stipendi(W,LEGHE);if(budget(W,LEGHE)<.012*w)return "I soldi rimasti non bastano: serve prima una cessione.";
  return reggibile(W,LEGHE)<.003*w?"Gli stipendi sono al limite: serve prima una cessione.":"Nessuno alla nostra portata ci migliora in questo ruolo. Il direttore riprova fino alla fine del mercato.";
}
/* serve davvero? Migliora un titolare, oppure è un ricambio molto migliore di quello di oggi e costa poco */
function utile(W,LEGHE,x){var c=Affari.club(W),p=c.perno(x.g.r),v=Affari.occhio(W,x.g).v;return v>=p[0]+1||v>=p[1]+.5*c.amp&&x.e<=.5*budget(W,LEGHE)}
/* quanto x migliora il titolare più debole del ruolo, come lo vede il club */
function guadagno(W,x){var c=Affari.club(W);return Affari.occhio(W,x.g).v-c.perno(x.g.r)[0]}
function aperto(W){var S=stato(W);return Affari.finestra(W)>=0&&!S.x&&S.f<S.max&&W.rose[W.mio.n].g.length<Affari.MAX}
function compra(W,LEGHE,r,id){
  var S=stato(W),x=aperto(W)&&nomi(W,LEGHE,r).filter(function(y){return y.id===id})[0];if(!x)return false;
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
function postiFuori(W){return Math.max(0,Math.round(FUORI_MAX*MAN().apertura(W))-Affari.fuori(W).length-(Affari.finestra(W)>=0&&stato(W).fv||0))} /* a finestra chiusa si segna già per la prossima */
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
  l.forEach(function(g){var o=O[g.id],t=conta(c,g);if(!o||minimo(W,g)&&Affari.passo(W)<4||o[0].e<.85*Affari.equo(W,g,c)&&Affari.passo(W)<4||!Affari.vendi(W,g.id,o[0].a))return;S.fv=(S.fv||0)+1;S.nomi={};if(t){S.max++;S.x=0;S.via=S.via.filter(function(r){return r!==g.r})}});
}
function fermo(W,id){return Affari.stato(W).fer.indexOf(id)>=0}
/* titolari e riserve di pari livello: il club non li vende senza chiedere */
function conta(c,g){return c.tit(g)||g.v>=c.perno(g.r)[0]-.4*c.amp}
/* offerte per i titolari che aspettano un sì o un no: [{g, o: offerta migliore, vuole}] */
function domande(W){return tifoso(W)?[]:vendibili(W)}
function vendibili(W){
  if(!si(W)||W.live||Affari.finestra(W)<0)return[];var S=stato(W),c=Affari.club(W),O=Affari.offerte(W);
  return c.R.g.filter(function(g){var o=O[g.id];return o&&conta(c,g)&&!fuori(W,g.id)&&!fermo(W,g.id)&&S.no.indexOf(g.id)<0&&!Affari.resta(W,g)&&(Affari.chiede(W,g.id)||o[0].e>=.95*Mercato.valore(g))}).map(function(g){return {g:g,o:O[g.id][0],vuole:Affari.chiede(W,g.id)}});
}
/* chi parte può essere sostituito: un acquisto in più */
function rispondi(W,id,vende){
  var S=stato(W),d=vendibili(W).filter(function(y){return y.g.id===id})[0];if(!d)return false;if(!vende){S.no.push(id);return true}
  if(!Affari.vendi(W,id,d.o.a))return false;S.max++;S.x=0;S.nomi={};S.via=S.via.filter(function(r){return r!==d.g.r});return true;
}
/* Tifoso: sui titolari decide la società. Lascia partire chi vuole andarsene e chi viene pagato ben più del suo valore, uno per settimana */
var BUONA=1.12;
function decide(W){var d=vendibili(W).filter(function(y){return y.vuole||y.o.e>=BUONA*Mercato.valore(y.g)})[0];if(d)rispondi(W,d.g.id,true)}
/* riserve: si vendono quelle in età tranne la prima di ogni ruolo, o tutte se i conti sono in rosso, e chi vuole andarsene. Mai i ragazzi fino a 21 anni, i punti fermi e l'ultimo di un reparto */
function riserve(W,LEGHE){
  var S=stato(W),A=Affari.stato(W),c=Affari.club(W),rosso=situazione(W,LEGHE).k>1,n={},O;c.R.g.forEach(function(g){n[g.r]=(n[g.r]||0)+1});
  var l=c.R.g.filter(function(g){return !conta(c,g)&&!fuori(W,g.id)&&!g.z&&!fermo(W,g.id)&&!Affari.resta(W,g)&&(Affari.chiede(W,g.id)||g.eta>21&&(c.tit(c.R.g.filter(function(x){return x.r===g.r&&c.ger[x.id]===c.ger[g.id]-1})[0]||g)?rosso:g.eta>=(g.r==="P"?31:28)))}).sort(function(a,b){return b.eta-a.eta});
  A.ven=l.map(function(g){return g.id});if(!l.length)return;O=Affari.offerte(W);
  l.forEach(function(g){var o=O[g.id],R=W.rose[W.mio.n].g;if(!o||S.u>=CESSIONI||R.length<=ROSA_VEN||n[g.r]<=Affari.MINR[g.r]+1||o[0].e<.85*Affari.equo(W,g,c)&&!Affari.chiede(W,g.id)&&!rosso)return;if(Affari.vendi(W,g.id,o[0].a)){S.u++;n[g.r]--}});
}

/* ---- risanamento ---- la società può cedere chiunque, titolari compresi; i punti fermi per ultimi. Al massimo TAGLIO per finestra, dalla terza settimana, finché la stagione non è avviata a chiudersi in pari. Parte il giocatore meno caro che basta a coprire il buco, contando prezzo e stipendio; se nessuno basta, quello che copre di più */
var TAGLIO=3;
function arischio(W,LEGHE){
  if(!si(W)||W.fine||W.live||Affari.finestra(W)<0||situazione(W,LEGHE).k<3)return null;var S=stato(W),b=-Finanze.finale(W,LEGHE),r=1-W.sett/World.SETT,c=Affari.club(W),w=Finanze.stipendi(W,LEGHE),l;if(b<=0||(S.tg||0)>=TAGLIO||!c)return null;
  l=c.R.g.filter(function(g){return !g.z&&!Affari.resta(W,g)}).map(function(g){var i=c.R.g.indexOf(g),n;c.R.g.splice(i,1);try{n=Finanze.stipendi(W,LEGHE)}finally{c.R.g.splice(i,0,g)}return {g:g,x:.85*Affari.equo(W,g,c)+r*(w-n),f:fermo(W,g.id)?1:0}}).sort(function(a,z){return a.f-z.f||a.x-z.x});
  return (l.filter(function(y){return y.x>=b&&!y.f})[0]||l.filter(function(y){return !y.f}).pop()||l[l.length-1]||{}).g||null;
}
function risana(W,LEGHE){
  var g=Affari.passo(W)>=4?arischio(W,LEGHE):null,S=stato(W),r=g&&g.r;if(!g||!Affari.cedi(W,g.id))return;S.tg=(S.tg||0)+1;S.max++;S.nomi={};S.x=0;S.via=S.via.filter(function(z){return z!==r});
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
  var prima=Affari.passo(W)<2;function giro(){if(!prima)riserve(W,LEGHE);vendiFuori(W);risana(W,LEGHE)}situazione(W,LEGHE);giro();if(Affari.avanza(W))giro();if(tifoso(W)&&!prima&&Affari.passo(W)<6)decide(W);
  /* all'ultima settimana il direttore cerca nei ruoli indicati e non ancora coperti; se l'allenatore non ha risposto affatto, sceglie lui i ruoli, uno alla volta dal più urgente */
  var S=stato(W),ric=(S.ric||[]).filter(function(r){return S.via.indexOf(r)<0});if(Affari.passo(W)<6||S.x)return;if(ric.length||risposto(W))return ric.forEach(function(r){if(aperto(W))scegliTu(W,LEGHE,r)});
  for(var k=daSolo(W),r;k>0&&aperto(W)&&(r=liberi(W)[0]);)if(scegliTu(W,LEGHE,r))k--;
}
/* l'allenatore ha già detto qualcosa sul mercato in entrata: non lo si ferma più ogni settimana */
function risposto(W){var S=stato(W);return S.f>0||S.via.length>0||(S.ric||[]).length>0}
/* c'è qualcosa che aspetta l'allenatore? */
function aspetta(W){return si(W)&&!tifoso(W)&&!W.live&&!W.fine&&!W.mio.eso&&(aperto(W)&&!risposto(W)||domande(W).length>0)}
function controlla(W){
  var M=W.mio,A=M&&M.man,S=M&&M.ds;function ids(l){return Array.isArray(l)&&l.length<=60&&l.every(function(x){return typeof x==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(x)})}function int(x){return typeof x==="number"&&x>=0&&x<1e6&&x===Math.floor(x)}
  if(A&&A.gest!==undefined&&A.gest!=="all")return "gestione non valida";if(A&&A.tif!==undefined&&!(A.tif===1&&A.gest==="all"))return "gestione non valida";if(!S)return null;
  return typeof S.n==="string"&&[S.q,S.max,S.f,S.x,S.u,S.fv||0,S.tg||0].every(int)&&(S.st===undefined||!!S.st&&!!SITUA[S.st.k]&&typeof S.st.t==="string"&&S.st.t.length<90&&!/[<>]/.test(S.st.t))&&ids(S.no)&&Array.isArray(S.via)&&S.via.every(function(r){return RUOLI.indexOf(r)>=0})&&(S.ric===undefined||Array.isArray(S.ric)&&S.ric.every(function(r){return RUOLI.indexOf(r)>=0}))&&!!S.nomi&&Object.keys(S.nomi).every(function(r){return RUOLI.indexOf(r)>=0&&Array.isArray(S.nomi[r])&&ids(S.nomi[r].map(function(y){return y&&y.id}))&&S.nomi[r].every(function(y){return Object.prototype.hasOwnProperty.call(TIPI,y.t)})})?null:"mercato del club non valido";
}
return {perche:perche,SITUA:SITUA,situazione:situazione,arischio:arischio,FUORI_MAX:FUORI_MAX,fuori:fuori,postiFuori:postiFuori,segnaFuori:segnaFuori,minimo:minimo,FERMI:FERMI,TIPI:TIPI,si:si,tifoso:tifoso,stato:stato,cambiabile:cambiabile,imposta:imposta,ruoli:ruoli,liberi:liberi,nomi:nomi,guadagno:guadagno,aperto:aperto,compra:compra,scarta:scarta,indica:indica,scegliTu:scegliTu,chiudi:chiudi,domande:domande,rispondi:rispondi,settimana:settimana,aspetta:aspetta,controlla:controlla};
})(typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./mercato.js"):Mercato,typeof module!=="undefined"?require("./finanze.js"):Finanze,typeof module!=="undefined"?require("./affari.js"):Affari,typeof module!=="undefined"?require("./agenda.js"):Agenda);
if(typeof module!=="undefined")module.exports=Direttore;
