// Угловая квартира бариста. Кофейная станция у торцевого окна.
function furnish39({view,pi,pine,sage,iron,coal,brass,linen,milk,box,soft,cylinder,
 rail,lamp,part,sideWardrobe,sideDesk,breakfast,pendant,rug,doubleBed,coast,print,cup,
 pot,paperLight}){
 doubleBed(.937,pine)
 sideWardrobe(.291,5.728)
 rug(1.424,4.336,2.641,2.78)
 coast(.953,2.033,2.666,1.339,.871,0,true)
 paperLight(2.026,3.121,1.848,.152)
 pot(.817,.731,6.616,.092)
 sideDesk(2.626,-2.23)
 const x=2.589,z=-2.458,y=.769
 soft(pine,x,y+.039,z,.414,.077,.432)
 soft(pine,x+.14,y+.231,z,.139,.391,.434)
 soft(pine,x,y+.361,z,.423,.149,.441)
 box(iron,x-.068,y+.081,z,.255,.015,.403)
 for(let j=-5;j<=5;j++)box(coal,x-.068,y+.09,z+j*.033,.211,.007,.008)
 cylinder(iron,x-.073,y+.274,z,.071,.038,.071)
 cylinder(brass,x-.073,y+.242,z,.062,.028,.062)
 rail(coal,[x-.074,y+.242,z],[x-.255,y+.242,z+.041],.018)
 for(const d of [-1,1]){
  cylinder(brass,x-.222,y+.366,z+d*.146,.029,.031,.029,pi/2)
  lamp(0xffdd99,x-.213,y+.358,z+d*.061,.008,.011,.013)
  cup(milk,x+d*.063,y+.436,z-.051,.043,.067)
 }
 cup(linen,x-.073,y+.094,z,.042,.072,true)
 rail(iron,[x-.15,y+.295,z-.164],[x-.204,y+.116,z-.152],.009)
 // Кофемолка с бункером и рифлёным регулятором.
 const v=z+.429
 cylinder(iron,x,y+.032,v,.115,.064,.115)
 cylinder(iron,x+.052,y+.155,v,.061,.233,.061)
 cylinder(coal,x,y+.263,v,.107,.078,.107)
 cylinder(brass,x,y+.312,v,.088,.029,.088)
 const hopper=part(new T.CylinderGeometry(.102,.064,.147,24))
 hopper(0x5b3624,x,y+.396,v,1,1,1)
 cylinder(iron,x,y+.48,v,.108,.022,.108)
 cylinder(0xada99f,x-.065,y+.131,v,.046,.134,.046)
 pot(2.642,.769,-1.76,.089)
 view(1,'Эспрессо',[1.725,1.338,-1.952,2.584,.996,-2.323,54])
 breakfast(.608,-2.551,.424,sage)
 pendant(.608,-2.551,1.877,.223)
 print(.013,1.719,-2.561,.976,1.162,pi/2,'photo',4)
 view(3,'Завтрак',[1.741,1.439,-1.365,.574,1.173,-2.797,72])
}
