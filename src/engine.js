var Engine=(function(){
"use strict";
var SC=40, RHO=-0.08, NCORR=0, TRAIL=1.2, WAITK=1.3, MAXG=10, SIGMA=4, SAT=18, NOISE=0.15, EASE=0.72, EASE_K=6, W_Q=0.60, BETA=1.15;

function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function pois(k,l){var p=Math.exp(-l);for(var i=1;i<=k;i++)p*=l/i;return p}

/* qualità: probabilità (con segno, + per la squadra di casa) di un gol decisivo nelle partite in bilico.
   Usa solo la differenza tra qualità e forza dai gol: il livello della lega è già in attacco e difesa. */
function edge(H,A){
  var q=2*W_Q*((H.qr||0)-(A.qr||0))/SC;
  return Math.max(-0.5,Math.min(0.5,BETA*q));
}
/* gol attesi: forze assolute (livello + scarto) sulla scala 40 = fattore e */
function expected(H,A,opt){
  opt=opt||{};
  var mu=opt.mu, r=opt.neutral?1:opt.homeRatio;
  var lh=mu*Math.sqrt(r)*Math.exp((H.attAbs-A.difAbs)/SC);
  var la=mu/Math.sqrt(r)*Math.exp((A.attAbs-H.difAbs)/SC);
  return [Math.max(.03,SAT*Math.tanh(lh/SAT)),Math.max(.03,SAT*Math.tanh(la/SAT))];
}
/* limite di gol considerato: cresce con i gol attesi, così non c'è un tetto fisso */
function gmax(l){return Math.max(MAXG,Math.ceil(l+6*Math.sqrt(l)+4))}
function pmf(l,M){var a=[Math.exp(-l)];for(var i=1;i<=M;i++)a.push(a[i-1]*l/i);return a}
function tau(i,j,lh,la){if(i>1||j>1)return 1;if(i===0&&j===0)return 1-lh*la*RHO;if(i===0)return 1+lh*RHO;if(j===0)return 1+la*RHO;return 1-RHO}
/* matrice punteggi Dixon-Coles (non normalizzata) aggiunta a acc con peso w */
function addMatrix(acc,lh,la,w){
  var MH=gmax(lh),MA=gmax(la),ph=pmf(lh,MH),pa=pmf(la,MA),s=0,i,j,tmp=[];
  for(i=0;i<=MH;i++){tmp.push([]);for(j=0;j<=MA;j++){var p=tau(i,j,lh,la)*ph[i]*pa[j];if(p<0)p=0;tmp[i].push(p);s+=p}}
  for(i=0;i<=MH;i++){if(!acc[i])acc[i]=[];for(j=0;j<=MA;j++)acc[i][j]=(acc[i][j]||0)+w*tmp[i][j]/s}
  return acc;
}
/* fattore casuale della singola partita: moltiplicatore lognormale di media 1 sui gol attesi */
function noiseMul(rng,s){var u=1-rng(),v=rng();return Math.exp(s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)-s*s/2)}
/* estrae un risultato simulando la partita gol per gol.
   Chi è avanti di più di 2 reti rallenta: il suo ritmo si moltiplica per EASE a ogni gol di vantaggio in più.
   La correzione Dixon-Coles sui punteggi bassi è applicata per accettazione/rifiuto. */
function sampleScore(lh,la,rng,noise,ease,qEdge){
  var s=noise===undefined?NOISE:noise, E0=ease===undefined?EASE:ease;
  if(s>0){ /* fattore casuale: una parte comune alla partita (ritmo) e una parte propria di ciascuna squadra */
    var z0=gauss(rng),c=Math.sqrt(NCORR),c1=Math.sqrt(1-NCORR);
    lh*=Math.exp(s*(c*z0+c1*gauss(rng))-s*s/2); la*=Math.exp(s*(c*z0+c1*gauss(rng))-s*s/2);}
  /* il rallentamento si attenua quando i gol attesi sono altissimi: contro dilettanti si continua a segnare */
  function easeFor(l){return 1-(1-E0)/(1+(l/EASE_K)*(l/EASE_K))}
  var eh=easeFor(lh), ea=easeFor(la);
  var tmax=Math.max(1,1-lh*la*RHO,1-RHO,1+lh*RHO,1+la*RHO);
  for(var tries=0;tries<50;tries++){
    var t=0,gh=0,ga=0;
    while(true){
      var L=gh-ga, rh=L>2?lh*Math.pow(eh,L-2):lh, ra=-L>2?la*Math.pow(ea,-L-2):la;
      /* chi è sotto di uno o due gol spinge e segna di più */
      if(L<0&&L>=-2)rh*=TRAIL; else if(L>0&&L<=2)ra*=TRAIL;
      var R=rh+ra;
      t+=(WAITK===1?-Math.log(1-rng()):gammaS(WAITK,rng)/WAITK)/R; if(t>1)break;
      if(rng()*R<rh)gh++;else ga++;
    }
    var tv=tau(gh,ga,lh,la); if(tv<0)tv=0;
    if(rng()*tmax<=tv)return decisive(gh,ga,qEdge,rng);
  }
  return decisive(gh,ga,qEdge,rng);
}
/* ---- partita a tratti ----
   Stesso modello di sampleScore, ma con lo stato portato avanti: a ogni tratto si simula tutto il resto della partita
   (con la stessa accettazione Dixon-Coles sul punteggio finale) e si tiene solo la parte fino alla pausa.
   Senza interventi la distribuzione dei risultati è identica a quella di sampleScore. Tempo da 0 a 1. */
function liveInizio(lh,la,rng,qEdge){
  var s=NOISE;lh*=noiseMul(rng,s);la*=noiseMul(rng,s);
  return {lh:lh,la:la,q:qEdge||0,t:0,u:0,gh:0,ga:0,fine:false};
}
function ritmi(st,gh,ga,kh,ka){
  function easeFor(l){return 1-(1-EASE)/(1+(l/EASE_K)*(l/EASE_K))}
  var L=gh-ga,rh=st.lh*kh,ra=st.la*ka;
  if(L>2)rh*=Math.pow(easeFor(st.lh),L-2);else if(-L>2)ra*=Math.pow(easeFor(st.la),-L-2);
  if(L<0&&L>=-2)rh*=TRAIL;else if(L>0&&L<=2)ra*=TRAIL;
  return [rh,ra];
}
/* attesa del prossimo gol sapendo che ne è già trascorsa una parte u */
function attesa(u,rng){for(var i=0;i<200;i++){var g=WAITK===1?-Math.log(1-rng()):gammaS(WAITK,rng)/WAITK;if(g>u)return g}return u-Math.log(1-rng())/WAITK}
/* avanza fino a t1 o al primo gol. kh, ka = effetto delle scelte sui ritmi di casa e ospiti. Restituisce "h", "a" o "" */
function liveAvanti(st,t1,rng,kh,ka){
  if(st.fine)return"";
  var lh=st.lh,la=st.la,tmax=Math.max(1,1-lh*la*RHO,1-RHO,1+lh*RHO,1+la*RHO),primo=null;
  for(var k=0;k<50;k++){
    var t=st.t,u=st.u,gh=st.gh,ga=st.ga;primo=null;
    while(true){
      var r=ritmi(st,gh,ga,kh,ka),R=r[0]+r[1];t+=(attesa(u,rng)-u)/R;if(t>1)break;
      var chi=rng()*R<r[0]?"h":"a";if(chi==="h")gh++;else ga++;u=0;if(!primo)primo={t:t,chi:chi};}
    var tv=Math.max(0,tau(gh,ga,lh,la));if(rng()*tmax<=tv)break;
  }
  if(primo&&primo.t<=t1){st.t=primo.t;st.u=0;if(primo.chi==="h")st.gh++;else st.ga++;return primo.chi}
  var q=ritmi(st,st.gh,st.ga,kh,ka);st.u+=(q[0]+q[1])*(t1-st.t);st.t=t1;return"";
}
/* recupero: il gol decisivo della squadra con più qualità */
function liveRecupero(st,rng){
  var x=decisive(st.gh,st.ga,st.q,rng),chi=x[0]>st.gh?"h":x[1]>st.ga?"a":"";st.gh=x[0];st.ga=x[1];st.fine=true;return chi;
}
/* gol decisivo: se la partita è pari o con un gol di scarto, la squadra con più qualità può segnare ancora */
function decisive(gh,ga,q,rng){
  if(!q||Math.abs(gh-ga)>1)return[gh,ga];
  if(rng()<Math.abs(q)){if(q>0&&gh<=ga)gh++;else if(q<0&&ga<=gh)ga++;}
  return[gh,ga];
}
/* attesa tra un gol e l'altro: Gamma di media 1 (forma k>1 = gol più regolari di un Poisson puro) */
function gammaS(k,rng){var d=k-1/3,c=1/Math.sqrt(9*d);while(true){var x,v;do{x=gauss(rng);v=1+c*x}while(v<=0);v=v*v*v;var u=rng();
  if(u<1-0.0331*x*x*x*x||Math.log(u)<0.5*x*x+d*(1-v+Math.log(v)))return d*v}}
function gauss(rng){var u=1-rng(),v=rng();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)}
/* forma stagionale: ogni squadra oscilla attorno alla sua forza per tutta la stagione */
function seasonForm(teams,rng,sigma){
  var sg=sigma===undefined?SIGMA:sigma;
  return teams.map(function(t){var c={};for(var k in t)c[k]=t[k];
    c.fa=sg*gauss(rng);c.fd=sg*gauss(rng);c.attAbs=t.attAbs+c.fa;c.difAbs=t.difAbs+c.fd;return c});
}
/* ---- passaggio da una stagione alla successiva ----
   La forza complessiva (stessi pesi dell'Overall) si avvicina al blasone di una quota PULL e riceve una scossa casuale;
   il blasone segue lentamente la forza. Stile (attacco contro difesa) e "punti oltre i gol" durano poco: si rinnovano quasi del tutto. */
