// Спортивный уголок за Дубом
function buildSports({item,block,pole,tube,bench,wood}){
 const iron=0x293d3e,orange=0xe57439,cream=0xfff4d9,pi=Math.PI
 // Вся разметка на одном покрытии, без наложения плоскостей.
 function pad(x,z,w,d,paint){
  const canvas=document.createElement('canvas'),c=canvas.getContext('2d')
  canvas.width=w*80;canvas.height=d*80
  c.translate(canvas.width/2,canvas.height/2);c.scale(80,80)
  c.lineWidth=.065;c.strokeStyle='#fff6dd'
  paint(c)
  const pixels=c.getImageData(0,0,canvas.width,canvas.height)
  let seed=829
  for(let i=0;i<pixels.data.length;i+=4){
   seed=Math.imul(seed,1664525)+1013904223|0
   const n=(seed>>24)*.13
   for(let j=0;j<3;j++)pixels.data[i+j]+=n
  }
  c.putImageData(pixels,0,0)
  const map=new T.CanvasTexture(canvas)
  map.encoding=T.sRGBEncoding;map.anisotropy=4
  const mat=new T.MeshLambertMaterial({map})
  mat.onBeforeCompile=s=>{
   s.uniforms.lamps=lamps
   s.fragmentShader='uniform float lamps;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
    vec2 metres = abs((vUv-.5)*vec2(${w}.0,${d}.0));
    float pool = 1.-smoothstep(0.,12.,distance(metres,vec2(7.,7.)));
    outgoingLight+=diffuseColor.rgb*lamps*vec3(.68,.63,.49)*pool;
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );`)
  }
  mat.customProgramCacheKey=()=>w+'x'+d
  const floor=new T.Mesh(new T.PlaneGeometry(w,d),mat)
  floor.rotation.x=-pi/2;floor.position.set(x,.026,z);floor.receiveShadow=true;scene.add(floor)
  block(iron,x,-.039,z,w,.09,d)
 }
 pad(64,-104,26,20,c=>{
  c.fillStyle='#2b5955';c.fillRect(-13,-10,26,20)
  c.fillStyle='#539484';c.fillRect(-11.5,-7.5,23,15)
  for(let i=0;i<2;i++){
   c.rotate(pi)
   c.beginPath();c.moveTo(-11.5,-6.75);c.arc(-10,0,6.75,-pi/2,pi/2);c.lineTo(-11.5,6.75)
   c.fillStyle='#39766e';c.fill();c.stroke()
   c.fillStyle='#c77250';c.fillRect(-11.5,-2.45,5.8,4.9);c.strokeRect(-11.5,-2.45,5.8,4.9)
   c.beginPath();c.arc(-5.7,0,1.8,-pi/2,pi/2);c.stroke()
   c.beginPath();c.arc(-10,0,1.25,-pi/2,pi/2);c.stroke()
  }
  c.strokeRect(-11.5,-7.5,23,15)
  c.beginPath();c.arc(0,0,1.8,0,2*pi);c.fill();c.stroke()
  c.beginPath();c.moveTo(0,-7.5);c.lineTo(0,7.5);c.stroke()
 })
 // Сетчатое ограждение с проходами к обеим дорожкам
 const wires=[],net=[]
 function fence(x,z,dx,dz){
  const len=Math.abs(dx+dz),n=Math.ceil(len/2.6)
  for(let i=0;i<=n;i++)pole(x+dx*i/n,z+dz*i/n,3.45,.048,iron)
  for(const y of [.1,3.4])block(iron,x+dx/2,y,z+dz/2,Math.abs(dx)||.05,.055,Math.abs(dz)||.05)
  for(let i=1;i<len*8;i++)wires.push(x+dx*i/(len*8),.1,z+dz*i/(len*8),x+dx*i/(len*8),3.4,z+dz*i/(len*8))
  for(let y=.25;y<3.4;y+=.15)wires.push(x,y,z,x+dx,y,z+dz)
 }
 fence(51,-114,26,0);fence(77,-114,0,20)
 fence(51,-114,0,6.85);fence(51,-104.85,0,10.85)
 fence(51,-94,11.7,0);fence(65.3,-94,11.7,0)
 // Верхняя направляющая оставляет проход без порога.
 block(iron,51,2.39,-106,.065,.08,2.3)
 block(iron,51,3.4,-106,.06,.055,2.3)
 block(iron,50.88,2.39,-107.2,.12,.12,4.9)
 for(let i=-9;i<=9;i++)wires.push(51,2.4,-106+i*.12,51,3.4,-106+i*.12)
 for(let i=0;i<6;i++)wires.push(51,2.5+i*.15,-107.15,51,2.5+i*.15,-104.85)
 buildCourtGate(iron,orange)
 const rim=new T.TorusGeometry(.23,.012,8,40)
 for(const s of [-1,1]){
  const x=64+s*10.35
  pole(64+12.25*s,-104,3.48,.11,iron)
  block(iron,64+11.3*s,3.4,-104,1.9,.14,.13)
  block(iron,64+11.35*s,2.92,-104,1.95,.08,.08,0,0,-s*.49)
  block(cream,x,3.43,-104,.085,1.06,1.8)
  for(const [w,h,y] of [[1.78,1.04,3.43],[.59,.45,3.3]])for(const j of [-1,1]){
   block(iron,x-s*.044,y+j*(h-.04)/2,-104,.008,.04,w)
   block(iron,x-s*.044,y,-104+j*(w-.04)/2,.008,h,.04)
  }
  block(orange,x-s*.11,3.06,-104,.16,.044,.16)
  const cx=x-s*.4
  item(rim,orange,cx,3.076,-104,1,1,1,0,pi/2)
  function knot(i,k){
   const a=i*pi/6,r=.23-.11*Math.sin(k*pi/12)
   return [cx+r*Math.cos(a),3.07-k*.067,-104+r*Math.sin(a)]
  }
  for(let i=0;i<12;i++)for(let k=0;k<6;k++)for(const j of [-.5,.5]){
   const a=i+(k%2)*.5
   net.push(...knot(a,k),...knot(a+j,k+1))
  }
  for(const j of [-1,1]){
   const lx=64+j*7,lz=-104+s*10.2
   pole(lx,lz,5.9,.078,iron)
   block(iron,lx,5.88,lz-s*.31,.1,.1,.66)
   block(iron,lx,5.82,lz-s*.64,1,.15,.48,0,-s*.36)
   const glass=new T.MeshBasicMaterial({color:cream})
   glass.onBeforeCompile=s=>{
    s.uniforms.lamps=lamps
    s.fragmentShader='uniform float lamps;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.35+lamps*1.8;')
   }
   const lens=new T.Mesh(new T.BoxGeometry(.91,.05,.39),glass)
   lens.position.set(lx,5.72,lz-s*.61);lens.rotation.x=-s*.36;scene.add(lens)
  }
 }
 for(const [points,color,opacity] of [[wires,0x163334,.26],[net,cream,.95]]){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
  scene.add(new T.LineSegments(geo,new T.LineBasicMaterial({color:new T.Color(color).convertSRGBToLinear(),transparent:true,opacity,depthWrite:false})))
 }
 // Рукоход, турники и брусья
 pad(46,-100,10,10,c=>{
  c.fillStyle='#32645f';c.fillRect(-5,-5,10,10)
  for(const [x,z,r,col] of [[-2,-2,3.3,'#ce8059'],[3,2,3.7,'#579689'],[-3,4,2.25,'#e5ba80']]){
   c.fillStyle=col;c.beginPath();c.arc(x,z,r,0,2*pi);c.fill()
  }
 })
 function post(x,z,h){
  pole(x,z,h,.064,iron)
  for(const y of [.12,h-.1])item(tube,orange,x,y,z,.078,.16,.078)
 }
 const bar=(x,y,z,l,alongX)=>item(tube,orange,x,y,z,.026,l,.026,0,alongX?0:pi/2,alongX?pi/2:0)
 for(const z of [-103,-101.6]){
  for(const x of [42.35,45.55])post(x,z,2.45)
  bar(43.95,2.35,z,3.2,true)
 }
 for(let i=0;i<=8;i++)bar(42.35+.4*i,2.35,-102.3,1.4,false)
 for(const x of [47.4,49.2]){
  post(x,-103,2.45);bar(x-.92,2.35,-103,1.85,true)
  post(x,-101.3,1.85);bar(x,1.75,-102.15,1.7,false)
 }
 for(const x of [43,43.59,46,46.59]){
  for(const z of [-99,-97])post(x,z,1.24)
  bar(x,1.24,-98,2.14,false)
 }
 bench(49,-97.2,-1,.03,wood)
 // Консольные навесы над зрительскими местами
 for(const x of [59,69]){
  bench(x,-91.17,-1,.012,wood)
  for(const side of [-1,1]){
   const a=x+side*1.48
   block(iron,a,1.2,-90.81,.11,2.4,.11)
   block(iron,a,.088,-90.81,.21,.15,.21)
   block(iron,a,2.38,-91.58,.11,.14,2.01)
   block(iron,a,2.09,-91.06,.07,.075,.72,0,.76)
  }
  for(const z of [-90.62,-92.54])block(iron,x,2.39,z,3.53,.13,.083)
  for(let j=0;j<13;j++)wood(0xb68150,x,2.501,-90.71-j*.145,3.46,.102,.106)
 }
 drinkingFountain(61.88,-91.05,{item,tube,block})
}

function drinkingFountain(x,z,{item,tube,block}){
 const green=0x294b47,steel=0xbac8c5
 function round(color,y,r,h){item(tube,color,x,y,z,r,h,r)}
 round(green,.44,.147,.86)
 round(steel,.06,.201,.088)
 round(steel,.78,.16,.039)
 // Чаша из нержавейки с углублением под слив
 const profile=[[.13,.78],[.244,.87],[.267,.945],[.26,.957],[.247,.95],[.22,.904],[.05,.853],[.025,.85]]
 const bowl=new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),36)
 item(bowl,steel,x,0,z,1,1,1)
 round(0x202e30,.845,.029,.01)
 block(green,x,.968,z+.204,.084,.108,.08)
 item(tube,steel,x,1.025,z+.18,.023,.079,.023,0,-.67)
 item(tube,0xe97939,x,.689,z-.147,.039,.032,.039,0,Math.PI/2)
 const stream=new T.QuadraticBezierCurve3(new T.Vector3(0,1.05,.16),new T.Vector3(0,1.35,-.025),new T.Vector3(0,.866,-.067))
 item(new T.TubeGeometry(stream,18,.006,6,false),0xaee4ee,x,0,z,1,1,1)
}

// Подвесная калитка со стороны турников
function buildCourtGate(iron,orange){
 const gate=new T.Group()
 gate.name='Калитка у корзины'
 gate.position.set(50.88,0,-106)
 scene.add(gate)
 const frame=new T.MeshLambertMaterial({color:new T.Color(iron).convertSRGBToLinear()})
 const grip=new T.MeshLambertMaterial({color:new T.Color(orange).convertSRGBToLinear()})
 const box=new T.BoxGeometry()
 function part(x,y,z,w,h,d,material=frame){
  const m=new T.Mesh(box,material)
  m.position.set(x,y,z);m.scale.set(w,h,d)
  m.receiveShadow=true;gate.add(m)
 }
 for(const side of [-1,1]){
  part(0,1.18,side*1.14,.065,2.2,.065)
  part(0,2.303,side*.96,.046,.1,.072)
  part(side*.086,1.14,.99,.032,.39,.038,grip)
  for(const y of [.96,1.32])part(side*.044,y,.99,.09,.034,.038,grip)
 }
 for(const y of [.12,2.24])part(0,y,0,.065,.08,2.26)
 part(0,1.14,0,.048,.044,2.26)
 const mesh=[]
 for(let i=-9;i<=9;i++)mesh.push(0,.16,i*.12,0,2.2,i*.12)
 for(let i=1;i<=13;i++)mesh.push(0,.16+i*.15,-1.11,0,.16+i*.15,1.11)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(mesh,3))
 gate.add(new T.LineSegments(geo,new T.LineBasicMaterial({color:frame.color,transparent:true,opacity:.42,depthWrite:false})))

 const button=$('.js-gate')
 let open=false,animation=0
 function toggle(){
  open=!open
  button.textContent=open?'Закрыть калитку':'Открыть калитку'
  cancelAnimationFrame(animation)
  const from=gate.position.z,to=open?-108.4:-106,start=performance.now()
  const duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.abs(to-from)*350
  function slide(now){
   const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1
   gate.position.z=from+(to-from)*t*t*(3-2*t)
   draw()
   if(t<1)animation=requestAnimationFrame(slide)
  }
  animation=requestAnimationFrame(slide)
 }
 button.addEventListener('click',toggle)

 registerGate(gate,button,[0,1.18,0],[.12,2.28,2.36])
}

// Единое управление калитками. Проверяем весь объём створки, включая просветы сетки.
const registerGate=(()=>{
 const canvas=ren.domElement,targets=[]
 const ray=new T.Raycaster(),pointer=new T.Vector2()
 ray.far=55
 function hit(e){
  const rect=canvas.getBoundingClientRect()
  pointer.set(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height)
  ray.setFromCamera(pointer,cam)
  const button=ray.intersectObjects(targets,false)[0]?.object.userData.control
  return button&&!button.disabled?button:null
 }
 let press=null
 canvas.addEventListener('pointerdown',e=>{
  const control=e.isPrimary&&e.button===0&&hit(e)
  press=control?{control,id:e.pointerId,x:e.clientX,y:e.clientY}:null
 })
 canvas.addEventListener('pointermove',e=>{
  if(press&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>5)press=null
  canvas.style.cursor=!e.buttons&&hit(e)?'pointer':''
 })
 canvas.addEventListener('pointercancel',()=>{press=null})
 canvas.addEventListener('pointerup',e=>{
  if(press&&press.id===e.pointerId&&press.control===hit(e))press.control.click()
  press=null
  canvas.style.cursor=''
 })
 return (leaf,control,center,size)=>{
  const target=new T.Mesh(new T.BoxGeometry(...size))
  target.visible=false
  target.position.set(...center)
  target.userData.control=control
  leaf.add(target)
  targets.push(target)
 }
})()
