/* Grafica della partita seguita: tabellone, andamento, campo a fasce con i tiri, barre, cronaca, icone, tempo che scorre.
   Riceve solo dati già pronti (vedi renderLive in page.html) e non modifica lo stato. Scelte e campi facoltativi: docs/GRAFICA_PARTITA.md.
   PartitaVista.mostra(contenitore, dati, azioni)
     dati   S: W.live.stat, m: minuto, da: minuto da cui far scorrere il tempo (null = fermo), fine, gh, ga, mia: "h"|"a", att, casa, ospiti,
            comp, turno, ev: [{m,k,c,p,n}], altre: [{h,a,gol:[{m,c}]}]
            facoltativi per le coppe: andata: {gh,ga} (gol della squadra di casa e ospite di OGGI nella gara di andata), fase: testo al posto del minuto,
            durata: minuti totali (124 con i supplementari), poi: "sup"|"rig" se dopo questa pausa si va ai supplementari o ai rigori,
            rigori: {p: chi comincia, h:[1,0,…], a:[…]}, passa: "h"|"a" se la gara decide il turno, coppa: true se è la finale
            pag: {h, a} da Carriera.pagelle: giocatori con il voto a ogni blocco; null se la squadra non ha una rosa
     azioni att(k), riprendi(), finoAllaFine(), continua() */
