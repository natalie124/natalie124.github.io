// Боковые парковки. Вид со стороны улицы
let parkingSide=1
const arms=new Map()
function showParking(){
 const s=parkingSide,narrow=cam.aspect<1
 $('h1').textContent=s>0?'Восточная парковка':'Западная парковка'
 $('.js-side').textContent=s>0?'К западной':'К восточной'
 arms.get(s)?.sync()
 cam.fov=narrow?64:48
 cam.updateProjectionMatrix();orbit.minDistance=1.75;orbit.maxDistance=560
 orbit.target.set(s*76,0,narrow?-18:-7)
 cam.position.set(s*(narrow?81:109),narrow?40:30,narrow?36:35)
 orbit.update();draw()
}
$('.js-side').onclick=()=>{parkingSide*=-1;showParking()}
$('.js-barrier').onclick=()=>arms.get(parkingSide)?.toggle()

function parkingSurface(c){
 const canvas=c.canvas
 const pixels=c.getImageData(0,0,canvas.width,canvas.height)
 let seed=111
 for(let i=0;i<pixels.data.length;i+=4){
  seed=Math.imul(seed,1664525)+1013904223|0
  const v=(seed>>24)*.124
  for(let k=0;k<3;k++)pixels.data[i+k]+=v
 }
 c.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
 return new T.MeshLambertMaterial({map})
}

// Гостевые места по обе стороны прохода к кафе.
function buildGuestParking({block,pole,cars}){
 const bay=2.6,width=4*bay,depth=5.3,start=3.1,front=20.4-depth,y=.019
 const asphalt=document.createElement('canvas')
 asphalt.width=832;asphalt.height=424
 const c=asphalt.getContext('2d')
 c.scale(80,80)
 c.fillStyle='#495258';c.fillRect(0,0,width,depth)
 c.fillStyle='#eee9d9'
 for(let i=0;i<=4;i++){
  const x=Math.max(.1,Math.min(width-.1,i*bay))
  c.fillRect(x-.05,.19,.1,depth-.47)
  c.fillRect(Math.max(.05,Math.min(width-.55,x-.25)),depth-.36,.5,.09)
 }
 const surface=parkingSurface(c),plane=new T.PlaneGeometry(width,depth).rotateX(-Math.PI/2)
 const sign=document.createElement('canvas')
 sign.width=sign.height=128
 const p=sign.getContext('2d')
 p.fillStyle='#165d9b';p.fillRect(0,0,128,128)
 p.fillStyle='white';p.font='bold 112px Arial';p.textAlign='center';p.fillText('P',64,104)
 const map=new T.CanvasTexture(sign);map.encoding=T.sRGBEncoding
 const plate=new T.PlaneGeometry(.62,.62),paint=new T.MeshLambertMaterial({map})
 for(const side of [-1,1]){
  const x=side*(start+width/2),stone=0xb5afa3
  const floor=new T.Mesh(plane,surface)
  floor.position.set(x,y,front+depth/2);floor.receiveShadow=true;scene.add(floor)
  block(0x495258,x,-.04,20.38,width,.11,.04)
  block(stone,x,.046,front-.08,width+.32,.17,.16)
  for(const j of [-1,1])block(stone,x+j*(width/2+.08),.046,front+2.5,.16,.17,5)
  const sx=side*2.25
  pole(sx,15.45,2.42,.039,0x606969)
  block(0xf4f4ed,sx,2.18,15.51,.67,.67,.05)
  const face=new T.Mesh(plate,paint)
  face.position.set(sx,2.18,15.54);scene.add(face)
  for(let i=0;i<4;i++){
   const cx=side*(start+(i+.5)*bay)
   block(0x293032,cx,y+.055,16.03,1.66,.11,.16)
   for(const j of [-1,1])block(0xf2b649,cx+j*.57,y+.057,16.03,.24,.114,.166)
   if(i===1)cars.push([1,cx,y,17.75,-Math.PI/2,side<0?0xf5f1dd:0x78858c])
   if(i===(side<0?3:2))cars.push([side<0?0:2,cx,y,17.83,Math.PI/2,side<0?0x465765:0x87463a])
  }
 }
}

