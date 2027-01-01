/* Chi è in campo: formazioni, cartellini, infortuni e sostituzioni della partita seguita, e la vita delle rose durante la stagione.
   Sta tra Rosa (i giocatori) e Carriera (la partita a tratti). Scelte e numeri in docs/ROSE.md, § 6 quater.
   W.rose = {nome: rosa} per tutte le squadre delle leghe; W.pr = ultimo turno preparato (2 x settimana per le coppe e i turni infrasettimanali, +1 per il fine settimana).
   In W.live: campo = {h, a}; ogni lato è null se la squadra non ha una rosa (club esteri delle coppe), altrimenti
     {n: squadra, m: modulo, t: [[id, reparto, da, lato]], u: [[id, reparto, da, a, chi è entrato o ""]], r: cambi rimasti,
      s: [attacco, difesa] di quanto l'assetto si scosta dal modulo m, che può cambiare a partita in corso, eu: 1 in coppa, z: {id: reparto iniziale} di chi è stato spostato, f0: forza dell'undici iniziale, q: momenti dei cambi ordinari}
   I tempi sono quelli del motore: da 0 a 1, fino a 4/3 nei supplementari. Le rose non cambiano finché la partita non è chiusa. */
var Campo=(function(E,World,Rosa,Coppe,Stat,Spareggi,Mercato,Reali,Staff,Effetti,Nomi){
"use strict";
var CAMBI=5; /* liberi, senza limite di interruzioni: scelta dell'utente */
var STANCO=.75, RITARDO=11; /* a partita in corso: oltre RITARDO punti di Condizione spesi, ognuno toglie STANCO punti di livello */
var TIPICO=.62;            /* la stanchezza si misura rispetto a quella di una squadra normale che fa i suoi cambi: così la media gol non cambia */
var PESO_FORMA=.4;         /* quanto un attaccante al posto di un difensore apre la partita, da una parte e dall'altra */
var FORMA_STAG=.875;       /* con il morale attivo la forma stagionale si riduce: 3,5 invece di 4 in Serie A */
var QUANDO=[[.47,.64],[.66,.80],[.82,.96]]; /* i tre momenti dei cambi ordinari: circa 46'-63', 65'-76', 78'-88' */
var FRESCO=95; /* nei cambi ordinari e in quelli tattici decisi dallo staff entra solo chi ha almeno questa Condizione: chi è in panchina per riposare riposa davvero. Infortuni ed espulsioni a parte */
var SOGLIE=[-1,-2.5,-5];   /* quanto si accetta di perdere, in punti di livello, cambiando un uomo per uomo in quel momento */
var FINE=[.135,.28,.445,.605,.78,1];

function min(t){return t===0?0:t===1?Stat.DUR: Stat.orologio(t,FINE)}
function lim(x,a,b){return x<a?a:x>b?b:x}
function rosaDi(W,n){return W.rose&&Object.prototype.hasOwnProperty.call(W.rose,n)?W.rose[n]:null}
/* rosa di chi scende in campo contro l'utente. I club fuori dalle leghe del gioco (esteri, serie inferiori) non ne hanno una salvata: si crea quando serve, sempre uguale nella stessa annata, e non entra nel salvataggio */
/* paesi senza nomi propri: giocatori di un paese vicino */
var VICINO={AZE:"TUR",ARM:"GEO",KAZ:"RUS",LIE:"SUI",};
var ospiti={k:"",r:{}};
function rosaGara(W,n){
  var x=rosaDi(W,n);if(x||!W.rose)return x;
  var k=W.seed+"|"+W.anno;if(ospiti.k!==k)ospiti={k:k,r:{}};if(ospiti.r[n])return ospiti.r[n];
  var q=Coppe.indice(W)[n];if(!q)return null;
  return ospiti.r[n]=Rosa.genera(q.t,Rosa.PAESI.indexOf(Coppe.NAZ[q.c])>=0?Coppe.NAZ[q.c]:VICINO[q.c]||q.c,World.gen(W,"rosa",n));
}
/* giocatori per id, con valore e taglio nel proprio ruolo già calcolati: in un'annata le caratteristiche non cambiano, e annata() crea rose nuove */
var indici=new WeakMap(),FUORI_ROSA="*";
function indice(rosa){
  var o=indici.get(rosa);if(o)return o;o={};var V=o[FUORI_ROSA]={};
  rosa.g.forEach(function(g){o[g.id]=g;var x=V[g.id]={};x[g.r]=[Rosa.rende(g,g.r),Rosa.taglio(g,g.r)];if(g.r2)x[g.r2]=[Rosa.rende(g,g.r2),Rosa.taglio(g,g.r2)]});indici.set(rosa,o);return o;
}
/* rendimento di oggi nel reparto p sul lato l, spostato un po' verso attacco (v = 1) o difesa (v = -1) */
function adatto(I,g,p,v,l){
  var x=I[FUORI_ROSA][g.id][p];if(!x||Rosa.TIPI[l])return Rosa.oggi(g,p,l)+(v?.12*v*Rosa.taglio(g,p):0);
  return x[0]-Rosa.stanchezza(g)-Rosa.fuoriLato(g,l,p)+.12*v*x[1];
}
/* le squalifiche valgono solo in campionato: in coppa (eu = 1) resta fuori solo chi è infortunato */
function abile(g,eu){return !(g.q>0&&!eu||g.i>0)}

/* ---- formazione scelta a mano ----
   rosa.f = {m: modulo, t: 11 id nell'ordine dei posti (portiere, difensori, centrocampisti, attaccanti)}; "" = posto lasciato al gioco.
   Chi manca oggi viene sostituito solo per oggi: quando rientra riprende il suo posto. Restituisce null se non c'è una scelta */
function posti(m){return Rosa.POSTI[m].map(function(x){return x.p})}
function latiDi(m){return Rosa.POSTI[m].map(function(x){return x.l})}
function aMano(rosa,eu){
  if(!rosa.f)return null;
  var I=indice(rosa),P=Rosa.POSTI[rosa.f.m],usati={},t=P.map(function(p,i){var g=I[rosa.f.t[i]];if(!g||!abile(g,eu)||usati[g.id])return null;usati[g.id]=1;return g}),k=[];
  P.forEach(function(p,i){if(!t[i])k.push(i)});
  if(k.length)Rosa.assegna(rosa.g.filter(function(g){return abile(g,eu)&&!usati[g.id]}),k.map(function(i){return P[i]}),true).forEach(function(g,i){t[k[i]]=g});
  var o=[];t.forEach(function(g,i){if(g)o.push({g:g,p:P[i].p,l:P[i].l})});return {modulo:rosa.f.m,t:o};
}

/* ---- affiatamento, 0-100 ----
   Due parti: l'abitudine al modulo (qui sotto) e quanti giocano al loro posto (insieme). Sulla forza l'abitudine agisce qui, i fuori posto già nel valore dei giocatori: non si contano due volte.
   rosa.k = {modulo: abitudine}. Senza voce: 100 per il modulo della squadra, NUOVO per gli altri. Giocandolo cresce, gli altri si dimenticano piano, mai sotto NUOVO (nei salvataggi vecchi il minimo era 40) */
var NUOVO=80, IMPARA=.12, SCORDA=.6, STONATI=5; /* STONATI = punti interni persi in attacco e in difesa ogni 100 di abitudine che manca: al massimo 1 */
var FUORI={ruolo:8,secondo:3,lato:2,adatta:1}; /* punti di affiatamento tolti da ogni uomo in un reparto non suo, nel suo secondo reparto, sul lato sbagliato, adattato in un posto specializzato */
function affiatamento(rosa,m){return m===rosa.o?100:rosa.k&&rosa.k[m]!==undefined?Math.max(NUOVO,rosa.k[m]):m===rosa.modulo?100:NUOVO}
/* affiatamento dell'undici f: {v, modulo: punti persi per l'abitudine, ruolo, secondo, lato: quanti uomini fuori posto} */
function insieme(rosa,f){
  var o={v:0,modulo:Math.round(100-affiatamento(rosa,f.modulo)),ruolo:0,secondo:0,lato:0,adatta:0},g=0,K={fuori:"ruolo",due:"secondo",lato:"lato",adatta:"adatta"};
  f.t.forEach(function(x){var c=Rosa.come(x.g,x.p,x.l);if(c)o[K[c]]++});
  for(var k in FUORI)g+=FUORI[k]*o[k];o.v=Math.max(0,100-o.modulo-g);return o;
}
function abitua(rosa,m){
  if(rosa.o||!rosa.k&&m===rosa.modulo)return;var k={};
  Object.keys(Rosa.POSTI).forEach(function(x){var a=affiatamento(rosa,x),b=x===rosa.modulo?100:NUOVO,z=x===m?a+IMPARA*(100-a)+.5:a-SCORDA;z=Math.round(10*lim(z,NUOVO,100))/10;if(z!==b)k[x]=z});
  if(Object.keys(k).length)rosa.k=k;else delete rosa.k;
}
/* ---- modulo contro modulo ----
   Punti interni di vantaggio del primo sul secondo, solo nella partita seguita. Stime, fatte in modo che contro la diffusione reale dei moduli nessuno sia migliore in assoluto:
   3-5-2 > 4-4-2 (un uomo in più in mezzo), 4-3-3 > 3-5-2 (ali alle spalle degli esterni), 4-5-1 > 4-3-3 (centrocampo folto, ali raddoppiate), 4-4-2 > 4-5-1 (due punte contro una),
   5-3-2 > 4-3-3 (tridente controllato), 4-4-2 > 5-3-2 (superiorità sulle fasce), 3-4-3 > 4-5-1 e 4-3-3 > 3-4-3 di poco */
var SCONTRO={"3-5-2 4-4-2":1.2,"4-3-3 3-5-2":1.2,"4-5-1 4-3-3":1.2,"4-4-2 4-5-1":1,"5-3-2 4-3-3":.8,"4-4-2 5-3-2":.8,"3-4-3 4-5-1":.5,"4-3-3 3-4-3":.3,"3-5-2 4-5-1":.2,"4-4-2 3-4-3":.1};
/* le varianti stanno a metà tra i due moduli a cui somigliano */
var MISTO={"4-2-3-1":["4-3-3","4-5-1"],"4-3-1-2":["4-4-2","3-5-2"],"3-4-1-2":["3-5-2","3-4-3"],"3-4-2-1":["3-4-3","4-3-3"]};
function scontro(a,b){var A=MISTO[a]||[a],B=MISTO[b]||[b],s=0;A.forEach(function(x){B.forEach(function(y){s+=SCONTRO[x+" "+y]||-SCONTRO[y+" "+x]||0})});return s/A.length/B.length}
/* sceglie modulo e uomini della squadra n. ids = fino a 11 id nell'ordine dei posti, "" o null dove decide il gioco; m null = torna tutto automatico.
   Restituisce null se va bene, altrimenti il motivo del rifiuto */
function imposta(W,n,m,ids){
  var rosa=rosaDi(W,n),I,P,v={},e=null;if(!rosa)return "squadra senza rosa";if(W.live)return "partita in corso";
  if(m===null||m===undefined)delete rosa.f;
  else{
    if(!Object.prototype.hasOwnProperty.call(Rosa.MODULI,m))return "modulo sconosciuto";
    I=indice(rosa);P=posti(m);ids=ids||[];if(ids.length>11)return "troppi giocatori";
    P.forEach(function(p,i){var id=ids[i];if(!id||e)return;if(!Object.prototype.hasOwnProperty.call(I,id)||id===FUORI_ROSA)e="giocatore sconosciuto";else if(v[id])e="giocatore ripetuto";else if((I[id].r==="P")!==(p==="P"))e="i portieri giocano solo in porta";v[id]=1});
    if(e)return e;rosa.f={m:m,t:P.map(function(p,i){return ids[i]||""})};
  }
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){if(t.n===n)giorno(rosa,t,diCoppa(W,id,W.pr))});
  return null;
}
function riordina(W,n,m,ids){
  var I=indice(rosaGara(W,n)),g=ids.map(function(id){return I[id]}).filter(Boolean);
  return Rosa.assegna(g,Rosa.POSTI[m],true).map(function(x){return x?x.id:""});
}
/* prova = {m, t}: come sarebbe con quel modulo e quegli uomini, senza cambiare nulla; att e dif = forza del giorno, affiatamento compreso */
/* la squadra n come si presenta alla prossima partita, senza toccare nulla. k = turno della partita (2 x settimana, +1 se di campionato):
   il riposo che manca fino ad allora è già contato. lega e pg = partite già giocate, per le diffide */
function squadra(W,n,k,lega,pg,prova,eu){
  if(eu===undefined)eu=k%2?0:1;var vera=rosaGara(W,n),r,i,f;if(!vera)return null;r=JSON.parse(JSON.stringify(vera));for(i=W.pr;i<k;i++)Rosa.riposo(r);if(prova){if(prova.m)r.f={m:prova.m,t:posti(prova.m).map(function(p,i){return prova.t&&prova.t[i]||""})};else delete r.f}
  var y=calcola(r,eu);f=y.f;
  return {n:n,modulo:f.modulo,suo:r.modulo,aff:insieme(r,f),mano:!!r.f,scelta:r.f?r.f.t.slice():null,moduli:Object.keys(Rosa.MODULI),att:Math.round(10*y.x.attAbs)/10,dif:Math.round(10*y.x.difAbs)/10,
    undici:f.t.map(function(x){return {id:x.g.id,p:x.p,l:x.l,v:Math.round(Rosa.oggi(x.g,x.p,x.l))+scosta(W,x.g),come:Rosa.come(x.g,x.p,x.l),meno:Math.max(0,Math.round(Rosa.oggi(x.g,x.g.r))-Math.round(Rosa.oggi(x.g,x.p,x.l)))}}),
    g:r.g.map(function(g){return vista(W,g,eu,lega,pg)})};
}
/* quanto dubbio resta sul valore di un giocatore rispetto alla stima pubblica (deciso dall'utente): dipende solo da quanto si spende in osservatori. W.mio.mer.os = {l: livello pagato per questa stagione, d: livello per la prossima}.
   Dei propri si sa di più, ma non il numero esatto: nemmeno chi li allena lo conosce */
