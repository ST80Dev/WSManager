# Mock del piazzale (dicembre 2026, NON nel gioco): applica piazzale.txt a una copia dei sorgenti.
# Uso: cp src/*.js <cartella>; python3 studi/stadio/piazzale/applica.py <cartella>; MOCK=<cartella> OUT=<cartella> NODE_PATH=$(npm root -g) node studi/stadio/piazzale/tavola.js
import os,sys
QUI=os.path.dirname(os.path.abspath(__file__))
V=os.path.join(sys.argv[1],'stadio_vista.js')
assert os.path.realpath(sys.argv[1])!=os.path.realpath(os.path.join(QUI,'../../../src')),'solo su una copia'
s=open(V).read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:80],s.count(a));s=s.replace(a,b)
r("\nfunction disegna(){","\n"+open(os.path.join(QUI,'piazzale.txt')).read()+"\nfunction disegna(){")
# strada e piazza più in basso
r("davanti='',suolo='';","davanti='',suolo='';const yR=yS+profondo(),fI=faseIn(),gx=ru?-33:-14;")
r("s+=r(-900,yS+27,900,yS+38,st)+r(xO-13,-900,xO-5,yS+27,st);if(!ru)s+=line([P(-900,yS+32.5),P(900,yS+32.5)]","s+=r(-900,yR,900,yR+11,st)+r(xO-13,-900,xO-5,yR,st);if(!ru)s+=line([P(-900,yR+5.5),P(900,yR+5.5)]")
s=s.replace("xE+5,yS+24,","xE+5,yR-2,")
s=s.replace("yS+44,T().verde","yR+17,T().verde")
s=s.replace("+staccionata(xO+2,xE-4,yS+23,'#e9e4d6')","").replace("+staccionata(xO+2,xE-4,yS+23,'#8a5f36')","")
r("albero(20,yS+48,12)+albero(-60,yS+50,13)+cipresso(50,yS+48,13)","albero(20,yR+21,12)+albero(-60,yR+23,13)+cipresso(50,yR+21,13)")
a=s.index(" davanti+=bar(-PX-2,yS+7,S.x.bar);");b=s.index(" let o='';if(CO){const cp")
s=s[:a]+""" davanti+=fronte({yS,yR,xO,xE,top:CO?CO.tp:m.d.top,yW:CO?CO.yW:x=>{const a=Math.abs(x);if(a<=PX||!S.l.a.p)return PY+(S.l.d.p?m.d.out:10);const e=x<0?m.o.out:m.e.out,u=Math.min(1,(a-PX)/e);return PY+m.d.out*Math.sqrt(1-u*u)}});
"""+s[b:]
r("sigla:g&&g.sigla,","sigla:g&&g.sigla,club:String(chi&&chi.n||'').toUpperCase().replace(/[<>&]/g,''),")
# conca: base della facciata
r(" /* insegna sulla curva davanti */",""" {const BB=W.map(i=>{const a=V[i],b=V[(i+2)%KC],m=V[(i+1)%KC],H=(top(a)+top(b))/2,o1=out(a),o2=out(b),u=(m.x),w=Math.hypot(b.x-a.x+(b.nx-a.nx)*o1,b.y-a.y+(b.ny-a.ny)*o1);return{H:H,w,ban:m.ny>.9?(!F.fam&&Math.abs(u)>28&&Math.abs(u)<52?1+(Math.floor(Math.abs(u)/8)%2):0):0,F:(t0,z,d)=>{const t=1-t0,e=sp*Math.sin(Math.min(1,z/H)*Math.PI*.5)+(d||0);return P((a.x+a.nx*(o1+e))*(1-t)+(b.x+b.nx*(o2+e))*t,(a.y+a.ny*(o1+e))*(1-t)+(b.y+b.ny*(o2+e))*t,z)}}});o+=vetrine(BB)}
 /* insegna sulla curva davanti */""")
# punti ristoro e panoramico nella conca: dopo il primo anello
r("""  /* scritta che segue la curva, sul settore di fronte */""","""  if(F.x.bar>2&&(ia===1||AN.length===1))V.forEach((p,i)=>{if(i%8===4&&p.f<.12&&G.g[i]&&!(K[i].m==='t'&&F.x.sui&&Math.abs(p.x)<PX*(.26+.2*F.x.sui))){const x=G.g[i],d=AN.length===1?x.d+x.D:x.d-.3,z=AN.length===1?x.z1:x.z0-4.2;o+=ristoroTribune((u,h)=>P(p.x+p.nx*d-p.ny*u,p.y+p.ny*d+p.nx*u,z+h))}});
  if(F.x.bar>3&&ia===AN.length-1){const c=V.reduce((b,p)=>Math.abs(p.a-Math.atan2(-.72,1))<Math.abs(V[b].a-Math.atan2(-.72,1))?p.k:b,0),pp=[];for(let j=-4;j<=4;j++)pp.push(V[(c+j+KC)%KC]);const x=AN[0].g[c];if(x)o+=panoramico(pp.map(p=>(d,z)=>q(p,d,z)),x.d+x.D-4,x.z1+1.5)}
  /* scritta che segue la curva, sul settore di fronte */""")
