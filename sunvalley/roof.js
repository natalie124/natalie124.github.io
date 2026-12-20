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
