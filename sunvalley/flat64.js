// Луговые оттенки, деревянная обшивка и детский уголок у эркера.
function furnish64({view,pi,pine,oak,linen,walnut,milk,clay,sage,box,rail,
 juniorBed,childBed,dollhouse,blocks,rug,doubleBed,print,landscape,book,pot,paperLight,
 chair,plate,cup,pedestalTable,banquette,flowerVase,tieredPendant}){
 doubleBed(.9,sage,2.685)
 for(let j=0;j<11;j++)box(oak,.029,.639,2.837+j*.287,.051,1.271,.279)
 box(walnut,.05,1.281,4.274,.083,.046,3.166)
 landscape(.906,1.914,2.667,1.316,.836,0,false)
 paperLight(1.58,3.012,1.747,.128)
 rug(1.31,4.42,2.31,3.444)
 juniorBed(childBed)
 print(.011,1.447,5.991,.638,.833,pi/2,'kite')
 // Книжки и кубики на глубоком подоконнике.
 for(let j=0;j<3;j++)book(j+4,.524,.624+j*.046,7.042,.046,.278,.201,pi+.11*j,pi/2)
 paperLight(.724,7.163,1.877,.188)
 dollhouse(1.044,7.084)
 blocks(1.568,7.039,.6)
 view(8,'Домик',[1.896,1.133,6.023,1.09,.858,7.012,55])
 view(4,'Детский уголок',[2.432,1.325,4.518,.862,.795,6.026,70])
 view(3,'Спальня',[2.214,1.414,6.204,.964,1.106,3.02,71])
 banquette(3.176,4.424,sage)
 pedestalTable(3.711,4.424,.626,1.26)
 chair(3.731,5.28,1,linen)
 for(const d of [-1,1]){
  plate(3.59,.792,4.35+d*.298,.125)
  cup(pine,3.884,.78,4.35+d*.273,.041,.084)
 }
 plate(3.824,.792,4.869,.133)
 cup(clay,3.541,.78,4.89,.043,.082)
 flowerVase(3.744,.78,4.326)
 tieredPendant(3.71,4.438)
 for(let j=0;j<2;j++)print(2.86,1.756,4.129+j*.586,.531,.738,pi/2,'leaf',j)
 pot(3.421,.737,6.616,.109)
 view(1,'Кухня',[3.137,1.478,1.551,4.515,1.147,3.839,78])
 view(2,'За столом',[4.52,1.425,6.008,3.261,1.163,4.381,72])
}
