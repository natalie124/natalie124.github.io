// Ясень, № 43. Кухня-гостиная и кабинет у окна на улицу.
function furnish43({room,box,lamp,sage,brass,iron,linen,milk,walnut,pi,panel,pot,pendant,
 rug,cup,partition,balcony,bayWindow,windowWall,wardrobe,doubleBed,kitchen,chair,
 fridge,twoSeatSofa,desktopPC,officeDesk,plate,diningTable,coffeeTable}){
 partition(0,2.7,2.12,2.6)
 box(sage,2.7,1.5,4.71,.115,3,4.22)
 for(const d of [-1,1])box(walnut,2.7+d*.065,.062,4.71,.024,.124,4.22)
 wardrobe(4.33,5,sage)
 bayWindow(0,2.7)
 balcony(2.7,5.71,2.62,7.87,.42)
 windowWall(5.71,7.88,.78)
 // Ореховые рейки и подсветка за спинкой кровати.
 for(let j=0;j<26;j++)box(walnut,.053+j*.059,1.502,2.685,.046,2.992,.052)
 box(brass,.81,1.44,2.726,1.52,.042,.041)
 lamp(0xffe1b3,.81,1.469,2.73,1.51,.018,.022)
 doubleBed(.843,sage)
 rug(1.16,4.3,2.28,2.59)
 pendant(1.976,3.03,1.714,.153)
 // Дополнительные секции хранения слева от входной двери.
 wardrobe(1.91,2,linen)
 pot(1.49,.601,7.076,.084)
 // Диван, столик и графика на синей стене.
 rug(4.111,4.84,2.284,2.477)
 twoSeatSofa(3.23,4.79)
 panel(2.771,1.934,4.79,1.48,.986,pi/2,c=>{
  c.fillStyle='#b4915d';c.fillRect(0,0,1.48,.986)
  c.fillStyle='#14283b';c.fillRect(.02,.02,1.44,.946)
  c.fillStyle='#f3ce89';c.beginPath();c.arc(.98,.37,.197,0,pi*2);c.fill()
  for(let i=0;i<24;i++){
   c.strokeStyle=i%4?'#7693a3':'#d8b980';c.lineWidth=.005
   c.beginPath();c.moveTo(.085,.31+i*.024)
   c.bezierCurveTo(.754,.25+i*.012,.551,.971+i*.003,1.397,.401+i*.021);c.stroke()
  }
 })
 coffeeTable(4.311,4.78)
 pot(4.26,.439,4.907,.077)
 cup(milk,4.337,.437,4.61,.044,.092)
 pot(3.926,0,6.132,.171)
 // Столовая у кухни.
 kitchen(.97,6,sage)
 fridge(7.53,0.473,0x626567,{body:iron,w:0.692,h:2.212,d:0.829,door:0.031,inset:0.017,offset:0.357,panels:[[0.41,0.689],[1.487,1.431]]})
 diningTable(5.54,2.39)
 for(const d of [-1,1]){
  plate(5.54,.803,2.39+d*.536,.151,.017)
  cup(sage,5.8,.795,2.39+d*.489,.045,.086)
  chair(5.54,2.39+d*1.03,d,sage)
  pendant(5.54,2.39+d*.367,1.917,.18)
 }
 pot(5.54,.795,2.39,.092)
 // Остекление кабинета, свободный проём 94 см со стороны дивана.
 for(const [x,z,w,d] of [[5.71,5.68,.033,2.24],[7.264,4.56,1.224,.033]]){
  for(const y of [.048,2.32,2.96])box(iron,x,y,z,w,.064,d)
  for(const f of [-.5,0,.5])box(iron,x+f*w,1.5,z+f*d,.034,3,.034)
  // Матовое заполнение до уровня глаз и светлая верхняя фрамуга.
  for(const [y,h,opacity] of [[.923,1.722,.88],[2.36,1.15,.13]]){
   const pane=new T.Mesh(new T.PlaneGeometry(Math.max(w,d),h),new T.MeshPhongMaterial({
    color:0xc2d3d3,transparent:true,depthWrite:false,opacity,side:T.DoubleSide,shininess:24
   }))
   pane.position.set(x,y,z)
   if(d>w)pane.rotation.y=pi/2
   room.add(pane)
  }
  box(iron,x,1.784,z,w,.026,d)
 }
 officeDesk(6.788,6.06)
 chair(6.788,5.436,-1,sage)
 desktopPC(6.788,.769,6.216)
 pot(7.38,.77,6.128,.109)
 cup(milk,6.251,.77,5.971,.046,.102)
 return {
  labels:['Прихожая','Гостиная','Кухня','Спальня','Кабинет','Санузел','Балкон','Вход'],
  views:[[3.61,1.48,.58,4.71,1.09,3.97,76],[5.319,1.45,3.061,3.49,1.13,4.97,74],
   [3.245,1.437,2.83,6.47,1.17,2.011,73],[1.91,1.45,6.02,.79,1.14,3.04,68],
   [6.19,1.455,4.685,6.817,1.12,6.064,74],[1.60,1.412,1.91,.33,.923,1.31,86],
   [4.832,1.52,7.19,7.382,.817,8.728,76],[3.51,1.474,2.8,3.75,1.09,.18,68]],
  lights:[[.82,1.17],[3.19,1.43],[5.65,1.48],[6.82,3.07],[1.04,4.22],[1.18,6.22],[4.19,4.17],[4.04,6.28],[6.82,6.03]]
 }
}