function buildParking({block,item,tube,pole,rnd}){
 const cars=[]
 const steel=0x344346,stone=0xb5afa3,amber=0xe8a145,white=0xf5f1dd,pi=Math.PI
 // Разметка и зерно на одной поверхности
 const canvas=document.createElement('canvas')
 canvas.width=680;canvas.height=3100
 const c=canvas.getContext('2d')
 c.scale(40,40);c.translate(8.5,67)
 c.fillStyle='#545b5f';c.fillRect(-8.5,-67,17,77.5)
 const line='#eee9d9'
 function stripe(x,z,w,h,color=line){
  c.fillStyle=color;c.fillRect(x-w/2,z-h/2,w,h)
 }
 const edge=(row,i)=>-64+24*row+2.65*i+(row===2?Math.max(0,i-6)*.9:0)
 function circle(x,y,r,fill=false){
  c.beginPath();c.arc(x,y,r,0,pi*2);fill?c.fill():c.stroke()
 }
 for(const j of [-1,1]){
  const X=5.75*j
  for(let row=0;row<3;row++){
   for(let i=0;i<8;i++){
    const a=edge(row,i),b=edge(row,i+1),z=(a+b)/2
    const charge=j===1&&row===1&&i<2,access=row===2&&i>=6
    if(charge||access){
     stripe(X,z,5.2,b-a,charge?'#287965':'#32688c')
     c.save();c.translate(X-j*1.48,z);c.rotate(j*pi/2)
     c.strokeStyle=c.fillStyle=line;c.lineWidth=.09;c.lineJoin='round'
     if(access){
      circle(-.14,-.61,.135,true)
      c.beginPath();c.arc(-.15,.16,.46,.19,4.31);c.stroke()
      c.beginPath();c.moveTo(-.14,-.45);c.lineTo(-.06,.11);c.lineTo(.37,.11);c.lineTo(.54,.52);c.lineTo(.7,.48);c.stroke()
      stripe(.04,-.13,.38,.08)
     }else{
      c.beginPath();c.moveTo(.18,-.8);c.lineTo(-.49,.12);c.lineTo(-.06,.12);c.lineTo(-.21,.8);c.lineTo(.49,-.14);c.lineTo(.08,-.14);c.fill()
     }
     c.restore()
    }
    stripe(X,a,5.28,.095)
   }
   stripe(X,edge(row,8),5.28,.095)
  }
 }
 for(const z of [-65.5,8.65])for(let i=-7;i<=7;i++)stripe(i*1.1,z,.55,2.12)
 for(let i=-59;i<6;i+=4)stripe(0,i,.095,2)
 for(const z of [-52,-27,-4])for(const j of [-1,1]){
  c.save();c.translate(j*1.52,z);c.rotate(j>0?0:pi)
  stripe(0,.34,.16,1.8);c.beginPath();c.moveTo(0,-1.32);c.lineTo(-.51,-.34);c.lineTo(.51,-.34);c.fill();c.restore()
 }
 const surface=parkingSurface(c)
 const road=new T.PlaneGeometry(17,77.5).rotateX(-pi/2)
 const grass=scene.getObjectByName('Court_Garden').material
 const island=new T.PlaneGeometry(5,2.18).rotateX(-pi/2)
 const cable=new T.TubeGeometry(new T.CatmullRomCurve3([[0,1.25,.18],[0,.44,.48],[0,.25,.27],[0,.4,.09],[0,1,.19]].map(v=>new T.Vector3(...v))),16,.019,6,false)
 for(const side of [-1,1]){
  const x=76*side
  const floor=new T.Mesh(road,surface)
  floor.position.set(x,.005,-28.25)
  // Отражаем боковые ряды, сохраняя правостороннее движение в проезде.
  if(side<0){
   const g=new T.PlaneGeometry(17,77.5,5,1).rotateX(-pi/2)
   const columns=[-8.5,-3,-3,3,3,8.5]
   for(let i=0;i<12;i++){
    const k=i%6,X=columns[k]
    g.attributes.position.setX(i,X)
    g.attributes.uv.setX(i,.5+(k===2||k===3?X:-X)/17)
   }
   floor.geometry=g
  }
  floor.receiveShadow=true;scene.add(floor)
  block(0x545b5f,x,-.045,15.45,6,.11,9.9)
  for(let i=-3;i<=3;i++)block(white,x+i*.84,.014,12.54,.43,.007,2.25)
  block(stone,x,.046,-67.08,17,.17,.16)
  for(const j of [-1,1]){
   const X=x+j*5.75
   block(stone,x+j*8.58,.046,-28.4,.16,.17,71.4)
   block(stone,x+j*5.75,.046,10.58,5.5,.17,.16)
   block(stone,x+j*3.08,.046,17.18,.16,.17,6.4)
   for(let row=0;row<3;row++){
    if(row){
     const z=edge(row,0)-1.4
     block(stone,X,.04,z,5.28,.158,2.51)
     const lawn=new T.Mesh(island,grass)
     lawn.position.set(X,.125,z);lawn.receiveShadow=true;scene.add(lawn)
    }
    for(let i=0;i<8;i++){
     const z=(edge(row,i)+edge(row,i+1))/2
     const occupied=rnd()<.54
     const color=occupied?[0xdedbd1,0x657782,0x9e5142,0x383e42][Math.floor(rnd()*4)]:0
     const charge=j===side&&row===1&&i<2
     if(charge){
      const A=x+j*8.23
      block(steel,A,.77,z,.34,1.54,.46)
      block(0xede9d9,A,1.2,z,.36,.8,.48)
      block(steel,A-j*.185,1.32,z,.021,.32,.32)
      block(0x4bdba1,A-j*.197,1.38,z,.009,.042,.21)
      item(cable,0x20282d,A,0,z)
     }
     if(!occupied||charge&&i===0||row===2&&i===7)continue
     const a=X-(charge?.22*j:0)
     const type=charge?1:(i+row*2+(j===1?1:0)+(side===1?1:0))%3
     const reverse=(i+row+(side>0?1:0))%4===0
     cars.push([type,a,.005,z,j*(reverse?1:-1)>0?0:pi,color])
    }
   }
  }
  // Консольная кровля над восемью местами, опоры за ограничителями
  const X=x+side*5.75
  for(let k=0;k<=4;k++){
   const z=-40+k*5.3
   block(steel,x+side*8.27,1.38,z,.17,2.76,.16)
   block(steel,X,2.83,z,5.48,.18,.14,0,0,-side*.055)
   block(steel,x+side*7.46,2.38,z,1.8,.13,.12,0,0,-side*.46)
  }
  block(0x48595e,X,2.985,-29.4,5.54,.13,21.66,0,0,-side*.055)
  for(let i=0;i<37;i++)block(0x637477,X,3.071,-40.02+i*.59,5.54,.047,.042,0,0,-side*.055)
  block(0xa87449,X-side*2.76,3.1,-29.4,.068,.2,21.7)
  // Шлагбаум с поворотом от стойки
  const base=x+2.74
  block(steel,base,.56,15,.42,1.12,.43)
  block(amber,base,.99,15,.436,.46,.45)
  pole(x-2.74,15.3,1,.08,steel)
  const arm=new T.Group()
  arm.position.set(base,1.05,15.3);scene.add(arm)
  const material=color=>new T.MeshLambertMaterial({color:new T.Color(color).convertSRGBToLinear()})
  const bar=new T.Mesh(new T.BoxGeometry(5.51,.123,.09),material(white))
  bar.position.x=-2.75;arm.add(bar)
  const red=material(0xd84a39)
  for(let i=0;i<9;i++){
   const band=new T.Mesh(new T.BoxGeometry(.29,.126,.094),red)
   band.position.x=-.42-i*.59;arm.add(band)
  }
  const button=document.createElement('button')
  let open=false,busy=false
  function sync(){
   const control=$('.js-barrier')
   control.disabled=busy
   control.textContent=open?'Опустить шлагбаум':'Поднять шлагбаум'
  }
  function toggle(){
   if(busy)return
   busy=button.disabled=true
   if(side===parkingSide)sync()
   const start=performance.now(),duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:960
   function tick(now){
    const t=duration?Math.max(0,Math.min(1,(now-start)/duration)):1,k=t*t*(3-2*t)
    arm.rotation.z=-1.54*(open?1-k:k)
    draw()
    if(t<1)return requestAnimationFrame(tick)
    open=!open;busy=button.disabled=false
    if(side===parkingSide)sync()
   }
   requestAnimationFrame(tick)
  }
  button.onclick=toggle
  arms.set(side,{sync,toggle})
  registerGate(arm,button,[-2.75,0,0],[5.54,.55,.48])
 }
 return {cars,light(lantern,strip){
  for(const x of [-76,76]){
   for(const z of [-37.35,-32.05,-26.75,-21.45])strip(x+Math.sign(x)*5.75,z)
   for(const z of [-41.4,-17.4])for(const j of [-1,1])lantern(x+j*3.73,z,x+j*2.2,z,5.4)
   for(const z of [-67.55,11.08])for(const j of [-1,1])lantern(x+j*4,z,x+j*4,z+(z<0?1.9:-1.9),5)
  }
 }}
}
