// № 46. Бирюзовая кухня-гостиная и спальня с туалетным столиком.
function furnish46({doubleBed,rug,box,rail,cylinder,pi,oak,brass,iron,sage,
 linen,pendant,pot,cup,art,vanity,plate,diningSofa,paddedStool}){
 // Проход в спальню из кухни-гостиной.
 rug(1.42,4.22,2.6,2.73)
 doubleBed(.98,sage)
 for(const d of [-1,1])pendant(.98+d*.71,2.99,1.72,.101)
 // Диван с двумя сиденьями и пара задвигаемых табуретов.
 const z=5.24
 diningSofa(3.29,z)
 for(const d of [-1,1]){
  const v=z+d*.394
  cylinder(iron,3.997,.03,v,.198,.051,.198)
  cylinder(brass,3.997,.39,v,.052,.72,.052)
  for(const a of [-1,1]){
   plate(3.997+a*.204,.79,v,.145,.018)
   cylinder(linen,3.997+a*.204,.8,v,.102,.005,.102)
   const u=3.997+a*.204
   rail(brass,[u+a*.092,.788,v+.18],[u-a*.062,.788,v+.18],.006)
   cylinder(brass,u-a*.077,.787,v+.18,.019,.008,.019)
  }
  paddedStool(4.375,v)
  pendant(3.998,v,1.995,.185)
 }
 box(oak,3.997,.753,z,.798,.055,1.59)
 pot(3.998,.781,z,.061)
 for(const d of [-1,1])cup(sage,4.002,.781,z+d*.597,.046,.104)
 art(2.897,1.919,z,pi/2,1.29,.868)
 pot(4.36,.601,7.15,.085)
 // Низкая консоль у левой стены, отражение в латунной раме.
 art(.979,2.05,2.661,0,1.31,.758)
 const reflect=vanity(.255,5.85)
 return {reflect}
}
