// Дорабатываем кровлю до клонирования корпуса. Размеры из Crown в model.py.
function finishRoof(house){
 const roof=house.getObjectByName('Crown_Roof')
 const frame=house.getObjectByName('Crown_Frame')
 const eave=13.81,ridge=15.63,half=25.71,run=9.15,pitch=(ridge-eave)/run
 // Двусторонние скаты затеняли сами себя. Обратная сторона закрыта карнизом.
 for(const part of [roof,frame,house.getObjectByName('Crown_Metal')]){
  part.material.shadowSide=T.BackSide
 }
 // Плоское дно вальмы дублирует карниз и даёт зубчатую тень вдоль свеса.
 const g=roof.geometry
 g.setIndex(Array.from(g.index.array).filter(i=>g.attributes.normal.getY(i)>-.99))
 // Фальцы идут вниз по каждому скату и сглаживаются при отдалении.
 roof.material.onBeforeCompile=shader=>{
  shader.vertexShader='varying float sheet;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   sheet=(abs(normal.x)>abs(normal.z)?position.z:position.x)/.56;
  `)
  shader.fragmentShader='varying float sheet;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float px=max(fwidth(sheet),.001);
   float edge=fract(sheet+.5)-.5;
   float fade=1.-smoothstep(.14,.48,px);
   float rib=1.-smoothstep(.008,.017+px,abs(edge));
   float glint=1.-smoothstep(.002,.009+px,abs(edge-.019));
   diffuseColor.rgb*=1.+fade*(.025*sin(floor(sheet+.5)*47.)+(.42*glint-.52*rib)*min(1.,.045/px));
  `)
 }

 const V=T.Vector3,parts=[],cube=new T.BoxGeometry()
 const graphite=0x38383d,cap=0x505158,rail=0x343337
 function box(color,x,y,z,w,h,d,rotation=new T.Quaternion()){
  parts.push([new T.Matrix4().compose(new V(x,y,z),rotation,new V(w,h,d)),color])
 }
 function bar(color,a,b,width,height){
  const v=b.clone().sub(a),length=v.length()
  const q=new T.Quaternion().setFromEuler(new T.Euler(-Math.asin(v.y/length),Math.atan2(v.x,v.z),0,'YXZ'))
  box(color,...a.lerp(b,.5).toArray(),width,height,length,q)
 }
 box(graphite,0,eave-.08,0,half*2+.01,.163,run*2+.01)
 box(cap,0,ridge+.014,0,2*(half-run)+.14,.085,.24)
 for(const s of [-1,1]){
  for(const j of [-1,1]){
   bar(cap,new V(s*half,eave,j*run),new V(s*(half-run),ridge+.018,0),.178,.072)
  }
  // Фартуки плотно охватывают основания кирпичных шахт.
  for(const x of [-20.4,-9.4,9.4,20.4]){
   const y=ridge-4.33*pitch
   box(graphite,x,y,4.33*s,1.14,.065,.99,new T.Quaternion().setFromAxisAngle(new V(1,0,0),s*Math.atan(pitch)))
   box(cap,x,y+.02,4.33*s,.99,.29,.78)
  }
  const x=14.96*s
  for(const j of [-1,1]){
   bar(cap,new V(x+j*1.14,13.89,8.69),new V(x,15.136,8.69),.084,.084)
  }
  box(cap,x,15.12,5.9,.105,.075,5.63)
  box(graphite,x,13.94,8.69,2.28,.08,.14)
 }

 // Стойки у слуховых окон поддерживают оба поручня.
 house.getObjectByName('Crown_Rail').visible=false
 function fence(x,z,dx,dz,length){
  const y=eave+.79*pitch,n=Math.ceil(length/1.66)
  for(const h of [.09,.58]){
   box(rail,x+dx*length/2,y+h,z+dz*length/2,dx*length+.035,.036,dz*length+.035)
  }
  for(let i=0;i<=n;i++){
   if(dz&&(i===0||i===n))continue
   const a=x+dx*length*i/n,b=z+dz*length*i/n
   box(rail,a,y+.28,b,.036,.61,.036)
   box(graphite,a,y+.014,b,.14,.064,.14)
  }
 }
 fence(-24.9,-8.36,1,0,49.8)
 for(const s of [-1,1])fence(24.9*s,-8.36,0,1,16.72)
 for(const [a,b] of [[-24.9,-16.24],[-13.68,13.68],[16.24,24.9]])fence(a,8.36,1,0,b-a)

 addRainwater(house,box,half,run,eave)
 const mesh=new T.InstancedMesh(cube,new T.MeshLambertMaterial(),parts.length)
 const bounds=new T.Box3(),partBox=new T.Box3()
 cube.computeBoundingBox()
 parts.forEach(([m,c],i)=>{
  mesh.setMatrixAt(i,m)
  mesh.setColorAt(i,new T.Color(c).convertSRGBToLinear())
  bounds.union(partBox.copy(cube.boundingBox).applyMatrix4(m))
 })
 cube.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
 mesh.name='Crown_Details'
 mesh.castShadow=mesh.receiveShadow=mesh.frustumCulled=true
 house.add(mesh)
}

