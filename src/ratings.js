// Calcolo forze squadra: gol + punti, stagione in corso + precedente, conversione tra serie.
// Uscita: ratings.json usato dalla pagina.
"use strict";
const fs = require("fs");

// [nome, partite, GF, GS, punti]
const SRC = {
  BRA_A_26: { lg: "BRA_A", rows: [
    ["Flamengo",38,76,33,82],["Palmeiras",38,65,30,75],["Cruzeiro",38,63,52,72],["Fluminense",38,58,45,63],
    ["Bahia",38,54,48,60],["Athletico Paranaense",38,57,51,58],["Santos",38,58,53,56],["Red Bull Bragantino",38,48,43,53],
    ["Vasco da Gama",38,52,52,53],["Atlético Mineiro",38,46,45,52],["São Paulo",38,44,43,49],["Corinthians",38,47,44,47],
    ["Coritiba",38,44,55,47],["Vitória",38,44,60,44],["Mirassol",38,42,50,44],["Grêmio",38,42,50,44],
    ["Botafogo",38,48,64,43],["Internacional",38,44,52,41],["Remo",38,42,67,32],["Chapecoense",38,37,74,25]]},
  BRA_A_25: { lg: "BRA_A", rows: [
    ["Flamengo",38,78,27,79],["Palmeiras",38,66,33,76],["Cruzeiro",38,55,31,70],["Mirassol",38,63,39,67],
    ["Fluminense",38,50,39,64],["Botafogo",38,58,38,63],["Bahia",38,50,47,60],["São Paulo",38,43,47,51],
    ["Grêmio",38,47,50,49],["Red Bull Bragantino",38,45,57,48],["Atlético Mineiro",38,43,44,48],["Santos",38,45,50,47],
    ["Corinthians",38,42,47,47],["Vasco da Gama",38,55,60,45],["Vitória",38,35,52,45],["Internacional",38,44,57,44],
    ["Ceará",38,34,40,43],["Fortaleza",38,44,58,43],["Juventude",38,35,69,35],["Sport",38,28,75,17]]},
  BRA_B_26: { lg: "BRA_B", rows: [
    ["Novorizontino",38,67,32,73],["Juventude",38,51,26,71],["Vila Nova",38,53,39,66],["Fortaleza",38,45,33,65],
    ["Criciúma",38,38,32,62],["Atlético Goianiense",38,46,35,61],["CRB",38,58,52,59],["Goiás",38,39,44,58],
    ["Sport",38,53,42,58],["Operário Ferroviário",38,51,50,57],["São Bernardo",38,54,44,53],["Botafogo-SP",38,45,41,51],
    ["Athletic",38,46,46,48],["Cuiabá",38,34,33,47],["Náutico",38,41,51,46],["Ceará",38,39,48,44],
    ["Avaí",38,37,47,43],["Londrina",38,47,59,35],["América Mineiro",38,27,57,29],["Ponte Preta",38,21,81,15]]},
  BRA_B_25: { lg: "BRA_B", rows: [
    ["Coritiba",38,39,23,68],["Athletico Paranaense",38,53,43,65],["Chapecoense",38,52,35,62],["Remo",38,51,39,62],
    ["Criciúma",38,47,33,61],["Goiás",38,42,37,61],["Novorizontino",38,43,32,60],["CRB",38,45,40,56],
    ["Avaí",38,50,40,56],["Cuiabá",38,43,44,54],["Atlético Goianiense",38,39,38,52],["Operário Ferroviário",38,40,44,48],
    ["Vila Nova",38,40,44,47],["América Mineiro",38,41,44,46],["Athletic",38,43,53,44],["Botafogo-SP",38,32,52,42],
    ["Ferroviária",38,43,52,40],["Amazonas",38,38,55,36],["Volta Redonda",38,26,43,36],["Paysandu",38,36,52,28]]},
  ITA_A_27: { lg: "ITA_A", rows: [
    ["Lazio",16,40,15,42],["Inter",16,48,25,37],["Milan",16,32,16,35],["Roma",16,41,17,33],
    ["Como",16,26,14,33],["Juventus",16,27,17,27],["Frosinone",16,37,32,27],["Bologna",16,22,18,25],
    ["Atalanta",16,30,29,23],["Napoli",16,22,18,21],["Torino",16,22,25,19],["Monza",16,26,31,19],
    ["Cagliari",16,11,22,17],["Genoa",16,15,27,17],["Sassuolo",16,22,34,15],["Lecce",16,15,33,13],
    ["Fiorentina",16,21,34,12],["Udinese",16,18,33,12],["Venezia",16,11,28,11],["Parma",16,12,30,11]]},
  ITA_A_26: { lg: "ITA_A", rows: [
    ["Inter",38,89,35,87],["Napoli",38,58,36,76],["Roma",38,59,31,73],["Como",38,65,29,71],["Milan",38,53,35,70],
    ["Juventus",38,61,34,69],["Atalanta",38,51,36,59],["Bologna",38,49,46,56],["Lazio",38,41,40,54],["Udinese",38,45,48,50],
    ["Sassuolo",38,46,50,49],["Torino",38,44,63,45],["Parma",38,28,46,45],["Cagliari",38,40,53,43],["Fiorentina",38,41,50,42],
    ["Genoa",38,41,51,41],["Lecce",38,28,50,38],["Cremonese",38,32,57,34],["Hellas Verona",38,25,61,21],["Pisa",38,26,71,18]]},
  ITA_B_27: { lg: "ITA_B", rows: [
    ["Modena",18,32,12,39],["Palermo",17,38,21,38],["Mantova",18,30,20,33],["Südtirol",18,20,19,28],
    ["Avellino",18,28,20,27],["Ascoli",18,28,22,27],["Carrarese",18,21,18,27],["Benevento",18,30,22,26],
    ["Pisa",18,26,26,24],["Sampdoria",18,20,27,23],["Hellas Verona",18,27,24,22],["Cremonese",18,23,22,22],
    ["Cesena",18,21,23,22],["Arezzo",17,14,28,21],["Padova",18,19,25,20],["Juve Stabia",18,22,26,23],
    ["Catanzaro",17,23,29,19],["Virtus Entella",17,15,23,14],["Empoli",18,20,34,14],["Vicenza",18,20,36,12]]},
  ITA_B_26: { lg: "ITA_B", rows: [
    ["Venezia",38,77,31,82],["Frosinone",38,76,34,81],["Monza",38,61,32,76],["Palermo",38,61,33,72],["Catanzaro",38,62,51,59],
    ["Modena",38,49,36,55],["Juve Stabia",38,44,45,51],["Avellino",38,43,55,49],["Mantova",38,45,57,46],["Padova",38,39,49,46],
    ["Cesena",38,45,56,46],["Carrarese",38,47,52,44],["Sampdoria",38,35,48,44],["Virtus Entella",38,36,51,42],["Empoli",38,47,54,41],
    ["Südtirol",38,38,48,41],["Bari",38,38,60,40],["Reggiana",38,36,56,37],["Spezia",38,43,59,35],["Pescara",38,51,66,35]]},
};