var PULL=0.05, SHOCK=3.4, B_LENTO=0.03, STILE=0.7, SD_STILE=2.5, SD_QR=1.0;
function forza(t){return (1-W_Q)*(t.attAbs+t.difAbs)/2+W_Q*t.qualAbs}
function evolve(t,rng,o){
  o=o||{};var c={},k;for(k in t)c[k]=t[k];
  var pull=o.PULL===undefined?PULL:o.PULL,sh=o.SHOCK===undefined?SHOCK:o.SHOCK,bl=o.B_LENTO===undefined?B_LENTO:o.B_LENTO;
  var s=forza(t),b=t.blas===undefined?s:t.blas,r=Math.sqrt(1-STILE*STILE);
  var s1=s+pull*(b-s)+sh*gauss(rng);
  var st=STILE*(t.attAbs-t.difAbs)/2+r*SD_STILE*gauss(rng),qr=STILE*(t.qr||0)+r*SD_QR*gauss(rng);
  var g=s1-W_Q*qr; /* media di attacco e difesa: qualità = g + qr, così la forza complessiva resta s1 */
  c.attAbs=g+st;c.difAbs=g-st;c.qr=qr;c.qualAbs=g+qr;c.blas=b+bl*(s-b);
  return c;
}
/* quanto ogni squadra ha fatto meglio (+) o peggio (-) di quanto diceva la sua forza, a parità di campionato: punti a partita al netto della forza, media 0 e deviazione 1.
   Essere forti non basta per salire: conta solo la sorpresa, così chi vince da favorito non si rafforza ancora */
