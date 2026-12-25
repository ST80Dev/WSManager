/* Stadi famosi disegnati uno per uno. Vale solo il progetto di partenza: posti, anelli, tetti, palchi e tutto ciò che il manager aggiunge lo disegna stadio_vista.js sopra il progetto, nello stesso stile.
   club = chi ci gioca (nomi di stadi.js); c = i due colori dello stadio; tet: 1 = tetto su tutte le tribune già all'inizio, cop = lati coperti all'inizio se il tetto non è completo (t, d, o, e, a); g() = progetto:
   muro (vedi facciata e MURI in stadio_vista.js), case, verde, suolo, piazza = dintorni; con = la conca:
     p = curva interna: {f:"ret", hx, hy, r} rettangolo smussato (mezzi lati dritti e raggio) o {f:"ovale", a, b, n}; con pista: hx 42.2, hy 0, r 50; pista = colore delle corsie
     an = anelli dal basso {d: distanza dal campo, D: profondità, z0, z1: altezze, col o fc(p, t) = colore, se(p) = dove c'è, folla, righe}; alt(p) = quanto è alto e profondo in quel punto rispetto al resto
     te = tetto {di: distanza del bordo interno dal campo, ze, zi: altezza sopra l'ultima fila del bordo esterno e interno, c, op: opacità, n: una costola ogni n punti, giri, fetta: parte trasparente, onda(p), se(p), ce, ci: colori dei bordi}
     scr = scritta sui sedili {t, an: anello, m: larghezza massima, c}; muro, sporge: quanto si allarga in alto, insz: altezza dell'insegna, insf: sfondo dell'insegna, ins: 0 = senza
     ex(X) = pezzi speciali [disegnati dietro le tribune, davanti]: con P, asta, line, rampa, pil. Le loro coordinate sono quelle del progetto: se il manager alza o allarga un lato si spostano da sole
   p (punto della curva) ha x, y, nx, ny (verso l'esterno; ny < 0 = tribuna in fondo, ny > 0 = distinti davanti, nx < 0 = curva a sinistra), a = angolo */