// Coppie stagione in corso / precedente per lega e divari A-B usati come prior
// Stagioni più vecchie di Serie A, per la "forza storica" (peso decrescente)
SRC.ITA_A_25 = { lg:"ITA_A", rows:[
  ["Napoli",38,59,27,82],["Inter",38,79,35,81],["Atalanta",38,78,37,74],["Juventus",38,58,35,70],["Roma",38,56,35,69],
  ["Fiorentina",38,60,41,65],["Lazio",38,61,49,65],["Milan",38,61,43,63],["Bologna",38,57,47,62],["Como",38,49,52,49],
  ["Torino",38,39,45,44],["Udinese",38,41,56,44],["Genoa",38,37,49,43],["Hellas Verona",38,34,66,37],["Cagliari",38,40,56,36],
  ["Parma",38,44,58,36],["Lecce",38,27,58,34],["Empoli",38,33,59,31],["Venezia",38,32,56,29],["Monza",38,28,69,18]]};
SRC.ITA_A_24 = { lg:"ITA_A", rows:[
  ["Inter",38,89,22,94],["Milan",38,76,49,75],["Juventus",38,54,31,71],["Atalanta",38,72,42,69],["Bologna",38,54,32,68],
  ["Roma",38,65,46,63],["Lazio",38,49,39,61],["Fiorentina",38,61,46,60],["Torino",38,36,36,53],["Napoli",38,55,48,53],
  ["Genoa",38,45,45,49],["Monza",38,39,51,45],["Hellas Verona",38,38,51,38],["Lecce",38,32,54,38],["Udinese",38,37,53,37],
  ["Cagliari",38,42,68,36],["Empoli",38,29,54,36],["Frosinone",38,44,69,35],["Sassuolo",38,43,75,30],["Salernitana",38,32,81,17]]};

// Stagioni più vecchie di Serie B (punti al netto delle penalizzazioni amministrative)
SRC.ITA_B_25 = { lg:"ITA_B", rows:[
  ["Sassuolo",38,78,38,82],["Pisa",38,64,35,76],["Spezia",38,59,33,66],["Cremonese",38,62,44,61],["Juve Stabia",38,42,41,55],
  ["Catanzaro",38,51,45,53],["Cesena",38,46,47,53],["Palermo",38,52,43,52],["Bari",38,41,40,48],["Südtirol",38,50,57,46],
  ["Modena",38,48,50,45],["Carrarese",38,39,49,45],["Mantova",38,49,58,44],["Reggiana",38,42,52,44],["Frosinone",38,37,50,43],
  ["Salernitana",38,37,47,42],["Sampdoria",38,38,49,41],["Brescia",38,41,48,43],["Cittadella",38,30,56,39],["Cosenza",38,32,56,34]]};
SRC.ITA_B_24 = { lg:"ITA_B", rows:[
  ["Parma",38,66,35,76],["Como",38,58,40,73],["Venezia",38,69,46,70],["Cremonese",38,50,32,67],["Catanzaro",38,59,50,60],
  ["Palermo",38,62,53,56],["Sampdoria",38,53,50,57],["Brescia",38,44,40,51],["Cosenza",38,47,42,47],["Modena",38,41,47,47],
  ["Reggiana",38,38,45,47],["Südtirol",38,46,48,47],["Pisa",38,51,54,46],["Cittadella",38,40,47,46],["Spezia",38,36,49,44],
  ["Ternana",38,43,50,43],["Bari",38,38,49,41],["Ascoli",38,38,42,41],["Feralpisalò",38,44,65,33],["Lecco",38,35,74,26]]};

SRC.SMR_26 = { lg: "SMR", rows: [
    ["Tre Fiori",30,63,13,73],["Virtus",30,76,20,72],["Tre Penne",30,71,18,70],["La Fiorita",30,64,25,62],
    ["Folgore",30,67,33,57],["Domagnano",30,59,36,49],["Fiorentino",30,37,42,46],["Cosmos",30,30,23,42],
    ["Juvenes/Dogana",30,36,38,37],["Libertas",30,32,63,35],["Pennarossa",30,29,53,32],["San Giovanni",30,24,43,31],
    ["Faetano",30,22,55,22],["San Marino Academy U22",30,23,60,16],["Cailungo",30,23,71,11],["Murata",30,20,83,7]]};

// Partite europee della campionessa sammarinese (Tre Fiori). Forza avversarie in scala interna (70 = media Brasileirão):
// stime mie, campioni di leghe medio-piccole ~ livello Serie C italiana. Peso 0.5 alle partite 2022.
const UEFA_SMR = { team:"Tre Fiori", matches:[
  // [avversaria, forza stimata, gol Tre Fiori, gol avversaria, casa(1)/trasferta(0), peso]
  ["Fola Esch (LUX) 2022",35,3,1,1,.5],["Fola Esch (LUX) 2022",35,1,0,0,.5],
  ["B36 Tórshavn (FAR) 2022",37,0,0,1,.5],["B36 Tórshavn (FAR) 2022",37,0,1,0,.5],
  ["Pyunik (ARM) 2025",40,1,0,1,1],["Pyunik (ARM) 2025",40,0,5,0,1],
  ["Larne (NIR) 2026",42,0,1,1,1],["Larne (NIR) 2026",42,1,2,0,1],
  ["Drita (KOS) 2026",44,1,4,1,1],["Drita (KOS) 2026",44,0,5,0,1]]};

Object.assign(SRC, require('./eng_data.js'), require('./eur_data.js'));