function addRainwater(house,box,half,run,eave){
 const metal=0x40434a,edge=0x585b61,dark=0x24272c
 // П-образные желоба с завальцованным краем. Торцы стыкуются под углом дома.
 const lip=eave-.035,base=lip-.145
 for(const side of [-1,1]){
  for(const end of [false,true]){
   const span=end?run:half,wall=end?half:run
   function strip(c,offset,y,length,h,d){
    const p=side*(wall+offset)
    if(end)box(c,p,y,0,d,h,length)
    else box(c,0,y,p,length,h,d)
   }
   strip(dark,.105,base,2*span+(end ? .04 : .38),.023,.17)
   strip(metal,.016,base+.063,2*span+(end ? .01 : .05),.14,.022)
   strip(metal,.185,base+.073,2*span+(end ? .35 : .39),.145,.018)
   strip(edge,.188,lip,2*span+(end ? .348 : .404),.026,.033)
   const count=end?6:16
   for(let i=0;i<count;i++){
    const a=2*span*((i+.5)/count-.5),p=side*(wall+.108)
    if(end)box(edge,p,base-.023,a,.208,.027,.05)
    else box(edge,a,base-.023,p,.05,.027,.208)
   }
  }
 }

 // Общая сетка труб. Кольца на изгибах поворачиваются вместе с осью трубы.
 const positions=[],colors=[],indices=[],n=12
 function pipe(x,side,wall){
  const center=wall+.106,top=run+.105,offset=top-center
  const knee=base-.24,drop=Math.max(.31,offset*.65),turn=knee-drop
  let previous=-1
  function ring(y,z,r,angle=0,tone=metal){
   const first=positions.length/3,c=new T.Color(tone).convertSRGBToLinear()
   for(let i=0;i<n;i++){
    const a=side*i*Math.PI*2/n,v=r*Math.sin(a)
    positions.push(x+r*Math.cos(a),y+v*Math.sin(angle),side*(z+v*Math.cos(angle)))
    // Лёгкий градиент на металле сохраняет объём в тени карниза.
    const shade=.66+.4*Math.max(0,Math.sin(a))+.24*Math.max(0,Math.cos(a-.98))**12
    colors.push(c.r*shade,c.g*shade,c.b*shade)
    if(previous<0)continue
    const j=(i+1)%n
    indices.push(previous+i,previous+j,first+i,first+i,previous+j,first+j)
   }
   previous=first
  }
  const r=.069,tilt=-Math.atan2(offset,drop)
  ring(base+.004,top,.103)
  ring(base-.067,top,.103)
  ring(base-.15,top,r)
  ring(knee+.08,top,r)
  ring(knee,top,r,tilt/2)
  ring(knee-.08,top-.08*offset/drop,r,tilt)
  ring(turn+.08,center+.08*offset/drop,r,tilt)
  ring(turn,center,r,tilt/2)
  ring(turn-.08,center,r)
  ring(turn-.09,center,.075,edge)
  ring(turn-.13,center,.075,edge)
  ring(turn-.14,center,r)
  for(const y of [12.19,9.07,5.95,2.83,1.28]){
   ring(y+.032,center,r)
   ring(y+.022,center,.079,edge)
   ring(y-.022,center,.079,edge)
   ring(y-.032,center,r)
   box(dark,x,y,side*(wall+.037),.074,.056,.1)
  }
  // У развилки пандусов вода уходит прямо в закрытый приёмник.
  if(x===0&&side===1){
   ring(.42,center,r)
   ring(.41,center,.086,edge)
   ring(.36,center,.086,edge)
   ring(.35,center,.081)
   ring(.055,center,.081)
   box(dark,x,.04,center,.214,.09,.214)
   return
  }
  // Отвод над дождеприёмником, с тёмным углублением внутри раструба.
  ring(.54,center,r)
  ring(.45,center+.022,r,.46)
  ring(.39,center+.085,r,.93)
  ring(.302,center+.204,.074,.93)
  ring(.29,center+.22,.074,.93,edge)
  ring(.29,center+.22,.063,.93,dark)
  ring(.32,center+.18,.061,.93,0x0e1012)
  const bottom=positions.length/3
  positions.push(x,.32,side*(center+.18));colors.push(.003,.004,.005)
  for(let i=0;i<n;i++)indices.push(previous+i,previous+(i+1)%n,bottom)
  const z=side*(center+.29)
  box(dark,x,0,z,.38,.02,.42)
  for(let i=-3;i<=3;i++)box(edge,x+i*.05,.015,z,.021,.012,.38)
 }
 for(const s of [-1,1]){
  pipe(s*24.98,1,7.965)
  pipe(s*24.98,-1,7.965)
  pipe(s*7.785,-1,8.94)
 }
 pipe(0,1,8.945)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.setIndex(indices);g.computeVertexNormals()
 const pipes=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.56,metalness:.16}))
 pipes.name='Crown_Drains'
 pipes.castShadow=pipes.receiveShadow=true
 house.add(pipes)
}