var StadiFamosi=(function(){
"use strict";
const W="#FFFFFF";let P,line,asta,rampa;
const an3=(c)=>[{d:0,D:20,z0:1.4,z1:10.5,col:c},{d:17,D:15,z0:14,z1:24,col:c},{d:29,D:16,z0:28,z1:40,col:c}],an2=(c)=>[{d:0,D:23,z0:1.4,z1:12,col:c},{d:20,D:18,z0:16,z1:29,col:c}],an1=(c)=>[{d:0,D:30,z0:1.6,z1:17,col:c}];
const RET={f:"ret",hx:46.5,hy:28,r:14},OVA={f:"ovale",a:73,b:50,n:2.7},PIS={f:"ret",hx:42.2,hy:0,r:51};
const O=p=>p.nx<-.9,E=p=>p.nx>.9;
const pil=(x,y,h,c,w=2.4)=>asta([x,y,0],[x,y,h],c,w)+asta([x+.5,y,0],[x+.5,y,h],"#0003",w*.4);
const L=[
/* San Siro */
{club:["Milan", "Inter"], c:["#C8102E","#101418"], tet:1, g:()=>({suolo:"#A9AE93",con:{p:{f:"ret",hx:47,hy:28.5,r:13},muro:"fasce",ins:0,an:[{d:0,D:20,z0:1.4,z1:10.5,fc:p=>p.ny<-.7?"#C8102E":p.ny>.7?"#E07B1F":p.nx>0?"#1F8A4C":"#2262B5"},{d:17,D:15,z0:14,z1:24,fc:p=>p.ny<-.7?"#C8102E":p.ny>.7?"#E07B1F":p.nx>0?"#1F8A4C":"#2262B5"},{d:29,D:16,z0:28,z1:40,fc:()=>"#a9b0b3"}],
 te:{di:9,ze:7,zi:9,c:"#dfe5e2",op:.62,n:3,nc:"#b9c1c1",ce:"#C8102E",we:3.2,ci:"#C8102E",wi:1.6},
 ex:({V,out,top})=>{const to=v=>rampa(v[0],v[1],v[2],7,"#d8d1c0","#8b8474","#c9c2b1"),T=[[-93,-74,58],[93,-74,58],[-40,-89,46],[0,-89,46],[40,-89,46]].map(to).join(""),D=[[-40,89,46],[0,89,46],[40,89,46]].map(to).join(""),D2=[[-93,74,58],[93,74,58]].map(to).join("");
  const tr=(a,b)=>line([P(...a,57),P(...b,57)],"#B3202A",3.6)+line([P(...a,54.6),P(...b,54.6)],"#7d1519",1.2);return[T,tr([-93,-74],[93,-74])+tr([-93,-74],[-93,74])+tr([93,-74],[93,74])+D+D2+tr([-93,74],[93,74])]}}})},
/* Stadio Olimpico */
{club:["Roma", "Lazio"], c:["#8E1F2F","#F0BC42"], tet:1, g:()=>({verde:"",suolo:"#A3AE8B",con:{p:PIS,pista:"#B5523A",muro:"pietra",an:[{d:0,D:17,z0:1.4,z1:9,fc:p=>Math.abs(p.nx)>.6?"#2f6db5":"#4a8bd0"},{d:16,D:17,z0:11,z1:22,fc:p=>Math.abs(p.nx)>.6?"#2f6db5":"#4a8bd0"}],te:{di:9,ze:9,zi:5,c:"#fbfcfa",op:.86,n:3,giri:1,nc:"#c6cfd2",ce:"#eef1ef",we:3.4,ci:"#fff",wi:2}}})},
/* Allianz Arena */
{club:["Bayern München"], c:["#DC052D",W], tet:1, g:()=>({suolo:"#9FB08A",con:{p:{f:"ovale",a:70,b:49,n:3.1},muro:"cuscini",sporge:7,ins:0,an:an3("#C9152F").map((x,i)=>({...x,fc:(p,t)=>i===0||t<.93?"#CC1530":"#fff"})),scr:{t:"FC BAYERN MÜNCHEN",m:104,an:1},te:{di:10,ze:4,zi:5,op:.9,av:.2,n:2,giri:3,nc:"#d3dade",c:(p,i)=>i%4<2?"#fbfdfd":"#e8eef1",ce:"#fff",we:2.6}}})},
/* Signal Iduna Park */
{club:["Borussia Dortmund"], c:["#FDE100","#15181A"], tet:1, g:()=>({suolo:"#A3AE8B",con:{p:{f:"ret",hx:49.5,hy:31,r:11},muro:"vetro",an:[{d:0,D:40,z0:1.4,z1:36,se:O,righe:16,folla:.95,fc:(p,t)=>"#FDE100"},...an2("#FDE100").map(x=>({...x,z1:x.d?33:12,se:p=>!O(p)}))],fianco:"#c9b400",te:{di:14,ze:4,zi:5,c:"#3b4348",op:.62,n:4,nc:"#6d777c",ce:"#15181A",ci:"#FDE100"},
 ex:()=>{const Y=(x,y)=>pil(x,y,62,"#F5D800",2.8)+[[-1,.0],[1,0]].map(s=>asta([x,y,62],[x*.72+s[0]*16*(Math.abs(x)<60),y*.72,43],"#F5D800",.9)).join("")+asta([x,y,62],[x*1.09,y*1.1,0],"#d9bf00",1.1);return[Y(-92,-66)+Y(-41,-74)+Y(41,-74)+Y(92,-66),Y(-92,68)+Y(-41,76)+Y(41,76)+Y(92,68)]}}})},
/* Santiago Bernabéu */
{club:["Real Madrid"], c:[W,"#1C3F94"], tet:1, g:()=>({suolo:"#A9AE9B",con:{p:{f:"ret",hx:44,hy:25.5,r:16},muro:"lamelle",sporge:6,insz:.3,insf:"#1b252c",an:an3("#2456b0").map((x,i)=>({...x,fc:(p,t)=>t>.82?"#f4f6f8":"#2a5fbd"})),scr:{t:"REAL MADRID",an:0,m:80},te:{di:4,ze:3,zi:6,c:(p,i)=>i%2?"#cfd7dd":"#dfe5e9",op:.88,n:2,giri:4,nc:"#b1bcc4",ce:"#eef2f4",we:3,ci:"#5b6b77",sotto:3,sc:"#1d2b3a"}}})},
/* Camp Nou */
{club:["Barcelona"], c:["#A50044","#004D98"], cop:"d", g:()=>({verde:"",suolo:"#AFAE90",con:{p:{f:"ovale",a:71,b:50,n:2.8},muro:"cemento",alt:p=>1+.1*Math.max(0,-p.ny)-.12*Math.max(0,p.ny)*0,an:an3("#004D98").map((x,i)=>({...x,fc:(p,t)=>i===2&&p.ny>.55&&0?"":i===1?"#A50044":t>.9?"#EDBB00":"#0a55a3"})),scr:{t:"MÉS QUE UN CLUB",an:1,c:"#F3C400",m:98},te:{se:p=>p.ny>.8,di:20,ze:4,zi:7,c:"#e9ece8",op:.9,av:.35,n:3,ce:"#A50044"}}})},
/* Old Trafford */
{club:["Manchester United"], c:["#DA291C",W], tet:1, g:()=>({muro:"mattoni",case:"inglesi",suolo:"#8FA57A",con:{p:{f:"ret",hx:49,hy:30.5,r:10.5},insf:"#A81712",alt:p=>1-.24*Math.max(0,p.ny),an:an3("#DA291C"),scr:{t:"MANCHESTER UNITED",an:1,m:96},te:{di:9,ze:3,zi:6,c:"#e7ebec",op:.85,n:3,fetta:.3,nc:"#aeb8bc",ce:"#DA291C",we:2.6,ci:"#fff"},
 ex:({V,q,out,top})=>{let a="",b="";for(let i=0;i<80;i+=4){const p=V[i],s=line([q(p,out(p)+2,top(p)+3),q(p,out(p)*.72,top(p)+13),q(p,9,top(p)+6)],"#f4f6f6",1,p.f>.3?'opacity=".55"':"");p.f>0?b+=s:a+=s}return["",a+b]}}})},
/* Anfield */
{club:["Liverpool"], c:["#C8102E",W], tet:1, g:()=>({muro:"mattoni",case:"inglesi",suolo:"#8FA57A",con:{p:{f:"ret",hx:50.5,hy:32,r:8.5},insf:"#9c0c22",an:[{d:0,D:20,z0:1.4,z1:10.5,se:p=>Math.abs(p.nx)<.985&&!O(p)},{d:0,D:34,z0:1.4,z1:20,se:O,folla:.9,righe:13},{d:17,D:14,z0:13,z1:23,se:p=>!O(p)},{d:28,D:18,z0:27,z1:42,se:p=>p.ny<-.93}].map((x,i)=>({...x,se:i===0?(p=>!O(p)):x.se})),scr:{t:"LIVERPOOL FC",m:74},fianco:"#7d1a2a",te:{di:9,ze:4,zi:6,c:"#dfe4e6",op:.8,n:4,nc:"#9ea9ae",ce:"#C8102E",we:2.8,ci:"#C8102E"},
 ex:()=>["",[-46,46].map(x=>asta([x,-82,40],[x,-82,59],"#C8102E",2.2)).join("")+line([P(-46,-82,58),P(46,-82,58)],"#C8102E",3)+line([P(-46,-82,54),P(46,-82,54)],"#C8102E",1.1)+[-46,-30.7,-15.3,0,15.3,30.7].map(x=>line([P(x,-82,54),P(x+7.6,-82,58),P(x+15.3,-82,54)],"#C8102E",.8)).join("")]}})},
/* Parc des Princes */
{club:["Paris Saint-Germain"], c:["#0A2A5E","#DA291C"], tet:1, g:()=>({suolo:"#A9AE9B",con:{p:{f:"ovale",a:70,b:49,n:3},muro:"lame",sporge:5,insz:.6,insf:"#0A2A5E",an:an2("#0A2A5E").map(x=>({...x,fc:p=>Math.abs(p.x)<7&&p.ny?"#DA291C":Math.abs(p.x)<10?"#fff":"#123a7d"})),te:{di:9,ze:1,zi:5,c:"#d9d6ca",op:.93,n:2,nc:"#aba899",ce:"#efece0",we:2.4,ci:"#fff",fetta:.3}}})},
/* Vélodrome */
{club:["Marseille"], c:["#2FAEE0",W], tet:1, g:()=>({suolo:"#B5B494",con:{p:{f:"ovale",a:72,b:49,n:2.7},muro:"squame",sporge:3,insf:"#1d8fc0",an:an2("#e9eef0").map((x,i)=>({...x,fc:(p,t)=>(i?t>.5:t<.4)?"#7cc9ea":"#f2f5f6"})),scr:{t:"DROIT AU BUT",c:"#1583b5",m:78},te:{di:8,ze:4,zi:8,c:(p,i)=>i%2?"#ffffff":"#eef4f7",op:.94,av:.24,n:2,nc:"#cfdbe1",ce:"#fff",we:2.6,onda:p=>13*Math.pow(Math.abs(p.ny),3)-3+1.6*Math.sin(p.a*10)}}})},
/* Allianz Stadium */
{club:["Juventus"], c:["#15181A",W], tet:1, g:()=>({suolo:"#A3AE8B",con:{p:{f:"ret",hx:46,hy:27.5,r:13},muro:"bianconero",an:an2("#dddddd").map(x=>({...x,fc:p=>Math.floor((p.a+7)*4.5)%2?"#23282c":"#f2f4f4"})),scr:{t:"JUVENTUS",c:"#F0BC42",m:74},te:{di:9,ze:4,zi:6,c:"#f7f9f9",op:.84,n:4,nc:"#c2cacd",ce:"#15181A",fetta:.3},
 ex:()=>{const A=s=>{const x=s*101;return asta([x,-22,0],[x*.93,-4,72],"#f4f6f6",3)+asta([x,22,0],[x*.93,4,72],"#f4f6f6",3)+line([P(x*.93,-4,72),P(x*.93,4,72)],"#C8102E",2.4)+[-46,-23,0,23,46].map(y=>asta([x*.93,0,71],[s*64,y,36],"#e9edee",.6)).join("")+[-50,50].map(y=>asta([x*.93,0,71],[s*28,y,36],"#e9edee",.6)).join("")};return["",A(-1)+A(1)]}}})},
/* Emirates Stadium */
{club:["Arsenal"], c:["#EF0107",W], tet:1, g:()=>({suolo:"#9FA892",case:"inglesi",con:{p:{f:"ovale",a:72,b:50,n:2.4},muro:"vetro",sporge:3,insz:.86,insf:"#C4000A",an:[{d:0,D:21,z0:1.4,z1:11,col:"#DB0007"},{d:19,D:6,z0:14,z1:17,col:"#b9a26a",righe:2},{d:23,D:18,z0:20,z1:32,col:"#DB0007"}],scr:{t:"ARSENAL",m:62},te:{di:10,ze:3,zi:1,oi:.4,c:"#eef1f1",op:.84,n:4,giri:2,nc:"#b9c3c7",ce:"#fff",we:2.4,ci:"#d5dcde",onda:p=>7*Math.pow(Math.abs(p.ny),2)},}})},
/* Estádio da Luz */
{club:["Benfica"], c:["#E30613",W], tet:1, g:()=>({suolo:"#AFAE90",con:{p:{f:"ret",hx:42,hy:24,r:18},muro:"cemento",insf:"#B2000C",alt:p=>1-.16*p.nx*p.nx,an:an3("#E30613").map((x,i)=>({...x,d:x.d,fc:(p,t)=>i===2&&t>.9?"#fff":"#D90D1A"})),scr:{t:"BENFICA",m:78},te:{di:9,ze:5,zi:4,c:"#eef3f3",op:.6,n:3,nc:"#c3ccd0",ce:"#fff",onda:p=>8*Math.abs(p.ny)},
 ex:()=>{const arc=(x0,y0,x1,y1)=>{const p=[],r=[];for(let i=0;i<=16;i++){const t=i/16;p.push(P(x0+(x1-x0)*t,y0+(y1-y0)*t,44+26*Math.sin(Math.PI*t)));if(i%2&&1)r.push(line([p[i],P((x0+(x1-x0)*t)*.99,(y0+(y1-y0)*t)*.99,44)],"#E30613",.5))}return line(p,"#B2000C",3.4)+line(p,"#E30613",2.2)+r.join("")};return["",arc(-70,-76,70,-76)+arc(-92,-50,-92,50)+arc(92,-50,92,50)+arc(-70,78,70,78)]}}})},
/* Etihad Stadium */
{club:["Manchester City"], c:["#6CABDD",W], tet:1, g:()=>({suolo:"#9FA892",con:{alt:p=>1-.2*p.nx*p.nx,p:{f:"ovale",a:71,b:50,n:2.6},muro:"vetro",an:an3("#6CABDD"),scr:{t:"MANCHESTER CITY",m:94,an:1},te:{di:9,ze:3,zi:5,c:"#e6ebee",op:.84,n:4,nc:"#b4bfc5",ce:"#6CABDD",fetta:.25},
 ex:({V,out})=>{let a="",b="";for(let i=3;i<80;i+=7){const p=V[i],d=out(p)+6,x=p.x+p.nx*d,y=p.y+p.ny*d,s=asta([x,y,0],[x*1.03,y*1.03,66],"#f4f7f8",1.7)+[-3,0,3].map(k=>{const r=V[(i+k+80)%80];return asta([x*1.03,y*1.03,65],[r.x+r.nx*18,r.y+r.ny*18,47],"#f4f7f8",.4)}).join("");p.f>0?b+=s:a+=s}return[a,b]}}})},
/* Metropolitano */
{club:["Atlético Madrid"], c:["#CB3524",W], tet:1, g:()=>({suolo:"#B5AF90",con:{p:{f:"ovale",a:72,b:50,n:2.5},muro:"cemento",insf:"#272E61",alt:p=>1+.12*Math.max(0,p.ny*0-p.ny),an:an3("#CB3524").map((x,i)=>({...x,fc:p=>i===1?"#272E61":Math.floor((p.a+7)*6.4)%2&&i===2?"#f4f4f4":"#CB3524"})),scr:{t:"ATLÉTICO DE MADRID",m:80},te:{di:6,fuori:10,ze:5,zi:3,c:(p,i)=>i%2?"#ffffff":"#edf1f2",op:.93,av:.2,n:1,nw:.4,nc:"#cdd6da",ce:"#fff",we:4,ci:"#CB3524",wi:1.4,onda:p=>3*Math.cos(2*p.a)*-1}}})},
/* Olympiastadion */
{club:["Hertha BSC"], c:["#005CA9",W], tet:1, g:()=>({suolo:"#93A67F",verde:"",con:{p:{f:"ret",hx:42.2,hy:0,r:50},pista:"#2F6FB3",muro:"pietra",an:[{d:0,D:19,z0:1.4,z1:10},{d:18,D:17,z0:12,z1:22}].map((x,i)=>({...x,col:"#8b9196",fc:()=>"#9aa1a4",se:p=>!(p.nx<-.97)})),te:{se:p=>!(p.nx<-.955),di:6,ze:4,zi:7,c:"#f3f6f6",op:.84,n:2,giri:2,nc:"#c1cbd0",ce:"#dfe5e6",we:2.6},
 ex:()=>{const t=y=>(asta([-104,y,0],[-104,y,46],"#d9d1bc",6)+asta([-101.8,y,0],[-101.8,y,46],"#a59c85",2));return[t(-13)+t(13),""]}}})}];
const DI={};L.forEach(x=>x.club.forEach(n=>{DI[n]=x}));
return {di:n=>Object.prototype.hasOwnProperty.call(DI,n)?DI[n]:null,L,attrezzi:h=>{P=h.P;line=h.line;asta=h.asta;rampa=h.rampa}};
})();
if(typeof module!=="undefined")module.exports=StadiFamosi;