const LEAGUES = {
  BRA_A: { cur: "BRA_A_26", prev: ["BRA_A_25","BRA_B_25"] },
  BRA_B: { cur: "BRA_B_26", prev: ["BRA_B_25","BRA_A_25","BRA_C_25"] },
  BRA_C: { cur: "BRA_C_26", prev: ["BRA_C_25", "BRA_B_25"], older: [["BRA_C_24", 0.25], ["BRA_C_23", 0.125]] },
  BRA_D: { cur: "BRA_D_26", prev: ["BRA_C_25"], older: [["BRA_C_24", 0.125]] },
  ITA_A: { cur: "ITA_A_27", prev: ["ITA_A_26","ITA_B_26"], older: [["ITA_A_25",0.25],["ITA_A_24",0.125]] },
  ITA_B: { cur: "ITA_B_27", prev: ["ITA_B_26","ITA_A_26"], older: [["ITA_B_25",0.25],["ITA_B_24",0.125]] },
  SMR:   { cur: "SMR_26",   prev: [] },
  ENG_1: { cur: "ENG_1_27", prev: ["ENG_1_26","ENG_2_26"], older: [["ENG_1_25",0.25],["ENG_1_24",0.125]] },
  ENG_2: { cur: "ENG_2_27", prev: ["ENG_2_26","ENG_1_26","ENG_3_26"], older: [["ENG_2_25",0.25],["ENG_2_24",0.125]] },
  ENG_3: { cur: "ENG_3_27", prev: ["ENG_3_26","ENG_2_26","ENG_4_26"], older: [["ENG_3_25",0.25],["ENG_3_24",0.125]] },
  ENG_4: { cur: "ENG_4_27", prev: ["ENG_4_26","ENG_3_26"], older: [["ENG_4_25",0.25],["ENG_4_24",0.125]] },
  ESP_1: { cur: "ESP_1_27", prev: ["ESP_1_26", "ESP_2_26"], older: [["ESP_1_25",0.25],["ESP_1_24",0.125]] },
  ESP_2: { cur: "ESP_2_27", prev: ["ESP_2_26", "ESP_1_26"], older: [["ESP_2_25",0.25],["ESP_2_24",0.125]] },
  GER_1: { cur: "GER_1_27", prev: ["GER_1_26", "GER_2_26"], older: [["GER_1_25",0.25],["GER_1_24",0.125]] },
  GER_2: { cur: "GER_2_27", prev: ["GER_2_26", "GER_1_26", "GER_3_26"], older: [["GER_2_25",0.25],["GER_2_24",0.125]] },
  GER_3: { cur: "GER_3_27", prev: ["GER_3_26", "GER_2_26"], older: [["GER_3_25",0.25],["GER_3_24",0.125]] },
  FRA_1: { cur: "FRA_1_27", prev: ["FRA_1_26", "FRA_2_26"], older: [["FRA_1_25",0.25],["FRA_1_24",0.125]] },
  FRA_2: { cur: "FRA_2_27", prev: ["FRA_2_26", "FRA_1_26"], older: [["FRA_2_25",0.25],["FRA_2_24",0.125]] },
  POR_1: { cur: "POR_1_27", prev: ["POR_1_26", "POR_2_26"], older: [["POR_1_25",0.25],["POR_1_24",0.125]] },
  POR_2: { cur: "POR_2_27", prev: ["POR_2_26", "POR_1_26"], older: [["POR_2_25",0.25],["POR_2_24",0.125]] },
  NED_1: { cur: "NED_1_27", prev: ["NED_1_26", "NED_2_26"], older: [["NED_1_25",0.25],["NED_1_24",0.125]] },
  NED_2: { cur: "NED_2_27", prev: ["NED_2_26", "NED_1_26"], older: [["NED_2_25",0.25],["NED_2_24",0.125]] },
  TUR_1: { cur: "TUR_1_27", prev: ["TUR_1_26"], older: [["TUR_1_25",0.25],["TUR_1_24",0.125]] },
  BEL_1: { cur: "BEL_1_27", prev: ["BEL_1_26"], older: [["BEL_1_25",0.25],["BEL_1_24",0.125]] },
  POL_1: { cur: "POL_1_27", prev: ["POL_1_26"], older: [["POL_1_25",0.25],["POL_1_24",0.125]] },
  NOR_1: { cur: "NOR_1_27", prev: ["NOR_1_26", "NOR_2_26"], older: [["NOR_1_25",0.25],["NOR_1_24",0.125]] },
  NOR_2: { cur: "NOR_2_27", prev: ["NOR_2_26", "NOR_1_26", "NOR_3_26", "NOR_4_26"], older: [["NOR_2_25", 0.25], ["NOR_2_24", 0.125]] },
  NOR_3: { cur: "NOR_3_27", prev: ["NOR_3_26", "NOR_2_26"], older: [["NOR_3_25", 0.25]] },
  NOR_4: { cur: "NOR_4_27", prev: ["NOR_4_26", "NOR_2_26"], older: [["NOR_4_25", 0.25]] },
  KSA_1: { cur: "KSA_1_27", prev: ["KSA_1_26"], older: [["KSA_1_25",0.25],["KSA_1_24",0.125]] },
  ARG_1: { cur: "ARG_1_27", prev: ["ARG_1_26"], older: [["ARG_1_25",0.25],["ARG_1_24",0.125]] },
  USA_1: { cur: "USA_1_27", prev: ["USA_1_26"], older: [["USA_1_25",0.25],["USA_1_24",0.125]] },
  SUI_1: { cur: "SUI_1_27", prev: ["SUI_1_26"], older: [["SUI_1_25",0.25],["SUI_1_24",0.125]] },
  SWE_1: { cur: "SWE_1_27", prev: ["SWE_1_26"], older: [["SWE_1_25",0.25],["SWE_1_24",0.125]] },
  EST_1: { cur: "EST_1_27", prev: ["EST_1_26"], older: [["EST_1_25",0.25],["EST_1_24",0.125]] },
  BOL_1: { cur: "BOL_1_27", prev: ["BOL_1_26"], older: [["BOL_1_25",0.25],["BOL_1_24",0.125]] },
  CHI_1: { cur: "CHI_1_27", prev: ["CHI_1_26"], older: [["CHI_1_25",0.25],["CHI_1_24",0.125]] },
  URU_1: { cur: "URU_1_27", prev: ["URU_1_26"], older: [["URU_1_25",0.25],["URU_1_24",0.125]] },
  PAR_1: { cur: "PAR_1_27", prev: ["PAR_1_26"], older: [["PAR_1_25",0.25],["PAR_1_24",0.125]] },
  SGP_1: { cur: "SGP_1_27", prev: ["SGP_1_26"], older: [["SGP_1_25",0.25],["SGP_1_24",0.125]] },
  JPN_1: { cur: "JPN_1_27", prev: ["JPN_1_26", "JPN_2_26"], older: [["JPN_1_25",0.25],["JPN_1_24",0.125]] },
  JPN_2: { cur: "JPN_2_27", prev: ["JPN_2_26", "JPN_1_26"], older: [["JPN_2_25",0.25],["JPN_2_24",0.125]] },
  AUS_1: { cur: "AUS_1_27", prev: ["AUS_1_26"], older: [["AUS_1_25",0.25],["AUS_1_24",0.125]] },
  AUS_2: { cur: "AUS_2_27", prev: ["AUS_2_26"], older: [["AUS_2_25",0.25],["AUS_2_24",0.125]] },
  AUS_3: { cur: "AUS_3_27", prev: ["AUS_3_26"], older: [["AUS_3_25",0.25]] },
  CYP_1: { cur: "CYP_1_27", prev: ["CYP_1_26"], older: [["CYP_1_25",0.25],["CYP_1_24",0.125]] },
  UKR_1: { cur: "UKR_1_27", prev: ["UKR_1_26"], older: [["UKR_1_25",0.25],["UKR_1_24",0.125]] },
  SVK_1: { cur: "SVK_1_27", prev: ["SVK_1_26"], older: [["SVK_1_25",0.25],["SVK_1_24",0.125]] },
  BUL_1: { cur: "BUL_1_27", prev: ["BUL_1_26"], older: [["BUL_1_25",0.25],["BUL_1_24",0.125]] },
  ROU_1: { cur: "ROU_1_27", prev: ["ROU_1_26"], older: [["ROU_1_25",0.25],["ROU_1_24",0.125]] },
  HUN_1: { cur: "HUN_1_27", prev: ["HUN_1_26"], older: [["HUN_1_25",0.25],["HUN_1_24",0.125]] },
  BIH_1: { cur: "BIH_1_27", prev: ["BIH_1_26"], older: [["BIH_1_25",0.25],["BIH_1_24",0.125]] },
  ISL_1: { cur: "ISL_1_27", prev: ["ISL_1_26"], older: [["ISL_1_25",0.25],["ISL_1_24",0.125]] },
  FIN_1: { cur: "FIN_1_27", prev: ["FIN_1_26"], older: [["FIN_1_25",0.25],["FIN_1_24",0.125]] },
  SVN_1: { cur: "SVN_1_27", prev: ["SVN_1_26"], older: [["SVN_1_25",0.25],["SVN_1_24",0.125]] },
  KOS_1: { cur: "KOS_1_27", prev: ["KOS_1_26"], older: [["KOS_1_25",0.25],["KOS_1_24",0.125]] },
  MKD_1: { cur: "MKD_1_27", prev: ["MKD_1_26"], older: [["MKD_1_25",0.25],["MKD_1_24",0.125]] },
  IRL_1: { cur: "IRL_1_27", prev: ["IRL_1_26"], older: [["IRL_1_25",0.25],["IRL_1_24",0.125]] },
  ALB_1: { cur: "ALB_1_27", prev: ["ALB_1_26"], older: [["ALB_1_25",0.25],["ALB_1_24",0.125]] },
  MNE_1: { cur: "MNE_1_27", prev: ["MNE_1_26"], older: [["MNE_1_25",0.25],["MNE_1_24",0.125]] },
  LUX_1: { cur: "LUX_1_27", prev: ["LUX_1_26"], older: [["LUX_1_25",0.25],["LUX_1_24",0.125]] },
  MDA_1: { cur: "MDA_1_27", prev: ["MDA_1_26"], older: [["MDA_1_25",0.25],["MDA_1_24",0.125]] },
  WAL_1: { cur: "WAL_1_27", prev: ["WAL_1_26", "WAL_2_26", "WAL_3_26"], older: [["WAL_1_25",0.25],["WAL_1_24",0.125]] },
  WAL_2: { cur: "WAL_2_27", prev: ["WAL_1_26"], older: [["WAL_2_25", 0.25]] },
  WAL_3: { cur: "WAL_3_27", prev: ["WAL_1_26"], older: [["WAL_3_25", 0.25]] },
  MLT_1: { cur: "MLT_1_27", prev: ["MLT_1_26"], older: [["MLT_1_25",0.25],["MLT_1_24",0.125]] },
  NIR_1: { cur: "NIR_1_27", prev: ["NIR_1_26", "NIR_2_26"], older: [["NIR_1_25",0.25],["NIR_1_24",0.125]] },
  NIR_2: { cur: "NIR_2_27", prev: ["NIR_2_26", "NIR_1_26"], older: [["NIR_2_25", 0.25]] },
  FRO_1: { cur: "FRO_1_27", prev: ["FRO_1_26"], older: [["FRO_1_25",0.25],["FRO_1_24",0.125]] },
  LTU_1: { cur: "LTU_1_27", prev: ["LTU_1_26"], older: [["LTU_1_25",0.25],["LTU_1_24",0.125]] },
  LVA_1: { cur: "LVA_1_27", prev: ["LVA_1_26"], older: [["LVA_1_25",0.25],["LVA_1_24",0.125]] },
  GIB_1: { cur: "GIB_1_27", prev: ["GIB_1_26"], older: [["GIB_1_25",0.25],["GIB_1_24",0.125]] },
  AND_1: { cur: "AND_1_26", prev: ["AND_1_25"], older: [["AND_1_24",0.25]] }, // 2026-27 non ancora pubblicato
  DEN_1: { cur: "DEN_1_27", prev: ["DEN_1_26"], older: [["DEN_1_25",0.25],["DEN_1_24",0.125]] },
  GRE_1: { cur: "GRE_1_27", prev: ["GRE_1_26"], older: [["GRE_1_25",0.25],["GRE_1_24",0.125]] },
  CZE_1: { cur: "CZE_1_27", prev: ["CZE_1_26"], older: [["CZE_1_25",0.25],["CZE_1_24",0.125]] },
  SCO_1: { cur: "SCO_1_27", prev: ["SCO_1_26"], older: [["SCO_1_25",0.25],["SCO_1_24",0.125]] },
  AUT_1: { cur: "AUT_1_27", prev: ["AUT_1_26"], older: [["AUT_1_25",0.25],["AUT_1_24",0.125]] },
  CRO_1: { cur: "CRO_1_27", prev: ["CRO_1_26"], older: [["CRO_1_25",0.25],["CRO_1_24",0.125]] },
  SRB_1: { cur: "SRB_1_27", prev: ["SRB_1_26"], older: [["SRB_1_25",0.25],["SRB_1_24",0.125]] },
};
// passaggi di stagione usati per misurare i divari tra serie adiacenti: [serie superiore, inferiore, stagione nuova, stagione vecchia]
const TRANSITIONS = {
  "BRA_A|BRA_B": [["26","25"]],
  "BRA_B|BRA_C": [["26","25"]],
  "ITA_A|ITA_B": [["27","26"],["26","25"],["25","24"]],
  "ENG_1|ENG_2": [["27","26"],["26","25"],["25","24"]],
  "ENG_2|ENG_3": [["27","26"],["26","25"],["25","24"]],
  "ENG_3|ENG_4": [["27","26"],["26","25"],["25","24"]],
  "ESP_1|ESP_2": [["27","26"],["26","25"],["25","24"]],
  "GER_1|GER_2": [["27","26"],["26","25"],["25","24"]],
  "GER_2|GER_3": [["27","26"],["26","25"],["25","24"]],
  "FRA_1|FRA_2": [["27","26"],["26","25"],["25","24"]],
  "POR_1|POR_2": [["27","26"],["26","25"],["25","24"]],
  "NED_1|NED_2": [["27","26"],["26","25"],["25","24"]],
  "JPN_1|JPN_2": [["27","26"],["26","25"],["25","24"]],
  "NOR_1|NOR_2": [["27","26"],["26","25"],["25","24"]],
  "NOR_2|NOR_3": [["27","26"],["26","25"]],
  "NOR_2|NOR_4": [["27","26"],["26","25"]],
  "NIR_1|NIR_2": [["27","26"],["26","25"]],
  "WAL_1|WAL_2": [["27","26"],["26","25"]],
  "WAL_1|WAL_3": [["27","26"],["26","25"]],
};

