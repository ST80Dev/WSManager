"""Scarica da Wikipedia in inglese le classifiche finali dal 2005-06 in poi e le aggiunge a storia_eu.json.
Uso: python3 scarica_storia.py cartella_cache POR NED     (cartella_cache: dove tenere i testi scaricati, fuori dal progetto)
Per un paese nuovo si aggiunge una riga a VOCI. Righe scritte: squadra, partite, V, N, P, GF, GS (punti sempre ricavati: niente penalizzazioni).
Scarta le classifiche che non quadrano (gol fatti = subiti, vittorie = sconfitte, stesse partite per tutte) ed elenca quelle da sistemare a mano.
Tollera un solo gol di differenza, qualcuno in più prima del 2022 dove contano solo i punti (refusi di Wikipedia, segnalati) e, nel 2019-20, stagioni interrotte. Le squadre ritirate a metà stagione si tolgono."""
import json,os,re,sys,time,urllib.parse,urllib.request,urllib.error
Q=os.path.dirname(os.path.abspath(__file__))+'/';DA,A=2005,2024
VOCI={ # serie -> nomi possibili della voce, senza la stagione davanti
 "POR1":["Primeira Liga"],"POR2":["Liga Portugal 2","LigaPro","Segunda Liga","Liga de Honra"],
 "NED1":["Eredivisie"],"NED2":["Eerste Divisie"],
 "TUR1":["Süper Lig"],"BEL1":["Belgian Pro League","Belgian First Division A","Belgian First Division"],"POL1":["Ekstraklasa"],
 "NOR1":["Eliteserien","Tippeligaen","Norwegian Premier League"],"KSA1":["Saudi Pro League","Saudi Professional League","Saudi Premier League"],
 "ARG1":["Argentine Primera División"],"USA1":["Major League Soccer season"],"DEN1":["Danish Superliga"],"GRE1":["Super League Greece","Alpha Ethniki"],"CZE1":["Czech First League"],
 "SCO1":["Scottish Premiership","Scottish Premier League"],"AUT1":["Austrian Football Bundesliga"],"CRO1":["Croatian Football League","Croatian First Football League","Prva HNL"],"SRB1":["Serbian SuperLiga"],
 "SUI1":["Swiss Super League"],"SWE1":["Allsvenskan"],
 "AND1":["Primera Divisió"],"GIB1":["Gibraltar Football League","Gibraltar National League","Gibraltar Premier Division"],"EST1":["Meistriliiga"],
 "LTU1":["A Lyga"],"LVA1":["Latvian Higher League"],
 "WAL1":["Cymru Premier","Welsh Premier League"],"MLT1":["Maltese Premier League"],"NIR1":["NIFL Premiership","IFA Premiership","Irish Premier League","Irish League"],"FRO1":["Faroe Islands Premier League","Effodeildin","Vodafonedeildin","Formuladeildin"],
 "MNE1":["Montenegrin First League"],"LUX1":["Luxembourg National Division"],"MDA1":["Moldovan Super Liga","Moldovan National Division","Divizia Națională"],"GEO1":["Erovnuli Liga","Umaglesi Liga"],
 "KOS1":["Football Superleague of Kosovo"],"MKD1":["Macedonian First Football League","Macedonian First League"],"IRL1":["League of Ireland Premier Division"],"ALB1":["Kategoria Superiore","Albanian Superliga"],
 "BIH1":["Premier League of Bosnia and Herzegovina"],"ISL1":["Besta deild karla","Úrvalsdeild karla (football)","Úrvalsdeild karla","Úrvalsdeild"],"FIN1":["Veikkausliiga"],"SVN1":["Slovenian PrvaLiga"],
 "SVK1":["Slovak First Football League","Slovak Superliga"],"BUL1":["First Professional Football League (Bulgaria)","A Group","A PFG"],"ROU1":["Liga I","Divizia A"],"HUN1":["Nemzeti Bajnokság I"],
 "CYP1":["Cypriot First Division"],"UKR1":["Ukrainian Premier League","Vyshcha Liha"],
 "JPN1":["J1 League","J.League Division 1"],"JPN2":["J2 League","J.League Division 2"],"AUS1":["A-League Men","A-League"],
 "AUS2":["National Premier Leagues NSW","NSW Premier League"],"AUS3":["National Premier Leagues Victoria","Victorian Premier League"],
 "SGP1":["Singapore Premier League","S.League","S. League"],
 "BOL1":["FBF División Profesional","Bolivian Primera División","Liga de Fútbol Profesional Boliviano"],"CHI1":["Liga de Primera","Chilean Primera División","Campeonato Nacional Primera División"],
 "URU1":["Liga AUF Uruguaya","Uruguayan Primera División","Uruguayan Primera División season","Campeonato Uruguayo Primera División"],"PAR1":["Copa de Primera","Paraguayan Primera División","Paraguayan Primera División season"],
 "NOR2":["Norwegian First Division"]}
