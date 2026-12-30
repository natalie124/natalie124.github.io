// Зимний сад на подоконнике и полка для рассады.
function furnish53({view,pi,sage,pine,linen,oak,rail,box,cylinder,plantStand,pot,
 hangingPot,flowerVase,rug,doubleBed,print,pendant,breakfast,book}){
 doubleBed(.849,sage)
 rug(1.277,4.252,2.334,2.697)
 for(let i=0;i<3;i++)print(.374+i*.496,1.975,2.665,.443,.661,0,'leaf',i)
 pendant(1.92,3.013,1.787,.133)
 plantStand(.259,5.736)
 for(let j=0;j<4;j++){
  const y=.175+j*.535
  for(const d of [-1,1]){
   if(j===1&&d===1){
    for(let k=0;k<3;k++)book(12+k,.259,y+.02+.04*k,5.978,.04,.311,.205,pi/2,pi/2)
   }else pot(.268,y,5.736+d*.233,.088+.021*((j+d+1)%3))
  }
 }
 for(let j=0;j<4;j++)pot(.423+j*.45,.601,7.051,.121+.027*(j%2))
 hangingPot(.717,6.946,1.973,.146)
 hangingPot(1.561,7.174,2.188,.116)
 // Лейка с длинным носиком и дугой ручки.
 cylinder(pine,1.097,.698,6.816,.094,.194,.094)
 rail(pine,[1.167,.664,6.816],[1.36,.843,6.816],.013)
 for(let j=0;j<14;j++){
  const p=t=>[1.097+.09*Math.cos(t),.776+.132*Math.sin(t),6.816]
  rail(oak,p(pi*j/14),p(pi*(j+1)/14),.009)
 }
 view(2,'Зимний сад',[1.954,1.387,5.108,.933,1.333,6.939,78])
 view(1,'Спальня',[2.063,1.435,6.031,.814,1.152,3.368,74])
 breakfast(3.579,4.189,.459,linen)
 flowerVase(3.579,.802,4.189)
 pendant(3.579,4.189,1.865,.226)
 for(let j=0;j<2;j++){
  const y=1.557+j*.536
  box(oak,2.93,y,4.188,.227,.033,1.275)
  for(const d of [-1,1])pot(2.947,y+.018,4.188+d*.31,.091+.019*j)
 }
 pot(3.883,.661,6.622,.087)
 view(4,'У стола',[4.628,1.441,5.37,3.042,1.378,4.097,77])
}
