import json,math,numpy as np
from scipy.optimize import minimize
import os;D=os.path.dirname(os.path.abspath(__file__))+'/'
u=json.load(open(D+'partite_uefa.json'));M=u["M"];CO=u["CO"]
F={"England":"Liverpool|Arsenal|Aston Villa|Manchester City|Manchester United|Bournemouth|Crystal Palace|Sunderland|Brighton & Hove Albion","Italy":"Inter Milan|Como|Napoli|Roma|Juventus|Milan|AC Milan|Atalanta","Spain":"Real Madrid|Barcelona|Real Betis|Villarreal|Atlético Madrid|Real Sociedad|Celta Vigo|Getafe","Germany":"Borussia Dortmund|Bayern Munich|VfB Stuttgart|RB Leipzig|Bayer Leverkusen|TSG Hoffenheim|SC Freiburg","France":"Paris Saint-Germain|Lille|Lens|Rennes|Lyon|Marseille|Monaco","Netherlands":"PSV Eindhoven|Feyenoord|NEC|AZ|Twente|Ajax","Portugal":"Sporting CP|Porto|Benfica|Torreense|Braga","Belgium":"Club Brugge|Union Saint-Gilloise|Anderlecht|Sint-Truiden|Gent","Turkey":"Galatasaray|Fenerbahçe|Beşiktaş|Trabzonspor","Ukraine":"Shakhtar Donetsk","Austria":"LASK|Red Bull Salzburg|Sturm Graz","Norway":"Viking|Bodø/Glimt|Lillestrøm|Brann","Czech Republic":"Slavia Prague|Viktoria Plzeň|Sparta Prague|Jablonec","Greece":"AEK Athens|Olympiacos|OFI|Panathinaikos","Azerbaijan":"Sabah","Slovakia":"Slovan Bratislava","Hungary":"Ferencváros","Scotland":"Celtic|Heart of Midlothian","Bulgaria":"Levski Sofia|CSKA Sofia","Croatia":"Dinamo Zagreb|Hajduk Split","Slovenia":"Celje","Cyprus":"Omonia|Pafos","Poland":"Jagiellonia Białystok|Lech Poznań","Israel":"Hapoel Be'er Sheva","Armenia":"Ararat-Armenia","Switzerland":"Lugano|Thun","Denmark":"Nordsjælland|Copenhagen|AGF|Midtjylland","Serbia":"Red Star Belgrade","Romania":"Universitatea Craiova","Albania":"Egnatia","Sweden":"Mjällby AIF","Latvia":"Riga","Kazakhstan":"Kairat","Georgia":"Iberia 1999","Andorra":"Inter Club d'Escaldes","Bosnia and Herzegovina":"Borac Banja Luka","Lithuania":"Kauno Žalgiris","Gibraltar":"Lincoln Red Imps","Finland":"KuPS"}
NZ={t:c for c,v in F.items() for t in v.split("|")};T=sorted({x for m in M for x in m[1:3]})
print("non assegnate",[t for t in T if t not in NZ],"senza coeff",sorted({NZ[t] for t in T if t in NZ and NZ[t] not in CO}))
R=json.load(open(D+'../../src/ratings.json'));K={}
for lg in("ITA_A","ENG_1","ENG_2"):
    for t in R[lg]["teams"]:K[t["n"]]=R[lg]["level"]+.4*(t["att"]+t["dif"])/2+.6*t["qual"]
