// № 48. Спальня-библиотека и кухня с полуостровом.
function furnish48({book,compactPlan,box,soft,cylinder,rail,lamp,panel,pi,oak,walnut,brass,iron,
 sage,linen,milk,pine,clay,balcony,bayWindow,chair,pendant,cup,pot,art}){
 compactPlan(2.802,.962,1.379,linen)
 bayWindow(0,2.802)
 balcony(2.802,5.46,2.828,5.437,.71)
 // Мягкий подоконник, лампа и открытая книга.
 soft(sage,1.058,.671,7.058,1.723,.141,.641)
 soft(linen,.414,.942,7.113,.323,.439,.481,0,.164)
 soft(clay,1.696,.937,7.208,.413,.416,.235,0,-.267)
 for(const d of [-1,1]){
  box(walnut,1.064+d*.102,.761,6.997,.208,.021,.261,d*.127)
  box(milk,1.064+d*.101,.779,6.997,.201,.026,.25,d*.127)
  for(let i=0;i<14;i++)box(0x967457,1.064+d*.102,.794,6.896+i*.015,.143,.002,.003,d*.127)
 }
 // Лента выходит из сгиба и свисает через край сиденья.
 box(clay,1.064,.781,6.879,.012,.002,.219)
 box(clay,1.064,.761,6.76,.012,.046,.002,0,0,.48)
 box(clay,1.064,.74,6.739,.012,.002,.024)
 box(clay,1.064,.689,6.727,.012,.104,.002)
 pendant(.454,6.986,1.757,.14)
 // Книжный стеллаж вдоль стены за изножьем.
 const z=5.712
 let title=0
 for(const d of [-1,1])box(walnut,.167,1.217,z+d*.513,.33,2.434,.036)
 for(let j=0;j<=6;j++){
  const h=.086+j*.387
  box(oak,.17,h,z,.331,.039,.99)
  if(j===6)break
  // На двух полках оставлены места для цветка и стопки альбомов.
  const base=h+.0195,limit=j===2||j===4?.002:.476
  let edge=-.474
  for(let k=0;k<26;k++){
   const id=29*j+k,w=.021+.003*((id*17+j)%11)
   const height=.192+.012*((id*7+j)%10),depth=.145+height*.23
   const lean=edge+w+.115>limit && j%2 ? -.21 : 0
   if(edge+w+Math.abs(lean)*height>limit)break
   const span=w*Math.cos(lean)-height*Math.sin(lean)
   const y=base+(height*Math.cos(lean)-w*Math.sin(lean))/2
   const printed=k%4===1 && title<32
   book(printed?title++:id,.18+.013*Math.cos(id*4),y,z+edge+span/2,w,height,depth,pi/2,lean,printed)
   edge+=span+.002
   if(lean)break
  }
  if(j===2)pot(.185,base,z+.239,.073)
  if(j===4)for(let i=0;i<5;i++)
   book(title++,.175,base+.022+i*.044,z+.228,.044,.33-i*.018,.21-i*.006,pi/2+.043*Math.sin(i*4),pi/2)

 }
 art(.968,2.021,2.66,0,1.299,.791)
 // Обеденная стойка с реечной опорой. Свободный проход справа.
 const x=3.504,v=5.039
 box(oak,x,.752,v,1.292,.061,.753)
 for(const u of [2.911,4.018]){
  for(let k=-3;k<=3;k++)box(walnut,u,.361,v+k*.073,.06,.722,.046)
  box(iron,u,.024,v,.087,.048,.533)
 }
 for(const d of [-1,1]){
  chair(3.521,v+d*.641,d,sage)
  cylinder(milk,3.521,.794,v+d*.199,.139,.021,.139)
  cup(clay,3.781,.783,v+d*.136,.045,.097)
  pendant(x+d*.31,v,1.886,.142)
 }
 pot(3.089,.783,v,.079)
 pot(3.58,.737,6.626,.085)
 // Ночное море над столом.
 panel(2.86,1.696,v,1.334,1.03,pi/2,c=>{
  c.fillStyle='#624130';c.fillRect(0,0,1.334,1.03)
  c.fillStyle='#fff1d6';c.fillRect(.019,.019,1.296,.992)
  const sky=c.createLinearGradient(0,0,0,.609)
  sky.addColorStop(0,'#213450');sky.addColorStop(1,'#e9ab88')
  c.fillStyle=sky;c.fillRect(.076,.075,1.182,.88)
  c.fillStyle='#ffe8b4';c.beginPath();c.arc(.885,.379,.122,0,2*pi);c.fill()
  c.fillStyle='#304b60';c.fillRect(.076,.572,1.182,.383)
  for(let j=0;j<34;j++){
   c.fillStyle=j%3?'#ffdc98':'#e7ad85'
   c.fillRect(.858+.046*Math.sin(j*4)-j*.002,.578+j*.011,.06+j*.003,.005)
  }
  c.fillStyle='#1c3444'
  for(let i=0;i<90;i++)c.fillRect(.076+i*.008,.582-.178*(1-i/90)+.031*Math.sin(i*.127),.009,.233)
 })
 return {labels:['Прихожая','Кухня','За столом','Спальня','Библиотека','Санузел','Балкон','Вход'],
  views:[[2.486,1.51,.628,3.5,1.228,3.86,77],[3.309,1.53,2.42,4.485,1.121,4.524,81],
   [4.687,1.415,6.134,3.397,1.12,4.982,73],[2.159,1.423,6.151,.951,1.135,2.982,72],
   [1.974,1.413,4.973,.756,1.119,6.451,77],[1.57,1.45,1.91,.31,1.12,1.18,84],
   [4.723,1.5,7.19,3.32,.904,9.86,73],[3.59,1.42,2.22,2.799,1.22,.16,75]],
  lights:[[.84,1.32],[2.78,1.39],[4.47,2.48],[3.599,4.97],[4.1,6.44],[1.381,3.94],[1.35,6.75]]}
}
