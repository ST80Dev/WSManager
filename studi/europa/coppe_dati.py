# Scrive src/coppe_dati.js: federazioni con posti (lista d'accesso 2026-27), coefficienti, club delle nazioni non simulate, fasce vere 2026-27, modelli di calendario
import json,os
Q=os.path.dirname(os.path.abspath(__file__))+'/'
P=json.load(open(Q+'clubelo_2026-12-21.json',encoding='utf8'));U=json.load(open(Q+'federazioni_uefa.json'));F=json.load(open(Q+'fasce_2026-27.json',encoding='utf8'))
# rango d'accesso (lista 2026-27, con Portogallo e Olanda già scambiati: è l'ordine vero dal 2027-28, prima stagione con qualificate del gioco): codice, nome italiano, nome ClubElo
N=dict(zip(range(1,56),[("ENG","Inghilterra","England"),("ITA","Italia","Italy"),("ESP","Spagna","Spain"),("GER","Germania","Germany"),("FRA","Francia","France"),("POR","Portogallo","Portugal"),("NED","Olanda","Netherlands"),("BEL","Belgio","Belgium"),("CZE","Rep. Ceca","Czech Republic"),("TUR","Turchia","Turkey"),("NOR","Norvegia","Norway"),("GRE","Grecia","Greece"),("AUT","Austria","Austria"),("SCO","Scozia","Scotland"),("POL","Polonia","Poland"),("DEN","Danimarca","Denmark"),("SUI","Svizzera","Switzerland"),("ISR","Israele","Israel"),("CYP","Cipro","Cyprus"),("SWE","Svezia","Sweden"),("CRO","Croazia","Croatia"),("SRB","Serbia","Serbia"),("UKR","Ucraina","Ukraine"),("HUN","Ungheria","Hungary"),("ROU","Romania","Romania"),("RUS","Russia","Russia"),("SVK","Slovacchia","Slovakia"),("SVN","Slovenia","Slovenia"),("BUL","Bulgaria","Bulgaria"),("AZE","Azerbaigian","Azerbaijan"),("IRL","Irlanda","Ireland"),("MDA","Moldavia","Moldova"),("ISL","Islanda","Iceland"),("BIH","Bosnia ed Erzegovina","Bosnia and Herzegovina"),("ARM","Armenia","Armenia"),("LVA","Lettonia","Latvia"),("KOS","Kosovo","Kosovo"),("FIN","Finlandia","Finland"),("KAZ","Kazakistan","Kazakhstan"),("FRO","Isole Fær Øer","Faroe Islands"),("MLT","Malta","Malta"),("NIR","Irlanda del Nord","Northern Ireland"),("LTU","Lituania","Lithuania"),("LIE","Liechtenstein",""),("EST","Estonia","Estonia"),("ALB","Albania","Albania"),("MNE","Montenegro","Montenegro"),("LUX","Lussemburgo","Luxembourg"),("WAL","Galles","Wales"),("GEO","Georgia","Georgia"),("MKD","Macedonia del Nord","North Macedonia"),("BLR","Bielorussia","Belarus"),("AND","Andorra","Andorra"),("GIB","Gibilterra",""),("SMR","San Marino","")]))
EN={"Republic of Ireland":"IRL","Liechtenstein":"LIE","Gibraltar":"GIB","San Marino":"SMR"}
for r in N.values():
    if r[2]:EN[r[2]]=r[0]