var PRECISI=[1,.85,.7,.55,.4,.2,0]; /* all'ultimo livello si vede il valore esatto */
function precisione(W){if(W&&!W.mio)return 0;var o=W&&W.mio&&W.mio.mer&&W.mio.mer.os;return PRECISI[o?o.l:0]}
function noto(W,g){return .6*precisione(W)}
/* di quanto il valore mostrato si scosta da quello vero: sposta insieme tutti i numeri di quel giocatore, così i confronti tra i posti restano giusti */
function scosta(W,g){return Mercato.stima(g,noto(W,g)).v-g.v}
/* un giocatore come lo mostra la pagina, con la stima al posto del valore vero */
function vista(W,g,eu,lega,pg){var k=noto(W,g),q=Mercato.stima(g,k);return {id:g.id,n:g.n,naz:g.naz,eta:g.eta,r:g.r,r2:g.r2||"",l:g.l||"",v:q.v,euro:Mercato.valore(g),spinta:Mercato.spinta(g),panca:Math.round(100*Mercato.panca(g)),cre:g.w===undefined?0:g.v-g.w,a:Mercato.carte(g,q,k),oggi:Math.round(Rosa.oggi(g,g.r))+q.v-g.v,cond:Rosa.condizione(g),morale:g.m,umore:Rosa.parolaMorale(g.m),
      media:Rosa.mediaVoto(g),pres:g.s?g.s[0]:0,gol:g.s?g.s[2]:0,mom:g.s&&g.s[4]||0,ass:g.s&&g.s[3]||0,porta:g.r==="P"?(g.p||[0,0,0,0]).slice():null,gialli:g.y||0,rossi:g.x||0,gare:g.t?g.t[0]:0,min:g.t?g.t[1]:0,rec:g.t?g.t[2]:0,forma:g.s&&g.e&&g.e[0]>=1?g.e[1]/g.e[0]:null,diffida:!!lega&&Rosa.diffidato(g,lega,pg),squal:g.q||0,stop:Rosa.settimaneFuori(g),abile:abile(g,eu),z:g.z||0}}

/* ---- una squadra in campo ---- */
/* formazione e forza del giorno, calcolate alla vigilia e usate una volta sola quando si gioca */
var oggi_=new WeakMap();
function calcola(rosa,eu){var f=aMano(rosa,eu)||Rosa.migliorFormazione(rosa,rosa.o,undefined,eu);return {f:f,x:conAffiatamento(rosa,f)}}
function conAffiatamento(rosa,f){var x=Rosa.forzaDa(f),d=STONATI*(1-affiatamento(rosa,f.modulo)/100);x.attAbs-=d;x.difAbs-=d;return x}
function schiera(rosa,r,eu){
  var y=oggi_.get(rosa)||calcola(rosa,eu),f=y.f,x=y.x;oggi_.delete(rosa);
  var S={n:rosa.n,m:f.modulo,t:f.t.map(function(y){return [y.g.id,y.p,0,y.l]}),u:[],r:CAMBI,s:[0,0],f0:[Math.round(1e3*x.attAbs)/1e3,Math.round(1e3*x.difAbs)/1e3],
    k:+(STONATI*(1-affiatamento(rosa,f.modulo)/100)).toFixed(3),
    q:QUANDO.map(function(q){return Math.round(1e4*(q[0]+(q[1]-q[0])*r()))/1e4})};
  if(eu)S.eu=1;return S;
}
/* punti di livello persi fin qui da chi gioca dal tempo da */
/* nelle serie più basse i valori sono stretti (San Marino 8-15): lì la stanchezza toglie meno punti, come già fa Rosa.stanchezza prima della partita. Da 30 in su pesa intera */
var PESI_ST=null;
function pesoSt(g){if(!PESI_ST){PESI_ST=[];for(var i=0;i<=100;i++)PESI_ST.push(Math.min(1,Rosa.PEN(i)/.44))}var v=g.v===undefined?Rosa.valore(g):g.v;return PESI_ST[Math.max(0,Math.min(100,Math.round(v)||0))]}
function fiato(g,da,t){var q=(min(t)-min(da))/Stat.DUR;return pesoSt(g)*STANCO*Math.max(0,Rosa.sforzo(g)*q-RITARDO)}
function tipico(t){return TIPICO*STANCO*Math.max(0,22*min(t)/Stat.DUR-RITARDO)}
function formazione(I,S,t){var k=tipico(t);return {modulo:S.m,t:S.t.map(function(x){return {g:I[x[0]],p:x[1],l:x[3],k:x[1]==="P"?0:fiato(I[x[0]],x[2],t)-k*pesoSt(I[x[0]])}})}}
/* di quanto sono cambiati attacco e difesa rispetto all'inizio, in punti interni. In dieci è già dentro Rosa.forzaDa */
function scarti(I,S,t){
  if(!S)return [0,0];var x=Rosa.forzaDa(formazione(I,S,t)),z=S.k||0;
  return [x.attAbs-z-S.f0[0]+PESO_FORMA*40*S.s[0]/11,x.difAbs-z-S.f0[1]+PESO_FORMA*40*S.s[1]/11];
}
/* chi c'è adesso al posto di id: lui, o chi è entrato per lui; null se quel posto è vuoto */
function alPosto(S,id){for(var n=0;n<30;n++){if(cera(S.t,id))return id;var u=S.u.filter(function(x){return x[0]===id})[0];if(!u||!u[4])return null;id=u[4]}return null}
function cera(l,id){for(var i=0;i<l.length;i++)if(l[i][0]===id)return true;return false}
function panchina(rosa,S){var o=[],i,g;for(i=0;i<rosa.g.length;i++){g=rosa.g[i];if(abile(g,S.eu)&&!cera(S.t,g.id)&&!cera(S.u,g.id))o.push(g)}return o}
function freschi(B){return B.filter(function(g){return Rosa.condizione(g)>=FRESCO})}
function togli(S,i,t){var x=S.t[i];S.u.push([x[0],x[1],x[2],t,""]);S.t.splice(i,1)}
/* cambio: esce il posto i, entra g in posizione p. L'assetto lo aggiorna chi chiama (sistema) */
function cambia(S,i,g,p,t){
  var x=S.t[i];S.u.push([x[0],x[1],x[2],t,g.id]);S.t[i]=[g.id,p,t,x[3]];S.r--;
  return {e:x[0],g:g.id};
}
/* dopo che un uomo è passato per scelta dal reparto da al reparto a. m = modulo che ne esce; se manca si cerca tra quelli esistenti, e se non c'è
   (per esempio 4-2-4) resta il modulo di prima e S.s segna di quanto l'assetto se ne scosta. Con il modulo nuovo ognuno prende il suo lato */
function reparti(S){return {D:conta(S,"D"),C:conta(S,"C"),A:conta(S,"A")}}
function sistema(I,S,da,a,m){
  /* più moduli con gli stessi reparti: resta quello in corso, poi quello di partenza, poi il classico */
  if(!m){var k=reparti(S);m=[S.m,S.m0].concat(Object.keys(Rosa.MODULI)).filter(function(x){return x&&lontano(k,Rosa.MODULI[x])===0})[0]}
  if(!m){S.s[0]=+(S.s[0]+Rosa.PA[a]-Rosa.PA[da]).toFixed(2);S.s[1]=+(S.s[1]+Rosa.PD[a]-Rosa.PD[da]).toFixed(2);return}
  S.m=m;S.s=[0,0];
  ["D","C","A"].forEach(function(r){var l=S.t.filter(function(x){return x[1]===r}),P=Rosa.POSTI[m].filter(function(x){return x.p===r});if(l.length>P.length)return;
    Rosa.assegna(l.map(function(x){return I[x[0]]}),P).forEach(function(g,i){if(g)l.forEach(function(x){if(x[0]===g.id)x[3]=P[i].l})})});
}
/* quanti uomini stanno in reparti diversi tra due assetti, contati due volte */
/* quanto rende g nel reparto p del modulo m, nel posto migliore per lui */
function inModulo(g,m,p){return Rosa.POSTI[m].reduce(function(b,x){return x.p===p?Math.max(b,Rosa.oggi(g,p,x.l)):b},-1e9)}
function lontano(a,b){return Math.abs(a.D-b.D)+Math.abs(a.C-b.C)+Math.abs(a.A-b.A)}
/* modulo con cui la squadra è scesa in campo */
function partenza(rosa){return rosa.f?rosa.f.m:rosa.o||rosa.modulo}
/* rosa.o = modulo scelto dall'allenatore del computer per la prossima partita, se non è il solito: ogni squadra ne ha tre, il suo e due alternative che cambiano ogni anno.
   Li ha preparati tutti: niente abitudine da costruire. La squadra dell'utente non ne ha */
var SOLITO=.55, ALTRO=.28; /* quante volte gioca il suo, quante la prima alternativa */
function variaModulo(W,n){
  var R=W.rose[n];delete R.o;if(W.mio&&W.mio.n===n)return;
  var x=World.gen(W,"modulo",n,W.pr)();if(x<SOLITO)return;
  var r=World.gen(W,"moduli",n),a=Rosa.moduloAdatto(R,r,[R.modulo]);R.o=x<SOLITO+ALTRO?a:Rosa.moduloAdatto(R,r,[R.modulo,a]);
}
/* chi cambia reparto restando in campo: il voto resta quello del reparto in cui ha cominciato, così i voti già dati non cambiano */
function ricorda(S,i){if(!S.z)S.z={};if(!S.z[S.t[i][0]])S.z[S.t[i][0]]=S.t[i][1]}
function verso(att){return att==="o"?1:att==="d"?-1:0}
function migliore(l,f){var b=null,m=-1e9;l.forEach(function(x){var v=f(x);if(v>m){m=v;b=x}});return b&&{x:b,v:m}}
function conta(S,p){return S.t.filter(function(x){return x[1]===p}).length}

/* il cambio uomo per uomo più utile adesso, tra i panchinari B: {i, g, p, v: punti guadagnati} o null */
function stanco(I,S,t,o,B){
  var v=verso(o.att),b=null,visti={},i; /* chi può entrare: del reparto, o con quello come secondo reparto. Il migliore per ogni posto si cerca una volta sola */
  for(i=0;i<S.t.length;i++){var y=S.t[i],p=y[1];if(p==="P"||y[2]>0)continue;
    var z=visti[p+y[3]];if(!z){z=visti[p+y[3]]={g:null,x:-1e9};B.forEach(function(q){if(!Rosa.sa(q,p,y[3]))return;var x=adatto(I,q,p,v,y[3]);if(x>z.x){z.g=q;z.x=x}})}
    if(!z.g)continue;
    var g=I[y[0]],d=z.x-(adatto(I,g,p,v,y[3])-fiato(g,y[2],t))+(o.am&&o.am[y[0]]?1.5:0)+(Math.abs(o.d)>2?2.5:0);
    if(!b||d>b.v)b={i:i,g:z.g,p:p,v:d}}
  return b;
}
/* ---- cambi ordinari ----
   Uomo per uomo nello stesso ruolo: esce chi è più stanco rispetto a chi può entrare. Prima gli ammoniti e, a partita chiusa, un po' tutti.
   A parità, chi entra è più offensivo o più difensivo secondo l'atteggiamento. o = {k: quale momento, d: scarto, att, am: {id ammoniti}, tieni: cambi da lasciare} */
function ordinari(rosa,I,S,t,o){
  var fatti=[],B,n;
  if(S.r<=(o.tieni||0))return fatti;
  B=freschi(panchina(rosa,S));
  for(n=0;n<2&&S.r>(o.tieni||0);n++){
    var x=stanco(I,S,t,o,B);if(!x||x.v<SOGLIE[o.k])break;
    fatti.push(cambia(S,x.i,x.g,x.p,t));B.splice(B.indexOf(x.g),1);
  }
  return fatti;
}
/* mossa che segue la scelta di gioco: un uomo cambia reparto e la squadra passa a un modulo esistente, più offensivo per attaccare, più difensivo per difendere,
   verso quello di partenza per l'equilibrio. In dieci l'assetto deve stare dentro il modulo. Mai chi è già entrato.
   chiesto = c'è un utente a cui proporla: se non c'è un cambio adatto va bene anche spostare chi è in campo e sa fare quel reparto, o un uomo per uomo.
   Restituisce {i, g, p, m} oppure null; g assente = si sposta chi è già in campo, m assente = il modulo non cambia */
function tattico(rosa,I,S,t,att,chiesto,am){
  var v=verso(att),K=reparti(S),M=Rosa.MODULI,qui=Rosa.INDOLE[S.m],B=S.r>0?panchina(rosa,S):[],c=[],z=[],mt=mete(rosa,S,att),PIU={DA:2,AD:2,CA:1,AC:1,CD:1,DC:0};
  if(!chiesto)B=freschi(B);
  mt.forEach(function(m){["D","C","A"].forEach(function(da){["D","C","A"].forEach(function(a){
    if(da===a||K[a]+1>M[m][a])return;var n={D:K.D,C:K.C,A:K.A};n[da]--;n[a]++;if(n.D>M[m].D||n.C>M[m].C||n.A>M[m].A||n[da]<{D:3,C:2,A:1}[da])return;
    S.t.forEach(function(x,i){if(x[1]!==da)return;var g=I[x[0]],f=fiato(g,x[2],t),q=Rosa.oggi(g,da,x[3])-f,piu=PIU[da+a]-.1*Math.abs(Rosa.INDOLE[m]-qui);
      if(!x[2])B.forEach(function(b){if(b.r===a||b.r2===a)c.push({i:i,g:b,p:a,m:m,v:inModulo(b,m,a)-q+piu})});
      if(g.r===a||g.r2===a)z.push({i:i,p:a,m:m,v:inModulo(g,m,a)-f-q+piu})})})})});
  function valore(y){return y.v}
  var b=migliore(c,valore);if(b&&b.v>-5)return b.x;if(!chiesto)return null;
  var d=migliore(z,valore);if(d&&d.v>-3)return d.x;if(b&&b.v>(v?-10:-15))return b.x; /* a chi decide si propone anche un panchinaro più debole, soprattutto per tornare al modulo di partenza: vede i valori e può dire di no */
  d=S.r>0&&t>.1?stanco(I,S,t,{att:att,am:am,d:0},B):null;return d&&d.v>-5?d:null;
}
/* S.mm = [[t, modulo]]: i moduli presi a partita in corso; S.m0 quello di partenza. Due passi della stessa mossa contano una volta */
function moduloNuovo(S,era,t){if(S.m===era||t<=0)return;if(!S.mm){S.mm=[];S.m0=era}var u=S.mm[S.mm.length-1];if(u&&u[0]===t)S.mm.pop();if(S.mm.length<30)S.mm.push([t,S.m])}
/* ---- lo staff dell'utente (staff.js) ----
   Un solo giudizio per i cambi automatici e per le proposte. Le squadre del computer usano ancora ordinari e tattico */
var STAFF=1; /* 0 = lo staff di prima anche per l'utente: serve solo ai confronti */
var CONTROLLI=[.18,.32,.449,.498,.552,.605,.663,.722,.78,.838,.896,.95], CONTROLLI2=[1.002,1.06,1.12,1.18,1.25]; /* quando lo staff ci pensa: ogni 5 minuti dalla ripresa; prima dell'intervallo cambia solo in dieci o se l'utente lo ha chiesto */
/* moduli dove si può andare con l'atteggiamento att: più offensivi, più difensivi, o più vicini a quello di partenza */
/* per attaccare: una punta in più o un difensore in meno, mai una punta in meno né un difensore in più (dall'utente, 26 dicembre 2026) */
function avanza(da,a){return a.A>=da.A&&a.D<=da.D&&(a.A>da.A||a.D<da.D)}
function mete(rosa,S,att){var v=verso(att),M=Rosa.MODULI,suo=partenza(rosa),casa=M[suo],qui=Rosa.INDOLE[S.m];
  return Object.keys(M).filter(function(m){return m===S.m?!v&&(S.s[0]||S.s[1]):v?(Rosa.INDOLE[m]-qui)*v>0&&(v<0||avanza(M[S.m],M[m])):lontano(M[m],casa)<lontano(M[S.m],casa)&&(m===suo||lontano(M[m],casa)>0)})} /* tornando a casa si torna al modulo di partenza, non a uno con gli stessi reparti */
