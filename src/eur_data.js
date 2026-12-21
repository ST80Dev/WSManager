// Classifiche di Spagna, Germania e Francia, generate da studi/europa/genera.py (fonte: Wikipedia, 21 dicembre 2026).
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
};
const out={};
for(const k in T)out[k]={lg:k.slice(0,5),rows:T[k].split("\n").map(l=>{const p=l.split(",");return[p[0],+p[1],+p[5],+p[6],3*p[2]+ +p[3]]})};
module.exports=out;
