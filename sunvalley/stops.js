// Знак стороны совпадает с направлением движения по оси X.
let stopSide=-1
function showStop(side){
 stopSide=side
 const x=side<0?-40:26,narrow=cam.aspect<1
 $('h1').textContent=side<0?'У бульвара':'У магазинов'
 $('.js-stop').textContent=side<0?'К магазинам':'К бульвару'
 cam.fov=narrow?64:51
 cam.updateProjectionMatrix()
 orbit.minDistance=1.3;orbit.maxDistance=560
 orbit.target.set(x,.7,24+6.1*side)
 cam.position.set(x-(narrow?23:14)*side,narrow?12:9,24-(narrow?4:6)*side)
 orbit.update();draw()
}
$('.js-stop').onclick=()=>showStop(-stopSide)

// Края асфальта и тротуара используют один профиль кармана.
function buildStreet({block,stone}){
 const road=[],walk=[],uv=[],curb=[],yellow=0xe7b546
 const smooth=t=>t*t*(3-2*t)
 const bay=u=>3.25*smooth(Math.max(0,Math.min(1,(22-Math.abs(u))/14)))
 const edge=(x,s)=>24+s*(3.6+bay(x-(s>0?26:-40)))
 function quad(target,a,b,c,d){
  for(const p of [a,b,c,a,c,d]){
   target.push(...p)
   if(target===walk)uv.push(p[0]/3.52,(p[2]-13.18)/3.52)
  }
 }
 for(let x=-108;x<108;x+=.5){
  const X=x+.5
  const A=[x,-.0095,edge(x,-1)],B=[x,-.0095,edge(x,1)]
  const C=[X,-.0095,edge(X,1)],D=[X,-.0095,edge(X,-1)]
  quad(road,A,B,C,D)
  for(const s of [-1,1]){
   if(s<0?(x< -59||x>=-15):Math.abs(x+.25)>89)continue
   const center=s<0?-40:26
   const width=t=>s<0?Math.min(3.55,Math.max(2.1,Math.abs(t-center)<10?3.55:3.55-(Math.abs(t-center)-10)*.42)):2.6+2.62*smooth(Math.min(1,Math.max(0,(12-Math.abs(t-center))/6)))
   const y=t=>.01+.044*bay(t-center)/3.25
   const p=(t,d)=>[t,y(t),edge(t,s)+s*d]
   quad(walk,p(x,.15),p(x,width(x)),p(X,width(X)),p(X,.15))
   // Площадка офиса продолжает изгиб тротуара до порога.
   if(s===1&&x>=3.5&&X<=14){
    const back=t=>[t,.12,32.95]
    quad(walk,p(x,width(x)),back(x),back(X),p(X,width(X)))
    if(x===3.5||X===14){
     const t=x===3.5?x:X,a=p(t,width(t))
     quad(curb,a,[t,-.06,a[2]],[t,-.06,32.95],back(t))
    }
   }
   quad(curb,p(x,0),p(x,.15),p(X,.15),p(X,0))
   quad(curb,[x,-.03,edge(x,s)],p(x,0),p(X,0),[X,-.03,edge(X,s)])
  }
 }
 function surface(points,color,map){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  if(map)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals()
  const material=new T.MeshLambertMaterial({color:new T.Color(color).convertSRGBToLinear(),side:T.DoubleSide,map:map||null})
  const m=new T.Mesh(g,material);m.receiveShadow=true;scene.add(m)
 }
 surface(road,0x565b5d);surface(walk,0xc2b9aa,stone.map);surface(curb,0xd2c6af)
 for(const s of [-1,1]){
  const x=s>0?26:-40
  for(let i=-7;i<=7;i++)block(0xefece1,x+i*1.98,.001,24+s*3.6,1.06,.006,.105)
  // Жёлтая ломаная у края зоны посадки.
  for(let i=0;i<10;i++){
   const a=s*(i%2?1:-1)*.83
   block(yellow,x-6.75+1.5*i,.002,24+s*5.54,2.25,.006,.117,a)
  }
 }
}

// Павильоны с прозрачной спинкой, деревянными сиденьями и указателем
function buildShelters({item,block,pole,bench,wood}){
 const dark=0x283b40,steel=0xb2bdba
 const glass=new T.MeshPhongMaterial({color:0x779eaa,opacity:.32,transparent:true,depthWrite:false,side:T.DoubleSide})
 const panel=new T.PlaneGeometry()
 function pane(x,y,z,w,h,a=0){
  const m=new T.Mesh(panel,glass)
  m.position.set(x,y,z);m.scale.set(w,h,1);m.rotation.y=a;scene.add(m)
 }
 const canvas=document.createElement('canvas')
 canvas.width=256;canvas.height=320
 const c=canvas.getContext('2d')
 c.fillStyle='#205a9c';c.fillRect(0,0,256,320)
 c.fillStyle='#fffdf4';c.fillRect(16,16,224,242)
 c.fillStyle='#1b262c';c.beginPath();c.roundRect(51,55,154,158,23);c.fill()
 for(const x of [67,159])c.fillRect(x,198,30,29)
 c.fillStyle='#fffdf4';c.fillRect(68,82,120,73);c.fillRect(98,65,60,9)
 for(const x of [83,173]){c.beginPath();c.arc(x,184,11,0,2*Math.PI);c.fill()}
 const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding
 const sign=new T.MeshBasicMaterial({map,side:T.DoubleSide})
 for(const s of [-1,1]){
  const x=s>0?26:-40,z=s>0?33.1:15.1
  block(dark,x,2.77,z,6.97,.17,2.38)
  for(let i=-6;i<=6;i++)wood(0xb3865e,x,2.68,z+i*.171,6.77,.041,.163)
  for(const j of [-1,1]){
   const X=x+3.19*j
   for(const k of [-1,1])block(dark,X,1.39,z+s*k*.926,.088,2.68,.088)
   block(dark,X,.21,z,.077,.084,1.83)
   pane(X,1.45,z,1.81,2.41,Math.PI/2)
   bench(x+j*1.45,z+s*.41,-s,.056,wood)
   for(let n=0;n<8;n++)wood(0xac7548,X,.39+n*.148,z,.099,.079,1.75)
  }
  for(let i=-2;i<=2;i++)block(dark,x+i*1.595,1.38,z+s*.926,.065,2.63,.075)
  pane(x,1.44,z+s*.926,6.35,2.44)
  for(const h of [.204,1.36])block(dark,x,h,z+s*.926,6.4,.07,.073)
  const X=x+s*5.54,Z=24+s*7.8
  pole(X,Z,3.18,.043,steel)
  block(dark,X,2.8,Z,.083,.89,.714)
  for(const j of [-1,1]){
   const m=new T.Mesh(panel,sign)
   m.position.set(X+j*.044,2.8,Z);m.rotation.y=j*Math.PI/2;m.scale.set(.7,.875,1);scene.add(m)
  }
 }
}
