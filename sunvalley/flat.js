// Общая отделка и инженерия жилых этажей. Мебель выбирается при входе.
function buildFlat(tools,plan){
 tools={...tools,pi:Math.PI,...flatStyle(plan)}
 const {room,part,curtain,box,rail,iron,brass,cream,oak,coal,rock,pi,milk,walnut,plank}=tools
 const {width,entry,bathX=0,extension=0}=plan
 // Снимаем двор во всех направлениях: у самого стекла видны и небо, и боковые корпуса.
 const target=new T.WebGLCubeRenderTarget(innerWidth<720?512:896)
 const outside=new T.CubeCamera(.15,5000,target) // Небесная сфера квартала имеет радиус 4200 м.
 outside.position.set(plan.x,5.72+3.12*(plan.level-2),plan.street?10.5:-10.5)
 // Ось окна в квартире +Z, во внешней сцене двор расположен по -Z.
 outside.rotation.y=plan.street?0:pi
 room.background=target.texture
 const targets=[target]
 // Один снимок комнаты на оконный блок при смене освещения.
 // При повороте камеры меняется только направление отражённого луча.
 const glazing=new T.Group(),reflections=[]
 room.add(glazing)
 function glassBlock(center,side=false){
  const size=innerWidth<720?128:256
  const reflection=new T.WebGLRenderTarget(size,size)
  targets.push(reflection)
  const camera=new T.PerspectiveCamera(130,1,.05,16)
  if(side){
   camera.position.set(width-.1,1.48,center)
   camera.rotation.y=pi/2
  }else camera.position.set(center,1.48,6.73)
  reflections.push({camera,reflection})
  const material=new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,
   uniforms:{inside:{value:reflection.texture},outside:{value:target.texture},origin:{value:camera.position}},
   vertexShader:`
    varying vec3 point,face;
    void main(){
     point=(modelMatrix*vec4(position,1.)).xyz;
     face=mat3(modelMatrix)*normal;
     gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
    }`,
   fragmentShader:`
    uniform sampler2D inside;
    uniform samplerCube outside;
    uniform vec3 origin;
    varying vec3 point,face;
    void main(){
     vec3 ray=normalize(point-cameraPosition);
     float cosine=dot(ray,face);
     vec3 bounce=reflect(ray,face);
     vec3 offset=point-origin;
     if(${side?"true":"false"} && cosine>0.){
      offset=vec3(-offset.z,offset.y,offset.x);
      bounce=vec3(-bounce.z,bounce.y,bounce.x);
     }
     vec2 uv=.5+(offset.xy/2.8+bounce.xy/max(.48,-bounce.z))*.233;
     vec3 reflected=cosine>0.?texture2D(inside,clamp(uv,.01,.99)).rgb:textureCube(outside,bounce).rgb;
     float edge=pow(1.-abs(cosine),3.);
     gl_FragColor=vec4(mix(reflected,vec3(.45,.65,.72),.16),(cosine>0. ? .095 : .17)+.29*edge);
     #include <encodings_fragment>
    }`
  })
  return (x,z,w,base,top,angle=0)=>{
   const pane=new T.Mesh(new T.PlaneGeometry(w,top-base),material)
   pane.position.set(x,(top+base)/2,z);pane.rotation.y=angle
   glazing.add(pane)
  }
 }
 let lastHour
 function outlook(){
  if(lastHour===hour.value)return
  outside.update(ren,scene)
  const previous=ren.getRenderTarget()
  glazing.visible=false
  try{
   for(const {camera,reflection} of reflections){
    ren.setRenderTarget(reflection)
    ren.render(room,camera)
   }
  }finally{glazing.visible=true;ren.setRenderTarget(previous)}
  lastHour=hour.value
 }
 // Отражение через прямоугольник экрана. Ближняя плоскость срезает стену.
 function lookingGlass(x,y,z,w,h,tint,size){
  const tex=new T.WebGLRenderTarget(size,Math.round(size*h/w))
  targets.push(tex)
  const plane=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex.texture,color:tint}))
  plane.geometry.scale(-1,1,1)
  plane.material.side=T.BackSide
  plane.rotation.y=pi/2;plane.position.set(x,y,z);room.add(plane)
  const mirror=new T.PerspectiveCamera()
  mirror.rotation.y=-pi/2
  const last=new T.Vector3(Infinity,0,0)
  let reflectedHour
  return pos=>{
   plane.visible=pos.x>x&&pos.x<x+2.62&&Math.abs(pos.z-z)<4.2
   if(!plane.visible||(reflectedHour===lastHour&&last.distanceTo(pos)<.025))return
   const delta=pos.x-x
   mirror.position.set(x-delta,pos.y,pos.z)
   mirror.projectionMatrix.makePerspective(z-pos.z-w/2,z-pos.z+w/2,y-pos.y+h/2,y-pos.y-h/2,delta,48)
   mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert()
   const prev=ren.getRenderTarget()
   plane.visible=false
   try{ren.setRenderTarget(tex);ren.render(room,mirror)}
   finally{plane.visible=true;ren.setRenderTarget(prev)}
   last.copy(pos);reflectedHour=lastHour
  }
 }
 const mirror=lookingGlass(bathX+.068,1.64,1.57,.808,1.116,0xcddad6,384)
 box(walnut,width/2,-.056,3.42,width+.1,.08,6.94)
 for(let i=0;i<Math.ceil(width/.193);i++){
  const start=1.12+(i*7%9)*.107
  for(let j=0;j<4;j++){
   const a=j?start+(j-1)*1.98:0,b=j===3?6.84:start+j*1.98
   box(plank[(i*13+j*7+i*j)%5],(i+.5)*.193,-.009,(a+b)/2,.191,.018,b-a-.003)
  }
 }
 box(cream,width/2,3.04,3.42,width+.15,.08,6.98)
 box(cream,-.06,1.5,3.42-extension/2,.12,3,6.96+extension)
 if(extension){
  box(cream,width/2,1.5,-extension-.06,width+.12,3,.12)
  box(cream,width/2,3.04,-extension/2,width+.15,.08,extension)
  box(walnut,width/2,-.056,-extension/2,width+.1,.08,extension)
  for(let i=0;i<Math.ceil(width/.193);i++)for(let j=0;j<3;j++)
   box(plank[(i*7+j)%5],(i+.5)*.193,-.009,-(j+.5)*extension/3,.191,.018,extension/3-.003)
 }
 if(plan.sideWindow){
  // Окно в торце угловой кухни. Откосы оставляют сквозной проём.
  const {sideWindow:z,sideWidth:w,sideSill:sill,sideHeight:h}=plan
  const x=width+.06,top=sill+h
  for(const [a,b] of [[-extension-.06,z-w/2],[z+w/2,6.9]])box(cream,x,1.5,(a+b)/2,.12,3,b-a)
  box(cream,x,sill/2,z,.12,sill,w)
  box(cream,x,(3+top)/2,z,.12,3-top,w)
  box(oak,x,sill,z,.12,.022,w)
  for(const y of [sill+.035,top-.035])box(iron,x,y,z,.084,.069,w)
  for(const d of [-1,1])box(iron,x,sill+h/2,z+d*(w/2-.037),.087,h,.074)
  glassBlock(z,true)(x,z,w,sill,top,pi/2)
 }else box(cream,width+.06,1.5,3.42,.12,3,6.96)
 if(extension)box(cream,.863,1.5,-.06,1.726,3,.12)
 else box(cream,width/2,1.5,-.06,width+.02,3,.12)
 if(bathX){
  // Торцевая кухня соседней квартиры занимает вырез до начала спальни.
  box(cream,bathX/2,1.5,1.3,bathX,3,2.6)
 }
 for(const [x,z,len] of [[1.68,.533,1.066],[1.68,2.312,.576]]){
  if(z<1){
   // Кассета двери утоплена в перегородку, снаружи свободен вход.
   for(const d of [-1,1])box(cream,bathX+x+d*.043,1.5,z,.014,3,len)
  }else box(cream,bathX+x,1.5,z,.1,3,len)
  for(const d of [-1,1])box(milk,bathX+x+d*.057,.055,z,.024,.11,len)
 }
 function partition(a,b,mid,z){
  const bedroom=plan.bedroom&&mid===plan.bedroom.axis
  const half=bedroom?plan.bedroom.leaf/2+.031:.46
  for(const [u,v] of [[a,mid-half],[mid+half,b]]){
   box(cream,(u+v)/2,1.5,z,v-u,3,.105)
   box(milk,(u+v)/2,.055,z-.056,v-u,.11,.027)
  }
  box(cream,mid,2.64,z,2*half,.72,.105)
  // У стены санузла наличник огибает угол, а не уходит за штукатурку.
  if(bedroom){
   const clear=plan.bedroom.leaf+.01,frame=.052
   const span=clear+2*frame
   for(const d of [-1,1])
    box(walnut,mid+d*(clear+frame)/2,1.1265,z,frame,2.253,.156)
   box(walnut,mid,2.28,z,span,.054,.156)
   box(walnut,1.743,1.1535,z-.106,.026,2.307,.056)
  }else{
   for(const d of [-1,1])box(walnut,mid+d*.46,1.15,z,.056,2.3,.156)
   box(walnut,mid,2.28,z,.976,.054,.156)
  }
 }
 box(cream,bathX+1.68,2.64,1.545,.1,.72,.96)
 // Две щеки наличника оставляют сквозной паз под полотно толщиной 45 мм.
 for(const d of [-1,1])box(walnut,bathX+1.68+d*.053,1.14,1.076,.04,2.28,.05)
 box(walnut,bathX+1.68,1.14,2.014,.146,2.28,.05)
 box(walnut,bathX+1.68,2.28,1.545,.148,.06,1)
 // Раздвижная дверь санузла сдвинута к входной стене.
 box(iron,bathX+1.68,2.34,1.545,.114,.057,.946)
 box(oak,bathX+1.683,1.126,.595,.045,2.236,.967)
 box(iron,bathX+1.684,1.038,1.083,.042,.178,.009)
 function entrance(box,rail){
  const lock=entry-.425
  box(iron,entry,1.146,.049,1.25,2.292,.106)
  box(0x101617,entry,1.117,.105,1.125,2.234,.025)
  box(walnut,entry,1.108,.138,1.04,2.145,.064)
  for(const d of [-1,1])box(iron,entry+d*.574,1.123,.135,.073,2.246,.077)
  box(iron,entry,2.24,.135,1.22,.079,.077)
  box(iron,entry,.017,.12,1.109,.034,.208)
  box(0x938572,entry,.035,.193,1.065,.007,.055)
  box(0x382518,entry+.372,1.108,.172,.245,2.14,.008)
  for(let i=0;i<10;i++)box(i%2?0x815337:0x77492e,entry+.264+i*.024,1.108,.18,.018,2.14,.014)
  box(brass,entry+.246,1.108,.176,.009,2.14,.016)
  // Глазок с откинутой крышкой.
  const disk=(color,x,y,z,r,d)=>rail(color,[x,y,z],[x,y,z+d],r)
  disk(coal,entry,1.56,.169,.023,.009)
  disk(brass,entry,1.56,.177,.02,.008)
  disk(0x131f24,entry,1.56,.184,.013,.004)
  disk(0x95bbbf,entry-.003,1.565,.188,.003,.001)
  disk(brass,entry+.021,1.576,.17,.005,.018)
  disk(iron,entry+.043,1.57,.181,.02,.006)
  // Рычаг с деревянной вставкой и поворотная вертушка цилиндра.
  for(const y of [.928,1.062]){
   disk(coal,lock,y,.169,.038,.013)
   disk(brass,lock,y,.181,.031,.006)
   disk(iron,lock,y,.187,.022,.004)
  }
  disk(brass,lock,.928,.19,.014,.02)
  box(brass,lock,.928,.218,.018,.054,.021,-.32)
  disk(brass,lock,1.062,.19,.016,.06)
  box(brass,lock+.067,1.062,.251,.16,.027,.026)
  box(0x483328,lock+.072,1.062,.265,.113,.015,.005)
  box(brass,lock+.14,1.062,.237,.018,.026,.032)
 }
 if(extension){
  const turn=([x,y,z])=>[z,y,-x]
  entrance((c,x,y,z,w,h,d,rz=0)=>box(c,z,y,-x,d,h,w,0,0,-rz),
   (c,a,b,r)=>rail(c,turn(a),turn(b),r))
 }else entrance(box,rail)
 const items=createInterior({...tools,lookingGlass},plan)
 if(bathX){
  const shift=fn=>(c,x,...rest)=>fn(c,x+bathX,...rest)
  const point=([x,y,z])=>[x+bathX,y,z]
  createInterior({...tools,box:shift(box),lamp:shift(tools.lamp),
   cylinder:shift(tools.cylinder),soft:shift(tools.soft),
   rail:(c,a,b,r)=>rail(c,point(a),point(b),r)},plan).bathroom()
 }else items.bathroom()
 // Окна и балконы.
 function windowWall(a,b,sill){
  const {center:x,width:w,height}=plan.extraWindow,top=sill+height
  for(const [l,r] of [[a,x-w/2],[x+w/2,b]])box(cream,(l+r)/2,1.5,6.84,r-l,3,.15)
  glassBlock(x)(x,6.79,w,sill,top)
  box(cream,x,sill/2,6.84,w,sill,.15)
  box(cream,x,(3+top)/2,6.84,w,3-top,.15)
  box(oak,x,sill,6.694,w+.08,.052,.35)
  for(const y of [sill+.035,top-.035])box(iron,x,y,6.79,w,.069,.087)
  for(const u of [x-w/2+.037,x+w/2-.037])box(iron,u,(top+sill)/2,6.79,.074,height,.089)
  rail(iron,[a,2.85,6.428],[b,2.85,6.428],.021)
  for(const d of [-1,1])curtain(x+d*(w/2+.12),6.428,d,.82,1.88)
 }
 // Один скос со стороны балкона, глухая стенка на стыке соседних эркеров.
 function bayWindow(){
  const {bayRight:reverse,joint,divider}=plan
  const left=reverse?joint:0,right=reverse?width:joint
  // Простенок закрывает торец перегородки, даже если он смещён от скоса.
  if(Math.abs(joint-divider)>.001)
   box(cream,(joint+divider)/2,1.5,6.847,Math.abs(joint-divider),3,.115)
  const bay=plan.bay
  const mid=(left+right)/2,wBay=right-left,pane=glassBlock(mid)
  const outline=new T.Shape(bay.map(([x,z])=>new T.Vector2(x,-z)))
  const slab=part(new T.ExtrudeGeometry(outline,{depth:1,bevelEnabled:false}).rotateX(-pi/2))
  slab(cream,0,0,0,1,.52,1)
  slab(oak,0,.52,0,1,.08,1)
  slab(cream,0,2.81,0,1,.19,1)
  box(oak,mid,.56,6.755,wBay,.08,.17)
  box(cream,mid,.26,6.755,wBay,.52,.17)
  for(let i=1;i<bay.length;i++){
   const [a,b]=bay[i-1],[c,d]=bay[i]
   const w=Math.hypot(c-a,d-b),rot=-Math.atan2(d-b,c-a)
   if(a===c){
    box(cream,a,1.705,(b+d)/2,.075,2.21,w)
    continue
   }
   // Низкое сиденье и столы остаются на высоте 60 см, рама начинается выше.
   const x=(a+c)/2,z=(b+d)/2
   box(oak,x,.665,z,w,.13,.105,0,rot)
   pane(x,z,w,.73,2.81,rot)
   for(const y of [.765,2.775])box(iron,x,y,z,w,.069,.115,0,rot)
   const count=Math.max(1,Math.round(w/.86))
   for(let k=1;k<count;k++)
    box(iron,a+(c-a)*k/count,1.77,b+(d-b)*k/count,.074,2.08,.12,0,rot)
  }
  for(const [x,z] of bay.slice(1,3))box(iron,x,1.705,z,.118,2.21,.118)
  const side=reverse?1:-1
  box(cream,joint-side*.06,1.5,6.785,.14,3,.19)
  box(iron,joint+side*.035,1.705,6.875,.118,2.21,.118)
  for(const d of [-1,1])curtain(mid+d*(wBay/2-.215),6.43,d,.79,plan.layout===45||plan.number===51||plan.number===57?1.89:2.72)
  const start=reverse?divider+.05:0,end=reverse?width:divider-.05
  rail(iron,[start,2.84,6.44],[end,2.84,6.44],.023)
  for(const x of [start+.035,end-.035])rail(iron,[x,2.84,6.44],[x,3,6.44],.015)
 }
 // Глухая секция с полкой и балконная створка в общем проёме.
 function balcony(a,b,sill){
  const {doorAxis:x,opening:w}=plan.balcony
  const l=x-w/2,r=x+w/2,top=2.32,mid=(x+r)/2
  for(const [u,v] of [[a,l],[r,b]])if(v>u)box(cream,(u+v)/2,1.5,6.84,v-u,3,.15)
  box(cream,x,(3+top)/2,6.84,w,3-top,.15)
  box(rock,x,.045,6.84,w,.09,.19)
  const pane=glassBlock(x)
  pane((l+x)/2,6.79,x-l,.09,top)
  pane(mid,6.778,r-x,.09,top)
  for(const y of [.125,top-.035])box(iron,x,y,6.79,w,.069,.115)
  for(const u of [l,x,r])box(iron,u,1.205,6.79,.074,2.23,.12)
  for(const u of [x+.055,r-.055])box(iron,u,1.205,6.739,.043,2.1,.054)
  for(const y of [.18,2.23])box(iron,mid,y,6.739,w/2-.15,.048,.054)
  box(iron,x+.056,1.1,6.704,.038,.146,.024)
  rail(brass,[x+.056,1.12,6.703],[x+.056,1.12,6.643],.014)
  rail(brass,[x+.056,1.132,6.643],[x+.056,1.004,6.643],.012)
  for(const y of [.39,1.2,2.03])tools.cylinder(iron,r-.035,y,6.707,.013,.084,.013)
  if(sill){
   box(oak,(l+x)/2,sill,6.61,x-l-.04,.052,.24)
   for(const u of [l+.046,x-.046])box(iron,u,sill-.047,6.62,.029,.043,.226)
  }
  rail(iron,[a,2.85,6.428],[b,2.85,6.428],.021)
  for(const d of [-1,1]){
   const u=d<0?a+.211:b-r<.4?a+.574:b-.211
   if(plan.studio&&d<0)continue
   curtain(u,6.428,d,.77,plan.studio||[44,46].includes(plan.layout)?1.88:2.72)
  }
 }
 function balconyDeck(){
  const {left,right,railLeft,railRight,depth}=plan.balcony
  const span=right-left,mid=(left+right)/2
  for(const y of [-.07,3.07])box(rock,mid,y,6.84+depth/2,span,.14,depth)
  const fence=(x,z,dx,dz)=>{
   const n=Math.ceil(Math.hypot(dx,dz)/.15)
   for(const y of [.11,1.1])box(iron,x+dx/2,y,z+dz/2,dx||.045,.045,dz||.045)
   for(let i=0;i<n;i++)box(iron,x+dx*i/n,.55,z+dz*i/n,.023,1.1,.023)
  }
  const front=6.84+.975
  fence(railLeft,front,railRight-railLeft,0)
  for(const u of [railLeft,railRight]){
   // Левый край плиты № 41 заходит под скос эркера.
   const start=6.84+(plan.layout===41?Math.max(0,plan.joint-u)*.92/.88:0)
   fence(u,start,0,front-start)
   box(iron,u,.55,front,.044,1.1,.044)
  }
  box(walnut,(railLeft+railRight)/2,1.133,front,railRight-railLeft+.04,.038,.075)
 }
 balconyDeck()
 const base=buildLayout({...tools,...items,bayWindow,balcony,windowWall,partition},plan)
 const {labels,views,lights}=base
 function view(i,label,pose){
  labels[i]=label
  if(pose)views[i]=pose
 }
 const interior=plan.furnish({...tools,...items,lookingGlass,view,lights,studio:plan.studio,childBed:plan.childBed})||{}
 items.finishItems()
 return {...base,...interior,outside,wood:[oak,walnut,...plank],outlook,targets,reflect(pos){mirror(pos);interior.reflect?.(pos)}}
}

