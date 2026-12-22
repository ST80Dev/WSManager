// Controllo della pagina nel browser, computer e telefono: serie, fine stagione, qualificate alle coppe, scelta della squadra, salvataggio vecchio.
// Uso: node pagina.js cartella_immagini Portogallo Olanda [--salvataggio file.json]     (serve playwright; index.html già costruito)
// Il server aggiunge doctype, charset e viewport, che page.html non ha (li mette chi pubblica la pagina come Artifact).
const {chromium,devices}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path"),R=path.join(__dirname,"../..");
const a=process.argv.slice(2),k=a.indexOf("--salvataggio"),SALV=k<0?null:a.splice(k,2)[1],O=a.shift()+"/",PAESI=a;fs.mkdirSync(O,{recursive:true});let ko=0;
(async()=>{const s=http.createServer((q,r)=>{const f=path.join(R,decodeURIComponent(q.url.split("?")[0]).replace(/\/$/,"/index.html"));fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{"content-type":f.endsWith(".webp")?"image/webp":"text/html; charset=utf-8"});
  r.end(!e&&f.endsWith("index.html")?'<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1">'+b:b)})}).listen(0);
const U="http://localhost:"+s.address().port+"/",b=await chromium.launch(),testo=x=>x.replace(/\n/g," ").slice(0,600);
await Promise.all([["pc",{viewport:{width:1280,height:900}}],["tel",devices["iPhone 13"]]].map(async([nome,o])=>{const c=await b.newContext({...o,defaultBrowserType:undefined}),p=await c.newPage(),err=[];
  p.on("pageerror",e=>err.push(e.message));p.on("console",m=>m.type()==="error"&&!/favicon/.test(m.location().url)&&err.push(m.text()));p.on("response",r=>r.status()>=400&&!/favicon/.test(r.url())&&err.push(r.status()+" "+r.url()));
  const pausa=t=>p.waitForTimeout(t),foto=n=>p.screenshot({path:O+nome+"_"+n+".png"}),largo=async q=>{const x=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);if(x>0)err.push("scorre di lato "+x+" px in "+q)};
  await p.goto(U);await pausa(600);await p.click("#hCamp");
  for(const n of PAESI){await p.click(`#nations button[data-c="${n}"]`);const l=(await p.$$("#leagues button")).length;for(let i=0;i<l;i++){await (await p.$$("#leagues button"))[i].click();await pausa(250);await largo(n+i);await foto(n+i)}}
  await p.click("#ball");await pausa(1500);
  for(const n of PAESI){await p.click(`#nations button[data-c="${n}"]`);const l=(await p.$$("#leagues button")).length;for(let i=0;i<l;i++){await (await p.$$("#leagues button"))[i].click();await pausa(200);await largo("fine "+n+i);if(nome==="pc")console.log(n,i+1,testo(await p.innerText("#esito")))}}
  for(const x of await p.$$("button"))if((await x.innerText().catch(()=>"")).trim()==="Europa"){await x.click();break}await pausa(300);await p.click("#eQua summary");await (await p.$("#eQua")).screenshot({path:O+nome+"_qualificate.png"});await largo("Europa");
  await p.reload();await pausa(600);
  for(const n of PAESI){await p.click("#hNuova");await pausa(200);await p.click(`[data-naz="${n}"]`);await (await p.$$("[data-lg]")).pop().click();await (await p.$$("[data-sq]"))[3].click();await pausa(700);await largo("scelta "+n);await foto("scelta_"+n);await p.click("#cVia");await pausa(400);await largo("carriera "+n);await foto("carriera_"+n);await p.reload();await pausa(600)}
  if(err.length)ko++;console.log(err.length?"KO ":"ok ",nome,err.join(" | "))}));
if(SALV){const p=await (await b.newContext()).newPage();await p.goto(U);await p.waitForTimeout(500);await p.setInputFiles("#fimp",SALV);await p.waitForTimeout(1200);const t=await p.textContent("#salMsg");if(t!=="Partita ripresa.")ko++;console.log("salvataggio vecchio:",t)}
await b.close();s.close();process.exit(ko?1:0)})();
