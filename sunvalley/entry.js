// Входные группы в координатах экспортированного дома. Сохраняем стекло с отражениями.
function entrances(){
 house.children.forEach(o=>{
  if(o.name.startsWith('Entry_')&&!o.name.startsWith('Entry_Glass'))o.visible=false
 })
 // Пишем в карту теней силуэт листьев, а не прямоугольники с текстурой.
 const crown=scene.getObjectByName('Maple foliage')
 crown.customDepthMaterial=new T.MeshDepthMaterial({
  depthPacking:T.RGBADepthPacking,map:crown.material.map,alphaTest:.68,side:T.DoubleSide
 })
 const V=T.Vector3,blocks=[],tubes=[],glow=[]
 const dark=0x343536,black=0x1e2225,brass=0xbf9154,stone=0xa9a399
 let x
 function box(dx,y,z,w,h,d,color,rotation=0){
  const item=[new V(x+dx,y,z),new T.Quaternion().setFromAxisAngle(new V(1,0,0),rotation),new V(w,h,d),color]
  if(color===null)glow.push(item)
  else blocks.push(item)
 }
 function rod(dx,y,z,Y,Z,r,color){
  const dir=new V(0,Y-y,Z-z)
  tubes.push([new V(x+dx,(y+Y)/2,(z+Z)/2),new T.Quaternion().setFromUnitVectors(new V(0,1,0),dir.clone().normalize()),new V(r,dir.length(),r),color])
 }
 function group(geo,material,data,name){
  const obj=new T.InstancedMesh(geo,material,data.length)
  data.forEach(([pos,q,size,c],i)=>{
   obj.setMatrixAt(i,new T.Matrix4().compose(pos,q,size))
   if(c!==null)obj.setColorAt(i,new T.Color(c).convertSRGBToLinear())
  })
  obj.name=name;obj.receiveShadow=obj.castShadow=data!==glow;scene.add(obj)
 }
 const numbers=[],porchLights=[]
 house.children.filter(o=>o.name.startsWith('Entry_Glass')).forEach(o=>o.material.roughness=.51)
 for(const side of [-1,1]){
  x=side*14.96
  // Площадка и гранитные проступи с противоскользящими полосами.
  box(0,.52,9.17,3.62,1.04,2.84,0x686561)
  for(let r=0;r<4;r++)for(let j=0;j<6;j++)
   box((j-2.5)*.6,1.06,8.105+r*.71,.596,.04,.706,stone)
  const rise=1.08/7
  for(let i=0;i<7;i++){
   const top=1.08-rise*i,z=10.73+.32*i
   box(0,(top-.042)/2,z,3.53,top-.042,.32,0x827e78)
   for(let j=-1;j<=1;j++)box(j*1.193,top-.022,z+.017,1.19,.044,.343,stone)
   for(let k=0;k<2;k++)box(0,top+.001,z+.114+.026*k,3.53,.003,.013,0x625f58)
  }
  // Фальцевая кровля, капельник, теневая щель и рейки под козырьком.
  box(0,3.795,9.38,4.18,.144,3.28,dark)
  box(0,3.88,9.38,4.24,.041,3.34,0x535558)
  box(0,3.909,9.38,4.13,.024,3.23,0x646569)
  for(let i=-5;i<=5;i++)box(i*.39,3.932,9.38,.023,.029,3.21,dark)
  box(0,3.704,9.38,4.09,.043,3.20,black)
  box(0,3.69,10.989,4.12,.018,.032,brass)
  for(let i=-18;i<=18;i++){
   box(i*.108,3.666,9.38,.098,.04,3.1,[0x986037,0xa36c43,0x875334,0xb47d4d][(i+18)%4])
  }
  box(0,3.64,10.78,3.67,.018,.078,black)
  box(0,3.629,10.78,3.6,.012,.043,null)
  // Дверной портал и ручки.
  box(0,2.36,7.913,2.84,2.56,.297,black)
  box(0,2.29,8.112,.064,2.27,.064,dark)
  for(const y of [1.157,3.16,3.43])box(0,y,8.122,2.05,.085,.068,dark)
  box(0,1.255,8.119,2,.15,.046,0x515052)
  for(const s of [-1,1]){
   box(s*.995,2.31,8.119,.092,2.42,.09,dark)
   for(let i=0;i<5;i++)box(s*(1.086+.075*i),2.36,8.106,.065,2.56,.095,[0x97633e,0x815235,0xa46c47][i%3])
   rod(s*.115,1.63,8.236,2.79,8.236,.019,brass)
   for(const y of [1.72,2.7])rod(s*.115,y,8.11,y,8.24,.015,brass)
   // Стойки и освещение
   box(s*1.637,2.365,10.37,.129,2.57,.186,dark)
   box(s*1.637,1.155,10.37,.155,.15,.216,black)
   box(s*1.637,2.49,10.467,.042,1.98,.014,brass)
   box(s*1.53,3.625,9.35,.11,.084,2.77,dark)
   box(s*1.53,3.58,9.35,.037,.015,2.58,null)
   // Ограждение площадки и лестницы
   const a=s*1.475
   for(const z of [8.97,9.53,10.76,11.72,12.68]){
    const y=z<10.77?1.08:z<12?1.08-3*rise:rise
    box(a,y+.466,z,.047,.932,.047,dark)
    box(a,y+.012,z,.106,.024,.106,black)
   }
   for(let i=0;i<4;i++){
    const y=1.08+[.14,.4,.66,.94][i],r=i===3?.034:.012,c=i===3?0x815130:dark
    rod(a,y,8.89,y,10.77,r,c)
    rod(a,y,10.74,y-6.2*rise,12.724,r,c)
    if(i===3)rod(a,y-6.2*rise,12.71,y-6.2*rise,12.91,r,c)
   }
  }
  // Домофон и номер подъезда
  box(1.232,2.435,8.185,.17,.36,.052,black)
  box(1.232,2.515,8.216,.129,.092,.012,0x576977)
  for(let r=0;r<4;r++)for(let j=-1;j<=1;j++)box(1.232+j*.036,2.424-r*.036,8.216,.024,.022,.012,stone)
  const c=document.createElement('canvas');c.width=256;c.height=384
  const ctx=c.getContext('2d')
  ctx.fillStyle='#202427';ctx.fillRect(0,0,256,384)
  ctx.textAlign='center';ctx.fillStyle='#ffe4af'
  ctx.font='500 205px Arial';ctx.fillText(side<0?'1':'2',128,247)
  ctx.font='25px Arial';ctx.fillText('ПОДЪЕЗД',128,319)
  const map=new T.CanvasTexture(c);map.encoding=T.sRGBEncoding
  const plaque=new T.Mesh(new T.PlaneGeometry(.33,.495),new T.MeshBasicMaterial({map}))
  plaque.position.set(x-1.234,2.63,8.17);scene.add(plaque);numbers.push(plaque)
  const light=new T.PointLight(0xffcb87,0,3.8,2)
  light.position.set(x,3.12,10.25);scene.add(light);porchLights.push(light)
 }
 group(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.71}),blocks,'Entrance details')
 group(new T.CylinderGeometry(1,1,1,10),new T.MeshStandardMaterial({roughness:.48}),tubes,'Handrails')
 const strips=new T.MeshBasicMaterial()
 group(new T.BoxGeometry(),strips,glow,'LED')
 return ()=>{
  strips.color.setRGB(.46+lamps.value,.39+.55*lamps.value,.28+.29*lamps.value)
  porchLights.forEach(l=>l.intensity=lamps.value*1.85)
  numbers.forEach(n=>n.material.color.setScalar(.79+.21*lamps.value))
 }
}
