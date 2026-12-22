// Общая отделка и инженерия второго этажа. Мебель выбирается при входе.
function buildFlat(tools,plan){
 const {room,part,catBed,curtain,leaf,cover,shade,glow,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock,soft}=tools
 const pi=Math.PI,milk=0xfff6e4,sage=plan.accent||0x779184,linen=0xdbcbb5,clay=0xbb6543,walnut=0x875739
 const {width,entry}=plan
 // Снимаем двор во всех направлениях: у самого стекла видны и небо, и боковые корпуса.
 const target=new T.WebGLCubeRenderTarget(innerWidth<720?512:896)
 const outside=new T.CubeCamera(.15,5000,target) // Небесная сфера квартала имеет радиус 4200 м.
 outside.position.set(plan.x,5.72,plan.street?10.5:-10.5)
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
 const mirror=lookingGlass(.068,1.64,1.57,.808,1.116,0xcddad6,384)
 const plank=[0xb9875d,0xbf9269,0xb88960,0xc39770,0xc19165]
 box(walnut,width/2,-.056,3.42,width+.1,.08,6.94)
 for(let i=0;i<Math.ceil(width/.193);i++){
  const start=1.12+(i*7%9)*.107
  for(let j=0;j<4;j++){
   const a=j?start+(j-1)*1.98:0,b=j===3?6.84:start+j*1.98
   box(plank[(i*13+j*7+i*j)%5],(i+.5)*.193,-.009,(a+b)/2,.191,.018,b-a-.003)
  }
 }
 box(cream,width/2,3.04,3.42,width+.15,.08,6.98)
 box(cream,-.06,1.5,3.42,.12,3,6.96)
 if(plan.sideWindow){
  // Окно в торце угловой кухни. Откосы оставляют сквозной проём.
  const z=1.55,x=width+.06
  for(const [a,b] of [[-.06,.78],[2.32,6.9]])box(cream,x,1.5,(a+b)/2,.12,3,b-a)
  box(cream,x,.48,z,.12,.96,1.54)
  box(cream,x,2.8,z,.12,.4,1.54)
  box(oak,width-.045,.96,z,.32,.05,1.54)
  for(const y of [1,2.18,2.57])box(iron,x,y,z,.084,.063,1.54)
  for(const u of [.81,z,2.29])box(iron,x,1.79,u,.087,1.61,.062)
  glassBlock(z,true)(x,z,1.54,1,2.57,pi/2)
 }else box(cream,width+.06,1.5,3.42,.12,3,6.96)
 box(cream,width/2,1.5,-.06,width+.02,3,.12)
 for(const [x,z,len] of [[1.68,.533,1.066],[1.68,2.312,.576]]){
  box(cream,x,1.5,z,.1,3,len)
  for(const d of [-1,1])box(milk,x+d*.057,.055,z,.024,.11,len)
 }
 function partition(a,b,mid,z){
  for(const [u,v] of [[a,mid-.46],[mid+.46,b]]){
   box(cream,(u+v)/2,1.5,z,v-u,3,.105)
   box(milk,(u+v)/2,.055,z-.056,v-u,.11,.027)
  }
  box(cream,mid,2.64,z,.92,.72,.105)
  for(const d of [-1,1])box(walnut,mid+d*.46,1.15,z,.056,2.3,.156)
  box(walnut,mid,2.28,z,.976,.054,.156)
 }
 box(cream,1.68,2.64,1.545,.1,.72,.96)
 for(const z of [1.076,2.014])box(walnut,1.68,1.14,z,.146,2.28,.05)
 box(walnut,1.68,2.28,1.545,.148,.06,1)
 // Раздвижная дверь санузла сдвинута к входной стене.
 box(iron,1.77,2.34,1.055,.094,.057,2.04)
 box(oak,1.782,1.151,.593,.049,2.287,.977)
 box(iron,1.814,1.038,.991,.018,.215,.047)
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
 // Полая керамика с закруглённой кромкой. Поверхность внутри ниже бортика.
 const vessel=part(new T.LatheGeometry([[0,0],[.79,0],[.86,.055],[1,.96],[.985,1],[.916,1],[.9,.96],[.84,.7]].map(([r,h])=>new T.Vector2(r,h)),32))
 const tea=new T.InstancedMesh(new T.CircleGeometry(1,40).rotateX(-pi/2),
  new T.MeshPhongMaterial({color:new T.Color(0x883604).convertSRGBToLinear(),specular:0x070504,shininess:95}),3)
 room.add(tea)
 let cups=0
 function cup(color,x,y,z,r,h){
  vessel(color,x,y,z,r,h,r)
  tea.setMatrixAt(cups++,new T.Matrix4().makeScale(r*.9,1,r*.9).setPosition(x,y+h*.883,z))
 }
 function pot(x,y,z,r){
  vessel(clay,x,y,z,r,r*1.1,r)
  cylinder(0x403730,x,y+r*.987,z,r*.896,.012,r*.896)
  // На узком подоконнике листья со стороны стекла растут вверх.
  const onSill=z>6.6&&z<6.65
  for(let i=0;i<13;i++){
   const a=i*2.4,h=r*(1.6+.72*Math.sin(i*7)),u=Math.cos(a)*r,v=Math.sin(a)*r
   rail(pine,[x,y+r,z],[x+u*.75,y+r+h,z+v*.75],r*.025)
   leaf(x+u*.75,y+r+h,z+v*.75,r,a,i,onSill&&v>0)
  }
 }
 function art(x,y,z,angle,w,h){
  panel(x,y,z,w,h,angle,c=>{
   c.scale(w,h);c.fillStyle='#6c4934';c.fillRect(0,0,1,1)
   c.fillStyle='#fff1d5';c.fillRect(.025,.02,.95,.96)
   c.fillStyle='#ce7850';c.beginPath();c.arc(.62,.33,.204,0,2*pi);c.fill()
   for(let i=0;i<3;i++){
    c.fillStyle=['#b4aa7e','#709084','#21483e'][i]
    c.beginPath();c.moveTo(.08,.92)
    for(let j=0;j<=100;j++)c.lineTo(.08+.0084*j,.5+i*.147+Math.sin(j*.046+i*2)*.104)
    c.lineTo(.92,.92);c.fill()
   }
  })
 }
 function pendant(x,z,y,r){
  rail(iron,[x,3,z],[x,y,z],.009)
  cylinder(brass,x,y+.11,z,.035,.16,.035)
  shade(pine,x,y,z,r,r*.78,r)
  glow(0xffe3a3,x,y-r*.39,z,r*.94,.012,r*.94)
 }
 function rug(x,z,w,d){
  box(0x997c60,x,.009,z,w,.016,d)
  box(0xdbc6a4,x,.019,z,w-.053,.009,d-.053)
  for(const a of [-1,1])for(let j=0;j<3;j++)
   box(j===1?clay:walnut,x,.026,z+a*(d/2-.11-j*.043),w-.08,.005,.017)
 }
 // Санузел с душем.
 for(let i=0;i<4;i++)for(let j=0;j<6;j++)
  box((i+j)%2?rock:0xb3a899,.205+i*.41,.009,.213+j*.43,.406,.017,.426)
 for(let i=0;i<13;i++)for(let j=0;j<6;j++)box([sage,0x799488,0x728d82][(i*7+j)%3],.065+i*.124,.25+j*.5,.042,.122,.497,.065)
 for(let j=0;j<5;j++)for(let i=0;i<4;i++)box((i+j)%2?0xdacfbf:0xe1d7c6,.01,.3+j*.6,.32+i*.64,.019,.597,.636)
 box(milk,.816,.067,.522,1.6,.102,.89)
 rail(brass,[.76,.53,.13],[.76,2.3,.13],.024)
 rail(brass,[.76,2.3,.13],[.76,2.3,.52],.023)
 cylinder(iron,.76,2.28,.52,.16,.046,.16)
 for(const x of [.03,.865])box(iron,x,1.15,1,.025,2.29,.023)
 box(iron,.446,2.29,1,.867,.025,.025)
 const glass=new T.Mesh(new T.PlaneGeometry(.83,2.19),new T.MeshBasicMaterial({color:0x9acccc,transparent:true,opacity:.25,side:T.DoubleSide}))
 glass.position.set(.45,1.19,1);room.add(glass)
 box(oak,.273,.61,1.57,.511,.529,.846)
 // Ведёрко с педалью в углу под полотенцем.
 cylinder(iron,1.46,.038,2.34,.112,.04,.112)
 cylinder(milk,1.46,.182,2.34,.115,.26,.115)
 cylinder(iron,1.46,.314,2.34,.116,.011,.116)
 cylinder(sage,1.46,.328,2.34,.12,.021,.12)
 box(brass,1.46,.044,2.211,.08,.016,.059)
 box(rock,.29,.881,1.57,.535,.044,.799)
 for(const d of [-1,1]){
  if(d>0)box(milk,.503,.96,1.57,.044,.137,.697)
  box(milk,.326,.96,1.57+d*.329,.31,.137,.039)
 }
 box(milk,.121,.96,1.57,.1,.137,.697)
 box(linen,.302,.924,1.57,.36,.043,.62)
 cylinder(iron,.302,.948,1.57,.027,.009,.027)
 box(brass,.032,1.64,1.57,.059,1.16,.842)
 lamp(0xffe8ba,.069,2.23,1.57,.054,.024,.796)
 cylinder(iron,.119,1.036,1.57,.04,.016,.04)
 cylinder(iron,.119,1.133,1.57,.023,.191,.023)
 rail(iron,[.119,1.209,1.57],[.292,1.209,1.57],.019)
 cylinder(iron,.288,1.189,1.57,.019,.052,.019)
 cylinder(rock,.288,1.161,1.57,.016,.006,.016)
 rail(brass,[.119,1.243,1.57],[.119,1.243,1.661],.011)
 cylinder(iron,.119,1.233,1.57,.014,.026,.014)
 box(iron,1.185,1.12,2.468,.627,.025,.021)
 box(sage,1.19,.862,2.439,.473,.561,.047)
 for(const y of [.622,.64,.68])box(linen,1.19,y,2.412,.472,.01,.009)
 cylinder(pine,.121,1.11,1.804,.036,.163,.036)
 cylinder(brass,.121,1.204,1.804,.018,.036,.018)
 box(brass,.121,1.227,1.781,.022,.018,.068)
 box(milk,.117,.44,2.288,.216,.85,.401)
 soft(milk,.401,.269,2.279,.59,.381,.401)
 soft(milk,.426,.473,2.279,.564,.05,.41)
 // Окна и мебель соседних квартир.
 function windowWall(a,b,sill){
  const x=(a+b)/2,w=b-a
  glassBlock(x)(x,6.79,w,sill,2.6)
  box(cream,x,sill/2,6.84,w,sill,.15)
  box(cream,x,2.805,6.84,w,.39,.15)
  box(oak,x,sill,6.694,w,.052,.35)
  for(const y of [sill,2.13,2.602])box(iron,x,y,6.79,w,.066,.087)
  for(const u of [a+.035,x,b-.035])box(iron,u,(2.6+sill)/2,6.79,.066,2.6-sill,.089)
  rail(iron,[a,2.85,6.428],[b,2.85,6.428],.021)
  for(const d of [-1,1])curtain(x+d*(w/2-.25),6.428,d)
 }
 // Один скос со стороны балкона, глухая стенка на стыке соседних эркеров.
 function bayWindow(left,right,reverse=false){
  const bay=reverse?[[left,6.8],[left+.82,7.62],[right,7.62],[right,6.8]]:
   [[left,6.8],[left,7.62],[right-.82,7.62],[right,6.8]]
  const mid=(left+right)/2,wBay=right-left,pane=glassBlock(mid)
  const outline=new T.Shape(bay.map(([x,z])=>new T.Vector2(x,-z)))
  const slab=part(new T.ExtrudeGeometry(outline,{depth:1,bevelEnabled:false}).rotateX(-pi/2))
  slab(cream,0,0,0,1,.52,1)
  slab(oak,0,.52,0,1,.08,1)
  slab(cream,0,2.615,0,1,.385,1)
  box(oak,mid,.56,6.735,wBay-.05,.08,.13)
  box(cream,mid,.26,6.735,wBay-.05,.52,.13)
  for(let i=1;i<bay.length;i++){
   const [a,b]=bay[i-1],[c,d]=bay[i]
   const w=Math.hypot(c-a,d-b),rot=-Math.atan2(d-b,c-a)
   pane((a+c)/2,(b+d)/2,w,.63,2.586,rot)
   for(const y of [.63,2.11,2.586])
    box(iron,(a+c)/2,y,(b+d)/2,w,.062,.092,0,rot)
   if(w>1)box(iron,(a+c)/2,1.608,(b+d)/2,.057,2.016,.081,0,rot)
  }
  for(const [x,z] of bay)box(iron,x,1.608,z,.101,2.016,.101)
  for(const d of [-1,1])curtain(mid+d*(wBay/2-.215),6.43,d,.79)
  rail(iron,[left+.03,2.84,6.44],[right-.04,2.84,6.44],.023)
 }
 // Балконный блок с узкой дверью справа от подоконника.
 function balcony(a,b,left,right,sill){
  const w=b-a,x=(a+b)/2,jamb=b-1.24,door=jamb+.94
  const ledge=(l,r,h)=>{
   box(cream,(l+r)/2,h/2,6.84,r-l,h,.15)
   box(oak,(l+r)/2,h,6.694,r-l,.052,.35)
   box(iron,(l+r)/2,h+.035,6.79,r-l,.068,.087)
  }
  ledge(a,jamb,sill)
  const pane=glassBlock(x)
  pane((a+jamb)/2,6.79,jamb-a,sill+.035,2.6)
  pane((jamb+door)/2,6.778,door-jamb,.108,2.6)
  box(cream,(door+b)/2,1.3,6.84,b-door,2.6,.15)
  box(cream,x,2.805,6.84,w,.39,.15)
  for(const y of [2.2,2.602])box(iron,(a+door)/2,y,6.79,door-a,.066,.087)
  for(const u of [a+.035,jamb,door])box(iron,u,1.32,6.79,.066,2.64,.092)
  box(iron,(door+jamb)/2,.043,6.79,door-jamb,.086,.096)
  for(const u of [jamb+.055,door-.055])box(iron,u,1.12,6.759,.044,2.12,.061)
  for(const y of [.109,2.14])box(iron,(jamb+door)/2,y,6.759,.84,.05,.061)
  box(iron,jamb+.055,1.1,6.722,.042,.134,.018)
  rail(brass,[jamb+.055,1.12,6.722],[jamb+.055,1.12,6.658],.015)
  rail(brass,[jamb+.055,1.132,6.658],[jamb+.055,1.004,6.658],.012)
  rail(iron,[a,2.85,6.428],[b,2.85,6.428],.021)
  for(const d of [-1,1])curtain(x+d*(w/2-.25),6.428,d)
  const span=right-left,mid=(left+right)/2
  for(const y of [-.07,3.05])box(rock,mid,y,7.38,span,.14,1.08)
  const fence=(x,z,dx,dz)=>{
   const n=Math.ceil(Math.hypot(dx,dz)/.15)
   for(const y of [.11,1.1])box(iron,x+dx/2,y,z+dz/2,dx||.045,.045,dz||.045)
   for(let i=0;i<n;i++)box(iron,x+dx*i/n,.55,z+dz*i/n,.023,1.1,.023)
  }
  fence(left,7.84,span,0)
  for(const u of [left,right]){
   fence(u,6.84,0,1)
   box(iron,u,.55,7.84,.044,1.1,.044)
  }
 }
 function wardrobe(left,count,color){
  for(let i=0;i<count;i++){
   const x=left+.28+i*.56
   box(walnut,x,1.47,.29,.56,2.94,.58)
   box(color,x,1.49,.593,.555,2.88,.036)
   box(brass,x+(i%2?-.217:.217),1.18,.628,.014,.45,.03)
  }
 }
 function doubleBed(x,accent){
  const z=2.74
  box(iron,x,.058,z+1.2,1.24,.116,1.88)
  box(walnut,x,.28,z+1.2,1.55,.36,2.13)
  soft(accent,x,.735,z+.094,1.584,1.23,.18)
  soft(milk,x,.54,z+1.2,1.51,.23,2.08)
  soft(linen,x,.648,z+1.47,1.49,.132,1.54)
  cover(x,z,milk,.695,1.55,.765,.27)
  cover(x,z,accent,1.68,.43,.794,.34,.027)
  for(const d of [-1,1])tools.pillow(milk,x+d*.37,z+.46,d)
 }
 function kitchen(start,count,color){
  const x=width-.33,z=start+count*.29
  box(iron,x,.074,z,.55,.148,count*.58)
  box(milk,x,.916,z,.66,.061,count*.58)
  for(let i=0;i<count;i++){
   const v=start+.29+i*.58
   box(color,x,.499,v,.602,.774,.575)
   box(brass,x-.322,.802,v,.028,.018,.25)
   box(walnut,x+.122,2.173,v,.402,1.18,.574)
   lamp(0xffdf9f,x+.1,1.564,v,.22,.018,.57)
   for(let j=0;j<3;j++)for(let k=0;k<4;k++)
    box(j%2===k%2?linen:cream,width-.014,1.049+j*.202,v+(k-1.5)*.145,.024,.199,.142)
  }
  const sink=start+.78,hob=start+count*.58-.43
  box(iron,x,.95,sink,.426,.018,.54)
  box(coal,x,.961,sink,.385,.009,.5)
  cylinder(rock,x,.968,sink,.043,.006,.043)
  cylinder(iron,x,.972,sink,.031,.005,.031)
  for(const d of [-1,1]){
   box(rock,x+d*.207,.969,sink,.022,.041,.54)
   box(rock,x,.969,sink+d*.261,.417,.041,.02)
  }
  cylinder(iron,x+.02,1.222,sink,.018,.075,.018)
  rail(iron,[x+.241,.947,sink],[x+.241,1.257,sink],.018)
  rail(iron,[x+.241,1.257,sink],[x+.02,1.257,sink],.018)
  box(coal,x,.96,hob,.545,.03,.582)
  for(const d of [-1,1])cylinder(iron,x+.07*d,.979,hob+.13*d,.099,.008,.099)
  box(iron,x-.31,.461,hob,.027,.554,.56)
  box(coal,x-.33,.452,hob,.018,.361,.478)
  box(brass,x-.354,.667,hob,.04,.022,.433)
  for(const d of [-1,1])cylinder(brass,x-.34,.703,hob+d*.144,.028,.039,.028,pi/2)
  pot(x,.95,start+1.29,.073)
 }
 function chair(x,z,d,color){
  for(const a of [-1,1])for(const b of [-1,1])
   rail(walnut,[x+a*.21,0,z+b*.205],[x+a*.168,.46,z+b*.163],.019)
  soft(color,x,.446,z,.47,.09,.46)
  soft(color,x,.69,z+d*.208,.466,.461,.084)
 }
 // У всех книг квартиры одна текстура корешков и одна сетка для надписей.
 const titles=['Тихая вода','Сады мира','Северный ветер','Лето в горах','Звёздная карта','Скетчи','Оливковая роща','За рекой',
  'Ясень','История света','Городские птицы','Дальние берега','Дом у озера','Прогулки','Вечерний чай','Тёплый камень',
  'Ветер в ивах','Атлас облаков','Письма','Жизнь растений','Дикие травы','Солнечная долина','Керамика','Путешествия',
  'Маяк','Лесные тропы','Архитектура','Мир кошек','Полдень','Дневники','В тени дуба','Морские дали']
 const jackets=[0x954334,0x375e56,0x374758,0xe2c59b,0x754151,0xb46932,0x607873,0x455036,0x403234,0xd8ac63,0x5b6883]
 const vertices=[],uv=[]
 function book(id,x,y,z,w,h,d,yaw,tilt=0,printed=true){
  const slot=id%titles.length,color=jackets[(slot*7+Math.floor(slot/5))%jackets.length]
  const rotation=new T.Euler(0,yaw,tilt)
  const point=(u,v,t)=>new T.Vector3(u,v,t).applyEuler(rotation).add(new T.Vector3(x,y,z))
  const piece=(c,u,v,t,a,b,e)=>box(c,...point(u,v,t).toArray(),a,b,e,tilt,yaw)
  piece(id%3?0xedd9ae:milk,0,0,0,w-.005,h-.007,d-.009)
  for(const side of [-1,1])piece(color,side*(w-.0025)/2,0,0,.0025,h,d)
  piece(color,0,0,d/2-.002,w-.004,h,.004)
  if(id%7===2&&tilt>1)piece(clay,0,-h/2-.009,.016,.001,.029,.012)
  if(!printed){
   if(id%3===1)for(const v of [-.36,.36])piece(brass,0,h*v,d/2+.0006,w*.8,.003,.001)
   return
  }
  for(const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
   vertices.push(...point((a-.5)*w,(b-.5)*h,d/2+.0006).toArray())
   uv.push((slot%4+.01+.98*(tilt>1?1-b:b))/4,1-(Math.floor(slot/4)+.04+.92*(tilt>1?1-a:a))/8)
  }
 }
 function printSpines(){
  if(!vertices.length)return
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=512
  const c=canvas.getContext('2d')
  titles.forEach((title,i)=>{
   c.save();c.translate(i%4*256,Math.floor(i/4)*64)
   const color=jackets[(i*7+Math.floor(i/5))%jackets.length]
   c.fillStyle='#'+color.toString(16);c.fillRect(0,0,256,64)
   const gloss=c.createLinearGradient(0,0,0,64)
   for(const [s,t] of [[0,'#160a0655'],[.35,'#ffeec51a'],[.8,'#00000010'],[1,'#00000077']])gloss.addColorStop(s,t)
   c.fillStyle=gloss;c.fillRect(0,0,256,64)
   c.fillStyle=color===0xe2c59b||color===0xd8ac63?'#352922':'#ffebba'
   c.font=i%3?'bold 21px Georgia':'bold 17px Arial'
   c.textAlign='center';c.textBaseline='middle'
   c.fillText(i%3?title:title.toUpperCase(),132,33,178)
   if(i%3===1)for(const x of [20,25,230,235])c.fillRect(x,8,2,48)
   else {c.beginPath();c.arc(24,32,6,0,2*pi);c.fill()}
   c.restore()
  })
  const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.computeVertexNormals()
  room.add(new T.Mesh(geo,new T.MeshLambertMaterial({map})))
 }
 function shelf(x,y,z,w){
  box(walnut,x,y,z,w,.04,.254)
  for(let i=0;i<10;i++)book(i,x-w*.44+i*.042,y+.02+(.19+i%4*.013)/2,z,.038,.19+i%4*.013,.173,0)
  pot(x+w*.31,y+.021,z,.081)
 }
 // Последние три квартиры имеют общую мокрую зону и спальню слева.
 function compactPlan(divider,bed,fridge,front){
  partition(0,divider,divider-.588,2.6)
  box(cream,divider,1.5,4.72,.1,3,4.24)
  for(const d of [-1,1])box(walnut,divider+d*.061,.055,4.72,.022,.11,4.23)
  wardrobe(3.25,Math.floor((width-3.25)/.56),front)
  const x=width-.34
  box(walnut,x,1.14,fridge,.68,2.28,.675)
  for(const [y,h] of [[.39,.66],[1.5,1.52]]){
   box(front,x-.36,y,fridge,.04,h,.658)
   box(brass,x-.39,y,fridge-.26,.023,h*.48,.024)
  }
  kitchen(fridge+.35,4,sage)
  rug(divider/2,4.22,divider-.24,2.73)
  doubleBed(bed,sage)
  for(const d of [-1,1])pendant(bed+d*.71,2.99,1.72,.101)
 }
 const interior=plan.furnish({...tools,book,compactPlan,vessel,glassBlock,bayWindow,balcony,windowWall,wardrobe,doubleBed,kitchen,chair,shelf,pi,milk,sage,linen,clay,walnut,partition,art,rug,pot,pendant,cup,lookingGlass})
 printSpines()
 tea.count=cups
 return {...interior,outlook,targets,reflect(pos){mirror(pos);interior.reflect?.(pos)}}
}

// Материалы и освещение только для квартиры. Воксели хранят плотность
// ближайших поверхностей на двух масштабах, в том числе за пределами кадра.
function flatFinish(room,batches,cube,occluders){
 // Вид отделки задаём для каждого экземпляра, включая предметы в общей партии.
 const wood=new Set([0xb77e50,0x875739,0x986740,0x815337,0x77492e,0x483328,0x382518,0xb9875d,0xbf9269,0xb88960,0xc39770,0xc19165])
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
    for(let z=Math.max(0,Math.floor(a.z*16));z<Math.min(N,b.z*16);z++){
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
     vec2 xz=clamp(p.xz*.125,vec2(.004),vec2(.996));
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
 function pillow(color,x,z,d){
  const y=.756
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
 function curtain(x,z,side,fullness=1){
  grid(cloth,0xede1c9,88,24,(u,v)=>{
   const a=u*10*pi+.37*Math.sin(v*4+u*3)
   const fold=Math.sin(a)
   return [x+side*(u-.5)*(.36+.13*v)*fullness,2.775-v*(2.72+.018*fold),z+.056*fold+.012*Math.cos(a*2)+.025*v*v,.73-.27*fold]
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