/* il quadro della partita per Staff.decidi. x = {ATT, cpu(d,t), poi, voto(id), linee} da Carriera */
function quadro(W,v,c,t,att,x){
  var S=v.campo[c],A=v.campo[c==="h"?"a":"h"],rosa=rosaGara(W,S.n),I=indice(rosa),io=c==="h",u=v.sup,m=u||v.st,k=u?3:1,s=io?1:-1,e=v.eu,an=e&&e.and||[0,0],pq=S.t.reduce(function(a,x){return a+pesoSt(I[x[0]])},0)/Math.max(1,S.t.length);
  return {S:S,I:I,B:panchina(rosa,S).filter(function(g){return g.r!=="P"}),t:t,fine:u?4/3:1,META:FINE[2],d:s*(m.gh-m.ga),prima:s*(an[0]-an[1]+(u?v.st.gh-v.st.ga:0)),
    coppa:!e||/^(FC|G\d)$/.test(e.t)?"":e.leg===1?"andata":"secca",pari:e&&e.pz?(io?3:0):1.5,lm:k*(io?m.lh:m.la),ls:k*(io?m.la:m.lh),q:u?0:s*v.st.q,
    avv:A?scarti(indice(rosaGara(W,A.n)),A,t):[0,0],att:att,ATT:x.ATT,cpu:x.cpu,poi:x.poi||0,voto:x.voto,linee:x.linee||{},attese:function(T,a){var l=((v.umo&&v.umo[c])||[]).slice(),b=l[l.length-1];if(a&&(b?b[1]!==a:a!=="e"))l.push([t,a]);var L=Effetti.lista(scelte(W,v,c,1,T,l));return function(z){return Effetti.somma(L,z)}},am:ammoniti(v,c),
    scontro:function(q){return A?scontro(q,A.m):0},fiato:fiato,tipico:function(t){return pq*tipico(t)},min:min,
    forza:function(T){var y=Rosa.forzaDa({modulo:T.m,t:T.t.map(function(z){return {g:I[z[0]],p:z[1],l:z[3]}})}),z=T.k||0;return [y.attAbs-z-S.f0[0]+PESO_FORMA*40*T.s[0]/11,y.difAbs-z-S.f0[1]+PESO_FORMA*40*T.s[1]/11]},
    fai:function(l,t){var T=ricalca(S);l.forEach(function(y){esegui(I,T,y,t)});return T}};
}
function ricalca(S){var o={},k;for(k in S)o[k]=S[k];o.t=S.t.map(function(x){return x.slice()});o.u=S.u.slice();o.s=S.s.slice();if(S.mm)o.mm=S.mm.slice();if(S.z){o.z={};for(k in S.z)o.z[k]=S.z[k]}return o}
/* cambi automatici: uno alla volta, finché ce n'è uno che rende. solo = nessuno segue la partita: può cambiare anche il modulo, nel verso dell'atteggiamento */
function automatici(W,v,c,t,att,x,solo){
  var S=v.campo[c],I=indice(rosaGara(W,S.n)),n,o,b;
  for(n=0;n<3;n++){
    o=quadro(W,v,c,t,att,x);var L=o.linee,R=rosaGara(W,S.n),d=o.d+o.prima,preme=t>=FINE[3]-1e-9&&(L.sotto&&d<0||L.avanti&&d>0);
    if(!(preme&&d<0))o.B=freschi(o.B); /* per rimontare si chiede anche a chi doveva riposare */
    o.tieni=L.tieni&&t<.83?1:0;o.mete=L.fisso||t<FINE[2]?[]:preme?mete(R,S,d<0?"o":"d"):solo?mete(R,S,att):[];
    b=Staff.decidi(o);if(!b)return;
    b.l.forEach(function(y){var k=esegui(I,S,y,t);if(k)mostra(v,I,t,c,[k])});
  }
}
/* la mossa che accompagna l'atteggiamento att, o null */
function mossa(W,v,c,t,att,x,chiesto){
  var o=quadro(W,v,c,t,att,x);if(!chiesto)o.B=freschi(o.B);o.chiesto=1;o.mete=o.linee.fisso?[]:mete(rosaGara(W,o.S.n),o.S,att);return Staff.decidi(o);
}
/* esegue la mossa x: restituisce il cambio {e, g}, o null se nessuno entra */
function esegui(I,S,x,t){
  var da=S.t[x.i][1],k=null,era=S.m;if(x.g)k=cambia(S,x.i,x.g,x.p,t);else{ricorda(S,x.i);S.t[x.i][1]=x.p}
  if(x.p!==da)sistema(I,S,da,x.p,x.m);moduloNuovo(S,era,t);return k;
}
/* dopo un rosso o un infortunio senza cambio: ci vuole un portiere e almeno tre difensori */
function ripara(rosa,I,S,t){
  var fatti=[],B,i,m,k;
  function peggiore(ruoli){var b=migliore(S.t.map(function(x,i){return i}).filter(function(i){return ruoli.indexOf(S.t[i][1])>=0}),function(i){return -Rosa.oggi(I[S.t[i][0]],S.t[i][1])+fiato(I[S.t[i][0]],S.t[i][2],t)});return b?b.x:-1}
  if(!conta(S,"P")){
    B=panchina(rosa,S).filter(function(g){return g.r==="P"});i=peggiore(conta(S,"A")>1?["A"]:["C","A"]);if(i<0)i=0;
    if(S.r>0&&B.length){m=migliore(B,function(g){return Rosa.oggi(g,"P")});fatti.push(cambia(S,i,m.x,"P",t))}
    else{ricorda(S,i);S.t[i]=[S.t[i][0],"P",S.t[i][2],"C"];fatti.push({porta:S.t[i][0]})} /* un giocatore di movimento tra i pali */
  }
  if(conta(S,"D")<3&&S.r>0){
    B=panchina(rosa,S).filter(function(g){return g.r==="D"});k=conta(S,"A")>1?["A"]:["C"];i=peggiore(k);
    if(B.length&&i>=0){m=migliore(B,function(g){return Rosa.oggi(g,"D")});fatti.push(cambia(S,i,m.x,"D",t))}
  }
  return fatti;
}
/* infortunato fuori: entra il migliore per quel posto; senza cambi si resta in meno */
function esceMale(rosa,I,S,i,t){
  var p=S.t[i][1],l=S.t[i][3],B=panchina(rosa,S).filter(function(g){return (g.r==="P")===(p==="P")});
  if(S.r>0&&B.length)return [cambia(S,i,migliore(B,function(g){return Rosa.oggi(g,p,l)}).x,p,t)];
  togli(S,i,t);return ripara(rosa,I,S,t);
}
/* minuti giocati, in parti di 90' */
function parte(da,a){return Math.round(1e3*Math.max(.01,(min(a)-min(da))/Stat.DUR))/1e3}
function giocato(S,fine){var o={},i;for(i=0;i<S.u.length;i++)o[S.u[i][0]]=parte(S.u[i][2],S.u[i][3]);for(i=0;i<S.t.length;i++)o[S.t[i][0]]=parte(S.t[i][2],fine);return o}
/* lavoro dei portieri: p.sub = gol subiti [{m: minuto, pap: vero se papera}], p.par = minuti delle parate. Restituisce {id: {gs, par, pap, d, att}} */
function porta(S,I,p){
  var o={};S.u.concat(S.t).forEach(function(x,i){
    if(x[1]!=="P"||I[x[0]].r!=="P")return;var da=min(x[2]),a=min(i<S.u.length?x[3]:p.fine),d=(a-da)/Stat.DUR;function qui(m){return (m>da||!da)&&m<=a+1e-6}
    var g=p.sub.filter(function(y){return qui(y.m)});o[x[0]]={gs:g.length,pap:g.filter(function(y){return y.pap}).length,par:p.par.filter(qui).length,d:d,att:Stat.parate(p.ls,p.lf)*d}});
  return o;
}
/* ---- minuti e palloni recuperati (chiesti dall'utente il 24 dicembre 2026) ----
   g.t = [presenze anche brevi, minuti, recuperi] della stagione, coppe comprese. I recuperi non esistono nella partita: si ricostruiscono a gara finita, come le parate, e non cambiano nulla.
   Dipendono da minuti e posto in campo (BASE per 90'), da Difesa, Fisico e Velocità rispetto al livello dell'avversaria, da quanto ci si aspettava che questa attaccasse (ls) e, poco, dal voto senza gol e assist: lì dentro ci sono già risultato, gol subiti e giornata */
var RECUPERI={BASE:{D:5.5,C:5,A:4},QUAL:.08,PRESS:.3,VOTO:.08};
function recuperi(g,pos,d,p,voto,r){
  var R=RECUPERI,q=.6*g.a[1]+.2*g.a[6]+.2*g.a[5]-Rosa.LIV(p.avv)/5,n=0,a=0;
  p.gol.forEach(function(x){if(x===g.id)n++});p.as.forEach(function(x){if(x===g.id)a++});
  var v=voto===undefined?0:lim(voto-(n?.35+n:0)-.6*a-6,-2.5,2.5);
  return Stat.pois((R.BASE[pos]||R.BASE.D)*d*Math.exp(lim(R.QUAL*q,-1,.6)+R.VOTO*v)*Math.pow(lim(p.ls/1.35,.3,3),R.PRESS),r);
}
function segnaMinuti(g,pos,d,p,voto,r){var t=g.t||[0,0,0];g.t=[t[0]+1,t[1]+Math.max(1,Math.round(90*d)),t[2]+(g.r==="P"?0:recuperi(g,pos,d,p,voto,r))]}
/* fine partita per una rosa: voti, morale, squalifiche, fatica e infortuni.
   p = {gf, gs, lf, ls, avv, gol:[id], as:[id di chi ha servito], sub e par (vedi porta), es:[id], am:[id], inf: {id:settimane} o undefined, fine, lega: solo in campionato, pg} */
function registra(rosa,S,p,r){
  var q=giocato(S,p.fine),I=indice(rosa),ids=[],f={t:[]},K=porta(S,I,p);
  S.u.concat(S.t).forEach(function(x){var id=x[0];ids.push(id);if(q[id]>=.2||p.gol.indexOf(id)>=0||p.as.indexOf(id)>=0||p.es.indexOf(id)>=0)f.t.push({g:I[id],p:x[1]})}); /* sotto i 18 minuti niente voto */
  var voti=p.voti?Rosa.segnaVoti(rosa,p.voti,p.gol,p.as,!!p.lega):Rosa.daiVoti(f,{gf:p.gf,gs:p.gs,lf:p.lf,ls:p.ls,marcatori:p.gol,assist:p.as,porta:K,espulsi:p.es,avv:p.avv,fini:p.fini={},lega:!!p.lega},r);
  for(var k in K)Rosa.segnaPorta(I[k],K[k],!!p.lega);
  S.u.concat(S.t).forEach(function(x){if(I[x[0]])segnaMinuti(I[x[0]],x[1],q[x[0]],p,voti[x[0]],r)});
  abitua(rosa,partenza(rosa)); /* conta il modulo preparato, non quelli presi a partita in corso */
  Rosa.aggiornaMorale(rosa,{punti:p.gf>p.gs?3:p.gf===p.gs?1:0,attesi:Rosa.puntiAttesi(p.lf,p.ls),titolari:ids,voti:voti});
  p.es.forEach(function(id){if(I[id])I[id].x=(I[id].x||0)+1}); /* espulsioni della stagione, coppe comprese */
  var sq=p.lega?Rosa.squalifiche(rosa,{espulsi:p.es,ammoniti:p.am,lega:p.lega,pg:p.pg},r):{};
  return {voti:voti,sv:ids.filter(function(id){return !(id in voti)}),porta:K,squal:sq,inf:Rosa.fatica(rosa,q,r,p.inf)};
}

