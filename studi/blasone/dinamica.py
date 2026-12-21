import sys,os;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from panel import *
R0=53.
class C:pass
Q={}
for c in ("ITA","ENG","BRA"):
    o=C();o.N,o.ye,o.Y,o.T=panel(c);o.obs=np.where(np.isnan(o.Y),FL[c],o.Y);o.miss=np.isnan(o.Y);Q[c]=o
def kf(o,p,store=False,n0=3):
    a,b,q=p
    if not(0<=a<1 and 0<=b<1 and q>1):return 1e9
    n,TT=o.Y.shape;A=np.array([[1-a,a],[b,1-b]]);m=np.column_stack([o.obs[:,:3].mean(1)]*2);P=np.tile(np.array([[90.**2,60.**2],[60.**2,90.**2]]),(n,1,1));ll=0;S=[]
    for t in range(TT):
        if t:m=m@A.T;P=A@P@A.T;P[:,0,0]+=q*q
        s=P[:,0,0]+np.where(o.miss[:,t],90.,R0)**2;e=o.obs[:,t]-m[:,0]
        if t>=n0:ll+=(.5*np.log(s)+.5*e*e/s)[~o.miss[:,t]].sum()
        G=P[:,:,0]/s[:,None];m=m+G*e[:,None];P=P-G[:,:,None]*P[:,0,:][:,None,:];S.append(m.copy())
    return S if store else ll
fit=lambda f,x:minimize(f,x,method="Nelder-Mead",options=dict(maxiter=300))
for c,o in Q.items():
    r=fit(lambda p:kf(o,p),[.15,.05,40]);z=fit(lambda p:kf(o,[0,0,p[0]]),[40]);print(c,"a,b,q",np.round(r.x,2),"guadagno",round(z.fun-r.fun,1))
tot=lambda p:sum(kf(o,p) for o in Q.values())
r=fit(tot,[.15,.05,40]);z=fit(lambda p:tot([0,0,p[0]]),[40]);print("INSIEME a,b,q",np.round(r.x,3),"guadagno",round(z.fun-r.fun,1),"| senza blasone q=%.0f"%z.x[0])
print("profilo: per b fissato, a e perdita:",[(b,round(float((w:=fit(lambda p:tot([p[0],b,p[1]]),[.15,40])).x[0]),2),round(w.x[1]),round(w.fun-r.fun,1)) for b in (0,.02,.05,.1,.2)])
def sim(c,p,Y,nr,seed=1):
    o=Q[c];a,b,q=p;st=kf(o,p,True)[-1];rng=np.random.default_rng(seed);n=len(o.N);sz=[20,20] if c!="ENG" else [20,24,24,24];out=[];sd=[]
    for _ in range(nr):
        s=st[:,0].copy();B=st[:,1].copy();od=list(np.argsort(-s));lv=[];k=0
        for x in sz:lv.append(od[k:k+x]);k+=x
        res=od[k:];ch=[];d=[]
        for y in range(Y):
            s,B=s+a*(B-s)+rng.normal(0,q,n),B+b*(s-B);pt=s+rng.normal(0,R0,n)
            lv=[sorted(l,key=lambda i:-pt[i]) for l in lv];ch.append(lv[0][0]);d.append(np.std(s[lv[0]]))
            for j in range(len(lv)-1):lv[j][-3:],lv[j+1][:3]=lv[j+1][:3],lv[j][-3:]
            res=sorted(res,key=lambda i:-s[i]);m=min(3,len(res))
            if m:lv[-1][-m:],res[:m]=res[:m],lv[-1][-m:]
        out.append([len(set(ch[:20])),max(ch[:20].count(x) for x in ch[:20]),np.mean([ch[i]==ch[i+1] for i in range(19)])]);sd.append([d[i] for i in (0,9,19,39,59)])
    return np.round(np.mean(out,0),2),np.round(np.mean(sd,0))
for nome,p in (("senza",[0,0,z.x[0]]),("blasone",list(r.x)),("blasone lento",[.15,.05,float(fit(lambda x:tot([.15,.05,x[0]]),[40]).x[0])])):
    for c in Q:print(nome.ljust(14),np.round(p,2),c,"20 anni: campioni, max titoli, conferma",*sim(c,p,60,60))
o=Q["ITA"];
