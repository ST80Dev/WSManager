/* Stadi famosi disegnati uno per uno. Vale solo il progetto di partenza: posti, anelli, tetti, palchi e tutto ciò che il manager aggiunge lo disegna stadio_vista.js sopra il progetto, nello stesso stile.
   club = chi ci gioca (nomi di stadi.js); c = i due colori dello stadio; tet: 1 = tetto su tutte le tribune già all'inizio, cop = lati coperti all'inizio se il tetto non è completo (t, d, o, e, a); g() = progetto:
   muro (vedi facciata e MURI in stadio_vista.js), case, verde, suolo, piazza = dintorni; con = la conca:
     p = curva interna: {f:"ret", hx, hy, r} rettangolo smussato (mezzi lati dritti e raggio) o {f:"ovale", a, b, n}; con pista: hx 42.2, hy 0, r 50; pista = colore delle corsie
     an = anelli dal basso {d: distanza dal campo, D: profondità, z0, z1: altezze, col o fc(p, t) = colore, se(p) = dove c'è, folla, righe}; alt(p) = quanto è alto e profondo in quel punto rispetto al resto
     te = tetto {di: distanza del bordo interno dal campo, ze, zi: altezza sopra l'ultima fila del bordo esterno e interno, c, op: opacità, n: una costola ogni n punti, giri, fetta: parte trasparente, onda(p), se(p), ce, ci: colori dei bordi}
     scr = scritta sui sedili {t, an: anello, m: larghezza massima, c}; muro, sporge: quanto si allarga in alto, insz: altezza dell'insegna, insf: sfondo dell'insegna, ins: 0 = senza, insu: insegna spostata a destra di tanti metri; mc: colori del muro per mosaico, strisce, archi, tralicci, pinne, colonne
     ex(X) = pezzi speciali [disegnati dietro le tribune, davanti]: con P, asta, line, rampa, pil. Le loro coordinate sono quelle del progetto: se il manager alza o allarga un lato si spostano da sole
   p (punto della curva) ha x, y, nx, ny (verso l'esterno; ny < 0 = tribuna in fondo, ny > 0 = distinti davanti, nx < 0 = curva a sinistra), a = angolo */