/* ---- partita a tratti (W.live) ---- */
function lati(v){return [["h",v.campo&&v.campo.h],["a",v.campo&&v.campo.a]]}
/* lega = id della lega per la frequenza dei cartellini, "eu" in coppa */
function entra(W,v,h,a,lega,gen){
  var r=gen("campo"),c=[["h",rosaGara(W,h)],["a",rosaGara(W,a)]];v.campo={h:null,a:null};v.rossi=[];v.gialli=[];v.inf=[];
  c.forEach(function(x){if(!x[1])return;var S=v.campo[x[0]]=schiera(x[1],r,lega==="eu"?1:0);if(STAFF&&W.mio&&W.mio.n===S.n)S.q=CONTROLLI.slice();var f=formazione(indice(x[1]),S,0);
    Rosa.espulsioni(f,lega,r).forEach(function(y){v.rossi.push({t:y.t,c:x[0],g:y.id,u:y.u})});
    Rosa.ammonizioni(f,lega,r,true).forEach(function(y){v.gialli.push({t:y.t,c:x[0],g:y.id})});
    Rosa.infortuni(f,r).forEach(function(y){v.inf.push({t:y.t,c:x[0],g:y.id,s:y.s})})});
  ordina(v);
}
function ordina(v){[v.rossi,v.gialli,v.inf].forEach(function(l){l.sort(function(a,b){return a.t-b.t})})}
/* supplementari: un cambio in più e i cartellini di mezz'ora */
function supplementari(W,v,gen){
  if(!v.campo)return; /* partita salvata prima delle rose */
  var r=gen("campo2");
  lati(v).forEach(function(x){var S=x[1];if(!S)return;S.r++;var f=formazione(indice(rosaGara(W,S.n)),S,1);
    Rosa.espulsioni(f,"eu",r).forEach(function(y){if(r()<1/3&&v.rossi.length<8)v.rossi.push({t:+(1+y.t/3).toFixed(4),c:x[0],g:y.id,u:y.u})});
    Rosa.ammonizioni(f,"eu",r,true).forEach(function(y){if(r()<1/3)v.gialli.push({t:+(1+y.t/3).toFixed(4),c:x[0],g:y.id})});S.q=[+(1.02+.12*r()).toFixed(4),+(1.18+.1*r()).toFixed(4)];if(STAFF&&W.mio&&W.mio.n===S.n)S.q=CONTROLLI2.slice()});
  ordina(v);
}
/* moltiplicatori [casa, ospiti] dei ritmi di gol al tempo t */
function effetti(W,v,t){
  if(!v.campo)return [1,1];
  var d=lati(v).map(function(x){if(!x[1])return [0,0];var I=indice(rosaGara(W,x[1].n)),s=scarti(I,x[1],t),e=nascosti(W,v,x[0],t,I);return [s[0]+e[0],s[1]+e[1]]});
  var z=v.campo.h&&v.campo.a?scontro(v.campo.h.m,v.campo.a.m):0;
  return [Math.exp((d[0][0]-d[1][1]+z)/40),Math.exp((d[1][0]-d[0][1]-z)/40)];
}
/* ---- effetti delle scelte e giornata dei singoli (effetti.js, docs/STAFF.md), uguali per le due squadre ---- */
function scartoA(v,c,t){var d=0;v.ev.forEach(function(e){if(e.k==="gol"&&e.t<t)d+=e.c===c?1:-1});var a=v.eu&&v.eu.and;return d+(a?(a[0]-a[1])*(c==="h"?1:-1):0)}
function semi(W,v){var k=(v.eu?"eu"+v.eu.c:v.id)+"/"+v.g;return function(x){return World.gen(W,k,x)}}
function giorno_(W,v,c,id){return Rosa.gauss(semi(W,v)("giornata"+c+id))}
/* quadro per Effetti.lista. medio = valori attesi invece di quelli estratti; S = squadra ipotetica */
function scelte(W,v,c,medio,S,att){
  S=S||v.campo[c];var A=v.campo[c==="h"?"a":"h"],rosa=rosaGara(W,S.n),mio=W.mio&&W.mio.n===S.n,due=null,d=0,g=semi(W,v),f=Math.log(v.st.lh/v.st.la)*(c==="h"?1:-1);
  v.ev.forEach(function(e){if(e.k==="gol"){d+=e.c===c?1:-1;if(d===2&&due===null)due=e.t}});
  return {I:indice(rosa),S:S,scarto:function(t){return scartoA(v,c,t)},att:att||(v.umo&&v.umo[c]),linee:mio?W.mio.regole:{},gen:medio?null:function(k){return g(c+k)},fine:v.sup?4/3:1,
    da:S.m0||partenza(rosa),intesa:function(m){return affiatamento(rosa,m)},contro:function(m){return A?scontro(m,A.m):0},forte:f,due:due};
}
/* punti interni [attacco, difesa]. Le onde si rifanno solo se cambia qualcosa */
var onde=new WeakMap();
function nascosti(W,v,c,t,I){
  var S=v.campo[c],m=onde.get(v)||{},k=[S.u.length,S.t.map(function(x){return x[0]}).join(),(S.mm||[]).length,v.umo?v.umo[c].length:0,v.ev.length].join("|"),o=m[c];
  if(!o||o.k!==k){
    var L=Effetti.lista(scelte(W,v,c)),z=[0,0];
    S.t.forEach(function(x){if(x[1]==="P")return;var g=I[x[0]],q=Effetti.giornata(g,giorno_(W,v,c,x[0]));z[0]+=q*Rosa.PA[x[1]]/11/.3;z[1]+=q*Rosa.PD[x[1]]/11/.3});
    o=m[c]={k:k,L:L,z:z};onde.set(v,m)}
  var e=Effetti.somma(o.L,t);return [e[0]+o.z[0],e[1]+o.z[1]];
}
/* atteggiamenti presi nella partita: v.umo = {h: [[t, atteggiamento]], a} */
function segnaAtt(v,c,t,att){
  if(!v.umo)v.umo={h:[],a:[]};var l=v.umo[c],u=l[l.length-1];if(u?u[1]===att:att==="e")return;
  if(u&&u[0]===t)l.pop();if(l.length<40)l.push([t,att]);
}
/* prossimo fatto da trattare entro lim: rosso possibile, infortunio, momento dei cambi */
function prossimo(v,fine){
  if(!v.campo)return null;var b=null;
  function prova(t,k,x,c){if(t<=fine&&(!b||t<b.t))b={t:t,k:k,x:x,c:c}}
  v.rossi.forEach(function(x){if(!x.ok)prova(x.t,"rosso",x,x.c)});
  v.inf.forEach(function(x){if(!x.ok)prova(x.t,"inf",x,x.c)});
  lati(v).forEach(function(x){if(x[1]&&x[1].q.length)prova(x[1].q[0],"cambi",null,x[0])});
  return b;
}
function evento(v,I,t,k,c,id,altro){var e={t:t,k:k,c:c,g:id,n:I[id].n};if(altro){e.e=altro;e.x=I[altro].n}v.ev.push(e)}
/* por = 1: entra il portiere di riserva al posto di un giocatore di movimento, perché il titolare è uscito senza essere sostituito. "porta" = un giocatore di movimento va tra i pali */
function mostra(v,I,t,c,l){l.forEach(function(x){if(x.porta)return evento(v,I,t,"porta",c,x.porta);evento(v,I,t,"cambio",c,x.g,x.e);if(I[x.g].r==="P"&&I[x.e].r!=="P")v.ev[v.ev.length-1].por=1})}
function ammoniti(v,c){var o={};v.gialli.forEach(function(x){if(x.ok===1&&x.c===c)o[x.g]=1});return o}
/* esegue il fatto x al tempo t. d = vantaggio di casa, att = {h, a} atteggiamenti, mia = lato dell'utente. Vero se la partita si ferma */
function fatto(W,v,x,t,d,att,mia,z){
  var S=v.campo[x.c],rosa=rosaGara(W,S.n),I=indice(rosa),s=x.c==="h"?d:-d,chi,i;
  if(x.k==="cambi"){var k=t>1?2:3-S.q.length;S.q.shift();if(mia==="-"+x.c)return false;
    if(STAFF&&z&&z.c===x.c){automatici(W,v,x.c,t,att[x.c],z,mia==="");return false}
    mostra(v,I,t,x.c,ordinari(rosa,I,S,t,{k:k,d:s,att:att[x.c],am:ammoniti(v,x.c),tieni:x.c===mia&&k<2?1:0}));return false} /* all'utente resta un cambio per quando decide lui; mia = "" se li fa tutti il gioco, "-" + lato se li fa tutti lui */
  chi=x.k==="rosso"?alPosto(S,x.x.g):x.x.g;i=-1;S.t.forEach(function(y,j){if(y[0]===chi)i=j});
  if(i<0||x.k==="rosso"&&!Rosa.scatta(x.x,s)){x.x.ok=-1;return false}
  x.x.ok=1;x.x.g=chi;
  if(x.k==="rosso"){evento(v,I,t,"rosso",x.c,chi);togli(S,i,t);mostra(v,I,t,x.c,ripara(rosa,I,S,t));return true}
  evento(v,I,t,"infortunio",x.c,chi);mostra(v,I,t,x.c,esceMale(rosa,I,S,i,t));return false;
}
/* gialli fino al tempo t: nessuna pausa. Se il giocatore è già uscito, il giallo tocca a chi è entrato per lui */
function gialli(W,v,t){
  if(!v.campo)return;
  v.gialli.forEach(function(x){if(x.ok||x.t>t)return;var S=v.campo[x.c],chi=alPosto(S,x.g);if(!chi||ammoniti(v,x.c)[chi]){x.ok=-1;return}
    x.ok=1;x.g=chi;evento(v,indice(rosaGara(W,S.n)),x.t,"giallo",x.c,chi)});
}
/* un gol di c al tempo t: {g, n: chi segna; as, an: chi serve, assenti se è senza assist; pp, pn: il portiere, se è una papera}. Solo per le squadre con una rosa */
function marcatore(W,v,c,t,r){
  var o={},S=v.campo&&v.campo[c],A=v.campo&&v.campo[c==="h"?"a":"h"],I,f,id;
  if(A){I=indice(rosaGara(W,A.n));A.t.forEach(function(x){if(x[1]==="P"&&I[x[0]].r==="P"&&Rosa.papera(I[x[0]],r)){o.pp=x[0];o.pn=I[x[0]].n}})}
  if(S){I=indice(rosaGara(W,S.n));f=formazione(I,S,t);o.g=Rosa.marcatori(f,1,r)[0];o.n=I[o.g].n;if(!o.pp){id=Rosa.assist(f,o.g,r);if(id){o.as=id;o.an=I[id].n}}}
  return o;
}
/* gol subiti e parate del portiere di c nella partita seguita */
function subiti(v,c){return v.ev.filter(function(e){return e.k==="gol"&&e.c!==c}).map(function(e){return {m:min(e.t),pap:!!e.pp}})}
function parati(v,c){return (v.stat?v.stat.ti:[]).filter(function(x){return x.e==="p"&&x.c!==c}).map(function(x){return x.m})}
/* un uomo nel posto y ([id, reparto, dal, lato]) come lo vede l'utente: ruoli e lati suoi, dove gioca, quanto vale lì adesso.
   come = "" nel suo ruolo, "due" nel secondo reparto, "lato" dal lato sbagliato, "fuori" fuori ruolo; meno = punti persi rispetto al suo posto */
function uomo(W,I,S,y,t){
  var g=I[y[0]],o=Rosa.oggi(g,y[1],y[3]);
  return {id:g.id,n:g.n,r:g.r,r2:g.r2||"",l:g.l||"",p:y[1],lp:Rosa.tipo(y[1],y[3])?y[3]:Rosa.latoDi(y[3]),v:Math.round(Rosa.rende(g,y[1],y[3]))+scosta(W,g), /* qualità in quel posto, senza stanchezza: quella la dice la condizione (dall'utente, 26 dicembre 2026) */
    come:Rosa.come(g,y[1],y[3]),cond:Math.round(Math.max(0,Rosa.condizione(g)-(y[2]<t?Rosa.sforzo(g)*(min(t)-min(y[2]))/Stat.DUR:0))),meno:Math.max(0,Math.round(Rosa.oggi(g,g.r)-o))};
}
function copia(S){return JSON.parse(JSON.stringify(S))}
function trovaPosto(S,id){return S.t.filter(function(y){return y[0]===id})[0]}
/* nome del modulo in campo; in dieci, o senza un modulo che corrisponda, gli uomini per reparto */
function assetto(S){return lontano(reparti(S),Rosa.MODULI[S.m])===0?S.m:["D","C","A"].map(function(r){return conta(S,r)}).join("-")}
/* reparto in cui entra g per chi gioca nel reparto q: lo stesso se è anche il suo o se quel reparto è al minimo, altrimenti il suo */
var MINIMI={D:3,C:2,A:1};
function dove(S,q,g,l){return Rosa.sa(g,q,l)||conta(S,q)<=MINIMI[q]?q:g.r}
/* chi può entrare per esce, ognuno provato su una copia: {esce, entra: [uomo + modulo {da, a} se cambia]} */
function candidati(W,v,c,t,esce){
  var S=v.campo&&v.campo[c],y=S&&trovaPosto(S,esce);if(!y)return null;var rosa=rosaGara(W,S.n),I=indice(rosa),q=y[1],i=S.t.indexOf(y);
  return {esce:uomo(W,I,S,y,t),entra:panchina(rosa,S).filter(function(g){return (g.r==="P")===(q==="P")}).map(function(g){
    var T=copia(S),p=dove(S,q,g,y[3]),o;cambia(T,i,g,p,t);if(p!==q)sistema(I,T,q,p);o=uomo(W,I,T,trovaPosto(T,g.id),t);if(p!==q)o.modulo={da:assetto(S),a:assetto(T)};return o})};
}
/* mossa suggerita alla squadra dell'utente se passa all'atteggiamento att, senza farla, o null:
   {esce, entra: uomo (vedi sopra), modulo:{da,a}}; modulo assente se non cambia. {modulo, sposta: uomo + da, prima = valore di adesso} se basta spostare chi è già in campo */
function proposta(W,v,c,t,att,z){
  var S=v.campo&&v.campo[c];if(!S)return null;if(STAFF&&z)return consiglio(W,v,c,t,att,z);var rosa=rosaGara(W,S.n),I=indice(rosa),x=tattico(rosa,I,S,t,att,true,ammoniti(v,c));if(!x)return null;
  var y=S.t[x.i],e=I[y[0]],o={};
  var T=copia(S),ora=uomo(W,I,S,y,t);esegui(I,T,x,t);
  if(x.g){o.esce=ora;o.entra=uomo(W,I,T,trovaPosto(T,x.g.id),t)}
  else{o.sposta=uomo(W,I,T,trovaPosto(T,e.id),t);o.sposta.da=y[1];o.sposta.prima=ora.v}
  if(x.p!==y[1])o.modulo={da:assetto(S),a:assetto(T)};return o; /* in dieci sono gli uomini veri, per esempio 4-3-2 */
}
/* come proposta, con lo staff nuovo: in più altri = [{esce, entra}] se i cambi sono due, perche = il motivo in poche parole, guadagno = punti di classifica attesi */
function consiglio(W,v,c,t,att,z){
  var b=mossa(W,v,c,t,att,z,true);if(!b)return null;var S=v.campo[c],I=indice(rosaGara(W,S.n)),T=b.S,o={perche:b.perche,guadagno:b.v},L=[];
  b.l.forEach(function(x){var y=S.t[x.i],ora=uomo(W,I,S,y,t);if(x.g)L.push({esce:ora,entra:uomo(W,I,T,trovaPosto(T,x.g.id),t)});else{o.sposta=uomo(W,I,T,trovaPosto(T,y[0]),t);o.sposta.da=y[1];o.sposta.prima=ora.v}});
  if(L.length){o.esce=L[0].esce;o.entra=L[0].entra;if(L.length>1)o.altri=L.slice(1)}
  if(assetto(S)!==assetto(T))o.modulo={da:assetto(S),a:assetto(T)};return o;
}
/* che cosa farebbe lo staff adesso, atteggiamento compreso: {att, v: punti attesi in più rispetto a continuare così, mossa: come consiglio, o null, valori: {e, o, d}} */
function indirizzo(W,v,c,t,att,z){
  if(!v.campo||!v.campo[c])return null;var ora=Staff.punti(quadro(W,v,c,t,att,z),att),b=null,V={};
  ["e","o","d"].forEach(function(a){var m=consiglio(W,v,c,t,a,z),x=Staff.punti(quadro(W,v,c,t,a,z),a)+(m?m.guadagno:0)-ora;V[a]=x;if(!b||x>b.v)b={att:a,v:x,mossa:m}});
  b.valori=V;return b;
}
/* z = dati di Carriera per lo staff dell'utente; assente per le squadre del computer */
function tattica(W,v,c,t,att,chiesto,z){
  var S=v.campo&&v.campo[c];if(!S)return false;
  if(STAFF&&z){var b=mossa(W,v,c,t,att,z,chiesto),J=indice(rosaGara(W,S.n));if(!b)return false;b.l.forEach(function(y){var q=esegui(J,S,y,t);if(q)mostra(v,J,t,c,[q])});return true}
  var rosa=rosaGara(W,S.n),I=indice(rosa),x=tattico(rosa,I,S,t,att,chiesto,ammoniti(v,c));if(!x)return false;
  var k=esegui(I,S,x,t);if(k)mostra(v,I,t,c,[k]);return true;
}
/* chi è in campo e chi può entrare per il lato c al tempo t: {restano, modulo, campo:[{id,n,p,l,v,da,giallo}], panchina:[{id,n,r,r2,l,v}], usciti:[{id,n,da,a}]} */
function distinta(W,v,c,t){
  var S=v.campo&&v.campo[c];if(!S)return null;var rosa=rosaGara(W,S.n),I=indice(rosa),am=ammoniti(v,c);
  return {restano:S.r,modulo:S.m,campo:S.t.map(function(x){var g=I[x[0]];return {id:g.id,n:g.n,p:x[1],l:x[3],v:Math.round(Rosa.oggi(g,x[1],x[3])-fiato(g,x[2],t))+scosta(W,g),da:x[2]?Math.ceil(min(x[2])):0,giallo:!!am[g.id]}}),
    panchina:panchina(rosa,S).map(function(g){return {id:g.id,n:g.n,r:g.r,r2:g.r2||"",l:g.l||"",v:Math.round(Rosa.oggi(g,g.r))+scosta(W,g)}}),usciti:S.u.map(function(x){return {id:x[0],n:I[x[0]].n,da:x[2]?Math.ceil(min(x[2])):0,a:Math.ceil(min(x[3]))}})};
}
/* chi tira i rigori finali, in ordine: chi è in campo alla fine, dal migliore per Tiro, Carattere e Tecnica; il portiere per ultimo. Serve solo a dare un nome ai tiri: l'esito lo decide Carriera.rigori. null senza rosa */
function tiratori(W,v,c){
  var S=v.campo&&v.campo[c];if(!S)return null;var I=indice(rosaGara(W,S.n)),T=Rosa.CAR.indexOf("Tiro"),K=Rosa.CAR.indexOf("Carattere"),N=Rosa.CAR.indexOf("Tecnica");
  function q(x){var a=I[x[0]].a;return x[1]==="P"?-1:.6*a[T]+.25*a[K]+.15*a[N]}
  return S.t.slice().sort(function(x,y){return q(y)-q(x)}).map(function(x){return I[x[0]].n});
}
/* cambio deciso dall'utente. Entra nel reparto di chi esce se è anche il suo; altrimenti nel suo, e l'assetto cambia (minimo 3 difensori, 2 centrocampisti, 1 attaccante). p = reparto voluto, facoltativo.
   Restituisce null se fatto, altrimenti il motivo */
