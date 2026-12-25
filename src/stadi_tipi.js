/* Aspetto degli stadi senza un disegno proprio (quelli famosi sono in stadi_famosi.js): tipo secondo paese, grandezza e nome, sempre uguale per la stessa squadra. Cambia solo l'aspetto, mai i numeri.
   StadiTipi.di(squadra, paese, posti di partenza) = progetto per stadio_vista.js: muro, tetto, verde, case, suolo, piazza, sigla (scritta sui sedili) e, per ovali e piste, con (la conca, spiegata in stadi_famosi.js); undefined = lo stadio di sempre, all'italiana */
var StadiTipi=(function(){
"use strict";
/* stadi con la pista d'atletica, a memoria: in dubbio meglio ometterli */
const PISTA=new Set("Siena|Pescara|Catania|Messina|Avellino|Perugia|Triestina|Reggina|Arezzo|Livorno|Ancona|FCSB|Dinamo București|Stella Rossa|Levski Sofia|CSKA Sofia|Slavia Sofia|Beroe|Lokomotiv Plovdiv|Botev Plovdiv|Partizan|Dinamo Zagreb|Sarajevo|Željezničar|Olimpija Ljubljana|Ruch Chorzów|Śląsk Wrocław|Zawisza Bydgoszcz|Dynamo Kyiv|Dinamo Brest|Dinamo Minsk|Dinamo Tbilisi|Torpedo Kutaisi|Ararat-Armenia|Neftçi PFK|Kairat|Tobol|FK Astana|Pakhtakor|Bunyodkor|Navbahor|Nasaf|Panathinaikos|Iraklis|Anorthosis Famagusta|APOEL|Omonia|AEL Limassol|Tirana|Partizani|Dinamo City|Vllaznia|Flamurtari|Rijeka|Luzern|Zürich|Grasshoppers|Hansa Rostock|Carl Zeiss Jena|Ferencváros|Esteghlal|Persepolis|Sepahan|Tractor|Foolad|Al-Ahli|Al-Ittihad|Al-Shabab|Al-Wahda Abu Dhabi|Al-Ain|Al-Sadd|Al-Gharafa|FC Tokyo|Yokohama F. Marinos|Sanfrecce Hiroshima|Urawa Red Diamonds|Ulsan HD|Shandong Taishan|Shanghai Port|Beijing Guoan|Universidad de Chile|Peñarol|Nacional Potosí|Bolívar|The Strongest|LDU Quito|Universidad Católica Quito|Deportivo Táchira|Johor Darul Ta'zim|Selangor|HJK|Kalmar".split("|"));
const Z={};[["uk","ENG SCO WAL IRL NIR AUS"],["ita","ITA SMR MLT"],["ibe","ESP POR AND GIB"],["fra","FRA"],["ger","GER AUT SUI NED BEL DEN LUX LIE USA"],["nor","SWE NOR FIN ISL FRO EST LVA LTU"],["est","POL CZE SVK HUN ROU BUL SRB CRO SVN BIH MNE MKD ALB KOS UKR RUS BLR MDA GEO ARM AZE KAZ UZB"],["med","GRE CYP TUR ISR"],["gol","KSA QAT UAE IRN"],["sud","ARG BRA URU COL CHI ECU PAR PER BOL VEN MEX"],["asi","JPN KOR CHN MAS"]].forEach(x=>x[1].split(" ").forEach(c=>{Z[c]=x[0]}));
const caso=(n,k)=>{let h=k*7919+17;for(const c of n)h=(h*31+c.charCodeAt(0))>>>0;return(h%1000)/1000};
const VIA=/^(FC|AC|AS|SC|CF|CD|SK|FK|NK|HNK|KF|IF|BK|SV|VfB|VfL|TSV|RC|RCD|UD|AFC|SSC|US|SS|RB|CA|SE|BSC|JK|FF|IK|GKS|MKS)$/i;
/* nome corto da scrivere sui sedili */
function sigla(n){const p=n.replace(/\d+/g,"").split(/\s+/).filter(x=>x&&!VIA.test(x));let s=p.join(" ");if(s.length>13)s=p.slice().sort((a,b)=>b.length-a.length)[0]||n;return s.length>15?"":s.toUpperCase().replace(/[<>&]/g,"")}
const PIS=()=>({f:"ret",hx:42.2,hy:0,r:51}),OVA=()=>({f:"ovale",a:73,b:50,n:2.7}),RET=()=>({f:"ret",hx:46,hy:27.5,r:14});
const SUOLO={uk:"#8FA57A",ita:"#A9AE93",ibe:"#B5B08F",fra:"#A3AE8B",ger:"#9FB08A",nor:"#93AA7C",est:"#A3AA8C",med:"#B8B28E",gol:"#DCC79A",sud:"#A8B585",asi:"#9FAE8E"};
function di(n,c,N){
  const z=Z[c]||"ger",r=caso(n,1),r2=caso(n,2),pi=PISTA.has(n)&&N>=8000,g={suolo:SUOLO[z],sigla:sigla(n)};
  const conca=(p,x)=>{g.con=Object.assign({p,scr:{t:g.sigla,m:70}},x);return g};
  if(z==="gol")Object.assign(g,{verde:"palme",case:"deserto",piazza:"#E6D9BC"});
  if(z==="sud"&&/^(BRA|COL|VEN|ECU|MEX|PER)$/.test(c))g.verde="palme";if(c==="MAS")g.verde="palme";if(z==="nor")g.verde="abeti";
  if(pi){g.muro=z==="asi"||z==="ger"?"vetro":z==="gol"?"sabbia":"cemento";g.tetto=z==="asi"||z==="gol"?"membrana":"mensola";return conca(PIS(),{pista:r<.28?"#2F6FB3":"#B5523A"})}
  if(N<3500){if(z==="nor")return Object.assign(g,{muro:"lamiera",tetto:"spiovente",case:"nordiche",sigla:""});return undefined}
  switch(z){
    case "uk":g.muro=N>30000&&r<.5?"vetro":"mattoni";g.tetto="spiovente";if(c!=="AUS")g.case="inglesi";if(N>38000&&r2<.55)return conca(RET(),{});return g;
    case "ita":if(N>=16000&&r<.6){g.muro=r2<.6?"cemento":"pietra";g.tetto="mensola";return conca(OVA(),{})}if(N<9000)return undefined;g.muro="cemento";g.tetto="mensola";return g;
    case "ibe":g.muro=["bande","cemento","vetro"][Math.floor(r*3)];g.tetto="mensola";if(N>18000&&r2<.5)return conca(r2<.25?OVA():RET(),{});return g;
    case "fra":g.muro=r<.5?"vetro":"squame";g.tetto=r2<.5?"mensola":"vetro";if(N>20000&&r2<.6)return conca(RET(),{});return g;
    case "ger":g.muro=["pannelli","vetro","squame"][Math.floor(r*3)];g.tetto=r2<.5?"membrana":"vetro";if(g.muro==="squame"||N>30000&&r2<.7)return conca(r2<.3?OVA():RET(),{sporge:3});return g;
    case "nor":g.muro=N>15000?"vetro":"lamiera";g.tetto=N>15000?"vetro":"spiovente";return N>20000?conca(RET(),{}):g;
    case "est":g.muro=r<.65?"cemento":"vetro";g.tetto=r<.65?"mensola":"membrana";return N>=8000&&r2<.55?conca(r<.65?OVA():RET(),{}):g;
    case "med":g.muro=r<.5?"cemento":"bande";g.tetto=r2<.5?"mensola":"membrana";return N>=12000&&r2<.6?conca(r<.5?OVA():RET(),{}):g;
    case "gol":g.muro="sabbia";g.tetto="membrana";return N>=14000&&r<.6?conca(r2<.6?OVA():RET(),{sporge:2}):g;
    case "sud":g.muro=r<.6?"bande":"cemento";g.tetto="mensola";return N>=12000&&r2<.65?conca(OVA(),{}):g;
    default:g.muro=r<.5?"vetro":"squame";g.tetto="membrana";return N>=15000&&r2<.6||g.muro==="squame"?conca(OVA(),{sporge:3}):g}
}
return {di:di,sigla:sigla,PISTA:PISTA};
})();
if(typeof module!=="undefined")module.exports=StadiTipi;
