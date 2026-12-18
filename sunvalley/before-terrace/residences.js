// Общий двор. У боковых корпусов своя отделка и расписание света.
function quarter(){
 const V=T.Vector3,pi=Math.PI,box=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,12)
 const disk=new T.CylinderGeometry(1,1,1,48)
 const roof=new T.CylinderGeometry(.04,1,1,4)
 const batches=new Map(),colors=new Map()
 const color=n=>{if(!colors.has(n))colors.set(n,new T.Color(n).convertSRGBToLinear());return colors.get(n)}
 const pavement=0xb7ae9e,wood=0xab6b3c,metal=0x343c40,white=0xeee7d4,green=0x357362,red=0xb9593b
 function item(g,c,x,y,z,w,h,d,ry=0,rx=0,rz=0){
  if(!batches.has(g))batches.set(g,[])
  const q=new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ'))
  batches.get(g).push([new T.Matrix4().compose(new V(x,y,z),q,new V(w,h,d)),color(c)])
 }
 const block=(...args)=>item(box,...args)
 const pole=(x,z,h,r=.07,c=metal)=>item(tube,c,x,h/2,z,r,h,r)
 const objects=scene.children.filter(o=>o.isInstancedMesh||o.name.startsWith('Maple')||o.isMesh&&o.material?.map?.image?.width===256&&o.material?.map?.image?.height===384)
 for(const side of [-1,1,0]){
  const group=new T.Group(),wing=house.clone()
  group.name=!side?'04 · Дуб':side===-1?'01 · Клён':'03 · Липа'
  group.position.set(side*43,0,side?-36:-80);group.rotation.y=-side*pi/2
  wing.name=group.name
  wing.traverse(o=>{
   if(!o.isMesh)return
   if(o.name==="Court_Garden")o.visible=false
   const m=o.material
   if(m.name==='Brick'||m.name==='Sand'){
    o.material=m.clone()
    o.material.color.copy(color(!side?(m.name==='Brick'?0xac8971:0xf1debc):m.name==='Brick'?(side<0?0x80604c:0xc1ae93):(side<0?0xe6c7a2:0x535455)))
   }else if(m.name.startsWith('Glass')){
    o.geometry=o.geometry.clone()
    const attr=o.geometry.attributes.roomId
    for(let i=0;i<attr.count;i++)attr.setX(i,attr.getX(i)+(!side?760:side<0?240:500))
   }else if(part(o))o.material=m.clone()
  })
  group.add(wing)
  for(const o of objects){
   const copy=o.clone();copy.customDepthMaterial=o.customDepthMaterial
   group.add(copy)
  }
  if(!side)finishFourth(group)
  scene.add(group)
 }
 // Дорожки связывают оба торца дома, детскую площадку и перголу.
 function walk(x,z,X,Z,w=2.2,y=-.038){
  block(pavement,(x+X)/2,y,(z+Z)/2,Math.hypot(X-x,Z-z)+.1,.089,w,-Math.atan2(Z-z,X-x))
 }
 for(const s of [-1,1]){
  walk(26.5*s,-9,28.5*s,-18)
  walk(28.5*s,-21,17*s,-21,2.35,-.034)
  walk(28.5*s,-51,17*s,-51,2.35,-.034)
  walk(17*s,-21,17*s,-51,2.35)
  walk(17*s,-21,11*s,-16)
  walk(17*s,-51,11*s,-56)
  walk(17*s,-36,7*s,-36,2,-.027)
 }
 walk(-11,-16,11,-16,2.2,-.036)
 walk(-11,-56,11,-56,2.2,-.036)
 item(disk,0xc99367,0,-.03,-36,10,.09,9)
 item(disk,0x759e87,-2,-.021,-36,7,.09,6.5)
 // Башенки с мостиком, горкой и лесенкой
 for(const x of [-4,0]){
  for(const j of [-1,1])for(const k of [-1,1])pole(x+j*.83,-36+k*.83,3.35,.086,wood)
  block(wood,x,1.25,-36,1.94,.18,1.94)
  item(roof,x?green:red,x,3.84,-36,1.73,1.26,1.73,pi/4)
  for(let i=-4;i<=4;i++)block(wood,x+i*.18,1.86,-36.85,.135,1.1,.06)
 }
 block(wood,-2,1.25,-36,2.2,.15,1.13)
 for(const s of [-1,1]){
  block(green,-2,2.1,-36+s*.57,2.4,.08,.08)
  for(let j=-5;j<=5;j++)block(wood,-2+j*.19,1.69,-36+s*.57,.058,.83,.06)
  block(red,s*.52,.84,-33.69,.085,.32,3.16,0,.427)
  block(wood,-4+s*.52,.68,-34.68,.09,1.68,.09,0,-.61)
 }
 block(0xd1d4cd,0,.68,-33.69,1.04,.08,3.16,0,.427)
 for(let i=1;i<=5;i++)block(wood,-4,i*.23,-34.13-i*.16,1,.07,.12)
 for(const x of [3,7])for(const s of [-1,1])block(wood,x,1.49,-37+s*.69,.15,3.33,.15,0,-s*.43)
 block(metal,5,3,-37,4.4,.14,.14)
 for(const x of [4.1,5.9]){
  block(green,x,.58,-37,.8,.12,.42)
  for(const s of [-1,1])block(metal,x+s*.35,1.8,-37,.032,2.42,.032)
 }
 // Пергола, скамьи и посадки
 walk(-4,-52,4,-52,6)
 for(const x of [-3.7,0,3.7])for(const z of [-54,-50])block(wood,x,1.53,z,.18,3.1,.18)
 for(const z of [-54,-50])block(wood,0,3.04,z,8.2,.24,.19)
 for(let j=-12;j<=12;j++)block(wood,j*.34,3.23,-52,.12,.22,5)
 function bench(x,z){
  for(const s of [-1,1])block(metal,x+s*.94,.23,z,.09,.46,.6)
  for(let k=0;k<4;k++)block(wood,x,.46,z+k*.15-.23,2.42,.07,.128)
  for(let k=0;k<3;k++)block(wood,x,.59+.14*k,z-.27,2.42,.12,.08)
 }
 for(const x of [-2,2])bench(x,-53.4)
 for(const x of [-9,9])bench(x,-23)
 let seed=75
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // Повторно используем геометрию клёна у центральной клумбы.
 const grove=[]
 for(const s of [-1,1])for(const [x,z] of [[22,-26],[21,-44],[12,-20],[14,-46],[23,-57],[10,-59],[14,-61],[30,7],[37,10],[24,32],[32,33],[43,32],[48,18],[55,18],[50,34],[57,32],[48,39],[55,42]]){
  if(s<0&&x>=24&&x<36&&z>=31)continue
  const scale=.89+rnd()*.55
  grove.push(new T.Matrix4().makeRotationY(rnd()*6.28).scale(new V(scale,scale,scale)).setPosition(x*s,0,z).multiply(new T.Matrix4().makeTranslation(-.3,0,-12.53)))
 }
 for(const name of ['Maple branches','Maple foliage']){
  const src=scene.getObjectByName(name),g=src.geometry,index=g.index.array,ids=[],pos=g.attributes.position
  for(let i=0;i<index.length;i+=3){
   const a=index[i]
   if(Math.abs(pos.getX(a))<5&&pos.getZ(a)>8)ids.push(a,index[i+1],index[i+2])
  }
  const geo=new T.BufferGeometry()
  for(const [key,attr] of Object.entries(g.attributes))geo.setAttribute(key,attr)
  geo.setIndex(ids)
  const mesh=new T.InstancedMesh(geo,src.material,grove.length)
  grove.forEach((m,i)=>mesh.setMatrixAt(i,m))
  mesh.castShadow=mesh.receiveShadow=true;mesh.customDepthMaterial=src.customDepthMaterial;scene.add(mesh)
 }
 for(const s of [-1,1])for(const z of [-28,-44]){
  block(0x716d60,13*s,.14,z,1.95,.37,7)
  const bush=scene.getObjectByName('Shrubs')
  const bed=new T.InstancedMesh(bush.geometry,bush.material,320)
  for(let j=0;j<320;j++){
   const q=new T.Quaternion().setFromEuler(new T.Euler(.58,rnd()*6.28,.12,'YXZ'))
   bed.setMatrixAt(j,new T.Matrix4().compose(new V(13*s+rnd()*1.46-.73,.31,z+rnd()*6.44-3.22),q,new V(.66,.52+rnd()*.62,1)))
   bed.setColorAt(j,color(j%3?0x638147:0x829548))
  }
  bed.receiveShadow=bed.castShadow=true;scene.add(bed)
 }

 // Улица с парковочными карманами и переходом
 const asphalt=0x565b5d
 block(asphalt,0,-.057,24,216,.095,7.2)
 block(pavement,0,-.04,28.9,178,.1,2.6)
 for(let i=-20;i<=20;i++)if(Math.abs(i)>0)block(white,i*5,-.006,24,2,.005,.11)
 for(let i=-5;i<=5;i++)block(white,0,-.005,24+i*.63,3.6,.006,.34)
 for(const x of [0,-15,15])walk(x,15.8,x,20.4,2.55)
 for(const sign of [-1,1]){
  const x=sign*8
  block(asphalt,x,-.061,18.14,10.4,.095,4.68)
  for(let i=-2;i<=2;i++)block(white,x+i*2.55,-.011,18.14,.09,.004,4.4)
 }
 const wheel=new T.CylinderGeometry(1,1,1,18)
 function car(x,z,c){
  block(c,x,.62,z,1.81,.69,4.22)
  block(0x283b46,x,1.14,z,1.63,.56,2.43)
  for(const sign of [-1,1]){
   block(0x212c34,x,.5,z+sign*2.11,1.78,.13,.065)
   block(white,x,.59,z+sign*2.15,.49,.12,.02)
   block(0x283b46,x,1.135,z+sign*1.36,1.62,.073,.743,0,sign*.81)
   block(c,x+sign*.946,1.085,z+.92,.214,.115,.18)
  }
  block(c,x,1.44,z,1.65,.095,2.46)
  for(const s of [-1,1]){
   for(const k of [-1,1]){
    item(wheel,0x232526,x+.87*s,.344,z+1.36*k,.34,.19,.34,0,0,pi/2)
    item(wheel,0xabb2b6,x+.97*s,.344,z+1.36*k,.195,.03,.195,0,0,pi/2)
    block(c,x+.809*s,1.13,z+1.14*k,.06,.6,.09)
    block(k>0?white:red,x+s*.61,.763,z+2.114*k,.45,.16,.018)
   }
   block(c,x+.817*s,1.14,z,.043,.6,.085)
  }
 }
 car(-11.82,18.13,0x465765);car(-6.72,18.13,white);car(4.18,18.13,0x87463a);car(9.27,18.13,0x78858c)
 // Небольшая галерея магазинов с открытой террасой, витрины обращены к дому.
 const bronze=0xdba359
 const canopy=new T.CylinderGeometry(.04,1,1,10)
 const windows=new T.BoxGeometry()
 for(const [x,label] of [[-29,'МАРКЕТ'],[-18,'КОФЕЙНЯ']]){
  block(0x93765c,x,2.04,36,10.95,4.15,8)
  block(metal,x,4.18,35.4,11,.32,9.6)
  block(wood,x,3.54,31.91,10.95,.96,.23)
  item(windows,0x42616b,x,1.5,31.94,10.48,2.95,.16)
  for(let i=-4;i<=4;i++)block(metal,x+i*1.27,1.5,31.81,.094,3,.13)
  block(metal,x,.14,31.8,10.58,.28,.15)
  block(metal,x,2.47,31.8,10.58,.083,.15)
  for(const j of [-1,1]){
   block(bronze,x+j*.18,1.23,31.675,.044,.77,.05)
   for(let i=0;i<4;i++)block(wood,x+j*5.32,1.5,32.26+i*.26,.38,3,.16)
  }
  block(metal,x,1.23,31.735,.068,2.46,.093)
  block(green,x,2.96,31.36,10.6,.12,1.32,-0,-.16)
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=128
  const ctx=canvas.getContext('2d');ctx.fillStyle='#fff7d9';ctx.font='bold 87px Arial';ctx.textAlign='center';ctx.fillText(label.split('').join(' '),512,96)
  const panel=new T.Mesh(new T.PlaneGeometry(6.6,.825),new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true}))
  panel.rotation.y=pi;panel.position.set(x,3.59,31.78);scene.add(panel)
 }
 walk(-34,31,-12.5,31,2,-.029)
 walk(-13,34,-5,34,7.8)
 for(const x of [-11,-7])for(const z of [32.2,35.8]){
  pole(x,z,2.46,.046);item(disk,wood,x,.82,z,.74,.079,.74)
  item(canopy,white,x,2.55,z,1.59,.61,1.59)
  for(const s of [-1,1]){pole(x+s,z,.44,.06);item(disk,green,x+s,.46,z,.31,.07,.31)}
 }

 // Общий материал для пятен тёплого света на дорожках.
 const pools=new T.InstancedMesh(new T.PlaneGeometry(),poolMat,32)
 pools.count=0;pools.frustumCulled=false
 function spot(x,z,w,d,y=.028){
  pools.setMatrixAt(pools.count++,new T.Matrix4().makeRotationX(-pi/2).scale(new V(w,d,1)).setPosition(x,y,z))
 }
 for(const side of [-1,1]){
  for(const z of [-28,-44])spot(16.9*side,z,2.6,6)
  for(const shift of [-28,-19.1,-10.8,10.8,19.1,28])spot(28.5*side,-36+shift,2.6,6)
  for(const z of [-21,-51])spot(33.6*side,z,2.2,3,1.102)
 }
 for(const x of [-33,-19,1.8,19,33]){spot(x,15,5,2.3);spot(x,29,5,2.6)}
 scene.add(pools)
 const lampsGeo=new T.BoxGeometry()
 for(const x of [-33,-19,1.8,19,33])for(const z of [16.4,28]){
  pole(x,z,4.44,.061)
  block(metal,x,4.45,z,.16,.11,1.3)
  item(lampsGeo,white,x,4.385,z,.128,.04,1.1)
 }
 for(const x of [-15,15])for(const z of [-22,-36,-50]){
  pole(x,z,3.44,.06);item(lampsGeo,white,x,3.47,z,.32,.27,.32)
 }
 const shop=new T.MeshStandardMaterial({roughness:.26}),bulbs=new T.MeshBasicMaterial()
 shop.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec3 ray=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    diffuseColor.rgb*=mix(vec3(.22,.52,.36),vec3(1.6,1.85,2.),smoothstep(-.2,.17,ray.y+.04*sin(ray.x*28.)));
    totalEmissiveRadiance*=.55+.45*smoothstep(0.,1.,gl_FragCoord.y/600.);
  `)
 }
 for(const [g,items] of batches){
  const mesh=new T.InstancedMesh(g,g===windows?shop:g===lampsGeo?bulbs:new T.MeshLambertMaterial(),items.length)
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.castShadow=mesh.receiveShadow=g!==lampsGeo;scene.add(mesh)
 }
 return ()=>{
  shop.emissive.setRGB(.65,.32,.105).multiplyScalar(lamps.value)
  bulbs.color.setRGB(.44+lamps.value,.45+.46*lamps.value,.4+.15*lamps.value)
 }
}

function finishFourth(group){
 const path=new T.Mesh(new T.BoxGeometry(2.2,.08,14),new T.MeshLambertMaterial({color:new T.Color(0xb7ae9e).convertSRGBToLinear()}))
 for(const sign of [-1,1]){
  const lane=path.clone();lane.position.set(17*sign,-.034,21.8);lane.receiveShadow=true;group.add(lane)
 }
 const pools=new T.InstancedMesh(new T.PlaneGeometry(),poolMat,6)
 ;[-28,-19.1,-10.8,10.8,19.1,28].forEach((x,i)=>pools.setMatrixAt(i,new T.Matrix4().makeRotationX(-Math.PI/2).scale(new T.Vector3(6,2.6,1)).setPosition(x,.028,14.5)))
 group.add(pools)
}
