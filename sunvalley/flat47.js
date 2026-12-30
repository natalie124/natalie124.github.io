// № 47. Угловая квартира путешественника с рабочим окном в торце.
function furnish47({rug,doubleBed,box,soft,panel,pi,walnut,iron,brass,sage,
 milk,pine,chair,pendant,cup,pot,art,roundTable,wideLaptop,plate,sideDesk}){
 rug(1.45,4.22,2.65,2.73)
 doubleBed(.931,sage)
 for(const d of [-1,1])pendant(.931+d*.71,2.99,1.72,.101)
 sideDesk(2.626,-2.23)
 wideLaptop(2.57,.769,-2.23)
 cup(milk,2.528,.769,-2.59,.049,.105)
 pot(2.68,.769,-1.74,.081)
 roundTable(.63,-2.4,.408,{top:.749,thickness:.054,post:.062,height:.718,center:.384,foot:.27,bottom:.027,base:.049})
 for(const d of [-1,1]){
  chair(.63,-2.4+d*.601,d,pine)
  plate(.63,.788,-2.4+d*.214,.145,.021)
  cup(sage,.837,.777,-2.4+d*.14,.046,.097)
 }
 pendant(.63,-2.4,1.964,.246)
 art(.013,1.52,-2.4,pi/2,.919,1.091)
 // Три горных перевала на рассвете.
 for(let k=0;k<3;k++)panel(.956+(k-1)*.548,2.043,2.659,.517,.814,0,c=>{
  c.fillStyle='#443025';c.fillRect(0,0,.517,.814)
  c.fillStyle='#fff5dc';c.fillRect(.014,.014,.489,.786)
  c.fillStyle=['#e9af72','#f3ce88','#df8f69'][k];c.fillRect(.044,.044,.429,.702)
  c.fillStyle='#fff3c5';c.beginPath();c.arc(.162+k*.097,.33-k*.067,.089,0,pi*2);c.fill()
  for(let j=0;j<4;j++){
   c.fillStyle=['#be7351','#825047','#405654','#1d3237'][j]
   c.beginPath();c.moveTo(.044,.746)
   for(let i=0;i<=32;i++){
    const u=k+i/32
    c.lineTo(.044+.429*i/32,.361+j*.089+.064*Math.sin(5*u+j*4)+.023*Math.sin(u*13+j)+.009*Math.sin(i*2))
   }
   c.lineTo(.473,.746);c.fill()
  }
 })
 // Сундуки у изножья и кожаные ремни.
 for(let j=0;j<2;j++){
  const x=.583,z=5.552,w=.952-j*.19
  soft(j?0x915534:pine,x,.155+j*.287,z,w,.28,.49)
  for(const d of [-1,1]){
   box(walnut,x+d*w*.3,.295+j*.287,z,.048,.012,.47)
   box(walnut,x+d*w*.3,.152+j*.287,z+.242,.047,.232,.011)
   box(brass,x+d*w*.3,.181+j*.287,z+.25,.056,.038,.011)
  }
  box(iron,x,.16+j*.287,z+.266,.168,.028,.041)
 }
 pot(.73,.731,6.626,.084)
}