function sorpresa(forze,punti){
  var n=forze.length,i,mf=0,mp=0,a=0,b=0,o=[],s=0;for(i=0;i<n;i++){mf+=forze[i]/n;mp+=punti[i]/n}
  for(i=0;i<n;i++){a+=(forze[i]-mf)*(punti[i]-mp);b+=(forze[i]-mf)*(forze[i]-mf)}
  for(i=0;i<n;i++){o.push(punti[i]-mp-(b?a/b:0)*(forze[i]-mf));s+=o[i]*o[i]/n}s=Math.sqrt(s)||1;
  return o.map(function(x){return Math.max(-2.2,Math.min(2.2,x/s))});
}
/* sposta di d la forza di una squadra e il suo blasone: tiene fermo il livello medio di un paese, che altrimenti deriva negli anni */
function sposta(t,d){t.attAbs+=d;t.difAbs+=d;t.qualAbs+=d;if(t.blas!==undefined)t.blas+=d;return t}
/* probabilità di una partita: 40.000 simulazioni con seme fisso, così il risultato mostrato è stabile */
function outcome(lh,la,noise,qEdge){
  var rng=mulberry32(20261013),N=40000,p1=0,px=0,p2=0,cnt={},gh=0,ga=0;
  for(var i=0;i<N;i++){var sc=sampleScore(lh,la,rng,noise,undefined,qEdge);gh+=sc[0];ga+=sc[1];
    if(sc[0]>sc[1])p1++;else if(sc[0]===sc[1])px++;else p2++;var k=sc[0]+"-"+sc[1];cnt[k]=(cnt[k]||0)+1}
  var top=Object.keys(cnt).map(function(k){var p=k.split("-");return[+p[0],+p[1],cnt[k]/N]}).sort(function(a,b){return b[2]-a[2]});
  return {p1:p1/N,px:px/N,p2:p2/N,top:top.slice(0,5),gh:gh/N,ga:ga/N};
}