function cambio(W,v,c,t,esce,entra,p){
  var S=v.campo&&v.campo[c],i=-1;if(!S)return "squadra senza rosa";if(S.r<1)return "cambi finiti";
  var rosa=rosaGara(W,S.n),I=indice(rosa),g=panchina(rosa,S).filter(function(x){return x.id===entra})[0];S.t.forEach(function(x,k){if(x[0]===esce)i=k});
  if(i<0)return "chi esce non è in campo";if(!g)return "chi entra non è disponibile";
  var q=S.t[i][1];if((q==="P")!==(g.r==="P"))return "il portiere si cambia solo con un portiere";
  if(p&&!(p==="D"||p==="C"||p==="A")||p&&q==="P")return "reparto sconosciuto";
  if(!p)p=dove(S,q,g,S.t[i][3]);
  if(p!==q&&conta(S,q)<=MINIMI[q])return "servono almeno 3 difensori, 2 centrocampisti e 1 attaccante";
  var era=S.m,k=cambia(S,i,g,p,t);if(p!==q)sistema(I,S,q,p);moduloNuovo(S,era,t);mostra(v,I,t,c,[k]);return null;
}
/* ---- pagelle della partita seguita ---- */
/* forza delle avversarie {h, a}: quella che affronta la squadra di casa e quella che affronta l'ospite */
function avversarie(W,v){
  function f(t){return E.forza(t)+(t.oa+t.od)/2||E.forza(t)}var H,A;
  if(v.eu){var I=Coppe.indice(W);H=I[v.eu.h].t;A=I[v.eu.a].t}else{var l=W.leghe[v.id],m=l.cal[v.g][v.k];H=l.teams[m.h];A=l.teams[m.a]}
  return {h:f(A),a:f(H)};
}
function blocco(m){return m<75?m/15:m<=Stat.DUR?5+(m-75)/19:6+(m-Stat.DUR)/15}
/* chi ha giocato nel lato c fino al tempo t, con il voto a ogni blocco di 15 minuti. gen(chiave) = generatore della partita.
   {n, modulo, g: [{id, n, r, da, a, per, gol, ass: minuti di gol e assist, par: minuti delle parate (solo portieri), pap: papere, am, es, inf, v: [[minuto, voto o null]]}], p: [panchina {n, r}]}; per = id di chi ha sostituito, a = null se è in campo.
   La giornata di ognuno è un numero casuale per blocco: il voto cammina, ma è già scritto e un salvataggio non lo cambia */
function pagella(W,v,c,t,gen){
  var S=v.campo&&v.campo[c];if(!S)return null;
  var rosa=rosaGara(W,S.n),I=indice(rosa),avv=avversarie(W,v)[c],io=c==="h",lf=io?v.st.lh:v.st.la,ls=io?v.st.la:v.st.lh,ora=min(t);
  var tagli=FINE.map(min).concat(v.sup?[Stat.DUR+15,Stat.DUR+30]:[]).filter(function(x){return x<ora-1e-6});if(ora>0)tagli.push(ora);
  var gol=v.ev.filter(function(e){return e.k==="gol"}).map(function(e){return {m:min(e.t),c:e.c,g:e.g,as:e.as,pp:e.pp}}),per={},PAR=parati(v,c),TI=v.stat&&v.stat.ti||[],REP={};
  ["D","C","A"].forEach(function(p){var r=gen("reparto"+c+p),z=[],i;for(i=0;i<8;i++)z.push(Rosa.gauss(r));REP[p]=z});
  S.u.forEach(function(x){if(x[4])per[x[4]]=x[0]});
  function mie(l,id){return l.some(function(x){return x.c===c&&x.g===id&&x.ok===1})}
  var g=S.u.map(function(x){return [x[0],x[1],x[2],x[3]]}).concat(S.t.map(function(x){return [x[0],x[1],x[2],null]})).map(function(x){
    var G=I[x[0]],da=min(x[2]),a=x[3]===null?null:min(x[3]),es=mie(v.rossi,x[0]),r=gen("voti"+x[0]),z=[],i,finale=null;for(i=0;i<8;i++)z.push(Rosa.gauss(r));var GG=giorno_(W,v,c,x[0]);
    function voto(m){finale=null;
      var fino=a===null?m:Math.min(a,m),d=(fino-da)/Stat.DUR,o={gf:0,gs:0,lf:lf*d,ls:ls*d,d:d,gol:0,ass:0,rosso:es&&a<=m,avv:avv},s=0;if(fino<=da+1e-6)return null;
      gol.forEach(function(y){if(y.m>fino+1e-6||da>0&&y.m<=da+1e-6)return;if(y.c===c)o.gf++;else o.gs++;if(y.c===c&&y.g===x[0])o.gol++;if(y.c===c&&y.as===x[0])o.ass++});
      if(x[1]==="P"&&G.r==="P"){o.par=PAR.filter(function(y){return (y>da||!da)&&y<=fino+1e-6}).length;o.att=Stat.parate(ls,lf)*d;o.pap=gol.filter(function(y){return y.pp===x[0]&&y.m<=fino+1e-6}).length}
      /* meno di 18 minuti: senza voto, tranne chi segna, chi viene espulso e i titolari ancora in campo */
      if(d<.2&&!o.gol&&!o.ass&&!o.rosso&&!(da===0&&fino===m&&m<18.8))return null;
      o.rep={D:0,C:0,A:0};for(i=0;i<8;i++){var k=Math.max(0,Math.min(blocco(fino),i+1)-Math.max(blocco(da),i))/Math.sqrt(6);s+=z[i]*k;for(var p in REP)o.rep[p]+=REP[p][i]*k}
      s=.8*s+.6*GG*Math.min(1,(blocco(fino)-blocco(da))/6); /* il voto tradisce la giornata solo in parte */
      TI.forEach(function(y){if(y.m>fino+1e-6||da>0&&y.m<=da+1e-6)return;o.gioco=(o.gioco||0)+(y.c===c?.1:-.1)}); /* dieci tiri in più o in meno sono il massimo */
      var y=Rosa.votoOra(G,S.z&&S.z[x[0]]||x[1],o,s);finale=o.fino;return y;
    }
    return {id:x[0],n:G.n,r:x[1],da:da,a:a,per:per[x[0]]||"",gol:gol.filter(function(y){return y.c===c&&y.g===x[0]}).map(function(y){return y.m}),ass:gol.filter(function(y){return y.c===c&&y.as===x[0]}).map(function(y){return y.m}),
      par:x[1]==="P"&&G.r==="P"?PAR.filter(function(y){return (y>da||!da)&&(a===null||y<=a)}):null,pap:gol.filter(function(y){return y.pp===x[0]}).map(function(y){return y.m}),am:mie(v.gialli,x[0]),es:es,inf:mie(v.inf,x[0]),
      v:tagli.map(function(m){return [m,voto(m)]}),f:finale}; /* f = voto finora prima dell'arrotondamento */
  });
  function mod(q,m){var M=Rosa.MODULI[m];return [q,m,M.D+"-"+M.C+"-"+M.A]}
  return {n:S.n,modulo:S.m,moduli:[mod(0,S.m0||S.m)].concat((S.mm||[]).map(function(x){return mod(min(x[0]),x[1])})),g:g,p:panchina(rosa,S).map(function(y){return {n:y.n,r:y.r}})};
}
/* voti finali {h: {id: voto}, a}, da registrare a partita chiusa */
function votiFinali(W,v,gen){var o={};["h","a"].forEach(function(c){var p=pagella(W,v,c,v.sup?4/3:1,gen);o[c]={};if(p)p.g.forEach(function(x){var y=x.v[x.v.length-1][1];if(y!==null)o[c][x.id]=y})});return o}
/* partita dell'utente finita: aggiorna le due rose. lega e pg solo in campionato; s = [gol casa, gol ospiti] */
function chiudi(W,v,s,forze,lega,pg,r){
  lati(v).forEach(function(x,k){if(!x[1])return;var c=x[0];
    function miei(l){return l.filter(function(z){return z.c===c&&z.ok===1})}function id(z){return z.g}
    var inf={};miei(v.inf).forEach(function(z){inf[z.g]=z.s});
    var R=registra(rosaGara(W,x[1].n),x[1],{gf:s[k],gs:s[1-k],lf:k?v.st.la:v.st.lh,ls:k?v.st.lh:v.st.la,avv:forze[1-k],gol:v.ev.filter(function(e){return e.k==="gol"&&e.c===c&&e.g}).map(id),as:v.ev.filter(function(e){return e.k==="gol"&&e.c===c&&e.as}).map(function(e){return e.as}),sub:subiti(v,c),par:parati(v,c),
      es:miei(v.rossi).map(id),am:miei(v.gialli).map(id),inf:inf,voti:v.voti&&v.voti[c],fine:v.sup?4/3:1,lega:lega,pg:pg},r);
    if(v.mom&&v.mom.c===c)Rosa.premia(indice(rosaGara(W,x[1].n))[v.mom.id],!!lega);
    if(W.mio&&W.mio.n===x[1].n)novita(W,{pr:W.pr,eu:lega?0:1,casa:k?0:1,avv:nomi(W,v)[1-k],gf:s[k],gs:s[1-k],gol:v.ev.filter(function(e){return e.k==="gol"&&e.c===c&&e.g}).map(function(e){return [e.g,Math.max(1,Math.ceil(min(e.t))),e.as||""]}),porta:porte(R.porta),
      voti:R.voti,sv:R.sv,mom:v.mom?{id:v.mom.id,n:v.mom.n,io:v.mom.c===c?1:0}:null,am:miei(v.gialli).map(id),es:miei(v.rossi).map(id),inf:R.inf,squal:R.squal})});
}
function porte(K){var o={},k;for(k in K)o[k]=[K[k].gs,K[k].par,K[k].pap];return o}
/* W.mio.nov = cosa è successo alla squadra dell'utente nell'ultima settimana giocata: una voce per partita, coppa prima del campionato */
function novita(W,x){var l=W.mio.nov||[];W.mio.nov=l.filter(function(y){return y.pr>>1===x.pr>>1&&y.pr!==x.pr}).concat([x])}
/* [casa, ospiti] della partita in corso v */
function nomi(W,v){if(v.eu)return [v.eu.h,v.eu.a];var m=W.leghe[v.id].cal[v.g][v.k],T=W.leghe[v.id].teams;return [T[m.h].n,T[m.a].n]}

/* ---- le partite tra gli altri: risultato già deciso ---- */
function aCoseFatte(rosa,lega,p,r){
  var S=schiera(rosa,r,lega==="eu"?1:0),I=indice(rosa),f=formazione(I,S,0),camp=lega!=="eu",l=[],am={},es=[],gia=[],gol=[],as=[],sub=[],par=[],i,n;
  Rosa.espulsioniDopo(f,lega,p.gf,p.gs,r).forEach(function(x){l.push({t:x.t,k:"r",g:x.id})});
  Rosa.ammonizioniDopo(f,lega,p.gf,p.gs,r,true).forEach(function(x){l.push({t:x.t,k:"g",g:x.id})});
  for(i=0;i<p.gf;i++)l.push({t:r(),k:"o"});S.q.forEach(function(t,k){l.push({t:t,k:"c",n:k})});
  for(i=0;i<p.gs;i++)l.push({t:r(),k:"s"});for(n=Stat.pois(Stat.parate(p.ls,p.lf),r);n>0;n--)par.push(min(r()));
  l.sort(function(a,b){return a.t-b.t}).forEach(function(x){
    var d=Math.round((p.gf-p.gs)*x.t),att=x.t<.78?"e":d>0?"d":d===-1?"o":"e",chi;
    if(x.k==="c"){if(x.n===2&&att!=="e"){var q=tattico(rosa,I,S,x.t,att);if(q){esegui(I,S,q,x.t)}}ordinari(rosa,I,S,x.t,{k:x.n,d:d,att:att,am:am});return}
    if(x.k==="o"){var F={t:S.t.map(function(y){return {g:I[y[0]],p:y[1]}})},z=Rosa.marcatori(F,1,r)[0],w=Rosa.assist(F,z,r);gol.push(z);if(w)as.push(w);return}
    if(x.k==="s"){var P=S.t.filter(function(y){return y[1]==="P"&&I[y[0]].r==="P"})[0];sub.push({m:min(x.t),pap:!!P&&Rosa.papera(I[P[0]],r)});return}
    chi=alPosto(S,x.g);if(!chi)return;
    if(x.k==="g"){if(!am[chi]){am[chi]=1;gia.push(chi)}return}
    es.push(chi);S.t.forEach(function(y,j){if(y[0]===chi)i=j});togli(S,i,x.t);ripara(rosa,I,S,x.t)});
  var q=p.R={gf:p.gf,gs:p.gs,lf:p.lf,ls:p.ls,avv:p.avv,gol:gol,as:as,sub:sub,par:par,es:es,am:gia,fine:1,lega:camp?lega:undefined,pg:p.pg};registra(rosa,S,q,r);
  p.es=es;return S;
}

