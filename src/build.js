const fs=require("fs"),build=require("./leagues.js");
const L=build();
// arrotonda per tenere la pagina leggera
for(const k of Object.keys(L)){L[k].mu=+L[k].mu.toFixed(4);L[k].k=+L[k].k.toFixed(3);L[k].teams.forEach(t=>{t.attAbs=+t.attAbs.toFixed(2);t.difAbs=+t.difAbs.toFixed(2);});}
let p=fs.readFileSync(__dirname+"/page.html","utf8");
p=p.replace("/*ENGINE*/",fs.readFileSync(__dirname+"/engine.js","utf8").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*WORLD*/",()=>fs.readFileSync(__dirname+"/world.js","utf8").replace('typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe.js"):Coppe',"Engine,Coppe").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*COPPE*/",()=>(fs.readFileSync(__dirname+"/coppe_dati.js","utf8")+fs.readFileSync(__dirname+"/coppe.js","utf8")).replace('typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe_dati.js"):CoppeDati',"Engine,CoppeDati").replace(/if\(typeof module[^\n]*\n?/g,""));
p=p.replace("/*CARRIERA*/",()=>fs.readFileSync(__dirname+"/carriera.js","utf8").replace('typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat,typeof module!=="undefined"?require("./coppe.js"):Coppe',"Engine,World,PartitaStat,Coppe").replace(/if\(typeof module[^\n]*\n?/,""));
for(const [k,f] of [["PARTITA_STAT","partita_stat"],["PARTITA_VISTA","partita_vista"]])p=p.replace("/*"+k+"*/",()=>fs.readFileSync(__dirname+"/"+f+".js","utf8").replace('typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat',"PartitaStat").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*DATA*/",()=>JSON.stringify(L));
p=p.replace("/*FUORI*/",()=>JSON.stringify(require("./blasone.json").fuori));
const FL={"Italia":"it","Inghilterra":"gb-eng","Brasile":"br","San Marino":"sm","Spagna":"es","Germania":"de","Francia":"fr"},FO={};
for(const [c,f] of Object.entries(FL)){let svg=fs.readFileSync(__dirname+"/flags/"+f+".svg","utf8").trim();
  svg=svg.replace(/^<svg /,'<svg class="flag" aria-hidden="true" ').replace(/ id="([^"]+)"/g,(m,i)=>' id="'+f+'-'+i+'"').replace(/url\(#([^)]+)\)/g,(m,i)=>'url(#'+f+'-'+i+')').replace(/href="#([^"]+)"/g,(m,i)=>'href="#'+f+'-'+i+'"');
  FO[c]=svg;}
p=p.replace("/*FLAGS*/",JSON.stringify(FO));
fs.writeFileSync(require("path").join(__dirname,"..","index.html"),p);
console.log("ok",p.length,"byte");
