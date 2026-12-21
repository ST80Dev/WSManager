import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from panel import *
P=[]
for c,top in (("ITA","A"),("ENG","1"),("BRA","A")):
    N,ye,Y,T=panel(c);F=np.where(np.isnan(Y),FL[c],Y)
    out={"grandi":[],"altre":[]};who=[]
    for t in range(8,len(ye)-3):
        h=F[:,t-8:t].mean(1);big=set(np.argsort(-h)[:7])
        for i in range(len(N)):
            if np.isnan(Y[i,t]):continue
            if F[i,t]-h[i]<-60:
                out["grandi" if i in big else "altre"].append([F[i,t+j]-h[i] for j in range(4)])
                if i in big: who.append(f"{N[i]} {ye[t]}")
    for k,v in out.items(): print(c,k,len(v),"scarto anno 0..3",np.round(np.mean(v,0)),"| recuperato entro 2 anni (scarto >-30):",f"{np.mean([max(x[1:3])>-30 for x in v]):.0%}")
    print("   ",", ".join(who))
