function yasenSection(){
 return [
  {number:41,divider:2.6,tub:true,laundry:'bath',view:5,width:7.7,entry:4.43,x:-4.7},
  {number:42,divider:2.83,tub:false,laundry:'kitchen',view:6,width:5.55,entry:2.63,x:-10.1,accent:0xb57254},
  {number:43,divider:2.7,tub:true,laundry:'kitchen',view:7,width:7.88,entry:3.71,x:-4.42,street:true,accent:0x496579},
  {number:44,divider:3,tub:false,laundry:'bath',view:8,width:5.53,entry:2.69,x:-10.26,street:true,accent:0x66704a},
  {number:45,divider:2.75,tub:true,laundry:'kitchen',view:9,width:5.72,entry:2.64,x:-13.315,street:true,accent:0x986578},
  {number:46,divider:2.84,tub:false,laundry:'bath',view:10,width:6.07,entry:5.27,bathX:3.01,x:-18.4,street:true,accent:0x326c69},
  {number:47,divider:2.96,tub:false,laundry:'bath',view:11,width:2.96,entry:.86,extension:4.36,x:-25.75,sideWindow:true,accent:0xb77633},
  {number:48,divider:2.802,tub:true,laundry:'bath',view:12,width:5.46,entry:2.59,x:-13.7,accent:0x617591}
 ]
}

