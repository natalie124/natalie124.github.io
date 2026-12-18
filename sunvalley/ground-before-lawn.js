// Поверхности участка. Текстуры создаются один раз при открытии страницы.
function landscapeCourt(){
 let seed=8849
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function texture(canvas){
  const map=new T.CanvasTexture(canvas)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy())
  return map
 }
 function field(size){
  const c=document.createElement('canvas')
  c.width=c.height=size
  return c.getContext('2d')
 }
 // Камень с мелким зерном, фаской и перевязкой в половину длины.
 const stone=field(1024),height=field(1024)
 const image=stone.createImageData(1024,1024),relief=height.createImageData(1024,1024)
 const shades=Array.from({length:128},()=>.79+rand()*.21)
 for(let y=0;y<1024;y++){
  const row=y>>6
  for(let x=0;x<1024;x++){
   const u=(x+64*(row%2))%1024
   const edge=Math.min(u%128,127-u%128,y%64,63-y%64)
   const offset=(y*1024+x)*4
   const grain=(rand()+rand()-1)*29
   const tone=shades[row*8+(u>>7)]*(edge===0?65:edge===1?168:222)+grain
   const bump=(edge===0?24:edge===1?127:224)+grain*.45
   for(let k=0;k<3;k++){
    image.data[offset+k]=tone;relief.data[offset+k]=bump
   }
   image.data[offset+3]=relief.data[offset+3]=255
  }
 }
 stone.putImageData(image,0,0);height.putImageData(relief,0,0)
 const pavers=texture(stone.canvas),bump=texture(height.canvas)
 // Дёрн с мелкими разнонаправленными травинками и плавными пятнами цвета.
 const grass=field(1024)
 grass.fillStyle='#838969';grass.fillRect(0,0,1024,1024)
 for(let i=0;i<135000;i++){
  const x=rand()*1024,y=rand()*1024
  const tone=rand()*158+66
  grass.strokeStyle='rgb('+tone+','+(tone*.97+6)+','+(tone*.72)+')'
  grass.lineWidth=.65+rand()*1.65
  grass.beginPath();grass.moveTo(x,y);grass.lineTo(x+rand()*14-7,y-rand()*10);grass.stroke()
 }
 const turf=texture(grass.canvas)
 const gray=new T.Color(0xbab4a9).convertSRGBToLinear()
 const grassTint=new T.Color(0x65874c).convertSRGBToLinear()
 function meadow(x,z){
  return .83+.105*Math.cos(x*1.17+Math.sin(z*2.4))+.09*Math.sin(z*4.2+x*2.45)+.055*Math.sin(x*7-z*3)
 }
 house.traverse(o=>{
  if(!o.isMesh||!['Court_Paving','Court_Garden'].includes(o.name))return
  const green=o.name==='Court_Garden',g=o.geometry,p=g.attributes.position,n=g.attributes.normal,uv=[]
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   const u=Math.abs(n.getX(i))>.5?z:x
   const v=Math.abs(n.getY(i))>.5?z-13.18:y
   uv.push(u/(green?4:3.52),v/(green?4:3.52))
  }
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  const m=o.material
  m.color.copy(green?grassTint:gray);m.map=green?turf:pavers
  m.bumpMap=green?turf:bump;m.bumpScale=green?.004:.0025;m.roughness=.96
  m.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 site;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsite=position;')
   s.fragmentShader='varying vec3 site;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float x=site.x,z=site.z;
    `+(green?`
     float growth=.83+.105*cos(x*1.17+sin(z*2.4))+.09*sin(z*4.2+x*2.45)+.055*sin(x*7.-z*3.);
     diffuseColor.rgb*=growth*vec3(1.+.13*sin(x*.82+z),1.,1.);
     if(site.y<-.06)diffuseColor.rgb*=vec3(.66,.46,.36);
    `:`
     float wall=max(abs(x)-25.2,abs(z)-7.75);
     diffuseColor.rgb*=.54+.46*smoothstep(0.,1.5,wall);
    `))
  }
  m.customProgramCacheKey=()=>o.name
 })
 // Площадки под лавочками из той же породы, с поперечными швами.
 const apron=scene.getObjectByName('Apron')
 apron.material.map=pavers
 apron.material.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <uv_vertex>',`
   #include <uv_vertex>
   vec3 pos=(instanceMatrix*vec4(position,1.)).xyz;
   vUv=vec2(pos.x,pos.z-13.18)/3.52;
  `)
 }
 // Стыки старых плит закрываем общим слоем мощения.
 for(let i=0;i<apron.count;i++){
  const matrix=new T.Matrix4()
  apron.getMatrixAt(i,matrix)
  matrix.elements[0]=.45
  apron.setMatrixAt(i,matrix)
 }
 apron.instanceMatrix.needsUpdate=true
 const edges=[]
 function line(x,z,X,Z){
  const n=Math.ceil(Math.hypot(X-x,Z-z))
  for(let i=0;i<n;i++){
   const t=(i+.5)/n
   edges.push([x+(X-x)*t,z+(Z-z)*t,Math.abs(X-x)/n-.006,Math.abs(Z-z)/n-.006])
  }
 }
 line(-32.5,15.77,32.5,15.77)
 for(const [a,b] of [[0,5.65],[8.35,12.93],[16.99,20.65],[23.35,32.5]]){
  for(const s of [-1,1])line(s*a,13.23,s*b,13.23)
 }
 for(const x of [-16.94,-12.98,12.98,16.94])line(x,10.5,x,13.18)
 for(const s of [-1,1]){
  line(27.45*s,-10.5,27.45*s,10.5)
  if(s<0)line(-27.4,-10.45,27.4,-10.45)
  else {line(17,10.45,27.4,10.45);line(-27.4,10.45,-17,10.45);line(-12.93,10.45,12.93,10.45)}
 }
 const curbs=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.9}),edges.length)
 edges.forEach(([x,z,w,d],i)=>{
  curbs.setMatrixAt(i,new T.Matrix4().makeScale(Math.max(.1,w),.09,Math.max(.1,d)).setPosition(x,-.031,z))
  curbs.setColorAt(i,new T.Color(0x88867e).convertSRGBToLinear().multiplyScalar(.85+rand()*.22))
 })
 curbs.name='Curbs';curbs.castShadow=curbs.receiveShadow=true;scene.add(curbs)

 // Травинки видны вблизи. Вдали их заменяет фактура газона.
 const vertices=[],colors=[]
 for(let i=0;i<48000;i++){
  const x=(rand()-.5)*64.94,z=(rand()-.5)*33.94,a=Math.abs(x)
  if((a<27.5&&Math.abs(z)<10.5)||(z>13.18&&z<15.82))continue
  if(z>10.5&&z<13.18&&(
    (Math.abs(a-14.96)<2.03)||(a<25&&Math.abs(z-11.32)<.67)||
    (Math.abs(a-22)<1.35||Math.abs(a-7)<1.35)))continue
  if(z<0&&Math.abs(z+11.42)<.67&&a<25)continue
  const h=.034+rand()*.032,c=grassTint.clone().multiplyScalar(meadow(x,z)*(.65+rand()*.6))
  for(let k=0;k<3;k++){
   const dir=rand()*6.28,u=Math.sin(dir),v=Math.cos(dir)
   vertices.push(x-u*.007,-.051,z-v*.007,x+u*.007,-.051,z+v*.007,x+v*.028,-.05+h*rand(),z-u*.028)
   for(const t of [.6,.6,1.6])colors.push(c.r*t,c.g*t,c.b*t)
  }
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.computeVertexNormals()
 const blades=new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}))
 blades.name='Meadow';blades.receiveShadow=true
 const detail=()=>blades.visible=cam.position.distanceTo(orbit.target)<36
 orbit.addEventListener('change',detail);detail();scene.add(blades)
}
