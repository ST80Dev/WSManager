/* ===== stadi a conca: una curva di base e tutto il resto a distanza costante ===== */
const KC=80;
function curva(c){const Q=[];
 if(c.f==='ovale'){const n=c.n||2.3,s=(v)=>Math.sign(v)*Math.pow(Math.abs(v),2/n);for(let i=0;i<720;i++){const a=i/720*2*Math.PI;Q.push([c.a*s(Math.cos(a)),c.b*s(Math.sin(a))])}}
 else{const R=c.r,hx=c.hx,hy=c.hy||0;for(const[sx,sy,a0]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]]){for(let i=0;i<=60;i++){const a=(a0+i/60)*Math.PI/2;Q.push([sx*hx+R*Math.cos(a),sy*hy+R*Math.sin(a)])}}}
 const NN=Q.map((v,i)=>{const a=Q[(i+Q.length-2)%Q.length],b=Q[(i+2)%Q.length],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[1]-a[1])/h,-(b[0]-a[0])/h]});const L=[0];for(let i=0;i<Q.length;i++){const j=(i+1)%Q.length,a=Q[i],b=Q[j];L.push(L[i]+Math.hypot(b[0]+30*NN[j][0]-a[0]-30*NN[i][0],b[1]+30*NN[j][1]-a[1]-30*NN[i][1]))}
 const tot=L[Q.length],V=[];for(let k=0,i=0;k<KC;k++){const t=k/KC*tot;while(L[i+1]<t)i++;const a=Q[i%Q.length],b=Q[(i+1)%Q.length],f=(t-L[i])/((L[i+1]-L[i])||1);V.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f])}
 return V.map((v,k)=>{const a=V[(k+KC-1)%KC],b=V[(k+1)%KC],dx=b[0]-a[0],dy=b[1]-a[1],h=Math.hypot(dx,dy),nx=dy/h,ny=-dx/h;return{k,x:v[0],y:v[1],nx,ny,f:nx*ST+ny*CT,l:nx*CT-ny*ST,a:Math.atan2(v[1],v[0]),passo:tot/KC}})}
