// Координаты от продольной оси здания. Наружная рама совпадает с entry.js.
// Единые оси лестницы, окна и скамьи для модели и поэтажных схем.
function yasenLanding(flats){
 const axis=14.96,left=flats[1].right,right=flats[7].left
 return {axis,left,right,split:left+2.39,run:2.52,depth:3.64,windowWidth:1.51,
  bench:{x:left+.31,z:6.18,width:.51,length:1.64}}
}
const yasenVestibule={inside:6.88,outside:8.12,width:2}
function yasenSection(level=2){
 const flats=[
  {layout:41,bedroom:{axis:2.14,leaf:.76},divider:2.6,tub:true,laundry:'bath',view:5,width:7.7,entry:4.43},
  {layout:42,divider:2.83,tub:false,laundry:'kitchen',view:6,width:5.55,entry:2.63},
  {layout:43,bedroom:{axis:2.185,leaf:.82},divider:2.7,tub:true,laundry:'kitchen',view:7,width:7.88,entry:3.71,street:true},
  {layout:44,divider:3,tub:false,laundry:'bath',view:8,width:5.53,entry:2.69,street:true},
  {layout:45,divider:2.75,tub:true,laundry:'kitchen',view:9,width:5.72,entry:2.64,street:true},
  {layout:46,divider:2.84,tub:false,laundry:'bath',view:10,width:6.07,entry:5.405,bathX:3.01,street:true},
  {layout:47,divider:2.96,tub:false,laundry:'bath',view:11,width:2.96,entry:.86,extension:4.36,sideWindow:-2.23,sideWidth:1.44,sideSill:.78,sideHeight:1.68,endKitchen:true},
  {layout:48,divider:2.802,tub:true,laundry:'bath',view:12,width:5.46,entry:2.59}
 ]
 // По оси фасада от середины дома к торцу. Локальная X уличных квартир обратная.
 let street=0,yard=0
 const end=25.2-flats[6].width
 // Граница эркера и балкона на внешней стене из model.py.
 const bayEdge={41:2.48,42:10.63,43:5.33,44:10.24,45:16.39,46:21.59,48:19.27}
 for(const f of flats){
  f.level=level
  f.number=f.layout+8*(level-2)
  if(f.layout===48&&level>1)f.fridgeZ=f.number>=56?4.399:1.379
  f.glassOffice=f.number===43
  if(level===1){
   f.view+=3 // В вестибюле восемь общих ракурсов.
   if(f.number===34||f.number===40){
    // У обеих студий эркер остаётся частью общего холла.
    const left=f.number===34
    f.studio={hallX:left?f.divider:0,hallWidth:left?f.width-f.divider:f.divider,
     hallZ:3.64,kitchenX:left?.33:f.width-.33,start:2.71,length:1.88,
     bedX:left?.504:f.divider+.56,bedZ:left?5.635:5.01,
     fridgeX:f.width-.34,fridgeZ:left?2.56:2.34}
   }
  }
  if(f.number===35)f.childBed={kind:'cot',x:.445,z:5.737,w:.708,d:1.268}
  // Спальные места в детских зонах и их габариты на плане.
  if(f.number===57)f.childBed={kind:'bunkBed',x:.607,z:3.83,w:1,d:2}
  if(f.number===59)f.childBed={kind:'cot',x:.445,z:5.737,w:.708,d:1.268}
  if(f.number===64)f.childBed={kind:'juniorBed',x:.932,z:5.973,w:1.714,d:.8}
  f.left=f.street?street:f.extension?end:f.layout===48?end-f.width:yard
  f.right=f.left+f.width
  if(!f.extension){
   f.bayRight=[42,44,46].includes(f.layout)
   f.joint=f.street?f.right-bayEdge[f.layout]:bayEdge[f.layout]-f.left
  }
  if(f.layout===43||f.layout===41)
   f.extraWindow={center:f.street?f.right-1.18:6.43,width:1.31,height:1.55}
  if(!f.extension)f.bay=bayOutline(f)
  f.balcony=balconyBounds(f)
  f.doorX=f.extension?end:f.street?f.right-f.entry:f.left+f.entry
  f.x=f.extension?-25.75:-(f.left+f.width/2)
  if(f.street)street=f.right
  else yard=f.right
 }
 return flats
}