/* calendario di andata e ritorno con alternanza casa/fuori: metodo del cerchio, con la squadra fissa che alterna a ogni giornata e
   le altre che alternano secondo il posto in cui si trovano. Al massimo tre di fila in casa o fuori, e solo al passaggio tra andata e ritorno. Il ritorno ripete l'andata a campi invertiti */
function schedule(n,rng){
  var i,r,arr=[];for(i=0;i<n;i++)arr.push(i);
  for(i=n-1;i>0;i--){var j=Math.floor(rng()*(i+1));var t=arr[i];arr[i]=arr[j];arr[j]=t}
  var and=[];
  for(r=0;r<n-1;r++){var g=[];
    for(i=0;i<n/2;i++){var h=arr[i],a=arr[n-1-i];if((i?i:r)%2===1){var x=h;h=a;a=x}g.push({h:h,a:a})}
    and.push(g);arr=[arr[0],arr[n-1]].concat(arr.slice(1,n-1));}
  return and.concat(and.map(function(g){return g.map(function(m){return{h:m.a,a:m.h}})}));
}

/* ---- formule del campionato (leagues.js, formula) ----
   niente    andata e ritorno
   "quattro" tutti contro tutti quattro volte (10 squadre, 36 giornate)
   "cinque"  tutti contro tutti cinque volte (8 squadre, 35 giornate)
   "tregiri" tre giri, poi prime sei e ultime sei con una gara sola tra loro (12 squadre, 33 + 5)
   "poule"   andata e ritorno, poi quattro gironi da 4 secondo la classifica, andata e ritorno (16 squadre, 30 + 6)
   "seiotto" andata e ritorno, poi le prime sei andata e ritorno e le ultime otto una gara sola (14 squadre, 26 + 10; le otto finiscono dopo 33)
   "gironi"  due gironi da 15: 28 gare nel girone e 6 contro l'altro (30 squadre, 34), poi i playoff per il titolo con le prime otto di ognuno (world.js)
   I punti della prima fase restano interi. gr = girone di ogni squadra: dall'inizio per "gironi", dalla fase finale per le altre */