const mix=(a,b,t)=>{const h=v=>[1,3,5].map(i=>parseInt(v.slice(i,i+2),16)),x=h(a),y=h(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const LAR=c=>c===' '?.3:/[IÍ'.]/.test(c)?.3:/[MW]/.test(c)?.84:/[JLEFT]/.test(c)?.56:.68;
const posL=(t,h)=>{let x=0;const o=[...t].map(c=>{const w=LAR(c)*h,m=x+w/2;x+=w+h*.06;return m});return{o:o.map(m=>m-x/2),w:x}};
function lungo(V,k0,u,d){const D=p=>[p.x+p.nx*d,p.y+p.ny*d];let k=k0,s=u<0?-1:1,r=Math.abs(u);for(let g=0;g<KC;g++){const a=V[(k+KC)%KC],b=V[(k+s+KC)%KC],A=D(a),B=D(b),l=Math.hypot(A[0]-B[0],A[1]-B[1]);if(l>=r){const f=r/(l||1),m=q=>a[q]+(b[q]-a[q])*f;return{x:m('x'),y:m('y'),nx:m('nx'),ny:m('ny')}}r-=l;k=(k+s+KC)%KC}return V[k0]}
/* tratti consecutivi dell'anello per cui vale una condizione: [indici], chiuso se vale ovunque */
function tratti(V,c){const ok=V.map(c);if(ok.every(Boolean))return[[...V.keys(),0]];const o=[];let s=ok.findIndex((v,i)=>v&&!ok[(i+KC-1)%KC]);if(s<0)return o;let r=null;for(let j=0;j<KC;j++){const i=(s+j)%KC;if(ok[i]){(r=r||[]).push(i)}else if(r){o.push(r);r=null}}if(r)o.push(r);return o.filter(x=>x.length>1)}
function conca(){const g=T(),C=g.con;if(C.muro)g.muro=C.muro;const V=curva(C.p),A=C.alt||(()=>1),q=(p,d,z)=>P(p.x+p.nx*d,p.y+p.ny*d,z),rg=(r,d,z)=>r.map(i=>q(V[i],d*A(V[i]),z*A(V[i])));
 const ult=p=>{let u=null;for(const n of C.an)if(!n.se||n.se(p))u=n;return u||{d:0,D:1,z1:1.5}},out=p=>{const u=ult(p);return(u.d+u.D)*A(p)+1},top=p=>ult(p).z1*A(p);
 let sotto='',o='',dav='';
 /* pista d'atletica: rettifilo 84,4 m, raggio 36,5, otto corsie: il campo ci sta dentro davvero */
 if(C.pista){const gg=(r,f,x)=>{const p=[];for(const s of[1,-1])for(let i=0;i<=20;i++){const a=(s>0?-1:1)*Math.PI/2+i/20*Math.PI;p.push(P(s*42.2+r*Math.cos(a),r*Math.sin(a)))}return poly(p,f,x)};const K=C.pista;
  sotto+=poly(rg([...V.keys()],0,0),'#8d9a86')+gg(47.2,'#e9e4da')+gg(46.4,K)+[1,2,3,4,5,6,7].map(i=>gg(46.4-i*1.22,'none','stroke="#fff" stroke-width=".28" opacity=".75"')).join('')+gg(36.5,'#f2efe6')+gg(35.9,'#4f9446');
  for(const s of[1,-1]){const p=[];for(let i=0;i<=14;i++){const a=-Math.PI/2+i/14*Math.PI;p.push(P(s*(42.2+34.5*Math.cos(a)),34.5*Math.sin(a)))}sotto+=poly(p,mix(K,'#ffffff',.12),'opacity=".85"')}
  sotto+=line([P(42.2,36.6),P(42.2,46.4)],'#fff',.8)+line([P(-42.2,36.6),P(-42.2,46.4)],'#fff',.6)}
 else sotto+=poly(rg([...V.keys()],0,0),C.bordo||'#3f7f3f');
 /* sedie, anello per anello */
 C.an.forEach((n,ia)=>{const N=n.righe||Math.max(4,Math.round(n.D/2.9)),fn=n.se||(()=>true),TR=tratti(V,p=>fn(p));
  for(const r of TR){const base=n.col||S.c[0],mur=C.muretto||(ia?'#dfe3df':/^#fff/i.test(S.c[1])?'#e9ece8':S.c[1]),zs=ia?Math.max(0,n.z0-4):0;
   /* parapetto verso il campo: visibile solo dietro */
   for(const b of tratti(V,p=>fn(p)&&p.f<.25))if(b.every(i=>r.includes(i)))o+=poly(rg(b,n.d,zs).concat(rg(b,n.d,n.z0).reverse()),ia?'#39434a':mur)+(ia?poly(rg(b,n.d,n.z0-1.3).concat(rg(b,n.d,n.z0+.3).reverse()),mur):'');
   o+=poly(rg(r,n.d,n.z0).concat(rg(r,n.d+n.D,n.z1).reverse()),mix(base,'#000000',.28),'fill-rule="evenodd"');
   for(let i=0;i<N;i++){const t=(i+.5)/N,d=n.d+n.D*t,z=n.z0+(n.z1-n.z0)*t;
    if(n.fc){let k0=0;while(k0<r.length-1){const c=n.fc(V[r[k0]],t);let k1=k0+1;while(k1<r.length-1&&n.fc(V[r[k1]],t)===c)k1++;o+=line(rg(r.slice(k0,k1+1),d,z),c,1.75);k0=k1}}
    else o+=line(rg(r,d,z),i===N-1&&n.orlo?n.orlo:base,1.75);
    const w=(((i*37+ia*11)%5)*.5+2.1).toFixed(1);o+=line(rg(r,d,z),['#f4e3d0','#2b3038','#f7f7f4'][i%3],1.05,`opacity="${n.folla||.42}" stroke-dasharray=".9 ${w}" stroke-dashoffset="${i*1.7%4}"`)}
   for(let j=2;j<r.length-1;j+=4){const p=V[r[j]],a=A(p);o+=line([q(p,n.d*a,n.z0*a),q(p,(n.d+n.D)*a,n.z1*a)],'#eef0ea',.55,'opacity=".75"');
    if(j%8===2){const m=t=>[(n.d+n.D*t)*a,(n.z0+(n.z1-n.z0)*t)*a],[d1,z1]=m(.38),[d2,z2]=m(.58),u=1.5,X=(s,d,z)=>P(p.x+p.nx*d-p.ny*s,p.y+p.ny*d+p.nx*s,z);o+=poly([X(-u,d1,z1),X(u,d1,z1),X(u,d2,z2),X(-u,d2,z2)],'#1d2529')}}
   if(r.length<KC)for(const i of[r[0],r[r.length-1]]){const p=V[i],a=A(p);o+=poly([q(p,n.d*a,0),q(p,n.d*a,n.z0*a),q(p,(n.d+n.D)*a,n.z1*a),q(p,(n.d+n.D)*a,0)],C.fianco||'#aeb2aa')}
  }
  /* scritta che segue la curva, sul settore di fronte */
  if(C.scr&&(C.scr.an||0)===ia){const s=C.scr.t,am=C.scr.k==='o'?Math.PI:-Math.PI/2,k0=V.reduce((b,p)=>Math.abs(p.a-am)<Math.abs(V[b].a-am)?p.k:b,0),sl=Math.hypot(n.D,n.z1-n.z0),h0=Math.min(n.D*(C.scr.h||.62),(C.scr.m||78)/posL(s,1).w),h1=h0,L1=posL(s,h1).o,t0=.5-h1/sl/2.6;
   for(let i=0;i<s.length;i++){const p=lungo(V,k0,L1[i],n.d+n.D*t0),m=A(p),d=(n.d+n.D*t0)*m,z=(n.z0+(n.z1-n.z0)*t0)*m,w=v=>v.split(',').map(Number),O=w(q(p,d,z)),X=w(P(p.x+p.nx*d-p.ny,p.y+p.ny*d+p.nx,z)),Y=w(q(p,d+n.D/sl,z+(n.z1-n.z0)/sl));
    o+=`<text transform="matrix(${[X[0]-O[0],X[1]-O[1],O[0]-Y[0],O[1]-Y[1],O[0],O[1]].map(v=>v.toFixed(3)).join(' ')})" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="700" font-size="${h1.toFixed(1)}" fill="${C.scr.c||'#fff'}">${s[i]===' '?'':s[i]}</text>`}}
 });
 /* muro esterno: solo la parte verso chi guarda, dalla più lontana alla più vicina */
 const sp=C.sporge||0,W=V.map((p,i)=>i).filter(i=>i%2===0&&V[(i+1)%KC].f>-.12).sort((a,b)=>V[a].f-V[b].f);
 for(const i of W){const a=V[i],b=V[(i+2)%KC],m=V[(i+1)%KC],H=(top(a)+top(b))/2,o1=out(a),o2=out(b),Q=(t,z)=>{const h=z/H,e=sp*Math.sin(Math.min(1,h)*Math.PI*.5),z2=h*(top(a)*(1-t)+top(b)*t);return P((a.x+a.nx*(o1+e))*(1-t)+(b.x+b.nx*(o2+e))*t,(a.y+a.ny*(o1+e))*(1-t)+(b.y+b.ny*(o2+e))*t,z2)};
  /* t cresce da destra a sinistra di chi guarda: si gira */
  const F=(t,z)=>Q(1-t,z);o+=(C.muro&&MURI[C.muro]?MURI[C.muro](F,H,i/2,m):facciata(F,Math.hypot(b.x-a.x+(b.nx-a.nx)*o1,b.y-a.y+(b.ny-a.ny)*o1),H,true))+poly([F(0,0),F(1,0),F(1,H),F(0,H)],m.l>0?'#0b1420':'#ffffff',`opacity="${(m.l>0?.34*m.l:.12*-m.l).toFixed(2)}"`)}
 /* insegna sulla curva davanti */
 if(C.ins!==0){const s=S.nome,k0=V.reduce((b,p)=>Math.abs(p.a-Math.PI/2)<Math.abs(V[b].a-Math.PI/2)?p.k:b,0),h=Math.min(6.4,58/posL(s,1).w),L1=posL(s,h),z=top(V[k0])*(C.insz||.5),e=sp*Math.sin((C.insz||.5)*Math.PI/2)+.4,at=u=>{const p=lungo(V,k0,-u,out(V[k0])+e);return[p.x+p.nx*(out(V[k0])+e),p.y+p.ny*(out(V[k0])+e)]},wz=L1.w/2+2,r=[];for(let j=0;j<=10;j++)r.push(at(-wz+2*wz*j/10));
  o+=poly(r.map(v=>P(v[0],v[1],z-1.6)).concat(r.map(v=>P(v[0],v[1],z+h*1.05)).reverse()),C.insf||'#10181d');
  for(let i=0;i<s.length;i++){const u=L1.o[i],a=at(u-.5),b=at(u+.5),c=at(u),w=v=>v.split(',').map(Number),O=w(P(c[0],c[1],z)),X=w(P(a[0],a[1],z)),Y=w(P(b[0],b[1],z));o+=`<text transform="matrix(${(Y[0]-X[0]).toFixed(3)} ${(Y[1]-X[1]).toFixed(3)} 0 ${KZ} ${O})" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="600" font-size="${h.toFixed(1)}" fill="${C.insc||'#fff'}">${s[i]===' '?'':s[i]}</text>`}}
 /* tetto ad anello */
 const te=C.te;let tetD='',tetF='';
 if(te){const on=te.onda||(()=>0),se=te.se||(()=>true),E=p=>q(p,out(p)+sp+(te.fuori||1.5),top(p)+(te.ze===undefined?5:te.ze)+on(p)),I=p=>q(p,te.di,top(p)+(te.zi===undefined?8:te.zi)+on(p)*(te.oi===undefined?1:te.oi)),
   X=(p,t)=>{const a=E(p).split(',').map(Number),b=I(p).split(',').map(Number);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t].join(',')};
  for(let i=0;i<KC;i++){const a=V[i],b=V[(i+1)%KC];if(!se(a)||!se(b))continue;const f=(a.f+b.f)/2,op=te.op||.85,av=te.av||.16,al=op+(av-op)*Math.max(0,Math.min(1,(f+.45)/.8)),c=typeof te.c==='function'?te.c(a,i):te.c||'#eef2f0';let s=poly([E(a),E(b),I(b),I(a)],c,`fill-opacity="${al.toFixed(2)}"${f<-.15&&(te.op||.85)>.8?` stroke="${c}" stroke-width=".3"`:''}`);
   if(te.fetta&&f<.3)s+=poly([X(a,1-te.fetta),X(b,1-te.fetta),I(b),I(a)],te.fc||'#bfe0ec',`fill-opacity="${(al*.9).toFixed(2)}"`);
   if(i%(te.n||4)===0)s+=line([E(a),I(a)],te.nc||'#c3ccd0',te.nw||.7,f>.3?'opacity=".45"':'')+line([q(a,out(a),top(a)),E(a)],te.nc||'#d5dbdc',.8);
   if(te.giri)for(let j=1;j<=te.giri;j++)s+=line([X(a,j/(te.giri+1)),X(b,j/(te.giri+1))],te.nc||'#c3ccd0',.45,f>.3?'opacity=".4"':'');
   s+=line([I(a),I(b)],te.ci||'#fff',te.wi||1.5,f>.3?'opacity=".8"':'')+line([E(a),E(b)],te.ce||S.c[0],te.we||1.8);
   if(f>0)tetF+=s;else tetD+=s}
  if(te.sotto){/* fascia verticale sul bordo interno */for(const r of tratti(V,p=>se(p)&&p.f<.1))tetD+=poly(r.map(i=>I(V[i])).concat(r.map(i=>q(V[i],te.di,top(V[i])+(te.zi||8)-te.sotto+on(V[i]))).reverse()),te.sc||S.c[0])}
  /* luci sotto il bordo */for(let i=1;i<KC;i+=4){const p=V[i];if(p.f>.1||!se(p))continue;const[a,b]=q(p,te.di,top(p)+(te.zi===undefined?8:te.zi)-(te.sotto||0)-1+on(p)).split(',');tetD+=`<circle cx="${a}" cy="${b}" r="2.6" fill="#fff8cf" opacity=".28"/><circle cx="${a}" cy="${b}" r=".9" fill="#fff6c4"/>`}}
 const X={V,q,out,top,A};let ex=C.ex?C.ex(X):['',''];
 return{sotto,o:ex[0]+o+tetD+tetF+ex[1],X:Math.max(...V.map(p=>Math.abs(p.x+p.nx*(out(p)+sp)))),Y:Math.max(...V.map(p=>Math.abs(p.y+p.ny*(out(p)+sp))))}}
/* pezzi speciali per gli stadi famosi */
const asta=(a,b,c,w)=>line([P(...a),P(...b)],c,w);
function rampa(x,y,h,R,c1,c2,cap){const[a,b]=P(x,y,0).split(',').map(Number),t=b-h*KZ,e=R*.72;P(x-R,y,h+2);P(x+R,y,h+2);let o=`<path d="M${a-R} ${b}V${t}h${2*R}V${b}a${R} ${e} 0 0 1 ${-2*R} 0z" fill="${c1}"/>`;for(let z=2;z<h;z+=3.1){const v=b-z*KZ;o+=`<path d="M${a-R} ${v}a${R} ${e} 0 0 0 ${2*R} ${-1.2}" fill="none" stroke="${c2}" stroke-width="1"/>`}
 return o+`<path d="M${a+R*.25} ${b+e*.97}V${t}H${a+R}V${b}a${R} ${e} 0 0 1 ${-R*.75} ${e*.97}z" fill="#0b1420" opacity=".22"/><ellipse cx="${a}" cy="${t}" rx="${R}" ry="${e}" fill="${cap}" stroke="#0003" stroke-width=".5"/>`}
const MURI={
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
