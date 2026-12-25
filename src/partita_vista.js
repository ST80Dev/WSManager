/* Grafica della partita seguita: tabellone, andamento, campo a fasce con i tiri, barre, cronaca, icone, tempo che scorre.
   Riceve solo dati già pronti (vedi renderLive in page.html) e non modifica lo stato. Scelte e campi facoltativi: docs/GRAFICA_PARTITA.md.
   PartitaVista.mostra(contenitore, dati, azioni)
     dati   S: W.live.stat, m: minuto, da: minuto da cui far scorrere il tempo (null = fermo), fine, gh, ga, mia: "h"|"a", att, casa, ospiti,
            comp, turno, ev: [{m,k,c,p,n}], altre: [{h,a,gol:[{m,c}]}]
            facoltativi per le coppe: andata: {gh,ga} (gol della squadra di casa e ospite di OGGI nella gara di andata), fase: testo al posto del minuto,
            durata: minuti totali (124 con i supplementari), poi: "sup"|"rig" se dopo questa pausa si va ai supplementari o ai rigori,
            rigori: {p: chi comincia, h:[1,0,…], a:[…]}, passa: "h"|"a" se la gara decide il turno, coppa: true se è la finale
            pag: {h, a} da Carriera.pagelle: giocatori con il voto a ogni blocco; null se la squadra non ha una rosa
            (azioni facoltative per i cambi: distinta() da Carriera.campo, cambio(idEsce, idEntra) -> null o motivo del rifiuto)
            mom: {id, c, n} da Carriera.mom a gara finita: il migliore in campo
            via: true prima del calcio d'inizio: solo formazioni e scelta di come cominciare (azione in più: indietro())
     azioni att(k), riprendi(), finoAllaFine(), continua() */
