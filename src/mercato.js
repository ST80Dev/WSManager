/* Valori di mercato in euro. Disegno, decisioni e numeri in docs/MERCATO.md.
   Ogni giocatore ha: g.h = stagioni passate (fama), g.e = [presenze, somma voti, MoM] recenti, che a ogni rivalutazione si riducono a RESTA,
   g.o = forma in punti, ricalcolata ogni OGNI settimane, g.ri = da quanto gioca poco, da 1 a PASSI_RI (assente = gioca). Il valore in euro non si salva: si ricava da questi */
var Mercato=(function(Rosa){
"use strict";
var MIN=2500,OGNI=4,RESTA=.75;
/* valore del giocatore (0-100) -> euro, interpolato sul logaritmo; piatta in cima perché anche i migliori restino raggiungibili */
var VX=[9,18,30,42,58,66,74,82,88,92,96,100,104],VY=[2.5e3,4e3,25e3,150e3,1.2e6,4e6,13e6,42e6,85e6,112e6,134e6,150e6,160e6].map(Math.log);
var GIOV=[[17,19,21,23,25,26],[6,4.5,3,1.5,.5,0]];                              /* punti in più ai giovani */
var CALO=[[28,29,30,31,32,33,34,35,37,39],[1,.97,.93,.87,.8,.74,.55,.37,.18,.1]]; /* calo per età, portieri tre anni dopo */
var CALOC=[1,.97,.93,.9,.87,.83,.72,.58,.38,.22]; /* lo stesso per i campioni: da 80 in su il cartellino regge di più (chiesto dall'utente) */
function campione(v){return lim((v-70)/10,0,1)}
var RUOLO={P:.65,D:.88,C:1,A:1};
/* attese per ruolo: MoM per presenza, media voto, deviazione tra giocatori */
var ATT={P:[.0315,6.26,.35],D:[.0176,6.31,.31],C:[.0391,6.41,.36],A:[.0702,6.18,.48]};
var FAMA=[-1.5,4],FORMA=[-2.5,5],INSIEME=[-3,6],PASSO=1.5,ATTESA=[.13,.5];
function lim(x,a,b){return x<a?a:x>b?b:x}
function linea(x,X,Y){var n=X.length-1,i=0;if(x<=X[0])return Y[0];if(x>=X[n])return Y[n];while(x>X[i+1])i++;return Y[i]+(Y[i+1]-Y[i])*(x-X[i])/(X[i+1]-X[i])}
/* quanto ha reso rispetto a un giocatore normale del ruolo; vale meno se ha giocato poco. n, v, m = presenze, somma dei voti, MoM */
function resa(r,n,v,m,k){var a=ATT[r];return n?(m-n*a[0])/Math.sqrt(n*a[0]+1)+(v/n-a[1])/a[2]*n/(n+k):0}
function fama(g){var h=g.h;return h?lim(1.5*resa(g.r,h[0],h[1],h[4]||0,8),FAMA[0],FAMA[1]):0}
function punti(g,forma){return lim(fama(g)+forma,INSIEME[0],INSIEME[1])}
var sorte=Rosa.sorte;
/* ---- stima pubblica (chiesta dall'utente) ---- nessuno conosce la bravura esatta di un giocatore altrui. DUBBIO = scarto massimo in punti di valore: largo per i ragazzi, stretto a 27-31 anni, di nuovo più largo dopo;
   si restringe con le stagioni giocate e con la fama. L'errore è quasi tutto fisso per ogni giocatore, così la stima si avvicina al vero invece di saltare ogni anno.
   k = quanto ne resta (1 per tutti, meno per chi l'utente segue da tempo). Restituisce {v: numero mostrato, a caso entro lo scarto massimo, x: stima non arrotondata}. L'intervallo non si mostra mai (deciso dall'utente): si vede un numero solo */
var DUBBIO=[[18,20,22,24,27,31,34],[4.4,3.9,3.4,3,2.6,2.6,3.2]];
function stima(g,k){
  var a=linea(g.eta,DUBBIO[0],DUBBIO[1])*(1.2-.4*Math.min(1,(g.h?g.h[0]:0)/30))*(1-.12*Math.max(0,fama(g)))*Rosa.AMPV(g.v)/6*(k===undefined?1:k);
  var x=g.v+a*.95*(1.75*(sorte(g.id)-.5)+.25*(sorte(g.id+"/"+g.eta)-.5));
  return {v:Math.round(x),x:x};
}
/* le caratteristiche come si vedono: spostate insieme alla stima q, più un piccolo errore ciascuna, così non rivelano il valore vero */
function carte(g,q,k){return g.a.map(function(x,j){return Math.round(lim(x+(q.v-g.v)/5+(x>3?1.6*(k===undefined?1:k)*(sorte(g.id+"a"+j+g.eta)-.5):0),1,20))})}
/* il prezzo nasce dalla stima pubblica: se nascesse dal valore vero basterebbe leggerlo per scoprire la bravura. Fama e forma lo spostano al massimo del 25% (deciso dall'utente):
   prima lo raddoppiavano, e bastava comprare chi era fuori moda e rivenderlo in vetrina */
var MODA=.45,LIMITE=Math.log(1.25);
function euro(g,forma){
  var a=Rosa.AMPV(g.v)/6,e=g.r==="P"&&g.eta>28?Math.max(28,g.eta-3):g.eta,v=stima(g).x+a*linea(g.eta,GIOV[0],GIOV[1]),b=linea(v,VX,VY),m=linea(v+a*punti(g,forma),VX,VY)-b;
  return Math.max(MIN,Math.exp(b+lim(MODA*m,-LIMITE,LIMITE))*(linea(e,CALO[0],CALO[1])+(linea(e,CALO[0],CALOC)-linea(e,CALO[0],CALO[1]))*campione(v))*RUOLO[g.r]*(g.z?.35:1)*(g.vv?linea((g.h?g.h[0]:0)+(g.s?g.s[0]:0),[0,12],[.35,1]):1)*(1-panca(g))); /* g.vv: promosso dal vivaio dall'utente, prezzo pieno solo dopo 12 presenze, se no converrebbe promuovere per rivendere. g.z: ha annunciato il ritiro */
}
/* ---- chi gioca poco ---- (chiesto dall'utente, 29 dicembre 2026) a parità di bravura vale fino a PANCA in meno, per tutte le squadre. Arriva un passo ogni OGNI settimane e nello stesso modo se ne va.
   Niente fino a 21 anni (i minuti pesano già sulla crescita), intero da 24; portieri 0,4, perché il secondo non gioca mai */
var PANCA=.2,PASSI_RI=6,POCO=[.5,.15];
function panca(g){return g.ri?PANCA*g.ri/PASSI_RI*lim((g.eta-21)/3,0,1)*(g.r==="P"?.4:1):0}
/* presenze rispetto a chi gioca di più in squadra: conta la quota migliore tra ultimi mesi e stagione, così chi torna da un infortunio e chi è appena arrivato da titolare non pagano subito */
function minuti(g,te,ts){
  if(g.i||te<3)return;var q=Math.max((g.e?g.e[0]:0)/te,ts?(g.s?g.s[0]:0)/ts:0),x=Math.round(PASSI_RI*lim((POCO[0]-q)/(POCO[0]-POCO[1]),0,1)),n=g.ri||0;
  n+=x>n?1:x<n?-1:0;if(n)g.ri=n;else delete g.ri;
}
/* due cifre significative, tre da 100 in su: 5,8 milioni, 120 mila */
function tondo(x){var p=Math.pow(10,Math.floor(Math.log(x)/Math.LN10+1e-9)-1);return Math.round(x/p)*p}
/* cifra a colpo d'occhio (approvata dall'utente): da 1 a 2 di 0,1 in 0,1, da 2 a 5 di mezzo in mezzo, poi intere. Al massimo l'11% dal vero */
function scalino(x){if(!(x>0))return 0;var p=Math.pow(10,Math.floor(Math.log(x)/Math.LN10+1e-9)),y=x/p,k=y<2?10:y<5?2:1;return Math.round(Math.round(y*k)*p/k)}
function valore(g){return tondo(euro(g,g.o||0))}
/* di quanto la forma di questa stagione sposta il valore, in percentuale */
function spinta(g){return g.o?Math.round(100*(euro(g,g.o)/euro(g,0)-1)):0}
/* livello medio della squadra t e stacco del giocatore dai compagni, in ampiezze */
function stacco(g,m){return lim((g.v-m)/Rosa.AMPV(m),-2,3)}
function medio(t){return Rosa.LIV((t.attAbs+t.difAbs)/2)}
/* livello della rosa R della squadra t: con i giocatori reali può scostarsi dalla forza del club (R.d) */
function livello(t,R){var d=R&&R.d||[0,0];return medio({attAbs:t.attAbs-d[0],difAbs:t.difAbs-d[1]})}
/* ogni OGNI settimane: conta chi fa meglio del previsto, non chi è forte (quello è già nel valore) */
function rivaluta(W){
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){var R=W.rose[t.n],m=livello(t,R),te=0,ts=0;if(!R)return;R.g.forEach(function(g){if(g.e)te=Math.max(te,g.e[0]);if(g.s)ts=Math.max(ts,g.s[0])});R.g.forEach(function(g){
    minuti(g,te,ts);var e=g.e,o=g.o||0,f=0;if(!e&&!o)return;
    if(e)f=2*(resa(g.r,e[0],e[1],e[2],8)-ATTESA[0]-ATTESA[1]*stacco(g,m))*Math.min(1,(g.s?g.s[0]:0)/8);if(f>0&&g.ri)f*=1-g.ri/PASSI_RI; /* chi gioca poco non sale come un titolare */
    f=Math.round(100*lim(lim(f,FORMA[0],FORMA[1]),o-PASSO,o+PASSO))/100;if(f)g.o=f;else delete g.o;
    if(e){e=e.map(function(x){return Math.round(10*RESTA*x)/10});if(e[0]>=.5)g.e=e;else delete g.e}})});
}
/* rosa appena inventata: chi ha già giocato riceve un passato tipico per quanto si stacca dai compagni, scritto come stagioni finte che si consumano da sé */
function passato(rosa,t,rng,reale){
  var m=medio(t);rosa.g.forEach(function(g){if(g.h||g.eta<20&&!(reale&&g.v>=85))return;
    var a=ATT[g.r],x=.45*stacco(g,m)+.5*Rosa.gauss(rng),n=20,p=n*a[0]*Math.exp(.6*x);
    g.h=[n,Math.round(n*(a[1]+.7*a[2]*x)),0,0,Math.floor(p+rng())];
    if(reale)while(g.v>=85&&fama(g)<Math.min(4,(g.v-81)/3)){g.h[1]+=2;g.h[4]++}}); /* i campioni veri sono già famosi: 85 = +1,3, da 93 in su +4 */
  return rosa;
}
/* quanto cresce un giovane (fino a 23 anni) della squadra dell'utente: riuscita nascosta x minuti x rendimento. La riuscita è un talento fisso (un quarto basso, un quarto alto) ma non basta:
   ogni anno il ragazzo può regredire, restare fermo, crescere o esplodere, e il talento sposta solo le probabilità (chiesto dall'utente il 25 dicembre 2026: con la crescita costante comprare giovani rendeva sempre).
   Tutto viene da id ed età, quindi non cambia ricaricando e non occupa posto nel salvataggio */
