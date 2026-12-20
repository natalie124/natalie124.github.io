// Двор. Исходная геометрия в GLB остаётся без изменений.
function furnishCourt(){
 let seed=703
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 house.traverse(o=>{
  if(!o.isMesh||!o.name.startsWith('Court_'))return
  // Вырезаем среднюю секцию переднего цветника из исходной модели.
  if(o.name==='Court_Stone'||o.name==='Court_Grass'){
   const g=o.geometry,p=g.attributes.position,indices=g.index.array,keep=[]
   for(let i=0;i<indices.length;i+=3){
    const a=indices[i]
    if(p.getZ(a)<0||Math.abs(p.getX(a))>13)keep.push(a,indices[i+1],indices[i+2])
   }
   g.setIndex(keep)
  }
  const m=o.material.name
  if(['Leaf','Leaves','Wood'].includes(m))o.visible=false
  if(m==='Grass')o.material.color.setHex(0x51432e).convertSRGBToLinear()
  if(m==='Metal'||m==='Light')o.visible=false
 })
 const V=T.Vector3
 function batch(name,geo,mat,items,castShadow=true){
  const mesh=new T.InstancedMesh(geo,mat,items.length)
  items.forEach(([position,q,size,color],i)=>{
   mesh.setMatrixAt(i,new T.Matrix4().compose(position,q,size))
   if(color)mesh.setColorAt(i,color)
  })
  mesh.name=name;mesh.castShadow=castShadow;mesh.receiveShadow=true;scene.add(mesh)
 }
 const boards=[],steel=[],fixings=[],paving=[]
 const turn=a=>new T.Quaternion().setFromAxisAngle(new V(1,0,0),a)
 const tone=hex=>new T.Color(hex).convertSRGBToLinear()
 for(const x of [-22,-7,7,22]){
  // Площадка примыкает к дорожке, спинка наклонена к посадкам.
  for(let i=0;i<6;i++)paving.push([new V(x+(i-2.5)*.45,-.022,12.59),turn(0),new V(.445,.065,1.21),tone(0xbab3a4).multiplyScalar(.87+.12*random())])
  for(let i=0;i<10;i++){
   const back=i>=6
   const y=back?.565+(i-6)*.105:.445
   const z=back?12.585-(i-6)*.023:12.62+i*.094
   const q=turn(back?Math.PI/2-.215:-.035)
   boards.push([new V(x,y,z),q,new V(2.16,.047,back?.089:.078),tone(0x94562e).multiplyScalar(.83+random()*.32)])
   for(const sign of [-1,1]){
    const bolt=new V(0,.024,0).applyQuaternion(q).add(new V(x+sign*.86,y,z))
    fixings.push([bolt,q,new V(.011,.004,.011)])
   }
  }
  for(const sign of [-1,1]){
   const X=x+sign*.86
   function bar(y,z,Y,Z,width=.056,depth=.055){
    steel.push([new V(X,(y+Y)/2,(z+Z)/2),turn(Math.atan2(Z-z,Y-y)),new V(width,Math.hypot(Y-y,Z-z),depth)])
   }
   bar(.027,12.5,.027,13.14,.095,.034)
   bar(.032,12.54,.403,12.72)
   bar(.032,13.09,.403,12.94)
   bar(.395,12.51,.395,13.14)
   bar(.38,12.578,.925,12.458)
   bar(.4,13.03,.654,12.975,.04,.04)
   bar(.65,12.52,.65,13,.05,.038)
   boards.push([new V(X,.681,12.76),turn(0),new V(.069,.029,.51),tone(0x834825)])
  }
 }
 // Скругление граней реек и продольные волокна.
 const plank=new T.BoxGeometry(1,1,1,5,5,5)
 const pos=plank.attributes.position
 for(let i=0;i<pos.count;i++){
  const v=new V().fromBufferAttribute(pos,i)
  for(const axis of ['x','y','z']){
   const a=v[axis]
   v[axis]=Math.sign(a)*(Math.abs(a)>.49?.5:Math.abs(a)>.2?.45:.39)
  }
  v.x=Math.sign(v.x)*(.5-(.5-Math.abs(v.x))/24)*24
  const inner=v.clone().clamp(new V(-11.89,-.39,-.39),new V(11.89,.39,.39))
  v.sub(inner).setLength(.11).add(inner)
  v.x/=24
  pos.setXYZ(i,v.x,v.y,v.z)
 }
 plank.computeVertexNormals()
 const wood=new T.MeshStandardMaterial({roughness:.66})
 wood.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 board;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nboard=position; board.x+=instanceMatrix[3].y*3.+instanceMatrix[3].z;')
  s.fragmentShader='varying vec3 board;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float grain=(board.z+board.y)*77.+2.*sin(board.x*16.)+sin(board.x*29.+board.z*4.);
   diffuseColor.rgb*=1.+(.09*sin(grain)+.065*sin(grain*2.4))*(1.-smoothstep(1.,4.,fwidth(grain)));
  `)
 }
 batch('Oak',plank,wood,boards)
 batch('Supports',new T.BoxGeometry(),new T.MeshStandardMaterial({color:0x17191b,metalness:.48,roughness:.49}),steel)
 batch('Fasteners',new T.SphereGeometry(1,8,5),new T.MeshStandardMaterial({color:0x363639,metalness:.61}),fixings,false)
 // Пять полос мощения между общей аллеей и развилкой пандусов.
 for(let j=-2;j<=2;j++)paving.push([new V(j*.45,-.022,11.84),turn(0),new V(.45,.065,2.68),tone(0xbab3a4)])
 batch('Apron',new T.BoxGeometry(),new T.MeshLambertMaterial(),paving)

 // Два вида посадок: лиственные кусты и низкие цветущие многолетники.
 function foliage(flowers){
  const c=document.createElement('canvas');c.width=c.height=256
  const ctx=c.getContext('2d')
  function ellipse(x,y,w,h,a,gray){
   ctx.fillStyle='rgb('+gray+','+gray+','+gray+')'
   ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,Math.PI*2);ctx.fill()
  }
  for(let j=0;j<(flowers?18:12);j++){
   const x=22+random()*212,y=22+random()*85,b=98+random()*60
   ctx.strokeStyle=flowers?'#6e904f':'#a6a077';ctx.lineWidth=flowers?1.6:2.8
   ctx.beginPath();ctx.moveTo(b,256);ctx.lineTo(x,y);ctx.stroke()
   for(let i=0;i<14;i++){
    const t=i/14,sign=i%2?1:-1
    const X=b+(x-b)*t,Y=256+(y-256)*t
    if(flowers && t>.63){
     ellipse(X,Y,3+random()*2,7,sign*.26,205+random()*50)
    }else{
     const a=sign*(.37+random()*.85)
     ellipse(X+Math.sin(a)*12,Y-Math.cos(a)*12,flowers?2:6+random()*5,12+random()*10,a,100+60*t+95*random())
    }
   }
  }
  const tex=new T.CanvasTexture(c)
  const material=new T.MeshLambertMaterial({map:tex,alphaTest:.37,side:T.DoubleSide})
  material.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\ndiffuseColor.a=1.;')
   if(flowers)s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    diffuseColor.rgb*=mix(vec3(.27,.52,.17),vec3(.68,.41,.94),smoothstep(.51,.71,vUv.y));
   `)
  }
  material.customProgramCacheKey=()=>flowers?'violet':'green'
  return material
 }
 const green=[],violet=[]
 for(const z of [11.32,-11.42]){
  for(const [a,b] of [[-25,-17.6],[-12.4,12.4],[17.6,25]]){
   for(let x=a+.42;x<b-.24;x+=.53+random()*.32){
    const h=.51+random()*.39+.15*Math.sin(x*1.23)
    const color=tone(random()<.48?0x68883a:0x496939)
    for(let k=0;k<17;k++){
     const angle=random()*6.283,r=random()*.38
     const v=new V(x+Math.sin(angle)*r,.195,z+Math.cos(angle)*r-Math.sign(z)*.12)
     const q=new T.Quaternion().setFromEuler(new T.Euler(.14+r*1.9,angle,random()*.45-.225,'YXZ'))
     if(z<0||Math.abs(v.x)>1.8)green.push([v,q,new V(.49+random()*.33,h*(.66+random()*.58),1),color.clone().multiplyScalar(.65+random()*.55)])
    }
   }
   for(let x=a+.25;x<b-.1;x+=.22){
    if(Math.sin(x*1.57)<-.47)continue
    const dx=random()*.13-.065,dz=random()*.145-.09
    for(let k=0;k<4;k++){
     const q=new T.Quaternion().setFromEuler(new T.Euler(.24,1.6*k,0,'YXZ'))
     if(z<0||Math.abs(x+dx)>1.52)violet.push([new V(x+dx,.2,z+Math.sign(z)*(.47+dz)),q,new V(.42,.28+random()*.26,1)])
    }
   }
  }
 }
 const plane=new T.PlaneGeometry().translate(0,.5,0)
 batch('Shrubs',plane,foliage(false),green)
 batch('Flowers',plane,foliage(true),violet)
}