// Материалы и освещение только для квартиры. Воксели хранят плотность
// ближайших поверхностей на двух масштабах, в том числе за пределами кадра.
function flatFinish(room,batches,cube,occluders,extension=0,woodColors=[]){
 const depth=8+extension
 // Вид отделки задаём для каждого экземпляра, включая предметы в общей партии.
 const wood=new Set([...woodColors,0xb77e50,0x875739,0x986740,0x815337,0x77492e,0x483328,0x382518,0xb9875d,0xbf9269,0xb88960,0xc39770,0xc19165])
 for(const [g,items] of batches){
  const kinds=items.map(([,color])=>{
   const hex=color.clone().convertLinearToSRGB().getHex()
   return wood.has(hex)?1:(hex===0x403730||hex===0xc7b69c)?2:0
  })
  g.setAttribute('finishKind',new T.InstancedBufferAttribute(new Float32Array(kinds),1))
 }
 const N=128,H=48,layer=N*N
 const volume=new Float32Array(layer*H),temp=new Float32Array(volume.length)
 const bounds=new T.Box3(),base=new T.Box3()
 for(const [g,items] of [...batches,[cube,occluders]]){
  g.computeBoundingBox()
  base.copy(g.boundingBox)
  for(const [matrix] of items){
   bounds.copy(base).applyMatrix4(matrix)
   const a=bounds.min,b=bounds.max
   if(b.y-a.y<.025||Math.min(b.z-a.z,b.x-a.x)<.03||b.z>8.5)continue
   const x0=Math.max(0,Math.floor(a.x*16)),x1=Math.min(N,Math.ceil(b.x*16))
   if(x1<=x0)continue
   for(let y=Math.max(0,Math.floor(a.y*16));y<Math.min(H,b.y*16);y++)
    for(let z=Math.max(0,Math.floor((a.z+extension)*N/depth));z<Math.min(N,(b.z+extension)*N/depth);z++){
     const i=y*layer+z*N
     volume.fill(1,i+x0,i+x1)
    }
  }
 }
 // Размытие скользящим средним. Границы комнаты считаем непрозрачными.
 function blur(src,dst,step,count,r){
  for(let block=0;block<src.length;block+=step*count)for(let j=block;j<block+step;j++){
   let sum=r
   for(let i=0;i<=r;i++)sum+=src[j+i*step]
   for(let i=0;i<count;i++){
    dst[j+i*step]=sum/(2*r+1)
    sum+=(i+r+1<count?src[j+(i+r+1)*step]:1)-(i>=r?src[j+(i-r)*step]:1)
   }
  }
 }
 const pixels=new Uint8Array(volume.length*4)
 for(const [channel,r] of [[0,1],[1,4]]){
  for(let k=0;k<2;k++){
   blur(volume,temp,1,N,r);blur(temp,volume,N,N,r)
   blur(volume,temp,layer,H,r);volume.set(temp)
  }
  for(let i=0;i<volume.length;i++){
   const y=Math.floor(i/layer),z=Math.floor(i/N)%N,x=i%N
   pixels[4*((Math.floor(y/8)*N+z)*8*N+(y%8)*N+x)+channel]=Math.round(255*volume[i])
  }
 }
 const density=new T.DataTexture(pixels,8*N,6*N)
 density.minFilter=density.magFilter=T.LinearFilter;density.needsUpdate=true
 // Бесшовная текстура древесины, переплетения нитей и минеральной крошки.
 const res=512,grain=new Uint8Array(res*res*4),tau=Math.PI*2
 let seed=5317
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let j=0;j<res;j++)for(let i=0;i<res;i++){
  const u=i/res*tau,v=j/res*tau,k=4*(j*res+i)
  const wave=u+.024*Math.sin(v*2+3*Math.sin(u))+.014*Math.cos(7*u+v)
  const rings=wave*42+3*Math.sin(wave*9+Math.cos(v))+.4*Math.cos(wave*31+v)
  const n=rand()-.5
  grain[k]=128+25*Math.sin(wave*7)+29*Math.cos(rings)+25*Math.sin(rings*3)+18*Math.cos(rings*5)+53*n
  grain[k+1]=128+52*Math.sin(u*86)*Math.cos(v*94)+32*Math.cos(43*u+47*v)+118*n
  grain[k+2]=rand()*255;grain[k+3]=255
 }
 const detail=new T.DataTexture(grain,res,res)
 detail.wrapS=detail.wrapT=T.RepeatWrapping;detail.magFilter=T.LinearFilter
 detail.generateMipmaps=true;detail.minFilter=T.LinearMipMapLinearFilter;detail.anisotropy=4;detail.needsUpdate=true
 const daylight={value:1}
 const sunbeam=new T.DirectionalLight(0xffe6ba,1.5)
 sunbeam.position.set(5.5,5.65,11.4);sunbeam.target.position.set(3.85,0,3.8)
 sunbeam.castShadow=true
 Object.assign(sunbeam.shadow.camera,{left:-5,right:5,bottom:-4,top:4,near:.1,far:19})
 sunbeam.shadow.camera.updateProjectionMatrix()
 sunbeam.shadow.mapSize.set(2048,2048);sunbeam.shadow.normalBias=.012;sunbeam.shadow.bias=-.00016
 room.add(sunbeam,sunbeam.target)
 function refresh(){
  daylight.value=1-lamps.value
  sunbeam.intensity=1.66*daylight.value
  if(!sunbeam.shadow.map)ren.shadowMap.needsUpdate=true
 }
 function material(type){
  const mat=new T.MeshPhongMaterial({specular:type==='cloth'?0x060504:0x10100e,shininess:28,vertexColors:type==='cloth'||type==='leaf',side:type==='hard'?T.FrontSide:T.DoubleSide})
  mat.customProgramCacheKey=()=> 'flat-'+type
  mat.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{density:{value:density},detail:{value:detail},daylight})
   s.vertexShader='attribute float finishKind; varying float kind; varying vec3 wp,wn;\n'+s.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    kind=finishKind;
    wn=inverseTransformDirection(transformedNormal,viewMatrix);
    #ifdef USE_INSTANCING
     wp=(instanceMatrix*vec4(position,1.)).xyz;
    #else
     wp=position;
    #endif
   `)
   s.fragmentShader=`
    varying float kind; varying vec3 wp,wn;
    uniform sampler2D density,detail;
    uniform float daylight;
    vec2 sliceAt(vec2 xz,float n){
     return texture2D(density,(xz+vec2(mod(n,8.),floor(n/8.)))/vec2(8.,6.)).rg;
    }
    vec2 occupancy(vec3 p){
     vec2 xz=clamp(vec2(p.x*.125,(p.z+${extension.toFixed(3)})/${depth.toFixed(3)}),vec2(.004),vec2(.996));
     float y=clamp(p.y*16.-.5,0.,46.99);
     return mix(sliceAt(xz,floor(y)),sliceAt(xz,floor(y)+1.),fract(y));
    }
   `+s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec3 n=normalize(wn);
    float nearAO=occupancy(wp+n*.119).r;
    float farAO=occupancy(wp+n*.29).g;
    float ao=clamp(1.-.6*nearAO-.8*farAO,.24,1.);
    vec2 q=abs(n.y)>.6?wp.xz:(abs(n.x)>.6?wp.zy:wp.xy);
    vec3 grain=texture2D(detail,q*vec2(1.24,.53)).rgb-.5;
    vec3 c=diffuseColor.rgb;
    ${type==='cloth'?`
     vec2 weave=texture2D(detail,(q+wp.yx*.11)*2.13).gb-.5;
     c*=1.+weave.x*.85+weave.y*.23+grain.g*.29;
    `:`
     if(kind>1.5){
      c*=1.+grain.b*1.32+grain.g*.64;
     }else if(kind>.5){
      c*=1.+grain.r*.83+grain.b*.19;
     }else if(wp.y<.032&&wp.y>.005){
      c*=1.+grain.g*.78+grain.b*.36;
     }else c*=1.+grain.b*.099;
    `}
    float windowLight=daylight*smoothstep(2.,6.8,wp.z);
    diffuseColor.rgb=c*ao*(.77+.29*windowLight);
   `)
  }
  return mat
 }
 return {material,refresh,textures:[density,detail]}
}

