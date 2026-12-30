// Белёная берёза, шалфей и тёплый лён.
function furnish50({view,pi,sage,linen,oak,pine,box,rug,doubleBed,sideWardrobe,
 pendant,paperLight,print,pot,book,trestle,chair,plate,cup,flowerVase}){
 doubleBed(.91,linen)
 rug(1.367,4.236,2.51,2.69)
 sideWardrobe(.295,5.794,sage)
 for(let i=0;i<2;i++)print(.547+i*.701,1.972,2.665,.598,.802,0,'leaf',i)
 paperLight(1.926,3.127,1.716,.156)
 box(oak,.121,1.454,3.711,.241,.041,1.372)
 pot(.116,1.475,4.117,.089)
 for(let i=0;i<3;i++)book(7+i,.115,1.496+i*.042,3.43,.042,.278,.181,pi/2,pi/2)
 view(2,'У окна',[2.174,1.54,4.322,.996,1.16,6.418,74])
 flowerVase(1.112,.746,6.62)
 // Компактный стол на стальной раме, торец свободен со стороны кухни.
 trestle(3.511,4.368,.817,1.116)
 for(const d of [-1,1]){
  chair(3.51,4.368+d*.763,d,sage)
  plate(3.492,.789,4.368+d*.334,.136)
  cup(pine,3.76,.78,4.368+d*.266,.043,.104)
 }
 pot(3.42,.78,4.371,.075)
 pendant(3.511,4.368,1.94,.263)
 print(2.898,1.625,4.368,.843,1.026,pi/2,'sun',1)
 pot(4.878,.602,7.127,.131)
 view(4,'Завтрак',[4.316,1.467,5.922,3.47,1.044,4.25,72])
}
