// № 45. Мастерская у окна, сливовые фасады, кухня с мягкой скамьёй.
function furnish45({vessel,box,cylinder,rail,lamp,panel,soft,iron,oak,walnut,sage,linen,milk,cream,brass,
 partition,wardrobe,doubleBed,rug,pot,pendant,cup,kitchen,balcony,bayWindow}){
 partition(0,2.75,2.178,2.6)
 partition(2.75,5.72,3.43,1.78)
 box(cream,2.75,1.5,4.31,.106,3,5.06)
 for(const d of [-1,1])box(walnut,2.75+d*.061,.059,4.31,.022,.118,5.06)
 wardrobe(3.306,4,sage)
 bayWindow(0,2.75)
 balcony(2.75,5.72,2.76,5.703,.634)
 // Пастельный пейзаж на холсте и на небольшом этюде у окна.
 function landscape(x,y,z,w,h,angle,evening){
  panel(x,y,z,w,h,angle,c=>{
   c.scale(w,h)
   c.fillStyle='#664735';c.fillRect(0,0,1,1)
   c.fillStyle='#fff3d6';c.fillRect(.016,.019,.968,.962)
   c.translate(.063,.074);c.scale(.874,.852)
   const sky=c.createLinearGradient(0,0,0,.73)
   sky.addColorStop(0,evening?'#84678b':'#94afbd');sky.addColorStop(1,'#ffe2ad')
   c.fillStyle=sky;c.fillRect(0,0,1,1)
   c.fillStyle='#fff2be';c.beginPath();c.arc(.685,.37,.108,0,Math.PI*2);c.fill()
   for(let j=0;j<4;j++){
    c.fillStyle=['#bd8b87','#917087','#594e69','#363d54'][j]
    c.beginPath();c.moveTo(0,1)
    for(let i=0;i<=104;i++){
     const t=i/104
     c.lineTo(t,.512+.12*j+.105*Math.sin(6*t+j*3)+.016*Math.sin(t*26+j))
    }
    c.lineTo(1,1);c.fill()
   }
  })
 }
 // Спальня.
 rug(1.225,4.19,2.31,2.706)
 doubleBed(.852,sage)
 landscape(.852,1.992,2.665,1.205,.791,0,true)
 for(const d of [-1,1]){
  const x=.85+d*.708
  rail(brass,[x,3,3.032],[x,1.626,3.032],.008)
  cylinder(brass,x,1.761,3.032,.071,.222,.071)
  cylinder(milk,x,1.609,3.032,.092,.119,.092)
  lamp(0xffdd9a,x,1.544,3.032,.115,.012,.115)
 }
 // Стол в эркере и табурет с проходом справа.
 box(oak,1.17,.745,6.651,1.461,.053,.747)
 for(const d of [-1,1]){
  box(walnut,1.17+d*.66,.361,6.34,.047,.722,.046)
  box(walnut,1.17+d*.66,.66,6.948,.046,.121,.046)
 }
 cylinder(sage,1.202,.467,5.913,.228,.092,.228)
 for(let i=0;i<3;i++){
  const a=i*2*Math.PI/3
  rail(oak,[1.202+.2*Math.cos(a),.013,5.913+.2*Math.sin(a)],[1.202+.142*Math.cos(a),.436,5.913+.142*Math.sin(a)],.017)
 }
 for(const d of [-1,1])rail(walnut,[1.112+d*.229,.772,6.775],[1.112+d*.061,1.5,6.775],.017)
 rail(walnut,[1.112,.772,6.963],[1.112,1.444,6.775],.017)
 box(walnut,1.112,.906,6.747,.549,.031,.109)
 box(linen,1.112,1.177,6.736,.434,.513,.038)
 landscape(1.112,1.177,6.713,.434,.513,Math.PI,false)
 vessel(milk,.659,.772,6.591,.068,.161,.068)
 cylinder(0x584333,.659,.892,6.591,.058,.005,.058)
 for(let i=0;i<6;i++){
  const dx=(i-2.5)*.026,y=1.082+.051*Math.sin(8*i)
  rail(walnut,[.659,.849,6.591],[.659+dx,y,6.591+.02*Math.cos(i)],.006)
  cylinder(iron,.659+dx,y,6.591+.02*Math.cos(i),.01,.044,.01)
  cylinder(i%2?sage:walnut,.659+dx,y+.041,6.591+.02*Math.cos(i),.009,.041,.009)
 }
 const paints=[0xa75248,0xda9651,0x7c8947,0x426688,0x794362,0x463430]
 box(cream,1.553,.791,6.503,.267,.035,.147)
 paints.forEach((color,i)=>cylinder(color,1.553+(i%3-1)*.078,.812,6.468+.07*Math.floor(i/3),.029,.008,.029))
 pot(2.18,.6,7.015,.094)
 // Кухня. Скамья вдоль стены оставляет проход к балкону.
 kitchen(2.591,5,linen)
 box(iron,5.352,1.119,2.199,.703,2.238,.705)
 for(const [y,h] of [[.4,.692],[1.488,1.466]])box(sage,4.985,y,2.199,.038,h,.687)
 box(walnut,3.101,.192,4.093,.55,.38,1.729)
 soft(sage,3.122,.443,4.093,.557,.141,1.733)
 soft(sage,2.904,.758,4.093,.178,.766,1.738)
 for(const d of [-1,1])soft(d<0?milk:linen,3.069,.694,4.093+d*.556,.206,.403,.409,.177)
 landscape(2.822,1.814,4.093,1.244,.817,Math.PI/2,false)
 box(oak,3.717,.746,4.093,.74,.063,1.33)
 for(const d of [-1,1]){
  cylinder(iron,3.744,.36,4.093+d*.441,.045,.72,.045)
  cylinder(iron,3.744,.027,4.093+d*.441,.201,.04,.201)
  cylinder(milk,3.604,.788,4.093+d*.336,.143,.019,.143)
  cup(sage,3.864,.778,4.093+d*.349,.042,.087)
 }
 pendant(3.703,4.093,1.843,.239)
 pot(3.761,.778,4.093,.08)
 pot(3.58,.66,6.626,.081)
 return {
  labels:['Прихожая','Спальня','Мастерская','Кухня','У стола','Санузел','Балкон','Вход'],
  views:[[2.604,1.466,.629,3.04,1.278,3.325,81],[2.069,1.433,5.984,.976,1.094,3.197,73],
   [1.933,1.367,5.329,1.103,1.084,6.712,67],[3.501,1.472,2.231,4.026,1.142,4.49,76],
   [4.61,1.384,5.566,3.221,1.122,4.013,72],[1.57,1.45,1.91,.31,1.12,1.18,84],
   [4.926,1.473,7.193,6.324,.93,9.12,73],[3.87,1.403,1.61,2.692,1.091,.092,78]],
  lights:[[.78,1.223],[2.954,1.234],[1.336,4.124],[1.124,6.471],[4.31,2.712],[3.81,4.139],[4.341,6.34]]
 }
}
