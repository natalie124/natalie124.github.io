// Миксбордеры во дворе. Размеры в метрах, посадки повторяются при перезагрузке.
function plantGarden(){
 let seed=599
 const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const V=T.Vector3,pi=Math.PI,groups=[[],[],[],[]],soil=[],faces=[]
 const greens=[0x536c37,0x37573b,0x768c45,0x899956,0x5c753b]
 const tint=c=>new T.Color(c).convertSRGBToLinear()
 // Веер изогнутых листьев с тонкими золотистыми метёлками.
 function grass(){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=256
  const ctx=canvas.getContext('2d')
  for(let i=0;i<86;i++){
   const d=random()*2-1,x=128+118*d,h=71+106*Math.abs(d)+random()*31
   const stroke=ctx.createLinearGradient(0,256,0,h)
   stroke.addColorStop(0,'#39462a');stroke.addColorStop(1,i%3?'#bdc56c':'#889944')
   ctx.fillStyle=stroke;ctx.beginPath()
   const b=110+random()*36
   ctx.moveTo(b,256);ctx.quadraticCurveTo(128+d*52,h-32,x,h)
   ctx.quadraticCurveTo(128+d*52+5,h-25,b+4,256);ctx.fill()
  }
  for(let i=0;i<24;i++){
   const d=random()*2-1,x=128+d*85,h=22+Math.abs(d)*46+random()*50
   ctx.strokeStyle='#cda76b';ctx.lineWidth=1.45;ctx.beginPath()
   ctx.moveTo(128,256);ctx.quadraticCurveTo(128+d*48,89,x,h);ctx.stroke()
   for(let j=0;j<22;j++){
    ctx.fillStyle=j%3?'#f8d796':'#dbba79';ctx.beginPath()
    ctx.ellipse(x+(random()-.5)*5-d*j*.53,h+j-12,1.55,4,d*.6,0,2*pi);ctx.fill()
   }
  }
  const map=new T.CanvasTexture(canvas)
  map.encoding=T.sRGBEncoding
  const mat=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.32,color:0xbcb292})
  mat.onBeforeCompile=s=>{
   s.fragmentShader=s.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\ndiffuseColor.a=1.;')
  }
  return mat
 }
 function tuft(x,z,height,kind,c){
  const count=[8,4,3,5][kind],start=random()*6.28
  for(let k=0;k<count;k++){
   const a=start+k*2.4,spread=kind===0 ? .62 : kind===3 ? .31 : .16
   const q=new T.Quaternion().setFromEuler(new T.Euler(spread*random(),a,.07,'YXZ'))
   const size=height*(.82+random()*.32)
   const v=new V(x+.095*Math.sin(a),-.034,z+.095*Math.cos(a))
   groups[kind].push([new T.Matrix4().compose(v,q,new V(size*(kind===0?1.16:.94),size,1)),tint(c).multiplyScalar(.8+.35*random())])
  }
 }
 // Плавный край посадки и пятна многолетников разной высоты.
 function island(x,z,length,width,angle,phase){
  const A=Math.cos(angle),B=Math.sin(angle)
  function point(t,r){
   const u=t*length*.5,v=width*(r*.5*(.91+.09*Math.sin(t*6+phase))+.09*Math.sin(t*4+phase))
   return [x+A*u-B*v,z+B*u+A*v]
  }
  const base=soil.length/3
  soil.push(x,-.04,z)
  for(let i=0;i<48;i++){
   const a=i*pi/24,[X,Z]=point(Math.cos(a),Math.sin(a))
   soil.push(X,-.04,Z);faces.push(base,base+1+(i+1)%48,base+1+i)
  }
  const rows=Math.round(width/.47),cols=Math.round(length/.46)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const t=2*(i+.3+.4*random())/cols-1,r=2*(j+.3+.4*random())/rows-1
   if(t*t+r*r>.93)continue
   const [X,Z]=point(t,r),wave=Math.sin(5*t+phase+1.2*r)
   if(Math.abs(r)<.46&&wave>-.27){
    tuft(X,Z,.68+.52*wave+.22*random(),0,greens[phase%3])
   }else if(wave<-.48){
    tuft(X,Z,.67+random()*.49,2,0xffffff)
   }else if(r>.25||t<-.55){
    tuft(X,Z,.39+random()*.26,1,0xffffff)
   }else tuft(X,Z,.44+random()*.24,3,greens[3+i%2])
  }
 }
 for(const s of [-1,1]){
  const bed=(x,z,l,w,a,p)=>island(s*x,z,l,w,s*a,p+(s+1))
  bed(12.4,-28.4,9.4,3.15,1.69,1)
  bed(12.2,-44.7,10.6,3.32,-1.27,3)
  bed(10.48,-21.41,5.35,2.36,-.66,2)
  bed(6.22,-27.54,4.1,1.72,-.64,4)
  bed(5.7,-45.94,6.7,2.16,.29,5)
  bed(7.23,-51.5,5.6,2.51,1.42,2)
  bed(21.9,-26.65,7.25,3.82,1.29,3)
  bed(21.4,-44.22,8.8,3.73,-1.23,4)
  bed(11.9,-60.37,6,2.84,-.46,6)
 }
 // Невысокие посадки вокруг летних кухонь.
 island(23.5,-111.95,5.8,3.45,1.57,2)
 island(11.84,-111,6.4,1.85,1.6,4)
 island(35.27,-111,6.65,2.1,1.58,3)
 for(const x of [17,30]){
  island(x,-115.35,8.6,1.45,0,4)
  for(const side of [-1,1])island(x+side*4.63,-108.66,1.45,1.05,0,2)
 }
 island(.14,-21.15,6.95,1.76,.015,5)
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(soil,3));g.setIndex(faces);g.computeVertexNormals()
 const ground=new T.Mesh(g,new T.MeshLambertMaterial({color:tint(0x493b29)}))
 ground.receiveShadow=true;scene.add(ground)
 const shrub=scene.getObjectByName('Shrubs'),flower=scene.getObjectByName('Flowers')
 const materials=[shrub.material,flower.material,grass(),shrub.material]
 groups.forEach((group,k)=>{
  const mesh=new T.InstancedMesh(shrub.geometry,materials[k],group.length)
  mesh.name=['Кустарники','Лаванда','Злаки','Почвопокровные'][k]
  group.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.receiveShadow=true;mesh.castShadow=k===0
  scene.add(mesh)
 })
}
