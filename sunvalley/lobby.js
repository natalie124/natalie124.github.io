// Этажи Ясеня используют одну камеру и одну панель навигации.
function createLobby(){
 const eye=new T.PerspectiveCamera(68,1,.025,32)
 const controls=new T.OrbitControls(eye,ren.domElement)
 controls.enabled=false;controls.enablePan=false;controls.enableZoom=false
 controls.rotateSpeed=-.48;controls.minPolarAngle=.46;controls.maxPolarAngle=2.57
 controls.addEventListener('change',()=>{if(inLobby)cameraChanged()})
 let views=[
  [0,1.55,1.56,-.06,1.42,-2.8,69],
  [-.63,1.59,1.4,-3.2,1.46,-.28,61],
  [1.98,1.52,.78,1.45,1.41,-3.18,66],
  [.08,1.52,-1.28,0,1.46,4.49,76],
  [.14,1.47,-1.24,3.1,1.31,.13,59],
  [2.61,1.47,1.23,2.81,1.38,4.7,68]
 ]
 const keys=[...hallNav.querySelectorAll('[data-hall]')]
 function select(i){
  const [x,y,z,X,Y,Z,f]=views[i]
  eye.position.set(x,y,z)
  controls.target.set(X,Y,Z).sub(eye.position).setLength(.009).add(eye.position)
  eye.fov=eye.aspect<1?87:f;eye.updateProjectionMatrix()
  keys.forEach((k,j)=>k.setAttribute('aria-pressed',i===j))
  controls.update();draw()
 }
 keys.forEach((k,i)=>k.onclick=()=>select(i))

 const labels=keys.map(k=>k.textContent),changeFloor=$('.hall-level')
 let upper=null,current=null
 function show(floor){
  current=floor
  views=floor.views
  keys.forEach((key,i)=>key.textContent=floor.labels[i])
  changeFloor.textContent=floor===upper?'↓ 1 этаж':'↑ 2 этаж'
  floor.window.color.setRGB(1-.85*lamps.value,1-.78*lamps.value,1-.66*lamps.value)
  if(floor.bayGlass)floor.bayGlass.color.copy(floor.window.color).multiplyScalar(1.36)
  select(0)
 }
 changeFloor.onclick=async()=>{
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
 const ground=buildRoom(false)
 function buildRoom(upstairs){
  const room=new T.Scene()
  room.background=new T.Color(0xdcd4c4).convertSRGBToLinear()
  const V=T.Vector3,pi=Math.PI,iron=0x313738,brass=0xc99656,cream=0xede4d2
  const oak=0xb77e50,pine=0x285149,coal=0x20282a,rock=0xa89d8c
  const batches=new Map(),cube=new T.BoxGeometry(),tube=new T.CylinderGeometry(1,1,1,16)
  const lit=new T.BoxGeometry()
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
  let floor
  if(upstairs){
   floor=buildLanding({room,lift,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock})
  }else{
  // Каменные плиты и утопленный плинтус.
  box(0x645d55,0,-.062,-.64,6.8,.08,5.5)
  for(let i=-4;i<=4;i++)for(let j=-4;j<=2;j++)
   box([0xc5bbaa,0xbfb7ab,0xcac0af][(i*7+j+40)%3],i*.76,-.013,j*.84,.756,.026,.836)
  box(rock,0,-.036,3.35,3.16,.072,2.5)
  box(cream,0,3.09,1.43,6.9,.18,6.36)
  box(cream,-1.61,3.09,-2.58,3.66,.18,1.66)
  for(const s of [-1,1]){
   box(cream,s*3.44,1.5,-.58,.14,3,5.75)
   box(iron,s*3.356,.066,-.58,.045,.132,5.75)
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
  box(pine,-3.294,1.51,-.26,.17,2.26,3.14)
  for(let j=0;j<8;j++)for(let i=0;i<4;i++){
   const z=-1.5725+j*.375,y=1.91-i*.33
   box((i+j)%2?0x375850:0x3d5d56,-3.184,y,z,.075,.319,.363)
   box(coal,-3.139,y+.076,z,.016,.034,.257)
   box(brass,-3.133,y+.095,z,.021,.012,.278)
   box(brass,-3.137,y-.067,z-.12,.023,.044,.044)
  }
  panel(-3.12,1.51,-.26,3,2.12,pi/2,c=>{
   text(c,'Ясень',1.5,.297,.303)
   for(let j=0;j<8;j++)for(let i=0;i<4;i++)
    text(c,String(33+i*8+j),j*.375+.124,.725+i*.33,.079,'#f9edd6','Arial')
  })
  box(oak,-3.133,.601,-.26,.433,.066,3.17)
  lamp(0xffda91,-3.03,2.584,-.26,.063,.021,3.12)
  // Мягкая скамья и панно с листьями ясеня.
  box(0x775038,3.32,1.54,.21,.116,2.92,2.94)
  for(let j=0;j<34;j++)box(oak,3.227,1.54,-1.21+j*.086,.083,2.92,.065)
  box(iron,2.974,.24,.21,.56,.36,2.48)
  box(oak,2.974,.438,.21,.638,.078,2.56)
  for(let j=-1;j<=1;j++)box(0x557369,2.94,.518,.21+j*.8,.527,.112,.785)
  box(brass,3.162,1.75,.21,.055,1.63,1.3)
  panel(3.129,1.75,.21,1.24,1.57,-pi/2,c=>{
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
  plant(-2.65,-2.32,1.12,.4)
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
  floor={views,labels,bayGlass,window:frosted.material,lights:[[-1.5,-1.66],[1.97,.17],[0,3.08],[1,-4.52],[-2.8,4],[2.8,4]]}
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
   const mesh=new T.InstancedMesh(g,g===lit?new T.MeshBasicMaterial():finish,items.length)
   items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
   room.add(mesh)
  }
  room.add(new T.HemisphereLight(0xfff8e8,0xffddc1,.56))
  for(const [x,z] of floor.lights){
   const light=new T.PointLight(z>3?0xe0f3ff:0xffe5c5,1.42,5.4,1.55)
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
  draw(){ren.render(current.room,eye)},resize
 }
}
