// Лофт. Кирпичная стена, чёрная сталь и верстак для эскизов у окна.
function furnish62({view,pi,sage,pine,iron,linen,oak,walnut,clay,milk,box,
 sideWardrobe,hallRack,brickWall,platformBed,rug,art,print,sideChair,paintBrushes,
 pendant,plate,cup,trestle,pot,chair,book,flowerVase}){
 // Неглубокий шкаф с раздвижными дверцами и торцевой штангой.
 sideWardrobe(5.914,1.98,sage,-1,.30)
 hallRack(6.07,1.124)
 brickWall()
 platformBed(.988,clay)
 rug(1.419,4.214,2.495,2.86)
 for(const d of [-1,1]){
  print(.988+d*.363,1.784,2.679,.657,.961,0,'line',d+1)
  pendant(.988+d*.756,3.022,1.546,.128)
 }
 trestle(.344,5.729,.61,1.205,.769)
 sideChair(.932,5.743,1,sage)
 paintBrushes(.195,.769,6.136)
 for(let i=0;i<4;i++)book(i+11,.33,.79+i*.042,5.338,.042,.274,.189,pi/2+.043*i,pi/2)
 box(milk,.384,.772,5.718,.342,.005,.477,0,.114)
 for(let j=0;j<4;j++)box([sage,pine,clay,iron][j],.522,.779,5.994+j*.024,.184,.011,.013,0,.03)
 print(.017,1.571,5.691,.804,.79,pi/2,'photo',4)
 view(4,'Эскизы',[1.956,1.393,5.204,.378,1.027,5.761,66])
 trestle(3.632,4.731,.941,1.316)
 for(const d of [-1,1]){
  chair(3.633,4.731+d*.849,d,clay)
  plate(3.633,.79,4.731+d*.379,.134)
  cup(pine,3.921,.78,4.731+d*.284,.049,.103)
  pendant(3.636,4.731+d*.367,1.842,.193)
 }
 pot(3.635,.78,4.731,.079)
 art(2.901,1.765,4.723,pi/2,1.397,.966)
 flowerVase(4.668,.601,7.107)
 view(2,'Обеденная зона',[5.013,1.457,6.121,3.43,1.214,4.721,76])
}
