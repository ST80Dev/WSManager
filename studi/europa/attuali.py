"""Aggiorna in classifiche.json le classifiche di quest'anno e dell'anno scorso leggendole da Wikipedia.
Uso: python3 attuali.py cartella_cache POR NED   (richiede scarica_storia.py; riscarica sempre)"""
import json,os,sys
from scarica_storia import VOCI,testi,stagione,modelli_tab,moduli,modulo
C=sys.argv[1].rstrip("/")+"/";os.makedirs(C,exist_ok=True)
f=os.path.dirname(os.path.abspath(__file__))+"/classifiche.json";S=json.load(open(f,encoding="utf8"))
for lg in [k for k in VOCI if k[:3] in sys.argv[2:]]:
    X=modelli_tab(testi([f"{stagione(y,lg)} {v}" for y in(2025,2026) for v in VOCI[lg]]));json.dump(X,open(C+lg+"_ora.json","w"))
    for y in(2025,2026):
        t=next(X[k] for k in(f"{stagione(y,lg)} {v}" for v in VOCI[lg]) if k in X);r=max(map(modulo,moduli(t)),key=len) # la prima con più squadre: niente gironi
        s=lambda i:sum(x[i] for x in r);assert s(2)==s(4) and s(5)==s(6),(lg,y,s(2),s(4),s(5),s(6))
        r.sort(key=lambda x:(-(3*x[2]+x[3]),x[6]-x[5]));n=S.get(f"{lg}_{y}");S[f"{lg}_{y}"]=r;print(lg,y,len(r),"partite",s(1)//2,"cambiata" if n!=r else "uguale")
json.dump(S,open(f,"w",encoding="utf8"),ensure_ascii=False)
