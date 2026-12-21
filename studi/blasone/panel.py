import json,math,sys
import numpy as np
from scipy.optimize import minimize
import os;D=os.path.dirname(os.path.abspath(__file__))+'/'
H=json.load(open(D+'storia.json'))
AL={"AC Milan":"Milan","Internazionale":"Inter","Inter Milan":"Inter","ChievoVerona":"Chievo","América-MG":"América Mineiro","América-RN":"América de Natal","Atlético Paranaense":"Athletico Paranaense","Atlético-PR":"Athletico Paranaense","Bragantino":"Red Bull Bragantino","Sport Recife":"Sport","Vasco":"Vasco da Gama","Barueri":"Grêmio Barueri","Grêmio Prudente":"Grêmio Barueri","Americana":"Guaratinguetá"}
LV={"ITA":{"A":1739,"B":1542},"ENG":{"1":1838,"2":1606,"3":1493,"4":1388},"BRA":{"A":1718,"B":1611}}
FL={"ITA":1430,"ENG":1300,"BRA":1520}; K=.0041
def panel(c):
    ye=sorted({int(k[6:]) for k in H if k[:3]==c});V={};T={}
    for k,v in H.items():
        if k[:3]!=c or not v: continue
        pp=[(3*r[2]+r[3])/r[1] for r in v];m=np.mean(pp)
        for r,p in zip(v,pp):
            n=AL.get(r[0],r[0]);V.setdefault(n,{})[int(k[6:])]=LV[c][k[4]]+(p-m)/K;T.setdefault(n,{})[int(k[6:])]=k[4]
    N=sorted(V);Y=np.array([[V[n].get(y,np.nan) for y in ye] for n in N]);return N,ye,Y,T
def ols(X,y):
    X=np.column_stack([np.ones(len(y))]+X);b,*_=np.linalg.lstsq(X,y,rcond=None);e=y-X@b;s2=e@e/(len(y)-X.shape[1]);se=np.sqrt(np.diag(s2*np.linalg.inv(X.T@X)));return b,se,1-e@e/((y-y.mean())@(y-y.mean())),math.sqrt(s2)
if __name__=="__main__":
  for c in ("ITA","ENG","BRA"):
    N,ye,Y,T=panel(c);F=np.where(np.isnan(Y),FL[c],Y)
    a=[]
    for i in range(len(N)):
        for t in range(10,len(ye)-1):
            if np.isnan(Y[i,t]) or np.isnan(Y[i,t+1]): continue
            a.append([Y[i,t+1],F[i,t],F[i,t-1],F[i,t-2],F[i,t-10:t-2].mean(),i])
    a=np.array(a);y=a[:,0]
    r0=ols([a[:,1]],y);r1=ols([a[:,j] for j in (1,2,3)],y);r2=ols([a[:,j] for j in (1,2,3,4)],y)
    # validazione su squadre escluse
    def cv(cols):
        e=[]
        for f in range(10):
            te=a[:,5]%10==f;b=ols([a[~te,j] for j in cols],y[~te])[0];e+=list(y[te]-np.column_stack([np.ones(te.sum())]+[a[te,j] for j in cols])@b)
        return math.sqrt(np.mean(np.square(e)))
    print(f"\n{c} n={len(y)} errore fuori campione (Elo): solo ultima {cv([1]):.1f} | ultime 3 {cv([1,2,3]):.1f} | +storia 4-11 anni fa {cv([1,2,3,4]):.1f}")
    print("  pesi t,t-1,t-2,storia:",np.round(r2[0][1:],2),"±",np.round(r2[1][1:],2))
    # rimbalzo: squadre 60+ Elo sotto / sopra la propria storia
    for lab,sg in (("in crisi",-1),("annata eccezionale",1)):
        rec=[]
        for i in range(len(N)):
            for t in range(8,len(ye)-3):
                if np.isnan(Y[i,t]):continue
                h=F[i,t-8:t].mean();g=F[i,t]-h
                if g*sg>80: rec.append([(F[i,t+j]-h)/1 for j in range(0,4)])
        rec=np.array(rec);print(f"  {lab} (>80 Elo dalla media 8 anni), {len(rec)} casi: scarto medio anno 0..3",np.round(rec.mean(0)))
