/* Prima bozza di un campionato: porta ogni profilo al valore voluto e poi sposta la rosa intera (stelle per il 60%) fino alla forza della squadra, inclinando i profili verso difesa o attacco. Poi si passa a lega.js.
   Entrata: USCITA/righe.txt, "## nome_file" e righe a 10 campi più il valore voluto; USCITA/norma.json = ultima riga di SQ=- node tara.js. Uso: USCITA=cartella node studi/rose_reali/porta.js ENG_1 */
const fs=require("fs"),D=__dirname+"/",S=(process.env.USCITA||require("os").tmpdir())+"/",R=require(D+"scala.js")(true),L=require("../../src/leagues.js")()[process.argv[2]];
const NORMA=JSON.parse(fs.readFileSync(S+"norma.json")),EL={};fs.readFileSync(D+"moduli.txt","utf8").trim().split("\n").forEach(l=>{const e=l.split("|");EL[e[0].toLowerCase().replace(/ /g,"_").replace("/","-")]=e});
// in Arabia e negli USA restano ferme tutte le stelle (S): lo scarto va sui locali (L), al massimo 4 punti in meno
const FERMI=/(Haaland|Lamine Yamal|Mbappé|Raphinha|Michael Olise|Harry Kane|Niclas Füllkrug|Luis Díaz|Ousmane Dembélé|Vitinha|Kvaratskhelia|Marquinhos|Willian Pacho|Matvey Safonov|Désiré Doué|João Neves|Victor Osimhen|Rafael Leão|Mohamed Salah|Romelu Lukaku|Leroy Sané|Ángel Di María|Leandro Paredes|Thiago Almada)$/;
const passo=sq=>{const v=R.LIV((sq.attAbs+sq.difAbs)/2);return R.AMPV(v)/R.PEN(v)},seconda=q=>R._m(q,null,R._m(q).t.filter(y=>y.g.r!=="P").map(y=>y.g.id));
// nessuna caratteristica si allontana troppo dal profilo scritto a mano: 3 punti, 2 per Velocità e Fisico; oltre, si rinuncia al valore voluto
const metti=(o,v)=>{const {st,a0,r}=o,p0=o.b0||a0,ok=(j,x)=>Math.abs(x-p0[j])<=(j>4?2:3),a=o.a=a0.slice(),val=()=>R._v({r,l:"C",a,m:50}),J=(r==="P"?[2,1,6,0]:r==="A"?[4,3,2,5,6]:[1,2,3,6,5,4]).filter(j=>r==="P"||R.TIPO[r][j]!=="e"),lib=J.filter(j=>!st[j]);
 for(let n=0;n<70&&Math.abs(v-val())>.5;n++){const su=v>val(),K=n<18?lib.filter(j=>su?a0[j]>=13:1):n<45?lib:J,j=K[n%K.length],x=a[j],w=Math.abs(v-val());a[j]=Math.max(1,Math.min(st[j]||p0[j]>=18?20:18,x+Math.sign(v-val())));if(!ok(j,a[j])||Math.abs(v-val())>=w)a[j]=x}};
for(const b of fs.readFileSync(S+"righe.txt","utf8").split("## ").slice(1)){const l=b.trim().split("\n"),f=l.shift(),e=EL[f],sq=(x=>{const [A,F]=(e[3]||"0 0").split(" ").map(Number);return A||F?{...x,attAbs:x.attAbs+A,difAbs:x.difAbs+F,qualAbs:x.qualAbs+(A+F)/2}:x})(L.teams.find(t=>t.n===e[0])),p=passo(sq),lv=R.LIV((sq.attAbs+sq.difAbs)/2);
 const g=l.map((x,i)=>{const t=x.split("|"),v=+t.pop(),o={id:"r"+i,t,vv:v,v0:v,r:t[3],m:50,eta:25,st:t[6].split(" ").map(z=>z.endsWith("*")),a0:t[6].split(" ").map(z=>parseInt(z))};if(t[4])o.r2=t[4];if(t[5])o.l=t[5];metti(o,v);return o}),q={n:e[0],modulo:e[2],g};
 const E=()=>{const m=R._m(q),a=R._e(m,sq),c=R._e(seconda(q),sq);return a.map((z,i)=>z+.176*((c[i]-z)-(i<2?NORMA[i]*p:NORMA[i])))};
 const i0=E();let z=i0,ru=0,til=0,car=0;const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
 const TIL={C:[0,1,-.35,-.3,-.6,0,.5],D:[0,.7,-.4,-.4,-.5,0,.3],A:[0,.6,0,-.2,-.5,0,.2],P:[0,0,0,0,0,0,0]};
 for(let k=0;k<25;k++){if(Math.abs(z[0])<.6&&Math.abs(z[1])<.6&&Math.abs(z[2])<1)break;
  const s1=R.PEN(lv)*(z[0]+z[1])/2,df=(z[1]-z[0])/2;ru=cl(ru+df*.2,-2.5,2.5);til=cl(til+df*.15,-2,2);car=cl(car+z[2]*.12,-2.5,2.5);
  g.forEach(o=>{if(FERMI.test(o.t[0])||/^(KSA|USA)_1$/.test(process.argv[2])&&o.t[9]==="S")return;o.sh=(o.sh||0)+s1;if(o.t[9]==="L")o.sh=cl(o.sh,-4,2);const S_=o.t[9]==="S",h=S_?.6:1;o.vv=o.v0+h*(o.sh+ru*{P:.6,D:.9,C:0,A:-1}[o.r]);
   if(!o.b0)o.b0=o.a0.slice();o.a0=o.b0.map((x,j)=>j===7?cl(x+Math.round(car*h),4,20):j&&!(o.r==="P")?cl(Math.round(x+til*h*TIL[o.r][j]),1,20):x);metti(o,o.vv)});z=E()}
 console.log(f,"scarto",i0.map(x=>x.toFixed(0)).join(" "),"->",z.map(x=>x.toFixed(1)).join(" "),"rep",ru.toFixed(1),"incl",til.toFixed(1),"car",car.toFixed(1),["P","D","C","A"].map(r=>{const h=g.filter(o=>o.r===r&&!o.t[9]);return r+(h.reduce((a,o)=>a+o.vv-o.v0,0)/(h.length||1)).toFixed(1)}).join(" "));
 fs.writeFileSync(D+f+".txt",g.map(o=>{o.t[6]=o.a.map((x,j)=>x+(o.st[j]?"*":"")).join(" ");return o.t.join("|")}).join("\n")+"\n")}