// Сшитые подушки, пледы и складки штор. По одной сетке для ткани и листьев.
function flatDecor(room){
 const cloth=[],leaves=[],occluders=[],pi=Math.PI
 function grid(list,color,m,n,point){
  const geo=new T.PlaneGeometry(1,1,m,n),p=geo.attributes.position
  const c=new T.Color(color).convertSRGBToLinear(),rgb=[]
  for(let k=0;k<p.count;k++){
   const [x,y,z,f=1]=point(k%(m+1)/m,Math.floor(k/(m+1))/n)
   p.setXYZ(k,x,y,z);rgb.push(f*c.r,f*c.g,f*c.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  geo.computeVertexNormals();list.push(geo)
 }
 // Две стороны наволочки сходятся в тонкий кант. Уголки остаются плоскими.
 function pillow(color,x,z,d,y=.756){
  for(const side of [-1,1])grid(cloth,color,32,24,(u,v)=>{
   const a=2*u-1,b=2*v-1
   const fill=Math.max(0,(1-a*a)*(1-b*b))**.54
   const seam=Math.max(Math.abs(a),Math.abs(b))
   const crease=Math.sin(29*a+4*b+d)*Math.cos(16*b+a*5)*seam**5
   const height=side*fill*(.104+.014*crease)-b*.042+.031*(a*a-.5)*b*b
   return [x+a*(.344+.012*b*b)+b*d*.009,y+height,z+b*(.233+.016*a*a)+a*d*.012,
    (seam>.99?.65:.96)+.08*crease]
  })
  occluders.push([new T.Matrix4().makeScale(.63,.15,.4).setPosition(x,y,z)])
 }
 function soft(color,x,y,z,w,h,d,tilt=0,yaw=0){
  const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(0,yaw,tilt)).setPosition(x,y,z)
  const shape=new T.Vector3(w,h,d)
  occluders.push([m.clone().scale(shape)])
  const pillow=h>.21&&w<.56&&d<.81&&d>.28
  const pow=(v,a)=>Math.sign(v)*Math.pow(Math.abs(v),a)
  const e=pillow ? .54 : .205
  grid(cloth,color,48,32,(u,v)=>{
   const a=-2*pi*u,b=(.5-v)*pi,t=pow(Math.cos(b),e)
   let X=pow(Math.cos(a),e)*t,Y=pow(Math.sin(b),e),Z=pow(Math.sin(a),e)*t
   const seam=Math.exp(-Math.abs(Y)*14)
   if(pillow)X*=1+.043*Math.cos(8*Z+Y)*Math.abs(Y)**3-.07*Math.cos(Y*3)*Z*Z
   const pos=new T.Vector3(X*w*.5,Y*h*.5,Z*d*.5).applyMatrix4(m)
   return [pos.x,pos.y,pos.z,(1-.22*seam)*(.82+.18*Y)]
  })
 }
 // Овальная подушка и мягкий валик с понижением со стороны комнаты.
 function catBed(x,z){
  grid(cloth,0xf3dfbf,48,12,(u,v)=>{
   const a=u*pi*2,r=1-v
   return [x+.325*r*Math.cos(a),.077+.025*Math.sin(v*pi)-.038*r**8,z+.24*r*Math.sin(a),1-.43*r**5]
  })
  grid(cloth,0x508074,64,20,(u,v)=>{
   const a=u*pi*2,b=v*pi*2,k=1-.49*Math.max(0,-Math.sin(a))**6
   const r=.059*Math.cos(b)
   return [x+(.327+r)*Math.cos(a),k*(.106+.105*Math.sin(b)),z+(.246+r)*Math.sin(a),.83+.22*Math.sin(b)+.1*Math.cos(b)]
  })
  occluders.push([new T.Matrix4().makeScale(.64,.12,.48).setPosition(x,.06,z)])
 }
 function curtain(x,z,side,fullness=1,drop=2.72){
  grid(cloth,0xede1c9,88,24,(u,v)=>{
   const a=u*10*pi+.37*Math.sin(v*4+u*3)
   const fold=Math.sin(a)
   return [x+side*(u-.5)*(.36+.13*v)*fullness,2.775-v*(drop+.018*fold),z+.056*fold+.012*Math.cos(a*2)+.025*v*v,.73-.27*fold]
  })
 }
 function cover(bedX,head,color,start,width,height,drop,overhang=0){
  grid(cloth,color,Math.ceil(width*48),100,(u,v)=>{
   const t=v*2-1,side=Math.sign(t),k=Math.abs(t)
   const absolute=start+u*width
   const fold=Math.sin(absolute*17+t*3)+.43*Math.cos(absolute*34-t*5)+.23*Math.sin(absolute*59+t)
   const edge=Math.max(0,(k-.71)/.29)
   const r=Math.min(edge*2,1)*pi/2
   const span=Math.min(k/.71,1)*.698+(.083+overhang)*Math.sin(r)+edge*fold*.012
   return [bedX+side*span,height+.014*fold+.008*Math.cos(13*t+8*absolute)-.092*(1-Math.cos(r))-drop*Math.max(0,edge*2-1),
    head+absolute+.014*Math.sin(t*6+absolute*5),.93+.066*fold-.22*edge]
  })
 }
 function leaf(x,y,z,r,a,i,upright){
  const len=r*(1.25+.58*Math.sin(i*7)),lift=Math.sin(i*8)*.72
  grid(leaves,[0x315636,0x56814d,0x749445,0x426b39][i%4],6,10,(u,v)=>{
   const t=u*2-1,w=Math.sin(pi*v)**.72*r*.29,span=v*len*(upright ? .48:1)
   return [x+span*Math.cos(a)-t*w*Math.sin(a),y+r*(.54*Math.sin(v*pi)+(lift+(upright ? .48:0))*v)+Math.abs(t)*w*.42,z+span*Math.sin(a)+t*w*Math.cos(a),t===0?1.42:.72+.35*v]
  })
 }
 function finish(material){
  for(const [list,type] of [[cloth,'cloth'],[leaves,'leaf']]){
   const geo=new T.BufferGeometry(),indices=[]
   for(const name of ['position','normal','color']){
    const all=new Float32Array(list.reduce((sum,g)=>sum+g.attributes[name].array.length,0))
    let i=0
    for(const g of list){
     all.set(g.attributes[name].array,i);i+=g.attributes[name].array.length
    }
    geo.setAttribute(name,new T.BufferAttribute(all,3))
   }
   let base=0
   for(const g of list){
    for(const i of g.index.array)indices.push(i+base)
    base+=g.attributes.position.count
   }
   geo.setIndex(indices)
   const mesh=new T.Mesh(geo,material(type))
   mesh.castShadow=mesh.receiveShadow=true;room.add(mesh)
   list.length=0
  }
 }
 return {pillow,soft,catBed,curtain,leaf,cover,finish,occluders}
}
