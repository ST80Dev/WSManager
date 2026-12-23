/* Sigle di tre lettere dei club, per la cronaca. Di norma le prime tre lettere del nome senza le sigle societarie (FC, SV, VfL…);
   T ha le eccezioni: usi noti e doppioni nello stesso campionato (sigle_test.js li cerca). coppia() garantisce due sigle diverse nella stessa partita. */
var Sigle=(function(){
"use strict";
var T={"Hellas Verona":"VER","Juve Stabia":"JST","Virtus Entella":"ENT","Carrarese":"CRR","Fiorentino":"FNT","Tre Fiori":"TFI","Tre Penne":"TPE","La Fiorita":"LFI","San Giovanni":"SGI","San Marino Academy U22":"SMA",
"Atlético Mineiro":"CAM","Athletico Paranaense":"CAP","Atlético Goianiense":"ACG","América Mineiro":"AME","Red Bull Bragantino":"RBB","Corinthians":"COR","Coritiba":"CTB","São Paulo":"SAO","São Bernardo":"SBE","Botafogo-SP":"BSP","Vasco da Gama":"VAS","Vila Nova":"VIL","Sport":"SPT","Athletic":"ATH","Ponte Preta":"PON",
"Manchester City":"MCI","Manchester United":"MUN","Aston Villa":"AVL","Nottingham Forest":"NFO","West Ham United":"WHU","West Bromwich Albion":"WBA","Queens Park Rangers":"QPR","Sheffield United":"SHU","Sheffield Wednesday":"SHW","Stoke City":"STK","Bristol City":"BRC","Bristol Rovers":"BRR","Milton Keynes Dons":"MKD","AFC Wimbledon":"WIM","Port Vale":"PVA","Swindon Town":"SWI","Crystal Palace":"CRY","Bradford City":"BRD","Bromley":"BRM","Barnsley":"BAR","Blackburn Rovers":"BLB","Birmingham City":"BIR","Cambridge United":"CAM","Notts County":"NCO","Newport County":"NEP","Northampton Town":"NOR","Crewe Alexandra":"CRE","Crawley Town":"CRA","Chesterfield":"CHF","Cheltenham Town":"CHT","Charlton Athletic":"CHA","Chelsea":"CHE","Stevenage":"STV","Stockport County":"STO",
"Real Madrid":"RMA","Real Betis":"BET","Real Sociedad":"RSO","Real Sociedad B":"RSB","Atlético Madrid":"ATM","Athletic Bilbao":"ATH","Rayo Vallecano":"RAY","Racing Santander":"RAC","Deportivo La Coruña":"DEP","Celta Fortuna":"CEF","Las Palmas":"LPA","Sporting Gijón":"SPG","Valladolid":"VLD","Villarreal":"VIL",
"Borussia Dortmund":"DOR","Borussia Mönchengladbach":"BMG","Bayern München":"BAY","Bayer Leverkusen":"LEV","RB Leipzig":"RBL","Hamburger SV":"HAM","Eintracht Frankfurt":"FRA","Eintracht Braunschweig":"BRA","Werder Bremen":"BRE","Schalke 04":"SCH","Mainz 05":"MAI","Union Berlin":"UNI","Hertha BSC":"HER","VfB Stuttgart II":"ST2","TSG Hoffenheim II":"HO2","1. FC Köln":"KOL","Viktoria Köln":"VIK","Fortuna Köln":"FKO","Fortuna Düsseldorf":"DUS","Rot-Weiss Essen":"ESS","Preußen Münster":"MUN","Hannover 96":"HAN","FC St. Pauli":"STP","Arminia Bielefeld":"BIE","Dynamo Dresden":"DRE","Holstein Kiel":"KIE","Energie Cottbus":"COT","Greuther Fürth":"FUR","Wehen Wiesbaden":"WIE","Waldhof Mannheim":"MAN","Jahn Regensburg":"REG","Sonnenhof Großaspach":"GRO",
"Paris Saint-Germain":"PSG","Paris FC":"PFC","Le Mans":"LEM","Le Havre":"LEH","Red Star":"RED","Nantes":"NTE","Alemannia Aachen":"AAC","Saint-Étienne":"ETI","Lens":"LEN","Lille":"LIL","Marseille":"MAR","Lyon":"LYO",
"Sporting CP":"SCP","Sporting CP B":"SCB","Benfica B":"BEB","Porto B":"POB","Santa Clara":"SCL","Gil Vicente":"GIL","Rio Ave":"RAV","Casa Pia":"CPA","Vitória Guimarães":"VIT","Académico de Viseu":"VIS","Estrela da Amadora":"EST","Estoril":"ETO","União de Leiria":"ULE","Lusitânia Lourosa":"LOU",
"Genk":"GNK","Wisła Kraków":"WKR","Wisła Płock":"WPL","Union Saint-Gilloise":"USG","OH Leuven":"OHL","Club Brugge":"CLB","Cercle Brugge":"CER","La Louvière":"LOV","GKS Katowice":"KAT","ŁKS Łódź":"LKS","Bodø/Glimt":"BOD",
"PSV Eindhoven":"PSV","Go Ahead Eagles":"GAE","Fortuna Sittard":"SIT","PEC Zwolle":"ZWO","ADO Den Haag":"ADO","NAC Breda":"NAC","RKC Waalwijk":"RKC","VVV-Venlo":"VVV","TOP Oss":"OSS","MVV Maastricht":"MVV","De Graafschap":"GRA","Den Bosch":"DBO","Jong Ajax":"JAJ","Jong AZ":"JAZ","Jong PSV":"JPS","Jong FC Utrecht":"JUT","AZ":"AZA"};
var VIA=/^(1\.|FC|FK|SC|SV|AC|AS|CD|CF|SK|NK|TSG|TSV|MSV|AFC|KF|KV|IF|IK|BK|VfL|VfB|Real|Jong|De|La|Le|Den|Al)$/;
function lettere(n){return String(n).replace(/ß/g,"ss").replace(/[øØ]/g,"o").replace(/[łŁ]/g,"l").replace(/[đĐðÐ]/g,"d").replace(/[æÆ]/g,"ae").replace(/ı/g,"i").replace(/[þÞ]/g,"th").normalize("NFD").replace(/[^A-Za-z0-9]/g,"").toUpperCase()}
function utile(n){var p=String(n).split(/[\s\/-]+/),q=p.filter(function(x){return !VIA.test(x)&&lettere(x)});return lettere((q.length?q:p).join(""))}
function di(n){return Object.prototype.hasOwnProperty.call(T,n)?T[n]:(utile(n)+"XXX").slice(0,3)}
/* sigle delle due squadre di una partita, sempre diverse: se coincidono cambia l'ospite */
function coppia(a,b){
  var x=di(a),y=di(b),u=utile(b),i;for(i=3;x===y&&i<u.length;i++)y=u.slice(0,2)+u.charAt(i);
  return {h:x,a:x===y?y.slice(0,2)+"2":y};
}
return {di:di,coppia:coppia};
})();
if(typeof module!=="undefined")module.exports=Sigle;