let CAL={}; try{CAL=JSON.parse(fs.readFileSync(__dirname+"/calib.json"))}catch(e){}
const K=id=>(CAL[id]&&CAL[id].k)||1;
const W_PREV = 0.5;   // la stagione scorsa pesa metà per partita
const N0 = 10;        // partite fittizie "nella media" che smorzano campioni piccoli
const W_PTS = 0.60;   // peso dei punti nella forza netta (gol 0.40): vedi predict.js
const W_PREV_MOVED = 0.15; // stagione scorsa giocata in un'altra serie: pesa molto meno (vedi persist.js)
const N0_MOVED = 10;        // punto di partenza "neopromossa/retrocessa tipica", stesso peso delle altre squadre
const PRIOR_PROMOTED = -0.10;  // neopromossa tipica: un po' sotto la media della nuova serie (per lato)
const PRIOR_RELEGATED = 0.10;  // retrocessa tipica: un po' sopra la media della nuova serie
const PRIOR_FROM_C = -0.15; // neopromosse dalla C senza dati: un po' sotto la media
const PRIOR_GAP = 0.35;     // divario A-B per lato (log) prima di vedere i dati
const PRIOR_GAP_N = 60;
// le squadre che cambiano serie sono selezionate sugli estremi (fortuna inclusa): la loro stagione vecchia
// si ridimensiona con la persistenza misurata tra stagioni (vedi persist.js), non con lo smorzamento generico
const PERSIST = 0.6;     // forza del prior sul divario, in partite equivalenti