var StadiFamosi=(function(){
"use strict";
const W="#FFFFFF";let P,line,asta,rampa,poly,box;
const an3=(c)=>[{d:0,D:20,z0:1.4,z1:10.5,col:c},{d:17,D:15,z0:14,z1:24,col:c},{d:29,D:16,z0:28,z1:40,col:c}],an2=(c)=>[{d:0,D:23,z0:1.4,z1:12,col:c},{d:20,D:18,z0:16,z1:29,col:c}],an1=(c)=>[{d:0,D:30,z0:1.6,z1:17,col:c}];
const RET={f:"ret",hx:46.5,hy:28,r:14},OVA={f:"ovale",a:73,b:50,n:2.7},PIS={f:"ret",hx:42.2,hy:0,r:51};
const O=p=>p.nx<-.9,E=p=>p.nx>.9;
const pil=(x,y,h,c,w=2.4)=>asta([x,y,0],[x,y,h],c,w)+asta([x+.5,y,0],[x+.5,y,h],"#0003",w*.4);
/* attrezzi per i progetti in breve. an2v = due anelli, il secondo solo dove vale se; tt = tetto con i valori di sempre; q = q(club, colori, 1 o lati coperti, conca, dintorni) */
const RT=(hx,hy,r)=>({f:"ret",hx,hy,r}),OV=(a,b,n)=>({f:"ovale",a,b,n}),tt=o=>Object.assign({di:9,ze:4,zi:6,c:"#e7ebec",op:.85,n:3,nc:"#b4bfc5",ce:"#fff",we:2.4},o);
const Q=(club,c,cop,con,x)=>Object.assign({club,c},cop===1?{tet:1}:{cop},{g:()=>Object.assign({suolo:"#A9AE93"},x,{con:Object.assign({},con)})});
const seLati=(l,s)=>l.map((x,i)=>s[i]?Object.assign({},x,{se:s[i]}):x),tinte=(l,f)=>l.map((x,i)=>Object.assign({},x,{fc:(p,t)=>{const c=f(p,t,i);return c==="#fff"?W:c},col:undefined}));
const misto=c=>(p,t)=>{const k=p.k>>2,j=Math.floor(t*6);return c[(k*11+j*5+(k*j)%3)%c.length]},spicchi=(c,n)=>p=>c[Math.floor((p.a+7)*n)%c.length];
/* punto fuori dalle tribune nella direzione (sx, sy), a d metri dal muro */
const fuori=(X,sx,sy,d)=>{const h=Math.hypot(sx,sy),p=X.V.reduce((b,v)=>v.nx*sx+v.ny*sy>(b.nx*sx+b.ny*sy)+1e-6*h?v:b,X.V[0]),r=X.out(p)+d;return[p.x+p.nx*r,p.y+p.ny*r,X.top(p)]};
const QA=[[-1,-1],[1,-1],[-1,1],[1,1]];
/* quattro cose agli angoli: due dietro, due davanti */
const angoli=(X,d,f)=>["",""].map((_,i)=>QA.filter(a=>(a[1]>0)===!!i).map(a=>{const[x,y,z]=fuori(X,a[0],a[1],d);return f(x,y,z,a)}).join(""));
const torre=(x,y,w,h,c)=>box(x-w/2,y-w/2,w,w,h,c[0],c[1],c[2]);
const palla=(x,y,z,r,c)=>{const[a,b]=P(x,y,z).split(",");return`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}"/><circle cx="${a-r*.3}" cy="${b-r*.3}" r="${r*.35}" fill="#fff" opacity=".6"/>`};
/* arco da un punto all'altro: z = quota degli appoggi, h = freccia, tiranti fino alla quota zt */
const arco=(x0,y0,x1,y1,z,h,c,w,ct,zt)=>{const p=[];let r="";for(let i=0;i<=18;i++){const t=i/18,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,a=z+h*4*t*(1-t);p.push(P(x,y,a));if(ct&&i%2)r+=line([P(x,y,a),P(x,y,zt===undefined?z:zt)],ct,.5)}return r+line(p,"#0003",w*1.5)+line(p,c,w)};
/* trave reticolare sopra una tribuna, con i due appoggi */
const trave=(x0,y0,x1,y1,z,h,c,n=8,g=14)=>{const v=(t,a)=>P(x0+(x1-x0)*t,y0+(y1-y0)*t,a),p=[];for(let i=0;i<=n;i++)p.push(v(i/n,i%2?z+h:z));return line([v(0,z-g),v(0,z+h)],c,2)+line([v(1,z-g),v(1,z+h)],c,2)+line([v(0,z),v(1,z)],c,1.1)+line([v(0,z+h),v(1,z+h)],c,2)+line(p,c,.7)};
/* pennone con i cavi verso il tetto */
const pennone=(x,y,h,z,c,w=2.2,k=.72)=>pil(x,y,h,c,w)+[-14,0,14].map(s=>{const o=Math.abs(x)>Math.abs(y)*1.2;return asta([x,y,h],[x*k+(o?0:s),y*k+(o?s:0),z],c,.6)}).join("");
/* qualcosa a ogni n punti della curva, diviso tra dietro e davanti */
const giro=(X,n,f,s=0)=>{let a="",b="";for(let i=s;i<X.V.length;i+=n){const p=X.V[i],v=f(p,i);p.f>0?b+=v:a+=v}return[a,b]};
/* terrapieno d'erba davanti al muro: w = larghezza, h = quota in alto (parte dell'altezza) */
const prato=(X,w,h,c1,c2)=>{let o="";for(const i of X.V.map((p,i)=>i).filter(i=>X.V[i].f>-.12).sort((a,b)=>X.V[a].f-X.V[b].f)){const a=X.V[i],b=X.V[(i+1)%80];o+=poly([X.q(a,X.out(a)+w,0),X.q(b,X.out(b)+w,0),X.q(b,X.out(b)+.5,X.top(b)*h),X.q(a,X.out(a)+.5,X.top(a)*h)],i%4<2?c1:c2,`stroke="${c1}" stroke-width=".3"`)}return o};
const nord=p=>p.ny<-.93,sud=p=>p.ny>.93,lunghi=p=>Math.abs(p.ny)>.93;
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
 ex:()=>{const t=y=>(asta([-104,y,0],[-104,y,46],"#d9d1bc",6)+asta([-101.8,y,0],[-101.8,y,46],"#a59c85",2));return[t(-13)+t(13),""]}}})},
/* Tottenham Hotspur Stadium: curva unica a sinistra con la sfera d'oro sul tetto */
Q(["Tottenham Hotspur"],["#132257",W],1,{p:RT(47,28,13),muro:"squame",sporge:4,insf:"#132257",an:[{d:0,D:45,z0:1.4,z1:40,se:O,righe:16,folla:.9,fc:(p,t)=>t>.93?"#fff":"#16296b"},...tinte(an3().map(x=>({...x,se:p=>!O(p)})),(p,t,i)=>i===1&&t>.8?"#fff":"#1b2f73")],scr:{t:"TOTTENHAM",an:2,m:70},fianco:"#c9d1d6",te:tt({di:8,ze:3,zi:6,c:"#dde3e7",giri:2,fetta:.3,ce:"#f4f7f8",we:3.4,ci:"#132257"}),
 ex:X=>["",asta([-88,0,47],[-88,0,58],"#c9a13a",1.6)+palla(-88,0,60,4.4,"#D9A928")]},{case:"inglesi",suolo:"#9FA892"}),
