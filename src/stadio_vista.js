/* Disegno dello stadio in assonometria, a pezzi: rustico in piccolo, arena con gli anelli. Aspetto deciso in docs/FINANZE.md, prova in studi/stadio/bozza.html.
   StadioVista.disegna(fin, lega, colori, lato scelto, nome sulla facciata, segni) restituisce un <svg>; ogni lato è un <g data-l>, ogni elemento con un livello (bar, luci, campo, spogliatoi, tabellone, negozi) un <g data-e>. fin = W.mio.fin (finanze.js). Nessun accesso alla pagina */
var StadioVista=(function(Finanze){
"use strict";
let S=null,LG=null;
const L=Finanze.LATI,lim=(x,a,b)=>Math.max(a,Math.min(b,x)),posti=()=>Finanze.posti(S),pieno=(k,i)=>Finanze.pieno(S,LG,k,i),incorso=k=>Finanze.incorso(S,k),base=k=>Math.min(S.l[k].p,L[k].m[0]);
/* disegno: assonometria ruotata di 20 gradi. x lungo il campo, y verso chi guarda, z altezza, in metri */
const CT=Math.cos(.35),ST=Math.sin(.35),PX=52.5,PY=34,D0=8;let KY=.66,KZ=.75,B=null;
const P=(x,y,z)=>{const a=x*CT-y*ST,b=(x*ST+y*CT)*KY-(z||0)*KZ;if(B){B[0]=Math.min(B[0],a);B[1]=Math.min(B[1],b);B[2]=Math.max(B[2],a);B[3]=Math.max(B[3],b)}return a.toFixed(1)+','+b.toFixed(1)};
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
const tocca=(k,c,x,y,w,h)=>{const[a,b]=P(x,y,0).split(',').map(Number);w=Math.max(20,w);h=Math.max(20,h);return`<g data-e="${k}"><rect x="${a-w/2}" y="${b-h+4}" width="${w}" height="${h}" fill="#fff" fill-opacity="0"/>${c}</g>`};
/* posto libero per un elemento che non c'è ancora */
const vuoto=(k,x,y,t)=>{const[a,b]=P(x,y,0).split(',').map(Number);return tocca(k,`<circle cx="${a}" cy="${b-3}" r="3.6" fill="#fff" opacity=".85"/><path d="M${a-1.9} ${b-3}h3.8M${a} ${b-4.9}v3.8" stroke="#2f5a34" stroke-width="1"/><text x="${a}" y="${b+4.5}" text-anchor="middle" font-family="Oswald,sans-serif" font-size="3.6" fill="#2b3328">${t}</text>`,x,y,20,20)};
const ombrellone=(x,y,c)=>{const[a,b]=P(x,y,0).split(',').map(Number);return`<ellipse cx="${a+.8}" cy="${b}" rx="2.4" ry="1" fill="#1d2b16" opacity=".25"/><path d="M${a} ${b}v-3.6" stroke="#6b4a2c" stroke-width=".4"/><path d="M${a-2.6} ${b-3}q2.6 -3 5.2 0z" fill="${c}"/><path d="M${a-.9} ${b-3}q.9 -3 1.8 0z" fill="#fff"/>`};
/* bar: chiosco, bar con i tavolini, tavola calda, ristorante a due piani */
const bar=(x,y,n)=>{const c=S.c[0],w=[0,8,12,16,19][n];let o='';
 if(n<2)o=banco(x,y,c,'BAR');
 else{const h=n<4?4.4:8.4,d=n<4?5.5:7;o=ombra(x+w*.6,y+3,w*.55)+box(x,y,w,d,h,n<3?'#f0dcae':n<4?'#e9cfa0':'#e8e2d2',n<3?'#c9b07f':'#b9a27e',n<4?'#C4623A':'#8b918d');
  for(let i=0;i<Math.floor(w/3.6);i++){o+=fin(x+.8+i*3.6,y+d,.4,2.4,2.4,i===1?'#5b3a1e':'#ffe9a8');if(n>3)o+=fin(x+.8+i*3.6,y+d,4.9,2.4,2.4,'#ffe9a8')}
  if(n>3)o+=line([P(x,y+d,4.2),P(x+w,y+d,4.2),P(x+w,y,4.2)],c,.9);
  for(let i=0;i<w/2;i++)o+=poly([P(x+i*2,y+d,h-.9),P(x+i*2+2,y+d,h-.9),P(x+i*2+2,y+d+1.8,h-1.8),P(x+i*2,y+d+1.8,h-1.8)],i%2?'#fff':c);
  o+=scritta(x+w/2,y+d+.1,h+.3,['','','BAR','TAVOLA CALDA','RISTORANTE'][n],2.5,'#5b3a1e');for(let i=0;i<n;i++)o+=ombrellone(x+2+i*4.6,y+d+5,i%2?S.c[1]:c)}
 return tocca('bar',o,x+w/2,y+5,w+8,22)};
/* spogliatoi: prefabbricato, casetta, palazzina, blocco moderno */
const spogliatoi=(x,y,n)=>{const w=[8,10,13,15][n],d=[3.4,5,6,7][n],h=[2.7,3.4,4.6,6.6][n];let o;
 if(n===1)o=casa(x,y,w,d,h,'#e6d3ac','#bda87e',2);
 else{o=ombra(x+w*.6,y+d/2,w*.55)+box(x,y,w,d,h,['#c4ccc9','','#efe6cf','#dfe6e8'][n],['#8f9a97','','#c2b48f','#9fb0b6'][n],['#9aa5a2','','#8b918d','#59636a'][n]);
  if(!n)for(let i=1;i<8;i+=1.3)o+=line([P(x+i,y+d,.2),P(x+i,y+d,h-.2)],'#a4aeab',.3);
  o+=fin(x+1,y+d,0,1.6,2.1,'#5b3a1e');for(let i=0;i<n+1;i++)o+=fin(x+3.6+i*(w-4.6)/(n+1),y+d,n>2?.5:1.2,n>2?2.4:1.4,n>2?h-1.4:1.1,'#8fc3d6');if(n>1)o+=poly([P(x,y+d,h),P(x+w,y+d,h),P(x+w,y+d,h-.7),P(x,y+d,h-.7)],S.c[0])}
 return tocca('spg',o+scritta(x+w/2,y+d+.1,h+(n===1?2.6:.4),'SPOGLIATOI',1.9,'#4a3b28'),x+w/2,y+d,w+6,20)};
/* materiali di un settore: legno e mattoni in piccolo, intonaco, poi cemento */
const mat=k=>S.l[k].r>1?2:base(k)<1500?0:1;
const MUR=[['url(#stmat)','#8d4a30'],['#e6d9bb','#bba984'],['#ecd9ae','#bf9d68']];
function misura(k){const l=S.l[k],f=base(k)/L[k].m[0],lf=lim(1.8*Math.sqrt(f),.25,1),h=(k==='t'||k==='d'?PX:PY)*lf,D=Math.max(5.5,26*Math.pow(lim(f/lf,0,1),.7)),a=[{d:D0,D,z0:1.4,z1:1.4+D*.48}];
 if(l.r>1)a.push({d:D0+23,D:19,z0:18,z1:33});if(l.r>2)a.push({d:D0+39,D:20,z0:38,z1:55});return{h,a,out:a[a.length-1].d+a[a.length-1].D,top:a[a.length-1].z1}}
function gradoni(cv,g,seat,fill,seme,mt){const n=Math.max(3,Math.round(g.D/(mt===2?3.1:2.7))),z=i=>g.z0+(g.z1-g.z0)*i/n,d=i=>g.d+g.D*i/n;let o='';
 o+=poly(cv(d(0),g.z0),'none')+poly(cv(d(0),Math.max(0,g.z0-1.5)).concat(cv(d(0),g.z0).reverse()),mt?/^#fff/i.test(S.c[1])?'#e9ece8':S.c[1]:'#7a4a26');
 const G=mt===2?.55:1; /* nelle arene, viste da lontano, il pubblico è più tenue: i colori restano puliti */
 o+=poly(cv(d(0),g.z0).concat(cv(d(n),g.z1).reverse()),seat?S.c[0]:mt?'#858b87':'#6f4524')+(seat?poly(cv(d(0),g.z0).concat(cv(d(n),g.z1).reverse()),'#000','opacity=".22"'):'');
 for(let i=0;i<n;i++){const r=cv(d(i+.55),z(i+.55)),st=seat?(i===n-1?S.c[1]:S.c[0]):mt?(i%2?'#bcc0ba':'#a9aea8'):(i%2?'#c08a52':'#a87343');o+=line(r,st,1.6);
  if(fill>.03&&i<n-(seat?1:0)){const g1=(.9/fill-.9+.12)*(mt===2?1.6:1),s2=(g1*2+1).toFixed(2);o+=line(r,['#f4e3d0','#2b3038','#f7f7f4'][(i+seme)%3],1.2,`opacity="${G}" stroke-dasharray="1 ${s2}" stroke-dashoffset="${((i*1.7+seme)%5).toFixed(1)}"`);if(mt<2)o+=line(r,i%2?S.c[0]:'#d8a47f',1.35,`stroke-dasharray="1 ${s2}" stroke-dashoffset="${((i*1.7+seme)%5+1+g1).toFixed(2)}"`)}}
 return o}
function bandiere(k,m){let o='';const n=Math.max(2,Math.round(m.h/9));for(let i=0;i<=n;i++){const u=-m.h+2*m.h*i/n,z=m.top+(S.l[k].c?8:0),[a,b]=pt(k,u,m.out,z+5).split(',').map(Number);o+=line([pt(k,u,m.out,z),pt(k,u,m.out,z+5)],'#5b4636',.5)+`<path d="M${a} ${b}q2 -1.2 3.6 0t3.6 0v2.5q-2 1.2 -3.6 0t-3.6 0z" fill="${S.c[i%2]}" stroke="#0003" stroke-width=".2"/>`}return o}
function lato(k){const l=S.l[k],sel=S.sel===k,m=misura(k),mt=mat(k),cv=(d,z)=>[pt(k,-m.h,d,z),pt(k,m.h,d,z)],ha=k==='t'||k==='d'?PX:PY;let o='';
 if(!l.p){const[a,b]=pt(k,0,D0+3.5,0).split(',').map(Number);return`<g data-l="${k}">${poly([pt(k,-ha*.6,D0,0),pt(k,ha*.6,D0,0),pt(k,ha*.6,D0+7,0),pt(k,-ha*.6,D0+7,0)],'#ffffff2e',`stroke="${sel?'#FFD23F':'#fff'}" stroke-width=".8" stroke-dasharray="2.5 2"`)}<circle cx="${a}" cy="${b}" r="4.4" fill="#fff"/><path d="M${a-2.3} ${b}h4.6M${a} ${b-2.3}v4.6" stroke="#2f5a34" stroke-width="1.2"/></g>`}
 o+=poly([pt(k,-m.h,D0,0),pt(k,m.h,D0,0),pt(k,m.h,m.out,0),pt(k,-m.h,m.out,0)].map((p,i)=>{const[a,b]=p.split(',').map(Number);return(a+m.top*.7)+','+(b+m.top*.12)}),'#1d2b16','opacity=".3"');
 
 m.a.forEach((g,i)=>{o+=gradoni(cv,g,l.s,pieno(k,i),i+k.charCodeAt(0),mt);
  for(let x=-m.h+11;x<m.h-4;x+=13)o+=line([pt(k,x,g.d,g.z0),pt(k,x,g.d+g.D,g.z1)],mt?'#e0e3dd':'#dcb98a',mt===2?.6:.9,mt===2?'opacity=".6"':'');
  if(k==='t'&&i===0&&S.x.sui){const w=m.h*S.x.sui/4,q=g.d+g.D;o+=poly([pt(k,-w,q,g.z1+.4),pt(k,w,q,g.z1+.4),pt(k,w,q,g.z1+4),pt(k,-w,q,g.z1+4)],'#FFE39A','stroke="#3b4148" stroke-width=".6"');for(let x=-w;x<w;x+=5)o+=line([pt(k,x,q,g.z1+.4),pt(k,x,q,g.z1+4)],'#3b4148',.5)}
  /* fianco */
  o+=poly([pt(k,m.h,g.d,i?g.z0-3:0),pt(k,m.h,g.d,g.z0),pt(k,m.h,g.d+g.D,g.z1),pt(k,m.h,g.d+g.D,i?g.z1-7:0)],k==='o'||k==='e'?MUR[mt][0]:MUR[mt][1])+line([pt(k,m.h,g.d,g.z0),pt(k,m.h,g.d+g.D,g.z1)],mt?'#f3efe2':'#dcb98a',.9)});
 /* parete esterna, solo dei lati verso chi guarda */
 if(k==='d'||k==='e'){o+=poly(cv(m.out,m.top).concat(cv(m.out,0).reverse()),MUR[mt][k==='e'?1:0]);
  if(mt)for(let x=-m.h+4;x<m.h-1;x+=8){o+=poly([pt(k,x,m.out,0),pt(k,x+4.4,m.out,0),pt(k,x+4.4,m.out,Math.min(m.top*.5,6)),pt(k,x+2.2,m.out,Math.min(m.top*.64,7.6)),pt(k,x,m.out,Math.min(m.top*.5,6))],k==='e'?'#5b5548':'#6d6657');for(let z=11;z<m.top-6;z+=8)o+=poly([pt(k,x-.6,m.out,z),pt(k,x+5,m.out,z),pt(k,x+5,m.out,z+3.4),pt(k,x-.6,m.out,z+3.4)],'#4b6472')}
  else for(let x=-m.h;x<=m.h+.1;x+=m.h/3)o+=line([pt(k,x,m.out,0),pt(k,x,m.out,m.top)],'#6e3621',1.1);
  o+=poly(cv(m.out,m.top+.6).concat(cv(m.out,m.top-(mt?1.8:.7)).reverse()),mt?S.c[0]:'#dcb98a');
  if(k==='d'&&mt===2){const h=Math.min(7,3.6*m.h/S.nome.length),w=h*S.nome.length*.3+2,z=m.top*.5+3.2;o+=poly([pt(k,-w,m.out,z-1.6),pt(k,w,m.out,z-1.6),pt(k,w,m.out,z+h),pt(k,-w,m.out,z+h)],'#2b3338')+scritta(0,PY+m.out,z,S.nome,h,'#fff')}}
 if(l.c&&!S.x.tet)o+=tetto(cv,m,mt,k,()=>{let s='';for(let x=-m.h;x<=m.h+.1;x+=m.h/(mt?4:8))s+=line([pt(k,x,m.out+1.5,m.top+6),pt(k,x,m.out-(m.out-D0)*.7,m.top+8)],mt?'#fff':'#7b3f22',.7);return s});
 if(mt<2&&!S.x.tet)o+=bandiere(k,m);
 if(sel)o+=poly([pt(k,-m.h,D0,0),pt(k,m.h,D0,0),pt(k,m.h,m.out,m.top),pt(k,-m.h,m.out,m.top)],'none','stroke="#FFD23F" stroke-width="1.5" stroke-linejoin="round"');
 if(incorso(k))o+=gru(pt(k,m.h*.45,m.out+3,0));
 return`<g data-l="${k}">${o}</g>`}
function tetto(cv,m,mt,k,co){const q=m.out-(m.out-D0)*.7,a=cv(m.out+1.5,m.top+6),b=cv(q,m.top+8),v=k==='d'||k==='e'||k==='a';let o='';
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
 if(q[0]>0||q[1]>0)v.slice(0,-1).forEach((a,j)=>{const b=v[j+1],w=(a+b)/2,nx=q[0]*Math.sin(w),ny=q[1]*Math.cos(w);if(nx*ST+ny*CT>0)o+=poly([pa(q,a,m.out,m.top),pa(q,b,m.out,m.top),pa(q,b,m.out,0),pa(q,a,m.out,0)],MUR[Math.max(1,mat(q[2]))][nx*CT-ny*ST>.5?1:0])+arco(q,a,b,m)+line([pa(q,a,m.out,m.top-1),pa(q,b,m.out,m.top-1)],S.c[0],2)});
 if(l.c&&!S.x.tet)o+=tetto((d,z)=>v.map(a=>pa(q,a,d,z)),m,1,'a',()=>'');
 if(S.sel==='a')o+=line(v.map(a=>pa(q,a,m.out,m.top)),'#FFD23F',1.6)+line(v.map(a=>pa(q,a,D0,0)),'#FFD23F',1.6);
 return`<g data-l="a">${o}${incorso('a')?gru(pa(q,.8,m.out+2,0)):''}</g>`}
function campo(ru,q){const br=q<2;let c=poly([P(-PX-6,-PY-6),P(PX+6,-PY-6),P(PX+6,PY+6),P(-PX-6,PY+6)],br?'#6f9a48':q<3?'#4a8a41':'#2f7437');const v=br?['#7fae50','#76a54a']:q<3?['#5aa84e','#4f9a46']:['#43a04e','#38893f'];
 for(let i=0;i<10;i++)c+=poly([P(-PX+i*10.5,-PY),P(-PX+i*10.5+10.5,-PY),P(-PX+i*10.5+10.5,PY),P(-PX+i*10.5,PY)],v[i%2]);
 const w='stroke="#fff" stroke-width=".7" fill="none"',giro=(x,y,r,f,e)=>{const a=[];for(let i=0;i<=24;i++)a.push(P(x+r*Math.cos(i/24*6.283)*(1+(e||0)*Math.sin(i*2.4)),y+r*(e?1.5:1)*Math.sin(i/24*6.283)*(1+(e||0)*Math.cos(i*1.7))));return f?poly(a,f,'opacity=".55"'):line(a,'#fff',.7)},rt=(x,h,d)=>line([P(x,-h),P(x+d,-h),P(x+d,h),P(x,h)],'#fff',.7);
 if(q>2)for(let i=0;i<7;i++)if(i%2)c+=poly([P(-PX,-PY+i*9.714),P(PX,-PY+i*9.714),P(PX,-PY+i*9.714+9.714),P(-PX,-PY+i*9.714+9.714)],'#fff','opacity=".07"');
 if(br)c+=giro(-PX+5,0,5,'#b08d55',.2)+giro(PX-5,0,5,'#b08d55',.2)+giro(0,1,4,'#b08d55',.25)+giro(-20,-PY+5,4,'#a59a55',.3)+giro(24,14,3.5,'#a59a55',.3);
 c+=poly([P(-PX,-PY),P(PX,-PY),P(PX,PY),P(-PX,PY)],'none','stroke="#fff" stroke-width=".7"')+line([P(0,-PY),P(0,PY)],'#fff',.7)+giro(0,0,9.15)+rt(-PX,20,16.5)+rt(PX,20,-16.5)+rt(-PX,9,5.5)+rt(PX,9,-5.5);
 for(const s of[-1,1])c+=poly([P(s*PX,-3.7),P(s*PX,-3.7,2.6),P(s*(PX+2.4),-3.7,0)],'#fff6')+poly([P(s*PX,-3.7,2.6),P(s*PX,3.7,2.6),P(s*(PX+2.4),3.7),P(s*(PX+2.4),-3.7)],'#fff6')+line([P(s*PX,-3.7),P(s*PX,-3.7,2.6),P(s*PX,3.7,2.6),P(s*PX,3.7)],'#fff',1);
 for(const x of[-PX,PX])for(const y of[-PY,PY])c+=line([P(x,y),P(x,y,2.4)],'#fff',.4)+poly([P(x,y,2.4),P(x+1.6,y,2),P(x,y,1.5)],'#e3341f');
 /* panchine e bordo campo */
 for(const x of[-17,9])c+=box(x,-PY-5.2,8,1.8,2,ru?'#c08a52':'#cfe3ea','#6b4a2c',S.c[0]);
 if(ru)c+=staccionata(-PX-4,PX+4,-PY-6,'#f3ead2');else{for(let i=0;i<13;i++)c+=fin(-PX+i*8.1,-PY-6,0,7.8,1.5,[S.c[0],'#fff','#F2C200','#1B2F5B'][i%4])}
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
 if(!i&&!z)return vuoto('tab',x,y,'TABELLONE');
 const[a,w]=P(x,y,v+h/2).split(',').map(Number);P(x,y,v+h+3);const area=`<rect x="${a-11}" y="${w-11}" width="22" height="22" fill="#fff" fill-opacity="0"/>`;
 if(!i)return`<g data-e="tab">${area}<circle cx="${a}" cy="${w}" r="3.6" fill="#fff" opacity=".85"/><path d="M${a-1.9} ${w}h3.8M${a} ${w-1.9}v3.8" stroke="#2f5a34" stroke-width="1"/><text x="${a}" y="${w+7.5}" text-anchor="middle" font-family="Oswald,sans-serif" font-size="3.6" fill="#2b3328">TABELLONE</text></g>`;
 const e=appeso?[v+h,z]:[z,v],pali=[-1,1].map(s=>line([P(x+s*p,y+s*t,e[0]),P(x+s*p,y+s*t,e[1])],c,appeso?.8:1.3)).join('');
 return`<g data-e="tab">${area}${pali}${piano(x,y-1,v,g,`<rect x="${-b/2}" y="${-h}" width="${b}" height="${h}" fill="${ru?'#a87343':'#3b4148'}"/>`)}${piano(x,y,v,g,`<rect x="${-b/2}" y="${-h}" width="${b}" height="${h}" fill="${ru?'#2f4a3a':'#0b120e'}" stroke="${ru?'#a87343':'#59636a'}" stroke-width=".9"/><text y="${-h*.2}" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="${h*.8}" fill="${ru?'#f7f7ee':'#FFD23F'}">2-1</text>`)}</g>`}
/* etichetta col costo su ciò che si può migliorare: segni = {elemento o lato: {s: "si" subito, "cassa" mancano i soldi, "no" manca un requisito, "lav" lavori in corso, t: costo o settimane}}; niente etichetta = già al massimo */
function segno(k,p){const v=S.segni[k];if(!v)return'';let[a,b]=p.split(',').map(Number);const[f,c,e]={si:['#0B7A4B','#fff','#fff'],cassa:['#fff','#B3261E','#B3261E'],no:['#6f7671','#fff','#fff'],lav:['#C77700','#fff','#fff']}[v.s],w=v.t.length*2.05+9.6,x=a-w/2,q=x+4;
 B[0]=Math.min(B[0],x);B[2]=Math.max(B[2],x+w);
 return`<g data-${L[k]?'l':'e'}="${k}"><rect x="${x-2}" y="${b-7}" width="${w+4}" height="14" fill="#fff" fill-opacity="0"/><rect x="${x}" y="${b-3.6}" width="${w}" height="7.2" rx="3.6" fill="${f}" stroke="${e}" stroke-width=".8"/><path d="${v.s==='lav'?`M${q-1.2} ${b-1.6}h2.4l-2.4 3.2h2.4z`:`M${q} ${b+1.8}v-3.5M${q-1.5} ${b-.2}l1.5 -1.6l1.5 1.6`}" fill="none" stroke="${c}" stroke-width=".9" stroke-linecap="round" stroke-linejoin="round"/><text x="${q+2.6}" y="${b+1.7}" font-family="Oswald,sans-serif" font-weight="600" font-size="4.8" fill="${c}">${v.t}</text></g>`}
function segnalini(m,yS,q,bordo,tb){const o=[],w=[0,8,12,16,19][S.x.bar],n=S.x.neg,giu=p=>{const[a,b]=p.split(',').map(Number);return a+','+(b+9.5)};
 for(const k of['t','d','o','e']){const g=m[k].a[0];if(S.l[k].p)o.push(segno(k,pt(k,m[k].h*(k==='t'?.5:k==='d'?-.35:.3),g.d+g.D*.5,(g.z0+g.z1)/2)));else{const[a,b]=pt(k,0,D0+3.5,0).split(',').map(Number);o.push(segno(k,a+','+(b+9)))}}
 o.push(segno('a',S.l.a.p?pa(AN[0],.8,m.t.a[0].d+m.t.a[0].D*.5,(m.t.a[0].z0+m.t.a[0].z1)/2):P(PX+3,-PY-6,0)));
 o.push(segno('cam',P(0,0,0)),segno('bar',P(-PX-2+w/2,yS+7,S.x.bar>3?15:10)),segno('spg',P(PX-9+[8,10,13,15][S.x.spg]/2,yS+5,S.x.spg>2?13:10)));
 o.push(segno('neg',n?P(12,yS+8,10):giu(P(12,yS+12,0))));
 const cop=S.x.tet||S.l.t.p&&S.l.t.c;if(cop){const[d,z]=gronda('t',m);o.push(segno('luc',pt('t',-m.t.h*.35,d,z+1)))}else o.push(segno('luc',P(...q)));
 const x=/data-e="tab"><rect x="([-\d.]+)" y="([-\d.]+)"/.exec(tb);if(x)o.push(segno('tab',S.x.tab?(+x[1]+11)+','+(+x[2]+1):(+x[1]+(S.l.a.p?11:10))+','+(+x[2]+(S.l.a.p?23:25.5))));
 return o.join('')}
function disegna(){const m={};['t','d','o','e'].forEach(k=>m[k]=misura(k));const N=posti(),ru=N<3500,gr=N>=20000,alto=['t','d','o','e'].some(k=>S.l[k].r>1),oo=k=>S.l[k].p?m[k].out:14;
 KY=alto?.8:.66;KZ=alto?.6:.75;B=[1e9,1e9,-1e9,-1e9];
 const yN=-PY-oo('t'),yS=PY+oo('d'),xO=-PX-oo('o'),xE=PX+oo('e');let dietro='',davanti='',suolo='';
 suolo=libero(()=>{const r=(a,b,c,d,f,x)=>poly([P(a,b),P(c,b),P(c,d),P(a,d)],f,x);let s=r(-900,-900,900,900,ru?'#9DB56B':gr?'#A8AF9F':'#9FB07C');
  if(ru){s+=r(xO-150,yN-190,xO-14,yN-44,'#D9BE6A')+r(xE+16,yN-150,xE+150,yN+30,'#88A654')+r(xO-160,yN-26,xO-16,yS+40,'#B4C27A');
   for(let i=0;i<14;i++)s+=line([P(xE+22+i*7,yN-120),P(xE+22+i*7,yN+24)],'#5F8238',2.6,'stroke-dasharray="3 1.4"');for(let i=0;i<20;i++)s+=line([P(xO-145+i*7,yN-186),P(xO-145+i*7,yN-48)],'#c7a950',1)}
  else for(const[a,b]of[[xO-63,yS-30],[xE+12,yS-50]]){s+=r(a,b,a+48,b+40,'#8b918d');for(let i=0;i<=12;i++)s+=line([P(a+i*4,b+3),P(a+i*4,b+15)],'#fff9',.5)+line([P(a+i*4,b+24),P(a+i*4,b+36)],'#fff9',.5)}
  const st=ru?'#D8C79C':'#7f8583';s+=r(-900,yS+27,900,yS+38,st)+r(xO-13,-900,xO-5,yS+27,st);if(!ru)s+=line([P(-900,yS+32.5),P(900,yS+32.5)],'#fff',.8,'stroke-dasharray="6 5"');
  return s+r(xO-4,yN-5,xE+5,yS+24,ru?'#C9BB8F':'#BFC3BA')});
 if(ru){dietro+=libero(()=>{let s='';for(let i=0;i<9;i++)s+=cipresso(xE+30-i*4,yN-34-i*.5,13+(i*5)%4);for(let i=0;i<5;i++)s+=albero(xO-24-i*13,yN-34+(i%2)*6,10+i%3*2);return s});
  dietro+=campanile(-14,yN-34)+casa(-46,yN-31,24,13,7,'#e9cfa0','#c2a273',4)+casa(4,yN-27,17,11,6,'#d99b77','#b0714f',3)+casa(-6,yN-28,8,10,8,'#f0e2c2','#c9b78f',1)+cipresso(26,yN-14,14)+cipresso(31,yN-15,11);
  dietro+=albero(xO-19,-12,10);davanti+=albero(xE+11,-20,11)+albero(xE+12,6,9)+staccionata(xO+2,xE-4,yS+23,'#8a5f36')+auto(-18,yS+17,'#e8e4d8')+auto(-10,yS+17,'#C8102E')+auto(-2,yS+17,'#5AAEE8')+cipresso(xE-3,yS+16,13);
  davanti+=libero(()=>albero(xO-22,yS+8,12)+albero(xE+22,yS+12,13)+albero(20,yS+48,12)+albero(-60,yS+50,13)+cipresso(50,yS+48,13))}
 else{dietro+=libero(()=>{let s='';/* due file ai lati della strada, che passa tra xO-13 e xO-5: a destra più staccati, perché l'altezza li fa salire sulla carreggiata */for(let i=-5;i<10;i++)if(!gr||i%2)s+=palazzo(i<0?xO-50+(i+1)*25:xO+9+i*25,yN-46-(i&1)*9,17,12,12+((i+9)*7)%13,['#e3cfae','#d9b08c','#e8e2d2','#c9b3a0'][(i+8)%4],['#b9a27e','#ac8160','#bdb6a2','#9b8571'][(i+8)%4]);return s});
  dietro+=libero(()=>{let s='';for(let x=xO;x<xE+8;x+=13)s+=albero(x,yN-13,9);return s});
  davanti+=libero(()=>{let s='';for(let i=0;i<10;i++)if(i%4!==2)s+=auto(xE+13+(i%5)*8.1,yS-46+(i>4?21:0),['#e8e4d8','#C8102E','#1057B8','#2b3038','#F5C400'][i%5]);for(let y=yS-60;y>yN;y-=16)s=albero(xE+9,y,9)+s;for(let x=xO;x<xE;x+=15)s+=albero(x,yS+44,9);return s})}
 davanti+=bar(-PX-2,yS+7,S.x.bar);
 if(S.x.neg){let z='';const x0=8;for(let i=0;i<S.x.neg;i++)z+=banco(x0+(i-(S.x.neg-1)/2)*11,yS+8,S.c[0],'');davanti+=tocca('neg',z,x0+4,yS+12,S.x.neg*12+8,20)}else davanti+=vuoto('neg',12,yS+12,'NEGOZI');
 davanti+=spogliatoi(PX-9,yS+5,S.x.spg);
 let o='';const q=S.x.luc,lh=(ru?[0,15,19,24,28]:[0,22,24,27,31])[q]+(ru?0:Math.max(0,m.t.top-10)),/* sul bordo dell'ultima fila se gli angoli ci sono, altrimenti a terra nell'angolo, accanto alle tribune */
 tre=S.l.a.p&&['t','d','o','e'].every(k=>S.l[k].r>2),bordo=(sx,sy,a)=>{const A=m[sy<0?'t':'d'],C=m[sx<0?'o':'e'],t=a/(Math.PI/2),d=A.out*(1-t)+C.out*t;return[sx*(PX+d*Math.sin(a)),sy*(PY+d*Math.cos(a)),A.top*(1-t)+C.top*t]},
 faro=(sx,sy)=>{const tetto=S.x.tet||S.l[sy<0?'t':'d'].c;if(tetto)return tre?torre(...bordo(sx,sy,.8).map((v,i)=>i<2?v:v+9)):'';if(!S.l.a.p)return sy<0?luce(sx<0?-PX+8:PX+9,-PY-13,lh,q,0):luce(sx*(PX+9),PY+9,lh,q,0);const[x,y,z]=bordo(sx,sy,sy<0&&!tre?.4:.8);if(tre)return torre(x,y,z+9)+luce(x,y,z+9+[0,8,9,11,13][q],q,z+9);return luce(x,y,z+[0,10,11,13,15][q],q,z-1)},
 la1=faro(-1,-1)+faro(1,-1),la2=faro(-1,1)+faro(1,1);
 o+=campo(ru,S.x.cam)+la1+angolo(AN[1])+lato('t');
 /* con gli angoli costruiti: appeso al tetto se l'angolo è coperto, altrimenti in piedi sull'ultima fila, disegnato per ultimo così niente lo copre. Senza angoli: a terra nell'angolo */
 const su=S.l.a.p,due=S.x.tab>2,ta=(n,i)=>{if(!su)return tab(n,n*(PX+12),-PY-11,0,0,ru,i);const cop=S.x.tet||S.l.a.c,w=tre&&!cop?1.25:.95,[x,y,z]=bordo(n,-1,w);if(!cop)return tab(n,x,y,z,0,ru,i);
  const D=Math.hypot(Math.abs(x)-PX,Math.abs(y)-PY),d=S.x.tet?D0+3:D-(D-D0)*.7;return tab(n,n*(PX+d*Math.sin(.8)),-PY-d*Math.cos(.8),z+(S.x.tet?10:8),1,ru,i)},tb=ta(-1,S.x.tab)+(due?ta(1,S.x.tab):'');if(!su)o+=tb;
 o+=lato('o')+angolo(AN[0])+angolo(AN[3])+lato('e')+lato('d')+angolo(AN[2])+(S.x.tet?anello(m):'')+la2;
 for(const k of['t','o','e','d'])if(S.l[k].p&&(S.l[k].c||S.x.tet))o+=filaLuci(k,m,q);if(su)o+=tb;
 if(S.lav.some(x=>x.k==='x'&&(x.v==='sui'||x.v==='tet')))davanti+=gru(P(xE-14,yS+18,0));
 const fq=S.l.a.p?bordo(1,-1,tre?.8:.4):[PX+9,-PY-13,0],fz=S.l.a.p?fq[2]+(tre?9:0)+[0,10,11,13,15][q]:lh;davanti+=S.segni?segnalini(m,yS,[fq[0],fq[1],fz+9],bordo,tb):'';
 const mg=3,b=B;B=null;const vb=[b[0]-mg,b[1]-mg,b[2]-b[0]+2*mg,b[3]-b[1]+2*mg].map(v=>v.toFixed(1)).join(' ');
 return '<svg class="stv" role="img" aria-label="Lo stadio, '+posti()+' posti" viewBox="'+vb+'"><defs><pattern id="stmat" width="4" height="2.4" patternUnits="userSpaceOnUse"><rect width="4" height="2.4" fill="#d9a27f"/><path d="M.1 .1h3.6v.95H.1zM-1.9 1.3h3.6v.95h-3.6zM2.1 1.3h3.6v.95H2.1z" fill="#B4603F"/></pattern></defs>'+suolo+dietro+o+davanti+'</svg>'}
return {disegna:(F,lega,colori,sel,nome,segni)=>{S={segni:segni,nome:String(nome||'Arena').toUpperCase().replace(/[<>&]/g,''),l:F.l,x:F.x,lav:F.lav,pr:F.pr,T:F.T,c:colori,sel:sel};LG=lega;return disegna()}};
})(typeof module!=="undefined"?require("./finanze.js"):Finanze);
if(typeof module!=="undefined")module.exports=StadioVista;