function riuscita(id){var u=sorte(id);return u<.25?.15:u<.75?1:1.8}
var ANNO=[[.25,.65,.96],[.15,.5,.88],[.08,.35,.77]],ESITO=[-1,0,.95,3.6],MEDIA=.656; /* per talento: soglie tra i quattro esiti. MEDIA = crescita media */
function stagione(g){var r=riuscita(g.id),p=ANNO[r<.5?0:r>1.4?2:1],u=sorte(g.id+"s"+g.eta),i=0;while(i<3&&u>=p[i])i++;return ESITO[i]}
function dote(g){return 1+stagione(g)-MEDIA} /* media 1: per le squadre del computer */
/* giocare aiuta sempre: fa crescere di più e limita il regresso */
/* f = parte della stagione già passata (crescita a tappe), 1 = tutta */
function sboccio(g,f){var s=g.s||[0,0,0,0,0],q=Math.min(1,s[0]/25);if(f===undefined)f=1;var x=stagione(g);return x<0?x*Math.max(0,1.35*f-.55*q):x*(.35*f+.95*q)*lim(1+.25*resa(g.r,s[0],s[1],s[4]||0,8),.6,1.5)}
/* ---- mercato tra le squadre del computer, a inizio stagione e a metà anno (inverno: da 0 a 2 cambi per club, 3 per chi va molto peggio o molto meglio del previsto; gli infortunati restano) ----
   C = [{n, t: squadra con la forza nuova, R: rosa già invecchiata, id: lega}], senza la squadra dell'utente e le squadre B. Cambia le rose e restituisce i passaggi [{g, da, a}].
   Ogni club lascia andare da 2 a 5 giocatori e per ognuno cerca un sostituto nello stesso ruolo tra quelli lasciati dagli altri: nessuno viene inventato e nessuno sparisce.
   Il livello cercato segue la forza nuova, che dipende anche dall'ultima stagione: chi ha fallito cerca meno in alto. t.sor = quanto l'ultima stagione è andata oltre le attese (da -2,2 a 2,2): alza o abbassa il tetto, cioè il giocatore più forte che accetta quel club. Si sistemano prima i giocatori più forti;
   chi ha passato i 31 anni conta meno del suo valore e scende di categoria, chi è troppo forte per la sua squadra sale */