/* St James' Park: due lati altissimi, due bassi */
Q(["Newcastle United"],["#15181A",W],1,{p:RT(48,30,11),muro:"vetro",insf:"#15181A",an:tinte(seLati(an3(),[,p=>p.nx+p.ny<-.9||p.nx>.93,p=>p.nx+p.ny<-.9]),(p,t,i)=>i===1?"#2b3034":t>.86?"#f2f4f4":"#3a4146"),scr:{t:"NEWCASTLE UNITED",an:1,m:92},te:tt({c:"#f3f6f7",op:.72,n:2,giri:2,nc:"#aeb9bf",ce:"#fff",we:3,ci:"#fff",wi:2})},{case:"inglesi",suolo:"#9FA892"}),
/* Villa Park: mattoni, frontoni e la grande curva unica */
Q(["Aston Villa"],["#7A1532","#8FC4E8"],1,{p:RT(50,31.5,8.5),muro:"archi",mc:["#a2523f","#3b2a2a","#e9dcc4"],piani:2,insf:"#5f0f27",fianco:"#7d3f33",an:[{d:0,D:36,z0:1.4,z1:29,se:O,righe:14,folla:.9,fc:(p,t)=>t<.12||t>.9?"#8FC4E8":"#7A1532"},...tinte(an2().map(x=>({...x,se:p=>!O(p)})),(p,t,i)=>i&&t>.85||!i&&t<.14?"#8FC4E8":"#7A1532")],scr:{t:"ASTON VILLA",an:1,m:80},te:tt({c:"#cfd6da",n:3,ce:"#7A1532",we:3.2,ci:"#8FC4E8"}),
 ex:X=>["",[[-58,82],[58,82]].map(([x,y])=>torre(x,y,13,38,["#b05f49","#7e3f31","#8FC4E8"])+poly([P(x-7,y+6.6,38),P(x+7,y+6.6,38),P(x,y+6.6,46)],"#e9dcc4")+poly([P(x-4,y+6.6,39.3),P(x+4,y+6.6,39.3),P(x,y+6.6,44)],"#7A1532")).join("")]},{case:"inglesi",suolo:"#8FA57A"}),
/* Hill Dickinson Stadium: mattoni in basso, botte d'acciaio in alto, sull'acqua */
Q(["Everton"],["#0A3A9B",W],1,{p:RT(47,28.5,12),muro:"strisce",mc:["#9c5140","#a85b48","#9c5140","#b9c3c9","#d3dade","#e6ebed"],sporge:2,insz:.75,insf:"#0A3A9B",an:[{d:0,D:40,z0:1.4,z1:34,se:O,righe:15,folla:.9,fc:()=>"#0F47B5"},...tinte(an2().map(x=>({...x,z1:x.d?33:12,D:x.d?20:23,se:p=>!O(p)})),(p,t,i)=>i&&t>.88?"#fff":"#0F47B5")],scr:{t:"EVERTON",an:1,m:66},te:tt({ze:4,zi:8,di:10,c:(p,i)=>i%2?"#b7c1c8":"#cdd5da",op:.92,av:.22,n:1,giri:4,nc:"#98a4ac",ce:"#dfe5e8",we:4,ci:"#f4f7f8",onda:p=>5*p.ny*p.ny})},{case:"no",verde:"no",suolo:"#5E87A0",piazza:"#B7A99A"}),
/* London Stadium: triangoli di luci bianchi sopra il tetto, telo granata al posto della pista */
Q(["West Ham United"],["#7A263A","#8FC4E8"],1,{p:OV(77,55,2.4),bordo:"#7A263A",muro:"tralicci",mc:["#4a3440","#ffffff"],insf:"#5c1a2a",an:tinte(an2(),(p,t,i)=>i?(t>.45&&t<.7&&Math.abs(p.ny)<.9?"#8FC4E8":"#f1f3f3"):"#7A263A"),scr:{t:"WEST HAM",an:0,m:74},te:tt({di:4,ze:2,zi:4,c:"#f5f7f7",op:.72,n:2,giri:2,nc:"#c5ced2",ce:"#fff",we:3}),
 ex:X=>["",giro(X,6,p=>{const z=X.top(p)+4,a=X.q(p,24,z+17),u=(s,d)=>{const x=p.x-p.ny*s,y=p.y+p.nx*s;return P(x+p.nx*d,y+p.ny*d,z)};return line([u(-8,6),a,u(8,6),u(-8,6)],"#f7fafa",1.5)+line([a,X.q(p,X.out(p),X.top(p)+2)],"#f7fafa",1)+line([u(-4,6.2),u(4,6.2)],"#fff3b0",1.6)},2).join("")]},{suolo:"#9FA892"}),