// statistiche di una tabella: media gol per squadra-partita, deviazioni log, regressione forza~ppg
function tableStats(key){
  const s = SRC[key]; let gf=0,n=0;
  s.rows.forEach(r=>{gf+=r[2];n+=r[1];});
  const mu = gf/n;
  const teams = {};
  s.rows.forEach(r=>{
    const [name,p,GF,GA,pts]=r;
    // smussamento leggero: una partita fittizia nella media
    const a = Math.log(((GF+mu)/(p+1))/mu);
    const d = -Math.log(((GA+mu)/(p+1))/mu);
    teams[name] = {p,a,d,ppg:pts/p};
  });
  // OLS forza netta (a+d) ~ ppg, pesata per partite
  let sw=0,sx=0,sy=0,sxx=0,sxy=0;
  Object.values(teams).forEach(t=>{const w=t.p,x=t.ppg,y=t.a+t.d;sw+=w;sx+=w*x;sy+=w*y;sxx+=w*x*x;sxy+=w*x*y;});
  const b=(sw*sxy-sx*sy)/(sw*sxx-sx*sx), c=(sy-b*sx)/sw;
  Object.values(teams).forEach(t=>{t.sp=c+b*t.ppg;});
  return {mu,teams,b,c,lg:s.lg};
}
const TS = {}; Object.keys(SRC).forEach(k=>TS[k]=tableStats(k));

// --- Taratura del divario tra serie adiacenti dalle squadre che hanno cambiato serie ---
// stima per lato: differenza tra forza nella serie nuova e nella vecchia, entrambe smorzate come le forze delle squadre
function gapPair(A,B){
  let num=0,den=0; const detail=[];
  let uS=0,uW=0,dS=0,dW=0; // posizione tipica (per lato, scala assoluta relativa alla nuova serie) di promosse e retrocesse
  for(const [sn,so] of TRANSITIONS[A+"|"+B]){
    const curA=TS[A+"_"+sn], curB=TS[B+"_"+sn], prevA=TS[A+"_"+so], prevB=TS[B+"_"+so];
    if(!curA||!curB||!prevA||!prevB) continue;
    Object.keys(curA.teams).forEach(n=>{ if(prevB.teams[n]){ // promosse
      const o=prevB.teams[n], c=curA.teams[n], shrink=PERSIST, sc=c.p/(c.p+N0);
      const est=(K(B)*(o.a+o.d)*shrink-K(A)*(c.a+c.d)*sc)/2; num+=c.p*est; den+=c.p; detail.push([n,"su "+sn,+est.toFixed(2),c.p]);
      uS+=c.p*(c.a+c.d)*sc/2; uW+=c.p; }});
    Object.keys(curB.teams).forEach(n=>{ if(prevA.teams[n]){ // retrocesse
      const o=prevA.teams[n], c=curB.teams[n], shrink=PERSIST, sc=c.p/(c.p+N0);
      const est=(K(B)*(c.a+c.d)*sc-K(A)*(o.a+o.d)*shrink)/2; num+=c.p*est; den+=c.p; detail.push([n,"giù "+sn,+est.toFixed(2),c.p]);
      dS+=c.p*(c.a+c.d)*sc/2; dW+=c.p; }});
  }
  const gap=(num+PRIOR_GAP*PRIOR_GAP_N)/(den+PRIOR_GAP_N);
  // punto di partenza tipico, in unità di scarto della nuova serie, smorzato verso i valori generici
  const up=(uS+PRIOR_PROMOTED*PRIOR_GAP_N)/(uW+PRIOR_GAP_N), down=(dS+PRIOR_RELEGATED*PRIOR_GAP_N)/(dW+PRIOR_GAP_N);
  return {gap,raw:den?num/den:null,games:den,detail,up,down};
}
const GAP_BRA=gapPair("BRA_A","BRA_B"), GAP_ITA=gapPair("ITA_A","ITA_B");
const BOUND={}, GAP_DI={}; // GAP_DI: divario con la serie superiore, per serie inferiore
for(const c of Object.keys(TRANSITIONS)){const [a,b]=c.split("|");GAP_DI[b]=BOUND[c]=gapPair(a,b);}
function moverPrior(from,to,up){const b=up?BOUND[to+"|"+from]:BOUND[from+"|"+to];if(!b)return up?PRIOR_PROMOTED:PRIOR_RELEGATED;return up?b.up:b.down;}

