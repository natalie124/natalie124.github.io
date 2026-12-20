// Камера у витрин, от террасы до второго этажа
const shopViews=[
 ['Торговая галерея',-21,3.4,33,-5,8,12,59],
 ['Кофейня',-10,1.95,32.5,-4.7,2.05,25,55],
 ['Терраса',-6.2,1.29,34.6,-1.2,1.73,31.3,57],
 ['Пекарня',-20,1.93,32,-21.2,1.65,25.5,54],
 ['Цветы',-28,1.96,32,-30.1,1.9,25,53],
 ['Маркет',-37.7,1.92,32,-34,2.2,24,52],
 ['Фитнес-клуб',-22,5.81,34,-16,6.5,25.4,48],
 ...officeViews
]
$('.js-office').onclick=()=>angle(15,shopViews.length-officeViews.length)
let shopView=0
function showShops(i){
 shopView=(i+shopViews.length)%shopViews.length
 const [label,x,y,z,a,b,c,f]=shopViews[shopView]
 $('h1').textContent=label
 $('.js-shop-next').textContent=shopViews[(shopView+1)%shopViews.length][0]+' →'
 orbit.target.set(x,y,z)
 cam.position.set(a,b,c)
 const officeIndex=shopView-(shopViews.length-officeViews.length)
 if(cam.aspect<1&&officeIndex>=0){
  cam.position.fromArray(officePortrait[officeIndex])
 }else if(cam.aspect<1){
  if(!shopView){cam.position.set(15,20,12);orbit.target.set(-17,3,33)}
  else if(shopView===6){cam.position.set(-20,6.5,20);orbit.target.set(-26,6.1,32)}
  else cam.position.sub(orbit.target).multiplyScalar(1.23).add(orbit.target)
 }
 cam.fov=cam.aspect<1?72:f
 cam.updateProjectionMatrix();orbit.minDistance=1.1;orbit.maxDistance=560
 orbit.update();draw()
}
$('.js-shop-prev').onclick=()=>showShops(shopView-1)
$('.js-shop-next').onclick=()=>showShops(shopView+1)