var PartitaVista=(function(Stat,Colori,Stemmi,Sigle,Telecronaca){
"use strict";
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}

/* ---- icone: griglia 24, tratto 2, estremi tondi, colore del testo ---- */
var ICO={
  audio:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15 9a4.500 4.500 0 010 6M17.500 6.500a8 8 0 010 11"/>',zitto:'<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9.500l5 5M20.500 9.500l-5 5"/>',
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
  stadio:'<path d="M3 9v8c0 2 4 3.500 9 3.500s9-1.500 9-3.500V9"/><ellipse cx="12" cy="9" rx="9" ry="3.500"/><path d="M12 5.500V2l4 1.300-4 1.300M8 12.300v8M16 12.300v8"/>',
  fischio:'<circle cx="8.500" cy="14" r="5.500"/><path d="M8.500 8.500H21v4.500h-7M8.500 14v.1M15 5V3M19 5.500l1-1.500"/>',
  intervallo:'<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
  supplementari:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9.500 2h5"/>',
  rigore:'<path d="M4 13V4h16v9"/><circle cx="12" cy="19" r="2" fill="currentColor"/><path d="M12 14.500V9M9.500 11L12 8.500l2.500 2.500"/>',
  assist:'<path d="M3 17c5 0 8-2 11-7M9.500 9.500L14 10l1 4.500"/><circle cx="19" cy="7" r="2.500" fill="currentColor"/>',
  papera:'<path d="M3 13c2 6 13 7 15 1 .6-2-.6-3-.6-5"/><circle cx="15" cy="7" r="3"/><path d="M18 7h4M3 13c4 1 6 0 8-2"/>',
  infortunio:'<path d="M12 5v14M5 12h14" stroke="var(--rel)" stroke-width="3"/>',
  cambio:'<path d="M7 20V5M3.500 8.500L7 5l3.500 3.500M17 4v15M13.500 15.500L17 19l3.500-3.500"/>',
  su:'<path d="M12 20V5M5.500 11.500L12 5l6.500 6.500" stroke="var(--z1)" stroke-width="3.200"/>',
  giu:'<path d="M12 4v15M5.500 12.500L12 19l6.500-6.500" stroke="var(--rel)" stroke-width="3.200"/>',
  avanti:'<path d="M7 4.500v15L19 12z" fill="currentColor"/>',
  fine:'<path d="M4 5v14l8-7zM12 5v14l8-7z" fill="currentColor"/><path d="M21 5v14"/>',
  si:'<circle cx="12" cy="12" r="9"/><path d="M8 12.500l3 3 5-6"/>',
  no:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'
};
function ico(k,cl){return '<svg class="pi'+(cl?" "+cl:"")+'" viewBox="0 0 24 24" aria-hidden="true">'+(ICO[k]||"")+'</svg>'}
/* minuto di entrata (freccia verde in su) o di uscita (freccia rossa in giù) */
function freccia(k,m){return '<small class="fr">'+ico(k)+Stat.etichetta(m)+"'</small>"}
var ATTT={d:["Difensivo","Pochi rischi, poche occasioni"],e:["Equilibrato","La squadra gioca come sa"],o:["Offensivo","Si attacca, ma dietro ci si scopre"]};

var CSS='.pv{display:grid;gap:8px;margin-top:10px;--ch:var(--hc);--ca:var(--ac)}.pv .card{padding:8px 10px;min-width:0}.pv .card h2{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 4px;font-size:12px;min-height:20px}'
+'#viewCar:not([hidden]) .pv{container-type:inline-size}.wrap:has(#viewCar:not([hidden]) .pv){max-width:1480px}'
+'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) .pv{--ch:var(--hs);--ca:var(--as)}}:root[data-theme="dark"] .pv{--ch:var(--hs);--ca:var(--as)}.pv .h{--c:var(--ch)}.pv .a{--c:var(--ca)}'
+'.pi{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;vertical-align:-3px}'
+'.pv .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}'
/* tabellone: una striscia */
+'.pv [data-p="tab"]{background:linear-gradient(100deg,color-mix(in srgb,var(--ch) 22%,var(--surface)) 0%,var(--surface) 42%,var(--surface) 58%,color-mix(in srgb,var(--ca) 22%,var(--surface)) 100%);border-top:0;position:relative;overflow:hidden;padding:7px 10px 5px}.pv [data-p="tab"]:before{content:"";position:absolute;inset:0 0 auto 0;height:4px;background:linear-gradient(90deg,var(--ch) 0 50%,var(--ca) 50% 100%)}'
+'.tab-r{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:0 14px;align-items:center}.tab-s{display:flex;align-items:center;gap:10px;min-width:0}.tab-s.a{flex-direction:row-reverse;text-align:right}.tab-s .stemma.g{width:42px;height:42px;flex:none}'
+'.tab-n{min-width:0;font-weight:600;font-size:18px;line-height:1.15;overflow-wrap:anywhere}.tab-g{font-size:12px;font-weight:400;color:var(--muted);display:flex;flex-wrap:wrap;gap:0 8px;margin-top:2px}.a .tab-g{justify-content:flex-end}.tab-g .pi{width:12px;height:12px;vertical-align:-2px;margin-right:3px}'
+'.tab-x{text-align:center}.tab-p{font-family:var(--font-display);font-weight:600;font-size:36px;line-height:1;white-space:nowrap;padding:0 8px;border-radius:8px}.tab-m,.tab-c{display:inline}.tab-m{font-family:var(--font-display);font-size:15px;letter-spacing:.03em;line-height:1.25;margin-right:8px}.tab-m .pi{width:15px;height:15px;margin-right:4px;vertical-align:-2px}.tab-c{font-size:11.5px;color:var(--muted);line-height:1.3}'
+'.tab-l{font-size:12px;line-height:1.3;color:var(--muted);max-width:290px;margin:1px auto 0;text-wrap:balance}.tab-l .pi{width:13px;height:13px;margin-right:4px;vertical-align:-2px}@media(max-width:599px){.tab-l{font-size:10.5px;max-width:130px}}'
+'.gol-ora .tab-p{animation:pvgol .7s ease-out}@keyframes pvgol{0%,60%{background:var(--gold);color:var(--bg);transform:scale(1.08)}100%{transform:none}}'
+'.rig{display:flex;gap:2px;flex-wrap:wrap;margin-top:3px}.a .rig{justify-content:flex-end}.rig .pi{width:16px;height:16px}.rig .no{color:var(--muted)}'
/* comandi: una riga, Avanti a destra */
+'.ctl{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}.ctl .att{display:inline-flex;gap:0;margin:0;border:1px solid var(--line);border-radius:8px;overflow:hidden}.ctl .att button{display:inline-flex;align-items:center;gap:6px;border:0;border-radius:0;padding:8px 13px;font-size:13px;white-space:nowrap}.ctl .att button+button{border-left:1px solid var(--line)}.ctl .att button[aria-pressed="true"]{background:var(--fg);color:var(--bg)}'
+'.ctl .txt{flex:1 1 200px;min-width:0;margin:0;font-size:14px;line-height:1.35}.ctl .dx{display:flex;gap:6px;margin-left:auto;align-items:center}.ctl .dx button{display:inline-flex;align-items:center;gap:6px;padding:8px 12px;font-size:13px}.ctl .dx .primary{font-size:15px;padding:8px 18px}.ctl .dx .muto{padding:8px;color:var(--muted)}.ctl .dx .muto[aria-pressed="true"]{color:var(--accent);border-color:var(--accent)}'
+'.ctl .fermo{flex:1 1 100%;display:flex;align-items:center;gap:7px;margin:0;font-size:13px;line-height:20px;color:var(--muted)}.ctl .fermo i{width:8px;height:8px;border-radius:50%;background:var(--accent);margin:0 5px}.ctl .fermo b{font-size:15px;color:var(--fg)}.ctl .salta{border-style:dashed;color:var(--muted)}'
+'.pv .ctl.ferma{border-color:var(--gold);outline:1px solid var(--gold);background:color-mix(in srgb,var(--gold) 13%,var(--surface))}.ferma .fermo{color:var(--fg)}.ferma .fermo .pi{color:var(--gold)}.ctl.ferma .dx .primary{background:#F0B93A;border-color:#F0B93A;color:#16211C;font-weight:700;animation:pvav 1.5s ease-out infinite}@keyframes pvav{0%{box-shadow:0 0 0 0 #f0b93ab0}70%,100%{box-shadow:0 0 0 10px #f0b93a00}}@media(prefers-reduced-motion:reduce){.ctl.ferma .dx .primary{animation:none;box-shadow:0 0 0 3px #f0b93a66}}'
/* telecronaca: barra larga a sé, sotto quella dei comandi (dall'utente, 24 dicembre 2026). La battuta di adesso in grande e sopra, più piccole, quelle già uscite. Resta anche a gioco fermo, così la pagina non salta */
+'.tele{flex:none;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;align-content:center;align-items:baseline;box-sizing:border-box;min-height:92px;padding:10px 20px;border-radius:8px;border:1px solid var(--line);border-left:8px solid var(--c,var(--line));background:color-mix(in srgb,var(--c,var(--line)) 14%,var(--surface));font-size:22px;line-height:1.25}.tele>b{font:600 30px/1 var(--font-display);font-variant-numeric:tabular-nums;min-width:36px;text-align:right}.tele span{min-width:0;overflow-wrap:anywhere}.tele span b{font-weight:600}.tele small{grid-column:2;font-size:16px;line-height:1.35;color:var(--muted);overflow-wrap:anywhere}.tele.gro{background:color-mix(in srgb,var(--c) 30%,var(--surface))}.tele.gro>span{font-size:28px;font-weight:600}.tele.gro small{color:var(--fg);opacity:.8}.tele.colpo{background:var(--fg);color:var(--bg)}.tele.colpo small{color:var(--bg)}.tele.gro>span{animation:pvtele .25s ease-out}.tele.fermo>span{animation:none}@keyframes pvtele{from{opacity:0;transform:translateY(5px)}}@media(max-width:959px){.tele{min-height:128px}.tele.gro>span{font-size:24px}}@media(max-width:599px){.tele{gap:4px 10px;padding:9px 11px;min-height:178px;font-size:18px}.tele small{font-size:14.5px}.tele.gro>span{font-size:20px}}'
+'.crn .gro{font-size:1.12em;padding-block:5px;border-left-width:5px;background:color-mix(in srgb,var(--c) 13%,var(--surface))}.crn .gro .tx{font-weight:600}.crn .rac{grid-column:3/-1;font-size:.86em;color:var(--muted)}.crn .rac b{font:inherit;color:inherit;text-align:left;white-space:normal}.crn .tx b{font:inherit;color:inherit;white-space:normal}'
+'.rg{font:600 .82em/1 var(--font-display);letter-spacing:.05em;text-transform:uppercase;background:var(--po);color:#16211C;border-radius:3px;padding:2px 6px;vertical-align:1px}.tele.rigo{background:var(--po);color:#16211C}.tele.rigo small{color:#16211C}'
+'.consiglio{flex:1 1 100%;order:9;border-top:1px solid var(--line);padding-top:6px;font-size:13px;color:var(--muted)}'
/* finestra dei cambi: chi esce e chi entra affiancati, ogni numero con la sua scritta */
+'.dcam{width:min(500px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow-y:auto;padding:16px;text-align:left;font-size:14px;line-height:1.35}.dcam h3{margin:0;font-family:var(--font-display);font-size:21px;font-weight:600;letter-spacing:.02em;text-transform:none;color:var(--fg);line-height:1.2}.dcam p{margin:3px 0 0;font-size:13.5px;color:var(--muted)}.dcam .duo{display:grid;grid-template-columns:minmax(0,1fr) 22px minmax(0,1fr);align-items:center;gap:6px;margin-top:12px}.dcam .duo>.pi{width:20px;height:20px;color:var(--muted);justify-self:center}'
+'.dcam .uomo{align-self:stretch;display:flex;flex-direction:column;align-items:flex-start;gap:5px;border:1px solid var(--line);border-top:4px solid var(--k);border-radius:9px;padding:9px 11px;min-width:0}.dcam .esce{--k:var(--rel)}.dcam .entra{--k:var(--z1)}.dcam .resta{--k:var(--muted)}.dcam .tit{display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:var(--k)}.dcam .tit .pi{width:15px;height:15px}.dcam .nu{font-size:16.5px;font-weight:600;line-height:1.2;color:var(--fg);overflow-wrap:anywhere}.dcam .si{display:inline-flex;gap:3px;align-items:center}.dcam .do{font-size:13px;color:var(--fg)}'
+'.dcam em{font-style:normal;font-size:12px;font-weight:600;border-radius:3px;padding:1px 6px;background:var(--surface-2);color:var(--fg)}.dcam em.me{background:var(--po);color:#16211C}.dcam em.no{background:var(--rel);color:var(--on-accent)}.dcam .va{margin-top:auto;padding-top:3px;font-size:13px;color:var(--muted)}.dcam .va strong{font-family:var(--font-display);font-size:26px;font-weight:600;line-height:1;color:var(--fg);margin-left:4px}.dcam .piu{color:var(--z1)}.dcam .men{color:var(--rel)}.dcam .riep{margin:10px 0 0;padding:8px 11px;border-radius:8px;background:var(--surface-2);color:var(--fg);font-size:14px}.dcam .riep+.riep{margin-top:4px}'
+'.dcam .bt{display:flex;gap:8px;margin:14px -16px -16px;padding:10px 16px 16px;position:sticky;bottom:-16px;background:var(--surface)}.dcam .bt button{flex:1;padding:11px 10px;font-size:14.5px}.dcam .scelta{display:grid;gap:6px;margin-top:6px}.dcam .scelta button{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 10px;align-items:center;text-align:left;font-weight:400;padding:8px 11px}.dcam .scelta .nu{display:flex;flex-wrap:wrap;align-items:center;gap:3px 7px;font-size:15px}.dcam .scelta .do{grid-column:1;display:flex;flex-wrap:wrap;gap:3px 6px;align-items:center;color:var(--muted)}.dcam .scelta .va{grid-column:2;grid-row:1/3;margin:0;padding:0;text-align:right}.dcam .scelta .va b{display:block;font-size:12px}.dcam .chi{margin-top:14px;font-weight:600;color:var(--fg)}.dcam .err{color:var(--rel);font-weight:600}'
/* prima del calcio d'inizio: formazioni e scelta del piano, in grande */
+'.pv.via .o1,.pv.via .o3,.pv.via .o4,.pv.via .o5,.pv.via .o6,.pv.via .legf{display:none}.pv.via .quadro{grid-template-columns:minmax(0,1fr);grid-template-areas:"pag";grid-template-rows:auto}.pv.via .vt{display:none}.pv.via .gio{grid-template-columns:17px minmax(0,1fr)}.pv.via .ctl{position:static;order:0;display:block;margin:0;padding:16px!important;box-shadow:none;border-top:4px solid var(--gold)}'
+'.via-t{margin:0;font-family:var(--font-display);font-size:22px;font-weight:600;letter-spacing:.02em;text-transform:uppercase;line-height:1.15}.via-s{margin:2px 0 12px;font-size:13.5px;color:var(--muted)}.via .ctl .att{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;border:0;overflow:visible}.via .ctl .att button,.via .ctl .att button+button{display:flex;flex-direction:column;gap:3px;align-items:center;white-space:normal;padding:14px 8px;font-size:15px;line-height:1.25;border:2px solid var(--line);border-radius:10px}'
+'.via .ctl .att .pi{width:28px;height:28px}.via .ctl .att small{font-weight:400;font-size:12px;opacity:.8}.via .ctl .att button[aria-pressed="true"]{border-color:var(--gold);background:color-mix(in srgb,var(--gold) 20%,var(--surface));color:var(--fg)}.via .ctl .dx{margin:14px 0 0;gap:8px;flex-wrap:wrap}.via .ctl .dx button{background:none;padding:10px 12px}.via .ctl .dx button.primary{flex:1 1 240px;order:-1;justify-content:center;background:#F0B93A;border-color:#F0B93A;color:#16211C;font-family:var(--font-display);font-size:19px;letter-spacing:.05em;text-transform:uppercase;padding:12px 18px}.via .ctl .dx .primary .pi{display:block!important}.via .ctl .dx .lungo{display:inline!important}'
/* griglia dei riquadri */
+'.quadro{display:grid;gap:8px;grid-template-columns:minmax(0,1fr)}.sel{display:inline-flex;border:1px solid var(--line);border-radius:6px;overflow:hidden}.sel button{border:0;border-radius:0;padding:2px 8px;font-size:11.5px;letter-spacing:0;text-transform:none}.sel button[aria-pressed="true"]{background:var(--fg);color:var(--bg)}'
/* andamento */
+'.and{position:relative}.and .corsia{position:relative;height:17px}.and .corsia .pi{position:absolute;top:1px;transform:translateX(-50%);width:15px;height:15px}.and .corsia .giallo{stroke-width:1.500;width:11px;height:11px;top:3px}.and .graf{position:relative;height:54px}'
+'.and .graf svg{position:absolute;inset:0;width:100%;height:100%}.and .mo rect{fill:var(--c)}.and .asse{position:relative;height:13px;font-size:10px;line-height:13px;color:var(--muted);font-variant-numeric:tabular-nums}.and .asse span{position:absolute;transform:translateX(-50%)}'
+'.nota{font:400 11.5px/1.3 var(--font-body);letter-spacing:0;text-transform:none;color:var(--muted);text-align:right;min-width:0}.nota i{display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c);margin:0 4px 0 8px}'
/* campo */
+'.cmp{display:block;width:100%;height:auto;max-height:min(240px,18vh)}.cmp .l{fill:none;stroke:var(--muted);stroke-width:.35;opacity:.75}.cmp text{font-family:var(--font-body);fill:var(--fg);font-size:4.4px;font-weight:600;text-anchor:middle}.cmp .h,.cmp .a{fill:var(--c);stroke:var(--c)}'
+'.cmp .t{stroke:var(--surface);stroke-width:.5}.cmp .t.f{fill:var(--surface);stroke:var(--c);stroke-width:.7}.cmp .t.g{stroke:var(--fg);stroke-width:.8}'
+'.versi{display:flex;justify-content:space-between;gap:10px;font-size:11px;line-height:1.2;color:var(--muted);margin-bottom:2px}.versi span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}'
/* numeri: una riga per voce, barre a farfalla */
+'.st{display:grid;grid-template-columns:32px minmax(0,1fr) 88px minmax(0,1fr) 32px;gap:6px;align-items:center;height:19px;font-size:12px}.st b{font-family:var(--font-display);font-size:14.5px;font-weight:600;font-variant-numeric:tabular-nums}.st b:last-child{text-align:right}.st span{display:flex;align-items:center;justify-content:center;gap:4px;color:var(--muted);white-space:nowrap}.st span .pi{width:13px;height:13px}'
+'.st u{height:7px;border-radius:4px;background:var(--surface-2);display:flex;text-decoration:none;overflow:hidden}.st u.h{justify-content:flex-end}.st u i{background:var(--c);border-radius:4px;transition:width .25s}.st.gr u{height:11px}'
/* cronaca: riempie lo spazio che resta e scorre dentro */
+'.o5{display:flex;flex-direction:column;min-height:430px}.cro{position:relative;flex:1;min-height:150px}.crn{list-style:none;margin:0;padding:0;display:grid;gap:5px;align-content:start;font-size:15px;line-height:1.4;position:absolute;inset:0;overflow-y:auto}.crn li{display:grid;grid-template-columns:38px 18px 38px minmax(0,1fr);gap:7px;align-items:start;border-left:3px solid var(--c,transparent);padding-left:4px}.crn b{font-family:var(--font-display);font-weight:500;color:var(--muted);text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.crn .pi{width:16px;height:16px;margin-top:2px;vertical-align:-2px}.crn span .pi{margin:0 1px 0 0}.crn .gol{font-weight:600}.crn .tutta{grid-column:3/-1}.crn .corto .np{display:none}.crn .tx{overflow-wrap:anywhere}.crn abbr{font-size:11.5px;font-weight:600;line-height:20px;text-align:center;text-decoration:none;border-radius:3px;background:color-mix(in srgb,var(--c) 22%,var(--surface));font-variant-numeric:tabular-nums}'
/* altri campi: una squadra per riga, così il nome ci sta intero */
+'.pv .altre{grid-template-columns:repeat(auto-fill,minmax(148px,1fr));font-size:12px;gap:6px 14px}.pv .altre div{display:block;border-left:2px solid var(--line);padding-left:7px}.pv .altre span{display:flex;align-items:center;line-height:18px}.pv .altre i{font-style:normal;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pv .altre b{font-family:var(--font-display);font-size:14px;font-weight:500;padding-left:6px;font-variant-numeric:tabular-nums}.pv .altre .su{font-weight:600}.pv .altre .su b{font-weight:700;color:var(--gold)}.pv .altre .stemma.p{width:14px;height:14px;margin-right:5px}'
/* giocatori */
+'.pagd{display:grid;gap:14px;grid-template-columns:repeat(2,minmax(0,1fr))}.pagd>div{min-width:0;container-type:inline-size}.pagd h3{display:flex;align-items:center;font-size:13.5px;margin:0 0 2px;white-space:nowrap}.pagd h3 span{overflow:hidden;text-overflow:ellipsis}.pagd h3 small{margin-left:auto;padding-left:6px;font-weight:400;color:var(--muted);font-size:12px}'
+'.gio{display:grid;grid-template-columns:17px minmax(0,1fr) auto 27px;gap:0 5px;align-items:center;height:24px;border-bottom:1px solid var(--line);font-size:13px}.gio>i{font-style:normal;font-size:10px;text-align:center;border-radius:3px;background:color-mix(in srgb,var(--c) 22%,var(--surface));line-height:16px}.gio>.via{background:none}'
+'.gio .nm{min-width:0;display:flex;align-items:center;white-space:nowrap}.gio .nm>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.gio button.nm{border:0;background:none;padding:0;font:inherit;color:inherit;height:100%;text-align:left}.gio button.nm:hover>span{text-decoration:underline}.gio .in{display:none}.gio.ris .nm{padding-left:8px}.gio.fuori .nm>span{color:var(--muted)}'
+'.fr{flex:none;display:inline-flex;align-items:center;color:var(--muted);font-size:11px;margin-left:4px;font-variant-numeric:tabular-nums}.fr .pi{width:12px;height:12px}'
+'.gio .ic{display:flex;gap:1px;align-items:center;font-size:11px;color:var(--muted)}.gio .ic .pi{width:13px;height:13px;color:var(--fg)}'
+'.vt{font-family:var(--font-display);font-size:15px;font-weight:600;text-align:center;border-radius:4px;line-height:20px;background:var(--surface-2);position:relative;font-variant-numeric:tabular-nums}.vt.su{background:color-mix(in srgb,var(--z1) 24%,var(--surface))}.vt.top{background:var(--z1);color:var(--on-accent)}.vt.giu{background:color-mix(in srgb,var(--rel) 24%,var(--surface))}.vt.sv{font-size:11px;font-weight:400;color:var(--muted)}.vt em{position:absolute;right:1px;top:-2px;font:700 7.5px/10px var(--font-body);font-style:normal}'
+'.gio .mom{font:600 9.5px/1 var(--font-display);letter-spacing:.04em;background:var(--po);color:#16211C;border-radius:3px;padding:3px 4px;margin-right:2px}.pnc{font-size:11.5px;line-height:1.35;color:var(--muted);margin:3px 0 0!important;border:0;background:none}.pnc summary{padding:2px 0;font:600 11.5px/1.4 var(--font-body);letter-spacing:0;text-transform:none}.schede{display:none!important}@container(max-width:285px){.gio{grid-template-columns:17px minmax(0,1fr) auto 27px}.gio .no1{display:none}.gio .in{display:inline}}'
+'@media(max-width:1024px){.gio .no1{display:none}.gio .in{display:inline;margin-right:.25em}}'
+'.legf{display:flex;flex-wrap:wrap;gap:2px 14px;font-size:11px;color:var(--muted);margin:0}.legf svg{width:12px;height:12px;vertical-align:-2px;margin-right:3px}'
/* tablet in verticale: cronaca a tutta larghezza, poi i giocatori, il resto in due colonne */
+'@media(min-width:600px){.quadro{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"and and" "pag pag" "cro num" "cro cam" "alt alt"}.quadro.senza{grid-template-areas:"and and" "cro num" "cro cam" "alt alt"}.opag{grid-area:pag}.o1{grid-area:and}.o4{grid-area:num}.o3{grid-area:cam}.o5{grid-area:cro}.o6{grid-area:alt}}'
/* tablet in orizzontale e computer: tutto in tre colonne con la cronaca al centro, la più larga, e la testata su una riga */
+'@media(min-width:960px){.quadro:not(.senza){grid-template-columns:minmax(0,1.12fr) minmax(0,1.5fr) minmax(0,.95fr);grid-template-rows:auto auto minmax(0,1fr) auto;grid-template-areas:"pag cro and" "pag cro num" "pag cro cam" "alt cro cam"}.pv .altre{grid-template-columns:repeat(auto-fill,minmax(125px,1fr))}.wrap:has(#viewCar:not([hidden]) .pv) .brandrow .sub{display:none}}@media(min-width:1280px){.quadro{gap:10px}.gio{height:26px;font-size:13.5px}.crn{font-size:16px}.and .graf{height:48px}.st{height:20px}}'
/* schermi larghi ma bassi, come un tablet da 1024x768 */
+'@media(min-width:960px) and (max-height:830px){.pv{gap:6px;margin-top:6px}.pv .card{padding:6px 9px}.quadro{gap:6px}.gio{height:22px}.and .graf{height:42px}.st{height:17px}.ctl .dx .primary{padding:6px 16px}.ctl .att button,.ctl .dx button{padding-block:6px}}'
/* telefono */
+'@media(max-width:599px){.schede{display:flex!important;flex:1 1 auto;max-width:250px}.schede button{display:inline-flex;align-items:center;justify-content:center;flex:1 1 0;min-width:0;padding:5px 7px;font-size:12.5px}.schede button span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.schede .stemma.p{width:15px;height:15px;margin-right:4px}.pagd{grid-template-columns:minmax(0,1fr)}.pagd>[data-lato]{display:none}.pagd>.vista{display:block}.pagd h3{display:none}.gio{height:28px;font-size:14px}'
+'.tab-r{gap:0 6px}.tab-s{flex-direction:column;align-items:flex-start;gap:3px}.tab-s.a{flex-direction:column;align-items:flex-end}.tab-s .stemma.g{width:32px;height:32px}.tab-n{font-size:14px}.tab-g{font-size:11px;gap:0 5px}.tab-p{font-size:36px;padding:0 2px}.tab-m,.tab-c{display:block;margin:0 auto}.tab-c{font-size:10.5px;max-width:130px}'
+'.ctl{position:sticky;bottom:0;z-index:15;order:9;box-shadow:0 -4px 14px rgba(0,0,0,.14);margin-inline:-8px}.ctl{padding:7px 8px!important}.ctl .att button{flex-direction:column;gap:1px;padding:4px 5px;font-size:10px}.ctl .dx{gap:4px}.ctl .dx button,.ctl .dx .muto{padding:9px 6px}.ctl .dx .primary{padding:9px 11px;font-size:14px}.ctl .dx .primary .pi{display:none}.ctl .dx .lungo{display:none}.ctl .txt{flex-basis:100%}.ctl .fermo{font-size:12px;gap:5px;white-space:nowrap}.ctl .fermo b{font-size:13.5px}.ctl.ferma .att{flex:1 1 100%}.ctl.ferma .att button{flex:1}.ctl.ferma .dx{flex:1 1 100%}.ctl.ferma .dx .primary{flex:1;justify-content:center;font-size:17px}.ctl.ferma .dx .primary .pi{display:block}.o5{order:3;min-height:0;height:430px}.crn{font-size:14.5px}.cro{min-height:0}.o1{order:1}.o3{order:4}.o4{order:5}.o6{order:6}.opag{order:2}.legf{order:8}}'
/* rigori a tutto schermo: sempre scuri, come una grafica televisiva */
+'.rgv{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#0C110E;color:#F3F6F1;color-scheme:dark;--ok:#3DBB82;--ko:#F0503F;--oro:#F0B93A}.rgv[open]{display:grid;grid-template-rows:auto auto minmax(0,1fr) auto}.rgv .h{--c:var(--hs)}.rgv .a{--c:var(--as)}'
+'.rgh{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:8px;padding:clamp(8px,2vh,20px) clamp(10px,4vw,60px);background:linear-gradient(100deg,color-mix(in srgb,var(--hs) 45%,#0C110E),#0C110E 45% 55%,color-mix(in srgb,var(--as) 45%,#0C110E))}.rgs{display:flex;align-items:center;gap:clamp(6px,1.5vw,18px);min-width:0;opacity:.45;transition:opacity .3s}.rgs.on{opacity:1}.rgs.a{flex-direction:row-reverse;text-align:right}.rgs .stemma.g{width:clamp(44px,9vh,92px);height:clamp(44px,9vh,92px);flex:none}.rgs b{font:600 clamp(16px,3vw,34px)/1.1 var(--font-display);min-width:0;overflow-wrap:anywhere}'
+'.rgc{text-align:center}.rgp{font:600 clamp(48px,11vh,104px)/1 var(--font-display);white-space:nowrap}.rgc small{color:#C5CFC4;font-size:12.5px}'
+'.rgd{text-align:center;padding:clamp(6px,1.4vh,14px) 12px;background:#050806}.rgd b{display:block;font:600 clamp(25px,5.4vh,50px)/1.15 var(--font-display)}.rgd>span{display:inline-block;font-size:clamp(14px,2.2vh,19px);line-height:1.35;color:#C5CFC4;padding:1px 14px;border-radius:99px}.rgd.posta>span{background:var(--oro);color:#14180F;font-weight:700}.rgd.ok b{color:var(--ok)}.rgd.ko b{color:var(--ko)}'
+'.rgr{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);grid-auto-rows:minmax(48px,1fr);gap:clamp(4px,1vh,10px) clamp(5px,1.4vw,18px);padding:clamp(8px,1.6vh,18px) clamp(8px,4vw,60px);overflow-y:auto;align-items:stretch}.rgr.tante{grid-auto-rows:minmax(48px,max-content)}.rgn{align-self:center;min-width:16px;text-align:center;font:600 clamp(15px,2.4vh,24px)/1 var(--font-display);color:#8C988D}'
+'.rgt{display:flex;align-items:center;gap:clamp(6px,1.4vw,18px);justify-content:flex-end;text-align:right;min-width:0;padding:0 clamp(6px,1.2vw,16px);border-radius:10px;background:#151C17;border:2px solid transparent;color:#AEB9AE;font-size:clamp(15px,3vh,28px)}.rgt.a{flex-direction:row-reverse;text-align:left}.rgt>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rgt i{flex:none;width:clamp(36px,7.2vh,66px);aspect-ratio:1;border-radius:50%;border:3px solid #3C483F;display:grid;place-items:center}.rgt i svg{width:70%;height:70%;fill:none;stroke:#fff;stroke-width:3.600;stroke-linecap:round;stroke-linejoin:round}'
+'.rgt.ok,.rgt.ko{color:#F3F6F1}.rgt.ok i{background:#1E8A5A;border-color:var(--ok)}.rgt.ko i{background:#B32C1F;border-color:var(--ko)}.rgt.ora{color:#fff;font-weight:600;border-color:var(--oro);background:color-mix(in srgb,var(--c) 30%,#151C17)}.rgt.ora i{border-color:var(--oro);animation:rgo 1.1s ease-in-out infinite}@keyframes rgo{50%{box-shadow:0 0 0 7px #f0b93a40}}.rgt.nuovo.ok{background:#1E8A5A66}.rgt.nuovo.ko{background:#B32C1F66}.rgt.nuovo i{animation:rgn .45s cubic-bezier(.2,1.6,.4,1)}@keyframes rgn{from{transform:scale(2.2);opacity:0}}'
+'.rgb{display:flex;justify-content:center;gap:10px;padding:8px 12px max(12px,env(safe-area-inset-bottom))}.rgb button{display:inline-flex;align-items:center;gap:6px;padding:11px 22px;font-size:15px}.rgb button:not(.primary){background:#1B241E;color:#F3F6F1;border-color:#4A574D}@media(max-width:600px){.rgt .np{display:none}.rgt{font-size:15.5px;gap:6px}.rgt i{width:38px}.rgn{min-width:12px}.rgs{flex-direction:column;align-items:flex-start;gap:3px}.rgs.a{flex-direction:column;align-items:flex-end}}@media(prefers-reduced-motion:reduce){.rgt i{animation:none!important}}'
+'@media(prefers-reduced-motion:reduce){.gol-ora .tab-p{animation:none}.st u i{transition:none}}';

/* ---- stato della vista (non della partita) ---- */
/* squadra mostrata sul telefono: "" = la tua */
var sqVista="",panAperta=false,corsa=0,finestra="tot",annuncio=null,VEL=420; /* VEL = millisecondi per minuto; le azioni importanti fermano l'orologio finché si leggono */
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
  var quando=D.via?ico("fischio")+"Squadre in campo":nr!==undefined?ico("rigore")+"Rigori":D.fase&&!corre?ico("supplementari")+esc(D.fase):fine?ico("fischio")+"Fine partita":sosta?ico("intervallo")+"Intervallo":ico(m>Stat.DUR?"supplementari":"fischio")+Stat.etichetta(m)+"'";
  function marc(c){return '<div class="tab-g">'+golDi(D,m).filter(function(e){return e.c===c}).map(function(e){return '<span>'+ico("gol")+(e.n?esc(e.n)+" ":"")+Stat.etichetta(e.m)+"'</span>"}).join("")+'</div>'}
  function rig(c){return '<div class="rig">'+R[c].map(function(x){return ico(x?"si":"no",x?"":"no")}).join("")+'<span class="sr">'+esc(nomeDi(D,c))+": "+somma(R[c])+' rigori segnati</span></div>'}
  function somma(a){return (a||[]).reduce(function(x,y){return x+(y?1:0)},0)}
  function lato(c){return '<div class="tab-s '+c+'">'+Stemmi.di(nomeDi(D,c),"g")+'<div class="tab-n">'+esc(nomeDi(D,c))+marc(c)+(R&&(!corre||nr!==undefined)?rig(c):"")+'</div></div>'}
  return '<div class="tab-r">'+lato("h")+'<div class="tab-x"><div class="tab-p">'+p[0]+"–"+p[1]+'</div><div class="tab-m">'+quando+(R&&(!corre||nr!==undefined)?" "+somma(R.h)+"–"+somma(R.a):"")+'</div><div class="tab-c">'+esc(D.comp||"")+(D.turno?" · "+esc(D.turno):"")
    +(D.andata?'<br>andata '+(+D.andata.ga)+"–"+(+D.andata.gh)+', totale <b>'+(p[0]+ +D.andata.gh)+"–"+(p[1]+ +D.andata.ga)+'</b>':"")+'</div>'+(D.stadio?'<div class="tab-l">'+ico("stadio")+esc(D.stadio)+'</div>':"")+'</div>'+lato("a")+'</div>';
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
    +'<svg class="cmp" viewBox="-1 -1 107 78" role="img" aria-label="'+esc(lab)+'">'+z
    +'<g class="l"><rect x="0" y="0" width="105" height="68"/><path d="M52.500 0V68M0 13.800h16.500v40.400H0M0 24.800h5.500v18.400H0M105 13.800H88.500v40.400H105M105 24.800h-5.500v18.400h5.500M16.500 26.700a9.150 9.150 0 0 1 0 14.600M88.500 26.700a9.150 9.150 0 0 0 0 14.600"/><circle cx="52.500" cy="34" r="9.150"/></g>'
    +t+R.zone.map(function(v,i){return '<text x="'+(i*larg+larg/2)+'" y="74">'+v+'%</text>'}).join("")+'</svg>';
}
var LEG='<span><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.700" fill="var(--muted)" stroke="var(--fg)" stroke-width="1.500"/><circle cx="6" cy="6" r="1.500" fill="var(--surface)"/></svg>gol</span><span><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="var(--muted)"/></svg>tiro parato</span><span><svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.500" fill="none" stroke="var(--muted)" stroke-width="1.500"/></svg>fuori o respinto</span>';