SOLARE=("NOR","USA","SWE","EST","LTU","LVA","FRO","GEO","IRL","ISL","FIN","JPN","AUS2","AUS3","BOL","CHI","URU","PAR") # campionati sull'anno solare: la voce si chiama "2026 Eliteserien"
def api(p):
    u="https://en.wikipedia.org/w/api.php?"+urllib.parse.urlencode(p)
    for i in range(40):
        try:return json.load(urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"league-table-study/1.0 (non-commercial)"}),timeout=30))
        except urllib.error.HTTPError as e:
            if e.code!=429:raise
            time.sleep(max(15,int(e.headers.get("Retry-After") or 0)))
    raise SystemExit("limite di richieste")
def stagione(y,lg=""):
    if lg[:3]=="SGP" and y<2024:return str(y)
    if lg[:3] in SOLARE or lg in SOLARE or lg[:3]=="ARG" and y in(2014,2015,*range(2020,2030)):return str(y)
    return f"{y}–{'2000' if y==1999 else '%02d'%((y+1)%100)}"
def testi(titoli):
    o={}
    for i in range(0,len(titoli),20):
        r=api({"action":"query","prop":"revisions","rvprop":"content","rvslots":"main","redirects":1,"format":"json","formatversion":2,"titles":"|".join(titoli[i:i+20])})["query"];m={}
        for k in("normalized","redirects"):
            for x in r.get(k,[]):m[x["from"]]=x["to"]
        P={p["title"]:p for p in r["pages"]}
        for t in titoli[i:i+20]:
            z=t
            while z in m:z=m[z]
            if P.get(z,{}).get("revisions"):o[t]=P[z]["revisions"][0]["slots"]["main"]["content"]
    return o
def pulisci(x):
    x=re.sub(r"<ref[^>]*/>|<ref.*?</ref>|<!--.*?-->","",x,flags=re.S);x=re.sub(r"\[\[(?:[^|\]]*\|)?([^\]]*)\]\]",r"\1",x)
    x=re.sub(r"\{\{(?:nowrap|small|nobold|sort\|[^|}]*)\|([^{}]*)\}\}",r"\1",x);x=re.sub(r"\{\{[^{}]*\}\}|<[^>]+>|'''?|&nbsp;"," ",x);return re.sub(r"\s+"," ",x).strip(" *†‡")
def moduli(t):
    """tutte le chiamate a Module:Sports table, con parentesi bilanciate"""
    for m in re.finditer(r"\{\{\s*#invoke:\s*[Ss]ports[ _]table\s*\|\s*main",t):
        i=m.start();n=0;j=i
        while j<len(t):
            if t[j:j+2]=="{{":n+=1;j+=2
            elif t[j:j+2]=="}}":
                n-=1;j+=2
                if not n:break
            else:j+=1
        yield t[i:j]
def modulo(b):
    b=re.sub(r"<!--.*?-->","",b,flags=re.S);v={}
    for m in re.finditer(r"\|\s*(win|draw|loss|gf|ga)_([^=|\s]+)\s*=\s*(\d+)",b):v.setdefault(m[2],{})[m[1]]=int(m[3])
    nomi={m[1]:pulisci(m[2]) for m in re.finditer(r"\|\s*name_([^=|\s]+)\s*=\s*((?:\[\[.*?\]\]|\{\{.*?\}\}|<ref.*?</ref>|[^|\[{\n])*)",b,flags=re.S)};r=[]
    if not v: # classifica calcolata dal modulo: si rifà dai risultati match_A_B
        for m in re.finditer(r"\|\s*match\d?_(\w+?)_(\w+?)\s*=([^|\n]*(?:\[\[[^\]\n]*\]\][^|\n]*)?)",b):
            z=re.search(r"(\d+)\s*[–-]\s*(\d+)",re.sub(r"\[\[[^|\]]*\|","",m[3]))
            if z and m[1]!=m[2]:
                for t,f,s in((m[1],int(z[1]),int(z[2])),(m[2],int(z[2]),int(z[1]))):
                    x=v.setdefault(t,dict(win=0,draw=0,loss=0,gf=0,ga=0));x["win" if f>s else "draw" if f==s else "loss"]+=1;x["gf"]+=f;x["ga"]+=s
    for k,x in v.items():
        if len(x)==5:p=x["win"]+x["draw"]+x["loss"];r.append([nomi.get(k,k),p,x["win"],x["draw"],x["loss"],x["gf"],x["ga"]])
    return r
def modello(t):
    """vecchio modello {{Fb cl team |t=.. |w=.. |d=.. |l=.. |gf=.. |ga=..}}"""
    r=[]
    for m in re.finditer(r"\{\{\s*[Ff]b cl(?:\d)? team\s*\|([^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*)\}\}",t):
        x=dict((a.strip(),b.strip()) for a,b in re.findall(r"([\w ]+?)\s*=\s*([^|]*)",m[1]))
        try:r.append([x["t"]]+[int(x["w"])+int(x["d"])+int(x["l"])]+[int(x[k]) for k in("w","d","l","gf","ga")])
        except (KeyError,ValueError):pass
    return r
