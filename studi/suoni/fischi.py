"""Quanto fischia ogni file, ogni 0,25 s: livello in dB della banda 1,9-4,5 kHz dove c'è un fischio, altrimenti -99.
   Fischio = riga stretta che spicca di 18 dB sulla banda in almeno un quarto degli istanti, oppure banda oltre il 20% dell'energia: applausi e urla restano fuori.
   Uso, dalla radice: python3 studi/suoni/fischi.py > fischi.json  (serve a fischi.js)"""
import subprocess,glob,json,numpy as np
SR=16000;W=4000;q=np.fft.rfftfreq(W,1/SR);b=(q>1900)&(q<4500);h=np.hanning(W);o={}
w=1000;q2=np.fft.rfftfreq(w,1/SR);b2=(q2>1900)&(q2<4500);h2=np.hanning(w)
def riga(x):
    P=np.abs(np.fft.rfft(x.reshape(-1,w)*h2,axis=1))**2;B=P[:,b2]+1e-15;m=B.max(1);return ((10*np.log10(m/np.median(B,1))>18)&(m/(P.sum(1)+1e-12)>.02)).mean()
for f in sorted(glob.glob("suoni/*.mp3")):
    a=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar",str(SR),"-f","s16le","-"],capture_output=True).stdout,np.int16)/32768
    r=[]
    for i in range(0,len(a)-W+1,W):
        p=np.abs(np.fft.rfft(a[i:i+W]*h))**2;s=p[b].sum()/(p.sum()+1e-12);r.append(round(float(10*np.log10((a[i:i+W]**2).mean()*s+1e-9)),1) if s>=.2 or riga(a[i:i+W])>=.25 else -99)
    o[f[6:-4]]={"d":len(a)/SR,"f":r}
print(json.dumps(o))