/* ---- barre ---- */
var RIGHE=[["poss","Possesso","possesso",1,"%"],["terr","Territorio","campo",1,"%"],["tiri","Tiri","tiro"],["porta","In porta","porta"],["occ","Occasioni","occasione"],["angoli","Angoli","angolo"],["falli","Falli","fallo"],["gialli","Gialli","giallo"]];
function barre(R){
  return RIGHE.map(function(r){var x=R[r[0]],s=Math.max(1,x[0]+x[1]),u=r[4]||"";function b(i,c){return '<u class="'+c+'" aria-hidden="true"><i style="width:'+Math.round(100*x[i]/s)+'%"></i></u>'}
    return '<div class="st'+(r[3]?" gr":"")+'"><b>'+x[0]+u+'</b>'+b(0,"h")+'<span>'+ico(r[2])+r[1]+'</span>'+b(1,"a")+'<b>'+x[1]+u+'</b></div>'}).join("");
}

function conta(a){return a.filter(Boolean).length}
/* ---- cronaca ---- */
/* nome proprio e cognome separati: il nome proprio sparisce nelle righe in cui non ci sta (vedi accorcia) */
function nomeCro(n){var i=n.indexOf(" ");return i<1?esc(n):'<span class="np">'+esc(n.slice(0,i+1))+'</span>'+esc(n.slice(i+1))}
/* riga: minuto, icona, sigla della squadra, testo. Il nome intero del club resta solo per chi usa un lettore di schermo */
/* inBarra = minuto dell'azione il cui esito è ancora nella barra grande (-1 = nessuna): mentre il tempo scorre qui non c'è ancora, a gioco fermo c'è senza il racconto, così non si legge due volte */
function cronaca(D,m,corre,inBarra){
  var L=[],io=D.mia,SG=Sigle.coppia(D.casa,D.ospiti);
  function p(m,k,t,cl,pr,c,r){if(r&&Math.abs(m-inBarra)<.003){if(corre)return;r=[]}L.push({m:m,k:k,t:t,cl:cl||"",pr:pr||0,c:c||"",r:r?r.slice(0,-1).join(" "):"",rg:!!r&&r.some(Telecronaca.rigore)})}
  /* sigla del ruolo in cui ha giocato */
  function ruo(c,n){var x=D.pag&&D.pag[c]&&D.pag[c].g.filter(function(y){return y.n===n})[0];return x?' <small>'+RUO[x.r][0]+'</small>':""}
  p(0,"fischio","Calcio d'inizio","",-9);
  D.ev.forEach(function(e){if(e.k==="gol"&&e.m<=m+1e-9)p(e.m,"gol",(e.c===io?"GOL!"+(e.n?" "+nomeCro(e.n):""):e.n?"Gol di "+nomeCro(e.n):"Gol subìto")+(e.p?" ("+esc(e.p)+")":"")+(e.pn?", papera di "+nomeCro(e.pn):e.an?", assist "+nomeCro(e.an):""),"gol gro "+e.c,1,e.c,racconto(D,"gol",e))});
  cambi(D).forEach(function(e){p(e.m,e.k,(e.m?{o:"Ora all'attacco",d:"Ora in difesa",e:"Ora in equilibrio"}:{o:"Si parte all'attacco",d:"Si parte in difesa",e:"Si parte in equilibrio"})[e.k],e.c,2,e.c)});
  D.S.ti.forEach(function(s){if(s.m<=m&&narrato(s))p(s.m,s.e==="p"?"porta":"tiro",Telecronaca.pacato(racconto(D,"occasione",s).slice(-1)[0]),s.c+" gro",0,s.c,racconto(D,"occasione",s))});
  D.S.gi.forEach(function(s){p(s.m,"giallo",s.n?"Ammonito "+nomeCro(s.n):"Un ammonito",s.c,0,s.c)});
  D.ev.forEach(function(e){if(!e.n)return;var s=nomeCro(e.n);
    if(e.k==="cambio")p(e.m,"cambio",(e.por?"Va in porta ":"")+ico("su")+'<span class="sr">entra </span>'+s+ruo(e.c,e.n)+(e.x?" "+ico("giu")+'<span class="sr">esce </span>'+nomeCro(e.x)+ruo(e.c,e.x):"")+(e.por?": serviva un portiere":""),e.c,0,e.c);if(e.k==="porta")p(e.m,"porta","Senza portiere: tra i pali va "+s,e.c,0,e.c);if(e.k==="rosso"&&e.m<=m+1e-9)p(e.m,"rosso","Espulso "+s,e.c+" gro",1,e.c,racconto(D,"rosso",e));if(e.k==="infortunio")p(e.m,"infortunio","Si fa male "+s,e.c,0,e.c)});
  if(m>45||m===45&&!corre)p(45,"intervallo","Intervallo","",3);
  if(D.durata>Stat.DUR&&(m>Stat.DUR||m===Stat.DUR&&!corre))p(Stat.DUR,"supplementari","Parità: si va ai supplementari","",3);
  if(D.poi==="rig"&&!corre||D.rigori&&!corre)p(D.m,"rigore","Ancora parità: si va ai rigori","",4);
  if(D.rigori&&!corre){var V=conta(D.rigori.h)>conta(D.rigori.a)?"h":"a";p(D.m,"rigore","Vince ai rigori "+conta(D.rigori.h)+"–"+conta(D.rigori.a),"gol "+V,8,V)};
  if(D.fine&&!corre)p(D.m,"fischio","Fischio finale","",9);
  return '<ul class="crn" tabindex="0" aria-label="Cronaca">'+L.filter(function(x){return x.m<=m+1e-9}).map(function(x,i){x.i=i;return x}).sort(function(a,b){return b.m-a.m||b.pr-a.pr||b.i-a.i}).map(function(x){return '<li class="'+x.cl+'"><b>'+(x.m?Stat.etichetta(x.m)+"'":"")+'</b>'+ico(x.k)+(x.c?'<abbr aria-hidden="true" title="'+esc(nomeDi(D,x.c))+'">'+SG[x.c]+'</abbr><span class="tx"><span class="sr">'+esc(nomeDi(D,x.c))+': </span>':'<span class="tx tutta">')+(x.rg?'<em class="rg">Rigore</em> ':"")+x.t+'</span>'+(x.r?'<span class="rac">'+x.r+'</span>':"")+'</li>'}).join("")+'</ul>';
}