// Этажи Ясеня используют одну камеру и одну панель навигации.
function createLobby(){
 const eye=new T.PerspectiveCamera(68,1,.025,32)
 const controls=new T.OrbitControls(eye,ren.domElement)
 controls.enabled=false;controls.enablePan=false;controls.enableZoom=false
 controls.rotateSpeed=-.48;controls.minPolarAngle=.46;controls.maxPolarAngle=2.57
 controls.addEventListener('change',()=>{if(inLobby)cameraChanged()})
 let views=[
  [0,1.55,1.56,-.06,1.42,-2.8,69],
  [-.44,1.59,.73,-3.2,1.46,-.94,66],
  [1.98,1.52,.78,1.45,1.41,-3.18,66],
  [.08,1.52,-1.28,0,1.46,4.49,76],
  [.14,1.47,-1.24,3.1,1.31,-.43,59],
  [2.61,1.47,1.23,2.81,1.38,4.7,68],
  [-3.04,1.49,1.53,-9,1.34,1,76],[3.04,1.49,1.53,7,1.34,1,76]
 ]
 const keys=[...hallNav.querySelectorAll('[data-hall]')]
 function select(i){
  if(current===upper){
   const door=apartments.find(a=>a.view===i)
   if(door)chosen=door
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
 const apartments=yasenSection()
 let chosen=apartments[0]
 let upper=null,current=null,flat=null
 function show(floor,i=0){
  current=floor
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
  changeFloor.textContent=floor===flat?'← На этаж':floor===upper?'↓ 1 этаж':'↑ 2 этаж'
  if(floor===flat){
   for(const light of floor.daylights)light.intensity=.98-.91*lamps.value
   floor.outlook();floor.refresh()
  }
  else floor.window.color.setRGB(1-.85*lamps.value,1-.78*lamps.value,1-.66*lamps.value)
  if(floor.bayGlass)floor.bayGlass.color.copy(floor.window.color).multiplyScalar(1.36)
  select(i)
 }
 changeFloor.onclick=async()=>{
  if(current===flat){show(upper,flat.plan.view);return}
  if(current===upper){show(ground);return}
  changeFloor.disabled=true
  changeFloor.textContent='Загрузка…'
  try{
   if(!window.buildLanding)await new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.src='landing.js';script.onload=resolve;script.onerror=reject
    document.head.append(script)
   })
   if(!inLobby)return
   upper??=buildRoom(true)
   show(upper)
  }catch(e){
   console.error(e);changeFloor.textContent='Повторить ↑'
  }finally{changeFloor.disabled=false}
 }
 // Кэшируем код, но держим в видеопамяти только одну квартиру.
 function loadScript(name,file){
  if(window[name])return Promise.resolve()
  return new Promise((resolve,reject)=>{
   const script=document.createElement('script')
   script.src=file;script.onload=resolve;script.onerror=reject
   document.head.append(script)
  })
 }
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
 enterFlat.onclick=async()=>{
  const plan=chosen,name='furnish'+plan.number
  enterFlat.disabled=changeFloor.disabled=true
  enterFlat.textContent='Открываем…'
  try{
   await Promise.all([
    loadScript('buildFlat','flat.js'),
    loadScript('createInterior','interior.js'),
    loadScript(name,'flat'+plan.number+'.js')
   ])
   if(!inLobby||current!==upper||chosen!==plan)return
   if(flat?.plan!==plan){
    releaseFlat()
    flat=buildRoom(true,plan)
   }
   show(flat)
  }catch(e){
   console.error(e)
   if(inLobby&&current!==ground)show(upper,plan.view)
  }finally{
   enterFlat.disabled=changeFloor.disabled=false
   enterFlat.textContent='Войти в № '+chosen.number+' →'
  }
 }
 const ground=buildRoom(false)
 function buildRoom(upstairs,plan=null){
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
  function lift(number){
  // Лифтовой портал из тёмного камня и дубовых реек.
  box(iron,-1.61,1.5,-3.21,3.61,3,.34)
  for(let k=0;k<38;k++){
   const x=-3.34+k*.093
   if(Math.abs(x+1.61)>.985)box(k%3?oak:0x99643e,x,1.5,-3.002,.071,3,.09)
  }
  box(pine,-1.61,1.5,-2.96,1.96,3,.18)
  box(0x171e21,-1.61,1.17,-2.827,1.59,2.34,.103)
  for(const s of [-1,1]){
   box(0x969993,-1.61+s*.37,1.118,-2.76,.729,2.226,.043)
   box(brass,-1.61+s*.81,1.16,-2.766,.026,2.32,.09)
  }
  box(brass,-1.61,2.325,-2.766,1.647,.027,.09)
  box(coal,-1.61,2.584,-2.839,.54,.223,.076)
  panel(-1.61,2.584,-2.798,.5,.2,0,c=>text(c,'▲  '+number,.25,.102,.134,'#fff0b2','Arial'))
  box(iron,-.474,1.21,-2.916,.167,.38,.1)
  box(brass,-.474,1.21,-2.859,.089,.089,.024)
  lamp(0xffdd94,-.474,1.21,-2.844,.041,.041,.012)
  }
  function apartmentDoors(first,offset){
   const shift=fn=>(c,x,y,z,...rest)=>fn(c,x,y,z+offset,...rest)
   const shiftedPanel=(x,y,z,...rest)=>panel(x,y,z+offset,...rest)
   const shiftedRail=(c,a,b,r)=>rail(c,[a[0],a[1],a[2]+offset],[b[0],b[1],b[2]+offset],r)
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
    function door(number,x,s){
     const signX=x-s*.79,lock=x-s*.425
     const face=(color,X,y,z,r,d)=>rail(color,[X,y,s*z],[X,y,s*(z-d)],r)
     box(iron,x,1.146,s*1.206,1.25,2.292,.152)
     box(0x111516,x,1.117,s*1.123,1.125,2.234,.031)
     leaves.setMatrixAt(number-first,new T.Matrix4().makeTranslation(x,1.108,offset+s*1.083))
     leaves.setColorAt(number-first,new T.Color(number%2?0xfff8ed:0xe3dddb).convertSRGBToLinear())
     box(iron,x,.017,s*1.076,1.115,.034,.162)
     box(0x968677,x,.035,s*1.025,1.076,.008,.055)
     for(let i=0;i<5;i++)box(i%2?oak:0x946449,signX+(i-2)*.062,1.14,s*1.184,.045,2.28,.14)
     // Узкая рифлёная вставка со стороны петель, латунный кант.
     box(0x382518,x+s*.372,1.108,s*1.049,.245,2.14,.009)
     for(let i=0;i<10;i++)box(i%2?0x815337:0x77492e,x+s*(.264+i*.024),1.108,s*1.041,.018,2.14,.014)
     box(brass,x+s*.246,1.108,s*1.044,.009,2.14,.018)
     for(const y of [.26,1.61,1.93]){
      cylinder(iron,x+s*.53,y,s*1.056,.016,.126,.016)
      cylinder(brass,x+s*.53,y,s*1.056,.017,.009,.017)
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
     box(coal,lock,.928,s*1.026,.004,.014,.004)
     face(brass,lock,1.062,1.036,.016,.061)
     box(brass,lock+s*.067,1.062,s*.976,.16,.025,.026)
     box(0x483328,lock+s*.072,1.062,s*.962,.113,.014,.006)
     box(brass,lock+s*.14,1.062,s*.99,.018,.025,.032)
     box(pine,signX,1.58,s*1.087,.324,.306,.084)
     panel(signX,1.58,s*1.038,.32,.29,s>0?pi:0,c=>{
      c.strokeStyle='#c49a62';c.lineWidth=.004;c.strokeRect(.012,.01,.296,.27)
      text(c,String(number),.16,.153,.166)
     })
     box(coal,signX,1.25,s*1.082,.078,.124,.074)
     face(brass,signX,1.237,1.047,.023,.009)
     face(iron,signX,1.237,1.039,.017,.005)
     lamp(0xffe5ad,signX,1.279,s*1.041,.022,.005,.011)
     box(iron,x,2.343,s*1.178,.97,.07,.16)
     lamp(0xffe5af,x,2.303,s*1.167,.9,.014,.068)
     if(number%3!==0){
      box(0x443e35,x,.008,s*.727,.883,.016,.547)
      box(number%2?0x967552:0x526352,x,.018,s*.727,.833,.008,.502)
      for(let j=-1;j<=1;j++)box(0x403e33,x,.023,s*.727+j*.062,.67,.004,.015)
     }
    }
    return door
   }
  }
  let floor
  if(inside){
   const decor=flatDecor(room)
   floor=buildFlat({room,part,...decor,shade:part(new T.CylinderGeometry(.39,1,1,32)),glow:part(globe),box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock},{...plan,furnish:window['furnish'+plan.number]})
   floor.plan=plan
   const setup=flatFinish(room,batches,cube,decor.occluders,plan.extension)
   floor.textures=setup.textures
   floor.refresh=setup.refresh
   floor.surface=setup.material('hard')
   decor.finish(setup.material)
  }else if(upstairs){
   floor=buildLanding({door:apartmentDoors(41,0),lift,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock})
  }else{
  // Каменные плиты и утопленный плинтус.
  box(0x645d55,0,-.062,-.64,6.8,.08,5.5)
  for(let i=-4;i<=4;i++)for(let j=-4;j<=2;j++)
   box([0xc5bbaa,0xbfb7ab,0xcac0af][(i*7+j+40)%3],i*.76,-.013,j*.84,.756,.026,.836)
  box(rock,0,-.036,3.35,3.16,.072,2.5)
  box(cream,0,3.09,1.43,6.9,.18,6.36)
  box(cream,-1.61,3.09,-2.58,3.66,.18,1.66)
  for(const s of [-1,1]){
   box(cream,s*3.44,1.5,-1.32,.14,3,4.27)
   box(cream,s*3.44,2.76,1.55,.14,.48,1.48)
   box(iron,s*3.356,.066,-1.32,.045,.132,4.27)
   box(iron,s*3.307,2.94,-.58,.148,.12,5.75)
   lamp(0xffe1a4,s*3.33,2.865,-.58,.044,.023,5.71)
   // Эркеры по сторонам входа повторяют профиль bay() из model.py.
   box(rock,s*2.51,-.037,2.256,1.88,.071,.317)
   box(cream,s*3.82,1.5,2.34,.92,3,.13)
   box(cream,s*4.27,1.5,3.44,.12,3,2.21)
   box(cream,s*1.5,1.5,3.48,.16,3,2.29)
   box(cream,s*2.92,3.108,3.95,2.86,.184,3.16)
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)
    box((i+j)%2?0xc4bbaf:0xcac0af,s*(1.922+i*.682),-.014,2.788+j*.766,.679,.028,.763)
   // Верхние фрамуги и простенки у наружной двери.
   box(cream,s*1.5,1.5,4.52,.22,3,.2)
   box(iron,s*1.223,1.28,4.51,.397,2.56,.11)
   for(let j=0;j<5;j++)box(j%2?oak:0x965d37,s*(1.086+j*.075),1.28,4.424,.065,2.56,.084)
   box(cream,s*.71,2.78,4.51,1.42,.44,.143)
   // Боковое остекление тамбура пропускает свет в холл.
   for(const y of [.135,2.44,2.935])box(iron,s*1.41,y,2.35,.084,.105,.14)
   for(const z of [-2.51,-.27,1.73,3.52]){
    if(s===1&&z< -1.75)continue
    const x=s*(z>3 ? .68 : 1.37)
    cylinder(iron,x,2.993,z,.095,.024,.095)
    cylinder(0xffe4b9,x,2.977,z,.075,.013,.075)
   }
  }
  // Боковые крылья первого этажа, проходы за почтой и скамьёй.
  const door=apartmentDoors(33,1)
  for(const side of [-1,1]){
   const end=side<0?12:7.8,w=end-3.37,x=side*(3.37+w/2)
   box(cream,x,3.065,1,w,.13,2.62)
   box(rock,x,-.04,1,w,.074,2.62)
   for(let i=0;i<Math.ceil(w/.8);i++){
    const step=w/Math.ceil(w/.8)
    box(0xc6bcae,side*(3.37+(i+.5)*step),-.017,1,step-.005,.034,2.56)
   }
   for(const z of [-.35,2.35]){
    box(cream,x,1.5,z,w,3,.14)
    box(iron,x,.06,z+(z<0?.09:-.09),w,.12,.05)
   }
   box(pine,side*end,1.5,1,.1,3,2.62)
   for(let j=-6;j<=6;j++)box(oak,side*(end-.07),1.5,1+j*.16,.06,3,.056)
   lamp(0xffebc3,x,2.98,1,w-.45,.035,.077)
   panel(side*3.35,2.73,1.54,1.25,.35,-side*pi/2,c=>text(c,side<0?'33 – 37':'38 – 40',.625,.175,.174,'#264639'))
  }
  for(const args of [[33,-10.44,1],[34,-6.6,1],[35,-10.56,-1],[36,-7.45,-1],[37,-4.85,-1],[38,5.84,-1],[39,6.74,1],[40,4.58,1]])door(...args)
  lift(1)
  // Два марша по половине этажа. Возврат проходит над правой частью холла.
  box(cream,1.83,2.94,-5.99,3.43,6,.15)
  box(cream,3.45,2.94,-4.7,.16,6,2.66)
  box(cream,3.45,4.51,-2.56,.16,3.02,1.64)
  box(pine,.183,2.94,-3.89,.125,6,4.23)
  box(rock,1.81,1.45,-5.24,3.19,.22,1.36)
  box(cream,1.81,5.91,-3.89,3.35,.15,4.31)
  for(let i=0;i<10;i++){
   const h=(i+1)*.156,z=-1.89-i*.28
   box(rock,1.036,h/2,z,1.58,h,.28)
   box(0xd0c6b6,1.036,h-.025,z+.006,1.59,.05,.297)
   box(iron,1.036,h+.001,z+.106,1.51,.003,.019)
   box(rock,2.624,1.56+i*.156,-4.42+i*.28,1.52,.31,.284)
   for(const x of [.314,1.747])box(iron,x,h+.46,z,.032,.92,.032)
   box(iron,1.925,2.176+i*.156,-4.42+i*.28,.033,.934,.033)
  }
  for(const x of [.314,1.747])rail(oak,[x,1.056,-1.87],[x,2.48,-4.46],.038)
  rail(oak,[1.925,2.633,-4.42],[1.925,4.04,-1.9],.038)
  // Полотно потолка над лестницей заканчивается у переднего края пролёта.
  box(pine,2.633,1.5,-1.75,1.52,3,.2)
  panel(2.633,1.65,-1.644,1.32,2.1,0,c=>{
   text(c,'01',.66,.76,.81)
   text(c,'Э Т А Ж',.66,1.29,.105,'#f8e6c7','Arial')
   text(c,'Я С Е Н Ь',.66,1.81,.088,'#ebcf9d','Arial')
  })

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
  // Двери тамбура и матовое наружное стекло.
  box(0x46413b,0,.008,3.42,2.22,.015,1.98)
  for(let i=0;i<47;i++)box(0x635d52,0,.018,2.486+i*.04,2.21,.008,.015)
  for(const z of [2.35,4.51]){
   for(const x of [-1.4,-1,0,1,1.4])box(iron,x,z>4?1.28:1.5,z,.069,z>4?2.56:3,.09)
   for(const h of z>4?[.08,2.08,2.35,2.52]:[.08,2.42,2.95])box(iron,0,h,z,2.84,.091,.093)
   for(const s of [-1,1]){
    rail(brass,[s*.125,.66,z-.11],[s*.125,1.83,z-.11],.022)
    for(const h of [.74,1.75])box(brass,s*.125,h,z-.065,.032,.034,.13)
   }
  }
  // У наружного стекла рассеянный свет, у внутреннего — отражения холла.
  const frosted=panel(0,1.28,4.548,2.06,2.56,pi,c=>{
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
  glass.position.set(0,1.5,2.35);room.add(glass)
  for(const z of [2.35,4.51]){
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
  plant(-2.65,-2.39,.74,.4)
  plant(3.73,4.19,.91,2.7)
  plant(-3.7,4.14,1,4.2)
  const foliage=new T.BufferGeometry()
  foliage.setAttribute('position',new T.Float32BufferAttribute(points,3))
  foliage.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  foliage.setIndex(indices);foliage.computeVertexNormals()
  room.add(new T.Mesh(foliage,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})))

  // Навигация на промежуточной площадке.
  box(pine,1.36,2.88,-5.883,1.18,.48,.052)
  panel(1.36,2.88,-5.851,1.16,.46,0,c=>text(c,'2 этаж  →',.58,.23,.194,'#ffdf9d','Arial'))
  lamp(0xffe3a9,1.36,3.26,-5.82,1.42,.032,.118)
  for(const z of [-2.51,-.27,1.73,3.52]){
   for(const s of [-1,1]){
    if(s===1&&z< -1.75)continue
    lamp(0xffedc5,s*(z>3?.68:1.37),2.969,z,.104,.005,.104)
   }
  }
  floor={views,labels,bayGlass,window:frosted.material,lights:[[-10,1],[-6,1],[5.6,1],[-1.5,-1.66],[1.97,.17],[0,3.08],[1,-4.52],[-2.8,4],[2.8,4]]}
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
    float wall=${upstairs?'1.28-abs(p.z)':'min(3.37-abs(p.x),p.z+3.05)'};
    float edge=mix(abs(p.y),wall,1.-smoothstep(.01,.03,p.y));
    diffuseColor.rgb*=.67+.33*smoothstep(0.,.44,abs(edge));
    vec3 cell=floor(p*160.);
    float grain=fract(sin(dot(cell,vec3(12.13,76.47,45.78)))*438.12);
    diffuseColor.rgb+=diffuseColor.rgb*.07*(grain-.5)*(1.-smoothstep(.002,.009,length(fwidth(p))));
    if(vColor.r>vColor.b*3.)diffuseColor.rgb*=.96+.04*sin((p.x+p.z)*114.+sin(p.y*5.));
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
   controls.enabled=true;eye.aspect=cam.aspect;show(ground)},
  leave(){controls.enabled=false},
  draw(){current.reflect?.(eye.position);ren.render(current.room,eye)},resize
 }
}
