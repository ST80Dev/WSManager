# Da storia_eu.json + classifiche.json: scrive src/eur_data.js (ultime 4 stagioni) e aggiunge la storia dal 2005 a studi/blasone/storia.json
import json,os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
S=json.load(open(Q+'storia_eu.json',encoding='utf8'));S.update(json.load(open(Q+'classifiche.json',encoding='utf8')))
PAESI=("ESP","GER","FRA")
ALIAS={"Betis":"Real Betis","Celta":"Celta Vigo","Celta de Vigo":"Celta Vigo","Deportivo A Coruña":"Deportivo La Coruña","RC Deportivo":"Deportivo La Coruña","Gimnàstic de Tarragona":"Gimnàstic","Racing":"Racing Santander","Recreativo Huelva":"Recreativo",
 "Bayern Munich":"Bayern München","Bayern Munich II":"Bayern München II","1860 Munich":"1860 München","1899 Hoffenheim":"TSG Hoffenheim","FSV Mainz 05":"Mainz 05","LR Ahlen":"Rot Weiss Ahlen","SC Paderborn 07":"SC Paderborn","SV Darmstadt 98":"Darmstadt 98","SV Wehen Wiesbaden":"Wehen Wiesbaden","SpVgg Greuther Fürth":"Greuther Fürth",
 "Clermont Foot":"Clermont","SC Bastia":"Bastia","Stade Reims":"Reims","FC Gueugnon":"Gueugnon","Évian":"Evian","Bourg-Péronnas":"Bourg-en-Bresse"}
T={}
for k,v in S.items():
    if k[:3] not in PAESI or not v:continue
    r=[[ALIAS.get(x[0],x[0])]+x[1:] for x in v];assert len({x[0] for x in r})==len(r),k
    T[f"{k[:3]}_{k[3]}_{k[5:]}"]=r
o=["// Classifiche di Spagna, Germania e Francia, generate da studi/europa/genera.py (fonte: Wikipedia, 21 dicembre 2026).",
"// Squadra,P,V,N,S,GF,GS. I punti si ricavano da vittorie e pareggi: penalizzazioni escluse.","const T={"]
for lg in ("ESP_1","ESP_2","GER_1","GER_2","GER_3","FRA_1","FRA_2"):
    for y in (2026,2025,2024,2023):o.append(f"{lg}_{(y+1)%100}:`"+"\n".join(",".join(map(str,r)) for r in T[f"{lg}_{y}"])+"`,")
o+=["};","const out={};",'for(const k in T)out[k]={lg:k.slice(0,5),rows:T[k].split("\\n").map(l=>{const p=l.split(",");return[p[0],+p[1],+p[5],+p[6],3*p[2]+ +p[3]]})};',"module.exports=out;"]
open(Q+'../../src/eur_data.js','w',encoding='utf8').write("\n".join(o)+"\n")
f=Q+'../blasone/storia.json';H=json.load(open(f,encoding='utf8'));H={k:v for k,v in H.items() if k[:3] not in PAESI}
for k in sorted(T):
    if int(k[6:])<2026:H[k]=T[k]
json.dump(H,open(f,'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