var PartitaVista=(function(Stat,Colori,Stemmi){
"use strict";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---- icone: griglia 24, tratto 2, estremi tondi, colore del testo ---- */
var ICO={
  gol:'<circle cx="12" cy="12" r="9"/><path d="M12 8l3.8 2.8-1.45 4.4h-4.7L8.2 10.8z" fill="currentColor"/><path d="M12 3v5M20.6 9.3l-4.8 1.5M17.3 19.3l-2.9-4.1M6.7 19.3l2.9-4.1M3.4 9.3l4.8 1.5"/>',
  porta:'<path d="M3 19V5h18v14"/><circle cx="12" cy="14" r="3" fill="currentColor"/>',
  tiro:'<circle cx="6" cy="18" r="3"/><path d="M9.5 14.5L20 4M13 4h7v7"/>',
  occasione:'<path d="M12 3l2.7 5.8 6.3.8-4.6 4.3 1.2 6.3L12 17.1l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>',
  angolo:'<path d="M6 21V3l11 4.5L6 12"/><path d="M6 21h6a6 6 0 0 0-6-6"/>',
  fallo:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.8v.2"/>',
  giallo:'<rect x="7" y="4" width="10" height="16" rx="2" fill="var(--gold)"/>',
  rosso:'<rect x="7" y="4" width="10" height="16" rx="2" fill="var(--rel)"/><path d="M10 9.5l4 5M14 9.5l-4 5"/>',
  possesso:'<circle cx="12" cy="12" r="3.5" fill="currentColor"/><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.500M20 4v4.500h-4.500M20 12a8 8 0 0 1-13.700 5.600L4 15.500M4 20v-4.500h4.500"/>',
  campo:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M12 5v14M3 9.500h3v5H3M21 9.500h-3v5h3"/>',
  o:'<path d="M6 12l6-6 6 6M6 18l6-6 6 6"/>',
  e:'<path d="M5 9h14M5 15h14"/>',
  d:'<path d="M12 3l8 3v5.500c0 4.700-3.300 8-8 9.500-4.700-1.500-8-4.800-8-9.500V6z"/>',
  fischio:'<circle cx="8.500" cy="14" r="5.500"/><path d="M8.500 8.500H21v4.500h-7M8.500 14v.1M15 5V3M19 5.500l1-1.500"/>',
  intervallo:'<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
  supplementari:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9.500 2h5"/>',
  rigore:'<path d="M4 13V4h16v9"/><circle cx="12" cy="19" r="2" fill="currentColor"/><path d="M12 14.500V9M9.500 11L12 8.500l2.500 2.500"/>',
  assist:'<path d="M3 17c5 0 8-2 11-7M9.500 9.500L14 10l1 4.500"/><circle cx="19" cy="7" r="2.500" fill="currentColor"/>',
  papera:'<path d="M3 13c2 6 13 7 15 1 .6-2-.6-3-.6-5"/><circle cx="15" cy="7" r="3"/><path d="M18 7h4M3 13c4 1 6 0 8-2"/>',
  infortunio:'<path d="M12 5v14M5 12h14" stroke="var(--rel)" stroke-width="3"/>',
  cambio:'<path d="M7 20V5M3.500 8.500L7 5l3.500 3.500M17 4v15M13.500 15.500L17 19l3.500-3.500"/>',
  si:'<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5-6"/>',
  no:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'
};
function ico(k,cl){return '<svg class="pi'+(cl?" "+cl:"")+'" viewBox="0 0 24 24" aria-hidden="true">'+(ICO[k]||"")+'</svg>'}
var ATTT={d:["Difensivo","Pochi rischi, poche occasioni"],e:["Equilibrato","La squadra gioca come sa"],o:["Offensivo","Si attacca, ma dietro ci si scopre"]};

var CSS='.pv{display:grid;gap:14px;margin-top:16px;--ch:var(--hc);--ca:var(--ac)}.pv .card h2{display:flex;justify-content:space-between;align-items:center;gap:8px}'
+'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .pv{--ch:var(--hs);--ca:var(--as)}}:root[data-theme="dark"] .pv{--ch:var(--hs);--ca:var(--as)}.pv .h{--c:var(--ch)}.pv .a{--c:var(--ca)}'
+'.pv [data-p="tab"]{background:linear-gradient(100deg,color-mix(in srgb,var(--ch) 20%,var(--surface)) 0%,var(--surface) 42%,var(--surface) 58%,color-mix(in srgb,var(--ca) 20%,var(--surface)) 100%);border-top:0;position:relative;overflow:hidden}.pv [data-p="tab"]:before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:linear-gradient(90deg,var(--ch) 0 50%,var(--ca) 50% 100%)}'
+'.pi{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px}'
+'.pv .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}'
+'.tab-c{text-align:center;font-size:12.5px;color:var(--muted)}.tab-r{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:4px 12px;align-items:start;margin-top:6px}'
+'.tab-n{font-weight:600;font-size:clamp(15px,4.4vw,22px);line-height:1.2;overflow-wrap:anywhere}.tab-n .stemma{margin-bottom:6px}.tab-n.a{text-align:right}.tab-n.a .stemma{margin-left:auto}.tab-n small{display:block;font-weight:400;font-size:12px;color:var(--muted)}'
+'.tab-p{font-family:var(--font-display);font-weight:600;font-size:clamp(38px,12vw,60px);line-height:1;white-space:nowrap;padding:2px 6px;border-radius:8px}'
+'.tab-m{text-align:center;font-family:var(--font-display);font-size:17px;letter-spacing:.04em;line-height:1.3;margin:4px auto 0;max-width:118px}.tab-m .pi{margin-right:6px}'
+'.tab-g{font-size:13px;color:var(--muted);align-self:start;display:flex;flex-wrap:wrap;gap:2px 8px}.tab-g.a{justify-content:flex-end}.tab-g span{min-width:0;overflow-wrap:anywhere}.tab-g .pi{width:13px;height:13px;vertical-align:-2px;margin-right:3px}'
+'.gol-ora .tab-p{animation:pvgol .7s ease-out}@keyframes pvgol{0%,60%{background:var(--gold);color:var(--bg);transform:scale(1.08)}100%{transform:none}}'
+'.rig{display:flex;gap:3px;flex-wrap:wrap}.rig.a{justify-content:flex-end}.rig .no{color:var(--muted)}'
+'.and{position:relative}.and .corsia{position:relative;height:22px}.and .corsia .pi{position:absolute;top:2px;transform:translateX(-50%);width:17px;height:17px}.and .corsia .giallo{stroke-width:1.500;width:13px;height:13px;top:4px}.and .graf{position:relative;height:112px}'
+'.and .graf svg{position:absolute;inset:0;width:100%;height:100%}.and .mo rect{fill:var(--c)}.leg i{display:inline-block;width:9px;height:9px;border-radius:2px;background:var(--c);margin-right:5px}'
+'.and .asse{position:relative;height:16px;font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums}.and .asse span{position:absolute;transform:translateX(-50%)}'
+'.nota{font-size:12.5px;color:var(--muted);min-height:19px;margin:4px 0 0!important}'
+'.pv .due{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}.pv .col{display:grid;gap:14px;min-width:0;align-content:start}'
+'.pv .att button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;padding:9px 4px}.pv .att small{line-height:1.3}.pv .att .pi{width:22px;height:22px}'
+'.sel{display:inline-flex;border:1px solid var(--line);border-radius:6px;overflow:hidden}.sel button{border:0;border-radius:0;padding:3px 9px;font-size:12px;letter-spacing:0;text-transform:none}.sel button[aria-pressed="true"]{background:var(--fg);color:var(--bg)}'
+'.campo{display:block;width:100%;height:auto}.campo .l{fill:none;stroke:var(--muted);stroke-width:.35;opacity:.75}.campo text{font-family:var(--font-body);fill:var(--fg);font-size:4.4px;font-weight:600;text-anchor:middle}.campo .h,.campo .a{fill:var(--c);stroke:var(--c)}'
+'.campo .t{stroke:var(--surface);stroke-width:.5}.campo .t.f{fill:var(--surface);stroke:var(--c);stroke-width:.7}.campo .t.g{stroke:var(--fg);stroke-width:.8}'
+'.versi{display:flex;justify-content:space-between;gap:10px;font-size:12px;color:var(--muted);margin-bottom:4px}.versi span{min-width:0;overflow-wrap:anywhere}.versi .h{text-align:right}'
+'.leg{display:flex;flex-wrap:wrap;gap:4px 14px;font-size:12px;color:var(--muted);margin-top:6px}.leg svg{width:12px;height:12px;vertical-align:-2px;margin-right:4px}'
+'.st{margin:9px 0}.st div:first-child{display:grid;grid-template-columns:44px minmax(0,1fr) 44px;align-items:center;font-size:13.5px}.st b{font-family:var(--font-display);font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}.st b:last-child{text-align:right}.st span{text-align:center;color:var(--muted)}.st span .pi{width:15px;height:15px;margin-right:5px}'
+'.st .bar{display:flex;gap:2px;height:6px;margin-top:3px}.st.gr .bar{height:12px}.st .bar i{display:block;border-radius:3px;background:var(--c);min-width:2px;transition:flex-grow .25s}.st .bar .vuota{background:var(--surface-2)}'
+'.crn{list-style:none;margin:0;padding:0;display:grid;gap:7px;font-size:14px;max-height:330px;overflow-y:auto}.crn li{display:grid;grid-template-columns:44px 20px minmax(0,1fr);gap:6px;align-items:start}.crn b{font-family:var(--font-display);font-weight:500;color:var(--muted);text-align:right;font-variant-numeric:tabular-nums}.crn .pi{margin-top:2px;vertical-align:0}.crn .gol{font-weight:600}.crn .gol .pi,.crn .mia .pi{color:var(--c)}'
+'.riep{border-left:4px solid var(--gold)}.pv .azioni{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.pv .azioni label{font-size:12.5px;color:var(--muted);display:inline-flex;gap:6px;align-items:center;margin-left:auto}'
+'.pagd{display:grid;gap:18px}.pagd h3{display:flex;align-items:center;font-size:15px;margin:0 0 4px}.pagd h3 small{margin-left:auto;font-weight:400;color:var(--muted);font-size:12.5px}'
+'.gio{display:grid;grid-template-columns:22px minmax(0,1fr) auto 46px 40px;gap:4px 8px;align-items:center;min-height:32px;border-bottom:1px solid var(--line);font-size:14px;padding:2px 0}.gio>i{font-style:normal;font-size:11px;text-align:center;border-radius:4px;background:color-mix(in srgb,var(--c) 22%,var(--surface));line-height:20px}'
+'.gio .nm{min-width:0;display:flex;align-items:baseline;white-space:nowrap}.gio .nm span{min-width:0;overflow:hidden;text-overflow:ellipsis}.gio .nm small{flex:none;color:var(--muted);font-size:11.5px;margin-left:6px;font-variant-numeric:tabular-nums}.gio.ris .nm{padding-left:14px}.gio.ris .nm:before{content:"";display:inline-block;width:7px;height:9px;border:solid var(--muted);border-width:0 0 1.5px 1.5px;margin-right:6px;flex:none;align-self:center;position:relative;top:-3px}.gio.fuori .nm{color:var(--muted)}'
+'.gio .ic{display:flex;gap:2px;align-items:center}.gio .ic .pi{width:14px;height:14px}.gio .str{display:flex;align-items:flex-end;gap:2px;height:20px}.gio .str b{flex:1;max-width:6px;background:var(--muted);border-radius:1px;opacity:.55}.gio .str b:last-child{opacity:1;background:var(--c)}'
+'.vt{font-family:var(--font-display);font-size:17px;font-weight:600;text-align:center;border-radius:5px;line-height:26px;background:var(--surface-2);position:relative;font-variant-numeric:tabular-nums}.vt.su{background:color-mix(in srgb,var(--z1) 24%,var(--surface))}.vt.top{background:var(--z1);color:var(--on-accent)}.vt.giu{background:color-mix(in srgb,var(--rel) 24%,var(--surface))}.vt.sv{font-size:12px;font-weight:400;color:var(--muted)}.vt em{position:absolute;right:2px;top:-1px;font:700 9px/12px var(--font-body);font-style:normal}'
+'.pan{font-size:12.5px;color:var(--muted);margin:8px 0 0}.schede button{display:inline-flex;align-items:center;min-width:0;white-space:nowrap}.schede button span{min-width:0;overflow:hidden;text-overflow:ellipsis}'
+'@media(min-width:860px){.pagd{grid-template-columns:repeat(2,minmax(0,1fr));gap:28px}.schede{display:none}}@media(max-width:480px){.gio{grid-template-columns:20px minmax(0,1fr) auto 34px 36px;gap:4px 6px}.gio.ris .nm{padding-left:4px}.gio .nm small{margin-left:4px;font-size:11px}}@media(max-width:859px){.pv .opag>h2{flex-wrap:wrap}.schede{display:flex;flex:1 1 100%}.schede button{flex:1 1 0;justify-content:center;padding:7px 8px;font-size:13px}.pagd>[data-lato]{display:none}.pagd>.vista{display:block}.pagd h3{display:none}}'
+'@media(max-width:859px){.pv>.due{display:contents}.pv>*{order:0}.pv .opag{order:3}.pv .col{display:contents}.o1{order:1}.o2{order:2}.o3{order:4}.o4{order:5}.o5{order:6}.o6{order:7}}@media(min-width:860px){.pv .due{grid-template-columns:minmax(0,3fr) minmax(0,2.3fr);align-items:start}}'
+'@media(prefers-reduced-motion:reduce){.gol-ora .tab-p{animation:none}.st .bar i{transition:none}}';

/* ---- stato della vista (non della partita) ---- */
/* squadra mostrata sul telefono: "" = la tua */
var sqVista="",NOTA="Tocca una barra per vedere il minuto.",corsa=0,finestra="tot",annuncio=null,VEL=105;
function preparaPagina(){
  if(document.getElementById("pvcss"))return;
  var s=document.createElement("style");s.id="pvcss";s.textContent=CSS;document.head.appendChild(s);
  annuncio=document.createElement("div");annuncio.setAttribute("aria-live","polite");annuncio.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)";document.body.appendChild(annuncio);
}
function fermo(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function animato(){try{return localStorage.getItem("simcamp_tempo")!=="no"}catch(e){return true}}

function golDi(D,m){return D.ev.filter(function(e){return e.k==="gol"&&e.m<=m+1e-9})}
function punteggio(D,m){var o=[0,0];golDi(D,m).forEach(function(e){o[e.c==="h"?0:1]++});return o}
function nomeDi(D,c){return c==="h"?D.casa:D.ospiti}
function durata(D){return Math.max(Stat.DUR,D.durata||0,D.S.mo.length)}

/* ---- tabellone ---- */
/* nr = rigori già mostrati mentre si tirano */
function tabellone(D,m,corre,nr){
  var R=D.rigori;if(R&&nr!==undefined){var x=Math.ceil(nr/2),y=Math.floor(nr/2);R={h:R.h.slice(0,R.p==="h"?x:y),a:R.a.slice(0,R.p==="h"?y:x)}}
  var p=punteggio(D,m),fine=D.fine&&!corre,sosta=!corre&&Math.abs(m-45)<1e-6;
  var quando=nr!==undefined?ico("rigore")+"Rigori":D.fase&&!corre?ico("supplementari")+esc(D.fase):fine?ico("fischio")+"Fine partita":sosta?ico("intervallo")+"Intervallo":ico(m>Stat.DUR?"supplementari":"fischio")+Stat.etichetta(m)+"'";
  function marc(c){return '<div class="tab-g '+c+'">'+golDi(D,m).filter(function(e){return e.c===c}).map(function(e){return '<span>'+ico("gol")+(e.n?esc(e.n)+" ":"")+Stat.etichetta(e.m)+"'</span>"}).join("")+'</div>'}
  function rig(c){return '<div class="rig '+c+'">'+R[c].map(function(x){return ico(x?"si":"no",x?"":"no")}).join("")+'<span class="sr">'+esc(nomeDi(D,c))+": "+somma(R[c])+' rigori segnati</span></div>'}
  function somma(a){return (a||[]).reduce(function(x,y){return x+(y?1:0)},0)}
  return '<div class="tab-c">'+esc(D.comp||"")+(D.turno?" · "+esc(D.turno):"")+(D.andata?'<br>Andata '+(+D.andata.ga)+"–"+(+D.andata.gh)+' · complessivo <b>'+(p[0]+ +D.andata.gh)+"–"+(p[1]+ +D.andata.ga)+'</b>':"")+'</div>'
    +'<div class="tab-r"><div class="tab-n h">'+Stemmi.di(D.casa,"g")+esc(D.casa)+(D.mia==="h"?"<small>la tua squadra</small>":"")+'</div><div class="tab-p">'+p[0]+"–"+p[1]+'</div><div class="tab-n a">'+Stemmi.di(D.ospiti,"g")+esc(D.ospiti)+(D.mia==="a"?"<small>la tua squadra</small>":"")+'</div>'
    +marc("h")+'<div class="tab-m">'+quando+'</div>'+marc("a")
    +(R&&(!corre||nr!==undefined)?rig("h")+'<div class="tab-m">'+ico("rigore")+somma(R.h)+"–"+somma(R.a)+'</div>'+rig("a"):"")+'</div>';
}

/* ---- cambi di atteggiamento, letti dai tratti ---- */
function cambi(D){
  var o=[],prec={h:null,a:null},t0=0;
  D.S.tr.forEach(function(t,i){[["h",t.a],["a",t.b]].forEach(function(x){if(prec[x[0]]!==null&&prec[x[0]]!==x[1]||prec[x[0]]===null&&x[1]!=="e")o.push({m:t0,c:x[0],k:x[1]});prec[x[0]]=x[1]});t0=t.m});
  return o;
}
/* ---- andamento: una barra al minuto, in alto la squadra di casa, in basso l'ospite ---- */
function andamento(D,m){
  var n=durata(D),b="",g="",i,x,h;
  for(i=0;i<Math.min(D.S.mo.length,Math.ceil(m-1e-9));i++){x=D.S.mo[i];h=Math.max(1,Math.abs(x)*.46);b+='<rect class="'+(x>=0?"h":"a")+'" x="'+(i+.12)+'" width=".76" y="'+(x>=0?50-h:50).toFixed(1)+'" height="'+h.toFixed(1)+'"/>'}
  var linee=[15,30,45,60,75,90].concat(n>100?[105,120]:[]);
  linee.forEach(function(q){var X=q>90?q+4:q;g+='<path d="M'+X+' 0V100" stroke="var(--line)" stroke-width="'+(q===45||q===90?1.5:1)+'" vector-effect="non-scaling-stroke"/>'});
  function corsia(c){
    var e=golDi(D,m).filter(function(e){return e.c===c}).map(function(e){return {m:e.m,k:"gol",t:"gol"}}).concat(D.ev.filter(function(e){return e.k==="rosso"&&e.c===c&&e.m<=m}).map(function(e){return {m:e.m,k:"rosso"}}))
      .concat(D.S.gi.filter(function(e){return e.c===c&&e.m<=m}).map(function(e){return {m:e.m,k:"giallo"}}),cambi(D).filter(function(e){return e.c===c&&e.m<m-1e-9||e.c===c&&e.m===0&&m>0}).map(function(e){return {m:e.m,k:e.k}}))
      .sort(function(a,b){return a.m-b.m});
    /* niente icone una sull'altra: distanza minima, prima da sinistra e poi rientrando da destra */
    var P=e.map(function(x){return Math.max(2.6,100*x.m/n)}),min=5.200,k;for(k=1;k<P.length;k++)P[k]=Math.max(P[k],P[k-1]+min);
    if(P.length&&P[P.length-1]>97.4){P[P.length-1]=97.4;for(k=P.length-2;k>=0;k--)P[k]=Math.min(P[k],P[k+1]-min)}
    return '<div class="corsia '+c+'">'+e.map(function(x,i){return ico(x.k,x.k==="giallo"?"giallo":"").replace("<svg ",'<svg style="left:'+P[i].toFixed(1)+'%;'+(x.k==="gol"?"color:var(--c)":"")+'" ')}).join("")+'</div>';
  }
  return corsia("h")+'<div class="graf"><svg viewBox="0 0 '+n+' 100" preserveAspectRatio="none" aria-hidden="true"><g>'+g+'</g><g class="mo">'+b+'</g><path d="M0 50H'+n+'" stroke="var(--muted)" stroke-width="1" vector-effect="non-scaling-stroke"/></svg>'+'</div>'+corsia("a")
    +'<div class="asse" aria-hidden="true">'+linee.map(function(q){return '<span style="left:'+(100*(q>90?q+4:q)/n).toFixed(1)+'%">'+q+"'</span>"}).join("")+'</div>';
}
function testoAndamento(D,m){
  var o=[],i,k;for(i=0;i<Math.min(D.S.mo.length,Math.ceil(m));i+=15){var a=D.S.mo.slice(i,i+15),x=a.reduce(function(p,q){return p+q},0)/a.length;k=Math.min(i+15,D.S.mo.length);if(i+15>=90){a=D.S.mo.slice(75);k="fine";}
    o.push("dal "+(i+1)+"' "+(k==="fine"?"alla fine":"al "+k+"'")+" "+(Math.abs(x)<8?"equilibrio":nomeDi(D,x>0?"h":"a")));if(k==="fine")break}
  return "Chi ha spinto di più: "+o.join(", ");
}

/* ---- campo ---- */
function campo(D,R,tiri){
  var base=[13,22,30,22,13],larg=21,z="",t="",i;
  for(i=0;i<5;i++){var c=i<2?"a":i>2?"h":"",q=R.zone[i]/base[i],op=Math.max(.05,Math.min(.5,.22*Math.pow(q,1.9)));
    z+='<rect x="'+i*larg+'" y="0" width="'+larg+'" height="68" '+(c?'class="'+c+'" stroke="none" style="stroke:none"':'fill="var(--muted)"')+' opacity="'+(c?op:op*.6).toFixed(2)+'"/>'}
  tiri.forEach(function(s){var x=s.c==="h"?105-s.x:s.x,y=s.c==="h"?s.y:68-s.y;t+='<circle class="t '+s.c+" "+s.e+'" cx="'+x+'" cy="'+y+'" r="'+(s.e==="g"?2.5:s.e==="p"?1.7:1.4)+'"/>'+(s.e==="g"?'<circle cx="'+x+'" cy="'+y+'" r=".8" fill="var(--surface)"/>':"")});
  var lab="Dove si è giocato, dalla porta di "+D.casa+" a quella di "+D.ospiti+": "+R.zone.join("%, ")+"%. Tiri: "+D.casa+" "+R.tiri[0]+", "+D.ospiti+" "+R.tiri[1];
  return '<div class="versi"><span class="a">← attacca '+esc(D.ospiti)+'</span><span class="h">attacca '+esc(D.casa)+' →</span></div>'
    +'<svg class="campo" viewBox="-1 -1 107 78" role="img" aria-label="'+esc(lab)+'">'+z
    +'<g class="l"><rect x="0" y="0" width="105" height="68"/><path d="M52.500 0V68M0 13.800h16.500v40.400H0M0 24.800h5.500v18.400H0M105 13.800H88.500v40.400H105M105 24.800h-5.500v18.400h5.500M16.500 26.700a9.150 9.150 0 0 1 0 14.600M88.500 26.700a9.150 9.150 0 0 0 0 14.600"/><circle cx="52.500" cy="34" r="9.150"/></g>'
    +t+R.zone.map(function(v,i){return '<text x="'+(i*larg+larg/2)+'" y="74">'+v+'%</text>'}).join("")+'</svg>';
}
var LEG='<div class="leg"><span><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.700" fill="var(--muted)" stroke="var(--fg)" stroke-width="1.500"/><circle cx="6" cy="6" r="1.500" fill="var(--surface)"/></svg>gol</span><span><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="var(--muted)"/></svg>parato</span><span><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.500" fill="none" stroke="var(--muted)" stroke-width="1.500"/></svg>fuori o respinto</span><span>In basso: quanto si è giocato in ogni fascia</span></div>';

/* ---- barre ---- */
var RIGHE=[["poss","Possesso palla","possesso",1,"%"],["terr","Predominanza territoriale","campo",1,"%"],["tiri","Tiri","tiro"],["porta","Tiri in porta","porta"],["occ","Occasioni nitide","occasione"],["angoli","Angoli","angolo"],["falli","Falli","fallo"],["gialli","Ammoniti","giallo"]];
function barre(R){
  return RIGHE.map(function(r){var x=R[r[0]],s=x[0]+x[1],u=r[4]||"";
    return '<div class="st'+(r[3]?" gr":"")+'"><div><b>'+x[0]+u+'</b><span>'+ico(r[2])+r[1]+'</span><b>'+x[1]+u+'</b></div><div class="bar" aria-hidden="true">'+(s?["h","a"].map(function(c,i){return x[i]?'<i class="'+c+'" style="flex:'+x[i]+' 1 0"></i>':""}).join(""):'<i class="vuota" style="flex:1"></i>')+'</div></div>'}).join("");
}

function conta(a){return a.filter(Boolean).length}
/* ---- cronaca ---- */
function cronaca(D,m,corre){
  var L=[],io=D.mia;
  function p(m,k,t,cl,pr){L.push({m:m,k:k,t:t,cl:cl||"",pr:pr||0})}
  p(0,"fischio","Calcio d'inizio","",-9);
  D.ev.forEach(function(e){if(e.k==="gol")p(e.m,"gol",(e.c===io?"GOL! ":"Gol subìto. ")+(e.n?esc(e.n)+", ":"")+esc(nomeDi(D,e.c))+(e.p?" ("+esc(e.p)+")":"")+(e.pn?". Papera di "+esc(e.pn):e.an?". Assist di "+esc(e.an):e.n?". Senza assist":""),"gol "+e.c,1)});
  cambi(D).forEach(function(e){p(e.m,e.k,e.c===io?(e.m?"Cambi atteggiamento: ":"Si parte con atteggiamento ")+ATTT[e.k][0].toLowerCase():esc(nomeDi(D,e.c))+{o:" si getta in avanti",d:" si chiude a difendere il vantaggio",e:" torna a giocare come al solito"}[e.k],e.c===io?"mia "+e.c:"",2)});
  D.S.ti.forEach(function(s){if(s.o&&s.e!=="g")p(s.m,s.e==="p"?"porta":"tiro","Occasione per "+esc(nomeDi(D,s.c))+(s.n?", "+esc(s.n):"")+(s.e==="p"?": il portiere para":": palla fuori"))});
  D.S.gi.forEach(function(s){p(s.m,"giallo","Ammonito "+(s.n?esc(s.n)+", ":"un giocatore di ")+esc(nomeDi(D,s.c)))});
  D.ev.forEach(function(e){if(!e.n)return;var s=esc(e.n),q=" ("+esc(nomeDi(D,e.c))+")";if(e.k==="cambio")p(e.m,"cambio",e.x?"Entra "+s+", esce "+esc(e.x)+q:"Entra "+s+q);if(e.k==="rosso")p(e.m,"rosso","Espulso "+s+q,"",1);if(e.k==="infortunio")p(e.m,"infortunio","Si fa male "+s+q)});
  if(m>45||m===45&&!corre)p(45,"intervallo","Intervallo","",3);
  if(D.durata>Stat.DUR&&(m>Stat.DUR||m===Stat.DUR&&!corre))p(Stat.DUR,"supplementari","Parità: si va ai supplementari","",3);
  if(D.poi==="rig"&&!corre||D.rigori&&!corre)p(D.m,"rigore","Ancora parità: si va ai rigori","",4);
  if(D.rigori&&!corre)p(D.m,"rigore","Rigori: "+conta(D.rigori.h)+"–"+conta(D.rigori.a)+", vince "+esc(nomeDi(D,conta(D.rigori.h)>conta(D.rigori.a)?"h":"a")),"gol",8);
  if(D.fine&&!corre)p(D.m,"fischio","Fischio finale","",9);
  return '<ul class="crn" tabindex="0" aria-label="Cronaca">'+L.filter(function(x){return x.m<=m+1e-9}).map(function(x,i){x.i=i;return x}).sort(function(a,b){return b.m-a.m||b.pr-a.pr||b.i-a.i}).map(function(x){return '<li class="'+x.cl+'"><b>'+(x.m?Stat.etichetta(x.m)+"'":"")+'</b>'+ico(x.k)+'<span>'+x.t+'</span></li>'}).join("")+'</ul>';
}

/* ---- riepilogo finale: due o tre frasi ricavate dai numeri ---- */
function riepilogo(D){
  var R=Stat.riassunto(D.S),i=D.mia==="h"?0:1,j=1-i,g=[D.gh,D.ga],d=g[i]-g[j],dt=R.tiri[i]-R.tiri[j],dp=R.poss[i]-50,f=[],primi=D.S.mo.slice(0,45),ripresa=D.S.mo.slice(45),s=i?-1:1;
  function med(a){return a.length?s*a.reduce(function(x,y){return x+y},0)/a.length:0}
  var tiri=R.tiri[i]+" tiri a "+R.tiri[j],poss=R.poss[i]+"% di possesso",a=med(primi),b=med(ripresa);
  if(d>0)f.push(dt<-3?"Vittoria cinica: "+tiri+", ma i gol li avete fatti voi.":dp<-7?"Vittoria con il "+poss+": meno palla, usata meglio.":dt>5?"Vittoria meritata: "+tiri+" e il "+poss+".":"Vittoria in una partita equilibrata: "+tiri+", "+poss+".");
  else if(d<0)f.push(dt>3?"Sconfitta amara: "+tiri+" non sono bastati.":dt<-5?"Sconfitta netta anche nel gioco: "+tiri+", "+poss+".":dp>8?"Tanta palla, pochi frutti: "+poss+" ma "+tiri+".":dp<-12?"Sconfitta inseguendo il pallone: "+poss+", "+tiri+".":"Sconfitta in una partita equilibrata: "+tiri+", "+poss+".");
  else f.push(dt>4?"Pareggio che sta stretto: "+tiri+".":dt<-4?"Pareggio prezioso: "+tiri+".":"Pareggio giusto: "+tiri+", "+poss+".");
  if(a>10&&b<-6)f.push("Meglio nel primo tempo, in calo nella ripresa.");else if(a<-6&&b>10)f.push("Ripresa molto migliore del primo tempo.");
  else if(a>10&&b>10)f.push("Avete spinto di più in entrambi i tempi.");else if(a<-10&&b<-10)f.push("Avversari più pericolosi in entrambi i tempi.");
  var u=D.ev.filter(function(e){return e.k==="gol"}).pop();if(u&&u.m>80&&Math.abs(d)<2)f.push(d===0?"Il gol del pari è arrivato al "+Stat.etichetta(u.m)+"'.":Math.abs(d)===1&&(u.c===D.mia)===(d>0)?"Decisivo il gol al "+Stat.etichetta(u.m)+"'.":"");
  if(D.rigori){var c=conta,ri=c(D.rigori[D.mia]),av=c(D.rigori[D.mia==="h"?"a":"h"]);f.push((ri>av?"Rigori vinti ":"Rigori persi ")+ri+"–"+av+".")}
  var mi=D.pag&&D.pag[D.mia],top=mi&&mi.g.map(function(x){return {n:x.n,v:x.v.length?x.v[x.v.length-1][1]:null,g:x.gol.length}}).filter(function(x){return x.v!==null}).sort(function(a,b){return b.v-a.v||b.g-a.g})[0];
  if(top)f.push("Migliore dei vostri: "+top.n+", voto "+top.v+".");
  if(D.passa)f.push(D.passa===D.mia?(D.coppa?"La coppa è vostra!":"Passate il turno."):D.coppa?"La coppa va agli avversari.":"Siete eliminati.");
  return f.filter(Boolean).join(" ");
}

/* riscrive un riquadro riusando gli stemmi già caricati, che altrimenti sfarfallano a ogni minuto */
function cambia(e,h){if(e._h===h)return;var v=Array.prototype.slice.call(e.querySelectorAll(".stemma"));e.innerHTML=e._h=h;
  if(v.length)Array.prototype.forEach.call(e.querySelectorAll(".stemma"),function(n,i){if(v[i])n.parentNode.replaceChild(v[i],n)})}
/* ---- giocatori e voti ----
   Titolari per ruolo; sotto ognuno chi è entrato al suo posto. Il voto mostrato è quello dell'ultimo blocco già passato */
var RUO={P:["P","portiere"],D:["D","difensore"],C:["C","centrocampista"],A:["A","attaccante"]};
function squadra(D,c,m){
  var P=D.pag[c];if(!P)return '<h3>'+Stemmi.di(nomeDi(D,c),"p")+esc(nomeDi(D,c))+'</h3><p class="nota">Di questo club non si conoscono i giocatori.</p>';
  var h="",dentro=P.g.filter(function(x){return !x.per||x.da<=m+1e-6}),usati={};
  function riga(x,sub){
    if(usati[x.id])return;usati[x.id]=1;
    var v=x.v.filter(function(y){return y[0]<=m+1e-6}),u=v.length?v[v.length-1][1]:undefined,pr=v.length>1?v[v.length-2][1]:null,es=x.a!==null&&x.a<=m+1e-6;
    var d=u!==null&&u!==undefined&&pr!==null&&!(es&&v[v.length-2][0]>=x.a)?u-pr:0,ics=x.gol.filter(function(y){return y<=m+1e-6}).map(function(){return ico("gol")}).join("")+x.ass.filter(function(y){return y<=m+1e-6}).map(function(){return ico("assist")}).join("")+x.pap.filter(function(y){return y<=m+1e-6}).map(function(){return ico("papera")}).join("");
    var pr_=x.par&&x.par.filter(function(y){return y<=m+1e-6}).length;
    var gi=D.S.gi.filter(function(y){return y.c===c&&y.n===x.n&&y.m<=m+.01}).length,q=[];
    if(gi)ics+=ico("giallo");if(es&&x.es)ics+=ico("rosso");else if(es&&x.inf)ics+=ico("infortunio");
    if(x.per)q.push("dal "+Stat.etichetta(x.da)+"'");if(es)q.push((x.es?"espulso ":"fuori ")+Stat.etichetta(x.a)+"'");if(pr_)q.push(pr_===1?"1 parata":pr_+" parate");
    var str=v.filter(function(y){return y[1]!==null&&(x.a===null||y[0]<=x.a+18)}).map(function(y){return '<b style="height:'+(y[1]*10)+'%"></b>'}).join("");
    var t=u===undefined?"–":u===null?"s.v.":u,cl=u===undefined||u===null?"sv":u>=8?"top":u>=7?"su":u<=4?"giu":"";
    var det=esc(x.n)+", "+RUO[x.r][1]+(q.length?", "+q.join(", "):"")+", voto "+(u===undefined?"non ancora assegnato":u===null?"senza voto":u)+(d?d>0?", in salita":", in calo":"")+(gi?", ammonito":"")+(x.gol.length&&ics?", "+x.gol.filter(function(y){return y<=m+1e-6}).length+" gol":"")+(x.ass.some(function(y){return y<=m+1e-6})?", "+x.ass.filter(function(y){return y<=m+1e-6}).length+" assist":"")+(x.pap.some(function(y){return y<=m+1e-6})?", papera":"");
    h+='<div class="gio'+(sub?" ris":"")+(es?" fuori":"")+'" role="listitem" aria-label="'+det+'"><i>'+RUO[x.r][0]+'</i><span class="nm" title="'+esc(x.n)+'"><span>'+esc(x.n)+'</span>'+(q.length?'<small>'+q.join(" · ")+'</small>':"")+'</span><span class="ic">'+ics+'</span><span class="str" aria-hidden="true">'+str+'</span><span class="vt '+cl+'">'+t+(d?'<em>'+(d>0?"▲":"▼")+'</em>':"")+'</span></div>';
    dentro.forEach(function(y){if(y.per===x.id)riga(y,true)});
  }
  "PDCA".split("").forEach(function(r){dentro.forEach(function(x){if(!x.per&&x.r===r)riga(x,false)})});dentro.forEach(function(x){riga(x,!!x.per)});
  var pan=P.g.filter(function(x){return x.per&&x.da>m+1e-6}).concat(P.p).sort(function(a,b){return "PDCA".indexOf(a.r)-"PDCA".indexOf(b.r)});
  return '<h3>'+Stemmi.di(nomeDi(D,c),"p")+esc(nomeDi(D,c))+'<small>'+esc(P.modulo)+'</small></h3><div role="list" aria-label="Giocatori di '+esc(nomeDi(D,c))+'">'+h+'</div>'
    +(pan.length?'<p class="pan"><b>In panchina:</b> '+pan.map(function(x){return esc(x.n)+" ("+x.r+")"}).join(", ")+'</p>':"");
}
function pagelle(D,m){var s=sqVista||D.mia;return ["h","a"].map(function(c){return '<div data-lato="'+c+'" class="'+c+(c===s?" vista":"")+'">'+squadra(D,c,m)+'</div>'}).join("")}
function altri(D,m){return D.altre.map(function(x){var h=0,a=0;x.gol.forEach(function(e){if(e.m<=m+1e-9){if(e.c==="h")h++;else a++}});return '<div><span>'+Stemmi.di(x.h,"p")+esc(x.h)+'–'+esc(x.a)+' '+Stemmi.di(x.a,"p")+'</span><b>'+h+'–'+a+'</b></div>'}).join("")}

/* ---- montaggio ---- */
function mostra(box,D,Az){
  preparaPagina();var C=Colori.coppia(D.casa,D.ospiti),id=++corsa,S=D.S,fuoco=box.contains(document.activeElement);
  var corre=D.da!==null&&D.da!==undefined&&(D.da<D.m-.01||!!D.rigori)&&animato()&&!fermo(),ora=corre?D.da:D.m;
  box.innerHTML='<div class="pv" style="--hc:'+C.chiaro[0]+';--ac:'+C.chiaro[1]+';--hs:'+C.scuro[0]+';--as:'+C.scuro[1]+'"><section class="card" data-p="tab" aria-label="Punteggio"></section>'
    +'<div class="due"><div class="col">'
      +'<section class="card riep" data-p="riep" hidden><h2>Com\'è andata</h2><p data-p="riept"></p><div class="azioni" style="margin-top:12px"><button class="primary" data-z="continua">Continua</button></div></section>'
      +'<section class="card o1"><h2>Andamento</h2><div class="leg" style="margin:0 0 4px"><span class="h"><i></i>in alto spinge '+esc(D.casa)+'</span><span class="a"><i></i>in basso '+esc(D.ospiti)+'</span></div><div class="and" data-p="and" role="img"></div><p class="nota" data-p="nota">'+NOTA+'</p></section>'
      +'<section class="card o2" data-p="scelte"></section>'
+'</div>'
    +'<div class="col"><section class="card o3"><h2>Il campo<span class="sel" role="group" aria-label="Periodo"><button data-f="tot">Partita</button><button data-f="ult">Ultimi 15\'</button></span></h2><div data-p="campo"></div>'+LEG+'</section></div></div>'
    +(D.pag&&(D.pag.h||D.pag.a)?'<section class="card opag"><h2>I giocatori<span class="sel schede" role="group" aria-label="Squadra"><button data-sq="h">'+Stemmi.di(D.casa,"p")+'<span>'+esc(D.casa)+'</span></button><button data-sq="a">'+Stemmi.di(D.ospiti,"p")+'<span>'+esc(D.ospiti)+'</span></button></span></h2><div class="pagd" data-p="pag"></div><p class="nota">Il voto cambia a ogni pausa. Le barrette sono i voti di ogni quarto d\'ora; s.v. = senza voto, meno di 18 minuti in campo. '+ico("assist")+' assist, '+ico("papera")+' papera del portiere.</p></section>':"")
    +'<div class="due"><div class="col"><section class="card o5"><h2>Cronaca</h2><div data-p="cro"></div></section>'
      +(D.altre&&D.altre.length?'<section class="card o6"><h2>Sugli altri campi</h2><div class="altre" data-p="altre"></div></section>':"")+'</div><div class="col">'
      +'<section class="card o4"><h2>I numeri</h2><div data-p="barre"></div></section>'+'</div></div></div>';
  var pv=box.firstChild,P={};Array.prototype.forEach.call(pv.querySelectorAll("[data-p]"),function(e){P[e.getAttribute("data-p")]=e});
  function pannelli(m){var R=finestra==="ult"?Stat.intervallo(S,Math.max(0,m-15),m):Stat.riassunto(S,m);
    P.campo.innerHTML=campo(D,R,S.ti.filter(function(t){return t.m<=m&&(finestra!=="ult"||t.m>m-15)}));P.barre.innerHTML=barre(R);
    Array.prototype.forEach.call(pv.querySelectorAll("[data-f]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-f")===finestra)})}
  var crn="";
  function disegna(m,c){
    ora=m;cambia(P.tab,tabellone(D,m,c));P.and.innerHTML=andamento(D,m);P.and.setAttribute("aria-label",testoAndamento(D,m));pannelli(m);
    var x=cronaca(D,m,c);if(x!==crn)P.cro.innerHTML=crn=x;if(P.altre)cambia(P.altre,altri(D,m));if(P.pag)cambia(P.pag,pagelle(D,m));
  }
  function scelte(c){
    var tira=c&&D.rigori&&D.da>=D.m-.01;
    P.scelte.hidden=D.fine&&!c;P.scelte.innerHTML=('<h2>'+(c?tira?"Calci di rigore":"Si gioca":D.poi==="rig"?"Ai rigori":D.poi==="sup"&&D.m<=Stat.DUR?"Supplementari: come si gioca?":"Come si prosegue?")+'</h2>'+(tira||D.poi==="rig"&&!c?'<p>'+(tira?"Cinque tiri a testa, poi a oltranza.":"Dopo 120 minuti è ancora parità. Cinque tiri a testa, poi a oltranza.")+'</p>':'<div class="att" role="group" aria-label="Atteggiamento">'+["d","e","o"].map(function(k){return '<button data-att="'+k+'" aria-pressed="'+(k===D.att)+'"'+(c?" disabled":"")+'>'+ico(k)+ATTT[k][0]+'<small>'+ATTT[k][1]+'</small></button>'}).join("")+'</div>')+'<div class="azioni">'
        +(c?'<button class="primary" data-z="salta">Salta</button>':'<button class="primary" data-z="riprendi">'+(D.poi==="rig"?"Tira i rigori":"Si riprende")+'</button>'+(D.poi==="rig"?"":'<button data-z="finoAllaFine">Fino alla fine</button>'))
        +'<label><input type="checkbox" data-anim'+(animato()?" checked":"")+'> Fai scorrere i minuti</label></div>');
    Array.prototype.forEach.call(P.scelte.querySelectorAll("[data-att]"),function(b){b.onclick=function(){D.att=b.getAttribute("data-att");Az.att(D.att);
      Array.prototype.forEach.call(P.scelte.querySelectorAll("[data-att]"),function(q){q.setAttribute("aria-pressed",q===b)});consiglia(D.att)}});
    Array.prototype.forEach.call(pv.querySelectorAll("[data-z]"),function(b){b.onclick=function(){var z=b.getAttribute("data-z");if(z==="salta")arrivo();else Az[z]()}});
    var an=P.scelte.querySelector("[data-anim]");if(an)an.onchange=function(){try{localStorage.setItem("simcamp_tempo",an.checked?"si":"no")}catch(e){}if(c&&!an.checked)arrivo()};
    if(fuoco){var b=(D.fine&&!c?P.riep:P.scelte).querySelector(".primary");if(b)b.focus({preventScroll:true})}
  }
  /* a chi cambia atteggiamento si propone il cambio che lo accompagna: decide lui */
  function consiglia(a){
    var q=Az.proposta&&Az.proposta(a),d=P.scelte.querySelector(".consiglio");if(d)d.remove();if(!q)return;
    var R={P:"portiere",D:"difensore",C:"centrocampista",A:"attaccante"};d=document.createElement("div");d.className="consiglio";d.style.margin="12px 0";d.setAttribute("role","status");
    d.innerHTML='<p>'+ico("cambio")+'Vuoi anche un cambio? Entra <b>'+esc(q.entra.n)+'</b> ('+R[q.entra.p]+', '+q.entra.v+'), esce <b>'+esc(q.esce.n)+'</b> ('+R[q.esce.p]+', '+q.esce.v+').</p><div class="azioni"><button class="primary" data-si>Fai il cambio</button><button data-no>Solo atteggiamento</button></div>';
    P.scelte.querySelector(".att").insertAdjacentElement("afterend",d);
    d.querySelector("[data-si]").onclick=function(){Az.sostituisci(a)};d.querySelector("[data-no]").onclick=function(){d.remove()};
  }
  var arrivato=false;
  function arrivo(){
    if(id!==corsa||arrivato)return;arrivato=true;fuoco=fuoco||box.contains(document.activeElement);id=++corsa;P.tab.classList.remove("gol-ora");disegna(D.m,false);
    if(D.fine){P.riept.textContent=riepilogo(D);P.riep.hidden=false}scelte(false);
    if(D.da!==null&&D.da!==undefined)annuncio.textContent=(D.fine?"Fine partita":Math.abs(D.m-45)<1e-6?"Intervallo":Stat.etichetta(D.m)+"'")+". "+D.casa+" "+D.gh+", "+D.ospiti+" "+D.ga+"."+(D.fine?" "+riepilogo(D):"");
  }
  Array.prototype.forEach.call(pv.querySelectorAll("[data-f]"),function(b){b.onclick=function(){finestra=b.getAttribute("data-f");pannelli(ora)}});
  function scheda(){var s=sqVista||D.mia;Array.prototype.forEach.call(pv.querySelectorAll("[data-sq]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-sq")===s)})}
  Array.prototype.forEach.call(pv.querySelectorAll("[data-sq]"),function(b){b.onclick=function(){sqVista=b.getAttribute("data-sq")===D.mia?"":b.getAttribute("data-sq");scheda();cambia(P.pag,pagelle(D,ora))}});scheda();
  /* lettura del grafico al passaggio del dito o del mouse */
  P.and.onpointermove=P.and.onpointerdown=function(ev){var q=P.and.getBoundingClientRect(),i=Math.floor((ev.clientX-q.left)/q.width*durata(D));if(i<0||i>=Math.ceil(ora)||i>=S.mo.length){P.nota.textContent=NOTA;return}
    var x=S.mo[i],t=S.ti.filter(function(t){return Math.ceil(t.m-1e-9)===i+1&&t.m<=ora}).map(function(t){return {g:"gol",p:"tiro parato",f:"tiro fuori o respinto"}[t.e]+" ("+nomeDi(D,t.c)+")"});
    P.nota.textContent=Stat.etichetta(i+1)+"': "+(Math.abs(x)<8?"equilibrio":(Math.abs(x)>45?"spinge forte ":"spinge ")+nomeDi(D,x>0?"h":"a"))+(t.length?" · "+t.join(", "):"")};
  P.and.onpointerleave=function(){P.nota.textContent=NOTA};
  if(!corre)return arrivo();
  disegna(D.da,true);scelte(true);
  var gol=golDi(D,D.m).filter(function(e){return e.m>D.da+1e-9}).map(function(e){return e.m}),passo=Math.min(VEL,5000/(D.m-D.da)),m=D.da,prima=null,pausa=0,ultimo=Math.floor(m);
  function quadro(t){
    if(arrivato||id!==corsa||!pv.isConnected)return;
    var dt=prima===null?0:Math.min(200,t-prima);prima=t;
    if(pausa>0)pausa-=dt;
    else{m+=dt/passo;
      if(gol.length&&m>=gol[0]){m=gol.shift();pausa=m>=D.m-1e-9?450:800;disegna(m,true);P.tab.classList.remove("gol-ora");void P.tab.offsetWidth;P.tab.classList.add("gol-ora")}
      else if(m>=D.m){if(!D.rigori)return arrivo();return calcia(0)}
      else if(Math.floor(m)!==ultimo){ultimo=Math.floor(m);disegna(m,true)}}
    requestAnimationFrame(quadro);
  }
  /* un rigore alla volta */
  function calcia(k){
    if(arrivato||id!==corsa||!pv.isConnected)return;
    if(k===0)disegna(D.m,true);cambia(P.tab,tabellone(D,D.m,true,k));
    if(k>=D.rigori.h.length+D.rigori.a.length)return setTimeout(arrivo,900);
    setTimeout(function(){calcia(k+1)},k?750:500);
  }
  requestAnimationFrame(quadro);
}
return {mostra:mostra,ico:ico,ICO:ICO,riepilogo:riepilogo};
})(typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat,typeof module!=="undefined"?require("./colori.js"):Colori,typeof module!=="undefined"?require("./stemmi.js"):Stemmi);
if(typeof module!=="undefined")module.exports=PartitaVista;
