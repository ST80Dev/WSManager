/* Mondo di gioco: annata a settimane comuni, spareggi, promozioni e retrocessioni, evoluzione delle forze.
   Nessun accesso alla pagina: lo stato W è un oggetto semplice, salvabile in JSON.
   Ogni casualità nasce da (seme, anno, lega, giornata): stesso seme = stessa storia, anche dopo un salvataggio. */
var World=(function(E,Coppe){
"use strict";
/* Ogni settimana ha un turno infrasettimanale (coppe, coppe.js e nazionali.js) e poi un fine settimana (campionati).
   SOSTE: fine settimana senza le leghe fino a 38 giornate (nazionali, finali); chi ne ha 46 ne usa alcune. */
var VERSIONE=1, SETT=50, SOSTE=[6,10,14,18,22,26,30,34,38,41,44,47];
/* piramidi: serie dall'alto in basso e regole di scambio. giu = retrocesse dirette, po = spareggi promozione, pout = playout,
   spar = spareggio in due gare tra la prima squadra sopra le retrocesse dirette e la sfidante della serie sotto ("alta": ritorno in casa
   della squadra di serie superiore, "bassa": ritorno in casa della sfidante); sfida = come si sceglie la sfidante; riserve = le squadre B non salgono;
   eu = playoff per l'ultimo posto europeo tra le quattro squadre che partono da quel posto;
   entranoB = serie chiusa: un posto si libera solo se una squadra B deve uscire, e da fuori entrano per prime altre squadre B */
var PIRAMIDI={
  "Italia":{c:"ITA",serie:["ITA_A","ITA_B"]},
  "Inghilterra":{c:"ENG",serie:["ENG_1","ENG_2","ENG_3","ENG_4"]},
  "Spagna":{c:"ESP",serie:["ESP_1","ESP_2"]},
  "Germania":{c:"GER",serie:["GER_1","GER_2","GER_3"]},
  "Francia":{c:"FRA",serie:["FRA_1","FRA_2"]},
  "Portogallo":{c:"POR",serie:["POR_1","POR_2"]},
  "Olanda":{c:"NED",serie:["NED_1","NED_2"]},
  "Brasile":{c:"BRA",serie:["BRA_A","BRA_B"]},
  "San Marino":{c:"SMR",serie:["SMR"]}};
var REGOLE={
  ITA_A:{giu:3}, ITA_B:{su:2,po:"ITA",giu:3,pout:true},
  ENG_1:{giu:3}, ENG_2:{su:2,po:"ENG6",giu:3}, ENG_3:{su:2,po:"ENG4",giu:4}, ENG_4:{su:3,po:"ENG4",giu:2},
  ESP_1:{giu:3}, ESP_2:{su:2,po:"ENG4",giu:4,riserve:true},
  GER_1:{giu:2,spar:"bassa"}, GER_2:{su:2,sfida:"terza",giu:2,spar:"bassa"}, GER_3:{su:2,sfida:"terza",giu:4,riserve:true},
  FRA_1:{giu:2,spar:"alta"}, FRA_2:{su:2,sfida:"FRA",giu:2,spar:"alta"},
  POR_1:{giu:2,spar:"bassa"}, POR_2:{su:2,sfida:"terza",giu:2,spar:"bassa",riserve:true},
  NED_1:{giu:2,spar:"alta",eu:true}, NED_2:{su:2,sfida:"NED",giu:0,riserve:true,entranoB:true},
  BRA_A:{giu:4}, BRA_B:{su:2,po:"BRA",giu:4}, SMR:{}};
/* squadre B e loro prima squadra: non possono stare nella stessa serie, e non salgono nelle serie simulate */
var RISERVE={"Real Sociedad B":"Real Sociedad","Celta Fortuna":"Celta Vigo","Barcelona B":"Barcelona","Real Madrid Castilla":"Real Madrid","Bilbao Athletic":"Athletic Bilbao","Sevilla Atlético":"Sevilla","Villarreal B":"Villarreal","Málaga B":"Málaga",
  "Bayern München II":"Bayern München","Borussia Dortmund II":"Borussia Dortmund","Hannover 96 II":"Hannover 96","Mainz 05 II":"Mainz 05","SC Freiburg II":"SC Freiburg","TSG Hoffenheim II":"TSG Hoffenheim","VfB Stuttgart II":"VfB Stuttgart","Werder Bremen II":"Werder Bremen",
  "Benfica B":"Benfica","Porto B":"Porto","Sporting CP B":"Sporting CP","Braga B":"Braga","Vitória Guimarães B":"Vitória Guimarães","Marítimo B":"Marítimo",
  "Jong Ajax":"Ajax","Jong PSV":"PSV Eindhoven","Jong AZ":"AZ","Jong FC Utrecht":"Utrecht","Jong FC Twente":"Twente","Jong Sparta":"Sparta Rotterdam","Jong Almere City":"Almere City"};
/* club dello storico che non esistono più con quella società o quel nome: non risalgono */
var SCOMPARSE=["Chievo","Pordenone","Portogruaro","Gallipoli","Virtus Lanciano","Bury","Rushden & Diamonds","Hereford United","Chester City","Grêmio Barueri","Guaratinguetá",
  "Ciudad de Murcia","Granada 74","Alicante","Lorca Deportiva","Lorca FC","Poli Ejido","Salamanca","Reus","Extremadura","Lleida","Xerez","Vecindario","Evian","Libourne-Saint-Seurin","Gazélec Ajaccio","CA Bastia","Arles-Avignon",
  "Boavista","B-SAD","Naval 1º de Maio","Desportivo das Aves","União da Madeira","Maia","Marco","Vilafranquense","Cova da Piedade","Haarlem","Veendam"];

function seme(){var s=Array.prototype.join.call(arguments,"|"),h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);return (h^h>>>15)>>>0}
function gen(W){return E.mulberry32(seme.apply(null,[W.seed,W.anno].concat(Array.prototype.slice.call(arguments,1))))}
function media(a){return a.reduce(function(x,y){return x+y},0)/a.length}

/* settimane in cui gioca una lega con G giornate: tutte finiscono all'ultima settimana.
   Fino a 38 giornate si rispettano le soste; le altre ne occupano alcune. */
function settimane(G){
  var norm=[],i,out;for(i=1;i<=SETT;i++)if(SOSTE.indexOf(i)<0)norm.push(i);
  function sparse(a,n){var r=[];for(var j=0;j<n;j++)r.push(a[n===1?a.length-1:Math.round(j*(a.length-1)/(n-1))]);return r}
  if(G<=norm.length)return sparse(norm,G);
  out=norm.concat(sparse(SOSTE,G-norm.length));
  return out.sort(function(a,b){return a-b});
}
function squadra(t){return {n:t.n,tag:t.tag||"",attAbs:t.attAbs,difAbs:t.difAbs,qualAbs:t.qualAbs,qr:t.qr||0,blas:t.blas,fa:0,fd:0}}

function nuovo(LEGHE,fuori,seed){
  var W={v:VERSIONE,seed:seed||Math.floor(Math.random()*9e8)+1e8,anno:0,sett:0,leghe:{},fuori:{},rif:{},fine:null,albo:[]};
  Object.keys(PIRAMIDI).forEach(function(p){paese(W,LEGHE,fuori,p)});
  avvia(W,LEGHE);Coppe.nuovo(W,true);return W;
}
function paese(W,LEGHE,fuori,p){
  var P=PIRAMIDI[p];P.serie.forEach(function(id){W.leghe[id]={teams:LEGHE[id].teams.map(squadra)}});
  W.rif[p]=media(W.leghe[P.serie[0]].teams.map(E.forza));
    var f=(fuori&&fuori[P.c])||{};
    W.fuori[p]=Object.keys(f).filter(function(n){return SCOMPARSE.indexOf(n)<0}).map(function(n){return squadra({n:n,attAbs:f[n],difAbs:f[n],qualAbs:f[n],blas:f[n]})});
}
/* salvataggi fatti prima che un paese entrasse nel gioco: lo aggiunge e lo porta alla settimana in corso */
function aggiorna(W,LEGHE,fuori){
  try{
    if(!W||W.v!==VERSIONE||!W.leghe||!(W.sett>=0&&W.sett<=SETT))return W;
    aggiornaPaesi(W,LEGHE,fuori);
    if(!W.eu)Coppe.nuovo(W,W.anno===0&&W.sett===0);else Coppe.aggiorna(W); /* storie già cominciate: coppe dalla stagione dopo */
  }catch(e){}
  return W;
}
function aggiornaPaesi(W,LEGHE,fuori){
    var P=Object.keys(PIRAMIDI).filter(function(p){return PIRAMIDI[p].serie.every(function(id){return !W.leghe[id]})});
    if(!P.length||P.length===Object.keys(PIRAMIDI).length)return;
    P.forEach(function(p){paese(W,LEGHE,fuori,p);avviaLeghe(W,LEGHE,PIRAMIDI[p].serie);
      PIRAMIDI[p].serie.forEach(function(id){var l=W.leghe[id];while(l.played<l.cal.length&&l.sett[l.played]<=W.sett)giornata(W,LEGHE,id)});
      if(W.fine)chiudiPaese(W,LEGHE,p,W.fine,W.albo[W.albo.length-1]);});
}
/* forma, calendario e contatori della nuova annata */
function avvia(W,LEGHE){
  W.sett=0;W.fine=null;avviaLeghe(W,LEGHE,Object.keys(W.leghe));
}
function avviaLeghe(W,LEGHE,ids){
  ids.forEach(function(id){
    var l=W.leghe[id],r=gen(W,id,"avvio");
    l.teams=E.seasonForm(l.teams.map(function(t){t.fa=0;t.fd=0;return t}),r,LEGHE[id].sigma).map(function(f,i){
      var t=l.teams[i];t.fa=f.fa;t.fd=f.fd;return t}); /* la forza resta pulita: la forma si somma solo in partita */
    l.cal=E.schedule(l.teams.length,r);l.sett=settimane(l.cal.length);l.played=0;});
}
function inForma(t){return {attAbs:t.attAbs+t.fa+(t.oa||0),difAbs:t.difAbs+t.fd+(t.od||0),qr:t.qr} /* oa, od: chi manca oggi (campo.js) */}
function partita(H,A,L,r,neutro){
  var e=E.expected(inForma(H),inForma(A),{mu:L.mu,homeRatio:L.homeRatio,neutral:neutro});
  return {e:e,s:E.sampleScore(e[0],e[1],r,undefined,undefined,E.edge(H,A))};
}
/* risultati della prossima giornata di una lega, senza registrarli: sempre gli stessi per lo stesso stato */
function turno(W,LEGHE,id){
  var l=W.leghe[id],r=gen(W,id,"g"+l.played);
  return l.cal[l.played].map(function(m){return partita(l.teams[m.h],l.teams[m.a],LEGHE[id],r).s});
}
/* avanza di una settimana: giocano tutte le leghe che hanno una giornata in programma.
   esito (facoltativo) = {id,k,gh,ga}: risultato della partita giocata dall'utente, la k-esima della giornata */
function settimana(W,LEGHE,esito){
  if(W.sett>=SETT)return false;
  W.sett++;
  if(W.eu)while(W.eu.sett<W.sett)Coppe.gioca(W);
  Object.keys(W.leghe).forEach(function(id){
    var l=W.leghe[id];if(l.played>=l.cal.length||l.sett[l.played]!==W.sett)return;
    giornata(W,LEGHE,id,esito);});
  if(W.sett===SETT)chiudi(W,LEGHE);
  return true;
}
function giornata(W,LEGHE,id,esito){
  var l=W.leghe[id],x=turno(W,LEGHE,id);
  if(esito&&esito.id===id)x[esito.k]=[esito.gh,esito.ga];
  l.cal[l.played].forEach(function(m,i){m.gh=x[i][0];m.ga=x[i][1]});
  l.played++;
}
function giocate(l){var o=[];for(var i=0;i<l.played;i++)o=o.concat(l.cal[i]);return o}
function classifica(W,LEGHE,id){var l=W.leghe[id];return E.standings(l.teams.length,giocate(l),LEGHE[id].rule,l.teams.map(function(t){return t.n}))}

/* ---- spareggi ---- */
function rete(x){return x[0]+"-"+x[1]}
/* gara secca. a = meglio piazzata. pari: supplementari, poi "piazzata" (passa a) oppure rigori */
function secca(nome,a,b,L,r,neutro,pari){
  var x=partita(a,b,L,r,neutro),g=x.s.slice(),nota="",v;
  if(g[0]===g[1]){var t=E.sampleScore(x.e[0]/3,x.e[1]/3,r);g[0]+=t[0];g[1]+=t[1];nota="dopo i supplementari"}
  if(g[0]!==g[1])v=g[0]>g[1]?a:b;else if(pari==="piazzata"){v=a;nota="passa la meglio piazzata"}else{v=r()<.5?a:b;nota="ai rigori"}
  return {nome:nome,a:a.n,b:b.n,ris:rete(g),nota:nota,v:v.n,vince:v};
}
/* andata in casa della peggio piazzata, ritorno in casa della migliore. Risultati scritti dalla parte di a */
function doppia(nome,a,b,L,r,pari){
  var x=partita(b,a,L,r).s,y=partita(a,b,L,r),s=y.s,ga=x[1]+s[0],gb=x[0]+s[1],nota="",v,ris=x[1]+"-"+x[0]+", "+s[0]+"-"+s[1];
  if(ga===gb&&pari==="rigori"){var t=E.sampleScore(y.e[0]/3,y.e[1]/3,r);ga+=t[0];gb+=t[1];if(ga!==gb){nota="dopo i supplementari ("+t[0]+"-"+t[1]+")"}}
  if(ga!==gb)v=ga>gb?a:b;else if(pari==="piazzata"){v=a;nota="passa la meglio piazzata"}else{v=r()<.5?a:b;nota="ai rigori"}
  return {nome:nome,a:a.n,b:b.n,ris:ris,nota:nota,v:v.n,vince:v};
}
/* ord = squadre in ordine di classifica, tab = righe della classifica. Restituisce le promosse e le gare */
function playoff(tipo,ord,tab,L,r,dirette){
  var g=[],pos=function(t){return ord.indexOf(t)};
  function gioca(x){g.push(x);return x.vince}
  function due(f,nome,a,b){return pos(a)<pos(b)?f(nome,a,b):f(nome,b,a)}
  var R=function(n,a,b){return gioca(doppia(n,a,b,L,r,"rigori"))},Z=function(n,a,b){return gioca(doppia(n,a,b,L,r,"piazzata"))},F=function(n,a,b){return gioca(secca(n,a,b,L,r,true,"rigori"))};
  if(tipo==="ITA"){
    if(tab[2].pt-tab[3].pt>=15)return {su:[ord[2]],gare:g}; /* terza con più di 14 punti di vantaggio: niente playoff */
    var q1=gioca(secca("Turno preliminare",ord[4],ord[7],L,r,false,"piazzata")),q2=gioca(secca("Turno preliminare",ord[5],ord[6],L,r,false,"piazzata"));
    return {su:[due(Z,"Finale",Z("Semifinale",ord[2],q2),Z("Semifinale",ord[3],q1))],gare:g};
  }
  if(tipo==="ENG4"){var d=dirette;return {su:[due(F,"Finale",R("Semifinale",ord[d],ord[d+3]),R("Semifinale",ord[d+1],ord[d+2]))],gare:g}}
  if(tipo==="ENG6"){
    var e1=gioca(secca("Primo turno",ord[4],ord[7],L,r,false,"rigori")),e2=gioca(secca("Primo turno",ord[5],ord[6],L,r,false,"rigori"));
    var alta=pos(e1)<pos(e2)?e1:e2,bassa=alta===e1?e2:e1; /* la terza affronta la peggio piazzata rimasta */
    return {su:[due(F,"Finale",R("Semifinale",ord[2],bassa),R("Semifinale",ord[3],alta))],gare:g};
  }
  return {su:[R("Spareggio promozione",ord[2],ord[5]),R("Spareggio promozione",ord[3],ord[4])],gare:g}; /* BRA */
}
/* fine annata: classifiche finali, spareggi, elenco di chi sale e chi scende, albo d'oro */
function chiudi(W,LEGHE){
  var F={leghe:{},entrate:{}},alb={anno:W.anno,c:{}};
  Object.keys(PIRAMIDI).forEach(function(p){chiudiPaese(W,LEGHE,p,F,alb)});
  W.fine=F;W.albo.push(alb);
}
function chiudiPaese(W,LEGHE,p,F,alb){
  var s=PIRAMIDI[p].serie,X={},ult=s[s.length-1];
  s.forEach(function(id){
    var L=LEGHE[id],R=REGOLE[id],tab=classifica(W,LEGHE,id),ord=tab.map(function(x){return W.leghe[id].teams[x.i]}),n=ord.length,r=gen(W,id,"spareggi");
    var giu=R.giu?ord.slice(n-R.giu):[],gare=[],sfida=null,eu=null;
    var puo=R.riserve?ord.filter(function(t){return !RISERVE[t.n]}):ord,su=puo.slice(0,R.su||0); /* le squadre B lasciano il posto a chi segue */
    if(R.po){var q=playoff(R.po,puo,tab,L,r,R.su);su=su.concat(q.su);gare=q.gare}
    if(R.sfida==="terza")sfida=puo[R.su];
    if(R.sfida==="FRA"){ /* 4ª-5ª, poi la vincente in casa della 3ª: chi passa sfida la 16ª di Ligue 1 */
      var f1=secca("Playoff",ord[3],ord[4],L,r,false,"rigori"),f2=secca("Playoff",ord[2],f1.vince,L,r,false,"rigori");gare.push(f1,f2);sfida=f2.vince}
    if(R.sfida==="NED"){ /* nacompetitie, tutto in due gare: 5ª-8ª e 6ª-7ª, poi 4ª e 3ª contro le vincenti, poi la finale: chi vince sfida la 16ª di Eredivisie */
      var N=function(nm,a,b){if(ord.indexOf(a)>ord.indexOf(b)){var c=a;a=b;b=c}var g=doppia(nm,a,b,L,r,"rigori");gare.push(g);return g.vince},
        n1=N("Primo turno",puo[4],puo[7]),n2=N("Primo turno",puo[5],puo[6]),n3=N("Quarto di finale",puo[2],n2),n4=N("Quarto di finale",puo[3],n1);sfida=N("Semifinale",n3,n4)}
    if(R.eu){ /* gare secche in casa della meglio piazzata; il posto in palio è l'ultimo europeo della federazione */
      var e0=Coppe.quantiPosti(W,PIRAMIDI[p].c)-1,qe=Coppe.conCoppa(W,PIRAMIDI[p].c,ord.map(nome)).slice(e0,e0+4).map(function(n){return ord.filter(function(t){return t.n===n})[0]}),Z=function(nm,a,b){if(ord.indexOf(a)>ord.indexOf(b)){var c=a;a=b;b=c}var g=secca(nm,a,b,L,r,false,"rigori");gare.push(g);return g.vince};
      eu=Z("Finale playoff Conference League",Z("Playoff Conference League",qe[0],qe[3]),Z("Playoff Conference League",qe[1],qe[2]))}
    if(R.pout){var a=n-R.giu-2,b=a+1; /* quartultima contro quintultima, salvo 5 o più punti di distacco */
      if(tab[a].pt-tab[b].pt>4)giu=[ord[b]].concat(giu);
      else{var d=doppia("Playout",ord[a],ord[b],L,r,"piazzata");gare.push(d);giu=[d.vince===ord[a]?ord[b]:ord[a]].concat(giu)}}
    X[id]={L:L,R:R,r:r,ord:ord,su:su,giu:giu,gare:gare,sfida:sfida,eu:eu,ceduta:[]};
    alb.c[id]=[ord[0].n,tab[0].pt,ord[1].n,tab[1].pt];});
  /* spareggi tra due serie: chi vince gioca nella serie superiore */
  function spareggio(x,sfida,sotto){
    var alta=x.ord[x.ord.length-x.R.giu-1],bassa=x.R.spar==="bassa",g=doppia("Spareggio tra le serie",bassa?sfida:alta,bassa?alta:sfida,x.L,x.r,"rigori");
    x.gare.push(g);if(sotto)sotto.gare.push(g);
    if(g.vince===sfida){x.giu=[alta].concat(x.giu);if(sotto)sotto.su=sotto.su.concat([sfida]);return true}
    return false;
  }
  s.forEach(function(id,i){if(X[id].R.spar&&s[i+1])spareggio(X[id],X[s[i+1]].sfida,X[s[i+1]])});
  /* se la prima squadra arriva nella serie della sua squadra B, questa retrocede al posto della meno peggio tra le retrocesse */
  function cedi(x,arrivi){arrivi.forEach(function(t){x.ord.forEach(function(b){if(RISERVE[b.n]===t.n&&x.giu.indexOf(b)<0){
    var li=x.ord.filter(function(y){return x.giu.indexOf(y)>=0&&x.ceduta.indexOf(y)<0}),via=li.filter(function(y){return !RISERVE[y.n]})[0]||li[0];x.ceduta.push(b);
    x.giu=x.giu.filter(function(y){return y!==via}).concat([b])}})})} /* ceduta = squadre B già costrette a uscire: non si salvano al posto di un'altra */
  s.forEach(function(id,i){if(X[id].R.riserve&&i)cedi(X[id],X[s[i-1]].giu)});
  /* chi sale dalle serie non simulate: le più forti, con un po' di sorte; le squadre B solo se la prima squadra non gioca lì */
  var u=X[ult],r=gen(W,p,"fuori"),ultima={};
  u.ord.forEach(function(t){if(u.su.indexOf(t)<0)ultima[t.n]=1});if(s.length>1)X[s[s.length-2]].giu.forEach(function(t){ultima[t.n]=1});
  var cand=W.fuori[p].map(function(t){return {t:t,z:E.forza(t)+5*(r()+r()-1)}}).sort(function(a,b){return b.z-a.z}).map(function(c){return c.t});
  if(u.R.entranoB)cand=cand.filter(function(t){return RISERVE[t.n]}).concat(cand.filter(function(t){return !RISERVE[t.n]}));
  cand.slice(0,u.giu.length+1).forEach(function(t){ultima[t.n]=1});cand=cand.filter(function(t){return !ultima[RISERVE[t.n]]});
  if(u.R.spar){var k=u.R.giu,terza=cand[k];if(spareggio(u,terza,null))cand=cand.slice(0,k).concat([terza])}
  if(u.R.riserve)cedi(u,cand.slice(0,u.giu.length));
  s.forEach(function(id){var x=X[id];F.leghe[id]={su:x.su.map(nome),giu:x.giu.map(nome),gare:x.gare.map(function(g){return {nome:g.nome,a:g.a,b:g.b,ris:g.ris,nota:g.nota,v:g.v}})};if(x.eu)F.leghe[id].eu=x.eu.n});
  F.entrate[p]=cand.slice(0,u.giu.length).map(nome);
}
function nome(t){return t.n}
/* passa all'annata successiva: scambi tra le serie, evoluzione delle forze, livello del paese fermo */
function prossima(W,LEGHE){
  if(!W.fine)return false;
  var F=W.fine,A=Coppe.fine(W,LEGHE);
  Object.keys(PIRAMIDI).forEach(function(p){
    var s=PIRAMIDI[p].serie,tutte={},r=gen(W,p,"evoluzione"),dove={};
    s.forEach(function(id){W.leghe[id].teams.forEach(function(t){tutte[t.n]=t;dove[t.n]=id})});
    W.fuori[p].forEach(function(t){tutte[t.n]=t;dove[t.n]=""});
    s.forEach(function(id,i){if(i)F.leghe[id].su.forEach(function(n){dove[n]=s[i-1]});F.leghe[id].giu.forEach(function(n){dove[n]=s[i+1]||""})});
    F.entrate[p].forEach(function(n){dove[n]=s[s.length-1]});
    var nuove={};Object.keys(tutte).sort().forEach(function(n){nuove[n]=E.evolve(tutte[n],r,{SHOCK:LEGHE[s[0]].scossa})});
    function in_(id){return Object.keys(nuove).filter(function(n){return dove[n]===id}).map(function(n){return nuove[n]})}
    s.forEach(function(id){W.leghe[id].teams=in_(id)});W.fuori[p]=in_("");
    var d=W.rif[p]-media(W.leghe[s[0]].teams.map(E.forza));
    Object.keys(nuove).forEach(function(n){E.sposta(nuove[n],d)});
    /* freno (solo dove la lega ha un divario massimo): neopromosse deboli e media tenuta ferma gonfiano le grandi anno dopo anno.
       Se le forze della prima serie sono più sparse del divario di partenza, ogni squadra si riavvicina alla media in proporzione. Il blasone non si tocca */
    var mx=LEGHE[s[0]].divario,T=W.leghe[s[0]].teams;
    if(mx){var v=Math.sqrt(media(T.map(function(t){return Math.pow(E.forza(t)-W.rif[p],2)})));if(v>mx)T.forEach(function(t){var b=t.blas;E.sposta(t,(mx/v-1)*(E.forza(t)-W.rif[p]));t.blas=b})}});
  W.anno++;avvia(W,LEGHE);Coppe.poi(W,A);return true;
}
/* controlla un salvataggio letto da file: restituisce null se va bene, altrimenti il motivo */
function controlla(W,LEGHE){
  function num(x){return typeof x==="number"&&isFinite(x)}
  function int(x){return num(x)&&x===Math.floor(x)&&x>=0}
  function sq(t){return t&&typeof t.n==="string"&&t.n.length<60&&typeof t.tag==="string"&&["attAbs","difAbs","qualAbs","qr","fa","fd"].every(function(k){return num(t[k])})&&(t.blas===undefined||num(t.blas))&&(t.oa===undefined||num(t.oa)&&num(t.od))}
  try{
    if(!W||W.v!==VERSIONE)return "versione del salvataggio non riconosciuta";
    if(!int(W.seed)||!int(W.anno)||!int(W.sett)||W.sett>SETT||!Array.isArray(W.albo))return "dati generali non validi";
    var ids=Object.keys(REGOLE);
    if(Object.keys(W.leghe).sort().join()!==ids.slice().sort().join())return "leghe diverse da quelle del gioco";
    for(var i=0;i<ids.length;i++){var l=W.leghe[ids[i]],n=LEGHE[ids[i]].teams.length;
      if(l.teams.length!==n||!l.teams.every(sq)||!int(l.played)||l.cal.length!==2*(n-1)||l.played>l.cal.length||l.sett.length!==l.cal.length||!l.sett.every(int))return "lega "+ids[i]+" non valida";
      for(var g=0;g<l.cal.length;g++)if(l.cal[g].length!==n/2||!l.cal[g].every(function(m){return int(m.h)&&int(m.a)&&m.h<n&&m.a<n&&(g>=l.played||int(m.gh)&&int(m.ga))}))return "calendario "+ids[i]+" non valido";}
    for(var p in PIRAMIDI)if(!num(W.rif[p])||!W.fuori[p].every(sq))return "squadre fuori dalle serie non valide";
    if(!W.albo.every(function(a){return int(a.anno)&&ids.every(function(id){var c=a.c[id];return c===undefined||typeof c[0]==="string"&&int(c[1])&&typeof c[2]==="string"&&int(c[3])})}))return "albo d'oro non valido";
    if((W.sett===SETT)!==!!W.fine)return "fine stagione non valida";
    if(W.fine){var ts=function(a){return Array.isArray(a)&&a.every(function(x){return typeof x==="string"})};
      if(!ids.every(function(id){var f=W.fine.leghe[id];return ts(f.su)&&ts(f.giu)&&(f.eu===undefined||W.leghe[id].teams.some(function(t){return t.n===f.eu}))&&f.gare.every(function(g){return ts([g.nome,g.a,g.b,g.ris,g.nota,g.v])})})||!Object.keys(PIRAMIDI).every(function(p){return ts(W.fine.entrate[p])}))return "fine stagione non valida"}
    return Coppe.controlla(W);
  }catch(e){return "file incompleto o danneggiato"}
}
Coppe.usa({gen:gen,inForma:inForma,PIRAMIDI:PIRAMIDI,RISERVE:RISERVE,classifica:classifica});
return {SETT:SETT,SOSTE:SOSTE,gen:gen,turno:turno,PIRAMIDI:PIRAMIDI,REGOLE:REGOLE,settimane:settimane,nuovo:nuovo,aggiorna:aggiorna,RISERVE:RISERVE,settimana:settimana,classifica:classifica,prossima:prossima,controlla:controlla,inForma:inForma};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe.js"):Coppe);
if(typeof module!=="undefined")module.exports=World;
