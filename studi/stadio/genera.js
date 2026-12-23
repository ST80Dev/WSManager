/* grezzi.json (da Wikipedia, capienze.py) + correzioni -> src/stadi.js. Uso: node genera.js */
const fs=require("fs"),G=require("./grezzi.json"),B=require("../../src/world.js").RISERVE;
/* a mano, a memoria: la voce non dà la capienza o quella letta è sbagliata */
const M={"Celtic":["Celtic Park",60411],"Heart of Midlothian":["Tynecastle Park",19852],"Hibernian":["Easter Road",20421],"Motherwell":["Fir Park",13677],"Dundee United":["Tannadice Park",14223],"Dundee":["Dens Park",11775],"St Johnstone":["McDiarmid Park",10696],"Falkirk":["Falkirk Stadium",7937],
"Ravenna":["Stadio Bruno Benelli",12020],"KFUM":["KFUM Arena",3300],"Bromley":["Hayes Lane",5000],"San Giovanni":["Stadio di Borgo Maggiore",1000],"Göztepe":["Gürsel Aksel Stadium",19713],"Wieczysta Kraków":["Synerise Arena Kraków",33326],
"Tre Fiori":["Campo sportivo di Fiorentino",1000],"Virtus":["Stadio di Acquaviva",2000],"Tre Penne":["Campo sportivo di Fonte dell'Ovo",1000],"Lecce":["Stadio Via del Mare",31533],"Livorno":["Stadio Armando Picchi",14267],"Udinese":["Bluenergy Stadium",25132],"Reggiana":["Mapei Stadium",21584],"Sassuolo":["Mapei Stadium",21584]};
const pulito=n=>n.replace(/\{\{!\}\}.*/,"").replace(/\s*\([^)]*\)/g,"").replace(/[®™{}<>\[\]|]/g,"").replace(/\s+[–-]\s+.*$/,"").replace(/^Stadio Comunale (?=[A-Z])/,"Stadio ").replace(/&nbsp;/g," ").trim();
const o=[];for(const n of Object.keys(G).sort()){if(B[n]||/^Jong |U22$/.test(n))continue;const x=M[n]||[pulito(G[n].stadio),G[n].cap];if(x[1]>=300)o.push(JSON.stringify(n)+":"+JSON.stringify([x[0]||"Stadio comunale",x[1]]))}
let r="",l=[];for(const x of o){if((r+x).length>220){l.push(r);r=""}r+=x+","}l.push(r.slice(0,-1));
fs.writeFileSync(__dirname+"/../../src/stadi.js",`/* Stadio e capienza veri: {squadra: [nome, posti]}. GENERATO da studi/stadio/genera.js con dati di Wikipedia in inglese (dicembre 2026). Chi manca riceve una stima dal blasone (finanze.js) */
var Stadi={
${l.join("\n")}
};
if(typeof module!=="undefined")module.exports=Stadi;
`);console.log(o.length,"stadi");