/* ---- racconto delle azioni importanti (frasi in telecronaca.js) ---- */
function gioc(D,c){return D.pag&&D.pag[c]?D.pag[c].g:null}
/* quali tiri si raccontano: tutte le occasioni e una parte degli altri, se no i tiri da lontano raccontati sarebbero sempre gol */
function narrato(s){return s.e!=="g"&&(!!s.o||(s.x>=16&&s.x<=30&&Math.floor(s.m*100)%5===0))}
/* chi ha tirato: per i tiri senza gol la partita non lo dice. Resta scritto nel tiro */
function tiratori(D){D.S.ti.forEach(function(s){if(!s.n&&s.e!=="g"&&s.m<=D.m+1e-9){var n=Telecronaca.tiratore(gioc(D,s.c),s.m,s.e==="f");if(n)s.n=n}})}
function dati(D,e){var o=e.c==="h"?"a":"h";return {m:e.m,c:e.c,n:e.n,an:e.an,pn:e.pn,sq:nomeDi(D,e.c),av:nomeDi(D,o),io:gioc(D,e.c),loro:gioc(D,o),mia:e.c===D.mia}}
function racconto(D,k,e){
  var x=dati(D,e),i=e.c==="h"?0:1;
  if(k==="rosso"){var r=11-D.ev.filter(function(y){return y.k==="rosso"&&y.c===e.c&&y.m<=e.m+1e-9}).length;x.resta=["sette","otto","nove","dieci"][r-7]||r;x.due=D.S.gi.some(function(y){return y.c===e.c&&y.n===e.n&&y.m<e.m});return Telecronaca.rosso(x)}
  if(k==="infortunio")return Telecronaca.infortunio(x);
  var t=k==="gol"?D.S.ti.filter(function(y){return y.e==="g"&&y.c===e.c&&Math.abs(y.m-e.m)<.02})[0]:e,R=Stat.riassunto(D.S,e.m);
  x.e=k==="gol"?"g":e.e;x.d=t?t.x:11;x.y=t?t.y:34;x.ang=R.angoli[i]>0;x.pun=R.falli[1-i]>0;
  if(k==="gol"){var p=punteggio(D,e.m),d=p[i]-p[1-i];x.dopo=d===0?"È il pareggio!":d===1?p[1-i]?"Di nuovo avanti!":"È il vantaggio!":d===2&&!p[1-i]?"Raddoppio!":d===-1?"Partita riaperta!":d<0?"Accorcia le distanze":p[i]+"–"+p[1-i]+"!"}
  return Telecronaca.azione(x);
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
/* nelle colonne strette resta solo l'iniziale del nome */
/* tutti = nomi della squadra: sugli schermi stretti resta il cognome, con l'iniziale solo se ce n'è un altro uguale */
function nomeCorto(n,tutti){var i=n.indexOf(" "),k=n.slice(i);return i<1?esc(n):'<span class="no1">'+esc(n.slice(0,i))+'</span>'+(tutti.filter(function(x){return x.slice(x.indexOf(" "))===k}).length>1?'<span class="in">'+esc(n.charAt(0))+'.</span>':"")+esc(k)}
/* schieramento di chi è in campo al minuto m, per reparti: "4-4-2" */
function schieramento(P,m){var k={D:0,C:0,A:0};P.g.forEach(function(x){if(x.da<=m+1e-6&&(x.a===null||x.a>m+1e-6)&&k[x.r]!==undefined)k[x.r]++});return k}
function mod(k){return k.D+"-"+k.C+"-"+k.A}
var LATI={S:"sinistra",C:"centro",D:"destra",s:"centro-sinistra",d:"centro-destra"},RUO={P:["G","portiere"],D:["D","difensore"],C:["M","centrocampista"],A:["A","attaccante"]};
function squadra(D,c,m){
  var P=D.pag[c];if(!P)return '<h3>'+Stemmi.di(nomeDi(D,c),"p")+esc(nomeDi(D,c))+'</h3><p class="nota">Di questo club non si conoscono i giocatori.</p>';
  var h="",dentro=P.g.filter(function(x){return !x.per||x.da<=m+1e-6}),usati={},tutti=P.g.concat(P.p).map(function(x){return x.n});
  /* sotto chi va la riga di chi è entrato: di norma chi ha sostituito; il secondo portiere sempre sotto il primo, anche se per farlo entrare è uscito un altro */
  function sotto(y){var q=y.r==="P"&&y.per&&dentro.filter(function(z){return z.id===y.per})[0];if(!q||q.r==="P")return y.per;var k=dentro.filter(function(z){return z.r==="P"&&z!==y&&z.a!==null}).pop();return k?k.id:y.per}
  function riga(x,sub){
    if(usati[x.id])return;usati[x.id]=1;
    var v=x.v.filter(function(y){return y[0]<=m+1e-6}),u=v.length?v[v.length-1][1]:undefined,pr=v.length>1?v[v.length-2][1]:null,es=x.a!==null&&x.a<=m+1e-6;
    var d=u!==null&&u!==undefined&&pr!==null&&!(es&&v[v.length-2][0]>=x.a)?u-pr:0,ics=x.gol.filter(function(y){return y<=m+1e-6}).map(function(){return ico("gol")}).join("")+x.ass.filter(function(y){return y<=m+1e-6}).map(function(){return ico("assist")}).join("")+x.pap.filter(function(y){return y<=m+1e-6}).map(function(){return ico("papera")}).join("");
    var pr_=x.par&&x.par.filter(function(y){return y<=m+1e-6}).length;
    var gi=D.S.gi.filter(function(y){return y.c===c&&y.n===x.n&&y.m<=m+.01}).length,q=[];
    var mig=D.mom&&D.mom.id===x.id&&D.mom.c===c&&m>=D.m-1e-6;if(mig)q.push("migliore in campo");
    if(gi)ics+=ico("giallo");if(es&&x.es)ics+=ico("rosso");else if(es&&x.inf)ics+=ico("infortunio");
    var fr="";if(x.per){q.push("entrato al "+Stat.etichetta(x.da)+"'");fr+=freccia("su",x.da)}if(es){q.push((x.es?"espulso al ":"uscito al ")+Stat.etichetta(x.a)+"'");fr+=freccia("giu",x.a)}if(pr_){q.push(pr_===1?"1 parata":pr_+" parate");ics=ico("porta")+pr_+ics}
    var puoi=c===D.mia&&D.restano>0&&!es;
    var t=u===undefined?"–":u===null?"s.v.":u,cl=u===undefined||u===null?"sv":u>=8?"top":u>=7?"su":u<=4?"giu":"";
    var det=esc(x.n)+", "+RUO[x.r][1]+(q.length?", "+q.join(", "):"")+", voto "+(u===undefined?"non ancora assegnato":u===null?"senza voto":u)+(d?d>0?", in salita":", in calo":"")+(gi?", ammonito":"")+(x.gol.length&&ics?", "+x.gol.filter(function(y){return y<=m+1e-6}).length+" gol":"")+(x.ass.some(function(y){return y<=m+1e-6})?", "+x.ass.filter(function(y){return y<=m+1e-6}).length+" assist":"")+(x.pap.some(function(y){return y<=m+1e-6})?", papera":"");
    h+='<div class="gio'+(sub?" ris":"")+(es?" fuori":"")+'" role="listitem" aria-label="'+det+'">'+(es?'<i class="via"></i>':'<i>'+RUO[x.r][0]+'</i>')+(puoi?'<button class="nm" data-esce="'+esc(x.id)+'"':'<span class="nm"')+' title="'+esc(x.n)+(q.length?" · "+q.join(" · "):"")+(puoi?" · tocca per sostituirlo":"")+'"><span>'+nomeCorto(x.n,tutti)+'</span>'+fr+(puoi?"</button>":"</span>")+'<span class="ic">'+(mig?'<b class="mom" title="Migliore in campo">MoM</b>':"")+ics+'</span><span class="vt '+cl+'">'+t+(d?'<em>'+(d>0?"▲":"▼")+'</em>':"")+'</span></div>';
    dentro.forEach(function(y){if(sotto(y)===x.id)riga(y,true)});
  }
  "PDCA".split("").forEach(function(r){dentro.forEach(function(x){if(!x.per&&x.r===r)riga(x,false)})});dentro.forEach(function(x){riga(x,!!x.per)});
  var pan=P.g.filter(function(x){return x.per&&x.da>m+1e-6}).concat(P.p).sort(function(a,b){return "PDCA".indexOf(a.r)-"PDCA".indexOf(b.r)});
  return '<h3>'+Stemmi.di(nomeDi(D,c),"p")+'<span>'+esc(nomeDi(D,c))+'</span><small>'+(c===D.mia&&D.restano!==undefined?D.restano+(D.restano===1?" cambio · ":" cambi · "):"")+mod(schieramento(P,m))+'</small></h3><div role="list" aria-label="Giocatori di '+esc(nomeDi(D,c))+'">'+h+'</div>'
    +(pan.length?'<details class="pnc"'+(panAperta?" open":"")+'><summary>Panchina ('+pan.length+')</summary>'+pan.map(function(x){return esc(x.n)+" ("+RUO[x.r][0]+")"}).join(", ")+'</details>':"");
}
function pagelle(D,m){var s=sqVista||D.mia;return ["h","a"].map(function(c){return '<div data-lato="'+c+'" class="'+c+(c===s?" vista":"")+'">'+squadra(D,c,m)+'</div>'}).join("")}
function altri(D,m){return D.altre.map(function(x){var h=0,a=0;x.gol.forEach(function(e){if(e.m<=m+1e-9){if(e.c==="h")h++;else a++}});function r(n,g,su){return '<span'+(su?' class="su"':'')+'>'+Stemmi.di(n,"p")+'<i title="'+esc(n)+'">'+esc(n)+'</i><b>'+g+'</b></span>'}return '<div>'+r(x.h,h,h>a)+r(x.a,a,a>h)+'</div>'}).join("")}

/* toglie i nomi propri solo nelle righe che altrimenti andrebbero a capo; prima si misura tutto, poi si cambia, per non rifare l'impaginazione a ogni riga */
function accorcia(b){
  var l=Array.prototype.slice.call(b.querySelectorAll("li"));l.forEach(function(x){x.classList.remove("corto")});
  l.filter(function(x){var t=x.querySelector(".tx");return t.querySelector(".np")&&t.offsetHeight>1.6*parseFloat(getComputedStyle(t).lineHeight)}).forEach(function(x){x.classList.add("corto")});
}
/* ---- rigori finali a tutto schermo ----
   Una riga per ogni coppia di tiri: nome, spunta o X. Prima di ogni tiro si aspetta, di più se decide. fine = da chiamare quando si chiude */
var ATTESA=2600,DECISIVO=3900,ESITO=1600;
function rigoriVista(pv,D,fine){
  var R=D.rigori,A=R.p,B=A==="h"?"a":"h",N=R.h.length+R.a.length,k=0,tm=0,av=null,d=document.createElement("dialog"),righe=5;
  d.className="rgv";d.setAttribute("aria-label","Calci di rigore");
  function di(n){return n%2?B:A}
  function quanti(c,n){return c===A?Math.ceil(n/2):Math.floor(n/2)}
  function gol(c,n){return R[c].slice(0,quanti(c,n)).filter(Boolean).length}
  function nome(c,i){var t=D.tiratori&&D.tiratori[c];return t&&t.length?t[i%t.length]:""}
  /* che cosa vale questo tiro, con le stesse regole di Carriera.rigori */
  function posta(n){
    var c=di(n),o=c==="h"?"a":"h",g=gol(c,n),s=gol(o,n);if(n>=10&&n%2===0)return "";
    if(g+1-s>Math.max(0,5-quanti(o,n)))return "Se segna, "+nomeDi(D,c)+(D.coppa?" vince la coppa":" passa");
    return s-g>Math.max(0,4-quanti(c,n))?"Se sbaglia, "+nomeDi(D,c)+(D.coppa?" perde la finale":" è fuori"):"";
  }
  function lato(c){return '<div class="rgs '+c+'" data-c="'+c+'">'+Stemmi.di(nomeDi(D,c),"g")+'<b>'+esc(nomeDi(D,c))+'</b></div>'}
  function cella(c,i,ora){
    var fatto=i<quanti(c,k),x=R[c][i],n=nome(c,i),tocca=ora&&di(k)===c&&quanti(c,k)===i;
    return '<div class="rgt '+c+(fatto?x?" ok":" ko":tocca?" ora":"")+(k&&fatto&&di(k-1)===c&&i===quanti(c,k)-1&&!ora?" nuovo":"")+'"><span>'+(n?nomeCro(n):(i+1)+"º tiro")+'</span><i>'+(fatto?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(x?"M5 12.500l5 5L19.500 7":"M6 6l12 12M18 6L6 18")+'"/></svg><span class="sr">'+(x?"segnato":"sbagliato")+'</span>':"")+'</i></div>';
  }
  function tabella(ora){
    righe=Math.max(5,Math.ceil((k+(ora?1:0))/2));var h="",i;for(i=0;i<righe;i++)h+=cella("h",i,ora)+'<b class="rgn">'+(i+1)+'</b>'+cella("a",i,ora);
    var b=d.querySelector(".rgr");b.innerHTML=h;b.classList.toggle("tante",righe>5);d.querySelector(".rgp").textContent=gol("h",k)+"–"+gol("a",k);
    Array.prototype.forEach.call(d.querySelectorAll("[data-c]"),function(e){e.classList.toggle("on",!ora||e.getAttribute("data-c")===di(k))});
    var q=b.querySelector(".ora,.nuovo");if(q&&righe>5)q.scrollIntoView({block:"nearest"});
  }
  function dico(t,s,cl){var e=d.querySelector(".rgd");e.className="rgd "+(cl||"");e.innerHTML="<b>"+t+"</b><span>"+(s||"&nbsp;")+"</span>"}
  function dopo(ms,f){clearTimeout(tm);av=f;tm=setTimeout(function(){av=null;if(d.isConnected)f()},ms)}
  function tira(){
    if(k>=N)return chiuso();
    var c=di(k),i=quanti(c,k),n=nome(c,i),p=posta(k);tabella(true);dico(n?"Tira "+nomeCro(n):"Tira "+esc(nomeDi(D,c)),esc(p),p?"posta":"");
    dopo(p?DECISIVO:ATTESA,function(){var x=R[c][i];k++;tabella(false);Suoni.evento(x?"gol":"occasione",c==="h");dico(x?"GOL!":"SBAGLIATO!",n?esc(n):esc(nomeDi(D,c)),x?"ok":"ko");dopo(p?ESITO+700:ESITO,tira)});
  }
  function chiuso(){
    clearTimeout(tm);av=null;k=N;tabella(false);var n=d.querySelector(".nuovo");if(n)n.classList.remove("nuovo");var v=gol("h",N)>gol("a",N)?"h":"a";
    Array.prototype.forEach.call(d.querySelectorAll("[data-c]"),function(e){e.classList.toggle("on",e.getAttribute("data-c")===v)});
    dico(esc(nomeDi(D,v))+(D.coppa?" vince la coppa":" passa"),"Ai rigori "+Math.max(gol("h",N),gol("a",N))+"–"+Math.min(gol("h",N),gol("a",N)),v===D.mia?"ok":"ko");
    d.querySelector(".rgb").innerHTML='<button class="primary" data-ok>Continua'+ico("avanti")+'</button>';d.querySelector("[data-ok]").onclick=esci;d.querySelector("[data-ok]").focus();
  }
  function esci(){clearTimeout(tm);if(d.open)d.close();d.remove();fine()}
  d.innerHTML='<div class="rgh">'+lato("h")+'<div class="rgc"><div class="rgp">0–0</div><small>'+D.gh+"–"+D.ga+' in partita</small></div>'+lato("a")+'</div><div class="rgd" aria-live="polite"></div><div class="rgr"></div><div class="rgb"><button data-av>Tira subito</button><button data-sa>Salta'+ico("fine")+'</button></div>';
  d.oncancel=function(e){e.preventDefault();if(k>=N)esci();else chiuso()};
  d.querySelector("[data-av]").onclick=function(){if(av){var f=av;av=null;clearTimeout(tm);f()}};d.querySelector("[data-sa]").onclick=chiuso;
  pv.appendChild(d);d.showModal();tira();
}
/* ---- montaggio ---- */
var detto=null; /* ultima battuta mostrata; g = partita */
function mostra(box,D,Az){
  preparaPagina();Telecronaca.partita([D.casa,D.ospiti,D.comp,D.turno].join("|"),D.via);tiratori(D);var C=Colori.coppia(D.casa,D.ospiti),id=++corsa,S=D.S,fuoco=box.contains(document.activeElement);
  var corre=D.da!==null&&D.da!==undefined&&(D.da<D.m-.01||!!D.rigori)&&animato()&&!fermo(),ora=corre?D.da:D.m;
  box.innerHTML='<div class="pv'+(D.via?" via":"")+'" style="--hc:'+C.chiaro[0]+';--ac:'+C.chiaro[1]+';--hs:'+C.scuro[0]+';--as:'+C.scuro[1]+'"><section class="card" data-p="tab" aria-label="Punteggio"></section><section class="card ctl" data-p="scelte" aria-label="Comandi"></section>'+(D.via?"":'<div data-p="tele"></div>')
    +'<div class="quadro'+(D.pag&&(D.pag.h||D.pag.a)?"":" senza")+'">'
    +(D.pag&&(D.pag.h||D.pag.a)?'<section class="card opag"><h2>'+(D.via?"Le formazioni":"Giocatori e voti")+'<span class="sel schede" role="group" aria-label="Squadra"><button data-sq="h">'+Stemmi.di(D.casa,"p")+'<span>'+esc(D.casa)+'</span></button><button data-sq="a">'+Stemmi.di(D.ospiti,"p")+'<span>'+esc(D.ospiti)+'</span></button></span></h2><div class="pagd" data-p="pag"></div></section>':"")
    +'<section class="card o5"><h2>Cronaca</h2><div class="cro" data-p="cro"></div></section>'
      +(D.altre&&D.altre.length?'<section class="card o6"><h2>Sugli altri campi</h2><div class="altre" data-p="altre"></div></section>':"")
    +'<section class="card o1"><h2>Andamento<span class="nota" data-p="nota"></span></h2><div class="and" data-p="and" role="img"></div></section>'
      +'<section class="card o4"><h2>I numeri<span class="sel" role="group" aria-label="Periodo"><button data-f="tot">Partita</button><button data-f="ult">Ultimi 15\'</button></span></h2><div data-p="barre"></div></section>'
      +'<section class="card o3"><h2>Il campo</h2><div data-p="campo"></div></section></div>'
    +'<p class="legf">'+LEG+'<span>'+ico("assist")+'assist</span><span>'+ico("papera")+'papera</span><span>▲▼ voto in salita o in calo</span><span>s.v.: meno di 18 minuti in campo</span></p></div>';
  var pv=box.firstChild,P={};Array.prototype.forEach.call(pv.querySelectorAll("[data-p]"),function(e){P[e.getAttribute("data-p")]=e});
  function pannelli(m){var R=finestra==="ult"?Stat.intervallo(S,Math.max(0,m-15),m):Stat.riassunto(S,m);
    P.campo.innerHTML=campo(D,R,S.ti.filter(function(t){return t.m<=m&&(finestra!=="ult"||t.m>m-15)}));P.barre.innerHTML=barre(R);
    Array.prototype.forEach.call(pv.querySelectorAll("[data-f]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-f")===finestra)})}
  var NOTA='<span class="h"><i></i>▲ '+esc(D.casa)+'</span><span class="a"><i></i>▼ '+esc(D.ospiti)+"</span>";P.nota.innerHTML=NOTA;
  var crn="",largo=0;if(typeof ResizeObserver!=="undefined")new ResizeObserver(function(){var w=P.cro.clientWidth;if(w&&w!==largo){largo=w;accorcia(P.cro)}}).observe(P.cro);
  function disegna(m,c,scena_){ /* scena_ = 1: l'azione è ancora nella riga grande, in elenco arriva dopo */
    var q=!D.via&&!c&&!D.fine&&D.poi!=="rig"&&Az.distinta&&Az.distinta();D.restano=q?q.restano:undefined;
    ora=m;cambia(P.tab,tabellone(D,m,c));P.and.innerHTML=andamento(D,m);P.and.setAttribute("aria-label",testoAndamento(D,m));pannelli(m);
    var x=cronaca(D,scena_?m-.005:m,c,detto&&detto.g===chi&&/colpo/.test(detto.cl)?detto.m:-1);if(x!==crn){P.cro.innerHTML=crn=x;accorcia(P.cro)}if(P.altre)cambia(P.altre,altri(D,m));if(P.pag)cambia(P.pag,pagelle(D,m));
  }
  /* azioni del tratto, in ordine: quelle con passi fermano l'orologio e si raccontano una battuta alla volta, le altre sono una riga che passa.
     Nei tratti lunghi ("Fino alla fine": più di 19 minuti, perché l'ultimo quarto d'ora con il recupero ne dura 19) resta solo la battuta finale di gol e rossi. */
  var coda=[],fatte=[],lungo=D.m-(D.da||0)>19.5,chi=[D.casa,D.ospiti,D.comp,D.turno].join("|");
  function prepara(){
    function dentro(e){return e.m>D.da+1e-9&&e.m<=D.m+1e-9}
    D.ev.forEach(function(e){if(!dentro(e))return;
      if(e.k==="gol"||e.k==="rosso"||e.k==="infortunio"&&!lungo){var r=racconto(D,e.k,e);coda.push({m:e.m,k:e.k,e:e,passi:lungo?r.slice(-1):r})}
      else if(e.k==="cambio"&&e.n){ /* più cambi insieme della stessa squadra: una riga sola */
        var y=coda.filter(function(q){return q.k==="cambio"&&q.m===e.m&&q.e.c===e.c})[0],u=nomeCro(e.n)+(e.x?" per "+nomeCro(e.x):"");
        if(y)y.riga=y.riga.replace("Cambio: entra ","Cambi: ")+", "+u;else coda.push({m:e.m,k:e.k,e:e,riga:"Cambio: entra "+u})}});
    S.ti.forEach(function(s){if(s.e==="g"||!dentro(s))return;
      if(narrato(s)&&!lungo)coda.push({m:s.m,k:"occasione",e:s,passi:racconto(D,"occasione",s)});
      else if(s.o||s.e==="p")coda.push({m:s.m,k:"tiro",e:s,riga:s.e==="p"?Telecronaca.riga("tpar",dati(D,s)):"Tiro"+(s.n?" di "+nomeCro(s.n):"")+", fuori"})});
    S.gi.forEach(function(s){if(dentro(s))coda.push({m:s.m,k:"giallo",e:s,riga:s.n?Telecronaca.riga("gia",dati(D,s)):"Cartellino giallo"})});
    /* qualche fallo e qualche angolo tra quelli contati nei numeri: solo quanti, il minuto non c'è, quindi si sceglie qui */
    if(!lungo)S.tr.forEach(function(t,i){var da=i?S.tr[i-1].m:0;if(da<D.da-.02||t.m>D.m+.02)return;
      ["h","a"].forEach(function(c,k){function metti(q,g){var e={c:c,m:da+(t.m-da)*(.1+.8*Math.random())};coda.push({m:e.m,k:q,e:e,riga:Telecronaca.riga(g,dati(D,e))})}
        if(t.fa[k]>S.gi.filter(function(y){return y.c===c&&y.m>da&&y.m<=t.m}).length&&Math.random()<.4)metti("fallo","fal");
        if(t.an[k]>0&&Math.random()<.35)metti("angolo","ang")})});
    coda.sort(function(a,b){return a.m-b.m||(a.passi?0:1)-(b.passi?0:1)});
  }
  /* che aria tira, quando non succede altro */
  function aria(m){
    var i=Math.floor(m),l=S.mo.slice(Math.max(0,i-2),i+1),x=l.length?l.reduce(function(a,b){return a+b},0)/l.length:0,f=Math.abs(x);
    return {c:f<14?"":x>0?"h":"a",t:Telecronaca.riga(f<14?"lotta":f<42?"tiene":"preme",dati(D,{m:m,c:x>0?"h":"a"}))};
  }
  function tele(m,t,c,cl,pre){detto={g:chi,m:m,t:t,c:c||"",cl:cl||"",pre:pre||""};barra()}
  /* si riscrive solo se cambia: se no la comparsa animata dell'esito ripartiva quando il gioco si ferma, e sembrava detto due volte */
  function barra(f){var h=detto?teleB():"";if(P.tele&&P.tele._h!==h){P.tele._h=h;P.tele.innerHTML=h;if(f&&h)P.tele.firstChild.classList.add("fermo")}}
  function teleB(){return '<div class="tele '+detto.c+" "+detto.cl+'">'+(detto.pre?'<small>'+detto.pre+'</small>':"")+'<b>'+Stat.etichetta(detto.m)+"'</b><span>"+detto.t+'</span></div>'}
  function suono(x){Suoni.evento(x.k,x.e.c==="h")}
  function legaScelte(c){
    var au=P.scelte.querySelector("[data-audio]");if(au)au.onclick=function(){Suoni.commuta(!Suoni.acceso());au.outerHTML=audioB();legaScelte(c)};
    Array.prototype.forEach.call(P.scelte.querySelectorAll("[data-att]"),function(b){b.onclick=function(){D.att=b.getAttribute("data-att");Az.att(D.att);
      Array.prototype.forEach.call(P.scelte.querySelectorAll("[data-att]"),function(q){q.setAttribute("aria-pressed",q===b)});if(!D.via)consiglia(D.att)}});
    Array.prototype.forEach.call(pv.querySelectorAll("[data-z]"),function(b){b.onclick=function(){var z=b.getAttribute("data-z");if(z==="riprendi"&&Date.now()-fermaDa<450)return; /* un tocco su Salta arrivato tardi non fa ripartire */if(z==="salta"){if(D.rigori)tiri();else arrivo()}else Az[z]()}});
  }
  function audioB(){var si=Suoni.acceso();return '<button class="muto" data-audio aria-pressed="'+si+'" title="Suoni dello stadio">'+ico(si?"audio":"zitto")+'<span class="sr">Suoni dello stadio</span></button>'}
  var fermaDa=0;
  function scelte(c){
    if(D.via){
      P.scelte.innerHTML='<p class="via-t">Come vuoi cominciare?</p><p class="via-s">Il piano vale per il primo quarto d\'ora: a ogni pausa puoi cambiarlo.</p><div class="att" role="group" aria-label="Atteggiamento">'+["d","e","o"].map(function(k){return '<button data-att="'+k+'" aria-pressed="'+(k===D.att)+'">'+ico(k)+ATTT[k][0]+'<small>'+ATTT[k][1]+'</small></button>'}).join("")+'</div>'
        +'<div class="dx">'+audioB()+'<button class="primary" data-z="riprendi">'+ico("fischio")+'Calcio d\'inizio</button><button data-z="indietro">Cambia formazione</button><button data-z="finoAllaFine">'+ico("fine")+'<span class="lungo">Fino alla fine</span></button></div>';
      return legaScelte(c)}
    var tira=c&&D.rigori&&D.da>=D.m-.01;
    var att='<div class="att" role="group" aria-label="Atteggiamento">'+["d","e","o"].map(function(k){return '<button data-att="'+k+'" aria-pressed="'+(k===D.att)+'" title="'+ATTT[k][1]+'"'+(c?" disabled":"")+'>'+ico(k)+ATTT[k][0]+'</button>'}).join("")+'</div>',rig=D.poi==="rig";
    var testo=D.fine&&!c?riepilogo(D)+(D.mom?" Migliore in campo: "+D.mom.n+" ("+nomeDi(D,D.mom.c)+").":""):tira?"Cinque tiri a testa, poi a oltranza.":rig&&!c?(D.diretti?"Parità, niente supplementari":"Dopo 120 minuti è ancora parità")+": cinque tiri a testa, poi a oltranza.":D.poi==="sup"&&!c&&D.m<=Stat.DUR?"Parità: si va ai supplementari.":"";
    if(!c&&!(detto&&detto.g===chi&&Math.abs(detto.m-D.m)<1))detto={m:D.m,t:D.fine?"Partita finita":D.m>=45&&D.m<46?"Intervallo":"Gioco fermo: scegli come continuare",c:"",cl:"",pre:""};if(tira)detto=null;barra(!c);
    /* gioco fermo: riga e bordo oro e Avanti oro che pulsa; mentre si gioca Salta è un pulsante neutro. La riga c'è sempre, così la pagina non si sposta */
    var ferma=!c&&!D.fine;P.scelte.classList.toggle("ferma",ferma);if(ferma)fermaDa=Date.now();
    P.scelte.innerHTML=(D.fine&&!c?"":'<p class="fermo">'+(ferma?ico("intervallo")+"<b>"+(Math.abs(D.m-45)<1e-6?"Intervallo":D.m>=Stat.DUR-.01&&D.poi?"Tempo scaduto":"Partita ferma al"+(/^(8|11$)/.test(Stat.etichetta(D.m))?"l'":" ")+Stat.etichetta(D.m)+"'")+"</b><span>premi "+(rig?"Rigori":"Avanti")+" per continuare</span>":'<i></i><span>Si gioca</span>')+'</p>')+(D.fine&&!c||tira||rig&&!c?"":att)+(testo?'<p class="txt">'+esc(testo)+'</p>':"")+'<div class="dx">'+audioB()
      +(D.fine&&!c?"":'<button class="muto" data-anim aria-pressed="'+animato()+'" title="Fai scorrere i minuti">'+ico("supplementari")+'<span class="sr">Fai scorrere i minuti</span></button>')
      +(D.fine&&!c?'<button class="primary" data-z="continua">Continua'+ico("avanti")+'</button>':c?'<button class="salta" data-z="salta">Salta'+ico("fine")+'</button>'
        :(rig?"":'<button data-z="finoAllaFine" title="Gioca fino alla fine">'+ico("fine")+'<span class="lungo">Fino alla fine</span></button>')+'<button class="primary" data-z="riprendi">'+(rig?"Rigori":"Avanti")+ico("avanti")+'</button>')+'</div>';
    legaScelte(c);
    var an=P.scelte.querySelector("[data-anim]");if(an)an.onclick=function(){var si=!animato();try{localStorage.setItem("simcamp_tempo",si?"si":"no")}catch(e){}an.setAttribute("aria-pressed",si);if(c&&!si){if(D.rigori)tiri();else arrivo()}};
    if(fuoco){var b=P.scelte.querySelector(".primary,.salta");if(b)b.focus({preventScroll:true})}
  }
  /* un giocatore nella finestra dei cambi: ruoli e lati suoi, posto in cui gioca, avviso se non è il suo, valore in quel posto */
  function posto(x){return x.p==="P"?"in porta":"da "+RUO[x.p][1]+", "+LATI[x.lp]}
  function avviso(x){var t={due:["me","2º ruolo"],lato:["me","fuori lato"],fuori:["no","fuori ruolo"]}[x.come];return t?'<em class="'+t[0]+'">'+t[1]+(x.meno?", perde "+x.meno:"")+'</em>':'<em>nel suo ruolo</em>'}
  function uomo(k,x){var t={entra:["su","Entra","Giocherà "],esce:["giu","Esce","Gioca "],resta:["cambio","Si sposta","Giocherà "]}[k];
    return '<div class="uomo '+k+'"><span class="tit">'+ico(t[0])+t[1]+'</span><b class="nu">'+esc(x.n)+'</b><span class="si">'+Az.sigle(x)+'</span><span class="do">'+t[2]+posto(x)+'</span>'+avviso(x)+(x.cond===undefined?"":'<span class="do">Condizione '+x.cond+'</span>')+'<span class="va">Valore lì<strong>'+x.v+'</strong></span></div>'}
  function scarto(d,con){return d?'<b class="'+(d>0?"piu":"men")+'">'+Math.abs(d)+(Math.abs(d)===1?" punto":" punti")+(d>0?" in più":" in meno")+'</b>'+con:"Stesso valore"+con}
  function finestra(h,nome){
    var d=P.scelte.querySelector(".dcam");if(d)d.remove();d=document.createElement("dialog");d.className="dcam";d.setAttribute("aria-label",nome);d.innerHTML=h;P.scelte.appendChild(d);
    d.addEventListener("close",function(){d.remove()});d.addEventListener("click",function(e){if(e.target===d)d.close()});d.querySelector("[data-no]").onclick=function(){d.close()};d.showModal();return d}
  /* a chi cambia atteggiamento si propone il cambio che lo accompagna: decide lui */
  function consiglia(a){
    var q=Az.proposta&&Az.proposta(a),d=P.scelte.querySelector(".consiglio");if(d)d.remove();
    if(!q){if(a==="e"&&Az.proposta&&D.restano){d=document.createElement("div");d.className="consiglio";d.setAttribute("role","status");d.textContent="Nessun cambio da consigliare: in panchina non c\u2019è un uomo adatto";P.scelte.appendChild(d)}return}
    /* modulo che ne risulta: quello indicato dal gioco, altrimenti contato sui reparti dopo il cambio */
    var Q=D.pag&&D.pag[D.mia],mo=q.modulo||null,L=(q.esce&&q.entra?[q]:[]).concat(q.altri||[]);
    if(!mo&&Q){var k=schieramento(Q,D.m),da=mod(k);L.forEach(function(y){if(k[y.esce.p]!==undefined)k[y.esce.p]--;if(k[y.entra.p]!==undefined)k[y.entra.p]++});if(mod(k)!==da)mo={da:da,a:mod(k)}}
    var t=L.length?"Vuoi fare questo cambio?":"Vuoi cambiare modulo?",x=q.sposta;
    finestra('<h3>'+t+'</h3><p>Lo staff lo consiglia per un gioco '+ATTT[a][0].toLowerCase()+'. L\u2019atteggiamento resta quello che hai scelto anche se rifiuti.</p>'
      +L.map(function(y){return '<div class="duo">'+uomo("esce",y.esce)+ico("avanti")+uomo("entra",y.entra)+'</div><p class="riep">'+scarto(y.entra.v-y.esce.v," rispetto a chi esce")+'</p>'}).join("")
      +(x?'<div class="duo" style="grid-template-columns:minmax(0,1fr)">'+uomo("resta",x)+'</div><p class="riep">'+scarto(x.v-x.prima," rispetto a dove gioca adesso ("+x.prima+(RUO[x.da]?" da "+RUO[x.da][1]:"")+")")+'</p>':"")
      +(mo?'<p class="riep">Il modulo passa dal <b>'+esc(mo.da)+'</b> al <b>'+esc(mo.a)+'</b></p>':"")
      +'<div class="bt"><button data-no>No, lascia così</button><button class="primary" data-si>'+(L.length?"Fai il cambio":"Cambia modulo")+'</button></div>',t)
      .querySelector("[data-si]").onclick=function(){Az.sostituisci(a)};
  }
  /* cambio a mano: si tocca chi esce nell'elenco, poi chi entra tra i panchinari. Prima chi gioca nello stesso reparto, poi il più in forma */
  function sostituto(id){
    var q=Az.candidati(id),e=q&&q.esce;if(!e)return;
    function suo(x){return x.modulo?0:x.come===""?3:x.come==="fuori"?1:2}
    var B=q.entra.sort(function(a,b){return suo(b)-suo(a)||b.v-a.v});
    var d=finestra('<h3>Chi entra per '+esc(e.n)+'?</h3><p><span class="si">'+Az.sigle(e)+'</span> Gioca '+posto(e)+' e lì vale <b style="color:var(--fg)">'+e.v+'</b></p><p class="chi">'+(B.length?"Tocca chi entra":"Nessuno in panchina per questo ruolo")+'</p><div class="scelta">'
      +B.map(function(x){var f=x.v-e.v;return '<button data-entra="'+esc(x.id)+'"><span class="nu">'+esc(x.n)+'<span class="si">'+Az.sigle(x)+'</span></span><span class="do">'+posto(x)+' '+avviso(x)+(x.cond<95?' <em'+(x.cond<85?' class="me"':'')+'>condizione '+x.cond+'</em>':"")+(x.modulo?' <em>modulo '+esc(x.modulo.a)+'</em>':"")+'</span><span class="va">Valore<strong>'+x.v+'</strong><b class="'+(f>0?"piu":f<0?"men":"")+'">'+(f?(f>0?f+" in più":-f+" in meno"):"uguale")+'</b></span></button>'}).join("")
      +'</div><div class="bt"><button data-no>Annulla</button></div>',"Chi entra al posto di "+e.n);
    Array.prototype.forEach.call(d.querySelectorAll("[data-entra]"),function(b){b.onclick=function(){var x=Az.cambio(id,b.getAttribute("data-entra"));if(x){var y=d.querySelector(".err");if(!y){y=document.createElement("p");y.className="err";y.setAttribute("role","alert");d.insertBefore(y,d.querySelector(".bt"))}y.textContent="Cambio non possibile: "+x+"."}}});
  }
  if(P.pag)P.pag.addEventListener("click",function(ev){var b=ev.target.closest&&ev.target.closest("[data-esce]");if(b)sostituto(b.getAttribute("data-esce"))});
  var arrivato=false;
  function arrivo(){
    if(id!==corsa||arrivato)return;arrivato=true;fuoco=fuoco||box.contains(document.activeElement);id=++corsa;P.tab.classList.remove("gol-ora");disegna(D.m,false);
    var nuovo=D.da!==null&&D.da!==undefined,meta=Math.abs(D.m-45)<1e-6||Math.abs(D.m-Stat.DUR)<1e-6&&!D.fine;
    /* l'azione che ha fermato la partita è la prima riga della cronaca; saltando, il suo suono parte adesso */
    var ul=corre&&!D.fine&&!D.rigori&&!meta?coda.concat(fatte).filter(function(x){return x.passi&&x.k!=="infortunio"&&Math.abs(x.m-D.m)<.02}).pop():null;
    if(scena||ul&&!ul.sentito)detto=null;if(ul&&!ul.sentito)suono(ul);
    if(!corre&&nuovo&&!D.fine&&!meta)D.ev.forEach(function(e){if((e.k==="gol"||e.k==="rosso")&&Math.abs(e.m-D.m)<.02)Suoni.evento(e.k,e.c==="h")});
    Suoni.ambiente(D.via?"via":D.fine?"fine":meta?"intervallo":"pausa",pv,D.posti);
    if(nuovo&&D.fine){var vh=D.gh-D.ga;if(D.rigori)vh=conta(D.rigori.h)-conta(D.rigori.a);Suoni.evento(vh>0?"vinta":vh<0?"persa":"pari")}else if(nuovo&&meta)Suoni.evento("intervallo");
    scelte(false);
    if(D.da!==null&&D.da!==undefined)annuncio.textContent=(D.fine?"Fine partita":Math.abs(D.m-45)<1e-6?"Intervallo":Stat.etichetta(D.m)+"'")+". "+D.casa+" "+D.gh+", "+D.ospiti+" "+D.ga+"."+(D.fine?" "+riepilogo(D):"");
  }
  Array.prototype.forEach.call(pv.querySelectorAll("[data-f]"),function(b){b.onclick=function(){finestra=b.getAttribute("data-f");pannelli(ora)}});
  function scheda(){var s=sqVista||D.mia;Array.prototype.forEach.call(pv.querySelectorAll("[data-sq]"),function(b){b.setAttribute("aria-pressed",b.getAttribute("data-sq")===s)})}
  Array.prototype.forEach.call(pv.querySelectorAll("[data-sq]"),function(b){b.onclick=function(){sqVista=b.getAttribute("data-sq")===D.mia?"":b.getAttribute("data-sq");scheda();cambia(P.pag,pagelle(D,ora))}});scheda();
  if(P.pag)P.pag.addEventListener("toggle",function(e){if(e.target.open===panAperta)return;panAperta=e.target.open;Array.prototype.forEach.call(P.pag.querySelectorAll(".pnc"),function(d){d.open=panAperta});P.pag._h=null},true);
  /* lettura del grafico al passaggio del dito o del mouse */
  P.and.onpointermove=P.and.onpointerdown=function(ev){var q=P.and.getBoundingClientRect(),i=Math.floor((ev.clientX-q.left)/q.width*durata(D));if(i<0||i>=Math.ceil(ora)||i>=S.mo.length){P.nota.innerHTML=NOTA;return}
    var x=S.mo[i],t=S.ti.filter(function(t){return Math.ceil(t.m-1e-9)===i+1&&t.m<=ora}).map(function(t){return {g:"gol",p:"tiro parato",f:"tiro fuori o respinto"}[t.e]+" ("+nomeDi(D,t.c)+")"});
    P.nota.textContent=Stat.etichetta(i+1)+"': "+(Math.abs(x)<8?"equilibrio":(Math.abs(x)>45?"spinge forte ":"spinge ")+nomeDi(D,x>0?"h":"a"))+(t.length?" · "+t.join(", "):"")};
  P.and.onpointerleave=function(){P.nota.innerHTML=NOTA};
  /* i rigori si guardano sempre, anche con il tempo che non scorre */
  var tirando=false;
  function tiri(){if(arrivato||tirando||id!==corsa)return;tirando=true;disegna(D.m,true);cambia(P.tab,tabellone(D,D.m,true,0));rigoriVista(pv,D,arrivo)}
  if(!corre)return D.rigori&&D.da!==null&&D.da!==undefined?tiri():arrivo();
  Suoni.ambiente("gioco",pv,D.posti);if(!D.da)Suoni.evento("inizio");
  prepara();var A0=aria(D.da);detto={g:chi,m:Math.max(D.da,.5),t:!D.da?"Si comincia!":Math.abs(D.da-45)<1e-6?"Via al secondo tempo":A0.t,c:!D.da||Math.abs(D.da-45)<1e-6?"":A0.c,cl:""};
  disegna(D.da,true);scelte(true);
  var passo=lungo?8000/(D.m-D.da):VEL,m=D.da,prima=null,ultimo=Math.floor(m),fermi=0,letto=0,scena=null;
  /* tempo minimo di lettura di una riga di passaggio (chiesto dall'utente): finché non è passato niente la sostituisce, e se serve l'orologio aspetta */
  function lettura(t){return Math.max(2600,1200+60*t.replace(/<[^>]*>/g,"").length)}
  letto=lettura(detto.t);
  /* tempo di una battuta: lettura comoda (60 ms a lettera), un respiro in più prima dell'esito; l'esito resta quasi due secondi più delle altre battute, e ancora di più se subito dopo c'è un'altra azione: i suoni non si accavallano */
  function durataB(x,i){
    if(lungo)return 2000;var l=60*x.passi[i].replace(/<[^>]*>/g,"").length,n=x.passi.length;
    if(i<n-1)return 1000+l+(i===n-2?800:0);
    return 4300+l+(coda.some(function(y){return y.passi&&y.m-x.m<7})?2000:0);
  }
  function battuta(){
    /* nei rigori prima il fallo, poi il fischio, e l'attesa del pubblico comincia dopo il fischio */
    var x=scena,t=x.passi[x.i],ultima=x.i===x.passi.length-1,f=x.passi.findIndex(Telecronaca.rigore),fischia=x.i===f&&!ultima;
    if(x.i===f+1&&!ultima&&(x.k==="gol"||x.k==="occasione"))Suoni.attesa(x.passi.slice(x.i,-1).reduce(function(a,b,i){return a+durataB(x,x.i+i)},0)/1000);
    if(fischia)Suoni.evento("rigore",x.e.c==="h");
    if(!x.i&&!ultima&&(x.k==="gol"||x.k==="occasione")&&Telecronaca.fermo(t))Suoni.evento(Telecronaca.fermo(t),x.e.c==="h");x.i++;
    fermi=durataB(x,x.i-1);
    if(ultima){x.sentito=1;suono(x);disegna(x.m,true,1);annuncio.textContent=t.replace(/<[^>]*>/g,"");
      if(x.k==="gol"){P.tab.classList.remove("gol-ora");void P.tab.offsetWidth;P.tab.classList.add("gol-ora")}}
    else{if(x.k!=="infortunio")Suoni.livello(50);disegna(x.m-.005,true)}
    tele(x.m,t,x.e.c,"gro"+(ultima?" colpo":fischia?" rigo":""),x.passi.slice(0,x.i-1).join(" "));
  }
  function quadro(t){
    if(arrivato||tirando||id!==corsa||!pv.isConnected)return;
    var dt=prima===null?0:Math.min(200,t-prima);prima=t;letto-=dt;
    if(fermi>0)fermi-=dt;
    else if(scena&&scena.i<scena.passi.length)battuta();
    else{
      if(scena){scena=null;letto=0}
      var pross=coda.length?coda[0].m:D.m,avanti=m+dt/passo;
      if(lungo||letto<=0||avanti<pross)m=avanti; /* se no l'orologio aspetta che la riga sia letta */
      if(coda.length&&m>=coda[0].m){var x=coda.shift();fatte.push(x);m=x.m;if(x.passi){scena=x;x.i=0;battuta()}
        else if(!lungo||letto<=0){tele(m,x.riga,x.e.c);letto=lettura(x.riga);Suoni.evento(x.k,x.k==="fallo"?x.e.c==="a":x.e.c==="h")}}
      else if(m>=D.m)return D.rigori?tiri():arrivo();
      else if(Math.floor(m)!==ultimo){ultimo=Math.floor(m);Suoni.livello(Math.abs(S.mo[ultimo]||0));disegna(m,true);
        /* niente riga nuova se sta per succedere qualcosa: farebbe solo aspettare */
        if(letto<=0&&(lungo||pross-m>2.5)){var y=aria(m);tele(m,y.t,y.c);letto=lettura(y.t)}}}
    requestAnimationFrame(quadro);
  }
  requestAnimationFrame(quadro);
}
return {mostra:mostra,ico:ico,ICO:ICO,riepilogo:riepilogo};
})(typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat,typeof module!=="undefined"?require("./colori.js"):Colori,typeof module!=="undefined"?require("./stemmi.js"):Stemmi,typeof module!=="undefined"?require("./sigle.js"):Sigle,typeof module!=="undefined"?require("./telecronaca.js"):Telecronaca);
if(typeof module!=="undefined")module.exports=PartitaVista;
