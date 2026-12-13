'use strict'
// 각 수업의 대표 사물. 홈과 전체 수업은 같은 그림을 쓴다.
const picture=(()=>{
 const colors={coral:['#ffaca1','#ff665e','#cc374c'],gold:['#fff487','#ffbc36','#f39124'],mint:['#a1ffe2','#39cfae','#149989'],blue:['#8ddaff','#538cf7','#3c60c5'],ink:['#657ba7','#314873','#182855'],white:['#fff','#fffdf4','#c4deef'],purple:['#d6bbff','#a785fc','#6f50cf'],orange:['#ffda86','#ff8f32','#d75822']}
 const defs=Object.entries(colors).map(([id,c])=>'<linearGradient id="'+id+'" x2=".22" y2="1">'+c.map((v,i)=>'<stop offset="'+[0,.6,1][i]+'" stop-color="'+v+'"/>').join('')+'</linearGradient>').join('')
 document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+defs+'</defs></svg>')
 const fill=c=>colors[c]?'url(#'+c+')':c
 const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill(c)+'"/>'
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill(c)+'"/>'
 const path=(d,c='none',stroke='none',w=4)=>'<path d="'+d+'" fill="'+fill(c)+'" stroke="'+fill(stroke)+'" stroke-width="'+w+'"/>'
 const line=(d,c,w)=>path(d,'none',c,w)
 const group=(trans,html)=>'<g transform="'+trans+'">'+html+'</g>'
 const star=path('M60 7Q64 6 68 15L78 35L103 39Q116 41 107 51L89 69L93 94Q94 108 82 101L60 90L38 101Q26 108 27 94L31 69L13 51Q4 41 17 39L42 35L52 15Q56 6 60 7Z','gold','#eb9228',2)+line('M26 46L47 42L58 21','#fff5b4',5)
 const heart=path('M60 100Q5 68 9 38C11 8 45 6 60 29C76 6 110 9 111 38Q115 68 60 100','coral')+line('M21 39Q23 24 37 24','#ffd5bf',6)
 const sparkle=path('M60 5Q66 49 108 55Q66 59 60 105Q53 59 12 55Q53 49 60 5','gold')
 const smile=dot(41,53,5,'ink')+dot(79,53,5,'ink')+line('M48 66Q60 80 72 66','ink',4)
 const clock=dot(60,54,27,'white')+line('M60 37V54L73 61','ink',5)+dot(60,54,4,'coral')
 const lens=dot(61,53,35,'blue')+dot(61,53,29,'ink')+dot(61,53,22,'#62d7ef')+dot(62,54,16,'blue')+dot(53,45,6,'#fff')
 const wheels=rect(17,70,21,31,8,'ink')+rect(82,70,21,31,8,'ink')
 const roof=path('M8 50L60 10L112 50','none','coral',14)
 const door=rect(47,63,26,36,6,'blue')+dot(66,81,2,'white')
 const wind=rect(0,0,13,18,3,'blue')
 const cloud=dot(50,66,24,'white')+dot(75,58,29,'white')+rect(20,64,91,28,14,'white')
 const icons=[
 rect(56,9,8,23,4,'blue')+dot(60,11,9,'gold')+rect(5,45,110,29,11,'mint')+rect(14,26,92,70,24,'white')+rect(22,35,76,47,18,'ink')+rect(35,46,10,17,5,'mint')+rect(75,46,10,17,5,'mint')+line('M52 65Q60 74 68 65','#a5fff1',4)+dot(30,67,4,'coral')+dot(90,67,4,'coral'),
 rect(81,14,13,30,3,'orange')+rect(17,42,86,56,7,'gold')+path('M17 45L60 14L103 45','gold')+roof+door+group('translate(25 61)',wind)+group('translate(82 61)',wind)+dot(60,43,10,'white')+dot(60,43,6,'mint'),
 rect(7,51,106,46,5,'gold')+rect(6,45,108,10,4,'coral')+rect(37,38,46,60,4,'white')+rect(57,5,5,28,2,'ink')+path('M61 5H88L81 13L88 21H61Z','coral')+path('M30 44L60 23L90 44Z','blue')+door+group('translate(0 8)',door)+[15,87].map(x=>group('translate('+x+' 61)',wind+group('translate(0 19)',wind))).join('')+dot(60,50,11,'gold')+group('translate(40 32) scale(.33)',clock),
 group('rotate(14 60 55)',rect(40,1,40,108,12,'purple')+rect(85,45,11,18,4,'gold')+rect(27,19,66,72,18,'ink')+rect(32,23,56,61,15,'blue')+clock),
 path('M12 29Q12 16 25 16H69Q81 16 81 29V55Q81 68 68 68H41L23 82V68Q12 68 12 55Z','blue')+[29,45,61].map(x=>dot(x,41,5,'white')).join('')+path('M51 62Q51 50 64 50H98Q110 50 110 62V80Q110 90 97 90V102L81 90H64Q51 90 51 78Z','coral')+line('M67 69Q80 85 93 69','#fff',5),
 path('M40 12Q60 32 80 12L113 34L99 57L88 50V99H32V50L21 57L7 34Z','blue')+line('M40 12Q60 39 80 12','#fff',7)+group('translate(37 35) scale(.38)',star),
 rect(25,20,70,77,20,'ink')+rect(25,14,70,30,16,'blue')+rect(33,19,54,17,9,'#91fff5')+[38,49,60,71,82].map((x,i)=>rect(x-3,68-[6,17,30,17,6][i]/2,6,[6,17,30,17,6][i],3,'mint')).join(''),
 line('M18 51Q16 -2 61 30Q108 0 101 54','orange',9)+rect(4,43,51,42,18,'coral')+rect(65,43,51,42,18,'coral')+rect(47,48,26,9,4,'coral')+[29,90].map(x=>dot(x,64,16,'ink')+dot(x-5,59,5,'white')).join(''),
 rect(41,8,38,27,8,'ink')+rect(48,14,24,18,4,'white')+rect(21,83,14,22,6,'ink')+rect(85,83,14,22,6,'ink')+rect(11,25,98,69,13,'orange')+[28,82].map(x=>rect(x,25,10,69,4,'gold')).join('')+group('translate(38 39) scale(.36)',star),
 line('M68 66L101 97','ink',18)+line('M81 78L102 98','coral',15)+group('translate(-8 -6)',lens),
 line('M25 52Q25 84 60 84Q95 84 95 52M60 85V99M40 100H80','ink',7)+rect(36,7,48,65,24,'purple')+line('M37 31H50M37 44H50M70 31H83M70 44H83','#624aa7',6),
 dot(60,55,48,'gold')+smile+dot(28,63,6,'coral')+dot(92,63,6,'coral'),
 group('rotate(39 60 55)',rect(40,3,40,80,6,'gold')+rect(40,3,40,18,5,'coral')+rect(40,19,40,8,1,'white')+path('M40 82H80L60 109Z','#ffe3aa')+path('M51 97H69L60 109Z','ink')+rect(48,27,7,55,2,'#ffe88b')),
 heart, dot(43,42,34,'gold')+group('translate(-2 4)',cloud),
 rect(36,14,50,28,9,'ink')+rect(6,28,108,67,12,'mint')+group('translate(6 14) scale(.88)',lens)+dot(99,41,6,'white'),
 line('M47 74V26L95 15V67','purple',12)+line('M47 36L95 25','purple',9)+dot(32,77,21,'blue')+dot(81,70,20,'coral')+group('translate(0 5) scale(.32)',sparkle),
 wheels+path('M15 55L27 23Q30 13 41 13H79Q90 13 93 23L105 55','coral')+path('M27 49L36 23H84L93 49Z','blue')+rect(6,48,108,42,13,'coral')+dot(24,66,9,'gold')+dot(96,66,9,'gold')+line('M48 73Q60 82 72 73','ink',5),
 rect(24,5,72,100,12,'blue')+rect(32,14,56,24,5,'#ccfff2')+Array.from({length:9},(_,i)=>rect(32+i%3*20,45+Math.floor(i/3)*18,16,14,4,i===8?'gold':'white')).join(''),
 path('M10 32L59 9L110 32V84L59 105L10 84Z','orange')+path('M10 32L59 9L110 32L59 53Z','gold')+path('M59 53V105L110 84V32Z','#d97c38')+path('M30 22L48 14L91 39V67L76 73V46Z','#fff1ac')+rect(19,59,25,15,3,'white'),
 star+smile,
 dot(60,55,48,'orange')+line('M13 47Q58 59 106 62M65 8L51 102M35 15Q71 44 26 87M94 23Q52 58 81 97','#914335',5),
 line('M35 50V32A25 25 0 0 1 85 32V50','ink',12)+rect(19,39,82,62,14,'gold')+dot(60,63,10,'ink')+rect(55,64,10,22,4,'ink'),
 rect(24,15,72,89,10,'purple')+rect(31,22,58,74,6,'white')+rect(44,8,32,22,6,'gold')+line('M41 59L55 74L81 43','mint',10),
 group('translate(1 12) scale(.67)',heart)+group('translate(44 19) scale(.68)',star+smile)]
 return n=>'<svg viewBox="0 0 120 112" aria-hidden="true">'+icons[n-1]+'</svg>'
})()