/* ---- squadre vicine e lontane (deciso dall'utente il 23 dicembre 2026) ----
   Vicine = il campionato dell'utente e le avversarie delle sue coppe in questa stagione: formazione, cambi, stanchezza, cartellini, infortuni e morale di ogni partita.
   Lontane = tutte le altre: il risultato è vero, il resto è un conto rapido (leggera) da cui escono comunque presenze, voti, gol, assist, parate e MoM che tornano con i risultati.
   L'elenco si ricava dallo stato e in una stagione può solo allungarsi. Restituisce {nome: 1} */
var vicine_=new WeakMap();
function vicine(W){
  var M=W.mio,n=M&&M.n,k=[n,W.anno,W.pr,W.eu&&W.eu.sett,W.sp&&W.sp.f].join("|"),v=vicine_.get(W),o={};if(v&&v.k===k)return v.o;
  if(n){o=lega(W,n);if(W.eu)for(var s=1;s<=World.SETT;s++)Coppe.partite(W,s,n).forEach(agg);Spareggi.di(W,n).forEach(function(y){agg(y.m)})}
  function agg(m){o[m.h]=o[m.a]=1}
  vicine_.set(W,{k:k,o:o});return o;
}
function lega(W,n){var o={};for(var id in W.leghe)if(W.leghe[id].teams.some(function(t){return t.n===n}))W.leghe[id].teams.forEach(function(t){o[t.n]=1});return o}
/* chi passa tra le lontane non ha più acciacchi né squalifiche: lì non si scontano */
function sana(g){delete g.i;delete g.q;delete g.c;delete g.y}
/* scarto del giorno di una squadra lontana: stessa media, ampiezza e durata nel tempo di quelli calcolati uomo per uomo (misurati su 682 squadre). x = scarto comune ad attacco e difesa, y = differenza tra i due */
var LONTANO={X:[-3.7,.02],SX:4.2,Y:-1,SY:10,DURA:.76};
function aCaso(t,r){
  var L=LONTANO,mx=lim(L.X[0]+L.X[1]*(t.attAbs+t.difAbs)/2,-5,-1.4),k=L.DURA,q=Math.sqrt(1-k*k),x,y;
  if(t.oa===undefined){k=0;q=1;x=y=0}else{x=(t.oa+t.od)/2-mx;y=t.oa-t.od-L.Y}
  x=mx+k*x+q*L.SX*Rosa.gauss(r);y=L.Y+k*y+q*L.SY*Rosa.gauss(r);t.oa=Math.round(100*(x+y/2))/100;t.od=Math.round(100*(x-y/2))/100;
}
/* chi gioca in una squadra lontana: i migliori del reparto, con un po' di rotazione. Ogni quattro settimane qualcuno è fuori, sempre gli stessi per tutto il periodo.
   Dalla panchina entrano due o tre uomini abbastanza a lungo da avere il voto: q = parte di partita */
var RUOTA={P:.05,D:.2,C:.2,A:.2},MANCA=.09,PANCA=[.6,.95,1];
function leggera(W,rosa,camp,p,r){
  var M=Rosa.MODULI[rosa.modulo],k="/"+W.anno+"/"+(W.pr>>3),l={P:[],D:[],C:[],A:[]},f={t:[]},B=[],K={},x,i;
  rosa.g.forEach(function(g){l[g.r].push({g:g,v:g.v/Rosa.AMPV(g.v)+RUOTA[g.r]*Rosa.gauss(r)-(Mercato.sorte(g.id+k)<MANCA?20:0)})});
  for(x in l)l[x].sort(function(a,b){return b.v-a.v}).forEach(function(y,j){if(j<M[x])f.t.push({g:y.g,p:x});else if(x!=="P"&&y.v>-5)B.push(y)});
  B.forEach(function(y){y.v+=.7*Rosa.gauss(r)});B.sort(function(a,b){return b.v-a.v});
  for(i=0;i<3&&i<B.length;i++)if(r()<PANCA[2-i])f.t.push({g:B[i].g,p:B[i].g.r,q:.4});
  var gol=Rosa.marcatori(f,p.gf,r),as=[],P=f.t[0].g,att=Stat.parate(p.ls,p.lf),o=K[P.id]={gs:p.gs,pap:0,par:Stat.pois(att,r),d:1,att:att};
  gol.forEach(function(id){var a=Rosa.assist(f,id,r);if(a)as.push(a)});for(i=0;i<p.gs;i++)if(Rosa.papera(P,r))o.pap++;
  p.es=[];p.R={fini:{}};var voti=Rosa.daiVoti(f,{gf:p.gf,gs:p.gs,lf:p.lf,ls:p.ls,marcatori:gol,assist:as,porta:K,avv:p.avv,fini:p.R.fini,lega:camp},r);Rosa.segnaPorta(P,o,camp);
  var sub=f.t.length-11,c={avv:p.avv,ls:p.ls,gol:gol,as:as};f.t.forEach(function(y){segnaMinuti(y.g,y.p,y.q||(y.p==="P"?1:1-.4*sub/10),c,voti[y.g.id],r)});
}
/* una squadra in una partita già decisa: nel dettaglio se è vicina, se no il conto rapido */
function gioca(W,rosa,id,p,r){if(vicine(W)[rosa.n])aCoseFatte(rosa,id,p,r);else leggera(W,rosa,id!=="eu",p,r)}

/* MoM di una partita tra gli altri: rose e p di aCoseFatte per i due lati, null dove la rosa non c'è. Gli espulsi non lo vincono */
function premio(R,P,d,lega,r){
  var l=[],manca=!R[0]?0:!R[1]?1:undefined;P.forEach(function(p,c){if(!p)return;var I=indice(R[c]);for(var id in p.R.fini)if(p.es.indexOf(id)<0)l.push({id:id,c:c,p:I[id].r==="P",v:p.R.fini[id]})});
  var x=Rosa.migliorInCampo(l,d,r,manca);if(x)Rosa.premia(indice(R[x.c])[x.id],lega);return x;
}
/* MoM della partita seguita, a gara finita: {id, c: "h"|"a", n} o null. Dipende solo dai voti e dal seme: quello mostrato è quello registrato */
function mom(W,v,gen){
  if(!v.campo)return null;var l=[],n={},T=v.sup?4/3:1,manca=!v.campo.h?0:!v.campo.a?1:undefined,s=[v.st.gh+(v.sup?v.sup.gh:0),v.st.ga+(v.sup?v.sup.ga:0)];
  ["h","a"].forEach(function(c,k){var p=pagella(W,v,c,T,gen);if(p)p.g.forEach(function(x){n[x.id]=x.n;if(x.f!==null&&!x.es)l.push({id:x.id,c:k,p:x.r==="P",v:x.f})})});
  var x=Rosa.migliorInCampo(l,s[0]-s[1],gen("mom"),manca);return x&&{id:x.id,c:x.c?"a":"h",n:n[x.id]};
}

/* ---- classifiche individuali di un campionato (solo partite di campionato, g.k) ----
   tipo: "gol", "ass", "voto", "mom", "porta" (portieri: porte inviolate). Restituisce [{pos, id, n, r, sq, pg, gol, ass, media, mom, inv}] in ordine; a pari merito conta chi ha giocato meno, poi la media voto.
   Per la media voto serve metà delle partite della propria squadra, per le porte inviolate un terzo */
function graduatoria(W,id,tipo){
  var l=W.leghe[id],o=[],G=l.teams.map(function(){return 0});if(!W.rose)return o;
  for(var i=0;i<l.played;i++)l.cal[i].forEach(function(m){G[m.h]++;G[m.a]++});
  l.teams.forEach(function(t,i){var R=rosaDi(W,t.n);if(R)R.g.forEach(function(g){var k=g.k;if(!k||!k[0])return;
    o.push({id:g.id,n:g.n,r:g.r,sq:t.n,pg:k[0],gol:k[2],ass:k[3],media:k[1]/k[0],mom:k[4],inv:k[5],q:k[0]/Math.max(1,G[i])})})});
  var K={gol:"gol",ass:"ass",voto:"media",mom:"mom",porta:"inv"}[tipo];
  o=o.filter(function(x){return tipo==="voto"?x.q>=.5:tipo==="porta"?x.r==="P"&&x.q>=1/3:x[K]>0});
  o.sort(function(a,b){return b[K]-a[K]||(tipo==="voto"?b.pg-a.pg:a.pg-b.pg)||b.media-a.media||a.n.localeCompare(b.n)});
  o.forEach(function(x,i){x.pos=i&&o[i-1][K]===x[K]?o[i-1].pos:i+1});return o;
}

/* ---- le rose nella stagione ---- */

/* crea le rose che mancano: all'inizio della carriera, o in un salvataggio senza rose */
function assicura(W,LEGHE){
  if(W.rose)return;W.rose={};W.nomi=1;W.pr=2*W.sett+1;
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){W.rose[t.n]=nuova(W,LEGHE,id,t);t.fa*=FORMA_STAG;t.fd*=FORMA_STAG});
  forze(W);
}
/* salvataggi di versioni precedenti, dopo World.aggiorna: rose da 20 senza lati, partita in corso senza lati, squadre di paesi aggiunti dopo e quindi senza rosa */
function aggiorna(W,LEGHE){
  if(!W||!W.rose||!W.leghe)return W;var tocca=false;if(!W.nomi)ribattezza(W);
  for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){var x=rosaDi(W,t.n);
    if(!x){W.rose[t.n]=nuova(W,LEGHE,id,t);t.fa*=FORMA_STAG;t.fd*=FORMA_STAG;tocca=true}
    else if(Rosa.aggiornaVecchia(x,t,World.gen(W,"lati",t.n)))tocca=true});
  var C=W.live&&W.live.campo;
  if(C)["h","a"].forEach(function(c){var S=C[c];if(!S||S.k!==undefined)return;
    var L={};Rosa.POSTI[S.m].forEach(function(p){(L[p.p]=L[p.p]||[]).push(p.l)});
    S.t.forEach(function(y){if(y.length===3)y.push(L[y[1]]&&L[y[1]].shift()||"C")});delete S.w;S.k=0});
  if(tocca)forze(W);return W;
}
/* carriere nate con gli elenchi corti di nomi (chiesto dall'utente, 1 gennaio 2027): una volta sola gli inventati delle altre squadre prendono un nome nuovo sullo stesso id.
   Restano com'erano i giocatori veri, la squadra guidata con la sua squadra B e chi è via in prestito. Nei club cechi, che avevano giocatori italiani, cambia anche la nazionalità */
function ribattezza(W){
  W.nomi=1;var veri={},miei={},nuovi={},M=W.mio;
  Object.keys(Reali.DATI).forEach(function(n){Reali.leggi(n).g.forEach(function(g){veri[g.n]=1})});Object.keys(W.rose).forEach(function(n){Reali.aggiunti(n).forEach(function(g){veri[g.n]=1})});
  if(M&&M.mer)(M.mer.pre||[]).forEach(function(y){miei[y.id]=1});
  Object.keys(W.rose).forEach(function(n){
    if(M&&(n===M.n||World.RISERVE[n]===M.n))return;var R=W.rose[n],r=World.gen(W,"nomi",n),usati={};
    function tiene(g){return veri[g.n]===1||miei[g.id]===1}
    R.g.forEach(function(g){if(tiene(g))usati[g.n.slice(g.n.indexOf(" ")+1)]=1});
    R.g.forEach(function(g){if(tiene(g))return;if(R.paese==="Rep. Ceca"&&g.naz==="ITA")g.naz="CZE";g.n=nuovi[g.id]=Nomi.crea(g.naz,r,usati)})});
  /* gli stessi giocatori nelle liste della carriera e nella partita in corso */
  (function giro(x){if(!x||typeof x!=="object")return;[["id","n"],["g","n"],["as","an"],["pp","pn"]].forEach(function(c){if(typeof x[c[1]]==="string"&&typeof x[c[0]]==="string"&&nuovi[x[c[0]]])x[c[1]]=nuovi[x[c[0]]]});for(var k in x)giro(x[k])})([M,W.live]);
}
/* rosa reale di una squadra censita (solo all'inizio di una carriera con giocatori reali), null se non c'è.
   d = forza del club meno forza della rosa, attacco e difesa: i nomi veri non danno sempre la forza del club. Si riassorbe in pochi anni (RIENTRO) */
var RIENTRO=.65;
function reale(W,LEGHE,id,t){
  var x=W.reali&&W.anno===0?Reali.leggi(t.n):null;if(!x)return null;var r=World.gen(W,"reali",t.n),R={n:t.n,paese:LEGHE[id].country,modulo:x.modulo,g:x.g};
  R.g.forEach(function(g){g.id=Math.floor(r()*1048576).toString(36)+"-"+Math.floor(r()*1073741824).toString(36);g.m=50;g.v=Rosa.valore(g)});
  var f=Rosa.forzaPiena(R);scarto(R,[t.attAbs-f.attAbs,t.difAbs-f.difAbs],1);return R;
}
function scarto(R,d,k){if(!d)return;d=d.map(function(x){return Math.round(100*k*x)/100});if(Math.abs(d[0])+Math.abs(d[1])>.4)R.d=d;else delete R.d}
/* la squadra t come la vede la sua rosa, cioè senza lo scarto d */
function meno(t,d){if(!d)return t;var c={},k;for(k in t)c[k]=t[k];c.attAbs-=d[0];c.difAbs-=d[1];c.qualAbs-=(d[0]+d[1])/2;return c}
/* con i giocatori reali nessun inventato parte più di 5 punti sopra il livello della sua squadra, né sopra 75 (deciso dall'utente: chi vale di più giocherebbe in uno dei club con la rosa vera).
   Fino a 70 può sempre arrivare, così restano i fuori categoria delle squadre deboli. Negli anni si può crescere oltre */
function tetto(t){return Math.max(70,Math.min(75,Rosa.LIV((t.attAbs+t.difAbs)/2)+5))}
/* nessun inventato vale più del 30° giocatore vero della sua nazionalità, cioè del giro della nazionale (deciso dall'utente), nelle nazioni con almeno 40 giocatori veri; con 23-39 si guarda il 23°.
   Per chi gioca in casa, in Arabia e nelle nazioni con meno di 40, si guarda l'11°: lì molti nazionali stanno in squadre senza rosa vera */
