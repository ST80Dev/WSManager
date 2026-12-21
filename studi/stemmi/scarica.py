"""Scarica le immagini di elenco.json e le riduce a 128 px in ../../stemmi/*.webp. Salta quelle già presenti."""
import json,os,re,io,time,unicodedata,urllib.request,urllib.error,concurrent.futures as cf
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__));O=D+"/../../stemmi";os.makedirs(O,exist_ok=True);E=json.load(open(D+"/elenco.json"))
def sl(n):
    if n=="Víkingur":return "vikingur-gota" # isole Fær Øer; Vikingur è l'islandese
    return re.sub("[^a-z0-9]+","-",unicodedata.normalize("NFD",n.replace("ß","ss")).encode("ascii","ignore").decode().lower()).strip("-")
def uno(n):
    f=O+"/"+sl(n)+".webp";u=E[n]["url"]
    if not u or os.path.exists(f):return
    for i in range(4):
        try:
            b=urllib.request.urlopen(urllib.request.Request(u,headers={"User-Agent":"club-crest-lookup/1.0 (non-commercial)"}),timeout=20).read();break
        except urllib.error.HTTPError as e:
            if e.code!=429:return n+" "+str(e.code)
            time.sleep(min(30,int(e.headers.get("Retry-After") or 3)))
        except Exception as e:x=str(e);time.sleep(2)
    else:return n+" non scaricata"
    im=Image.open(io.BytesIO(b)).convert("RGBA");bb=im.getchannel("A").getbbox();im=im.crop(bb) if bb else im;im.thumbnail((128,128),Image.LANCZOS)
    im.save(f+".tmp","WEBP",quality=86,method=6);os.replace(f+".tmp",f)
with cf.ThreadPoolExecutor(5) as p:print("errori:",[x for x in p.map(uno,E) if x])
L=os.listdir(O);print(len(L),"file",sum(os.path.getsize(O+"/"+x) for x in L)//1024,"KB; nomi doppi:",len(E)-len({sl(n) for n in E}))
