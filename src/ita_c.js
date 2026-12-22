// Serie C a girone unico (non esiste nella realtà: i gironi sono tre). Le forze vengono da ClubElo, non dalle classifiche, perché le squadre non si sono incontrate tutte.
// Classifiche: it.wikipedia.org, Serie C 2026-2027 (al 20 dicembre 2026) e 2025-2026, punti fatti sul campo. Scelte in docs/PROGETTO.md.
module.exports={
// [nome, ClubElo al 21 dicembre 2026, 2026-27 [partite, gol fatti, subiti, punti], 2025-26 se era in C]: i gol servono solo a dividere la forza tra attacco e difesa
SQUADRE:[
  ["Spezia",1568,[19,37,12,48]],
  ["Brescia",1561,[19,35,15,42],[38,49,24,69]],
  ["Ravenna",1546,[19,42,12,45],[36,50,30,73]],
  ["Bari",1506,[19,26,17,32]],
  ["Catania",1504,[19,32,18,29],[38,54,25,70]],
  ["Salernitana",1493,[19,23,23,24],[38,50,42,69]],
  ["Pescara",1482,[19,28,20,33]],
  ["Reggiana",1456,[19,25,21,26]],
  ["Cosenza",1418,[19,18,31,21],[38,58,40,67]],
  ["Torres",1400,[19,20,21,28],[36,32,45,36]],
  ["Campobasso",1382,[19,24,33,24],[36,49,37,61]],
  ["Perugia",1378,[19,24,26,25],[36,38,44,38]],
  ["Forlì",1369,[19,25,25,26],[36,41,52,40]],
  ["Gubbio",1348,[19,20,31,17],[36,31,32,48]],
  ["Livorno",1347,[19,20,24,24],[36,39,51,43]],
  ["Vis Pesaro",1335,[19,20,36,13],[36,38,36,46]],
  ["Pro Vercelli",1321,[19,20,30,23],[38,39,55,46]],
  ["Carpi",1317,[19,20,33,17],[36,35,48,40]],
  ["Sambenedettese",1316,[19,23,33,16],[36,30,37,37]],
  ["Foggia",1273,[19,18,28,18],[38,28,60,27]]],
// restano sotto la C e possono salire. ELO = forza vera di ClubElo, giocano in C nella realtà; STIMA = ipotesi, ClubElo non le copre
ELO:{"Cittadella":1475,"Treviso":1451,"Lecco":1451,"Latina":1408,"Crotone":1400,"AlbinoLeffe":1378,"Grosseto":1360,"Novara":1361,"Potenza":1509,"Trento":1489,"Casertana":1482},
STIMA:{"Ternana":1290,"Triestina":1290,"Pro Patria":1290,"Trapani":1290,"Siracusa":1290,"Rimini":1280,"Reggina":1290,"Piacenza":1280,"Ancona":1280,"Siena":1280,"Messina":1260,"Nocerina":1270,"Varese":1260,"SPAL":1260,"Alessandria":1240,"Lucchese":1250,"Taranto":1250,"Fermana":1240,"Maceratese":1240,"Fano":1230},
SOTTO:5,        // nessuna di quelle rimaste fuori vale più della media della C meno 5 punti interni (come nelle coppe nazionali)
PUNTI:[89,69,64,64,63,59,56,55,53,52,50,48,47,46,45,41,40,36,25,23], // girone A 2025-26, l'unico con 20 squadre tutte arrivate in fondo
SD:15.2,        // dispersione dei punti: media dei tre gironi 2025-26 (15,1; 15,6 su 36 gare; 14,2)
GOL:2.48        // gol a partita: 2026-27 (2,59 su 570 gare) a peso 1, 2025-26 (2,37) a peso 0,5
};
