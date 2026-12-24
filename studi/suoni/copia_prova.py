"""Copie di prova con l'audio incluso. Uso: python3 studi/suoni/copia_prova.py <cartella fuori dal repository>
   WSM_prova_suoni.html per l'utente, wsm_dbg.html (con EV per eseguire codice nella pagina) per ascolta.js."""
import base64,glob,os,json,sys
S=sys.argv[1].rstrip("/")+"/";d=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..","..")+"/";h=open(d+"index.html").read()
D={os.path.basename(f)[:-4]:base64.b64encode(open(f,"rb").read()).decode() for f in glob.glob(d+"suoni/*.mp3")}
t='<script>(function(){var D='+json.dumps(D)+',f=window.fetch;window.fetch=function(u){var m=/^suoni\\/(\\w+)\\.mp3$/.exec(u);if(!m)return f.apply(window,arguments);var b=atob(D[m[1]]),a=new Uint8Array(b.length);for(var i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return Promise.resolve(new Response(a))}})()</script>'
i=h.index("<script");s=h[:i]+t+h[i:];open(S+"WSM_prova_suoni.html","w").write(s)
open(S+"wsm_dbg.html","w").write(s.replace("\nfunction setView(v){","\nwindow.EV=function(s){return eval(s)};\nfunction setView(v){",1))
