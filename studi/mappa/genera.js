/* Genera src/mappa.js: contorni stilizzati del mondo e dell'Europa per la scelta della nazione.
   Dati: Natural Earth (pubblico dominio) tramite il pacchetto npm world-atlas 2; serve solo qui, non nel gioco.
   Uso: node studi/mappa/genera.js <cartella con countries-110m.json, countries-50m.json> <cartella di topojson-client> */
const fs=require("fs"),D=process.argv[2],T=require(process.argv[3]);
/* il mondo intero è largo 640 (longitudine da -170 a 190, y = 0 a 72 gradi nord); lo zoom su Europa e Arabia è un disegno a parte, 257 x 215. La pagina li compone: larghi sul computer, stretti sul telefono */
const W=640,Z={x:0,y:0,w:257,h:215},K=640/360*180/Math.PI;
const merc=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360));
const mondo=([l,a])=>[(l+170)*640/360,(merc(72)-merc(Math.max(-60,Math.min(84,a))))*K];
/* Islanda e Fær Øer sono disegnate più a sud-est del vero, accanto a Scozia e Norvegia, per lasciare spazio agli altri (chiesto dall'utente) */
const SPOSTA={"Iceland":[13,-2.4],"Faeroe Is.":[9.2,-.3]};
/* dall'Islanda al Caucaso; dell'Arabia solo uno spicchio con la bandiera (chiesto dall'utente il 23 dicembre 2026) */
/* sotto i 36 gradi nord un grado di latitudine occupa meno: lo spazio serve all'Europa, dove le bandiere sono fitte */
const L0=-12.6,A0=65.4,SX=4.2,SY=SX/0.66,SUD=3.6,eur=([l,a])=>[Z.x+(l-L0)*SX,Z.y+(A0-Math.max(36,a))*SY+Math.max(0,36-a)*SUD];
const NOMI={Italy:"Italia",Spain:"Spagna",Germany:"Germania",France:"Francia",Portugal:"Portogallo",Netherlands:"Olanda",Turkey:"Turchia",Belgium:"Belgio",Poland:"Polonia",Norway:"Norvegia",Czechia:"Rep. Ceca",Greece:"Grecia",Austria:"Austria",Switzerland:"Svizzera",Denmark:"Danimarca",Sweden:"Svezia",Croatia:"Croazia",Serbia:"Serbia","San Marino":"San Marino",Estonia:"Estonia",Lithuania:"Lituania",Latvia:"Lettonia","Bolivia":"Bolivia","Chile":"Cile","Uruguay":"Uruguay","Paraguay":"Paraguay","Japan":"Giappone","Australia":"Australia","Cyprus":"Cipro","Ukraine":"Ucraina","Slovakia":"Slovacchia","Bulgaria":"Bulgaria","Romania":"Romania","Hungary":"Ungheria","Bosnia and Herz.":"Bosnia ed Erzegovina","Iceland":"Islanda","Finland":"Finlandia","Slovenia":"Slovenia","Kosovo":"Kosovo","Macedonia":"Macedonia del Nord","Ireland":"Irlanda","Albania":"Albania","Montenegro":"Montenegro","Luxembourg":"Lussemburgo","Moldova":"Moldavia","Malta":"Malta","Faeroe Is.":"Fær Øer",Andorra:"Andorra","Saudi Arabia":"Arabia Saudita",Argentina:"Argentina","United States of America":"Stati Uniti",Brazil:"Brasile"};
/* dove sta la bandiera: longitudine e latitudine, spostate dal centro quando i vicini sono stretti */
const B={"Italia":[14.88,41.27],"San Marino":[12.16,43.93],"Estonia":[25,59.7],"Lettonia":[27.6,57.2],"Lituania":[22.8,55.3],"Galles":[-4.4,51.8],"Malta":[14.4,35.6],"Irlanda del Nord":[-6.8,54.72],"Fær Øer":[2.4,61.6],"Montenegro":[18.74,42.69],"Lussemburgo":[6.8,48.9],"Moldavia":[28.61,47.2],"Kosovo":[21.4,42.72],"Macedonia del Nord":[22.26,41.35],"Irlanda":[-8.24,53.02],"Albania":[19.58,41.06],"Bosnia ed Erzegovina":[17.79,44.13],"Islanda":[-6,62.5],"Finlandia":[26,62.5],"Slovenia":[14.17,46.07],"Slovacchia":[19.47,48.73],"Bulgaria":[25.31,42.69],"Romania":[24.99,45.9],"Ungheria":[19.41,47.22],"Cipro":[33.2,34.9],"Ucraina":[31,49.4],"Giappone":[143.5,25.4],"Australia":[134,-25],"Singapore":[126,-8],"Bolivia":[-67,-14.5],"Cile":[-79.5,-32],"Uruguay":[-53,-34],"Paraguay":[-57.5,-24],"Andorra":[1.6,42.9],"Gibilterra":[-5.4,36.6],"Spagna":[-3.2,40],"Portogallo":[-8.2,39.6],"Francia":[2.2,46.7],"Germania":[10.2,51],"Olanda":[5.9,52.9],"Belgio":[3.6,50.9],"Inghilterra":[0,52.5],"Scozia":[-4.2,56.8],"Norvegia":[8.8,60.8],"Svezia":[15.3,60],"Danimarca":[9.6,56],"Polonia":[19.4,52.2],"Rep. Ceca":[15.4,49.84],"Austria":[14.19,47.48],"Svizzera":[8.1,46.7],"Croazia":[16.85,45.52],"Serbia":[20.85,44.32],"Grecia":[22.19,39.39],"Turchia":[33.5,39.1],
  "Arabia Saudita":[41.2,30.9],"Argentina":[-66,-38],"Stati Uniti":[-98,39],"Brasile":[-49,-8.5]};
