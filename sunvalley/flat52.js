// Уютный дом для двоих. Семейные альбомы и старые часы на комоде.
function furnish52({view,pi,sage,milk,linen,walnut,pine,brass,oak,box,cylinder,rail,book,
 doubleBed,credenza,rug,print,pendant,breakfast,flowerVase,landscape,tieredPendant}){
 doubleBed(.912,sage)
 rug(1.337,4.208,2.476,2.789)
 landscape(.936,2.012,2.662,1.376,.83,0,true)
 for(const d of [-1,1])pendant(.917+d*.695,3.072,1.686,.122)
 credenza(.23,5.675,1.195,walnut)
 for(let i=0;i<3;i++)book(11+i,.223,.674+i*.056,5.958,.056,.305,.218,pi/2+.034*i,pi/2)
 box(walnut,.226,.676,5.44,.184,.06,.454)
 box(walnut,.226,.818,5.44,.156,.241,.389)
 for(const [x,r,c] of [[.226,.194,walnut],[.315,.164,brass],[.331,.148,milk]])
  cylinder(c,x,.936,5.44,r,x===.226?.155:.022,r,pi/2)
 for(let j=0;j<12;j++){
  const a=j*pi/6
  cylinder(walnut,.346,.936+.129*Math.cos(a),5.44+.129*Math.sin(a),.008,.008,.008,pi/2)
 }
 for(const [y,z] of [[.086,-.067],[.061,.05]])rail(pine,[.352,.936,5.44],[.352,.936+y,5.44+z],.006)
 print(.014,1.712,5.664,.792,.774,pi/2,'photo',1)
 view(2,'У комода',[1.547,1.344,5.202,.203,1.086,5.614,58])
 breakfast(3.818,4.509,.448,sage)
 flowerVase(3.818,.802,4.509)
 tieredPendant(3.818,4.509)
 print(3.071,1.731,4.507,.884,.947,pi/2,'leaf')
 flowerVase(4.861,.601,7.164)
 view(4,'Эркер',[4.431,1.464,3.717,4.163,1.189,6.889,73])
}
