/* Titolo del gioco: World Soccer Manager, con un mondo di bandiere nella O di World e un pallone nella O di Soccer.
   Disegni nostri in SVG. build.js mette logo() al posto del segnaposto LOGO in page.html. */
"use strict";
/* nove bandiere semplificate, 8x8, in una griglia 3x3 dentro il globo */
function fasce(c,vert){return c.map((x,i)=>{const a=(8*i/c.length).toFixed(2),l=(8/c.length+.05).toFixed(2);return vert?`<path d="M${a} 0h${l}v8h-${l}z" fill="${x}"/>`:`<path d="M0 ${a}h8v${l}H0z" fill="${x}"/>`}).join("")}
const B=[
  '<path d="M0 0h8v8H0z" fill="#1F5FA8"/><path d="M2.600 0h1.600v8H2.600zM0 3.200h8v1.600H0z" fill="#FFCD00"/>', // Svezia
  '<path d="M0 0h8v8H0z" fill="#fff"/><path d="M3.200 0h1.600v8H3.200zM0 3.200h8v1.600H0z" fill="#D01C33"/>',       // Inghilterra
  fasce(["#1B1B1B","#D9202E","#FFCC00"]),                                                                          // Germania
  fasce(["#1F3F94","#fff","#E0303C"],true),                                                                        // Francia
  fasce(["#0B8F4D","#fff","#D3283A"],true),                                                                        // Italia
  '<path d="M0 0h8v8H0z" fill="#fff"/><circle cx="4" cy="4" r="2.300" fill="#C8102E"/>',                             // Giappone
  '<path d="M0 0h8v8H0z" fill="#0A9A48"/><path d="M4 .8L7.500 4 4 7.200.5 4z" fill="#FFDD00"/><circle cx="4" cy="4" r="1.500" fill="#20408F"/>', // Brasile
  '<path d="M0 0h8v8H0z" fill="#C8152B"/><path d="M0 2h8v4H0z" fill="#FFC61E"/>',                                   // Spagna
  fasce(["#74ACDF","#fff","#74ACDF"])                                                                              // Argentina
];
/* Brasile al centro; i tricolori non si toccano */
const ORDINE=[0,2,1,4,6,5,7,3,8];
const mondo='<svg class="lo" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="lo-c"><circle cx="12" cy="12" r="11"/></clipPath><radialGradient id="lo-g" cx=".34" cy=".28" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#04122B" stop-opacity=".55"/></radialGradient></defs>'
  +'<g clip-path="url(#lo-c)"><path d="M0 0h24v24H0z" fill="#12356B"/><g transform="rotate(-9 12 12)">'+ORDINE.map((k,i)=>`<g transform="translate(${8*(i%3)+.25} ${8*Math.floor(i/3)+.25}) scale(.94)">${B[k]}</g>`).join("")+'</g>'
  +'<path d="M12 1v22M1 12h22M12 1C5.500 6 5.500 18 12 23M12 1c6.500 5 6.500 17 0 22M2.600 6.200c5 2.600 13.800 2.600 18.800 0M2.600 17.800c5-2.600 13.800-2.600 18.800 0" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width=".55"/><circle cx="12" cy="12" r="11" fill="url(#lo-g)"/></g><circle cx="12" cy="12" r="11" fill="none" stroke="#1D5FAE" stroke-width="1.600"/></svg>';
const punti=(cx,cy,r,a)=>[0,1,2,3,4].map(i=>{const t=(a+72*i)*Math.PI/180;return (cx+r*Math.sin(t)).toFixed(2)+" "+(cy-r*Math.cos(t)).toFixed(2)});
const palla='<svg class="lo" viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="lo-p"><circle cx="12" cy="12" r="11"/></clipPath><radialGradient id="lo-h" cx=".36" cy=".3" r=".8"><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0B1A14" stop-opacity=".35"/></radialGradient></defs><circle cx="12" cy="12" r="11" fill="#fff"/><g clip-path="url(#lo-p)"><path d="'
  +"M"+punti(12,12,4,0).join("L")+"Z"+[0,1,2,3,4].map(i=>{const t=72*i*Math.PI/180;return "M"+punti(12+11.2*Math.sin(t),12-11.2*Math.cos(t),4.2,72*i+180).join("L")+"Z"}).join("")
  +'" fill="#16211C"/><path d="'+[0,1,2,3,4].map(i=>{const t=72*i*Math.PI/180,s=Math.sin(t),c=Math.cos(t);return `M${(12+4*s).toFixed(2)} ${(12-4*c).toFixed(2)}L${(12+7.2*s).toFixed(2)} ${(12-7.2*c).toFixed(2)}`}).join("")
  +'" stroke="#16211C" stroke-width="1"/></g><circle cx="12" cy="12" r="11" fill="url(#lo-h)"/><circle cx="12" cy="12" r="11" fill="none" stroke="#16211C" stroke-width="1.400"/></svg>';
module.exports=()=>'<span class="sr">World Soccer Manager</span><span aria-hidden="true"><span class="lw">W'+mondo+'rld</span> <span class="ls">S'+palla+'ccer</span> <span class="lm">Manager</span></span>';
