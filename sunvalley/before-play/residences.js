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
 // Разрывы в бордюрах на пересечениях. Координаты вдоль фасада каждого корпуса.
 function openCurbs(mesh,side){
  const matrix=new T.Matrix4()
  let count=0
  for(let i=0;i<mesh.count;i++){
   mesh.getMatrixAt(i,matrix)
   const e=matrix.elements,x=e[12],z=e[14],w=e[0]
   // У Ясеня боковая аллея перекрывает край отмостки на обоих торцах.
   if(side===2&&Math.abs(Math.abs(x)-27.45)<.01&&z>3.5&&z<10.5)continue
   let cuts=[]
   if(side===2&&Math.abs(z-10.45)<.01)cuts.push([-28,-27.18],[27.18,28])
   if(Math.abs(z-15.77)<.01||Math.abs(z-13.23)<.01){
    if(side===1||side===-1){
     cuts=[[20.18,22.82],[-30.82,-28.18]].map(([a,b])=>side===1?[a,b]:[-b,-a])
     if(z>15)cuts.push([-16.175,-13.825],[13.825,16.175],side===1?[25.5,32.5]:[-32.5,-25.5])
    }else{
     cuts=[[27.18,29.82],[-29.82,-27.18]]
     if(z>15){
      const openings=side===0?[[16.3,1.225]]:[[15,1.225],[8,.975]]
      for(const [u,r] of openings)cuts.push([u-r,u+r],[-u-r,-u+r])
     }
    }
   }
   let left=x-w/2,right=x+w/2
   for(const [a,b] of cuts){
    if(right<=a||left>=b)continue
    if(left<a)right=a
    else left=b
   }
   if(right-left<.003)continue
   e[0]=right-left;e[12]=(left+right)/2
   mesh.setMatrixAt(count,matrix)
   if(count!==i)mesh.instanceColor.copyAt(count,mesh.instanceColor,i)
   count++
  }
  mesh.count=count
 }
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
  if(side)wing.getObjectByName('Court_Paving').position.y-=.009
  group.add(wing)
  for(const o of objects){
   const copy=o.clone();copy.customDepthMaterial=o.customDepthMaterial
   if(o.name==='Curbs')openCurbs(copy,side)
   group.add(copy)
  }

  scene.add(group)
 }
 // Плитка с общей раскладкой на стыках и полосой бордюра по краям.
 openCurbs(scene.getObjectByName('Curbs'),2)
 const stone=house.getObjectByName('Court_Paving').material
 const vertices=[],uv=[],tints=[],indices=[]
 function trail(points,width,y=.004,trim=true){
  const curve=new T.CatmullRomCurve3(points.map(([x,z])=>new V(x,0,z)))
  const n=points.length===2?1:Math.ceil(curve.getLength()*2.6)
  const r=width/2, offsets=[-r,-r+.115,r-.115,r]
  for(let i=0;i<=n;i++){
   const p=curve.getPointAt(i/n),dir=curve.getTangentAt(i/n)
   for(let j=0;j<3;j++){
    const edge=trim&&j!==1,c=color(edge?0x948d81:0xbdb7ae)
    for(let k=0;k<2;k++){
     const x=p.x+dir.z*offsets[j+k],z=p.z-dir.x*offsets[j+k]
     vertices.push(x,y,z);uv.push(x/3.52,(z-13.18)/3.52);tints.push(c.r,c.g,c.b)
    }
    const b=vertices.length/3-2
    if(i)indices.push(b-6,b,b-5,b,b+1,b-5)
   }
  }
 }
 function paths(){
  const g=new T.BufferGeometry()
  for(const [key,data,size] of [['position',vertices,3],['uv',uv,2],['color',tints,3]])g.setAttribute(key,new T.Float32BufferAttribute(data,size))
  g.setIndex(indices);g.computeVertexNormals()
  const m=new T.MeshStandardMaterial({map:stone.map,vertexColors:true,roughness:.95,bumpMap:stone.bumpMap,bumpScale:.003,side:T.DoubleSide})
  const mesh=new T.Mesh(g,m);mesh.name='Аллеи';mesh.receiveShadow=true;scene.add(mesh)
 }
 function walk(x,z,X,Z,w=2.2,y=-.038){
  block(pavement,(x+X)/2,y,(z+Z)/2,Math.hypot(X-x,Z-z)+.1,.089,w,-Math.atan2(Z-z,X-x))
 }
 for(const s of [-1,1]){
  const lane=(points,w,y,trim)=>trail(points.map(([x,z])=>[x*s,z]),w,y,trim)
  lane([[15,-15.82],[15,-16.24],[16,-18.45],[17,-21],[17.3,-27],[16.4,-36],[17.4,-44],[17,-51],[16.7,-57],[16.3,-63.75],[16.3,-64.18]],2.45)
  for(const z of [-21,-51])lane([[27.18,z],[17,z]],2.35,.006,false)
  lane([[16.6,-36],[9.7,-36]],2.05,.009,false)
  lane([[17,-51],[14,-54.6],[9.5,-56],[0,-56]],2.25,.008,false)
  lane([[5.15,-23.55],[5.4,-21.4],[7.2,-18.6],[8,-16.23],[8,-15.82]],1.95,.009)
  lane([[26.35,9.9],[26.35,12.5]],2.25,.007,false)
 }
 trail([[-27.45,12.54],[27.45,12.54]],2.04,.005)
 for(const x of [0,-15,16.4])trail([[x,12.5],[x,20.4]],2.46,.008,false)
 trail([[-6.13,-24.58],[6.13,-24.58]],2.66,.011,false)
 trail([[0,-27.4],[0,-25.8]],1.96,.012,false)
 trail([[0,-49.1],[0,-44.75]],1.42,.01)
 paths()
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
// Садовая гостиная и места для родителей
 const strips=new T.BoxGeometry(), oak=[0xb27e53,0xa26c46,0xbd885b,0xad774f],frame=0x343937
 const timber=(i,...args)=>block(oak[Math.abs(i)%4],...args)
 const plants=[[],[]]
 let gardenSeed=431
 const rand=()=>((gardenSeed=Math.imul(gardenSeed,1664525)+1013904223>>>0)/4294967296)
 function planter(x,z,w,d,h){
  block(0x81796d,x,h/2,z,w,h,d)
  block(0xb8afa0,x,h-.035,z,w+.04,.07,d+.04)
  block(0x503e30,x,h,z,w-.14,.02,d-.14)
  const n=Math.ceil(w*d*15)
  for(let i=0;i<n;i++){
   const X=x+(rand()-.5)*(w-.19),Z=z+(rand()-.5)*(d-.19)
   const flower=i%5===0,H=(flower ? .52 : .33)+rand()*.38
   for(let k=0;k<6;k++){
    const rot=new T.Quaternion().setFromEuler(new T.Euler(rand()*.68,k*1.05+rand(),.1,'YXZ'))
    plants[+flower].push([new T.Matrix4().compose(new V(X,h,Z),rot,new V(.36+rand()*.32,H,1)),flower?0xffffff:[0x687e38,0x486336,0x92a55e][i%3]])
   }
  }
 }
 function seat(x,z,s,swing=false){
  for(let i=0;i<6;i++)timber(i,x,.46,z+s*(i-2.5)*.099,2.45,.055,.09)
  for(let i=0;i<5;i++)timber(i,x,.565+i*.098,z-s*(.259+i*.014),2.45,.087,.044,0,-s*.14)
  for(const j of [-1,1]){
   const X=x+j*1.04
   block(frame,X,.405,z,.064,.06,.59)
   block(frame,X,.69,z-s*.33,.052,.62,.05,0,-s*.14)
   block(frame,X,.67,z,.048,.046,.54)
   block(frame,X,.536,z+s*.22,.045,.28,.045)
   if(swing){
    for(const k of [-1,1]){
     item(tube,0x51453b,X,1.534,z+k*.19,.015,2.26,.015,0,-k*.078)
     block(frame,X,2.65,z+k*.102,.09,.095,.082)
    }
   }else{
    for(const k of [-1,1])block(frame,X,.205,z+k*.21,.068,.4,.06)
    block(frame,X,.055,z,.07,.07,.54)
   }
  }
 }
 block(0x594839,0,-.025,-52,9.4,.085,5.9)
 for(let i=0;i<40;i++)timber(i,0,.025,-54.876+i*.1475,9.4,.025,.14)
 for(const z of [-54.25,-49.75]){
  block(frame,0,2.78,z,8.96,.2,.16)
  for(const x of [-4.38,4.38]){
   block(frame,x,1.36,z,.17,2.72,.17)
   block(frame,x,.14,z,.22,.22,.22)
  }
 }
 for(const x of [-4.38,4.38,-3.14,-1.06])block(frame,x,2.78,-52,.16,.2,4.38)
 for(let i=-22;i<=22;i++)timber(i,i*.19,2.954,-52,.085,.15,4.94)
 for(const s of [-1,1]){
  for(let j=0;j<15;j++)timber(j,s*4.38,1.352,-54+j*.17,.095,2.64,.083)
  for(let j=0;j<20;j++)timber(j,s*(1.23+j*.157),1.352,-54.25,.09,2.64,.09)
  item(strips,white,2.5*s,2.67,-49.75,3.36,.026,.045)
  planter(s*4.97,-52,1.06,5.92,.39)
  planter(s*3.13,-48.68,4.74,.72,.32)
  planter(s*2.65,-22.84,3.05,.86,.38)
  seat(s*2.83,-23.88,-1)
 }
 seat(-2.1,-52,1,true)
 seat(2.28,-53.48,1)
 for(const [x,z,r,h] of [[2.25,-52.4,.54,.62],[3.04,-52.1,.32,.49]]){
  item(tube,frame,x,h/2,z,.054,h,.054)
  item(disk,frame,x,.056,z,r*.61,.04,r*.61)
  item(disk,frame,x,h,z,r,.05,r)
  item(disk,0xc99868,x,h+.034,z,r-.016,.026,r-.016)
 }
 plants.forEach((list,i)=>{
  const src=scene.getObjectByName(i?'Flowers':'Shrubs'),bed=new T.InstancedMesh(src.geometry,src.material,list.length)
  list.forEach(([m,c],j)=>{bed.setMatrixAt(j,m);bed.setColorAt(j,color(c))})
  bed.castShadow=bed.receiveShadow=true;scene.add(bed)
 })
 let seed=75
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 // Повторно используем геометрию клёна у центральной клумбы.
 const grove=[]
 for(const s of [-1,1])for(const [x,z] of [[22,-26],[21,-44],[10.45,-20.7],[14,-46],[23,-57],[10,-59],[13,-61],[30,7],[37,10],[24,32],[32,33],[43,32],[48,18],[55,18],[50,34],[57,32],[48,39],[55,42]]){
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
 plantGarden()
 // Мягкие контактные тени под мебелью
 const shade=document.createElement('canvas');shade.width=shade.height=128
 const ctx=shade.getContext('2d')
 const grad=ctx.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'rgba(30,16,6,.59)');grad.addColorStop(.54,'rgba(30,16,6,.38)');grad.addColorStop(1,'rgba(30,16,6,0)')
 ctx.fillStyle=grad;ctx.fillRect(0,0,128,128)
 const shadows=[[-2.1,-52,3.9,1.56],[2.28,-53.48,3.9,1.51],[2.25,-52.4,1.87,1.47],[3.04,-52.1,1.06,.98],[-2.83,-23.88,3.88,1.48],[2.83,-23.88,3.88,1.48]]
 const shadowMesh=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false}),shadows.length)
 shadows.forEach(([x,z,w,d],i)=>shadowMesh.setMatrixAt(i,new T.Matrix4().makeRotationX(-pi/2).scale(new V(w,d,1)).setPosition(x,z < -48 ? .041 : .019,z)))
 scene.add(shadowMesh)
 // Улица с парковочными карманами и переходом
 const asphalt=0x565b5d
 block(asphalt,0,-.057,24,216,.095,7.2)
 block(pavement,0,-.04,28.9,178,.1,2.6)
 for(let i=-20;i<=20;i++)if(Math.abs(i)>0)block(white,i*5,-.006,24,2,.005,.11)
 for(let i=-5;i<=5;i++)block(white,0,-.005,24+i*.63,3.6,.006,.34)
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
 const pools=new T.InstancedMesh(new T.PlaneGeometry(),poolMat,80)
 pools.count=0;pools.frustumCulled=false
 function spot(x,z,w,d,y=.028){
  pools.setMatrixAt(pools.count++,new T.Matrix4().makeRotationX(-pi/2).scale(new V(w,d,1)).setPosition(x,y,z))
 }
 for(const side of [-1,1]){
  for(const z of [-21,-51])spot(33.6*side,z,2.2,3,1.102)
 }
 for(const x of [-33,-19,1.8,19,33]){spot(x,15,5,2.3);spot(x,29,5,2.6)}
 for(const s of [-1,1])spot(s*2.4,-51.56,5.5,6,.048)
 scene.add(pools)
 const lampsGeo=new T.BoxGeometry()
 for(const x of [-33,-19,1.8,19,33])for(const z of [16.4,27.24]){
  pole(x,z,4.44,.061)
  block(metal,x,4.45,z,.16,.11,1.3)
  item(lampsGeo,white,x,4.385,z,.128,.04,1.1)
 }
 // Фонари на газоне. Консоль и световое пятно направлены к дорожке.
 function lantern(x,z,X,Z,h=3.55){
  const a=-Math.atan2(Z-z,X-x),dx=Math.cos(a),dz=-Math.sin(a)
  pole(x,z,h,.056,frame)
  item(tube,frame,x,.145,z,.105,.39,.105)
  item(tube,0x937251,x,.36,z,.067,.055,.067)
  block(frame,x+dx*.41,h,z+dz*.41,.98,.09,.17,a)
  item(lampsGeo,white,x+dx*.56,h-.052,z+dz*.56,.61,.024,.124,a)
  spot(X,Z,Math.abs(dx)>.7?3:5.6,Math.abs(dx)>.7?5.6:3)
 }
 function bollard(x,z,X,Z){
  block(frame,x,.34,z,.125,.78,.125)
  item(lampsGeo,white,x,.77,z,.115,.12,.115)
  block(frame,x,.854,z,.15,.055,.15)
  spot(X,Z,2.45,2.55)
 }
 for(const s of [-1,1]){
  for(const x of [10.8,19.1]){
   lantern(x*s,-12.56,x*s,-14.5)
   lantern(x*s,-67.44,x*s,-65.5)
   for(const k of [-1,1])lantern(30.44*s,-36+k*x,28.5*s,-36+k*x)
  }
  for(const z of [-10,-62])lantern(30.45*s,z,28.5*s,z)
  for(const z of [-24,-39,-49]){
   const X=z===-39?16.67:17.17
   lantern((X-1.78)*s,z,X*s,z)
  }
  for(const z of [-30,-42])lantern(8.8*s,z,7.25*s,z+(z===-30?-1:1),4.1)
  bollard(6.66*s,-24.6,5.75*s,-24.6)
  bollard(3.37*s,-19,5.26*s,-19)
  bollard(1.15*s,-47.36,.46*s,-47.36)
  bollard(5.96*s,-54.32,5.96*s,-55.77)
 }

 const led=new T.MeshBasicMaterial()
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
  const mesh=new T.InstancedMesh(g,g===strips?led:g===windows?shop:g===lampsGeo?bulbs:new T.MeshLambertMaterial(),items.length)
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.castShadow=mesh.receiveShadow=g!==lampsGeo&&g!==strips;scene.add(mesh)
 }
 return ()=>{
  led.color.setRGB(.45+lamps.value*1.8,.41+lamps.value,.32+lamps.value*.25)
  shop.emissive.setRGB(.65,.32,.105).multiplyScalar(lamps.value)
  bulbs.color.setRGB(.44+lamps.value,.45+.46*lamps.value,.4+.15*lamps.value)
 }
}

