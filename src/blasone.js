// Blasone: forza storica del club, dalle classifiche 2005-2026 (studi/blasone/storia.json) -> blasone.json
// Ogni stagione vale: livello della serie + scarto dei punti a partita. Il peso si dimezza ogni 10 anni.
"use strict";
const fs=require("fs"),H=require("../studi/blasone/storia.json"),R=require("./ratings.json");
const ALIAS={"AC Milan":"Milan","Internazionale":"Inter","Inter Milan":"Inter","ChievoVerona":"Chievo","América-MG":"América Mineiro","América-RN":"América de Natal",
  "Atlético Paranaense":"Athletico Paranaense","Atlético-PR":"Athletico Paranaense","Bragantino":"Red Bull Bragantino","Sport Recife":"Sport","Vasco":"Vasco da Gama",
  "AFC Bournemouth":"Bournemouth","Barueri":"Grêmio Barueri","Grêmio Prudente":"Grêmio Barueri","Americana":"Guaratinguetá"};
const PPG=0.042;                          // punti a partita per ogni punto interno di forza (misurato sul motore, 0,039-0,045)
const SOTTO={ITA:11,ENG:9,BRA:9,ESP:11,GER:9,FRA:8,POR:9,NED:9,TUR:10,BEL:12,POL:10,NOR:12,KSA:12,CZE:11,GRE:11,AUT:11,SCO:11,DEN:11,CRO:11,SRB:10,ARG:10,USA:14,SUI:10,SWE:10,EST:12,LTU:12,LVA:12,BOL:9,CHI:9,URU:9,PAR:9,SGP:10,JPN:9,AUS:8,CYP:12,UKR:12,SVK:12,BUL:12,ROU:12,HUN:12,BIH:12,ISL:12,FIN:12,SVN:12,KOS:12,MKD:12,IRL:12,ALB:12,MNE:12,LUX:12,MDA:12,WAL:12,MLT:12,NIR:12,FRO:12,AND:14,GIB:14};         // stagioni fuori dalle serie coperte: tanti punti sotto il livello dell'ultima serie
const DIMEZZA=10,SCALA=new Set(["NOR","WAL","NIR","BRA"]);
const out={squadre:{},fuori:{}};
// squadre che possono entrare ma non sono nello storico: partono dal livello "fuori dalle serie" (stima)
const AGGIUNTE={NED:["Jong Sparta","Jong Almere City"],NIR:["Dergview","Knockbreda","PSNI","Tobermore United","Banbridge Town","Portstewart","Lisburn Rangers"],BRA:["Capital","Iguatu","Manauara","Guaporé","Ferroviário","Treze","Águia de Marabá","Luverdense","Cianorte","São Luiz"]}; // le due squadre B della Tweede Divisie 2026-27, le sole che possono salire
for(const c of Object.keys(SOTTO)){
  const serie=Object.keys(R).filter(k=>k.startsWith(c)), base=Math.min(...serie.filter(k=>k!=="ITA_C").map(k=>R[k].level))-SOTTO[c]; // la C non ha storico: SOTTO resta riferito alla B
  /* Italia: forza di oggi delle squadre di C e di quelle sotto. Gli anni fuori da A e B valgono al massimo quella, altrimenti il blasone di chi in B non c'è mai stato sarebbe quello di una squadra da alta C */
  const oggi={};if(c==="ITA"){const m=R.ITA_C.level,X=require("./ita_c.js"),int=e=>R.ITA_A.level+(e-1739)*.1;R.ITA_C.teams.forEach(t=>{oggi[t.n]=m+.4*(t.att+t.dif)/2+.6*t.qual});
    for(const x of [X.ELO,X.STIMA])for(const n of Object.keys(x))oggi[n]=Math.min(int(x[n]),m-X.SOTTO);}
  const V={}, anni={};
  for(const k of Object.keys(H)){ if(!k.startsWith(c)||!H[k].length)continue;
    const rs=H[k].filter(r=>r[1]>0), lg=k.slice(0,5), y=+k.slice(6), ppg=rs.map(r=>(3*r[2]+r[3])/r[1]), m=ppg.reduce((a,b)=>a+b,0)/ppg.length;
    anni[y]=1; rs.forEach((r,i)=>{const n=ALIAS[r[0]]||r[0];(V[n]=V[n]||{})[y]=R[lg].level+(ppg[i]-m)/PPG;}); }
  const Y=Object.keys(anni).map(Number), ult=Math.max(...Y), ora={};
  serie.forEach(k=>R[k].teams.forEach(t=>{ora[t.n]=k;}));
  const nomi=new Set([...Object.keys(V),...Object.keys(ora),...(AGGIUNTE[c]||[]),...Object.keys(oggi)]);
  /* Giappone e Australia: di alcune serie mancano stagioni intere. Un club conta solo negli anni in cui la sua serie è nota, altrimenti sembrerebbe sparito. In Australia anche solo da quando compare: molti club di A-League sono nati dopo il 2005 */
  const buchi=c==="JPN"||c==="AUS",note={},casa={};if(buchi){for(const k of Object.keys(H))if(k.startsWith(c)&&H[k].length){const d=k.slice(0,5),y=+k.slice(6);(note[d]=note[d]||new Set()).add(y);H[k].forEach(r=>{(casa[r[0]]=casa[r[0]]||{})[d]=((casa[r[0]]||{})[d]||0)+1})}}
  const conta=(n,y)=>{if(!buchi||V[n]&&V[n][y]!==undefined)return true;if(c==="AUS"&&V[n]&&y<Math.min(...Object.keys(V[n]).map(Number)))return false;const d=Object.entries(casa[n]||{}).sort((a,b)=>b[1]-a[1])[0];return !!d&&note[d[0]].has(y)};
  /* paesi in cui le serie inferiori sono note solo da pochi anni: chi manca vale poco meno della serie più bassa nota quell'anno */
  const minimo={};Object.keys(H).forEach(k=>{if(k.startsWith(c)&&H[k].length&&R[k.slice(0,5)]){const y=+k.slice(6),l=R[k.slice(0,5)].level;minimo[y]=Math.min(minimo[y]===undefined?1e9:minimo[y],l)}});const bassa=y=>minimo[y]-SOTTO[c]; // ma mai più della serie più alta in cui il club si è visto
  const viste={};if(SCALA.has(c)){Object.keys(H).forEach(k=>{if(k.startsWith(c)&&R[k.slice(0,5)])H[k].forEach(r=>{const n=ALIAS[r[0]]||r[0];viste[n]=Math.max(viste[n]===undefined?-1e9:viste[n],R[k.slice(0,5)].level)})});Object.keys(ora).forEach(n=>{viste[n]=Math.max(viste[n]===undefined?-1e9:viste[n],R[ora[n]].level)})}const alta=n=>viste[n]===undefined?1e9:viste[n];
  for(const n of nomi){ let s=0,w=0;const b0=oggi[n]===undefined?base:Math.min(base,oggi[n]); Y.filter(y=>conta(n,y)).forEach(y=>{const p=Math.pow(.5,(ult-y)/DIMEZZA);w+=p;s+=p*(V[n]&&V[n][y]!==undefined?V[n][y]:SCALA.has(c)?Math.min(bassa(y),alta(n)):b0);});
    if(!w){w=1;s=ora[n]?R[ora[n]].level-4:b0}
    /* decadute: il passato conta, ma non tanto da riportare subito in alto mezza ultima serie */
    if(SCALA.has(c)){const fondo=Math.min(...serie.map(k=>R[k].level)),x=s/w;if(ora[n])s=w*Math.min(x,R[ora[n]].level+12);else{const b1=Math.min(x,fondo+6);(out.fuori[c]=out.fuori[c]||{})[n]=[+Math.min(b1,fondo-5).toFixed(1),+b1.toFixed(1)];continue}}
    if(ora[n])(out.squadre[ora[n]]=out.squadre[ora[n]]||{})[n]=+(s/w).toFixed(1); else (out.fuori[c]=out.fuori[c]||{})[n]=oggi[n]===undefined?+(s/w).toFixed(1):[+oggi[n].toFixed(1),+(s/w).toFixed(1)]; } // [forza, blasone] quando la forza di oggi è nota
}
fs.writeFileSync(__dirname+"/blasone.json",JSON.stringify(out));
if(require.main===module)for(const k of Object.keys(out.squadre))console.log(k,Object.entries(out.squadre[k]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]+" "+Math.round(x[1])).join(", "));
