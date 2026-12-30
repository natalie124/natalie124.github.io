// № 45. Мастерская у окна, сливовые фасады, кухня с мягкой скамьёй.
function furnish45({box,cylinder,rail,lamp,iron,oak,sage,milk,cream,brass,
 doubleBed,rug,pot,pendant,cup,landscape,easel,paintBrushes,banquette,plate,artistDesk,tripodStool}){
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
 artistDesk(1.17,6.651)
 tripodStool(1.202,5.913)
 easel(1.112,.772,6.775)
 paintBrushes(.659,.772,6.591)
 const paints=[0xa75248,0xda9651,0x7c8947,0x426688,0x794362,0x463430]
 box(cream,1.553,.791,6.503,.267,.035,.147)
 paints.forEach((color,i)=>cylinder(color,1.553+(i%3-1)*.078,.812,6.468+.07*Math.floor(i/3),.029,.008,.029))
 pot(2.18,.6,7.015,.094)
 // Кухня. Скамья вдоль стены оставляет проход к балкону.
 banquette(3.101,4.093)
 landscape(2.822,1.814,4.093,1.244,.817,Math.PI/2,false)
 box(oak,3.717,.746,4.093,.74,.063,1.33)
 for(const d of [-1,1]){
  cylinder(iron,3.744,.36,4.093+d*.441,.045,.72,.045)
  cylinder(iron,3.744,.027,4.093+d*.441,.201,.04,.201)
  plate(3.604,.788,4.093+d*.336,.143,.019)
  cup(sage,3.864,.778,4.093+d*.349,.042,.087)
 }
 pendant(3.703,4.093,1.843,.239)
 pot(3.761,.778,4.093,.08)
 pot(3.86,.66,6.626,.081)
}