function buildGallery({item,block,tube,disk,pole,spot,strips,trail}){
 const pi=Math.PI,ink=0x273336,oak=0xba8051,cream=0xf1dfba,gold=0xe4ab5a,sage=0x326157,brick=0x98513e
 const windows=new T.PlaneGeometry(),inside=new T.BoxGeometry()
 const shop=new T.MeshPhongMaterial({transparent:true,opacity:.29,depthWrite:false,side:T.DoubleSide,shininess:66})
 shop.onBeforeCompile=s=>{
  s.uniforms.lamps=lamps
  s.fragmentShader='uniform float lamps;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
    vec3 r=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
    float h=r.y+.026*sin(22.*r.x);
    vec3 tint=mix(vec3(.075,.145,.15),vec3(.39,.62,.79),smoothstep(-.11,.17,h));
    gl_FragColor=vec4(tint*(1.-lamps*.85)+outgoingLight*.2,.24+.4*pow(1.-abs(dot(normalize(vViewPosition),normal)),3.));
   `)
 }
 const ambient=new T.MeshLambertMaterial()
 const unit=(...args)=>item(inside,...args)
 const light=(x,y,z,w,h,d)=>item(strips,0xffe3ae,x,y,z,w,h,d)
 const plank=pondTimber(),board=plank.add
 const sphere=new T.SphereGeometry(1,8,6),pot=new T.CylinderGeometry(1,.74,1,12)
 const shade=new T.CylinderGeometry(.27,1,1,18)
 const round=(color,x,y,z,r,h)=>item(tube,color,x,y,z,r,h,r)
 function label(text,x,y,z,w,h,font='bold 77px Arial',color='#fff5d7'){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=128
  const c=canvas.getContext('2d')
  c.fillStyle=color;c.font=font;c.textAlign='center';c.textBaseline='middle'
  c.translate(512,65)
  c.scale(Math.min(1,980/c.measureText(text).width),1)
  c.fillText(text,0,0)
  const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
  const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  m.rotation.y=pi;m.position.set(x,y,z);scene.add(m)
 }
 function plant(x,y,z,r,flowers=false){
  item(pot,0xad684b,x,y+r*.59,z,r,1.18*r,r)
  round(0x44332a,x,y+1.19*r,z,r*.98,.035)
  for(let i=0;i<11;i++){
   const a=i*2.4,h=1.65+.45*Math.sin(i*7)
   item(sphere,[0x38634a,0x648046,0x426c35][i%3],x+r*.52*Math.sin(a),y+h*r,z+r*.52*Math.cos(a),r*.32,r*1.05,r*.17,a,.55)
   if(flowers)item(sphere,[0xffdda9,0xd76872,0xffb27c,0xf3e6e3][i%4],x+r*Math.sin(a),y+(h+.86)*r,z+r*Math.cos(a),r*.36,r*.32,r*.36)
  }
 }
 function pendant(x,z){
  round(ink,x,2.82,z,.012,.77)
  item(shade,ink,x,2.43,z,.223,.22,.223)
  light(x,2.32,z,.28,.04,.28)
 }
 // Входы и общий каркас. Глубину витрин создаёт мебель за стеклом.
 trail([[-45,31.1],[-8,31.1]],1.86,.021,false)
 block(0x74665a,-26.5,3.98,40.9,37.1,8,.24)
 // Проём под марш лестницы и верхняя площадка
 block(ink,-25.04,4.09,36.37,34.42,.27,9.4)
 block(ink,-43.71,4.09,33.085,2.92,.27,2.83)
 block(ink,-43.71,4.09,40.35,2.92,.27,1.44)
 block(ink,-26.5,8.06,36.3,37.65,.29,9.86)
 block(0x5a6464,-26.5,8.214,36.3,37.14,.055,9.28)
 for(const x of [-41,-32,-23,-14]){
  block(ink,x,8.47,39.23,2.82,.47,1.34)
  for(let i=0;i<8;i++)block(0x87918b,x,8.72,38.67+i*.16,2.62,.05,.07)
 }
 for(const x of [-44.9,-8.1]){
  const wall=(y,z,h,w)=>block(0x756256,x,y,z,.2,h,w)
  if(x<-20)wall(4,36.45,8,9.05)
  else{
   wall(.51,36.45,1.02,9.05);wall(5.29,36.45,5.42,9.05)
   wall(1.8,32.62,1.56,1.39);wall(1.8,38.71,1.56,4.53)
   block(ink,-7.955,1.03,34.88,.88,.103,3.39)
   for(const z of [33.31,36.45])block(ink,-7.96,1.83,z,.29,1.57,.09)
   block(ink,-7.96,2.59,34.88,.39,.12,3.24)
   light(-7.88,2.521,34.88,.08,.04,3.1)
   for(const z of [33.7,33.91,34.12])item(pot,cream,-7.79,1.168,z,.08,.18,.08)
  }
  for(let i=0;i<34;i++){
   const z=32.08+i*.262
   if(x>-20&&z>33.24&&z<36.52){
    block(oak,x+.14,.51,z,.105,.98,.143);block(oak,x+.14,5.26,z,.105,5.35,.143)
   }else block(oak,x+(x<-20?-.14:.14),4,z,.105,7.87,.143)
  }
 }
 const stores=[[-12,sage,'З ё р н а'],[-20,brick,'П Е К А Р Н Я'],[-28,0x846078,'Ц В Е Т Ы'],[-36,0x33505b,'М А Р К Е Т']]
 for(const [x,color,name] of stores){
  unit(0xc2ae91,x,.018,36.43,7.98,.058,8.84)
  unit(0xccb28c,x,1.7,38.22,7.92,3.36,.15)
  block(0x785d4e,x-3.95,1.98,36.4,.14,3.97,8.8)
  for(let j=0;j<7;j++)board(0x9c6949,x,3.18+j*.127,31.93,7.97,.12,.22)
  label(name,x,3.59,31.79,6.6,.91,x===-12?'italic bold 102px Georgia':'bold 76px Arial')
  item(windows,0xffffff,x,1.57,32.04,7.92,3.03,1,pi)
  for(const d of [-3.92,-2.4,-.9,0,.9,2.4,3.92])block(ink,x+d,1.56,31.98,.066,3.07,.14)
  block(ink,x,2.5,31.98,7.95,.072,.14)
  for(const s of [-1,1]){
   block(ink,x+2.42*s,.15,31.99,3.04,.21,.165)
   block(gold,x+s*.127,1.14,31.84,.049,.81,.058)
   for(const y of [.78,1.5])block(gold,x+s*.127,y,31.9,.042,.045,.133)
   pendant(x+2.41*s,33.18)
   light(x+2.1*s,3.08,34.46,3.12,.06,.14)
   for(let j=0;j<4;j++)block(oak,x+s*(3.69+j*.078),1.58,31.85,.052,3.12,.225)
  }
  for(let j=0;j<29;j++){
   const X=x+(j-14)*.25,C=j%2&&x!==-36?cream:color
   block(C,X,2.94,31.32,.25,.046,1.43,0,-.235)
   block(C,X,2.676,30.63,.25,.197,.049)
  }
  light(x,2.85,31.48,6.99,.038,.04)
  spot(x,31.1,8.1,3.7,.034)
 }
 // Полки с товарами, багеты и цветочный прилавок
 for(const x of [-36,-20,-12]){
  for(const side of [-1,1]){
   const a=x+side*1.96
   for(let i=0;i<4;i++){
    board(oak,a,.62+i*.51,37.79,3.7,.075,.51)
    for(let j=0;j<12;j++)unit([cream,brick,sage,gold][(i+j*3)%4],a+(j-5.5)*.287,.78+i*.51,37.72,.231,.24,.27)
   }
  }
 }
 for(const x of [-36,-20]){
  for(const s of [-1,1]){
   const a=x+s*2.42
   unit(0x503b2b,a,.39,33.24,2.57,.71,.89)
   for(let i=0;i<3;i++){
    const y=.76+i*.24
    board(oak,a,y,33.24+i*.16,2.58,.078,.81)
    for(let j=0;j<10;j++){
     const X=a+(j-4.5)*.245
     if(x===-20)item(sphere,i%2?0xde9856:0xe9b66b,X,y+.115,33.09+i*.16,.101,.082,.302,.21,.12)
     else item(sphere,[0xbb4930,0x85a14a,0xffb134][i],X,y+.133,33.08+i*.16,.119,.116,.13)
    }
   }
  }
 }
 for(const s of [-1,1]){
  for(let j=0;j<4;j++){
   const x=-28+s*(1.38+j*.683)
   plant(x,.05,32.66,.273,true)
   plant(x,.05,33.6,.48,j%2===0)
  }
  for(let j=0;j<3;j++)plant(-28+s*(2.12+j*.56),.022,31.45,.245,true)
 }
 unit(0x375146,-12,.51,35.42,6.87,.95,1)
 board(oak,-12,1.049,35.42,7.03,.088,1.09)
 for(const x of [-14.1,-10.3]){
  unit(ink,x,1.347,35.32,1.03,.49,.55)
  for(const j of [-1,1])round(cream,x+j*.21,1.68,35.32,.081,.17)
 }
 for(const x of [-14.73,-9.27]){
  board(oak,x,.82,32.87,2.25,.08,.61)
  for(const j of [-1,1]){
   round(ink,x+j*.52,.371,33.39,.054,.66)
   round(0xab6f48,x+j*.52,.717,33.39,.213,.075)
  }
 }
 // Лестница вдоль глухого торца, отдельный вход в зал
 block(ink,-42.5,3.54,31.93,4.94,1,.27)
 label('Р И Т М   ↑',-42.5,3.55,31.78,4.48,.81)
 item(windows,0xffffff,-42.5,1.56,32,4.76,3,1,pi)
 for(const x of [-44.88,-43.44,-42.5,-41.56,-40.08])block(ink,x,1.54,31.93,.082,3.08,.127)
 block(ink,-42.5,2.48,31.92,4.84,.067,.133)
 for(const x of [-42.63,-42.37])block(gold,x,1.11,31.83,.05,.8,.069)
 block(0x9d8871,-42.5,.01,36.5,4.9,.08,9)
 for(let i=0;i<24;i++){
  const h=(i+1)*.174
  block(0xb9ac98,-43.53,h/2,33.75+i*.268,2,h,.27)
  if(!(i%3))block(ink,-42.56,h+.44,33.75+i*.268,.046,.91,.046)
 }
 block(ink,-42.56,3.07,36.84,.055,.071,7.61,0,-.576)
 // Верхняя галерея
 unit(0x73695a,-25,4.244,36.48,33.8,.055,8.83)
 unit(0xa18b70,-26,6.07,40.63,36.45,3.75,.12)
 for(let i=0;i<5;i++){
  const x=-11.67-i*7.33
  item(windows,0xffffff,x,6.02,32.18,7.33,3.62,1,pi)
  for(let j=-2;j<=2;j++)block(ink,x+j*1.8325,6.03,32.1,.086,3.67,.18)
  block(ink,x,4.46,32.08,7.34,.45,.22)
  block(ink,x,7.53,32.08,7.34,.074,.2)
  light(x,7.79,33.7,6.65,.071,.12)
  light(x,7.79,37.7,6.65,.071,.12)
  for(const k of [-1,1])block(0x504941,x+k*3.52,6,36.15,.19,3.7,.19)
 }
 for(const x of [-43.02,-34.7,-17.8,-9.8]){
  for(let i=-5;i<=5;i++)block(0xa4704c,x+i*.163,6.03,31.84,.083,3.68,.384)
 }
 block(ink,-26.3,7.18,31.89,6.48,1.01,.21)
 label('Р И Т М    /    Ф И Т Н Е С',-26.3,7.18,31.77,6.25,.78)
 for(const x of [-12,-13.72,-15.44,-20.03,-21.75,-23.47,-29.6,-31.32,-33.04]){
  unit(ink,x,4.41,34.18,.9,.25,2.08)
  block(0x4c5355,x,4.55,34.17,.71,.05,1.84)
  for(const j of [-1,1]){
   block(ink,x+j*.397,5.019,33.52,.068,1.38,.082,0,-.16)
   block(ink,x+j*.397,5.372,33.86,.07,.065,.68)
  }
  block(ink,x,5.677,33.55,.92,.092,.44,0,.29)
  block(0x344751,x,5.79,33.45,.48,.277,.077,0,.25)
 }
 for(let i=0;i<6;i++){
  const x=-36.2-i*.95
  item(tube,[brick,sage,0x375669][i%3],x,4.34,34.12,.29,.1,.29)
  round(ink,x,4.91,34.12,.042,1.1)
  for(const s of [-1,1])round(ink,x+s*.23,4.59,34.12,.115,.55)
 }
 // Уличная терраса с боковой выдачей кофе
 block(0x64564b,-4.43,.006,35.32,7.09,.092,10.24)
 for(let i=0;i<57;i++)board(0xb28b66,-4.43,.074,30.31+i*.179,7.05,.05,.172)
 for(const z of [31.17,35.19,39.22])plant(-1.33,.103,z,.34)
 for(const z of [32.39,36.07,39.42])plant(-7.46,.103,z,.32)
 const handle=new T.TorusGeometry(.038,.009,6,14)
 const bulb=new T.SphereGeometry(1,8,6)
 const umbrella=new T.CylinderGeometry(.051,1,.37,16,1,true)
 for(const x of [-5.97,-2.93])for(const z of [32.6,36.57]){
  round(ink,x,1.34,z,.035,2.5)
  round(ink,x,.15,z,.32,.11)
  item(disk,oak,x,.879,z,.63,.07,.63)
  item(umbrella,cream,x,2.57,z,1.36,1,1.36)
  item(disk,cream,x,2.38,z,1.36,.08,1.36)
  round(gold,x,2.796,z,.074,.093)
  for(const s of [-1,1]){
   const Z=z+s*.94
   for(const a of [-1,1])for(const b of [-1,1])block(ink,x+a*.192,.316,Z+b*.182,.034,.43,.034)
   item(disk,sage,x,.56,Z,.307,.091,.307)
   for(const a of [-1,1])block(ink,x+a*.197,.75,Z+s*.215,.033,.51,.033)
   for(const a of [0,1])board(oak,x,.864+a*.11,Z+s*.233,.49,.091,.04)
   round(cream,x+s*.15,.938,z+s*.33,.109,.024)
   item(pot,cream,x+s*.15,1.015,z+s*.33,.074,.128,.074)
   item(handle,cream,x+s*.23,1.021,z+s*.33,1,1,1)
   round(0x4a2c23,x+s*.15,1.078,z+s*.33,.064,.007)
  }
  plant(x+.24,.914,z,.076)
  spot(x,z,3.6,3.6,.109)
 }
 for(const x of [-7.72,-1.16]){
  for(const z of [30.52,40.17])pole(x,z,3.25,.054,ink)
  block(ink,x,3.19,35.34,.1,.11,9.8)
 }
 for(const z of [30.64,34.63,38.62,40.09]){
  for(let i=0;i<16;i++){
   const u=(i+.5)/16,X=-7.72+u*6.56,h=3.19-.27*Math.sin(pi*u)
   block(ink,X,h,z,.416,.017,.018,0,0,-.129*Math.cos(pi*u))
   if(i%2){
    round(ink,X,h-.062,z,.026,.115)
    item(bulb,0xffcd7c,X,h-.151,z,.057,.07,.057)
   }
  }
 }
 buildOffice({item,block,unit,board,light,windows,tube,disk,bulb,spot})
 plank.finish()
 return {windows,shop,inside,ambient,bulb}
}
