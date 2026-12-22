// № 44. Оливковая кухня с обеденным эркером, спальня с коллекцией винила.
function furnish44({box,panel,oak,cream,linen,sage,walnut,partition,wardrobe,doubleBed,
 rug,pot,cup,pendant,kitchen,balcony,bayWindow,fridge,roundTable,tieredPendant,
 recordCabinet,plate,sideChair}){
 partition(0,3,2.35,2.6)
 partition(3,5.53,3.66,1.8)
 box(cream,3,1.5,4.32,.1,3,5.04)
 for(const d of [-1,1])box(oak,3+d*.06,.055,4.32,.022,.11,5.04)
 wardrobe(3.36,3,linen)
 balcony(0,3,.03,2.99,.68)
 bayWindow(3,5.53,true)
 // Обеденный стол на одной опоре. Стулья обращены друг к другу.
 kitchen(2.615,4,sage)
 fridge(5.175,2.242,cream,{body:walnut,w:0.684,h:2.24,d:0.688,door:0.043,inset:0.02,offset:0.364,panels:[[0.388,0.66],[1.482,1.497]]})
 const x=4.29,z=5.793
 roundTable(x,z,.514)
 for(const d of [-1,1]){
  const seat=x+d*.738
  sideChair(seat,z,d,0xe7be7f)
  plate(x+d*.294,.809,z,.147,.016)
  cup(sage,x+d*.208,.802,z+.233,.047,.097)
 }
 pot(x,.801,z-.12,.079)
 pot(4.98,.601,7.18,.131)
 // Ступенчатый абажур.
 tieredPendant(x,z)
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
 recordCabinet(.236,5.735)
 pot(.761,.706,6.626,.08)
 return {
  labels:['Прихожая','Спальня','Винил','Кухня','Эркер','Санузел','Балкон','Вход'],
  views:[[2.443,1.466,.566,3.079,1.258,3.404,80],[2.304,1.425,6.115,.98,1.11,2.955,69],
   [1.876,1.39,5.449,.235,.897,5.828,64],[3.529,1.46,2.859,4.356,1.16,4.794,78],
   [3.755,1.369,4.183,4.378,1.12,6.33,71],[1.60,1.412,1.91,.33,.923,1.31,86],
   [2.291,1.49,7.122,.883,.916,9.16,75],[3.79,1.365,1.587,2.621,1.177,.103,79]],
  lights:[[.8,1.32],[2.81,1.376],[4.233,3.42],[1.34,4.17],[4.38,5.69],[4.582,6.64],[1.463,6.22]]
 }
}