// livelli assoluti (log). Il divario tra paesi non ha dati diretti qui: stima, da tarare.
const ITA_OVER_BRA = 0.12;
const LEVEL = {
  BRA_A: 0, BRA_B: -GAP_BRA.gap,
  ITA_A: ITA_OVER_BRA, ITA_B: ITA_OVER_BRA - GAP_ITA.gap,
  SMR: 0, // sostituito dal valore elofootball
};
// Inghilterra: la Premier sopra la Serie A di una mia stima (nessuna partita diretta in questi dati)
// Ancoraggio dei livelli alle medie ClubElo (clubelo.com, 13 ottobre 2026), calcolate dal sito per ogni serie.
// ClubElo usa la scala Elo classica: 100 punti = circa 10 punti interni (stesso punteggio atteso in campo neutro),
// cioè 0,25 in scala log per lato. (elofootball.com usa una scala circa 1,6 volte più larga: non è confrontabile.)
// Championship e Serie B: medie ricalcolate includendo Bolton e le quattro neopromosse in B che il sito elencava in C.
const ELO = { ITA_A:1739, ITA_B:1542, ENG_1:1838, ENG_2:1606, ENG_3:1493, ENG_4:1388, BRA_A:1718, BRA_B:1611,
  // Brasile, terza e quarta serie: STIME. Della C ClubElo segue due club (Ferroviária 1560 e Maringá 1548, tra le prime), della D nessuno.
  // Valori abbassati dall'utente il 31 dicembre 2026 perché la quarta serie sia una gavetta come le nazioni piccolissime europee e i regionali australiani: la Copa do Brasil 2023-2026 (360 gare) direbbe C 14 e D 32 punti interni sotto la A, qui sono circa 35 e 67
  BRA_C:1370, BRA_D:1050,
  // Spagna, Germania e Francia: clubelo.com/Ranking del 21 dicembre 2026 (studi/europa). GER_3: 1478 su 17 squadre, corretto per le tre neopromosse assenti (stimate 1430)
  ESP_1:1766, ESP_2:1618, GER_1:1751, GER_2:1594, GER_3:1471, FRA_1:1715, FRA_2:1541,
  // Portogallo e Olanda: stessa pagina e stessa data, medie su tutte le squadre della serie
  POR_1:1597, POR_2:1423, NED_1:1562, NED_2:1318,
  // stessa pagina e stessa data. Turchia: media rifatta con il Çorum, che il sito elencava ancora nella serie sotto
  TUR_1:1616, BEL_1:1606, POL_1:1540, NOR_1:1521, KSA_1:1474,
  // stessa pagina e stessa data. Mancavano sul sito, stimate: Artis Brno (1357, trovato nella serie sotto), Austria Lustenau (1400), Rudeš (1350)
  CZE_1:1525, GRE_1:1511, AUT_1:1521, SCO_1:1462, DEN_1:1564, CRO_1:1473, SRB_1:1353, ARG_1:1666, USA_1:1579,
  // Svizzera: media delle dodici della prima serie (il sito dà 1532 contandone 14)
  SUI_1:1536, SWE_1:1504,
  // Giappone e Australia: clubelo.com/JPN e /AUS, medie di tutta la prima serie
  JPN_1:1589, AUS_1:1426,
  // Bolivia e Uruguay: clubelo.com/BRA del 30 dicembre 2026, tutte e sedici. Cile e Paraguay: solo le squadre presenti (ELO_CIMA)
  BOL_1:1465, URU_1:1547 };
