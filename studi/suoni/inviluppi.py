"""Livello dei file di reazione e attesa ogni 0,25 s (dB). Uso, dalla radice: python3 studi/suoni/inviluppi.py"""
import subprocess,array,math
for n in ["M1","M3","M6","M7","M8","P1","P2","N1","N2","N3","G1","G2","G4","G5","G6","T1","T2","T3","I3","F4","A1","A2","A3","A4","A5","E1"]:
    a=array.array('h',subprocess.run(["ffmpeg","-v","error","-i",f"suoni/{n}.mp3","-ac","1","-ar","8000","-f","s16le","-"],capture_output=True).stdout);W=2000
    print(n,round(len(a)/8000,1)," ".join(f"{20*math.log10(math.sqrt(sum(x*x for x in a[i:i+W])/W)/32768+1e-6):.0f}" for i in range(0,len(a)-W+1,W)))
