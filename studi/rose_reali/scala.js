/* Studio: carica rosa.js e campo.js con la curva dei valori al posto della scala lineare del gioco, per chi li richiede dopo.
   Uso: require("./scala.js")(true) prima di campo.js e carriera.js; false = gioco di oggi. Env: ASS (peso delle assenze), UNI=0 toglie i fuori categoria */
const fs=require("fs"),M=require("module"),F=require.resolve("../../src/rosa.js");
/* Codice aggiunto in testa a rosa.js.
   LIV(forza) = valore medio dell'undici: curva monotona per questi punti, dritta fuori. INV è l'inversa (tabella). PEN = valori per punto interno in quel livello.
   AMPV = ampiezza dentro la squadra (deviazione dei titolari): in basso, dove la curva è piatta, le squadre sono più omogenee. SC = AMPV rispetto alla scala lineare dello studio.
   livella(sq) imposta pendenza, ampiezza e Carattere tipico per la squadra su cui si lavora */
const CURVA=`
var CX=[-70,-30,0,20,40,55,62,71,85,103],CY=[9,15,22,30,41,57,65.5,73,80.5,87],CD=[],CM=[];
(function(){var i,n=CX.length;for(i=0;i<n-1;i++)CD.push((CY[i+1]-CY[i])/(CX[i+1]-CX[i]));for(i=0;i<n;i++)CM.push(i===0?CD[0]:i===n-1?CD[i-1]:2*CD[i-1]*CD[i]/(CD[i-1]+CD[i]))})();
function LIV(f){var n=CX.length-1,i=0;if(f<=CX[0])return CY[0]+(f-CX[0])*CM[0];if(f>=CX[n])return CY[n]+(f-CX[n])*CM[n];while(f>CX[i+1])i++;
  var h=CX[i+1]-CX[i],t=(f-CX[i])/h;return CY[i]*(1+2*t)*(1-t)*(1-t)+h*CM[i]*t*(1-t)*(1-t)+CY[i+1]*t*t*(3-2*t)+h*CM[i+1]*t*t*(t-1)}
var TI=[];(function(){for(var k=0;k<=2400;k++){var v=-10+k*.05,a=-300,b=300;for(var i=0;i<45;i++){var m=(a+b)/2;if(LIV(m)<v)a=m;else b=m}TI.push((a+b)/2)}})();
function INV(v){var x=lim((v+10)/.05,0,2399.999),i=Math.floor(x);return TI[i]+(x-i)*(TI[i+1]-TI[i])}
function PEN(v){var f=INV(v);return (LIV(f+.5)-LIV(f-.5))}
function AMPV(v){return v>=72?6:v>=40?4+(v-40)/16:Math.max(1.6,1.8+(v-9)/31*2.2)}
function SC(v){return AMPV(v)/6.5}
function CART(v){return 5+8.3*v/73}
/* la curva vale per il livello medio della squadra; la differenza tra attacco e difesa segue invece l'ampiezza (13 punti interni per ampiezza),
   altrimenti dove la curva è ripida gli attaccanti di una squadra offensiva starebbero in un'altra categoria rispetto ai suoi difensori */
function PEN2(v){return AMPV(v)/13}
var S1=1,P2=.5;
function livella(sq){var v=LIV((sq.attAbs+sq.difAbs)/2);COMP=PEN(v);P2=PEN2(v);SD_TIT=AMPV(v);S1=SC(v);RIS=5.5*S1;CAR0=CART(v);return v}
/* fuori categoria: rarissimi giocatori molto sopra la propria squadra, solo sotto il livello delle prime serie forti. Metà ragazzi (17-20 anni) che cresceranno,
   metà a fine carriera (32-35), questi ultimi fragili (g.fr) in due casi su tre. PU = probabilità per squadra alla nascita; negli anni ne arrivano pochi altri */
var PU=.10;
function pUni(v){return UNI*PU*lim((70-v)/8,0,1)}
function stacco(v,rng){return Math.min((3+1.6*Math.abs(gauss(rng)))*AMPV(v),Math.max(1.8*AMPV(v),76-v))}
function unico(g,rng){var gi=rng()<.5;g.eta=gi?17+Math.floor(4*rng()):32+Math.floor(4*rng())+(g.r==="P"?2:0);if(!gi&&rng()<.67)g.fr=1;return g}
`;
module.exports=function(nuova){
 let s=fs.readFileSync(F,"utf8");
 // la curva ora sta nel gioco: basta aprire le tre funzioni interne che servono alla taratura
 if(s.includes("function LIV(")){if(!nuova)throw new Error("la scala lineare non esiste più");const K="genera:genera,";if(!s.includes(K))throw new Error("manca: "+K);
  const m=new M(F,module);m.filename=F;m.paths=M._nodeModulePaths(__dirname);m._compile(s.replace(K,()=>K+"_e:errori,_m:migliore,_v:valEsatto,"),F);m.loaded=true;require.cache[F]=m;return m.exports}
 const r=(a,b,tutte)=>{if(!s.includes(a))throw new Error("manca: "+a);s=tutte?s.split(a).join(b):s.replace(a,()=>b)};
 if(nuova){
  r("/* quanto pesa ogni posizione nell'attacco",CURVA+"var UNI="+(process.env.UNI||1)+";\n/* quanto pesa ogni posizione nell'attacco");
  /* attaccanti: finalizzatore (pesi di oggi) o rifinitore, vale il migliore dei due */
  r("function extra(a,p)","var RIF=[0,0,.24,.34,.22,.15,.05];\nfunction off(p,a){if(p!=='A')return OFF[p];var x=0,y=0;for(var j=0;j<7;j++){x+=OFF.A[j]*a[j];y+=RIF[j]*a[j]}return y>x?RIF:OFF.A}\nfunction extra(a,p)");
  r("function grezzo(g,p){var s=0;for(var j=0;j<8;j++)s+=PV[p][j]*g.a[j];","function grezzo(g,p){var s=0,O=off(p,g.a);for(var j=0;j<8;j++)s+=(PV[p][j]+(j<7?(1-P_CAR)*PA[p]*(O[j]-OFF[p][j])/(PA[p]+PD[p]):0))*g.a[j];");
  r("for(var j=0;j<7;j++){o+=OFF[p][j]*a[j]","var O=off(p,a);for(var j=0;j<7;j++){o+=O[j]*a[j]");
  /* fuori ruolo e fuori lato: in proporzione all'ampiezza del livello */
  r("var v=grezzo(g,g.r);","var v=grezzo(g,g.r),z=SC(v);");r("lim(x-1,v-FUORI.due[0],v-FUORI.due[1])","lim(x-1,v-FUORI.due[0]*z,v-FUORI.due[1]*z)");r("?FUORI.vicino:FUORI.lontano)","?FUORI.vicino:FUORI.lontano)*z");
  r("function fuoriLato(g,l){","function fuoriLato(g,l){var x=lato0(g,l);return x&&x*SC(grezzo(g,g.r))}\nfunction lato0(g,l){");
  /* forza: morale e stanchezza restano in punti di oggi (0,30 di livello per punto interno), così pesano uguale a ogni livello */
  r("var sa=0,sd=0,","var ma=0,md=0,sa=0,sd=0,");
  r("b=extra(a,p)+MOR_MAX*((g.m===undefined?50:g.m)-50)/50-calo(g)-(f.t[i].k||0)-","q=MOR_MAX*((g.m===undefined?50:g.m)-50)/50-calo(g)-(f.t[i].k||0),b=extra(a,p)-");
  r("sa+=PA[p]*(5*o*k+b);","ma+=PA[p]*q;md+=PD[p]*q;sa+=PA[p]*(5*o*k+b);");
  r("var k0=Math.max(0,11-n), ","var lm=(sa/wa+sd/wd)/2,lf=INV(lm),lp=(sa/wa-sd/wd)/2/PEN2(lm),k0=Math.max(0,11-n), ");
  r("A=(sa/wa-LIV0)/COMP","A=lf+lp+ma/wa/.3");r("D=(sd/wd-LIV0)/COMP","D=lf-lp+md/wd/.3");r("qr=K_CAR*(c/n-CAR0)","qr=K_CAR*(c/n-CART(lm))");
  r("ea-=s*5*PA[x.p]*OFF[x.p][j]/wa/COMP;ed-=s*5*PD[x.p]*DFE[x.p][j]/wd/COMP","var da=s*2.5*PA[x.p]*OFF[x.p][j]/wa,dd=s*2.5*PD[x.p]*DFE[x.p][j]/wd;ea-=(da+dd)/COMP+(da-dd)/P2;ed-=(da+dd)/COMP-(da-dd)/P2");
  r("return COMP*(PA[r]*ea+PD[r]*ed)/(PA[r]+PD[r])","return COMP*(ea+ed)/2+P2*(ea-ed)/2*(PA[r]-PD[r])/(PA[r]+PD[r])");
  r("(oggi?calo(g):0)","(oggi?calo(g)*PEN(valEsatto(g))/.3:0)");r("return valEsatto(g,p,l)-calo(g)","return valEsatto(g,p,l)-calo(g)*PEN(valEsatto(g))/.3");
  r("-.06*(g.a[CRT]-CAR0)","-.06*(g.a[CRT]-13.3)");
  /* creazione */
  r("function ritocca(rosa,sq,rng){","function ritocca(rosa,sq,rng){livella(sq);");
  r("base=LIV0+COMP*(sq.attAbs+sq.difAbs)/2,usati","base=livella(sq),usati");
  r("RUOLI.forEach(function(r){\n    var z=[];","var uni=rng()<pUni(base)?'DDCCCAAAAP'[Math.floor(10*rng())]:'';\n  RUOLI.forEach(function(r){\n    var z=[];");
  r("peggio-0.5-2.5*rng())-(r===\"P\"&&i===2?4:0)","peggio-(0.5+2.5*rng())*S1)-(r===\"P\"&&i===2?4*S1:0)");r("-RIS+4.5*gauss(rng)","-RIS+4.5*S1*gauss(rng)");
  r("    z.forEach(function(x,i){g.push(giocatore(","    if(uni===r)z[0]=stacco(base,rng);\n    z.forEach(function(x,i){g.push(giocatore(");
  r("base+x,rng,usati,lati[i]))});","base+x,rng,usati,lati[i]));if(uni===r&&i===0)unico(g[g.length-1],rng)});");
  r("lim(liv,8,97)","lim(liv,9,97)",true);r("g.forEach(function(x){x._l=lim(","var giu=Math.max(9,base-4*SD_TIT);g.forEach(function(x){x._l=lim(");r(",6,99);caratteristiche",",giu,99);caratteristiche");
  /* anni: crescita, declino e ricambi in proporzione all'ampiezza */
  r("function invecchia(rosa,rng){","function invecchia(rosa,rng){livella(forzaDa(migliore(neutra(rosa))));");
  r("apre=lim((AMP-ds)*0.11,0,0.45)","apre=lim((SD_TIT-ds)/S1*0.11,-.15,0.45)");
  r("d=curva(e)+2.2*gauss(rng)+","d=SC(v0)*(curva(e)+2.2*gauss(rng))+");r("lim(tm-10.5-v0,-10,10)","lim(tm-10.5*S1-v0,-10,10)");r("apre*lim(v0-tm,-12,12)","(v0-tm>3*SD_TIT?0:apre*lim(v0-tm,-12,12))");
  r("var y=arrivo(out,g.r,rm-6+6*gauss(rng),true,rng,g.l&&g.l[0]);","var u=rng()<pUni(rm)/8,y=arrivo(out,g.r,u?rm+stacco(rm,rng):rm+S1*(-6+6*gauss(rng)),true,rng,g.l&&g.l[0]);");
  r("F=(liv-LIV0)/COMP","F=INV(liv)");
  r("var base=LIV0+COMP*(sq.attAbs+sq.difAbs)/2;\n  var e=","var base=livella(sq);\n  var e=");
  r("lim(4*quota(c.g.r,ea,ed),-9,9)","lim(4*quota(c.g.r,ea,ed),-9*S1,9*S1)");r("base-RIS-3+4*gauss(rng)","base-RIS+S1*(-3+4*gauss(rng))");
  r("R.g.splice(R.g.indexOf(c.g),1);","var u=c.tit&&rng()<pUni(base)/12;if(u)liv=base+stacco(base,rng);R.g.splice(R.g.indexOf(c.g),1);");r("arrivati.push(y);R.g.push(y);","if(u){unico(y,rng);y.eta=Math.max(32,y.eta)}arrivati.push(y);R.g.push(y);");
  r("*(tit?1:.4)+(g.eta>","*(tit?1:.4)/S1+(g.eta>");
  /* voti e infortuni */
  r("liv=LIV0+COMP*p.avv","liv=LIV(p.avv)");r("valEsatto(g,pos)-LIV0-COMP*p.avv","valEsatto(g,pos)-LIV(p.avv)");
  r("*(g.r===\"P\"?.5:1)}\n/* mezza","*(g.r===\"P\"?.5:1)*(g.fr?2.5:1)}\n/* mezza");r("i:1,r2:1,l:1}","i:1,r2:1,l:1,fr:1}");
  r("genera:genera","genera:genera,LIV:LIV,INV:INV,PEN:PEN,AMPV:AMPV,_e:errori,_m:migliore,_v:valEsatto");
 }
 const m=new M(F,module);m.filename=F;m.paths=M._nodeModulePaths(__dirname);m._compile(s,F);m.loaded=true;require.cache[F]=m;campo(nuova?+(process.env.ASS||2.1):0,m.exports);return m.exports;
};
/* campo.js con le assenze pesate a parte: lo scarto del giorno si divide in assenze (undici di oggi contro undici pieno, tutti riposati e col morale neutro), moltiplicate per ass, e stanchezza, morale e affiatamento, lasciati come sono.
   Il fattore ass vale per ampiezza 6,5 e pendenza 0,5: sul livello medio segue ampiezza e pendenza della squadra, sulla differenza attacco-difesa (che ha già pendenza proporzionale all'ampiezza) resta fisso.
   SCARTI raccoglie le due voci per le misure */