var FORME={quattro:{fine:0},cinque:{fine:0},tregiri:{gr:[6,6],giri:1,fine:5},poule:{gr:[4,4,4,4],giri:2,fine:6},seiotto:{gr:[6,8],giri:2,ultimo:1,fine:10},gironi:{fine:0}};
/* giornate della prima fase, in tutto, e gare giocate in media da una squadra */
function prima(n,f){return f==="quattro"?4*(n-1):f==="cinque"?5*(n-1):f==="tregiri"?3*(n-1):f==="gironi"?34:2*(n-1)}
function giornate(n,f){return prima(n,f)+(f?FORME[f].fine:0)}
function gareMedie(n,f){return f==="seiotto"?prima(n,f)+(6*10+8*7)/14:giornate(n,f)}
function andata(ids,rng){var c=schedule(ids.length,rng);return c.slice(0,ids.length-1).map(function(g){return g.map(function(m){return {h:ids[m.h],a:ids[m.a]}})})}
function rovescia(c){return c.map(function(g){return g.map(function(m){return {h:m.a,a:m.h}})})}
/* calendario: le giornate della fase finale restano vuote finché non si conoscono le squadre (fineFase) */
function calendario(n,f,rng,gr){
  var c,i;
  if(f==="gironi")c=dueGironi(gr,rng);
  else{c=schedule(n,rng);if(f==="quattro"||f==="cinque")c=c.concat(schedule(n,rng));if(f==="cinque")c=c.concat(schedule(n,rng).slice(0,n-1));if(f==="tregiri")c=c.concat(schedule(n,rng).slice(0,n-1))}
  for(i=c.length;i<giornate(n,f);i++)c.push([]);return c;
}
/* gironi di numero dispari: a ogni giornata riposa una squadra per girone, e le due giocano tra loro. In più quattro giornate tutte contro l'altro girone */
function dueGironi(gr,rng){
  var G=[0,1].map(function(k){var ids=[];gr.forEach(function(x,i){if(x===k)ids.push(i)});var rip=[],m=ids.length;
    var c=andata(ids.concat(-1),rng).map(function(g){return g.filter(function(x){if(x.h>=0&&x.a>=0)return true;rip.push(x.h<0?x.a:x.h);return false})});return {c:c,r:rip,m:m}}),
    A=G[0],B=G[1],m=A.m,o=[],r;
  function tra(i,s){var a=A.r[i],b=B.r[(i+s)%m];return s%2?{h:b,a:a}:{h:a,a:b}}
  for(r=0;r<m;r++)o.push(A.c[r].concat(B.c[r],tra(r,0)));
  for(var s=2;s<6;s++){var g=[];for(r=0;r<m;r++)g.push(tra(r,s));o.push(g)}
  var a2=rovescia(A.c),b2=rovescia(B.c);for(r=0;r<m;r++)o.push(a2[r].concat(b2[(r+1)%m],tra(r,1)));
  return o;
}
/* fase finale: ord = squadre nell'ordine della prima fase. Restituisce {gr, cal} */
function fineFase(n,f,ord,rng){
  var F=FORME[f],gr=[],cal=[],da=0,i;for(i=0;i<F.fine;i++)cal.push([]);
  F.gr.forEach(function(k,j){var ids=ord.slice(da,da+k),c;da+=k;ids.forEach(function(t){gr[t]=j});
    c=andata(ids,rng);if((j===F.gr.length-1&&F.ultimo||F.giri)===2)c=c.concat(rovescia(c));c.forEach(function(g,q){cal[q]=cal[q].concat(g)})});
  return {gr:gr,cal:cal};
}
/* classifica con i gironi: dopo la divisione nessuno esce dal suo gruppo; con i due gironi vengono prima le otto qualificate di ognuno */
function ordina(t,f,gr){
  if(!f||!gr)return t;var c=[0,0],z={};
  t.forEach(function(x,p){z[x.i]=(f==="gironi"?c[gr[x.i]]++<8?0:1:gr[x.i])*1e3+p});
  return t.slice().sort(function(a,b){return z[a.i]-z[b.i]});
}
/* gironi: est = nomi del primo (Stati Uniti); senza, sorteggio */
function sorteggiaGironi(nomi,est,rng){
  if(est)return nomi.map(function(n){return est.indexOf(n)>=0?0:1});
  var z=nomi.map(function(n,i){return {i:i,z:rng()}}).sort(function(a,b){return a.z-b.z}),gr=[];z.forEach(function(x,p){gr[x.i]=p%2});return gr;
}
/* una stagione intera di prova: gioca(h,a) = [gol, gol]. Restituisce la classifica finale */
function stagione(L,rng,gioca){
  var n=L.teams.length,f=L.formula,ms=[],k=0,gr=f==="gironi"?sorteggiaGironi(L.teams.map(function(t){return t.n}),L.est,rng):null,cal=calendario(n,f,rng,gr),p=prima(n,f);
  function via(g){g.forEach(function(m){var s=gioca(m.h,m.a);ms.push({h:m.h,a:m.a,gh:s[0],ga:s[1]})})}
  for(;k<p;k++)via(cal[k]);
  if(cal.length>p){var x=fineFase(n,f,standings(n,ms,L.rule).map(function(o){return o.i}),rng);gr=x.gr;x.cal.forEach(via)}
  return ordina(standings(n,ms,L.rule),f,gr);
}

