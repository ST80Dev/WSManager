"""Stato attuale dei club che nel gioco possono entrare da fuori: scioglimento, serie, ultima stagione, dalla voce Wikipedia (studi/stemmi/voci.json).
Serve a riempire SCOMPARSE in src/world.js. Uso: python3 club_fuori.py POR NED"""
import json,os,re,sys,time,urllib.request,urllib.parse,urllib.error
D=os.path.dirname(os.path.abspath(__file__));F=json.load(open(D+"/../../src/blasone.json"))["fuori"];E=json.load(open(D+"/../stemmi/voci.json"))
V={n:E.get(n,n) for c in sys.argv[1:] for n in F[c]};r={"pages":[]}
for k in range(0,len(V),20):
    u="https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode({"action":"query","prop":"revisions","rvprop":"content","rvslots":"main","redirects":1,"format":"json","formatversion":2,"titles":"|".join(list(V.values())[k:k+20])})
    for i in range(20):
        try:q=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"club-status/1.0 (non-commercial)"}),timeout=30))["query"];break
        except urllib.error.HTTPError as e:time.sleep(max(20,int(e.headers.get("Retry-After") or 0)))
    for x in("pages","normalized","redirects"):r[x]=r.get(x,[])+q.get(x,[])
m={x["from"]:x["to"] for k in("normalized","redirects") for x in r.get(k,[])};P={p["title"]:p for p in r["pages"]}
for n,z in V.items():
    while z in m:z=m[z]
    p=P.get(z,{})
    if not p.get("revisions"):print(n,"|",z,"| voce assente");continue
    c=re.sub(r"<ref[^>]*/>|<ref.*?</ref>","",p["revisions"][0]["slots"]["main"]["content"],flags=re.S)
    L=lambda x:re.sub(r"\[\[(?:[^|\]]*\|)?|\]\]|'''|\{\{[^}]*\}\}","",x).strip();g=lambda k:(re.search(r"\|\s*"+k+r"\s*=([^\n]*)",c) or [0,""])[1].strip()[:60]
    s=re.search(r"\n'''.*",c);print(n,"|",z,"| fine:",g("dissolved"),"|",L(g("league")),"|",L(g("season")),"|",L(s[0])[:220] if s else "")
