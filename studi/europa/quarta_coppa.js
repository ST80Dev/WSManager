/* Prova dello schema della quarta coppa europea con le squadre del gioco. Uso: node studi/europa/quarta_coppa.js [seed] */
const d=require("path").join(__dirname,"../../src"),C=require(d+"/coppe.js"),W0=require(d+"/world.js"),L=require(d+"/leagues.js")(),fu=require(d+"/blasone.json").fuori,K=require(d+"/carriera.js"),E=require(d+"/engine.js"),D=require(d+"/coppe_dati.js");require(d+"/manager.js").auto.si=true;
const W=W0.nuovo(L,fu,+process.argv[2]);K.scegli(W,L,"Lecce",{gest:"all"});
while(!W.fine)K.settimana(W,L);if(K.deveScegliere(W))W.mio.fine.scelta=W.mio.fine.off[0];K.prossima(W,L);while(!W.fine)K.settimana(W,L);
const ed=W.eu.ed,I=C.indice(W),z=ed.naz;
const per=(c,t,p)=>ed.turni.filter(b=>b.c===c&&b.t===t&&(p===undefined||b.p===p)).flatMap(b=>b.g.map(m=>m.v===m.h?m.a:m.h));
const rk=C.ranking(W).naz,pos={};rk.forEach((x,i)=>pos[x.c]=i+1);const min=rk.slice(20).filter(x=>!["RUS","LIE"].includes(x.c)).map(x=>x.c);
const nuove=[],senza=[];min.forEach(c=>{const T=Object.keys(I).filter(n=>I[n].c===c&&!z[n]).sort((a,b)=>E.forza(I[b].t)-E.forza(I[a].t));T[0]?nuove.push(T[0]):senza.push(c)});
const q1=per("CO","Q1"),q2c=per("CO","Q2","C"),q2p=per("CO","Q2","P"),q3=per("CO","Q3"),po=per("CO","PO"),big=po.filter(n=>["ENG","ITA","ESP","GER","FRA"].includes(z[n]));
console.log("nuove",nuove.length,"senza",senza,"Q1",q1.length,"Q2c",q2c.length,"Q2p",q2p.length,"Q3",q3.length,"PO",po.length,"grandi",big.length,"naz fuori 20:",min.length);
const naz=n=>I[n].c;let r=Math.random;const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fz=n=>E.forza(I[n].t),game=(h,a)=>{const e=C.attesi(I,h,a,false,"CO");return E.sampleScore(e[0],e[1],r)};
const N=200,st={},P={},vin={},grp={},part={},fin={};function pt(n,x,f){P[naz(n)]=(P[naz(n)]||0)+x*f}
function duello(a,b,pre){let x=game(a,b),y=game(b,a),A=x[0]+y[1],B=x[1]+y[0];[[a,x[0],x[1]],[b,x[1],x[0]],[a,y[1],y[0]],[b,y[0],y[1]]].forEach(q=>pt(q[0],q[1]>q[2]?1:q[1]===q[2]?.5:0,pre?.5:1));part[a]=(part[a]||0)+2;part[b]=(part[b]||0)+2;return A>B||A===B&&r()<.5?a:b}
function turno(T,pre){const s=T.slice().sort((a,b)=>fz(b)-fz(a)),m=s.length>>1,b=sh(s.slice(m));return s.slice(0,m).map((n,i)=>duello(n,b[i],pre))}
for(let k=0;k<N;k++){let a=turno(q1.concat(nuove),1);let R=a.concat(q2p);const b=turno(R,1),pers=R.filter(n=>!b.includes(n)).sort((x,y)=>fz(y)-fz(x));
 let G=b.concat(q2c,q3,po.filter(n=>!big.includes(n)));while(G.length<96)G.push(pers.shift());if(!k)console.log("gironi",G.length);G=G.slice(0,96).sort((x,y)=>fz(y)-fz(x));
 const f=[0,1,2,3].map(i=>sh(G.slice(24*i,24*i+24)));const cl=[];for(let g=0;g<24;g++){const T=f.map(x=>x[g]),p={};T.forEach(n=>{p[n]=0;grp[n]=(grp[n]||0)+1});T.forEach(h=>T.forEach(a=>{if(h===a)return;const x=game(h,a);part[h]=(part[h]||0)+1;part[a]=(part[a]||0)+1;const u=x[0]>x[1]?[3,0]:x[0]<x[1]?[0,3]:[1,1];p[h]+=u[0]+.01*(x[0]-x[1]);p[a]+=u[1]-.01*(x[0]-x[1]);pt(h,u[0]===3?1:u[0]/2,1);pt(a,u[1]===3?1:u[1]/2,1)}));cl.push(T.sort((x,y)=>p[y]-p[x]).slice(0,2).map(n=>[n,p[n]]))}
 // 24 prime: le 8 migliori agli ottavi, 16 agli spareggi
 let pr=cl.map(x=>x[0]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);let s=turno(pr.slice(8));let o=pr.slice(0,8).concat(s);while(o.length>1)o=turno(o);vin[naz(o[0])]=(vin[naz(o[0])]||0)+1;}
const S=Object.keys(I).filter(n=>I[n].c==="SMR"&&(z[n]||nuove.includes(n)));console.log("SMR",S.map(n=>n+": +"+((part[n]||0)/N).toFixed(1)+" partite, gironi "+Math.round(100*(grp[n]||0)/N)+"%"+(z[n]?"":" nuova")).join("; "));
console.log("nazioni nei gironi",new Set(Object.keys(grp).filter(n=>grp[n]>N/2).map(naz)).size,"vince",Object.entries(vin).sort((a,b)=>b[1]-a[1]).slice(0,10).map(x=>x[0]+" "+Math.round(100*x[1]/N)+"%").join(" "),"nazioni diverse",Object.keys(vin).length);
const num={};for(const n in z)num[z[n]]=(num[z[n]]||0)+1;const cur=C.punti?C.punti(W).naz:{};
const g=Object.keys(P).map(c=>[c,pos[c],P[c]/N/num[c],rk.find(x=>x.c===c).s[4]]).sort((a,b)=>a[1]-b[1]);console.log("punti in piu a stagione (vitt=1) / punti stagione oggi:",g.map(x=>x[0]+x[1]+" +"+x[2].toFixed(2)+"/"+x[3].toFixed(1)).join(" "));
const f5=rk.map(x=>[x.c,x.t+5*((P[x.c]||0)/N/(num[x.c]||1))*1]).sort((a,b)=>b[1]-a[1]);console.log("posizioni a regime:",f5.map((x,i)=>x[0]+(pos[x[0]]-i-1?"("+(pos[x[0]]-i-1)+")":"")).join(" "));
