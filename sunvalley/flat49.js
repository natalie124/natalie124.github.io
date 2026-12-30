// Детская в эркере, гостиная с диваном-кроватью.
function furnish49({view,fridge,houseBed,windowDesk,deskChair,paintBrushes,sideWardrobe,sofaBed,
 print,box,cylinder,rail,oak,walnut,pi,milk,sage,pine,clay,linen,brass,book,rug,
 pendant,paperLight,pot,banquette,pedestalTable,chair,plate,cup,landscape}){
 houseBed(.635,2.825)
 rug(1.31,4.62,2.31,2.927)
 sideWardrobe(.291,5.742)
 windowDesk(1.5,6.728,1.13,.686)
 deskChair(1.618,6.181,clay)
 paintBrushes(1.927,.75,6.71)
 box(milk,1.453,.754,6.572,.354,.006,.244)
 for(let j=0;j<4;j++)box([sage,clay,linen,pine][j],1.747+j*.027,.759,6.588,.012,.013,.167,0,.19)
 print(.015,1.658,4.167,1.31,1.177,pi/2,'kite')
 paperLight(1.741,4.522,2.338,.263)
 // Железная дорога на ковре, локомотив и два вагончика.
 for(const d of [-1,1])rail(walnut,[1.548+d*.049,.042,4.011],[1.548+d*.049,.042,5.099],.007)
 for(let j=0;j<10;j++)box(oak,1.548,.034,4.044+.114*j,.161,.014,.023)
 for(let j=0;j<3;j++){
  const z=4.238+j*.221
  box([clay,sage,linen][j],1.548,.132,z,.119,.098,.19)
  for(const d of [-1,1])for(const s of [-1,1])cylinder(pine,1.548+s*.062,.081,z+d*.059,.034,.021,.034,pi/2)
 }
 cylinder(brass,1.548,.221,4.178,.031,.082,.031)
 box(oak,1.548,.226,4.281,.122,.09,.085)
 view(3,'Детская',[2.118,1.376,5.906,.866,1.058,3.914,74])
 view(7,'Уроки',[1.966,1.283,4.85,1.353,.963,6.645,71])
 sofaBed(4.604,4.385)
 rug(3.994,4.416,1.95,2.917)
 landscape(5.098,1.922,4.39,1.39,.93,-pi/2,true)
 // Неглубокие навесные полки оставляют свободное место перед диваном.
 for(let j=0;j<2;j++){
  const y=1.362+j*.512
  box(oak,2.763,y,4.48,.224,.038,1.446)
  for(let i=0;i<6;i++)book(i+13*j,2.754,y+.158,4.31+.052*i,.052,.278,.173,pi/2)
  pot(2.766,y+.02,4.91,.087)
 }
 pendant(3.825,4.451,2.305,.28)
 fridge(7.371,5.513,linen,{body:oak,w:.632,d:.648,door:.036})
 banquette(5.515,4.558)
 pedestalTable(6.047,4.558,.613,1.372)
 chair(6.063,5.482,1,clay)
 for(const d of [-1,1]){
  plate(5.929,.791,4.558+d*.338,.136)
  cup(pine,6.211,.78,4.558+d*.189,.047,.097)
 }
 plate(6.207,.791,5.09,.103)
 cup(clay,6.272,.78,4.912,.043,.084)
 pendant(6.047,4.559,1.954,.24)
 print(5.223,1.879,4.556,.871,.747,pi/2,'kite')
 view(2,'Кухня',[6.558,1.448,2.89,5.941,1.181,4.949,78])
}
