// Ясень, № 43. Кухня-гостиная и кабинет у окна на улицу.
function furnish43({box,lamp,sage,brass,linen,milk,walnut,pi,panel,pot,
 pendant,rug,cup,wardrobe,doubleBed,chair,twoSeatSofa,desktopPC,officeDesk,plate,diningTable,coffeeTable}){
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
 diningTable(5.54,2.59)
 for(const d of [-1,1]){
  plate(5.54,.803,2.59+d*.536,.151,.017)
  cup(sage,5.8,.795,2.59+d*.489,.045,.086)
  chair(5.54,2.59+d*1.03,d,sage)
  pendant(5.54,2.59+d*.367,1.917,.18)
 }
 pot(5.54,.795,2.59,.092)
 officeDesk(6.788,6.06)
 chair(6.788,5.436,-1,sage)
 desktopPC(6.788,.769,6.216)
 pot(7.38,.77,6.128,.109)
 cup(milk,6.251,.77,5.971,.046,.102)
}
