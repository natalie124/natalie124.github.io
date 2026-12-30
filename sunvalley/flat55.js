// Фотограф. Рабочее окно в торце, монохромные отпечатки над столом.
function furnish55({view,pi,brass,pine,clay,linen,sage,milk,box,rail,sideDesk,wideLaptop,
 cameraKit,print,credenza,book,pendant,breakfast,rug,doubleBed,pot,cup}){
 sideDesk(2.626,-2.23)
 wideLaptop(2.57,.769,-2.376)
 cameraKit(2.607,.769,-1.821)
 cup(milk,2.511,.769,-2.802,.046,.105)
 view(1,'Фотостол',[1.396,1.291,-1.412,2.602,.956,-2.087,60])
 breakfast(.55,-2.713,.397,clay)
 pendant(.55,-2.713,1.912,.24)
 for(let i=0;i<3;i++)print(.013,1.581,-3.265+i*.58,.526,.721,pi/2,'photo',i)
 view(3,'Завтрак',[1.679,1.453,-1.479,.561,1.263,-2.943,78])
 doubleBed(.973,sage)
 rug(1.338,4.299,2.42,2.767)
 for(const d of [-1,1])pendant(.976+d*.708,2.992,1.745,.109)
 print(.965,2.022,2.666,1.342,.864,0,'photo')
 credenza(.226,5.707,1.227,linen)
 for(let i=0;i<3;i++)book(3+i,.226,.673+i*.052,5.947,.052,.287,.229,pi/2,pi/2)
 pot(.225,.649,5.379,.094)
 // Натянутые шнуры и латунные зажимы.
 for(let j=0;j<2;j++){
  const y=1.522+j*.544
  rail(pine,[.039,y,5.003],[.039,y,6.326],.006)
  for(let i=0;i<3;i++){
   const z=5.24+i*.421
   print(.043,y-.196,z,.387,.395,pi/2,'photo',j?[4,3,5][i]:i)
   box(brass,.054,y,z,.016,.061,.028)
  }
 }
 view(8,'Отпечатки',[1.451,1.362,5.281,.093,1.453,5.657,68])
}