/* Stamford Bridge: quattro tribune diverse */
Q(["Chelsea"],["#034694",W],1,{p:RT(49.5,31,9),muro:"mattoni",insf:"#034694",an:tinte(seLati(an3(),[,p=>p.ny<.93||1,lunghi]),(p,t,i)=>i===1&&t>.85?"#fff":"#0B52AE"),scr:{t:"CHELSEA FC",an:1,m:74},te:tt({c:"#cfd8de",op:.75,n:3,fetta:.35,ce:"#034694",we:3,ci:"#fff"}),
 ex:X=>[[-54,-18,18,54].map(x=>pennone(x,-93,68,52,"#f4f6f6",2,.62)).join(""),trave(-54,62,54,62,34,5,"#f4f6f6",12,5)]},{case:"inglesi",suolo:"#9FA892"}),
/* Celtic Park: tre lati a due anelli e la vecchia tribuna bassa davanti */
Q(["Celtic"],["#0B8A43",W],1,{p:RT(48,29.5,11),muro:"strisce",mc:["#5a6a63","#e9eeea","#7fb596","#e9eeea","#0B8A43"],insf:"#0A5C30",an:tinte(seLati(an2(),[,p=>!sud(p)]),(p,t,i)=>i&&t>.88||!i&&t<.12?"#fff":"#0E9A4C"),scr:{t:"CELTIC",an:0,m:62},te:tt({c:"#eef3f0",op:.8,n:2,giri:1,ce:"#0B8A43",we:3,ci:"#fff",wi:2.2}),
 ex:X=>["",trave(-52,58,52,58,30,7,"#f7faf8",14,12)]},{case:"inglesi",suolo:"#8FA57A"}),
/* Ibrox: facciata di mattoni ad archi e grandi travi bianche sul tetto */
Q(["Rangers"],["#1B458F",W],1,{p:RT(49,30.5,10),muro:"archi",mc:["#a4553f","#33404a","#ead9bd"],piani:3,insf:"#1B458F",an:tinte(seLati(an3(),[,,sud]),(p,t,i)=>i===1&&Math.abs(p.nx)>.9&&t>.5?"#D8232A":"#2458B8"),scr:{t:"RANGERS",an:0,m:66},te:tt({c:"#d5dce1",op:.8,n:4,fetta:.3,ce:"#1B458F",we:2.8}),
 ex:X=>["",trave(-54,-66,54,-66,32,7,"#f7f9fa",14,5)+trave(-84,-32,-84,32,32,7,"#f7f9fa",8,5)+trave(84,-32,84,32,32,7,"#f7f9fa",8,5)+angoli(X,-3,(x,y,z,a)=>a[1]>0?torre(x,y,11,50,["#b05f49","#7e3f31","#d8c4a4"]):"")[1]]},{case:"inglesi",suolo:"#8FA57A"}),
/* Johan Cruijff Arena: conca alta, tetto apribile tra due grandi archi */
Q(["Ajax"],["#D2122E",W],1,{p:OV(70,49,3),muro:"strisce",mc:["#6d7475","#c9cdcb","#dfe2df","#c9cdcb","#eef0ee"],sporge:3,insf:"#B00F26",an:tinte(an2(),(p,t,i)=>i?(t>.8?"#fff":"#D2122E"):Math.floor((p.a+7)*5)%4?"#D2122E":"#f3f3f3"),scr:{t:"AJAX",m:44},te:tt({di:3,ze:3,zi:13,c:"#dfe5e8",op:.8,n:2,giri:2,fetta:.45,ce:"#D2122E",ci:"#fff",wi:2.2}),
 ex:X=>["",arco(-98,-31,98,-31,30,24,"#f4f7f8",3.2,"#e4eaed",40)+arco(-98,31,98,31,30,24,"#f4f7f8",3.2,"#e4eaed",40)]},{suolo:"#9FB08A"}),
/* De Kuip: la vasca d'acciaio a due anelli con le scale fuori */
Q(["Feyenoord"],["#E1001A","#15181A"],1,{p:RT(44,25,17),muro:"tralicci",mc:["#59646a","#d5dde1"],insf:"#15181A",an:tinte(an2(),(p,t,i)=>i&&t>.86?"#2b3034":"#D8182C"),scr:{t:"FEYENOORD",m:66},te:tt({di:12,ze:3,zi:3,c:"#c3ccd1",op:.82,n:2,nc:"#8f9ba1",ce:"#eef2f3",we:3,ci:"#fff",wi:3}),
 ex:X=>giro(X,8,p=>{const d=X.out(p)+3,u=(s,z)=>P(p.x+p.nx*d-p.ny*s,p.y+p.ny*d+p.nx*s,z),z=[0,6,12,18,24,30].map((h,j)=>u(j%2?4:-4,h));return poly([u(-5,0),u(5,0),u(5,31),u(-5,31)],"#36434a",'stroke="#e7edef" stroke-width=".9"')+line(z,"#e7edef",1.5)},4)},{suolo:"#9FB08A"}),
