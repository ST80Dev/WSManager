"""Pagina per ascoltare i suoni uno per uno, ai volumi della partita, e segnare Tieni/Scarta.
   Uso, dalla radice: python3 studi/suoni/pagina_ascolto.py <cartella>  -> index.html e suoni/ da pubblicare insieme"""
import sys,os,shutil,json,re
O=sys.argv[1];J=open("src/suoni.js").read();os.makedirs(O+"/suoni",exist_ok=True)
AT=dict((k,float(v)) for k,v in re.findall(r'(\w+):([\d.]+)',re.search(r'var ATTACCO=\{(.*?)\}',J)[1]))
FILE=dict((k,re.findall(r'"(\w+)"',v)) for k,v in re.findall(r'(\w+):\[(.*?)\]',re.search(r'var FILE=\{(.*?)\};',J)[1]))
PARI=dict((k,float(v)) for k,v in re.findall(r'(\w+):([\d.]+)',re.search(r'var PARI=\{(.*?)\}',J)[1]))
# gruppo, titolo, quando si sente, volume in partita
G=[("golo","Gol degli ospiti","Lo stadio tace, esulta solo il settore ospiti",.48),("gol","Gol di casa","Il boato dello stadio",1.35),("occasione","Occasione mancata","L'«ohh» del pubblico, sull'esito",1.5),
("protesta","Proteste","Fallo o giallo contro la squadra di casa; anche nelle espulsioni di casa",.85),("spinta","Incitamento","Angolo, fallo a favore, giallo o rosso agli ospiti",.6),("applauso","Applauso","Intervallo, pareggio, cambio di casa, infortunio",1.1),
("rosso","Espulsione di casa","Fischi del pubblico (in partita si alternano con le proteste)",1.1),("inizio","Calcio d'inizio","Dopo il fischio",1.1),("vinta","Vittoria finale","Dopo i tre fischi",1.2),("persa","Sconfitta finale","Dopo i tre fischi",1.2),
("attesa","Attesa","Cresce prima dell'esito di un'azione",.8),("coro","Cori","Ogni 18-42 secondi",.6),("letto","Sottofondo","Sempre presente, basso",.95),("lungo","Fischietto lungo","Inizio, intervallo, fine, rigore",.72),("corto","Fischietto corto","Falli e cartellini",.68)]
NUOVI="T1 T2 T3 G5 G6 M6 M7 M8 P1 P2 N1 N2 N3 F4 F5 F6 I3 S5 S6 S7 C7 C8 C9 C10 C11 C12".split()
LU=dict(S1="Schalke",S2="stadio non indicato",S3="St. Pauli",S4="Amburgo, Millerntor",S5="Elche-Granada",S6="Norvegia",S7="Valencia-Betis",C1="Salonicco, Aris",C2="Wimbledon",C3="Charleroi",C4="Brentford",C5="Brighton",C6="Belo Horizonte, Mineirão",C7="West Ham",C8="Southampton",C9="Inglesi a Euro 2024",C10="Leeuwarden, Cambuur",C11="stadio non indicato",C12="Ipswich")
visti=set();D=[]
for k,t,q,v in G:
    f=[n for n in FILE[k] if n not in visti];visti|=set(f)
    D.append(dict(k=k,t=t,q=q,f=[dict(n=n,l=LU.get(n,""),a=AT.get(n,0),v=round(v*PARI.get(n,1),2),nu=n in NUOVI) for n in f]))
    for n in f: shutil.copy(f"suoni/{n}.mp3",O+"/suoni/")
A=re.search(r'var AUTORI=(\[\[.*?\]\]);',J)[1]
h=open("studi/suoni/ascolto/modello.html").read().replace("/*DATI*/","const D="+json.dumps(D,ensure_ascii=False)+",A="+A+";")
open(O+"/index.html","w").write(h);print(len(visti),"file")