var VERI=null;
function limite(naz,casa){
  if(!VERI){VERI={};Object.keys(Reali.DATI).forEach(function(n){Reali.leggi(n).g.forEach(function(g){(VERI[g.naz]=VERI[g.naz]||[]).push(Rosa.valore(g))})});for(var k in VERI)VERI[k].sort(function(a,b){return b-a})}
  var l=VERI[naz];return !l||l.length<23?99:casa&&(l.length<40||naz==="KSA")?l[10]:l.length<40?l[22]:l[29];
}
/* giovani veri in più nelle squadre inventate, solo all'inizio: la forza del club non cambia, la differenza va nello scarto */
function promesse(W,t,R){
  var l=W.reali&&W.anno===0?Reali.aggiunti(t.n):[];if(!l.length)return R;var r=World.gen(W,"aggiunti",t.n);
  l.forEach(function(g){g.id=Math.floor(r()*1048576).toString(36)+"-"+Math.floor(r()*1073741824).toString(36);g.m=50;g.v=Rosa.valore(g);R.g.push(g)});
  R.g.sort(function(x,y){return "PDCA".indexOf(x.r)-"PDCA".indexOf(y.r)});
  var f=Rosa.forzaPiena(R);scarto(R,[t.attAbs-f.attAbs,t.difAbs-f.difAbs],1);return R;
}
function nuova(W,LEGHE,id,t){var x=reale(W,LEGHE,id,t);return x?Mercato.passato(x,meno(t,x.d),World.gen(W,"fama",t.n),true):Mercato.passato(x=promesse(W,t,Rosa.genera(t,LEGHE[id].country,World.gen(W,"rosa",t.n),{giovani:!!World.RISERVE[t.n],tetto:W.reali?tetto(t):0,limite:W.reali?limite:null})),meno(t,x.d),World.gen(W,"fama",t.n))}
/* scarto del giorno in due parti: le assenze (undici di oggi contro undici pieno, tutti riposati e col morale neutro) pesano di più, perché con la curva dei valori le riserve sono vicine ai titolari;
   stanchezza, morale e affiatamento restano come sono. Sul livello medio il peso segue ampiezza e pendenza della curva, sulla differenza attacco-difesa è fisso */
var ASSENZE=2.1;
function pesoAssenze(t){var x=Rosa.LIV((t.attAbs+t.difAbs)/2);return [ASSENZE*13*Rosa.PEN(x)/Rosa.AMPV(x),ASSENZE]}
function giorno(rosa,t,eu){var y=calcola(rosa,eu),f=y.x;oggi_.set(rosa,y);var n=Rosa.forzaDa({modulo:y.f.modulo,t:y.f.t.map(function(q){var g={},k;for(k in q.g)g[k]=q.g[k];g.m=50;delete g.c;var z={};for(k in q)z[k]=q[k];z.g=g;return z})}),D=rosa.d||[0,0],a=n.attAbs-t.attAbs+D[0],d=n.difAbs-t.difAbs+D[1],P=pesoAssenze(t),am=P[0]*(a+d)/2,ad=P[1]*(a-d)/2;t.oa=Math.round(100*(f.attAbs-n.attAbs+am+ad))/100;t.od=Math.round(100*(f.difAbs-n.difAbs+am-ad))/100}
/* porta nel motore la forza di chi può giocare oggi: t.oa e t.od sono gli scarti dalla forza piena, usati da World.inForma.
   Chi non ha una rosa riceve lo scarto medio, altrimenti nelle coppe sarebbe avvantaggiato */
/* 1 se nella data k le squadre della lega id giocano semmai in coppa o negli spareggi, dove le squalifiche del campionato non contano; 0 se giocano in campionato */
function diCoppa(W,id,k){return World.inData(W,k).indexOf(id)>=0?0:k>=2*Spareggi.INIZIO||k%2===0?1:0}
function forze(W){
  var n=0,s=0,id,V=vicine(W),r=World.gen(W,"lontane",W.pr);
  for(id in W.leghe){var c=diCoppa(W,id,W.pr);W.leghe[id].teams.forEach(function(t){if(V[t.n])giorno(W.rose[t.n],t,c);else aCaso(t,r);s+=t.oa+t.od;n+=2})}
  s=+(s/n).toFixed(2);function m(t){t.oa=t.od=s}
  for(id in W.fuori)W.fuori[id].forEach(m);if(W.eu)for(id in W.eu.est)W.eu.est[id].forEach(m);
}
/* vigilia di un turno: mezza settimana di riposo per tutti, poi le forze del giorno. k = 2 x settimana (coppe) o 2 x settimana + 1 (campionato) */
function prepara(W,k){if(W.pr>=k)return;var V=vicine(W),n;while(W.pr<k){W.pr++;for(n in V)if(rosaDi(W,n)){Rosa.riposo(W.rose[n]);oggi_.delete(W.rose[n])}}for(n in V)if(rosaDi(W,n))variaModulo(W,n);if(k%2||W.eu&&W.eu.sett<k/2&&Coppe.partite(W,k/2).length||World.inData(W,k).length||Spareggi.inCorso(W,k))forze(W)}
/* gare a eliminazione L che stanno per essere giocate: ricorda gol attesi e forze della vigilia e restituisce la funzione che, a risultati scritti, aggiorna le rose.
   leggi(m) = risultato della gara, chiave = parte dei generatori casuali */
function gareCoppa(W,L,esito,v,chiave,leggi){
  var I=L.length?Coppe.indice(W):null,x=L.map(function(m){return Coppe.attesi(I,m.h,m.a,m.neutro,m.c)}),f=function(n){var t=I[n].t;return E.forza(t)+(t.oa+t.od)/2||E.forza(t)},avv=L.map(function(m){return [f(m.h),f(m.a)]});
  return function(){L.forEach(function(m,k){
    var r=World.gen.apply(null,[W,"campo"].concat(chiave,[m.c,m.t,m.p,k])),R=[rosaDi(W,m.h),rosaDi(W,m.a)];if(!R[0]&&!R[1])return;
    if(esito&&m.h===esito.h&&m.a===esito.a){chiudi(W,v,[esito.gh+(esito.s?esito.s[0]:0),esito.ga+(esito.s?esito.s[1]:0)],avv[k],undefined,0,r);return}
    var y=leggi(m),P=R.map(function(z,j){if(!z)return null;var p={gf:y[j],gs:y[1-j],lf:x[k][j],ls:x[k][1-j],avv:avv[k][1-j]};gioca(W,z,"eu",p,r);return p});premio(R,P,y[0]-y[1],false,World.gen.apply(null,[W,"mom"].concat(chiave,[m.c,m.t,m.p,k])))})};
}
/* turno di coppa della settimana s, se non è già stato giocato. esito e v: partita dell'utente */
function coppa(W,s,esito,v){
  if(!W.rose){if(W.eu)while(W.eu.sett<s)Coppe.gioca(W,W.eu.sett+1===s?esito:undefined);return}
  prepara(W,2*s);if(!W.eu)return;
  while(W.eu.sett<s){
    var q=W.eu.sett+1,e=q===s?esito:undefined,poi=gareCoppa(W,Coppe.partite(W,q),e,v,["eu",q],function(m){
      if(m.t==="FC")return W.eu.ed.fase[m.c].ris[m.g][m.k];var b=Coppe.trovaB(W,m.c,m.t,m.p).g[m.k];return m.leg===2?b.r2:b.r1});
    Coppe.gioca(W,e);poi();
  }
}
/* campionati e spareggi della data k (2 x settimana = metà settimana, +1 = fine settimana), giocati da fai() */
function inData(W,LEGHE,k,esito,v,fai){
  var att={},poi=Spareggi.inCorso(W,k)?gareCoppa(W,Spareggi.partite(W,k),esito&&esito.h?esito:undefined,v,["sp",k],function(m){var q=Spareggi.trova(W,m);return m.leg===2?q.r2:q.r1}):null;
  World.inData(W,k).forEach(function(id){var l=W.leghe[id];
    att[id]=l.cal[l.played].map(function(m){var H=l.teams[m.h],A=l.teams[m.a];return [E.expected(World.inForma(H),World.inForma(A),{mu:LEGHE[id].mu,homeRatio:LEGHE[id].homeRatio}),[E.forza(H)+(H.oa+H.od)/2,E.forza(A)+(A.oa+A.od)/2]]})});
  fai();
  Object.keys(att).forEach(function(id){var l=W.leghe[id],g=l.played-1;
    l.cal[g].forEach(function(m,k){var r=World.gen(W,"campo",id,g,k),x=att[id][k];
      if(v&&esito&&esito.id===id&&esito.k===k&&v.campo){chiudi(W,v,[m.gh,m.ga],x[1],id,g+1,r);return}
      var R=[rosaDi(W,l.teams[m.h].n),rosaDi(W,l.teams[m.a].n)],P=[[m.gh,m.ga],[m.ga,m.gh]].map(function(y,j){var p={gf:y[0],gs:y[1],lf:x[0][j],ls:x[0][1-j],avv:x[1][1-j],pg:g+1};gioca(W,R[j],id,p,r);return p});premio(R,P,m.gh-m.ga,true,World.gen(W,"mom",id,g,k))})});
  if(poi)poi();
}
/* metà settimana dopo le coppe: turni infrasettimanali di campionato e spareggi. Non fa nulla se non ce ne sono o se sono già stati giocati. esito e v: partita dell'utente */
function mezza(W,LEGHE,esito,v){
  if(!W.rose)return World.mezza(W,LEGHE,esito);
  var s=W.sett+1;if(s>World.SETT)return;coppa(W,s);if(!World.inData(W,2*s).length&&!Spareggi.inCorso(W,2*s))return;
  inData(W,LEGHE,2*s,esito,v,function(){World.mezza(W,LEGHE,esito)});
}
var RITIRI=20; /* settimana in cui si annunciano i ritiri di fine stagione */
/* una settimana del mondo con le rose: prende il posto di World.settimana. esito e v: partita dell'utente nel fine settimana */
function settimana(W,LEGHE,esito,v){
  if(!W.rose)return World.settimana(W,LEGHE,esito);
  if(W.sett>=World.SETT)return false;
  var s=W.sett+1;mezza(W,LEGHE);prepara(W,2*s+1);
  inData(W,LEGHE,2*s+1,esito,v,function(){World.settimana(W,LEGHE,esito)});
  if(W.sett===RITIRI)for(var n in W.rose)Rosa.annuncia(W.rose[n],World.gen(W,"ritiri",n));
  if(W.sett%Mercato.OGNI===0){Mercato.rivaluta(W);tappa(W)}
  return true;
}
/* crescita a tappe: ogni quattro settimane arriva la parte maturata della crescita o del calo dell'anno (Rosa.tappa). Tutte le squadre cambiano forza con la rosa, come quella dell'utente
   (chiesto dall'utente: anche le altre si possono indebolire), al netto della media della lega, così i livelli delle leghe restano fermi.
   La quota per i giovani, che prima arrivava in estate, è per sempre; il resto (t.tp = [attacco, difesa]) in estate si toglie, perché quei club si rinnovano sul mercato (estate) */
function tappa(W){
  var io=W.mio&&W.mio.n,V=vicine(W),f=W.sett/World.SETT,f0=f-Mercato.OGNI/World.SETT;
  for(var id in W.leghe){var L=[],ma=0,md=0;W.leghe[id].teams.forEach(function(t){var R=rosaDi(W,t.n),q,x,y;if(!R)return;
      if(t.n===io){Rosa.tappa(R,f,f0,W.seed,Mercato.sboccio);indici.delete(R);misura(W,io);if(V[io])giorno(R,t,diCoppa(W,id,W.pr));return}
      x=Rosa.forzaPiena(R);q=QUOTA_GIOV*Rosa.tappa(R,f,f0,W.seed,null,R.b===1?null:Mercato.dote,Mercato.sboccio);indici.delete(R);y=Rosa.forzaPiena(R);
      L.push({t:t,R:R,q:q,a:y.attAbs-x.attAbs,d:y.difAbs-x.difAbs});ma+=y.attAbs-x.attAbs-q;md+=y.difAbs-x.difAbs-q});
    L.forEach(function(z){var t=z.t,a=z.a-ma/L.length,d=z.d-md/L.length,p=t.tp||[0,0];t.attAbs+=a;t.difAbs+=d;t.qualAbs+=(a+d)/2;
      t.tp=[Math.round(1e3*(p[0]+a-z.q))/1e3,Math.round(1e3*(p[1]+d-z.q))/1e3];if(V[t.n])giorno(z.R,t,diCoppa(W,id,W.pr))})}
}
/* da chiamare prima di World.prossima */
function estate(W){for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){var p=t.tp;if(!p)return;t.attAbs-=p[0];t.difAbs-=p[1];t.qualAbs-=(p[0]+p[1])/2;delete t.tp})}
function fattoAnno(){return Math.floor(World.SETT/Mercato.OGNI)*Mercato.OGNI/World.SETT}
/* la forza della squadra dell'utente viene dalla rosa: l'undici migliore, riposato e col morale neutro. Da richiamare a ogni acquisto o cessione */
function misura(W,n){
  var t=null,id;for(id in W.leghe)W.leghe[id].teams.forEach(function(x){if(x.n===n)t=x});var R=rosaDi(W,n);if(!t||!R)return;
  var x=Rosa.forzaPiena(R),d=R.d||[0,0];t.attAbs=x.attAbs+d[0];t.difAbs=x.difAbs+d[1];t.qr=x.qr;t.qualAbs=(t.attAbs+t.difAbs)/2+x.qr;delete t.tp;
}
/* il giocatore id passa dalla squadra da alla squadra a. Le squadre del computer restano con lo stesso numero di uomini: chi vende promuove un giovane (la squadra dell'utente solo con vivaio: 1 = un ragazzo del livello di Rosa.primavera, 2 = un riempitivo molto più debole), chi compra lascia andare il più debole del ruolo.
   Le rose sono oggetti nuovi, perché i calcoli del giorno sono legati al vecchio. La squadra dell'utente cambia forza subito; le altre rendono di più o di meno fino all'estate */
function passa(W,id,da,a,vivaio){
  var D=rosaDi(W,da),A=rosaDi(W,a),T={},l,io=W.mio&&W.mio.n,g=D&&D.g.filter(function(x){return x.id===id})[0];if(!g||!A||da===a)return false;
  for(l in W.leghe)W.leghe[l].teams.forEach(function(t){if(t.n===da||t.n===a)T[t.n]={t:t,id:l}});var y=null;
  function nuova_(R,n,f){var o={};for(var k in R)o[k]=R[k];o.g=f(R.g.slice());if(o.f)o.f={m:o.f.m,t:o.f.t.map(function(x){return x&&o.g.some(function(y){return y.id===x})?x:""})};o.g.sort(function(x,y){return "PDCA".indexOf(x.r)-"PDCA".indexOf(y.r)});W.rose[n]=o;return o}
  nuova_(D,da,function(G){G=G.filter(function(x){return x!==g});if(da!==io||vivaio){var b=Mercato.livello(T[da].t,D),s=Rosa.AMPV(b),r=World.gen(W,"promosso",id);y=Rosa.arrivo({g:G,paese:D.paese},g.r,Math.max(9,b-(da!==io?2:vivaio===2?4:2.4)*s+.6*s*Rosa.gauss(r)),true,r,g.l&&g.l[0]);if(da===io)y.vv=1;G.push(y)}return G});
  nuova_(A,a,function(G){if(a!==io){var w=G.filter(function(x){return x.r===g.r&&!x.pp}).sort(function(x,y){return x.v-y.v})[0];if(w)G=G.filter(function(x){return x!==w})}G.push(g);return G});
  if(a!==io)delete g.vv;if(io===da||io===a)misura(W,io);var V=vicine(W);if(!V[a])sana(g);[da,a].forEach(function(n){if(V[n])giorno(W.rose[n],T[n].t,diCoppa(W,T[n].id,W.pr))});return y&&da===io?y.id:true;
}
/* un ragazzo del vivaio entra nella rosa n */
function aggiungi(W,n,g){
  var R=rosaDi(W,n),o={},t,q,k;for(k in R)o[k]=R[k];o.g=R.g.concat([g]).sort(function(x,y){return "PDCA".indexOf(x.r)-"PDCA".indexOf(y.r)});W.rose[n]=o;misura(W,n);
  for(k in W.leghe)W.leghe[k].teams.forEach(function(x){if(x.n===n){t=x;q=k}});giorno(o,t,diCoppa(W,q,W.pr));
}
/* l'utente ha cambiato club a stagione in corso: chi ora è lontano perde acciacchi e squalifiche, come in annata */
function cambiata(W){if(!W.rose)return;var V=vicine(W);for(var n in W.rose)if(!V[n])W.rose[n].g.forEach(sana);forze(W)}
/* mercato di metà anno tra le squadre del computer (chiesto dall'utente). Conta come sta andando il campionato: chi delude compra meno in alto. Chi si rinforza diventa davvero più forte e chi vende più debole, al massimo di 3 punti: conta la differenza tra la rosa nuova e la vecchia.
   Le rose cambiate sono oggetti nuovi, come in passa. Restituisce i passaggi */
