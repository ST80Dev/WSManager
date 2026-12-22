/* Stemmi: immagini nella cartella stemmi/ accanto alla pagina (fonti e diritti: stemmi/LEGGIMI.md). La cartella si può togliere:
   dove manca il file compare uno scudetto disegnato con i colori della squadra. ELENCO lo scrive build.js. */
var Stemmi=(function(Colori){
"use strict";
var ELENCO=/*STEMMI*/{};
function file(n){if(n==="Víkingur")return "vikingur-gota"; /* isole Fær Øer; Vikingur è l'islandese */
  return String(n).replace(/ß/g,"ss").normalize("NFD").replace(/[^\x00-\x7f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function scudetto(n,cl){var c=Colori.di(n);
  return '<svg class="stemma '+(cl||"")+'" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2H4v10c0 5 3.400 8.300 8 10z" fill="'+c[0]+'"/><path d="M12 2h8v10c0 5-3.400 8.300-8 10z" fill="'+c[1]+'"/><path d="M4 2h16v10c0 5-3.400 8.300-8 10-4.600-1.700-8-5-8-10z" fill="none" stroke="var(--muted)" stroke-width="1.200"/></svg>'}
/* cl: "p" piccolo (righe), "g" grande (tabellone), niente = medio */
function di(n,cl){
  var f=file(n),u=Object.prototype.hasOwnProperty.call(ELENCO,f)?ELENCO[f]||"stemmi/"+f+".webp":"";
  return u?'<img class="stemma '+(cl||"")+'" src="'+u+'" alt="" loading="lazy" decoding="async" data-stemma="'+String(n).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")+'" data-cl="'+(cl||"")+'">':scudetto(n,cl);
}
if(typeof document!=="undefined"){
  document.addEventListener("error",function(e){var t=e.target;if(t&&t.getAttribute&&t.getAttribute("data-stemma")!==null)t.outerHTML=scudetto(t.getAttribute("data-stemma"),t.getAttribute("data-cl"))},true);
  var s=document.createElement("style");s.textContent='.stemma{width:30px;height:30px;object-fit:contain;flex:none;vertical-align:middle}.stemma.p{width:18px;height:18px;margin-right:7px;vertical-align:-4px}.stemma.g{width:clamp(44px,13vw,72px);height:clamp(44px,13vw,72px);display:block}'
    +'@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) img.stemma{filter:drop-shadow(0 0 .6px #fff) drop-shadow(0 0 .8px #fff)}}:root[data-theme="dark"] img.stemma{filter:drop-shadow(0 0 .6px #fff) drop-shadow(0 0 .8px #fff)}';document.head.appendChild(s);
}
return {di:di,file:file};
})(typeof module!=="undefined"?require("./colori.js"):Colori);
if(typeof module!=="undefined")module.exports=Stemmi;