const ELO_SMR_TOP3 = { names:["Virtus","La Fiorita","Tre Fiori"], mean:(1136+1102+966)/3 }; // solo 3 club coperti, dati 2025
// campionati di cui ClubElo copre solo le prime: il livello è quello che dà alle squadre elencate la loro media. Gibilterra: media stimata (ClubElo non la copre; coefficiente UEFA poco sopra Andorra ed Estonia); in Andorra il sito scrive solo "Santa Coloma", intesa come FC
// Giappone, seconda serie: ClubElo segue solo le tre retrocesse. Campionati regionali australiani: STIMATI (nessuna fonte), circa 200 Elo sotto la media della A-League per le migliori: nella Australia Cup 2026 hanno eliminato alcune squadre di A-League, ma di solito perdono
const ELO_CIMA = { JPN_2:{names:["Yokohama FC","Shonan Bellmare","Albirex Niigata"],mean:1484}, AUS_2:{names:["APIA Leichhardt","Marconi Stallions","Sydney United 58"],mean:1230}, AUS_3:{names:["Oakleigh Cannons","Avondale","Heidelberg United","Preston Lions","South Melbourne"],mean:1230}, EST_1:{names:["Levadia Tallinn","Nõmme Kalju","Paide Linnameeskond","Flora Tallinn"],mean:1290}, LTU_1:{names:["Kauno Žalgiris","Žalgiris Vilnius","Panevėžys","Hegelmann","Banga Gargždai"],mean:1303}, LVA_1:{names:["Riga","RFS","Auda","Liepāja","Daugavpils"],mean:1359}, WAL_1:{names:["The New Saints","Connah's Quay Nomads","Penybont","Caernarfon Town","Haverfordwest County"],mean:1151}, MLT_1:{names:["Ħamrun Spartans","Floriana","Marsaxlokk","Birkirkara","Valletta","Hibernians"],mean:1256}, NIR_1:{names:["Linfield","Coleraine","Larne","Glentoran","Cliftonville","Dungannon Swifts"],mean:1248}, FRO_1:{names:["KÍ Klaksvík","NSÍ Runavík","HB Tórshavn","Víkingur"],mean:1334}, MNE_1:{names:["Budućnost","Sutjeska","Mornar","Dečić","Petrovac"],mean:1243}, LUX_1:{names:["Atert Bissen","Differdange 03","UNA Strassen","Mondorf-les-Bains","F91 Dudelange","Racing Union"],mean:1273}, MDA_1:{names:["Sheriff Tiraspol","Petrocub Hîncești","Zimbru Chișinău","Milsami Orhei"],mean:1327}, KOS_1:{names:["Drita","Ballkani","Prishtina","Malisheva","Dukagjini"],mean:1344}, MKD_1:{names:["Shkëndija","Vardar","Sileks"],mean:1379}, IRL_1:{names:["Shamrock Rovers","Derry City","Shelbourne","Bohemians","St Patrick's Athletic"],mean:1377}, ALB_1:{names:["Egnatia","Dinamo City","Elbasani","Vllaznia","Partizani"],mean:1388}, BIH_1:{names:["Zrinjski Mostar","Borac Banja Luka","Sarajevo","Velež Mostar","Željezničar"],mean:1371}, ISL_1:{names:["Víkingur Reykjavík","Valur","Stjarnan","Breiðablik"],mean:1415}, FIN_1:{names:["Inter Turku","KuPS","HJK","Ilves","SJK"],mean:1423}, SVN_1:{names:["Celje","Koper","Olimpija Ljubljana","Maribor","Bravo","Nafta 1903","Aluminij","Mura"],mean:1415}, SVK_1:{names:["Slovan Bratislava","DAC Dunajská Streda","Žilina","Spartak Trnava","Košice","Podbrezová","Zemplín Michalovce","Ružomberok"],mean:1415}, BUL_1:{names:["Levski Sofia","Ludogorets","CSKA Sofia","CSKA 1948","Arda","Cherno More","Botev Plovdiv","Lokomotiv Plovdiv"],mean:1449}, ROU_1:{names:["Universitatea Craiova","Universitatea Cluj","Rapid București","CFR Cluj","Dinamo București","FCSB","Corvinul Hunedoara","Argeș Pitești"],mean:1510}, HUN_1:{names:["Ferencváros","Győr","Vasas","Paks","Debrecen","Puskás Akadémia","Újpest","Zalaegerszeg"],mean:1513}, CYP_1:{names:["Omonia","AEK Larnaca","Pafos","Aris Limassol","APOEL","Apollon Limassol","AEL Limassol","Anorthosis Famagusta"],mean:1518}, UKR_1:{names:["Shakhtar Donetsk","Dynamo Kyiv","Polissya Zhytomyr","LNZ Cherkasy","Karpaty Lviv","Zorya Luhansk","Kharkiv","Bukovyna Chernivtsi"],mean:1530}, SGP_1:{names:["Balestier Khalsa","Geylang International","Hougang United","Young Lions","Tanjong Pagar United"],mean:1040}, CHI_1:{names:["Colo-Colo","Universidad de Chile","Universidad Católica","Coquimbo Unido","Audax Italiano","O'Higgins","Ñublense"],mean:1650}, PAR_1:{names:["Olimpia","Cerro Porteño","Nacional Asunción","Club Guaraní","Club Libertad","Sportivo Trinidense","Recoleta","2 de Mayo"],mean:1608}, AND_1:{names:["Inter Club d'Escaldes","FC Santa Coloma"],mean:1325}, GIB_1:{names:["Lincoln Red Imps","St Joseph's","Europa FC"],mean:1180} };
const ELO_TO_LOG = 0.25/100;
for (const lg in ELO_CIMA) LEVEL[lg]=LEVEL.ITA_A-1; // provvisorio, sostituito sotto
for (const lg of Object.keys(ELO)) if (lg!=="ITA_A") LEVEL[lg] = LEVEL.ITA_A + (ELO[lg]-ELO.ITA_A)*ELO_TO_LOG;
// serie senza dati ClubElo: livello della serie sopra meno il divario per lato, misurato con gapPair sulle squadre salite e scese (2023-2026) prima della tara e poi fissato: ricalcolarlo a ogni giro lo farebbe crescere insieme alle ampiezze
const DIVARI=[["NOR_1","NOR_2",16],["NOR_2","NOR_3",13.5],["NOR_2","NOR_4",13.5],["NIR_1","NIR_2",18],["WAL_1","WAL_2",18.5],["WAL_1","WAL_3",18.5]];
const divari=()=>DIVARI.forEach(([a,b,d])=>{LEVEL[b]=LEVEL[a]-d/40;if(out[b])out[b].level=LEVEL[b]});


// --- forze squadra ---
const out = {};divari();
for (const lg of Object.keys(LEAGUES)) {
  const L = LEAGUES[lg], cur = TS[L.cur];
  const teams = [];
  for (const name of Object.keys(cur.teams)) {
    const parts = []; // {w,a,d,sp,src}
    const c = cur.teams[name];
    parts.push({w:c.p, a:c.a, d:c.d, sp:c.sp, src:L.cur});
    let prevSrc=null;
    for (const pk of L.prev){ const t=TS[pk].teams[name]; if(t){
      const sl=TS[pk].lg, ks=K(sl), kt=K(lg), dl=LEVEL[sl]-LEVEL[lg];
      // forza assoluta nella lega di provenienza, riportata a scarto nella lega attuale
      const moved = sl!==lg;
      parts.push({w:t.p*(moved?W_PREV_MOVED:W_PREV), a:(dl+ks*t.a)/kt, d:(dl+ks*t.d)/kt, sp:(2*dl+ks*t.sp)/kt, src:pk}); prevSrc=pk; break; } }
    // stagioni più vecchie nella stessa serie: "forza storica", peso per partita 0,25 e 0,125
    for (const [ok,wo] of (L.older||[])) { const t=TS[ok].teams[name]; if(t) parts.push({w:t.p*wo, a:t.a, d:t.d, sp:t.sp, src:ok}); }
    const moved = prevSrc && TS[prevSrc].lg!==lg, up = moved && LEVEL[TS[prevSrc].lg]<LEVEL[lg];
    const prior = lg==="SMR" ? 0 : !prevSrc ? PRIOR_FROM_C/K(lg) : !moved ? 0 : moverPrior(TS[prevSrc].lg,lg,up);
    const n0 = moved ? N0_MOVED : N0;
    let W=n0, A=n0*prior, D=n0*prior, SP=n0*2*prior;
    parts.forEach(p=>{W+=p.w;A+=p.w*p.a;D+=p.w*p.d;SP+=p.w*p.sp;});
    let a=A/W, d=D/W; const sp=SP/W;
    const sg=a+d, s=(1-W_PTS)*sg+W_PTS*sp;
    // attacco e difesa restano solo gol: la forza dai punti diventa la "qualità"
    teams.push({n:name,a,d,sg,sp,prev:prevSrc,older:parts.filter(p=>p.src!==L.cur&&p.src!==prevSrc).length,gcur:c.p,gprev:prevSrc?TS[prevSrc].teams[name].p:0});
  }
  // ricentra: la squadra media della lega vale esattamente il livello
  const ma=teams.reduce((x,t)=>x+t.a,0)/teams.length, md=teams.reduce((x,t)=>x+t.d,0)/teams.length;
  const msp=teams.reduce((x,t)=>x+t.sp,0)/teams.length;
  teams.forEach(t=>{t.a-=ma;t.d-=md;t.sp-=msp;t.sg=t.a+t.d;});
  out[lg]={level:LEVEL[lg],teams};
}

