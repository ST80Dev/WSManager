/* Disegno dello stadio in assonometria, a pezzi: rustico in piccolo, arena con gli anelli. Aspetto deciso in docs/FINANZE.md, prova in studi/stadio/bozza.html.
   StadioVista.disegna(fin, lega, colori, lato scelto, nome sulla facciata, segni) restituisce un <svg>; segni = 0: solo da guardare, senza i posti da costruire; null = come 0, ma lati ed elementi si toccano (modalità Allenatore); ogni lato è un <g data-l>, ogni elemento con un livello (bar, luci, campo, spogliatoi, tabellone, negozi) un <g data-e>. fin = W.mio.fin (finanze.js). Nessun accesso alla pagina */
var StadioVista=(function(Finanze,Famosi,Tipi){
"use strict";
let S=null,LG=null;
const L=Finanze.LATI,lim=(x,a,b)=>Math.max(a,Math.min(b,x)),posti=()=>Finanze.posti(S),pieno=(k,i)=>Finanze.pieno(S,LG,k,i),incorso=k=>Finanze.incorso(S,k),base=k=>Math.min(S.l[k].p,L[k].m[0]);
/* disegno: assonometria ruotata di 20 gradi. x lungo il campo, y verso chi guarda, z altezza, in metri */
const CT=Math.cos(.35),ST=Math.sin(.35),PX=52.5,PY=34;let D0=8,KY=.66,KZ=.75,B=null,TX=null;
const P=(x,y,z)=>{if(TX)[x,y,z]=TX(x,y,z||0);const a=x*CT-y*ST,b=(x*ST+y*CT)*KY-(z||0)*KZ;if(B){B[0]=Math.min(B[0],a);B[1]=Math.min(B[1],b);B[2]=Math.max(B[2],a);B[3]=Math.max(B[3],b)}return a.toFixed(1)+','+b.toFixed(1)};
const libero=f=>{const b=B;B=null;const r=f();B=b;return r};
const pt=(k,u,d,z)=>k==='t'?P(u,-PY-d,z):k==='d'?P(u,PY+d,z):k==='o'?P(-PX-d,u,z):P(PX+d,u,z);
const AN=[[1,-1,'t','e'],[-1,-1,'t','o'],[1,1,'d','e'],[-1,1,'d','o']];
const pa=(q,a,d,z)=>P(q[0]*(PX+d*Math.sin(a)),q[1]*(PY+d*Math.cos(a)),z);
const poly=(p,f,x)=>`<polygon points="${p.join(' ')}" fill="${f}" ${x||''}/>`,line=(p,c,w,x)=>`<polyline points="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" ${x||''}/>`;
/* scritta su una parete rivolta a chi guarda */
const scritta=(x,y,z,t,h,c)=>{const[a,b]=P(x,y,z).split(',');return`<text transform="matrix(${CT.toFixed(3)} ${(ST*KY).toFixed(3)} 0 ${KZ} ${a} ${b})" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="${h}" fill="${c}">${t}</text>`};
const box=(x,y,w,d,h,f,e,t,z=0)=>poly([P(x,y+d,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x,y+d,z+h)],f)+poly([P(x+w,y,z),P(x+w,y+d,z),P(x+w,y+d,z+h),P(x+w,y,z+h)],e)+poly([P(x,y,z+h),P(x+w,y,z+h),P(x+w,y+d,z+h),P(x,y+d,z+h)],t);
const ombra=(x,y,r)=>{const[a,b]=P(x+r*.6,y,0).split(',');return`<ellipse cx="${a}" cy="${b}" rx="${r*1.25}" ry="${r*.55}" fill="#1d2b16" opacity=".28"/>`};
const cipresso=(x,y,h)=>{const[a,b]=P(x,y,0).split(',').map(Number),t=b-h*KZ;return ombra(x,y,h*.16)+`<path d="M${a} ${t}C${a+h*.17} ${b-h*.4} ${a+h*.15} ${b} ${a} ${b}S${a-h*.17} ${b-h*.4} ${a} ${t}" fill="#2f5a34"/><path d="M${a} ${t}C${a-h*.17} ${b-h*.4} ${a-h*.15} ${b} ${a-h*.03} ${b}Q${a-h*.06} ${b-h*.4} ${a} ${t}" fill="#4b7d46"/>`};
const albero=(x,y,h)=>{const[a,b]=P(x,y,0).split(',').map(Number),r=h*.32;return ombra(x,y,r*1.1)+`<path d="M${a} ${b}v${-h*.4}" stroke="#6b4a2c" stroke-width="${h*.1}"/><circle cx="${a}" cy="${b-h*.55}" r="${r}" fill="#3f7038"/><circle cx="${a-r*.25}" cy="${b-h*.62}" r="${r*.7}" fill="#5d9148"/><circle cx="${a-r*.4}" cy="${b-h*.7}" r="${r*.34}" fill="#80ae5c"/>`};
const fin=(x,y,z,w,h,c='#41525c')=>poly([P(x,y,z),P(x+w,y,z),P(x+w,y,z+h),P(x,y,z+h)],c);
/* casa col tetto di coppi */
const casa=(x,y,w,d,h,f,e,fn)=>{const r=d*.36,m=y+d/2;let o=ombra(x+w,m,w*.5)+box(x,y,w,d,h,f,e,e)+poly([P(x+w,y,h),P(x+w,y+d,h),P(x+w,m,h+r)],e)+poly([P(x-1,y-1,h-.3),P(x+w+1,y-1,h-.3),P(x+w+1,m,h+r),P(x-1,m,h+r)],'#8f3f25')+poly([P(x-1,y+d+1,h-.4),P(x+w+1,y+d+1,h-.4),P(x+w+1,m,h+r),P(x-1,m,h+r)],'#C4623A');
 for(let i=0;i<=w+1;i+=1.7)o+=line([P(x-1+i,y+d+1,h-.4),P(x-1+i,m,h+r)],'#a44d2c',.5);
 o+=box(x+w*.2,m-1,1.6,1.6,r*.9+1.6,'#b99a7c','#94775c','#5b4636',h+r*.2);
 if(fn)for(let i=0;i<fn;i++){const q=x+w*(i+.5)/fn-.8;for(let z=1.2;z<h-1.6;z+=3.2)o+=fin(q,y+d,z,1.6,1.7,'#33464d')+fin(q-.7,y+d,z,.6,1.7,'#3e6b4a')+fin(q+1.7,y+d,z,.6,1.7,'#3e6b4a')}return o};
const campanile=(x,y)=>ombra(x+3,y+3,5)+box(x,y,5.5,5.5,22,'#dcc7a2','#b39b76','#8f3f25')+fin(x+1.7,y+5.5,16,2.1,4,'#3a2f28')+fin(x+2.1,y+5.5,8,1.3,2,'#3a2f28')+line([P(x,y+5.5,15),P(x+5.5,y+5.5,15),P(x+5.5,y,15)],'#8d7756',.7)+poly([P(x-.6,y+6.1,22),P(x+6.1,y+6.1,22),P(x+2.7,y+2.7,28)],'#C4623A')+poly([P(x+6.1,y-.6,22),P(x+6.1,y+6.1,22),P(x+2.7,y+2.7,28)],'#8f3f25')+line([P(x+2.7,y+2.7,28),P(x+2.7,y+2.7,31)],'#4a4038',.6)+line([P(x+1.9,y+2.7,30),P(x+3.5,y+2.7,30)],'#4a4038',.6);
const auto=(x,y,c)=>ombra(x+2.4,y+1.4,2.4)+box(x,y,4.6,2.2,1.1,c,'#0004','#fff5',.3)+box(x,y,4.6,2.2,.01,c,c,c,1.4)+box(x+1,y+.2,2.6,1.8,.9,'#33464d','#22313a',c,1.4);
const palazzo=(x,y,w,d,h,f,e)=>{let o=ombra(x+w,y+d/2,w*.6)+box(x,y,w,d,h,f,e,'#b9b4a8');for(let z=2;z<h-2;z+=3.6)for(let i=1.3;i<w-1.5;i+=3.4)o+=fin(x+i,y+d,z,1.7,1.9,(i*7+z*3)%5<1?'#f2d58a':'#4b6472');return o};
const staccionata=(x0,x1,y,c)=>{let o=line([P(x0,y,.6),P(x1,y,.6)],c,.55)+line([P(x0,y,1.3),P(x1,y,1.3)],c,.55);for(let x=x0;x<=x1;x+=4)o+=line([P(x,y,0),P(x,y,1.7)],c,.75);return o};
const banco=(x,y,c,t)=>ombra(x+4,y+3,5)+box(x,y,8,4.5,3.4,'#efe3c8','#c9b78f','#a58a5c')+fin(x+.8,y+4.5,.9,6.4,1.6,'#3a2f28')+[0,1,2,3].map(i=>poly([P(x-.4+i*2.2,y+4.5,3.8),P(x+1.8+i*2.2,y+4.5,3.8),P(x+1.8+i*2.2,y+7,2.7),P(x-.4+i*2.2,y+7,2.7)],i%2?'#fff':c)).join('')+(t?scritta(x+4,y+4.6,4.1,t,2.4,'#5b3a1e'):'');
/* elemento toccabile: c = disegno, x, y = centro a terra, w, h = area che risponde al dito, mai più piccola di 20 unità */
const tocca=(k,c,x,y,w,h)=>{const[a,b]=P(x,y,0).split(',').map(Number);S.pos[k]=a+','+(b-(faseIn()>2?12:1));w=Math.max(20,w);h=Math.max(20,h);return`<g data-e="${k}"><rect x="${a-w/2}" y="${b-h+4}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>${c}</g>`};
/* posto libero per un elemento che non c'è ancora */
const vuoto=(k,x,y,t)=>{if(!S.segni)return'';const[a,b]=P(x,y,0).split(',').map(Number);return tocca(k,`<circle cx="${a}" cy="${b-3}" r="3.6" fill="#fff" opacity=".85"/><path d="M${a-1.9} ${b-3}h3.8M${a} ${b-4.9}v3.8" stroke="#2f5a34" stroke-width="1"/><text x="${a}" y="${b+4.5}" text-anchor="middle" font-family="Oswald,sans-serif" font-size="3.6" fill="#2b3328">${t}</text>`,x,y,20,20)};
const ombrellone=(x,y,c)=>{const[a,b]=P(x,y,0).split(',').map(Number);return`<ellipse cx="${a+.8}" cy="${b}" rx="2.4" ry="1" fill="#1d2b16" opacity=".25"/><path d="M${a} ${b}v-3.6" stroke="#6b4a2c" stroke-width=".4"/><path d="M${a-2.6} ${b-3}q2.6 -3 5.2 0z" fill="${c}"/><path d="M${a-.9} ${b-3}q.9 -3 1.8 0z" fill="#fff"/>`};
/* spogliatoi: prefabbricato, casetta, palazzina, blocco moderno */
const spogliatoi=(x,y,n)=>{const w=[8,10,13,15][n],d=[3.4,5,6,7][n],h=[2.7,3.4,4.6,6.6][n];let o;
 if(n===1)o=casa(x,y,w,d,h,'#e6d3ac','#bda87e',2);
 else{o=ombra(x+w*.6,y+d/2,w*.55)+box(x,y,w,d,h,['#c4ccc9','','#efe6cf','#dfe6e8'][n],['#8f9a97','','#c2b48f','#9fb0b6'][n],['#9aa5a2','','#8b918d','#59636a'][n]);
  if(!n)for(let i=1;i<8;i+=1.3)o+=line([P(x+i,y+d,.2),P(x+i,y+d,h-.2)],'#a4aeab',.3);
  o+=fin(x+1,y+d,0,1.6,2.1,'#5b3a1e');for(let i=0;i<n+1;i++)o+=fin(x+3.6+i*(w-4.6)/(n+1),y+d,n>2?.5:1.2,n>2?2.4:1.4,n>2?h-1.4:1.1,'#8fc3d6');if(n>1)o+=poly([P(x,y+d,h),P(x+w,y+d,h),P(x+w,y+d,h-.7),P(x,y+d,h-.7)],S.q[0])}
 return tocca('spg',o+scritta(x+w/2,y+d+.1,h+(n===1?2.6:.4),'SPOGLIATOI',1.9,'#4a3b28'),x+w/2,y+d,w+6,20)};
const T=()=>S.g||{};
const palma=(x,y,h)=>{const[a,b]=P(x,y,0).split(',').map(Number),t=b-h*KZ;let o=ombra(x,y,h*.2)+`<path d="M${a} ${b}q${h*.06} ${-h*.35} ${-h*.03} ${t-b}" fill="none" stroke="#8a6a45" stroke-width="${h*.075}"/>`;for(let i=0;i<8;i++){const g=i/8*6.283+.3,X=Math.cos(g)*h*.34,Y=Math.sin(g)*h*.15;o+=`<path d="M${a-h*.03} ${t}q${X*.55} ${Y*.5-h*.17} ${X} ${Y+h*.05}q${-X*.4} ${-h*.09-Y*.4} ${-X} ${-Y-h*.05}z" fill="${i%2?'#3f7a3c':'#5c9a4a'}"/>`}return o};
const abete=(x,y,h)=>{const[a,b]=P(x,y,0).split(',').map(Number);let o=ombra(x,y,h*.2)+`<path d="M${a} ${b}v${-h*.2}" stroke="#5b3f26" stroke-width="${h*.08}"/>`;for(let i=0;i<4;i++){const w=h*(.25-.05*i),y0=b-h*(.12+.18*i),y1=y0-h*.3;o+=`<path d="M${a-w} ${y0}L${a} ${y1}L${a+w} ${y0}Q${a} ${y0+h*.06} ${a-w} ${y0}z" fill="#24503b"/><path d="M${a-w} ${y0}L${a} ${y1}L${a-w*.1} ${y0+h*.02}z" fill="#3b7352"/>`}return o};
const pianta=(x,y,h)=>T().verde==='no'?'':({palme:palma,abeti:abete}[T().verde]||albero)(x,y,h);
/* schiera di case inglesi in mattoni */
const schiera=(x,y,n)=>{let o='';for(let i=0;i<n;i++){const X=x+i*6;o+=casa(X,y,6,9,6,'url(#mat-in)','#7c3f2e',0).replace(/#C4623A/g,'#66707a').replace(/#8f3f25/g,'#4a535c').replace(/#a44d2c/g,'#59626b')+fin(X+1,y+9,0,1.3,2.3,['#1f4e79','#7a1f2b','#2f5a34','#222'][i%4])+fin(X+3.2,y+9,.8,1.8,1.6,'#e9eef0')+fin(X+3.4,y+9,1,1.4,1.2,'#3a4a55')+fin(X+1,y+9,3.6,1.5,1.5,'#e9eef0')+fin(X+1.2,y+9,3.8,1.1,1.1,'#3a4a55')+fin(X+3.4,y+9,3.6,1.5,1.5,'#e9eef0')+fin(X+3.6,y+9,3.8,1.1,1.1,'#3a4a55')}return o};
const legno=(x,y,w,d,h,f,e)=>casa(x,y,w,d,h,f,e,0).replace(/#C4623A/g,'#4d555b').replace(/#8f3f25/g,'#383f44').replace(/#a44d2c/g,'#424a50')+[0,1,2].map(i=>fin(x+1.5+i*(w-3)/2.6,y+d,1.6,2,2,'#fff')+fin(x+1.8+i*(w-3)/2.6,y+d,1.9,1.4,1.4,'#33464d')).join('');
/* parete esterna di un tratto: q(t,z) = punto, len = metri, H = altezza, ch = lato in luce */
function facciata(q,len,H,ch){const t=T().muro,C=S.c,n=Math.max(1,Math.round(len/8)),R=(a,b,z0,z1,f,x)=>poly([q(a,z0),q(b,z0),q(b,z1),q(a,z1)],f,x);let o='';
 if(t==='mattoni'){o+=R(0,1,0,H,'url(#mat-in)')+R(0,1,0,1.6,'#5b534c');for(let i=0;i<n;i++){const a=i/n,w=1/n;o+=R(a,a+w*.1,0,H,'#8d4433')+R(a+w*.3,a+w*.75,0,Math.min(4.5,H*.45),i%3===1?C[0]:'#2f363b');if(H>9)o+=R(a+w*.24,a+w*.81,6.3,9.2,'#e9e4d6')+R(a+w*.29,a+w*.51,6.7,8.8,'#3f5563')+R(a+w*.54,a+w*.76,6.7,8.8,'#3f5563')}for(let z=12;z<H-4;z+=5.5)for(let i=0;i<n;i++)o+=R((i+.24)/n,(i+.81)/n,z,z+2.4,'#3f5563');
  o+=R(0,1,H-3,H+.8,C[0])+R(0,1,H-3,H-2.4,'#fff')}
 else if(t==='cemento'){o+=R(0,1,0,H,'#4b4f4e');const f=Math.max(1,Math.round(H/7));for(let i=0;i<=f;i++){const z=H*i/f;o+=R(0,1,Math.max(0,z-1.1),z,'#c3c2b9')}for(let i=0;i<n*2;i++){const a=i/n/2,w=.5/n;o+=R(a,a+w*.34,0,H,'#d5d3c9')+R(a+w*.34,a+w*.5,0,H,'#97968d');if(i%2)o+=poly([q(a+w*.5,0),q(a+w,H/f-1),q(a+w,H/f-2.2),q(a+w*.7,0)],'#a9a89f')}o+=R(0,1,H-2.2,H+.6,'#dddbd1')+R(0,1,H-1.4,H-.4,C[0]);
  for(let i=1;i<n;i+=3)o+=R(i/n,i/n+.05/n,H*.35,H,'#8a8578','opacity=".5"')}
 else if(t==='pannelli'){o+=R(0,1,0,H,'#cfd8dd')+R(0,1,0,5,'#28414f');for(let i=0;i<n*2;i++)o+=R(i/n/2+.06/n,(i+.86)/n/2,.6,4.4,i%5?'#6fa3b8':'#ffe9a8');const f=Math.max(2,Math.round((H-5)/5)),N=n*1.5|0||1;for(let j=0;j<=f;j++)for(let i=-1;i<N;i++){const a=(i+(j%2?.5:0))/N,b=a+1/N,m=(a+b)/2,z=5+(H-5)*j/f,h=(H-5)/f,L=(u,w)=>q(Math.max(0,Math.min(1,u)),Math.max(5,Math.min(H,w))),k=(i*7+j*5+20)%9;o+=poly([L(a,z),L(m,z-h),L(b,z),L(m,z+h)],k<2?C[0]:k<3?C[1]:['#eef3f5','#dfe7eb','#f8fafb'][k%3],'stroke="#aebbc2" stroke-width=".35"')}o+=R(0,1,H-.9,H+.6,'#fff')}
 else if(t==='bande'){o+=R(0,1,0,H,'#efe9db');const z=[.34,.52,.6,.78];o+=R(0,1,H*z[0],H*z[1],C[0])+R(0,1,H*z[2],H*z[3],/^#fff/i.test(C[1])?'#d9d3c4':C[1]);for(let i=0;i<n;i++){const a=i/n,w=1/n;o+=R(a,a+w*.14,0,H,'#d9d1bd')+R(a+w*.3,a+w*.85,0,Math.min(5,H*.28),'#4a4438');if(i%2)o+=poly([q(a+w*.14,H*.3),q(a+w,H*.52),q(a+w,H*.52+1.6),q(a+w*.14,H*.3+1.6)],'#c9c0a9')+poly([q(a+w*.14,H*.8),q(a+w,H*.55),q(a+w,H*.55+1.6),q(a+w*.14,H*.8+1.6)],'#c9c0a9')}o+=R(0,1,H-1.3,H+.5,'#fff')}
 else if(t==='sabbia'){o+=R(0,1,0,H,'#e4cfa4')+R(0,1,0,4.6,'#5a4a37');for(let i=0;i<n;i++)o+=R((i+.1)/n,(i+.42)/n,0,3.9,'#8fc3d6')+R((i+.56)/n,(i+.88)/n,0,3.9,'#8fc3d6');const f=Math.max(1,Math.round((H-5)/4.2)),N=n*2;for(let j=0;j<f;j++)for(let i=0;i<N;i++){const z=5+(H-6)*j/f,h=(H-6)/f,a=i/N,b=(i+1)/N,m=(a+b)/2;o+=poly([q(a,z),q(b,z),q(m,z+h)],['#c9a86c','#d8bb84','#f0dfba'][(i+j)%3])+poly([q(m,z+h*.12),q(b-(b-a)*.25,z+h*.1),q(m,z+h*.62)],'#8c6f42','opacity=".5"')}o+=R(0,1,H-1.2,H+.7,'#fff6df')}
 else if(t==='lamiera'){o+=R(0,1,0,H,'#8c3b2e')+R(0,1,0,1.4,'#7d868a');for(let i=0;i<n*5;i++)o+=line([q(i/n/5,1.4),q(i/n/5,H)],i%2?'#7a3126':'#a04a3a',.5);for(let i=0;i<n;i+=2)o+=R((i+.2)/n,(i+.8)/n,0,3,'#f1efe6')+R((i+.26)/n,(i+.74)/n,0,2.6,'#3a4a55');o+=R(0,1,H-1.2,H+.4,'#f1efe6')}
 else if(MURI[t]){for(let i=0;i<n;i++)o+=MURI[t]((a,z)=>q((i+a)/n,z),H,i)}
 else return null;
 return o+(ch?'':R(0,1,0,H,'#0b1420','opacity=".16"'))+R(0,1,0,Math.min(5,H*.4),'url(#omb)')}
/* materiali di un settore: legno e mattoni in piccolo, intonaco, poi cemento */
const mat=k=>S.l[k].r>1?2:base(k)<1500?0:1;
const MUR=[['url(#stmat)','#8d4a30'],['#e6d9bb','#bba984'],['#ecd9ae','#bf9d68']];
function misura(k){const l=S.l[k],f=base(k)/L[k].m[0],lf=k==='d'&&faseIn()>1?1:lim(1.8*Math.sqrt(f),.25,1),h=(k==='t'||k==='d'?PX:PY)*lf,D=Math.max(5.5,26*Math.pow(lim(f/lf,0,1),.7)),a=[{d:D0,D,z0:1.4,z1:1.4+D*.48}];
 if(l.r>1)a.push({d:D0+23,D:19,z0:18,z1:33});if(l.r>2)a.push({d:D0+39,D:20,z0:38,z1:55});if(k==='d'&&l.p&&l.r<2&&S.g0!==1&&faseIn()>1){const U=rialzo();a[0].D+=U*1.25;a[0].z0+=U;a[0].z1+=U*1.27}return{h,a,out:a[a.length-1].d+a[a.length-1].D,top:a[a.length-1].z1}}
function gradoni(cv,g,seat,fill,seme,mt){const n=Math.max(3,Math.round(g.D/(mt===2?3.1:2.7))),z=i=>g.z0+(g.z1-g.z0)*i/n,d=i=>g.d+g.D*i/n;let o='';
 o+=poly(cv(d(0),g.z0),'none')+poly(cv(d(0),Math.max(0,g.z0-1.5)).concat(cv(d(0),g.z0).reverse()),mt?/^#fff/i.test(S.c[1])?'#e9ece8':S.c[1]:'#7a4a26');
 const G=mt===2?.55:1; /* nelle arene, viste da lontano, il pubblico è più tenue: i colori restano puliti */
 o+=poly(cv(d(0),g.z0).concat(cv(d(n),g.z1).reverse()),seat?S.c[0]:mt?'#858b87':'#6f4524')+(seat?poly(cv(d(0),g.z0).concat(cv(d(n),g.z1).reverse()),'#000','opacity=".22"'):'');
 for(let i=0;i<n;i++){const r=cv(d(i+.55),z(i+.55)),st=seat?(i===n-1?S.c[1]:S.c[0]):mt?(i%2?'#bcc0ba':'#a9aea8'):(i%2?'#c08a52':'#a87343');o+=line(r,st,1.6);
  if(fill>.03&&i<n-(seat?1:0)){const g1=(.9/fill-.9+.12)*(mt===2?1.6:1),s2=(g1*2+1).toFixed(2);o+=line(r,['#f4e3d0','#2b3038','#f7f7f4'][(i+seme)%3],1.2,`opacity="${G}" stroke-dasharray="1 ${s2}" stroke-dashoffset="${((i*1.7+seme)%5).toFixed(1)}"`);if(mt<2)o+=line(r,i%2?S.c[0]:'#d8a47f',1.35,`stroke-dasharray="1 ${s2}" stroke-dashoffset="${((i*1.7+seme)%5+1+g1).toFixed(2)}"`)}}
 return o}
function bandiere(k,m){let o='';const n=Math.max(2,Math.round(m.h/9));for(let i=0;i<=n;i++){const u=-m.h+2*m.h*i/n,z=m.top+(S.l[k].c?8:0),[a,b]=pt(k,u,m.out,z+5).split(',').map(Number);o+=line([pt(k,u,m.out,z),pt(k,u,m.out,z+5)],'#5b4636',.5)+`<path d="M${a} ${b}q2 -1.2 3.6 0t3.6 0v2.5q-2 1.2 -3.6 0t-3.6 0z" fill="${S.q[i%2]}" stroke="#0003" stroke-width=".2"/>`}return o}
function lato(k){const l=S.l[k],sel=S.sel===k||S.sel==='c'&&(k==='o'||k==='e'),m=misura(k),mt=mat(k),cv=(d,z)=>[pt(k,-m.h,d,z),pt(k,m.h,d,z)],ha=k==='t'||k==='d'?PX:PY;let o='';
 if(!l.p&&!S.segni)return'';
 if(!l.p){const[a,b]=pt(k,0,D0+3.5,0).split(',').map(Number);return`<g data-l="${k}">${poly([pt(k,-ha*.6,D0,0),pt(k,ha*.6,D0,0),pt(k,ha*.6,D0+7,0),pt(k,-ha*.6,D0+7,0)],'#ffffff2e',`stroke="${sel?'#FFD23F':'#fff'}" stroke-width=".8" stroke-dasharray="2.5 2"`)}<circle cx="${a}" cy="${b}" r="4.4" fill="#fff"/><path d="M${a-2.3} ${b}h4.6M${a} ${b-2.3}v4.6" stroke="#2f5a34" stroke-width="1.2"/></g>`}
 o+=poly([pt(k,-m.h,D0,0),pt(k,m.h,D0,0),pt(k,m.h,m.out,0),pt(k,-m.h,m.out,0)].map((p,i)=>{const[a,b]=p.split(',').map(Number);return(a+m.top*.7)+','+(b+m.top*.12)}),'#1d2b16','opacity=".3"');
 
 m.a.forEach((g,i)=>{o+=gradoni(cv,g,l.s,pieno(k,i),i+k.charCodeAt(0),mt);
  for(let x=-m.h+11;x<m.h-4;x+=13)o+=line([pt(k,x,g.d,g.z0),pt(k,x,g.d+g.D,g.z1)],mt?'#e0e3dd':'#dcb98a',mt===2?.6:.9,mt===2?'opacity=".6"':'');
  if(k==='t'&&i===0&&S.x.sui){const w=m.h*S.x.sui/4,q=g.d+g.D;o+=poly([pt(k,-w,q,g.z1+.4),pt(k,w,q,g.z1+.4),pt(k,w,q,g.z1+4),pt(k,-w,q,g.z1+4)],'#FFE39A','stroke="#3b4148" stroke-width=".6"');for(let x=-w;x<w;x+=5)o+=line([pt(k,x,q,g.z1+.4),pt(k,x,q,g.z1+4)],'#3b4148',.5)}
  if(S.g&&mt){for(let x=-m.h+17.5;x<m.h-8;x+=26){const d=g.d+g.D*.42,z=g.z0+(g.z1-g.z0)*.42;o+=poly([pt(k,x-1.6,d,z),pt(k,x+1.6,d,z),pt(k,x+1.6,d+g.D*.12,z+3),pt(k,x-1.6,d+g.D*.12,z+3)],'#20282b')+line([pt(k,x-1.8,d+g.D*.12,z+3.2),pt(k,x+1.8,d+g.D*.12,z+3.2)],'#e9ece8',.7)}
   if(k==='t'&&l.s&&i===0&&S.sigla&&m.h>30){const te=l.c||S.x.tet,ba=te?.08:.2,d=g.d+g.D*ba,z=g.z0+(g.z1-g.z0)*ba,[a,b]=pt(k,0,d,z).split(',').map(Number),[a2,b2]=pt(k,0,d+1,z+(g.z1-g.z0)/g.D).split(',').map(Number),h=Math.min(g.D*(te?.36:.6),m.h*2*.72/posL(S.sigla,1).w);o+=`<text transform="matrix(${CT.toFixed(3)} ${(ST*KY).toFixed(3)} ${(a-a2).toFixed(3)} ${(b-b2).toFixed(3)} ${a} ${b})" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" letter-spacing="2" font-size="${h}" fill="${chiara(S.c)}" opacity=".9">${S.sigla}</text>`}}
  /* fianco */
  o+=poly([pt(k,m.h,g.d,i?g.z0-3:0),pt(k,m.h,g.d,g.z0),pt(k,m.h,g.d+g.D,g.z1),pt(k,m.h,g.d+g.D,i?g.z1-7:0)],T().muro?{mattoni:'#a2523f',cemento:'#aaa9a0',pannelli:'#b9c6cd',bande:'#e2dac6',sabbia:'#cdb27c',lamiera:'#7a3126'}[T().muro]:k==='o'||k==='e'?MUR[mt][0]:MUR[mt][1])+line([pt(k,m.h,g.d,g.z0),pt(k,m.h,g.d+g.D,g.z1)],mt?'#f3efe2':'#dcb98a',.9)});
 /* parete esterna, solo dei lati verso chi guarda */
 const fa=(k==='d'||k==='e')&&facciata((t,z)=>pt(k,(k==='e'?1:-1)*(m.h-2*m.h*t),m.out,z),2*m.h,m.top,k==='d');if(fa){o+=fa;if(k==='d'&&S.nome.length&&m.top>7&&faseIn()<2){const h=Math.min(6,3.4*m.h/S.nome.length,m.top*.4),w=h*S.nome.length*.32+2,z=m.top*.62;o+=poly([pt(k,-w,m.out,z-1.2),pt(k,w,m.out,z-1.2),pt(k,w,m.out,z+h*.95),pt(k,-w,m.out,z+h*.95)],'#10181d')+scritta(0,PY+m.out,z,S.nome,h,'#fff')}}
 else if(k==='d'||k==='e'){o+=poly(cv(m.out,m.top).concat(cv(m.out,0).reverse()),MUR[mt][k==='e'?1:0]);
  if(mt)for(let x=-m.h+4;x<m.h-1;x+=8){o+=poly([pt(k,x,m.out,0),pt(k,x+4.4,m.out,0),pt(k,x+4.4,m.out,Math.min(m.top*.5,6)),pt(k,x+2.2,m.out,Math.min(m.top*.64,7.6)),pt(k,x,m.out,Math.min(m.top*.5,6))],k==='e'?'#5b5548':'#6d6657');for(let z=11;z<m.top-6;z+=8)o+=poly([pt(k,x-.6,m.out,z),pt(k,x+5,m.out,z),pt(k,x+5,m.out,z+3.4),pt(k,x-.6,m.out,z+3.4)],'#4b6472')}
  else for(let x=-m.h;x<=m.h+.1;x+=m.h/3)o+=line([pt(k,x,m.out,0),pt(k,x,m.out,m.top)],'#6e3621',1.1);
  o+=poly(cv(m.out,m.top+.6).concat(cv(m.out,m.top-(mt?1.8:.7)).reverse()),mt?S.c[0]:'#dcb98a');
  if(k==='d'&&mt===2&&faseIn()<2){const h=Math.min(7,3.6*m.h/S.nome.length),w=h*S.nome.length*.3+2,z=m.top*.5+3.2;o+=poly([pt(k,-w,m.out,z-1.6),pt(k,w,m.out,z-1.6),pt(k,w,m.out,z+h),pt(k,-w,m.out,z+h)],'#2b3338')+scritta(0,PY+m.out,z,S.nome,h,'#fff')}}
 if(l.c&&!S.x.tet)o+=tetto(cv,m,mt,k,()=>{let s='';for(let x=-m.h;x<=m.h+.1;x+=m.h/(mt?4:8))s+=line([pt(k,x,m.out+1.5,m.top+6),pt(k,x,m.out-(m.out-D0)*.7,m.top+8)],mt?'#fff':'#7b3f22',.7);return s});
 if((mt<2||S.x.neg>2)&&!S.x.tet)o+=bandiere(k,m);if(S.x.bar>2&&(k==='t'||k==='o')){const g=m.a[0],d=g.d+g.D,z=g.z1+.4;for(const u of k==='t'?[-.92,.92]:[-.6,.1,.75])o+=ristoroTribune((a,h)=>pt(k,m.h*u+(k==='o'?-a:a),d,z+h))}
 if(sel)o+=poly([pt(k,-m.h,D0,0),pt(k,m.h,D0,0),pt(k,m.h,m.out,m.top),pt(k,-m.h,m.out,m.top)],'none','stroke="#FFD23F" stroke-width="1.5" stroke-linejoin="round"');
 if(incorso(k))o+=gru(pt(k,m.h*.45,m.out+3,0));
 return`<g data-l="${k}">${o}</g>`}
function tetto(cv,m,mt,k,co){const R=T().tetto;if(R){const v=k==='d'||k==='e'||k==='a',Q=m.out-(m.out-D0)*(R==='corto'?.5:.78);let o='';
  if(R==='spiovente'){const A=cv(m.out+1.5,m.top+4.5),B=cv(Q,m.top+8.5),C=cv(Q,m.top+6.3),n=14;if(k!=='a')for(const i of[0,1])o+=line([cv(m.out,m.top)[i],A[i]],'#3b454c',1.2);o+=poly(A.concat(B.slice().reverse()),'#5d6a73',`fill-opacity="${v?.42:.97}"`);if(k!=='a')for(let i=1;i<n;i++){const f=(p,q2)=>{const[a,b]=p.split(',').map(Number),[c,d]=q2.split(',').map(Number);return(a+(c-a)*i/n)+','+(b+(d-b)*i/n)};o+=line([f(A[0],A[1]),f(B[0],B[1])],'#46525a',.6,v?'opacity=".5"':'')}
   if(!v&&k!=='a')for(let i=0;i<=5;i++){const f=(p,q2)=>{const[a,b]=p.split(',').map(Number),[c,d]=q2.split(',').map(Number);return(a+(c-a)*i/5)+','+(b+(d-b)*i/5)};o=line([f(...cv(Q+4,m.top*.45)),f(...cv(Q+4,m.top+7.5))],'#cfd6da',.8)+o}
   return o+poly(B.concat(C.slice().reverse()),S.c[0],v?'fill-opacity=".85"':'')+line(B,'#fff',.6)}
  if(R==='membrana'){const A=cv(m.out+2,m.top+5),B=cv(Q,m.top+9);o+=poly(A.concat(B.slice().reverse()),'#f7fafb',`fill-opacity="${v?.38:.9}" stroke="#c9d4da" stroke-width=".5"`);if(k!=='a'){const n=7,f=(p,i)=>{const[a,b]=p[0].split(',').map(Number),[c,d]=p[1].split(',').map(Number);return[a+(c-a)*i/n,b+(d-b)*i/n]};for(let i=0;i<=n;i++){const a=f(A,i),b=f(B,i);o+=line([a+'',b+''],v?'#fff':'#b9c6cd',.8);if(i%2===(n%2?0:1)||1){const h=k==='d'?9:11;o+=line([a+'',a[0]+','+(a[1]-h)],'#e9eef0',1.1)+line([a[0]+','+(a[1]-h),b+''],'#e9eef0',.35)}}}
   return o+line(B,'#fff',1.4)+line(A,S.c[0],1.6)}
  if(R==='mensola'){const A=cv(m.out+1,m.top+5),B=cv(Q,m.top+7),C=cv(Q,m.top+5.4);return poly(A.concat(B.slice().reverse()),'#c9c8be',`fill-opacity="${v?.4:.96}"`)+poly(B.concat(C.slice().reverse()),'#8f8e85',v?'fill-opacity=".6"':'')+co().replace(/#fff/g,'#aaa99f')+line(B,'#e9e8df',.8)}
 }const q=m.out-(m.out-D0)*.7,a=cv(m.out+1.5,m.top+6),b=cv(q,m.top+8),v=k==='d'||k==='e'||k==='a';let o='';
 if(k!=='a')for(const i of[0,1])o+=line([cv(m.out,m.top)[i],a[i]],mt?'#e9ece8':'#6b4a2c',1); /* sospeso: lo regge solo il bordo esterno */
 return o+poly(a.concat(b.slice().reverse()),mt?'#eef2f0':'#B5623A',`fill-opacity="${mt?(k==="d"&&S.l.d.r>1?.22:.5):v?.6:.86}"`)+co()+line(b,mt?'#fff':'#dba06f',1.3)+line(a,mt?S.c[0]:'#7b3f22',1.3)}
/* copertura totale: un anello solo sopra tutte le tribune, aperto sul campo. Davanti è quasi trasparente, per lasciar vedere il gioco */
function anello(m){const G=[],giro=(q,A,C,inv)=>{for(let i=0;i<=8;i++){const a=(inv?8-i:i)/8*Math.PI/2,t=a/(Math.PI/2),f=q[0]*Math.sin(a)*ST+q[1]*Math.cos(a)*CT;G.push({p:(d,z)=>pa(q,a,d,z),o:m[A].out*(1-t)+m[C].out*t,h:m[A].top*(1-t)+m[C].top*t,f})}},
  dritto=(k,s,f)=>{const ha=k==='t'||k==='d'?PX:PY;for(let i=1;i<8;i++){const u=s*ha*(i/4-1);G.push({p:(d,z)=>pt(k,u,d,z),o:m[k].out,h:m[k].top,f})}};
 dritto('t',1,-1);giro(AN[0],'t','e');dritto('e',1,ST);giro(AN[2],'d','e',1);dritto('d',-1,1);giro(AN[3],'d','o');dritto('o',-1,-ST);giro(AN[1],'t','o',1);G.push(G[0]);
 const E=g=>g.p(g.o+1.5,g.h+6),I=g=>g.p(D0+3,g.h+10);let o='';
 for(let i=0;i<G.length-1;i++){const a=G[i],b=G[i+1],f=(a.f+b.f)/2;o+=poly([E(a),E(b),I(b),I(a)],'#eef2f0',`fill-opacity="${f>.45?.14:f>-.2?.3:.55}"`)}
 for(const g of G)o+=line([E(g),I(g)],'#fff',.6,g.f>.45?'opacity=".55"':'')+line([g.p(g.o,g.h),E(g)],'#e9ece8',.8);
 return`<g pointer-events="none">${o}${line(G.map(I),'#fff',1.5)}${line(G.map(E),S.c[0],2.2)}</g>`}
/* torre cilindrica a fasce, come a San Siro: solo con il terzo anello su tutti i lati */
function torre(x,y,h){const R=6.5,[a,b]=P(x,y,0).split(',').map(Number),t=b-h*KZ,e=R*KY;P(x-R,y,h);P(x+R,y,h);let o=`<path d="M${a-R} ${b}V${t}h${2*R}V${b}a${R} ${e} 0 0 1 ${-2*R} 0z" fill="#ecd9ae"/><path d="M${a+R*.3} ${b+e*.95}V${t}H${a+R}V${b}a${R} ${e} 0 0 1 ${-R*.7} ${e*.95}z" fill="#bf9d68"/>`;
 for(let z=5;z<h-1;z+=5){const v=b-z*KZ;o+=`<path d="M${a-R} ${v}a${R} ${e} 0 0 0 ${2*R} 0" fill="none" stroke="#7d6a48" stroke-width=".9"/>`}
 return o+`<ellipse cx="${a}" cy="${t}" rx="${R}" ry="${e}" fill="#d8d3c4" stroke="${S.c[0]}" stroke-width="1.2"/>`}
function gru(p){const[x,y]=p.split(',').map(Number);return`<g stroke="#F2A900" stroke-width="1.3" fill="none"><path d="M${x} ${y}v-46M${x-12} ${y-40}h40M${x} ${y-46}l-12 6M${x} ${y-46}l28 6"/><path d="M${x+22} ${y-40}v17" stroke-width=".6"/></g><rect x="${x-14}" y="${y-42}" width="5" height="5" fill="#5b615c"/><rect x="${x+19}" y="${y-23}" width="6" height="3" fill="#B2442E"/>`}
/* archi e finestre sul muro curvo dell'angolo, come sui lati */
function arco(q,a,b,m){const c=t=>a+(b-a)*t,h=Math.min(m.top*.5,6);let o=poly([pa(q,c(.2),m.out,0),pa(q,c(.75),m.out,0),pa(q,c(.75),m.out,h),pa(q,c(.475),m.out,h*1.27),pa(q,c(.2),m.out,h)],'#6d6657');for(let z=11;z<m.top-6;z+=8)o+=poly([pa(q,c(.12),m.out,z),pa(q,c(.83),m.out,z),pa(q,c(.83),m.out,z+3.4),pa(q,c(.12),m.out,z+3.4)],'#4b6472');return o}
function angolo(q){const l=S.l.a;if(!l.p)return'';const A=misura(q[2]),C=misura(q[3]),n=Math.min(A.a.length,C.a.length),v=[];let o='';for(let i=0;i<=8;i++)v.push(i/8*Math.PI/2);
 const seg=i=>(d01,z01)=>v.map((a,j)=>{const t=j/8,g=A.a[i],h=C.a[i];return pa(q,a,(g.d+g.D*d01)*(1-t)+(h.d+h.D*d01)*t,(g.z0+(g.z1-g.z0)*z01)*(1-t)+(h.z0+(h.z1-h.z0)*z01)*t)});
 for(let i=0;i<n;i++){const g=A.a[i],s=seg(i);o+=gradoni((d,z)=>s((d-g.d)/g.D,(z-g.z0)/(g.z1-g.z0)),g,l.s,pieno('a',i),i+2,Math.max(1,mat(q[2])))}
 const g=A.a[n-1],m={out:g.d+g.D,top:g.z1};
 if(q[0]>0||q[1]>0)v.slice(0,-1).forEach((a,j)=>{const b=v[j+1],w=(a+b)/2,k=w/(Math.PI/2),hc=C.a[n-1],m={out:(g.d+g.D)*(1-k)+(hc.d+hc.D)*k,top:g.z1*(1-k)+hc.z1*k},nx=q[0]*Math.sin(w),ny=q[1]*Math.cos(w);if(nx*ST+ny*CT>0){const F=facciata((t,z)=>pa(q,a+(b-a)*(q[0]*q[1]>0?1-t:t),m.out,z),m.out*.2+4,m.top,nx*CT-ny*ST<=.5);o+=F||poly([pa(q,a,m.out,m.top),pa(q,b,m.out,m.top),pa(q,b,m.out,0),pa(q,a,m.out,0)],MUR[Math.max(1,mat(q[2]))][nx*CT-ny*ST>.5?1:0])+arco(q,a,b,m)+line([pa(q,a,m.out,m.top-1),pa(q,b,m.out,m.top-1)],S.c[0],2)}});
 if(l.c&&!S.x.tet)o+=tetto((d,z)=>v.map(a=>pa(q,a,d,z)),m,1,'a',()=>'');
 if(S.sel==='a'||S.sel==='c')o+=line(v.map(a=>pa(q,a,m.out,m.top)),'#FFD23F',1.6)+line(v.map(a=>pa(q,a,D0,0)),'#FFD23F',1.6);
 return`<g data-l="a">${o}${incorso('a')?gru(pa(q,.8,m.out+2,0)):''}</g>`}
function campo(ru,q){const br=q<2;const ma=T().con&&T().con.pista?1.2:6;let c=''+poly([P(-PX-ma,-PY-ma),P(PX+ma,-PY-ma),P(PX+ma,PY+ma),P(-PX-ma,PY+ma)],br?'#6f9a48':q<3?'#4a8a41':'#2f7437');const v=br?['#7fae50','#76a54a']:q<3?['#5aa84e','#4f9a46']:['#43a04e','#38893f'];
 for(let i=0;i<10;i++)c+=poly([P(-PX+i*10.5,-PY),P(-PX+i*10.5+10.5,-PY),P(-PX+i*10.5+10.5,PY),P(-PX+i*10.5,PY)],v[i%2]);
 if(S.g){c+=poly([P(-PX-ma,-PY-ma),P(PX+ma,-PY-ma),P(PX+ma,PY+ma),P(-PX-ma,PY+ma)],'url(#erba)')+poly([P(-PX,-PY),P(PX,-PY),P(PX,PY),P(-PX,PY)],'url(#luce)')}
 const w='stroke="#fff" stroke-width=".7" fill="none"',giro=(x,y,r,f,e)=>{const a=[];for(let i=0;i<=24;i++)a.push(P(x+r*Math.cos(i/24*6.283)*(1+(e||0)*Math.sin(i*2.4)),y+r*(e?1.5:1)*Math.sin(i/24*6.283)*(1+(e||0)*Math.cos(i*1.7))));return f?poly(a,f,'opacity=".55"'):line(a,'#fff',.7)},rt=(x,h,d)=>line([P(x,-h),P(x+d,-h),P(x+d,h),P(x,h)],'#fff',.7);
 if(q>2)for(let i=0;i<7;i++)if(i%2)c+=poly([P(-PX,-PY+i*9.714),P(PX,-PY+i*9.714),P(PX,-PY+i*9.714+9.714),P(-PX,-PY+i*9.714+9.714)],'#fff','opacity=".07"');
 if(br)c+=giro(-PX+5,0,5,'#b08d55',.2)+giro(PX-5,0,5,'#b08d55',.2)+giro(0,1,4,'#b08d55',.25)+giro(-20,-PY+5,4,'#a59a55',.3)+giro(24,14,3.5,'#a59a55',.3);
 c+=poly([P(-PX,-PY),P(PX,-PY),P(PX,PY),P(-PX,PY)],'none','stroke="#fff" stroke-width=".7"')+line([P(0,-PY),P(0,PY)],'#fff',.7)+giro(0,0,9.15)+rt(-PX,20,16.5)+rt(PX,20,-16.5)+rt(-PX,9,5.5)+rt(PX,9,-5.5);
 for(const s of[-1,1])c+=poly([P(s*PX,-3.7),P(s*PX,-3.7,2.6),P(s*(PX+2.4),-3.7,0)],'#fff6')+poly([P(s*PX,-3.7,2.6),P(s*PX,3.7,2.6),P(s*(PX+2.4),3.7),P(s*(PX+2.4),-3.7)],'#fff6')+line([P(s*PX,-3.7),P(s*PX,-3.7,2.6),P(s*PX,3.7,2.6),P(s*PX,3.7)],'#fff',1);
 for(const x of[-PX,PX])for(const y of[-PY,PY])c+=line([P(x,y),P(x,y,2.4)],'#fff',.4)+poly([P(x,y,2.4),P(x+1.6,y,2),P(x,y,1.5)],'#e3341f');
 /* panchine e bordo campo */
 if(ma>2)for(const x of[-17,9])c+=box(x,-PY-5.2,8,1.8,2,ru?'#c08a52':'#cfe3ea','#6b4a2c',S.c[0]);
 if(ru)c+=staccionata(-PX-4,PX+4,-PY-6,'#f3ead2');else if(ma>2){for(let i=0;i<13;i++)c+=fin(-PX+i*8.1,-PY-6,0,7.8,1.5,[S.c[0],'#fff','#F2C200','#1B2F5B'][i%4])}
 return`<g data-e="cam">${c}</g>`}
/* piano verticale girato: g = angolo rispetto al lato lungo; dentro si disegna in metri, x lungo il piano e y in giù */
const piano=(x,y,z,g,c)=>{const[a,b]=P(x,y,z).split(','),p=Math.cos(g),t=Math.sin(g);return`<g transform="matrix(${(p*CT-t*ST).toFixed(3)} ${((p*ST+t*CT)*KY).toFixed(3)} 0 ${KZ} ${a} ${b})">${c}</g>`};
/* luci: 1 lampioni di legno, 2 fari su palo, 3 torri, 4 torri da TV con l'alone. Guardano il centro del campo: quelle davanti si vedono da dietro */
function luce(x,y,h,q,z0){const[a,b]=P(x,y,h).split(',').map(Number),dietro=y>0,g=x*y>0?-.75:.4,R=q>3?3:2,C=q<2?2:q>3?4:3,n=q<3?1:R,w=C*3.6+.8,A=n*3.6+.8;let c='';
 P(x,y,h+A+2);
 if(dietro){c=`<rect x="${-w/2}" y="${-A}" width="${w}" height="${A}" rx=".5" fill="${q<2?'#5b3f26':'#3f484d'}"/><path d="M${-w/2} ${-A}h${w}" stroke="#fff3b8" stroke-width=".9"/>`;for(let i=0;i<C;i++)for(let k=0;k<n;k++)c+=`<rect x="${-w/2+.9+i*3.6}" y="${-A+1.1+k*3.6}" width="2.6" height="2.4" rx=".4" fill="${q<2?'#7a5636':'#69757b'}"/>`;c+=`<path d="M0 0V${-A}" stroke="#8d979b" stroke-width="1"/>`}
 else{c=`<rect x="${-w/2}" y="${-A}" width="${w}" height="${A}" rx=".5" fill="${q<2?'#6b4a2c':'#59636a'}"/>`;for(let i=0;i<C;i++)for(let k=0;k<n;k++)c+=`<circle cx="${-w/2+2.2+i*3.6}" cy="${-A+2.2+k*3.6}" r="1.4" fill="#fff3b8"/>`}
 const al=q>3?`<ellipse cx="${a+(dietro?(x<0?4:-4):0)}" cy="${b-A*KZ/2-(dietro?3:0)}" rx="${w*.8}" ry="${A*.85}" fill="#fff8cf" opacity=".4"/>`:'';
 return`<g data-e="luc"><rect x="${a-9}" y="${b-10}" width="18" height="${Math.max(20,(h-z0)*KZ+12)}" fill="#fff" fill-opacity="0"/>${al}${line([P(x,y,z0),P(x,y,h)],q<2?'#6b4a2c':'#7d868a',q<2?1:q>3?2:1.4)}${piano(x,y,h,g,c)}</g>`}
/* bordo interno del tetto del lato k: [distanza dal campo, altezza] */
const gronda=(k,m)=>S.x.tet?[D0+3,m[k].top+10]:[m[k].out-(m[k].out-D0)*.7,m[k].top+8];
/* luci sotto il bordo del tetto, al posto dei pali. Quelle davanti e a destra si vedono da dietro */
function filaLuci(k,m,q){const[d,z]=gronda(k,m),n=[0,4,6,8,12][q],h=m[k].h*.94,v=k==='t'||k==='o';let o='';
 for(let i=0;i<n;i++){const[a,b]=pt(k,-h+2*h*(i+.5)/n,d,z).split(',').map(Number);if(q>3)o+=`<circle cx="${a}" cy="${b+1.6}" r="4.6" fill="#fff8cf" opacity=".33"/>`;
  o+=`<rect x="${a-2}" y="${b+.1}" width="4" height="3" rx=".6" fill="#3f484d"/>`+(v?`<circle cx="${a-.9}" cy="${b+1.6}" r=".85" fill="#fff3b8"/><circle cx="${a+.9}" cy="${b+1.6}" r=".85" fill="#fff3b8"/>`:`<path d="M${a-1.8} ${b+.4}h3.6" stroke="#fff3b8" stroke-width=".9"/>`)}
 return`<g data-e="luc">${line([pt(k,-h,d,z-1),pt(k,h,d,z-1)],'#fff',11,'stroke-opacity="0"')}${o}</g>`}
/* tabellone in diagonale nell'angolo, rivolto al campo. n = -1 a sinistra, 1 a destra; z = altezza del bordo su cui poggia, o del tetto a cui è appeso */
function tab(n,x,y,z,appeso,ru,i){const h=6+Math.max(1,i)*2,b=h*2,g=n<0?-.6:.35,p=Math.cos(g)*b/3,t=Math.sin(g)*b/3,c=ru?'#6b4a2c':'#59636a',v=appeso?z-h-2:z+(z?3:6);
 if(!i&&!S.segni)return'';
 if(!i&&!z)return vuoto('tab',x,y,'TABELLONE');
 const[a,w]=P(x,y,v+h/2).split(',').map(Number);P(x,y,v+h+3);const area=`<rect x="${a-11}" y="${w-11}" width="22" height="22" fill="#fff" fill-opacity="0"/>`;
 if(!i)return`<g data-e="tab">${area}<circle cx="${a}" cy="${w}" r="3.6" fill="#fff" opacity=".85"/><path d="M${a-1.9} ${w}h3.8M${a} ${w-1.9}v3.8" stroke="#2f5a34" stroke-width="1"/><text x="${a}" y="${w+7.5}" text-anchor="middle" font-family="Oswald,sans-serif" font-size="3.6" fill="#2b3328">TABELLONE</text></g>`;
 const e=appeso?[v+h,z]:[z,v],pali=[-1,1].map(s=>line([P(x+s*p,y+s*t,e[0]),P(x+s*p,y+s*t,e[1])],c,appeso?.8:1.3)).join('');
 return`<g data-e="tab">${area}${pali}${piano(x,y-1,v,g,`<rect x="${-b/2}" y="${-h}" width="${b}" height="${h}" fill="${ru?'#a87343':'#3b4148'}"/>`)}${piano(x,y,v,g,`<rect x="${-b/2}" y="${-h}" width="${b}" height="${h}" fill="${ru?'#2f4a3a':'#0b120e'}" stroke="${ru?'#a87343':'#59636a'}" stroke-width=".9"/><text y="${-h*.2}" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="${h*.8}" fill="${ru?'#f7f7ee':'#FFD23F'}">${S.segni===0?'0-0':'2-1'}</text>`)}</g>`}
/* segnalino su ciò che si può migliorare: segni = {elemento o lato: "si" si può migliorare, anche se oggi mancano soldi o requisiti, "lav" lavori in corso}; niente segno = già al massimo */
function segno(k,p){const v=S.segni[k];if(!v)return'';const[a,b]=p.split(',').map(Number),f={si:'#0B7A4B',lav:'#E08A00'}[v],R=4.3;
 return`<g data-${L[k]?'l':'e'}="${k}"><circle cx="${a}" cy="${b}" r="8" fill="#fff" fill-opacity="0"/><circle cx="${a}" cy="${b}" r="${R}" fill="${f}" stroke="#fff" stroke-width="1.1"/><path d="${v==='lav'?`M${a-1.7} ${b-2}h3.4l-3.4 4h3.4z`:`M${a} ${b+2.3}v-4.4M${a-2} ${b-.2}l2 -2.1l2 2.1`}" fill="none" stroke="#fff" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></g>`}
function segnalini(m,yS,q,bordo,tb){const o=[];
 for(const k of['t','d','o','e']){const g=m[k].a[0];if(S.l[k].p)o.push(segno(k,pt(k,m[k].h*(k==='t'?.5:k==='d'?(faseIn()===2?0:-.35):.3),g.d+g.D*.5,(g.z0+g.z1)/2)))}
 o.push(segno('a',S.l.a.p?pa(AN[0],.8,m.t.a[0].d+m.t.a[0].D*.5,(m.t.a[0].z0+m.t.a[0].z1)/2):P(PX+3,-PY-6,0)));
 o.push(segno('cam',P(0,0,0)));
 const cop=S.x.tet||S.l.t.p&&S.l.t.c;if(cop){const[d,z]=gronda('t',m);o.push(segno('luc',pt('t',-m.t.h*.35,d,z+1)))}else o.push(segno('luc',P(...q)));
 if(S.x.tab||S.l.a.p){const x=/data-e="tab"><rect x="([-\d.]+)" y="([-\d.]+)"/.exec(tb);if(x&&S.x.tab)o.push(segno('tab',(+x[1]+19)+','+(+x[2]+2)))}
 return o.join('')}
/* ===== stadi a conca: una curva di base e tutto il resto a distanza costante ===== */
const KC=80;
function curva(c){const Q=[];
 if(c.f==='ovale'){const n=c.n||2.3,s=(v)=>Math.sign(v)*Math.pow(Math.abs(v),2/n);for(let i=0;i<720;i++){const a=i/720*2*Math.PI;Q.push([c.a*s(Math.cos(a)),c.b*s(Math.sin(a))])}}
 else{const R=c.r,hx=c.hx,hy=c.hy||0;for(const[sx,sy,a0]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]){for(let i=0;i<=60;i++){const a=(a0+i/60)*Math.PI/2;Q.push([sx*hx+R*Math.cos(a),sy*hy+R*Math.sin(a)])}}}
 const NN=Q.map((v,i)=>{const a=Q[(i+Q.length-2)%Q.length],b=Q[(i+2)%Q.length],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/h,-(b[0]-a[0])/h]});const L=[0];for(let i=0;i<Q.length;i++){const j=(i+1)%Q.length,a=Q[i],b=Q[j];L.push(L[i]+Math.hypot(b[0]+30*NN[j][0]-a[0]-30*NN[i][0],b[1]+30*NN[j][1]-a[1]-30*NN[i][1]))}
 const tot=L[Q.length],V=[];for(let k=0,i=0;k<KC;k++){const t=k/KC*tot;while(L[i+1]<t)i++;const a=Q[i%Q.length],b=Q[(i+1)%Q.length],f=(t-L[i])/((L[i+1]-L[i])||1);V.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}
 return V.map((v,k)=>{const a=V[(k+KC-1)%KC],b=V[(k+1)%KC],dx=b[0]-a[0],dy=b[1]-a[1],h=Math.hypot(dx,dy),nx=dy/h,ny=-dx/h;return{k,x:v[0],y:v[1],nx,ny,f:nx*ST+ny*CT,l:nx*CT-ny*ST,a:Math.atan2(v[1],v[0]),passo:tot/KC}})}
const mix=(a,b,t)=>{const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
/* colore delle scritte sui sedili: bianco, o scuro se i sedili sono chiari */
const luma=c=>{const v=parseInt(c.slice(1),16);return((v>>16)*.3+(v>>8&255)*.59+(v&255)*.11)},chiara=c=>luma(c[0])<165?'#ffffff':luma(c[1])<120?c[1]:'#1c2428';
const LAR=c=>c===' '?.3:/[IÍİ'.]/.test(c)?.3:/[MW]/.test(c)?.84:/[JLEFT]/.test(c)?.56:.68;
const posL=(t,h)=>{let x=0;const o=[...t].map(c=>{const w=LAR(c)*h,m=x+w/2;x+=w+h*.06;return m});return{o:o.map(m=>m-x/2),w:x}};
function lungo(V,k0,u,d){const D=p=>[p.x+p.nx*d,p.y+p.ny*d];let k=k0,s=u<0?-1:1,r=Math.abs(u);for(let g=0;g<KC;g++){const a=V[(k+KC)%KC],b=V[(k+s+KC)%KC],A=D(a),B=D(b),l=Math.hypot(A[0]-B[0],A[1]-B[1]);if(l>=r){const f=r/(l||1),m=q=>a[q]+(b[q]-a[q])*f;return{x:m('x'),y:m('y'),nx:m('nx'),ny:m('ny')}}r-=l;k=(k+s+KC)%KC}return V[k0]}
/* tratti consecutivi dell'anello per cui vale una condizione: [indici], chiuso se vale ovunque */
function tratti(V,c){const ok=V.map(c);if(ok.every(Boolean))return[[...V.keys(),0]];const o=[];let s=ok.findIndex((v,i)=>v&&!ok[(i+KC-1)%KC]);if(s<0)return o;let r=null;for(let j=0;j<KC;j++){const i=(s+j)%KC;if(ok[i]){(r=r||[]).push(i)}else if(r){o.push(r);r=null}}if(r)o.push(r);return o.filter(x=>x.length>1)}
/* lato di ogni punto della curva: t, d, o, e; "a" = gli angoli, stretti: finché non si costruiscono restano quattro varchi */
function lati(V){const k=V.map(p=>Math.abs(p.ny)>=Math.abs(p.nx)?p.ny<0?'t':'d':p.nx<0?'o':'e'),v=k.map((x,i)=>{for(let j=-2;j<=1;j++)if(k[(i+j+KC)%KC]!==k[(i+j+1+KC)%KC])return 1;return 0});return V.map((p,i)=>({k:v[i]?'a':k[i],m:k[i]}))}
const VIC=q=>[q.ny<0?'t':'d',q.nx<0?'o':'e'];
/* anelli dallo stato dello stadio: G[anello][punto] = {d, D, z0, z1} o null, col = colore, nu = anello aggiunto dal manager sopra un progetto famoso */
function anelliDi(C,V,K){const G=[],RI=S.rif,l=S.l;
 const liscia=f=>{let a=V.map((p,i)=>f(K[i].m));for(let g=0;g<3;g++)a=a.map((v,i)=>(a[(i+KC-1)%KC]+v+a[(i+1)%KC])/3);return a};
 if(C.an){/* progetto famoso: le file in più allungano l'ultimo anello, gli anelli in più stanno sopra */
  const A=C.alt||(()=>1),ri=k=>RI?RI[k]:{p:l[k].p,r:l[k].r},piu=k=>Math.max(0,l[k].r-ri(k).r),
   al=liscia(k=>{let x=0;for(let i=0;i<ri(k).r;i++)x+=L[k].m[i];return 15*Math.max(0,Math.min(l[k].p,x)-ri(k).p)/L[k].m[0]});
  C.an.forEach(n=>G.push({n,g:V.map(p=>{if(n.se&&!n.se(p))return null;const a=A(p);return{d:n.d*a,D:n.D*a,z0:n.z0*a,z1:n.z1*a}})}));
  V.forEach((p,i)=>{for(let j=G.length-1;j>=0;j--){const g=G[j].g[i];if(g){if(al[i]>.2){const t=al[i]/g.D;g.z1+=(g.z1-g.z0)*t;g.D+=al[i]}break}}});
  const mx=Math.max(...['t','d','o','e'].map(piu));for(let j=0;j<mx;j++){const g=V.map((p,i)=>{const n=K[i].k==='a'?Math.min(...VIC(p).map(piu)):piu(K[i].k);if(n<=j)return null;for(let y=G.length-1;y>=0;y--){const b=G[y].g[i];if(b)return{d:b.d+b.D-3,D:15,z0:b.z1+4,z1:b.z1+15}}return null});G.push({n:{fc:(p,t)=>t>.86?'#ffffff':t<.2?S.c[1]:S.c[0]},nu:1,g})}
  return G}
 /* tipo comune: tutto dai posti di ogni lato */
 const pr=liscia(k=>l[k].p?Math.max(6.5,25*Math.pow(lim(base(k)/L[k].m[0],0,1),.7)):0),pc=['t','d','o','e'].some(k=>!l[k].p);
 const n=i=>{const k=K[i].k;return k==='a'?(l.a.p?Math.min(...VIC(V[i]).map(x=>l[x].p?l[x].r:0)):0):l[k].p?l[k].r:0};
 for(let j=0;j<3;j++){const g=V.map((p,i)=>{if(n(i)<=j)return null;const D=pc&&K[i].k!=='a'?Math.max(6.5,25*Math.pow(lim(base(K[i].m)/L[K[i].m].m[0],0,1),.7)):pr[i];return j===0?{d:0,D,z0:1.4,z1:1.4+D*.47}:j===1?{d:D-3,D:17,z0:4.5+D*.47,z1:16+D*.47}:{d:D+11,D:16,z0:20+D*.47,z1:32.5+D*.47}});if(g.some(Boolean))G.push({n:{fc:C.fc?(p,t)=>C.fc(p,t,j):undefined},g})}
 if(G.length===1&&faseIn()>1)V.forEach((p,i)=>{const g=G[0].g[i],u=rialzo()*Math.max(0,Math.min(1,(p.ny+.1)/.9));if(g){g.z0+=u;g.z1+=u*1.25;g.D+=u*1.1}});
 return G}
function conca(){const g=T(),C=g.con;if(C.muro)g.muro=C.muro;const V=curva(C.p),K=lati(V),q=(p,d,z)=>P(p.x+p.nx*d,p.y+p.ny*d,z),AN=anelliDi(C,V,K),
 U=V.map((p,i)=>{for(let j=AN.length-1;j>=0;j--)if(AN[j].g[i])return AN[j].g[i];return null}),
 U0=V.map((p,i)=>{let u=null;for(const x of AN)if(!x.nu&&x.g[i])u=x.g[i];return u}),
 rg=(r,d,z)=>r.map(i=>q(V[i],d,z)),su=(r,G,t,dz)=>r.map(i=>{const x=G.g[i];return q(V[i],x.d+x.D*t,x.z0+(x.z1-x.z0)*t+(dz||0))}),
 iV=p=>p.k,out=p=>p.k===undefined?0:U[iV(p)]?U[iV(p)].d+U[iV(p)].D+1:1,top=p=>p.k===undefined?0:U[iV(p)]?U[iV(p)].z1:1.5,F=S.F,L2=S.l,sed=i=>L2[K[i].k==='a'?'a':K[i].k].s||L2[K[i].m].s;
 let sotto='',o='',dav='';
 /* pista d'atletica: rettifilo 84,4 m, raggio 36,5, otto corsie: il campo ci sta dentro davvero */
 if(C.pista){const gg=(r,f,x)=>{const p=[];for(const s of[1,-1])for(let i=0;i<=20;i++){const a=(s>0?-1:1)*Math.PI/2+i/20*Math.PI;p.push(P(s*42.2+r*Math.cos(a),r*Math.sin(a)))}return poly(p,f,x)};const K=C.pista;
  sotto+=poly(rg([...V.keys(),0],0,0),'#8d9a86')+gg(47.2,'#e9e4da')+gg(46.4,K)+[1,2,3,4,5,6,7].map(i=>gg(46.4-i*1.22,'none','stroke="#fff" stroke-width=".28" opacity=".75"')).join('')+gg(36.5,'#f2efe6')+gg(35.9,'#4f9446');
  for(const s of[1,-1]){const p=[];for(let i=0;i<=14;i++){const a=-Math.PI/2+i/14*Math.PI;p.push(P(s*(42.2+34.5*Math.cos(a)),34.5*Math.sin(a)))}sotto+=poly(p,mix(K,'#ffffff',.12),'opacity=".85"')}
  sotto+=line([P(42.2,36.6),P(42.2,46.4)],'#fff',.8)+line([P(-42.2,36.6),P(-42.2,46.4)],'#fff',.6)}
 else sotto+=poly(rg([...V.keys(),0],0,0),C.bordo||'#3f7f3f');
 /* sedie, anello per anello */
 AN.forEach((G,ia)=>{const n=G.n,gm=G.g.filter(Boolean),Dm=Math.max(...gm.map(x=>x.D)),N=n.righe||Math.max(3,Math.round(Dm/2.9)),TR=tratti(V,p=>!!G.g[iV(p)]),mur=C.muretto||(ia?'#dfe3df':/^#fff/i.test(S.c[1])?'#e9ece8':S.c[1]);
  for(const r of TR){
   for(const b of tratti(V,p=>!!G.g[iV(p)]&&p.f<.25))if(b.every(i=>r.includes(i))){o+=poly(b.map(i=>q(V[i],G.g[i].d,ia?Math.max(0,G.g[i].z0-4):0)).concat(su(b,G,0).reverse()),ia?'#39434a':mur)+(ia?poly(su(b,G,0,-1.3).concat(su(b,G,0,.3).reverse()),mur):'')}
   /* palchi di lusso: vetrata al centro della tribuna, tanto più larga quanti più sono */
   if(ia===1&&F.x.sui){const w=PX*(.22+.2*F.x.sui),b=r.filter(i=>K[i].m==='t'&&Math.abs(V[i].x)<w);if(b.length>1)o+=poly(b.map(i=>q(V[i],G.g[i].d,G.g[i].z0-4)).concat(su(b,G,0,-1.2).reverse()),'#FFE39A','stroke="#3b4148" stroke-width=".5"')+b.map(i=>line([q(V[i],G.g[i].d,G.g[i].z0-4),q(V[i],G.g[i].d,G.g[i].z0-1.2)],'#3b4148',.5)).join('')}
   const cr=k=>su(r.slice(0,1),G,k);
   {let k0=0;const fo=i=>sed(i)?n.col||(n.fc?n.fc(V[i],.5):S.c[0]):0;while(k0<r.length-1){const se=fo(r[k0]);let k1=k0+1;while(k1<r.length-1&&fo(r[k1])===se)k1++;const z=r.slice(k0,k1+1);o+=poly(su(z,G,0).concat(su(z,G,1).reverse()),se?mix(se,'#000000',.28):'#858b87');k0=k1}}
   for(let i=0;i<N;i++){const t=(i+.5)/N,cl=i2=>!sed(i2)?(i%2?'#bcc0ba':'#a9aea8'):n.fc?n.fc(V[i2],t):n.col||S.c[0];let k0=0;while(k0<r.length-1){const cc=cl(r[k0]);let k1=k0+1;while(k1<r.length-1&&cl(r[k1])===cc)k1++;o+=line(su(r.slice(k0,k1+1),G,t),cc,1.75);k0=k1}
    const pi=n.folla||lim(pieno(K[r[r.length>>1]].k,Math.min(ia,2))||0,0,1);if(pi>.04)o+=line(su(r,G,t),['#f4e3d0','#2b3038','#f7f7f4'][i%3],1.05,`opacity="${sed(r[0])?.45:.85}" stroke-dasharray=".9 ${(Math.min(12,1.5/pi)+((i*37+ia*11)%5)*.3).toFixed(1)}" stroke-dashoffset="${(i*1.7%4).toFixed(1)}"`)}
   for(let j=2;j<r.length-1;j+=4){const p=V[r[j]];o+=line([su([r[j]],G,0)[0],su([r[j]],G,1)[0]],'#eef0ea',.55,'opacity=".75"');
    if(j%8===2&&Dm>10){const X=(s,t)=>{const x=G.g[r[j]],d=x.d+x.D*t;return P(p.x+p.nx*d-p.ny*s,p.y+p.ny*d+p.nx*s,x.z0+(x.z1-x.z0)*t)};o+=poly([X(-1.5,.38),X(1.5,.38),X(1.5,.58),X(-1.5,.58)],'#1d2529')}}
   if(r.length<KC)for(const i of[r[0],r[r.length-1]]){const p=V[i],x=G.g[i];o+=poly([q(p,x.d,ia?x.z0-3:0),q(p,x.d,x.z0),q(p,x.d+x.D,x.z1),q(p,x.d+x.D,ia?x.z0-3:0)],C.fianco||'#aeb2aa')}
  }
  if(F.x.bar>2&&(ia===1||AN.length===1))V.forEach((p,i)=>{if(i%8===4&&p.f<.12&&G.g[i]&&!(K[i].m==='t'&&F.x.sui&&Math.abs(p.x)<PX*(.26+.2*F.x.sui))){const x=G.g[i],d=AN.length===1?x.d+x.D:x.d-.3,z=AN.length===1?x.z1:x.z0-4.2;o+=ristoroTribune((u,h)=>P(p.x+p.nx*d-p.ny*u,p.y+p.ny*d+p.nx*u,z+h))}});
  if(F.x.bar>3&&ia===AN.length-1){const c=V.reduce((b,p)=>Math.abs(p.a-Math.atan2(-.72,1))<Math.abs(V[b].a-Math.atan2(-.72,1))?p.k:b,0),pp=[];for(let j=-4;j<=4;j++)pp.push(V[(c+j+KC)%KC]);const x=AN[0].g[c];if(x)o+=panoramico(pp.map(p=>(d,z)=>q(p,d,z)),x.d+x.D-4,x.z1+1.5)}
  /* scritta che segue la curva, sul settore di fronte */
  if(C.scr&&C.scr.t&&(C.scr.an||0)===ia&&G.g[V.reduce((b,p)=>Math.abs(p.a+Math.PI/2)<Math.abs(V[b].a+Math.PI/2)?p.k:b,0)]){const s=C.scr.t,am=C.scr.k==='o'?Math.PI:-Math.PI/2,k0=V.reduce((b,p)=>Math.abs(p.a-am)<Math.abs(V[b].a-am)?p.k:b,0),u0=G.g[k0],sl=Math.hypot(u0.D,u0.z1-u0.z0),h0=Math.min(u0.D*(C.scr.h||.62),(C.scr.m||78)/posL(s,1).w),h1=h0,L1=posL(s,h1).o,t0=.5-h1/sl/2.6;
   for(let i=0;i<s.length;i++){const p=lungo(V,k0,L1[i],u0.d+u0.D*t0),d=u0.d+u0.D*t0,z=u0.z0+(u0.z1-u0.z0)*t0,w=v=>v.split(',').map(Number),O=w(q(p,d,z)),X=w(P(p.x+p.nx*d-p.ny,p.y+p.ny*d+p.nx,z)),Y=w(q(p,d+u0.D/sl,z+(u0.z1-u0.z0)/sl));
    o+=`<text transform="matrix(${[X[0]-O[0],X[1]-O[1],O[0]-Y[0],O[1]-Y[1],O[0],O[1]].map(v=>v.toFixed(3)).join(' ')})" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="${h1.toFixed(1)}" fill="${C.scr.c||chiara(S.c)}">${s[i]===' '?'':s[i]}</text>`}}
 });
 /* muro esterno: solo la parte verso chi guarda, dalla più lontana alla più vicina */
 const sp=C.sporge||0,W=V.map((p,i)=>i).filter(i=>i%2===0&&V[(i+1)%KC].f>-.12&&U[i]&&U[(i+2)%KC]).sort((a,b)=>V[a].f-V[b].f);
 for(const i of W){const a=V[i],b=V[(i+2)%KC],m=V[(i+1)%KC],H=(top(a)+top(b))/2,o1=out(a),o2=out(b),Q=(t,z)=>{const h=z/H,e=sp*Math.sin(Math.min(1,h)*Math.PI*.5),z2=h*(top(a)*(1-t)+top(b)*t);return P((a.x+a.nx*(o1+e))*(1-t)+(b.x+b.nx*(o2+e))*t,(a.y+a.ny*(o1+e))*(1-t)+(b.y+b.ny*(o2+e))*t,z2)};
  /* t cresce da destra a sinistra di chi guarda: si gira */
  const F=(t,z)=>Q(1-t,z),H0=U0[i]&&U0[(i+2)%KC]?(U0[i].z1+U0[(i+2)%KC].z1)/2:H,nu=H-H0>3,Hb=nu?H0:H;o+=MURI[g.muro]?MURI[g.muro](F,Hb,i/2,m):facciata(F,Math.hypot(b.x-a.x+(b.nx-a.nx)*o1,b.y-a.y+(b.ny-a.ny)*o1),Hb,true);if(nu)o+=poly([F(0,Hb),F(1,Hb),F(1,H),F(0,H)],'#33424b')+poly([F(.05,Hb+1.5),F(.95,Hb+1.5),F(.95,H-2.5),F(.05,H-2.5)],'#86b4c6')+line([F(0,Hb+.4),F(1,H-1)],'#e6ebed',1.1)+poly([F(0,H-1.8),F(1,H-1.8),F(1,H),F(0,H)],S.c[0])+poly([F(0,Hb-.5),F(1,Hb-.5),F(1,Hb+.9),F(0,Hb+.9)],'#e6ebed');o+=''+poly([F(0,0),F(1,0),F(1,H),F(0,H)],m.l>0?'#0b1420':'#ffffff',`opacity="${(m.l>0?.34*m.l:.12*-m.l).toFixed(2)}"`)}
 {const BB=W.map(i=>{const a=V[i],b=V[(i+2)%KC],m=V[(i+1)%KC],H=(top(a)+top(b))/2,o1=out(a),o2=out(b),u=(m.x),w=Math.hypot(b.x-a.x+(b.nx-a.nx)*o1,b.y-a.y+(b.ny-a.ny)*o1);return{H:H,w,ban:m.ny>.9?(!F.fam&&Math.abs(u)>28&&Math.abs(u)<52?1+(Math.floor(Math.abs(u)/8)%2):0):0,F:(t0,z,d)=>{const t=1-t0,e=sp*Math.sin(Math.min(1,z/H)*Math.PI*.5)+(d||0);return P((a.x+a.nx*(o1+e))*(1-t)+(b.x+b.nx*(o2+e))*t,(a.y+a.ny*(o1+e))*(1-t)+(b.y+b.ny*(o2+e))*t,z)}}}).filter((b,j)=>faseIn()<2||V[(W[j]+1)%KC].ny<.6);o+=vetrine(BB)}
 /* insegna sulla curva davanti */
 const kd=V.reduce((b,p)=>Math.abs(p.a-Math.PI/2)<Math.abs(V[b].a-Math.PI/2)?p.k:b,0);if(C.ins!==0&&faseIn()<2&&U[kd]&&top(V[kd])>7){const s=S.nome,k0=kd,h=Math.min(6.4,(s.length>18?84:62)/posL(s,1).w,top(V[k0])*.36),L1=posL(s,h),z=(U0[k0]||U[k0]).z1*(C.insz||.5),e=sp*Math.sin((C.insz||.5)*Math.PI/2)+.4,at=u=>{const p=lungo(V,k0,-u-(C.insu||0),out(V[k0])+e);return[p.x+p.nx*(out(V[k0])+e),p.y+p.ny*(out(V[k0])+e)]},wz=L1.w/2+2,r=[];for(let j=0;j<=10;j++)r.push(at(-wz+2*wz*j/10));
  o+=poly(r.map(v=>P(v[0],v[1],z-1.6)).concat(r.map(v=>P(v[0],v[1],z+h*1.05)).reverse()),C.insf||'#10181d');
  for(let i=0;i<s.length;i++){const u=L1.o[i],a=at(u-.5),b=at(u+.5),c=at(u),w=v=>v.split(',').map(Number),O=w(P(c[0],c[1],z)),X=w(P(a[0],a[1],z)),Y=w(P(b[0],b[1],z));o+=`<text transform="matrix(${(Y[0]-X[0]).toFixed(3)} ${(Y[1]-X[1]).toFixed(3)} 0 ${KZ} ${O})" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="600" font-size="${h.toFixed(1)}" fill="${C.insc||'#fff'}">${s[i]===' '?'':s[i]}</text>`}}
 /* tetto ad anello */
 const te=Object.assign({},C.te||TETTI[g.tetto]||TETTI.mensola),tuttoOra=F.x.tet,prog=C.an&&C.te;let tetD='',tetF='';if(tuttoOra&&(!prog||te.se)){te.di=3;delete te.se}
 {const on=te.onda||(()=>0),cop=i=>{const k=K[i].k;return k==='a'?L2.a.p&&L2.a.c||prog&&L2[K[i].m].c:L2[k].p&&L2[k].c},se=p=>{const i=iV(p);return !!U[i]&&(prog&&!C.te.se?true:tuttoOra?true:prog&&C.te.se(p)||!!cop(i))},DI=p=>prog||tuttoOra?te.di:Math.max(1,out(p)*.32),E=p=>q(p,out(p)+sp+(te.fuori||1.5),top(p)+(te.ze===undefined?5:te.ze)+on(p)),I=p=>q(p,DI(p),top(p)+(te.zi===undefined?8:te.zi)+on(p)*(te.oi===undefined?1:te.oi)),
   X=(p,t)=>{const a=E(p).split(',').map(Number),b=I(p).split(',').map(Number);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t].join(',')};
  for(let i=0;i<KC;i++){const a=V[i],b=V[(i+1)%KC];if(!se(a)||!se(b))continue;const f=(a.f+b.f)/2,op=te.op||.85,av=te.av||.16,al=op+(av-op)*Math.max(0,Math.min(1,(f+.45)/.8)),c=typeof te.c==='function'?te.c(a,i):te.c||'#eef2f0';let s=poly([E(a),E(b),I(b),I(a)],c,`fill-opacity="${al.toFixed(2)}"${f<-.15&&(te.op||.85)>.8?` stroke="${c}" stroke-width=".3"`:''}`);
   if(te.fetta&&f<.3)s+=poly([X(a,1-te.fetta),X(b,1-te.fetta),I(b),I(a)],te.fc||'#bfe0ec',`fill-opacity="${(al*.9).toFixed(2)}"`);
   if(i%(te.n||4)===0)s+=line([E(a),I(a)],te.nc||'#c3ccd0',te.nw||.7,f>.3?'opacity=".45"':'')+line([q(a,out(a),top(a)),E(a)],te.nc||'#d5dbdc',.8);
   if(te.giri)for(let j=1;j<=te.giri;j++)s+=line([X(a,j/(te.giri+1)),X(b,j/(te.giri+1))],te.nc||'#c3ccd0',.45,f>.3?'opacity=".4"':'');
   s+=line([I(a),I(b)],te.ci||'#fff',te.wi||1.5,f>.3?'opacity=".8"':'')+line([E(a),E(b)],te.ce||S.c[0],te.we||1.8);
   if(f>0)tetF+=s;else tetD+=s}
  if(te.sotto){/* fascia verticale sul bordo interno */for(const r of tratti(V,p=>se(p)&&p.f<.1))tetD+=poly(r.map(i=>I(V[i])).concat(r.map(i=>q(V[i],DI(V[i]),top(V[i])+(te.zi||8)-te.sotto+on(V[i]))).reverse()),te.sc||S.c[0])}
  /* luci sotto il bordo, dove c'è il tetto: più fitte e più forti a ogni livello */
  const ql=F.x.luc;let lu='',co=0;for(let i=1;i<KC;i+=[9,8,6,4,3][ql]){const p=V[i];if(p.f>.1||!se(p))continue;co++;const[a,b]=q(p,DI(p),top(p)+(te.zi===undefined?8:te.zi)-(te.sotto||0)-1+on(p)).split(',');lu+=(ql>2?`<circle cx="${a}" cy="${b}" r="${ql>3?3.4:2.2}" fill="#fff8cf" opacity=".3"/>`:'')+`<circle cx="${a}" cy="${b}" r="${ql>2?1.05:.7}" fill="#fff6c4"/>`}
  if(co)tetD+=`<g data-e="luc">${lu}</g>`;conca.luci=co;conca.bordo=p=>({cop:se(p),d:se(p)?DI(p):out(p),z:top(p)+(se(p)?(te.zi===undefined?8:te.zi)+on(p):0)})}
 /* pezzi speciali del progetto: seguono il lato che il manager ha alzato o allargato */
 let ex=['',''];if(C.ex){const pu=(x,y)=>{const a=Math.atan2(y,x);let b=0;V.forEach((p,i)=>{if(Math.cos(p.a-a)>Math.cos(V[b].a-a))b=i});const u=U[b],v=U0[b];return u&&v?[u.d+u.D-v.d-v.D,u.z1-v.z1,v.z1]:[0,0,40]};
  TX=(x,y,z)=>{const h=Math.hypot(x,y)||1,[de,dz,t0]=pu(x,y),f=Math.max(0,Math.min(1,(h-55)/25));return[x+x/h*de*f,y+y/h*de*f,z+dz*Math.min(1,z/t0)]};ex=C.ex({V,q,out:p=>U0[iV(p)]?U0[iV(p)].d+U0[iV(p)].D+1:1,top:p=>U0[iV(p)]?U0[iV(p)].z1:1});TX=null}
 let fl='',nf=0;if(F.x.neg>2)for(let i=2;i<KC;i+=F.x.neg>4?4:6){const p=V[i];if(!U[i])continue;const c=conca.bordo(p).cop,d=out(p)+sp,z=top(p)+(c?4:0),[a,b]=q(p,d,z+10).split(',').map(Number);fl+=line([q(p,d,z),q(p,d,z+10)],'#5b6b77',.6)+`<path d="M${a} ${b}q2.500 -1.500 4.500 0t4 0v4q-2 1.500 -4 0t-4.500 0z" fill="${(nf++)%2?chiaroC():secC()}" stroke="#0003" stroke-width=".2"/>`}
 /* zone da toccare, segni e cornice del lato scelto */
 let zo='';const cen=k=>{const l=V.filter((p,i)=>K[i].k===k&&U[i]&&(k!=='a'||p.ny<0&&p.nx<0));return l.length?l[l.length>>1]:null};
 for(const k of['t','o','e','d','a']){const r1=tratti(V,p=>K[iV(p)].k===k&&!!U[iV(p)]);if(r1.length&&S.segni!==0)zo+=`<g data-l="${k}">`+r1.map(r=>poly(r.map(i=>q(V[i],0,1)).concat(r.map(i=>q(V[i],out(V[i]),top(V[i]))).reverse()),'#fff',(S.sel===k||S.sel==='c'&&k!=='t'&&k!=='d')?'fill-opacity=".08" stroke="#FFD23F" stroke-width="1.6" stroke-linejoin="round"':'fill-opacity="0"')).join('')+'</g>';
  if(k!=='a'&&!L2[k].p&&S.segni){const r=[];V.forEach((p,i)=>{if(K[i].k===k)r.push(p)});if(k==='e'){/* il lato e attraversa l'inizio della curva */const c0=r.findIndex((p,i)=>i&&p.k-r[i-1].k>1);if(c0>0)r.push(...r.splice(0,c0))}const m=r[r.length>>1],[a,b]=q(m,4,0).split(',').map(Number);zo+=`<g data-l="${k}">${poly(r.map(p=>q(p,0,0)).concat(r.slice().reverse().map(p=>q(p,8,0))),'#ffffff2e',`stroke="${(S.sel===k||S.sel==='c'&&k!=='t'&&k!=='d')?'#FFD23F':'#fff'}" stroke-width=".8" stroke-dasharray="2.5 2"`)}<circle cx="${a}" cy="${b}" r="4.4" fill="#fff"/><path d="M${a-2.3} ${b}h4.6M${a} ${b-2.3}v4.6" stroke="#2f5a34" stroke-width="1.2"/></g>`}
  if(incorso(k)){const m=k==='a'?V.find((p,i)=>K[i].k==='a'):V.filter((p,i)=>K[i].k===k)[2];if(m)zo+=gru(q(m,out(m)+3,0))}}
 /* tabelloni negli angoli in fondo, appesi al tetto o in piedi sull'ultima fila; torri faro se in fondo non c'è tetto */
 const pun=(sx,sy)=>V.reduce((b,p)=>Math.abs(p.a-Math.atan2(sy*.72,sx))<Math.abs(b.a-Math.atan2(sy*.72,sx))?p:b,V[0]),ta=(n,i)=>{const p=pun(n,-1),B=conca.bordo(p);return U[iV(p)]?tab(n,p.x+p.nx*B.d,p.y+p.ny*B.d,B.z,B.cop?1:0,0,i):tab(n,p.x+p.nx*6,p.y+p.ny*6,0,0,0,i)},tb=ta(-1,F.x.tab)+(F.x.tab>2?ta(1,F.x.tab):'');
 let fa1='',fa2='',fq=null;for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const p=pun(sx,sy);if(conca.bordo(p).cop||conca.luci>3)continue;const z=top(p),d=out(p)+2,h=z+[0,9,11,14,16][F.x.luc],s=luce(p.x+p.nx*d,p.y+p.ny*d,h,F.x.luc,0);if(sy<0){fa1+=s;fq=[p.x+p.nx*d,p.y+p.ny*d,h+9]}else fa2+=s}
 const X=V.map((p,i)=>[p.x+p.nx*(out(p)+sp),p.y+p.ny*(out(p)+sp)]);
 let sg='';if(S.segni){const st=(k,p,t)=>{const u=U[iV(p)];return segno(k,u?q(p,u.d+u.D*t,u.z0+(u.z1-u.z0)*t):q(p,4,0))};
  for(const k of['t','d','o','e'])if(L2[k].p){const m=cen(k),m2=V.filter((p,i)=>K[i].k===k),pz=k==='t'?m2[Math.round(m2.length*.75)]:m;if(pz)sg+=st(k,pz,.5)}
  const pa1=V.find((p,i)=>K[i].k==='a'&&p.nx>0&&p.ny<0);if(pa1)sg+=st('a',pa1,.5);
  sg+=segno('cam',P(0,0,0));
  if(fq)sg+=segno('luc',P(...fq));else{const p=V.filter(p=>p.ny<-.6)[3];if(p)sg+=segno('luc',q(p,conca.bordo(p).d,conca.bordo(p).z))}
  const x=/data-e="tab"><rect x="([-\d.]+)" y="([-\d.]+)"/.exec(tb);if(x&&F.x.tab)sg+=segno('tab',(+x[1]+19)+','+(+x[2]+2))}
 return{tp:Math.max(...V.filter(p=>p.ny>.9).map(top)),yW:x=>{const od=Math.max(...V.filter(p=>p.ny>.9).map(out)),l=V.filter(p=>p.ny>0).map(p=>{const w=(U[iV(p)]?out(p):od)+sp*.4;return[p.x+p.nx*w,p.y+p.ny*w]}).sort((a,b)=>a[0]-b[0]);for(let i=0;i<l.length-1;i++)if(l[i][0]<=x&&l[i+1][0]>=x)return l[i][1]+(l[i+1][1]-l[i][1])*(x-l[i][0])/((l[i+1][0]-l[i][0])||1);return l[x<0?0:l.length-1][1]},sotto,o:fa1+ex[0]+o+tetD+tetF+ex[1]+fl+fa2+zo+tb,sg,X:Math.max(...X.map(x=>Math.abs(x[0]))),Y:Math.max(...X.map(x=>Math.abs(x[1])))}}
/* tetti dei tipi comuni */
const TETTI={mensola:{c:'#c9c8be',op:.9,nc:'#96958b',ce:'#8f8e85',ci:'#e9e8df',ze:4,zi:6},membrana:{c:'#f7fafb',op:.84,n:3,nc:'#c9d4da',ce:'#fff',ze:4,zi:7},spiovente:{c:'#5d6a73',op:.82,n:3,nc:'#46525a',ze:4,zi:6},vetro:{c:'#e4eaed',op:.8,n:4,fetta:.35,ze:4,zi:7}};
/* pezzi speciali per gli stadi famosi */
const asta=(a,b,c,w)=>line([P(...a),P(...b)],c,w);
function rampa(x,y,h,R,c1,c2,cap){const[a,b]=P(x,y,0).split(',').map(Number),t=+P(x,y,h).split(',')[1],e=R*.72;h=(b-t)/KZ;let o=`<path d="M${a-R} ${b}V${t}h${2*R}V${b}a${R} ${e} 0 0 1 ${-2*R} 0z" fill="${c1}"/>`;for(let z=2;z<h;z+=3.1){const v=b-z*KZ;o+=`<path d="M${a-R} ${v}a${R} ${e} 0 0 0 ${2*R} ${-1.2}" fill="none" stroke="${c2}" stroke-width="1"/>`}
 return o+`<path d="M${a+R*.25} ${b+e*.97}V${t}H${a+R}V${b}a${R} ${e} 0 0 1 ${-R*.75} ${e*.97}z" fill="#0b1420" opacity=".22"/><ellipse cx="${a}" cy="${t}" rx="${R}" ry="${e}" fill="${cap}" stroke="#0003" stroke-width=".5"/>`}
const rett=(F,a,b,z0,z1,c,x)=>poly([F(a,z0),F(b,z0),F(b,z1),F(a,z1)],c,x),tela=(F,H,c,b)=>rett(F,0,1,0,H,c)+(b?rett(F,0,1,0,H*.18,b):'');
const MURI={
 /* i muri qui sotto prendono i colori dal progetto: con.mc. Mosaico: tessere di colori diversi */
 mosaico(F,H,i){const c=T().con.mc,o=[tela(F,H,c[0],T().con.mb||'#33424b')];for(let j=0;j<5;j++)for(let k=0;k<3;k++)o.push(rett(F,k/3,(k+.94)/3,H*(.2+.16*j),H*(.35+.16*j),c[(i*7+k*5+j*3+(i*j)%4)%c.length]));return o.join('')},
 /* strisce orizzontali dal basso in alto, tutte uguali, con un'ombra tra l'una e l'altra */
 strisce(F,H,i){const c=T().con.mc,n=c.length;return c.map((x,j)=>rett(F,0,1,H*j/n,H*(j+1)/n,x)).join('')+c.map((x,j)=>j?rett(F,0,1,H*j/n-.5,H*j/n,'#0b1420','opacity=".35"'):'').join('')+rett(F,.1,.45,0,H*.14,'#27343d')+rett(F,.55,.9,0,H*.14,'#27343d')},
 /* archi: mc = muro, vano, cornice; piani = quante file, quanti = archi per tratto */
 archi(F,H,i){const C=T().con,c=C.mc,n=C.quanti||1,f=C.piani||1;let o=tela(F,H*1,c[0]);for(let j=0;j<f;j++)for(let k=0;k<n;k++){const h=H*.88/f,z=h*j+(j?h*.12:0),a=(k+.16)/n,b=(k+.84)/n,m=(a+b)/2,w=(b-a)/2,z2=h*j+h*.62,p=[F(a,z),F(a,z2)];for(let q=1;q<6;q++){const g=Math.PI*(1-q/6);p.push(F(m+w*Math.cos(g),z2+h*.27*Math.sin(g)))}p.push(F(b,z2),F(b,z));o+=poly(p,c[1],`stroke="${c[2]}" stroke-width=".9"`)}for(let j=1;j<=f;j++)o+=rett(F,0,1,H*.88*j/f,H*.88*j/f+H*.03,c[2]);return o+rett(F,0,1,H*.95,H,c[2])},
 /* zigzag di tubi: mc = fondo, tubi */
 tralicci(F,H,i){const c=T().con.mc;let o=tela(F,H,c[0]);for(let k=0;k<2;k++)o+=line([F(k/2,0),F(k/2+.25,H),F(k/2+.5,0)],c[1],1.7);return o+line([F(0,H*.5),F(1,H*.5)],c[1],.7)+line([F(0,H-.4),F(1,H-.4)],c[1],1.6)},
 /* pinne verticali ritorte: mc = fondo, luce, ombra */
 pinne(F,H,i){const c=T().con.mc;let o=tela(F,H,c[0]);for(let k=0;k<4;k++){const a=k/4;o+=poly([F(a+.01,H*.14),F(a+.17,H*.14),F(a+.1,H*.56),F(a+.19,H),F(a+.03,H),F(a+.05,H*.56)],c[1])+poly([F(a+.17,H*.14),F(a+.22,H*.14),F(a+.15,H*.56),F(a+.24,H),F(a+.19,H),F(a+.1,H*.56)],c[2])}return o},
 /* colonne sottili davanti a un portico: mc = fondo, colonne, fascia in alto */
 colonne(F,H,i){const c=T().con.mc,n=T().con.quanti||5;let o=tela(F,H,c[0]);for(let k=0;k<n;k++)o+=line([F((k+.5)/n,0),F((k+.5)/n,H)],c[1],n>4?1:1.9);return o+rett(F,0,1,H*.86,H,c[2])},
 /* Allianz: cuscini a rombo che si gonfiano */
 cuscini(F,H,i,m){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#eef2f4');const n=6,L=(a,z)=>F(a,Math.max(2,Math.min(H,z)));for(let j=0;j<=n;j++)for(const s of[0,1]){const a=(j%2?.25:0)+s*.5,z=2+(H-2)*j/n,h=(H-2)/n,w=.25,x0=Math.max(0,a-w),x1=Math.min(1,a+w),r=(i*2+s+j)%2===0;o+=poly([L(x0,z),L(Math.min(1,a),z-h),L(x1,z),L(Math.min(1,a),z+h)],r?S.c[0]:'#fbfdfd','stroke="#fff" stroke-width=".5"')+poly([L(x0+.03,z+.3),L(a,z+h*.85),L(a,z+h*.2)],'#fff',`opacity="${r?.25:.7}"`)}return o+poly([F(0,0),F(1,0),F(1,2.6),F(0,2.6)],'#2b3a42')},
 /* Bernabéu: lamelle d'acciaio orizzontali */
 lamelle(F,H,i){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#7d8a94')+poly([F(0,0),F(1,0),F(1,4),F(0,4)],'#27343d');const n=11,on=(x,j)=>Math.sin((i+x)*.55+j*.35)*.55;for(let j=0;j<n;j++){const h=(H-4)/n,z=4+h*j;const p=[0,.5,1];o+=poly(p.map(x=>F(x,z+h*.12+Math.max(-.3,on(x,j)))).concat(p.slice().reverse().map(x=>F(x,Math.min(H,z+h*.82+on(x,j))))),['#dfe5e9','#c9d2d8','#eef2f4','#b9c4cc'][(j)%4])}return o},
 /* Parco dei Principi: lame di cemento */
 lame(F,H){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#5d625f')+poly([F(0,0),F(1,0),F(1,H*.3),F(0,H*.3)],'#2f3a40');for(let j=0;j<2;j++){const a=j/2;o+=poly([F(a+.04,0),F(a+.13,0),F(a+.26,H),F(a+.02,H)],'#e9e7dd')+poly([F(a+.13,0),F(a+.17,0),F(a+.34,H),F(a+.26,H)],'#a5a398')}return o+poly([F(0,H*.84),F(1,H*.84),F(1,H),F(0,H)],'#d9d6ca')},
 /* San Siro: rampe a fasce inclinate */
 fasce(F,H,i){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#77736b');for(let j=0;j<14;j++){const h=H/14,z=h*j;o+=poly([F(0,z),F(1,Math.min(H,z+h*.55)),F(1,Math.min(H,z+h*1.1)),F(0,Math.min(H,z+h*.6))],j%2?'#dcd6c8':'#cbc4b3')}return o},
 vetro(F,H,i){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#d9dfe2')+poly([F(0,0),F(1,0),F(1,H*.2),F(0,H*.2)],'#4a565d');for(let j=0;j<4;j++)o+=poly([F(j/4+.02,H*.25),F(j/4+.23,H*.25),F(j/4+.23,H*.78),F(j/4+.02,H*.78)],['#7fb2c8','#8fc0d3','#6ea3bb'][(i+j)%3]);return o+poly([F(0,H*.82),F(1,H*.82),F(1,H*.93),F(0,H*.93)],S.c[0])},
 /* pannelli forati argento */
 squame(F,H,i){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#cfd6da')+poly([F(0,0),F(1,0),F(1,H*.22),F(0,H*.22)],'#33444e');for(let j=0;j<6;j++)for(let k=0;k<3;k++){const z=H*(.22+.13*j),x=k/3;o+=poly([F(x,z),F(x+1/3,z),F(x+1/3,z+H*.125),F(x,z+H*.125)],['#e9edef','#dde3e6','#f5f7f8','#c5ced3'][(i*3+k*5+j*3)%4],'stroke="#aab5bb" stroke-width=".2"')}return o},
 pietra(F,H,i){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#5d5a50');for(let j=0;j<3;j++)o+=poly([F(j/3+.05,0),F(j/3+.17,0),F(j/3+.17,H*.9),F(j/3+.05,H*.9)],'#e3dcc8')+poly([F(j/3+.17,0),F(j/3+.21,0),F(j/3+.21,H*.9),F(j/3+.17,H*.9)],'#a9a18b');return o+poly([F(0,H*.42),F(1,H*.42),F(1,H*.48),F(0,H*.48)],'#cfc7b0')+poly([F(0,H*.88),F(1,H*.88),F(1,H),F(0,H)],'#efe8d6')},
 bianconero(F,H,i){let o=poly([F(0,0),F(1,0),F(1,H),F(0,H)],'#2a3036')+poly([F(0,0),F(1,0),F(1,H*.24),F(0,H*.24)],'#6d8894');for(let j=0;j<4;j++)for(let k=0;k<3;k++)o+=poly([F(k/3,H*(.26+.18*j)),F((k+.92)/3,H*(.26+.18*j)),F((k+.92)/3,H*(.42+.18*j)),F(k/3,H*(.42+.18*j))],(i*3+k+j*2)%5<2?'#f4f6f7':(i+k+j)%3?'#9da7ad':'#3a4249');return o}};

/* ===== piazzale: ingresso, negozi, bar e spogliatoi davanti alla tribuna; cresce in cinque fasi (docs/FINANZE.md) ===== */
const VETRO='#ffe9a8',lx=(x,y,z,d,h,c)=>poly([P(x,y,z),P(x,y+d,z),P(x,y+d,z+h),P(x,y,z+h)],c),chiaroC=()=>luma(S.q[0])>200?S.q[1]:S.q[0],secC=()=>luma(S.q[0])>200?S.q[0]:S.q[1];
/* fase dell'ingresso: 0 campetto, 1 piccolo, 2 piccolo-medio, 3 medio, 4 grande */
const faseIn=()=>{const N=posti(),n=S.x.neg;return N<1500?0:N<6000?1:N<12000?2:N<25000||n<3?3:4};
const profondo=()=>[27,29,33,36+1.5*S.x.neg+S.x.bar,46+2.6*S.x.neg+2*S.x.bar][faseIn()];
/* di quanto si rialza la tribuna ad anello unico dietro gli edifici */
const rialzo=()=>[0,0,2.5,4,5.5][faseIn()];
const maglia=(x,y,z,c,s=1.5)=>poly([P(x-.9*s,y,z+1.9*s),P(x-.45*s,y,z+2.2*s),P(x+.45*s,y,z+2.2*s),P(x+.9*s,y,z+1.9*s),P(x+.7*s,y,z+1.4*s),P(x+.45*s,y,z+1.5*s),P(x+.45*s,y,z+.3*s),P(x-.45*s,y,z+.3*s),P(x-.45*s,y,z+1.5*s),P(x-.7*s,y,z+1.4*s)],c);
const persona=(x,y,c)=>{const[a,b]=P(x,y,0).split(',').map(Number);return`<ellipse cx="${a+.5}" cy="${b}" rx=".9" ry=".4" fill="#1d2b16" opacity=".3"/><path d="M${a} ${b}v-1.900" stroke="${c}" stroke-width="1.1" stroke-linecap="round"/><circle cx="${a}" cy="${b-2.6}" r=".55" fill="#e8c4a0"/>`};
const gente=(l)=>l.map(([x,y],i)=>persona(x,y,[S.q[0],'#2b3038',secC(),'#5b6b77'][i%4])).join('');
const lampione=(x,y,h=7)=>{const[a,b]=P(x,y,h).split(',').map(Number);return line([P(x,y,0),P(x,y,h)],'#3b454c',.6)+`<circle cx="${a}" cy="${b}" r="2" fill="#fff3b0" opacity=".35"/><circle cx="${a}" cy="${b}" r=".9" fill="#fff6c4"/>`};
const siepe=(x,y,w,d=1.6,h=1.5)=>box(x,y,w,d,h,'#3f7038','#2f5a34','#5d9148');
const tavolino=(x,y)=>box(x,y,2,1.3,1,'#8a5f36','#6b4a2c','#d9b27a');
const tenda=(x,y,w,z,sp=2.4,n)=>{let o='';n=n||Math.round(w/1.8);for(let i=0;i<n;i++)o+=poly([P(x+w*i/n,y,z),P(x+w*(i+1)/n,y,z),P(x+w*(i+1)/n,y+sp,z-1),P(x+w*i/n,y+sp,z-1)],i%2?'#fff':chiaroC());return o};
const insegna=(x,y,z,t,h,w)=>poly([P(x-w/2,y,z),P(x+w/2,y,z),P(x+w/2,y,z+h*1.25),P(x-w/2,y,z+h*1.25)],chiaroC())+scritta(x,y+.1,z+h*.2,t,h,suC());
const suC=()=>luma(chiaroC())>150?'#22313a':'#fff',scuroC=()=>luma(chiaroC())>150?'#22313a':chiaroC();
/* negozi, centrati in x */
function negozi(x,y,n){let o='';
 if(n===1){o=banco(x-4,y,chiaroC(),'');for(let i=0;i<4;i++)o+=poly([P(x-3.4+i*1.9,y+4.7,3),P(x-2.4+i*1.9,y+4.7,3),P(x-2.4+i*1.9,y+4.7,.9),P(x-3.4+i*1.9,y+4.7,.9)],i%2?secC():chiaroC(),'stroke="#0003" stroke-width=".2"')}
 if(n===2)for(let i=0;i<3;i++)o+=banco(x-16+i*11.5,y,[chiaroC(),'#5b6b77',chiaroC()][i],['SCIARPE','','MAGLIE'][i]);
 if(n===3){const w=20,X=x-w/2;o=ombra(x+w*.3,y+5,w*.5)+box(X,y,w,9,6.4,'#efe3c8','#c9b78f','#b9b4a8')+box(X,y,w,9,.8,'#fff','#d8d2c0','#a9a498',6.4)+fin(X+1,y+9,.5,7,3.3,VETRO)+fin(X+12,y+9,.5,7,3.3,VETRO)+fin(X+8.6,y+9,0,2.8,3.8,'#33464d')+[2.6,5,13.6,16].map((k,i)=>maglia(X+k+.4,y+9.1,.7,i%2?secC():chiaroC())).join('')+tenda(X+.5,y+9,w-1,4.7)+insegna(x,y+9.1,4.7,'NEGOZIO',2,12)+lx(X+w,y+1.5,1,5.5,2.8,VETRO)}
 if(n>=4){const w=n>4?30:28,X=x-w/2,d=11,H=n>4?13:10.5,f=n>4?3:2,h=(H-1)/f;o=ombra(x+w*.35,y+7,w*.5)+box(X,y,w,d,H,'#d9e6ec','#9fb6c1','#e9eef0');
  for(let j=0;j<f;j++)for(let i=0;i<7;i++){o+=fin(X+.5+i*(w-1)/7,y+d,.5+j*h,(w-1)/7-.5,h-1,j?(i*3+j)%4?'#8fc3d6':'#c9e6ef':VETRO)}for(let j=0;j<f;j++)for(let i=0;i<3;i++)o+=lx(X+w,y+.7+i*3.4,.5+j*h,2.9,h-1,j?'#6ea3bb':'#e9cf8a');
  for(const i of[0,1,2,4,5,6])o+=maglia(X+.4+(i+.5)*(w-1)/7,y+d+.1,.7,i%2?secC():chiaroC(),1.45);
  o+=fin(x-1.8,y+d+.1,.2,3.6,3.7,'#22313a')+line([P(x,y+d+.2,.2),P(x,y+d+.2,3.9)],'#8fc3d6',.3)+poly([P(X-.5,y+d,h),P(X+w+.5,y+d,h),P(X+w+.5,y+d+2.4,h-.3),P(X-.5,y+d+2.4,h-.3)],chiaroC())+box(X-.6,y-.3,w+1.2,d+.9,1.1,chiaroC(),chiaroC(),'#eef1f2',H)+lx(X+w+.6,y-.3,H,d+.9,1.1,'#0b142055');
  o+=insegna(x,y+d+.2,h+(n>4?1:.8),n>4?'MEGASTORE':'STORE',n>4?3.2:3,n>4?22:14);
  if(n>4){/* museo accanto */const M=X+w+1.5,mw=17;o+=ombra(M+mw*.8,y+7,9)+box(M,y+1,mw,9.500,8.5,'#efe8d6','#c4bca4','#d9d1bd')+fin(M+1,y+10.5,0,mw-2,6,'#4a4438')+[0,1,2,3,4].map(i=>fin(M+1.4+i*3.3,y+10.7,0,1.2,6.2,'#fbf6e8')).join('')+poly([P(M-.4,y+10.8,8.5),P(M+mw+.4,y+10.8,8.5),P(M+mw/2,y+10.8,12)],'#f7f1e2','stroke="#c4bca4" stroke-width=".5"')+scritta(M+mw/2,y+10.9,6.4,'MUSEO',2,'#5b4a30')}}
 return o}
/* bar; x = lato sinistro */
function ristoro(x,y,n){let o='';
 if(n===1)return banco(x,y,chiaroC(),'BAR');
 if(n===2){o=ombra(x+8,y+3,7)+box(x,y,12,6,4.6,'#f0dcae','#c9b07f','#C4623A')+fin(x+.8,y+6,.8,3,2.4,VETRO)+fin(x+4.6,y+6,0,2.2,3,'#5b3a1e')+fin(x+7.8,y+6,.8,3.4,2.4,VETRO)+tenda(x,y+6,12,4.2)+scritta(x+6,y+6.1,4.8,'BAR',2.4,'#5b3a1e');for(let i=0;i<3;i++)o+=tavolino(x+1.5+i*4.6,y+11.5,i);return o}
 if(n===3){const w=22;o=ombra(x+w*.8,y+4,w*.45)+box(x,y,w,7,5,'#e9cfa0','#b9a27e','#C4623A');for(let i=0;i<6;i++)o+=fin(x+.8+i*3.6,y+7,i===3?0:.8,2.6,i===3?3.3:2.6,i===3?'#5b3a1e':VETRO);
  o+=insegna(x+w/2,y+7.1,5.1,'TAVOLA CALDA',2,16)+poly([P(x,y+7,.15),P(x+w,y+7,.15),P(x+w,y+13,.15),P(x,y+13,.15)],'#b98a52');for(let i=0;i<4;i++)o+=box(x+2+i*5.3,y+9.300,2.4,1.6,1.2,'#8a5f36','#6b4a2c','#d9b27a');
  for(let i=0;i<=11;i++)o+=line([P(x+i*w/11,y+7,4.3),P(x+i*w/11,y+13,3.7)],i%2?'#fff':chiaroC(),2.1,'opacity=".9"');for(let i=0;i<=4;i++)o+=line([P(x+i*w/4,y+13,0),P(x+i*w/4,y+13,3.8)],'#6b4a2c',.7);return o+line([P(x,y+13,3.8),P(x+w,y+13,3.8)],'#6b4a2c',.9)}
 return o}
/* confine con la strada, dietro (lati) e davanti (con l'ingresso in gx) */
function recinto(x,y0,y1,f){let o='';const n=Math.round((y1-y0)/6),h=[0,2.4,3][Math.min(2,f)];if(!f)return'';
 o+=lx(x,y0,0,y1-y0,f>1?.8:1.1,f>1?'#a69f8a':'#c2b48f')+poly([P(x,y0,.9),P(x,y1,.9),P(x,y1,h),P(x,y0,h)],f>1?'#26343b':'#9aa5a2',`fill-opacity="${f>1?.22:.3}"`)+line([P(x,y0,h),P(x,y1,h)],f>1?'#26343b':'#8b959a',.5);for(let i=0;i<=n;i++)o+=line([P(x,y0+(y1-y0)*i/n,0),P(x,y0+(y1-y0)*i/n,h+.3)],f>1?'#26343b':'#8b959a',.7);return o}
function ingresso(gx,x0,x1,yS,y,f){let o='';const c=chiaroC(),W=[4,6,15][f],a=gx-W/2,b=gx+W/2;
 const tratto=(u,v)=>{if(v-u<2)return'';if(!f)return staccionata(u,v,y,S.g?'#e9e4d6':'#8a5f36');let s='';if(f===1){s=box(u,y,v-u,.6,1.1,'#e9dfc6','#c2b48f','#f7f1e2')+poly([P(u,y+.3,1.1),P(v,y+.3,1.1),P(v,y+.3,2.7),P(u,y+.3,2.7)],'#9aa5a2','fill-opacity=".28" stroke="#8b959a" stroke-width=".4"');for(let x=u;x<=v;x+=3)s+=line([P(x,y+.3,1.1),P(x,y+.3,2.9)],'#8b959a',.6);return s}
  s=siepe(u,y-2.200,v-u)+box(u,y,v-u,.8,.8,'#d8d2c0','#a69f8a','#efe8d6');{let g='';for(let x=u+.7;x<v;x+=1.4)g+='M'+P(x,y+.4,.8)+'L'+P(x,y+.4,3);s+=`<path d="${g}" stroke="#26343b" stroke-width=".4"/>`}s+=line([P(u,y+.4,2.8),P(v,y+.4,2.8)],'#26343b',.6);const n=Math.max(1,Math.round((v-u)/14));for(let i=0;i<=n;i++)s+=box(u+(v-u)*i/n-.7,y-.3,1.4,1.4,3.7,'#efe6d2','#c2b48f',c);return s};
 if(f===2)o+=poly([P(a+2,yS+2),P(b-2,yS+2),P(b-2,y),P(a+2,y)],'#e3dcc9','opacity=".9"');
 o+=tratto(x0,a)+tratto(b,x1);
 if(!f){o+=box(a,y-.3,.8,.8,2.6,'#8a5f36','#6b4a2c','#a87343')+box(b-.8,y-.3,.8,.8,2.6,'#8a5f36','#6b4a2c','#a87343')+line([P(a+.8,y,1.700),P(a+.8,y-3,1.700)],'#a87343',.7)+line([P(a+.8,y,.7),P(a+.8,y-3,.7)],'#a87343',.7)+box(a,y-.2,W,.5,1.500,c,c,'#fff',2.700)+scritta(gx,y+.4,2.9,'CAMPO',1.1,'#fff');return o}
 if(f===1){o+=[a-.7,b-.7].map(x=>box(x,y-.4,1.4,1.4,3.8,'#e9dfc6','#c2b48f',c)).join('')+line([P(a+.7,y+.4,3.2),P(a+3,y-2.500,3.2),P(a+3,y-2.500,.3),P(a+.7,y+.4,.3)],'#3b454c',.7)+line([P(b-.7,y+.4,3.2),P(b-3,y-2.500,3.2),P(b-3,y-2.500,.3),P(b-.7,y+.4,.3)],'#3b454c',.7);
  return o+ombra(b+6,y-5,4)+box(b+1.500,y-7,7,4,3.6,'#f0e2c2','#c9b78f','#C4623A')+fin(b+2.300,y-3,1.300,2,1.400,'#33464d')+fin(b+5.700,y-3,1.300,2,1.400,'#33464d')+scritta(b+5,y-2.900,2.900,'BIGLIETTI',1.2,'#5b3a1e')}
 const torn=(u,n)=>{let s='';for(let i=0;i<=n;i++)s+=box(u+i*2.2,y-1.200,.7,2.600,1.300,'#cfd6da','#8d979c','#eef1f2');for(let i=0;i<n;i++)s+=line([P(u+.7+i*2.2,y+.2,1),P(u+2.200+i*2.2,y+.2,1)],c,.8);return s+box(u-.6,y-2,n*2.2+1.900,3.800,.8,c,c,'#eef1f2',4)+[u-.3,u+n*2.2+.7].map(x=>line([P(x,y+1.500,0),P(x,y+1.500,4)],'#3b454c',.8)).join('')};
 if(f===2){o+=[a-1,b-1].map(x=>box(x,y-1,2,2,5.500,'#efe6d2','#c2b48f',c)).join('')+torn(gx-5.500,5)+insegna(gx,y+2,4.900,'INGRESSO',1.700,11)+[a-9,b+2].map(x=>ombra(x+5,y-5,4)+box(x,y-8,7,4.500,3.800,'#efe6d2','#c2b48f','#59636a')+fin(x+.8,y-3.500,1.300,2,1.500,VETRO)+fin(x+4,y-3.500,1.300,2,1.500,VETRO)+poly([P(x,y-3.500,3.8),P(x+7,y-3.500,3.8),P(x+7,y-3.500,3),P(x,y-3.500,3)],c)).join('');for(let x=x0+8;x<x1;x+=22)if(Math.abs(x-gx)>14)o+=lampione(x,y-3.500);return o}
 return o}
/* scudo generico: due colori e un pallone, nessuno stemma vero. y = piano della parete */
function scudo(x,y,z,r,F){const p=F||((u,v)=>P(x+u,y,z+v)),V=[[-1,1],[1,1],[1,-.1],[.7,-.75],[0,-1.25],[-.7,-.75],[-1,-.1]].map(v=>[v[0]*r,v[1]*r]),[a,b]=p(0,0).split(',');return poly(V.map(v=>p(v[0]*1.14,v[1]*1.12)),'#fff')+poly(V.map(v=>p(...v)),chiaroC())+poly([[0,1],[1,1],[1,-.1],[.7,-.75],[0,-1.25]].map(v=>p(v[0]*r,v[1]*r)),secC())+`<circle cx="${a}" cy="${b}" r="${r*.42}" fill="#fff" stroke="#22313a" stroke-width="${r*.09}"/><circle cx="${a}" cy="${b}" r="${r*.15}" fill="#22313a"/>`}
/* base della facciata: B = tratti [{F(t, z, d fuori), H, f}] dal più lontano al più vicino */
function vetrine(B){const n=S.x.neg;if(n<4)return'';let o='';const c=chiaroC(),G=[],R=(l,F,a,b,z0,z1,d,f)=>Q(l,[F(a,z0,d),F(b,z0,d),F(b,z1,d),F(a,z1,d)],f),Q=(l,p,f)=>{const k=G[l]=G[l]||{};k[f]=(k[f]||'')+'M'+p.join('L')+'z'};
 for(const{F,H}of B){if(H<9)continue;if(n===4){R(0,F,0,1,0,5,.3,'#26343b');R(1,F,.05,.47,.5,3.9,.35,VETRO);R(1,F,.53,.95,.5,3.9,.35,'#ffdf8a');R(2,F,.18,.26,.8,2.6,.4,c);R(2,F,.68,.76,.8,2.6,.4,secC());Q(3,[F(0,5,.3),F(1,5,.3),F(1,4.2,2.2),F(0,4.2,2.2)],c)}
  else{const h=Math.min(9,H*.42),d=4.5;R(0,F,0,1,0,h,d,'#26343b');R(1,F,.04,.48,.4,h*.42,d,VETRO);R(1,F,.52,.96,.4,h*.42,d,'#ffdf8a');R(2,F,.16,.24,.7,h*.3,d,c);R(2,F,.36,.42,.7,h*.3,d,secC());R(2,F,.7,.78,.7,h*.3,d,c);R(1,F,0,1,h*.46,h*.58,d,c);R(1,F,.04,.48,h*.62,h*.94,d,'#8fc3d6');R(1,F,.52,.96,h*.62,h*.94,d,'#c9e6ef');Q(3,[F(0,h,0),F(1,h,0),F(1,h,d+.6),F(0,h,d+.6)],'#e9eef0')}}
 for(const k of G)for(const f in k||{})o+=`<path d="${k[f]}" fill="${f}"/>`;
 if(n===5)for(const b of B)if(b.ban&&b.H>20){const F=b.F,z0=b.H*.4,z1=b.H*.92,q=(a,e,d,f)=>poly([F(a,z0,d),F(e,z0,d),F(e,z1,d),F(a,z1,d)],f);o+=q(.22,.78,.5,b.ban>1?secC():c)+q(.22,.36,.55,b.ban>1?c:secC());const m=(z0+z1)/2;o+=scudo(0,0,0,2.4,(u,v)=>F(.57+u/b.w,m+v,.7))}
 return o}
const ristoroTribune=(q)=>{/* q(u, z) = parete; piccolo banco con la tenda */let o=poly([q(-3,0),q(3,0),q(3,3.200),q(-3,3.200)],'#22313a')+poly([q(-2.500,1),q(2.500,1),q(2.500,2.500),q(-2.500,2.500)],VETRO);for(let i=0;i<4;i++)o+=poly([q(-3.200+i*1.600,2.600),q(-1.600+i*1.600,2.600),q(-1.600+i*1.600,4),q(-3.200+i*1.600,4)],i%2?'#fff':chiaroC());return o};
/* ristorante panoramico: pp = punti [(d, z) => P], dal lato della tribuna alla curva; d0 = bordo verso il campo */
function panoramico(pp,d0,z0,pf){const h=8.500,n=pp.length-1,A=z=>pp.map(p=>p(d0,z)),D=z=>pp.map(p=>p(d0+(pf||11),z));let o=poly(A(z0-1.500).concat(D(z0-1.500).reverse()),'#26343b')+poly(A(z0).concat(A(z0+h).reverse()),'#ffe39a')+poly(A(z0+h*.52).concat(A(z0+h).reverse()),'#a8d8ea','fill-opacity=".75"');
 for(let i=0;i<=n;i++)o+=line([pp[i](d0,z0),pp[i](d0,z0+h)],'#f4f7f8',.8);for(let i=0;i<n;i++){const[a,b]=pp[i](d0,z0+1).split(',').map(Number),[c,e]=pp[i+1](d0,z0+1).split(',').map(Number);o+=`<path d="M${(a+c)/2-1.200} ${(b+e)/2-.5}h2.400M${(a+c)/2} ${(b+e)/2-.5}v1.300" stroke="#5b3a1e" stroke-width=".6"/>`}
 {const e=pp[n],D0=d0+(pf||11);o+=poly([e(d0,z0-1.500),e(D0,z0-1.500),e(D0,z0+h+.6),e(d0,z0+h)],'#b9c4c9')+poly([e(d0+1,z0+1),e(D0-1,z0+1),e(D0-1,z0+h-1.500),e(d0+1,z0+h-1.500)],'#5b8aa1')}return o+poly(A(z0-1.500).concat(A(z0).reverse()),chiaroC())+line(A(z0+h*.5),'#f4f7f8',.7)+poly(A(z0+h).concat(D(z0+h+.6).reverse()),'#eef2f3','stroke="#c3ccd0" stroke-width=".4"')+line(A(z0+h),chiaroC(),1.500)}

/* ===== terza versione: un unico impianto moderno, vetro e metallo, attaccato alla tribuna ===== */
const VET=['#2f4d5e','#24404f'],pathL=(d,c,w,x)=>d?`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${x||''}/>`:'';
/* parete tra a e b (piante [x, y]), alta ha in a e hb in b. st: vetro, metallo, cemento, rampe. pd = quanto si inclina in fuori */
function parete(a,b,z0,ha,hb,st,pd=0){const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),nx=-dy/L,ny=dx/L,F=(t,q)=>{const h=ha+(hb-ha)*t,e=pd*q;return P(a[0]+dx*t+nx*e,a[1]+dy*t+ny*e,z0+(h-z0)*q)},luc=nx*CT-ny*ST,R=(u,v,p,q,c,x)=>poly([F(u,p),F(v,p),F(v,q),F(u,q)],c,x),hm=(ha+hb)/2-z0,n=Math.max(1,Math.round(L/3.2)),f=Math.max(1,Math.round(hm/4.4));let o='',d='';
 if(st==='vetro'){o+=R(0,1,0,1,VET[0])+R(0,1,0,Math.min(.5,4.4/hm),'#f6d98e');for(let i=0;i<Math.max(1,L/16);i++){const u=(i+.12)/Math.max(1,L/16),w=.28/Math.max(1,L/16);if(u+w*2<1)o+=poly([F(u,.2),F(u+w,.2),F(Math.min(1,u+w*2),1),F(Math.min(1,u+w),1)],'#a9d8ea','opacity=".3"')}
  for(let i=1;i<n;i++)d+='M'+F(i/n,0)+'L'+F(i/n,1);for(let j=1;j<f;j++)d+='M'+F(0,j/f)+'L'+F(1,j/f);o+=pathL(d,'#a7bcc6',.35)+line([F(0,Math.min(.5,4.4/hm)),F(1,Math.min(.5,4.4/hm))],'#dfe6e9',1)}
 else if(st==='metallo'){const g=Math.min(.5,4.6/hm);o+=R(0,1,0,1,'#d3dadd')+R(0,1,0,g,'#26343b')+R(.02,.98,.02,g*.88,'#f6d98e');for(let i=1;i<n;i++)d+='M'+F(i/n,0)+'L'+F(i/n,g);o+=pathL(d,'#26343b',.6);d='';for(let z=g*hm+1.1;z<hm;z+=1.5)d+='M'+F(0,z/hm)+'L'+F(1,z/hm);o+=pathL(d,'#aeb9be',.35);if(hm>10)for(let j=0;j<Math.floor((hm-6)/6);j++){const z=(7.4+j*6)/hm;o+=R(j%2?.2:.05,j%2?.96:.8,z,z+2.5/hm,VET[0]);d='';for(let i=1;i<n;i++){const u=i/n;if(u>(j%2?.2:.05)&&u<(j%2?.96:.8))d+='M'+F(u,z)+'L'+F(u,z+2.5/hm)}o+=pathL(d,'#a7bcc6',.35)}}
 else if(st==='rampe'){o+=R(0,1,0,1,'#59656b');const k=Math.max(2,Math.round(hm/4));for(let j=0;j<k;j++){const u=j%2?[(j+1)/k,j/k]:[j/k,(j+1)/k];o+=poly([F(0,u[0]),F(1,u[1]),F(1,Math.max(0,u[1]-1.5/hm)),F(0,Math.max(0,u[0]-1.5/hm))],'#e3e6e6')}o+=R(0,.06,0,1,'#c3cacd')+R(.94,1,0,1,'#c3cacd')}
 else if(st==='fasce'){/* fasce bianche e vetro, in alto una fascia piena per le scritte */const g=Math.min(.5,4.2/hm),e=Math.max(g+.1,1-3.6/hm),k=Math.max(1,Math.round((e-g)*hm/3.6));o+=R(0,1,0,1,'#f0f3f4')+R(0,1,.02,g*.9,'#f6d98e');for(let j=0;j<k;j++)o+=R(0,1,g+(e-g)*(j+.12)/k,g+(e-g)*(j+.7)/k,j%2?'#3d6478':VET[0]);for(let i=1;i<n;i++)d+='M'+F(i/n,0)+'L'+F(i/n,e);o+=pathL(d,'#e3e9eb',.3)+line([F(0,g),F(1,g)],chiaroC(),.9)}
 else if(st==='mattone'){/* pilastri di mattoni, finestroni ad arco, cornici di pietra */const m=Math.max(1,Math.round(L/6.5)),c='#e6dac2',k=Math.max(0,Math.floor((hm-8.5)/4.6));o+=R(0,1,0,1,'#9a5542')+R(0,1,0,1/hm,c);for(let i=0;i<m;i++){const u=(i+.17)/m,v=(i+.83)/m,w=(u+v)/2,q=[F(u,1/hm),F(u,3.6/hm)];for(let a=1;a<5;a++){const t=Math.PI*(1-a/5);q.push(F(w+(v-u)/2*Math.cos(t),(3.6+1.7*Math.sin(t))/hm))}q.push(F(v,3.6/hm),F(v,1/hm));o+=poly(q,'#f6d98e',`stroke="${c}" stroke-width=".7"`);d+='M'+F(w,1/hm)+'L'+F(w,5.2/hm);for(let j=0;j<k;j++){o+=R(u,v,(6.9+j*4.6)/hm,(9.8+j*4.6)/hm,VET[0],`stroke="${c}" stroke-width=".5"`);d+='M'+F(w,(6.9+j*4.6)/hm)+'L'+F(w,(9.8+j*4.6)/hm)}}o+=pathL(d,'#dfe6e9',.4);if(hm>7)o+=R(0,1,6/hm,6.5/hm,c);o+=R(0,1,1-1.3/hm,1,c)}
 else if(st==='nero'){/* lastre nere con lame di luce nei colori del club */const g=Math.min(.5,4.2/hm),e=Math.max(g,1-4/hm);o+=R(0,1,0,1,'#1c252a')+R(0,1,.02,g*.9,'#f6d98e');for(let i=1;i<n;i++)d+='M'+F(i/n,0)+'L'+F(i/n,1);for(let j=1;j<f;j++)d+='M'+F(0,j/f)+'L'+F(1,j/f);o+=pathL(d,'#46555d',.3)+poly([F(.1,g),F(.3,g),F(.62,1),F(.42,1)],'#6d8896','opacity=".28"');const m=Math.max(1,Math.round(L/5));if(e-g>.08)for(let i=0;i<m;i++){const u=(i+.5)/m,h=g+(e-g)*(.45+.55*((i*7+3)%5)/4);o+=line([F(u,g+.02),F(u,h)],i%3===2?secC():chiaroC(),1.3)}}
 else{/* muro chiaro con finestre regolari */o+=R(0,1,0,1,'#ebe4d3')+R(0,1,0,.14,'#a39a86');for(let i=0;i<n;i++)o+=R((i+.2)/n,(i+.8)/n,.34,.72,(i*5+n)%4?'#6f97a8':'#f6d98e')}
 return o+(luc>0?R(0,1,0,1,'#0b1420',`opacity="${(.36*luc).toFixed(2)}"`):'')+line([F(0,1),F(1,1)],'#f4f7f8',1.3)}
/* volume di pianta qualsiasi, vertici [x, y, h, stile della parete che parte da qui] in senso orario visto dall'alto partendo da dietro a sinistra; o = {t: diag (tetto a triangoli di vetro), piatto, z, pd} */
function massa(V,o={}){const n=V.length,z0=o.z||0;let s='';const W=[];V.forEach((a,i)=>{const b=V[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1,f=(dy/L)*ST+(-dx/L)*CT;if(a[3]&&f>.02)W.push([f,b,a])});
 for(const[,a,b]of W.sort((p,q)=>p[0]-q[0]).reverse().sort((p,q)=>(p[1][1]+p[2][1])-(q[1][1]+q[2][1])))s+=parete(a,b,z0,a[2],b[2],b[3],o.pd||0);
 const T=V.map(v=>P(v[0],v[1],v[2]));s+=poly(T,o.t==='diag'?'#c5dde7':o.c||'#c3cacd');
 if(o.t==='diag'){const[a,b,c,d]=o.q||[V[0],V[1],V[n-2],V[n-1]],M=(u,v)=>P(...[0,1,2].map(k=>(a[k]*(1-u)+b[k]*u)*(1-v)+(d[k]*(1-u)+c[k]*u)*v)),nu=o.nu||6,nv=o.nv||5;let g='';for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){if((i+j)%3===0)s+=poly([M(i/nu,j/nv),M((i+1)/nu,j/nv),M(i/nu,(j+1)/nv)],'#eef6f9','opacity=".75"');else if((i+j)%3===1)s+=poly([M((i+1)/nu,j/nv),M((i+1)/nu,(j+1)/nv),M(i/nu,(j+1)/nv)],'#8fb9ca','opacity=".6"');g+='M'+M((i+1)/nu,j/nv)+'L'+M(i/nu,(j+1)/nv)}for(let i=1;i<nu;i++)g+='M'+M(i/nu,0)+'L'+M(i/nu,1);for(let j=1;j<nv;j++)g+='M'+M(0,j/nv)+'L'+M(1,j/nv);s+=pathL(g,'#ffffff',.7)}
 return s+line(T.concat(T[0]),'#f4f7f8',1)}
/* impianti e lucernari lineari su un tetto piano */
const copertura=(x0,x1,y0,y1,h)=>{let o='';const w=x1-x0;if(w>12&&y1-y0>10){o+=poly([P(x0+3,y0+3,h),P(x1-3,y0+3,h),P(x1-3,y1-3,h),P(x0+3,y1-3,h)],'#aab4b8');for(let i=0;i<Math.floor(w/11);i++)o+=box(x0+5+i*11,y0+(y1-y0)*.22,7,(y1-y0)*.24,1.6,'#8d999f','#6f7c82','#d3dadd',h);for(let i=0;i<Math.floor(w/11);i++)o+=box(x0+5+i*11,y0+(y1-y0)*.62,7,2.2,.5,'#7fb2c8','#5b8aa1','#a9d3e2',h)}return o};
/* pannelli solari a file, con un lucernario lungo in mezzo */
const solare=(x0,x1,y0,y1,h)=>{let o='',d='';const m=(y0+y1)/2,q=(a,b,c,e,f)=>poly([P(a,c,h),P(b,c,h),P(b,e,h),P(a,e,h)],f);for(const[a,b]of[[y0,m-4],[m+4,y1]]){const k=Math.max(1,Math.floor((b-a)/5));for(let j=0;j<k;j++)o+=q(x0,x1,a+j*5,a+j*5+3.6,'#2c4a63');for(let x=x0+4;x<x1;x+=4)d+='M'+P(x,a,h)+'L'+P(x,b,h)}return o+pathL(d,'#c9d0d3',.5)+box(x0,m-2,x1-x0,4,1.2,'#8fbccd','#6ea3bb','#cfe6ef',h)};
/* lettere sulla facciata, senza cartello */
const lettere=(x,y,z,t,h,w,c='#fff')=>scritta(x,y+.15,z,t,Math.min(h,w/t.length/.54),c);
/* maxischermo in facciata */
const schermo=(x,y,z,w,h)=>{const Q=(u,v)=>P(x+u*w,y,z+v*h);return poly([Q(-.01,-.03),Q(1.01,-.03),Q(1.01,1.03),Q(-.01,1.03)],'#0b1116')+poly([Q(0,0),Q(1,0),Q(1,1),Q(0,1)],chiaroC())+poly([Q(.45,0),Q(1,0),Q(1,1),Q(.68,1)],secC())+poly([Q(.38,0),Q(.45,0),Q(.68,1),Q(.61,1)],'#fff','opacity=".85"')+scudo(x+w*.2,y+.1,z+h*.52,h*.3)};
/* pensilina sottile e tesa su colonne a V */
const pensilina=(x0,x1,yb,yf,zb,zf,n)=>{let o='';for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;o+=line([P(x-3.4,yf-1.5,zf-.8),P(x,yf-2.5,0),P(x+3.4,yf-1.5,zf-.8)],'#e9edef',1.3)}
 const p=[[x0+4,yb,zb],[x1-4,yb,zb],[x1,yf,zf],[x0,yf,zf]].map(v=>P(...v));let g='';for(let i=1;i<14;i++)g+='M'+P(x0+4+(x1-x0-8)*i/14,yb,zb)+'L'+P(x0+(x1-x0)*i/14,yf,zf);return o+poly(p,'#f1f4f5','fill-opacity=".93"')+pathL(g,'#c3ccd0',.4)+poly([P(x0,yf,zf),P(x1,yf,zf),P(x1,yf,zf-1.5),P(x0,yf,zf-1.5)],chiaroC())+poly([P(x1,yf,zf),P(x1-4,yb,zb),P(x1-4,yb,zb-1.2),P(x1,yf,zf-1.5)],'#9aa5aa')};
const pullman=(x,y)=>ombra(x+8,y+2,4.5)+box(x,y,12,3,3.4,'#26343b','#182227','#3b4a52',.6)+fin(x+.6,y+3,2.3,10.8,1.2,'#7fb2c8')+fin(x,y+3,1,12,.7,chiaroC());
const vasca=(x,y)=>box(x-1.7,y-1.7,3.4,3.4,.9,'#b9c0c2','#939c9f','#6f9a55')+albero(x,y,7);
function fronte(W){const{yS,yR,xO,xE,yW}=W,f=faseIn(),n=S.x.neg,b=S.x.bar,t=S.club&&S.club.length<=18?S.club:S.nome;let o='';
 if(f<2){o+=recinto(xO-4,yS-30,yR-1.5,f)+tocca('bar',ristoro(-PX-2,yS+7,Math.min(b,3)),-PX+8,yS+12,24,24)+(n?tocca('neg',negozi(n>1?28:22,yS+9,Math.min(n,4)),26,yS+16,32,26):vuoto('neg',24,yS+12,'NEGOZI'))+spogliatoi(PX-9,yS+5,S.x.spg);
  if(f)o+=massa([[-21,yW(-14)-.3,4.6],[-6,yW(-6)-.3,4.6,'muro'],[-6,yS+6,4.6,'muro'],[-21,yS+6,4.6]],{c:'#cfcabd'})+fin(-15.5,yS+6.1,0,4,3.2,'#33464d')+poly([P(-17,yS+6,3.7),P(-10,yS+6,3.7),P(-10,yS+8.6,3.4),P(-17,yS+8.6,3.4)],chiaroC())+insegna(-13.5,yS+6.2,4.5,t,1.9,Math.max(9,t.length*1.25))+[-44,-27,36].map(x=>albero(x,yR-6,6)).join('');
  const v=[[-2,yR-8],[3,yR-13],[-5,yS+15],[24,yS+18],[1,yR+2]].slice(0,[2,5][f]);return o+gente(v.filter(p=>p[1]<yR))+ingresso(f<1?-33:-14,xO-4,xE+5,yS,yR-1.5,f)+gente(v.filter(p=>p[1]>=yR))}
 if(f===2){/* piccolo-medio: un corpo basso a un piano, ingresso a vetri, cancellata sulla strada */
  const Y=x=>yW(x)-.4,y1=yS+8,hl=[0,5.4,6,6.8,7.6][b],hr=[5,5.4,6,6.8,7.8,8.6][n],h0=9.4;o+=recinto(xO-4,yS-30,yR-1.5,2);
  o+=tocca('bar',massa([[-36,Y(-36),hl],[-9,Y(-9),hl],[-9,y1,hl,b>2?'metallo':'muro'],[-36,y1,hl]],{c:'#cdd0cb'})+tenda(-34,y1,22,3.3,1.8)+lettere(-23,y1+.1,hl-2.3,['','BAR','BAR','TAVOLA CALDA','RISTORANTE'][b],2.2,24,'#26343b'),-22,y1,28,24);
  const R=massa([[9,Y(9),hr],[34,Y(34),hr,n>2?'metallo':'muro'],[34,y1,hr,n>2?'metallo':'muro'],[9,y1,hr]],{c:'#cdd0cb'})+(n?tenda(12,y1,20,3.3,1.8)+lettere(22,y1+.1,hr-2.3,n>3?'STORE':'NEGOZIO',2.2,20,'#26343b'):'');o+=n?tocca('neg',R,22,y1,26,24):R+vuoto('neg',22,yS+14,'NEGOZI');
  o+=massa([[-10,Y(-10),h0],[10,Y(10),h0,'vetro'],[10,y1+3,h0,'vetro'],[-10,y1+3,h0]],{c:'#dfe3e2'})+fin(-10,y1+3.1,h0-2.3,20,2.3,chiaroC())+lettere(0,y1+3.1,h0-2.1,t,2,17,suC())+poly([P(-8,y1+3,4.200),P(8,y1+3,4.200),P(8,y1+7,3.900),P(-8,y1+7,3.900)],'#f1f4f5')+line([P(-8,y1+7,3.900),P(8,y1+7,3.900)],chiaroC(),1.200)+[-7,7].map(x=>line([P(x,y1+6.600,0),P(x,y1+6.600,3.900)],'#8d979c',.7)).join('');
  o+=spogliatoi(39,yS+3,S.x.spg)+[-40,-31,-22,24,33,42].map(x=>albero(x,yR-6,6)).join('');
  return o+gente([[-2,yS+18],[4,yS+20],[-24,yS+13],[22,yS+13]])+ingresso(0,xO-4,xE+5,yR-11,yR-1.5,2)+gente([[2,yR+1]])}
 return impianto(W,f,n,b,t)}
/* arco di punti sul davanti, da destra a sinistra: b = quanto sporge al centro; st = parete */
const davantiCurvo=(x0,x1,y,b,h,st,n=8)=>{const o=[];for(let i=0;i<=n;i++){const u=1-2*i/n,x=(x0+x1)/2+u*(x1-x0)/2;o.push(i<n?[x,y+b*(1-u*u),h,st]:[x,y,h])}return o};
/* quale dei quattro stili: 0 vetro e metallo, 1 bianco curvo, 2 mattoni e acciaio, 3 nero spigoloso. Segue la facciata dello stadio; se non dice niente, il nome della squadra: sempre lo stesso per la stessa squadra */
const stileFronte=()=>{const m=T().muro;if(S.stile!==undefined)return S.stile;const k={pietra:1,mattoni:2,archi:2,cuscini:1,squame:1,lame:1,pinne:1,colonne:1,fasce:0,lamelle:0,tralicci:0,bianconero:3,mosaico:3}[m];if(k!==undefined)return k;let h=7;for(const c of S.club)h=(h*31+c.charCodeAt(0))>>>0;return m?[0,1,3][h%3]:h%4};
/* scritta su un piano girato di g gradi (radianti) rispetto alla strada */
const lettereG=(x,y,z,g,t,h,w,c)=>piano(x,y,z,g,`<text text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="${Math.min(h,w/t.length/.54).toFixed(1)}" fill="${c}">${t}</text>`);
/* medio e grande: corpo lungo la tribuna, ala del bar a sinistra, atrio, ala dei negozi a destra, spogliatoi */
function impianto(W,f,n,b,t){const{yS,yR,xO,xE,yW}=W,G=f>3,st=stileFronte(),Y=x=>yW(x)-.4,top=Math.max(11,W.top),N0=posti(),D=yR-yS;let o='';
 const wa=G?25:14,X0=G?Math.max(xO+17,-92):Math.max(xO+3,-62),X1=G?Math.min(xE-17,92):Math.min(xE-15,60),yb=yS+(G?13:8),
  hb=S.F.fam?Math.min(15,top*.42):S.l.d.r<2?top*.5:Math.min(24,top*.6),
  hL=G?[0,9,10,18,25][b]:[0,6,6.8,8,11][b],hR=G?[8,9,10,17,24,31][n]:[5.5,6,7,8.5,12,15][n],hC=G?Math.max(29,Math.min(42,top*1.05)):Math.max(14.5,top*1.02),
  yL=yR-(G?17-b*1.6:13-b),yN=yR-(G?17-n*1.5:13-n),yC=yR-(G?15:10),altoL=b>(G?2:3),altoR=n>(G?2:3);
 const muro=hi=>[hi?'vetro':'metallo','fasce','mattone','nero'][st],TC=['#c9d0d3','#eef1f2','#8d9290','#48535a'][st],TB=['#b9c1c5','#dfe4e6','#7d8381','#3b454b'][st],TU=['#dfe4e6','#f7f9f9','#a3a8a6','#5b676e'][st];
 /* tetto delle ali secondo lo stile */
 const tetto=(x0,x1,y0,y1,h)=>{if(x1-x0<9||y1-y0<7)return'';let s='',d='';
  if(st===1){for(let i=1;i<9;i++)d+='M'+P(x0+(x1-x0)*i/9,y0,h)+'L'+P(x0+(x1-x0)*i/9,y1,h);return pathL(d,'#c5ced2',.5)+box(x0+(x1-x0)*.2,(y0+y1)/2-1.8,(x1-x0)*.6,3.6,.8,'#8fbccd','#6ea3bb','#cfe6ef',h)}
  if(st===2){const m=Math.max(1,Math.floor((x1-x0)/12));for(let i=0;i<m;i++){const a=x0+(x1-x0)*(i+.18)/m,c=x0+(x1-x0)*(i+.82)/m,q=(a+c)/2,z=h+3.2,A=y0+2,B=y1-2;s+=poly([P(a,A,h),P(q,A,z),P(q,B,z),P(a,B,h)],'#b5d3df')+poly([P(q,A,z),P(c,A,h),P(c,B,h),P(q,B,z)],'#7fa9ba')+poly([P(a,B,h),P(q,B,z),P(c,B,h)],'#5b6468')+line([P(q,A,z),P(q,B,z)],'#f0f3f3',.8)}return s}
  s=copertura(x0,x1,y0,y1,h);if(st===3)s+=poly([P(x0,y1-1.2,h),P(x0+(x1-x0)*.3,y1-1.2,h),P(x0+(x1-x0)*.55,y0,h),P(x0+(x1-x0)*.42,y0,h)],chiaroC(),'opacity=".9"');return s};
 /* pianta di un'ala: dietro dritta, davanti secondo lo stile */
 const ala=(x0,x1,y,h0,h1,sx,hi)=>{const w=muro(hi),k=G?7:3;if(st===1)return[[x0,yb,h0],[x1,yb,h1,w],...davantiCurvo(x0+(sx?2:0),x1-(sx?0:2),y-(G?5:3),G?5:3,(h0+h1)/2,w)];
  if(st===2)return[[x0,yb,h0],[x1,yb,h0,w],[x1,y,h0,w],[x0,y,h0]];
  if(st===3)return sx?[[x0,yb,h0*.8],[x1,yb,h0,w],[x1,y-(G?9:4),h0*1.05,w],[x0+k,y,h0*.72]]:[[x0,yb,h0],[x1,yb,h0*.8,w],[x1-k,y,h0*.8,w],[x0,y-(G?6:3),h0*1.08]];
  return sx?[[x0,yb,h0],[x1,yb,h0,w],[x1,y,h0,w],[x0+k,y,h1]]:[[x0,yb,h0],[x1,yb,h1,w],[x1-k,y,h1,w],[x0,y,h0]]};
 /* scritta di un'ala: x, lato del muro, altezza */
 const nomeAla=(x,y,h,tx,m,w,hi)=>st===2?insegna(x,y+.2,h-(G?5.6:3.4),tx,Math.min(G?3:1.9,w/tx.length/.6),Math.min(w,tx.length*(G?2.2:1.45)+3)):st===1?lettere(x,y+.1,h-(G?3.2:3),tx,G?2.8:2.3,w,'#26343b'):st===3?null:lettere(x,y+.1,hi?h*.56:h*.66,tx,m,w,hi?'#fff':'#26343b');
 /* lastricato fino alla strada */
 {const bk=[];for(let i=0;i<=10;i++){const x=-PX+i*PX/5;bk.push(P(x,Y(x)+.4))}o+=poly([P(xO-4,yS),...bk,P(xE+5,yS),P(xE+5,yR-1),P(xO-4,yR-1)],st===2?'#cbbfae':'#cdd1d0');let g='';for(let x=xO+4;x<xE;x+=8)g+='M'+P(x,yb)+'L'+P(x,yR-1);for(let y=yb;y<yR;y+=6)g+='M'+P(xO-4,y)+'L'+P(xE+5,y);o+=pathL(g,'#a5a9a6',.4)}
 if(G)o+=massa([[X0-15,Y(X0-15),hb*.95],[X0,Y(X0),hb*.95,'rampe'],[X0,yb+12,hb*.95,'rampe'],[X0-15,yb+12,hb*.95]],{c:TB});
 {const V=[],k=12;for(let i=0;i<=k;i++){const x=X0+(X1-X0)*i/k;V.push([x,Y(x),hb])}V[k].push(muro(1));V.push([X1,yb,hb,muro(1)],[X0,yb,hb]);o+=massa(V,{c:TB})}
 if(!G&&N0>18000)for(const x of[-46,38])o+=massa([[x,Y(x+4)+1,top+3],[x+8,Y(x+4)+1,top+3,'vetro'],[x+8,yb+1,top+3,st===2?'mattone':'vetro'],[x,yb+1,top+3]],{c:TU});
 /* bar */
 {let L=massa(ala(X0,-wa,yL,hL,st===0?hL*.86:hL,1,b>3),{c:TC});const u=X0+(G?9:5);
  if(altoL){const v=G?(b>3?8:6):5,e=G?10:5,x0=X0+(G?12:7),x1=-wa-5,y1=yL-e-(st===3?4:0),w=st===0?(b>3?'metallo':'vetro'):st===2?'vetro':muro(1);L+=massa(st===1?[[x0,yb+2,hL+v],[x1,yb+2,hL+v,w],...davantiCurvo(x0+3,x1,y1-3,3,hL+v,w,6)]:[[x0,yb+2,hL+v],[x1,yb+2,hL+v,w],[x1,y1,hL+v,w],[x0+(st===2?0:5),y1,hL+v]],{z:hL,c:TU})+tetto(x0+7,x1-2,yb+3,y1-2,hL+v)}
  else L+=tetto(u,-wa-2,yb+2,yL-(st===1?6:3),hL);
  const x=(X0-wa)/2-(st===0&&G?1:0),w=-wa-X0-(G?19:16),tx=['','BAR','BAR','TAVOLA CALDA','RISTORANTE'][b];
  if(st===3){const k=G?7:3,x0=X0+k,dy=-(G?9:4),l=-wa-x0,q=(x0-wa)/2;L+=lettereG(q,yL+dy/2+.2,hL*.86-(G?3.6:2.7),Math.atan2(dy,l),tx,G?3:1.9,l-6,'#fff')}else L+=nomeAla(x,yL,hL,tx,G?4.6:2.8,w,b>3);
  o+=tocca('bar',L,x,(yb+yL)/2,w,30)}
 /* atrio */
 const hd=G?Math.min(hC-3,top*.85):top*.85,hn=G?6.4:3,cn=2*wa;let dav='';
 if(st===0){const A=[[-wa+4,Y(-wa+4),hd],[wa-4,Y(wa-4),hd,'vetro'],[wa,yC,hC,'vetro'],[-wa,yC,hC]],y=yC+.2,z=hC-hn-(G?1.6:.8);
  o+=massa(A,{t:'diag',nu:G?7:5,nv:G?8:5,q:A})+fin(-wa,y,z,cn,hn,chiaroC())+lettere(0,y,z+hn*.2,t,hn*.78,cn-(G?19:11),suC())+[-1,1].map(k=>scudo(k*(wa-(G?4.5:2.6)),y+.2,z+hn*.52,hn*.37)).join('');
  if(S.club&&S.club.length<=18)o+=lettere(0,y,hC-(G?12.6:6),S.nome,G?3.4:1.7,cn-6,'#eef4f7');
  const x=-wa-(G?4:3),h=hC+(G?5:3),q=G?2.6:1.8,e=G?4:3;dav+=box(x,yC+1,q,e,h,chiaroC(),secC(),'#f4f7f8')+lx(x+q,yC+1,0,e,h,'#0b142030')+scudo(x+q/2,yC+1+e+.1,h-(G?4.5:3),G?2.4:1.6)}
 else if(st===1){/* tamburo bianco con la cupola schiacciata */const B=G?9:5,y0=yC-B,V=[[-wa+3,Y(-wa+3),hd],[wa-3,Y(wa-3),hd,'vetro'],...davantiCurvo(-wa,wa,y0,B,hC,'vetro',10)],cy=(yS+yC)/2,M=(v,k,z)=>[v[0]*k,cy+(v[1]-cy)*k,v[2]+z],c2=G?5:2.6;o+=massa(V,{c:'#eef1f2'});
  const N=V.length;for(let i=0;i<N;i++){const a=V[i],c=V[(i+1)%N];o+=poly([P(...a),P(...c),P(...M(c,.66,c2)),P(...M(a,.66,c2))],i<2||i>N-3?'#dbe1e4':i<N/2+1?'#cfd7db':'#f4f7f7','stroke="#c5ced2" stroke-width=".3"')}
  o+=poly(V.map(v=>P(...M(v,.66,c2))),'#bcdbe7');let d='';for(const v of V)d+='M'+P(...M(v,.66,c2))+'L'+P(0,cy,(hd+hC)/2+c2+1);o+=pathL(d,'#fff',.6);
  const ca=davantiCurvo(-wa,wa,y0,B,hC,1,16),zb=hC-hn-(G?1:.6);o+=poly(ca.map(v=>P(v[0],v[1]+.2,zb)).concat(ca.map(v=>P(v[0],v[1]+.2,zb+hn)).reverse()),chiaroC())+lettere(0,yC,zb+hn*.2,t,hn*.78,cn*.62,suC());if(S.club&&S.club.length<=18)o+=lettere(0,yC,zb-(G?5:2.6),S.nome,G?3.2:1.6,cn*.6,'#eef4f7');
  for(let i=0;i<3;i++){const x=-wa-(G?9:6)+i*(G?3:2),h=hC+(G?8:4)-i*(G?4:2);dav+=box(x,yC-2,.9,G?3.4:2.4,h,'#f4f7f8','#c5ced2','#fff')+fin(x,yC-2+(G?3.45:2.45),h*.55,.9,h*.3,i%2?secC():chiaroC())}}
 else if(st===2){/* due torri di mattoni e l'arco di vetro in mezzo */const w=G?9:5.500,h=hC-(G?4:1.500),x=wa-w,z=h*.64,zt=hC+(G?7:3.500),r=x-1;
  o+=massa([[-x,Y(-x),hd*.8],[x,Y(x),hd*.8,'mattone'],[x,yC,h,'mattone'],[-x,yC,h]],{c:'#7d8381'});const A=[P(-r,yC+.1,0),P(-r,yC+.1,z*.45)];for(let i=1;i<12;i++){const g=Math.PI*(1-i/12);A.push(P(r*Math.cos(g),yC+.1,z*.45+z*.45*Math.sin(g)))}A.push(P(r,yC+.1,z*.45),P(r,yC+.1,0));o+=fin(-x,yC+.05,0,2*x,h,'#9a5542')+poly(A,VET[0],'stroke="#e6dac2" stroke-width="2"')+fin(-r,yC+.15,0,2*r,Math.min(5,z*.4),'#f6d98e');let d='';for(let i=1;i<8;i++){const u=-r+2*r*i/8;d+='M'+P(u,yC+.2,0)+'L'+P(u,yC+.2,z*.45+z*.45*Math.sqrt(Math.max(0,1-(u/r)*(u/r))))}for(const q of[.4,.62])d+='M'+P(-r*(q>.45?.9:1),yC+.2,z*q)+'L'+P(r*(q>.45?.9:1),yC+.2,z*q);o+=pathL(d,'#dfe6e9',.6);
  /* tetto a due falde di vetro */const zr=h+(G?6:3),y1=Y(0)+2,e=hd*.8;o+=poly([P(-x,y1,e),P(0,y1,e+(zr-h)),P(0,yC,zr),P(-x,yC,h)],'#c5dde7')+poly([P(0,y1,e+(zr-h)),P(x,y1,e),P(x,yC,h),P(0,yC,zr)],'#8fb9ca')+poly([P(-x,yC,h),P(0,yC,zr),P(x,yC,h)],'#5b6468','stroke="#e6dac2" stroke-width="1"');d='';for(let i=1;i<9;i++){const k=i/9,yy=y1+(yC-y1)*k,ee=e+(h-e)*k;d+='M'+P(-x,yy,ee)+'L'+P(0,yy,ee+zr-h)+'L'+P(x,yy,ee)}o+=pathL(d,'#fff',.6);
  o+=insegna(0,yC+.3,h-(G?5.6:3),t,Math.min(G?4.2:2.1,(2*x-8)/t.length/.56),Math.min(2*x-5,t.length*(G?2.900:1.600)+3));if(S.club&&S.club.length<=18&&G)o+=lettere(0,yC+.3,h-9,S.nome,2.400,2*x-4,'#f4ead2');
  for(const k of[-1,1]){const u=k<0?-wa:wa-w,y=yC+(G?3:2);o+=massa([[u,y-w,zt],[u+w,y-w,zt,'mattone'],[u+w,y,zt,'mattone'],[u,y,zt]],{c:'#e6dac2'})+fin(u+w*.28,y+.2,zt*.3,w*.44,zt*.42,k<0?chiaroC():secC())+scudo(u+w/2,y+.3,zt*.82,w*.25)+box(u+w*.2,y-w*.8,w*.6,w*.6,G?3:1.800,'#5b6468','#454d51','#8d9290',zt)}}
 else{/* prua nera verso la strada */const tx=wa*.35,k=G?11:6,y0=yC-k,h1=hC*.86,h2=hC+(G?6:3),A=[[-wa+3,Y(-wa+3),hd],[wa-3,Y(wa-3),hd,'nero'],[wa,y0,h1,'nero'],[tx,yC,h2,'nero'],[-wa,y0,h1]];o+=massa(A,{c:'#39434a'});
  const I=(q,w)=>P(tx*(1-q)+w*q,yC*(1-q)+Y(w)*q,h2*(1-q)+hd*q);o+=poly([P(tx,yC,h2),I(1,-wa*.35),I(1,-wa*.05)],chiaroC())+poly([P(tx,yC,h2),I(1,wa*.1),I(1,wa*.28)],secC());let d='';for(let i=0;i<=8;i++)d+='M'+P(tx,yC,h2)+'L'+P(-wa+3+(cn-6)*i/8,Y(-wa+3+(cn-6)*i/8),hd);o+=pathL(d,'#7d8d95',.4);
  const l=tx+wa,g=Math.atan2(k,l);/* fascia luminosa sul lato lungo */const q=(u,z)=>P(-wa+l*u-.03,y0+k*u+.2,z+(h2-h1)*u);o+=poly([q(0,h1-hn-1),q(1,h1-hn-1),q(1,h1-1),q(0,h1-1)],chiaroC())+lettereG(-wa+l*.5,y0+k*.5+.4,h1-hn*.82-1+(h2-h1)*.5,g,t,hn*.8,l-(G?8:5),suC());if(S.club&&S.club.length<=18&&G)o+=lettereG(-wa+l*.5,y0+k*.5+.4,h1-hn-5+(h2-h1)*.5,g,S.nome,2.800,l-7,'#eef4f7')}
 /* negozi */
 {const hi=n>3||n>2&&G,w=muro(hi);let R=massa(ala(wa,X1,yN,hR,st===0?hR*.86:hR,0,hi),{c:TC});const rx=(wa+X1)/2-3,rw=X1-wa-12,ze=st===0?.9:st===3?1:1;
  if(n===4||n===3&&G){const v=G?7:4.5,x0=wa+6,x1=X1-(G?16:9),y1=yN-(G?10:5)-(st===3?3:0),z=hR*ze,u=st===0?(n>3?'metallo':'vetro'):st===2?'vetro':muro(1);R+=massa(st===1?[[x0,yb+2,z+v],[x1,yb+2,z+v,u],...davantiCurvo(x0,x1-3,y1-3,3,z+v,u,6)]:[[x0,yb+2,z+v],[x1,yb+2,z+v,u],[x1-(st===2?0:3),y1,z+v,u],[x0,y1,z+v]],{z:z*.99,c:TU})+(n>3&&st!==2?solare(x0+3,x1-5,yb+4,y1-2,z+v):tetto(x0+2,x1-4,yb+3,y1-2,z+v))}
  else if(n>4)R+=st===2?tetto(wa+4,X1-4,yb+4,yN-4,hR):solare(wa+7,X1-14,yb+4,yN-(st===1?9:5),hR*(st===0?.93:.97));
  else R+=tetto(wa+2,X1-(G?9:5),yb+2,yN-(st===1?6:3),hR*(st===0?.93:1));
  const nm=['','NEGOZIO','NEGOZIO','NEGOZIO','STORE','MEGASTORE'][n],sw=G?[0,0,0,20,26,34][n]:[0,0,0,13,18,22][n],sh=G?[0,0,0,6.5,11,14][n]:[0,0,0,4,5.5,7][n];
  if(altoR){if(st===2){/* tabellone d'epoca su tralicci sopra il tetto */const z=hR+(G?3:2),x=X1-sw-4;for(const u of[.1,.5,.9])R+=line([P(x+sw*u,yN-2,hR),P(x+sw*u,yN-2,z+1)],'#454d51',1.4);R+=schermo(x,yN-2,z,sw,sh)}
   else if(st===3){const q=(X1-(G?7:3)-wa),g=Math.atan2(G?6:3,q),z=Math.max(3,hR*.9-(G?5:3.6)-sh),Q=(u,v)=>P(wa+3+u*sw*Math.cos(g),yN-(G?6:3)+3*Math.tan(g)+u*sw*Math.sin(g)+.3,z+v*sh);R+=poly([Q(-.01,-.03),Q(1.01,-.03),Q(1.01,1.03),Q(-.01,1.03)],'#0b1116')+poly([Q(0,0),Q(1,0),Q(1,1),Q(0,1)],chiaroC())+poly([Q(.45,0),Q(1,0),Q(1,1),Q(.68,1)],secC())+scudo(0,0,0,sh*.3,(u,v)=>Q(.2+u/sw,.52+v/sh))}
   else R+=schermo(wa+(st===1?6:4),yN+(st===1?.1:.3),st===1?hR-sh-4.6:n>3&&G?11.3:hR*.94-sh-1.6,sw,sh)}
  if(n){if(st===3){const k=G?7:3,x1=X1-k,e=G?6:3,l=x1-wa,g=Math.atan2(e,l),big=altoR&&G;R+=lettereG(big?wa+l*.7:wa+l*.55,yN-e+e*(big?.7:.55)+.3,hR*(big?.89:.93)-(G?3.9:2.6),g,nm,G?3:1.900,big?l*.55:l-5,'#fff')}
   else if(st===0)R+=lettere(altoR&&!(n>3&&G)?(wa+3+sw+X1-(G?7:3))/2:rx,yN+.1,n>3&&G?5.6:hR*(G?.55:n>3?.5:.6),nm,G?(n>3?4.4:3.6):2.8,altoR&&!(n>3&&G)?X1-wa-sw-(G?12:7):rw,hi?'#fff':'#26343b');
   else R+=nomeAla(rx+3,yN,hR,nm,3,rw,hi)}
  o+=n?tocca('neg',R,rx,(yb+yN)/2,rw,32):R+vuoto('neg',rx,yN+4,'NEGOZI')}
 /* ingresso delle squadre: gli spogliatoi */
 {const w=G?15:14,q=S.x.spg,h=(G?[5,6.5,8,10]:[4,4.6,5.4,6.4])[q],x=X1+(G?0:-1),y1=yb+(G?12:4),m=['metallo','fasce','mattone','nero'][st];o+=tocca('spg',massa([[x,Y(x),h],[x+w,G?Math.min(Y(x+w),yb):yb-8,h,m],[x+w,y1,h,m],[x,y1,h]],{c:TB})+fin(x+2,y1+.1,0,4.5,3.6,'#11181c')+(st===2?insegna(x+w/2,y1+.2,h-(G?3.2:2.1),'SPOGLIATOI',G?1.900:1.300,w-2):lettere(x+w/2,y1+.1,h-(G?2.7:1.6),'SPOGLIATOI',G?2:1.6,w-1,st===3?'#fff':'#26343b')),x+w/2,y1,w+6,22)}
 o+=G?pullman(X1+1,yb+17)+(D>58?pullman(X1+1,yb+24):''):n>1||b>2?pullman(X1+1,yb+9):'';
 /* tornelli, pensilina, alberi, pennoni */
 {const z=G?11:5,yf=yR-(G?3.5:3),nt=G?10:6;for(let i=0;i<nt;i++)o+=box(-wa+3+i*(cn-6)/nt,yC+2.5,.8,2.4,1.3,'#dfe4e6','#8d979c','#f4f7f8');o+=gente(G?[[-14,yC+7],[-3,yC+8],[8,yC+6],[18,yC+8]]:[[-6,yC+5],[5,yC+5]])+dav;
  if(st===0)o+=pensilina(-wa-(G?7:3),wa+(G?7:3),yC,yf,z+1.5,z,G?6:4);
  else if(st===1){const B=G?9:5,k=G?9:5,A=davantiCurvo(-wa,wa,yC-B,B,z,1,14),E=davantiCurvo(-wa-3,wa+3,yC-B+1,B+k-1,z,1,14);for(const i of[2,5,9,12])o+=line([P(E[i][0],E[i][1]-1,0),P(E[i][0],E[i][1]-1,z)],'#e3e8ea',1.5);o+=poly(A.concat(E.slice().reverse()).map(v=>P(v[0],v[1],z)),'#fbfcfc','fill-opacity=".94" stroke="#c5ced2" stroke-width=".4"')+line(E.map(v=>P(v[0],v[1],z)),chiaroC(),G?2:1.4)}
  else if(st===2){const u=wa-(G?9:5.5)-1,y=yC+(G?8:4.5);for(let i=0;i<=4;i++)o+=line([P(-u+2*u*i/4,y-.5,0),P(-u+2*u*i/4,y-.5,z*.62)],'#454d51',1.3)+line([P(-u+2*u*i/4,y-.5,z*.62),P(-u+2*u*i/4,yC+.3,z*1.15)],'#454d51',.6);o+=poly([P(-u-1,yC,z*.66),P(u+1,yC,z*.66),P(u+1,y,z*.62),P(-u-1,y,z*.62)],'#5b6468')+poly([P(-u-1,y,z*.62),P(u+1,y,z*.62),P(u+1,y,z*.62-1),P(-u-1,y,z*.62-1)],chiaroC())}
  else{const tx=wa*.35,k=G?11:6,e=G?9:5;for(const[x,y]of[[-wa*.55,yC-k*.45+e*.5],[tx-2,yC+e-1.500],[wa*.75,yC-k*.5+e*.5]])o+=line([P(x,y,0),P(x,y,z)],'#59656b',1.6);o+=poly([P(-wa,yC-k,z+1),P(tx,yC,z+1),P(wa,yC-k,z+1),P(wa+2,yC-k+e*.6,z),P(tx,yC+e,z),P(-wa-2,yC-k+e*.6,z)],'#2b363d')+line([P(-wa-2,yC-k+e*.6,z),P(tx,yC+e,z),P(wa+2,yC-k+e*.6,z)],chiaroC(),G?2.4:1.6)}}
 const va=G?[X0+4,X0+16,X0+28,wa+14,wa+27,wa+40,wa+53]:[-45,-35,27,37,47];o+=va.filter(x=>x<xE-6).map(x=>vasca(x,yR-4.5)).join('');
 for(const x of G?[X0-10,X0-6,X0-2]:[X0+1,X0+4.5]){const[p,q]=P(x,yR-4,G?17:13).split(',').map(Number);o+=line([P(x,yR-4,0),P(x,yR-4,G?17:13)],'#8d979c',.7)+`<path d="M${p} ${q}q2.5 -1.5 5 0t4 0v5q-2 1.5 -4 0t-5 0z" fill="${x===X0-6||x===X0+1?secC():chiaroC()}" stroke="#0003" stroke-width=".2"/>`}
 let d='';for(let x=xO;x<xE+3;x+=4)d+='M'+P(x,yR-1.6,0)+'L'+P(x,yR-1.6,1.3);o+=pathL(d,'#59656b',.9);
 return o+gente([[-30,yR-3],[-38,yR-6],[34,yR-3],[41,yR-5],[2,yR-1],[X1-6,yR-3]].filter(p=>p[0]<xE-3))}

function basi(m){if(S.x.neg<4)return'';const B=[],di=(k,s)=>{const w=2*m[k].h,n=Math.max(2,Math.round(w/9));for(let i=0;i<n;i++){const u=-m[k].h+w*(i+.5)/n;B.push({H:m[k].top,w:w/n,ban:k==='d'&&Math.abs(u)>45?1+i%2:0,F:(t,z,d)=>pt(k,s>0?-m[k].h+w*(i+t)/n:m[k].h-w*(i+t)/n,m[k].out+(d||0),z)})}},an=(q,A,C)=>{const x=(i,z,d)=>{const t=i/6,a=t*Math.PI/2;return pa(q,a,m[A].out*(1-t)+m[C].out*t+(d||0),z)};for(let i=0;i<6;i++)B.push({H:m[A].top,w:8,F:(t,z,d)=>x(q[0]>0?i+t:i+1-t,z,d)})};
 di('e',-1);if(S.l.a.p){const n=B.length;an(AN[3],'d','o');B.splice(n,6,...B.slice(n).reverse());an(AN[2],'d','e')}di('d',1);return vetrine(B)}
function disegna(){const m={};['t','d','o','e'].forEach(k=>m[k]=misura(k));const N=posti(),ru=N<3500,gr=N>=20000,alto=['t','d','o','e'].some(k=>S.l[k].r>1),oo=k=>S.l[k].p?m[k].out:14;
 KY=alto?.8:.66;KZ=alto?.6:.75;if(T().con){KY=.74;KZ=.66}B=[1e9,1e9,-1e9,-1e9];const CO=T().con?conca():null;
 const yN=CO?-CO.Y:-PY-oo('t'),yS=CO?CO.Y:PY+oo('d');let xO=CO?-CO.X:-PX-oo('o'),xE=CO?CO.X:PX+oo('e'),dietro='',davanti='',suolo='';if(faseIn()>2){xO=Math.min(xO,-76);xE=Math.max(xE,78)}const yR=yS+profondo();
 suolo=libero(()=>{const r=(a,b,c,d,f,x)=>poly([P(a,b),P(c,b),P(c,d),P(a,d)],f,x);let s=r(-900,-900,900,900,T().suolo||(ru?'#9DB56B':gr?'#A8AF9F':'#9FB07C'))+(S.g?r(-900,-900,900,900,'url(#grana)'):'');
  if(ru){s+=r(xO-150,yN-190,xO-14,yN-44,'#D9BE6A')+r(xE+16,yN-150,xE+150,yN+30,'#88A654')+r(xO-160,yN-26,xO-16,yS+40,'#B4C27A');
   for(let i=0;i<14;i++)s+=line([P(xE+22+i*7,yN-120),P(xE+22+i*7,yN+24)],'#5F8238',2.6,'stroke-dasharray="3 1.4"');for(let i=0;i<20;i++)s+=line([P(xO-145+i*7,yN-186),P(xO-145+i*7,yN-48)],'#c7a950',1)}
  else for(const[a,b]of[[xO-63,yS-30],[xE+12,yS-50]]){s+=r(a,b,a+48,b+40,'#8b918d');for(let i=0;i<=12;i++)s+=line([P(a+i*4,b+3),P(a+i*4,b+15)],'#fff9',.5)+line([P(a+i*4,b+24),P(a+i*4,b+36)],'#fff9',.5)}
  const st=ru?'#D8C79C':'#7f8583';s+=r(-900,yR,900,yR+11,st)+r(xO-13,-900,xO-5,yR,st);if(!ru)s+=line([P(-900,yR+5.5),P(900,yR+5.5)],'#fff',.8,'stroke-dasharray="6 5"');
  return s+r(xO-4,yN-5,xE+5,yR-2,ru?'#C9BB8F':T().piazza||'#BFC3BA')+(S.g&&!ru?r(xO-4,yN-5,xE+5,yR-2,'url(#lastre)'):'')});
 if(ru&&T().case==='nordiche'){dietro+=libero(()=>{let s='';for(let i=0;i<11;i++)s+=abete(xO-30+i*19,yN-40-(i%3)*6,17+(i*5)%8);return s});dietro+=legno(-50,yN-28,15,9,5,'#a63c2e','#7f2c22')+legno(-18,yN-30,12,9,5,'#d9a441','#ad8130')+legno(10,yN-27,16,9,5.5,'#a63c2e','#7f2c22')+abete(34,yN-18,15)+abete(xO-15,-14,14);davanti+=abete(xE+12,-18,15)+abete(xE+14,8,12)+auto(-18,yS+17,'#e8e4d8')+auto(-9,yS+17,'#1057B8')+abete(xE-2,yS+16,14)}
 else if(ru){dietro+=libero(()=>{let s='';for(let i=0;i<9;i++)s+=cipresso(xE+30-i*4,yN-34-i*.5,13+(i*5)%4);for(let i=0;i<5;i++)s+=albero(xO-24-i*13,yN-34+(i%2)*6,10+i%3*2);return s});
  dietro+=campanile(-14,yN-34)+casa(-46,yN-31,24,13,7,'#e9cfa0','#c2a273',4)+casa(4,yN-27,17,11,6,'#d99b77','#b0714f',3)+casa(-6,yN-28,8,10,8,'#f0e2c2','#c9b78f',1)+cipresso(26,yN-14,14)+cipresso(31,yN-15,11);
  dietro+=albero(xO-19,-12,10);davanti+=albero(xE+11,-20,11)+albero(xE+12,6,9)+auto(-18,yS+17,'#e8e4d8')+auto(-10,yS+17,'#C8102E')+auto(-2,yS+17,'#5AAEE8')+cipresso(xE-3,yS+16,13);
  davanti+=libero(()=>albero(xO-22,yS+8,12)+albero(xE+22,yS+12,13)+albero(20,yR+21,12)+albero(-60,yR+23,13)+cipresso(50,yR+21,13))}
 else{dietro+=libero(()=>{let s='';if(T().case==='no')return s;/* due file ai lati della strada, che passa tra xO-13 e xO-5: a destra più staccati, perché l'altezza li fa salire sulla carreggiata */const K=T().case;if(K==='inglesi'){for(let j=0;j<4;j++)s+=schiera(xO-14+j*44-(j<1?48:0),yN-34,j<1?5:6);return s}if(K==='deserto'){for(let i=-3;i<8;i++)s+=i%3?palma(xO+9+i*17,yN-26-(i&1)*9,20):palazzo(xO+4+i*17,yN-48,15,12,10+(i*5+30)%9,'#ead9b5','#c4ab7c');return s}for(let i=-5;i<10;i++)if(!gr||i%2)s+=palazzo(i<0?xO-50+(i+1)*25:xO+9+i*25,yN-46-(i&1)*9,17,12,12+((i+9)*7)%13,['#e3cfae','#d9b08c','#e8e2d2','#c9b3a0'][(i+8)%4],['#b9a27e','#ac8160','#bdb6a2','#9b8571'][(i+8)%4]);return s});
  dietro+=libero(()=>{let s='';for(let x=xO;x<xE+8;x+=13)s+=pianta(x,yN-13,T().verde?13:9);return s});
  davanti+=libero(()=>{let s='';for(let i=0;i<10;i++)if(i%4!==2)s+=auto(xE+13+(i%5)*8.1,yS-46+(i>4?21:0),['#e8e4d8','#C8102E','#1057B8','#2b3038','#F5C400'][i%5]);for(let y=yS-60;y>yN;y-=16)s=pianta(xE+9,y,T().verde?13:9)+s;for(let x=xO;x<xE;x+=15)s+=pianta(x,yR+17,T().verde?13:9);return s})}
 davanti+=fronte({yS,yR,xO,xE,top:CO?CO.tp:m.d.top,yW:CO?CO.yW:x=>{const a=Math.abs(x);if(a<=PX||!S.l.a.p)return PY+(S.l.d.p?m.d.out:10);const e=x<0?m.o.out:m.e.out,u=Math.min(1,(a-PX)/e);return PY+m.d.out*Math.sqrt(1-u*u)}});
 let o='';if(CO){const cp=campo(ru,S.x.cam);o=`<g data-e="cam">${CO.sotto}</g>`+cp+CO.o;davanti+=CO.sg}else{const q=S.x.luc,lh=(ru?[0,15,19,24,28]:[0,22,24,27,31])[q]+(ru?0:Math.max(0,m.t.top-10)),/* sul bordo dell'ultima fila se gli angoli ci sono, altrimenti a terra nell'angolo, accanto alle tribune */
 tre=S.l.a.p&&['t','d','o','e'].every(k=>S.l[k].r>2),bordo=(sx,sy,a)=>{const A=m[sy<0?'t':'d'],C=m[sx<0?'o':'e'],t=a/(Math.PI/2),d=A.out*(1-t)+C.out*t;return[sx*(PX+d*Math.sin(a)),sy*(PY+d*Math.cos(a)),A.top*(1-t)+C.top*t]},
 faro=(sx,sy)=>{const tetto=S.x.tet||S.l[sy<0?'t':'d'].c;if(tetto)return tre?torre(...bordo(sx,sy,.8).map((v,i)=>i<2?v:v+9)):'';if(!S.l.a.p)return sy<0?luce(sx<0?-PX+8:PX+9,-PY-13,lh,q,0):luce(sx*(PX+9),PY+9,lh,q,0);const[x,y,z]=bordo(sx,sy,sy<0&&!tre?.4:.8);if(tre)return torre(x,y,z+9)+luce(x,y,z+9+[0,8,9,11,13][q],q,z+9);return luce(x,y,z+[0,10,11,13,15][q],q,z-1)},
 la1=faro(-1,-1)+faro(1,-1),la2=faro(-1,1)+faro(1,1);
 o+=campo(ru,S.x.cam)+la1+angolo(AN[1])+lato('t');
 /* con gli angoli costruiti: appeso al tetto se l'angolo è coperto, altrimenti in piedi sull'ultima fila, disegnato per ultimo così niente lo copre. Senza angoli: a terra nell'angolo */
 const su=S.l.a.p,due=S.x.tab>2,ta=(n,i)=>{if(!su)return tab(n,n*(PX+12),-PY-11,0,0,ru,i);const cop=S.x.tet||S.l.a.c,w=tre&&!cop?1.25:.95,[x,y,z]=bordo(n,-1,w);if(!cop)return tab(n,x,y,z,0,ru,i);
  const D=Math.hypot(Math.abs(x)-PX,Math.abs(y)-PY),d=S.x.tet?D0+3:D-(D-D0)*.7;return tab(n,n*(PX+d*Math.sin(.8)),-PY-d*Math.cos(.8),z+(S.x.tet?10:8),1,ru,i)},tb=ta(-1,S.x.tab)+(due?ta(1,S.x.tab):'');if(!su)o+=tb;
 o+=lato('o')+angolo(AN[0])+(S.x.bar>3?(()=>{const g=m.t.a[0],h=m.e.a[0],pp=[];for(let i=0;i<=6;i++)pp.push((d,z)=>pa(AN[0],.12+i*.19,d,z));return panoramico(pp,Math.min(g.d+g.D,h.d+h.D)-(m.t.a[1]&&m.e.a[1]?3:9),g.z1+1.5,m.t.a[1]&&m.e.a[1]?11:8)})():'')+angolo(AN[3])+lato('e')+lato('d')+angolo(AN[2])+basi(m)+(S.x.tet?anello(m):'')+la2;
 for(const k of['t','o','e','d'])if(S.l[k].p&&(S.l[k].c||S.x.tet))o+=filaLuci(k,m,q);if(su)o+=tb;
 if(S.lav.some(x=>x.k==='x'&&(x.v==='sui'||x.v==='tet')))davanti+=gru(P(xE-14,yS+18,0));
 const fq=S.l.a.p?bordo(1,-1,tre?.8:.4):[PX+9,-PY-13,0],fz=S.l.a.p?fq[2]+(tre?9:0)+[0,10,11,13,15][q]:lh;davanti+=S.segni?segnalini(m,yS,[fq[0],fq[1],fz+9],bordo,tb):''}
 if(CO&&S.lav.some(x=>x.k==='x'&&(x.v==='sui'||x.v==='tet')))davanti+=gru(P(xE-14,yS+18,0));
 if(S.segni)for(const k of['bar','neg','spg'])if(S.pos[k]&&(k!=='neg'||S.x.neg))davanti+=segno(k,S.pos[k]);
 const mg=3,b=B;B=null;const vb=[b[0]-mg,b[1]-mg,b[2]-b[0]+2*mg,b[3]-b[1]+2*mg].map(v=>v.toFixed(1)).join(' ');
 return '<svg class="stv" role="img" aria-label="Lo stadio, '+posti()+' posti" viewBox="'+vb+'"><defs><pattern id="stmat" width="4" height="2.4" patternUnits="userSpaceOnUse"><rect width="4" height="2.4" fill="#d9a27f"/><path d="M.1 .1h3.6v.95H.1zM-1.9 1.3h3.6v.95h-3.6zM2.1 1.3h3.6v.95H2.1z" fill="#B4603F"/></pattern>'+(S.g?`<pattern id="mat-in" width="3.2" height="2" patternUnits="userSpaceOnUse" patternTransform="skewY(13)"><rect width="3.2" height="2" fill="#c08a78"/><path d="M.1 .1h3v.8H.1zM-1.500 1.100h3v.8h-3zM1.700 1.100h3v.8h-3z" fill="#a2523f"/><path d="M.1 .1h3v.8H.1z" fill="#96483a"/></pattern><linearGradient id="omb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0a0f12" stop-opacity=".45"/><stop offset="1" stop-color="#0a0f12" stop-opacity="0"/></linearGradient><radialGradient id="luce" cx=".5" cy=".45" r=".62"><stop offset="0" stop-color="#f4ffd0" stop-opacity=".2"/><stop offset=".6" stop-color="#f4ffd0" stop-opacity="0"/><stop offset="1" stop-color="#0b2a12" stop-opacity=".3"/></radialGradient><pattern id="erba" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M1 1.200v-.9M3.200 3.400v-1M5.500 1.900v-.9M6.300 4.300v-.8M2 4.800v-.7" stroke="#1c5a26" stroke-width=".3" opacity=".5"/><path d="M4.300 1.100v-.8M.6 3.100v-.8M5 4v-.8" stroke="#c9ef9b" stroke-width=".28" opacity=".45"/></pattern><pattern id="grana" width="23" height="17" patternUnits="userSpaceOnUse"><path d="M3 4h1M11 2h.8M18 7h1.200M7 12h.8M15 14h1M21 11h.7" stroke="#000" stroke-width=".7" opacity=".13"/><path d="M5 8h1M13 6h.8M20 15h1M2 15h.8M9 16h1" stroke="#fff" stroke-width=".7" opacity=".22"/></pattern><pattern id="lastre" width="6" height="5" patternUnits="userSpaceOnUse" patternTransform="matrix(.94 .2 -.34 .7 0 0)"><path d="M0 0H6M0 0V5" stroke="#6d736c" stroke-width=".3" opacity=".5" fill="none"/></pattern>`:'')+'</defs>'+suolo+dietro+o+davanti+'</svg>'}
Famosi.attrezzi({P,line,asta,rampa,poly,box});
/* g = aspetto: progetto famoso (F.fam, nome del club), altrimenti il tipo ricavato da squadra, paese e grandezza (chi = {n, c}). Senza niente: lo stadio di sempre */
return {disegna:(F,lega,colori,sel,nome,segni,chi)=>{const f=F.fam&&Famosi.di(F.fam),g=f?f.g():chi?Tipi.di(chi.n,chi.c,posti0(F)):undefined;
 S={pos:{},stile:chi&&chi.stile,segni:segni,g:g,F:F,rif:f?F.rif:null,sigla:g&&g.sigla,club:String(chi&&chi.n||'').toUpperCase().replace(/[<>&]/g,''),nome:String(nome||'Arena').toUpperCase().replace(/[<>&]/g,''),l:F.l,x:F.x,lav:F.lav,pr:F.pr,T:F.T,c:f?f.c:colori,q:f&&f.club.length<2?f.c:colori,sel:sel};LG=lega;return disegna()}};
function posti0(F){return F.rif0||Finanze.posti(F)}
})(typeof module!=="undefined"?require("./finanze.js"):Finanze,typeof module!=="undefined"?require("./stadi_famosi.js"):StadiFamosi,typeof module!=="undefined"?require("./stadi_tipi.js"):StadiTipi);
if(typeof module!=="undefined")module.exports=StadioVista;
