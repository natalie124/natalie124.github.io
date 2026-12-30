// Детская в эркере, спальня родителей с выходом на балкон.
function furnish49({view,fridge,houseBed,windowDesk,deskChair,paintBrushes,sideWardrobe,doubleBed,headboardShelf,
 print,box,cylinder,rail,oak,walnut,pi,milk,sage,pine,clay,linen,brass,rug,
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
 // Изголовье с полками отделяет спальное место от входа.
 // Вдоль правой стены остаётся проход от двери до балкона.
 const bedX=3.519,head=3.244
 headboardShelf(bedX,head)
 doubleBed(bedX,sage,head)
 rug(3.862,4.797,2.245,2.452)
 landscape(2.666,1.899,4.618,1.324,.884,pi/2,true)
 paperLight(4.496,3.56,1.824,.142)
 pendant(3.847,4.824,2.388,.264)
 view(0,'Прихожая',[3.93,1.48,.88,4.52,1.22,3.10,78])
 view(1,'Спальня',[4.067,1.44,6.185,3.57,1.15,3.414,71])
 view(5,'У окна',[4.674,1.43,3.357,3.701,1.186,6.45,78])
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
