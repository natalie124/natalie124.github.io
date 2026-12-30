// № 44. Оливковая кухня с обеденным эркером, спальня с коллекцией винила.
function furnish44({panel,sage,doubleBed,rug,pot,cup,pendant,roundTable,tieredPendant,recordCabinet,
 plate,sideChair}){
 // Обеденный стол на одной опоре. Стулья обращены друг к другу.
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
 pot(1.206,.706,6.626,.08)
}
