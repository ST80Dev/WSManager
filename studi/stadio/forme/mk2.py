S="/tmp/claude-0/s/001515723165/scratchpad/"
s=open(S+"stadio_mock.js").read();c=open(S+"conca_part.js").read()
a="function disegna(){const m={};";assert s.count(a)==1
s=s.replace(a,c+"\n"+a)
# scala, ingombro
a="KY=alto?.8:.66;KZ=alto?.6:.75;B=[1e9,1e9,-1e9,-1e9];";assert a in s
s=s.replace(a,a.replace("B=","if(T().con){KY=.74;KZ=.66}B=")+"const CO=T().con?conca():null;")
s=s.replace("const yN=-PY-oo('t'),yS=PY+oo('d'),xO=-PX-oo('o'),xE=PX+oo('e');","const yN=CO?-CO.Y:-PY-oo('t'),yS=CO?CO.Y:PY+oo('d'),xO=CO?-CO.X:-PX-oo('o'),xE=CO?CO.X:PX+oo('e');")
a=" const fq=S.l.a.p?";assert a in s
s=s.replace(a," if(CO)o=(()=>{const b=CO.sotto+campo(ru,S.x.cam);return b})()+CO.o;\n"+a)
s=s.replace("(T().pista?pista():'')","(T().pista&&!T().con?pista():'')")
# prato attorno al campo: con la pista il rettangolo non deve uscire dal prato interno
s=s.replace("let c=(T().pista","const ma=T().con&&T().con.pista?1.2:6;let c=(T().pista")
s=s.replace("poly([P(-PX-6,-PY-6),P(PX+6,-PY-6),P(PX+6,PY+6),P(-PX-6,PY+6)]","poly([P(-PX-ma,-PY-ma),P(PX+ma,-PY-ma),P(PX+ma,PY+ma),P(-PX-ma,PY+ma)]")
s=s.replace("for(const x of[-17,9])c+=","if(!(T().con&&T().con.pista))for(const x of[-17,9])c+=").replace("else{for(let i=0;i<13;i++)c+=","else if(!(T().con&&T().con.pista)){for(let i=0;i<13;i++)c+=")
s=s.replace("return {disegna:","return {P,poly,line,asta,rampa,mix,get KZ(){return KZ},disegna:")
open(S+"stadio_mock2.js","w").write(s)