/* Philips Stadion: quattro torri agli angoli */
Q(["PSV Eindhoven"],["#ED1C24",W],1,{p:RT(50,32,8),muro:"vetro",insf:"#c0141b",an:tinte(an2(),(p,t,i)=>i&&t>.86?"#fff":"#E01B24"),scr:{t:"PSV",m:36},te:tt({c:"#dfe5e8",n:3,fetta:.4,ce:"#ED1C24",we:3}),
 ex:X=>angoli(X,-5,(x,y,z)=>torre(x,y,14,50,["#dfe5e8","#a9b4ba","#f7f9fa"])+[10,18,26,34,42].map(h=>line([P(x-7,y+7.1,h),P(x+7,y+7.1,h),P(x+7.1,y-7,h)],"#5f7f90",2.6)).join("")+line([P(x-7,y+7.1,49),P(x+7,y+7.1,49),P(x+7.1,y-7,49)],"#ED1C24",2.6))},{suolo:"#9FB08A"}),
/* Estádio do Dragão: tetto traslucido a onda, basso dietro le porte */
Q(["Porto"],["#0A4BA0",W],1,{p:OV(70,49,3),alt:p=>1-.3*p.nx*p.nx,muro:"colonne",quanti:3,mc:["#3a4f63","#e9eef1","#d8e0e5"],insf:"#0A3A80",an:tinte(an2(),(p,t,i)=>i===1&&t>.84?"#fff":misto(["#0D55B5","#0D55B5","#2C74CE"])(p,t)),scr:{t:"FC PORTO",m:64},te:tt({di:7,ze:8,zi:3,c:"#e3f0f6",op:.62,n:2,giri:3,nc:"#b2c6d1",ce:"#f7fafb",we:3.6,ci:"#fff",wi:2.4,onda:p=>9*p.ny*p.ny})},{suolo:"#A9AE8B"}),
/* José Alvalade: piastrelle verdi e gialle, pennoni gialli */
Q(["Sporting CP"],["#0B7A45","#F2C500"],1,{p:OV(68,48,3.2),muro:"mosaico",mc:["#0B7A45","#19965A","#F2C500","#f4f4ee","#0B7A45","#F2C500"],insf:"#075733",an:tinte(an2(),p=>"#128A50"),scr:{t:"SPORTING CP",m:74},te:tt({di:10,c:"#eef2ef",op:.8,n:3,ce:"#F2C500",we:2.4,ci:"#0B7A45"}),
 ex:X=>giro(X,10,p=>{const d=X.out(p)+7;return pennone(p.x+p.nx*d,p.y+p.ny*d,60,38,"#F2C500",2.6,.74)},5)},{suolo:"#B5B08F"}),
/* Estádio Municipal de Braga: due sole tribune, la parete della cava dietro la porta e i cavi da un tetto all'altro */
Q(["Braga"],["#C8102E",W],"td",{p:RT(51,33,7),bordo:"#6d9a52",muro:"colonne",quanti:2,mc:["#7c7a72","#d8d5ca","#c9c6ba"],insf:"#9b0c22",an:[...tinte(an2().map(x=>({...x,se:lunghi})),(p,t,i)=>i&&t>.86?"#fff":"#CC1530"),{d:0,D:6,z0:.5,z1:2.6,righe:2,se:p=>!lunghi(p),fc:()=>"#b9b5a8"}],scr:{t:"SC BRAGA",m:60},fianco:"#c2bfb2",te:tt({se:lunghi,di:4,ze:5,zi:9,c:"#dcdad0",op:.9,av:.2,n:1,nc:"#b5b2a5",ce:"#f1efe6",we:3.4,ci:"#fff"}),
 ex:()=>{const Y=[-118,-96,-74,-52,-30,-8,14,40],Z=[30,44,38,52,45,50,40,34],a=i=>[-90-(i%2)*5,Y[i],0],b=i=>[-101-(i%3)*3,Y[i],Z[i]],m=i=>[-94-(i%2)*4,Y[i]+6,Z[i]*.5],c=i=>[-150,Y[i],Z[i]-4],F=(l,f)=>poly(l.map(x=>P(...x)),f,`stroke="${f}" stroke-width=".4"`);let v="";
  for(let i=0;i<7;i++)v+=F([b(i),b(i+1),c(i+1),c(i)],i%2?"#7f9460":"#889c67")+F([a(i),a(i+1),m(i)],"#a39a88")+F([a(i),m(i),b(i)],"#8d8473")+F([m(i),a(i+1),b(i+1)],"#b9b09d")+F([m(i),b(i+1),b(i)],i%2?"#c9c1ae":"#aea591");
  v+=F([a(7),b(7),[-126,40,15]],"#7d7565")+F([b(7),c(7),[-126,40,15]],"#958c7a")+F([c(7),[-150,40,0],[-126,40,15]],"#857c6b")+F([a(7),[-126,40,15],[-150,40,0]],"#6f6757");
  const y=36,cv=[];for(let x=-51;x<=51;x+=8.5)cv.push(line([P(x,-y,38),P(x,0,34),P(x,y,38)],"#eef0ea",.55,'opacity=".75"'));return[v,cv.join("")]}},{suolo:"#A3A886"}),
