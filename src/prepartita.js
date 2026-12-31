/* Presentazione della partita prima del calcio d'inizio, come una grafica televisiva: stadio, meteo, squadre, formazioni che compaiono in campo, ultime partite, scontri diretti.
   Da 700 px in su (tablet e computer) le formazioni entrano una coppia alla volta (solo CSS, si salta con un tocco); su telefono, o con le animazioni ridotte, è tutto fermo e il campo non c'è.
   Ora, meteo e arbitro sono solo scenografia, sempre uguali per la stessa partita. Vive solo nella pagina: usa i moduli già caricati.
   Azioni (Az): le stesse di PartitaVista: att, riprendi, indietro, finoAllaFine */
var Prepartita=(function(){
"use strict";
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function num(x){return String(Math.round(x)).replace(/\B(?=(\d{3})+$)/g,".")}
function uno(x){return x.toFixed(1).replace(".",",")}
/* clima: media di gennaio, media di luglio, probabilità di pioggia */
var CLIMA={ENG:[5,18,.4],ITA:[6,26,.25],ESP:[9,26,.2],GER:[1,19,.35],FRA:[5,21,.3],POR:[11,23,.25],NED:[4,18,.4],BEL:[4,18,.4],CZE:[-1,19,.3],TUR:[5,26,.25],NOR:[-3,17,.4],GRE:[9,28,.2],AUT:[-1,20,.35],SCO:[4,15,.45],POL:[-2,19,.3],DEN:[2,18,.35],SUI:[1,20,.35],ISR:[13,28,.12],CYP:[12,29,.12],SWE:[-2,18,.3],CRO:[2,23,.3],SRB:[1,23,.25],UKR:[-4,21,.25],HUN:[0,22,.25],ROU:[-2,23,.25],RUS:[-7,19,.3],SVK:[-1,20,.3],SVN:[0,21,.35],BUL:[0,23,.25],AZE:[4,27,.12],IRL:[6,16,.45],MDA:[-3,22,.25],ISL:[0,12,.45],BIH:[0,21,.3],ARM:[-3,25,.15],LVA:[-4,18,.3],KOS:[-1,21,.25],FIN:[-6,18,.3],KAZ:[-8,24,.15],FRO:[4,11,.55],MLT:[13,27,.12],NIR:[5,16,.45],LTU:[-4,18,.3],LIE:[0,19,.35],EST:[-4,18,.3],ALB:[7,26,.25],MNE:[4,25,.3],LUX:[1,18,.35],WAL:[5,17,.45],GEO:[3,25,.2],MKD:[1,25,.2],BLR:[-5,19,.3],AND:[2,19,.3],GIB:[13,24,.15],SMR:[4,24,.25],
  KSA:[15,36,.03],ARG:[25,11,.25],USA:[4,26,.25],BRA:[26,19,.3],URU:[24,11,.25],COL:[20,20,.4],CHI:[21,9,.2],ECU:[16,15,.4],PAR:[28,18,.25],PER:[23,17,.06],BOL:[13,8,.25],VEN:[24,25,.3],MEX:[15,20,.25],JPN:[5,26,.3],KOR:[-2,26,.25],AUS:[24,12,.25],CHN:[2,28,.25],QAT:[18,37,.02],IRN:[6,31,.08],UAE:[19,36,.02],UZB:[2,28,.12],MAS:[27,28,.45]};
var CIELO={sole:"Sereno",nubi:"Poco nuvoloso",grigio:"Coperto",pioggia:"Pioggia",neve:"Neve"};
function scegli(l,r){return l[Math.floor(r*l.length)]}
/* quando si gioca e che tempo fa. La settimana 5 è a metà agosto, la 46 a metà giugno */
function scena(W,x,paese,livello){
  var r=World.gen(W,"scena",x.slot,x.h,x.a),K=CLIMA[paese]||[5,21,.3],mese=6.65+(x.sett-1)*.24,c=Math.cos(2*Math.PI*(mese-6.5)/12),t=(K[0]+K[1])/2+(K[1]-K[0])/2*c,o,g,a=r(),b=r();
  if(x.slot%2){o=livello>=66?scegli([["Sabato","15:00"],["Sabato","18:00"],["Sabato","20:45"],["Domenica","12:30"],["Domenica","15:00"],["Domenica","18:00"],["Domenica","20:45"],["Lunedì","20:45"]],a):scegli([["Sabato","14:30"],["Sabato","15:00"],["Sabato","17:30"],["Domenica","14:30"],["Domenica","15:00"],["Domenica","17:30"]],a)}
  else o=[scegli(x.eu&&x.eu.t==="FI"?["Mercoledì"]:["Martedì","Mercoledì","Mercoledì","Giovedì"],a),x.eu&&x.eu.t==="FI"?"21:00":scegli(x.eu?["18:45","21:00","21:00"]:["18:30","20:45"],b)];
  if(t>29)o=[o[0],"21:00"]; /* dove fa troppo caldo si gioca di sera */
  g=+o[1].slice(0,2)+o[1].slice(3)/60;t=Math.round(t+(g<18?2.5:-1.5)+8*r()-4);
  var d=r(),p=K[2],cielo=d<p?(t<=1?"neve":"pioggia"):d<p+.22?"grigio":d<p+.45?"nubi":"sole",tramonto=18.9+Math.max(-2,Math.min(2,(K[1]-K[0])/9))*c;
  return {giorno:o[0],ora:o[1],gradi:t,cielo:cielo,notte:g+.9>tramonto};
}
function arbitro(W,x,cs){
  var N=Nomi.nazioni(),r=World.gen(W,"arbitro",x.slot,x.h,x.a),l=cs[0]===cs[1]&&N.indexOf(cs[0])>=0?[cs[0]]:N.filter(function(n){return n!==cs[0]&&n!==cs[1]&&CLIMA[n]&&Coppe.NAZ[n]}),n=scegli(l,r());
  return {n:Nomi.crea(n,r),naz:n};
}
/* dove si gioca: stadio vero se si conosce il nome, se no il disegno del club. In campo neutro uno dei grandi stadi del paese (o d'Europa) */
function impianto(W,LEGHE,x,mio){
  var n=x.h,I=Coppe.indice(W),o={};
  if(x.neutro){var stesso=I[x.h].c===I[x.a].c,l=Object.keys(Stadi).filter(function(k){return k!==x.h&&k!==x.a&&Agenda.trova(W,k)&&I[k]&&(!stesso||I[k].c===I[x.h].c)}).sort(function(a,b){return Stadi[b][1]-Stadi[a][1]||(a<b?-1:1)}).slice(0,stesso?4:12);
    if(l.length)n=scegli(l,World.gen(W,"finale",x.eu.c,x.eu.t)())}
  var q=Agenda.trova(W,n),L=q?LEGHE[q.id]:{level:I[n].t.qualAbs||50},Z=Finanze.capienza(W,n),F=n===mio?W.mio.fin:q?Finanze.stima(W,LEGHE,n):Finanze.sagoma(Z||8000,L,n);
  o.di=n;o.F=F;o.L=L;o.posti=n!==mio&&Z||Finanze.posti(F);o.af=n===mio&&x.casa&&!x.neutro&&!!Finanze.affitto(W,LEGHE,x);
  o.nome=Finanze.nome(n)||"Stadio di casa";
  o.sp=o.posti*(x.neutro?.97:.7);if(q&&!x.neutro)o.sp=Finanze.gara(F,L,n===mio?Finanze.richiamo(W,x,F,Engine.forza(W.leghe[q.id].teams[q.i])):1.05).sp;
  o.sp=Math.min(o.posti,o.sp);o.sp=o.sp<1000?Math.round(o.sp/10)*10:Math.round(o.sp/100)*100;return o;
}
/* spettatori della gara seguita x: {nome, sp, posti}. In casa propria sono quelli veri, che contano per l'incasso; altrove solo scenografia. In affitto niente numero */
function spettatori(W,LEGHE,x,mio){
  var o=impianto(W,LEGHE,x,mio),g;if(o.af)return {nome:o.nome+" · in affitto"};
  if(x.h===mio&&!x.neutro){g=Finanze.pubblico(W,LEGHE,x,true);return {nome:o.nome,sp:g.sp,posti:Finanze.aperti(g.p)}}
  return {nome:o.nome,sp:Math.min(o.posti,Math.round(o.sp*(.96+.08*World.gen(W,"pubblico",x.slot)()))),posti:o.posti};
}
/* una squadra: undici in campo, forma, ultime partite. Freccia del giocatore: voti recenti migliori o peggiori della sua media, oppure molto alti o molto bassi (circa uno su cinque per parte) */
function squadra(W,LEGHE,x,v,c,E){
  var n=x[c],q=Agenda.trova(W,n),t=v.campo&&v.campo[c],pg=q?W.leghe[q.id].played:0,Q=n===W.mio.n?Carriera.rosa(W):Campo.squadra(W,n,W.pr,q&&q.id,pg,undefined,x.eu?1:0),o={n:n,c:Coppe.indice(W)[n].c,u:[],g:[],ult:Agenda.ultime(W,n,5)},G={},V={};
  if(Q){o.g=Q.g;Q.g.forEach(function(g){G[g.id]=g});Q.undici.forEach(function(y){V[y.id]=y.v})}
  if(t)o.u=t.t.filter(function(y){return G[y[0]]}).map(function(y){var g=G[y[0]],d=g.forma===null||g.pres<3?0:g.forma-g.media;return {g:g,p:y[1],l:y[3],v:V[g.id]===undefined?g.oggi:V[g.id],f:!d?0:d>=.08||g.forma>=6.9?1:d<=-.15||g.forma<=5.6?-1:0}});
  o.m=t?t.m:"";o.med=o.u.length?o.u.reduce(function(s,y){return s+y.v},0)/o.u.length:0;
  if(q){var p=Agenda.posto(W,LEGHE,n);o.pos=p.r.pg?p.p+"ª, "+p.r.pt+(p.r.pt===1?" punto":" punti")+(x.eu?" in "+LEGHE[q.id].name:""):LEGHE[q.id].name}else o.pos=Coppe.NAZ[o.c]||"";
  E.forEach(function(y){if(y.n===n)o.mondo=y.pe});
  var pt=0;o.ult.forEach(function(y){pt+=y.e==="v"?3:y.e==="n"?1:0});o.f=o.ult.length<3?0:pt/o.ult.length>=1.9?1:pt/o.ult.length<=.9?-1:0;
  return o;
}
/* precedenti in questa carriera, dal più recente: quelli di quest'anno più quelli conservati (W.mio.sco: [anno, casa, ospiti, gol, gol, competizione]) */
function diretti(W,x){
  var M=W.mio,l=(M.sco||[]).slice();Agenda.partite(W,M.n).forEach(function(p){if(p.fatta)l.push([W.anno,p.h,p.a,p.gh,p.ga,p.eu?p.eu.c:p.id])});
  return l.filter(function(y){return y[1]===x.h&&y[2]===x.a||y[1]===x.a&&y[2]===x.h}).reverse();
}

/* ---- disegno ---- */
var visti={},QX={P:7.2,D:19,C:31.3,A:43.2};
function freccia(f,t){return f?'<i class="pp-f '+(f>0?"su":"giu")+'" title="'+t+(f>0?" in crescita":" in calo")+'">'+(f>0?"▲":"▼")+'</i>':'<i class="pp-f" aria-hidden="true"></i>'}
function sole(k,notte){
  var s='fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"',nu='<path d="M7 18h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.200 11.300 3.400 3.400 0 0 0 7 18z"/>',al='<path d="M7 15h10a4 4 0 0 0 .6-7.950A6 6 0 0 0 6.200 8.300 3.400 3.400 0 0 0 7 15z"/>';
  return '<svg class="pi" viewBox="0 0 24 24" aria-hidden="true" '+s+'>'+(k==="sole"?(notte?'<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>':'<circle cx="12" cy="12" r="4.500"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5"/>'):k==="pioggia"?al+'<path d="M8.500 18l-1 3M12.500 18l-1 3M16.500 18l-1 3"/>':k==="neve"?al+'<path d="M8 19v.1M12 20.500v.1M16 19v.1" stroke-width="3"/>':nu)+'</svg>'}
function tempo(k){var h="",i,n=k==="pioggia"?46:k==="neve"?40:0;for(i=0;i<n;i++)h+='<i style="left:'+((i*37.7)%100).toFixed(1)+'%;top:'+((i*61.3)%100).toFixed(1)+'%;animation-delay:-'+((i*.37)%2).toFixed(2)+'s"></i>';return '<div class="pp-m '+k+'">'+h+'</div>'}
function campo(){return '<svg viewBox="0 0 105 62" preserveAspectRatio="none" aria-hidden="true">'+[0,1,2,3,4,5,6,7,8,9].map(function(i){return '<rect x="'+i*10.5+'" width="10.600" height="62" fill="'+(i%2?"#1C4A31":"#205337")+'"/>'}).join("")
  +'<g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".3"><path d="M1 1H104V61H1zM52.500 1V61M1 13H17V49H1M1 23H6.500V39H1M104 13H88V49H104M104 23H98.500V39H104"/><circle cx="52.500" cy="31" r="8.500"/></g></svg>'}
/* ordine di entrata: portieri, difesa, centrocampo, attacco; una coppia (casa e ospiti) alla volta */
function ordina(u){return u.slice().sort(function(a,b){return "PDCA".indexOf(a.p)-"PDCA".indexOf(b.p)})}
function quando(i,c){return "--t:"+(3.4+i*.6+(c==="a"?.3:0)).toFixed(2)+"s"}
function dettagli(y){var g=y.g;return esc(g.n+", "+g.eta+" anni"+(g.pres?" · "+g.pres+" presenze, media "+g.media.toFixed(2).replace(".",",")+(g.gol?", "+g.gol+" gol":"")+(g.ass?", "+g.ass+" assist":""):""))}
function carte(o,c,S){
  var h="",u=ordina(o.u),i=0;["P","D","C","A"].forEach(function(p){var l=u.filter(function(y){return y.p===p}),n=l.length;l.forEach(function(y,k){
    /* chi guarda da casa attacca verso destra: la sua sinistra è in alto. Gli ospiti sono girati */
    var z=50+(k-(n-1)/2)*(n>4?18.5:n===4?22:n===3?p==="A"?17:26:34),x=QX[p]+(n>=4&&p!=="A"?(k===0||k===n-1?1.6:p==="D"&&2*k===n-1?0:-.6):0);if(c==="a"){z=100-z;x=100-x}
    h+='<div class="pp-g '+c+'" data-p="'+p+'" data-x="'+x.toFixed(1)+'" data-y="'+z.toFixed(1)+'" title="'+dettagli(y)+'" style="left:'+x.toFixed(1)+'%;top:'+z.toFixed(1)+'%;'+quando(i++,c)+'"><span><em>'+Formazione.SIGLA[p]+'</em><b>'+y.v+'</b>'+freccia(y.f,"Forma")+'</span><strong>'+esc(S[y.g.id])+'</strong></div>'})});return h}
/* nomi leggibili sul campo: chi ha qualcuno accanto alla stessa altezza si sposta un po' in su o in giù, poi ogni carta si allarga quanto chiede il nome. Il modulo resta: al massimo un decimo del campo in altezza (un settimo se il campo è stretto) e poco di lato */
function distendi(k){
  var L=k.clientWidth,A=k.clientHeight,Q=k.querySelectorAll(".pp-g");if(!L||!A||!Q.length)return;var MIN=.114*L,POCO=L<560?.095*L:MIN,G=3,SU=(L<560?.15:.1)*A,DI=(L<560?.045:.03)*L;
  var q=Array.prototype.map.call(Q,function(e){e.style.width="1px";var s=e.querySelector("strong"),n;s.style.fontSize="";n=s.scrollWidth;e.style.width="";
    return {e:e,x0:e.getAttribute("data-x")*L/100,y0:e.getAttribute("data-y")*A/100,n:n+12,h:e.offsetHeight,v:("PDCA".indexOf(e.getAttribute("data-p"))%2?-1:1)*(e.classList.contains("a")?-1:1),porta:e.getAttribute("data-p")==="P"}});
  q.forEach(function(a){a.x=a.x0;a.y=a.y0;a.w=Math.max(MIN,Math.min(a.n,.23*L))});
  function lim(v,a,b){return Math.max(a,Math.min(b,v))}
  function coppie(f){for(var i=0;i<q.length;i++)for(var j=i+1;j<q.length;j++){var a=q[i],b=q[j],ox=(a.w+b.w)/2+G-Math.abs(a.x-b.x),oy=(a.h+b.h)/2+G-Math.abs(a.y-b.y);if(ox>.5&&oy>.5)f(a,b,ox,oy)}}
  for(var t=0;t<240;t++){
    q.forEach(function(a){a.x+=(a.x0-a.x)*.03;a.y+=(a.y0-a.y)*.03});
    coppie(function(a,b,ox,oy){var s=Math.abs(a.y-b.y)<1?(a.v===b.v?1:a.v):a.y<b.y?-1:1,m=oy*.25,u=a.x<b.x?-1:1,z=Math.min(ox*.2,2);a.y+=s*m*(a.porta?.3:1);b.y-=s*m*(b.porta?.3:1);a.x+=u*z;b.x-=u*z});
    q.forEach(function(a){a.y=lim(lim(a.y,a.y0-SU,a.y0+SU),a.h/2+3,A-a.h/2-3);a.x=lim(lim(a.x,a.x0-DI,a.x0+DI),a.w/2+4,L-a.w/2-4)});
  }
  for(t=0;t<120;t++){var n=0;coppie(function(a,b,ox){n++;var c=a.w>b.w?a:b,r=Math.min(ox,Math.max(2,Math.abs(a.w-b.w)));if(c.w<=POCO)c=c===a?b:a;c.w=Math.max(POCO,c.w-r)});if(!n)break}
  q.forEach(function(a){a.e.style.left=(100*a.x/L).toFixed(2)+"%";a.e.style.top=(100*a.y/A).toFixed(2)+"%";a.e.style.width=(100*a.w/L).toFixed(2)+"%";
    if(a.n>a.w+.5)a.e.querySelector("strong").style.fontSize=Math.max(9.5,12*(a.w-12)/(a.n-12)-.1).toFixed(1)+"px"}); /* un nome ancora troppo lungo si scrive un po' più piccolo */
}
function elenco(o,c,S,pan){
  return '<div class="pp-e '+c+'"><h3>'+Stemmi.di(o.n,"p")+'<span>'+esc(o.n)+'<small>'+esc(o.m)+(o.med?' · media '+uno(o.med):'')+'</small></span></h3>'
    +(o.u.length?'<ol>'+ordina(o.u).map(function(y,i){return '<li title="'+dettagli(y)+'" style="'+quando(i,c)+'"><em class="r'+y.p+'">'+Formazione.SIGLA[y.p]+'</em><span>'+esc(S[y.g.id])+'</span>'+freccia(y.f,"Forma")+'<b>'+y.v+'</b></li>'}).join("")+'</ol>':'<p>Formazione non disponibile.</p>')
    +(pan.length?'<p class="pp-p"><b>In panchina</b> '+pan.map(esc).join(", ")+'</p>':'')+'</div>'}
function voci(o,mia){
  var u=o.u.slice(),h=[],k,b,a=o.g.filter(function(g){return !g.abile&&(g.squal||g.stop)}).sort(function(x,y){return y.v-x.v}),d=u.filter(function(y){return y.g.diffida}),s=mia?u.filter(function(y){return y.g.cond<80}):[];
  function n(g){return esc(cognome(g.n))}
  k=u.sort(function(x,y){return y.v-x.v})[0];b=o.g.filter(function(g){return g.gol}).sort(function(x,y){return y.gol-x.gol||y.v-x.v})[0];
  if(k)h.push(["Uomo chiave","<b>"+n(k.g)+"</b> ("+k.v+")"]);if(b)h.push(["Capocannoniere","<b>"+n(b)+"</b>, "+b.gol+" gol"]);
  h.push(["Assenti",a.length?a.slice(0,4).map(function(g){return n(g)+(g.squal?" (squalificato)":"")}).join(", ")+(a.length>4?" e altri "+(a.length-4):""):"nessuno"]);
  if(d.length)h.push(["Diffidati",d.map(function(y){return n(y.g)}).join(", ")]);if(s.length)h.push(["Stanchi",s.map(function(y){return n(y.g)}).join(", ")]);
  return '<dl>'+h.map(function(y){return '<dt>'+y[0]+'</dt><dd>'+y[1]+'</dd>'}).join("")+'</dl>'}
function cognome(n){var i=n.indexOf(" ");return i<1?n:n.slice(i+1)}
function corti(l){var c={},o={};l.forEach(function(g){var k=cognome(g.n);c[k]=(c[k]||0)+1});l.forEach(function(g){var k=cognome(g.n);o[g.id]=c[k]>1&&k!==g.n?g.n.charAt(0)+". "+k:k});return o}
/* grafica delle ultime partite: una tessera per gara, dalla più vecchia, alta quanto l'esito */
function ultime(o){
  return '<div class="pp-u"><h4>'+Stemmi.di(o.n,"p")+'<span>'+esc(o.n)+'</span>'+(o.f?freccia(o.f,"Squadra"):'')+'</h4>'+(o.ult.length?'<div>'+o.ult.map(function(p){var av=p.h===o.n?p.a:p.h,t=p.h===o.n?p.gh+"–"+p.ga:p.ga+"–"+p.gh;
    return '<span class="'+p.e+'" title="'+esc(p.h+" "+p.gh+"–"+p.ga+" "+p.a)+'"><i>'+{v:"V",n:"N",p:"P"}[p.e]+'</i>'+Stemmi.di(av,"p")+'<b>'+t+'</b><small>'+(p.neutro?"neutro":p.h===o.n?"casa":"fuori")+'</small></span>'}).join("")+'</div>':'<p>Prima partita della stagione.</p>')+'</div>'}
function scontri(LEGHE,l,x,anno){
  if(!l.length)return '<p>Nessun precedente in questa carriera.</p>';
  var h=0,p=0,a=0;l.forEach(function(y){var d=y[1]===x.h?y[3]-y[4]:y[4]-y[3];if(d>0)h++;else if(d<0)a++;else p++});
  return '<div class="pp-s"><span><b>'+h+'</b>'+(h===1?"vittoria":"vittorie")+'<small>'+esc(x.h)+'</small></span><span><b>'+p+'</b>'+(p===1?"pareggio":"pareggi")+'</span><span><b>'+a+'</b>'+(a===1?"vittoria":"vittorie")+'<small>'+esc(x.a)+'</small></span></div><div class="pp-b" aria-hidden="true"><i class="h" style="flex:'+h+'"></i><i style="flex:'+p+'"></i><i class="a" style="flex:'+a+'"></i></div>'
    +'<ul>'+l.slice(0,5).map(function(y){return '<li><span>'+esc(y[1])+' <b>'+y[3]+'–'+y[4]+'</b> '+esc(y[2])+'</span><small>'+esc(Coppe.NOMI[y[5]]||(LEGHE[y[5]]||{}).name||"")+(y[0]===anno?", quest'anno":", "+(anno-y[0]===1?"un anno fa":(anno-y[0])+" anni fa"))+'</small></li>'}).join("")+'</ul>'}
function audioB(){var si=Suoni.acceso();return '<button class="muto" data-audio aria-pressed="'+si+'" title="Suoni dello stadio">'+PartitaVista.ico(si?"audio":"zitto")+'<span class="sr">Suoni dello stadio</span></button>'}

/* ---- opzioni della partita ----
   Stanno in W.mio.regole e W.mio.pausaGol, valgono anche per le partite non seguite. Qui solo i nomi: che cosa comportano è in docs/STAFF.md e non si dice nella pagina */
var LINEE=[["pochi","Pochi cambi"],["male","Fuori chi gioca male"],["riposo","Risparmia i titolari"],["sotto","Tutto per rimontare"],["avanti","Proteggi il vantaggio"],["tieni","Tieni un cambio fino all'80'"],["fisso","Non cambiare modulo"]],
  POSTO=[["mai","Solo il suo ruolo"],["secondo","Anche il secondo"],["si","Anche fuori posto"]],GIOVANI=[["sicuro","A risultato sicuro"],["puo","Quando si può"],["punta","Punta su di loro"]],ETA=23,CONTRO={pochi:["riposo"],riposo:["pochi"]},CHI=[["1","Lo staff"],["0","Io"]],aperte=false;
/* i giovani scelti che sono ancora in rosa e in età */
function scelti(R,G){return (R.cresci||[]).map(function(id){return G.filter(function(g){return g.id===id&&g.eta<=ETA})[0]}).filter(Boolean)}
function attive(R,G){var l=LINEE.filter(function(x){return R[x[0]]}).map(function(x){return x[1]});if(R.cambi===false)l.unshift("Cambi a mano");if(R.giovani==="puo")l.push("Giovani quando si può");if(R.giovani==="punta")l.push("Punta sui giovani");var c=scelti(R,G);if(c.length)l.push("Fai crescere "+c.map(function(g){return cognome(g.n)}).join(" e "));return l.length?l.join(" · "):"Nessuna linea scelta"}
function opzioni(M,Q){
  var R=M.regole,G=Q.g,campo={};Q.u.forEach(function(y){campo[y.g.id]=1});
  var gio=G.filter(function(g){return g.eta<=ETA&&g.r!=="P"}).sort(function(a,b){return a.eta-b.eta||b.v-a.v}),mie=scelti(R,G);
  function menu(i){return '<select data-c="'+i+'" aria-label="Fai crescere, '+(i?"secondo":"primo")+' giovane"><option value="">Nessuno</option>'+gio.map(function(g){return '<option value="'+esc(g.id)+'"'+(mie[i]&&mie[i].id===g.id?" selected":"")+(mie[1-i]&&mie[1-i].id===g.id?" disabled":"")+'>'+esc(cognome(g.n)+", "+g.eta+" anni, "+Formazione.SIGLA[g.r]+" "+g.v+(campo[g.id]?", titolare":g.abile?"":", fuori"))+'</option>'}).join("")+'</select>'}
  function sp(k,t,si){return '<label><input type="checkbox" role="switch" data-l="'+k+'"'+(si?" checked":"")+'><i aria-hidden="true"></i><span>'+t+'</span></label>'}
  function scelta(k,t,l,q){return '<div class="pp-tre"><span id="pp-'+k+'">'+t+'</span><div role="group" aria-labelledby="pp-'+k+'">'+l.map(function(x){return '<button data-s="'+k+'" data-v="'+x[0]+'" aria-pressed="'+(x[0]===q)+'">'+x[1]+'</button>'}).join("")+'</div></div>'}
  return '<details class="pp-op"'+(aperte?" open":"")+'><summary><b>Opzioni della partita</b><span data-att-l>'+esc(attive(R,G))+'</span></summary><div class="pp-opz"><section><h3>Cambi</h3>'
    +scelta("cambi","Chi li decide",CHI,R.cambi===false?"0":"1")+scelta("posto","Chi entra gioca",POSTO,R.posto||"secondo")+'</section><section><h3>Giovani</h3>'+scelta("giovani","Quando entrano",GIOVANI,R.giovani||"sicuro")+'<div class="pp-tre pp-cre"><span>Fai crescere</span>'+(gio.length?menu(0)+(gio.length>1?menu(1):""):'<p>Nessun giocatore di movimento fino a '+ETA+' anni in rosa.</p>')+'</div></section><section class="pp-lin"><h3>Linea dello staff</h3><div>'+LINEE.map(function(x){return sp(x[0],x[1],R[x[0]])}).join("")+'</div></section><section><h3>Partita</h3>'
    +sp("gol","Fermati dopo ogni gol",M.pausaGol)+'<label class="pp-vol"><span>Volume</span><input type="range" data-vol min="0" max="100" step="5" value="'+Suoni.volume()+'"></label><details class="pp-aut"><summary>Autori dei suoni</summary><p>'+Suoni.autori()+'</p></details></section></div></details>'}
function legaOpzioni(S,M,Q,salva){
  var d=S.querySelector(".pp-op"),R=M.regole;function tutti(q,f){Array.prototype.forEach.call(d.querySelectorAll(q),f)}
  function fatto(){d.querySelector("[data-att-l]").textContent=attive(R,Q.g);salva()}
  function premi(k,x){R[k]=x;tutti('[data-s="'+k+'"]',function(q){q.setAttribute("aria-pressed",q.getAttribute("data-v")===x)})}
  function spegni(z){R[z]=false;d.querySelector('[data-l="'+z+'"]').checked=false}
  d.addEventListener("toggle",function(){aperte=d.open});
  tutti("[data-l]",function(e){e.onchange=function(){var k=e.getAttribute("data-l");if(k==="gol")M.pausaGol=e.checked;else{R[k]=e.checked;if(e.checked)(CONTRO[k]||[]).forEach(spegni);if(k==="pochi"&&e.checked&&R.giovani)premi("giovani","sicuro")} /* le linee in contrasto si escludono */fatto()}});
  tutti("[data-s]",function(b){b.onclick=function(){var k=b.getAttribute("data-s"),x=b.getAttribute("data-v");R[k]=k==="cambi"?x==="1":x;if(k==="giovani"&&x!=="sicuro")spegni("pochi");tutti('[data-s="'+k+'"]',function(q){q.setAttribute("aria-pressed",q===b)});fatto()}});
  tutti("[data-c]",function(e){e.onchange=function(){var l=[];tutti("[data-c]",function(q){if(q.value)l.push(q.value)});R.cresci=l;tutti("[data-c]",function(q){Array.prototype.forEach.call(q.options,function(o){o.disabled=!!o.value&&o.value!==q.value&&l.indexOf(o.value)>=0})});fatto()}});
  d.querySelector("[data-vol]").oninput=function(){Suoni.regola(this.value)};
}

/* o = {x: la partita, v: W.live, comp, turno, posti, forza: confronto della forza già scritto (confronto in page.html)} */
function mostra(box,W,LEGHE,o,Az){
  PartitaVista.prepara();stile();var x=o.x,v=o.v,ico=PartitaVista.ico,E=Elo.classifica(W,LEGHE),H=squadra(W,LEGHE,x,v,"h",E),A=squadra(W,LEGHE,x,v,"a",E),IM=impianto(W,LEGHE,x,W.mio.n),dove=Coppe.indice(W)[IM.di].c,T=scena(W,x,dove,x.eu?70:LEGHE[x.id].level),R=arbitro(W,x,[H.c,A.c]),C=Colori.coppia(x.h,x.a).scuro,SH=corti(H.g),SA=corti(A.g),pag=Carriera.pagelle(W)||{};
  function pan(c){return ((pag[c]&&pag[c].p)||[]).map(function(g){return cognome(g.n)})}
  function lato(q,c){return '<div class="tv-q pp-'+c+'">'+Stemmi.di(q.n,"g")+'<strong style="--n:'+Math.max.apply(0,q.n.split(/[ -]/).map(function(z){return z.length}))+'">'+esc(q.n)+'</strong><small>'+esc(q.pos)+(q.mondo?'<br>'+num(q.mondo)+'º nel mondo':'')+'</small>'+(q.f?'<span class="pp-o">Forma '+freccia(q.f,"Squadra")+'</span>':'')+'</div>'}
  function info(t,d){return '<div><dt>'+t+'</dt><dd>'+d+'</dd></div>'}
  var comune=!x.neutro&&Finanze.nome(x.h).toLowerCase()===Finanze.nome(x.a).toLowerCase(); /* stadi con lo stesso nome, ma ogni club ha il suo: si dice di chi è */
  var chiave=[W.seed,W.anno,x.slot,x.h,x.a].join("|"),anima=visti.k!==chiave;visti.k=chiave;
  box.innerHTML='<section class="tv pp'+(anima?" anima":"")+'" style="--c1:'+C[0]+';--c2:'+C[1]+'" aria-label="Presentazione della partita"><div class="tv-n"><b>'+esc(o.comp)+'</b><span>'+esc(o.turno)+'</span><span>'+T.giorno.slice(0,3)+'<u>'+T.giorno.slice(3)+'</u>, <u>ore </u>'+T.ora+'</span></div>'
    +'<div class="pp-t">'+lato(H,"h")+'<div class="tv-v">VS</div>'+lato(A,"a")+(o.forza||"")
      +'<div class="pp-st'+(T.notte?" notte":"")+' c-'+T.cielo+'" inert>'+StadioVista.disegna(IM.F,IM.L,Colori.di(IM.di),"",IM.nome,0,{n:IM.di,c:Coppe.indice(W)[IM.di].c})+tempo(T.cielo)+'<p><b>'+esc(IM.nome)+(comune?'<small>stadio di casa: '+esc(x.h)+'</small>':'')+'</b><span>'+sole(T.cielo,T.notte)+CIELO[T.cielo]+', '+String(T.gradi).replace("-","−")+' °C</span></p></div></div>'
    +'<div class="pp-c"><div class="att" role="group" aria-label="Come vuoi cominciare">'+["d","e","o"].map(function(k){return '<button data-att="'+k+'" aria-pressed="'+(k===v.att)+'" title="'+PartitaVista.ATTT[k][1]+'">'+ico(k)+PartitaVista.ATTT[k][0]+'</button>'}).join("")+'</div><button class="vai" data-z="riprendi">'+ico("fischio")+'Calcio d\'inizio</button><div class="al"><button data-z="indietro">Cambia formazione</button><button data-z="finoAllaFine">Fino alla fine</button>'+audioB()+'</div></div>'+opzioni(W.mio,x.h===W.mio.n?H:A)
    +'<div class="pp-l"><button class="salta" data-salta>Salta la presentazione</button>'+elenco(H,"h",SH,pan("h"))+'<div class="pp-k">'+campo()+carte(H,"h",SH)+carte(A,"a",SA)+'</div>'+elenco(A,"a",SA,pan("a"))+'</div>'
    +'<div class="pp-x"><section><h3>La partita</h3><dl class="pp-i">'+info("Stadio",esc(IM.nome)+(x.neutro?"<small>campo neutro</small>":IM.af?"<small>il tuo non è in regola: si gioca in affitto</small>":""))+info("Capienza",(Stadi[IM.di]&&Stadi[IM.di][2]&&IM.posti===Stadi[IM.di][1]?"circa ":"")+num(IM.posti)+" posti")+info("Spettatori attesi","circa "+num(IM.sp))+info("Calcio d'inizio",T.giorno+", ore "+T.ora)+info("Meteo",CIELO[T.cielo]+", "+String(T.gradi).replace("-","−")+" °C")+info("Arbitro",Bandiere.svg(R.naz)+" "+esc(R.n))+(x.eu&&x.eu.and?info("Andata",x.eu.and[1]+"–"+x.eu.and[0]+" in casa di "+esc(x.a)):"")+'</dl></section>'
      +'<section><h3>Ultime partite</h3>'+ultime(H)+ultime(A)+'</section><section><h3>Scontri diretti</h3>'+scontri(LEGHE,diretti(W,x),x,W.anno)+'</section>'
      +'<section class="pp-d"><h3>Da tenere d\'occhio</h3><div><div><h4>'+Stemmi.di(x.h,"p")+'<span>'+esc(x.h)+'</span></h4>'+voci(H,x.h===W.mio.n)+'</div><div><h4>'+Stemmi.di(x.a,"p")+'<span>'+esc(x.a)+'</span></h4>'+voci(A,x.a===W.mio.n)+'</div></div></section></div></section>';
  var ca=box.querySelector(".pp-k");if(ca){distendi(ca);if(typeof ResizeObserver!=="undefined"){var la=ca.clientWidth;new ResizeObserver(function(){if(ca.clientWidth!==la){la=ca.clientWidth;distendi(ca)}}).observe(ca)}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){if(ca.isConnected)distendi(ca)})}
  var S=box.firstChild;function tutti(q,f){Array.prototype.forEach.call(S.querySelectorAll(q),f)}
  function audio(){var b=S.querySelector("[data-audio]");b.onclick=function(){Suoni.commuta(!Suoni.acceso());b.outerHTML=audioB();audio();S.querySelector("[data-audio]").focus()}}audio();legaOpzioni(S,W.mio,x.h===W.mio.n?H:A,Az.salva);
  tutti("[data-att]",function(b){b.onclick=function(){Az.att(b.getAttribute("data-att"));tutti("[data-att]",function(q){q.setAttribute("aria-pressed",q===b)})}});
  tutti("[data-z]",function(b){b.onclick=function(){Az[b.getAttribute("data-z")]()}});
  S.addEventListener("click",function(e){if(e.target.closest("button")&&!e.target.closest("[data-salta]"))return;S.classList.remove("anima")});
  Telecronaca.partita([x.h,x.a,o.comp,o.turno].join("|"),true);Suoni.ambiente("via",S,o.posti);
}
function stile(){
  if(document.getElementById("ppcss"))return;var s=document.createElement("style");s.id="ppcss";s.textContent=
  '.pp .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.pp{--su:#4FD08F;--giu:#FF6B5A}.pp .stemma.p{flex:none;margin:0}.pp-f{font-style:normal;font-size:.8em;display:inline-block;width:1.1em;text-align:center}.pp-f.su{color:var(--su)}.pp-f.giu{color:var(--giu)}'
  +'.pp-t{position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:4px 6px;padding:18px 10px 0;background:linear-gradient(105deg,color-mix(in srgb,var(--c1) 48%,#0C110E),#0C110E 50%,color-mix(in srgb,var(--c2) 48%,#0C110E))}.pp-o{font-size:13px;color:#E4EAE1}'
  /* confronto della forza: sotto gli stemmi, nello stesso riquadro */
  +'.pp-t .tv-c{grid-column:1/-1;padding:12px 6px 4px}@media(min-width:700px){.pp-t .tv-c{grid-row:2;grid-template-columns:1fr 1fr;gap:8px 32px;padding:12px 14px 14px}}'
  +'.pp-st{position:relative;grid-column:1/-1;overflow:hidden;margin:10px -10px 0;height:240px;background:linear-gradient(#4E93C8,#A9CFE4 75%)}.pp-st .stv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pp-st.c-nubi{background:linear-gradient(#6C9CC0,#C0D3DD 75%)}.pp-st.c-grigio,.pp-st.c-pioggia,.pp-st.c-neve{background:linear-gradient(#66737C,#A5AFB4 75%)}'
  +'.pp-st.notte{background:linear-gradient(#070D1C,#1B2A44 80%)}'
  +'.pp-m{position:absolute;inset:0;pointer-events:none;overflow:hidden}.pp-m.pioggia i{position:absolute;width:1.5px;height:17px;background:rgba(215,232,245,.6);transform:rotate(12deg)}.pp-m.neve i{position:absolute;width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.9)}'
  +'.pp-st p{position:absolute;z-index:1;left:0;right:0;bottom:0;margin:0;padding:0 10px 10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:4px 12px;font-size:14px}.pp-st p>*{background:rgba(8,12,9,.86);border-radius:6px;padding:3px 9px;line-height:24px}.pp-st p b small{display:block;font:400 12px/16px var(--font-body);padding-bottom:3px}.pp-st p b{font-family:var(--font-display);font-size:19px;font-weight:600}.pp-st p span{display:inline-flex;align-items:center;gap:6px}.pp .pi{width:20px;height:20px;flex:none}'
  /* comandi: sempre in vista, anche durante la presentazione */
  +'.pp-c{display:grid;gap:10px;padding:14px 12px;background:#121913;border-block:1px solid #29312A}.pp-c button{background:transparent;color:#E4EAE1;border:1px solid #566156;border-radius:8px;min-height:44px;padding:8px 12px;display:inline-flex;align-items:center;justify-content:center;gap:7px}.pp-c button:hover{border-color:#F3F6F1}.pp-c .att{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0}.pp-c .att button{padding:8px 4px;font-size:13.5px}.pp-c .att .pi{width:17px;height:17px}.pp-c .att button[aria-pressed="true"]{border-color:var(--oro);background:color-mix(in srgb,var(--oro) 20%,#0C110E);color:#fff}'
  +'.pp-c .vai{background:var(--oro);border-color:var(--oro);color:#14180F;font:600 21px/1.2 var(--font-display);letter-spacing:.05em;text-transform:uppercase}.pp-c .vai:hover{background:#FFD05C}.pp-c .al{display:flex;gap:6px}.pp-c .al button{flex:1 1 auto;font-size:13.5px;padding:8px}.pp-c .al .muto{flex:0 0 44px}'
  /* opzioni: chiuse mostrano in una riga le linee scelte */
  +'.pp details.pp-op{background:#121913;border:0;border-bottom:1px solid #29312A;border-radius:0;margin:0;padding:0}.pp-op>summary{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 10px;min-height:44px;padding:11px 40px 11px 14px;cursor:pointer;list-style:none;position:relative}.pp-op>summary::-webkit-details-marker{display:none}.pp-op>summary:after{content:"";position:absolute;right:18px;top:17px;width:8px;height:8px;border:solid #E4EAE1;border-width:0 2px 2px 0;transform:rotate(45deg)}.pp-op[open]>summary:after{transform:rotate(225deg);top:21px}.pp-op>summary b{font:600 17px/1.3 var(--font-display);letter-spacing:.02em;color:#F3F6F1}.pp-op>summary span{font:400 13.5px/1.35 var(--font-body);letter-spacing:0;text-transform:none;line-height:1.35;color:#A9B5A8;min-width:0}'
  +'.pp-opz{display:grid;gap:18px;padding:4px 14px 18px}.pp-opz section{min-width:0}.pp .pp-opz h3{font-size:15px;color:var(--oro);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}.pp-lin>div{display:grid;gap:0 24px}'
  +'.pp-opz label{display:flex;flex-direction:row-reverse;justify-content:space-between;align-items:center;gap:12px;min-height:44px;border-bottom:1px solid #232B24;font-size:14.5px;color:#E4EAE1;cursor:pointer}.pp-opz label input[type=checkbox]{position:absolute;opacity:0;width:1px;height:1px}.pp-opz label i{flex:none;width:40px;height:24px;border-radius:12px;background:#3A443B;position:relative;transition:background .15s}.pp-opz label i:after{content:"";position:absolute;left:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#E4EAE1;transition:translate .15s}.pp-opz input:checked+i{background:var(--oro)}.pp-opz input:checked+i:after{translate:16px 0;background:#14180F}.pp-opz input:focus-visible+i{outline:2px solid #F3F6F1;outline-offset:2px}.pp-opz .pp-vol{flex-direction:row}.pp-vol input{flex:0 1 180px;min-width:0;accent-color:var(--oro)}'
  +'.pp-tre{padding:8px 0}.pp-tre>span{display:block;font-size:13px;color:#A9B5A8;margin-bottom:5px}.pp-tre>div{display:flex;border:1px solid #566156;border-radius:8px;overflow:hidden}.pp-tre button{flex:1 1 0;min-height:44px;padding:6px 5px;border:0;border-radius:0;background:transparent;color:#E4EAE1;font-size:13px;line-height:1.2}.pp-tre button+button{border-left:1px solid #566156}.pp-tre button[aria-pressed="true"]{background:color-mix(in srgb,var(--oro) 22%,#0C110E);color:#fff;font-weight:600}.pp details.pp-aut{margin:6px 0 0;padding:0;background:none;border:0;font-size:13px;color:#A9B5A8}.pp-aut summary{cursor:pointer;min-height:44px;padding:12px 0;font:400 13px/20px var(--font-body);letter-spacing:0;text-transform:none;color:#A9B5A8}.pp-aut a{color:inherit}.pp-cre select{display:block;width:100%;min-height:44px;margin:0 0 8px;padding:8px 10px;border:1px solid #566156;border-radius:8px;background:#0C110E;color:#E4EAE1;font:400 14.5px var(--font-body)}.pp-cre p{margin:0;font-size:13.5px;color:#A9B5A8}'
  +'@media(min-width:900px){.pp-opz{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 28px}.pp-opz .pp-lin{grid-column:1/-1;grid-row:2}.pp-lin>div{grid-template-columns:1fr 1fr}}'
  /* formazioni */
  +'.pp-l{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;padding:14px 10px}.pp-k,.pp .salta{display:none}.pp-e{min-width:0;--c:var(--c1)}.pp-e.a{--c:var(--c2)}.pp h3,.pp h4{margin:0;font-family:var(--font-display);font-weight:600;line-height:1.15;color:#F3F6F1}.pp-e h3{display:flex;align-items:center;gap:7px;font-size:16px;padding-bottom:7px;border-bottom:3px solid var(--c)}.pp-e h3 span{min-width:0;overflow-wrap:anywhere}.pp-e h3 small{display:block;font:400 12px/1.3 var(--font-body);color:#B8C3B7}'
  +'.pp-e ol{list-style:none;margin:0;padding:0}.pp-e li{display:grid;grid-template-columns:17px minmax(0,1fr) 13px 22px;gap:5px;align-items:center;min-height:27px;border-bottom:1px solid #232B24;font-size:13.5px}.pp-e li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pp-e li b{font-family:var(--font-display);font-size:15.5px;text-align:right}.pp em{font:700 10.500px/16px var(--font-body);text-align:center;border-radius:3px;color:#fff}.pp .rP{background:#8A5C00}.pp .rD{background:#2A6473}.pp .rC{background:#0B6E4F}.pp .rA{background:#A13A26}.pp-p{margin:8px 0 0;font-size:12px;line-height:1.4;color:#A9B5A8}.pp-p b{display:block;color:#E4EAE1}'
  /* sotto: informazioni */
  +'.pp-x{display:grid;grid-template-columns:minmax(0,1fr);gap:10px;padding:0 10px 14px}.pp-x>section{background:#141B16;border-radius:10px;padding:12px 14px;min-width:0}.pp-x h3{color:var(--oro);text-transform:uppercase;letter-spacing:.06em;font-size:16px;margin-bottom:8px}.pp-x h4{display:flex;align-items:center;gap:7px;font-size:15px}.pp-x h4 span{min-width:0}.pp-x p{margin:4px 0;font-size:13.5px;color:#B8C3B7}.pp dl{margin:0}.pp dt{color:#A9B5A8;font-size:12.5px}.pp dd{margin:0;font-size:14px;line-height:1.35}'
  +'.pp-i>div{display:grid;grid-template-columns:118px minmax(0,1fr);gap:8px;align-items:baseline;padding:4px 0;border-bottom:1px solid #232B24}.pp-i>div:last-child{border:0}.pp-i small{display:block;color:#A9B5A8;font-size:12px}'
  +'.pp-u+.pp-u{margin-top:12px}.pp-u>div{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:5px;margin-top:6px}.pp-u>div>span{display:grid;justify-items:center;gap:3px;padding:0 2px 5px;background:#1C251E;border-radius:6px;overflow:hidden}.pp-u>div i{font:700 11px/17px var(--font-body);justify-self:stretch;margin:0 -2px;text-align:center;background:#7C877C;color:#0C110E}.pp-u .v i{background:var(--su)}.pp-u .p i{background:var(--giu)}.pp-u>div b{font-family:var(--font-display);font-size:17px;line-height:1}.pp-u small{font-size:11px;color:#A9B5A8;line-height:1}.pp-u .stemma.p{margin:2px 0 0}'
  +'.pp-s{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));text-align:center;font-size:12.5px;color:#B8C3B7}.pp-s b{display:block;font:600 27px/1 var(--font-display);color:#F3F6F1}.pp-s small{display:block;font-size:11.5px}.pp-b{display:flex;gap:2px;height:7px;margin:8px 0;border-radius:4px;overflow:hidden}.pp-b i{background:#7C877C}.pp-b .h{background:var(--c1)}.pp-b .a{background:var(--c2)}.pp-x ul{list-style:none;margin:0;padding:0}.pp-x li{padding:5px 0;border-top:1px solid #232B24;font-size:13.5px}.pp-x li small{display:block;color:#A9B5A8;font-size:12px}'
  +'.pp-d>div{display:grid;gap:14px}.pp-d dl{display:grid;grid-template-columns:104px minmax(0,1fr);gap:4px 8px;margin-top:6px;align-items:baseline}'
  +'.pp .tv-n u{text-decoration:none}@media(max-width:619px){.pp .tv-n u{display:none}.pp-t{padding-top:12px}.pp-t .tv-q{gap:5px}.pp .tv-n{flex-wrap:nowrap}.pp .tv-n span{white-space:nowrap}.pp .tv-n span:nth-child(2){overflow:hidden;text-overflow:ellipsis}.pp .tv-n b{flex:none}}@media(min-width:620px){.pp-x{grid-template-columns:repeat(2,minmax(0,1fr))}}'
  /* computer: stadio in mezzo alle squadre, campo in mezzo agli elenchi */
  +'@media(min-width:900px){.pp-t{grid-template-columns:minmax(0,1fr) minmax(0,1.9fr) minmax(0,1fr);padding:0 14px;gap:14px}.pp-t .tv-v{display:none}.pp-st{grid-column:2;grid-row:1;height:330px;margin:0;clip-path:polygon(7% 0,100% 0,93% 100%,0 100%)}.pp-st p{padding-inline:40px}.pp-h{grid-column:1;grid-row:1}.pp-a{grid-column:3;grid-row:1}'
    +'.pp-c{grid-template-columns:auto minmax(200px,1fr) auto;align-items:center;padding:10px 14px}.pp-c .att button{padding:8px 12px}.pp-l{grid-template-columns:196px minmax(0,1fr) 196px;padding:14px}}'
  /* tablet in verticale: a sinistra le due squadre, a destra lo stadio; campo a tutta larghezza sopra gli elenchi */
  +'@media(min-width:700px) and (max-width:899px){.pp-t{grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) 50%;padding:0 0 0 10px;background:linear-gradient(105deg,color-mix(in srgb,var(--c1) 48%,#0C110E),#0C110E 28%,color-mix(in srgb,var(--c2) 48%,#0C110E) 56%)}.pp-t .tv-v{font-size:24px}.pp-t .tv-q strong{font-size:min(27px,calc(225px/var(--n,8)));max-width:100%;overflow-wrap:anywhere}.pp-st{grid-column:4;grid-row:1;height:300px;margin:0 0 0 8px;clip-path:polygon(9% 0,100% 0,100% 100%,0 100%)}.pp-st p{padding-left:30px}.pp-k{grid-column:1/-1;grid-row:1}}'
  +'@media(min-width:700px){.pp-k{display:block;position:relative;height:414px;border-radius:10px;overflow:hidden;background:#1C4A31}.pp-k>svg{position:absolute;inset:0;width:100%;height:100%}'
    +'.pp-g{--c:var(--c1);position:absolute;translate:-50% -50%;width:11.400%;padding:3px 5px 4px;border-radius:6px;background:#0C110E;border-top:3px solid var(--c);box-shadow:0 2px 6px rgba(0,0,0,.45);line-height:1.15}.pp-g.a{--c:var(--c2)}.pp-g>span{display:flex;align-items:center;gap:5px}.pp-g em{background:none!important;color:#B8C3B7;line-height:1}.pp-g b{font-family:var(--font-display);font-size:17px}.pp-g .pp-f{margin-left:auto}.pp-g strong{display:block;font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}'
    +'@media(min-width:900px){.pp-x{grid-template-columns:repeat(3,minmax(0,1fr));padding:0 14px 14px}.pp-d{grid-column:1/-1}.pp-d>div{grid-template-columns:1fr 1fr}}'
  +'@media(prefers-reduced-motion:no-preference){.pp-m.pioggia i{animation:pp-pi .7s linear infinite}.pp-m.neve i{animation:pp-ne 5s linear infinite}@keyframes pp-pi{from{translate:0 -40px}to{translate:-12px 70px;opacity:.2}}@keyframes pp-ne{from{translate:0 -50px}50%{translate:10px 0}to{translate:-4px 60px;opacity:.2}}}'
  +'@media(min-width:700px) and (prefers-reduced-motion:no-preference){.pp.anima .pp-st{animation:pp-st 2.2s ease-out both}.pp.anima .pp-st .stv{animation:pp-zo 3.6s ease-out both}.pp.anima .pp-h{animation:pp-sx .7s 1.5s cubic-bezier(.2,.8,.3,1) both}.pp.anima .pp-a{animation:pp-dx .7s 2s cubic-bezier(.2,.8,.3,1) both}.pp.anima .pp-g{animation:pp-gi .45s var(--t) cubic-bezier(.2,1.5,.4,1) both}.pp.anima .pp-e li{animation:pp-li .4s var(--t) ease-out both}.pp.anima .pp-p{animation:pp-st .6s 10.2s both}'
    +'.pp.anima .salta{display:block;position:absolute;z-index:3;left:50%;bottom:24px;transform:translateX(-50%);background:rgba(5,8,6,.82);color:#F3F6F1;border:1px solid #566156;border-radius:99px;padding:8px 18px;font-size:13px;animation:pp-via .3s 10.500s both}}'
  +'@keyframes pp-st{from{opacity:0}}@keyframes pp-zo{from{transform:scale(1.5)}}@keyframes pp-sx{from{opacity:0;transform:translateX(-70px)}}@keyframes pp-dx{from{opacity:0;transform:translateX(70px)}}@keyframes pp-gi{from{opacity:0;scale:.4}}@keyframes pp-li{from{opacity:0;transform:translateY(8px)}}@keyframes pp-via{to{opacity:0;visibility:hidden}}';
  document.head.appendChild(s);
}
return {mostra:mostra,impianto:impianto,spettatori:spettatori};
})();