function inverno(W,LEGHE){
  if(!W.rose)return[];var C=[],T={},io=W.mio&&W.mio.n,tocca={},mosse;
  for(var id in W.leghe){var l=W.leghe[id],P=[];World.classifica(W,LEGHE,id).forEach(function(x){P[x.i]=x.pt});var z=E.sorpresa(l.teams.map(E.forza),P);
    l.teams.forEach(function(t,i){var x=rosaDi(W,t.n),R={},k;t.sor=Math.round(100*z[i])/100;T[t.n]={t:t,id:id};if(!x||t.n===io||x.b===1)return;for(k in x)R[k]=x[k];R.g=x.g.slice();C.push({n:t.n,t:t,R:R,id:id})})}
  mosse=Mercato.scambi(C,World.gen(W,"inverno"),true);mosse.forEach(function(m){tocca[m.da]=tocca[m.a]=1});
  C.forEach(function(c){if(!tocca[c.n])return;c.R.g.sort(function(x,y){return "PDCA".indexOf(x.r)-"PDCA".indexOf(y.r)});var o=Rosa.forzaPiena(rosaDi(W,c.n)),n=Rosa.forzaPiena(c.R),t=c.t;W.rose[c.n]=c.R;
    ["attAbs","difAbs","qualAbs"].forEach(function(k){t[k]+=lim(n[k]-o[k],-3,3)});t.qr=t.qualAbs-(t.attAbs+t.difAbs)/2;giorno(c.R,c.t,diCoppa(W,c.id,W.pr))});
  return mosse;
}
/* l'estate non cancella quello che è successo ai giocatori (deciso dall'utente): la forza prevista è solo l'ambizione con cui il club va sul mercato, poi vale la rosa che ha davvero.
   Si tolgono solo la media della lega (i livelli restano fermi) e il vantaggio che il mercato dà sempre ai più forti: senza, in dieci anni il divario di una lega raddoppia. MASSIMO = scarto più grande ammesso in un'estate */
var MASSIMO=6;
function tieni(C){
  var L={};C.forEach(function(c){var x=Rosa.forzaPiena(c.R);c.g=[x.attAbs-c.t.attAbs,x.difAbs-c.t.difAbs];c.f=(c.t.attAbs+c.t.difAbs)/2;(L[c.id]=L[c.id]||[]).push(c)});
  for(var id in L){var l=L[id],n=l.length,mf=0,m=[0,0],b=0,v=0;l.forEach(function(c){mf+=c.f/n;m[0]+=c.g[0]/n;m[1]+=c.g[1]/n});
    l.forEach(function(c){b+=(c.f-mf)*(c.g[0]+c.g[1]-m[0]-m[1])/2;v+=(c.f-mf)*(c.f-mf)});b=v?Math.max(0,b/v):0;
    l.forEach(function(c){var a=lim(c.g[0]-m[0]-b*(c.f-mf),-MASSIMO,MASSIMO),d=lim(c.g[1]-m[1]-b*(c.f-mf),-MASSIMO,MASSIMO);
      (c.t===c.t0?[c.t]:[c.t,c.t0]).forEach(function(t){t.attAbs+=a;t.difAbs+=d;t.qualAbs+=(a+d)/2});delete c.g;delete c.f})}
}
/* annata nuova, dopo World.prossima: un anno in più, ritiri, giovani e pochi cambi. Chi entra nelle serie riceve una rosa, chi esce la perde */
var QUOTA_GIOV=.5; /* quanta parte della crescita imprevista dei titolari giovani resta alla squadra: il resto lo pagano i compagni */
function annata(W,LEGHE){
  if(!W.rose)return[];var R={},C=[],M=W.mio,mio=M&&!(M.fine&&M.fine.scelta&&M.fine.scelta!==M.n)?M.n:"",mosse; /* mio = squadra che resta all'utente: nessun ritocco verso la forza prevista */
  function ogni(f){for(var id in W.leghe)W.leghe[id].teams.forEach(function(t){f(t,id)})}
  function gen(t){return World.gen(W,"rosa",t.n)}
  ogni(function(t,id){var x=rosaDi(W,t.n),r=gen(t),y={};if(x)scarto(y,x.d,RIENTRO);
    if(!x)R[t.n]=nuova(W,LEGHE,id,t);
    else if(t.n===mio)R[t.n]=Rosa.invecchia(x,r,Mercato.sboccio,t.blas===undefined?(t.attAbs+t.difAbs)/2:t.blas,null,M.man&&M.man.gest==="all"?null:Rosa.CORTA,W.seed).rosa;
    else{var z=Rosa.invecchia(x,r,null,0,x.b===1?null:Mercato.dote,null,W.seed,fattoAnno()),q=QUOTA_GIOV*z.extra;R[t.n]=z.rosa;t.attAbs+=q;t.difAbs+=q;t.qualAbs+=q;if(x.b===1)R[t.n]=Rosa.riallinea(R[t.n],t,r).rosa;else C.push({n:t.n,t0:t,t:meno(t,y.d),R:R[t.n],id:id,d:y.d})}
    if(y.d)R[t.n].d=y.d;
    t.fa*=FORMA_STAG;t.fd*=FORMA_STAG});
  mosse=Mercato.scambi(C,World.gen(W,"mercato"));
  tieni(C);
  C.forEach(function(c){R[c.n]=Rosa.riallinea(c.R,c.t,World.gen(W,"ritocchi",c.n),0,true).rosa;if(c.d)R[c.n].d=c.d});
  var x=mio&&rosaDi(W,mio);if(x&&x.f&&R[mio]){var I=indice(R[mio]);R[mio].f={m:x.f.m,t:x.f.t.map(function(id){return I[id]?id:""})};if(x.k)R[mio].k=x.k} /* chi resta in panchina ritrova le sue scelte */
  var V=M?lega(W,M.fine&&M.fine.scelta||M.n):{};for(var n in R)if(!V[n])R[n].g.forEach(sana);
  if(M)delete M.nov;W.rose=R;W.pr=1;if(mio)misura(W,mio);forze(W);return mosse;
}

function novOk(l){
  function int(x,a,b){return typeof x==="number"&&x===Math.floor(x)&&x>=a&&x<=b}function id(x){return typeof x==="string"&&/^[0-9a-z]{1,8}-[0-9a-z]{1,8}$/.test(x)}
  function mappa(o,f){return !!o&&typeof o==="object"&&!Array.isArray(o)&&Object.keys(o).every(function(k){return id(k)&&f(o[k])})}
  return Array.isArray(l)&&l.length<=2&&l.every(function(x){return !!x&&int(x.pr,0,2*World.SETT+3)&&int(x.eu,0,1)&&int(x.casa,0,1)&&typeof x.avv==="string"&&x.avv.length<=60&&!/[<>"`]/.test(x.avv)&&int(x.gf,0,99)&&int(x.gs,0,99)
    &&Array.isArray(x.gol)&&x.gol.every(function(y){return Array.isArray(y)&&(y.length===2||y.length===3&&(y[2]===""||id(y[2])))&&id(y[0])&&int(y[1],1,140)})&&(x.porta===undefined||mappa(x.porta,function(y){return Array.isArray(y)&&y.length===3&&y.every(function(z){return int(z,0,99)})}))&&(x.sv===undefined||Array.isArray(x.sv)&&x.sv.every(id))&&Array.isArray(x.am)&&x.am.every(id)&&Array.isArray(x.es)&&x.es.every(id)
    &&(x.mom===undefined||x.mom===null||id(x.mom.id)&&int(x.mom.io,0,1)&&typeof x.mom.n==="string"&&x.mom.n.length<=60&&!/[<>"`]/.test(x.mom.n))&&mappa(x.voti,function(y){return int(y,1,10)})&&mappa(x.inf,function(y){return int(y,1,34)})&&mappa(x.squal,function(y){return !!y&&int(y.q,1,4)&&(y.per==="rosso"||y.per==="gialli")})});
}
/* ---- controllo dei dati letti da file: null se va bene ---- */
function controlla(W){
  var R=W.rose,v=W.live,n=0,id,i;if(R===undefined)return v&&v.campo?"rose mancanti":null;
  function num(x){return typeof x==="number"&&isFinite(x)}function int(x,a,b){return num(x)&&x===Math.floor(x)&&x>=a&&x<=b}function tempo(x){return num(x)&&x>=0&&x<=1.3334}
  if(!R||typeof R!=="object"||Array.isArray(R)||!int(W.pr,0,2*World.SETT+3))return "rose non valide";
  for(id in W.leghe)for(i=0;i<W.leghe[id].teams.length;i++){var t=W.leghe[id].teams[i],x=rosaDi(W,t.n);n++;if(!x||x.n!==t.n||Rosa.controlla(x).length)return "rosa di "+t.n+" non valida"}
  if(Object.keys(R).length!==n)return "rose non valide";
  if(W.mio&&W.mio.nov!==undefined&&!novOk(W.mio.nov))return "novità della settimana non valide";
  if(!v||!v.campo)return null;
  var C=v.campo;
  function lato(S,nome){
    if(S===null)return !rosaGara(W,nome);var r=rosaGara(W,S.n);if(!r||S.n!==nome||!Object.prototype.hasOwnProperty.call(Rosa.MODULI,S.m)||S.eu!==undefined&&S.eu!==1)return false;var I=indice(r),vis={};
    if(S.z!==undefined&&(!S.z||typeof S.z!=="object"||Array.isArray(S.z)||!Object.keys(S.z).every(function(k){return Object.prototype.hasOwnProperty.call(I,k)&&/^[DCA]$/.test(S.z[k])})))return false;
    function uomo(y,k){if(!Array.isArray(y)||y.length!==k||!Object.prototype.hasOwnProperty.call(I,y[0])||vis[y[0]]||!/^[PDCA]$/.test(y[1])||!tempo(y[2]))return false;vis[y[0]]=1;return true}
    return Array.isArray(S.t)&&S.t.length>0&&S.t.length<=11&&S.t.every(function(y){return uomo(y,4)&&/^[SCDsdtmqQeE]$/.test(y[3])})&&Array.isArray(S.u)&&S.u.every(function(y){return uomo(y,5)&&tempo(y[3])&&(y[4]===""||Object.prototype.hasOwnProperty.call(I,y[4]))})
      &&int(S.r,0,CAMBI+1)&&num(S.k)&&S.k>=0&&S.k<=10&&S.s.length===2&&S.s.every(num)&&S.f0.length===2&&S.f0.every(num)&&S.q.length<=CONTROLLI.length&&S.q.every(tempo);
  }
  function passi(l,re){return l===undefined||Array.isArray(l)&&l.length<=40&&l.every(function(x){return Array.isArray(x)&&x.length===2&&tempo(x[0])&&re(x[1])})}
  if(["h","a"].some(function(c){var S=C[c];return S&&!(passi(S.mm,function(m){return Object.prototype.hasOwnProperty.call(Rosa.MODULI,m)})&&(S.m0===undefined||Object.prototype.hasOwnProperty.call(Rosa.MODULI,S.m0)))})||v.umo!==undefined&&!(v.umo&&["h","a"].every(function(c){return Array.isArray(v.umo[c])&&passi(v.umo[c],function(a){return /^[eod]$/.test(a)})})))return "scelte della partita non valide";
  var c=nomi(W,v);
  if(!lato(C.h,c[0])||!lato(C.a,c[1]))return "formazione in campo non valida";
  function carta(max,k){return function(l){return Array.isArray(l)&&l.length<=max&&l.every(function(x){return (x.c==="h"||x.c==="a")&&C[x.c]&&tempo(x.t)&&indice(rosaGara(W,C[x.c].n))[x.g]&&(x.ok===undefined||x.ok===1||x.ok===-1)&&(!k||num(x[k]))})}}
  if(!carta(8,"u")(v.rossi)||!carta(44)(v.gialli)||!carta(22,"s")(v.inf)||!v.inf.every(function(x){return int(x.s,1,34)}))return "cartellini non validi";
  return null;
}
return {aggiungi:aggiungi,mezza:mezza,inverno:inverno,passa:passa,noto:noto,precisione:precisione,vista:vista,misura:misura,imposta:imposta,riordina:riordina,squadra:squadra,posti:posti,latiDi:latiDi,scontro:scontro,affiatamento:affiatamento,distinta:distinta,tiratori:tiratori,candidati:candidati,cambio:cambio,assicura:assicura,aggiorna:aggiorna,settimana:settimana,coppa:coppa,prepara:prepara,annata:annata,controlla:controlla,entra:entra,supplementari:supplementari,effetti:effetti,prossimo:prossimo,fatto:fatto,gialli:gialli,marcatore:marcatore,
  estate:estate,vicine:vicine,cambiata:cambiata,proposta:proposta,tattica:tattica,indirizzo:indirizzo,pagella:pagella,votiFinali:votiFinali,graduatoria:graduatoria,mom:mom,rosaDi:rosaDi,schiera:schiera,segnaAtt:segnaAtt,aCoseFatte:aCoseFatte,giocato:giocato,fiato:fiato,config:function(o){if("STAFF" in o)STAFF=o.STAFF;if("PESO_FORMA" in o)PESO_FORMA=o.PESO_FORMA;if("STANCO" in o)STANCO=o.STANCO;if("TIPICO" in o)TIPICO=o.TIPICO}};
})(typeof module!=="undefined"?require("./engine.js"):Engine,typeof module!=="undefined"?require("./world.js"):World,typeof module!=="undefined"?require("./rosa.js"):Rosa,typeof module!=="undefined"?require("./coppe.js"):Coppe,typeof module!=="undefined"?require("./partita_stat.js"):PartitaStat,typeof module!=="undefined"?require("./spareggi.js"):Spareggi,typeof module!=="undefined"?require("./mercato.js"):Mercato,typeof module!=="undefined"?require("./reali.js"):Reali,typeof module!=="undefined"?require("./staff.js"):Staff,typeof module!=="undefined"?require("./effetti.js"):Effetti,typeof module!=="undefined"?require("./nomi.js"):Nomi);
if(typeof module!=="undefined")module.exports=Campo;
