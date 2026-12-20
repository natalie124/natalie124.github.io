const entryMapleX=3.45
// Участки неподвижны. Для каждого корпуса нужен свой диапазон отрисовки,
// но буферы вершин и индексов остаются общими.
function prepareMapleDetail(){
 const groups=[]
 scene.updateMatrixWorld(true)
 scene.traverse(mesh=>{
  const source=mesh.geometry,mainCount=source?.userData.mainCount
  if(!mainCount)return
  if(!mesh.isInstancedMesh){
   const geo=new T.BufferGeometry().setIndex(source.index)
   for(const [name,attr] of Object.entries(source.attributes))geo.setAttribute(name,attr)
   geo.computeBoundingSphere()
   mesh.geometry=geo
  }
  const geo=mesh.geometry
  const bounds=geo.boundingSphere.clone().applyMatrix4(mesh.matrixWorld)
  groups.push({geo,bounds,mainCount,far:false})
 })
 return ()=>{
  // Оцениваем толщину побегов в экранных пикселях у ближнего края группы.
  const distance=.045*ren.domElement.height*.5*cam.projectionMatrix.elements[5]
  for(const group of groups){
   const {geo,bounds,mainCount,far}=group
   const next=bounds.distanceToPoint(cam.position)>distance*(far ? .9 : 1.1)
   if(next===far)continue
   group.far=next
   geo.setDrawRange(0,next?mainCount:Infinity)
  }
 }
}

