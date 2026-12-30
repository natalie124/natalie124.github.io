// У юного астронома своя комната с картой неба и небольшим телескопом.
function furnish33({view,pi,iron,brass,oak,sage,pine,clay,milk,linen,rail,cylinder,
 panel,houseBed,sideWardrobe,windowDesk,deskChair,openBook,book,rug,lowBed,headboardShelf,coast,paperLight,
 fridge,banquette,pedestalTable,chair,plate,cup,pendant,flowerVase}){
 houseBed(.635,2.825)
 sideWardrobe(.291,5.742)
 rug(1.313,4.476,2.272,2.877)
 windowDesk(1.507,6.728,1.172,.686)
 deskChair(1.628,6.186,clay)
 openBook(1.338,.751,6.583)
 for(let j=0;j<2;j++)book(4+j,1.236,.774+j*.044,6.923,.044,.302,.174,pi+.043*j,pi/2)
 // Настольная тренога и труба с контрастным ободком объектива.
 const center=[1.817,1.047,6.764]
 for(let j=0;j<3;j++){
  const a=j*2*pi/3
  rail(iron,[1.817+.162*Math.cos(a),.75,6.764+.162*Math.sin(a)],center,.012)
 }
 cylinder(brass,1.817,1.071,6.764,.041,.083,.041)
 const p=t=>[1.817-.4*t,1.142+.37*t,6.764+.86*t]
 for(const [a,b,c,r] of [[-.23,-.15,iron,.024],[-.15,.18,milk,.053],[-.147,-.116,brass,.055],[.161,.202,pine,.059],[.202,.205,iron,.049]])
  rail(c,p(a),p(b),r)
 panel(.013,1.831,3.836,1.562,1.258,pi/2,c=>{
  c.scale(1.562,1.258)
  c.fillStyle='#172d49';c.fillRect(0,0,1,1)
  for(let i=0;i<184;i++){
   c.fillStyle=i%4?'#fff5d3':'#87b4d3'
   c.beginPath();c.arc((i*.7549)%1,(i*i*.0367)%1,.0017+i%4*.0007,0,2*pi);c.fill()
  }
  const points=[[.13,.39],[.234,.33],[.334,.408],[.46,.48],[.792,.442],[.761,.656],[.55,.672],[.46,.48]]
  c.strokeStyle='#8aafcf';c.lineWidth=.004;c.beginPath()
  for(const [x,y] of points)c.lineTo(x,y)
  c.stroke()
  for(const [x,y] of points){c.fillStyle='#ffdf98';c.beginPath();c.arc(x,y,.011,0,2*pi);c.fill()}
 })
 paperLight(1.736,4.476,2.357,.227)
 view(3,'Детская',[2.124,1.41,5.866,.751,1.127,3.757,78])
 view(7,'Телескоп',[2.164,1.277,5.788,1.746,1.049,6.771,56])
 const x=3.53,z=3.265
 headboardShelf(x,z)
 lowBed(x,z,sage)
 rug(3.86,4.783,2.252,2.485)
 coast(2.665,1.875,4.631,1.462,.878,pi/2,true)
 view(0,'Прихожая',[3.93,1.48,.88,4.52,1.22,3.1,78])
 view(1,'Спальня',[4.228,1.413,6.154,3.551,1.062,3.594,72])
 view(5,'У окна',[4.683,1.442,3.376,3.741,1.155,6.413,77])
 fridge(7.371,5.513,linen,{body:oak,w:.632,d:.648,door:.036})
 banquette(5.515,4.558)
 pedestalTable(6.047,4.558,.613,1.372)
 chair(6.063,5.482,1,clay)
 for(const d of [-1,0,1]){
  plate(5.96,.791,4.558+d*.421,.128)
  cup(d?pine:clay,6.215,.78,4.558+d*.379,.044,.094)
 }
 pendant(6.047,4.559,1.954,.24)
 coast(5.223,1.841,4.575,1.21,.81,pi/2)
 flowerVase(6.374,.807,6.629)
 view(2,'Кухня',[6.558,1.448,2.89,5.941,1.181,4.949,78])
}
