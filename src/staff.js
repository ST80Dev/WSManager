/* Le decisioni dello staff dell'utente: un'unica valutazione per i cambi automatici e per le proposte. Scelte e numeri in docs/ROSE.md, § 6 quater.
   Ogni mossa (nessun cambio, cambio, cambio di modulo, doppio cambio; adesso o al prossimo controllo) vale i punti attesi della partita, stimati con il modello gol del gioco,
   meno quanto costa: il cambio che non resta per un infortunio, la fatica portata alla prossima gara, il rischio di farsi male, le linee dell'utente. Tutto in punti di classifica.
   Non conosce la pagina né il salvataggio: riceve da Campo il quadro della partita (vedi decidi). */
var Staff=(function(E,Rosa,Stat){
"use strict";
var PASSO=.05;      /* quanto è fine il conto del tempo che resta: circa 4 minuti */
var DOPO=.055;      /* distanza tra un controllo e il successivo, circa 5 minuti */
var PUNTO=.045;     /* punti di classifica per ogni punto interno di attacco e difesa in una gara intera */
var MINIMO=.002;    /* sotto questo guadagno un cambio non si fa */
var ATTESA=.001;       /* aspettare lascia aperte altre scelte: si cambia adesso solo se rimandare di cinque minuti costa più di così */
var TORNA=.06;      /* chi torna all'atteggiamento normale vuole il modulo di partenza: lo si propone anche se costa fino a tanto */
var LEGGE=.45;      /* punti di livello letti in ogni voto sopra o sotto la media dei compagni */
var GARE_FERMO=4.5; /* gare saltate in media per un infortunio */
var N=8;            /* scarto massimo considerato */

/* ---- linee dell'utente (W.mio.regole) ----
   Sono pesi o vincoli della stessa valutazione, quindi si sommano. In che ordine prevalgono: infortuni ed espulsioni; pochi (cede solo a rimonta e a chi gioca male); fisso (rimonta e vantaggio restano uomo per uomo, lo applica Campo); le altre si sommano.
   giovani: "sicuro" (predefinito: avanti di due) | "puo" (non sotto, se non è lontano da chi esce) | "punta" (uno quasi sempre); cresci: fino a due id, hanno la precedenza. Un giovane entra solo in tempo per avere un voto.
   pochi, male, riposo, sotto, avanti, tieni (Campo), fisso (Campo), posto: "mai" | "secondo" | "si" */
var PESI={pochi:4, male:.03, giovani:.05, puo:.03, punta:.12, cresci:.05, riposo:5, scarto:.012, finale:.012, adatta:.012};
var FINALE=.605; /* 60' */

function min(o,t){return o.min(t)}
/* ---- forza nel tempo ----
   La stanchezza entra in modo lineare in Rosa.forzaDa: basta un conto da riposati e poi si toglie quella di ciascuno */
function profilo(o,S){
  var f=o.forza(S),wa=0,wd=0;S.t.forEach(function(x){wa+=Rosa.PA[x[1]];wd+=Rosa.PD[x[1]]});
  S.t.forEach(function(x){if(x[1]!=="P"&&!(x[2]>=o.t)){var q=lettura(o,x[0]);f[0]+=q*Rosa.PA[x[1]]/11/.3;f[1]+=q*Rosa.PD[x[1]]/11/.3}});
  return {a:f[0],d:f[1],m:S.m,e:o.attese?o.attese(S,o.att):null,l:S.t.filter(function(x){return x[1]!=="P"}).map(function(x){return [Rosa.PA[x[1]]/wa/.3,Rosa.PD[x[1]]/wd/.3,o.I[x[0]],x[2]]})};
}
/* n = tratto: la stanchezza di un uomo in quel tratto è la stessa per tutte le mosse dello stesso controllo, e si calcola una volta (o.F) */
function forzaA(o,p,t,k,n){
  var a=p.a,d=p.d,i,x,q,c,l=p.l;for(i=0;i<l.length;i++){x=l[i];q=0;
    if(x[3]<t){c=x[4]||(x[4]=stanchezze(o,x[2],x[3]));q=c[n];if(q!==q)q=c[n]=o.fiato(x[2],x[3],t)}
    q-=k;a-=x[0]*q;d-=x[1]*q}
  if(p.e){i=p.e(t);a+=i[0];d+=i[1]}return [a,d];
}
function stanchezze(o,g,da){for(var i=0;i<o.F.length;i++)if(o.F[i].g===g&&o.F[i].da===da)return o.F[i].q;var q=new Float64Array(o.G.length).fill(NaN);o.F.push({g:g,da:da,q:q});return q}
/* i tratti di tempo che restano, uguali per tutte le mosse dello stesso controllo */
function griglia(o){
  if(o.G)return o.G;var G=[],n=Math.max(1,Math.ceil((o.fine-o.t)/PASSO)),h=(o.fine-o.t)/n,i;
  for(i=0;i<n;i++){var t=o.t+(i+.5)*h;G.push({t:t,h:h,k:o.tipico(t),c:[]});for(var d=-N;d<=N;d++)G[i].c.push(o.ATT[o.cpu(d+(o.prima||0),t)])} /* c = atteggiamento dell'avversaria per ogni scarto */
  /* ritmi base per scarto: [mio, suo] */
  o.R=[];for(i=-N;i<=N;i++){var r=E.ritmi({lh:o.lm,la:o.ls},Math.max(i,0),Math.max(-i,0),1,1);o.R.push(r)}
  o.F=[];return o.G=G;
}
/* quanto vale finire con lo scarto d */
function esito(o,d){
  var x=d+(o.prima||0);
  if(o.coppa==="secca")return x>0?3:x<0?0:o.pari;
  if(o.coppa==="andata")return 1.5+1.5*Math.tanh(.62*d);
  return x>0?3:x===0?1:0;
}
/* atteggiamento ipotizzato da qui alla fine: quello scelto finché il risultato non cambia segno, poi normale */
function mio(o,att,d){return att==="e"||(d>0)===(o.d>0)&&(d<0)===(o.d<0)?att:"e"}
/* punti attesi con i profili p (fino al tempo ts) e q (dopo), con l'atteggiamento att */
function punti(o,att,p,q,ts){
  var G=griglia(o),V=[],M=[],i,d,W,k=0,zp=o.scontro(p.m),zq=q?o.scontro(q.m):0;
  for(d=-N;d<=N;d++){V.push(esito(o,d));M.push(o.ATT[mio(o,att,d)])}
  if(o.q&&o.fine===1){W=V.slice();for(d=-1;d<=1;d++){if(o.q>0&&d<=0)W[d+N]+=o.q*(V[d+N+1]-V[d+N]);if(o.q<0&&d>=0)W[d+N]-=o.q*(V[d+N-1]-V[d+N])}V=W}
  for(i=G.length-1;i>=0;i--){
    var g=G[i],x=q&&g.t>=ts?q:p,f=forzaA(o,x,g.t,g.k,i),z=x===p?zp:zq,km=Math.exp((f[0]-o.avv[1]+z)/40),ks=Math.exp((o.avv[0]-f[1]-z)/40);
    W=new Array(2*N+1);
    for(d=-N;d<=N;d++){
      var A=M[d+N],c=g.c[d+N],r=o.R[d+N],rm=r[0]*km*A[0]*c[1],rs=r[1]*ks*A[1]*c[0],R=rm+rs,e=(1-Math.exp(-R*g.h))/R;
      k=V[d+N];W[d+N]=k+(d<N?rm*e*(V[d+N+1]-k):0)+(d>-N?rs*e*(V[d+N-1]-k):0);
    }
    V=W;
  }
  return V[Math.max(-N,Math.min(N,o.d))+N];
}
/* ---- la prossima gara ---- */
/* punti che costa far giocare g da "da" fino alla fine invece di toglierlo adesso: Condizione alla prossima gara e rischio di farsi male.
   Conta solo ciò che si può ancora risparmiare. Negli infortuni del gioco il rischio è dei titolari */
function fatica(o,g,da,titolare){
  var c=Rosa.condizione(g),s=Rosa.sforzo(g),gia=da<o.t?(o.min(o.t)-o.min(da))/Stat.DUR:0,resta=(o.min(o.fine)-o.min(o.t))/Stat.DUR,x=0;
  if(o.poi>0){x=dopo(g,c-s*(gia+resta),o.poi)-dopo(g,c-s*gia,o.poi)}
  var m=titolare?Rosa.rischio(g)*resta*GARE_FERMO*3:0; /* 3 = punti di livello tra lui e chi lo sostituisce */
  return (x*(o.linee.riposo&&Math.abs(o.d+(o.prima||0))>=2?PESI.riposo:1)+m)*PUNTO*.3;
}
/* punti di livello che mancheranno a g, finita la gara con Condizione c, dopo n mezze settimane */
function dopo(g,c,n){var q={},k;for(k in g)q[k]=g[k];delete q.i;q.c=Math.max(0,Math.min(100,c));var R={g:[q]};for(k=0;k<n&&k<8;k++)Rosa.riposo(R);return Rosa.calo(q)}

/* ---- mosse possibili ----
   {l: [{i, g, p, m}], S: squadra dopo}: i = posto di chi esce, g = chi entra (assente: si sposta chi c'è), p = reparto, m = modulo nuovo */
function conti(S){var k={D:0,C:0,A:0};S.t.forEach(function(x){if(x[1]!=="P")k[x[1]]++});return k}
/* l = codice del posto, se si sa: nei posti specializzati chi è perfetto conta come nel suo ruolo */
function sa(o,g,p,l){if(l&&Rosa.tipo(p,l)){var c=Rosa.come(g,p,l);if(c===""||c==="lato"||c==="adatta"&&o.linee.posto!=="mai")return true}return g.r===p||g.r2===p&&o.linee.posto!=="mai"||o.linee.posto==="si"&&g.r!=="P"}
function puo(o,S,x){return x[1]!=="P"&&!(x[2]>0)} /* chi è entrato non esce, il portiere solo per infortunio o rosso */
/* livello di oggi di g in quel posto */
function lv(o,g,p,l){return Rosa.oggi(g,p,l)}
function uomoPerUomo(o){
  var c=[];o.S.t.forEach(function(x,i){if(!puo(o,o.S,x))return;var g=o.I[x[0]],v=lv(o,g,x[1],x[3])-o.fiato(g,x[2],o.fine);
    o.B.forEach(function(b){if(sa(o,b,x[1],x[3])&&lv(o,b,x[1],x[3])>v-Math.max(o.linee.posto==="si"?4:1,(giovane(o,b)||{p:0}).p))c.push([{i:i,g:b,p:x[1]}])})}); /* chi resterebbe sotto anche al 90' non si guarda */
  return c;
}
/* passaggi a un altro modulo con uno o due uomini, nel verso dell'atteggiamento */
function diModulo(o){
  var S=o.S,K=conti(S),M=Rosa.MODULI,c=[],n=K.D+K.C+K.A;if(n<8)return c;
  o.mete.forEach(function(m){
    var su=[],giu=[];["D","C","A"].forEach(function(r){for(var j=K[r];j<M[m][r];j++)su.push(r);for(j=M[m][r];j<K[r];j++)giu.push(r)});
    if(!giu.length||giu.length>2)return;if(o.att==="o"){su.reverse();giu.reverse()}if(n<10)su=su.slice(0,giu.length);if(su.length!==giu.length||S.r<0)return;if(o.att==="o"&&(su.indexOf("D")>=0||giu.indexOf("A")>=0))return; /* per attaccare: mai un difensore in più o una punta in meno, nemmeno in dieci */
    var passi=giu.map(function(da,j){return uno(da,su[j],m)});
    if(passi.length===1)passi[0].forEach(function(x){c.push([con(x,m)])});
    else passi[0].slice(0,4).forEach(function(x){passi[1].slice(0,4).forEach(function(y){if(x.i===y.i||x.g&&x.g===y.g)return;if(x.g||y.g)c.push([con(x),con(y,m)])})});
  });
  function con(x,m){var y={i:x.i,p:x.p};if(x.g)y.g=x.g;if(m)y.m=m;return y}
  function nel(g,m,p){return Rosa.POSTI[m].reduce(function(b,x){return x.p===p?Math.max(b,lv(o,g,p,x.l)):b},-1e9)}
  /* chi passa il posto da un reparto all'altro: i migliori scambi */
  function uno(da,a,m){var l=[];S.t.forEach(function(x,i){if(x[1]!==da)return;var g=o.I[x[0]],q=lv(o,g,da,x[3])-o.fiato(g,x[2],o.t);
      if(puo(o,S,x)&&S.r>0)o.B.forEach(function(b){if(sa(o,b,a))l.push({i:i,g:b,p:a,v:nel(b,m,a)-q})});
      if(sa(o,g,a))l.push({i:i,p:a,v:nel(g,m,a)-o.fiato(g,x[2],o.t)-q})});
    return l.sort(function(x,y){return y.v-x.v}).slice(0,8)}
  return c;
}
/* quanto si crede che uno stia rendendo in più o in meno del suo valore, dal voto rispetto ai compagni: è un indizio, non una misura */
function lettura(o,id){
  if(!o.voto)return 0;if(!o.V){var s=0,n=0;o.V={};o.S.t.forEach(function(x){var v=o.voto(x[0]);if(v!==null){s+=v;n++}});o.Vm=n?s/n:6}
  if(o.V[id]===undefined){var v=o.voto(id);o.V[id]=v===null?0:Math.max(-2,Math.min(2,LEGGE*(v-o.Vm)*Math.min(1,.4+o.t)))}return o.V[id];
}
function male(o,id){var v=o.voto?o.voto(id):null;return !!o.linee.male&&v!==null&&(v<=4||v<=5&&lettura(o,id)<=-LEGGE)}
/* giovani: quanto vale far entrare g, e quanti punti di livello si accetta di perdere. null = non è il momento */
var GIOV=23, VOTO=19; /* età massima; minuti che servono per il voto */
function giovane(o,g){
  var L=o.linee,D=o.d+(o.prima||0),k=L.giovani||"sicuro",mio=(L.cresci||[]).indexOf(g.id)>=0,b=0,p=0;
  if(g.eta>GIOV||g.r==="P"||o.t<.5||o.min(o.fine)-o.min(o.t)<VOTO||L.sotto&&D<0&&o.t>=FINALE-1e-9)return null;
  if(D>=2){b=PESI.giovani;p=12}
  else if(k==="punta"&&o.t>.54){var gia=o.S.t.some(function(x){return x[2]>0&&o.I[x[0]].eta<=GIOV});b=gia&&!mio?PESI.puo/2:PESI.punta;p=gia&&!mio?5:12}
  else if(k==="puo"&&D>=0&&o.t>.59){b=PESI.puo;p=6}else return null;
  return {b:b+(mio?PESI.cresci:0),p:p+(mio?4:0),mio:mio};
}
/* bonus (+) o costo (-) delle linee per una mossa; null = vietata */
function linee(o,l){
  var L=o.linee,b=0,i,x,g,y,modulo=l.some(function(z){return z.m}),D=o.d+(o.prima||0),tardi=o.t>=FINALE-1e-9,rim=L.sotto&&tardi&&D<0,tie=L.avanti&&tardi&&D>0;
  for(i=0;i<l.length;i++){x=l[i];if(!x.g)continue;y=o.S.t[x.i];g=o.I[y[0]];var m=male(o,g.id);
    if(o.t<o.META&&!m&&o.S.t.length===11&&!o.chiesto)return null;
    if(L.pochi&&!modulo&&!m&&!rim&&o.fiato(g,y[2],o.t)<PESI.pochi)return null;
    if(m)b+=PESI.male;
    var G=giovane(o,x.g);if(G)b+=G.b;
    if((L.cresci||[]).indexOf(g.id)>=0&&!rim)b-=PESI.cresci; /* chi deve crescere resta in campo */
    if(L.riposo&&Math.abs(D)>=2&&tardi)b+=PESI.scarto*(1+Math.max(0,Math.min(2,(g.v-o.medio)/5)))+.6*Rosa.rischio(g);
    if((rim||tie)&&x.p===y[1])b+=PESI.finale*Math.max(-1,Math.min(1,(rim?1:-1)*(Rosa.taglio(x.g,x.p)-Rosa.taglio(g,x.p))/12));
    if(L.posto==="si"&&x.p!==x.g.r&&x.p!==x.g.r2&&!Rosa.sa(x.g,x.p,y[3])&&o.fiato(g,y[2],o.t)>=2)b+=PESI.adatta;
    if(rim)b+=.003}
  return b;
}
/* valore di una mossa in confronto a non fare nulla: {v: adesso, dopo: aspettando il prossimo controllo, S, l} */
function valuta(o,l){
  var b=linee(o,l);if(b===null)return null;
  var S=o.fai(l,o.t),k=l.filter(function(x){return x.g}),c=b;
  k.forEach(function(x){var y=o.S.t[x.i];c+=fatica(o,o.I[y[0]],y[2],!y[2])-fatica(o,x.g,o.t,false)});
  if(k.length)c-=scorta(o,o.S.r-k.length)-scorta(o,o.S.r);
  var v=punti(o,o.att,profilo(o,S))+c-o.base,w=-9;
  if(!o.chiesto&&o.fine-o.t>DOPO*1.5){var t=o.t+DOPO;w=punti(o,o.att,o.p0,profilo(o,o.fai(l,t)),t)+c*(1-DOPO/(o.fine-o.t))-o.base}
  return {v:v,dopo:w,l:l,S:S};
}
/* quanto si rischia restando con r cambi: la probabilità di averne bisogno di più per infortunio, per quanto costa finire in dieci */
function scorta(o,r){
  if(r>2)return 0;if(o.L10===undefined){
    var s=0;o.S.t.forEach(function(x){if(!x[2])s+=Rosa.rischio(o.I[x[0]])});o.L=s*(o.fine-o.t);
    var p={a:o.p0.a+40*Math.log(.55),d:o.p0.d-40*Math.log(1.45),m:o.p0.m,e:o.p0.e,l:o.p0.l};o.L10=.5*Math.max(0,o.base-punti(o,o.att,p)); /* a metà del tempo che resta, in media */
  }
  var P=0,q=Math.exp(-o.L),k;for(k=0;k<=r;k++){P+=q;q*=o.L/(k+1)}return (1-P)*o.L10;
}
function prepara(o){o.linee=o.linee||{};o.G=null;o.V=null;o.medio=o.S.t.reduce(function(s,x){return s+o.I[x[0]].v},0)/o.S.t.length;delete o.L10;o.p0=profilo(o,o.S);o.base=punti(o,o.att,o.p0);return o}

/* ---- la decisione ----
   o = {S, I, B: chi può entrare, t, fine: 1 o 4/3, d: scarto della gara, prima: scarto dell'andata, coppa: ""|"secca"|"andata", lm, ls: ritmi, q: gol decisivo, avv: [attacco, difesa] dell'avversaria adesso,
        att, ATT, cpu(d,t), scontro(m), forza(S), fai(l,t), fiato(g,da,t), tipico(t), min(t), am: ammoniti, voto(id), poi: mezze settimane fino alla prossima gara,
        mete: moduli ammessi, linee, tieni: cambi da lasciare, chiesto: proposta all'utente (non si può aspettare)}
   Restituisce null (nessun cambio) o {l, v, S, perche} */
function decidi(o){
  prepara(o);var S=o.S,c=[],r=S.r-(o.tieni||0);
  if(r>0)c=uomoPerUomo(o);
  if(o.mete&&o.mete.length)c=c.concat(diModulo(o).filter(function(l){return l.filter(function(x){return x.g}).length<=r}));
  var z=[];c.forEach(function(l){var x=valuta(o,l);if(x)z.push(x)});if(!z.length)return null;
  z.sort(function(a,b){return Math.max(b.v,b.dopo)-Math.max(a.v,a.dopo)});
  /* i cambi rimasti vanno agli uomini dove servono di più: chi viene dopo in graduatoria non li consuma */
  var posti={},n=0,b=null;
  z.forEach(function(x){var i=x.l[0].i;if(!x.l[0].m&&!posti[i]){posti[i]=1;n++}x.n=x.l[0].m||x.l.length>1?0:n;});
  z.forEach(function(x){if(x.n>Math.max(1,r)||x.v<MINIMO||!o.chiesto&&x.v<=x.dopo+ATTESA)return;if(!b||x.v>b.v)b=x});
  /* chi torna all'equilibrio o passa all'attacco vuole prima di tutto l'assetto: il modulo passa davanti al cambio uomo per uomo, se non costa troppo */
  if(o.chiesto&&(o.att==="e"||o.att==="o")&&o.mete&&o.mete.length){var u=z.filter(function(x){return x.l[x.l.length-1].m}).sort(function(x,y){return y.v-x.v})[0];if(u&&u.v>-TORNA)b=u}
  if(!b)return null;
  /* il doppio cambio: il secondo si valuta insieme al primo */
  if(o.chiesto&&b.l.length===1&&b.l[0].g&&r>1){
    z.slice(0,12).forEach(function(y){if(y.l.length>1||y.l[0].m||!y.l[0].g||y.l[0].i===b.l[0].i||y.l[0].g===b.l[0].g||b.due)return;
      var x=valuta(o,[b.l[0],y.l[0]]);if(x&&x.v>b.v+3*MINIMO){x.due=1;b=x}})}
  b.perche=perche(o,b);return b;
}
/* il motivo principale: solo fatti che si vedono, mai un effetto previsto */
function perche(o,b){
  var x=b.l[b.l.length-1],y=o.S.t[x.i],g=o.I[y[0]],D=o.d+(o.prima||0),n=["zero","uno","due","tre"][Math.min(3,Math.abs(D))]+(Math.abs(D)>3?" o più":""),ris=D<0?"sotto di "+n:D>0?"avanti di "+n:"in parità",L=o.linee;
  if(b.l.some(function(z){return z.m}))return ris;
  if(male(o,g.id))return "voto "+o.voto(g.id);
  if(o.fiato(g,y[2],o.t)>=1.5)return "stanco";if(Rosa.condizione(g)<85)return "poco riposato";
  var G=giovane(o,x.g);if(G)return G.mio?"giovane da far crescere":"spazio a un giovane";if(L.riposo&&Math.abs(D)>=2)return ris;
  if(lettura(o,g.id)<=-LEGGE)return "voto "+o.voto(g.id);
  return lv(o,x.g,x.p,y[3])>lv(o,g,y[1],y[3])?"valore più alto":ris;
}
return {decidi:decidi,punti:function(o,att){prepara(o);return punti(o,att,o.p0)},PESI:PESI,config:function(o){if("ATTESA" in o)ATTESA=o.ATTESA;if("MINIMO" in o)MINIMO=o.MINIMO}};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./rosa.js"):Rosa,typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat);
if(typeof module!=="undefined")module.exports=Staff;
