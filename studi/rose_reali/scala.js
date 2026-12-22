/* Studio: carica rosa.js con la scala nuova al posto di quella del gioco, per chi la richiede dopo. Uso: require("./scala.js")(true) prima di campo.js e carriera.js */
const fs=require("fs"),M=require("module"),F=require.resolve("../../src/rosa.js");
module.exports=function(nuova){
 let s=fs.readFileSync(F,"utf8");const r=(a,b)=>{if(!s.includes(a))throw new Error("manca: "+a);s=s.replace(a,()=>b)};
 if(nuova){r("COMP=0.30, LIV0=44","COMP=0.50, LIV0=34.5");r("CAR0=10.5","CAR0=13.3");r("SD_TIT=8.6","SD_TIT=6.5");
  r("function extra(a,p)","var RIF=[0,0,.24,.34,.22,.15,.05];\nfunction off(p,a){if(p!=='A')return OFF[p];var x=0,y=0;for(var j=0;j<7;j++){x+=OFF.A[j]*a[j];y+=RIF[j]*a[j]}return y>x?RIF:OFF.A}\nfunction extra(a,p)");
  r("function grezzo(g,p){var s=0;for(var j=0;j<8;j++)s+=PV[p][j]*g.a[j];","function grezzo(g,p){var s=0,O=off(p,g.a);for(var j=0;j<8;j++)s+=(PV[p][j]+(j<7?(1-P_CAR)*PA[p]*(O[j]-OFF[p][j])/(PA[p]+PD[p]):0))*g.a[j];");
  r("for(var j=0;j<7;j++){o+=OFF[p][j]*a[j]","var O=off(p,a);for(var j=0;j<7;j++){o+=O[j]*a[j]")}
 const m=new M(F,module);m.filename=F;m.paths=M._nodeModulePaths(__dirname);m._compile(s,F);m.loaded=true;require.cache[F]=m;return m.exports;
};
