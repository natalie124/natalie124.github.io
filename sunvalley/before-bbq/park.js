// Парк за Дубом. Начало координат — центр Ясеня, север направлен вдоль −Z.
function planPark({trail,item,block,disk,tube,pole}){
 const trees=[],pi=Math.PI,wood=0xb7794d,steel=0x35443e,ivory=0xf1e6cc
 let seed=45
 const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const walk=(pts,w=2.6,y=.003)=>trail(pts,w,y,false)
 const loop=[[-29,-95],[-43,-87],[-66,-85],[-82,-89],[-87,-103],[-81,-119],[-63,-125],[-41,-124],[-18,-130],[4,-128],[23,-125],[45,-127],[68,-125],[83,-117],[87,-102],[80,-89],[64,-85],[44,-86],[29,-95],[9,-97],[-11,-96],[-29,-95]]
 walk(loop,3.1)
 walk([[-43,-87],[-42,-99],[-41,-111],[-41,-124]],2.3,.008)
 walk([[6,-97],[3,-106],[5,-117],[4,-128]],2.3,.009)
 walk([[18,-96],[18,-107],[29,-107]],2.5,.012)
 walk([[-66,-85],[-66,-93]],2.25,.01)
 walk([[64,-85],[64,-94]],2.25,.011)
 walk([[-15,-96],[-15,-101]],2.6,.009)
 walk([[-21,-130],[-21,-120]],2.5,.011)
 for(const s of [-1,1]){
  walk([[28.5*s,-68.35],[29.5*s,-77],[29.5*s,-88],[29*s,-95]],2.65,.007)
  walk([[29*s,-70],[43*s,-70],[58*s,-70],[66*s,-75],[66*s,-85]],2.6,.013)
  walk([[58*s,-70],[58*s,12.8]],2.6,.005)
  walk([[28.5*s,-3.7],[28.5*s,12.6]],2.6,.004)
  walk([[28.5*s,-1],[43*s,-1],[58*s,-1]],2.5,.009)
  // Два кармана по 48 мест, разделённые деревьями.
  const x=76*s
  block(0x555c5f,x,-.075,-29,17,.09,76)
  block(0x555c5f,x,-.068,14.7,6,.09,11.55)
  for(const j of [-1,1]){
   const X=x+j*5.72
   for(let row=0;row<3;row++){
    const start=-64+row*24
    for(let i=0;i<=8;i++){
     const z=start+i*2.65
     block(ivory,X,-.022,z,5.24,.012,.092)
     if(i<8&&rnd()<.54){
      const c=[0xdedbd1,0x657782,0x9e5142,0x383e42][Math.floor(rnd()*4)]
      block(c,X,.57,z+1.325,4.32,.82,1.79)
      block(0x364951,X,1.14,z+1.325,2.67,.51,1.66)
      block(c,X,1.42,z+1.325,2.4,.09,1.65)
      for(const a of [-1,1])for(const b of [-1,1])item(tube,0x27272b,X+1.4*a,.31,z+1.325+b*.86,.31,.18,.31,0,pi/2)
     }
    }
    trees.push([X,start-1.45,.86])
    block(0x64824c,X,.007,start-1.45,5.28,.086,2.5)
   }
  }
  for(const z of [-65,6])walk([[58*s,z],[68*s,z]],2.2,.011)
  for(const z of [-57,-41,-25,-10])trees.push([62*s,z,1.23])
  for(const z of [-79,-91])trees.push([35*s,z,1.25])
 }
 // Навесы остановок по обе стороны улицы.
 function bench(x,z,s=1,base=.025,board=block){
  for(let i=0;i<5;i++)board(wood,x,.49+base,z+(i-2)*.12,2.48,.067,.106)
  for(let i=0;i<3;i++)board(wood,x,.61+base+i*.145,z-s*.27,2.48,.128,.06)
  for(const j of [-1,1]){
   block(steel,x+j,.24+base,z,.07,.48,.46)
   block(steel,x+j,.55+base,z-s*.29,.065,.86,.06)
  }
 }
 for(const [x,z,s] of [[-40,18.55,1],[7,31.5,-1]]){
  block(0xb9b3a9,x,-.025,z,9,.09,3.7)
  block(steel,x,2.75,z,6.5,.18,2.78)
  for(const j of [-1,1]){
   block(steel,x+j*3,1.34,z-s*.91,.14,2.7,.14)
   bench(x+j*1.37,z-.42*s,s)
  }
  for(let i=-19;i<=19;i++)block(wood,x+i*.15,1.4,z-s, .073,2.48,.072)
  pole(x+4,z,3)
  block(0x27668a,x+4,2.62,z,.6,.68,.084)
  block(ivory,x+4,2.65,z,.43,.31,.091)
 }
 walk([[-40,12.6],[-40,18]],2.75,.014)
 walk([[-40,19],[-15,19]],2.4,.006)
 // Ограждения с входами, снаряды и разметка игровых зон.
 function fence(x,z,w,d,h){
  for(const s of [-1,1]){
   for(let i=0;i<=d;i++)if(x<0||s>0||Math.abs(i-8)>1)pole(x+s*w/2,z-d/2+i,h,.045)
   for(let i=0;i<w;i++)if(s<0||Math.abs(i-w/2)>1)pole(x-w/2+i,z+s*d/2,h,.045)
   for(const y of [.28,h]){
    if(x>0&&s<0){
     block(steel,x-w/2,y,z-6.75,.066,.068,6.5)
     block(steel,x-w/2,y,z+4.75,.066,.068,10.5)
    }else block(steel,x+s*w/2,y,z,.066,.068,d)
    if(s<0)block(steel,x,y,z-d/2,w,.068,.066)
    else for(const j of [-1,1])block(steel,x+j*(w/4+.75),y,z+d/2,w/2-1.5,.068,.066)
   }
  }
 }
 fence(-66,-103,26,20,1.34)
 block(0x849958,-66,-.04,-103,26,.085,20)
 for(let i=0;i<7;i++)pole(-75+i*1.54,-107,1.13,.084,i%2?wood:ivory)
 for(const j of [-1,1])block(wood,-64+j*2,.54,-101,4.22,.12,1.22,0,0,-j*.25)
 item(new T.CylinderGeometry(.86,.86,3.8,32,1,true),0x367268,-59,.87,-107,1,1,1,0,0,pi/2)

 fence(64,-104,26,20,3.4)
 block(0x548274,64,-.04,-104,26,.09,20)
 for(const s of [-1,1]){
  block(ivory,64,.013,-104+s*8,23,.012,.1)
  block(ivory,64+s*11.5,.013,-104,.1,.012,16)
  block(0xb7734d,64+s*9.5,.013,-104,3.95,.012,5)
  pole(64+s*11.86,-104,3.6,.092)
  block(ivory,64+s*11.63,3.37,-104,.15,1.16,1.86)
  item(new T.TorusGeometry(.25,.027,6,24),0xb44625,64+s*11.29,3.02,-104,1,1,1,0,pi/2)
 }
 item(new T.TorusGeometry(2.4,.06,6,48),ivory,64,.045,-104,1,1,1,0,pi/2)

 block(ivory,64,.04,-104,.095,.008,16)
 for(const x of [43,45,47]){
  for(const j of [-1,1])pole(x,-101+j,2.5,.062)
  block(wood,x,2.5,-101,.085,.085,2.1)
 }
 walk([[42,-86],[40,-99],[41,-106],[51,-106]],2,.009)
 // Деревянные беседки с общими столами.
 for(const x of [17,30]){
  block(wood,x,.028,-111,8,.16,7)
  for(const s of [-1,1]){
   for(const j of [-1,1])block(steel,x+s*3.6,1.63,-111+j*2.92,.19,3.25,.19)
   block(steel,x+s*2.1,3.8,-111,4.52,.18,7.55,0,0,-s*.35)
   block(wood,x,3.1,-111+s*3,7.6,.19,.19)
   for(const j of [-1,1])bench(x+j*1.28,-111+s*1.12,-s,.107)
   block(steel,x+s*1.95,.53,-111,.15,.94,1.14)
  }
  block(wood,x,.97,-111,5.36,.11,1.26)
  for(let i=-18;i<=18;i++)block(wood,x+i*.19,1.58,-114,.103,3,.122)
  block(0x605d55,x+4.9,.49,-108.34,1.36,1,.8)
  block(steel,x+4.9,1.04,-108.34,1.47,.16,.86)
 }
 // Берег, мостки и группы деревьев.
 for(const [x,z] of [[-37,-94],[-35,-102],[-33,-116],[-29,-120],[-14,-122.1],[-7,-121],[-1,-117],[-2,-101],[10,-102],[11,-118],[23,-119],[37,-115],[40,-92],[-51,-95],[-49,-110],[-49,-118],[-72,-117],[53,-119],[73,-118],[-54,-79],[54,-79],[-7,-93],[10,-93]]){
  trees.push([x,z,1.14+rnd()*.55],[x+2.94,z-1.7,.75+rnd()*.43])
 }
 for(let x=-82;x<86;x+=5+rnd()*4)trees.push([x,-139+rnd()*5,.9+rnd()*.97])
 const shape=shoreline()
 const boards=pondTimber()
 for(const [x,z,s] of [[-15,-100.9,-1],[-21,-121,1]]){
  for(let i=-19;i<=19;i++){
   const Z=z+i*.188
   boards.add(0xb38a65,x,.093,Z,7,.16,.178)
   for(const side of [-1,1])for(const d of [-.049,.049])
    item(tube,0x695846,x+side*3.36,.173,Z+d,.008,.003,.008)
  }
  for(const j of [-1,1]){
   const X=x+j*1.72,Z=z-s*1.84
   bench(X,Z,s,.17,boards.add)
   for(const side of [-1,1]){
    for(let i=0;i<3;i++)item(tube,0x5b5044,X+side,.78+i*.145,Z-s*.24,.011,.006,.011,0,pi/2)
    for(let i=-2;i<=2;i++)item(tube,0x695846,X+side,.694,Z+i*.12,.008,.004,.008)
   }
   for(const k of [-1,1])rodPost(x+j*3.35,z+k*3.4)
   block(steel,x+3.35*j,.86,z,.06,.07,6.8)
  }
 }
 function rodPost(x,z){pole(x,z,.87,.063);item(tube,wood,x,.925,z,.084,.066,.084)}
 boards.finish()
 makePond(shape)
 return {trees,light({lantern,bollard}){
  for(const s of [-1,1]){
   for(const z of [-74,-84,-91])lantern(31.26*s,z,29.5*s,z)
   for(const z of [-62,-44,-26,-8,8])lantern(59.8*s,z,58*s,z)
   for(const x of [51,58,72])lantern(x*s,-83.4,x*s,-85.4)
   for(const x of [10,24])lantern(x*s,-99.1,x*s,-97)
   for(const x of [-15,-21])bollard(x+3.93*s,x===-15?-100:-122,-s)
  }
  for(const s of [-1,1]){
   for(const x of [54,67,78])lantern(x*s,-121.5,x*s,-124)
   for(const z of [-110,-97])lantern(84*s,z,86*s,z)
  }
  for(const [x,z] of [[-32,-123],[-22,-128],[-9,-127],[2,-120],[1.9,-110],[-40,-106],[16,-104],[25,-105],[34,-105]])bollard(x,z,0,-1)
 }}
}

