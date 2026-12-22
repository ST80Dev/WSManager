"""Trova l'immagine principale (di solito lo stemma) della voce Wikipedia di ogni squadra -> elenco.json.
Poche richieste da 50 voci, con attesa quando il sito la chiede. Riprende da dove era arrivato."""
import json,subprocess,time,urllib.parse,urllib.request,urllib.error,os
D=os.path.dirname(os.path.abspath(__file__));voci=json.load(open(D+"/voci.json"));voci.pop("_nota")
nomi=json.loads(subprocess.check_output(["node","-e","const L=require('"+D+"/../../src/leagues.js')();console.log(JSON.stringify(Object.keys(L).flatMap(k=>L[k].teams.map(t=>[t.n,k])).concat(Object.entries(require('"+D+"/../../src/blasone.json').fuori).flatMap(([k,v])=>Object.keys(v).map(n=>[n,k])))))"]))
nomi+=[[n,"EUR"] for n in voci if n not in {x for x,_ in nomi}] # club che giocano solo le coppe
T={n:voci.get(n) or n+" F.C." for n,k in nomi};manca=[n for n,k in nomi if n not in voci and not k.startswith("ENG")]
if manca:print("senza voce:",manca)
f=D+"/elenco.json";E=json.load(open(f)) if os.path.exists(f) else {}
def api(p):
    u="https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(p)
    for i in range(12):
        try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"club-crest-lookup/1.0 (non-commercial)"}),timeout=20))
        except urllib.error.HTTPError as e:
            if e.code!=429:raise
            time.sleep(min(30,int(e.headers.get("Retry-After") or 5)))
    raise SystemExit("limite di richieste: rilanciare più tardi")
da=[n for n in T if n not in E or not E[n]["url"] and T[n]!=E[n].get("chiesta")]
for i in range(0,len(da),50):
    g=da[i:i+50];r=api({"action":"query","titles":"|".join(T[n] for n in g),"redirects":1,"prop":"pageimages","piprop":"original|name|thumbnail","pithumbsize":250,"pilimit":50,"pilicense":"any","format":"json","formatversion":2})["query"]
    m={}
    for k in("normalized","redirects"):
        for x in r.get(k,[]):m[x["from"]]=x["to"]
    P={p["title"]:p for p in r["pages"]}
    for n in g:
        t=T[n]
        while t in m:t=m[t]
        p=P.get(t,{});E[n]={"chiesta":T[n],"voce":t,"file":p.get("pageimage"),"url":p.get("thumbnail",{}).get("source"),"orig":p.get("original",{}).get("source")}
    json.dump(E,open(f,"w"),ensure_ascii=False,indent=0);time.sleep(2)
# file piccoli: la miniatura da 250 px non esiste, se ne chiede una più piccola
for larg in (120,60):
    g=[n for n in E if (E[n]["url"] or "").startswith("https://upload.")][:50]
    if g:
        for p in api({"action":"query","titles":"|".join(sorted({E[n]["voce"] for n in g})),"prop":"pageimages","piprop":"thumbnail","pithumbsize":larg,"pilimit":50,"pilicense":"any","format":"json","formatversion":2})["query"]["pages"]:
            for n in g:
                if E[n]["voce"]==p["title"]:E[n]["url"]=p.get("thumbnail",{}).get("source") or E[n]["url"]
        json.dump(E,open(f,"w"),ensure_ascii=False,indent=0)
print(len(E),"squadre; senza immagine:",[(n,E[n]["voce"]) for n in E if not E[n]["url"]])
for n in da:print(n,"|",E[n]["voce"],"|",E[n]["file"])