{ // San Marino: livello tale che la media delle tre squadre coperte da ClubElo coincida con il loro Elo medio
  const top=out.SMR.teams.filter(t=>ELO_SMR_TOP3.names.includes(t.n));
  const dev=top.reduce((x,t)=>x+K("SMR")*(t.a+t.d)/2,0)/top.length;
  LEVEL.SMR = LEVEL.ITA_A + (ELO_SMR_TOP3.mean-ELO.ITA_A)*ELO_TO_LOG - dev;
}
out.SMR.level=LEVEL.SMR;
for(const lg in ELO_CIMA){const c=ELO_CIMA[lg],top=out[lg].teams.filter(t=>c.names.includes(t.n));if(top.length!==c.names.length)throw lg+": nomi non trovati";
  out[lg].level=LEVEL[lg]=LEVEL.ITA_A+(c.mean-ELO.ITA_A)*ELO_TO_LOG-top.reduce((x,t)=>x+K(lg)*(t.a+t.d)/2,0)/top.length;console.log("Livello",lg,(70+40*LEVEL[lg]).toFixed(1));}
divari();
console.log("Livello San Marino (scala interna):",(70+40*LEVEL.SMR).toFixed(1));

// scala visibile: 70 = squadra media del Brasileirão, 10 punti = gol attesi x1.28
const SC=40, BASE=70;
// compressione morbida degli scarti estremi: sotto i 10 punti quasi nulla, un outlier da 31 diventa circa 24
// la soglia è relativa alla lega: 1,7 volte la dispersione dei suoi scarti (comprime solo i veri outlier del campionato)
const SOFTF=+(process.env.SOFTF||1.7);
let SOFTC=22; const soft=x=>SOFTC>0?SOFTC*Math.tanh(x/SOFTC):x;
function setSoft(lg){const v=[];out[lg].teams.forEach(t=>{v.push(SC*K(lg)*t.a,SC*K(lg)*t.d)});const m=v.reduce((x,y)=>x+y,0)/v.length;
  SOFTC=SOFTF*Math.sqrt(v.reduce((x,y)=>x+(y-m)**2,0)/v.length);}
const R = {};
for (const lg of Object.keys(out)){
  setSoft(lg);
  const lvl=+(BASE+SC*out[lg].level).toFixed(2);
  R[lg]={level:lvl,k:K(lg),gap:(GAP_DI[lg]||{}).gap||null,teams:out[lg].teams.map(t=>({
    n:t.n,
    att:+soft(SC*K(lg)*t.a).toFixed(1), dif:+soft(SC*K(lg)*t.d).toFixed(1),
    qual:+soft(SC*K(lg)*t.sp/2).toFixed(1),   // qualità: forza dai punti, stessa scala per lato di attacco e difesa
    qr:+(soft(SC*K(lg)*t.sp/2)-(soft(SC*K(lg)*t.a)+soft(SC*K(lg)*t.d))/2).toFixed(1), // qualità meno forza dai gol: è ciò che il motore usa
    gcur:t.gcur,gprev:t.gprev,older:t.older,prev:t.prev
  }))};
}
{ // Serie C a girone unico: scarto = ClubElo rispetto alla media delle venti; i gol fatti e subiti decidono solo lo stile (attacco contro difesa)
  const X=require("./ita_c.js"),el=X.SQUADRE.map(t=>t[1]),m=el.reduce((a,b)=>a+b,0)/el.length,k=K("ITA_C"),mu=X.GOL/2;
  const st=X.SQUADRE.map(([,,a,b])=>{const r=[[a,1],[b,.5]].filter(x=>x[0]),g=i=>r.reduce((s,[x,w])=>s+w*x[i],mu*N0)/r.reduce((s,[x,w])=>s+w*x[0],N0);return SC*Math.log(g(1)*g(2)/mu/mu)/2}),ms=st.reduce((a,b)=>a+b,0)/st.length;
  R.ITA_C={level:+(BASE+SC*(LEVEL.ITA_A+(m-ELO.ITA_A)*ELO_TO_LOG)).toFixed(2),k,gap:null,teams:X.SQUADRE.map(([n,e,a,b],i)=>{const q=k*SC*(e-m)*ELO_TO_LOG,s=k*(st[i]-ms);
    return {n,att:+(q+s).toFixed(1),dif:+(q-s).toFixed(1),qual:+q.toFixed(1),qr:0,gcur:a[0],gprev:b?b[0]:0,older:0,prev:null}})};
}
fs.writeFileSync(__dirname+"/ratings.json",JSON.stringify(R));

for(const [n,g] of Object.entries(BOUND))console.log("Divario",n,"per lato:",g.gap.toFixed(3),"| promossa tipica",g.up.toFixed(2),"retrocessa tipica",g.down.toFixed(2),"(dati grezzi",g.raw&&g.raw.toFixed(3),"su",g.games,"partite,",g.detail.length,"squadre)");
console.log("Divario A-B Brasile per lato:",GAP_BRA.gap.toFixed(3),"(dati grezzi",GAP_BRA.raw&&GAP_BRA.raw.toFixed(3),"su",GAP_BRA.games,"partite)");
console.log(GAP_BRA.detail);
console.log("Divario A-B Italia per lato:",GAP_ITA.gap.toFixed(3),"(dati grezzi",GAP_ITA.raw&&GAP_ITA.raw.toFixed(3),"su",GAP_ITA.games,"partite)");
console.log(GAP_ITA.detail);
Object.keys(SRC).forEach(k=>console.log(k,"mu",TS[k].mu.toFixed(3),"pendenza ppg",TS[k].b.toFixed(3)));
for(const lg of Object.keys(R)){
  console.log("\n"+lg,"livello",R[lg].level);
  R[lg].teams.slice().sort((x,y)=>(y.att+y.dif)-(x.att+x.dif)).forEach(t=>
    console.log(t.n.padEnd(22),"att",String(Math.round(R[lg].level+t.att)).padStart(3),"dif",String(Math.round(R[lg].level+t.dif)).padStart(3),
      "scarto",String(t.att).padStart(4),String(t.dif).padStart(4),"qual",String(Math.round(R[lg].level+t.qual)).padStart(4),t.prev||"(prior C)"));
}