const C=require.resolve("../../src/campo.js"),SCARTI=module.exports.SCARTI=[0,0,0];
function campo(ass,R){
 let s=fs.readFileSync(C,"utf8");const v="oggi_.set(rosa,y);t.oa=Math.round(100*(f.attAbs-t.attAbs))/100;t.od=Math.round(100*(f.difAbs-t.difAbs))/100}";if(!s.includes(v))throw new Error("manca: giorno");
 s=s.replace(v,()=>"oggi_.set(rosa,y);var n=Rosa.forzaDa({modulo:y.f.modulo,t:y.f.t.map(function(q){var g={},k;for(k in q.g)g[k]=q.g[k];g.m=50;delete g.c;var z={};for(k in q)z[k]=q[k];z.g=g;return z})}),a=n.attAbs-t.attAbs,d=n.difAbs-t.difAbs,P=PESO_ASSENZE(t),am=P[0]*(a+d)/2,ad=P[1]*(a-d)/2;SCARTI[0]+=am;SCARTI[1]+=(f.attAbs-n.attAbs+f.difAbs-n.difAbs)/2;SCARTI[2]++;t.oa=Math.round(100*(f.attAbs-n.attAbs+am+ad))/100;t.od=Math.round(100*(f.difAbs-n.difAbs+am-ad))/100}");
 global.PESO_ASSENZE=t=>{if(!ass)return [1,1];const x=R.LIV((t.attAbs+t.difAbs)/2);return [ass*13*R.PEN(x)/R.AMPV(x),ass]};
 const m=new M(C,module);m.filename=C;m.paths=M._nodeModulePaths(__dirname);global.SCARTI=SCARTI;m._compile(s,C);m.loaded=true;require.cache[C]=m;
}
