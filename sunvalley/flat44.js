// № 44. Оливковая кухня с обеденным эркером, спальня с коллекцией винила.
function furnish44({box,soft,rail,cylinder,lamp,panel,pi,oak,brass,iron,cream,linen,milk,sage,coal,walnut,
 partition,wardrobe,doubleBed,rug,pot,cup,pendant,kitchen,balcony,bayWindow}){
 partition(0,3,2.35,2.6)
 partition(3,5.53,3.66,1.8)
 box(cream,3,1.5,4.32,.1,3,5.04)
 for(const d of [-1,1])box(oak,3+d*.06,.055,4.32,.022,.11,5.04)
 wardrobe(3.36,3,linen)
 balcony(0,3,.03,2.99,.68)
 bayWindow(3,5.53,true)
 // Обеденный стол на одной опоре. Стулья обращены друг к другу.
 kitchen(2.615,4,sage)
 box(walnut,5.175,1.12,2.242,.684,2.24,.688)
 for(const [y,h] of [[.388,.66],[1.482,1.497]])box(cream,4.811,y,2.242,.043,h,.668)
 const x=4.29,z=5.793
 cylinder(oak,x,.774,z,.514,.054,.514)
 cylinder(iron,x,.382,z,.073,.73,.073)
 cylinder(iron,x,.026,z,.305,.045,.305)
 for(const d of [-1,1]){
  const seat=x+d*.738
  for(const u of [-1,1])for(const v of [-1,1])
   rail(walnut,[seat+u*.194,0,z+v*.204],[seat+u*.166,.448,z+v*.17],.018)
  soft(0xe7be7f,seat,.461,z,.48,.102,.461)
  soft(sage,seat+d*.212,.711,z,.09,.51,.46)
  cylinder(milk,x+d*.294,.809,z,.147,.016,.147)
  cup(sage,x+d*.208,.802,z+.233,.047,.097)
 }
 pot(x,.801,z-.12,.079)
 pot(4.98,.601,7.18,.131)
 // Ступенчатый абажур.
 rail(brass,[x,3,z],[x,1.896,z],.009)
 for(let j=0;j<5;j++)cylinder(j%2?oak:walnut,x,2.078-j*.047,z,.107+j*.044,.034,.107+j*.044)
 lamp(0xffe1a6,x,1.858,z,.267,.031,.267)
 // Изголовье и подвесы.
 rug(1.39,4.21,2.5,2.66)
 doubleBed(.98,sage)
 for(const d of [-1,1])pendant(.98+d*.711,2.984,1.708,.099)
 for(let j=0;j<3;j++){
  const center=.98+(j-1)*.511
  panel(center,2.084,2.667,.468,.658,0,c=>{
   c.fillStyle='#694937';c.fillRect(0,0,.468,.658)
   c.fillStyle='#fff4d7';c.fillRect(.016,.016,.436,.626)
   c.fillStyle=['#6a724b','#bf7541','#ddb676'][j]
   c.beginPath();c.arc(.234,.262,.162,Math.PI,2*Math.PI);c.lineTo(.396,.59);c.lineTo(.072,.59);c.fill()
   for(let i=0;i<8;i++){c.strokeStyle='#fff3d0';c.lineWidth=.006;c.beginPath();c.arc(.234,.59,.043+i*.014,Math.PI,2*Math.PI);c.stroke()}
  })
 }
 // Тумба у глухой стены, мимо неё свободный проход на балкон.
 const player=5.735
 for(const a of [-1,1])for(const d of [-1,1])box(iron,.236+a*.163,.054,player+d*.512,.031,.108,.031)
 box(walnut,.236,.128,player,.42,.057,1.18)
 box(oak,.236,.601,player,.438,.058,1.2)
 for(const d of [-1,0,1])box(walnut,.236,.366,player+d*.57,.42,.43,.038)
 const sleeves=[sage,iron,linen,0xb86342,0xe7be7f]
 for(let j=0;j<33;j++)box(sleeves[(j*j+3*j+Math.floor(j/4))%5],.24,.344,player-.514+j*.031+(j>=16?.053:0),.363,.37,.026)
 box(coal,.243,.672,player,.337,.082,.455)
 cylinder(brass,.124,.729,player+.16,.024,.039,.024)
 box(iron,.274,.746,player+.072,.022,.029,.042)
 for(let i=0;i<3;i++)cylinder(brass,.392,.719,player+.16-i*.031,.009,.017,.009)
 cylinder(iron,.242,.718,player-.04,.144,.019,.144)
 cylinder(0xc48752,.242,.731,player-.04,.044,.01,.044)
 cylinder(brass,.242,.74,player-.04,.006,.013,.006)
 rail(brass,[.124,.747,player+.16],[.274,.748,player+.072],.007)
 panel(.012,1.48,player,.635,.635,pi/2,c=>{
  c.fillStyle='#251f21';c.fillRect(0,0,.635,.635)
  c.fillStyle='#f4deae';c.fillRect(.019,.019,.597,.597)
  c.fillStyle='#c25c37';c.beginPath();c.arc(.418,.237,.143,0,2*pi);c.fill()
  for(let i=0;i<12;i++){
   c.strokeStyle=i<6?'#3e5848':'#252329';c.lineWidth=.013
   c.beginPath();c.moveTo(.055,.122+.02*i)
   c.bezierCurveTo(.365,.133+i*.02,.222,.56-i*.02,.579,.55-i*.02);c.stroke()
  }
 })
 for(const d of [-1,1]){
  const v=player+d*.398
  box(walnut,.207,.809,v,.237,.354,.225)
  box(coal,.335,.809,v,.024,.342,.211)
  for(const [y,r] of [[.758,.073],[.912,.034]]){
   cylinder(iron,.35,y,v,r,.017,r,pi/2)
   cylinder(0x141514,.361,y,v,r*.47,.016,r*.47,pi/2)
  }
 }
 pot(.761,.706,6.626,.08)
 return {
  labels:['Прихожая','Спальня','Винил','Кухня','Эркер','Санузел','Балкон','Вход'],
  views:[[2.443,1.466,.566,3.079,1.258,3.404,80],[2.304,1.425,6.115,.98,1.11,2.955,69],
   [1.876,1.39,5.449,.235,.897,5.828,64],[3.529,1.46,2.859,4.356,1.16,4.794,78],
   [3.755,1.369,4.183,4.378,1.12,6.33,71],[1.57,1.45,1.91,.31,1.12,1.18,84],
   [2.291,1.49,7.122,.883,.916,9.16,75],[3.79,1.365,1.587,2.621,1.177,.103,79]],
  lights:[[.8,1.32],[2.81,1.376],[4.233,3.42],[1.34,4.17],[4.38,5.69],[4.582,6.64],[1.463,6.22]]
 }
}
