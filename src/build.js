const fs=require("fs"),build=require("./leagues.js");
const L=build();
// arrotonda per tenere la pagina leggera
for(const k of Object.keys(L)){L[k].mu=+L[k].mu.toFixed(4);L[k].k=+L[k].k.toFixed(3);L[k].teams.forEach(t=>{t.attAbs=+t.attAbs.toFixed(2);t.difAbs=+t.difAbs.toFixed(2);});}
let p=fs.readFileSync(__dirname+"/page.html","utf8");
p=p.replace("<!--LOGO-->",require("./logo.js"));
p=p.replace("/*ENGINE*/",fs.readFileSync(__dirname+"/engine.js","utf8").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*WORLD*/",()=>fs.readFileSync(__dirname+"/world.js","utf8").replace('typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./spareggi.js"):Spareggi',"Engine,Coppe,Spareggi").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*COPPE*/",()=>(fs.readFileSync(__dirname+"/coppe_dati.js","utf8")+fs.readFileSync(__dirname+"/spareggi.js","utf8")+fs.readFileSync(__dirname+"/nazionali.js","utf8")+fs.readFileSync(__dirname+"/continenti.js","utf8")+fs.readFileSync(__dirname+"/coppe.js","utf8")).replace(/typeof module!=="undefined"\?require\("[^"]+"\):/g,"").replace(/if\(typeof module[^\n]*\n?/g,""));
p=p.replace("/*CARRIERA*/",()=>fs.readFileSync(__dirname+"/carriera.js","utf8").replace('typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./campo.js"):Campo,typeof module!=="undefined"?require("./spareggi.js"):Spareggi,typeof module!=="undefined"?require("./finanze.js"):Finanze,typeof module!=="undefined"?require("./affari.js"):Affari,typeof module!=="undefined"?require("./manager.js"):Manager,typeof module!=="undefined"?require("./agenda.js"):Agenda,typeof module!=="undefined"?require("./direttore.js"):Direttore',"Engine,World,PartitaStat,Coppe,Campo,Spareggi,Finanze,Affari,Manager,Agenda,Direttore").replace(/if\(typeof module[^\n]*\n?/,""));
// stemmi: di norma file a parte nella cartella stemmi/; con STEMMI_DENTRO=file.html si scrive anche una copia unica che li contiene
const SD=require("path").join(__dirname,"..","stemmi"),SF=fs.existsSync(SD)?fs.readdirSync(SD).filter(f=>/\.webp$/.test(f)).sort():[];
p=p.replace("/*COLORI*/",()=>fs.readFileSync(__dirname+"/colori.js","utf8").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*STEMMI_JS*/",()=>fs.readFileSync(__dirname+"/stemmi.js","utf8").replace('typeof module!=="undefined"?require("./colori.js"):Colori',"Colori").replace(/if\(typeof module[^\n]*\n?/,""));
for(const [k,f] of [["SIGLE","sigle"],["PARTITA_STAT","partita_stat"],["SUONI","suoni"],["TELECRONACA","telecronaca"],["PARTITA_VISTA","partita_vista"],["AGENDA","agenda"],["ELO","elo"],["STADI","stadi"],["STADI_FAMOSI","stadi_famosi"],["STADI_TIPI","stadi_tipi"],["FINANZE","finanze"],["STADIO_VISTA","stadio_vista"],["PREPARTITA","prepartita"]])p=p.replace("/*"+k+"*/",()=>fs.readFileSync(__dirname+"/"+f+".js","utf8").replace(/typeof module!=="undefined"\?require\("[^"]+"\):/g,"").replace(/if\(typeof module[^\n]*\n?/,""));
p=p.replace("/*CAMPO*/",()=>["nomi","reali","bandiere","rosa","staff","effetti","mercato","campo","affari","direttore","manager","formazione"].map(f=>fs.readFileSync(__dirname+"/"+f+".js","utf8")).join("").replace(/typeof module!=="undefined"\?require\("[^"]+"\):/g,"").replace(/if\(typeof module[^\n]*\n?/g,""));
p=p.replace("/*IMPRONTA*/",require("crypto").createHash("md5").update(JSON.stringify(L)+["nomi","reali","rosa","mercato","campo"].map(f=>fs.readFileSync(__dirname+"/"+f+".js","utf8")).join("")).digest("hex").slice(0,8));
p=p.replace("/*DATA*/",()=>JSON.stringify(L));
p=p.replace("/*FUORI*/",()=>JSON.stringify(require("./blasone.json").fuori));
p=p.replace("/*QUANTE*/",()=>Object.keys(L).length+" leghe · "+Object.values(L).reduce((s,l)=>s+l.teams.length,0)+" squadre");
const FL={"Italia":"it","Inghilterra":"gb-eng","Brasile":"br","San Marino":"sm","Spagna":"es","Germania":"de","Francia":"fr","Portogallo":"pt","Olanda":"nl","Turchia":"tr","Belgio":"be","Polonia":"pl","Norvegia":"no","Arabia Saudita":"sa","Rep. Ceca":"cz","Grecia":"gr","Austria":"at","Scozia":"gb-sct","Danimarca":"dk","Croazia":"hr","Serbia":"rs","Argentina":"ar","Stati Uniti":"us","Svizzera":"ch","Svezia":"se","Estonia":"ee","Lituania":"lt","Lettonia":"lv","Bolivia":"bo","Cile":"cl","Uruguay":"uy","Paraguay":"py","Singapore":"sg","Giappone":"jp","Australia":"au","Cipro":"cy","Ucraina":"ua","Slovacchia":"sk","Bulgaria":"bg","Romania":"ro","Ungheria":"hu","Bosnia ed Erzegovina":"ba","Islanda":"is","Finlandia":"fi","Slovenia":"si","Kosovo":"xk","Macedonia del Nord":"mk","Irlanda":"ie","Albania":"al","Montenegro":"me","Lussemburgo":"lu","Moldavia":"md","Galles":"gb-wls","Malta":"mt","Irlanda del Nord":"gb-nir","Fær Øer":"fo","Andorra":"ad","Gibilterra":"gi"},FO={};
for(const [c,f] of Object.entries(FL)){let svg=fs.readFileSync(__dirname+"/flags/"+f+".svg","utf8").trim();
  svg=svg.replace(/^<svg /,'<svg class="flag" aria-hidden="true" ').replace(/ id="([^"]+)"/g,(m,i)=>' id="'+f+'-'+i+'"').replace(/url\(#([^)]+)\)/g,(m,i)=>'url(#'+f+'-'+i+')').replace(/href="#([^"]+)"/g,(m,i)=>'href="#'+f+'-'+i+'"');
  FO[c]=svg;}
p=p.replace("/*FLAGS*/",JSON.stringify(FO));
p=p.replace("/*MAPPA*/",()=>fs.readFileSync(__dirname+"/mappa.js","utf8"));
const conStemmi=v=>p.replace("/*STEMMI*/{}",()=>JSON.stringify(Object.fromEntries(SF.map(f=>[f.slice(0,-5),v(f)]))));
if(process.env.STEMMI_DENTRO)fs.writeFileSync(process.env.STEMMI_DENTRO,conStemmi(f=>"data:image/webp;base64,"+fs.readFileSync(SD+"/"+f,"base64")));
p=conStemmi(()=>0);
fs.writeFileSync(require("path").join(__dirname,"..","index.html"),p);
console.log("ok",p.length,"byte");