// Отражение с пониженным разрешением для ближних ракурсов.
function makePond(shape){
 const target=new T.WebGLRenderTarget(512,384),mirror=new T.PerspectiveCamera(),matrix=new T.Matrix4()
 // Разные масштабы ряби. На расстоянии мелкие детали сглаживаются мип-картами.
 const data=new Uint8Array(128*128*4)
 let seed=1157
 for(let i=0;i<data.length;i++)data[i]=(seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24
 const noise=new T.DataTexture(data,128,128,T.RGBAFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter
 noise.generateMipmaps=true;noise.needsUpdate=true
 const strength={value:0}
 const water=new T.Mesh(new T.ShapeGeometry(shape),new T.ShaderMaterial({
  uniforms:{noiseMap:{value:noise},reflection:{value:target.texture},matrix:{value:matrix},skyLow,skyTop,strength,lamps},
  vertexShader:`uniform mat4 matrix;
   varying vec4 q;varying vec3 world;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    world=p.xyz;q=matrix*p;
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`uniform sampler2D reflection,noiseMap;uniform vec3 skyLow,skyTop;
   uniform float strength,lamps;varying vec4 q;varying vec3 world;
   void main(){
    vec2 p=world.xz;
    vec2 bank=(p+vec2(15.,111.))/vec2(13.7,8.62);
    float angle=atan(bank.y,bank.x);
    float depth=1.+.068*sin(3.*angle)+.055*cos(5.*angle)-length(bank);
    vec2 bed=texture2D(noiseMap,p*.018).rg-.5;
    vec2 grit=texture2D(noiseMap,p*.29).rg-.5;
    depth+=.045*bed.x+.023*bed.y+.01*grit.y;
    float shallow=1.-smoothstep(.0,.29,depth);
    vec2 a=texture2D(noiseMap,p*vec2(.027,.065)).rg-.5;
    vec2 b=texture2D(noiseMap,mat2(.054,.046,-.093,.113)*p+a*.008).rg-.5;
    vec2 swell=texture2D(noiseMap,p*.0035).rg-.5;
    vec2 slope=(a+.55*b+.35*swell)*(1.-.68*shallow);
    vec2 uv=q.xy/max(q.w,.001)*.5+.5+vec2(.005,.012)*slope;
    vec3 view=normalize(cameraPosition-world);
    float facing=clamp(view.y,0.,1.);
    vec3 sky=mix(skyLow,skyTop,.58+.42*smoothstep(.04,.35,facing));
    vec3 reflected=mix(sky*.76,texture2D(reflection,clamp(uv,.002,.998)).rgb,strength);
    vec3 deep=mix(vec3(.013,.089,.091),vec3(.066,.203,.149),shallow);
    float shelf=1.-smoothstep(-.025,.145,depth);
    vec3 sand=vec3(.255,.253,.144)*(.91+.35*bed.y+.48*grit.x-.35*smoothstep(.28,.45,grit.y));
    deep=mix(deep,sand,shelf*(.32+.61*facing));
    deep*=.98+.22*swell.x+.13*swell.y;
    deep=mix(deep,vec3(.005,.016,.026),lamps*.94);
    float shine=.085+.81*pow(1.-facing,3.);
    vec3 c=mix(deep,reflected,shine*(1.-.26*shallow));
    gl_FragColor=vec4(c,1.);
    #include <encodings_fragment>
   }`
 }))
 water.position.set(-15,-.022,-111);water.rotation.x=-Math.PI/2;scene.add(water)
 const dir=new T.Vector3(),lawn=scene.getObjectByName("Park lawn")
 window.reflectPond=()=>{
  const dist=cam.position.distanceTo(water.position)
  strength.value=1-T.MathUtils.smoothstep(dist,55,92)
  if(!strength.value)return
  cam.getWorldDirection(dir);dir.y*=-1
  mirror.projectionMatrix.copy(cam.projectionMatrix)
  mirror.position.copy(cam.position);mirror.position.y=2*water.position.y-cam.position.y
  mirror.up.set(0,-1,0);mirror.lookAt(dir.add(mirror.position));mirror.updateMatrixWorld()
  matrix.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse)
  const previous=ren.getRenderTarget(),auto=ren.shadowMap.autoUpdate,dirty=ren.shadowMap.needsUpdate
  lawn.visible=false;water.visible=false;ren.shadowMap.autoUpdate=false;ren.shadowMap.needsUpdate=false
  try{ren.setRenderTarget(target);ren.render(scene,mirror)}
  finally{ren.setRenderTarget(previous);lawn.visible=true;water.visible=true;ren.shadowMap.autoUpdate=auto;ren.shadowMap.needsUpdate=dirty}
 }
}

// Группы камней и прибрежные травы. Общая линия берега для воды и грунта.
function shoreline(){
 const shape=new T.Shape(),tau=Math.PI*2,V=T.Vector3
 let seed=847
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const pos=(a,d=0)=>{
  const r=1+.068*Math.sin(3*a)+.055*Math.cos(5*a)
  return [-15+(13.7*r+d)*Math.cos(a),-111+(8.62*r+d)*Math.sin(a)]
 }
 const clear=(x,z)=>z>-105&&Math.abs(x+15)<3.84||z<-117&&Math.abs(x+21)<3.84
 const tint=c=>new T.Color(c).convertSRGBToLinear()
 const banks=[],faces=[],colors=[]
 // Периодические неровности береговой линии. Вода заходит под откос.
 const width=a=>.78+.31*Math.sin(a*7)+.21*Math.cos(a*13)+.14*Math.sin(a*31)+.07*Math.cos(a*83)
 const inlet=a=>.14*Math.sin(17*a)+.09*Math.cos(39*a)+.056*Math.sin(97*a)+.022*Math.cos(209*a)
 const edge=[]
 const count=960
 for(let i=0;i<=count;i++){
  const a=tau*(i%count)/count,d=inlet(a),[x,z]=pos(a,d+.16)
  if(i<count){
   if(i)shape.lineTo(x+15,-z-111);else shape.moveTo(x+15,-z-111)
  }
  const w=width(a),r=.048*Math.sin(161*a)+.035*Math.cos(293*a)
  const profile=[[-.28,-.092,0x625b42,0],[0,-.022,0x807356,0],
   [.13*w,-.004,0x9f906e,0],[.46*w,.026+r*.14,0xcaba93,0],
   [.8*w,.031+r*.23,0xd2c4a3,.12],[w+r,.013,0xa49a70,.54],
   [w+.32+r,-.012,0x8a8854,1]]
  const n=profile.length
  for(const [offset,h,c,f] of profile){
   const [X,Z]=pos(a,d+offset)
   banks.push(X,h,Z);edge.push(f)
   colors.push(...tint(c).multiplyScalar(.93+.09*Math.cos(52*a)+.07*Math.sin(109*a+offset*9)).toArray())
   const b=banks.length/3-1
   if(i&&b%n)faces.push(b-n-1,b-1,b,b-n-1,b,b-n)
  }
 }
 seed=847
 for(let i=0;i<157*4;i++)rand()
 // Бесшовная фактура песка. Отдельный генератор сохраняет расположение камней.
 function sandMaterial(){
  const n=512,data=new Uint8Array(n*n*4)
  let state=751
  const grain=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  const layers=[5,16,55].map(size=>{
   const grid=Float32Array.from({length:size*size},()=>grain()-.5)
   const at=(x,y)=>grid[(y%size)*size+x%size]
   return (x,y)=>{
    const u=x*size/n,v=y*size/n,i=Math.floor(u),j=Math.floor(v)
    const f=u-i,g=v-j
    return (at(i,j)*(1-f)+at(i+1,j)*f)*(1-g)+(at(i,j+1)*(1-f)+at(i+1,j+1)*f)*g
   }
  })
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=(y*n+x)*4
   const shade=184+layers[0](x,y)*54+layers[1](x,y)*49+layers[2](x,y)*48+(grain()+grain()-1)*100-(grain()<.08?86:0)
   data[i]=data[i+1]=data[i+2]=Math.max(12,Math.min(255,shade));data[i+3]=255
  }
  const map=new T.DataTexture(data,n,n,T.RGBAFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true;map.anisotropy=Math.min(4,ren.capabilities.getMaxAnisotropy());map.needsUpdate=true
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,map,bumpMap:map,bumpScale:.001,roughness:1})
  mat.onBeforeCompile=s=>{
   s.vertexShader='attribute float edge; varying float fringe;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfringe=edge;')
   s.fragmentShader='varying float fringe;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    float clump=texture2D(map,vUv*.26).r;
    float fleck=texture2D(map,vUv*1.19).r;
    if(fringe>.52+.65*(clump-.68)+.54*(fleck-.68)) discard;
    diffuseColor.rgb*=.82+.26*clump;
   `)
  }
  return mat
 }
 function surface(vertices,indices,rgb,sand=false){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setIndex(indices);g.computeVertexNormals()
  if(sand){
   g.setAttribute("edge",new T.Float32BufferAttribute(edge,1))
   const uv=[]
   for(let i=0;i<vertices.length;i+=3)uv.push(vertices[i]/1.6,vertices[i+2]/1.6)
   g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  }
  const mesh=new T.Mesh(g,sand?sandMaterial():new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true}))
  mesh.receiveShadow=true;scene.add(mesh)
 }
 surface(banks,faces,colors,true)
 // У валунов разные профили, прожилки минералов и тёмная полоса у воды.
 const rockMat=new T.MeshStandardMaterial({roughness:.87})
 rockMat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 bankPoint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbankPoint=(instanceMatrix*vec4(position,1.)).xyz;')
  s.fragmentShader=`varying vec3 bankPoint;
   float seedRock(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
   }
   float mineral(vec3 p){
    vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    vec3 x=vec3(1.,0.,0.),y=x.zxy,z=x.yzx;
    return mix(mix(mix(seedRock(i),seedRock(i+x),f.x),mix(seedRock(i+y),seedRock(i+x+y),f.x),f.y),
     mix(mix(seedRock(i+z),seedRock(i+x+z),f.x),mix(seedRock(i+y+z),seedRock(i+x+y+z),f.x),f.y),f.z);
   }
  `+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   vec3 p=bankPoint;
   float veins=mineral(p*5.);
   float wet=smoothstep(.008,.18,p.y+.07*(veins-.5));
   float grain=.67+.38*veins+.33*mineral(p*37.)+.13*mineral(p*107.);
   diffuseColor.rgb*=grain*mix(.39,1.,wet);
  `)
 }
 function batch(geo,mat,items){
  const m=new T.InstancedMesh(geo,mat,items.length)
  items.forEach(([x,y,z,w,h,d,ry,rx,rz,c],i)=>{
   m.setMatrixAt(i,new T.Matrix4().compose(new V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new V(w,h,d)))
   m.setColorAt(i,tint(c))
  })
  m.castShadow=m.receiveShadow=true;scene.add(m)
 }
 const stones=[[],[],[],[]],tones=[0x92887a,0xaf9e88,0x746e61,0xaba28e,0x857e73,0x6f695f]
 function stone(a,d,r){
  const [x,z]=pos(a,d)
  if(clear(x,z))return
  const kind=r<.16?3:Math.floor(rand()*3)
  stones[kind].push([x,.018-r*.09,z,r,r*(.42+.54*rand()),r*(.57+.37*rand()),-a+1.1+rand(),rand()*.47-.23,rand()*.46-.23,tones[Math.floor(rand()*tones.length)]])
 }
 for(let i=0;i<710;i++)stone(rand()*tau,rand()*.72-.13,.036+.117*rand())
 for(const a of [.12,.57,.91,1.93,2.26,2.89,3.21,3.69,4.78,5.22,5.86]){
  stone(a,.04,.59+rand()*.58)
  for(let j=0;j<15;j++)stone(a+(rand()-.5)*.31,rand()*1.29-.61,.14+rand()**2*.48)
 }
 const savedSeed=seed
 for(let j=0;j<160;j++){
  const center=rand()*tau,span=rand()
  for(let k=0;k<13;k++){
   const a=center+(rand()-.5)*.065,f=span+(rand()-.5)*.48
   const [x,z]=pos(a,inlet(a)+f*width(a)),r=.012+.05*rand()**2
   if(!clear(x,z))stones[3].push([x,.028-.06*Math.max(0,.68-f),z,r,r*.56,r*.78,a+rand(),0,0,tones[k%6]])
  }
 }
 seed=savedSeed
 stones.forEach((items,k)=>{
  const g=new T.SphereGeometry(1,k===3?7:16,k===3?5:11),p=g.attributes.position
  for(let j=0;j<p.count;j++){
   const x=p.getX(j),y=p.getY(j),z=p.getZ(j)
   const r=1+.094*Math.sin(x*4+y*2+k)*Math.cos(5*z-y)+.08*Math.sin(y*5+z*3+k)
   const bend=t=>Math.sign(t)*Math.pow(Math.abs(t),.72+k*.065)
   p.setXYZ(j,bend(x)*r+y*.13,Math.min(.84+.13*x-.1*z,bend(y)*r),bend(z)*r-x*.12)
  }
  g.computeVertexNormals();batch(g,rockMat,items)
 })
 const blades=[],tri=[],rgb=[],stems=[],heads=[]
 for(const a of [.34,.8,1.09,2.08,2.55,2.71,3.44,3.91,4.95,5.57,6.09]){
  for(let j=0;j<35;j++){
   const [x,z]=pos(a+(rand()-.5)*.28,rand()*1.21-.34)
   if(clear(x,z))continue
   const h=.45+rand()*.86
   if(j%4===0){
    const H=h+.26
    stems.push([x,H*.5-.05,z,.011,H,.011,0,0,0,0x717335])
    heads.push([x,H-.086,z,.029,.152,.029,0,0,0,0x6a3e21])
   }
   for(let k=0;k<8;k++){
    const b=rand()*tau,u=Math.cos(b),v=Math.sin(b),reach=.16+.43*rand(),H=h*(.56+.44*rand())
    const c=tint([0x8c993e,0x596832,0x6c8036,0xb2a454][k%4])
    for(let i=0;i<=4;i++){
     const t=i*.25,w=.025*(1-t*t),d=reach*t*t
     for(const s of [-1,1]){
      blades.push(x+u*d+v*s*w,H*t-.078-.4*d*t,z+v*d-u*s*w)
      rgb.push(...c.clone().multiplyScalar(.29+t*.94).toArray())
     }
     const l=blades.length/3-1
     if(i)tri.push(l-3,l-2,l,l-3,l,l-1)
    }
   }
  }
 }
 // Низкая трава заходит на песок отдельными куртинами.
 for(let j=0;j<135;j++){
  const center=rand()*tau
  for(let k=0;k<15;k++){
   const a=center+(rand()-.5)*.094
   const [x,z]=pos(a,inlet(a)+width(a)*(.72+rand()*.5)+rand()*.21)
   if(clear(x,z))continue
   const h=.075+.18*rand()
   for(let i=0;i<6;i++){
    const t=rand()*tau,u=Math.cos(t),v=Math.sin(t),w=.009+.009*rand(),l=blades.length/3
    const c=tint([0x94a452,0x77873b,0xb0a95b,0x597332][i%4])
    blades.push(x-v*w,-.059,z+u*w,x+v*w,-.059,z-u*w,x+h*u*.57,h*(.49+rand()*.55),z+h*v*.57)
    tri.push(l,l+1,l+2)
    rgb.push(...c.clone().multiplyScalar(.2).toArray(),...c.clone().multiplyScalar(.2).toArray(),...c.toArray())
   }
  }
 }
 surface(blades,tri,rgb)
 const mat=new T.MeshLambertMaterial()
 batch(new T.CylinderGeometry(.66,1,1,5),mat,stems)
 batch(new T.SphereGeometry(1,8,7),mat,heads)
 // Листья с выемкой и два венчика лепестков над водой.
 const pads=[],indices=[],shades=[]
 function petal(x,y,z,a,r,w,h,color){
  const base=pads.length/3
  for(let i=0;i<=4;i++){
   const t=i/4,u=t*r,v=Math.sin(Math.PI*t)*w
   for(const side of [-1,1]){
    pads.push(x+Math.cos(a)*u-side*v*Math.sin(a),y+h*t*t,z+Math.sin(a)*u+side*v*Math.cos(a))
    shades.push(...tint(color).multiplyScalar(.62+.65*t).toArray())
   }
   const b=base+i*2
   if(i)indices.push(b-2,b-1,b,b-1,b+1,b)
  }
 }
 for(const [a0,n] of [[2.54,28],[5.51,21]]){
  const used=[]
  for(let j=0;j<180&&used.length<n;j++){
   const a=a0+(rand()-.5)*.32,[x,z]=pos(a,-1.34+(rand()-.5)*1.56)
   const r=.093+rand()*.125
   if(used.some(([X,Z,R])=>Math.hypot(x-X,z-Z)<R+r))continue
   used.push([x,z,r])
   const start=rand()*tau,base=pads.length/3,c=tint([0x577e39,0x457441,0x819643,0x4e7948][j%4])
   pads.push(x,-.012,z);shades.push(...c.clone().multiplyScalar(.51).toArray())
   for(let i=0;i<=20;i++){
    const b=start+i*(tau-.32)/20
    pads.push(x+r*Math.cos(b),-.005+.005*Math.sin(4*b),z+r*.88*Math.sin(b))
    shades.push(...c.clone().multiplyScalar(.86+rand()*.32).toArray())
    if(i)indices.push(base,base+i+1,base+i)
   }
   if(used.length%7===1){
    for(let k=0;k<9;k++)petal(x,.008,z,k*tau/9,.124,.034,.055,0xffdfeb)
    for(let k=0;k<7;k++)petal(x,.011,z,k*tau/7+.34,.082,.029,.09,0xfffaf0)
    for(let k=0;k<7;k++)petal(x,.015,z,k*tau/7,.038,.018,.081,0xffc13c)
   }
  }
 }
 surface(pads,indices,shades)
 return shape
}

// Настил и скамьи на двух пирсах. Общая текстура, у каждой доски свой участок.
function pondTimber(){
 let seed=346
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const canvas=document.createElement('canvas')
 canvas.width=2048;canvas.height=512
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#d4d4d4';ctx.fillRect(0,0,2048,512)
 // Мягкие изгибы волокон вокруг сучков.
 const knots=Array.from({length:16},()=>[60+random()*1928,18+random()*476,6+random()*15])
 for(let i=0;i<3400;i++){
  const y=random()*522-5,x0=random()*2310-310,len=60+random()*640
  ctx.beginPath()
  const phase=random()*6.28
  for(let x=x0;x<x0+len;x+=5){
   let v=y+2*Math.sin(x*.013+y*.14)+1.1*Math.sin(x*.033+phase)+random()*.5
   for(const [X,Y,r] of knots){
    if(Math.abs(X-x)>r*4||Math.abs(Y-y)>r*1.4)continue
    const d=(y-Y)/r
    v+=Math.sign(d)*r*.48*Math.exp(-d*d*3-((x-X)/r)**2*.42)
   }
   ctx.lineTo(x,v)
  }
  ctx.strokeStyle=random()<.56?'rgba(49,37,27,.18)':'rgba(255,253,240,.32)'
  ctx.lineWidth=.35+random()**3*2.4;ctx.stroke()
 }
 for(const [x,y,r] of knots){
  for(let i=4;i>0;i--){
   ctx.beginPath();ctx.ellipse(x,y,r*i*.21,r*i*.08,0,0,Math.PI*2)
   ctx.fillStyle='rgba(75,54,39,.2)';ctx.fill()
  }
 }
 const image=ctx.getImageData(0,0,2048,512)
 for(let i=0;i<image.data.length;i+=4){
  const noise=29*(random()+random()-1)
  for(let j=0;j<3;j++)image.data[i+j]+=noise
 }
 ctx.putImageData(image,0,0)
 const map=new T.CanvasTexture(canvas)
 map.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy())
 const p=[],uv=[],colors=[],indices=[]
 const box=new T.BoxGeometry(1,1,1,3,3,3),v=box.attributes.position,n=box.attributes.normal
 function add(c,x,y,z,w,h,d){
  const base=p.length/3,b=w>3?.004:.006
  const tint=new T.Color(c).convertSRGBToLinear().multiplyScalar(.88+.24*random())
  const u=random()*(1-w/8),row=.12+random()*.76,flip=random()<.5?-1:1
  const coord=(a,size)=>Math.sign(a)*(size*.5-(Math.abs(a)<.4?b*2:0))
  for(let i=0;i<v.count;i++){
   const X=coord(v.getX(i),w),Y=coord(v.getY(i),h),Z=coord(v.getZ(i),d)
   const edges=[v.getX(i),v.getY(i),v.getZ(i)].filter(a=>Math.abs(a)>.4).length
   const inset=edges===3?b*.48:edges===2?b*.29:0
   p.push(x+X-Math.sign(X)*inset,y+Y-Math.sign(Y)*inset,z+Z-Math.sign(Z)*inset)
   uv.push(u+(w/2+flip*(n.getX(i)?Z:X))/8,row+(n.getY(i)?Z:Y)/2)
   colors.push(...tint.toArray())
  }
  for(const i of box.index.array)indices.push(base+i)
 }
 function finish(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  g.setIndex(indices);g.computeVertexNormals()
  const mesh=new T.Mesh(g,new T.MeshStandardMaterial({map,vertexColors:true,roughness:.84,bumpMap:map,bumpScale:.0013}))
  mesh.name='Pond timber';mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
  box.dispose()
 }
 return {add,finish}
}