/* San Mamés: pinne bianche ritorte tutto intorno */
Q(["Athletic Bilbao"],["#D7141A",W],1,{p:RT(45,26.5,15),muro:"pinne",mc:["#8f2a2c","#f7f8f8","#c5ced3"],sporge:4,ins:1,insf:"#B00F14",insz:.2,an:tinte(an3(),(p,t,i)=>i===1&&t>.8?"#fff":"#D5191F"),scr:{t:"ATHLETIC CLUB",an:1,m:80},te:tt({di:8,ze:2,zi:5,c:"#f6f8f8",op:.88,n:2,nc:"#D7141A",nw:.6,ce:"#fff",we:3.6,ci:"#D7141A"})},{suolo:"#93AA7C"}),
/* Reale Arena: pelle azzurra traslucida */
Q(["Real Sociedad"],["#0067B1",W],1,{p:RT(46,27.5,13),muro:"mosaico",mc:["#7db7df","#a9d2ec","#cfe6f3","#5b9fd0","#e4f1f8"],mb:"#1d4f7d",sporge:4,insf:"#004f8a",an:tinte(an2(),(p,t,i)=>i&&t>.7&&Math.floor(t*12)%2?"#fff":"#0A72C0"),scr:{t:"REAL SOCIEDAD",m:80},te:tt({di:9,c:"#eaf3f8",op:.86,n:3,nc:"#b5cddb",ce:"#4f9bd0",we:3.6})},{suolo:"#93AA7C"}),
/* Sánchez-Pizjuán: tutto rosso, mosaico in facciata, coperta solo la tribuna */
Q(["Sevilla"],["#D01A24",W],"t",{p:RT(47,28,13),muro:"mosaico",mc:["#C8141E","#f1ede2","#C8141E","#e2b34a","#f1ede2","#9f0f18"],insf:"#8f0d15",an:tinte(an2(),(p,t,i)=>i&&t>.9?"#fff":"#D01A24"),scr:{t:"SEVILLA FC",m:72},te:tt({se:nord,di:12,c:"#f4f5f3",op:.9,av:.3,ce:"#D01A24"})},{suolo:"#B8B28E"}),
/* La Cartuja: grande ovale di cemento con il tetto bianco */
Q(["Real Betis"],["#0B9A4D",W],1,{p:OV(76,53,2.4),bordo:"#4f9446",muro:"pietra",insf:"#077238",an:tinte(an3(),(p,t,i)=>i===1?(Math.floor(t*6)%2?"#fff":"#0B9A4D"):"#0B9A4D"),scr:{t:"REAL BETIS",an:0,m:76},te:tt({di:8,ze:2,zi:2,c:"#f3f4f0",op:.9,n:2,nc:"#c9ccc4",ce:"#fff",we:4})},{suolo:"#B8B28E"}),
/* Mestalla: gradinate ripidissime arancioni, coperta solo la tribuna */
Q(["Valencia"],["#F28C1C","#15181A"],"t",{p:RT(49,31,9),muro:"strisce",mc:["#4b4743","#d9d3c6","#c5beb0","#d9d3c6","#F28C1C","#1d2022"],insf:"#15181A",an:[{d:0,D:16,z0:1.4,z1:10},{d:14,D:13,z0:14,z1:26},{d:25,D:14,z0:30,z1:46}].map((x,i)=>({...x,fc:(p,t)=>i===2&&t>.88?"#fff":i===1&&(t<.16||t>.88)?"#1d2022":"#EE8A1E"})),scr:{t:"VALENCIA CF",an:1,m:74},te:tt({se:nord,di:14,ze:4,zi:8,c:"#eceae2",op:.9,av:.3,ce:"#15181A"})},{suolo:"#B8B28E"}),
/* Estadio de la Cerámica: piastrelle gialle */
Q(["Villarreal"],["#FFE100","#1B4C9B"],1,{p:RT(49,31,9),muro:"mosaico",mc:["#FFDD00","#F5CB00","#FFE95C","#FFDD00","#fff3a0"],mb:"#1B4C9B",insf:"#1B4C9B",an:tinte(an2(),()=>"#F7D900"),scr:{t:"VILLARREAL",m:72,c:"#1B4C9B"},te:tt({c:"#fff5b8",op:.8,n:3,nc:"#d9c04a",ce:"#FFE100",we:4,ci:"#1B4C9B"})},{suolo:"#B8B28E"}),
/* RCDE Stadium: tessere bianche e azzurre */
Q(["Espanyol"],["#1E78C8",W],1,{p:RT(46,27.5,13),muro:"strisce",mc:["#33424b","#f4f7f9","#1E78C8","#f4f7f9","#1E78C8","#f4f7f9"],insf:"#0f4f8c",an:tinte(an2(),p=>Math.floor((p.a+7)*6)%2?"#f2f5f7":"#1E78C8"),scr:{t:"RCD ESPANYOL",an:0,c:"#0a2f57",m:76},te:tt({c:"#e9eef1",op:.84,n:3,ce:"#1E78C8",we:3})},{suolo:"#B8B28E"}),
/* Maradona: grande ovale con la pista, costoloni di cemento e la struttura d'acciaio del tetto appoggiata fuori */
Q(["Napoli"],["#1290D8",W],1,{p:PIS,pista:"#3F8FC9",muro:"tralicci",mc:["#a9a79d","#6f7a80"],insf:"#0B6DAE",an:tinte([{d:0,D:14,z0:1.4,z1:7},{d:13,D:20,z0:10,z1:24}],(p,t,i)=>misto(["#1290D8","#1290D8","#4FB0E6","#0F78BC"])(p,t)),scr:{t:"NAPOLI",an:0,m:62,h:.75},te:tt({di:16,ze:8,zi:4,c:"#d6dcdf",op:.72,n:2,giri:3,nc:"#7f8b92",nw:.9,ce:"#8b979e",we:3,ci:"#eef2f3"})},{suolo:"#A9AE93"}),
/* Artemio Franchi: torre di Maratona, scale elicoidali, coperta solo la tribuna */
Q(["Fiorentina"],["#5B2C8C",W],"t",{p:OV(74,50,2.6),muro:"colonne",quanti:3,mc:["#6d6a62","#e5dfd0","#efe9da"],insu:49,insz:.42,insf:"#472070",an:tinte(an1(),(p,t)=>t>.92?"#fff":"#643399"),scr:{t:"FIORENTINA",m:74},te:tt({se:p=>p.ny<-.9,di:12,ze:6,zi:9,c:"#efe9da",op:.94,av:.4,n:2,nc:"#c9c1ad",ce:"#fff",we:2.6}),
 ex:X=>["",[-46,46].map(x=>{const[a,b]=fuori(X,x>0?.86:-.6,x>0?.5:.8,5);return rampa(a,b,18,6,"#efe9da","#8f8877","#f7f3e8")}).join("")+torre(0,86,7,64,["#f1ebdc","#c4bca8","#fff"])+[12,22,32,42,52].map(h=>line([P(-1.6,89.6,h),P(1.6,89.6,h)],"#5d6b73",2.6)).join("")+asta([0,86,64],[0,86,78],"#8d8877",1)+poly([P(0,86,78),P(9,86,76.5),P(0,86,73)],"#5B2C8C")]},{suolo:"#A9AE93"}),
