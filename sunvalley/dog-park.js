// Выгул за Дубом. Свободный газон между двумя полосами снарядов.
function buildDogPark({item,block,pole,tube,bench,wood}){
 const pi=Math.PI,iron=0x2b4140,blue=0x237675,honey=0xe7a545,bone=0xffefd3
 const wires=[]
 function grid(points,x,z,dx,dz){
  const n=Math.ceil(Math.hypot(dx,dz)*10)
  for(let i=1;i<n;i++){
   const X=x+dx*i/n,Z=z+dz*i/n
   points.push(X,.08,Z,X,1.59,Z)
  }
  for(let i=1;i<13;i++)points.push(x,.08+i*.12,z,x+dx,.08+i*.12,z+dz)
 }
 function mesh(parent,points){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  parent.add(new T.LineSegments(g,new T.LineBasicMaterial({color:0x0d1918,transparent:true,opacity:.33,depthWrite:false})))
 }
 function fence(x,z,dx,dz){
  const n=Math.ceil(Math.hypot(dx,dz)/2.55)
  for(let i=0;i<=n;i++)pole(x+dx*i/n,z+dz*i/n,1.65,.045,iron)
  for(const y of [.08,1.59])block(iron,x+dx/2,y,z+dz/2,dx||.052,.058,dz||.052)
  grid(wires,x,z,dx,dz)
 }
 fence(-79,-113,26,0)
 for(const x of [-79,-53])fence(x,-113,0,20)
 fence(-79,-93,12.25,0);fence(-65.25,-93,12.25,0)
 for(const x of [-67.65,-64.35])fence(x,-96.65,0,3.65)
 fence(-67.65,-96.65,.9,0);fence(-65.25,-96.65,.9,0)
 mesh(scene,wires)

 // Обе створки выходят из тамбура. Пока одна движется или открыта, вторая заблокирована.
 const outer=$('.js-outer'),inner=$('.js-inner')
 function gate(z,dir,button,other,label){
  const pivot=new T.Group()
  pivot.position.set(-66.69,0,z);scene.add(pivot)
  const frame=new T.MeshLambertMaterial({color:new T.Color(iron).convertSRGBToLinear()})
  const grip=new T.MeshLambertMaterial({color:new T.Color(honey).convertSRGBToLinear()})
  function rail(x,y,w,h,material=frame){
   const m=new T.Mesh(new T.BoxGeometry(w,h,material===frame?.058:.15),material)
   m.position.set(x,y,0);pivot.add(m)
  }
  for(const y of [.08,1.59])rail(.69,y,1.38,.061)
  for(const x of [.03,1.35])rail(x,.83,.06,1.5)
  rail(1.25,1.13,.067,.32,grip)
  const panel=[];grid(panel,0,0,1.38,0);mesh(pivot,panel)
  registerGate(pivot,button,[.69,.84,0],[1.38,1.58,.15])
  let opened=false
  button.onclick=()=>{
   const start=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:650
   button.disabled=other.disabled=true
   function tick(now){
    const t=duration?Math.min(1,Math.max(0,(now-start)/duration)):1,k=t*t*(3-2*t)
    pivot.rotation.y=dir*(opened?1-k:k)*pi/2
    draw()
    if(t<1)return requestAnimationFrame(tick)
    opened=!opened
    button.textContent=(opened?'Закрыть ':'Открыть ')+label
    button.disabled=false;other.disabled=opened
   }
   requestAnimationFrame(tick)
  }
 }
 gate(-93,-1,outer,inner,'внешнюю')
 gate(-96.65,1,inner,outer,'внутреннюю')

 // Песок с мягким переходом в газон
 const canvas=document.createElement('canvas')
 canvas.width=1300;canvas.height=1000
 const c=canvas.getContext('2d')
 c.scale(50,50);c.translate(79,113)
 function sand(x,z,w,h,a){
  c.save();c.translate(x,z);c.rotate(a);c.scale(w,h)
  const grad=c.createRadialGradient(0,0,0,0,0,1)
  grad.addColorStop(0,'#dfbe90');grad.addColorStop(.73,'#d4b48b');grad.addColorStop(1,'#b3976700')
  c.fillStyle=grad;c.fillRect(-1,-1,2,2);c.restore()
 }
 sand(-72,-108.9,6.3,2.6,.03)
 sand(-60,-108.4,6.3,3.05,-.09)
 sand(-56.9,-100.1,3.3,5.2,.22)
 sand(-73,-100.9,5.7,2.9,.13)
 sand(-66,-96.9,1.85,2.1,0)
 // Следы вдоль маршрута между снарядами
 c.lineCap='round'
 for(let j=0;j<8;j++){
  c.strokeStyle='rgba(165,142,99,.14)';c.lineWidth=2.6-j*.31
  c.beginPath();c.moveTo(-66,-96.6)
  c.bezierCurveTo(-67,-100,-76,-98.5,-76,-104.5)
  c.bezierCurveTo(-76,-110,-70,-108,-65,-109)
  c.bezierCurveTo(-58,-110,-55,-107,-57,-101)
  c.bezierCurveTo(-58,-96,-63,-100,-66,-96.6)
  c.stroke()
 }
 const data=c.getImageData(0,0,1300,1000)
 const mask=data.data.slice()
 const ripple=Array.from({length:1300},(_,i)=>13*Math.sin(i*.032)+6*Math.sin(i*.071)+2*Math.sin(i*.17))
 let seed=12
 for(let i=0;i<data.data.length;i+=4){
  seed=Math.imul(seed,1664525)+1013904223|0
  const noise=(seed>>24)/7,x=i/4%1300,y=Math.floor(i/5200)
  const X=Math.round(x+ripple[y]+noise*.42),Y=Math.round(y+ripple[x]+noise*.45)
  const a=X<0||Y<0||X>=1300||Y>=1000?0:mask[(Y*1300+X)*4+3]
  const grain=noise+.47*ripple[x]+.3*ripple[y]
  data.data[i]=143+grain;data.data[i+1]=119+grain;data.data[i+2]=83+grain
  data.data[i+3]=a?Math.min(245,a*.93+noise*3):0
 }
 c.putImageData(data,0,0)
 const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
 const floor=new T.Mesh(new T.PlaneGeometry(26,20),new T.MeshLambertMaterial({map,transparent:true,depthWrite:false,alphaTest:.17}))
 floor.rotation.x=-pi/2;floor.position.set(-66,.002,-103);floor.receiveShadow=true;scene.add(floor)

 // Горка с поперечными рейками и цветными контактными зонами
 for(const side of [-1,1]){
  const angle=-side*.59,x=-72.9,z=-101
  block(blue,x+side*1.12,.79,z,2.7,.11,1.13,0,0,angle)
  for(let i=0;i<10;i++){
   const u=(i+.5)*.27
   block(i>=7?honey:0x39938c,x+side*(u*Math.cos(angle)+.04),1.6-u*.556,z,.266,.048,1.12,0,0,angle)
   block(bone,x+side*(u*Math.cos(angle)+.066),1.64-u*.556,z,.038,.038,1.05,0,0,angle)
  }
  for(const j of [-1,1])block(iron,x+side*.88,.87,z+j*.48,2.13,.068,.07,0,0,angle)
 }
 for(const j of [-1,1])block(iron,-72.9,.52,-101+j*.48,3.45,.056,.055)
 // Слалом и два барьера
 for(let i=0;i<10;i++){
  const x=-75.7+i*.78
  pole(x,-109,1.02,.026,bone)
  for(const y of [.28,.81])item(tube,i%2?blue:honey,x,y,-109,.027,.29,.027)
 }
 for(const [z,h] of [[-102,.44],[-98.4,.28]]){
  for(const x of [-58,-56.3]){
   pole(x,z,.98,.049,blue);block(iron,x,.06,z,.14,.095,.89)
   item(tube,honey,x,.965,z,.053,.089,.053)
  }
  for(let i=-3;i<=3;i++)item(tube,i%2?honey:bone,-57.15+i*.24,h,z,.036,.24,.036,0,0,pi/2)
 }
 // Тоннель со поперечными рёбрами и опорами
 const shell=new T.CylinderGeometry(.55,.55,3.9,36,1,true)
 item(shell,blue,-60.6,.57,-108.4,1,1,1,0,0,pi/2)
 const lining=shell.clone(),idx=lining.index.array
 for(let i=0;i<idx.length;i+=3)[idx[i],idx[i+1]]=[idx[i+1],idx[i]]
 lining.computeVertexNormals()
 item(lining,0x20484b,-60.6,.57,-108.4,.974,1,.974,0,0,pi/2)
 const rib=new T.TorusGeometry(.548,.026,6,36)
 for(let i=-10;i<=10;i++)item(rib,Math.abs(i)>=9?honey:0x41938c,-60.6+i*.195,.57,-108.4,1,1,1,pi/2)
 for(const x of [-61.92,-59.28])for(const j of [-1,1])block(iron,x,.105,-108.4+j*.376,.23,.22,.24)

 // Питьевая колонка и низкая поилка
 for(const x of [-74.1,-70.2])bench(x,-94.62,-1,.012,wood)
 drinkingFountain(-62.65,-94.7,{item,tube,block})
 const bowl=new T.LatheGeometry([[.14,.02],[.226,.17],[.204,.18],[.15,.06],[0,.06]].map(([x,y])=>new T.Vector2(x,y)),32)
 item(bowl,0xbecac8,-63.17,0,-94.7,1,1,1)
 item(tube,0x7fb4bd,-63.17,.113,-94.7,.178,.028,.178)
 block(iron,-62.93,.09,-94.7,.4,.068,.09)
 // Урна и диспенсер с пакетами у выхода
 pole(-68.34,-94.43,1.38,.038,iron)
 block(blue,-68.34,1.21,-94.53,.34,.39,.18)
 block(iron,-68.34,1.09,-94.626,.215,.046,.024)
 block(bone,-68.34,1.044,-94.65,.104,.093,.014)
 item(tube,iron,-68.34,.39,-94.77,.224,.75,.224)
 item(tube,blue,-68.34,.786,-94.77,.241,.055,.241)
 item(tube,0x121d1b,-68.34,.816,-94.77,.159,.01,.159)
 // След лапы на табличке
 block(blue,-64.83,1.21,-92.94,.61,.58,.058)
 const paw=new T.SphereGeometry(1,12,8)
 item(paw,bone,-64.83,1.14,-92.9,.139,.101,.015)
 for(const i of [-1.5,-.5,.5,1.5])item(paw,bone,-64.83+i*.116,1.365-.046*i*i,-92.9,.047,.068,.016,0,0,-i*.27)
}
