/* Studio: carica rosa.js con la scala nuova al posto di quella del gioco, per chi la richiede dopo. Uso: require("./scala.js")(true) prima di campo.js e carriera.js */
const fs=require("fs"),M=require("module"),F=require.resolve("../../src/rosa.js");
module.exports=function(nuova){
 let s=fs.readFileSync(F,"utf8");const r=(a,b)=>{if(!s.includes(a))throw new Error("manca: "+a);s=s.replace(a,()=>b)};
 /* stanchezza e morale in punti di livello: x .5/.3 per pesare come oggi */
 const K=+(process.env.K_FIATO||5/3);
 if(nuova){r("CALO:.20","CALO:"+(.2*K));r("MOR_MAX=0.75","MOR_MAX="+(.75*K));
  r("COMP=0.30, LIV0=44","COMP=0.50, LIV0=34.5");r("CAR0=10.5","CAR0=13.3");r("SD_TIT=8.6","SD_TIT=6.5");
  r("function extra(a,p)","var RIF=[0,0,.24,.34,.22,.15,.05];\nfunction off(p,a){if(p!=='A')return OFF[p];var x=0,y=0;for(var j=0;j<7;j++){x+=OFF.A[j]*a[j];y+=RIF[j]*a[j]}return y>x?RIF:OFF.A}\nfunction extra(a,p)");
  r("function grezzo(g,p){var s=0;for(var j=0;j<8;j++)s+=PV[p][j]*g.a[j];","function grezzo(g,p){var s=0,O=off(p,g.a);for(var j=0;j<8;j++)s+=(PV[p][j]+(j<7?(1-P_CAR)*PA[p]*(O[j]-OFF[p][j])/(PA[p]+PD[p]):0))*g.a[j];");
  r("for(var j=0;j<7;j++){o+=OFF[p][j]*a[j]","var O=off(p,a);for(var j=0;j<7;j++){o+=O[j]*a[j]")}
 const m=new M(F,module);m.filename=F;m.paths=M._nodeModulePaths(__dirname);m._compile(s,F);m.loaded=true;require.cache[F]=m;campo(nuova?K:1,nuova?+(process.env.ASS||2.3):1);return m.exports;
};
/* campo.js con le assenze pesate a parte: lo scarto del giorno si divide in assenze (undici di oggi contro undici pieno, tutti riposati e col morale neutro), moltiplicate per ass, e stanchezza, morale e affiatamento, lasciati come sono.
   SCARTI raccoglie le due voci per le misure */
const C=require.resolve("../../src/campo.js"),SCARTI=module.exports.SCARTI=[0,0,0];
function campo(k,ass){
 let s=fs.readFileSync(C,"utf8");const v="oggi_.set(rosa,y);t.oa=Math.round(100*(f.attAbs-t.attAbs))/100;t.od=Math.round(100*(f.difAbs-t.difAbs))/100}";if(!s.includes(v))throw new Error("manca: giorno");
 s=s.replace(v,()=>"oggi_.set(rosa,y);var n=Rosa.forzaDa({modulo:y.f.modulo,t:y.f.t.map(function(q){var g={},k;for(k in q.g)g[k]=q.g[k];g.m=50;delete g.c;var z={};for(k in q)z[k]=q[k];z.g=g;return z})}),a=n.attAbs-t.attAbs,d=n.difAbs-t.difAbs;SCARTI[0]+=(a+d)/2;SCARTI[1]+=(f.attAbs-n.attAbs+f.difAbs-n.difAbs)/2;SCARTI[2]++;t.oa=Math.round(100*(f.attAbs-n.attAbs+ASS*a))/100;t.od=Math.round(100*(f.difAbs-n.difAbs+ASS*d))/100}");
 const m=new M(C,module);m.filename=C;m.paths=M._nodeModulePaths(__dirname);global.SCARTI=SCARTI;global.ASS=ass;m._compile(s,C);m.loaded=true;require.cache[C]=m;m.exports.config({STANCO:.5*k});
}
