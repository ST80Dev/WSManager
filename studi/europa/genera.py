# Per un paese nuovo: PAESI, ALIAS_P se i nomi cambiano negli anni. Il resto (serie, stagioni) si ricava dai dati.
# Da storia_eu.json + classifiche.json: scrive src/eur_data.js (ultime 4 stagioni) e aggiunge la storia dal 2005 a studi/blasone/storia.json
import json,os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
S=json.load(open(Q+'storia_eu.json',encoding='utf8'));S.update(json.load(open(Q+'classifiche.json',encoding='utf8')))
PAESI=("ESP","GER","FRA","POR","NED","TUR","BEL","POL","NOR","KSA","CZE","GRE","AUT","SCO","DEN","CRO","SRB","ARG","USA","SUI","SWE") # da POR in poi: scaricati con scarica_storia.py
ALIAS={"Betis":"Real Betis","Celta":"Celta Vigo","Celta de Vigo":"Celta Vigo","Deportivo A Coruña":"Deportivo La Coruña","RC Deportivo":"Deportivo La Coruña","Gimnàstic de Tarragona":"Gimnàstic","Racing":"Racing Santander","Recreativo Huelva":"Recreativo",
 "Bayern Munich":"Bayern München","Bayern Munich II":"Bayern München II","1860 Munich":"1860 München","1899 Hoffenheim":"TSG Hoffenheim","FSV Mainz 05":"Mainz 05","LR Ahlen":"Rot Weiss Ahlen","SC Paderborn 07":"SC Paderborn","SV Darmstadt 98":"Darmstadt 98","SV Wehen Wiesbaden":"Wehen Wiesbaden","SpVgg Greuther Fürth":"Greuther Fürth",
 "Clermont Foot":"Clermont","SC Bastia":"Bastia","Stade Reims":"Reims","FC Gueugnon":"Gueugnon","Évian":"Evian","Bourg-Péronnas":"Bourg-en-Bresse"}
