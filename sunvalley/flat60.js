// Современная классика. Стеновые молдинги, домашняя библиотека и латунные подвесы.
function furnish60({view,pi,sage,linen,clay,brass,walnut,milk,box,rail,
 doubleBed,rug,bookcase,landscape,roundTable,sideChair,cup,plate,flowerVase,tieredPendant,glow,pot}){
 doubleBed(.986,sage)
 rug(1.414,4.359,2.441,2.801)
 for(let i=0;i<3;i++){
  const z=3.329+i*1.274
  for(const s of [-1,1]){
   box(linen,.018,1.51,z+s*.562,.035,2.568,.032)
   box(linen,.018,1.51+s*1.268,z,.035,.032,1.134)
  }
 }
 landscape(.964,2.012,2.665,1.274,.824,0,true)
 for(const d of [-1,1]){
  const x=.989+d*.717
  rail(brass,[x,3,3],[x,1.755,3],.009)
  glow(0xffe6b6,x,1.688,3,.119,.119,.119)
 }
 bookcase(.208,5.736)
 view(2,'Библиотека',[1.884,1.424,5.072,.319,1.353,5.66,71])
 const x=4.281,z=5.781
 roundTable(x,z,.508,{leg:walnut})
 for(const d of [-1,1]){
  sideChair(x+d*.733,z,d,clay)
  plate(x+d*.287,.811,z,.138)
  cup(sage,x+d*.178,.801,z+.212,.047,.082)
 }
 flowerVase(x,.801,z-.074)
 tieredPendant(x,z)
 pot(4.866,.601,7.084,.125)
 landscape(3.058,1.861,4.684,1.14,.947,pi/2,false)
}