function rdp(p,e){if(p.length<3)return p;const a=p[0],b=p[p.length-1],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy);let m=0,k=0;
  for(let i=1;i<p.length-1;i++){const d=n<1e-9?Math.hypot(p[i][0]-a[0],p[i][1]-a[1]):Math.abs(dy*(p[i][0]-a[0])-dx*(p[i][1]-a[1]))/n;if(d>m){m=d;k=i}}
  return m<=e?[a,b]:rdp(p.slice(0,k+1),e).slice(0,-1).concat(rdp(p.slice(k),e))}
/* ogni confine si semplifica una volta sola: i paesi vicini combaciano */
function carica(f,pr,e){const t=JSON.parse(fs.readFileSync(D+"/"+f)),{scale:s,translate:r}=t.transform;
  t.arcs=t.arcs.map(a=>{let x=0,y=0;return rdp(a.map(q=>{x+=q[0];y+=q[1];return pr([x*s[0]+r[0],y*s[1]+r[1]])}),e)});delete t.transform;
  return T.feature(t,t.objects.countries).features.map(q=>({n:q.properties.name,p:q.geometry.type==="Polygon"?[q.geometry.coordinates]:q.geometry.coordinates}))}
function taglia(p,f){const o=[];p.forEach((b,i)=>{const a=p[(i+p.length-1)%p.length],u=f(a),v=f(b);if(u>=0!==v>=0){const k=u/(u-v);o.push([a[0]+k*(b[0]-a[0]),a[1]+k*(b[1]-a[1])])}if(v>=0)o.push(b)});return o}
const area=p=>Math.abs(p.reduce((s,b,i)=>{const a=p[(i+p.length-1)%p.length];return s+a[0]*b[1]-b[0]*a[1]},0)/2);
const riq=(p,x0,y0,x1,y1)=>[q=>q[0]-x0,q=>x1-q[0],q=>q[1]-y0,q=>y1-q[1]].reduce(taglia,p);
/* contorni che passano il 180° meridiano: si prosegue oltre il bordo invece di attraversare la mappa */
const GIRO=640;
function svolgi(r,G=GIRO){let o=0;return r.map((z,i)=>{if(i){const d=z[0]-r[i-1][0];if(d>G/2)o-=G;else if(d<-G/2)o+=G}return [z[0]+o,z[1]]})}
function via(P,min,q){return P.map(g=>g.map(r=>q(r)).filter(r=>r.length>2&&area(r)>=min).map(r=>"M"+r.map(z=>z.map(c=>+c.toFixed(1)).join(" ")).join("L")+"z").join("")).join("")}
const out={Z:{w:Z.w,h:Z.h},terre:"",paesi:{},est:""};
for(const f of carica("countries-110m.json",mondo,1.3)){if(f.n==="Antarctica")continue;const c=NOMI[f.n],d=via(f.p,4,r=>riq(svolgi(r),-3,-120,W+3,310));
  if(["Argentina","Stati Uniti","Brasile","Giappone","Australia","Singapore","Bolivia","Cile","Uruguay","Paraguay"].includes(c))out.paesi[c]={d};else out.terre+=d}
