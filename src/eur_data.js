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
NOR_2_27:`Strømsgodset,30,20,6,4,82,36
Haugesund,30,21,2,7,86,51
Kongsvinger,30,18,5,7,84,50
Stabæk,30,18,4,8,70,38
Odd,30,14,7,9,60,48
Bryne,30,14,4,12,46,42
Ranheim,30,12,5,13,74,72
Egersund,30,11,8,11,50,57
Hødd,30,11,6,13,49,59
Strømmen,30,11,6,13,52,62
Lyn,30,10,4,16,46,61
Sandnes Ulf,30,9,6,15,45,59
Moss,30,9,5,16,44,63
Sogndal,30,8,7,15,48,63
Åsane,30,7,5,18,42,68
Raufoss,30,6,2,22,31,80`,
NOR_2_26:`Lillestrøm,30,25,5,0,87,18
Start,30,16,7,7,58,35
Kongsvinger,30,15,9,6,61,42
Aalesund,30,14,10,6,56,35
Egersund,30,15,7,8,51,38
Ranheim,30,14,6,10,48,48
Lyn,30,14,5,11,48,37
Sogndal,30,12,7,11,49,48
Odd,30,8,9,13,37,50
Hødd,30,8,9,13,34,52
Stabæk,30,7,10,13,45,53
Åsane,30,7,10,13,38,53
Raufoss,30,7,9,14,43,56
Moss,30,7,7,16,41,65
Mjøndalen,30,6,7,17,36,71
Skeid,30,2,9,19,35,66`,
NOR_2_25:`Vålerenga,30,21,6,3,82,31
Bryne,30,18,4,8,50,29
Moss,30,16,5,9,54,41
Egersund,30,14,5,11,57,56
Lyn,30,12,10,8,56,40
Kongsvinger,30,11,11,8,47,50
Stabæk,30,12,6,12,57,59
Raufoss,30,11,8,11,34,35
Aalesund,30,12,4,14,45,49
Ranheim,30,10,9,11,48,46
Åsane,30,10,7,13,46,52
Start,30,9,8,13,45,57
Sogndal,30,9,7,14,34,40
Mjøndalen,30,8,8,14,38,50
Levanger,30,6,11,13,47,51
Sandnes Ulf,30,4,5,21,26,80`,
NOR_2_24:`Fredrikstad,30,18,10,2,50,23
KFUM,30,17,7,6,51,31
Kongsvinger,30,16,4,10,53,39
Kristiansund,30,14,8,8,56,38
Start,30,12,10,8,49,36
Bryne,30,13,5,12,40,36
Sogndal,30,12,7,11,45,45
Ranheim,30,12,4,14,36,53
Raufoss,30,10,8,12,35,36
Moss,30,10,8,12,37,40
Mjøndalen,30,10,7,13,39,42
Sandnes Ulf,30,10,7,13,42,45
Åsane,30,9,10,11,41,44
Hødd,30,8,9,13,29,38
Jerv,30,8,7,15,40,59
Skeid,30,3,5,22,24,62`,
NOR_3_27:`Jerv,26,18,5,3,60,30
Bjarg,26,17,3,6,60,31
Mjøndalen,26,17,2,7,50,34
Brattvåg,26,16,3,7,59,39
Sotra,26,15,3,8,62,32
Notodden,26,11,5,10,43,35
Træff,26,10,8,8,45,51
Kvik Halden,26,11,4,11,37,36
Arendal,26,8,7,11,36,42
Pors,26,8,6,12,33,38
Sandviken,26,7,6,13,34,49
Lysekloster,26,5,7,14,35,56
Eik Tønsberg,26,4,1,21,28,63
Vidar,26,3,4,19,24,70`,
NOR_3_26:`Sandnes Ulf,26,16,6,4,72,30
Brattvåg,26,14,6,6,64,46
Sotra,26,13,6,7,48,26
Jerv,26,13,5,8,47,42
Arendal,26,10,11,5,59,36
Eik Tønsberg,26,9,9,8,36,36
Lysekloster,26,9,7,10,39,35
Pors,26,7,10,9,40,48
Sandviken,26,8,7,11,38,49
Træff,26,7,9,10,34,41
Notodden,26,6,10,10,34,50
Brann 2,26,8,4,14,37,62
Vard Haugesund,26,5,11,10,37,46
Fløy,26,3,7,16,29,67`,
NOR_3_25:`Hødd,26,18,4,4,50,22
Jerv,26,14,6,6,46,33
Eik Tønsberg,26,13,6,7,40,34
Brattvåg,26,13,3,10,57,45
Lysekloster,26,13,2,11,47,42
Brann 2,26,11,5,10,52,49
Sotra,26,9,8,9,32,30
Notodden,26,9,7,10,29,33
Vard Haugesund,26,10,4,12,45,49
Arendal,26,10,3,13,34,41
Fløy,26,10,3,13,29,41
Viking 2,26,9,4,13,49,45
Ørn Horten,26,6,6,14,27,40
Kvik Halden,26,4,5,17,28,61`,
NOR_4_27:`Eidsvold Turn,26,19,3,4,63,27
Kjelsås,26,19,2,5,63,35
Levanger,26,18,1,7,64,32
Grorud,26,15,4,7,47,26
Hønefoss,26,15,4,7,60,40
Lørenskog,26,12,4,10,45,45
Stjørdals-Blink,26,12,3,11,45,44
Tromsdalen,26,12,2,12,48,44
Junkeren,26,10,4,12,39,47
Rana,26,10,3,13,40,48
Skeid,26,8,2,16,40,55
Follo,26,5,5,16,34,54
Ullensaker/Kisa,26,4,1,21,30,85
Trygg/Lade,26,2,4,20,30,66`,
NOR_4_26:`Strømmen,26,20,2,4,69,24
Grorud,26,17,3,6,58,36
Kjelsås,26,15,3,8,57,41
Tromsdalen,26,14,5,7,54,37
Ullensaker/Kisa,26,13,5,8,59,51
Eidsvold Turn,26,13,5,8,50,51
Hønefoss,26,13,3,10,57,48
Stjørdals-Blink,26,11,2,13,45,45
Rana,26,10,3,13,34,42
Levanger,26,8,7,11,37,44
Follo,26,8,2,16,33,50
Strindheim,26,7,1,18,36,65
Alta,26,5,4,17,49,68
Asker,26,3,5,18,32,68`,
NOR_4_25:`Skeid,26,17,7,2,53,20
Tromsdalen,26,18,3,5,73,44
Strømmen,26,14,4,8,49,38
Eidsvold Turn,26,14,4,8,53,45
Grorud,26,12,9,5,73,45
Kjelsås,26,13,6,7,50,39
Stjørdals-Blink,26,13,5,8,57,35
Ullensaker/Kisa,26,12,5,9,51,41
Follo,26,10,4,12,46,57
Alta,26,8,8,10,58,51
Strindheim,26,9,3,14,44,46
Junkeren,26,7,2,17,41,70
Gjøvik-Lyn,26,2,2,22,14,65
Vålerenga 2,26,2,0,24,27,93`,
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
CZE_1_27:`Slavia Praha,18,13,4,1,43,12
Slovan Liberec,18,11,4,3,26,13
Mladá Boleslav,18,9,6,3,29,20
Sparta Praha,18,8,4,6,33,22
Teplice,18,8,4,6,31,29
Viktoria Plzeň,17,7,6,4,34,25
Sigma Olomouc,18,8,3,7,28,27
Jablonec,17,8,3,6,20,22
Bohemians 1905,17,7,5,5,22,19
Zbrojovka Brno,18,7,5,6,20,24
Hradec Králové,18,6,3,9,22,26
Pardubice,18,5,4,9,21,24
Baník Ostrava,18,5,2,11,18,33
Artis Brno,18,4,4,10,23,37
Slovácko,18,4,4,10,21,35
Zlín,17,0,3,14,12,35`,
CZE_1_26:`Slavia Praha,30,21,8,1,63,23
Sparta Praha,30,19,6,5,60,33
Viktoria Plzeň,30,15,8,7,50,34
Jablonec,30,15,6,9,41,33
Hradec Králové,30,14,7,9,43,34
Slovan Liberec,30,12,10,8,43,30
Sigma Olomouc,30,12,7,11,34,34
Pardubice,30,11,8,11,39,46
Karviná,30,12,3,15,43,51
Bohemians 1905,30,10,6,14,26,35
Mladá Boleslav,30,8,11,11,44,52
Zlín,30,9,7,14,37,48
Teplice,30,6,11,13,29,38
Dukla Prague,30,4,11,15,20,42
Slovácko,30,5,8,17,26,45
Baník Ostrava,30,5,7,18,25,45`,
CZE_1_25:`Slavia Praha,30,25,3,2,61,11
Viktoria Plzeň,30,20,5,5,59,28
Baník Ostrava,30,20,4,6,52,26
Sparta Praha,30,19,5,6,56,33
Jablonec,30,15,6,9,47,25
Sigma Olomouc,30,12,7,11,46,41
Slovan Liberec,30,11,9,10,45,31
Karviná,30,11,8,11,40,52
Hradec Králové,30,11,7,12,33,31
Mladá Boleslav,30,9,7,14,40,40
Bohemians 1905,30,8,10,12,32,42
Teplice,30,9,7,14,32,42
Slovácko,30,7,9,14,25,51
Dukla Prague,30,5,9,16,23,47
Pardubice,30,4,7,19,22,49
Dynamo České Budějovice,30,0,5,25,14,78`,
CZE_1_24:`Sparta Praha,30,24,4,2,70,26
Slavia Praha,30,22,6,2,62,23
Viktoria Plzeň,30,19,5,6,67,33
Baník Ostrava,30,13,6,11,48,39
Mladá Boleslav,30,12,8,10,50,46
Slovácko,30,11,8,11,39,40
Slovan Liberec,30,10,10,10,46,46
Sigma Olomouc,30,10,7,13,40,45
Hradec Králové,30,9,10,11,32,38
Teplice,30,9,9,12,31,40
Bohemians 1905,30,8,11,11,29,40
Jablonec,30,6,12,12,35,45
Pardubice,30,7,7,16,29,42
Karviná,30,6,7,17,30,52
Zlín,30,5,10,15,36,61
Dynamo České Budějovice,30,6,6,18,34,62`,
GRE_1_27:`Panathinaikos,15,14,0,1,35,7
Olympiacos,14,11,2,1,30,8
AEK Athens,14,10,3,1,34,8
PAOK,15,9,1,5,30,19
OFI,15,8,3,4,20,16
Aris,15,8,2,5,19,22
Kifisia,15,6,4,5,25,25
Kalamata,15,5,4,6,22,25
Panetolikos,15,5,0,10,12,30
Iraklis,15,3,4,8,18,27
Levadiakos,15,1,6,8,9,21
Asteras Tripolis,15,1,6,8,12,26
Atromitos,15,1,4,10,13,26
Volos,15,0,5,10,9,28`,
GRE_1_26:`AEK Athens,26,18,6,2,49,17
Olympiacos,26,17,7,2,45,11
PAOK,26,17,6,3,52,17
Panathinaikos,26,14,7,5,44,26
Levadiakos,26,12,6,8,51,37
OFI,26,10,2,14,34,45
Volos,26,9,4,13,26,38
Aris,26,6,12,8,20,27
Atromitos,26,7,8,11,26,30
Kifisia,26,6,9,11,32,42
Panetolikos,26,7,5,14,24,38
AEL,26,4,11,11,22,39
Panserraikos,26,4,5,17,16,55
Asteras Tripolis,26,3,8,15,22,41`,
GRE_1_25:`Olympiacos,26,18,6,2,45,16
AEK Athens,26,16,5,5,44,16
Panathinaikos,26,14,8,4,31,22
PAOK,26,14,4,8,51,26
Aris,26,12,6,8,31,28
OFI,26,10,6,10,37,38
Atromitos,26,10,5,11,32,32
Asteras Tripolis,26,10,5,11,27,29
Panetolikos,26,9,6,11,20,22
Levadiakos,26,6,10,10,30,34
Panserraikos,26,8,4,14,30,47
Volos,26,6,4,16,20,42
Kallithea,26,4,9,13,24,40
Lamia,26,3,6,17,14,44`,
GRE_1_24:`PAOK,26,19,3,4,66,21
AEK Athens,26,17,8,1,60,25
Olympiacos,26,18,3,5,58,24
Panathinaikos,26,17,5,4,62,21
Aris,26,12,6,8,39,29
Lamia,26,9,7,10,35,44
Asteras Tripolis,26,9,4,13,36,46
Atromitos,26,6,10,10,29,44
Panserraikos,26,6,9,11,28,45
OFI,26,5,10,11,26,44
Kifisia,26,4,9,13,31,56
Panetolikos,26,4,8,14,26,46
Volos,26,4,7,15,24,52
PAS Giannina,26,3,9,14,25,48`,
AUT_1_27:`Rapid Wien,16,14,0,2,49,12
Red Bull Salzburg,16,10,5,1,42,14
LASK,16,11,2,3,38,18
Sturm Graz,16,7,4,5,27,21
Hartberg,16,7,3,6,30,23
Ried,16,6,5,5,27,29
Altach,16,6,1,9,19,28
WSG Tirol,16,4,4,8,19,27
Austria Wien,16,4,2,10,17,29
Austria Lustenau,16,4,2,10,19,43
Grazer AK,16,3,4,9,14,39
Wolfsberger AC,16,2,4,10,17,35`,
AUT_1_26:`Sturm Graz,22,12,2,8,33,26
Red Bull Salzburg,22,10,7,5,42,26
LASK,22,11,4,7,32,30
Austria Wien,22,11,3,8,34,30
Rapid Wien,22,9,6,7,26,25
Hartberg,22,8,9,5,29,24
WSG Tirol,22,8,7,7,31,30
Altach,22,7,8,7,22,23
Ried,22,8,4,10,26,30
Wolfsberger AC,22,7,5,10,31,32
Grazer AK,22,4,8,10,22,36
Blau-Weiß Linz,22,4,3,15,20,36`,
AUT_1_25:`Sturm Graz,22,14,4,4,51,28
Austria Wien,22,14,4,4,36,19
Red Bull Salzburg,22,10,8,4,33,22
Wolfsberger AC,22,11,3,8,44,30
Rapid Wien,22,9,7,6,32,24
Blau-Weiß Linz,22,10,3,9,30,29
LASK,22,9,4,9,32,33
Hartberg,22,6,8,8,24,31
Austria Klagenfurt,22,5,6,11,22,44
WSG Tirol,22,4,7,11,20,31
Altach,22,3,7,12,20,35
Grazer AK,22,3,7,12,27,45`,
AUT_1_24:`Red Bull Salzburg,22,15,5,2,45,12
Sturm Graz,22,13,7,2,37,15
LASK,22,9,8,5,26,18
Hartberg,22,9,7,6,33,28
Austria Klagenfurt,22,8,10,4,29,27
Rapid Wien,22,8,9,5,38,21
Austria Wien,22,9,6,7,25,22
Wolfsberger AC,22,8,6,8,29,32
Altach,22,4,7,11,17,30
Blau-Weiß Linz,22,4,7,11,22,38
WSG Tirol,22,4,2,16,20,42
Austria Lustenau,22,2,4,16,13,49`,
SCO_1_27:`Rangers,18,14,3,1,37,15
Celtic,18,14,1,3,44,16
Heart of Midlothian,18,11,2,5,50,28
Falkirk,19,7,6,6,26,21
Dundee United,18,7,5,6,26,30
St Johnstone,18,5,6,7,29,35
St Mirren,19,6,3,10,22,38
Motherwell,19,5,5,9,22,28
Dundee,19,6,2,11,22,35
Hibernian,18,5,3,10,22,30
Aberdeen,19,5,3,11,22,32
Kilmarnock,19,5,3,11,24,38`,
SCO_1_26:`Celtic,38,26,4,8,73,41
Heart of Midlothian,38,24,8,6,67,34
Rangers,38,20,12,6,76,43
Motherwell,38,16,13,9,59,36
Hibernian,38,15,12,11,58,44
Falkirk,38,14,7,17,50,62
Dundee United,38,10,15,13,49,60
Dundee,38,11,9,18,42,61
Aberdeen,38,11,7,20,40,55
Kilmarnock,38,10,10,18,50,68
St Mirren,38,8,10,20,30,55
Livingston,38,2,15,21,40,75`,
SCO_1_25:`Celtic,38,29,5,4,112,26
Rangers,38,22,9,7,80,41
Hibernian,38,15,13,10,62,50
Dundee United,38,15,8,15,45,54
Aberdeen,38,15,8,15,48,61
Heart of Midlothian,38,15,7,16,52,47
St Mirren,38,14,8,16,53,59
Motherwell,38,14,7,17,46,63
Kilmarnock,38,12,8,18,45,64
Dundee,38,11,8,19,57,77
Ross County,38,9,10,19,37,65
St Johnstone,38,9,5,24,38,68`,
SCO_1_24:`Celtic,38,29,6,3,95,30
Rangers,38,27,4,7,87,32
Heart of Midlothian,38,20,8,10,54,42
Kilmarnock,38,14,14,10,46,44
Aberdeen,38,12,12,14,48,52
St Mirren,38,13,8,17,46,52
Hibernian,38,11,13,14,52,59
Motherwell,38,10,13,15,56,59
Dundee,38,10,12,16,49,68
St Johnstone,38,8,11,19,29,54
Ross County,38,8,11,19,38,67
Livingston,38,5,10,23,29,70`,
DEN_1_27:`Midtjylland,17,11,6,0,34,18
København,17,10,4,3,31,19
Viborg,17,10,3,4,28,15
Nordsjælland,17,7,6,4,32,20
Brøndby,17,7,3,7,26,26
OB,17,6,6,5,22,23
AGF,17,5,7,5,26,24
Horsens,17,5,5,7,28,27
Randers,17,4,4,9,17,29
Silkeborg,17,3,6,8,20,33
Lyngby,17,2,6,9,22,35
Sønderjyske,17,2,4,11,21,38`,
DEN_1_26:`AGF,22,15,5,2,46,23
Midtjylland,22,13,7,2,58,23
Sønderjyske,22,10,6,6,34,28
Brøndby,22,10,4,8,31,22
Viborg,22,10,3,9,37,35
Nordsjælland,22,10,1,11,37,39
København,22,8,5,9,35,34
OB,22,7,6,9,36,46
Randers,22,7,5,10,22,27
Fredericia,22,7,3,12,30,49
Silkeborg,22,5,4,13,24,45
Vejle,22,3,5,14,26,45`,
DEN_1_25:`Midtjylland,22,14,3,5,42,27
København,22,11,8,3,38,24
AGF,22,9,9,4,42,23
Randers,22,9,8,5,39,28
Nordsjælland,22,10,5,7,39,36
Brøndby,22,8,9,5,42,32
Silkeborg,22,8,9,5,38,29
Viborg,22,7,7,8,38,39
AaB,22,5,6,11,23,41
Lyngby,22,3,9,10,15,26
Sønderjyske,22,4,5,13,26,51
Vejle,22,3,4,15,24,50`,
DEN_1_24:`Midtjylland,22,15,3,4,43,23
Brøndby,22,14,5,3,44,20
København,22,14,3,5,45,23
Nordsjælland,22,10,7,5,35,21
AGF,22,9,9,4,26,21
Silkeborg,22,8,3,11,28,32
OB,22,6,6,10,25,32
Lyngby,22,6,5,11,27,39
Viborg,22,6,5,11,24,37
Randers,22,5,8,9,23,37
Vejle,22,4,7,11,19,26
Hvidovre,22,2,5,15,17,45`,
CRO_1_27:`Dinamo Zagreb,18,14,1,3,49,19
Hajduk Split,17,11,2,4,34,17
Osijek,18,9,2,7,28,28
Rijeka,18,8,4,6,28,24
Varaždin,18,6,6,6,23,20
Istra 1961,17,6,4,7,29,28
Slaven Belupo,17,6,1,10,23,34
Rudeš,17,6,1,10,20,36
Lokomotiva,18,4,4,10,21,32
Gorica,18,3,5,10,14,31`,
CRO_1_26:`Dinamo Zagreb,36,27,5,4,93,28
Hajduk Split,36,20,8,8,61,36
Varaždin,36,15,9,12,47,46
Rijeka,36,14,11,11,49,36
Lokomotiva,36,10,14,12,40,52
Istra 1961,36,12,7,17,39,50
Gorica,36,11,8,17,40,48
Slaven Belupo,36,10,11,15,46,61
Osijek,36,8,11,17,27,49
Vukovar 1991,36,6,10,20,37,73`,
CRO_1_25:`Dinamo Zagreb,36,19,8,9,69,41
Rijeka,36,18,11,7,49,21
Hajduk Split,36,17,12,7,49,34
Varaždin,36,11,16,9,28,24
Istra 1961,36,11,15,10,39,42
Slaven Belupo,36,13,9,14,42,45
Osijek,36,11,9,16,46,52
Lokomotiva,36,10,9,17,45,54
Gorica,36,9,10,17,29,51
Šibenik,36,7,9,20,28,60`,
CRO_1_24:`Dinamo Zagreb,36,25,7,4,67,30
Rijeka,36,23,5,8,69,30
Hajduk Split,36,21,5,10,54,26
Osijek,36,16,9,11,62,43
Lokomotiva,36,12,15,9,52,45
Varaždin,36,10,12,14,39,47
Gorica,36,11,8,17,35,50
Istra 1961,36,10,11,15,36,54
Slaven Belupo,36,9,6,21,43,69
Rudeš,36,1,6,29,22,85`,
SRB_1_27:`Stella Rossa,18,17,1,0,46,6
Vojvodina,18,12,2,4,39,18
Železničar,18,12,2,4,32,15
IMT,18,8,5,5,22,15
Čukarički,18,8,4,6,27,26
Radnički 1923,18,8,2,8,28,26
Radnik,18,7,5,6,22,22
Novi Pazar,18,7,4,7,20,21
Partizan,18,7,2,9,30,29
Mladost Lučani,18,4,6,8,13,30
OFK Beograd,18,3,5,10,18,31
Radnički Niš,18,4,2,12,14,30
Mačva,18,3,4,11,15,34
Zemun,18,2,4,12,11,34`,
SRB_1_26:`Stella Rossa,30,24,3,3,87,23
Vojvodina,30,19,5,6,55,29
Partizan,30,19,4,7,62,39
Železničar,30,15,6,9,42,30
Novi Pazar,30,13,8,9,38,37
OFK Beograd,30,10,10,10,39,39
Čukarički,30,10,10,10,42,43
Radnik,30,10,9,11,37,35
IMT,30,10,7,13,35,49
Radnički 1923,30,8,12,10,32,37
Javor,30,8,10,12,29,39
TSC,30,8,10,12,26,35
Radnički Niš,30,9,6,15,36,42
Mladost Lučani,30,7,11,12,23,46
Spartak Subotica,30,4,9,17,34,55
Napredak,30,2,8,20,26,65`,
SRB_1_25:`Stella Rossa,30,28,2,0,106,22
Partizan,30,18,9,3,58,29
OFK Beograd,30,13,7,10,40,39
Radnički 1923,30,13,6,11,47,40
Vojvodina,30,11,9,10,48,40
Mladost Lučani,30,11,9,10,32,35
TSC,30,12,5,13,47,44
Novi Pazar,30,11,7,12,46,54
Čukarički,30,10,9,11,37,40
IMT,30,10,7,13,37,46
Železničar,30,9,8,13,37,37
Napredak,30,9,8,13,29,40
Spartak Subotica,30,8,10,12,26,40
Radnički Niš,30,8,8,14,40,59
Tekstilac Odžaci,30,9,4,17,25,52
Jedinstvo Ub,30,4,4,22,22,60`,
SRB_1_24:`Stella Rossa,30,25,2,3,77,22
Partizan,30,22,4,4,66,35
TSC,30,17,9,4,57,29
Vojvodina,30,14,8,8,49,42
Radnički 1923,30,16,2,12,46,46
Čukarički,30,13,9,8,44,33
Mladost Lučani,30,11,7,12,30,40
Napredak,30,11,6,13,31,39
Novi Pazar,30,10,6,14,35,40
Spartak Subotica,30,10,4,16,29,44
Radnički Niš,30,9,6,15,33,40
IMT,30,9,5,16,34,47
Javor,30,9,4,17,28,45
Voždovac,30,7,9,14,38,48
Železničar,30,7,5,18,34,59
Radnik,30,3,8,19,19,41`,
ARG_1_27:`Boca Juniors,32,17,12,3,46,23
Rosario Central,32,18,8,6,46,28
Argentinos Juniors,32,17,9,6,37,27
Independiente Rivadavia,32,16,9,7,50,39
Gimnasia La Plata,32,17,6,9,44,39
Vélez Sarsfield,32,14,14,4,43,29
River Plate,32,17,4,11,43,26
Instituto,32,16,7,9,43,32
Lanús,32,13,11,8,37,27
Belgrano,32,13,10,9,34,28
Estudiantes,32,13,8,11,40,29
Barracas Central,32,12,11,9,32,28
Defensa y Justicia,32,12,11,9,39,36
Independiente,32,12,11,9,39,36
Huracán,32,11,11,10,31,29
Unión,32,11,9,12,48,44
Gimnasia de Mendoza,32,11,8,13,32,39
San Lorenzo,32,10,11,11,23,30
Sarmiento,32,12,4,16,36,44
Tigre,32,9,12,11,34,31
Talleres,32,10,9,13,34,36
Newell's Old Boys,32,8,14,10,31,40
Racing Club,32,9,9,14,33,39
Platense,32,8,12,12,28,35
Banfield,32,8,9,15,35,44
Atlético Tucumán,32,7,11,14,31,37
Central Córdoba,32,6,9,17,23,47
Deportivo Riestra,32,3,14,15,16,31
Aldosivi,32,3,10,19,22,45
Estudiantes Río Cuarto,32,3,5,24,15,47`,
ARG_1_26:`Rosario Central,32,18,12,2,40,16
Boca Juniors,32,18,8,6,52,23
Argentinos Juniors,32,16,9,7,42,22
River Plate,32,14,11,7,41,24
Racing Club,32,16,5,11,42,29
Deportivo Riestra,32,13,13,6,32,19
San Lorenzo,32,13,12,7,27,21
Lanús,32,13,11,8,33,24
Tigre,32,13,10,9,32,25
Barracas Central,32,12,13,7,39,35
Independiente,32,12,11,9,37,25
Huracán,32,12,11,9,29,27
Independiente Rivadavia,32,10,13,9,34,34
Central Córdoba,32,10,12,10,38,33
Estudiantes,32,11,9,12,35,37
Vélez Sarsfield,32,11,7,14,26,34
Unión,32,9,12,11,31,30
Defensa y Justicia,32,10,8,14,32,41
Gimnasia La Plata,32,11,5,16,23,34
Belgrano,32,7,16,9,26,34
Banfield,32,9,8,15,29,40
Platense,32,8,11,13,25,36
Sarmiento,32,7,14,11,24,36
Talleres,32,7,13,12,20,27
Atlético Tucumán,32,10,4,18,34,43
Instituto,32,8,10,14,25,37
Newell's Old Boys,32,8,9,15,25,38
Aldosivi,32,9,6,17,31,46
Godoy Cruz,32,4,17,11,19,37
San Martín de San Juan,32,6,10,16,18,34`,
ARG_1_25:`Vélez Sarsfield,41,21,13,7,52,29
Talleres,41,19,15,7,58,43
River Plate,41,18,16,7,64,31
Racing Club,41,21,7,13,66,41
Boca Juniors,41,18,13,10,50,35
Godoy Cruz,41,17,13,11,47,34
Estudiantes,41,16,15,10,55,43
Independiente,41,15,18,8,39,27
Huracán,41,16,14,11,40,30
Unión,41,16,12,13,43,40
Lanús,41,15,14,12,48,45
Defensa y Justicia,41,14,16,11,44,46
Platense,41,14,15,12,30,32
Argentinos Juniors,41,15,11,15,47,42
Instituto,41,15,8,18,50,48
Atlético Tucumán,41,12,14,15,36,50
Belgrano,41,11,16,14,52,53
Barracas Central,41,11,16,14,35,48
Newell's Old Boys,41,13,10,18,35,50
Gimnasia La Plata,41,13,9,19,39,46
Deportivo Riestra,41,11,15,15,34,43
Rosario Central,41,12,11,18,37,48
Independiente Rivadavia,41,12,10,19,36,50
San Lorenzo,41,10,15,16,30,40
Central Córdoba,41,10,12,19,39,56
Banfield,41,9,14,18,36,51
Tigre,41,9,12,20,34,55
Sarmiento,41,7,14,20,27,47`,
ARG_1_24:`River Plate,41,26,7,8,74,36
Talleres,41,18,13,10,57,38
Rosario Central,41,16,17,8,53,42
San Lorenzo,41,15,19,7,34,24
Godoy Cruz,41,16,15,10,51,41
Boca Juniors,41,18,8,15,50,40
Estudiantes,41,16,14,11,46,37
Racing Club,41,15,15,11,58,51
Defensa y Justicia,41,15,13,13,48,39
Lanús,41,14,15,12,47,41
Belgrano,41,15,12,14,40,44
Argentinos Juniors,41,14,12,15,50,45
Atlético Tucumán,41,13,15,13,34,39
Platense,41,14,12,15,39,45
Newell's Old Boys,41,13,14,14,38,34
Banfield,41,13,14,14,32,38
Instituto,41,12,16,13,35,42
Huracán,41,14,9,18,37,40
Independiente,41,12,15,14,38,43
Vélez Sarsfield,41,11,16,14,41,41
Barracas Central,41,11,16,14,35,51
Central Córdoba,41,12,12,17,31,44
Tigre,41,12,11,18,35,42
Sarmiento,41,10,16,15,31,34
Unión,41,9,19,13,29,38
Colón,41,10,15,16,39,50
Gimnasia La Plata,41,11,12,18,37,59
Arsenal de Sarandí,41,9,8,24,28,49`,
USA_1_27:`Nashville SC,34,23,8,3,71,25
Vancouver Whitecaps,34,19,7,8,74,34
Inter Miami,34,16,12,6,80,59
FC Dallas,34,16,10,8,62,51
New England Revolution,34,18,4,12,55,47
Chicago Fire,34,16,7,11,64,54
Charlotte,34,15,9,10,66,51
St. Louis City,34,15,9,10,59,48
San Jose Earthquakes,34,14,10,10,57,51
Houston Dynamo,34,14,9,11,43,43
Philadelphia Union,34,14,8,12,66,52
LAFC,34,12,11,11,52,40
Columbus Crew,34,14,5,15,59,52
Portland Timbers,34,13,7,14,62,61
Seattle Sounders,34,12,10,12,44,46
FC Cincinnati,34,12,10,12,67,75
Orlando City,34,13,7,14,63,78
Real Salt Lake,34,13,6,15,53,52
Minnesota United,34,11,11,12,56,58
LA Galaxy,34,11,11,12,50,57
Colorado Rapids,34,12,7,15,47,50
New York City,34,10,12,12,49,45
New York Red Bulls,34,12,6,16,48,62
Toronto FC,34,9,12,13,52,67
San Diego FC,34,9,11,14,57,63
Austin FC,34,8,10,16,42,65
Atlanta United,34,9,6,19,43,60
D.C. United,34,7,12,15,39,61
Montréal,34,6,8,20,37,69
Sporting Kansas City,34,7,5,22,40,81`,
USA_1_26:`Philadelphia Union,34,20,6,8,57,35
Inter Miami,34,19,8,7,81,55
FC Cincinnati,34,20,5,9,52,40
Vancouver Whitecaps,34,18,9,7,66,38
San Diego FC,34,19,6,9,64,41
LAFC,34,17,9,8,65,40
Charlotte,34,19,2,13,55,46
Minnesota United,34,16,10,8,56,39
New York City,34,17,5,12,50,44
Seattle Sounders,34,15,10,9,58,48
Nashville SC,34,16,6,12,58,45
Columbus Crew,34,14,12,8,55,51
Orlando City,34,14,11,9,63,51
Chicago Fire,34,15,8,11,68,60
Austin FC,34,13,8,13,37,45
FC Dallas,34,11,11,12,52,55
Portland Timbers,34,11,11,12,41,48
New York Red Bulls,34,12,7,15,48,47
San Jose Earthquakes,34,11,8,15,60,63
Real Salt Lake,34,12,5,17,38,49
Colorado Rapids,34,11,8,15,44,56
Houston Dynamo,34,9,10,15,43,56
New England Revolution,34,9,9,16,44,51
Toronto FC,34,6,14,14,37,44
St. Louis City,34,8,8,18,44,58
LA Galaxy,34,7,9,18,46,66
Sporting Kansas City,34,7,7,20,46,70
Atlanta United,34,5,13,16,38,63
Montréal,34,6,10,18,34,60
D.C. United,34,5,11,18,30,66`,
USA_1_25:`Inter Miami,34,22,8,4,79,49
Columbus Crew,34,19,9,6,72,40
LAFC,34,19,7,8,63,43
LA Galaxy,34,19,7,8,69,50
Real Salt Lake,34,16,11,7,65,48
FC Cincinnati,34,18,5,11,58,48
Seattle Sounders,34,16,9,9,51,35
Houston Dynamo,34,15,9,10,47,39
Orlando City,34,15,7,12,59,50
Minnesota United,34,15,7,12,58,49
Charlotte,34,14,9,11,46,37
New York City,34,14,8,12,54,49
Colorado Rapids,34,15,5,14,61,60
Portland Timbers,34,12,11,11,65,56
New York Red Bulls,34,11,14,9,55,50
Vancouver Whitecaps,34,13,8,13,52,49
Montréal,34,11,10,13,48,64
Austin FC,34,11,9,14,39,48
FC Dallas,34,11,8,15,54,56
Atlanta United,34,10,10,14,46,49
D.C. United,34,10,10,14,52,70
Philadelphia Union,34,9,10,15,62,55
St. Louis City,34,8,13,13,50,63
Toronto FC,34,11,4,19,40,61
Nashville SC,34,9,9,16,38,54
Sporting Kansas City,34,8,7,19,51,66
New England Revolution,34,9,4,21,37,74
Chicago Fire,34,7,9,18,40,62
San Jose Earthquakes,34,6,3,25,41,78`,
USA_1_24:`FC Cincinnati,34,20,9,5,57,39
Orlando City,34,18,9,7,55,39
Columbus Crew,34,16,9,9,67,46
St. Louis City,34,17,5,12,62,45
Philadelphia Union,34,15,10,9,57,41
New England Revolution,34,15,10,9,58,46
Seattle Sounders,34,14,11,9,41,32
LAFC,34,14,10,10,54,39
Atlanta United,34,13,12,9,66,53
Houston Dynamo,34,14,9,11,51,38
Real Salt Lake,34,14,8,12,48,50
Nashville SC,34,13,10,11,39,32
Vancouver Whitecaps,34,12,12,10,55,48
FC Dallas,34,11,13,10,41,37
Sporting Kansas City,34,12,8,14,48,51
San Jose Earthquakes,34,10,14,10,39,43
New York Red Bulls,34,11,10,13,36,39
Charlotte,34,10,13,11,45,52
Portland Timbers,34,11,10,13,46,58
New York City,34,9,14,11,35,39
Minnesota United,34,10,11,13,46,51
Montréal,34,12,5,17,36,52
D.C. United,34,10,10,14,45,49
Chicago Fire,34,10,10,14,39,51
Austin FC,34,10,9,15,49,55
LA Galaxy,34,8,12,14,51,67
Inter Miami,34,9,7,18,41,54
Colorado Rapids,34,5,12,17,26,54
Toronto FC,34,4,10,20,26,59`,
SUI_1_27:`Young Boys,18,13,4,1,53,29
Lugano,18,13,4,1,45,22
Sion,18,11,3,4,37,23
St. Gallen,18,8,3,7,32,31
Zürich,17,6,7,4,32,33
Luzern,18,5,6,7,34,38
Servette FC,18,5,4,9,21,25
Thun,18,5,3,10,35,46
Grasshoppers,18,4,6,8,25,39
Basel,17,4,4,9,25,33
Vaduz,18,4,4,10,32,37
Lausanne,18,1,8,9,19,34`,
SUI_1_26:`Thun,38,24,3,11,80,52
St. Gallen,38,20,10,8,72,47
Lugano,38,19,10,9,59,42
Sion,38,16,15,7,63,40
Basel,38,16,8,14,55,58
Young Boys,38,15,10,13,80,69
Luzern,38,14,11,13,76,66
Servette FC,38,13,14,11,71,63
Lausanne,38,11,9,18,53,67
Zürich,38,11,5,22,49,72
Grasshoppers,38,8,9,21,48,74
Winterthur,38,5,8,25,44,100`,
SUI_1_25:`Basel,38,22,7,9,91,43
Servette FC,38,17,12,9,64,55
Young Boys,38,17,10,11,60,49
Lugano,38,15,9,14,55,58
Lausanne,38,14,11,13,62,54
Zürich,38,15,8,15,56,57
Luzern,38,14,10,14,66,64
St. Gallen,38,13,13,12,52,53
Sion,38,11,11,16,47,57
Winterthur,38,11,7,20,43,68
Grasshoppers,38,9,12,17,43,53
Yverdon,38,9,12,17,40,68`,
SUI_1_24:`Young Boys,38,23,8,7,76,34
Lugano,38,20,5,13,67,51
Servette FC,38,18,10,10,59,43
Zürich,38,16,12,10,53,41
St. Gallen,38,16,9,13,60,51
Luzern,38,13,10,15,47,53
Basel,38,13,10,15,45,52
Winterthur,38,13,10,15,60,71
Yverdon,38,13,8,17,50,71
Lausanne,38,11,12,15,48,53
Grasshoppers,38,10,8,20,41,49
Lausanne Ouchy,38,7,8,23,40,77`,
SWE_1_27:`Sirius,30,20,4,6,60,35
Hammarby,30,19,4,7,63,25
Djurgården,30,17,4,9,57,28
Häcken,30,14,10,6,52,35
Västerås,30,14,6,10,42,41
Elfsborg,30,12,11,7,44,34
GAIS,30,12,8,10,40,30
Malmö,30,12,7,11,44,38
AIK,30,11,9,10,46,54
Göteborg,30,10,9,11,37,50
Brommapojkarna,30,9,9,12,40,48
Mjällby AIF,30,6,11,13,32,46
Kalmar,30,8,5,17,31,45
Örgryte,30,6,8,16,38,62
Halmstad,30,7,5,18,25,53
Degerfors,30,5,6,19,23,50`,
SWE_1_26:`Mjällby AIF,30,23,6,1,57,18
Hammarby,30,19,5,6,60,29
GAIS,30,14,10,6,45,30
Göteborg,30,16,3,11,41,33
Djurgården,30,13,10,7,52,32
Malmö,30,13,10,7,46,33
AIK,30,13,9,8,40,33
Elfsborg,30,12,4,14,45,51
Sirius,30,11,6,13,53,51
Häcken,30,9,8,13,42,50
Halmstad,30,10,5,15,24,50
Brommapojkarna,30,9,4,17,40,47
Degerfors,30,8,6,16,33,52
Norrköping,30,8,5,17,40,57
Öster,30,6,8,16,29,48
Värnamo,30,3,7,20,36,69`,
SWE_1_25:`Malmö,30,19,8,3,67,25
Hammarby,30,16,6,8,48,25
AIK,30,17,3,10,46,41
Djurgården,30,16,5,9,45,35
Mjällby AIF,30,14,8,8,44,35
GAIS,30,14,6,10,36,34
Elfsborg,30,13,6,11,52,44
Häcken,30,12,6,12,54,51
Sirius,30,12,5,13,47,46
Brommapojkarna,30,8,10,12,46,53
Norrköping,30,9,7,14,36,57
Halmstad,30,10,3,17,32,50
Göteborg,30,7,10,13,33,43
Värnamo,30,7,10,13,30,40
Kalmar,30,8,6,16,38,58
Västerås,30,6,5,19,26,43`,
SWE_1_24:`Malmö,30,20,4,6,62,27
Elfsborg,30,20,4,6,59,26
Häcken,30,18,3,9,69,39
Djurgården,30,15,5,10,41,36
Värnamo,30,14,3,13,37,34
Kalmar,30,13,6,11,35,40
Hammarby,30,11,11,8,41,39
Sirius,30,12,6,12,51,44
Norrköping,30,12,5,13,45,45
Mjällby AIF,30,12,5,13,32,34
AIK,30,9,9,12,34,38
Halmstad,30,9,9,12,30,44
Göteborg,30,8,10,12,33,37
Brommapojkarna,30,10,3,17,40,53
Degerfors,30,7,5,18,30,62
Varberg,30,3,6,21,26,67`,
EST_1_27:`Levadia Tallinn,36,28,7,1,97,29
Paide Linnameeskond,36,19,7,10,56,43
Flora Tallinn,36,20,2,14,68,51
Nõmme Kalju,36,18,7,11,61,36
Tammeka,36,17,2,17,50,60
Harju JK,36,15,2,19,51,55
Vaprus,36,11,7,18,51,69
Nõmme United,36,12,2,22,59,81
Kuressaare,36,10,7,19,36,55
Narva Trans,36,6,5,25,29,79`,
EST_1_26:`Flora Tallinn,36,26,4,6,84,31
Levadia Tallinn,36,25,4,7,89,36
Nõmme Kalju,36,23,5,8,69,37
Paide Linnameeskond,36,21,7,8,63,32
Narva Trans,36,15,6,15,53,52
Vaprus,36,14,7,15,54,51
Harju JK,36,10,6,20,49,70
Tammeka,36,9,3,24,47,83
Kuressaare,36,8,4,24,32,67
Tallinna Kalev,36,5,2,29,32,113`,
EST_1_25:`Levadia Tallinn,36,27,6,3,82,19
Nõmme Kalju,36,21,9,6,79,44
Paide Linnameeskond,36,23,3,10,74,39
Flora Tallinn,36,21,7,8,69,43
Tammeka,36,11,9,16,47,54
Narva Trans,36,10,12,14,48,63
Vaprus,36,9,8,19,35,57
Kuressaare,36,8,10,18,46,67
Tallinna Kalev,36,8,7,21,37,74
Nõmme United,36,2,9,25,22,79`,
EST_1_24:`Flora Tallinn,36,23,10,3,74,24
Levadia Tallinn,36,22,11,3,67,24
Paide Linnameeskond,36,13,14,9,50,34
Tallinna Kalev,36,14,11,11,49,41
Nõmme Kalju,36,12,13,11,50,42
Vaprus,36,12,12,12,40,43
Kuressaare,36,12,7,17,36,60
Narva Trans,36,12,2,22,32,64
Tammeka,36,5,12,19,33,65
Harju JK,36,5,8,23,27,61`,
LTU_1_27:`Kauno Žalgiris,32,16,10,6,62,25
Sūduva,32,15,11,6,43,32
Žalgiris Vilnius,32,16,6,10,51,36
TransINVEST,32,15,7,10,52,40
Banga Gargždai,32,11,9,12,35,34
Džiugas,32,11,9,12,43,48
Panevėžys,32,11,5,16,34,48
Hegelmann,32,4,14,14,33,58
Šiauliai,32,5,9,18,28,60
Riteriai,36,6,8,22,37,74`,
LTU_1_26:`Kauno Žalgiris,36,22,9,5,67,26
Hegelmann,36,21,4,11,56,43
Žalgiris Vilnius,36,17,11,8,54,41
Sūduva,36,15,14,7,48,36
Šiauliai,36,14,10,12,59,53
Panevėžys,36,14,7,15,56,49
Džiugas,36,13,7,16,37,45
Banga Gargždai,36,11,9,16,38,36
Riteriai,36,6,8,22,37,74
Dainava,36,3,9,24,27,76`,
LTU_1_25:`Žalgiris Vilnius,36,24,7,5,76,31
Hegelmann,36,19,10,7,60,40
Kauno Žalgiris,36,15,9,12,43,40
Dainava,36,12,9,15,33,40
Banga Gargždai,36,10,13,13,37,46
Šiauliai,36,10,12,14,39,50
Džiugas,36,11,9,16,33,48
Panevėžys,36,9,14,13,34,40
Sūduva,36,9,12,15,33,38
TransINVEST,36,11,5,20,35,50`,
LTU_1_24:`Panevėžys,36,26,9,1,64,14
Žalgiris Vilnius,36,23,6,7,67,28
Šiauliai,36,16,14,6,51,35
Kauno Žalgiris,36,15,14,7,61,40
Hegelmann,36,18,5,13,62,43
Banga Gargždai,36,10,6,20,22,52
Sūduva,36,10,5,21,28,60
Dainava,36,7,10,19,25,40
Džiugas,36,4,13,19,25,57
Riteriai,36,5,10,21,26,62`,
LVA_1_27:`RFS,35,28,5,2,87,24
Riga,35,25,8,2,95,33
Auda,36,22,7,7,63,39
Daugavpils,36,14,10,12,43,38
Liepāja,36,14,9,13,51,50
Super Nova,36,11,7,18,36,54
Jelgava,36,9,8,19,41,61
Grobiņa,36,6,11,19,28,66
Tukums 2000,36,5,10,21,45,69
Ogre United,36,4,7,25,34,89`,
LVA_1_26:`Riga,36,27,7,2,85,26
RFS,36,28,3,5,100,39
Liepāja,36,18,7,11,59,55
Daugavpils,36,13,9,14,52,62
Auda,36,13,6,17,44,49
Jelgava,36,8,14,14,39,46
Tukums 2000,36,9,9,18,39,63
Super Nova,36,6,14,16,44,56
Grobiņa,36,8,8,20,33,64
Metta,36,8,7,21,39,74`,
LVA_1_25:`RFS,36,29,3,4,103,25
Riga,36,27,6,3,99,23
Valmiera,36,19,7,10,75,39
Auda,36,18,6,12,63,34
Daugavpils,36,11,9,16,43,60
Liepāja,36,10,9,17,37,56
Metta,36,10,6,20,34,76
Tukums 2000,36,9,8,19,38,81
Grobiņa,36,8,5,23,34,78
Jelgava,36,6,7,23,28,82`,
LVA_1_24:`RFS,36,27,8,1,96,18
Riga,36,27,7,2,89,21
Auda,36,16,10,10,44,39
Valmiera,36,14,11,11,47,40
Liepāja,36,14,9,13,52,54
Jelgava,36,10,10,16,42,57
Daugavpils,36,9,9,18,40,52
Tukums 2000,36,9,8,19,47,83
Metta,36,8,9,19,41,63
Super Nova,36,3,5,28,25,96`,
AND_1_26:`Inter Club d'Escaldes,24,17,3,4,47,24
UE Santa Coloma,24,15,6,3,45,13
FC Rànger's,24,15,3,6,46,22
FC Santa Coloma,24,13,5,6,45,20
Atlètic Club d'Escaldes,24,10,4,10,31,26
Penya Encarnada,24,7,3,14,19,41
Ordino,24,6,4,14,27,42
CE Carroi,24,4,5,15,15,55
Esperança,24,2,5,17,15,47
Pas de la Casa,27,8,5,14,35,36`,
AND_1_25:`Inter Club d'Escaldes,27,18,8,1,84,19
Atlètic Club d'Escaldes,27,16,7,4,70,25
FC Santa Coloma,27,16,4,7,42,28
UE Santa Coloma,27,14,7,6,56,24
FC Rànger's,27,13,9,5,59,20
Ordino,27,9,6,12,32,48
Penya Encarnada,27,9,6,12,32,46
Pas de la Casa,27,8,5,14,35,36
Esperança,27,1,4,22,14,92
La Massana,27,1,2,24,10,102`,
AND_1_24:`UE Santa Coloma,27,20,6,1,57,12
Inter Club d'Escaldes,27,20,3,4,66,16
Atlètic Club d'Escaldes,27,19,3,5,71,21
FC Santa Coloma,27,19,2,6,64,23
Penya Encarnada,27,13,5,9,45,34
Ordino,27,10,6,11,33,29
Pas de la Casa,27,3,9,15,24,46
Esperança,27,4,2,21,27,81
CE Carroi,27,3,4,20,19,77
Atlètic Amèrica,27,3,2,22,22,89`,
GIB_1_27:`Lincoln Red Imps,13,10,2,1,33,5
St Joseph's,12,8,4,0,35,3
Magpies,14,7,6,1,32,13
Lions Gibraltar,14,8,2,4,34,21
Glacis United,14,7,3,4,24,16
Europa FC,14,5,5,4,16,12
Mons Calpe,13,6,2,5,19,17
Europa Point,14,4,1,9,18,33
Lynx,14,2,1,11,17,33
College 1975,13,2,1,10,13,44
Hound Dogs,13,1,1,11,6,50
Manchester 62,22,6,1,15,29,77`,
GIB_1_26:`Lincoln Red Imps,22,19,2,1,79,14
St Joseph's,22,19,1,2,90,10
Mons Calpe,22,15,1,6,55,24
Europa FC,22,15,1,6,44,16
Lions Gibraltar,22,12,2,8,47,34
Lynx,22,10,4,8,34,33
Magpies,22,8,2,12,22,37
Europa Point,22,7,1,14,31,61
Manchester 62,22,6,1,15,29,77
College 1975,22,3,5,14,15,45
Glacis United,22,3,3,16,18,57
Hound Dogs,22,1,5,16,10,66`,
GIB_1_25:`St Joseph's,20,17,3,0,53,13
Lincoln Red Imps,20,16,3,1,57,7
Europa FC,20,13,4,3,49,19
Magpies,20,11,1,8,48,28
Manchester 62,20,10,4,6,45,28
Lions Gibraltar,20,8,4,8,33,33
Glacis United,20,6,1,13,29,52
College 1975,20,5,3,12,18,39
Lynx,20,5,2,13,25,51
Mons Calpe,20,4,1,15,23,54
Europa Point,20,0,4,16,14,70`,
GIB_1_24:`Lincoln Red Imps,20,17,1,2,63,12
St Joseph's,20,16,2,2,49,15
Magpies,20,13,3,4,52,28
Mons Calpe,20,8,5,7,31,28
Europa Point,20,8,4,8,27,22
Manchester 62,20,9,1,10,39,41
Lynx,20,8,3,9,29,31
Europa FC,20,6,2,12,25,34
Glacis United,20,5,1,14,21,47
Lions Gibraltar,20,3,4,13,16,50
College 1975,20,3,2,15,21,65`,
WAL_1_27:`The New Saints,20,18,2,0,69,8
Penybont,20,15,3,2,45,19
Connah's Quay Nomads,20,15,2,3,42,13
Colwyn Bay,20,12,3,5,36,26
Barry Town United,20,10,5,5,41,33
Caernarfon Town,20,10,4,6,46,25
Cardiff Met,20,10,4,6,39,28
Airbus UK Broughton,20,11,1,8,40,32
Cambrian United,20,8,4,8,34,47
Briton Ferry Llansawel,20,6,4,10,22,32
Flint Town United,20,6,2,12,23,34
Haverfordwest County,20,6,2,12,16,27
Llandudno,20,5,3,12,26,37
Ammanford,20,3,3,14,15,53
Trefelin BGC,20,1,3,16,11,47
Holywell Town,20,0,3,17,20,64`,
WAL_1_26:`The New Saints,22,17,2,3,59,19
Connah's Quay Nomads,22,14,5,3,48,25
Penybont,22,11,5,6,36,31
Caernarfon Town,22,9,7,6,44,32
Barry Town United,22,7,9,6,33,25
Colwyn Bay,22,8,6,8,29,25
Cardiff Met,22,6,10,6,33,36
Briton Ferry Llansawel,22,6,7,9,32,40
Haverfordwest County,22,6,6,10,30,39
Bala Town,22,6,5,11,19,30
Flint Town United,22,5,6,11,34,48
Llanelli Town,22,2,2,18,12,59`,
WAL_1_25:`The New Saints,22,17,0,5,61,26
Penybont,22,15,5,2,42,16
Haverfordwest County,22,11,7,4,29,11
Caernarfon Town,22,10,4,8,35,35
Bala Town,22,7,11,4,28,21
Cardiff Met,22,9,5,8,32,29
Barry Town United,22,8,6,8,32,38
Connah's Quay Nomads,22,7,5,10,32,26
Briton Ferry Llansawel,22,6,3,13,33,45
Flint Town United,22,6,2,14,27,47
Newtown,22,5,4,13,24,46
Aberystwyth Town,22,4,2,16,18,53`,
WAL_1_24:`The New Saints,32,30,2,0,117,18
Connah's Quay Nomads,32,18,5,9,70,43
Bala Town,32,13,12,7,38,31
Penybont,32,14,7,11,46,37
Newtown,32,13,5,14,49,46
Haverfordwest County,32,11,10,11,39,40
Caernarfon Town,32,11,8,13,52,70
Cardiff Met,32,10,9,13,35,63
Barry Town United,32,7,11,14,36,54
Pontypridd United,32,8,7,17,23,41
Aberystwyth Town,32,7,6,19,27,57
Colwyn Bay,32,7,4,21,34,66`,
WAL_2_27:`Newtown,30,15,3,12,51,49
Rhyl 1879,30,14,4,12,46,55
Guilsfield,30,13,4,13,50,48
Mold Alexandra,30,12,5,13,38,45
Denbigh Town,30,12,4,14,52,59
Caersws,30,11,4,15,46,51
Brickfield Rangers,30,11,4,15,39,49
Holyhead Hotspur,30,10,6,14,44,49
Penrhyncoch,30,10,5,15,45,53
Buckley Town,30,9,3,18,50,77
Gresford Athletic,30,8,4,18,47,87
Ruthin Town,30,6,5,19,36,64
Bala Town,6,4,1,1,12,6
Bangor City 1876,6,1,2,3,7,11
Llanuwchllyn,6,1,2,3,7,11
Porthmadog,6,1,2,3,7,11`,
WAL_2_26:`Llandudno,30,26,2,2,77,22
Airbus UK Broughton,30,24,3,3,93,22
Holywell Town,30,18,6,6,78,40
Newtown,30,15,3,12,51,49
Rhyl 1879,30,14,4,12,46,55
Guilsfield,30,13,4,13,50,48
Mold Alexandra,30,12,5,13,38,45
Denbigh Town,30,12,4,14,52,59
Caersws,30,11,4,15,46,51
Brickfield Rangers,30,11,4,15,39,49
Holyhead Hotspur,30,10,6,14,44,49
Penrhyncoch,30,10,5,15,45,53
Buckley Town,30,9,3,18,50,77
Flint Mountain,30,9,2,19,39,61
Gresford Athletic,30,8,4,18,47,87
Ruthin Town,30,6,5,19,36,64`,
WAL_2_25:`Colwyn Bay,30,26,3,1,88,22
Airbus UK Broughton,30,25,3,2,102,30
Holywell Town,30,18,3,9,56,41
Llandudno,30,15,4,11,65,60
Buckley Town,30,14,5,11,48,47
Guilsfield,30,13,6,11,59,52
Flint Mountain,30,13,5,12,68,56
Mold Alexandra,30,13,5,12,52,48
Denbigh Town,30,12,7,11,68,62
Penrhyncoch,30,11,7,12,48,52
Gresford Athletic,30,11,5,14,44,67
Caersws,30,10,4,16,47,55
Ruthin Town,30,8,5,17,40,59
Bangor City 1876,30,8,4,18,46,64
Llay Welfare,30,3,5,22,35,84
Prestatyn Town,30,4,1,25,38,105`,
WAL_3_27:`Caerau (Ely),30,17,6,7,66,34
Carmarthen Town,30,11,12,7,45,38
Aberystwyth Town,30,13,5,12,35,38
Cardiff Draconians,30,12,4,14,50,48
Llantwit Major,30,9,10,11,44,47
Newport City,30,9,10,11,36,48
Treowen Stars,30,10,7,13,51,63
Pontypridd United,30,9,7,14,46,51
Afan Lido,30,9,3,18,32,57
Trethomas Bluebirds,30,6,11,13,45,62
Baglan Dragons,30,5,10,15,26,52
Ynyshir Albions,30,5,8,17,27,56
Llanelli Town,6,4,1,1,12,6
Caerphilly Athletic,6,1,2,3,7,11
Pontardawe Town,6,1,2,3,7,11
Pure Swansea,6,1,2,3,7,11`,
WAL_3_26:`Trefelin BGC,30,25,3,2,83,17
Cambrian United,30,24,4,2,75,20
Ammanford,30,17,9,4,49,26
Caerau (Ely),30,17,6,7,66,34
Carmarthen Town,30,11,12,7,45,38
Aberystwyth Town,30,13,5,12,35,38
Cardiff Draconians,30,12,4,14,50,48
Llantwit Major,30,9,10,11,44,47
Newport City,30,9,10,11,36,48
Treowen Stars,30,10,7,13,51,63
Pontypridd United,30,9,7,14,46,51
Afan Lido,30,9,3,18,32,57
Trethomas Bluebirds,30,6,11,13,45,62
Baglan Dragons,30,5,10,15,26,52
Ynyshir Albions,30,5,8,17,27,56
Cwmbran Celtic,30,1,7,22,25,78`,
WAL_3_25:`Llanelli Town,30,18,10,2,64,25
Trethomas Bluebirds,30,17,8,5,53,33
Newport City,30,16,6,8,50,32
Trefelin BGC,30,15,8,7,54,41
Pontypridd United,30,16,5,9,54,44
Cambrian United,30,13,11,6,50,38
Carmarthen Town,30,12,9,9,55,44
Baglan Dragons,30,11,10,9,44,34
Llantwit Major,30,11,10,9,37,34
Ammanford,30,11,3,16,47,50
Afan Lido,30,8,10,12,44,51
Caerau (Ely),30,9,5,16,42,43
Cwmbran Celtic,30,9,3,18,39,62
Penrhiwceiber Rangers,30,7,7,16,30,57
Goytre United,30,6,5,19,41,72
Taff's Well,30,3,6,21,32,76`,
MLT_1_27:`Valletta,16,10,2,4,30,14
Marsaxlokk,16,8,4,4,26,19
Żabbar St. Patrick,16,8,3,5,27,19
Birkirkara,16,6,6,4,20,15
Ħamrun Spartans,16,5,9,2,23,18
Floriana,16,6,5,5,30,22
Sliema Wanderers,16,6,5,5,19,20
Hibernians,16,5,6,5,19,23
Mosta,16,4,7,5,21,30
Balzan,16,4,5,7,19,20
Birżebbuġa St. Peter's,16,2,4,10,14,27
Gżira United,16,1,6,9,13,34`,
MLT_1_26:`Floriana,32,21,7,4,51,27
Ħamrun Spartans,32,18,8,6,52,21
Marsaxlokk,32,16,8,8,42,36
Valletta,32,14,11,7,41,24
Sliema Wanderers,32,12,12,8,37,36
Gżira United,32,12,7,13,38,43
Hibernians,32,10,9,13,45,49
Birkirkara,32,8,11,13,29,36
Naxxar Lions,32,9,8,15,41,51
Żabbar St. Patrick,32,6,13,13,41,44
Mosta,32,6,8,18,34,58
Tarxien Rainbows,32,4,10,18,32,58`,
MLT_1_25:`Floriana,32,17,11,4,48,23
Sliema Wanderers,32,17,7,8,50,27
Birkirkara,32,16,8,8,45,28
Ħamrun Spartans,32,15,7,10,48,28
Hibernians,32,14,7,11,43,40
Marsaxlokk,32,13,8,11,47,39
Gżira United,32,11,9,12,34,42
Mosta,32,12,2,18,35,53
Żabbar St. Patrick,32,10,6,16,45,50
Naxxar Lions,32,8,8,16,30,55
Balzan,32,6,11,15,34,50
Melita,32,7,8,17,38,62`,
MLT_1_24:`Ħamrun Spartans,26,19,5,2,61,16
Floriana,26,18,3,5,53,19
Sliema Wanderers,26,14,8,4,34,12
Marsaxlokk,26,12,7,7,40,23
Birkirkara,26,9,9,8,28,27
Hibernians,26,9,8,9,29,28
Naxxar Lions,26,9,8,9,32,35
Balzan,26,8,10,8,26,28
Gżira United,26,9,6,11,38,33
Mosta,26,7,10,9,19,32
Santa Lucia,26,8,6,12,25,41
Valletta,26,6,9,11,26,31
Sirens,26,3,7,16,17,50
Gudja United,26,0,6,20,14,67`,
NIR_1_27:`Linfield,21,16,4,1,41,13
Coleraine,21,16,2,3,49,19
Larne,20,12,4,4,37,18
Glentoran,20,8,6,6,27,19
Dungannon Swifts,21,8,6,7,25,28
Cliftonville,21,9,0,12,35,31
Carrick Rangers,21,6,6,9,31,40
Ballymena United,19,6,5,8,25,29
Crusaders,21,7,2,12,25,41
Limavady United,21,6,3,12,22,39
Bangor,21,4,4,13,18,36
Portadown,21,3,4,14,16,38`,
NIR_1_26:`Larne,33,22,7,4,60,22
Glentoran,33,21,6,6,63,30
Coleraine,33,20,5,8,62,31
Linfield,33,18,8,7,56,24
Cliftonville,33,13,8,12,49,48
Dungannon Swifts,33,15,1,17,40,58
Carrick Rangers,33,12,7,14,49,51
Bangor,33,10,6,17,38,57
Portadown,33,11,3,19,36,57
Ballymena United,33,9,7,17,39,50
Crusaders,33,7,5,21,38,72
Glenavon,33,8,1,24,33,63`,
NIR_1_25:`Linfield,33,24,4,5,61,23
Larne,33,15,9,9,39,28
Glentoran,33,15,9,9,40,31
Dungannon Swifts,33,15,5,13,44,40
Crusaders,33,15,5,13,41,43
Coleraine,33,13,10,10,49,41
Cliftonville,33,13,7,13,44,37
Portadown,33,13,7,13,39,38
Ballymena United,33,13,4,16,40,42
Glenavon,33,10,9,14,35,43
Carrick Rangers,33,6,9,18,24,48
Loughgall,33,4,6,23,29,71`,
NIR_1_24:`Larne,38,27,9,2,85,21
Linfield,38,26,7,5,82,40
Cliftonville,38,23,6,9,80,43
Crusaders,38,19,7,12,61,43
Glentoran,38,17,9,12,74,43
Carrick Rangers,38,15,5,18,54,72
Dungannon Swifts,38,13,8,17,64,69
Coleraine,38,12,10,16,47,69
Loughgall,38,13,6,19,60,68
Glenavon,38,11,4,23,45,70
Ballymena United,38,8,4,26,29,70
Newry City,38,4,5,29,26,99`,
NIR_2_27:`Glenavon,22,17,3,2,58,20
Newington,22,13,3,6,51,30
Annagh United,22,11,7,4,48,28
Newry City,22,11,5,6,34,28
Institute,21,10,4,7,41,25
Queen's University,22,9,5,8,38,33
Harland & Wolff Welders,22,9,3,10,33,33
Warrenpoint Town,21,8,5,8,31,32
Loughgall,22,7,7,8,33,43
Dundela,20,7,5,8,38,41
Ards,22,6,7,9,25,32
Ballinamallard United,22,7,4,11,24,33
Moyola Park,22,6,5,11,28,40
Rathfriland Rangers,22,6,3,13,22,40
Strabane Athletic,22,4,6,12,21,45
Armagh City,22,3,8,11,23,45`,
NIR_2_26:`Limavady United,33,21,8,4,61,32
Annagh United,33,22,5,6,54,27
Harland & Wolff Welders,33,17,8,8,77,41
Newington,33,15,6,12,69,52
Loughgall,33,13,12,8,46,34
Queen's University,33,12,11,10,43,42
Institute,33,13,7,13,47,43
Ards,33,12,7,14,50,46
Warrenpoint Town,33,10,6,17,44,50
Ballinamallard United,33,8,10,15,36,52
Dundela,33,3,11,19,37,73
Armagh City,33,4,5,24,28,100`,
NIR_2_25:`Bangor,33,21,5,7,72,38
Harland & Wolff Welders,33,18,6,9,68,42
Limavady United,33,17,9,7,60,36
Annagh United,33,17,5,11,58,33
Ards,33,14,8,11,50,47
Dundela,33,14,6,13,54,54
Institute,33,10,11,12,50,54
Armagh City,33,9,11,13,51,66
Ballinamallard United,33,11,4,18,49,55
Ballyclare Comrades,33,10,5,18,42,74
Newington,33,8,7,18,36,63
Newry City,33,6,9,18,38,66`,
FRO_1_27:`NSÍ Runavík,27,17,7,3,54,28
KÍ Klaksvík,27,14,10,3,51,22
HB Tórshavn,27,13,6,8,47,35
Víkingur,27,10,13,4,38,28
B36 Tórshavn,27,11,9,7,41,36
Skála ÍF,27,6,10,11,32,43
AB Argir,27,8,4,15,34,47
EB/Streymur,27,7,6,14,30,44
07 Vestur,27,7,4,16,26,44
B68 Toftir,27,5,5,17,27,53`,
FRO_1_26:`KÍ Klaksvík,27,23,4,0,92,18
HB Tórshavn,27,20,4,3,70,35
NSÍ Runavík,27,19,3,5,92,37
Víkingur,27,12,8,7,42,29
B36 Tórshavn,27,12,6,9,45,39
B68 Toftir,27,6,8,13,35,61
EB/Streymur,27,6,8,13,30,58
07 Vestur,27,4,3,20,34,54
FC Suðuroy,27,4,3,20,25,71
TB Tvøroyri,27,2,7,18,25,88`,
FRO_1_25:`Víkingur,27,24,1,2,79,14
KÍ Klaksvík,27,22,1,4,58,24
HB Tórshavn,27,19,2,6,55,23
NSÍ Runavík,27,13,3,11,54,43
B36 Tórshavn,27,11,8,8,56,42
07 Vestur,27,9,3,15,34,60
EB/Streymur,27,9,1,17,35,49
B68 Toftir,27,5,6,16,23,48
Skála ÍF,27,5,5,17,27,57
ÍF Fuglafjørður,27,1,4,22,24,85`,
FRO_1_24:`KÍ Klaksvík,27,21,4,2,66,19
Víkingur,27,19,3,5,76,23
HB Tórshavn,27,18,4,5,68,23
B36 Tórshavn,27,18,3,6,54,27
07 Vestur,27,12,4,11,42,41
EB/Streymur,27,7,4,16,25,53
B68 Toftir,27,4,11,12,29,48
ÍF Fuglafjørður,27,6,2,19,23,67
AB Argir,27,5,3,19,27,63
TB Tvøroyri,27,4,4,19,15,61`,
MNE_1_27:`Otrant-Olympic,19,9,6,4,34,24
Budućnost,19,8,7,4,22,17
Dečić,19,8,6,5,24,13
Mornar,19,6,10,3,26,20
Petrovac,19,5,10,4,19,15
Sutjeska,19,6,7,6,19,15
Jezero,19,4,10,5,20,25
Bokelj,19,5,6,8,12,19
Mladost DG,19,5,5,9,22,27
Arsenal Tivat,19,2,7,10,13,36`,
MNE_1_26:`Sutjeska,36,22,6,8,61,36
Mornar,36,20,9,7,51,29
Petrovac,36,13,12,11,44,36
Dečić,36,14,9,13,43,45
Budućnost,36,13,9,14,36,35
Mladost DG,36,14,4,18,49,54
Arsenal Tivat,36,12,10,14,36,46
Jezero,36,10,11,15,38,48
Bokelj,36,8,12,16,38,48
Jedinstvo,36,9,8,19,30,49`,
MNE_1_25:`Budućnost,35,26,6,3,90,29
Petrovac,36,17,9,10,50,37
Sutjeska,36,14,9,13,40,38
Dečić,35,10,17,8,34,31
Mornar,36,12,8,16,40,53
Bokelj,36,13,5,18,31,50
Jedinstvo,36,11,10,15,45,58
Arsenal Tivat,36,10,12,14,32,47
Jezero,36,9,12,15,35,44
Otrant-Olympic,36,9,8,19,43,53`,
MNE_1_24:`Dečić,36,20,10,6,55,27
Mornar,36,17,13,6,45,32
Budućnost,36,17,10,9,66,43
Sutjeska,36,13,14,9,46,36
Jezero,36,14,9,13,41,38
Petrovac,36,11,15,10,42,40
Arsenal Tivat,36,9,15,12,43,58
Jedinstvo,36,8,11,17,43,56
Mladost DG,36,9,7,20,37,59
Rudar,36,7,6,23,25,54`,
LUX_1_27:`Differdange 03,15,13,1,1,44,15
UNA Strassen,15,13,1,1,28,7
Mondorf-les-Bains,15,11,1,3,33,22
Atert Bissen,15,10,1,4,41,21
Käerjeng 97,15,9,1,5,45,25
Racing Union,15,8,4,3,41,21
Progrès Niederkorn,15,8,2,5,29,14
F91 Dudelange,15,6,3,6,26,23
Résidence Walferdange,15,6,3,6,28,30
Jeunesse Esch,15,5,2,8,27,31
Victoria Rosport,15,4,2,9,26,40
Hostert,15,3,3,9,23,34
Rumelange,15,3,3,9,24,43
Etzella Ettelbruck,15,3,2,10,12,30
Wiltz 71,15,2,3,10,22,42
Swift Hesperange,15,0,0,15,3,54`,
LUX_1_26:`Atert Bissen,30,20,5,5,70,27
Differdange 03,30,19,8,3,63,22
Mondorf-les-Bains,30,19,3,8,51,24
UNA Strassen,30,17,7,6,57,26
F91 Dudelange,30,17,7,6,59,38
Jeunesse Esch,30,10,10,10,35,34
Racing Union,30,11,7,12,48,50
Käerjeng 97,30,11,5,14,43,48
Hostert,30,10,6,14,35,56
Victoria Rosport,30,10,5,15,33,50
Progrès Niederkorn,30,9,7,14,44,47
Swift Hesperange,30,9,5,16,31,46
Jeunesse Canach,30,9,4,17,29,44
Mamer 32,30,8,5,17,33,59
Union Titus Pétange,30,6,7,17,26,49
Rodange 91,30,6,7,17,28,65`,
LUX_1_25:`Differdange 03,30,25,3,2,69,7
UNA Strassen,30,18,6,6,62,23
F91 Dudelange,30,17,6,7,67,34
Racing Union,30,17,6,7,50,22
Progrès Niederkorn,30,16,7,7,54,30
Swift Hesperange,30,16,6,8,56,34
Mondorf-les-Bains,30,16,5,9,53,39
Jeunesse Esch,30,11,9,10,41,48
Union Titus Pétange,30,11,8,11,41,32
Hostert,30,11,5,14,50,69
Victoria Rosport,30,8,10,12,29,45
Rodange 91,30,7,8,15,40,62
Wiltz 71,30,8,5,17,37,61
Bettembourg,30,7,2,21,29,59
Fola Esch,30,4,1,25,18,78
Mondercange,30,3,3,24,21,74`,
LUX_1_24:`Differdange 03,30,19,9,2,70,23
Swift Hesperange,30,18,7,5,66,35
F91 Dudelange,30,19,4,7,59,36
Progrès Niederkorn,30,16,7,7,54,35
Jeunesse Esch,30,13,6,11,51,41
UNA Strassen,30,11,11,8,40,38
Victoria Rosport,30,12,8,10,45,44
Union Titus Pétange,30,11,6,13,48,47
Mondorf-les-Bains,30,10,8,12,55,53
Racing Union,30,11,5,14,46,58
Wiltz 71,30,7,12,11,43,52
Mondercange,30,8,8,14,33,57
Käerjeng 97,30,7,7,16,31,49
Fola Esch,30,8,4,18,33,61
Marisca Mersch,30,7,5,18,40,62
Schifflange 95,30,6,7,17,36,59`,
MDA_1_27:`Sheriff Tiraspol,21,14,6,1,51,16
Zimbru Chișinău,21,11,6,4,42,19
Petrocub Hîncești,21,11,6,4,38,18
Milsami Orhei,21,8,7,6,32,25
Dacia Buiucani,21,9,4,8,30,30
Politehnica UTM,21,6,4,11,28,35
Real Sireți,21,3,7,11,19,34
FC Bălți,21,1,2,18,15,78`,
MDA_1_26:`Petrocub Hîncești,21,14,6,1,44,14
Zimbru Chișinău,21,13,5,3,52,21
Sheriff Tiraspol,21,13,2,6,43,17
Milsami Orhei,21,11,4,6,42,25
FC Bălți,21,8,5,8,27,29
Dacia Buiucani,21,4,3,14,24,39
Politehnica UTM,21,4,1,16,24,61
Spartanii Sportul,21,3,2,16,13,63`,
MDA_1_25:`Sheriff Tiraspol,14,11,3,0,33,6
Zimbru Chișinău,14,8,1,5,32,16
Petrocub Hîncești,14,6,5,3,20,9
FC Bălți,14,6,5,3,18,9
Milsami Orhei,14,6,3,5,30,18
Spartanii Sportul,14,3,5,6,12,17
Dacia Buiucani,14,2,5,7,8,19
Florești,14,0,1,13,0,59`,
MDA_1_24:`Sheriff Tiraspol,14,11,1,2,35,7
Petrocub Hîncești,14,8,4,2,29,7
Milsami Orhei,14,9,1,4,20,14
Zimbru Chișinău,14,8,1,5,17,11
FC Bălți,14,7,1,6,26,22
Dacia Buiucani,14,3,3,8,14,32
Florești,14,3,1,10,18,33
Spartanii Sportul,14,0,2,12,9,42`,
KOS_1_27:`Prishtina,18,11,6,1,31,13
Malisheva,18,10,5,3,33,16
Gjilani,18,8,6,4,28,17
Ballkani,18,9,2,7,26,16
Drita,18,8,4,6,24,18
Dukagjini,18,6,8,4,19,16
Feronikeli,18,6,5,7,24,23
Drenica,18,3,7,8,18,32
Llapi,18,4,4,10,19,34
Vushtrria,18,1,1,16,11,48`,
KOS_1_26:`Drita,36,20,6,10,50,35
Malisheva,36,18,5,13,58,50
Ballkani,36,17,7,12,61,41
Dukagjini,36,13,12,11,42,36
Gjilani,36,14,9,13,47,48
Drenica,36,15,5,16,46,55
Prishtina,36,13,10,13,52,51
Llapi,36,13,10,13,46,50
Ferizaj,36,9,9,18,40,55
Prishtina e Re,36,8,7,21,39,60`,
KOS_1_25:`Drita,36,22,8,6,59,26
Ballkani,36,17,11,8,61,39
Malisheva,36,14,11,11,44,39
Gjilani,36,13,12,11,48,47
Ferizaj,36,14,8,14,42,47
Prishtina,36,11,15,10,42,36
Dukagjini,36,13,9,14,35,45
Llapi,36,12,11,13,42,41
Suhareka,36,12,7,17,49,62
Feronikeli,36,3,6,27,24,64`,
KOS_1_24:`Ballkani,36,23,9,4,62,26
Llapi,36,21,8,7,56,27
Drita,36,19,10,7,49,27
Malisheva,36,17,6,13,58,45
Prishtina,36,11,16,9,41,32
Gjilani,36,11,12,13,43,38
Dukagjini,36,10,15,11,38,48
Feronikeli,36,12,8,16,39,47
Fushë Kosova,36,4,8,24,20,64
Liria Prizren,36,2,8,26,26,78`,
MKD_1_27:`Struga,18,13,2,3,38,11
Vardar,18,11,3,4,27,14
Shkëndija,18,10,5,3,33,15
Tikvesh,18,7,6,5,29,16
Sileks,18,7,6,5,24,16
Shkëndija 77,18,5,5,8,12,23
Bregalnica Štip,18,5,3,10,20,31
Bashkimi,18,5,2,11,18,42
Skopje,18,3,5,10,15,30
Arsimi,18,3,5,10,17,35`,
MKD_1_26:`Vardar,33,26,5,2,80,21
Shkëndija,33,23,5,5,67,30
Struga,33,19,5,9,68,28
Sileks,33,16,5,12,59,36
Tikvesh,33,14,6,13,59,47
Arsimi,33,13,7,13,50,53
Bashkimi,33,11,9,13,40,54
Pelister,33,10,10,13,40,42
Brera Strumica,33,10,10,13,46,56
Makedonija G.P.,33,9,7,17,42,57
Rabotnički,33,9,6,18,45,58
Shkupi,33,0,1,32,15,130`,
MKD_1_25:`Shkëndija,33,20,10,3,59,30
Sileks,33,19,10,4,57,19
Rabotnički,33,15,11,7,38,21
Struga,33,13,12,8,41,37
Gostivar,33,12,12,9,36,34
Vardar,33,12,9,12,39,37
Pelister,33,10,9,14,26,38
Shkupi,33,10,8,15,47,47
Tikvesh,33,7,13,13,25,33
Brera Strumica,33,9,7,17,41,56
Besa Dobërdoll,33,9,6,18,34,53
Voska Sport,33,5,7,21,25,63`,
MKD_1_24:`Shkëndija,33,18,10,5,55,27
Struga,33,20,4,9,56,33
Shkupi,33,17,11,5,42,23
Tikvesh,33,12,8,13,41,40
Sileks,33,10,13,10,36,40
Brera Strumica,33,11,9,13,34,33
Voska Sport,33,10,12,11,37,41
Rabotnički,33,12,6,15,29,34
Gostivar,33,9,15,9,32,38
Vardar,33,10,7,16,28,43
Makedonija G.P.,33,8,5,20,29,44
Bregalnica Štip,33,6,10,17,27,50`,
IRL_1_27:`Shamrock Rovers,36,20,8,8,59,38
Bohemians,36,19,8,9,63,44
St Patrick's Athletic,36,17,9,10,55,31
Shelbourne,36,12,13,11,52,50
Derry City,36,11,15,10,50,47
Dundalk,36,11,12,13,55,59
Waterford,36,10,13,13,54,61
Galway United,36,10,12,14,46,53
Drogheda United,36,10,10,16,44,57
Sligo Rovers,36,5,10,21,28,66`,
IRL_1_26:`Shamrock Rovers,36,19,9,8,56,33
Derry City,36,18,9,9,52,39
Shelbourne,36,15,14,7,48,37
Bohemians,36,16,6,14,48,39
St Patrick's Athletic,36,13,13,10,42,32
Drogheda United,36,12,15,9,38,38
Sligo Rovers,36,11,8,17,42,54
Galway United,36,9,12,15,37,44
Waterford,36,11,6,19,41,60
Cork City,36,4,12,20,33,61`,
IRL_1_25:`Shelbourne,36,17,12,7,40,27
Shamrock Rovers,36,17,10,9,50,35
St Patrick's Athletic,36,17,8,11,51,37
Derry City,36,14,13,9,48,31
Galway United,36,13,13,10,33,29
Sligo Rovers,36,13,10,13,40,51
Waterford,36,13,6,17,43,47
Bohemians,36,10,12,14,39,43
Drogheda United,36,7,13,16,41,58
Dundalk,36,5,11,20,23,50`,
IRL_1_24:`Shamrock Rovers,36,20,12,4,67,27
Derry City,36,18,11,7,57,24
St Patrick's Athletic,36,19,5,12,59,42
Shelbourne,36,15,15,6,44,27
Dundalk,36,17,7,12,59,44
Bohemians,36,16,10,10,53,40
Drogheda United,36,10,11,15,40,54
Sligo Rovers,36,10,7,19,36,51
Cork City,36,8,7,21,35,64
UCD,36,2,5,29,19,96`,
ALB_1_27:`Egnatia,17,11,3,3,33,15
Teuta,17,11,3,3,24,9
Tirana,17,6,6,5,21,21
Skënderbeu,18,5,8,5,20,19
Partizani,18,7,2,9,26,30
Dinamo City,17,6,4,7,21,22
Elbasani,18,5,6,7,20,22
Vllaznia,17,4,6,7,16,24
Vora,17,4,5,8,18,30
Laçi,18,3,7,8,13,20`,
ALB_1_26:`Vllaznia,36,18,9,9,42,27
Elbasani,36,17,11,8,48,37
Egnatia,36,16,9,11,42,34
Dinamo City,36,12,13,11,43,33
Partizani,36,13,9,14,38,48
Tirana,36,11,11,14,36,46
Vora,36,10,12,14,39,40
Teuta,36,9,15,12,32,37
Bylis,36,10,11,15,38,50
Flamurtari,36,8,12,16,39,45`,
ALB_1_25:`Egnatia,36,16,11,9,47,30
Vllaznia,36,15,12,9,54,39
Dinamo City,36,14,13,9,49,41
Partizani,36,13,14,9,38,33
Elbasani,36,11,17,8,40,38
Teuta,36,10,14,12,29,42
Bylis,36,11,9,16,33,50
Tirana,36,7,18,11,43,44
Skënderbeu,36,9,11,16,35,45
Laçi,36,8,13,15,31,37`,
ALB_1_24:`Partizani,36,17,12,7,51,29
Egnatia,36,18,9,9,51,38
Vllaznia,36,16,11,9,41,34
Skënderbeu,36,15,6,15,37,39
Tirana,36,13,11,12,56,49
Teuta,36,13,11,12,36,35
Dinamo City,36,13,8,15,42,43
Laçi,36,10,16,10,37,31
Erzeni,36,7,11,18,29,57
Kukësi,36,6,9,21,31,56`,
BIH_1_27:`Borac Banja Luka,18,15,2,1,40,14
Zrinjski Mostar,18,14,3,1,38,10
Sarajevo,18,9,5,4,25,15
BSK Banja Luka,18,5,5,8,22,25
Široki Brijeg,18,5,5,8,16,20
Čelik Zenica,18,5,5,8,21,28
Radnik Bijeljina,18,4,7,7,24,29
Velež Mostar,18,4,5,9,15,27
Željezničar,18,4,4,10,15,30
Sloga Doboj,18,3,3,12,12,30`,
BIH_1_26:`Borac Banja Luka,36,27,5,4,76,20
Zrinjski Mostar,36,21,8,7,48,25
Sarajevo,36,19,8,9,54,37
Velež Mostar,36,14,9,13,36,35
Široki Brijeg,36,11,12,13,37,48
Željezničar,36,10,12,14,34,37
Radnik Bijeljina,36,8,11,17,27,45
Posušje,36,8,10,18,25,41
Sloga Doboj,36,8,10,18,21,46
Rudar Prijedor,36,7,9,20,31,55`,
BIH_1_25:`Zrinjski Mostar,33,26,4,3,74,17
Borac Banja Luka,33,26,3,4,58,13
Sarajevo,33,18,11,4,59,24
Željezničar,33,20,5,8,55,38
Široki Brijeg,33,13,7,13,43,46
Sloga Doboj,33,13,5,15,35,45
Velež Mostar,33,10,12,11,45,39
Radnik Bijeljina,33,12,4,17,44,52
Posušje,33,10,7,16,36,41
Igman Konjic,33,8,5,20,30,66
GOŠK Gabela,33,4,4,25,28,76
Sloboda Tuzla,33,1,7,25,21,71`,
BIH_1_24:`Borac Banja Luka,33,24,6,3,68,26
Zrinjski Mostar,33,24,4,5,76,27
Velež Mostar,33,16,11,6,50,28
Sarajevo,33,16,8,9,57,38
Posušje,33,13,9,11,35,29
Željezničar,33,13,4,16,35,36
Sloga Doboj,33,13,3,17,37,50
Široki Brijeg,33,11,6,16,37,45
GOŠK Gabela,33,8,10,15,38,64
Igman Konjic,33,9,6,18,40,67
Tuzla City,33,7,6,20,45,69
Zvijezda 09,33,6,3,24,33,72`,
ISL_1_27:`Víkingur Reykjavík,22,16,5,1,67,21
Fram,22,13,6,3,56,42
KR,22,13,5,4,74,49
Breiðablik,22,8,6,8,43,41
ÍA,22,8,6,8,39,41
Keflavík,22,8,4,10,33,38
Stjarnan,22,8,4,10,42,50
Valur,22,8,3,11,39,45
FH,22,4,9,9,27,39
Þór Akureyri,22,6,3,13,22,50
KA,22,5,5,12,35,48
ÍBV,22,4,6,12,32,45`,
ISL_1_26:`Víkingur Reykjavík,22,12,6,4,47,27
Valur,22,12,4,6,53,35
Stjarnan,22,12,4,6,43,35
Breiðablik,22,9,7,6,37,35
FH,22,8,6,8,41,35
Fram,22,8,5,9,32,31
ÍBV,22,8,5,9,24,28
KA,22,8,5,9,29,39
Vestri,22,8,3,11,23,28
KR,22,6,6,10,42,51
ÍA,22,7,1,14,26,43
Afturelding,22,5,6,11,29,39`,
ISL_1_25:`Víkingur Reykjavík,22,15,4,3,56,23
Breiðablik,22,15,4,3,53,28
Valur,22,11,5,6,53,33
ÍA,22,10,4,8,41,31
Stjarnan,22,10,4,8,40,35
FH,22,9,6,7,39,38
Fram,22,7,6,9,31,32
KA,22,7,6,9,32,38
KR,22,5,6,11,35,46
HK,22,6,2,14,26,56
Vestri,22,4,6,12,22,43
Fylkir,22,4,5,13,26,51`,
ISL_1_24:`Víkingur Reykjavík,22,19,2,1,65,20
Valur,22,14,3,5,53,25
Breiðablik,22,11,5,6,44,36
Stjarnan,22,10,4,8,45,25
FH,22,10,4,8,41,44
KR,22,9,5,8,29,36
KA,22,8,5,9,31,39
HK,22,6,7,9,37,48
Fylkir,22,5,6,11,29,45
Fram,22,5,4,13,32,47
ÍBV,22,5,4,13,24,43
Keflavík,22,1,9,12,20,42`,
FIN_1_27:`KuPS,22,12,7,3,38,23
Inter Turku,22,11,9,2,29,16
HJK,22,11,4,7,36,27
Gnistan,22,10,6,6,36,29
AC Oulu,22,10,4,8,25,25
VPS,22,9,6,7,29,22
Lahti,22,9,5,8,26,19
TPS,22,8,7,7,28,23
Ilves,22,7,4,11,34,37
SJK,22,4,7,11,25,33
Jaro,22,3,6,13,18,44
IFK Mariehamn,22,3,5,14,17,43`,
FIN_1_26:`Inter Turku,22,13,7,2,46,20
Ilves,22,14,3,5,47,27
HJK,22,14,2,6,59,29
KuPS,22,13,5,4,39,23
SJK,22,12,5,5,45,31
Gnistan,22,7,7,8,34,39
VPS,22,6,7,9,32,34
Jaro,22,7,4,11,25,36
IFK Mariehamn,22,5,6,11,25,48
AC Oulu,22,5,3,14,30,48
Haka,22,4,4,14,27,43
KTP,22,3,5,14,24,55`,
FIN_1_25:`KuPS,22,13,5,4,39,22
HJK,22,13,4,5,41,21
Ilves,22,11,6,5,45,25
SJK,22,10,6,6,40,33
Haka,22,10,5,7,35,32
VPS,22,9,5,8,34,36
Inter Turku,22,9,4,9,38,29
Gnistan,22,8,6,8,32,34
AC Oulu,22,5,6,11,26,36
IFK Mariehamn,22,5,5,12,20,38
Lahti,22,3,10,9,26,38
EIF,22,3,4,15,19,51`,
FIN_1_24:`HJK,22,12,8,2,39,19
KuPS,22,13,4,5,34,15
SJK,22,11,5,6,29,24
VPS,22,11,3,8,30,23
Honka,22,10,5,7,23,17
Inter Turku,22,10,4,8,33,31
AC Oulu,22,9,4,9,32,37
Haka,22,5,9,8,27,37
Lahti,22,5,7,10,21,32
Ilves,22,4,8,10,20,27
KTP,22,5,5,12,20,33
IFK Mariehamn,22,3,6,13,21,34`,
SVN_1_27:`Koper,18,10,6,2,30,14
Celje,18,9,6,3,29,16
Maribor,18,8,7,3,31,17
Olimpija Ljubljana,18,8,5,5,19,14
Bravo,18,7,6,5,21,20
Nafta 1903,18,7,4,7,24,27
Aluminij,18,4,6,8,22,18
Mura,18,3,8,7,17,32
Brinje Grosuplje,18,4,4,10,16,29
Radomlje,18,1,6,11,18,40`,
SVN_1_26:`Celje,34,23,5,6,85,32
Koper,34,20,7,7,71,43
Bravo,34,19,5,10,62,51
Olimpija Ljubljana,34,16,7,11,50,40
Maribor,34,15,8,11,57,43
Radomlje,34,13,6,15,50,63
Aluminij,34,10,6,18,42,61
Mura,34,8,7,19,35,55
Primorje Ajdovščina,34,6,4,24,31,74
Domžale,18,3,3,12,17,38`,
SVN_1_25:`Olimpija Ljubljana,36,21,11,4,63,20
Maribor,36,19,10,7,64,32
Koper,36,19,9,8,60,35
Celje,36,17,10,9,76,51
Bravo,36,14,13,9,52,44
Primorje Ajdovščina,36,11,10,15,41,61
Mura,36,9,8,19,37,51
Radomlje,36,10,5,21,37,69
Domžale,36,7,8,21,35,66
Nafta 1903,36,6,10,20,33,69`,
SVN_1_24:`Celje,36,24,7,5,75,34
Maribor,36,19,10,7,67,35
Olimpija Ljubljana,36,18,10,8,69,44
Bravo,36,12,14,10,42,42
Koper,36,12,12,12,51,49
Domžale,36,13,4,19,52,60
Mura,36,11,10,15,42,55
Rogaška,36,10,6,20,37,64
Radomlje,36,7,12,17,33,51
Aluminij,36,8,7,21,37,71`,
SVK_1_27:`DAC Dunajská Streda,18,14,3,1,50,14
Slovan Bratislava,18,11,5,2,40,16
Žilina,18,11,5,2,45,28
Spartak Trnava,18,10,5,3,34,21
Košice,18,6,7,5,40,32
Podbrezová,18,6,4,8,27,33
Dukla Banská Bystrica,18,5,3,10,17,33
Zemplín Michalovce,18,4,4,10,13,28
Skalica,18,3,6,9,20,34
Ružomberok,18,4,3,11,16,34
Komárno,18,2,8,8,15,27
Trenčín,18,3,5,10,17,34`,
SVK_1_26:`Slovan Bratislava,22,14,4,4,47,30
DAC Dunajská Streda,22,12,7,3,39,20
Žilina,22,11,7,4,45,27
Spartak Trnava,22,11,4,7,35,28
Podbrezová,22,11,3,8,46,29
Zemplín Michalovce,22,8,5,9,32,36
Ružomberok,22,6,7,9,24,34
Košice,22,7,3,12,35,42
Trenčín,22,7,3,12,18,37
Komárno,22,5,7,10,24,34
Tatran Prešov,22,4,9,9,22,35
Skalica,22,3,7,12,20,35`,
SVK_1_25:`Slovan Bratislava,22,15,4,3,48,25
Žilina,22,13,6,3,42,20
Spartak Trnava,22,12,8,2,34,17
DAC Dunajská Streda,22,8,8,6,32,22
Podbrezová,22,7,9,6,31,29
Košice,22,7,8,7,31,25
Zemplín Michalovce,22,6,9,7,28,34
Komárno,22,6,4,12,24,38
Trenčín,22,3,11,8,22,35
Ružomberok,22,5,5,12,22,39
Skalica,22,4,7,11,21,35
Dukla Banská Bystrica,22,4,5,13,22,38`,
SVK_1_24:`Slovan Bratislava,22,18,3,1,57,16
Žilina,22,12,5,5,40,30
Spartak Trnava,22,12,3,7,31,22
DAC Dunajská Streda,22,10,7,5,31,21
Dukla Banská Bystrica,22,9,7,6,38,30
Trenčín,22,9,7,6,31,23
Podbrezová,22,10,4,8,40,34
Ružomberok,22,9,7,6,28,31
Skalica,22,6,5,11,19,25
Košice,22,4,5,13,19,45
Zemplín Michalovce,22,1,7,14,19,42
Zlaté Moravce,22,0,4,18,14,48`,
BUL_1_27:`Ludogorets,16,12,3,1,32,11
CSKA Sofia,16,11,5,0,36,12
Levski Sofia,16,11,3,2,30,11
CSKA 1948,17,9,3,5,37,22
Botev Plovdiv,17,8,3,6,30,28
Arda,17,7,4,6,23,25
Lokomotiv Plovdiv,17,4,5,8,10,19
Cherno More,17,4,5,8,18,28
Spartak Varna,17,4,5,8,15,28
Slavia Sofia,17,2,10,5,10,11
Dunav Ruse,16,4,3,9,17,24
Botev Vratsa,16,3,5,8,13,25
Lokomotiv Sofia,17,2,7,8,19,32
Septemvri Sofia,16,3,3,10,12,26`,
BUL_1_26:`Levski Sofia,30,22,4,4,64,22
Ludogorets,30,17,9,4,57,20
CSKA 1948,30,18,5,7,50,31
CSKA Sofia,30,16,8,6,43,23
Lokomotiv Plovdiv,30,11,13,6,30,33
Cherno More,30,11,11,8,33,26
Arda,30,12,8,10,33,27
Botev Plovdiv,30,11,7,12,40,37
Slavia Sofia,30,10,9,11,36,33
Botev Vratsa,30,9,11,10,24,26
Lokomotiv Sofia,30,9,10,11,40,39
Spartak Varna,30,5,12,13,25,50
Dobrudzha,30,7,5,18,23,43
Septemvri Sofia,30,7,5,18,25,58
Beroe,30,4,11,15,19,44
Montana,30,3,8,19,15,45`,
BUL_1_25:`Ludogorets,30,24,4,2,62,14
Levski Sofia,30,19,5,6,55,25
Arda,30,15,8,7,49,33
Cherno More,30,14,11,5,41,25
Botev Plovdiv,30,14,7,9,32,31
Spartak Varna,30,14,6,10,39,38
CSKA Sofia,30,13,8,9,40,27
Beroe,30,12,6,12,34,29
Slavia Sofia,30,12,6,12,43,42
CSKA 1948,30,8,10,12,38,44
Septemvri Sofia,30,10,3,17,32,47
Krumovgrad,30,7,9,14,16,31
Lokomotiv Sofia,30,8,6,16,29,49
Lokomotiv Plovdiv,30,7,7,16,27,40
Botev Vratsa,30,5,6,19,24,57
Hebar,30,3,8,19,23,52`,
BUL_1_24:`Ludogorets,30,24,3,3,78,15
CSKA Sofia,30,19,6,5,50,19
Cherno More,30,18,8,4,47,25
Lokomotiv Plovdiv,30,16,7,7,50,34
Levski Sofia,30,16,6,8,45,26
Botev Plovdiv,30,12,8,10,47,33
Krumovgrad,30,12,8,10,35,35
CSKA 1948,30,11,10,9,30,26
Arda,30,11,6,13,32,32
Slavia Sofia,30,9,6,15,28,45
Beroe,30,9,6,15,24,42
Hebar,30,8,6,16,32,44
Pirin Blagoevgrad,30,7,9,14,23,41
Lokomotiv Sofia,30,8,4,18,22,56
Botev Vratsa,30,6,4,20,22,53
Etar,30,3,5,22,17,56`,
ROU_1_27:`Universitatea Craiova,19,14,3,2,50,13
Rapid București,20,13,5,2,37,18
Dinamo București,20,12,3,5,39,17
Universitatea Cluj,20,12,2,6,38,26
Corvinul Hunedoara,20,10,5,5,28,19
Petrolul Ploiești,20,10,3,7,25,22
FCSB,20,9,5,6,27,21
Farul Constanța,20,7,6,7,31,32
CFR Cluj,20,6,6,8,24,27
Sepsi OSK,20,6,6,8,17,29
UTA Arad,20,6,4,10,23,31
Argeș Pitești,19,5,5,9,12,20
Oțelul Galați,20,4,7,9,21,35
Botoșani,20,3,8,9,24,34
Voluntari,20,2,4,14,19,43
Csíkszereda,20,2,4,14,11,39`,
ROU_1_26:`Universitatea Craiova,30,17,9,4,53,27
Rapid București,30,16,8,6,47,30
Universitatea Cluj,30,16,6,8,48,27
CFR Cluj,30,15,8,7,49,40
Dinamo București,30,14,10,6,42,28
Argeș Pitești,30,15,5,10,37,28
FCSB,30,13,7,10,48,40
UTA Arad,30,11,10,9,39,44
Botoșani,30,11,9,10,37,29
Oțelul Galați,30,11,8,11,39,32
Farul Constanța,30,10,7,13,39,37
Petrolul Ploiești,30,7,11,12,24,31
Csíkszereda,30,8,8,14,30,58
Unirea Slobozia,30,7,4,19,27,46
Hermannstadt,30,5,8,17,29,50
Metaloglobus București,30,2,6,22,25,66`,
ROU_1_25:`FCSB,30,15,11,4,43,24
CFR Cluj,30,14,12,4,56,32
Universitatea Craiova,30,14,10,6,45,28
Universitatea Cluj,30,14,10,6,43,27
Dinamo București,30,13,12,5,41,26
Rapid București,30,11,13,6,35,26
Sepsi OSK,30,11,8,11,38,35
Hermannstadt,30,11,8,11,34,40
Petrolul Ploiești,30,9,13,8,29,29
Farul Constanța,30,8,11,11,29,38
UTA Arad,30,8,10,12,28,35
Oțelul Galați,30,7,11,12,24,32
Botoșani,30,7,10,13,26,37
Politehnica Iași,30,8,7,15,29,46
Unirea Slobozia,30,7,5,18,28,47
Gloria Buzău,30,5,5,20,25,51`,
ROU_1_24:`FCSB,30,19,7,4,53,28
Rapid București,30,15,10,5,55,32
CFR Cluj,30,15,8,7,54,29
Universitatea Craiova,30,13,10,7,47,38
Sepsi OSK,30,12,7,11,43,34
Farul Constanța,30,11,10,9,37,38
Universitatea Cluj,30,10,12,8,35,38
Hermannstadt,30,9,13,8,36,31
UTA Arad,30,10,10,10,36,43
Petrolul Ploiești,30,7,14,9,29,32
Oțelul Galați,30,6,16,8,31,36
Politehnica Iași,30,7,12,11,33,44
FCU 1948 Craiova,30,9,4,17,43,50
Dinamo București,30,8,5,17,22,41
Voluntari,30,6,10,14,31,49
Botoșani,30,3,12,15,30,52`,
HUN_1_27:`Ferencváros,18,10,6,2,30,14
Győr,18,9,7,2,33,20
Debrecen,18,9,5,4,38,26
Vasas,18,7,6,5,31,25
Újpest,18,7,6,5,30,27
Paks,18,8,3,7,34,32
Puskás Akadémia,18,8,1,9,24,26
Zalaegerszeg,18,6,3,9,22,27
Kisvárda,18,3,8,7,17,23
Honvéd,18,4,5,9,19,30
MTK,18,4,5,9,25,39
Nyíregyháza,18,4,3,11,23,37`,
HUN_1_26:`Győr,33,20,9,4,65,30
Ferencváros,33,21,5,7,67,31
Paks,33,15,8,10,63,46
Debrecen,33,14,11,8,51,41
Zalaegerszeg,33,13,9,11,49,43
Puskás Akadémia,33,13,7,13,43,43
Újpest,33,11,7,15,48,57
Nyíregyháza,33,10,10,13,47,57
Kisvárda,33,11,7,15,36,49
MTK,33,9,11,13,55,62
Diósgyőr,33,6,10,17,39,65
Kazincbarcika,33,6,4,23,31,70`,
HUN_1_25:`Ferencváros,33,20,9,4,64,31
Puskás Akadémia,33,20,6,7,58,38
Paks,33,16,9,8,65,47
Győr,33,14,11,8,49,37
MTK,33,13,7,13,53,47
Diósgyőr,33,11,11,11,43,51
Újpest,33,9,14,10,38,44
Nyíregyháza,33,9,9,15,31,52
Debrecen,33,9,7,17,52,59
Zalaegerszeg,33,7,13,13,35,42
Fehérvár,33,8,7,18,34,52
Kecskemét,33,4,13,16,31,53`,
HUN_1_24:`Ferencváros,33,23,5,5,80,30
Paks,33,17,7,9,51,42
Puskás Akadémia,33,15,10,8,60,35
Fehérvár,33,16,6,11,55,40
Debrecen,33,14,6,13,49,48
Kecskemét,33,13,6,14,45,45
Diósgyőr,33,12,9,12,50,56
MTK,33,12,8,13,43,62
Zalaegerszeg,33,12,7,14,54,60
Újpest,33,11,4,18,45,67
Kisvárda,33,9,4,20,40,55
Mezőkövesd,33,5,6,22,31,63`,
CYP_1_27:`AEK Larnaca,15,10,3,2,31,12
Omonia,15,8,6,1,32,10
APOEL,15,9,3,3,30,16
Aris Limassol,15,9,3,3,22,19
AEL Limassol,15,9,2,4,23,20
Pafos,15,7,6,2,25,11
Apollon Limassol,15,7,4,4,29,17
Anorthosis Famagusta,15,6,0,9,19,24
Nea Salamis Famagusta,15,5,2,8,23,29
Omonia 29M,15,3,3,9,17,29
Olympiakos Nicosia,15,1,8,6,15,23
Krasava,15,3,2,10,12,29
Karmiotissa,15,2,3,10,11,36
Omonia Aradippou,15,1,5,9,11,25`,
CYP_1_26:`Omonia,26,19,4,3,63,17
AEK Larnaca,26,16,5,5,49,22
Apollon Limassol,26,16,5,5,36,22
Pafos,26,16,3,7,53,24
APOEL,26,13,6,7,45,27
Aris Limassol,26,12,7,7,48,26
Omonia Aradippou,26,10,4,12,23,31
AEL Limassol,26,10,3,13,31,38
Anorthosis Famagusta,26,7,11,8,23,33
Krasava,26,8,4,14,26,36
Olympiakos Nicosia,26,6,10,10,22,37
Akritas Chlorakas,26,7,5,14,23,48
Ethnikos Achna,26,7,2,17,25,44
Enosis Neon Paralimni,26,0,1,25,5,67`,
CYP_1_25:`Pafos,26,20,2,4,50,12
Aris Limassol,26,18,7,1,53,15
AEK Larnaca,26,16,6,4,45,21
Omonia,26,16,4,6,53,26
APOEL,26,12,7,7,52,25
Apollon Limassol,26,11,7,8,28,23
Anorthosis Famagusta,26,10,7,9,34,33
Ethnikos Achna,26,6,11,9,33,42
Karmiotissa,26,7,6,13,26,51
Omonia Aradippou,26,7,5,14,23,49
AEL Limassol,26,6,6,14,26,46
Enosis Neon Paralimni,26,5,4,17,18,41
Nea Salamis Famagusta,26,4,5,17,22,52
Omonia 29M,26,3,5,18,19,46`,
CYP_1_24:`APOEL,26,18,5,3,54,16
Aris Limassol,26,18,2,6,53,21
AEK Larnaca,26,15,7,4,44,26
Pafos,26,15,5,6,48,20
Omonia,26,14,7,5,49,30
Anorthosis Famagusta,26,14,5,7,38,23
Apollon Limassol,26,10,8,8,37,27
Nea Salamis Famagusta,26,10,6,10,34,39
AEL Limassol,26,9,3,14,34,45
Ethnikos Achna,26,6,8,12,39,56
Karmiotissa,26,5,5,16,31,53
AEZ Zakakiou,26,2,10,14,28,59
Othellos Athienou,26,3,6,17,20,52
Doxa Katokopias,26,3,3,20,14,56`,
UKR_1_27:`Polissya Zhytomyr,16,12,3,1,37,12
Shakhtar Donetsk,15,9,5,1,23,6
Dynamo Kyiv,15,10,2,3,23,13
Karpaty Lviv,16,8,6,2,29,12
LNZ Cherkasy,15,8,4,3,21,12
Kharkiv,15,8,1,6,24,16
Zorya Luhansk,16,7,4,5,19,16
Bukovyna Chernivtsi,16,4,8,4,17,17
Kolos Kovalivka,15,4,3,8,16,24
Obolon Kyiv,16,3,6,7,12,24
Veres Rivne,16,4,3,9,12,25
Livyi Bereh Kyiv,15,2,7,6,11,17
Epitsentr Kamianets-Podilskyi,16,3,4,9,13,27
Chornomorets Odesa,15,3,3,9,12,18
Kryvbas Kryvyi Rih,15,2,6,7,12,22
Kudrivka,14,2,3,9,14,34`,
UKR_1_26:`Shakhtar Donetsk,30,22,6,2,71,21
LNZ Cherkasy,30,18,6,6,39,17
Polissya Zhytomyr,30,18,5,7,51,21
Dynamo Kyiv,30,17,6,7,66,36
Kharkiv,30,13,12,5,36,19
Kolos Kovalivka,30,13,10,7,30,25
Kryvbas Kryvyi Rih,30,13,9,8,53,46
Zorya Luhansk,30,12,10,8,42,36
Karpaty Lviv,30,10,11,9,40,31
Epitsentr Kamianets-Podilskyi,30,8,8,14,36,45
Veres Rivne,30,7,10,13,26,40
Obolon Kyiv,30,7,10,13,28,49
Kudrivka,30,7,7,16,32,48
Rukh Lviv,30,6,3,21,20,51
Oleksandriya,30,3,8,19,24,58
Poltava,30,2,7,21,23,74`,
UKR_1_25:`Dynamo Kyiv,30,20,10,0,61,19
Oleksandriya,30,20,7,3,46,22
Shakhtar Donetsk,30,18,8,4,69,26
Polissya Zhytomyr,30,12,12,6,38,28
Kryvbas Kryvyi Rih,30,13,8,9,34,26
Karpaty Lviv,30,13,7,10,42,36
Zorya Luhansk,30,12,4,14,34,39
Rukh Lviv,30,9,11,10,30,27
Kolos Kovalivka,30,8,12,10,27,25
Veres Rivne,30,9,9,12,33,44
Obolon Kyiv,30,8,8,14,19,43
LNZ Cherkasy,30,7,10,13,25,37
Vorskla Poltava,30,6,9,15,24,38
Livyi Bereh Kyiv,30,7,5,18,18,39
Inhulets Petrove,30,5,9,16,21,47
Chornomorets Odesa,30,6,5,19,20,45`,
UKR_1_24:`Shakhtar Donetsk,30,22,5,3,63,24
Dynamo Kyiv,30,22,3,5,72,28
Kryvbas Kryvyi Rih,30,17,6,7,51,30
Dnipro-1,30,14,10,6,40,27
Polissya Zhytomyr,30,14,8,8,39,30
Rukh Lviv,30,12,13,5,44,31
LNZ Cherkasy,30,11,8,11,31,34
Oleksandriya,30,8,10,12,30,38
Vorskla Poltava,30,9,6,15,30,46
Zorya Luhansk,30,7,11,12,29,37
Chornomorets Odesa,30,10,2,18,38,47
Kolos Kovalivka,30,7,11,12,22,31
Veres Rivne,30,6,10,14,31,46
Obolon Kyiv,30,5,11,14,18,41
Mynai,30,5,10,15,27,50
Kharkiv,30,5,8,17,32,57`,
JPN_1_27:`FC Tokyo,20,13,6,1,43,12
Sanfrecce Hiroshima,20,11,5,4,44,19
Kashiwa Reysol,20,12,2,6,35,27
Machida Zelvia,20,10,7,3,37,15
Vissel Kobe,19,11,3,5,32,21
Kawasaki Frontale,20,10,4,6,39,28
Yokohama F. Marinos,20,7,10,3,28,21
Kashima Antlers,20,9,4,7,37,33
Fagiano Okayama,20,7,5,8,22,29
Kyoto Sanga,19,7,4,8,31,30
Gamba Osaka,20,6,7,7,21,26
JEF United Chiba,20,7,4,9,26,32
Urawa Red Diamonds,20,7,4,9,27,38
Nagoya Grampus,20,6,5,9,19,29
Shimizu S-Pulse,20,6,5,9,18,31
Mito HollyHock,20,5,6,9,18,29
Cerezo Osaka,20,4,7,9,21,38
Tokyo Verdy,20,4,6,10,15,30
V-Varen Nagasaki,20,3,7,10,21,29
Avispa Fukuoka,20,2,3,15,17,34`,
JPN_1_26:`Kashima Antlers,38,23,7,8,58,31
Kashiwa Reysol,38,21,12,5,60,34
Kyoto Sanga,38,19,11,8,62,40
Sanfrecce Hiroshima,38,20,8,10,46,28
Vissel Kobe,38,18,10,10,46,33
Machida Zelvia,38,17,9,12,52,38
Urawa Red Diamonds,38,16,11,11,45,39
Kawasaki Frontale,38,15,12,11,66,56
Gamba Osaka,38,17,6,15,53,55
Cerezo Osaka,38,14,10,14,60,57
FC Tokyo,38,13,11,14,41,48
Avispa Fukuoka,38,12,12,14,34,38
Fagiano Okayama,38,12,9,17,33,42
Shimizu S-Pulse,38,11,11,16,41,51
Yokohama F. Marinos,38,12,7,19,46,47
Nagoya Grampus,38,11,10,17,44,56
Tokyo Verdy,38,11,10,17,23,41
Yokohama FC,38,9,8,21,27,45
Shonan Bellmare,38,8,8,22,36,63
Albirex Niigata,38,4,12,22,36,67`,
JPN_1_25:`Vissel Kobe,38,21,9,8,61,36
Sanfrecce Hiroshima,38,19,11,8,72,43
Machida Zelvia,38,19,9,10,54,34
Gamba Osaka,38,18,12,8,49,35
Kashima Antlers,38,18,11,9,60,41
Tokyo Verdy,38,14,14,10,51,51
FC Tokyo,38,15,9,14,53,51
Kawasaki Frontale,38,13,13,12,66,57
Yokohama F. Marinos,38,15,7,16,61,62
Cerezo Osaka,38,13,13,12,43,48
Nagoya Grampus,38,15,5,18,44,47
Avispa Fukuoka,38,12,14,12,33,38
Urawa Red Diamonds,38,12,12,14,49,45
Kyoto Sanga,38,12,11,15,43,55
Shonan Bellmare,38,12,9,17,53,58
Albirex Niigata,38,10,12,16,44,59
Kashiwa Reysol,38,9,14,15,39,51
Júbilo Iwata,38,10,8,20,47,68
Consadole Sapporo,38,9,10,19,43,66
Sagan Tosu,38,10,5,23,48,68`,
JPN_1_24:`Vissel Kobe,34,21,8,5,60,29
Yokohama F. Marinos,34,19,7,8,63,40
Sanfrecce Hiroshima,34,17,7,10,42,28
Urawa Red Diamonds,34,15,12,7,42,27
Kashima Antlers,34,14,10,10,43,34
Nagoya Grampus,34,14,10,10,41,36
Avispa Fukuoka,34,15,6,13,37,43
Kawasaki Frontale,34,14,8,12,51,45
Cerezo Osaka,34,15,4,15,39,34
Albirex Niigata,34,11,12,11,36,40
FC Tokyo,34,12,7,15,42,46
Consadole Sapporo,34,10,10,14,56,61
Kyoto Sanga,34,12,4,18,40,45
Sagan Tosu,34,9,11,14,43,47
Shonan Bellmare,34,8,10,16,40,56
Gamba Osaka,34,9,7,18,38,61
Kashiwa Reysol,34,6,15,13,33,47
Yokohama FC,34,7,8,19,31,58`,
JPN_2_27:`Albirex Niigata,22,15,2,5,40,30
Vegalta Sendai,22,12,5,5,42,21
Kataller Toyama,22,11,6,5,37,23
Yokohama FC,22,11,5,6,39,27
Omiya Ardija,22,10,8,4,41,30
Tegevajaro Miyazaki,22,10,7,5,34,24
Sagan Tosu,22,11,3,8,31,24
Consadole Sapporo,22,11,2,9,29,26
Shonan Bellmare,22,9,8,5,24,21
Júbilo Iwata,22,9,6,7,25,25
Iwaki FC,22,8,6,8,35,30
Tokushima Vortis,22,8,4,10,21,24
Blaublitz Akita,22,6,8,8,25,28
Oita Trinita,21,5,9,7,23,28
Vanraure Hachinohe,22,7,3,12,18,32
Montedio Yamagata,22,7,2,13,20,28
Fujieda MYFC,22,5,7,10,20,26
Tochigi City,22,5,4,13,28,37
FC Imabari,21,5,3,13,22,40
Ventforet Kofu,22,3,4,15,19,49`,
JPN_2_26:`Mito HollyHock,38,20,10,8,55,34
V-Varen Nagasaki,38,19,13,6,63,44
JEF United Chiba,38,20,9,9,56,34
Tokushima Vortis,38,18,11,9,45,24
Júbilo Iwata,38,19,7,12,59,51
Omiya Ardija,38,18,9,11,60,39
Vegalta Sendai,38,16,14,8,47,36
Sagan Tosu,38,16,10,12,46,43
Iwaki FC,38,15,11,12,55,44
Montedio Yamagata,38,15,8,15,58,54
FC Imabari,38,13,14,11,46,46
Consadole Sapporo,38,16,5,17,50,63
Ventforet Kofu,38,11,11,16,37,45
Blaublitz Akita,38,11,10,17,43,59
Fujieda MYFC,38,9,12,17,41,50
Oita Trinita,38,8,14,16,27,44
Kataller Toyama,38,9,10,19,34,49
Roasso Kumamoto,38,9,10,19,41,57
Renofa Yamaguchi,38,7,15,16,36,47
Ehime FC,38,3,13,22,35,71`,
JPN_2_25:`Shimizu S-Pulse,38,26,4,8,68,38
Yokohama FC,38,22,10,6,60,27
V-Varen Nagasaki,38,21,12,5,74,39
Montedio Yamagata,38,20,6,12,55,36
Fagiano Okayama,38,17,14,7,48,29
Vegalta Sendai,38,18,10,10,50,44
JEF United Chiba,38,19,4,15,67,48
Tokushima Vortis,38,16,7,15,42,44
Iwaki FC,38,15,9,14,53,41
Blaublitz Akita,38,15,9,14,36,35
Renofa Yamaguchi,38,15,8,15,43,44
Roasso Kumamoto,38,13,7,18,53,62
Fujieda MYFC,38,14,4,20,38,57
Ventforet Kofu,38,12,9,17,54,57
Mito HollyHock,38,11,11,16,39,51
Oita Trinita,38,10,13,15,33,47
Ehime FC,38,10,10,18,41,69
Tochigi SC,38,7,13,18,33,57
Kagoshima United,38,7,9,22,35,59
Thespa Gunma,38,3,9,26,24,62`,
JPN_2_24:`Machida Zelvia,42,26,9,7,79,35
Júbilo Iwata,42,21,12,9,74,44
Tokyo Verdy,42,21,12,9,57,31
Shimizu S-Pulse,42,20,14,8,78,34
Montedio Yamagata,42,21,4,17,64,54
JEF United Chiba,42,19,10,13,61,53
V-Varen Nagasaki,42,18,11,13,70,56
Ventforet Kofu,42,18,10,14,60,50
Oita Trinita,42,17,11,14,54,56
Fagiano Okayama,42,13,19,10,49,49
Thespa Gunma,42,14,15,13,44,44
Fujieda MYFC,42,14,10,18,61,72
Blaublitz Akita,42,12,15,15,37,44
Roasso Kumamoto,42,13,10,19,52,53
Tokushima Vortis,42,10,19,13,43,53
Vegalta Sendai,42,12,12,18,48,61
Mito HollyHock,42,11,14,17,49,66
Iwaki FC,42,12,11,19,45,69
Tochigi SC,42,10,14,18,39,47
Renofa Yamaguchi,42,10,14,18,37,67
Omiya Ardija,42,11,6,25,37,71
Zweigen Kanazawa,42,9,8,25,41,70`,
AUS_1_27:`Wellington Phoenix,7,6,0,1,18,6
Western Sydney Wanderers,7,5,0,2,19,14
Sydney FC,7,4,2,1,11,6
Macarthur,8,4,2,2,12,9
Brisbane Roar,7,4,2,1,7,6
Melbourne City,6,4,0,2,9,7
Auckland FC,7,2,2,3,10,14
Perth Glory,8,2,1,5,9,9
Melbourne Victory,5,1,2,2,6,7
Central Coast Mariners,8,1,2,5,7,16
Adelaide United,8,1,1,6,8,15
Newcastle Jets,6,0,2,4,6,13`,
AUS_1_26:`Newcastle Jets,26,15,3,8,55,39
Adelaide United,26,12,7,7,46,36
Auckland FC,26,11,9,6,42,29
Melbourne Victory,26,11,7,8,44,33
Sydney FC,26,11,6,9,33,25
Melbourne City,26,10,8,8,33,33
Macarthur,26,9,7,10,37,44
Wellington Phoenix,26,9,6,11,36,48
Central Coast Mariners,26,8,8,10,35,42
Perth Glory,26,8,7,11,32,39
Brisbane Roar,26,6,8,12,27,36
Western Sydney Wanderers,26,5,6,15,27,43`,
AUS_1_25:`Auckland FC,26,15,8,3,49,27
Melbourne City,26,14,6,6,41,25
Western United,26,14,5,7,55,37
Western Sydney Wanderers,26,13,7,6,58,40
Melbourne Victory,26,12,7,7,44,36
Adelaide United,26,10,8,8,53,55
Sydney FC,26,10,7,9,53,46
Macarthur,26,9,6,11,50,45
Newcastle Jets,26,8,6,12,43,44
Central Coast Mariners,26,5,11,10,29,51
Wellington Phoenix,26,6,6,14,27,43
Brisbane Roar,26,5,6,15,32,51
Perth Glory,26,4,5,17,22,56`,
AUS_1_24:`Central Coast Mariners,27,17,4,6,49,27
Wellington Phoenix,27,15,8,4,42,26
Melbourne Victory,27,10,12,5,43,33
Sydney FC,27,12,5,10,52,41
Macarthur,27,11,8,8,45,48
Melbourne City,27,11,6,10,50,38
Western Sydney Wanderers,27,11,4,12,44,48
Adelaide United,27,9,5,13,52,53
Brisbane Roar,27,8,6,13,42,55
Newcastle Jets,27,6,10,11,39,47
Western United,27,7,5,15,36,55
Perth Glory,27,5,7,15,46,69`,
AUS_2_27:`APIA Leichhardt,30,21,5,4,66,35
Sydney United 58,30,20,4,6,47,20
Marconi Stallions,30,19,5,6,50,22
Sutherland Sharks,30,14,4,12,46,38
Manly United,30,12,8,10,39,35
NWS Spirit,30,12,5,13,37,38
SD Raiders,30,12,5,13,44,49
Sydney FC Youth,30,11,8,11,38,43
Rockdale Ilinden,30,12,4,14,46,44
Western Sydney Wanderers Youth,30,11,5,14,55,49
Wollongong Wolves,30,11,5,14,35,43
St George City,30,10,7,13,30,46
Blacktown City,30,9,8,13,43,46
UNSW FC,30,9,5,16,38,49
St George FC,30,8,3,19,28,55
Sydney Olympic,30,6,5,19,32,62`,
AUS_2_26:`NWS Spirit,30,20,6,4,67,30
APIA Leichhardt,30,20,4,6,75,35
Marconi Stallions,30,19,5,6,48,29
Rockdale Ilinden,30,15,10,5,68,41
Blacktown City,30,15,5,10,50,50
Sydney United 58,30,14,7,9,41,39
Sydney Olympic,30,12,7,11,50,38
Wollongong Wolves,30,10,10,10,42,38
St George City,30,10,7,13,37,42
Sydney FC Youth,30,9,7,14,43,46
Manly United,30,9,7,14,40,46
St George FC,30,8,8,14,44,55
Western Sydney Wanderers Youth,30,7,7,16,29,51
Sutherland Sharks,30,7,5,18,28,53
Central Coast Mariners Academy,30,5,8,17,29,62
Mount Druitt Town Rangers,30,5,7,18,24,60`,
AUS_2_25:`Rockdale Ilinden,30,23,3,4,76,40
Marconi Stallions,30,21,2,7,70,35
APIA Leichhardt,30,18,3,9,78,48
Blacktown City,30,17,6,7,66,37
St George City,30,16,3,11,46,40
Sydney United 58,30,15,5,10,45,40
Wollongong Wolves,30,13,5,12,55,41
Sydney Olympic,30,13,3,14,51,42
Western Sydney Wanderers Youth,30,12,2,16,62,68
Manly United,30,10,5,15,33,50
NWS Spirit,30,10,4,16,39,53
St George FC,30,8,8,14,37,58
Sutherland Sharks,30,7,8,15,32,49
Sydney FC Youth,30,8,5,17,39,67
Central Coast Mariners Academy,30,8,4,18,42,67
Hills United,30,8,0,22,35,71`,
AUS_2_24:`APIA Leichhardt,30,20,5,5,64,35
Rockdale Ilinden,30,18,5,7,60,45
Blacktown City,30,17,6,7,59,33
Marconi Stallions,30,17,5,8,64,35
St George City,30,14,9,7,62,40
Sydney FC Youth,30,14,4,12,49,52
Wollongong Wolves,30,11,10,9,57,43
Manly United,30,12,6,12,41,43
Sydney Olympic,30,10,9,11,51,53
Sydney United 58,30,11,6,13,42,48
NWS Spirit,30,11,6,13,40,53
Central Coast Mariners Academy,30,9,6,15,42,57
Western Sydney Wanderers Youth,30,8,7,15,52,61
Sutherland Sharks,30,8,7,15,21,35
Mount Druitt Town Rangers,30,6,5,19,31,61
Macarthur Academy,30,3,6,21,24,65`,
AUS_3_27:`Oakleigh Cannons,26,16,6,4,56,24
Preston Lions,26,15,6,5,41,19
Hume City,26,15,4,7,51,36
Avondale,26,15,2,9,65,34
South Melbourne,26,13,2,11,39,36
Heidelberg United,26,11,7,8,42,34
Dandenong City,26,11,6,9,35,31
Caroline Springs George Cross,26,9,11,6,35,34
St Albans Saints,26,9,7,10,36,43
Melbourne City Youth,26,8,6,12,42,42
Altona Magic,26,7,7,12,28,42
Bentleigh Greens,26,6,6,14,27,51
Green Gully,26,4,5,17,23,52
Dandenong Thunder,26,4,3,19,23,65`,
AUS_3_26:`Avondale,26,19,4,3,66,27
Heidelberg United,26,17,6,3,55,25
Dandenong Thunder,26,16,5,5,60,32
Oakleigh Cannons,26,15,4,7,58,33
Preston Lions,26,14,5,7,40,28
Dandenong City,26,10,10,6,51,38
Hume City,26,11,5,10,42,40
Green Gully,26,8,7,11,39,42
South Melbourne,26,7,7,12,29,46
Altona Magic,26,7,6,13,28,38
St Albans Saints,26,7,6,13,45,56
Melbourne Victory Youth,26,5,3,18,36,60
Port Melbourne,26,4,5,17,24,64
Melbourne Knights,26,4,3,19,28,72`,
AUS_3_25:`South Melbourne,26,19,3,4,53,20
Avondale,26,16,6,4,65,29
Oakleigh Cannons,26,16,5,5,53,28
Heidelberg United,26,14,9,3,46,21
Hume City,26,15,5,6,50,29
Dandenong City,26,11,4,11,50,51
Melbourne Knights,26,10,5,11,43,37
Altona Magic,26,10,3,13,43,50
Port Melbourne,26,9,6,11,41,52
Dandenong Thunder,26,8,4,14,29,51
St Albans Saints,26,8,1,17,30,54
Green Gully,26,6,6,14,34,53
Manningham United,26,5,3,18,42,72
Moreland City,26,4,2,20,36,68`,
SGP_1_27:`Lion City Sailors,7,6,1,0,27,4
Tampines Rovers,7,6,1,0,19,3
Geylang International,8,5,2,1,17,7
FC Jurong,8,3,1,4,14,12
Tanjong Pagar United,8,3,1,4,11,23
Balestier Khalsa,8,2,2,4,9,15
Young Lions,8,1,0,7,9,27
Hougang United,8,0,2,6,4,19`,
SGP_1_26:`Lion City Sailors,21,16,3,2,70,14
Tampines Rovers,21,15,4,2,58,21
FC Jurong,21,15,2,4,47,19
Balestier Khalsa,21,11,2,8,44,46
Geylang International,21,7,3,11,29,42
Hougang United,21,7,0,14,24,41
Young Lions,21,2,3,16,15,58
Tanjong Pagar United,21,2,1,18,17,63`,
SGP_1_25:`Lion City Sailors,32,22,6,4,96,32
Tampines Rovers,32,19,7,6,84,37
Geylang International,32,15,9,8,97,64
Balestier Khalsa,32,14,6,12,84,80
DPMM,32,12,8,12,54,61
FC Jurong,32,13,3,16,55,71
Hougang United,32,7,10,15,61,76
Young Lions,32,7,8,17,47,89
Tanjong Pagar United,32,3,7,22,35,103`,
SGP_1_24:`FC Jurong,24,20,2,2,86,20
Lion City Sailors,24,17,3,4,79,39
Tampines Rovers,24,14,6,4,47,32
Balestier Khalsa,24,12,0,12,60,71
Geylang International,24,10,3,11,41,52
Hougang United,24,9,2,13,37,57
DPMM,24,6,5,13,39,43
Tanjong Pagar United,24,6,3,15,39,62
Young Lions,24,1,2,21,24,76`,
BRA_C_26:`Botafogo-PB,19,10,3,6,28,19
Brusque,19,9,5,5,28,22
Ferroviária,19,8,6,5,22,15
Floresta,19,8,6,5,22,20
Inter de Limeira,19,8,6,5,22,20
Maringá,19,8,6,5,32,30
Santa Cruz,19,8,5,6,20,15
Ypiranga,19,8,5,6,27,24
Paysandu,19,9,2,8,26,27
Guarani,19,7,7,5,34,24
Figueirense,19,7,7,5,19,22
Maranhão,19,7,6,6,19,18
Amazonas,19,7,5,7,21,23
Caxias,19,6,7,6,17,16
Ituano,19,6,4,9,18,21
Barra,19,5,6,8,21,21
Volta Redonda,19,6,3,10,13,25
Anápolis,19,5,4,10,17,22
Itabaiana,19,4,5,10,14,27
Confiança,19,3,4,12,11,20`,
BRA_C_25:`Caxias,19,12,1,6,26,21
Náutico,19,10,6,3,25,7
Ponte Preta,19,11,3,5,20,16
Londrina,19,8,6,5,27,19
São Bernardo,19,8,6,5,19,15
Brusque,19,8,4,7,20,17
Floresta,19,7,6,6,15,15
Guarani,19,7,6,6,20,20
Confiança,19,7,5,7,21,22
Maringá,19,5,10,4,26,24
Ypiranga,19,7,4,8,17,21
Ituano,19,6,6,7,19,24
Figueirense,19,5,8,6,21,18
Botafogo-PB,19,6,5,8,22,21
Anápolis,19,5,8,6,16,19
CSA,19,5,7,7,21,23
Itabaiana,19,6,4,9,16,20
ABC,19,2,12,5,20,25
Tombense,19,2,8,9,14,23
Retrô,19,3,5,11,7,22`,
BRA_C_24:`Botafogo-PB,19,12,5,2,33,21
Athletic,19,12,4,3,39,21
Ferroviária,19,9,9,1,22,9
São Bernardo,19,10,5,4,29,16
Volta Redonda,19,10,4,5,30,28
Ypiranga,19,9,4,6,22,18
Londrina,19,7,8,4,24,21
Remo,19,8,2,9,21,23
Náutico,19,6,7,6,34,25
CSA,19,6,7,6,22,26
Figueirense,19,6,6,7,19,21
Tombense,19,5,8,6,22,21
ABC,19,5,7,7,18,20
Confiança,19,6,4,9,20,22
Caxias,19,6,3,10,20,27
Sampaio Corrêa,19,4,7,8,16,21
Floresta,19,5,4,10,15,27
Aparecidense,19,3,7,9,18,28
Ferroviário,19,3,6,10,19,38
São José,19,2,5,12,12,22`,
BRA_C_23:`Operário Ferroviário,19,10,6,3,19,10
Volta Redonda,19,10,3,6,33,19
Amazonas,19,9,5,5,23,20
Brusque,19,9,4,6,25,14
São José,19,8,7,4,30,21
Botafogo-PB,19,7,9,3,25,20
São Bernardo,19,7,8,4,20,17
Paysandu,19,8,5,6,21,26
Confiança,19,8,4,7,23,26
Náutico,19,6,9,4,25,24
Remo,19,6,7,6,20,18
CSA,19,5,9,5,15,13
Ypiranga,19,6,5,8,26,23
Floresta,19,5,8,6,14,17
Figueirense,19,5,7,7,19,18
Aparecidense,19,6,4,9,17,20
Manaus,19,5,5,9,13,24
América de Natal,19,4,7,8,12,21
Altos,19,2,7,10,14,28
Pouso Alegre,19,3,3,13,11,26`,
BRA_D_26:`Gama,20,13,4,3,36,15
Uberlândia,22,12,7,3,29,15
ABC,20,12,5,3,29,13
ASA,22,10,9,3,29,14
Portuguesa,20,10,7,3,26,13
América de Natal,16,11,3,2,27,8
Goiatuba,20,9,9,2,23,12
CSA,20,9,6,5,35,17
Nacional-AM,20,9,6,5,23,16
Iguatu,16,8,8,0,24,14
Capital,14,9,3,2,22,8
Manauara,14,8,5,1,18,8
Ferroviário,16,8,5,3,23,14
Treze,16,8,3,5,25,19
Guaporé,14,7,5,2,23,13
São José,20,5,10,5,13,18
Águia de Marabá,14,7,3,4,25,17
Luverdense,16,6,6,4,16,16
Cianorte,16,7,2,7,15,15
São Luiz,16,5,6,5,17,16`,
BOL_1_27:`Always Ready,30,21,7,2,80,22
Bolívar,30,21,5,4,69,30
The Strongest,30,16,7,7,59,38
Real Potosí,30,13,10,7,39,24
Aurora,30,11,13,6,44,38
Oriente Petrolero,30,13,7,10,48,42
Nacional Potosí,30,12,7,11,52,37
Guabirá,30,12,7,11,47,53
Independiente Petrolero,30,10,8,12,48,54
Blooming,30,8,10,12,36,41
Universitario de Vinto,30,9,5,16,39,51
Real Oruro,30,9,4,17,44,73
San Antonio Bulo Bulo,30,9,4,17,31,60
Real Tomayapo,30,8,6,16,23,49
ABB,30,9,2,19,46,63
GV San José,30,4,8,18,36,66`,
BOL_1_26:`Always Ready,30,22,5,3,91,34
Bolívar,30,21,5,4,82,32
The Strongest,30,21,1,8,77,48
San Antonio Bulo Bulo,30,13,7,10,62,54
Blooming,30,14,4,12,53,56
Independiente Petrolero,30,13,6,11,56,57
Nacional Potosí,30,12,7,11,51,41
Guabirá,30,13,4,13,59,63
GV San José,30,12,5,13,46,50
Aurora,30,11,4,15,53,63
Real Tomayapo,30,9,8,13,40,53
Oriente Petrolero,30,9,6,15,45,58
Real Oruro,30,8,7,15,60,66
Universitario de Vinto,30,6,8,16,32,60
ABB,30,6,8,16,33,64
Jorge Wilstermann,30,4,7,19,30,71`,
BOL_1_25:`Bolívar,38,25,8,5,95,38
The Strongest,38,23,7,8,79,49
Aurora,38,16,14,8,63,47
Nacional Potosí,38,17,9,12,65,58
GV San José,38,17,8,13,74,54
Blooming,38,17,8,13,48,55
Real Tomayapo,38,16,6,16,51,53
Always Ready,38,14,10,14,54,47
Jorge Wilstermann,38,12,13,13,47,44
Universitario de Vinto,38,13,9,16,44,54
Independiente Petrolero,38,12,11,15,58,69
San Antonio Bulo Bulo,38,12,9,17,55,65
Oriente Petrolero,38,13,6,19,53,71
Guabirá,38,11,7,20,48,64
Royal Pari,38,9,10,19,37,56
Real Santa Cruz,38,7,5,26,38,85`,
BOL_1_24:`The Strongest,32,19,8,5,65,34
Bolívar,32,17,6,9,84,42
Always Ready,32,16,9,7,54,36
Nacional Potosí,32,16,6,10,72,46
Aurora,32,14,9,9,45,31
Jorge Wilstermann,32,12,13,7,39,27
Real Tomayapo,32,13,10,9,36,34
Real Santa Cruz,32,13,7,12,31,42
Oriente Petrolero,32,11,10,11,44,42
Universitario de Vinto,32,9,14,9,30,28
Independiente Petrolero,32,13,1,18,33,45
Royal Pari,32,8,11,13,40,53
Guabirá,32,10,5,17,34,49
Blooming,32,9,6,17,37,56
Libertad Gran Mamoré,32,9,6,17,32,65
Vaca Díez,32,8,8,16,42,61
Palmaflor del Trópico,32,8,5,19,32,59`,
CHI_1_27:`Colo-Colo,30,20,5,5,64,33
Universidad de Chile,30,17,6,7,53,24
Universidad Católica,30,17,4,9,61,41
Everton Viña del Mar,30,12,8,10,49,39
Coquimbo Unido,30,13,5,12,45,40
Deportes Limache,30,13,4,13,51,45
Deportes La Serena,30,10,12,8,44,45
Ñublense,30,11,9,10,37,44
Deportes Concepción,30,11,6,13,31,36
Palestino,30,11,5,14,40,44
Huachipato,30,10,8,12,37,44
O'Higgins,30,10,5,15,36,46
Audax Italiano,30,8,10,12,32,40
Cobresal,30,9,6,15,43,54
Unión La Calera,30,9,6,15,28,44
Universidad de Concepción,30,7,5,18,25,57`,
CHI_1_26:`Coquimbo Unido,30,23,6,1,49,17
Universidad Católica,30,17,7,6,44,26
O'Higgins,30,16,8,6,43,34
Universidad de Chile,30,17,4,9,58,32
Audax Italiano,30,16,4,10,51,43
Palestino,30,14,7,9,42,31
Cobresal,30,14,5,11,38,38
Colo-Colo,30,12,8,10,46,36
Huachipato,30,12,7,11,43,42
Ñublense,30,8,9,13,31,40
Deportes Limache,30,8,7,15,36,43
Unión La Calera,30,8,5,17,28,39
Deportes La Serena,30,7,6,17,32,52
Everton Viña del Mar,30,6,8,16,27,44
Deportes Iquique,30,6,6,18,34,60
Unión Española,30,6,3,21,33,58`,
CHI_1_25:`Colo-Colo,30,21,4,5,49,21
Universidad de Chile,30,19,8,3,53,24
Deportes Iquique,30,14,6,10,53,48
Palestino,30,13,7,10,46,33
Universidad Católica,30,13,7,10,44,34
Unión Española,30,13,6,11,53,45
Everton Viña del Mar,30,12,9,9,47,41
Coquimbo Unido,30,12,9,9,37,34
Ñublense,30,11,7,12,40,34
Audax Italiano,30,10,4,16,36,39
Unión La Calera,30,9,7,14,29,40
Huachipato,30,9,7,14,28,44
Cobresal,30,8,9,13,42,51
O'Higgins,30,8,7,15,34,53
Cobreloa,30,9,4,17,33,62
Deportes Copiapó,30,7,3,20,40,61`,
CHI_1_24:`Huachipato,30,17,6,7,48,30
Cobresal,30,16,8,6,56,39
Colo-Colo,30,15,9,6,45,29
Palestino,30,14,7,9,46,40
Coquimbo Unido,30,14,5,11,43,42
Everton Viña del Mar,30,13,6,11,42,39
Universidad Católica,30,11,9,10,48,43
Unión La Calera,30,10,11,9,42,41
Universidad de Chile,30,11,7,12,40,42
Unión Española,30,10,9,11,40,36
O'Higgins,30,9,8,13,37,39
Ñublense,30,9,8,13,33,39
Audax Italiano,30,10,5,15,36,43
Deportes Copiapó,30,8,10,12,32,45
Magallanes,30,8,5,17,36,49
Curicó Unido,30,6,5,19,30,58`,
URU_1_27:`Peñarol,37,20,10,7,56,29
Montevideo City Torque,37,19,8,10,62,44
Racing Montevideo,37,17,13,7,48,33
Deportivo Maldonado,37,18,9,10,54,34
Liverpool Montevideo,37,17,11,9,49,34
Nacional Montevideo,37,19,5,13,54,45
Montevideo Wanderers,37,16,9,12,46,45
Albion Montevideo,37,13,10,14,49,46
Central Español,37,12,8,17,36,49
Defensor Sporting,37,10,13,14,37,44
Cerro,37,12,7,18,32,53
Juventud,37,10,11,16,38,46
Boston River,37,11,7,19,35,48
Cerro Largo,37,9,11,17,35,46
Progreso,37,10,7,20,34,52
Danubio,37,6,15,16,31,48`,
URU_1_26:`Nacional Montevideo,37,24,10,3,76,33
Peñarol,37,24,6,7,66,34
Liverpool Montevideo,37,18,11,8,51,37
Juventud,37,18,7,12,45,39
Defensor Sporting,37,18,7,12,42,38
Boston River,37,14,13,10,50,39
Racing Montevideo,37,14,11,12,39,38
Montevideo City Torque,37,13,10,14,54,51
Cerro Largo,37,12,13,12,41,41
Cerro,37,12,11,14,33,42
Danubio,37,10,13,14,41,41
Progreso,37,10,9,18,38,60
Plaza Colonia,37,8,11,18,28,46
Montevideo Wanderers,37,6,13,18,25,47
River Plate Montevideo,37,6,11,20,28,48
Miramar Misiones,37,7,8,22,35,58`,
URU_1_25:`Peñarol,37,29,6,2,73,17
Nacional Montevideo,37,26,8,3,86,32
Boston River,37,18,6,13,46,40
Defensor Sporting,37,16,11,10,55,39
Cerro Largo,37,15,9,13,37,34
Danubio,37,13,14,10,38,37
Racing Montevideo,37,13,13,11,46,42
Montevideo Wanderers,37,13,9,15,41,49
River Plate Montevideo,37,10,10,17,43,54
Miramar Misiones,37,9,13,15,36,53
Progreso,37,10,10,17,42,60
Liverpool Montevideo,37,9,12,16,41,50
Cerro,37,9,12,16,36,50
Rampla Juniors,37,10,9,18,35,58
Fénix,37,10,7,20,35,54
Deportivo Maldonado,37,7,9,21,31,52`,
URU_1_24:`Liverpool Montevideo,37,22,8,7,62,35
Peñarol,37,19,12,6,53,33
Nacional Montevideo,37,17,13,7,60,36
Defensor Sporting,37,16,12,9,56,31
Montevideo Wanderers,37,13,11,13,39,39
Cerro Largo,37,12,14,11,35,36
Racing Montevideo,37,13,11,13,41,42
Danubio,37,12,12,13,41,37
River Plate Montevideo,37,12,12,13,31,40
Cerro,37,9,16,12,30,34
Montevideo City Torque,37,11,10,16,44,52
Deportivo Maldonado,37,11,10,16,39,55
Boston River,37,11,8,18,40,46
Plaza Colonia,37,8,15,14,37,57
Fénix,37,8,13,16,29,43
La Luz,37,9,9,19,42,63`,
PAR_1_27:`Olimpia,44,31,7,6,81,34
Nacional Asunción,44,22,14,8,64,38
Club Libertad,44,21,8,15,68,49
Cerro Porteño,44,20,9,15,58,48
Sportivo Trinidense,44,18,13,13,64,47
Club Guaraní,44,16,17,11,53,43
Sportivo Ameliano,44,13,17,14,49,54
2 de Mayo,44,13,14,17,39,62
Recoleta,44,13,9,22,61,71
Sportivo Luqueño,44,13,6,25,53,70
Rubio Ñu,44,10,10,24,40,70
Sportivo San Lorenzo,44,6,12,26,34,78`,
PAR_1_26:`Cerro Porteño,44,24,13,7,66,36
Club Guaraní,44,26,5,13,71,44
Club Libertad,44,18,16,10,61,39
Sportivo Trinidense,44,16,19,9,52,43
Nacional Asunción,44,16,12,16,49,45
Recoleta,44,15,14,15,64,61
Olimpia,44,14,17,13,60,60
2 de Mayo,44,11,18,15,43,53
Sportivo Ameliano,44,12,12,20,45,60
Sportivo Luqueño,44,11,14,19,40,61
General Caballero JLM,44,11,13,20,41,59
Tembetary,44,6,15,23,37,68`,
PAR_1_25:`Olimpia,44,21,17,6,57,34
Cerro Porteño,44,21,11,12,66,45
Club Libertad,44,21,11,12,65,45
Club Guaraní,44,15,21,8,53,40
2 de Mayo,44,18,11,15,53,43
Sportivo Luqueño,44,16,13,15,52,54
Sportivo Ameliano,44,15,11,18,38,48
Nacional Asunción,44,14,13,17,46,51
Sol de América,44,12,11,21,49,65
General Caballero JLM,44,9,20,15,40,57
Sportivo Trinidense,44,12,10,22,55,62
Tacuary,44,9,13,22,43,73`,
PAR_1_24:`Club Libertad,44,30,9,5,84,29
Cerro Porteño,44,21,18,5,81,50
Nacional Asunción,44,17,14,13,56,44
Sportivo Trinidense,44,18,11,15,68,56
Club Guaraní,44,17,14,13,49,53
Olimpia,44,16,14,14,60,52
Sportivo Ameliano,44,15,12,17,59,62
Sportivo Luqueño,44,12,15,17,51,56
General Caballero JLM,44,12,13,19,39,52
Tacuary,44,11,11,22,40,60
Guaireña,44,9,14,21,44,72
Resistencia,44,9,9,26,34,79`,
};
const out={};
for(const k in T)out[k]={lg:k.slice(0,5),rows:T[k].split("\n").map(l=>{const p=l.split(",");return[p[0],+p[1],+p[5],+p[6],3*p[2]+ +p[3]]})};
module.exports=out;