// Клёны на газоне. Размеры в метрах, Y вверх.
function plantMaples(){
 const V=T.Vector3, up=new V(0,1,0)
 let seed=25431
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 let twig={p:[],c:[],i:[]}, leaves={p:[],c:[],i:[],uv:[]}
 const direction=(a,y)=>new V(Math.cos(a),y,Math.sin(a)).normalize()
 // Небольшая веточка с резными листьями для прозрачных участков кроны.
 function spray(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')
  const shape=new Path2D('M0 0 L-15 4 -13 -2 -24 -9 -20 -10 -24 -18 -14 -16 -14 -21 -8 -15 -10 -30 -5 -27 0 -39 5 -27 10 -30 8 -15 14 -21 14 -16 24 -18 20 -10 24 -9 13 -2 15 4 Z')
  function line(x,y,X,Y,w){
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.lineWidth=w;ctx.stroke()
  }
  ctx.strokeStyle='#766038'
  for(let j=-2;j<=2;j++){
   const X=128+j*43,Y=53+j*j*18
   line(128,252,X,Y,2)
   for(let i=0;i<9;i++){
    const t=.22+i*.095,x=128+(X-128)*t,y=252+(Y-252)*t
    const a=j*.34+(i===8?0:(i%2?1:-1)*(.6+rnd()*.76))
    const bx=x+Math.sin(a)*16,by=y-Math.cos(a)*16
    line(x,y,bx,by,1.5)
    ctx.save();ctx.translate(bx,by);ctx.rotate(a)
    const size=.65+rnd()*.62;ctx.scale(size,size)
    const c=Math.floor(155+rnd()*100)
    ctx.fillStyle='rgb('+c+','+c+','+c+')';ctx.fill(shape)
    ctx.strokeStyle='#ffffff54';line(0,0,0,-31,1.4)
    ctx.restore()
   }
  }
  return new T.CanvasTexture(canvas)
 }
 const map=spray()
 const tips=[]
 function branch(a,b,r,s,indices=twig.i){
  const d=b.clone().sub(a).normalize()
  const u=d.clone().cross(new V(1,0,.37)).normalize(),v=d.clone().cross(u)
  const n=r>.07?9:5,base=twig.p.length/3
  for(let j=0;j<n;j++){
   const t=j*2*Math.PI/n,w=u.clone().multiplyScalar(Math.cos(t)).addScaledVector(v,Math.sin(t))
   twig.p.push(...a.clone().addScaledVector(w,r).toArray(),...b.clone().addScaledVector(w,s).toArray())
   const light=.65+.6*rnd()
   for(let k=0;k<2;k++)twig.c.push(.153*light,.096*light,.06*light)
   const x=base+j*2,y=base+(j+1)%n*2
   indices.push(x,y,x+1,y,y+1,x+1)
  }
 }
 function tuft(p,scale,shade){
  for(let k=0;k<5;k++){
   const a=rnd()*6.283,d=direction(a,rnd()*2.4-.95)
   const u=d.clone().cross(direction(a+1.57,rnd()*3-1.5)).normalize()
   const w=scale*(.72+rnd()*.57)
   const origin=p.clone().addScaledVector(d,-w*.12)
   const base=leaves.p.length/3
   const c=new T.Color().setHSL(.217+rnd()*.058,.48+rnd()*.28,.12+rnd()*.14).multiplyScalar(shade)
   for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
    const pt=origin.clone().addScaledVector(d,w*y).addScaledVector(u,(x-.5)*w)
    leaves.p.push(...pt.toArray());leaves.uv.push(x,y)
    leaves.c.push(...c.clone().multiplyScalar(.54+y*.63).toArray())
   }
   leaves.i.push(base,base+1,base+2,base,base+2,base+3)
  }
 }
 function maple(x,z,height){
  const scale=height/8,rotation=rnd()*6.283
  let start=new V(x,-.08,z)
  const tint=.77+rnd()*.41, spread=.83+rnd()*.38
  for(let i=0;i<11;i++){
   const end=start.clone().addScaledVector(direction(rotation+i*1.6,5+rnd()*6),scale*(i===0?2.28:.48))
   branch(start,end,scale*(i===0?.225:.146-i*.012),scale*(.134-i*.012))
   start=end
   for(let k=0;k<2;k++){
    const a=rotation+i*2.4+k*3.03+rnd()*.34
    const len=spread*scale*(2.2+rnd()*.86)*(1-.055*i)
    const elbow=start.clone().addScaledVector(direction(a,.75+rnd()*.6),len*.51)
    branch(start,elbow,len*.031,len*.019)
    for(let j=-1;j<=1;j++){
     const angle=a+j*.86
     const fork=elbow.clone().addScaledVector(direction(angle,rnd()*.98+.06),len*.54)
     branch(elbow,fork,len*.016,.017*scale)
     for(let t=-1;t<=1;t++){
      const tip=fork.clone().addScaledVector(direction(angle+t*1.3,rnd()*2-.22),scale*(.42+rnd()*.51))
      branch(fork,tip,.017*scale,.003*scale,tips)
      tuft(tip,scale*.83,tint*(.58+i*.052))
     }
    }
   }
  }
 }
 ;[[-31.25,10.6,8.6],[-30,-1,6.2],[-24.8,-13.55,9.1],[-13,-14,7.8],[3,-14,6.5],[21,-14,8.5],[29.8,-8,7.3],[31.25,8.25,8.4],[entryMapleX,12.53,5.6]].forEach(args=>maple(...args))
 // Тонкие веточки в конце буфера можно пропускать целиком.
 const mapleWood=twig,mapleLeaves=leaves
 mapleWood.mainCount=twig.i.length
 mapleWood.i=twig.i.concat(tips)
 twig={p:[],c:[],i:[],uv:[],seams:[]};leaves={p:[],c:[],i:[],uv:[]}
 // Две ивы наклонены к воде. Ветви расходятся веером и свисают с дуг.
 const bulbs=[]
 // Короткие побеги поднимаются над основной ветвью и загибаются на концах.
 function crown(origin,b,phase){
  for(let j=0;j<5;j++){
   const a=b+j*2.4+phase,reach=.54+.26*Math.cos(a*3),rise=.52+.21*Math.sin(phase+j)
   const color=tintLeaf([0x7c9d48,0x668e42,0x84a550,0x547938,0x93ae54][j])
   for(let i=0;i<=7;i++){
    const t=i/7
    const p=origin.clone().addScaledVector(direction(a,0),reach*Math.sin(1.78*t))
     .addScaledVector(up,rise*Math.sin(t*3.54)-.39*t*t)
    for(const side of [-1,1]){
     const across=direction(a+1.57+.31*t,.24*Math.cos(a+t))
     curtains.p.push(...p.clone().addScaledVector(across,side*(.065+.27*Math.sin(t*3))).toArray())
     curtains.c.push(...color.clone().multiplyScalar(.54+.49*Math.sin(t*2.55)).toArray())
     curtains.uv.push((side+1)/2,1-t)
    }
    const l=curtains.p.length/3-1
    if(i)curtains.i.push(l-3,l-2,l,l-3,l,l-1)
   }
  }
 }
 const curtains={p:[],c:[],i:[],uv:[]}
 function willow(x,z,scale,lean,forked=false){
  // Непрерывные кольца вдоль изгиба, с продольными бороздками коры.
  function limb(curve,radius,steps,sides){
   const {normals,binormals}=curve.computeFrenetFrames(steps,false)
   const base=twig.p.length/3,length=curve.getLength()
   const repeats=sides===47?2:1
   for(let i=0;i<=steps;i++){
    const t=i/steps,p=curve.getPointAt(t)
    for(let j=0;j<=sides;j++){
     const a=2*Math.PI*j/sides+.15*t,groove=Math.sin((j%sides)*31.7+t*4)
     const r=radius(t)*(1+.054*groove+.04*Math.sin(3*a))
     const v=p.clone().addScaledVector(normals[i],r*Math.cos(a)).addScaledVector(binormals[i],r*Math.sin(a))
     twig.p.push(v.x,v.y,v.z)
     twig.uv.push(repeats*j/sides,t*length/1.26+base*.00017)
     const light=(.85+.13*groove+.09*Math.sin((j%sides)*19))*(.63+.37*Math.min(1,p.y))
     twig.c.push(.184*light,.138*light,.097*light)
     const stride=sides+1,u=base+i*stride+j
     if(!j)twig.seams.push([u,u+sides])
     if(i&&j)twig.i.push(u-stride-1,u-stride,u-1,u-stride,u,u-1)
    }
   }
  }
  // На дальнем берегу ствол низко раздваивается вдоль берега.
  const profile=forked
   ? [[0,-.16,0],[.09,.59,.03],[.27,1.24,.09],[.84,1.94,.02],[1.41,2.6,-.24],[1.69,3.33,-.35],[1.98,4.06,-.19],[2.13,4.8,.02]]
   : [[0,-.16,0],[.16,.59,.03],[.26,1.32,.14],[.55,2.05,.18],[.56,2.94,.03],[.92,3.82,-.12],[.87,4.71,.08],[1.13,5.46,.22]]
  const trunk=new T.CatmullRomCurve3(profile.map(([u,h,v])=>new V(x+lean*u*1.33,h*scale,z+v-lean*u*.37)))
  limb(trunk,t=>scale*(.282*(1-t)**.82+.16*Math.exp(-24*t)+.007),42,47)
  for(let j=0;j<7;j++){
   const a=lean+j*2.4,reach=.72+.25*Math.sin(3*a)
   const foot=new V(x+.04*lean,0,z)
   const root=new T.CatmullRomCurve3([trunk.getPointAt(.11+.035*Math.sin(a)),
    foot.clone().addScaledVector(direction(a,.4),.33),
    foot.clone().addScaledVector(direction(a+.15,0),reach*.82),
    foot.clone().addScaledVector(direction(a,-.15),reach)])
   limb(root,t=>.15*(1-t)+.013,10,9)
  }
  let second
  if(forked){
   second=new T.CatmullRomCurve3([trunk.getPointAt(.20),new V(x-.14,1.62,z+.54),
    new V(x+.42,2.18,z+.88),new V(x+.64,3.06,z+1.16),new V(x+1.08,3.91,z+1.24)])
   limb(second,t=>.18*(1-t)**.86+.012,24,17)
  }
  for(let j=0;j<13;j++){
   const a=j*2.4+(forked ? .84 : 0),r=(1-j/16)*2.3,h=3.45+j*.16+rnd()*.53
   const right=forked&&Math.cos(a)>0
   const origin=right?second.getPointAt(.14+j*.06):trunk.getPointAt(.25+j*.046+.025*Math.sin(j*7))
   const end=forked
    ? new V(x-1.24+r*(right ? 1.15 : 1.49)*Math.cos(a)+(right ? .56 : -.36),scale*(h*.89+.31-.28*Math.cos(a)+(j===0 ? .44 : 0)),z+1.04+r*1.12*Math.sin(a))
    : new V(x+1.42*lean+r*1.21*Math.cos(a),scale*h,z-.48*lean+r*1.21*Math.sin(a))
   const bend=origin.clone().lerp(end,.51).addScaledVector(direction(a+1.57,0),.23*Math.sin(j*4)).addScaledVector(up,.22)
   const arm=new T.CatmullRomCurve3([origin,bend,end])
   limb(arm,t=>(.112-.005*j)*(1-.83*t),9,8)
   for(let k=0;k<6;k++){
    const b=a+(rnd()-.5)*2.8
    const tip=end.clone().addScaledVector(direction(b,.35-rnd()*.74),.55+rnd()*.74)
    const start=arm.getPointAt(.6+.078*k)
    const arch=start.clone().lerp(tip,.57).addScaledVector(up,.38)
    limb(new T.QuadraticBezierCurve3(start,arch,tip),t=>.025-.023*t,6,5)
    crown(tip,b,j+k*.73)
    if(k%2===0)crown(start.clone().lerp(tip,.56).addScaledVector(up,.18),b,k+j)
    // Нити закреплены на боковых ветках, проход со стороны газона свободен.
    if(j<10 && (k===1||k===4)){
     const length=Math.min(1.94+.68*Math.sin(j*4+k),tip.y-(lean*(tip.x-x)>1.5?.88:2.22))
     for(let h=.09;h<length;h+=.145){
      const spread=(k===1?.73:.22)*(1-Math.exp(-h*4))
      bulbs.push(tip.x+spread*Math.cos(b),tip.y-h,tip.z+spread*Math.sin(b))
     }
    }
    for(let m=0;m<4;m++){
     const angle=b+rnd()*3,w=.43+rnd()*.45,len=scale*(1.32+rnd()*1.85)
     const toward=lean*(tip.x-x-.6*(tip.z-z))
     const drop=Math.min(len+.21*toward,tip.y-T.MathUtils.lerp(2.16,.32,T.MathUtils.smoothstep(toward,.3,2.8)))
     const color=tintLeaf([0x86a654,0x648d45,0x8fae59,0x567947][k%4])
     if(forked)color.offsetHSL(.018,-.055,.012)
     for(let i=0;i<=5;i++){
      const t=i/5,d=.56*Math.sin(t*1.78)+.14*Math.sin(t*4)
      const p=m===3
       ? start.clone().lerp(tip,t).addScaledVector(up,.34*Math.sin(Math.PI*t))
       : tip.clone().addScaledVector(direction(b+.65*(m-1),0),d).addScaledVector(up,.24*Math.sin(t*3)-drop*t)
      for(const side of [-1,1]){
       curtains.p.push(...p.clone().addScaledVector(direction(m===3?b+1.57:angle,0),side*w*(.5-.19*t*t)).toArray())
       curtains.c.push(...color.clone().multiplyScalar(.69+.47*t).toArray())
       curtains.uv.push((side+1)/2,1-t)
      }
      const l=curtains.p.length/3-1
      if(i)curtains.i.push(l-3,l-2,l,l-3,l,l-1)
     }
    }
   }
  }
 }
 const tintLeaf=c=>new T.Color(c).convertSRGBToLinear()
 willow(-27,-103.8,1.08,1)
 willow(-6,-119,.96,-1,true)
 for(const [x,z] of [[-29.8,-107],[-22,-101.3],[-9,-101.9],[-2,-115],[-11,-120.6],[-27,-117.5]]){
  for(let i=0;i<39;i++){
   const a=i*2.4,r=Math.sqrt(rnd())
   tuft(new V(x+1.16*r*Math.cos(a),.12+.39*(1-r),z+.66*r*Math.sin(a)),.39+rnd()*.29,.62)
  }
 }
 function willowSpray(){
  const canvas=document.createElement('canvas')
  canvas.width=256;canvas.height=512
  const ctx=canvas.getContext('2d')
  for(let j=0;j<7;j++){
   const h=320+rnd()*184,x=32+j*32
   ctx.beginPath();ctx.moveTo(128,0)
   for(let y=0;y<h;y+=8){
    const u=128+(x-128)*Math.min(1,y/90)+Math.sin(y*.024+j)*8
    ctx.lineTo(u,y)
    const gray=150+Math.floor(rnd()*105)
    ctx.fillStyle='rgb('+gray+','+gray+','+gray+')'
    ctx.save();ctx.translate(u,y);ctx.rotate((y%16?1:-1)*(.23+.49*rnd()))
    ctx.scale(.75+rnd()*.53,1)
    ctx.fill(new Path2D('M0 0 Q-7 12 0 34 Q6 10 0 0'));ctx.restore()
   }
   ctx.strokeStyle='#b8b890';ctx.lineWidth=1.7;ctx.stroke()
  }
  return new T.CanvasTexture(canvas)
 }
 // Бесшовная кора ив. Длинные трещины прерываются и раздваиваются вдоль волокон.
 function willowBark(){
  const size=512,pixels=new Uint8Array(size*size*4)
  let state=9823
  const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  function noise(w,h){
   const grid=Float32Array.from({length:w*h},()=>random()-.5)
   const smooth=x=>x*x*(3-2*x)
   return (x,y)=>{
    const u=(x+2)*w,v=y*h,i=Math.floor(u),j=Math.floor(v)
    const a=smooth(u-i),b=smooth(v-j),l=i%w,r=(i+1)%w,m=j%h*w,n=(j+1)%h*w
    return (grid[m+l]*(1-a)+grid[m+r]*a)*(1-b)+(grid[n+l]*(1-a)+grid[n+r]*a)*b
   }
  }
  const bend=noise(7,5),warp=noise(19,17),grain=noise(96,23),crack=noise(24,6),chip=noise(53,11),tone=noise(10,9),wear=noise(38,34)
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const u=x/size,v=y/size,i=(y*size+x)*4
   const q=u+.038*bend(u,v)+.013*warp(u,v)+.004*grain(u,v)
   const f=grain(q,v),c=Math.abs(crack(q,v)+.14*chip(q,v)+.055*f)
   const depth=Math.max(0,1-10*c)**2*Math.min(1,.68+1.34*wear(q,v)),split=Math.max(0,1-14*Math.abs(chip(q,v)+.08*f))
   const shade=185+68*tone(u,v)+78*f+65*(random()-.5)+31*wear(q,v)-122*depth-67*split
   pixels[i]=pixels[i+1]=pixels[i+2]=Math.max(15,Math.min(255,shade));pixels[i+3]=255
  }
  const map=new T.DataTexture(pixels,size,size,T.RGBAFormat)
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter
  map.generateMipmaps=true;map.anisotropy=Math.min(4,ren.capabilities.getMaxAnisotropy());map.needsUpdate=true
  return new T.MeshStandardMaterial({vertexColors:true,map,bumpMap:map,bumpScale:.004,roughness:1})
 }
 function add(data,material,name){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(data.p,3))
  g.setAttribute('color',new T.Float32BufferAttribute(data.c,3))
  if(data.uv)g.setAttribute('uv',new T.Float32BufferAttribute(data.uv,2))
  g.setIndex(data.i);g.computeVertexNormals()
  if(data.mainCount)g.userData.mainCount=data.mainCount
  // Соединяем нормали на шве цилиндрической развёртки.
  if(data.seams){
   const n=g.attributes.normal,v=new V(),other=new V()
   for(const [a,b] of data.seams){
    v.fromBufferAttribute(n,a).add(other.fromBufferAttribute(n,b)).normalize()
    n.setXYZ(a,v.x,v.y,v.z);n.setXYZ(b,v.x,v.y,v.z)
   }
  }
  if(name==="Willow foliage")lightLeaves(g)
  const mesh=new T.Mesh(g,material)
  mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
 }
 add(mapleWood,new T.MeshLambertMaterial({vertexColors:true}),'Maple branches')
 const foliage=new T.MeshLambertMaterial({vertexColors:true,map,alphaTest:.4,side:T.DoubleSide})
 const wind={value:0}
 foliage.onBeforeCompile=shader=>{
  shader.uniforms.wind=wind
  shader.fragmentShader=shader.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\ndiffuseColor.a=1.;')
  shader.vertexShader='uniform float wind;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float phase=position.x*.72+position.z*.51;
   float gust=sin(wind*1.45+phase)+.48*sin(wind*2.4+position.y);
   transformed.x+=gust*position.y*.007+uv.y*.045*sin(wind*3.7+phase*3.);
   transformed.z+=uv.y*.04*cos(wind*3.+phase);
   transformed.y+=uv.y*.035*sin(wind*4.4+phase*5.);
  `)
 }
 add(mapleLeaves,foliage,'Maple foliage')
 const willowMat=foliage.clone()
 willowMat.map=willowSpray();willowMat.onBeforeCompile=shader=>{
  foliage.onBeforeCompile(shader)
  shader.uniforms.lamps=lamps
  shader.vertexShader='attribute float glow; varying float spill;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nspill=glow;')
  shader.fragmentShader='uniform float lamps; varying float spill;\n'+shader.fragmentShader.replace('#include <envmap_fragment>','outgoingLight+=vec3(.19,.087,.009)*spill*lamps;\n#include <envmap_fragment>')
 }
 // Запекаем отсвет на листьях один раз при создании геометрии.
 function lightLeaves(g){
  const p=g.attributes.position,glow=new Float32Array(p.count)
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   for(let j=0;j<bulbs.length;j+=9){
    const dx=x-bulbs[j],dy=y-bulbs[j+1],dz=z-bulbs[j+2]
    const d=dx*dx+dy*dy+dz*dz
    if(d<1)glow[i]+=.052*(1-d)**2/(.08+d)
   }
   glow[i]=1-Math.exp(-glow[i])
  }
  g.setAttribute('glow',new T.BufferAttribute(glow,1))
 }

 // Один набор точек для обеих ив, яркость синхронизирована с фонарями.
 function willowLights(){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(bulbs,3))
  const mat=new T.ShaderMaterial({
   uniforms:{lamps},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
   vertexShader:`
    uniform float lamps;
    varying float power;
    void main(){
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
     float size=154.*projectionMatrix[1][1]/max(gl_Position.w,.1);
     power=lamps*smoothstep(1.,5.,size);
     gl_PointSize=clamp(size,4.,74.);
    }`,
   fragmentShader:`
    varying float power;
    void main(){
     float r=length(gl_PointCoord-.5)*2.;
     float glow=.39*exp(-5.*r)+1.-smoothstep(.05,.15,r);
     gl_FragColor=vec4(1.,.72,.31,glow*power);
    }`
  })
  const lights=new T.Points(g,mat)
  lights.name='Willow lights';scene.add(lights)
 }
 const button=$('.js-wind')
 let last=0,lastDraw=0,id=0
 function breeze(now){
  id=requestAnimationFrame(breeze)
  if(now-last<60)return
  wind.value+=Math.min(120,now-last)/1000;last=now
  // При смене суток сцену уже рисует таймер освещения.
  if(frame)return
  // С высоты движение листьев почти незаметно. Фаза ветра идёт как обычно.
  if(cam.position.y>65 && now-lastDraw<120)return
  lastDraw=now
  draw({windTime:now})
 }
 function enable(on){
  button.setAttribute('aria-pressed',on)
  cancelAnimationFrame(id)
  if(on)id=requestAnimationFrame(breeze)
  else if(id){id=0;draw()}
 }
 button.onclick=()=>enable(button.getAttribute('aria-pressed')!=='true')
 enable(!matchMedia('(prefers-reduced-motion: reduce)').matches)
 // Парк остаётся в мировых координатах при развороте Ясеня.
 return ()=>{
  add(twig,willowBark(),'Willow branches')
  add(leaves,foliage,'Shore shrubs')
  add(curtains,willowMat,'Willow foliage')
  willowLights()
 }
}
