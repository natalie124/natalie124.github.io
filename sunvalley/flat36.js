// Керамист. На открытой этажерке сохнут сосуды, в эркере сервирован чай.
function furnish36({view,pi,part,clay,milk,sage,oak,pine,linen,brass,rug,platformBed,
 plantStand,pendant,paperLight,landscape,print,roundTable,sideChair,teaSet,pot}){
 platformBed(.975,sage)
 rug(1.362,4.373,2.537,2.747)
 landscape(.975,1.911,2.662,1.383,.924,0,false)
 for(const d of [-1,1])paperLight(.976+d*.742,3.054,1.705,.144)
 const forms=[
  [[0,0],[.61,0],[.71,.05],[.99,.36],[1,.46],[.97,.55],[.43,.79],[.37,.89],[.38,.98],[.41,1],[.31,1],[.3,.85]],
  [[0,0],[.54,0],[.57,.09],[.79,.21],[.967,.53],[1,.98],[.98,1],[.91,1],[.86,.51],[.69,.27],[0,.22]],
  [[0,0],[.75,0],[.9,.04],[1,.68],[.958,.757],[.76,.88],[.76,1],[.68,1],[.67,.806]]
 ].map(points=>part(new T.LatheGeometry(points.map(v=>new T.Vector2(...v)),32)))
 const band=part(new T.TorusGeometry(1,.023,6,32))
 function pottery(x,y,z,i){
  const kind=i%3,r=[.126,.144,.089][kind],h=[.343,.113,.256][kind]
  forms[kind]([sage,milk,clay,pine,linen][i%5],x,y,z,r,h,r)
  for(const offset of [0,.031])band(brass,x,y+h*([.416,.937,.611][kind]+offset),z,.995*r,.995*r,.995*r,0,0,pi/2)
 }
 plantStand(.253,5.724)
 for(let j=0;j<4;j++)for(const d of [-1,1])pottery(.255,.175+j*.535,5.724+d*.233,2*j+(d+1)/2)
 view(2,'Керамика',[1.74,1.23,5.044,.247,1.13,5.759,64])
 const x=4.271,z=5.759
 roundTable(x,z,.518,{leg:oak})
 for(const d of [-1,1])sideChair(x+d*.735,z,d,clay)
 teaSet(x,.801,z)
 pendant(x,z,1.875,.264)
 for(let j=0;j<2;j++)print(3.061,1.871,4.332+j*.764,.661,.875,pi/2,'line',j)
 for(let j=0;j<3;j++)pottery(4.281+j*.39,.601,7.065,7+j)
 pot(3.768,.601,7.076,.122)
 view(4,'Чай вдвоём',[3.518,1.393,4.317,4.387,1.132,6.351,72])
}
