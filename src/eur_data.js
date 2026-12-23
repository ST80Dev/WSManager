// Classifiche dei campionati europei aggiunti dopo Italia e Inghilterra, generate da studi/europa/genera.py (fonte: Wikipedia, 21 dicembre 2026).
// Squadra,P,V,N,S,GF,GS. I punti si ricavano da vittorie e pareggi: penalizzazioni escluse.
const T={
ESP_1_27:`Barcelona,18,17,0,1,71,18
Real Madrid,18,14,1,3,47,14
Atlético Madrid,18,12,2,4,39,22
Real Betis,17,9,4,4,29,25
Sevilla,17,8,5,4,32,23
Athletic Bilbao,17,7,6,4,28,18
Villarreal,17,8,3,6,29,21
Real Sociedad,18,8,1,9,28,37
Alavés,17,6,6,5,27,24
Espanyol,17,5,6,6,19,17
Rayo Vallecano,17,6,3,8,21,32
Racing Santander,17,6,3,8,25,40
Deportivo La Coruña,17,4,7,6,20,27
Osasuna,17,5,4,8,17,32
Valencia,17,4,5,8,15,25
Getafe,17,4,4,9,9,26
Celta Vigo,17,2,8,7,14,21
Levante,17,2,7,8,22,31
Elche,17,2,6,9,17,28
Málaga,17,0,5,12,15,43`,
ESP_1_26:`Barcelona,38,31,1,6,95,36
Real Madrid,38,27,5,6,77,35
Villarreal,38,22,6,10,72,46
Atlético Madrid,38,21,6,11,62,44
Real Betis,38,15,15,8,59,48
Celta Vigo,38,14,12,12,53,48
Getafe,38,15,6,17,32,38
Rayo Vallecano,38,12,14,12,41,44
Valencia,38,13,10,15,46,55
Real Sociedad,38,11,13,14,59,61
Espanyol,38,12,10,16,43,55
Athletic Bilbao,38,13,6,19,43,58
Sevilla,38,12,7,19,46,60
Alavés,38,11,10,17,44,56
Elche,38,10,13,15,49,57
Levante,38,11,9,18,47,61
Osasuna,38,11,9,18,44,50
Mallorca,38,11,9,18,47,57
Girona,38,9,14,15,39,55
Oviedo,38,6,11,21,26,60`,
ESP_1_25:`Barcelona,38,28,4,6,102,39
Real Madrid,38,26,6,6,78,38
Atlético Madrid,38,22,10,6,68,30
Athletic Bilbao,38,19,13,6,54,29
Villarreal,38,20,10,8,71,51
Real Betis,38,16,12,10,57,50
Celta Vigo,38,16,7,15,59,57
Rayo Vallecano,38,13,13,12,41,45
Osasuna,38,12,16,10,48,52
Mallorca,38,13,9,16,35,44
Real Sociedad,38,13,7,18,35,46
Valencia,38,11,13,14,44,54
Getafe,38,11,9,18,34,39
Espanyol,38,11,9,18,40,51
Alavés,38,10,12,16,38,48
Girona,38,11,8,19,44,60
Sevilla,38,10,11,17,42,55
Leganés,38,9,13,16,39,56
Las Palmas,38,8,8,22,40,61
Valladolid,38,4,4,30,26,90`,
ESP_1_24:`Real Madrid,38,29,8,1,87,26
Barcelona,38,26,7,5,79,44
Girona,38,25,6,7,85,46
Atlético Madrid,38,24,4,10,70,43
Athletic Bilbao,38,19,11,8,61,37
Real Sociedad,38,16,12,10,51,39
Real Betis,38,14,15,9,48,45
Villarreal,38,14,11,13,65,65
Valencia,38,13,10,15,40,45
Alavés,38,12,10,16,36,46
Osasuna,38,12,9,17,45,56
Getafe,38,10,13,15,42,54
Celta Vigo,38,10,11,17,46,57
Sevilla,38,10,11,17,48,54
Mallorca,38,8,16,14,33,44
Las Palmas,38,10,10,18,33,47
Rayo Vallecano,38,8,14,16,29,48
Cádiz,38,6,15,17,26,55
Almería,38,3,12,23,43,75
Granada,38,4,9,25,38,79`,
ESP_2_27:`Castellón,19,14,4,1,35,6
Almería,19,12,3,4,34,21
Burgos,19,10,3,6,28,25
Eibar,19,9,5,5,28,19
Mallorca,19,8,8,3,21,12
Granada,19,9,5,5,25,19
Girona,19,9,4,6,31,20
Córdoba,19,9,3,7,38,33
Valladolid,19,8,4,7,31,27
Sporting Gijón,19,8,4,7,19,20
Las Palmas,19,8,3,8,28,30
Oviedo,19,7,5,7,24,25
Sabadell,19,5,10,4,17,17
Tenerife,19,5,9,5,21,24
Eldense,19,7,3,9,23,27
Andorra,19,7,2,10,25,32
Leganés,19,5,5,9,20,33
Albacete,19,5,4,10,22,29
Real Sociedad B,19,4,5,10,23,34
Celta Fortuna,19,3,7,9,24,34
Cádiz,19,3,6,10,26,29
Ceuta,19,1,4,14,16,43`,
ESP_2_26:`Racing Santander,42,25,7,10,90,61
Deportivo La Coruña,42,22,11,9,65,44
Almería,42,22,8,12,81,63
Málaga,42,21,10,11,75,52
Las Palmas,42,20,13,9,57,40
Castellón,42,20,12,10,70,51
Burgos,42,20,12,10,48,33
Eibar,42,19,10,13,52,40
Córdoba,42,17,10,15,57,61
Sporting Gijón,42,18,7,17,60,54
Ceuta,42,17,10,15,51,63
Albacete,42,16,11,15,56,55
Andorra,42,16,10,16,62,54
Granada,42,12,12,18,50,56
Real Sociedad B,42,12,11,19,52,61
Leganés,42,11,13,18,43,51
Valladolid,42,12,10,20,44,57
Cádiz,42,11,10,21,41,61
Mirandés,42,10,10,22,47,69
Huesca,42,9,11,22,41,63
Cultural Leonesa,42,9,10,23,39,68
Zaragoza,42,8,12,22,35,59`,
ESP_2_25:`Levante,42,22,13,7,69,42
Elche,42,22,11,9,59,34
Oviedo,42,21,12,9,56,42
Mirandés,42,22,9,11,59,40
Racing Santander,42,20,11,11,65,51
Almería,42,19,12,11,72,55
Granada,42,18,11,13,65,54
Huesca,42,18,10,14,58,49
Eibar,42,15,13,14,44,41
Albacete,42,15,13,14,57,57
Sporting Gijón,42,14,14,14,57,54
Burgos,42,15,10,17,41,48
Cádiz,42,14,13,15,55,53
Córdoba,42,14,13,15,59,63
Deportivo La Coruña,42,13,14,15,56,54
Málaga,42,12,17,13,42,46
Castellón,42,14,11,17,65,63
Zaragoza,42,13,12,17,56,63
Eldense,42,11,12,19,44,63
Tenerife,42,8,12,22,35,55
Racing Ferrol,42,6,12,24,22,64
Cartagena,42,6,5,31,33,78`,
ESP_2_24:`Leganés,42,20,14,8,56,27
Valladolid,42,21,9,12,51,36
Eibar,42,21,8,13,72,48
Espanyol,42,17,18,7,59,40
Sporting Gijón,42,18,11,13,51,42
Oviedo,42,17,13,12,55,39
Racing Santander,42,18,10,14,63,55
Levante,42,13,20,9,49,45
Burgos,42,16,11,15,52,54
Racing Ferrol,42,15,14,13,49,52
Elche,42,16,11,15,43,46
Tenerife,42,15,11,16,38,41
Albacete,42,12,15,15,50,56
Cartagena,42,14,9,19,37,51
Zaragoza,42,12,15,15,42,42
Eldense,42,12,14,16,46,56
Huesca,42,11,16,15,36,33
Mirandés,42,12,13,17,47,55
Amorebieta,42,11,12,19,37,53
Alcorcón,42,10,14,18,32,53
Andorra,42,11,10,21,33,53
Villarreal B,42,11,10,21,41,62`,
GER_1_27:`Bayer Leverkusen,14,10,1,3,36,20
SC Freiburg,14,9,3,2,30,15
Borussia Dortmund,14,9,3,2,23,13
Bayern München,14,8,5,1,34,13
RB Leipzig,14,8,1,5,38,23
FC Augsburg,14,6,3,5,34,27
SV Elversberg,14,6,2,6,27,28
Eintracht Frankfurt,14,5,5,4,23,29
Werder Bremen,14,5,4,5,25,25
TSG Hoffenheim,14,6,1,7,25,25
1. FC Köln,14,4,5,5,22,20
Mainz 05,14,5,2,7,27,30
VfB Stuttgart,14,5,2,7,22,25
Hamburger SV,14,5,2,7,14,29
SC Paderborn,14,3,4,7,19,24
Schalke 04,14,3,4,7,11,22
Union Berlin,14,1,4,9,12,37
Borussia Mönchengladbach,14,1,3,10,19,36`,
GER_1_26:`Bayern München,34,28,5,1,122,36
Borussia Dortmund,34,22,7,5,70,34
RB Leipzig,34,20,5,9,66,47
VfB Stuttgart,34,18,8,8,71,49
TSG Hoffenheim,34,18,7,9,65,52
Bayer Leverkusen,34,17,8,9,68,47
SC Freiburg,34,13,8,13,51,57
Eintracht Frankfurt,34,11,11,12,61,65
FC Augsburg,34,12,7,15,45,61
Mainz 05,34,10,10,14,44,53
Union Berlin,34,10,9,15,44,58
Borussia Mönchengladbach,34,9,11,14,42,53
Hamburger SV,34,9,11,14,40,54
1. FC Köln,34,7,11,16,49,63
Werder Bremen,34,8,8,18,37,60
VfL Wolfsburg,34,7,8,19,45,69
1. FC Heidenheim,34,6,8,20,41,72
FC St. Pauli,34,6,8,20,29,60`,
GER_1_25:`Bayern München,34,25,7,2,99,32
Bayer Leverkusen,34,19,12,3,72,43
Eintracht Frankfurt,34,17,9,8,68,46
Borussia Dortmund,34,17,6,11,71,51
SC Freiburg,34,16,7,11,49,53
Mainz 05,34,14,10,10,55,43
RB Leipzig,34,13,12,9,53,48
Werder Bremen,34,14,9,11,54,57
VfB Stuttgart,34,14,8,12,64,53
Borussia Mönchengladbach,34,13,6,15,55,57
VfL Wolfsburg,34,11,10,13,56,54
FC Augsburg,34,11,10,13,35,51
Union Berlin,34,10,10,14,35,51
FC St. Pauli,34,8,8,18,28,41
TSG Hoffenheim,34,7,11,16,46,68
1. FC Heidenheim,34,8,5,21,37,64
Holstein Kiel,34,6,7,21,49,80
VfL Bochum,34,6,7,21,33,67`,
GER_1_24:`Bayer Leverkusen,34,28,6,0,89,24
VfB Stuttgart,34,23,4,7,78,39
Bayern München,34,23,3,8,94,45
RB Leipzig,34,19,8,7,77,39
Borussia Dortmund,34,18,9,7,68,43
Eintracht Frankfurt,34,11,14,9,51,50
TSG Hoffenheim,34,13,7,14,66,66
1. FC Heidenheim,34,10,12,12,50,55
Werder Bremen,34,11,9,14,48,54
SC Freiburg,34,11,9,14,45,58
FC Augsburg,34,10,9,15,50,60
VfL Wolfsburg,34,10,7,17,41,56
Mainz 05,34,7,14,13,39,51
Borussia Mönchengladbach,34,7,13,14,56,67
Union Berlin,34,9,6,19,33,58
VfL Bochum,34,7,12,15,42,74
1. FC Köln,34,5,12,17,28,60
Darmstadt 98,34,3,8,23,30,86`,
GER_2_27:`Hertha BSC,16,13,3,0,41,14
1. FC Magdeburg,16,10,3,3,36,19
VfL Wolfsburg,16,7,6,3,33,21
1. FC Nürnberg,16,7,5,4,32,24
1. FC Kaiserslautern,16,7,5,4,18,19
VfL Bochum,16,7,2,7,22,21
Dynamo Dresden,16,6,4,6,26,26
1. FC Heidenheim,16,6,4,6,29,32
Hannover 96,16,6,4,6,21,27
Arminia Bielefeld,16,5,6,5,22,21
FC St. Pauli,16,4,7,5,19,23
Darmstadt 98,16,5,4,7,16,25
Eintracht Braunschweig,16,5,3,8,25,26
Holstein Kiel,16,4,5,7,19,18
Energie Cottbus,16,4,5,7,22,30
VfL Osnabrück,16,3,5,8,17,23
Greuther Fürth,16,3,4,9,16,28
Karlsruher SC,16,3,3,10,20,37`,
GER_2_26:`Schalke 04,34,21,7,6,50,31
SV Elversberg,34,18,8,8,64,39
SC Paderborn,34,18,8,8,59,45
Hannover 96,34,16,12,6,60,44
Darmstadt 98,34,13,13,8,57,45
1. FC Kaiserslautern,34,16,4,14,52,47
Hertha BSC,34,14,9,11,47,44
1. FC Nürnberg,34,12,10,12,47,45
VfL Bochum,34,11,11,12,49,47
Karlsruher SC,34,12,8,14,53,64
Dynamo Dresden,34,11,8,15,54,53
Holstein Kiel,34,11,8,15,44,48
Arminia Bielefeld,34,10,9,15,53,51
1. FC Magdeburg,34,12,3,19,52,58
Eintracht Braunschweig,34,10,7,17,36,54
Greuther Fürth,34,10,7,17,49,68
Fortuna Düsseldorf,34,11,4,19,33,53
Preußen Münster,34,6,12,16,38,61`,
GER_2_25:`1. FC Köln,34,18,7,9,53,38
Hamburger SV,34,16,11,7,78,44
SV Elversberg,34,16,10,8,64,37
SC Paderborn,34,15,10,9,56,46
1. FC Magdeburg,34,14,11,9,64,52
Fortuna Düsseldorf,34,14,11,9,57,52
1. FC Kaiserslautern,34,15,8,11,56,55
Karlsruher SC,34,14,10,10,57,55
Hannover 96,34,13,12,9,41,36
1. FC Nürnberg,34,14,6,14,60,57
Hertha BSC,34,12,8,14,49,51
Darmstadt 98,34,11,9,14,56,55
Greuther Fürth,34,10,9,15,45,59
Schalke 04,34,10,8,16,52,62
Preußen Münster,34,8,12,14,40,43
Eintracht Braunschweig,34,8,11,15,38,64
SSV Ulm,34,6,12,16,36,48
Jahn Regensburg,34,6,7,21,23,71`,
GER_2_24:`FC St. Pauli,34,20,9,5,62,36
Holstein Kiel,34,21,5,8,65,39
Fortuna Düsseldorf,34,18,9,7,72,40
Hamburger SV,34,17,7,10,64,44
Karlsruher SC,34,15,10,9,68,48
Hannover 96,34,13,13,8,59,44
SC Paderborn,34,15,7,12,54,54
Greuther Fürth,34,14,8,12,50,49
Hertha BSC,34,13,9,12,69,59
Schalke 04,34,12,7,15,53,60
SV Elversberg,34,12,7,15,49,63
1. FC Nürnberg,34,11,7,16,43,64
1. FC Kaiserslautern,34,11,6,17,59,64
1. FC Magdeburg,34,9,11,14,46,54
Eintracht Braunschweig,34,11,5,18,37,53
Wehen Wiesbaden,34,8,8,18,36,50
Hansa Rostock,34,9,4,21,30,57
VfL Osnabrück,34,6,10,18,31,69`,
GER_3_27:`Viktoria Köln,18,14,2,2,52,21
MSV Duisburg,18,12,3,3,44,25
Rot-Weiss Essen,18,12,3,3,30,16
Alemannia Aachen,18,10,3,5,32,23
1. FC Saarbrücken,18,9,2,7,39,31
TSG Hoffenheim II,18,9,1,8,29,24
FC Ingolstadt,18,8,4,6,25,27
Wehen Wiesbaden,18,7,5,6,31,22
Hansa Rostock,18,7,5,6,27,27
Waldhof Mannheim,18,7,2,9,26,28
Fortuna Düsseldorf,18,6,5,7,21,23
Preußen Münster,18,6,5,7,25,31
VfB Stuttgart II,18,6,4,8,29,33
SC Verl,18,5,5,8,24,35
SV Meppen,18,5,4,9,21,26
Jahn Regensburg,18,4,6,8,28,30
Sonnenhof Großaspach,18,5,3,10,22,36
Würzburger Kickers,18,5,2,11,24,39
Fortuna Köln,18,4,4,10,17,26
TSV Havelse,18,3,4,11,23,46`,
GER_3_26:`VfL Osnabrück,38,24,8,6,66,34
Energie Cottbus,38,21,9,8,72,51
Rot-Weiss Essen,38,20,10,8,78,66
MSV Duisburg,38,19,11,8,66,49
Hansa Rostock,38,18,13,7,74,49
SC Verl,38,18,10,10,82,48
Alemannia Aachen,38,19,7,12,76,57
1860 München,38,15,11,12,54,53
Wehen Wiesbaden,38,15,8,15,54,52
Waldhof Mannheim,38,15,7,16,59,72
Viktoria Köln,38,15,6,17,51,53
FC Ingolstadt,38,13,10,15,65,56
Jahn Regensburg,38,14,7,17,54,58
VfB Stuttgart II,38,13,7,18,57,69
1. FC Saarbrücken,38,10,14,14,51,57
TSG Hoffenheim II,38,12,7,19,65,71
TSV Havelse,38,9,8,21,57,89
Erzgebirge Aue,38,7,13,18,51,70
SSV Ulm,38,9,6,23,49,78
1. FC Schweinfurt,38,5,6,27,38,87`,
GER_3_25:`Arminia Bielefeld,38,21,9,8,64,36
Dynamo Dresden,38,20,10,8,71,40
1. FC Saarbrücken,38,18,11,9,59,47
Energie Cottbus,38,18,8,12,64,54
Hansa Rostock,38,18,6,14,54,46
Viktoria Köln,38,18,5,15,59,48
SC Verl,38,15,12,11,62,55
Rot-Weiss Essen,38,16,8,14,55,54
Wehen Wiesbaden,38,15,10,13,59,60
FC Ingolstadt,38,14,12,12,72,63
1860 München,38,15,8,15,57,61
Alemannia Aachen,38,12,14,12,44,44
Erzgebirge Aue,38,15,5,18,52,65
VfL Osnabrück,38,13,9,16,46,55
VfB Stuttgart II,38,12,11,15,49,59
Waldhof Mannheim,38,11,13,14,43,45
Borussia Dortmund II,38,11,10,17,53,60
Hannover 96 II,38,9,10,19,51,70
SV Sandhausen,38,9,8,21,49,69
SpVgg Unterhaching,38,4,13,21,40,72`,
GER_3_24:`SSV Ulm,38,23,8,7,65,38
Preußen Münster,38,19,10,9,68,49
Jahn Regensburg,38,17,12,9,51,42
Dynamo Dresden,38,19,5,14,58,40
1. FC Saarbrücken,38,15,15,8,60,43
Erzgebirge Aue,38,16,12,10,51,47
Rot-Weiss Essen,38,17,8,13,60,53
SV Sandhausen,38,15,11,12,58,57
SpVgg Unterhaching,38,16,7,15,50,49
FC Ingolstadt,38,14,12,12,65,51
Borussia Dortmund II,38,14,12,12,58,53
SC Verl,38,14,11,13,59,56
Viktoria Köln,38,13,10,15,59,65
Arminia Bielefeld,38,11,13,14,48,47
1860 München,38,13,7,18,40,42
Waldhof Mannheim,38,11,10,17,51,60
Hallescher FC,38,11,7,20,50,68
MSV Duisburg,38,8,10,20,41,65
VfB Lübeck,38,6,14,18,37,77
SC Freiburg II,38,8,6,24,37,64`,
FRA_1_27:`Paris Saint-Germain,14,11,2,1,31,12
Marseille,14,9,0,5,29,18
Paris FC,14,7,3,4,21,13
Lyon,14,7,2,5,20,15
Monaco,14,6,5,3,21,18
Rennes,14,7,2,5,32,30
Lille,14,6,4,4,16,13
Lorient,14,6,4,4,14,11
Brest,14,6,3,5,23,17
Lens,14,6,2,6,25,20
Nice,14,6,2,6,22,19
Toulouse,14,4,6,4,20,20
Le Mans,14,3,6,5,17,24
Troyes,14,4,2,8,13,24
Strasbourg,14,4,1,9,21,27
Auxerre,14,3,4,7,16,29
Angers,14,3,2,9,13,30
Le Havre,14,2,2,10,14,28`,
FRA_1_26:`Paris Saint-Germain,34,24,4,6,74,29
Lens,34,22,4,8,66,35
Lille,34,18,7,9,52,37
Lyon,34,18,6,10,53,40
Marseille,34,18,5,11,63,45
Rennes,34,17,8,9,59,50
Monaco,34,16,6,12,60,54
Strasbourg,34,15,8,11,58,47
Toulouse,34,12,9,13,47,46
Lorient,34,11,12,11,48,51
Paris FC,34,11,11,12,47,50
Brest,34,10,9,15,43,55
Angers,34,9,9,16,29,48
Le Havre,34,7,14,13,32,44
Auxerre,34,8,10,16,34,44
Nice,34,7,11,16,37,60
Nantes,34,5,9,20,29,52
Metz,34,3,8,23,32,76`,
FRA_1_25:`Paris Saint-Germain,34,26,6,2,92,35
Marseille,34,20,5,9,74,47
Monaco,34,18,7,9,63,41
Nice,34,17,9,8,66,41
Lille,34,17,9,8,52,36
Lyon,34,17,6,11,65,46
Strasbourg,34,16,9,9,56,44
Lens,34,15,7,12,42,39
Brest,34,15,5,14,52,59
Toulouse,34,11,9,14,44,43
Auxerre,34,11,9,14,48,51
Rennes,34,13,2,19,51,50
Nantes,34,8,12,14,39,52
Angers,34,10,6,18,32,53
Le Havre,34,10,4,20,40,71
Reims,34,8,9,17,33,47
Saint-Étienne,34,8,6,20,39,77
Montpellier,34,4,4,26,23,79`,
FRA_1_24:`Paris Saint-Germain,34,22,10,2,81,33
Monaco,34,20,7,7,68,42
Brest,34,17,10,7,53,34
Lille,34,16,11,7,52,34
Nice,34,15,10,9,40,29
Lyon,34,16,5,13,49,55
Lens,34,14,9,11,45,37
Marseille,34,13,11,10,52,41
Reims,34,13,8,13,42,47
Rennes,34,12,10,12,53,46
Toulouse,34,11,10,13,42,46
Montpellier,34,10,12,12,43,48
Strasbourg,34,10,9,15,38,50
Nantes,34,9,6,19,30,55
Le Havre,34,7,11,16,34,45
Metz,34,8,5,21,35,58
Lorient,34,7,8,19,43,66
Clermont,34,5,10,19,26,60`,
FRA_2_27:`Saint-Étienne,15,10,3,2,29,14
Nancy,15,9,3,3,19,10
Reims,15,7,6,2,27,17
Montpellier,15,7,5,3,19,11
Dunkerque,15,7,3,5,27,23
Metz,15,6,5,4,26,22
Red Star,15,7,2,6,19,21
Dijon,15,6,4,5,22,20
Pau,15,6,3,6,23,22
Annecy,15,6,3,6,23,25
Boulogne,15,4,7,4,18,15
Nantes,15,4,5,6,18,21
Guingamp,15,5,2,8,19,23
Rodez,15,5,1,9,22,28
Sochaux,15,2,7,6,10,18
Laval,15,3,4,8,20,30
Clermont,15,1,9,5,14,23
Grenoble,15,3,2,10,14,26`,
FRA_2_26:`Troyes,34,20,7,7,60,33
Le Mans,34,16,14,4,50,31
Saint-Étienne,34,18,6,10,59,38
Red Star,34,16,10,8,45,37
Rodez,34,15,13,6,45,39
Reims,34,14,14,6,53,35
Annecy,34,15,7,12,49,39
Montpellier,34,14,9,11,41,31
Pau,34,12,9,13,48,62
Dunkerque,34,11,10,13,53,45
Guingamp,34,10,10,14,42,49
Grenoble,34,8,15,11,33,39
Clermont,34,9,10,15,38,44
Nancy,34,9,10,15,35,52
Boulogne,34,9,9,16,34,49
Laval,34,6,14,14,30,48
Bastia,34,5,13,16,23,39
Amiens,34,6,6,22,37,65`,
FRA_2_25:`Lorient,34,22,5,7,68,31
Paris FC,34,21,6,7,55,33
Metz,34,18,11,5,63,34
Dunkerque,34,17,5,12,47,40
Guingamp,34,17,4,13,57,45
Annecy,34,14,9,11,42,42
Laval,34,14,8,12,44,38
Bastia,34,11,15,8,43,37
Grenoble,34,13,7,14,43,44
Troyes,34,13,5,16,36,34
Amiens,34,13,4,17,38,50
Ajaccio,34,12,6,16,30,42
Pau,34,10,12,12,39,53
Rodez,34,9,12,13,56,54
Red Star,34,9,11,14,37,51
Clermont,34,7,12,15,30,46
Martigues,34,9,5,20,29,56
Caen,34,5,7,22,31,58`,
FRA_2_24:`Auxerre,38,21,11,6,72,36
Angers,38,20,8,10,56,42
Saint-Étienne,38,19,8,11,48,31
Rodez,38,16,12,10,62,51
Paris FC,38,16,11,11,49,42
Caen,38,17,7,14,51,45
Laval,38,15,10,13,40,45
Amiens,38,12,17,9,36,36
Guingamp,38,13,12,13,44,40
Pau,38,13,12,13,60,57
Grenoble,38,13,12,13,43,44
Bordeaux,38,14,9,15,50,52
Bastia,38,14,9,15,44,48
Annecy,38,12,10,16,49,50
Ajaccio,38,12,10,16,35,46
Dunkerque,38,12,10,16,36,52
Troyes,38,9,14,15,42,50
Quevilly-Rouen,38,7,17,14,51,55
Concarneau,38,10,8,20,39,57
Valenciennes,38,6,11,21,26,54`,
POR_1_27:`Porto,15,14,1,0,38,12
Benfica,15,13,1,1,46,14
Sporting CP,14,9,3,2,31,15
Santa Clara,15,7,5,3,21,13
Gil Vicente,15,7,3,5,15,14
Arouca,15,6,5,4,17,13
Braga,14,6,3,5,19,17
Académico de Viseu,14,6,3,5,18,19
Alverca,15,5,3,7,21,21
Famalicão,15,4,5,6,23,25
Nacional,15,5,2,8,15,25
Moreirense,15,4,4,7,18,27
Vitória Guimarães,15,3,6,6,15,15
Estrela da Amadora,15,3,6,6,22,27
Rio Ave,15,3,3,9,15,32
Casa Pia,15,2,5,8,10,25
Marítimo,14,2,3,9,14,29
Estoril,13,1,3,9,8,23`,
POR_1_26:`Porto,34,28,4,2,66,18
Sporting CP,34,25,7,2,89,24
Benfica,34,23,11,0,74,25
Braga,34,16,11,7,64,36
Famalicão,34,15,11,8,42,29
Gil Vicente,34,13,11,10,47,38
Moreirense,34,12,7,15,37,49
Vitória Guimarães,34,12,6,16,39,51
Arouca,34,12,6,16,47,64
Estoril,34,10,9,15,54,57
Alverca,34,10,9,15,35,52
Santa Clara,34,9,9,16,32,41
Rio Ave,34,8,12,14,35,57
Nacional,34,9,7,18,37,45
Estrela da Amadora,34,6,12,16,38,56
Casa Pia,34,6,12,16,31,57
Tondela,34,6,10,18,27,55
AVS,34,3,12,19,27,67`,
POR_1_25:`Sporting CP,34,25,7,2,88,27
Benfica,34,25,5,4,84,28
Porto,34,22,5,7,65,30
Braga,34,19,9,6,55,30
Santa Clara,34,17,6,11,36,32
Vitória Guimarães,34,14,12,8,47,37
Famalicão,34,12,11,11,44,39
Estoril,34,12,10,12,48,53
Casa Pia,34,12,9,13,39,44
Moreirense,34,10,10,14,42,50
Arouca,34,9,11,14,35,49
Rio Ave,34,9,11,14,39,55
Gil Vicente,34,8,10,16,34,47
Nacional,34,9,7,18,32,50
Estrela da Amadora,34,7,8,19,24,50
Farense,34,6,9,19,25,46
AVS,34,5,12,17,25,60
Boavista,34,6,6,22,24,59`,
POR_1_24:`Sporting CP,34,29,3,2,96,29
Benfica,34,25,5,4,77,28
Porto,34,22,6,6,63,27
Braga,34,21,5,8,71,50
Vitória Guimarães,34,19,6,9,52,38
Moreirense,34,16,7,11,36,35
Arouca,34,13,7,14,54,50
Famalicão,34,10,12,12,37,41
Casa Pia,34,10,8,16,38,50
Farense,34,10,7,17,46,51
Rio Ave,34,6,19,9,38,43
Gil Vicente,34,9,9,16,42,52
Estoril,34,9,6,19,49,58
Estrela da Amadora,34,7,12,15,33,53
Boavista,34,7,11,16,39,62
Portimonense,34,8,8,18,39,72
Vizela,34,5,11,18,36,66
Chaves,34,5,8,21,31,72`,
POR_2_27:`Lusitânia Lourosa,14,8,5,1,25,13
Benfica B,14,8,4,2,21,12
Sporting CP B,14,8,2,4,23,16
Penafiel,15,7,4,4,27,17
Académica,15,7,4,4,22,17
Farense,15,6,3,6,19,19
Tondela,15,6,3,6,19,19
AVS,15,4,7,4,18,18
União de Leiria,14,5,4,5,19,19
Vizela,15,5,4,6,20,21
Leixões,15,5,4,6,20,22
Portimonense,14,5,4,5,9,12
Torreense,14,3,7,4,15,17
Chaves,14,4,3,7,18,27
Amarante,15,3,5,7,14,19
Felgueiras,14,1,9,4,17,20
Porto B,13,3,3,7,14,24
Feirense,15,2,5,8,8,16`,
POR_2_26:`Marítimo,34,20,6,8,50,29
Académico de Viseu,34,17,8,9,58,33
Torreense,34,18,5,11,46,33
Porto B,34,15,6,13,41,42
Vizela,34,14,9,11,39,40
União de Leiria,34,13,11,10,52,46
Leixões,34,15,5,14,46,55
Feirense,34,12,10,12,37,40
Chaves,34,13,6,15,42,40
Benfica B,34,11,11,12,43,44
Felgueiras,34,11,11,12,34,38
Lusitânia Lourosa,34,11,10,13,44,52
Sporting CP B,34,13,3,18,41,34
Penafiel,34,11,8,15,37,39
Farense,34,10,10,14,31,37
Portimonense,34,11,7,16,39,49
Paços de Ferreira,34,9,12,13,34,48
Oliveirense,34,8,10,16,34,49`,
POR_2_25:`Tondela,34,17,13,4,58,35
Alverca,34,17,12,5,58,34
Vizela,34,17,11,6,50,30
Benfica B,34,15,10,9,53,38
Torreense,34,15,9,10,49,42
União de Leiria,34,15,7,12,49,37
Chaves,34,14,9,11,40,34
Feirense,34,13,10,11,35,34
Felgueiras,34,11,13,10,43,38
Académico de Viseu,34,11,12,11,43,41
Penafiel,34,12,9,13,45,47
Marítimo,34,10,13,11,42,48
Leixões,34,10,11,13,37,42
Porto B,34,8,11,15,36,47
Portimonense,34,9,7,18,38,54
Paços de Ferreira,34,9,6,19,34,50
Oliveirense,34,7,8,19,30,64
Mafra,34,6,9,19,29,54`,
POR_2_24:`Santa Clara,34,21,10,3,48,19
Nacional,34,21,8,5,66,35
Marítimo,34,18,10,6,52,29
AVS,34,20,4,10,47,31
Paços de Ferreira,34,14,10,10,42,35
Tondela,34,12,13,9,46,43
Torreense,34,13,9,12,40,37
Benfica B,34,12,9,13,48,48
Porto B,34,12,8,14,51,51
Mafra,34,11,11,12,37,39
Académico de Viseu,34,9,16,9,36,38
União de Leiria,34,11,9,14,44,40
Penafiel,34,11,6,17,31,39
Leixões,34,7,16,11,29,38
Oliveirense,34,8,10,16,37,54
Feirense,34,8,7,19,31,49
Länk Vilaverdense,34,8,4,22,30,59
Belenenses,34,6,8,20,28,59`,
NED_1_27:`PSV Eindhoven,17,13,2,2,55,18
Ajax,17,10,6,1,43,18
Heerenveen,17,10,4,3,34,19
Twente,16,10,3,3,39,17
AZ,17,9,3,5,34,22
Feyenoord,17,7,5,5,45,32
Fortuna Sittard,17,6,6,5,23,25
NEC,17,6,5,6,28,26
Groningen,17,6,5,6,40,39
Go Ahead Eagles,17,5,6,6,28,38
Excelsior,16,6,2,8,23,34
Cambuur,17,5,4,8,33,37
Utrecht,17,5,4,8,28,44
PEC Zwolle,17,4,5,8,17,29
Sparta Rotterdam,16,4,4,8,26,40
Telstar,17,3,5,9,23,35
ADO Den Haag,16,2,4,10,19,35
Willem II,17,1,5,11,15,45`,
NED_1_26:`PSV Eindhoven,34,27,3,4,101,45
Feyenoord,34,19,8,7,70,44
NEC,34,16,11,7,77,53
Twente,34,15,13,6,59,40
Ajax,34,14,14,6,62,41
Utrecht,34,15,8,11,55,42
AZ,34,14,10,10,58,51
Heerenveen,34,14,9,11,57,53
Groningen,34,14,6,14,49,45
Sparta Rotterdam,34,12,7,15,40,62
Fortuna Sittard,34,11,6,17,49,63
Go Ahead Eagles,34,8,14,12,54,53
Excelsior,34,10,8,16,43,56
Telstar,34,9,10,15,49,55
PEC Zwolle,34,9,10,15,44,71
Volendam,34,8,8,18,35,55
NAC Breda,34,6,11,17,35,58
Heracles Almelo,34,5,4,25,35,85`,
NED_1_25:`PSV Eindhoven,34,25,4,5,103,39
Ajax,34,24,6,4,67,32
Feyenoord,34,20,8,6,76,38
Utrecht,34,18,10,6,62,45
AZ,34,16,9,9,58,37
Twente,34,15,9,10,62,49
Go Ahead Eagles,34,14,9,11,57,55
NEC,34,12,7,15,51,46
Heerenveen,34,12,7,15,42,57
PEC Zwolle,34,10,11,13,43,51
Fortuna Sittard,34,11,8,15,37,54
Sparta Rotterdam,34,9,12,13,39,43
Groningen,34,10,9,15,40,53
Heracles Almelo,34,9,11,14,42,63
NAC Breda,34,8,9,17,34,58
Willem II,34,6,8,20,34,56
RKC Waalwijk,34,6,7,21,44,74
Almere City,34,4,10,20,23,64`,
NED_1_24:`PSV Eindhoven,34,29,4,1,111,21
Feyenoord,34,26,6,2,92,26
Twente,34,21,6,7,69,36
AZ,34,19,8,7,70,39
Ajax,34,15,11,8,74,61
NEC,34,14,11,9,68,51
Utrecht,34,13,11,10,49,47
Sparta Rotterdam,34,14,7,13,51,48
Go Ahead Eagles,34,12,10,12,47,46
Fortuna Sittard,34,9,11,14,37,56
Heerenveen,34,10,7,17,53,70
PEC Zwolle,34,9,9,16,45,67
Almere City,34,7,13,14,33,59
Heracles Almelo,34,9,6,19,41,74
RKC Waalwijk,34,7,8,19,38,56
Excelsior,34,6,11,17,50,73
Vitesse,34,6,6,22,30,74
Volendam,34,4,7,23,34,88`,
NED_2_27:`Heracles Almelo,20,16,3,1,66,21
NAC Breda,20,12,4,4,43,27
Almere City,20,11,1,8,44,27
RKC Waalwijk,20,8,8,4,44,25
VVV-Venlo,20,10,2,8,45,39
Roda JC Kerkrade,20,9,4,7,25,24
TOP Oss,20,9,2,9,33,26
Volendam,20,9,2,9,41,34
Emmen,20,9,2,9,35,43
Jong Ajax,20,7,6,7,38,44
De Graafschap,20,8,3,9,27,36
MVV Maastricht,20,8,2,10,26,47
Vitesse,20,7,3,10,26,29
Helmond Sport,20,7,3,10,38,45
Den Bosch,20,6,6,8,31,39
Jong AZ,20,7,2,11,38,41
Jong PSV,20,6,5,9,29,36
Eindhoven,20,7,2,11,26,41
Jong FC Utrecht,20,6,2,12,34,45
Dordrecht,20,5,4,11,26,46`,
NED_2_26:`ADO Den Haag,38,29,2,7,90,37
Cambuur,38,23,9,6,75,48
Willem II,38,20,8,10,59,42
De Graafschap,38,18,9,11,74,58
Almere City,38,18,4,16,78,63
RKC Waalwijk,38,16,10,12,71,59
Vitesse,38,15,11,12,64,55
Jong PSV,38,17,5,16,66,64
Roda JC Kerkrade,38,14,13,11,59,54
Den Bosch,38,14,9,15,65,69
Dordrecht,38,12,11,15,48,56
Eindhoven,38,14,5,19,51,69
Jong FC Utrecht,38,12,10,16,58,62
VVV-Venlo,38,13,6,19,50,58
Emmen,38,12,9,17,58,72
TOP Oss,38,11,11,16,54,64
Jong AZ,38,12,4,22,61,76
Helmond Sport,38,10,9,19,42,62
MVV Maastricht,38,9,11,18,41,73
Jong Ajax,38,9,8,21,50,73`,
NED_2_25:`Volendam,38,26,4,8,87,48
Excelsior,38,22,8,8,74,38
Cambuur,38,22,5,11,63,42
ADO Den Haag,38,20,10,8,69,47
Dordrecht,38,20,8,10,69,46
De Graafschap,38,19,8,11,73,50
Telstar,38,17,10,11,69,47
Emmen,38,17,5,16,56,53
Den Bosch,38,15,10,13,53,48
Jong AZ,38,14,10,14,69,63
Eindhoven,38,14,9,15,58,64
Roda JC Kerkrade,38,13,10,15,49,57
Helmond Sport,38,12,10,16,52,60
Vitesse,38,11,11,16,54,73
VVV-Venlo,38,11,8,19,43,69
MVV Maastricht,38,10,10,18,52,59
TOP Oss,38,8,14,16,31,60
Jong Ajax,38,9,9,20,37,52
Jong PSV,38,8,6,24,55,86
Jong FC Utrecht,38,4,11,23,31,82`,
NED_2_24:`Willem II,38,23,10,5,77,35
Groningen,38,22,9,7,71,30
Roda JC Kerkrade,38,21,12,5,69,34
Dordrecht,38,18,15,5,74,51
ADO Den Haag,38,17,12,9,72,50
De Graafschap,38,19,6,13,61,52
Emmen,38,17,6,15,59,60
NAC Breda,38,15,11,12,63,56
MVV Maastricht,38,16,8,14,64,60
Jong AZ,38,16,8,14,62,61
Helmond Sport,38,14,9,15,52,55
VVV-Venlo,38,13,9,16,53,58
Cambuur,38,13,8,17,71,74
Eindhoven,38,9,16,13,45,57
Jong Ajax,38,10,10,18,54,69
Jong PSV,38,11,7,20,63,81
Telstar,38,9,8,21,47,68
TOP Oss,38,10,4,24,32,66
Den Bosch,38,8,9,21,38,68
Jong FC Utrecht,38,5,11,22,32,74`,
TUR_1_27:`Galatasaray,16,12,3,1,38,20
Beşiktaş,16,11,2,3,40,18
Trabzonspor,15,11,1,3,32,11
Amedspor,16,10,3,3,38,19
Fenerbahçe,16,8,4,4,39,15
Kasımpaşa,16,7,7,2,23,16
Kocaelispor,15,8,3,4,20,14
Başakşehir,16,7,4,5,31,25
Rizespor,16,7,2,7,22,24
Göztepe,16,6,4,6,27,25
Gençlerbirliği,16,5,3,8,17,27
Konyaspor,16,5,2,9,14,22
Çorum,16,5,1,10,24,35
Erzurumspor,16,4,4,8,13,25
Alanyaspor,16,3,5,8,14,26
Samsunspor,16,4,2,10,20,37
Gaziantep,16,2,3,11,12,28
Eyüpspor,16,1,1,14,4,41`,
TUR_1_26:`Galatasaray,34,24,5,5,77,30
Fenerbahçe,34,21,11,2,77,37
Trabzonspor,34,20,9,5,61,39
Beşiktaş,34,17,9,8,59,40
Başakşehir,34,16,9,9,58,35
Göztepe,34,14,13,7,42,32
Samsunspor,34,13,12,9,46,45
Rizespor,34,10,11,13,46,52
Konyaspor,34,10,10,14,43,50
Alanyaspor,34,7,16,11,41,41
Kocaelispor,34,9,10,15,26,38
Gaziantep,34,9,10,15,43,58
Kasımpaşa,34,8,11,15,33,49
Gençlerbirliği,34,9,7,18,36,47
Eyüpspor,34,8,9,17,33,48
Antalyaspor,34,8,8,18,33,55
Fatih Karagümrük,34,8,6,20,31,54
Kayserispor,34,6,12,16,27,62`,
TUR_1_25:`Galatasaray,36,30,5,1,91,31
Fenerbahçe,36,26,6,4,90,39
Samsunspor,36,19,7,10,55,41
Beşiktaş,36,17,11,8,59,36
Başakşehir,36,16,6,14,60,56
Eyüpspor,36,15,8,13,52,47
Trabzonspor,36,13,12,11,58,45
Göztepe,36,13,11,12,59,50
Rizespor,36,15,4,17,52,58
Kasımpaşa,36,11,14,11,62,63
Konyaspor,36,13,7,16,45,50
Gaziantep,36,12,9,15,45,50
Alanyaspor,36,12,9,15,43,50
Kayserispor,36,11,12,13,45,57
Antalyaspor,36,12,8,16,37,62
Bodrum,36,9,10,17,26,43
Sivasspor,36,9,8,19,44,60
Hatayspor,36,6,8,22,47,74
Adana Demirspor,36,3,5,28,34,92`,
TUR_1_24:`Galatasaray,38,33,3,2,92,26
Fenerbahçe,38,31,6,1,99,31
Trabzonspor,38,21,4,13,69,50
Başakşehir,38,18,7,13,57,43
Beşiktaş,38,16,8,14,52,47
Kasımpaşa,38,16,8,14,62,65
Sivasspor,38,14,12,12,47,54
Alanyaspor,38,12,16,10,53,50
Rizespor,38,14,8,16,48,58
Antalyaspor,38,12,13,13,44,49
Kayserispor,38,11,12,15,44,57
Adana Demirspor,38,10,14,14,54,61
Gaziantep,38,12,8,18,50,57
Samsunspor,38,11,10,17,42,52
Hatayspor,38,9,14,15,45,52
Konyaspor,38,9,14,15,40,53
Fatih Karagümrük,38,10,10,18,49,52
Ankaragücü,38,8,16,14,46,52
Pendikspor,38,9,10,19,42,73
İstanbulspor,38,4,7,27,27,80`,
BEL_1_27:`Union Saint-Gilloise,15,12,3,0,40,10
Club Brugge,15,11,2,2,37,16
Anderlecht,15,10,2,3,21,12
Gent,15,9,2,4,25,15
Charleroi,15,9,2,4,30,21
Genk,15,6,4,5,27,22
Standard Liège,15,6,3,6,25,24
Zulte Waregem,15,5,4,6,23,27
Lommel,15,4,6,5,20,20
Beveren,15,5,3,7,18,24
Sint-Truiden,15,4,5,6,34,30
Westerlo,15,5,2,8,30,37
OH Leuven,15,4,4,7,16,21
Antwerp,15,4,4,7,23,29
Cercle Brugge,15,4,4,7,21,29
Mechelen,15,3,4,8,16,33
La Louvière,15,3,3,9,20,32
Kortrijk,15,1,3,11,8,32`,
BEL_1_26:`Union Saint-Gilloise,30,19,9,2,50,17
Club Brugge,30,20,3,7,59,36
Sint-Truiden,30,18,3,9,47,35
Gent,30,13,6,11,49,43
Mechelen,30,12,9,9,39,37
Anderlecht,30,12,8,10,43,39
Genk,30,11,9,10,46,47
Standard Liège,30,11,7,12,27,35
Westerlo,30,10,9,11,36,40
Antwerp,30,9,8,13,31,32
Charleroi,30,9,7,14,38,42
OH Leuven,30,9,7,14,32,43
Zulte Waregem,30,8,8,14,38,47
La Louvière,30,6,13,11,30,37
Cercle Brugge,30,7,10,13,39,47
Dender,30,3,10,17,24,51`,
BEL_1_25:`Genk,30,21,5,4,55,33
Club Brugge,30,17,8,5,65,36
Union Saint-Gilloise,30,15,10,5,49,25
Anderlecht,30,15,6,9,50,27
Antwerp,30,12,10,8,47,32
Gent,30,11,12,7,41,33
Standard Liège,30,10,9,11,22,35
Mechelen,30,10,8,12,45,40
Westerlo,30,10,7,13,50,49
Charleroi,30,10,7,13,36,36
OH Leuven,30,8,13,9,28,33
Cercle Brugge,30,7,11,12,29,44
Dender,30,8,8,14,33,51
Sint-Truiden,30,7,10,13,41,56
Kortrijk,30,7,5,18,28,55
Beerschot,30,3,9,18,26,60`,
BEL_1_24:`Union Saint-Gilloise,30,21,7,2,63,31
Anderlecht,30,18,9,3,58,30
Antwerp,30,14,10,6,55,27
Club Brugge,30,14,9,7,62,29
Genk,30,12,11,7,51,31
Gent,30,12,11,7,53,38
Cercle Brugge,30,14,5,11,44,34
Mechelen,30,13,6,11,39,34
Sint-Truiden,30,10,10,10,35,46
Standard Liège,30,8,10,12,33,41
Westerlo,30,7,9,14,42,54
OH Leuven,30,7,8,15,34,47
Charleroi,30,7,8,15,26,48
Eupen,30,7,3,20,24,58
Kortrijk,30,6,6,18,22,57
RWD Molenbeek,30,5,8,17,31,67`,
POL_1_27:`Lech Poznań,18,12,4,2,42,20
Górnik Zabrze,18,11,5,2,29,17
Legia,18,8,8,2,30,17
Piast Gliwice,18,9,4,5,31,23
Jagiellonia Białystok,18,10,0,8,24,24
Zagłębie Lubin,18,8,5,5,22,22
GKS Katowice,18,9,1,8,34,25
Pogoń Szczecin,18,8,4,6,25,21
Wisła Kraków,18,7,5,6,26,26
Korona Kielce,18,7,3,8,19,27
Raków Częstochowa,18,7,0,11,34,35
Cracovia,18,6,3,9,24,29
Motor Lublin,18,5,6,7,27,32
Widzew Łódź,18,4,8,6,27,26
Wisła Płock,18,5,4,9,19,28
Radomiak Radom,18,4,3,11,19,38
Śląsk Wrocław,18,3,5,10,20,31
Wieczysta Kraków,18,4,2,12,24,35`,
POL_1_26:`Lech Poznań,34,16,12,6,62,45
Jagiellonia Białystok,34,15,11,8,56,41
Górnik Zabrze,34,16,8,10,50,38
Raków Częstochowa,34,16,7,11,51,40
GKS Katowice,34,14,8,12,51,45
Legia,34,12,13,9,42,37
Zagłębie Lubin,34,13,9,12,45,38
Wisła Płock,34,12,10,12,34,38
Pogoń Szczecin,34,13,6,15,47,49
Radomiak Radom,34,11,11,12,52,53
Korona Kielce,34,11,10,13,40,40
Lechia Gdańsk,34,12,7,15,62,65
Motor Lublin,34,10,13,11,46,53
Widzew Łódź,34,12,6,16,41,41
Cracovia,34,9,15,10,39,42
Piast Gliwice,34,11,8,15,42,46
Arka Gdynia,34,9,9,16,34,61
Bruk-Bet Termalica,34,9,7,18,43,65`,
POL_1_25:`Lech Poznań,34,22,4,8,68,31
Raków Częstochowa,34,20,9,5,51,23
Jagiellonia Białystok,34,17,10,7,56,42
Pogoń Szczecin,34,17,7,10,59,40
Legia,34,15,9,10,60,45
Cracovia,34,14,9,11,58,53
GKS Katowice,34,14,7,13,49,47
Motor Lublin,34,14,7,13,48,59
Górnik Zabrze,34,13,8,13,43,39
Piast Gliwice,34,11,12,11,37,36
Korona Kielce,34,11,12,11,37,45
Radomiak Radom,34,11,8,15,48,52
Widzew Łódź,34,11,7,16,38,49
Lechia Gdańsk,34,10,7,17,44,59
Zagłębie Lubin,34,10,6,18,33,51
Stal Mielec,34,7,10,17,39,56
Śląsk Wrocław,34,6,12,16,38,53
Puszcza Niepołomice,34,6,10,18,37,63`,
POL_1_24:`Jagiellonia Białystok,34,18,9,7,77,45
Śląsk Wrocław,34,18,9,7,50,31
Legia,34,16,11,7,51,39
Pogoń Szczecin,34,16,7,11,59,38
Lech Poznań,34,14,11,9,47,41
Górnik Zabrze,34,15,8,11,45,41
Raków Częstochowa,34,14,10,10,54,39
Zagłębie Lubin,34,13,8,13,43,50
Widzew Łódź,34,13,7,14,45,46
Piast Gliwice,34,9,16,9,38,35
Stal Mielec,34,11,10,13,42,48
Puszcza Niepołomice,34,9,13,12,39,49
Cracovia,34,8,15,11,45,46
Korona Kielce,34,8,14,12,40,44
Radomiak Radom,34,10,8,16,41,58
Warta Poznań,34,9,10,15,33,43
Ruch Chorzów,34,6,14,14,40,55
ŁKS Łódź,34,6,6,22,34,75`,
NOR_1_27:`Bodø/Glimt,30,24,2,4,78,26
Viking,30,23,2,5,86,35
Rosenborg,30,16,6,8,65,39
Lillestrøm,30,16,3,11,43,42
Tromsø,30,14,8,8,56,44
Molde,30,13,6,11,72,57
Brann,30,12,3,15,55,52
Fredrikstad,30,9,8,13,38,53
Sandefjord,30,8,10,12,41,46
Sarpsborg,30,9,7,14,36,49
KFUM,30,9,7,14,39,62
Vålerenga,30,9,6,15,49,62
Kristiansund,30,9,6,15,39,56
HamKam,30,8,8,14,41,61
Aalesund,30,6,10,14,53,70
Start,30,7,4,19,32,69`,
NOR_1_26:`Viking,30,22,5,3,77,36
Bodø/Glimt,30,22,4,4,85,28
Tromsø,30,18,3,9,50,36
Brann,30,17,5,8,55,46
Sandefjord,30,15,3,12,55,42
Vålerenga,30,13,4,13,49,50
Fredrikstad,30,11,9,10,38,35
Rosenborg,30,11,9,10,45,42
Sarpsborg,30,11,8,11,48,50
Molde,30,12,3,15,46,42
HamKam,30,10,7,13,42,47
KFUM,30,8,11,11,42,41
Kristiansund,30,9,7,14,34,59
Bryne,30,8,7,15,37,56
Strømsgodset,30,6,2,22,37,72
Haugesund,30,2,3,25,22,80`,
NOR_1_25:`Bodø/Glimt,30,18,8,4,71,31
Brann,30,17,8,5,55,33
Viking,30,16,9,5,61,39
Rosenborg,30,16,5,9,52,39
Molde,30,15,7,8,64,36
Fredrikstad,30,14,9,7,39,35
Strømsgodset,30,10,8,12,32,40
KFUM,30,9,10,11,35,36
Sarpsborg,30,10,7,13,43,55
Sandefjord,30,9,7,14,41,46
Kristiansund,30,8,10,12,32,45
HamKam,30,8,9,13,34,39
Tromsø,30,9,6,15,34,44
Haugesund,30,9,6,15,29,46
Lillestrøm,30,7,3,20,33,63
Odd,30,5,8,17,26,54`,
NOR_1_24:`Bodø/Glimt,30,22,4,4,78,38
Brann,30,19,4,7,55,35
Tromsø,30,19,4,7,48,33
Viking,30,18,4,8,61,48
Molde,30,15,6,9,65,39
Lillestrøm,30,13,4,13,49,49
Strømsgodset,30,13,3,14,37,35
Sarpsborg,30,12,5,13,55,52
Rosenborg,30,11,6,13,46,50
Odd,30,10,8,12,42,44
HamKam,30,10,4,16,39,59
Haugesund,30,9,6,15,34,40
Sandefjord,30,8,7,15,47,55
Vålerenga,30,7,8,15,39,50
Stabæk,30,7,8,15,30,48
Aalesund,30,5,3,22,23,73`,
KSA_1_27:`Al-Hilal,16,14,1,1,45,12
Al-Nassr,16,13,1,2,37,17
Al-Qadsiah,16,12,1,3,42,15
Al-Ahli,16,11,1,4,40,24
Al-Ittihad,16,9,6,1,31,18
Al-Shabab,16,6,6,4,31,23
Neom,16,7,2,7,21,18
Al-Kholood,16,6,5,5,27,32
Al-Ettifaq,16,6,4,6,22,25
Al-Diriyah,16,5,5,6,18,20
Al-Khaleej,16,3,7,6,19,31
Al-Fayha,16,3,6,7,22,28
Al-Faisaly,16,3,5,8,19,31
Al-Hazem,16,3,4,9,22,31
Al-Riyadh,16,3,4,9,13,38
Al-Taawoun,16,2,6,8,11,24
Al-Fateh,16,2,3,11,14,32
Abha,16,0,5,11,9,24`,
KSA_1_26:`Al-Nassr,34,28,2,4,91,28
Al-Hilal,34,25,9,0,85,27
Al-Ahli,34,25,6,3,71,25
Al-Qadsiah,34,23,8,3,83,34
Al-Ittihad,34,16,7,11,55,48
Al-Taawoun,34,15,8,11,59,46
Al-Ettifaq,34,14,8,12,51,55
Neom,34,12,9,13,43,48
Al-Hazem,34,11,9,14,38,57
Al-Fayha,34,10,8,16,41,54
Al-Khaleej,34,10,7,17,54,62
Al-Fateh,34,9,10,15,41,55
Al-Shabab,34,8,11,15,44,57
Al-Kholood,34,9,6,19,39,61
Al-Riyadh,34,7,9,18,35,63
Damac,34,6,11,17,32,55
Al-Okhdood,34,5,5,24,27,70
Al-Najma,34,3,7,24,32,76`,
KSA_1_25:`Al-Ittihad,34,26,5,3,79,35
Al-Hilal,34,23,6,5,95,41
Al-Nassr,34,21,7,6,80,38
Al-Qadsiah,34,21,5,8,53,31
Al-Ahli,34,21,4,9,69,36
Al-Shabab,34,18,6,10,65,41
Al-Ettifaq,34,14,8,12,44,45
Al-Taawoun,34,12,9,13,40,39
Al-Kholood,34,12,4,18,42,64
Al-Fateh,34,11,6,17,47,61
Al-Riyadh,34,10,8,16,37,52
Al-Khaleej,34,10,7,17,40,57
Al-Fayha,34,8,12,14,27,49
Damac,34,9,8,17,37,50
Al-Okhdood,34,9,7,18,33,56
Al-Wehda,34,9,6,19,42,67
Al-Orobah,34,9,3,22,31,74
Al-Raed,34,6,3,25,41,66`,
KSA_1_24:`Al-Hilal,34,31,3,0,101,23
Al-Nassr,34,26,4,4,100,42
Al-Ahli,34,19,8,7,67,35
Al-Taawoun,34,16,11,7,51,35
Al-Ittihad,34,16,6,12,63,54
Al-Ettifaq,34,12,12,10,43,34
Al-Fateh,34,12,9,13,57,55
Al-Shabab,34,12,8,14,45,42
Al-Fayha,34,11,11,12,44,52
Damac,34,10,11,13,44,45
Al-Raed,34,9,10,15,41,49
Al-Khaleej,34,9,10,15,36,47
Al-Wehda,34,10,6,18,45,60
Al-Riyadh,34,8,11,15,33,57
Al-Okhdood,34,9,6,19,33,52
Abha,34,9,5,20,38,87
Al-Tai,34,8,7,19,34,64
Al-Hazem,34,4,12,18,34,76`,
};
const out={};
for(const k in T)out[k]={lg:k.slice(0,5),rows:T[k].split("\n").map(l=>{const p=l.split(",");return[p[0],+p[1],+p[5],+p[6],3*p[2]+ +p[3]]})};
module.exports=out;
