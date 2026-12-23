"""Fattore campo e gol a partita dai tabelloni dei risultati di Wikipedia, per le serie che football-data.co.uk non copre (e come controllo delle altre).
Uso: python3 campo_wiki.py cartella_cache POR NED [dal=2021]   (stessa cache di studi/europa/scarica_storia.py: i testi già scaricati non si riscaricano)"""
import json,os,re,sys
D=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,D+"/../europa")
from scarica_storia import VOCI,testi,stagione,modelli_tab
C=sys.argv[1].rstrip("/")+"/";P=[x for x in sys.argv[2:] if x.isalpha()];da=next((int(x) for x in sys.argv[2:] if x.isdigit()),2021)
for lg in [k for k in VOCI if k[:3] in P]:
    X=json.load(open(C+lg+".json"));f=C+lg+"_ora.json"
    if not os.path.exists(f):json.dump(modelli_tab(testi([f"{stagione(y,lg)} {v}" for y in(2025,2026) for v in VOCI[lg]])),open(f,"w"))
    X.update(json.load(open(f)));T=[0]*6
    for y in range(da,2027):
        t=next((X[k] for k in(f"{stagione(y,lg)} {v}" for v in VOCI[lg]) if k in X),"")
        t=re.sub(r"<!--.*?-->","",t,flags=re.S);R={}
        for m in re.finditer(r"\|\s*match_(\w+?)_(\w+?)\s*=([^|\n]*(?:\[\[[^\]\n]*\]\][^|\n]*)?)",t):
            z=re.search(r"(\d+)\s*[–-]\s*(\d+)",re.sub(r"\[\[[^|\]]*\|","",m[3]))
            if z and m[1]!=m[2]:R[(m[1],m[2])]=(int(z[1]),int(z[2]))
        h=sum(x[0] for x in R.values());a=sum(x[1] for x in R.values());n=len(R)
        for i,v in enumerate((n,h,a,*(sum(1 for x in R.values() if (x[0]>x[1])-(x[0]<x[1])==s) for s in(1,0,-1)))):T[i]+=v
        print(lg,y,n,"gol %.2f rapporto %.2f"%((h+a)/n,h/a) if n else "niente tabellone")
    n=T[0];print("==",lg,n,"partite, gol %.2f, casa/fuori %.2f"%((T[1]+T[2])/n,T[1]/T[2]),"1X2","-".join(str(round(100*x/n)) for x in T[3:]))
