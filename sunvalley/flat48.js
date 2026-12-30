// № 48. Спальня-библиотека и кухня с полуостровом.
function furnish48({rug,doubleBed,panel,pi,sage,clay,chair,pendant,cup,pot,art,bookcase,
 openBook,plate,readingSeat,slattedTable}){
 rug(1.401,4.22,2.802-.24,2.73)
 doubleBed(.962,sage)
 for(const d of [-1,1])pendant(.962+d*.71,2.99,1.72,.101)
 // Мягкий подоконник, лампа и открытая книга.
 readingSeat(1.058,7.058)
 openBook(1.064,.761,6.997)
 pendant(.454,6.986,1.757,.14)
 // Книжный стеллаж вдоль стены за изножьем.
 bookcase(.17,5.712)
 art(.968,2.021,2.66,0,1.299,.791)
 // Обеденная стойка с реечной опорой. Свободный проход справа.
 const x=3.504,v=5.039
 slattedTable(x,v)
 for(const d of [-1,1]){
  chair(3.521,v+d*.641,d,sage)
  plate(3.521,.794,v+d*.199,.139,.021)
  cup(clay,3.781,.783,v+d*.136,.045,.097)
  pendant(x+d*.31,v,1.886,.142)
 }
 pot(3.089,.783,v,.079)
 pot(3.45,.737,6.626,.085)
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
}