# nomi diversi della stessa squadra negli anni, per paese (lo stesso nome può valere altrove). Il nome tenuto è quello già usato nelle coppe
ALIAS_P={"POR":{"AFS":"AVS","Estoril Praia":"Estoril","Vitória de Guimarães":"Vitória Guimarães","Vitória de Guimarães B":"Vitória Guimarães B","Vitória de Setúbal":"Vitória Setúbal","Belenenses SAD":"B-SAD","Aves":"Desportivo das Aves","Sp. Covilhã":"Sporting da Covilhã","Real":"Real SC"},
 "NED":{"ADO":"ADO Den Haag","AGOVV Apeldoorn":"AGOVV","Almere City FC":"Almere City","FC Omniworld":"Almere City","Omniworld":"Almere City","BV Veendam":"Veendam","Cambuur Leeuwarden":"Cambuur","SC Cambuur":"Cambuur","Excelsior Rotterdam":"Excelsior","HFC Haarlem":"Haarlem","Heracles":"Heracles Almelo","Jong Utrecht":"Jong FC Utrecht","MVV":"MVV Maastricht","N.E.C.":"NEC","NEC Nijmegen":"NEC","NAC":"NAC Breda","Oss":"TOP Oss","PSV":"PSV Eindhoven","RBC":"RBC Roosendaal","RKC":"RKC Waalwijk","Roda JC":"Roda JC Kerkrade","Sparta":"Sparta Rotterdam","Stormvogels Telstar":"Telstar","Vitesse Arnhem":"Vitesse","Zwolle":"PEC Zwolle","FC Zwolle":"PEC Zwolle",
  **{"FC "+x:x for x in("Den Bosch","Dordrecht","Eindhoven","Emmen","Groningen","Twente","Utrecht","Volendam")}},
 "TUR":{"Akhisar Belediyespor":"Akhisarspor","BB Erzurumspor":"Erzurumspor","Hacettepe Spor":"Hacettepe","Kardemir Karabükspor":"Karabükspor","MKE Ankaragücü":"Ankaragücü","Mersin İdmanyurdu":"Mersin İdman Yurdu","Osmanlıspor":"Ankaraspor","Çaykur Rizespor":"Rizespor","İstanbul B.B.":"Başakşehir","İstanbul Başakşehir":"Başakşehir"},
 "BEL":{"Union SG":"Union Saint-Gilloise","Waasland-Beveren":"Beveren","Germinal Beerschot":"Beerschot","Dender EH":"Dender","Excel Mouscron":"Mouscron","Mouscron-Péruwelz":"Mouscron","Molenbeek Brussels Strombeek":"Brussels"},
 "POL":{"KS Cracovia":"Cracovia","Legia Warsaw":"Legia","Polonia Warsaw":"Polonia Warszawa","Dyskobolia Grodzisk":"Dyskobolia","Bruk-Bet Termalica Nieciecza":"Bruk-Bet Termalica","Nieciecza":"Bruk-Bet Termalica"},
 "NOR":{"Ham-Kam":"HamKam","KFUM Oslo":"KFUM","Sarpsborg 08":"Sarpsborg","Odd Grenland":"Odd"},
 "KSA":{"Al-Qadisiyah":"Al-Qadsiah"},
 "ARG":{"Central Córdoba (SdE)":"Central Córdoba","Estudiantes (LP)":"Estudiantes","Estudiantes (RC)":"Estudiantes Río Cuarto","Gimnasia y Esgrima (LP)":"Gimnasia La Plata","Gimnasia y Esgrima (J)":"Gimnasia de Jujuy","Gimnasia y Esgrima (M)":"Gimnasia de Mendoza","San Martín (SJ)":"San Martín de San Juan","San Martín (T)":"San Martín de Tucumán","Sarmiento (J)":"Sarmiento","Talleres (C)":"Talleres","Atlético Rafaela":"Atlético de Rafaela","Racing":"Racing Club","Arsenal":"Arsenal de Sarandí"},
 "USA":{"Atlanta United FC":"Atlanta United","Atlanta Utd":"Atlanta United","CF Montréal":"Montréal","CF Montreal":"Montréal","Montreal Impact":"Montréal","Charlotte FC":"Charlotte","Chicago Fire FC":"Chicago Fire","Columbus Crew SC":"Columbus Crew","DC United":"D.C. United","Dallas Burn":"FC Dallas","Houston Dynamo FC":"Houston Dynamo","Inter Miami CF":"Inter Miami","Kansas City Wizards":"Sporting Kansas City","Los Angeles Galaxy":"LA Galaxy","Los Angeles FC":"LAFC","MetroStars":"New York Red Bulls","Minnesota United FC":"Minnesota United","New York City FC":"New York City","Orlando City SC":"Orlando City","Seattle Sounders FC":"Seattle Sounders","St. Louis City SC":"St. Louis City","Vancouver Whitecaps FC":"Vancouver Whitecaps"},
 "DEN":{"Aalborg":"AaB","Aarhus":"AGF","Brøndby IF":"Brøndby","Copenhagen":"København","Esbjerg fB":"Esbjerg","AC Horsens":"Horsens","Lyngby Boldklub":"Lyngby","Odense":"OB","Randers FC":"Randers","Silkeborg IF":"Silkeborg","SønderjyskE":"Sønderjyske","Viborg FF":"Viborg"},
 "GRE":{"A.E. Kifisia":"Kifisia","Athens Kallithea":"Kallithea","Skoda Xanthi":"Xanthi"},
 "CZE":{"Slavia Prague":"Slavia Praha","Sparta Prague":"Sparta Praha","Brno":"Zbrojovka Brno","Fastav Zlín":"Zlín","Tescoma Zlín":"Zlín","Trinity Zlín":"Zlín","Marila Příbram":"Příbram","České Budějovice":"Dynamo České Budějovice","Bohemians Prague (Střížkov)":"Bohemians Střížkov"},
 "AUT":{"Admira Wacker":"Admira","Admira Wacker Mödling":"Admira","LASK Linz":"LASK","Rheindorf Altach":"Altach","SCR Altach":"Altach","SK Rapid":"Rapid Wien","SV Ried":"Ried","TSV Hartberg":"Hartberg","Wacker Tirol":"Wacker Innsbruck","Wolfsberg":"Wolfsberger AC","Wolfsberger":"Wolfsberger AC"},
 "CRO":{"Varteks":"Varaždin","Pula":"Istra 1961","Pula Staro Češko":"Istra 1961"},
 "SUI":{"Grasshopper":"Grasshoppers","Neuchâtel Xamax":"Xamax","Lausanne-Sport":"Lausanne","Servette":"Servette FC","Yverdon-Sport":"Yverdon"},
 "SWE":{"BK Häcken":"Häcken","Degerfors IF":"Degerfors","Djurgårdens IF":"Djurgården","Falkenbergs FF":"Falkenberg","GIF Sundsvall":"Sundsvall","Gefle IF":"Gefle","Halmstads BK":"Halmstad","Hammarby IF":"Hammarby","Helsingborgs IF":"Helsingborg","IF Brommapojkarna":"Brommapojkarna","IF Elfsborg":"Elfsborg","IFK Göteborg":"Göteborg","IFK Norrköping":"Norrköping","IFK Värnamo":"Värnamo","IK Sirius":"Sirius","Jönköpings Södra IF":"Jönköping","Kalmar FF":"Kalmar","Landskrona BoIS":"Landskrona","Malmö FF":"Malmö","Trelleborgs FF":"Trelleborg","Varbergs BoIS":"Varberg","Västerås SK":"Västerås","Åtvidabergs FF":"Åtvidaberg","Örebro SK":"Örebro","Örgryte IS":"Örgryte","Östers IF":"Öster","Östersunds FK":"Östersund","Dalkurd FF":"Dalkurd","Syrianska FC":"Syrianska","Ljungskile SK":"Ljungskile","Assyriska FF":"Assyriska"},
 "SRB":{"Red Star Belgrade":"Stella Rossa","Red Star":"Stella Rossa","Banat":"Banat Zrenjanin","Javor Ivanjica":"Javor","Javor-Matis":"Javor","Mačva Šabac":"Mačva","Metalac G.M.":"Metalac","Metalac Gornji Milanovac":"Metalac","Mladost":"Mladost Lučani","Mladost GAT":"Mladost Novi Sad","Napredak Kruševac":"Napredak","Radnik Surdulica":"Radnik","Radnički":"Radnički Niš","Železničar Pančevo":"Železničar","Sloboda Point Sevojno":"Sloboda Užice","Spartak Zlatibor Voda":"Spartak Subotica","Zlatibor":"Zlatibor Čajetina"}}
