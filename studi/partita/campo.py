# Fattore campo e serie di partite in casa/fuori nei campionati veri. Uso: python3 campo.py cartella con i CSV di football-data.co.uk chiamati stagione_lega.csv (es. 2526_I1.csv)
import csv,glob,sys,os
D=sys.argv[1].rstrip('/')+'/';M=dict(I1='ITA_A',I2='ITA_B',E0='ENG_1',E1='ENG_2',E2='ENG_3',E3='ENG_4',SP1='ESP_1',SP2='ESP_2',D1='GER_1',D2='GER_2',F1='FRA_1',F2='FRA_2',P1='POR_1',N1='NED_1',T1='TUR_1',B1='BEL_1',G1='GRE_1',SC0='SCO_1')
for l,k in M.items():
    t=[0]*6;ult=[0,0];seq=[]
    for f in sorted(glob.glob(D+f'*_{l}.csv')):
        R=[r for r in csv.DictReader(open(f,encoding='latin-1')) if (r.get('FTHG') or '').isdigit() and (r.get('FTAG') or '').isdigit()]
        q={}
        for r in R:
            h,a=int(r['FTHG']),int(r['FTAG']);t[0]+=1;t[1]+=h;t[2]+=a;t[3 if h>a else 4 if h==a else 5]+=1
            q.setdefault(r['HomeTeam'],[]).append('C');q.setdefault(r['AwayTeam'],[]).append('F')
        import re
        if len(R)>300 or l[0]=='D' :
            for x in q.values():
                g=[len(y) for y in re.findall('C+|F+',''.join(x))];seq.append((max(g),sum(y-1 for y in g)))
    n=t[0] or 1;print(k,n,'rapporto gol %.2f'%(t[1]/max(1,t[2])),'1X2','-'.join(str(round(100*x/n)) for x in t[3:]),'gol %.2f-%.2f'%(t[1]/n,t[2]/n),'| serie max',max((s[0] for s in seq),default=0),'ripetizioni a squadra %.1f'%(sum(s[1] for s in seq)/max(1,len(seq))))
# Paesi "extra" di football-data.co.uk (new/POL.csv, new/NOR.csv...): un file solo con tutti gli anni, colonne diverse. Dal 2021
for k in('POL','NOR','DEN','SWE','AUT','SWZ','ROU','ARG','USA'):
    if os.path.exists(D+k+'.csv'):
        a={}
        for r in csv.DictReader(open(D+k+'.csv',encoding='utf-8-sig')):
            if (r.get('HG') or '').isdigit() and int(r['Season'][:4])>=2021:a.setdefault(r['Season'],[]).append((int(r['HG']),int(r['AG'])))
        t=[x for v in a.values() for x in v];h=sum(x for x,_ in t);g=sum(y for _,y in t);print(k,len(t),'rapporto gol %.2f gol %.2f'%(h/g,(h+g)/len(t)),{s:round(sum(map(sum,v))/len(v),2) for s,v in a.items()})