/* Luigi Ferraris: quattro torri quadrate color mattone */
Q(["Genoa","Sampdoria"],["#A8202E","#1B4C9B"],1,{p:RT(51.5,33,6.5),muro:"strisce",mc:["#a4503c","#b65c46","#a4503c","#b65c46","#e8dcc6"],insf:"#5d2a20",an:tinte(an2(),(p,t,i)=>p.nx<-.5?"#A8202E":p.nx>.5?"#1F56A8":i?"#d9dde0":"#8a9298"),te:tt({ze:4,zi:4,c:"#dfe3e4",op:.76,n:2,giri:2,nc:"#a7b0b5",ce:"#b65c46",we:3}),
 ex:X=>angoli(X,-4,(x,y)=>torre(x,y,17,50,["#b9604a","#86402f","#cf8069"])+[8,17,26,35,44].map(h=>line([P(x-6,y+8.6,h),P(x+6,y+8.6,h)],"#4a2a24",3.4,'stroke-dasharray="3.4 2.4"')+line([P(x+8.6,y+6,h),P(x+8.6,y-6,h)],"#3c211c",3.4,'stroke-dasharray="2.4 2"')).join(""))},{suolo:"#9FA892"}),
/* Olimpico Grande Torino: finestre verticali anni Trenta, tetto bianco a sbalzo e torre di Maratona */
Q(["Torino"],["#7B1B2C",W],1,{p:OV(74,51,2.6),muro:"colonne",quanti:4,mc:["#5b6a72","#e9e3d6","#d9cfbb"],insf:"#5c1220",an:tinte(an2().map(x=>({...x,D:x.D*.86,z1:x.z1*.86,d:x.d*.86,z0:x.z0*.86})),(p,t,i)=>i&&t>.85?"#d9dde0":"#87203A"),scr:{t:"TORINO",m:54},te:tt({di:10,ze:3,zi:6,c:"#f4f5f4",op:.86,n:2,nc:"#c3c8c8",ce:"#fff",we:3.4}),
 ex:()=>["",torre(-64,86,9,62,["#e4d8c2","#b5a88f","#f3ecdc"])+[14,24,34,44].map(h=>line([P(-66,90.6,h),P(-62,90.6,h)],"#6d6454",2.4)).join("")+asta([-64,86,62],[-64,86,74],"#8d8877",1)]},{suolo:"#9FA892"}),
