// Побережье. Светлый камень, синий текстиль и низкая скамья у окна.
function furnish58({view,pi,sage,linen,clay,pine,milk,oak,brass,box,rail,
 lowBed,sideWardrobe,rug,coast,readingSeat,breakfast,print,paperLight,pot,flowerVase,hangingPot}){
 lowBed(.878,2.709,sage)
 sideWardrobe(.295,5.794,linen)
 rug(1.387,4.337,2.499,2.806)
 box(oak,.91,2.035,2.673,1.327,.837,.03)
 coast(.91,2.035,2.691,1.255,.765,0)
 pot(1.23,.747,6.61,.093)
 view(2,'К морю',[2.046,1.38,4.478,1.142,1.26,6.764,71])
 breakfast(3.533,4.274,.451,sage)
 paperLight(3.533,4.274,1.977,.285)
 flowerVase(3.533,.802,4.274)
 // Набор расписных тарелок на белой стене.
 for(const [z,y,r] of [[4.05,1.899,.23],[4.477,1.646,.163],[4.026,1.389,.143],[4.683,2.026,.121]]){
  for(const [f,c] of [[1,pine],[.94,milk],[.76,sage],[.706,milk],[.39,clay]])
   rail(c,[2.886,y,z],[2.928-.031*f,y,z],r*f)
 }
 readingSeat(4.319,7.054,sage)
 hangingPot(4.999,7.178,1.991,.115)
 view(4,'Солнечный эркер',[3.791,1.412,4.953,4.369,1.048,6.989,77])
}
