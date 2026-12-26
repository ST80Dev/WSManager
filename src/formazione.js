/* Grafica della formazione: campo dalla propria porta alla trequarti avversaria, tessere dei giocatori e righe dei panchinari.
   Solo disegno: scelte e controlli restano in page.html (carFormazione). Ogni giocatore mostra bandiera, reparti che può coprire,
   lati, condizione e valore. Sigle inglesi scelte dall'utente: G/D/M/A per i reparti, L/C/R per i lati, così nessuna lettera ha due significati;
   nei dati restano P/D/C/A e S/C/D. */
var Formazione=(function(Bandiere,Nomi){
"use strict";
var RUOLO={P:"portiere",D:"difensore",C:"centrocampista",A:"attaccante"},LATO={S:"sinistra",C:"centro",D:"destra",s:"centro-sinistra",d:"centro-destra"},TIPO={t:"trequartista",m:"mediano",q:"quinto a sinistra",Q:"quinto a destra",e:"esterno alto a sinistra",E:"esterno alto a destra"},COME={fuori:"fuori ruolo",lato:"fuori lato",due:"2º ruolo",adatta:"adattato"},SR={P:"G",D:"D",C:"M",A:"A"},SL={S:"L",C:"C",D:"R"};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
/* ---- campo: 68 metri per 78,75 (tre quarti di 105), schiacciato in altezza perché stia nella pagina ---- */
var H=78.75, K=1, TOT=H*K+3;
function y(m){return +((H-m)*K).toFixed(2)}
function prato(){
  var r="",i;for(i=0;i<9;i++)r+='<rect x="0" y="'+y(8.75*(i+1))+'" width="68" height="'+(8.75*K+.05)+'" fill="var(--erba'+(i%2+1)+')"/>';
  return '<svg class="prato" viewBox="-2 -1 72 '+(TOT+1.500)+'" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="fz-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--erba0)"/><stop offset="1" stop-color="var(--erba0)" stop-opacity="0"/></linearGradient></defs>'
    +'<rect x="-2" y="-1" width="72" height="'+(TOT+1.500)+'" fill="var(--erba0)"/>'+r
    +'<g fill="none" stroke="#fff" stroke-opacity=".72" stroke-width=".32"><path d="M0 0V'+y(0)+'H68V0"/><path d="M0 '+y(52.5)+'H68"/><ellipse cx="34" cy="'+y(52.5)+'" rx="9.150" ry="'+9.15*K+'"/>'
    +'<path d="M13.840 '+y(0)+'V'+y(16.5)+'H54.160V'+y(0)+'M24.840 '+y(0)+'V'+y(5.5)+'H43.160V'+y(0)+'M26.690 '+y(16.5)+'A9.150 '+9.15*K+' 0 0 1 41.310 '+y(16.5)+'"/>'
    +'<path d="M0 '+y(1)+'A1 '+K+' 0 0 1 1 '+y(0)+'M67 '+y(0)+'A1 '+K+' 0 0 1 68 '+y(1)+'"/><path d="M0 .16H68" stroke-dasharray="1.600 1.200"/></g>'
    +'<g fill="#fff" fill-opacity=".8"><ellipse cx="34" cy="'+y(52.5)+'" rx=".5" ry=".4"/><ellipse cx="34" cy="'+y(11)+'" rx=".5" ry=".4"/></g>'
    +'<path d="M30.340 '+y(0)+'v1.900h7.320v-1.900" fill="#fff" fill-opacity=".3" stroke="#fff" stroke-width=".4"/><rect x="0" y="0" width="68" height="7" fill="url(#fz-s)" opacity=".75"/></svg>';
}
/* dove sta l'uomo i di n nel reparto p: percentuali del riquadro. SFALSO = metri avanti o indietro rispetto alla linea del reparto, da un lato all'altro:
   terzini avanti e centrali dietro, regista basso, punta centrale davanti alle ali, due punte alla pari. Sfalsate, le tessere vicine possono essere più larghe: in cinque stanno su righe distanti più di 9 metri, quindi larghe come le altre */
var QUOTA={P:4.5,D:20.5,C:43,A:65},SFALSO={D:{3:[2,-3,2],4:[5,-3,-3,5],5:[11.5,2.2,-7.1,2.2,11.5]},C:{2:[-2,2],3:[3,-4,3],4:[4,-4,-4,4],5:[4,-5.5,4,-5.5,4]},A:{2:[0,0],3:[-4,4,-4]}};
/* dove stanno i posti dei moduli con la trequarti: [parte della larghezza, metri dalla porta] */
var DISEGNO={"4-2-3-1":{C:[[.32,35],[.68,35],[.5,50]],A:[[.14,56],[.5,67],[.86,56]]},"4-3-1-2":{C:[[.17,41],[.5,34],[.83,41],[.5,51]]},"3-4-1-2":{C:[[.14,45],[.33,34],[.67,34],[.86,45],[.5,50]]},"3-4-2-1":{C:[[.14,44],[.33,34],[.67,34],[.86,44]],A:[[.27,55],[.5,67],[.73,55]]}};
function posto(p,i,n,m0){
  var passo=n>=5?.18:n===4?.255:n===3?.31:.34,x=.5+(i-(n-1)/2)*passo,m=QUOTA[p]+(SFALSO[p]&&SFALSO[p][n]?SFALSO[p][n][i]:0);
  var Z=DISEGNO[m0]&&DISEGNO[m0][p];if(Z&&Z.length===n){x=Z[i][0];m=Z[i][1]}
  return [((x*68+2)/72*100).toFixed(1),((y(m)+1)/(TOT+1.5)*100).toFixed(1)];
}
/* reparti: il primo pieno, il secondo più leggero; q = reparto in cui è schierato, per segnare chi è fuori ruolo */
function ruoli(g){return '<span class="rl r'+g.r+'">'+SR[g.r]+'</span>'+(g.r2?'<span class="rl r'+g.r2+' due">'+SR[g.r2]+'</span>':"")}
function lati(g){return g.r==="P"||!g.l?"":'<span class="lt'+(g.l.length>2?" tre":"")+'">'+["S","C","D"].filter(function(l){return g.l.indexOf(l)>=0}).map(function(l){return SL[l]}).join("<i>/</i>")+'</span>'}
function testoRuoli(g){return RUOLO[g.r]+(g.r2?" o "+RUOLO[g.r2]:"")+(g.r!=="P"&&g.l?" ("+g.l.split("").map(function(l){return LATO[l]}).join(", ")+")":"")}
function barra(c){return '<span class="cn'+(c<70?" bassa":c<85?" media":"")+'"><i style="width:'+c+'%"></i></span>'}
function descrivi(g){return g.n+", "+Nomi.etichetta(g.naz)+", "+testoRuoli(g)+", condizione "+g.cond}
/* chi rende meno fuori dal suo posto: solo il numero, tra parentesi e in giallo; il contorno giallo da 2 punti in su (chiesto dall'utente) */
function perde(x){return x.meno?'<i class="me">(−'+x.meno+')</i>':""}
/* tessera in campo. x = {id,p,l,v} dell'undici, g = giocatore, o = {i, sel, nome} */
function tessera(x,g,o,xy){
  var male=COME[x.come]||"",t=descrivi(g)+". Gioca da "+(TIPO[x.l]||RUOLO[x.p]+(x.p==="P"?"":", "+LATO[x.l]))+", valore "+x.v+(male?", "+male+(x.meno?", "+x.meno+" in meno":""):"");
  return '<button class="tess'+(o.n===4?" media":"")+(x.meno>1?" male":"")+'" data-po="'+o.i+'" aria-pressed="'+o.sel+'" aria-label="'+esc(t)+'" title="'+esc(t)+'" style="left:'+xy[0]+'%;top:'+xy[1]+'%"><span class="n">'+Bandiere.svg(g.naz)+'<b>'+esc(o.nome)+'</b></span><span class="q"><strong>'+x.v+perde(x)+'</strong>'+ruoli(g)+lati(g)+'</span>'+barra(g.cond)+'</button>';
}
/* t = undici nell'ordine dei posti, I = giocatori per id, sel = posto scelto o null, S = nomi corti per id */
function campo(t,I,sel,S,m){
  var h="";["A","C","D","P"].forEach(function(p){var l=[];t.forEach(function(x,i){if(x.p===p)l.push(i)});l.forEach(function(i,k){h+=tessera(t[i],I[t[i].id],{i:i,sel:i===sel,nome:S[t[i].id],n:l.length},posto(p,k,l.length,m))})});
  return '<div class="fcampo">'+prato()+h+'</div>';
}
var LEGENDA='<p class="fleg"><span><span class="rl rC due">M</span> secondo ruolo</span><span><span class="lt">L/C/R</span> lato</span><span>'+barra(80)+' condizione</span></p>';
if(typeof document!=="undefined"){var st=document.createElement("style");st.textContent=
  ':root{--erba0:#2F7A4B;--erba1:#3A8957;--erba2:#348152}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]){--erba0:#173F28;--erba1:#1D4B31;--erba2:#1A452C}}:root[data-theme="dark"]{--erba0:#173F28;--erba1:#1D4B31;--erba2:#1A452C}'
  +'.fcampo{position:relative;max-width:460px;margin:0 auto;aspect-ratio:72/82;border-radius:8px;overflow:hidden;background:var(--erba0)}.prato{position:absolute;inset:0;width:100%;height:100%}'
  +'.tess{position:absolute;transform:translate(-50%,-50%);width:28%;max-width:150px;padding:3px 5px 4px;border-radius:6px;display:grid;gap:1px;background:var(--surface);border:1px solid transparent;box-shadow:0 1px 3px rgba(0,0,0,.35);line-height:1.2;text-align:left}.tess:hover:not(:disabled){border-color:var(--gold)}.tess[aria-pressed="true"]{outline:3px solid var(--gold);outline-offset:0;z-index:2}.tess.male{border-color:var(--po)}.tess.media{width:23.4%}'
  +'.tess .n{display:flex;align-items:center;gap:4px;min-width:0}.tess .n b{font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tess .n b{font-size:12px}.tess .naz{width:15px;height:11px;flex:none}'
  +'.tess .q{display:flex;align-items:center;gap:3px}.tess strong{font-family:var(--font-display);font-size:14px;font-weight:600;margin-right:auto}'
  +'.rl{font:700 10.5px/15px var(--font-body);min-width:15px;text-align:center;border-radius:3px;color:#fff}.rP{background:#8A5C00}.rD{background:#2A6473}.rC{background:#0B6E4F}.rA{background:#A13A26}.rl.due{display:inline-block;margin-top:0;max-width:none;background:none;color:var(--fg);box-shadow:inset 0 0 0 1px currentColor}'
  +'.lt{font:500 11px/14px var(--font-body);color:var(--muted);white-space:nowrap}.lt i{font-style:normal}'
  +'.cn{display:block;height:3px;border-radius:2px;background:var(--surface-2);overflow:hidden}.cn i{display:block;height:100%;background:var(--z1)}.cn.media i{background:var(--po)}.cn.bassa i{background:var(--rel)}.me{font:600 11px/14px var(--font-body);color:var(--po);margin-left:3px}'
  +'.fleg{display:flex;flex-wrap:wrap;gap:3px 14px;font-size:11.5px;color:var(--muted);align-items:center}.fleg>span{display:inline-flex;align-items:center;gap:4px}.fleg .cn{width:26px}'
  +'.fcols{display:grid;gap:14px;grid-template-columns:minmax(0,1fr)}@media(min-width:900px){.fcols{grid-template-columns:minmax(0,480px) minmax(0,1fr);align-items:start}}'
  +'@media(max-width:560px){.fcampo{margin-inline:-11px}.tess{padding:3px 4px 4px}.tess .n{gap:2px}.tess .n b{font-size:10.5px}.tess .naz{width:12px;height:9px}.tess strong{font-size:13px}.tess .rl{font-size:8.500px;line-height:12px;min-width:12px}.tess .q{gap:2px}.tess .me{font-size:9.5px;margin-left:2px}.tess .lt{font-size:9.5px}.tess .tre{font-size:8px;letter-spacing:-.4px}.tess .tre i{display:none}.tess .q:has(.tre){gap:1px}.tess .q:has(.tre) .rl{min-width:10px}.tess .q:has(.tre) strong{font-size:12px}}';document.head.appendChild(st)}
return {SIGLA:SR,TIPO:TIPO,sigle:function(g){return ruoli(g)+lati(g)},campo:campo,perde:perde,descrivi:descrivi,LEGENDA:LEGENDA};
})(typeof module!=="undefined"?require("./bandiere.js"):Bandiere,typeof module!=="undefined"?require("./nomi.js"):Nomi);
if(typeof module!=="undefined")module.exports=Formazione;
