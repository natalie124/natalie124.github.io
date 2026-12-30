// Домашнее цифровое пианино, наушники и скамья у балконной двери.
function furnish38({view,piano,pi,sage,pine,clay,sideWardrobe,hallRack,brickWall,platformBed,rug,pendant,
 print,trestle,chair,plate,cup,pot,flowerVase}){
 sideWardrobe(5.914,1.98,sage,-1,.30)
 hallRack(6.07,1.124)
 view(7,'Вход',[4.624,1.34,1.58,5.87,1.19,1.162,88])
 brickWall()
 platformBed(.943,sage)
 rug(1.367,4.246,2.431,2.654)
 print(.948,1.941,2.678,1.29,.872,0,'photo',4)
 for(const d of [-1,1])pendant(.943+d*.718,3.046,1.716,.127)
 const z=5.693
 piano(z)
 print(.017,1.801,z,.905,.871,pi/2,'line',2)
 view(4,'Пианино',[1.786,1.43,5.094,.346,.901,5.611,63])
 trestle(3.643,4.746,.942,1.312)
 for(const d of [-1,1]){
  chair(3.644,4.746+d*.856,d,clay)
  plate(3.644,.79,4.746+d*.378,.142)
  cup(pine,3.92,.78,4.746+d*.342,.049,.097)
  pendant(3.643,4.746+d*.354,1.88,.198)
 }
 pot(3.643,.78,4.746,.07)
 flowerVase(4.759,.601,7.082)
 print(2.903,1.697,4.736,.82,1.149,pi/2,'photo',2)
 view(2,'Столовая',[4.99,1.465,6.119,3.414,1.337,4.773,77])
}
