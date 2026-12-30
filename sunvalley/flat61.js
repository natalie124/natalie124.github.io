// Парижская квартира с винтажной консолью и маленьким столиком у окна.
function furnish61({view,pi,sage,pine,brass,oak,linen,clay,box,rail,
 doubleBed,rug,print,vanity,flowerVase,paperLight,breakfast,pendant,pot}){
 doubleBed(.858,sage)
 rug(1.268,4.246,2.32,2.779)
 for(let j=0;j<7;j++)box(oak,.093+.251*j,.739,2.674,.031,1.474,.038)
 box(oak,.854,1.49,2.677,1.583,.043,.047)
 for(const d of [-1,1]){
  print(.862+d*.303,2.029,2.661,.548,.718,0,'photo',d+3)
  paperLight(.861+d*.703,3.071,1.808,.132)
 }
 const reflect=vanity(.261,5.701,sage)
 flowerVase(1.239,.601,7.054)
 view(2,'У зеркала',[1.88,1.427,5.296,.391,1.176,5.678,68])
 breakfast(3.571,4.221,.454,sage)
 flowerVase(3.571,.802,4.221)
 pendant(3.571,4.221,1.863,.228)
 for(const [z,y,w,h,i] of [[3.941,1.812,.615,.781,5],[4.556,1.976,.462,.452,1],[4.556,1.422,.46,.522,3]])
  print(2.811,y,z,w,h,pi/2,'photo',i)
 pot(3.86,.661,6.618,.108)
 view(4,'Бистро',[4.65,1.464,5.592,3.051,1.165,4.023,72])
 return {reflect}
}
