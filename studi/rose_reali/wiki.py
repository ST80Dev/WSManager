# Uso: python3 -I wiki.py CARTELLA "Arsenal F.C." "Real Madrid CF"  (al massimo 2 club per volta; in caso di 429 aspetta da solo)
import json,re,urllib.request,urllib.parse,urllib.error,time,os,sys
os.chdir(sys.argv[1]);CLUB=sys.argv[2:]
def api(titoli):
    k=dict(action="query",prop="revisions",rvprop="content|timestamp",rvslots="main",titles="|".join(titoli),redirects=1,format="json",formatversion="2")
    r=urllib.request.Request("https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(k),headers={"User-Agent":"squad-feasibility-check/0.1 (generic script)"})
    for q in range(30):
        try:return json.load(urllib.request.urlopen(r,timeout=30))["query"]
        except urllib.error.HTTPError as e:
            if e.code!=429:raise
            time.sleep(min(45,int(e.headers.get("Retry-After") or 3))+1)
if not os.path.exists("wiki_club.json"):json.dump(api(CLUB+["2026–27 "+c+" season" for c in CLUB]),open("wiki_club.json","w"))
P={p["title"]:p["revisions"][0]["slots"]["main"]["content"] for p in json.load(open("wiki_club.json"))["pages"] if "revisions" in p}
N=[]
for c in CLUB:
    t=P[c];i=re.search(r"\{\{\s*(?:fs|football squad) start",t,re.I).start();b=t[i:];b=b[:re.search(r"\{\{\s*(?:fs|football squad) end",b,re.I).start()]
    N+=[m.strip() for m in re.findall(r"name\s*=\s*\[\[([^\]|]+)",b)]
if not os.path.exists("wiki_gio.json"):json.dump(api(N[:50]),open("wiki_gio.json","w"))
G={}
D=json.load(open("wiki_gio.json"));m={r["to"]:r["from"] for r in D.get("redirects",[])}
for p in D["pages"]:
    if "revisions" not in p:continue
    t=p["revisions"][0]["slots"]["main"]["content"];f=lambda k:(re.search(r"\|\s*"+k+r"\s*=[ \t]*(.*)",t) or [None,""])[1]
    q=lambda x:re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]",r"\1",re.sub(r"<ref.*?(/>|</ref>)|<!--.*?-->|<ref.*","",x)).strip()
    d=re.findall(r"\d+",re.sub(r"df=\w+","",f("birth_date")))[:3];G[m.get(p["title"],p["title"])]=("-".join(d),q(f("position"))[:80])
for c,s in [(c,"2026–27 "+c+" season") for c in CLUB]:
    t=P[c];i=re.search(r"\{\{\s*(?:fs|football squad) start",t,re.I).start();b=t[i:];b=b[:re.search(r"\{\{\s*(?:fs|football squad) end",b,re.I).start()]
    print("##",c,s in P)
    for l in b.split("\n"):
        n=re.search(r"name\s*=\s*\[\[([^\]|]+)",l)
        if not n:continue
        n=n[1].strip();z=re.search(r"nat\s*=\s*(\w+)",l);o=re.search(r"pos\s*=\s*(\w+)",l)
        k=n.split(" (")[0];ap=[x for x in P.get(s,"").split("\n") if k in x and re.search(r"\|\s*\d+(\+\d+)?\s*\|",x)][:1]
        print(n,z and z[1],o and o[1],G.get(n),"||",re.sub(r"\s+"," ",ap[0].split("]]")[-1])[:75] if ap else "")
print("fatto")
