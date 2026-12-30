// Ясень, № 42. Светлый дуб и терракота, кухня за отдельной дверью.
function furnish42({book,panel,sage,walnut,pi,art,pot,pendant,rug,cup,
 doubleBed,chair,shelf,roundTable,armchair,floorLamp,plate}){
 // Спальня с мягким изголовьем и панно.
 rug(1.36,4.05,2.48,2.55)
 doubleBed(.94,sage)
 art(.934,1.992,2.665,0,.79,.949)
 // У окна кресло с низкими подлокотниками, торшер и стопка книг.
 armchair(.57,5.956,0xdbac72,-pi/2)
 floorLamp(1.26,6.275)
 for(let i=0;i<3;i++)book(13+i,1.06,.766+i*.04,6.621,.04,.24,.17,pi+.094*i,pi/2)
 pot(1.378,.746,6.626,.078)
 // Завтрак у окна.
 shelf(4.45,1.684,2.329,.84)
 roundTable(3.5,4.19,.48,{top:.759,thickness:.057,leg:walnut,post:.098,center:.373,foot:.298,bottom:.03,base:.06,height:.74})
 for(const d of [-1,1]){
  chair(3.5,4.19+d*.663,d,sage)
  plate(3.5,.796,4.19+d*.276,.131,.015)
  cup(sage,3.71,.788,4.19+d*.171,.046,.094)
 }
 pot(3.395,.788,4.19,.069)
 pendant(3.5,4.19,1.887,.269)
 // Ботанический принт над столом.
 panel(2.898,1.61,4.19,.724,.935,pi/2,c=>{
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
}
