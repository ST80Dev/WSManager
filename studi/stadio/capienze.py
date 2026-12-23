"""Nome e capienza dello stadio di ogni squadra, dal riquadro della sua voce di Wikipedia in inglese (studi/stemmi/elenco.json) -> grezzi.json.
Dove la voce della squadra non dà la capienza si legge quella dello stadio. Poche richieste da 50 voci; riprende da dove era arrivato.
Uso: python3 capienze.py squadre.json [altro_elenco.json]   (squadre.json = {nome: lega}: solo chi gioca un campionato, non i club di riserva)"""
import json,os,re,sys,time,urllib.parse,urllib.request,urllib.error
D=os.path.dirname(os.path.abspath(__file__));f=D+"/grezzi.json";G=json.load(open(f)) if os.path.exists(f) else {}
E=json.load(open(D+"/../stemmi/elenco.json"))
if len(sys.argv)>2:E={**json.load(open(sys.argv[2])),**E}
Q=json.load(open(sys.argv[1]))
def salva():json.dump(G,open(f,"w"),ensure_ascii=False,indent=0)
def api(p):
    u="https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode({**p,"format":"json","formatversion":2,"maxlag":5})
    for i in range(25):
        try:
            r=json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"football-stadium-lookup/1.0 (non-commercial)","Accept-Encoding":"identity"}),timeout=40))
            if "error" not in r:return r["query"]
            time.sleep(6)
        except urllib.error.HTTPError as e:
            if e.code not in(429,503):raise
            a=min(60,int(e.headers.get("Retry-After") or 10));print("attesa",a,flush=True);time.sleep(a)
    raise SystemExit("limite di richieste: rilanciare più tardi")
def leggi(titoli,fai):
    titoli=sorted(set(titoli))
    for i in range(0,len(titoli),50):
        o={};g=titoli[i:i+50];r=api({"action":"query","titles":"|".join(g),"redirects":1,"prop":"revisions","rvprop":"content","rvslots":"main","rvsection":0});m={}
        for k in("normalized","redirects"):
            for x in r.get(k,[]):m[x["from"]]=x["to"]
        P={p["title"]:p for p in r["pages"]}
        for t in g:
            z=t;n=0
            while z in m and n<5:z=m[z];n+=1
            try:o[t]=P[z]["revisions"][0]["slots"]["main"]["content"]
            except KeyError:o[t]=""
        fai(o);salva();print(i+len(g),"di",len(titoli),flush=True);time.sleep(3)
def pulisci(x):
    x=re.sub(r"<!--.*?-->","",x,flags=re.S);x=re.sub(r"<ref[^>/]*/>","",x);return re.sub(r"<ref.*?</ref>","",x,flags=re.S)
def campo(t,nomi):
    for n in nomi:
        m=re.search(r"^\s*\|\s*"+n+r"\s*=[ \t]*(.*?)(?=^\s*\||^\s*\}\})",t,re.M|re.S|re.I)
        if m and m.group(1).strip():return m.group(1).strip()
    return ""
def numero(x):
    x=re.sub(r"\{\{(?:nowrap|formatnum|small|val)[:|]([^{}|]*)[^{}]*\}\}",r"\1",x,flags=re.I);n=[int(re.sub(r"[,. ]","",a)) for a in re.findall(r"\d{1,3}(?:[,. ]\d{3})+|\d{3,6}",x)]
    n=[a for a in n if 100<=a<=130000];return n[0] if n else None
def testo(x):
    l=re.search(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]",x);voce=l.group(1).split("#")[0].strip() if l else ""
    n=(l.group(2) or l.group(1)) if l else re.split(r"<br|\n|\{\{",x)[0]
    return re.sub(r"'''?|<[^>]+>","",n).strip(),voce
if __name__=="__main__":
    print("senza voce:",[n for n in Q if not E.get(n,{}).get("voce")]);da={n:E[n]["voce"] for n in Q if n not in G and E.get(n,{}).get("voce")}
    def squadre(T):
        for n,v in da.items():
            if v in T:t=pulisci(T[v]);s,w=testo(campo(t,["ground","stadium"]));G[n]={"voce":v,"stadio":s,"pagina":w,"cap":numero(campo(t,["capacity"]))}
    leggi(da.values(),squadre)
    def stadi(T):
        for x in G.values():
            if x["pagina"] in T and not x["cap"]:x["cap"]=numero(campo(pulisci(T[x["pagina"]]),["seating_capacity","capacity"]));x["visto"]=1
    leggi([x["pagina"] for x in G.values() if not x["cap"] and x["pagina"] and not x.get("visto")],stadi)
    print(len(G),"squadre, senza capienza:",[n for n,x in G.items() if not x["cap"]])
