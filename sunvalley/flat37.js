// Швейная мастерская на свету в эркере.
function furnish37({view,pi,sage,pine,oak,linen,clay,milk,iron,box,soft,cylinder,
 rail,lamp,lowBed,rug,print,flowerVase,paperLight,breakfast,pot,windowDesk,deskChair}){
 lowBed(.865,2.733,clay)
 rug(1.29,4.216,2.337,2.681)
 for(const d of [-1,1]){
  print(.867+d*.338,1.916,2.673,.597,.866,0,'leaf',d+2)
 }
 const x=1.246,y=.75,z=6.593
 windowDesk(x,6.656,1.883,.724)
 deskChair(1.323,6.031,sage)
 soft(milk,x,y+.034,z,.517,.068,.216)
 soft(milk,x+.177,y+.174,z,.15,.276,.188)
 soft(milk,x+.009,y+.281,z,.477,.107,.188)
 soft(milk,x-.18,y+.236,z,.107,.162,.182)
 box(iron,x-.176,y+.07,z,.125,.006,.131)
 rail(iron,[x-.18,y+.071,z],[x-.18,y+.167,z],.005)
 box(iron,x-.18,y+.083,z,.022,.006,.045)
 lamp(0xffebce,x-.182,y+.153,z,.053,.006,.097)
 cylinder(oak,x+.261,y+.248,z,.058,.033,.058,pi/2)
 cylinder(pine,x+.15,y+.192,z-.103,.034,.029,.034,0,0,pi/2)
 box(sage,x+.074,y+.281,z-.097,.181,.052,.008)
 for(let j=0;j<4;j++)box(milk,x+.015+j*.039,y+.281,z-.103,.012,.022,.006)
 function spool(u,v,base,c){
  cylinder(c,u,base+.042,v,.029,.071,.029)
  for(const h of [.003,.08])cylinder(oak,u,base+h,v,.033,.006,.033)
 }
 spool(x+.086,z,y+.335,clay)
 rail(clay,[x+.086,y+.391,z],[x-.18,y+.341,z-.09],.0015)
 for(let i=0;i<5;i++){
  spool(1.664+i*.084,6.476+.036*(i%2),y,[sage,clay,linen,pine,milk][i])
  soft([sage,pine,milk,clay,linen][i],.598,.776+.052*i,6.603,.409,.052,.338,0,.02*i)
 }
 pot(1.928,.751,6.842,.086)
 view(2,'Ателье',[1.796,1.295,5.581,1.254,.939,6.624,58])
 view(1,'Спальня',[2.163,1.444,6.061,.979,1.158,3.075,73])
 breakfast(3.58,4.251,.464,clay)
 flowerVase(3.58,.802,4.251)
 paperLight(3.58,4.251,1.96,.243)
 print(2.812,1.726,4.247,1.163,.835,pi/2,'line',2)
 pot(3.836,.661,6.623,.092)
 view(4,'Завтрак',[4.731,1.369,5.523,3.094,1.194,4.193,71])
}
