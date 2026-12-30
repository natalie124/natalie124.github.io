// В свободной части бывшего коридора — маленькая библиотека с мягкой скамьёй.
function furnish40({studio:s,view,readingNook,clay,pine,pi,daybed,paddedStool,landscape,print,rug,trestle,
 paperLight,cup,pot,plate}){
 daybed(s.bedX,s.bedZ)
 rug(4.376,5.207,1.36,1.892)
 landscape(2.815,1.859,4.819,1.447,.955,pi/2,true)
 paperLight(4.079,4.792,2.337,.263)
 readingNook()
 view(4,'Читальня',[3.276,1.369,1.64,1.827,1.155,3.382,79])
 trestle(5.183,5.213,.542,.971)
 paddedStool(4.973,5.213,clay)
 plate(5.111,.792,5.187,.138)
 cup(pine,5.129,.78,4.93,.043,.098,true)
 pot(5.272,.78,5.551,.089)
 print(5.449,1.659,5.251,.757,.83,-pi/2,'line')
 view(1,'Студия',[4.386,1.431,3.418,3.91,1.048,5.49,76])
 view(3,'Завтрак',[4.013,1.324,6.22,5.223,1.129,5.138,68])
 view(0,'Прихожая',[2.608,1.464,.949,3.885,1.105,3.97,81])
}