AL={"Inter Milan":"Inter","AC Milan":"Milan"};kn=np.array([K.get(AL.get(t,t),np.nan) if NZ[t] in("England","Italy") else np.nan for t in T])
ix={t:i for i,t in enumerate(T)};h=np.array([ix[m[1]] for m in M]);a=np.array([ix[m[2]] for m in M]);gh=np.array([m[3] for m in M]);ga=np.array([m[4] for m in M])
C=sorted(set(NZ[t] for t in T));ci=np.array([C.index(NZ[t]) for t in T]);lc=np.array([math.log(CO.get(c,8)) for c in C]);n=len(T);nc=len(C)
def fit(w,ts,tc,anc=3.):
    def f(p):
        s=p[:n];c=p[n:n+nc];al,b,mu,ho=p[-4:]
        d=(s[h]-s[a])/40;lh=np.exp(mu+ho+d);la=np.exp(mu-ho-d)
        L=(w*(lh-gh*np.log(lh)+la-ga*np.log(la))).sum()+((s-c[ci])**2).sum()/2/ts**2+((c-al-b*lc)**2).sum()/2/tc**2
        k=~np.isnan(kn);L+=((s[k]-kn[k])**2).sum()/2/anc**2
        q=w*(lh-gh)/40;r=w*(la-ga)/40;g=np.zeros_like(p);np.add.at(g,h,q);np.add.at(g,a,-q);np.add.at(g,a,r);np.add.at(g,h,-r)
        g[:n]+=(s-c[ci])/ts**2;g[:n][k]+=(s[k]-kn[k])/anc**2
        np.add.at(g,n+ci,-(s-c[ci])/ts**2);e=(c-al-b*lc)/tc**2;g[n:n+nc]+=e;g[-4]-=e.sum();g[-3]-=(e*lc).sum()
        g[-2]=(w*(lh-gh+la-ga)).sum();g[-1]=(w*(lh-gh-la+ga)).sum();return L,g
    x=np.concatenate([np.full(n+nc,65.),[30,10,.3,.1]]);return minimize(f,x,jac=True,method="L-BFGS-B",options=dict(maxiter=3000)).x
def ll(p,sel):
    s=p[:n];d=(s[h]-s[a])/40;lh=np.exp(p[-2]+p[-1]+d);la=np.exp(p[-2]-p[-1]-d);return (lh-gh*np.log(lh)+la-ga*np.log(la))[sel]
rng=np.random.default_rng(0);fo=rng.permutation(len(M))%8;res={}
for ts,tc in((.5,1),(4,3),(7,3),(7,6),(10,5),(14,8)):
    v=np.concatenate([ll(fit((fo!=k)*1.,ts,tc),fo==k) for k in range(8)]);res[ts,tc]=v
base=np.concatenate([(lambda m1,m2:m1-gh[fo==k]*np.log(m1)+m2-ga[fo==k]*np.log(m2))(gh[fo!=k].mean(),ga[fo!=k].mean()) for k in range(8)])
print("errore su partite escluse (più basso = meglio): nessuna forza %.4f"%base.mean(),{k:round(float(v.mean()),4) for k,v in res.items()})
b=min(res,key=lambda k:res[k].mean());p=fit(np.ones(len(M)),*b);print("scelto",b,"a,b,mu,campo",np.round(p[-4:],3))
elo=lambda s:1739+10*(s-74.8)
print("federazioni (forza media delle partecipanti, scala Elo):",", ".join(f"{C[i]} {elo(p[n+i]):.0f}" for i in np.argsort(-p[n:n+nc])))
print("squadre:",", ".join(f"{T[i]} {elo(p[i]):.0f}" for i in np.argsort(-p[:n])[:40]))
# prova: senza l'ancora di un paese, le sole partite europee ne ritrovano la forza?
tutte=kn.copy()
for via in("England","Italy"):
    kn=np.array([np.nan if NZ[t]==via else x for t,x in zip(T,tutte)]);q=fit(np.ones(len(M)),*b);k=np.array([NZ[t]==via for t in T])
    boot=[]
    for z in range(12):
        w=np.bincount(rng.integers(0,len(M),len(M)),minlength=len(M))*1.;boot.append(elo(fit(w,*b)[:n][k].mean()))
    print(f"senza ancora {via}: stimata {elo(q[:n][k].mean()):.0f} ± {np.std(boot):.0f}, nota {elo(tutte[k].mean()):.0f}; correlazione squadre {np.corrcoef(q[:n][k],tutte[k])[0,1]:.2f}")
kn=tutte
