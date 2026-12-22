// Ясень, № 42. Светлый дуб и терракота, кухня за отдельной дверью.
function furnish42({book,panel,box,cream,sage,oak,linen,walnut,pi,art,pot,pendant,rug,
 cup,partition,balcony,bayWindow,doubleBed,kitchen,chair,
 shelf,fridge,roundTable,armchair,floorLamp,plate}){
 partition(0,2.83,2.24,2.6)
 partition(2.83,5.55,3.52,2.15)
 box(cream,2.83,1.5,4.48,.1,3,4.66)
 for(const d of [-1,1])box(oak,2.83+d*.06,.051,4.48,.025,.102,4.66)
 // Шахта лифта со стороны площадки.
 box(cream,4.77,1.5,.844,1.56,3,1.688)
 balcony(0,2.83,.15,2.68,.72)
 bayWindow(2.83,5.55,true)
 // Спальня с мягким изголовьем и панно.
 rug(1.36,4.05,2.48,2.55)
 doubleBed(.94,sage)
 art(.934,1.992,2.665,0,.79,.949)
 // У окна кресло с низкими подлокотниками, торшер и стопка книг.
 armchair(.765,5.93)
 floorLamp(1.316,6.321)
 for(let i=0;i<3;i++)book(13+i,1.104,.766+i*.04,6.621,.04,.24,.17,pi+.094*i,pi/2)
 pot(.783,.746,6.626,.078)
 // Завтрак у окна.
 kitchen(2.26,5,cream)
 fridge(5.085,5.595,linen,{body:oak,w:0.871,h:2.228,d:0.764,door:0.044,inset:0.022,offset:0.447,panels:[[0.375,0.63],[1.463,1.522]]})
 shelf(4.45,1.684,2.329,.84)
 roundTable(3.656,5.23,.48,{top:.759,thickness:.057,leg:walnut,post:.098,center:.373,foot:.298,bottom:.03,base:.06,height:.74})
 for(const d of [-1,1]){
  chair(3.656,5.23+d*.663,d,sage)
  plate(3.656,.796,5.23+d*.276,.131,.015)
  cup(sage,3.866,.788,5.23+d*.171,.046,.094)
 }
 pot(3.55,.788,5.23,.069)
 pendant(3.656,5.23,1.887,.269)
 // Ботанический принт над столом.
 panel(2.898,1.61,5.13,.724,.935,pi/2,c=>{
  c.fillStyle='#82543b';c.fillRect(0,0,.724,.935)
  c.fillStyle='#fff4d9';c.fillRect(.019,.019,.686,.897)
  c.fillStyle='#e7a474';c.beginPath();c.arc(.45,.329,.173,0,pi*2);c.fill()
  for(const d of [-1,1]){
   c.save();c.translate(.356,.808);c.rotate(d*.33)
   c.strokeStyle='#535941';c.lineWidth=.006
   c.beginPath();c.moveTo(0,0);c.lineTo(0,-.54);c.stroke()
   for(let j=0;j<8;j++){
    const side=j%2?-1:1
    c.fillStyle=d>0?'#37584d':'#82874d';c.beginPath()
    c.ellipse(side*.052,-.138-j*.057,.084,.025,-side*.81,0,2*pi);c.fill()
   }
   c.restore()
  }
 })
 return {
  labels:['Прихожая','Спальня','У кресла','Кухня','Завтрак','Санузел','Вход','Балкон'],
  views:[[2.34,1.47,.78,2.97,1.2,3,78],[2.15,1.47,5.94,.99,1.04,3.06,73],
   [2.28,1.35,3.7,.92,.89,5.99,68],[3.36,1.44,2.48,4.47,1.16,4.66,77],
   [4.53,1.36,3.817,3.52,1,5.48,75],[1.60,1.412,1.91,.33,.923,1.31,86],
   [3.89,1.44,1.929,2.57,1.16,.14,76],
   [1.97,1.49,7.127,1.29,.925,9.16,76]],
  lights:[[.81,1.2],[2.41,1.79],[3.5,1.37],[1.6,4.26],[1.18,6.28],[4.34,3.57],[3.84,6.26]]
 }
}