T={}
for k,v in S.items():
    if k[:3] not in PAESI or not v:continue
    r=[[ALIAS_P.get(k[:3],{}).get(x[0],ALIAS.get(x[0],x[0]))]+x[1:] for x in v];assert len({x[0] for x in r})==len(r),k
    T[f"{k[:3]}_{k[3]}_{k[5:]}"]=r
o=["// Classifiche dei campionati europei aggiunti dopo Italia e Inghilterra, generate da studi/europa/genera.py (fonte: Wikipedia, 21 dicembre 2026).",
"// Squadra,P,V,N,S,GF,GS. I punti si ricavano da vittorie e pareggi: penalizzazioni escluse.","const T={"]
for lg in sorted({k[:5] for k in T},key=lambda x:(PAESI.index(x[:3]),x)):
    for y in (2026,2025,2024,2023):
        if f"{lg}_{y}" in T:o.append(f"{lg}_{(y+1)%100}:`"+"\n".join(",".join(map(str,r)) for r in T[f"{lg}_{y}"])+"`,")
o+=["};","const out={};",'for(const k in T)out[k]={lg:k.slice(0,5),rows:T[k].split("\\n").map(l=>{const p=l.split(",");return[p[0],+p[1],+p[5],+p[6],3*p[2]+ +p[3]]})};',"module.exports=out;"]
open(Q+'../../src/eur_data.js','w',encoding='utf8').write("\n".join(o)+"\n")
f=Q+'../blasone/storia.json';H=json.load(open(f,encoding='utf8'));H={k:v for k,v in H.items() if k[:3] not in PAESI}
for k in sorted(T):
    if int(k[6:])<2026:H[k]=T[k]
json.dump(H,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
