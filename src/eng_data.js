// Classifiche inglesi: Team,P,W,D,L,GF,GA,Pts (punti al netto di penalizzazioni amministrative)
const T={
ENG_1_27:`Arsenal,16,11,4,1,28,14,37
Manchester City,16,9,4,3,32,21,31
Brighton & Hove Albion,16,9,3,4,32,11,30
Liverpool,16,8,5,3,23,16,29
Leeds United,16,7,6,3,22,12,27
Brentford,16,6,7,3,29,17,25
Aston Villa,16,6,7,3,29,23,25
Newcastle United,16,7,4,5,25,21,25
Hull City,16,6,6,4,22,16,24
Chelsea,16,7,2,7,30,29,23
Bournemouth,16,6,5,5,22,22,23
Tottenham Hotspur,16,5,5,6,17,17,20
Nottingham Forest,16,4,6,6,17,21,18
Everton,16,4,6,6,18,23,18
Coventry City,16,5,1,10,17,34,16
Sunderland,16,3,5,8,14,25,14
Fulham,16,2,7,7,15,23,13
Crystal Palace,16,3,3,10,22,38,12
Ipswich Town,16,3,3,10,18,35,12
Manchester United,16,2,5,9,21,35,11`,
ENG_2_27:`Middlesbrough,22,13,6,3,41,24,45
Wolverhampton Wanderers,22,12,6,4,38,24,42
West Bromwich Albion,22,12,6,4,34,20,42
Stoke City,22,13,3,6,32,25,42
Birmingham City,22,10,6,6,37,26,36
Southampton,22,11,6,5,40,27,39
Swansea City,22,10,5,7,35,28,35
West Ham United,22,9,7,6,44,28,34
Norwich City,22,9,5,8,44,33,32
Sheffield United,22,8,8,6,33,26,32
Queens Park Rangers,22,8,8,6,31,26,32
Wrexham,22,8,8,6,26,24,32
Bolton Wanderers,22,9,3,10,34,40,30
Portsmouth,22,8,5,9,23,24,29
Blackburn Rovers,22,8,5,9,31,34,29
Cardiff City,22,7,7,8,40,41,28
Charlton Athletic,22,6,7,9,22,31,25
Millwall,22,6,6,10,30,36,24
Lincoln City,22,5,6,11,22,37,21
Watford,22,5,5,12,22,38,20
Derby County,22,4,7,11,20,37,19
Bristol City,22,5,4,13,20,41,19
Burnley,22,2,11,9,30,43,17
Preston North End,22,3,6,13,22,38,15`,
ENG_3_27:`Huddersfield Town,19,12,5,2,37,18,41
Oxford United,20,11,7,2,35,20,40
Stockport County,20,12,3,5,38,18,39
Bradford City,19,9,7,3,21,14,34
Luton Town,19,9,5,5,35,28,32
Reading,20,9,4,7,38,25,31
Cambridge United,19,8,6,5,28,29,30
Leicester City,19,8,5,6,28,25,29
Milton Keynes Dons,20,6,10,4,35,28,28
Sheffield Wednesday,20,7,7,6,30,24,28
Leyton Orient,18,8,2,8,27,19,26
Plymouth Argyle,20,7,5,8,26,30,26
Notts County,18,6,7,5,20,17,25
Wycombe Wanderers,19,5,9,5,30,33,24
Burton Albion,20,6,6,8,28,35,24
Doncaster Rovers,19,6,5,8,23,29,23
Wigan Athletic,20,6,5,9,21,28,23
Stevenage,18,5,7,6,19,16,22
Mansfield Town,18,5,6,7,23,25,21
AFC Wimbledon,19,5,5,9,15,29,20
Peterborough United,20,3,7,10,18,33,16
Bromley,19,3,6,10,18,41,15
Blackpool,19,3,5,11,20,31,14
Barnsley,20,2,6,12,20,38,12`,
ENG_4_27:`Barnet,19,10,7,2,36,22,37
Salford City,20,11,4,5,31,22,37
Chesterfield,20,10,4,6,35,25,34
Tranmere Rovers,20,8,8,4,30,23,32
Grimsby Town,20,8,7,5,34,24,31
Port Vale,20,9,4,7,29,26,31
Walsall,19,7,9,3,29,18,30
York City,20,8,6,6,35,28,30
Fleetwood Town,20,8,6,6,25,21,30
Gillingham,20,8,6,6,28,28,30
Exeter City,20,7,7,6,18,15,28
Crewe Alexandra,20,6,10,4,29,30,28
Accrington Stanley,20,6,9,5,32,26,27
Cheltenham Town,20,8,3,9,31,35,27
Newport County,20,5,10,5,30,26,25
Rochdale,20,7,3,10,26,35,24
Shrewsbury Town,20,7,3,10,26,38,24
Colchester United,20,5,6,9,20,27,21
Oldham Athletic,20,5,6,9,20,28,21
Northampton Town,20,4,8,8,16,21,20
Bristol Rovers,20,6,2,12,21,31,20
Swindon Town,20,5,5,10,17,29,20
Crawley Town,19,4,6,9,20,31,18
Rotherham United,19,3,7,9,24,33,16`,
ENG_1_26:`Arsenal,38,26,7,5,71,27,85
Manchester City,38,23,9,6,77,35,78
Manchester United,38,20,11,7,69,50,71
Aston Villa,38,19,8,11,56,49,65
Liverpool,38,17,9,12,63,53,60
Bournemouth,38,13,18,7,58,54,57
Sunderland,38,14,12,12,42,48,54
Brighton & Hove Albion,38,14,11,13,52,46,53
Brentford,38,14,11,13,55,52,53
Chelsea,38,14,10,14,58,52,52
Fulham,38,15,7,16,47,51,52
Newcastle United,38,14,7,17,53,55,49
Everton,38,13,10,15,47,50,49
Leeds United,38,11,14,13,49,56,47
Crystal Palace,38,11,12,15,41,51,45
Nottingham Forest,38,11,11,16,48,51,44
Tottenham Hotspur,38,10,11,17,48,57,41
West Ham United,38,10,9,19,46,65,39
Burnley,38,4,10,24,38,75,22
Wolverhampton Wanderers,38,3,11,24,27,68,20`,
ENG_2_26:`Coventry City,46,28,11,7,97,45,95
Ipswich Town,46,23,15,8,80,47,84
Millwall,46,24,11,11,64,49,83
Southampton,46,22,14,10,82,56,80
Middlesbrough,46,22,14,10,72,47,80
Hull City,46,21,10,15,70,66,73
Wrexham,46,19,14,13,69,65,71
Derby County,46,20,9,17,67,59,69
Norwich City,46,19,8,19,63,56,65
Birmingham City,46,17,13,16,57,56,64
Swansea City,46,18,10,18,57,59,64
Bristol City,46,17,11,18,59,59,62
Sheffield United,46,18,6,22,66,66,60
Preston North End,46,15,15,16,55,62,60
Queens Park Rangers,46,16,10,20,61,73,58
Watford,46,14,15,17,53,65,57
Stoke City,46,15,10,21,51,56,55
Portsmouth,46,14,13,19,49,64,55
Charlton Athletic,46,13,14,19,44,58,53
Blackburn Rovers,46,13,13,20,42,56,52
West Bromwich Albion,46,13,14,19,48,58,53
Oxford United,46,11,14,21,45,59,47
Leicester City,46,12,16,18,58,68,52
Sheffield Wednesday,46,2,12,32,29,89,18`,
ENG_3_26:`Lincoln City,46,31,10,5,89,41,103
Cardiff City,46,27,10,9,90,50,91
Stockport County,46,22,11,13,71,58,77
Bradford City,46,22,11,13,58,51,77
Bolton Wanderers,46,19,18,9,70,52,75
Stevenage,46,21,12,13,49,46,75
Luton Town,46,21,11,14,68,56,74
Plymouth Argyle,46,22,7,17,75,63,73
Huddersfield Town,46,18,13,15,74,64,67
Mansfield Town,46,16,17,13,62,50,65
Wycombe Wanderers,46,17,12,17,69,58,63
Reading,46,16,15,15,64,60,63
Blackpool,46,17,9,20,54,65,60
Doncaster Rovers,46,17,9,20,50,69,60
Barnsley,46,15,14,17,68,73,59
Wigan Athletic,46,14,14,18,49,58,56
Burton Albion,46,13,15,18,50,60,54
Peterborough United,46,15,8,23,64,68,53
AFC Wimbledon,46,15,8,23,51,72,53
Leyton Orient,46,14,10,22,59,71,52
Exeter City,46,12,13,21,52,61,49
Port Vale,46,10,12,24,36,61,42
Rotherham United,46,10,11,25,41,71,41
Northampton Town,46,9,8,29,39,74,35`,
ENG_4_26:`Bromley,46,24,15,7,71,46,87
Milton Keynes Dons,46,24,14,8,86,45,86
Cambridge United,46,22,16,8,66,33,82
Salford City,46,25,6,15,61,51,81
Notts County,46,24,8,14,74,52,80
Chesterfield,46,21,16,9,71,56,79
Grimsby Town,46,22,12,12,74,50,78
Barnet,46,21,13,12,70,53,76
Swindon Town,46,22,9,15,70,59,75
Oldham Athletic,46,18,14,14,60,44,68
Crewe Alexandra,46,19,10,17,64,58,67
Colchester United,46,18,12,16,62,49,66
Walsall,46,18,11,17,56,56,65
Bristol Rovers,46,19,5,22,56,65,62
Fleetwood Town,46,15,16,15,57,58,61
Accrington Stanley,46,14,11,21,47,58,53
Gillingham,46,13,14,19,53,72,53
Cheltenham Town,46,14,10,22,53,79,52
Shrewsbury Town,46,13,10,23,42,69,49
Newport County,46,12,7,27,48,77,43
Tranmere Rovers,46,10,11,25,54,79,41
Crawley Town,46,8,16,22,44,68,40
Harrogate Town,46,10,9,27,39,68,39
Barrow,46,9,9,28,45,78,36`,
ENG_1_25:`Liverpool,38,25,9,4,86,41,84
Arsenal,38,20,14,4,69,34,74
Manchester City,38,21,8,9,72,44,71
Chelsea,38,20,9,9,64,43,69
Newcastle United,38,20,6,12,68,47,66
Aston Villa,38,19,9,10,58,51,66
Nottingham Forest,38,19,8,11,58,46,65
Brighton & Hove Albion,38,16,13,9,66,59,61
Bournemouth,38,15,11,12,58,46,56
Brentford,38,16,8,14,66,57,56
Fulham,38,15,9,14,54,54,54
Crystal Palace,38,13,14,11,51,51,53
Everton,38,11,15,12,42,44,48
West Ham United,38,11,10,17,46,62,43
Manchester United,38,11,9,18,44,54,42
Wolverhampton Wanderers,38,12,6,20,54,69,42
Tottenham Hotspur,38,11,5,22,64,65,38
Leicester City,38,6,7,25,33,80,25
Ipswich Town,38,4,10,24,36,82,22
Southampton,38,2,6,30,26,86,12`,
ENG_2_25:`Leeds United,46,29,13,4,95,30,100
Burnley,46,28,16,2,69,16,100
Sheffield United,46,28,8,10,63,36,92
Sunderland,46,21,13,12,58,44,76
Coventry City,46,20,9,17,64,58,69
Bristol City,46,17,17,12,59,55,68
Blackburn Rovers,46,19,9,18,53,48,66
Millwall,46,18,12,16,47,49,66
West Bromwich Albion,46,15,19,12,57,47,64
Middlesbrough,46,18,10,18,64,56,64
Swansea City,46,17,10,19,51,56,61
Sheffield Wednesday,46,15,13,18,60,69,58
Norwich City,46,14,15,17,71,68,57
Watford,46,16,9,21,53,61,57
Queens Park Rangers,46,14,14,18,53,63,56
Portsmouth,46,14,12,20,58,71,54
Oxford United,46,13,14,19,49,65,53
Stoke City,46,12,15,19,45,62,51
Derby County,46,13,11,22,48,56,50
Preston North End,46,10,20,16,48,59,50
Hull City,46,12,13,21,44,54,49
Luton Town,46,13,10,23,45,69,49
Plymouth Argyle,46,11,13,22,51,88,46
Cardiff City,46,9,17,20,48,73,44`,
ENG_3_25:`Birmingham City,46,34,9,3,84,31,111
Wrexham,46,27,11,8,67,34,92
Stockport County,46,25,12,9,72,42,87
Charlton Athletic,46,25,10,11,67,43,85
Wycombe Wanderers,46,24,12,10,70,45,84
Leyton Orient,46,24,6,16,72,48,78
Reading,46,21,12,13,68,57,75
Bolton Wanderers,46,20,8,18,67,70,68
Blackpool,46,17,16,13,72,60,67
Huddersfield Town,46,19,7,20,58,55,64
Lincoln City,46,16,13,17,64,56,61
Barnsley,46,17,10,19,69,73,61
Rotherham United,46,16,11,19,54,59,59
Stevenage,46,15,12,19,42,50,57
Wigan Athletic,46,13,17,16,40,42,56
Exeter City,46,15,11,20,49,65,56
Mansfield Town,46,15,9,22,60,73,54
Peterborough United,46,13,12,21,68,81,51
Northampton Town,46,12,15,19,48,66,51
Burton Albion,46,11,14,21,49,66,47
Crawley Town,46,12,10,24,57,83,46
Bristol Rovers,46,12,7,27,44,76,43
Cambridge United,46,9,11,26,45,73,38
Shrewsbury Town,46,8,9,29,41,79,33`,
ENG_4_25:`Doncaster Rovers,46,24,12,10,73,50,84
Port Vale,46,22,14,10,65,46,80
Bradford City,46,22,12,12,64,45,78
Walsall,46,21,14,11,75,54,77
AFC Wimbledon,46,20,13,13,56,35,73
Notts County,46,20,12,14,68,49,72
Chesterfield,46,19,13,14,73,54,70
Salford City,46,18,15,13,64,54,69
Grimsby Town,46,20,8,18,61,67,68
Colchester United,46,16,19,11,52,47,67
Bromley,46,17,15,14,64,59,66
Swindon Town,46,15,17,14,71,63,62
Crewe Alexandra,46,15,17,14,49,48,62
Fleetwood Town,46,15,15,16,60,60,60
Cheltenham Town,46,16,12,18,60,70,60
Barrow,46,15,14,17,52,50,59
Gillingham,46,14,16,16,41,46,58
Harrogate Town,46,14,11,21,43,61,53
Milton Keynes Dons,46,14,10,22,52,66,52
Tranmere Rovers,46,12,15,19,45,65,51
Accrington Stanley,46,12,14,20,53,69,50
Newport County,46,13,10,23,52,76,49
Carlisle United,46,10,12,24,44,71,42
Morecambe,46,10,6,30,40,72,36`,
ENG_1_24:`Manchester City,38,28,7,3,96,34,91
Arsenal,38,28,5,5,91,29,89
Liverpool,38,24,10,4,86,41,82
Aston Villa,38,20,8,10,76,61,68
Tottenham Hotspur,38,20,6,12,74,61,66
Chelsea,38,18,9,11,77,63,63
Newcastle United,38,18,6,14,85,62,60
Manchester United,38,18,6,14,57,58,60
West Ham United,38,14,10,14,60,74,52
Crystal Palace,38,13,10,15,57,58,49
Brighton & Hove Albion,38,12,12,14,55,62,48
Bournemouth,38,13,9,16,54,67,48
Fulham,38,13,8,17,55,61,47
Wolverhampton Wanderers,38,13,7,18,50,65,46
Everton,38,13,9,16,40,51,48
Brentford,38,10,9,19,56,65,39
Nottingham Forest,38,9,9,20,49,67,36
Luton Town,38,6,8,24,52,85,26
Burnley,38,5,9,24,41,78,24
Sheffield United,38,3,7,28,35,104,16`,
ENG_2_24:`Leicester City,46,31,4,11,89,41,97
Ipswich Town,46,28,12,6,92,57,96
Leeds United,46,27,9,10,81,43,90
Southampton,46,26,9,11,87,63,87
West Bromwich Albion,46,21,12,13,70,47,75
Norwich City,46,21,10,15,79,64,73
Hull City,46,19,13,14,68,60,70
Middlesbrough,46,20,9,17,71,62,69
Coventry City,46,17,13,16,70,59,64
Preston North End,46,18,9,19,56,67,63
Bristol City,46,17,11,18,53,51,62
Cardiff City,46,19,5,22,53,70,62
Millwall,46,16,11,19,45,55,59
Swansea City,46,15,12,19,59,65,57
Watford,46,13,17,16,61,61,56
Sunderland,46,16,8,22,52,54,56
Stoke City,46,15,11,20,49,60,56
Queens Park Rangers,46,15,11,20,47,58,56
Blackburn Rovers,46,14,11,21,60,74,53
Sheffield Wednesday,46,15,8,23,44,68,53
Plymouth Argyle,46,13,12,21,59,70,51
Birmingham City,46,13,11,22,50,65,50
Huddersfield Town,46,9,18,19,48,77,45
Rotherham United,46,5,12,29,37,89,27`,
ENG_3_24:`Portsmouth,46,28,13,5,78,41,97
Derby County,46,28,8,10,78,37,92
Bolton Wanderers,46,25,12,9,86,51,87
Peterborough United,46,25,9,12,89,61,84
Oxford United,46,22,11,13,79,56,77
Barnsley,46,21,13,12,82,64,76
Lincoln City,46,20,14,12,65,40,74
Blackpool,46,21,10,15,65,48,73
Stevenage,46,19,14,13,57,46,71
Wycombe Wanderers,46,17,14,15,60,55,65
Leyton Orient,46,18,11,17,53,55,65
Wigan Athletic,46,20,10,16,63,56,70
Exeter City,46,17,10,19,46,61,61
Northampton Town,46,17,9,20,57,66,60
Bristol Rovers,46,16,9,21,52,68,57
Charlton Athletic,46,11,20,15,64,65,53
Reading,46,16,11,19,68,70,59
Cambridge United,46,12,12,22,39,61,48
Shrewsbury Town,46,13,9,24,35,67,48
Burton Albion,46,12,10,24,39,67,46
Cheltenham Town,46,12,8,26,41,65,44
Fleetwood Town,46,10,13,23,49,72,43
Port Vale,46,10,11,25,41,74,41
Carlisle United,46,7,9,30,41,81,30`,
ENG_4_24:`Stockport County,46,27,11,8,96,48,92
Wrexham,46,26,10,10,89,52,88
Mansfield Town,46,24,14,8,90,47,86
Milton Keynes Dons,46,23,9,14,83,68,78
Doncaster Rovers,46,21,8,17,73,68,71
Crewe Alexandra,46,19,14,13,69,65,71
Crawley Town,46,21,7,18,73,67,70
Barrow,46,18,15,13,62,56,69
Bradford City,46,19,12,15,61,59,69
AFC Wimbledon,46,17,14,15,64,51,65
Walsall,46,18,11,17,69,73,65
Gillingham,46,18,10,18,46,57,64
Harrogate Town,46,17,12,17,60,69,63
Notts County,46,18,7,21,89,86,61
Morecambe,46,17,10,19,67,81,61
Tranmere Rovers,46,17,6,23,67,70,57
Accrington Stanley,46,16,9,21,63,71,57
Newport County,46,16,7,23,62,76,55
Swindon Town,46,14,12,20,77,83,54
Salford City,46,13,12,21,66,82,51
Grimsby Town,46,11,16,19,57,74,49
Colchester United,46,11,12,23,59,80,45
Sutton United,46,9,15,22,59,84,42
Forest Green Rovers,46,11,9,26,44,78,42`};
const out={};
for(const k in T){const lg=k.slice(0,5);out[k]={lg,rows:T[k].trim().split("\n").map(l=>{const p=l.split(",");return[p[0],+p[1],+p[5],+p[6],+p[7]]})};}
module.exports=out;