/* classifica. rule "BRA": punti, vittorie, DR, GF. rule "ITA": punti, classifica avulsa (punti e DR negli scontri diretti), DR, GF */
function standings(n,matches,rule,names){
  var t=[],i;
  for(i=0;i<n;i++)t.push({i:i,pg:0,v:0,x:0,p:0,gf:0,gs:0,pt:0,f:[]});
  for(i=0;i<matches.length;i++){
    var m=matches[i],H=t[m.h],A=t[m.a];
    H.pg++;A.pg++;H.gf+=m.gh;H.gs+=m.ga;A.gf+=m.ga;A.gs+=m.gh;
    if(m.gh>m.ga){H.v++;H.pt+=3;A.p++;H.f.push("v");A.f.push("p")}
    else if(m.gh<m.ga){A.v++;A.pt+=3;H.p++;A.f.push("v");H.f.push("p")}
    else{H.x++;A.x++;H.pt++;A.pt++;H.f.push("n");A.f.push("n")}
  }
  function nm(a,b){return names?names[a.i].localeCompare(names[b.i]):a.i-b.i}
  if(rule==="ENG"){ /* Inghilterra: punti, differenza reti, gol fatti */
    t.sort(function(a,b){return b.pt-a.pt||(b.gf-b.gs)-(a.gf-a.gs)||b.gf-a.gf||nm(a,b)});
    return t;
  }
  if(rule==="BRA"){
    t.sort(function(a,b){return b.pt-a.pt||b.v-a.v||(b.gf-b.gs)-(a.gf-a.gs)||b.gf-a.gf||nm(a,b)});
    return t;
  }
  t.sort(function(a,b){return b.pt-a.pt});
  var res=[],k=0;
  while(k<t.length){
    var e=k;while(e<t.length&&t[e].pt===t[k].pt)e++;
    var grp=t.slice(k,e);
    if(grp.length>1){
      var ids={};grp.forEach(function(g){ids[g.i]=1;g.hp=0;g.hd=0});
      var byI={};grp.forEach(function(g){byI[g.i]=g});
      matches.forEach(function(m){if(ids[m.h]&&ids[m.a]){
        var H=byI[m.h],A=byI[m.a];H.hd+=m.gh-m.ga;A.hd+=m.ga-m.gh;
        if(m.gh>m.ga)H.hp+=3;else if(m.gh<m.ga)A.hp+=3;else{H.hp++;A.hp++}}});
      grp.sort(function(a,b){return b.hp-a.hp||b.hd-a.hd||(b.gf-b.gs)-(a.gf-a.gs)||b.gf-a.gf||nm(a,b)});
    }
    res=res.concat(grp);k=e;
  }
  return res;
}

