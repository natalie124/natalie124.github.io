// Вечером из гостиной виден аквариум, рядом с родителями спит малыш.
function furnish35({view,aquarium,pi,oak,linen,sage,pine,box,wardrobe,doubleBed,cot,childBed,
 paperLight,rug,coast,print,pot,sofa,ribbedTable,openBook,trestle,chair,cup,plate,
 pendant}){
 wardrobe(1.91,2,linen)
 doubleBed(.849,sage)
 rug(1.329,4.376,2.37,2.822)
 coast(.883,1.977,2.665,1.348,.794,0)
 cot(childBed)
 print(.017,1.771,5.687,.819,.947,pi/2,'kite')
 paperLight(1.493,5.626,2.241,.174)
 view(3,'Спальня',[2.145,1.434,6.179,1.075,1.167,3.243,72])
 view(4,'У кроватки',[2.031,1.354,4.551,.613,.972,5.879,74])
 box(linen,7.515,.665,4.474,.723,1.33,.044)
 box(oak,7.515,1.337,4.474,.729,.014,.048)
 sofa(7.302,5.435,sage,2)
 rug(6.154,5.355,2.81,2.277)
 ribbedTable(6.046,5.478,.394)
 openBook(6.046,.497,5.478)
 coast(7.86,1.895,5.433,1.413,.823,-pi/2)
 aquarium()
 view(1,'Гостиная',[3.745,1.476,3.457,6.039,1.216,5.48,77])
 view(8,'Аквариум',[4.479,1.327,5.151,3.036,1.326,4.823,56])
 trestle(5.21,2.381,1.506,.801)
 for(const d of [-1,1])for(const s of [-1,1]){
  const x=5.21+d*.37
  chair(x,2.381+s*.574,s,linen)
  plate(x,.791,2.381+s*.205,.125)
  cup(pine,x+.19*d,.78,2.381+s*.154,.044,.088)
 }
 pot(5.209,.78,2.382,.075)
 pendant(5.21,2.381,1.877,.241)
 view(2,'Кухня',[3.679,1.429,3.967,6.258,1.156,2.106,74])
}
