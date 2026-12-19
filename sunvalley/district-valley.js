// Пейзаж вокруг участка. Все расстояния условные, в метрах.
function valley(){
 cam.far=6000;cam.updateProjectionMatrix()
 let seed=103
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const values=Float32Array.from({length:65536},rnd)
 const val=(x,z)=>values[(x&255)+((z&255)<<8)]
 const ease=t=>t*t*(3-2*t)
 const mix=(a,b,t)=>a+(b-a)*t
 function noise(x,z){
  const i=Math.floor(x),j=Math.floor(z),a=ease(x-i),b=ease(z-j)
  return mix(mix(val(i,j),val(i+1,j),a),mix(val(i,j+1),val(i+1,j+1),a),b)
 }
 const smooth=T.MathUtils.smoothstep
 function land(x,z){
  const r=Math.hypot(x,z),edge=Math.max(Math.abs(x)-111,Math.abs(z+49)-92)
  const near=(noise(x/24,z/24)-.55)*3+(noise(x/7,z/7)-.5)*.46
  const hill=(noise(x/89,z/89)-.65)*27+(noise(x/42,z/42)-.5)*7
  return -.06+smooth(edge,0,27)*near+smooth(edge,0,55)*hill
 }
 function height(x,z,r,a){
  if(r<150)return land(x,z)
  const ridge=(radius,width)=>Math.exp(-Math.pow((r-radius)/width,2))
  let detail=0
  for(let j=1;j<=32;j*=2)detail+=(1-Math.abs(2*noise(x*j/260,z*j/260)-1))/Math.pow(j,.87)
  const hills=ridge(292,84)*(18+38*noise(x/94,z/94)+12*detail)
  const middle=ridge(615,142)*(37+57*noise(x/135,z/135)+47*detail)
  const peak=ridge(1250,265)*(94+102*noise(x/250,z/250)+98*detail+58*Math.cos(6*a+1.6))
  const far=ridge(1960,272)*(195+139*detail+70*noise(x/295,z/295))
  return mix(land(x,z),-12+hills*.53+middle*.52+peak*.59+far*.54,smooth(r,150,224))
 }
 // Сетка плотнее у дома, вдали растёт шаг. Хребты окружают камеру со всех сторон.
 const points=[],colors=[],uv=[],segments=704
 const sectors=16,tiles=Array.from({length:3*sectors},()=>[])
 const rings=[0]
 for(let r=2;r<2740;r+=Math.max(2,r*.016))rings.push(r)
 for(let j=0;j<rings.length;j++){
  const r=rings[j]
  for(let i=0;i<segments;i++){
   const a=2*Math.PI*i/segments,x=r*Math.sin(a),z=r*Math.cos(a),y=height(x,z,r,a)
   points.push(x,y-.35*(1-smooth(Math.max(Math.abs(x),Math.abs(z+47)),95,107)),z);uv.push(x/4,(z-13.18)/4)
   const k=j*segments+i,l=j*segments+(i+1)%segments
   if(j){
    const band=r<180?0:r<760?1:2
    tiles[band*sectors+Math.floor(i*sectors/segments)].push(k-segments,k,l,l,l-segments,k-segments)
   }
   const shade=.66+.55*noise(x/11,z/11)+.22*(rnd()-.5)
   colors.push(shade,noise(x/48,z/48),rnd())
  }
 }
 const geo=new T.BufferGeometry()
 for(const [key,data,size] of [['position',points,3],['color',colors,3],['uv',uv,2]])geo.setAttribute(key,new T.Float32BufferAttribute(data,size))
 // Общие вершины и нормали сохраняют плавное освещение на стыках секторов.
 geo.setIndex(tiles.flat());geo.computeVertexNormals()
 const dir={value:new T.Vector3()},sunlight={value:new T.Color()},day={value:1},mist={value:0}
 const localLight={value:new T.Color()}
 const uniforms={localLight,skyTop,skyLow,dir,sunlight,day,mist,turf:{value:scene.getObjectByName('Court_Garden').material.map}}
 const common=`
 uniform vec3 skyTop,skyLow,dir,sunlight;
 uniform float day,mist;
 vec3 horizon(){return mix(skyLow,skyTop,.24);}
 vec3 atmosphere(vec3 c,vec3 p){
  float r=length(p.xz);
  float low=exp(-max(0.,p.y)*6./max(1.,r));
  float fog=1.-exp(-max(0.,r-53.)*(.00056+.00072*low));
  fog+=mist*.35*low*smoothstep(70.,360.,r);
  vec3 haze=mix(horizon(),skyTop,.88*smoothstep(.015,.21,p.y/r));
  return mix(c,haze,min(.97,fog));
 }`
 const terrainMaterial=new T.ShaderMaterial({uniforms,vertexColors:true,
  vertexShader:`
   varying vec3 P,N,C;
   varying vec2 st;
   void main(){
    P=position;N=normal;C=color;st=uv;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,
  fragmentShader:common+`
   varying vec3 P,N,C;
   varying vec2 st;
   uniform sampler2D turf;uniform vec3 localLight;
   void main(){
    float r=length(P.xz);
    vec3 n=normalize(N);
    float ndl=max(0.,dot(n,dir));
    vec3 meadow=vec3(.128,.242,.072)*texture2D(turf,st).rgb*.83;
    vec3 forest=mix(vec3(.027,.081,.05),vec3(.116,.18,.066),smoothstep(.31,.78,C.y))*C.x;
    vec3 base=mix(meadow,forest,smoothstep(38.,87.,r));
    vec3 rock=mix(vec3(.058,.09,.13),vec3(.15,.18,.23),C.x*.72);
    float snow=smoothstep(165.,206.,P.y+32.*(C.z-.5)+90.*(n.y-.73));
    base=mix(base,mix(rock,vec3(.86,.89,.94),snow),smoothstep(355.,1040.,r));
    vec3 diffuse=base*(mix(vec3(.09,.15,.28),vec3(.77,.88,1.),day)*.38+sunlight*ndl);
    diffuse=mix(meadow*localLight,diffuse,smoothstep(0.,26.,max(abs(P.x)-33.,abs(P.z)-18.)));
    diffuse+=vec3(.007,.012,.023)*smoothstep(55.,430.,r);
    diffuse*=1.-.22*smoothstep(15.,61.,dot(P.xz,normalize(cameraPosition.xz)));
    gl_FragColor=vec4(atmosphere(diffuse,P),1.);
    #include <encodings_fragment>
   }`
 })
 const terrain=new T.Group(),point=new T.Vector3()
 let offset=0
 for(const ids of tiles){
  const tile=new T.BufferGeometry().setIndex(geo.index)
  for(const [name,attr] of Object.entries(geo.attributes))tile.setAttribute(name,attr)
  tile.setDrawRange(offset,ids.length)
  offset+=ids.length
  // Стандартный расчёт захватил бы весь общий буфер вершин.
  const box=new T.Box3()
  for(const id of ids)box.expandByPoint(point.fromBufferAttribute(geo.attributes.position,id))
  tile.boundingSphere=box.getBoundingSphere(new T.Sphere())
  terrain.add(new T.Mesh(tile,terrainMaterial))
 }
 terrain.name='Valley';scene.add(terrain)
 // Продолжаем тот же газон за границы участка, чтобы тени переходили на склон.
 const grass=scene.getObjectByName('Court_Garden').material
 const patchGeo=new T.PlaneGeometry(196,190,146,150).rotateX(-Math.PI/2).translate(0,0,-47)
 const p=patchGeo.attributes.position
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i)
  p.setY(i,land(x,z)+.005);patchGeo.attributes.uv.setXY(i,x/4,(z-13.18)/4)
 }
 patchGeo.computeVertexNormals()
 const patchMat=grass.clone()
 patchMat.color.multiplyScalar(.83)
 patchMat.transparent=true;patchMat.depthWrite=false
 patchMat.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`
   #include <map_fragment>
   vec2 xy=abs(vUv*4.+vec2(0.,13.18));
   diffuseColor.a*=1.-smoothstep(88.,95.,max(xy.x,abs(vUv.y*4.+60.18)));
  `)
 }
 const patch=new T.Mesh(patchGeo,patchMat)
 patch.name="Park lawn";patch.receiveShadow=true;patch.renderOrder=-1;scene.add(patch)
 const skyDome=new T.Mesh(new T.SphereGeometry(4200,40,20),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms,
  vertexShader:`varying vec3 ray;
   void main(){ray=position; gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,
  fragmentShader:common+`varying vec3 ray;
   void main(){
    vec3 v=normalize(ray);
    vec3 c=mix(horizon(),skyTop,smoothstep(.015,.22,v.y));
    c=mix(c,skyTop*.69,smoothstep(.3,.93,v.y));
    gl_FragColor=vec4(c,1.);
    #include <encodings_fragment>
   }`
 }))
 skyDome.renderOrder=-2;skyDome.frustumCulled=false;scene.add(skyDome)

 // Продолжение аллеи в обе стороны от участка.
 for(const sign of [-1,1]){
  const v=[],u=[],faces=[]
  for(let i=0;i<=86;i++){
   const x=sign*(27.4+i),z=12.54
   for(const side of [-1,1]){
    const Z=z+side*1.32
    v.push(x,land(x,Z)+.061,Z);u.push(x/3.52,(Z-13.18)/3.52)
   }
   const k=i*2
   if(i)faces.push(k-2,k-1,k,k,k-1,k+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2))
  g.setIndex(faces);g.computeVertexNormals()
  const path=scene.getObjectByName('Court_Paving').material.clone()
  path.side=T.DoubleSide
  scene.add(new T.Mesh(g,path))
 }
 // Небольшие группы деревьев вне участка, дальние посадки прорежены по высоте.
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#463a2b';ctx.fillRect(124,115,8,141)
 for(let i=0;i<88;i++){
  const a=rnd()*6.28,r=Math.sqrt(rnd()),x=128+Math.cos(a)*r*77,y=108+Math.sin(a)*r*81
  const size=13+rnd()*19
  for(let j=0;j<67;j++){
   const b=rnd()*6.28,d=size*Math.sqrt(rnd()),s=(230-y*.59-d*Math.sin(b)*1.5)*(.65+.32*rnd())
   ctx.fillStyle='rgb('+s+','+s+','+s+')'
   ctx.beginPath();ctx.arc(x+Math.cos(b)*d,y+d*Math.sin(b),1+rnd()*5,0,6.29);ctx.fill()
  }
 }
 uniforms.tree={value:new T.CanvasTexture(canvas)}
 const base=new T.PlaneGeometry(1,1),trees=new T.InstancedBufferGeometry().copy(base)
 const occupied=window.addTown?.(height,common,uniforms)
 const roots=[],tints=[]
 for(let i=0;i<11500;i++){
  const a=rnd()*Math.PI*2,r=37+Math.pow(rnd(),1.3)*318
  const x=r*Math.sin(a),z=r*Math.cos(a)
  if(Math.abs(x)<38&&Math.abs(z)<25)continue
  if(Math.abs(x)<91&&z>-138&&z<20)continue
  if(occupied?.(x,z))continue
  if(r<60&&z>0&&Math.abs(x)<37)continue
  if(r<46||Math.abs(x)<66&&z>-102&&z<45||Math.abs(z-24)<8&&Math.abs(x)<110)continue
  if(r<120&&Math.abs(z-14.5-Math.sign(x)*8*(1-Math.cos((Math.abs(x)-32.5)*.049)))<4)continue
  if(noise(x/21,z/21)+rnd()*.24<.56)continue
  const h=(3+rnd()*5)*smooth(r,22,65)
  roots.push(x,height(x,z,r,a)-.32,z,h)
  tints.push(.05+.1*rnd(),.15+.14*rnd(),.046+.04*rnd())
 }
 trees.instanceCount=roots.length/4
 trees.setAttribute('root',new T.InstancedBufferAttribute(new Float32Array(roots),4))
 trees.setAttribute('tint',new T.InstancedBufferAttribute(new Float32Array(tints),3))
 const wood=new T.Mesh(trees,new T.ShaderMaterial({uniforms,
  vertexShader:`attribute vec4 root;attribute vec3 tint;
   varying vec3 P,C;varying vec2 tex;
   void main(){
    vec3 side=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
    float visible=smoothstep(-12.,7.,length(cameraPosition-root.xyz)-length(cameraPosition));
    vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
    P=root.xyz+visible*root.w*(side*position.x*.86+up*(uv.y-.42)+vec3(0.,.42,0.));
    tex=uv;C=tint;
    vec4 clip=projectionMatrix*viewMatrix*vec4(P,1.);
    if(visible<.12)clip=vec4(2.,2.,2.,1.);
    gl_Position=clip;
   }`,
  fragmentShader:common+`
   uniform sampler2D tree;
   varying vec3 P,C;varying vec2 tex;
   void main(){
    vec4 t=texture2D(tree,tex);if(t.a<.36)discard;
    vec3 c=C*t.rgb*(.11+.18*day+sunlight*(.3+tex.y*.45));
    gl_FragColor=vec4(atmosphere(c,P),1.);
    #include <encodings_fragment>
   }`
 }))
 wood.frustumCulled=false;wood.name='Groves';scene.add(wood)
 function tintValley(){
  dir.value.copy(sun.position).normalize()
  localLight.value.copy(hemi.color).multiplyScalar(hemi.intensity).add(sunlight.value.copy(sun.color).multiplyScalar(sun.intensity*dir.value.y))
  sunlight.value.copy(sun.color).multiplyScalar(sun.intensity*.83)
  day.value=smooth(hour.value,4.3,7)*(1-smooth(hour.value,18.4,21))
  mist.value=Math.exp(-Math.pow((hour.value-6)/1.9,2))+.52*Math.exp(-Math.pow((hour.value-19.6)/1.45,2))
 }
 tintValley()
 return tintValley
}