/* Monte Carlo di stagioni intere */
function montecarlo(league,N,seed,sigma){
  var rng=mulberry32(seed||12345),n=league.teams.length,i,s;
  var pts=new Float64Array(n),pos=new Float64Array(n),top=new Float64Array(n),zone=new Float64Array(n),rel=new Float64Array(n);
  var zTop=league.zones[0].to, relFrom=league.relFrom, opt={mu:league.mu,homeRatio:league.homeRatio};
  var g=0,hw=0,dr=0,aw=0,nm=0,champ=[],last=[],sdAcc=0,maxScore=[0,0];
  for(s=0;s<N;s++){
    var tm=seasonForm(league.teams,rng,sigma!==undefined?sigma:league.sigma);
    var st=stagione(league,rng,function(h,a){
      var e=expected(tm[h],tm[a],opt),sc=sampleScore(e[0],e[1],rng,undefined,undefined,edge(tm[h],tm[a]));
      g+=sc[0]+sc[1];nm++;if(Math.abs(sc[0]-sc[1])>Math.abs(maxScore[0]-maxScore[1]))maxScore=sc;if(sc[0]>sc[1])hw++;else if(sc[0]===sc[1])dr++;else aw++;return sc;
    }),mp=0,sq=0;
    for(var p=0;p<n;p++){var o=st[p];pts[o.i]+=o.pt;pos[o.i]+=p+1;if(p===0)top[o.i]++;if(p<zTop)zone[o.i]++;if(p+1>=relFrom)rel[o.i]++;mp+=o.pt;}
    mp/=n;for(p=0;p<n;p++)sq+=(st[p].pt-mp)*(st[p].pt-mp);sdAcc+=Math.sqrt(sq/(n-1));
    champ.push(st[0].pt);last.push(st[n-1].pt);
  }
  champ.sort(function(a,b){return a-b});
  var teams=[];
  for(i=0;i<n;i++)teams.push({i:i,pts:pts[i]/N,pos:pos[i]/N,title:top[i]/N,zone:zone[i]/N,rel:rel[i]/N});
  teams.sort(function(a,b){return b.pts-a.pts});
  return {teams:teams,maxScore:maxScore,gpm:g/nm,hw:hw/nm,dr:dr/nm,aw:aw/nm,sd:sdAcc/N,
    champ:champ.reduce(function(a,b){return a+b},0)/N,champLo:champ[Math.floor(N*.05)],champHi:champ[Math.floor(N*.95)],
    last:last.reduce(function(a,b){return a+b},0)/N};
}

return {gauss:gauss,sorpresa:sorpresa,prima:prima,giornate:giornate,gareMedie:gareMedie,calendario:calendario,fineFase:fineFase,ordina:ordina,sorteggiaGironi:sorteggiaGironi,stagione:stagione,config:function(o){if('RHO' in o)RHO=o.RHO;if('NOISE' in o)NOISE=o.NOISE;if('NCORR' in o)NCORR=o.NCORR;if('TRAIL' in o)TRAIL=o.TRAIL;if('WAITK' in o)WAITK=o.WAITK;if('SIGMA' in o)SIGMA=o.SIGMA;},SC:SC,SIGMA:SIGMA,NOISE:NOISE,SAT:SAT,EASE:EASE,W_Q:W_Q,edge:edge,sampleScore:sampleScore,liveInizio:liveInizio,liveAvanti:liveAvanti,liveRecupero:liveRecupero,ritmi:ritmi,seasonForm:seasonForm,evolve:evolve,sposta:sposta,forza:forza,mulberry32:mulberry32,expected:expected,outcome:outcome,schedule:schedule,standings:standings,montecarlo:montecarlo};
})();
if(typeof module!=="undefined")module.exports=Engine;