# bandiere sul bordo nella conca
r(" /* zone da toccare, segni e cornice del lato scelto */"," let fl='',nf=0;if(F.x.neg>2)for(let i=2;i<KC;i+=F.x.neg>4?4:6){const p=V[i];if(!U[i])continue;const c=conca.bordo(p).cop,d=out(p)+sp,z=top(p)+(c?4:0),[a,b]=q(p,d,z+10).split(',').map(Number);fl+=line([q(p,d,z),q(p,d,z+10)],'#5b6b77',.6)+`<path d=\"M${a} ${b}q2.500 -1.500 4.500 0t4 0v4q-2 1.500 -4 0t-4.500 0z\" fill=\"${(nf++)%2?chiaroC():secC()}\" stroke=\"#0003\" stroke-width=\".2\"/>`}\n /* zone da toccare, segni e cornice del lato scelto */")
r("+ex[1]+fa2+zo+tb,sg","+ex[1]+fl+fa2+zo+tb,sg")
# quattro lati
r(" if(mt<2&&!S.x.tet)o+=bandiere(k,m);"," if((mt<2||S.x.neg>2)&&!S.x.tet)o+=bandiere(k,m);if(S.x.bar>2&&(k==='t'||k==='o')){const g=m.a[0],d=g.d+g.D,z=g.z1+.4;for(const u of k==='t'?[-.92,.92]:[-.6,.1,.75])o+=ristoroTribune((a,h)=>pt(k,m.h*u+(k==='o'?-a:a),d,z+h))}")
r("+lato('o')+angolo(AN[0])" if 0 else "o+=lato('o')+angolo(AN[0])+angolo(AN[3])+lato('e')+lato('d')+angolo(AN[2])+","o+=lato('o')+angolo(AN[0])+(S.x.bar>3?(()=>{const g=m.t.a[0],h=m.e.a[0],pp=[];for(let i=0;i<=6;i++)pp.push((d,z)=>pa(AN[0],.12+i*.19,d,z));return panoramico(pp,Math.min(g.d+g.D,h.d+h.D)-(m.t.a[1]&&m.e.a[1]?3:9),g.z1+1.5,m.t.a[1]&&m.e.a[1]?11:8)})():'')+angolo(AN[3])+lato('e')+lato('d')+angolo(AN[2])+basi(m)+")
r("\nfunction disegna(){","""
function basi(m){if(S.x.neg<4)return'';const B=[],di=(k,s)=>{const w=2*m[k].h,n=Math.max(2,Math.round(w/9));for(let i=0;i<n;i++){const u=-m[k].h+w*(i+.5)/n;B.push({H:m[k].top,w:w/n,ban:k==='d'&&Math.abs(u)>45?1+i%2:0,F:(t,z,d)=>pt(k,s>0?-m[k].h+w*(i+t)/n:m[k].h-w*(i+t)/n,m[k].out+(d||0),z)})}},an=(q,A,C)=>{const x=(i,z,d)=>{const t=i/6,a=t*Math.PI/2;return pa(q,a,m[A].out*(1-t)+m[C].out*t+(d||0),z)};for(let i=0;i<6;i++)B.push({H:m[A].top,w:8,F:(t,z,d)=>x(q[0]>0?i+t:i+1-t,z,d)})};
 di('e',-1);if(S.l.a.p){const n=B.length;an(AN[3],'d','o');B.splice(n,6,...B.slice(n).reverse());an(AN[2],'d','e')}di('d',1);return vetrine(B)}
function disegna(){""")
r(" return{sotto,o:fa1"," return{tp:Math.max(...V.filter(p=>p.ny>.9).map(top)),yW:x=>{const od=Math.max(...V.filter(p=>p.ny>.9).map(out)),l=V.filter(p=>p.ny>0).map(p=>{const w=(U[iV(p)]?out(p):od)+sp*.4;return[p.x+p.nx*w,p.y+p.ny*w]}).sort((a,b)=>a[0]-b[0]);for(let i=0;i<l.length-1;i++)if(l[i][0]<=x&&l[i+1][0]>=x)return l[i][1]+(l[i+1][1]-l[i][1])*(x-l[i][0])/((l[i+1][0]-l[i][0])||1);return l[x<0?0:l.length-1][1]},sotto,o:fa1")
# il nome dello stadio passa sull'atrio
r("if(k==='d'&&S.nome.length&&m.top>7)","if(k==='d'&&S.nome.length&&m.top>7&&faseIn()<2)")
r("if(k==='d'&&mt===2){","if(k==='d'&&mt===2&&faseIn()<2){")
r("if(C.ins!==0&&","if(C.ins!==0&&faseIn()<2&&")
# distinti rialzati quando davanti ci sono gli edifici: un basamento sotto la tribuna, solo con un anello
r("return{h,a,out:a[a.length-1].d","if(k==='d'&&l.p&&l.r<2&&S.g0!==1&&faseIn()>1){const U=rialzo();a[0].D+=U*1.25;a[0].z0+=U;a[0].z1+=U*1.27}return{h,a,out:a[a.length-1].d")
r("if(g.some(Boolean))G.push({n:{fc:C.fc?(p,t)=>C.fc(p,t,j):undefined},g})}","if(g.some(Boolean))G.push({n:{fc:C.fc?(p,t)=>C.fc(p,t,j):undefined},g})}\n if(G.length===1&&faseIn()>1)V.forEach((p,i)=>{const g=G[0].g[i],u=rialzo()*Math.max(0,Math.min(1,(p.ny+.1)/.9));if(g){g.z0+=u;g.z1+=u*1.25;g.D+=u*1.1}});")
open(V,'w').write(s)
