# Rose di un campionato intero da Wikipedia, una richiesta per volta. Uso: python3 -I wiki_lega.py CARTELLA "2026–27" "S.S. Lazio" "Inter Milan" ...   Riprende da dove era rimasto
import json,re,sys,os,time,urllib.request,urllib.parse,urllib.error
os.chdir(sys.argv[1]);ANNO=sys.argv[2];CLUB=sys.argv[3:]
def una(k):
    r=urllib.request.Request("https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(k),headers={"User-Agent":"squad-feasibility-check/0.1 (generic script)"})
    for q in range(60):
        try:
            d=json.load(urllib.request.urlopen(r,timeout=60));time.sleep(4);return d
        except urllib.error.HTTPError as e:
            if e.code!=429:raise
            time.sleep(min(90,int(e.headers.get("Retry-After") or 5))+3)
    sys.exit("troppi 429")
def testi(titoli,file,**extra):
    D=json.load(open(file)) if os.path.exists(file) else {}
    manca=[t for t in dict.fromkeys(titoli) if t not in D]
    for i in range(0,len(manca),25):
        g=manca[i:i+25];k=dict(action="query",prop="revisions",rvprop="content",rvslots="main",titles="|".join(g),redirects=1,format="json",formatversion="2",**extra);c={}
        P={};A={}
        while True:
            d=una({**k,**c});q=d["query"]
            for x in q.get("normalized",[])+q.get("redirects",[]):A[x["from"]]=x["to"]
            for p in q["pages"]:
                if "revisions" in p:P[p["title"]]=p["revisions"][0]["slots"]["main"]["content"]
            if "continue" not in d:break
            c=d["continue"]
        for t in g:
            z=t
            for _ in range(4):z=A.get(z,z)
            D[t]=P.get(z,"")
        json.dump(D,open(file,"w"));print("scaricati",min(i+25,len(manca)),"di",len(manca),file,flush=True)
    return D
C=testi(CLUB,"club.json");T=testi([ANNO+" "+c+" season" for c in CLUB],"stagioni.json")
def rosa(t):
    m=re.search(r"\{\{\s*(?:fs|football squad) start",t,re.I)
    if not m:return []
    b=t[m.start():];f=re.search(r"\{\{\s*(?:fs|football squad) end",b,re.I);b=b[:f.start()] if f else b[:15000];o=[]
    for l in b.split("\n"):
        n=re.search(r"name\s*=\s*\[\[([^\]|]+)",l) or re.search(r"name\s*=\s*([^|}\[]+)",l)
        if n:
            z=re.search(r"nat\s*=\s*(\w+)",l);p=re.search(r"pos\s*=\s*(\w+)",l);o.append((n[1].strip(),z and z[1],p and p[1],"other" in l.lower() and "loan" in l.lower()))
    return o
R={c:rosa(C[c]) for c in CLUB}
G=testi([x[0] for c in CLUB for x in R[c]],"giocatori.json",rvsection="0")
q=lambda x:re.sub(r"\{\{[^}]*\}\}","",re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]",r"\1",re.sub(r"<ref.*?(/>|</ref>)|<!--.*?-->|<ref.*","",x))).strip()
with open("rose.txt","w") as f:
    for c in CLUB:
        s=T[ANNO+" "+c+" season"];print("##",c,"| giocatori",len(R[c]),"| pagina stagione",bool(s),file=f)
        for n,z,p,_ in R[c]:
            t=G.get(n,"");v=lambda k:(re.search(r"\|\s*"+k+r"\s*=[ \t]*(.*)",t) or [None,""])[1]
            d="-".join(re.findall(r"\d+",re.sub(r"[dm]f=\w+","",v("birth_date")))[:3]);k=n.split(" (")[0]
            a=[x for x in s.split("\n") if k in x and re.search(r"\|\s*\d+(\+\d+)?\s*\|",x)][:1]
            print(n,z,p,d,q(v("position"))[:80],"||",re.sub(r"\s+"," ",q(a[0].split("]]")[-1]))[:60] if a else "",sep="|",file=f)
print("fatto")
