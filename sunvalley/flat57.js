// Семья с двумя школьниками. У каждого своё место у окна и свой ящик.
function furnish57({view,pi,sage,pine,milk,clay,walnut,oak,linen,
 box,rug,coast,print,book,blocks,bunkBed,childBed,deskChair,paintBrushes,
 headboardShelf,lowBed,fridge,banquette,chair,plate,cup,pedestalTable,pendant,paperLight,pot}){
 bunkBed(childBed)
 rug(1.353,4.486,2.19,2.88)
 blocks(1.561,3.957)
 print(.024,2.37,3.861,1.099,.51,pi/2,'kite')
 paperLight(1.79,4.49,2.441,.216)
 box(oak,1.276,.724,6.724,2.174,.052,.721)
 for(const x of [.238,1.278,2.312])box(walnut,x,.349,6.508,.051,.698,.246)
 for(const d of [-1,1]){
  const x=1.276+.521*d
  deskChair(x,6.023,d>0?sage:clay)
  box(milk,x,.754,6.573,.289,.007,.205)
  for(let j=0;j<3;j++)book(2+j+(d>0?4:0),x-.183,.769+j*.038,6.882,.038,.251,.177,pi+.05*j,pi/2)
  paintBrushes(x+.22,.75,6.805)
 }
 view(3,'Детская',[2.142,1.326,5.727,.74,1.039,3.77,77])
 view(7,'Уроки',[1.728,1.336,4.756,1.23,1.026,6.699,78])
 const x=3.508,z=3.256
 headboardShelf(x,z)
 lowBed(x,z,sage)
 rug(3.885,4.736,2.147,2.694)
 coast(2.659,1.807,4.467,1.272,.877,pi/2)
 paperLight(3.905,4.724,2.457,.248)
 view(0,'Прихожая',[3.88,1.423,.946,4.465,1.281,3.67,79])
 view(1,'Спальня',[4.242,1.419,6.166,3.521,1.168,3.566,73])
 view(5,'У окна',[4.638,1.327,3.43,3.66,1.073,6.532,75])
 fridge(7.371,5.513,linen,{body:oak,w:.632,d:.648,door:.036})
 banquette(5.529,4.467,pine)
 pedestalTable(6.025,4.467,.606,1.383)
 for(const d of [-1,1]){
  chair(6.069,4.467+d*.892,d,clay)
  plate(6.069,.791,4.467+d*.517,.134)
  plate(5.909,.791,4.467+d*.174,.134)
  for(const v of [.178,.48])cup(pine,6.235,.78,4.467+d*v,.044,.091)
  pendant(6.04,4.467+d*.373,1.934,.167)
 }
 coast(5.221,1.839,4.477,1.225,.81,pi/2)
 pot(6.184,.807,6.627,.095)
 view(2,'Семейный стол',[6.628,1.528,2.873,5.867,1.126,4.738,79])
}