const E=carica("countries-50m.json",eur,.7).map(f=>{const m=SPOSTA[f.n];return m?{n:f.n,p:f.p.map(g=>g.map(r=>r.map(z=>[z[0]+m[0]*SX,z[1]-m[1]*SY])))}:f}),q=r=>riq(svolgi(r,360*SX),Z.x-2,Z.y-2,Z.x+Z.w+2,Z.y+Z.h+2);
/* confini riconosciuti dall'ONU: la Crimea con l'Ucraina, Cipro intera (Natural Earth disegna la situazione di fatto) */
{const v=n=>E.find(f=>f.n===n),[x0,y0]=eur([32.2,46.3]),[x1,y1]=eur([36.75,44.2]),cr=g=>g[0].every(z=>z[0]>x0&&z[0]<x1&&z[1]>y0&&z[1]<y1),R=v("Russia"),C=v("N. Cyprus");
  v("Ukraine").p.push(...R.p.filter(cr));R.p=R.p.filter(g=>!cr(g));if(C){v("Cyprus").p.push(...C.p);C.p=[]}}
/* Inghilterra (con il Galles) e Scozia: il Regno Unito diviso dal Solway a Berwick */
const s1=eur([-3.1,55]),s2=eur([-2,55.8]),lato=z=>(s2[0]-s1[0])*(z[1]-s1[1])-(s2[1]-s1[1])*(z[0]-s1[0]);
for(const f of E){const c=NOMI[f.n];
  if(f.n==="United Kingdom"){const gb=f.p.filter(g=>!g[0].every(z=>z[0]<eur([-5.4,0])[0]&&z[1]>eur([0,55.4])[1])),ni=f.p.filter(g=>!gb.includes(g));
    out.paesi.Inghilterra={d:via(gb,.8,r=>taglia(q(r),lato))};out.paesi.Scozia={d:via(gb,.8,r=>taglia(q(r),z=>-lato(z)))};out.paesi["Irlanda del Nord"]={d:via(ni,.8,q)};continue}
  const d=via(f.p,["San Marino","Andorra","Lussemburgo","Fær Øer","Malta"].includes(c)?0:.8,q);if(!d)continue;if(c)out.paesi[c]={d};else out.est+=d}
for(const c in B){if(!out.paesi[c])out.paesi[c]={d:""};const e=!["Argentina","Stati Uniti","Brasile","Giappone","Australia","Singapore","Bolivia","Cile","Uruguay","Paraguay"].includes(c);out.paesi[c].e=e?1:0;if(["Bolivia","Brasile","Paraguay","Cile","Argentina","Uruguay"].includes(c))out.paesi[c].p=.68; /* bandiera più piccola: in Sudamerica sono fitte */out.paesi[c].b=(e?eur:mondo)(B[c]).map(x=>+x.toFixed(1))}
fs.writeFileSync(__dirname+"/../../src/mappa.js",'/* GENERATO da studi/mappa/genera.js, non modificare a mano. Contorni da Natural Earth (pubblico dominio).\n   Mappa.paesi[nome] = {d: contorno, e: 1 nello zoom su Europa e Arabia, b: centro della bandiera}; terre = resto del mondo, est = resto d\'Europa, Z = misure dello zoom */\nvar Mappa='+JSON.stringify(out)+';\n');
console.log(fs.statSync(__dirname+"/../../src/mappa.js").size,Object.keys(out.paesi).length,Object.keys(out.paesi).filter(c=>!out.paesi[c].d));