var VECCHIO=4; /* punti di valore in meno, per ogni anno oltre i 30, agli occhi di chi compra */
function paese(id){return id.slice(0,3)}
function scambi(C,rng,inverno){
  var posti={P:[],D:[],C:[],A:[]},libero={P:[],D:[],C:[],A:[]},mosse=[];
  C.forEach(function(c){
    var b=Rosa.bisogno(c.R,c.t),ti={},k=inverno?Math.floor(2.6*rng())+(Math.abs(c.t.sor||0)>1.3?1:0):Math.min(6,2+Math.floor(2*rng())+Math.round(Math.abs(b.e)/2.5));Rosa.migliorFormazione(c.R).t.forEach(function(x){ti[x.g.id]=1});
    var l=c.R.g.filter(function(g){return !g.z&&!g.pp&&(!inverno||!g.i)}).map(function(g){
      var x=(g.v-b.base)/b.amp,e=g.r==="P"?g.eta-3:g.eta,s=4*rng();
      if(ti[g.id])s-=lim(b.q[g.r]/b.amp*2,-2,2)*x;else s+=1.5+(e>31?2:0);          /* deve crescere: via i titolari deboli; deve scendere: via i forti */
      if(e>31&&x>-.5)s+=2.5;                                                      /* si vende finché vale qualcosa */
      if(x>1.8&&e<=31&&b.base<82)s+=2+2*(x-1.8);                                   /* troppo forte per questa squadra */
      if(g.eta<=20&&x<1.8)s-=4;
      return {g:g,s:s,x:x}}).sort(function(a,z){return z.s-a.s}).slice(0,k);
    l.forEach(function(y){var g=y.g,tit=ti[g.id];c.R.g.splice(c.R.g.indexOf(g),1);
      libero[g.r].push({g:g,da:c,v:g.v-VECCHIO*Math.max(0,(g.r==="P"?g.eta-3:g.eta)-30)*b.amp/6});
      posti[g.r].push({c:c,l:g.l||"",amp:b.amp,per:y.x>.9?g:null,tetto:b.base+b.amp*(1.1+.35*(c.t.sor||0)),v:tit?b.base+.35*(c.t.sor||0)*b.amp+lim(3*b.q[g.r],-1.4*b.amp,1.4*b.amp)+b.amp*lim(Rosa.gauss(rng),-1.8,1.8):b.base-b.ris+b.s1*(-2+4*Rosa.gauss(rng))})})});
  "PDCA".split("").forEach(function(r){
    var P=posti[r].sort(function(a,b){return b.v-a.v}),L=libero[r].sort(function(a,b){return b.v-a.v});
    /* dal giocatore più forte in giù: sceglie tra i posti più vicini al suo livello, di preferenza nello stesso paese, mai in un club di livello troppo basso per lui */
    L.forEach(function(y){
      var m=-1,k=1e9,suo=-1,i,n=0;
      for(i=0;i<P.length&&n<40;i++){var p=P[i];if(p.c===y.da&&(suo<0||p.per===y.g))suo=i;if(p.tetto<y.v||p.c===y.da||p.per)continue;n++; /* per = il posto resta tenuto per il suo campione finché non è sistemato */
        var s=1.5*Math.abs(y.v-p.v)/p.amp-(p.v>y.v+p.amp?2:0)+(paese(y.da.id)===paese(p.c.id)?0:1.2)+(p.l&&y.g.l&&p.l.indexOf(y.g.l[0])<0?.6:0)+rng();if(s<k){k=s;m=i}}
      if(m<0||k>7&&suo>=0){m=suo;for(i=0;m<0&&i<P.length;i++)m=i;for(i=0;suo<0&&i<P.length;i++)if(P[i].tetto>P[m].tetto)m=i} /* nessuno alla sua altezza: resta dov'è */
      var z=P.splice(m,1)[0];P.forEach(function(p){if(p.per===y.g)p.per=null});z.c.R.g.push(y.g);if(z.c!==y.da)mosse.push({g:y.g,da:y.da.n,a:z.c.n})})});
  return mosse;
}
/* 1,2 mln; 850 mila; 2.500 */
function scrivi(x){return x>=1e6?(x/1e6).toFixed(x<1e7&&x%1e6?1:0).replace(".",",")+" mln":x>=1e4?Math.round(x/1e3)+" mila":String(Math.round(x)).replace(/(\d)(\d{3})$/,"$1.$2")}
/* euro per la sola bravura v, senza età, ruolo, fama e forma: base degli stipendi (finanze.js) */
function base(v){return Math.exp(linea(v,VX,VY))}
return {panca:panca,campione:campione,base:base,MIN:MIN,OGNI:OGNI,ATT:ATT,resa:resa,fama:fama,euro:euro,tondo:tondo,scalino:scalino,valore:valore,spinta:spinta,rivaluta:rivaluta,riuscita:riuscita,stima:stima,carte:carte,sorte:sorte,dote:dote,scambi:scambi,sboccio:sboccio,passato:passato,stacco:stacco,medio:medio,livello:livello,scrivi:scrivi};
})(typeof module!=="undefined"?require("./rosa.js"):Rosa);
if(typeof module!=="undefined")module.exports=Mercato;
