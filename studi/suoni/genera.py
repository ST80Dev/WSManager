"""Ritaglia e livella i suoni della partita in suoni/*.mp3. Uso: python3 studi/suoni/genera.py <cartella con gli originali di Freesound, <id>.mp3>
   Ogni riga: nome, id Freesound, secondo d'inizio, durata, livello del punto più forte (dB).
   112543 e 800654 durano quasi un'ora: ne sono stati scaricati solo i byte 14000000-16500000 e 18000000-20500000 (curl -r), e i secondi partono da lì.
   Con altri nomi dopo la cartella rifà solo quelli."""
import subprocess,sys,os,concurrent.futures as cf
D=sys.argv[1];O=os.path.join(os.path.dirname(__file__),"..","..","suoni")
R=[l.split() for l in """
S1 63587 5 45 -20
S2 163274 3 45 -20
S3 492984 28 45 -19
S4 829454 38 45 -19
S5 112543 12 45 -19
S6 206003 30 45 -19
S7 800654 36 45 -19
C1 263679 17 18 -17
C2 654084 0 15 -18
C3 432978 0 16 -17
C4 196284 16 20 -17
C5 588617 0 13 -18
C6 612131 27 14 -16
C7 133833 0 16 -13
C8 237681 8.5 16 -17
C9 746441 21 16 -17
C10 204680 36 15 -17
C11 417783 0 16 -17
C12 591564 5 16 -17
I2 829456 25 13 -16
I3 829456 45.3 9 -16
G1 196461 3 14 -11
G2 148153 5 13 -12
G4 494352 5 9 -11
G5 829455 0.3 13 -11
G6 528799 3.3 14 -11
T1 829455 37.3 9 -12
T2 829455 58.3 8.5 -12
T3 241630 0 8 -12
E1 316716 0 13 -13
M1 494362 1.5 7 -14
M3 196464 3.5 8 -14
M6 829452 0.3 8 -14
M7 829452 45.4 4.4 -14
M8 829452 38.4 5.6 -14
P1 263680 4.6 8.5 -15
P2 829456 109.6 9 -15
N1 829456 25 6.5 -16
N2 829456 5.2 5 -16
N3 829456 39.6 5 -16
F1 263678 3 9 -16
F2 654085 0 11 -13
F3 316716 6 11 -15
F4 829455 14.5 16 -13
F5 397434 5 7.5 -16
F6 397434 11 8.5 -16
A1 196461 1 3.5 -15
A2 196464 0.8 5 -16
A3 196284 13.5 7 -16
A4 612131 17.8 12 -16
A5 263679 0 5 -16
corto 78508 0 1.2 -14
lungo 90743 0 2.1 -14
""".strip().splitlines()]
def fai(r):
    n,f,da,du,liv=r[0],r[1],r[2],float(r[3]),float(r[4]);src=["-ss",da,"-t",str(du),"-i",f"{D}/{f}.mp3"]
    p=subprocess.run(["ffmpeg","-hide_banner"]+src+["-af","aformat=sample_rates=44100:channel_layouts=mono,asetnsamples=22050,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level:file=-","-f","null","-"],capture_output=True,text=True).stdout
    g=liv-max(float(x.split("=")[1]) for x in p.split() if "RMS_level=" in x and "inf" not in x)
    w=n in("corto","lungo");sf="" if w or n[0]=="S" else ",afade=t=in:d=0.4" if n[0]=="A" else f",afade=t=in:d={1.5 if n[0]=='C' else 0.08},afade=t=out:st={du-min(3.5,du/2)}:d={min(3.5,du/2)}"
    subprocess.run(["ffmpeg","-v","error","-y"]+src+["-af",f"aformat=sample_rates=44100:channel_layouts=mono,volume={g:.1f}dB,alimiter=limit=0.9:level=0{sf}","-map_metadata","-1","-b:a","64k",f"{O}/{n}.mp3"],check=True)
if sys.argv[2:]: R=[r for r in R if r[0] in sys.argv[2:]]
with cf.ThreadPoolExecutor(4) as e: list(e.map(fai,R))