/* Renato Dall'Ara: portici di mattoni e torre di Maratona, coperta solo la tribuna */
Q(["Bologna"],["#1A2F54","#A8202E"],"t",{p:OV(78,54,2.5),muro:"archi",mc:["#b5674c","#4a2f28","#e6cfae"],piani:2,bordo:"#6f9a55",insu:57,insf:"#1A2F54",an:tinte(an1(),(p,t)=>spicchi(["#1F3C6E","#A8202E"],2.55)(p)),scr:{t:"BOLOGNA",m:60},te:tt({se:p=>p.ny<-.88,di:14,ze:5,zi:8,c:"#e9e6de",op:.92,av:.4,ce:"#A8202E"}),
 ex:()=>["",box(-9,82,18,10,40,"#b5674c","#8a4a36","#d58a6c")+poly([P(-5,92.1,0),P(-5,92.1,18),P(-3,92.1,23),P(0,92.1,25),P(3,92.1,23),P(5,92.1,18),P(5,92.1,0)],"#3f2822",'stroke="#e6cfae" stroke-width="1"')+box(-6,83,12,8,20,"#b5674c","#8a4a36","#e6cfae",40)+line([P(-9,92.1,40),P(9,92.1,40),P(9,82,40)],"#e6cfae",1.6)+[45,53].map(z=>line([P(-3.4,91.1,z),P(3.4,91.1,z)],"#3f2822",4)).join("")]},{suolo:"#A9AE93"}),
/* Friuli: arco sopra la tribuna, pelle a rombi e seggiolini di tutti i colori */
Q(["Udinese"],["#15181A",W],1,{p:RT(48,30,10),muro:"mosaico",mc:["#c9d1d6","#aeb9c0","#dfe5e8","#96a3ab","#eef1f3"],insf:"#15181A",an:tinte(an1(),misto(["#2D6FB5","#E8B21E","#C8392E","#3B9A56","#eceff0","#E07B1F","#6fb3dc"])),te:tt({di:9,ze:5,zi:6,c:"#dfe5e8",op:.8,n:3,giri:1,nc:"#9aa6ad",ce:"#f4f6f7",we:3}),
 ex:()=>["",arco(-98,-62,98,-62,0,74,"#f1f4f5",5,"#dfe5e8",27)]},{suolo:"#93AA7C"}),
/* New Balance Arena di Bergamo: facciata storica e due curve nuove coperte */
Q(["Atalanta"],["#1E5FA8","#15181A"],1,{p:RT(51,33,7),muro:"archi",mc:["#e3d6bd","#51606a","#f6efe0"],piani:1,insf:"#15181A",alt:p=>.68+.32*p.nx*p.nx,an:tinte(an2(),(p,t,i)=>spicchi(["#1E5FA8","#23292e"],3.2)(p)),scr:{t:"ATALANTA",m:58},te:tt({c:"#cfd6da",op:.82,n:3,ce:"#15181A",we:3,ci:"#1E5FA8"})},{suolo:"#93AA7C"}),
/* San Nicola: ventisei petali staccati, con le vele bianche */
Q(["Bari"],["#C8102E",W],1,{p:PIS,pista:"#B5523A",muro:"colonne",quanti:2,mc:["#8f8d84","#e4e1d6","#efece2"],sporge:6,insz:.8,insf:"#8f0d15",an:[{d:0,D:16,z0:1.4,z1:8.5,fc:()=>"#C8182E"},{d:17,D:22,z0:13,z1:29,fc:(p,t)=>p.k%4===3?"#5d615c":t>.86?W:"#C8182E"}],scr:{t:"BARI",m:40},te:tt({di:20,ze:9,zi:9,c:(p,i)=>i%4===3?"#6d726c":i%2?"#ffffff":"#f0f3f3",op:.9,av:.3,n:4,nc:"#8d938e",nw:1.6,ce:"#fff",we:2.2,ci:"#fff",onda:p=>3.4*Math.sin(((p.k%4)+.4)/4*Math.PI)})},{suolo:"#B8B28E"}),
/* Renzo Barbera: rosa */
Q(["Palermo"],["#F29BB7","#15181A"],"t",{p:RT(48,30,11),muro:"archi",mc:["#e7d9c0","#5d564a","#f7f0e0"],piani:2,insf:"#15181A",an:tinte(an2(),(p,t,i)=>i&&t>.86?"#23282c":"#EE8FAF"),scr:{t:"PALERMO",m:58,c:"#23282c"},te:tt({se:nord,di:11,c:"#e9edee",op:.9,av:.3,ce:"#EE8FAF",we:3})},{suolo:"#B8B28E"})];
const DI={};L.forEach(x=>x.club.forEach(n=>{DI[n]=x}));
return {di:n=>Object.prototype.hasOwnProperty.call(DI,n)?DI[n]:null,L,attrezzi:h=>{P=h.P;line=h.line;asta=h.asta;rampa=h.rampa;poly=h.poly;box=h.box}};
})();
if(typeof module!=="undefined")module.exports=StadiFamosi;