SIM=("ENG","ITA","ESP","GER","FRA","POR","NED","TUR","BEL","POL","NOR","CZE","GRE","AUT","SCO","DEN","CRO","SRB","SUI","SWE","EST","LTU","LVA","CYP","UKR","SVK","BUL","ROU","HUN","BIH","ISL","FIN","SVN","KOS","MKD","IRL","ALB","MNE","LUX","MDA","WAL","MLT","NIR","FRO","AND","GIB","SMR") # le stesse di SIM in src/coppe.js
# nomi: ClubElo -> nome mostrato (gli altri restano come su ClubElo)
NOMI={"PSV":"PSV Eindhoven","Shakhtar":"Shakhtar Donetsk","Slavia Praha":"Slavia Praha","AEK":"AEK Athens","Olympiakos":"Olympiacos","St Gillis":"Union Saint-Gilloise","RB Salzburg":"Red Bull Salzburg","Lech":"Lech Poznań","Jagiellonia":"Jagiellonia Białystok","Beer-Sheva":"Hapoel Be'er Sheva","Nijmegen":"NEC","Levski":"Levski Sofia","FC Kobenhavn":"København","Crvena Zvezda":"Stella Rossa","Paphos":"Pafos","Kuopio":"KuPS","St Truiden":"Sint-Truiden","Hearts":"Heart of Midlothian","Craiova":"Universitatea Craiova","Hajduk":"Hajduk Split","Aarhus":"AGF","Odense":"Odense BK","Escaldes":"Inter Club d'Escaldes","Mj\u00e4llby":"Mj\u00e4llby AIF","Sabah FK":"Sabah","Ferencvaros":"Ferencváros","FK Riga":"Riga","Kauno Zalgiris":"Kauno Žalgiris","Karabakh Agdam":"Qarabağ","Egnatia Rrogozhi":"Egnatia","Sporting":"Sporting CP","Guimaraes":"Vitória Guimarães","Famalicao":"Famalicão","Waasland-Beveren":"Beveren","Zuerich":"Zürich","Besiktas":"Beşiktaş","Novi Sad":"Vojvodina","Brugge":"Club Brugge","Slovan":"Slovan Bratislava","Nordsjaelland":"Nordsjælland","Brondby":"Brøndby","Shamrock":"Shamrock Rovers","St Patricks":"St Patrick's Athletic","Bohemians Dublin":"Bohemian","Larnaca":"AEK Larnaca","Beitar":"Beitar Jerusalem","Netanya":"Maccabi Netanya","Hradec Kralove":"Hradec Králové","Mlada Boleslav":"Mladá Boleslav","Kasimpasa":"Kasımpaşa"}
VERI={"Inter Milan":"Inter","AC Milan":"Milan","Bayern Munich":"Bayern München","Slavia Prague":"Slavia Praha","Sparta Prague":"Sparta Praha","Copenhagen":"København","Red Star Belgrade":"Stella Rossa","Qarabağ":"Qarabağ"}
VERI.update({"ETO Győr":"Győr","KÍ":"KÍ Klaksvík","Flora":"Flora Tallinn","ML Vitebsk":"FK Maxline Viteb","Hammarby IF":"Hammarby","İstanbul Başakşehir":"Başakşehir","IFK Göteborg":"Göteborg","Železničar Pančevo":"Železničar","Ludogorets Razgrad":"Ludogorets","Neftçi":"Neftçi PFK","HB":"HB Tórshavn","Astana":"FK Astana","Yelimay":"FK Semey","NSÍ":"NSÍ Runavík","Víkingur Gøta":"Víkingur","Hamrun Spartans":"Ħamrun Spartans","Žalgiris":"Žalgiris Vilnius","FCI Levadia":"Levadia Tallinn","BATE Borisov":"BATE","Europa":"Europa FC"})
# club assenti da ClubElo o sotto la prima serie: forze stimate (quelle di Gibilterra e Andorra sono ipotesi)
AGG={"GIB":[["Lincoln Red Imps",1250],["St Joseph's",1120],["Europa",1050]],"LIE":[["Balzers",1080]],"AND":[["Atlètic Club d'Escaldes",1250]]}
DENTRO={VERI.get(n,n) for f in F for p in F[f] for n,_ in p}
COEF={}
for r,n,v in U["naz"][:55]:COEF[EN[n.split(" {{")[0]]]=v
naz=[];est={}
for r,(c,it,en) in N.items():
    v=COEF[c];naz.append([c,it,[0]+v[:4],v[4]]) # il 2021-22 non serve: dalla prima edizione sorteggiata nel gioco e' gia' fuori dai cinque anni
    if c in SIM or c=="RUS":continue
    L=[[NOMI.get(n,n),e] for n,e in (P[en]["1"]["sq"] if en else []) if n!="Vaduz"]
    est[c]=sorted(L[:8]+[x for x in L[8:] if x[0] in DENTRO]+AGG.get(c,[]),key=lambda x:-x[1])
    assert len(est[c])>=(1 if c=="LIE" else 3),c
