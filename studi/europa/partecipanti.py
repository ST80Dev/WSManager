# Legge da Wikipedia in inglese i partecipanti veri 2026-27 delle tre coppe, col turno e il percorso in cui sono entrati. Scrive partecipanti_2026-27.json: {lista: [[nome Wikipedia, federazione, coefficiente UEFA di club 2026 o null per chi parte dalla fase campionato]]}
# Uso: python3 partecipanti.py [cartella con i testi già scaricati: cl, el, co, clq, elq, coq]
import re,json,os,sys,time,urllib.request,urllib.parse
Q=os.path.dirname(os.path.abspath(__file__))+'/'
def testo(k,t):
    if len(sys.argv)>1:return open(sys.argv[1]+'/'+k,encoding='utf8').read()
    time.sleep(3);u='https://en.wikipedia.org/w/index.php?action=raw&title='+urllib.parse.quote(t)
    return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'studio-coppe/1.0'})).read().decode('utf8')
TURNI={'League phase':'FC','Play-off round':'PO','Third qualifying round':'Q3','Second qualifying round':'Q2','First qualifying round':'Q1'}
# nomi delle liste in coppe.js (avvia)
LISTE={('cl','FC',''):'CL',('cl','PO','CH'):'CPO',('cl','Q2','CH'):'CQ2',('cl','Q1','CH'):'CQ1',('cl','Q1',''):'CQ1',('cl','Q3','MP'):'PQ3',('cl','Q2','MP'):'PQ2',
 ('el','FC',''):'EL',('el','PO',''):'EPO',('el','Q3','MP'):'EQ3',('el','Q2',''):'EQ2',('el','Q1',''):'EQ1',('el','Q2','MP'):'EQ2',('el','Q1','MP'):'EQ1',('co','PO','MP'):'KPO',('co','Q2','MP'):'KQ2',('co','Q1','MP'):'KQ1',('co','Q1',''):'KQ1'}
o={}
for k,t in(('cl','2026–27 UEFA Champions League'),('el','2026–27 UEFA Europa League'),('co','2026–27 UEFA Conference League')):
    x=testo(k,t);x=x[x.index('|+Qualified teams'):];x=x[:x.index('\n|}')];turno=p=''
    for r in x.split('\n'):
        if r.startswith('!'):
            m=re.search(r'\[\[#[^|]*\|([^\]]+)\]\]',r)
            if m:turno=TURNI[m.group(1).strip()];p=''
            m=re.search(r'\{\{Abbr\|(\w+)',r,re.I)
            if m:p={'LP':'MP'}.get(m.group(1),m.group(1))
        for c,n,resto in re.findall(r'\{\{fbaicon\|(\w+)\}\}\s*\[\[([^\]]+)\]\](.*?)(?=\{\{fbaicon|$)',r):
            if re.search(r'UEFA (Champions|Europa) League#',resto):continue # arriva da un'altra coppa
            o.setdefault(LISTE[(k,turno,p)],[]).append([n.split('|')[-1].strip(),c])
K={}
for k,t in(('clq','2026–27 UEFA Champions League qualifying'),('elq','2026–27 UEFA Europa League qualifying'),('coq','2026–27 UEFA Conference League qualifying')):
    for c,n,v in re.findall(r'\{\{fbaicon\|(\w+)\}\}\s*\[\[([^\]]+)\]\][^\n]*\n\|\s*align="?right"?\s*\|\s*([\d.]+)',testo(k,t)):K[(n.split('|')[0].strip(),c)]=K[(n.split('|')[-1].strip(),c)]=float(v)
for l in o:
    for x in o[l]:x.append(K.get(tuple(x)))
print('senza coefficiente:',[x for l in o if l not in('CL','EL') for x in o[l] if x[2] is None])
json.dump(o,open(Q+'partecipanti_2026-27.json','w',encoding='utf8'),ensure_ascii=False,indent=0)
print({k:len(v) for k,v in o.items()},sum(map(len,o.values())))