def tabelle(t):
    """tabelle scritte a mano: una riga con un nome e almeno sette numeri P V N P GF GS"""
    for b in re.findall(r"\{\|.*?\n\|\}",t,flags=re.S):
        r=[]
        for riga in re.split(r"\n\|-[^\n]*",b):
            c=[pulisci(re.sub(r"^\s*(?:[a-z-]+\s*=\s*(?:\"[^\"]*\"|[^\s|]+)\s*)+\|(?!\|)","",x)) for x in re.split(r"\n[|!]|\|\||!!",riga)]
            c=[x for x in c if x];nm=[x for x in c if not re.fullmatch(r"[+−–\-]?\d+[.:]?|\d+[-–:]\d+",x)]
            if not nm:continue
            i=c.index(nm[0]);z=re.findall(r"[+−–\-]?\d+"," ".join(re.sub(r"(\d)[-–:](\d)",r"\1 \2",x) for x in c[i+1:] if re.fullmatch(r"[+−–\-]?\d+[.:]?|\d+[-–:]\d+",x)));z=[int(q.replace("−","-").replace("–","-")) for q in z]
            for s in range(0,2): # con o senza la colonna dei punti prima delle vittorie
                if len(z)>=6+s and z[0]==z[1+s]+z[2+s]+z[3+s]:r.append([nm[0],z[0]]+z[1+s:6+s]);break
        if len(r)>=10:yield r
def quadra(r,y,minimo=10):
    if len(r)<minimo:return None
    mx=max(x[1] for x in r);r=[x for x in r if x[1]>=.7*mx];s=lambda i:sum(x[i] for x in r) # fuori le squadre ritirate
    pari=max(x[1] for x in r)-min(x[1] for x in r)<=1 or y==2019 and min(x[1] for x in r)>=mx-3
    if len(r)>=minimo and abs(s(5)-s(6))<=(1 if y>=2022 else 9) and s(2)==s(4) and len({x[0] for x in r})==len(r) and pari and mx>=(20 if minimo>8 else 14):
        if s(5)!=s(6):print("  attenzione: gol fatti e subiti diversi di",abs(s(5)-s(6)),y)
        return r
def modelli_tab(X):
    """le classifiche spostate in un modello a parte: {{2012–13 Primeira Liga table}}"""
    m={k:re.findall(r"\{\{\s*((?:Template:)?\d{4}(?:[–-]\d\d)? [^{}|]*table)\s*(?:\|[^{}]*)?\}\}",t) for k,t in X.items()}
    n=sorted({"Template:"+re.sub("^Template:","",x) for l in m.values() for x in l});P=testi(n) if n else {}
    for k,l in m.items():
        for x in l:X[k]+="\n"+P.get("Template:"+re.sub("^Template:","",x),"")
    return X
if __name__=="__main__":
    CACHE=sys.argv[1].rstrip("/")+"/";PAESI=sys.argv[2:]
    os.makedirs(CACHE,exist_ok=True);f=Q+"storia_eu.json";S=json.load(open(f,encoding="utf8"));male=[]
    for lg in [k for k in VOCI if k[:3] in PAESI or k in PAESI]:
        T=[f"{stagione(y,lg)} {v}" for y in range(DA,A+1) for v in VOCI[lg]];c=CACHE+lg+".json"
        if not os.path.exists(c):json.dump(modelli_tab(testi(T)),open(c,"w"))
        X=json.load(open(c))
        for y in range(DA,A+1):
            t=next((X[k] for k in(f"{stagione(y,lg)} {v}" for v in VOCI[lg]) if k in X),None);r=None
            if t:
                cand=[modulo(b) for b in moduli(t)]+[modello(t)]+list(tabelle(t));cand.sort(key=lambda x:(-len(x),-max([q[1] for q in x],default=0)));r=next(filter(None,(quadra(x,y,8 if lg[:3] in("AND","GIB","LTU","LVA","FRO","MDA","MNE","GEO","KOS","MKD","IRL","ALB","BIH","ISL","FIN","SVN","AUS","SGP") else 10) for x in cand)),None) # prima la tabella con più squadre: i gironi vengono dopo
            if r:r.sort(key=lambda x:-(3*x[2]+x[3])*1000-(x[5]-x[6]));S[f"{lg}_{y}"]=r;print(lg,y,len(r),r[0][0],3*r[0][2]+r[0][3])
            else:male.append((lg,y,"voce assente" if not t else "classifica non letta: "+str([(len(x),sum(q[5]-q[6] for q in x)) for x in cand if x][:4])))
    json.dump(S,open(f,"w",encoding="utf8"),ensure_ascii=False,separators=(",",":"));print("DA SISTEMARE",*male,sep="\n ")