# coefficienti dei club: stagioni note per le prime 25, le altre un quinto del totale per ognuna delle cinque stagioni 2021-22..2025-26
NOTE={"Bayern München":[27,28,27.25,39.25],"Arsenal":[17,22,36,44],"Real Madrid":[29,34,24.5,27],"Paris Saint-Germain":[19,23,33.5,37.5],"Inter":[29,20,40.25,19.75],"Barcelona":[9,23,36.25,30],"Manchester City":[33,28,14.75,22.75],"Liverpool":[19,20,29.5,28.5],"Borussia Dortmund":[18,29,27.75,16],"Bayer Leverkusen":[19,29,23.25,19.75],"Atlético Madrid":[8,24,26.5,27.25],"Aston Villa":[0,17,30.25,35.75],"Roma":[22,21,14.5,17.25],"Porto":[18,19,9.75,24],"Sporting CP":[14,12,14.5,27.5],"Atalanta":[0,28,21,19],"Club Brugge":[17,21,15.75,14.5],"Benfica":[25,14,18.75,12.25],"Real Betis":[16,6,19.25,22.25],"Tottenham Hotspur":[18,0,32.25,26.75],"Fiorentina":[20,22,20,14.25],"Chelsea":[21,0,30,23.25],"PSV Eindhoven":[11,17,21.25,12],"SC Freiburg":[15,13,0,28.5],"Manchester United":[19,7,32.5,0]}
club={}
for f,K in(("cl","CL"),("el","EL"),("co","CO")):
    for p in F[f]:
        for n,t in p:
            n=VERI.get(n,n);club[n]=[round(max(0,t-sum(NOTE[n])),3)]+NOTE[n] if n in NOTE else [round(t/5,3)]*5
for n,v in NOTE.items():club.setdefault(n,[0]+v)
# iscritte vere 2026-27 nel turno in cui sono entrate (partecipanti.py); i nomi delle liste sono quelli di avvia in coppe.js
V=json.load(open(Q+'partecipanti_2026-27.json',encoding='utf8'));vere={l:[VERI.get(x[0],x[0]) for x in V[l]] for l in V}
for l in V:
    for n,c,t in V[l]:
        n=VERI.get(n,n)
        if n not in club and t is not None:club[n]=[round(t/5,3)]*5
        assert n in club,n
assert {l:len(vere[l]) for l in vere}=={'CL':29,'CPO':4,'CQ2':10,'CQ1':28,'PQ3':6,'PQ2':4,'EL':13,'EPO':5,'EQ3':3,'EQ2':12,'EQ1':12,'KPO':5,'KQ2':54,'KQ1':52}
import subprocess
# anche i club fuori dalle serie del gioco (Vestri, retrocessa)
noi=set(json.loads(subprocess.run(["node","-e","const L=require('"+Q+"../../src/leagues.js')(),F=require('"+Q+"../../src/blasone.json').fuori;console.log(JSON.stringify(Object.values(L).flatMap(l=>l.teams.map(t=>t.n)).concat(Object.values(F).flatMap(Object.keys))))"],capture_output=True,text=True).stdout))
fuori={x[0] for l in est.values() for x in l};manca=[n for l in vere for n in vere[l] if n not in noi and n not in fuori];assert not manca,manca
assert not (noi&fuori),noi&fuori
tutti=[x[0] for l in est.values() for x in l];assert len(tutti)==len(set(tutti)),[x for x in tutti if tutti.count(x)>1]
cal={}
for l in open(Q+'calendario_modelli.txt').read().split():cal.setdefault(l[:2],[]).append(l[3:]) # calendario.js con semi 1-5
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
open(Q+'../../src/coppe_dati.js','w',encoding='utf8').write("// Generato da studi/europa/coppe_dati.py. Fonti: Wikipedia (lista d'accesso, fasce e coefficienti UEFA 2026-27) e ClubElo (21 dicembre 2026)\nvar CoppeDati={\n/* federazioni nell'ordine d'accesso 2026-27, tenuto fisso: codice, nome, coefficienti di cinque stagioni (il 2021-22 non serve: 0), 2026-27 parziale vero */\nnaz:"+j(naz)+",\n/* club delle federazioni senza campionato simulato: nome, Elo */\nest:"+j(est)+",\nclub:"+j(club)+",\n/* iscritte vere del 2026-27, ognuna nel turno in cui è entrata: C, P, E, K = preliminari Champions (campioni, piazzate), Europa e Conference League. ospiti = club che giocano per una federazione diversa da quella del campionato */\nvere:"+j(vere)+",\nospiti:{Vaduz:\"LIE\"},\n/* giornate: coppie di posti casa,fuori (posto = fascia x ampiezza + indice) */\ncal:{CL:["+",".join(cal["CL"])+"],CO:["+",".join(cal["CO"])+"]}};\nif(typeof module!==\"undefined\")module.exports=CoppeDati;\n")
print(len(naz),sum(map(len,est.values())),len(club))