// Этажи Ясеня используют одну камеру и одну панель навигации.
function createLobby(){
 const eye=new T.PerspectiveCamera(68,1,.085,32)
 const controls=new T.OrbitControls(eye,ren.domElement)
 controls.enabled=false;controls.enablePan=false;controls.enableZoom=false
 controls.rotateSpeed=-.48;controls.minPolarAngle=.46;controls.maxPolarAngle=2.57
 controls.addEventListener('change',()=>{if(inLobby)cameraChanged()})
 const outer=yasenVestibule.outside-3.24,inner=yasenVestibule.inside-3.24
 const depth=outer-inner,center=(outer+inner)/2
 let views=[
  [-2.69,1.53,2.07,.71,1.37,2.73,82],
  [-1.76,1.59,2.77,-4.1,1.46,3.48,73],
  [-1.34,1.52,-3.95,-.92,1.41,-.84,74],
  [-.13,1.52,1.87,0,1.46,outer,82],
  [1.74,1.47,2.83,4.03,1.31,3.49,76],
  [2.17,1.47,1.72,2.77,1.38,4.7,73],
  [-2.13,1.47,-3.14,-9,1.34,-3.25,76],[1.91,1.47,-3.25,7,1.34,-3.25,76]
 ]
 const keys=[...hallNav.querySelectorAll('[data-hall]')]
 function select(i){
  if(current===upper){
   const start=current===ground?6:1
   const door=i===start?upper.flats[0]:i===start+1?upper.flats[5]:upper.flats.find(a=>a.view===i)
   if(door)chosen=door
   enterFlat.hidden=current===ground&&!door
   enterFlat.textContent='Войти в № '+chosen.number+' →'
  }
  const [x,y,z,X,Y,Z,f]=views[i]
  eye.position.set(x,y,z)
  controls.target.set(X,Y,Z).sub(eye.position).setLength(.009).add(eye.position)
  eye.fov=eye.aspect<1?87:f;eye.updateProjectionMatrix()
  keys.forEach((k,j)=>k.setAttribute('aria-pressed',i===j))
  controls.update();draw()
 }
 keys.forEach((k,i)=>k.onclick=()=>select(i))

 const labels=keys.map(k=>k.textContent),changeFloor=$('.hall-level')
 const enterFlat=$('.flat-enter')
 const ascend=$('.hall-up')
 const landings=new Map()
 let chosen,upper=null,current=null,flat=null
 function show(floor,i=0){
  current=floor
  eye.near=floor.plan ? .055 : .085
  views=floor.views
  while(keys.length<floor.labels.length){
   const index=keys.length,key=document.createElement('button')
   key.dataset.hall=index
   key.onclick=()=>select(index)
   keys[0].parentElement.append(key)
   keys.push(key)
  }
  keys.forEach((key,j)=>{key.hidden=!floor.labels[j];key.textContent=floor.labels[j]||''})
  enterFlat.hidden=floor!==upper
  ascend.hidden=floor===ground||floor!==upper||floor.level>=4
  if(!ascend.hidden)ascend.textContent='↑ '+(floor.level+1)+' этаж'
  changeFloor.textContent=floor===flat?'← На этаж':floor===ground?'↑ 2 этаж':'↓ '+(floor.level-1)+' этаж'
  if(floor===flat){
   for(const light of floor.daylights)light.intensity=.98-.91*lamps.value
   floor.outlook();floor.refresh()
  }
  else floor.window.color.setRGB(1-.85*lamps.value,1-.78*lamps.value,1-.66*lamps.value)
  if(floor.bayGlass)floor.bayGlass.color.copy(floor.window.color).multiplyScalar(1.36)
  select(i)
 }
 function visitLevel(level){
  if(!landings.has(level))landings.set(level,buildRoom(level))
  // У лифта остаёмся у лифта, с лестницы выходим на площадку.
  const lift=current===upper&&current!==ground&&level>1&&keys[4].getAttribute('aria-pressed')==='true'
  upper=landings.get(level)
  chosen=upper.flats[0]
  show(upper,lift?4:0)
 }
 changeFloor.onclick=()=>{
  if(current===flat)show(upper,flat.plan.view)
  else visitLevel(current===ground?2:current.level-1)
 }
 ascend.onclick=()=>visitLevel(current.level+1)
 // Кэшируем код, но держим в видеопамяти только одну квартиру.
 function releaseFlat(){
  if(!flat)return
  const resources=new Set([...flat.targets,...flat.textures])
  flat.room.traverse(o=>{
   if(o.isInstancedMesh)resources.add(o)
   if(o.geometry)resources.add(o.geometry)
   if(o.material){
    resources.add(o.material)
    if(o.material.map&&!flat.targets.some(t=>t.texture===o.material.map))resources.add(o.material.map)
   }
   if(o.shadow?.map)resources.add(o.shadow.map)
  })
  for(const r of resources)r.dispose()
  flat=null
 }
 async function openFlat(plan,label,valid){
  await Promise.all(['flat','layouts','styles','interior','flat'+plan.number].map(loadHallScript))
  if(!valid())return
  if(flat?.plan!==plan){
   // Перейти на площадку перед освобождением текущей сцены.
   if(current===flat)show(upper,flat.plan.view)
   releaseFlat()
   flat=buildRoom(plan.level,plan)
  }
  const i=label===undefined?0:flat.labels.indexOf(label)
  if(i<0)throw Error('Нет ракурса '+label+' в № '+plan.number)
  upper=landings.get(plan.level)
  chosen=plan
  if(current===flat)select(i)
  else show(flat,i)
 }
 enterFlat.onclick=async()=>{
  const plan=chosen
  enterFlat.disabled=ascend.disabled=changeFloor.disabled=true
  enterFlat.textContent='Открываем…'
  try{
   await openFlat(plan,undefined,()=>inLobby&&current===upper&&chosen===plan)
  }catch(e){
   console.error(e)
   if(inLobby&&current===upper&&chosen===plan)show(upper,plan.view)
  }finally{
   enterFlat.disabled=ascend.disabled=changeFloor.disabled=false
   enterFlat.textContent='Войти в № '+chosen.number+' →'
  }
 }
 const ground=buildRoom(1)
 landings.set(1,ground)
 function buildRoom(level,plan=null){
  const upstairs=level>1
  const inside=!!plan
  const room=new T.Scene()
  room.background=new T.Color(0xdcd4c4).convertSRGBToLinear()
  const V=T.Vector3,pi=Math.PI,iron=0x313738,brass=0xc99656,cream=0xede4d2
  const oak=0xb77e50,pine=0x285149,coal=0x20282a,rock=0xa89d8c
  const batches=new Map(),cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,16)
  const lit=new T.BoxGeometry(),globe=inside?new T.CylinderGeometry(1,1,1,24):null
  function add(g,c,p,size,q){
   if(!batches.has(g))batches.set(g,[])
   batches.get(g).push([new T.Matrix4().compose(p,q,size),new T.Color(c).convertSRGBToLinear()])
  }
  const part=g=>(c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>add(g,c,new V(x,y,z),new V(w,h,d),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)))
  const box=part(cube),lamp=part(lit),cylinder=part(tube)
  function rail(c,a,b,r){
   const p=new V(...a),v=new V(...b).sub(p)
   add(tube,c,p.addScaledVector(v,.5),new V(r,v.length(),r),new T.Quaternion().setFromUnitVectors(new V(0,1,0),v.normalize()))
  }
  function panel(x,y,z,w,h,angle,paint){
   const canvas=document.createElement('canvas')
   canvas.width=512;canvas.height=Math.round(512*h/w)
   const ctx=canvas.getContext('2d')
   ctx.scale(canvas.width/w,canvas.height/h);paint(ctx)
   const tex=new T.CanvasTexture(canvas);tex.encoding=T.sRGBEncoding;tex.anisotropy=4
   const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}))
   mesh.position.set(x,y,z);mesh.rotation.y=angle;room.add(mesh);return mesh
  }
  function text(c,label,x,y,size,color='#efcf98',font='Georgia'){
   c.textAlign='center';c.textBaseline='middle';c.font=size+'px '+font;c.fillStyle=color;c.fillText(label,x,y)
  }
  function apartmentDoors(first,offset){
   // Поворот торцевой двери вместе с фурнитурой, номером и ковриком.
   let end=false
   const shift=fn=>(c,x,y,z,w,h,d,rz=0,ry=0,rx=0)=>end?
    fn(c,z,y,offset-x,w,h,d,rz,ry+pi/2,rx):fn(c,x,y,z+offset,w,h,d,rz,ry,rx)
   const shiftedPanel=(x,y,z,w,h,a,paint)=>end?panel(z,y,offset-x,w,h,a+pi/2,paint):panel(x,y,z+offset,w,h,a,paint)
   const point=([x,y,z])=>end?[z,y,offset-x]:[x,y,z+offset]
   const shiftedRail=(c,a,b,r)=>rail(c,point(a),point(b),r)
   return makeDoors(shift(box),shift(cylinder),shift(lamp),shiftedPanel,shiftedRail)
   function makeDoors(box,cylinder,lamp,panel,rail){
    // Один лист орехового шпона для всех полотен. Рисунок волокон изгибается вокруг сучков.
    const veneer=document.createElement('canvas')
    veneer.width=512;veneer.height=1024
    const ctx=veneer.getContext('2d')
    let seed=41
    function random(){
     seed=seed*16807%2147483647
     return seed/2147483647
    }
    ctx.fillStyle='#986745';ctx.fillRect(0,0,512,1024)
    const knots=[[93,372,21],[297,727,32],[441,143,15],[212,88,11]]
    for(let i=0;i<2500;i++){
     const x=random()*530-9
     ctx.strokeStyle=random()<.48?'#452514':'#e6ad72'
     ctx.globalAlpha=.035+random()*.13
     ctx.lineWidth=i<120?5+random()*14:.32+random()*.95
     ctx.beginPath()
     for(let y=0;y<=1024;y+=8){
      let u=x+2*Math.sin(y*.012+x*.04)+Math.sin(y*.033+x*.11)+random()*.65
      for(const [cx,cy,r] of knots){
       const dx=(x-cx)/r,dy=(y-cy)/(r*4)
       u+=r*dx/(.18+dx*dx+dy*dy)
      }
      ctx.lineTo(u,y)
     }
     ctx.stroke()
    }
    ctx.globalAlpha=1
    const shade=ctx.createLinearGradient(0,0,0,1024)
    shade.addColorStop(0,'#28180fb0');shade.addColorStop(.026,'#ffcf7d33')
    shade.addColorStop(.27,'#00000000');shade.addColorStop(.86,'#0000000a');shade.addColorStop(1,'#170e0880')
    ctx.fillStyle=shade;ctx.fillRect(0,0,512,1024)
    const map=new T.CanvasTexture(veneer)
    map.encoding=T.sRGBEncoding;map.anisotropy=4
    const leaves=new T.InstancedMesh(new T.BoxGeometry(1.04,2.145,.064),new T.MeshPhongMaterial({map,shininess:24,specular:0x16110c}),8)
    room.add(leaves)
    function door(number,x,s,wall,turned=false){
     end=turned
     const depth=z=>s*(wall+z-1.28)
     const signX=x+(turned ? .75 : -s*.79),lock=x-s*.425
     const face=(color,X,y,z,r,d)=>rail(color,[X,y,depth(z)],[X,y,depth(z-d)],r)
     box(iron,x,1.146,depth(1.206),1.25,2.292,.152)
     box(0x111516,x,1.117,depth(1.123),1.125,2.234,.031)
     leaves.setMatrixAt(number-first,end?new T.Matrix4().makeRotationY(pi/2).setPosition(depth(1.083),1.108,offset-x):new T.Matrix4().makeTranslation(x,1.108,offset+depth(1.083)))
     leaves.setColorAt(number-first,new T.Color(number%2?0xfff8ed:0xe3dddb).convertSRGBToLinear())
     box(iron,x,.017,depth(1.076),1.115,.034,.162)
     box(0x968677,x,.035,depth(1.025),1.076,.008,.055)
     for(let i=0;i<5;i++)box(i%2?oak:0x946449,signX+(i-2)*.062,1.14,depth(1.21),.045,2.28,.20)
     // Узкая рифлёная вставка со стороны петель, латунный кант.
     box(0x382518,x+s*.372,1.108,depth(1.049),.245,2.14,.009)
     for(let i=0;i<10;i++)box(i%2?0x815337:0x77492e,x+s*(.264+i*.024),1.108,depth(1.041),.018,2.14,.014)
     box(brass,x+s*.246,1.108,depth(1.044),.009,2.14,.018)
     for(const y of [.26,1.61,1.93]){
      cylinder(iron,x+s*.53,y,depth(1.056),.016,.126,.016)
      cylinder(brass,x+s*.53,y,depth(1.056),.017,.009,.017)
     }
     // Глазок, броненакладка цилиндра, розетка и рычаг с возвратом к полотну.
     face(brass,x,1.56,1.053,.018,.01)
     face(coal,x,1.56,1.044,.012,.006)
     face(0x89a5ac,x,1.56,1.039,.006,.003)
     for(const y of [.928,1.062]){
      face(coal,lock,y,1.054,.036,.014)
      face(brass,lock,y,1.041,.029,.007)
     }
     face(iron,lock,.928,1.035,.018,.004)
     face(0xb09b75,lock,.928,1.032,.011,.004)
     box(coal,lock,.928,depth(1.026),.004,.014,.004)
     face(brass,lock,1.062,1.036,.016,.061)
     box(brass,lock+s*.067,1.062,depth(.976),.16,.025,.026)
     box(0x483328,lock+s*.072,1.062,depth(.962),.113,.014,.006)
     box(brass,lock+s*.14,1.062,depth(.99),.018,.025,.032)
     box(pine,signX,1.58,depth(1.087),.324,.306,.084)
     panel(signX,1.58,depth(1.038),.32,.29,s>0?pi:0,c=>{
      c.strokeStyle='#c49a62';c.lineWidth=.004;c.strokeRect(.012,.01,.296,.27)
      text(c,String(number),.16,.153,.166)
     })
     box(coal,signX,1.25,depth(1.082),.078,.124,.074)
     face(brass,signX,1.237,1.047,.023,.009)
     face(iron,signX,1.237,1.039,.017,.005)
     lamp(0xffe5ad,signX,1.279,depth(1.041),.022,.005,.011)
     box(iron,x,2.343,depth(1.195),.97,.07,.20)
     lamp(0xffe5af,x,2.303,depth(1.167),.9,.014,.068)
     if(number%3!==0){
      box(0x443e35,x,.008,depth(.727),.883,.016,.547)
      box(number%2?0x967552:0x526352,x,.018,depth(.727),.833,.008,.502)
      for(let j=-1;j<=1;j++)box(0x403e33,x,.023,depth(.727)+j*.062,.67,.004,.015)
     }
    }
    return door
   }
  }
  let floor
  function landing(){
   const flats=yasenSection(level)
   return buildLanding({flats,door:apartmentDoors(flats[0].number,upstairs?0:-3.24),
    box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock})
  }
  if(inside){
   const decor=flatDecor(room)
   floor=buildFlat({room,part,...decor,shade:part(new T.CylinderGeometry(.39,1,1,32)),glow:part(globe),box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock},{...plan,furnish:window['furnish'+plan.number]})
   floor.plan=plan
   const setup=flatFinish(room,batches,cube,decor.occluders,plan.extension,floor.wood)
   floor.textures=setup.textures
   floor.refresh=setup.refresh
   floor.surface=setup.material('hard')
   decor.finish(setup.material)
  }else if(upstairs){
   floor=landing()
  }else{
  const common=landing()
  box(cream,0,3.09,2.91,6.9,.18,3.29)
  box(rock,0,-.036,center,3.16,.072,depth)
  box(cream,0,-.042,(inner+2.35)/2,3.16,.08,inner-2.35)
  box(cream,0,2.78,(outer+4.51)/2,2.84,.44,outer-4.51)
  box(cream,0,-.042,1.83,6.83,.08,1.04)
  for(const s of [-1,1]){
   box(cream,s*3.44,1.5,1.83,.14,3,1.04)
   box(cream,s*2.57,1.5,1.31,1.76,3,.12)
   // Эркеры по сторонам входа повторяют профиль bay() из model.py.
   box(cream,s*2.51,-.042,2.378,1.86,.08,.056)
   box(cream,s*3.82,1.5,2.34,.92,3,.13)
   box(cream,s*4.27,1.5,3.44,.12,3,2.21)
   // Боковые простенки продолжают стойки портала до внутренней рамы.
   box(cream,s*1.21,1.5,center,2.42-yasenVestibule.width,3,depth)
   box(oak,s*1.21,1.49,inner-.014,.41,2.98,.025)
   box(iron,s*1.21,.068,inner-.032,.42,.136,.018)
   box(cream,s*2.92,3.108,3.95,2.86,.184,3.16)
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)
    box((i+j)%2?0xc4bbaf:0xcac0af,s*(1.922+i*.682),-.014,2.788+j*.766,.679,.028,.763)
   // Верхние фрамуги и простенки у наружной двери.
   box(cream,s*1.5,1.5,(inner+4.55)/2,.16,3,4.55-inner)
   box(iron,s*1.223,1.28,outer,.397,2.56,.11)
   for(let j=0;j<5;j++)box(j%2?oak:0x965d37,s*(1.086+j*.075),1.28,outer-.086,.065,2.56,.084)
   box(cream,s*.71,2.78,outer,1.42,.44,.143)
   // Торцы внутренней рамы.
   for(const y of [.135,2.44,2.935])box(iron,s*1.41,y,inner,.084,.105,.14)
   for(const z of [2.47,center]){
    const x=s*(z===center ? .58 : 1.37)
    cylinder(iron,x,z===center?2.55:2.993,z,.095,.024,.095)
    cylinder(0xffe4b9,x,z===center?2.528:2.977,z,.075,.013,.075)
   }
  }
  // Указатель на тыльной стене лестницы напротив тамбура.
  for(let i=0;i<24;i++)box(i%3?oak:0x946449,-1.61+i*.087,1.5,1.342,.066,3,.046)
  box(pine,-.61,1.53,1.392,1.72,1.285,.078)
  panel(-.61,1.53,1.436,1.68,1.24,0,c=>{
   text(c,'Ясень',.84,.363,.33)
   text(c,'П О Д Ъ Е З Д   0 2',.84,.658,.078,'#f1ead5','Arial')
   text(c,'Квартиры  33 – 64   →',.84,.971,.117,'#f1ead5','Arial')
  })
  lamp(0xffda91,-.61,2.203,1.418,1.63,.017,.058)
  // Мебель развернута вдоль боковых стен эркеров.
  function furnishHall(box,panel,lamp){
  // Почтовые ящики с прорезями и латунными замками.
  box(pine,-3.294,1.51,-.96,.17,2.26,3.14)
  for(let j=0;j<8;j++)for(let i=0;i<4;i++){
   const z=-2.2725+j*.375,y=1.91-i*.33
   box((i+j)%2?0x375850:0x3d5d56,-3.184,y,z,.075,.319,.363)
   box(coal,-3.139,y+.076,z,.016,.034,.257)
   box(brass,-3.133,y+.095,z,.021,.012,.278)
   box(brass,-3.137,y-.067,z-.12,.023,.044,.044)
  }
  panel(-3.12,1.51,-.96,3,2.12,pi/2,c=>{
   text(c,'Ясень',1.5,.297,.303)
   for(let j=0;j<8;j++)for(let i=0;i<4;i++)
    text(c,String(33+i*8+j),j*.375+.124,.725+i*.33,.079,'#f9edd6','Arial')
  })
  box(oak,-3.133,.601,-.96,.433,.066,3.17)
  lamp(0xffda91,-3.03,2.584,-.96,.063,.021,3.12)
  // Мягкая скамья и панно с листьями ясеня.
  box(0x775038,3.32,1.54,-.43,.116,2.92,2.36)
  for(let j=0;j<27;j++)box(oak,3.227,1.54,-1.55+j*.086,.083,2.92,.065)
  box(iron,2.974,.24,-.43,.56,.36,2.16)
  box(oak,2.974,.438,-.43,.638,.078,2.22)
  for(let j=-1;j<=1;j++)box(0x557369,2.94,.518,-.43+j*.716,.527,.112,.7)
  box(brass,3.162,1.75,-.43,.055,1.63,1.3)
  panel(3.129,1.75,-.43,1.24,1.57,-pi/2,c=>{
   c.fillStyle='#e7d8bc';c.fillRect(0,0,1.24,1.57)
   c.fillStyle='#d79b59';c.beginPath();c.arc(.45,.51,.335,0,2*pi);c.fill()
   c.translate(.36,1.6);c.rotate(.36);c.fillStyle='#244b43';c.fillRect(-.009,-1.24,.018,1.27)
   for(let j=0;j<8;j++){
    c.save();c.translate(0,-.24-j*.129);c.rotate(j===7?0:j%2?1:-1)
    c.fillStyle=j%2?'#2c5649':'#57705b'
    c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-.174,-.176,0,-.396);c.quadraticCurveTo(.14,-.15,0,0);c.fill();c.restore()
   }
  })
  }
  const furniture=fn=>(c,x,y,z,w,h,d)=>fn(c,x+Math.sign(x)*.82,y,3.41+(z+(x<0?.96:.43))*.61,w,h,d*.61)
  furnishHall(furniture(box),(x,y,z,w,h,a,paint)=>panel(x+Math.sign(x)*.82,y,3.41,w*.61,h,a,c=>{c.scale(.61,1);paint(c)}),furniture(lamp))
  // Двери тамбура и матовое наружное стекло.
  box(0x46413b,0,.008,center,1.93,.015,depth-.18)
  for(let i=0;i<25;i++)box(0x635d52,0,.018,center+(i-12)*.04,1.92,.008,.015)
  for(const z of [inner,outer]){
   for(const x of [-1.4,-1,0,1,1.4])box(iron,x,z===outer?1.28:1.5,z,.069,z===outer?2.56:3,.09)
   for(const h of z===outer?[.08,2.08,2.35,2.52]:[.08,2.42,2.95])box(iron,0,h,z,2.84,.091,.093)
   for(const s of [-1,1]){
    rail(brass,[s*.125,.66,z-.11],[s*.125,1.83,z-.11],.022)
    for(const h of [.74,1.75])box(brass,s*.125,h,z-.065,.032,.034,.13)
   }
  }
  // У наружного стекла рассеянный свет, у внутреннего — отражения холла.
  const frosted=panel(0,1.28,outer+.038,2.06,2.56,pi,c=>{
   c.scale(2.06/3.4,2.56/3)
   const g=c.createLinearGradient(0,0,.23,3)
   for(const [t,col] of [[0,'#698388'],[.34,'#b3c1bc'],[.57,'#8da79a'],[.79,'#526d64'],[1,'#96978b']])g.addColorStop(t,col)
   c.fillStyle=g;c.fillRect(0,0,3.4,3)
   for(const x of [.42,2.94]){
    const haze=c.createRadialGradient(x,1.61,.1,x,1.61,1.05)
    haze.addColorStop(0,'#23483999');haze.addColorStop(1,'#324c4500')
    c.fillStyle=haze;c.fillRect(0,0,3.4,3)
   }
  })
  frosted.material.transparent=false;frosted.material.depthWrite=true
  // Матовое стекло эркеров. Один материал для прямых и скошенных секций.
  const bayGlass=frosted.material.clone()
  for(const s of [-1,1]){
   const edge=s>0?4.31:4.33
   for(const [a,z,b,Z,n] of [[1.58,5.43,edge-.88,5.43,2],[edge-.88,5.43,edge,4.51,1]]){
    const x=s*(a+b)/2,depth=(z+Z)/2,w=Math.hypot(b-a,Z-z)
    const angle=Math.atan2(z-Z,s*(b-a))
    const sheet=new T.Mesh(new T.PlaneGeometry(w,2.08),bayGlass)
    sheet.position.set(x,1.77,depth);sheet.rotation.y=angle+(s>0?pi:0);room.add(sheet)
    box(cream,x,.359,depth,w+.009,.718,.18,0,angle)
    box(cream,x,2.91,depth,w+.009,.205,.18,0,angle)
    box(oak,x,.717,depth,w+.065,.064,.36,0,angle)
    for(const y of [.78,2.775])box(iron,x,y,depth,w,.071,.116,0,angle)
    for(let j=0;j<=n;j++){
     if(j===0&&n===1)continue
     box(iron,s*(a+(b-a)*j/n),1.77,z+(Z-z)*j/n,.081,2.08,.11)
    }
   }
   box(oak,s*2.56,.56,5.046,1.72,.08,.517)
   box(pine,s*2.56,.274,5.08,1.64,.548,.42)
   for(const j of [-1,1])box(0x688176,s*2.56+j*.415,.641,5.04,.818,.097,.466)
   lamp(0xffe4ba,s*2.74,2.964,3.81,.08,.022,1.84)
  }
  const glass=new T.Mesh(new T.PlaneGeometry(2.84,2.93),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:`
    varying vec3 point;
    void main(){
     point=(modelMatrix*vec4(position,1.)).xyz;
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,
   fragmentShader:`
    varying vec3 point;
    void main(){
     vec3 ray=normalize(point-cameraPosition);
     float edge=pow(1.-abs(ray.z),3.);
     float slope=ray.x+.27*ray.y;
     float glint=.12*exp(-90.*pow(abs(slope-.36),2.))+.06*exp(-260.*pow(abs(slope+.52),2.));
     float stripe=1.-smoothstep(.004,.009,abs(abs(point.y-1.35)-.09));
     float mist=1.-smoothstep(.056,.061,abs(point.y-1.35));
     float shine=glint+.25*edge+.42*stripe+.18*mist;
     gl_FragColor=vec4(vec3(.018,.052,.051)+vec3(.83,.87,.8)*shine,.42+shine*.65);
     #include <encodings_fragment>
    }`
  }))
  glass.position.set(0,1.5,inner);room.add(glass)
  for(const z of [inner,outer]){
   for(const s of [-1,1]){
    for(const x of [.075,.923])box(iron,x*s,1.25,z-.038,.022,2.29,.037)
    for(const y of [.165,2.347])box(iron,.5*s,y,z-.038,.866,.026,.037)
    for(const y of [.36,2.14])cylinder(coal,s*.972,y,z-.062,.023,.157,.023)
    box(iron,s*.791,2.31,z-.08,.271,.071,.082)
   }
  }

  // Каждый лист идёт от розетки к острию, сгибаясь вдоль средней жилки.
  const points=[],tints=[],indices=[]
  function plant(x,z,scale,phase){
   const h=.59*scale,r=.237*scale
   cylinder(iron,x,.041,z,r*.9,.082,r*.9)
   cylinder(0x9c6f50,x,h/2+.027,z,r,h-.054,r)
   cylinder(0xbf9066,x,h-.018,z,r+.009,.042,r+.009)
   cylinder(0x372e26,x,h+.005,z,r-.013,.014,r-.013)
   for(let i=0;i<27;i++){
    const a=phase+i*2.4,u=Math.cos(a),v=Math.sin(a),layer=i/27
    const reach=scale*(.33-.262*layer)*(.91+.08*Math.cos(i*3))
    const length=scale*(.45+.58*layer+.094*Math.sin(i*4+phase))
    const shade=new T.Color([0x44734a,0x71964d,0x29563d,0x477b51][i%4]).convertSRGBToLinear()
    for(let k=0;k<=10;k++){
     const t=k/10,d=reach*(.25+.75*t*t)
     const y=h-.016+length*t-(1-layer)*.245*scale*t**4
     const width=scale*(.049+.011*Math.cos(a))*Math.sin(pi*(.12+.88*t))**.68
     for(const f of [-1,-.065,.065,1]){
      const off=width*f,fold=width*Math.abs(f)*.39
      points.push(x+u*(d+fold)-v*off,y,z+v*(d+fold)+u*off)
      const light=(.46+.64*t)*(Math.abs(f)<.1?1.54:f<0?.86:1.04)
      tints.push(shade.r*light,shade.g*light,shade.b*light)
      const n=points.length/3-1
      if(k&&f!==-1)indices.push(n-5,n-4,n,n-5,n,n-1)
     }
    }
   }
  }

  plant(3.56,4.533,.61,2.7)
  plant(-3.56,4.533,.61,4.2)
  const foliage=new T.BufferGeometry()
  foliage.setAttribute('position',new T.Float32BufferAttribute(points,3))
  foliage.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  foliage.setIndex(indices);foliage.computeVertexNormals()
  room.add(new T.Mesh(foliage,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))

  floor={...common,views:views.concat(common.views.slice(labels.length)),labels:labels.concat(common.labels.slice(labels.length)),bayGlass,window:frosted.material,lights:[...common.lights,[0,3.08],[-2.8,4],[2.8,4]]}
  }
  const finish=new T.MeshLambertMaterial()
  // Мягкое затемнение у пола и по углам без карты теней.
  finish.customProgramCacheKey=()=>upstairs?'landing':'lobby'
  finish.onBeforeCompile=s=>{
   s.vertexShader='varying vec3 hallPos;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    hallPos=(instanceMatrix*vec4(position,1.)).xyz;
   `)
   s.fragmentShader='varying vec3 hallPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 p=hallPos;
    float wall=${upstairs?'.91-abs(p.z)':'min(3.37-abs(p.x),.91-abs(p.z+3.24))'};
    float edge=mix(abs(p.y),wall,1.-smoothstep(.01,.03,p.y));
    diffuseColor.rgb*=.67+.33*smoothstep(0.,.44,abs(edge));
    vec3 cell=floor(p*160.);
    float grain=fract(sin(dot(cell,vec3(12.13,76.47,45.78)))*438.12);
    diffuseColor.rgb+=diffuseColor.rgb*.052*(grain-.5)*(1.-smoothstep(.001,.005,length(fwidth(p))));
    if(vColor.r>vColor.b*3.)diffuseColor.rgb*=.96+.04*sin((p.x+p.z)*114.+sin(p.y*5.))*(1.-smoothstep(.009,.026,length(fwidth(p))));
   `)
  }
  for(const [g,items] of batches){
   const mesh=new T.InstancedMesh(g,g===lit||g===globe?new T.MeshBasicMaterial():floor.surface||finish,items.length)
   if(inside&&g!==lit&&g!==globe)mesh.castShadow=mesh.receiveShadow=true
   items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
   room.add(mesh)
  }
  room.add(new T.HemisphereLight(0xfff8e8,0xffddc1,inside ? .43 : .56))
  floor.daylights=[]
  for(const [x,z] of floor.lights){
   const light=new T.PointLight(z>3?0xe0f3ff:0xffe5c5,inside ? .75 : 1.42,5.4,1.55)
   if(inside&&z>6)floor.daylights.push(light)
   light.position.set(x,2.67,z);room.add(light)
  }
  return {...floor,room}
 }
 function resize(){
  eye.aspect=cam.aspect
  eye.fov=eye.aspect<1?87:views[keys.findIndex(k=>k.getAttribute('aria-pressed')==='true')][6]
  eye.updateProjectionMatrix();draw()
 }
 return {
  enter(){
   controls.enabled=true;eye.aspect=cam.aspect;visitLevel(1)},
  leave(){controls.enabled=false},
  apartment(){return current.plan&&{number:current.plan.number,labels:current.labels}},
  async visit(stop,valid){
   if(!landings.has(stop.level))landings.set(stop.level,buildRoom(stop.level))
   const floor=landings.get(stop.level)
   if(stop.number){
    const plan=floor.flats.find(f=>f.number===stop.number)
    await openFlat(plan,stop.label,valid)
   }else{
    upper=floor
    chosen=upper.flats[0]
    show(upper,upper.labels.indexOf(stop.label))
   }
  },
  // Поворот на месте оставляет камеру в проверенной точке, даже в тесной студии.
  panorama(){
   const start=eye.position.clone(),dir=controls.target.clone().sub(start)
   const axis=new T.Vector3(0,1,0)
   return t=>{
    controls.target.copy(dir).applyAxisAngle(axis,.063*(1-t)).add(start)
    controls.update()
   }
  },
  draw(){current.reflect?.(eye.position);ren.render(current.room,eye)},resize
 }
}
