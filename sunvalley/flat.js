// Ясень, 41. Эскиз по мотивам двушки 48 м², координаты в метрах от входной стены.
function buildFlat({room,part,catBed,curtain,leaf,cover,shade,glow,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock,soft}){
 const pi=Math.PI,milk=0xfff6e4,sage=0x779184,linen=0xdbcbb5,clay=0xbb6543,walnut=0x875739
 const views=[
  [4.43,1.48,.88,3.84,1.28,4,78],
  [4.17,1.43,2.21,3.77,1.19,5.23,75],
  [5.6,1.44,2.38,6.58,1.2,5.41,76],
  [1.86,1.44,6.21,1.03,1.11,3.62,72],
  [1.57,1.45,1.91,.31,1.12,1.18,84],
  [3.99,1.47,6.24,3.94,1.22,2.23,76],
  [4.04,1.35,2.09,4.42,1.08,.14,78],
  [1.72,1.37,4.39,1.35,1.05,6.48,69]
 ]
 // Снимаем двор во всех направлениях: у самого стекла видны и небо, и боковые корпуса.
 const target=new T.WebGLCubeRenderTarget(innerWidth<720?512:896)
 const outside=new T.CubeCamera(.15,5000,target) // Небесная сфера квартала имеет радиус 4200 м.
 outside.position.set(-4.7,5.72,-10.5)
 // Ось окна в квартире +Z, во внешней сцене двор расположен по -Z.
 outside.rotation.y=pi
 room.background=target.texture
 let lastHour
 function outlook(){
  if(lastHour===hour.value)return
  outside.update(ren,scene)
  lastHour=hour.value
 }
 // Отражение через прямоугольник экрана. Ближняя плоскость срезает стену.
 function lookingGlass(x,y,z,w,h,tint,size){
  const tex=new T.WebGLRenderTarget(size,Math.round(size*h/w))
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
 const tv=lookingGlass(2.773,1.37,4.32,1.783,.967,0x191e23,512)
 const mirror=lookingGlass(.068,1.64,1.57,.808,1.116,0xcddad6,384)
 const plank=[0xb9875d,0xbf9269,0xb88960,0xc39770,0xc19165]
 box(walnut,3.85,-.056,3.42,7.8,.08,6.94)
 for(let i=0;i<40;i++){
  const start=1.12+(i*7%9)*.107
  for(let j=0;j<4;j++){
   const a=j?start+(j-1)*1.98:0,b=j===3?6.84:start+j*1.98
   box(plank[(i*13+j*7+i*j)%5],(i+.5)*.193,-.009,(a+b)/2,.191,.018,b-a-.003)
  }
 }
 box(cream,3.85,3.04,3.42,7.85,.08,6.98)
 for(const x of [-.06,7.76])box(cream,x,1.5,3.42,.12,3,6.96)
 box(cream,3.85,1.5,-.06,7.72,3,.12)
 for(const [x,z,len] of [[1.68,.533,1.066],[1.68,2.312,.576],[2.6,4.73,4.22],[5.16,4.42,4.84]]){
  box(x===2.6?sage:cream,x,1.5,z,.1,3,len)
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
 partition(0,2.65,2.11,2.6)
 partition(2.65,5.16,4.03,2.03)
 partition(5.16,7.7,5.91,2.03)
 // Из квартиры смотрим на оборот двери № 41. Замок слева, петли со стороны площадки.
 const entry=4.43,lock=entry-.425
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
 // Встроенные шкафы и банкетка.
 for(let j=0;j<4;j++){
  const x=5.58+j*.6
  box(sage,x,1.46,.31,.594,2.92,.62)
  box(brass,x+(j%2?-.23:.23),1.24,.643,.018,.65,.035)
 }
 for(let i=0;i<21;i++)box(oak,2.01+i*.078,1.5,.084,.057,3,.12)
 soft(pine,3.145,.31,.358,.71,.58,.54)
 soft(linen,3.145,.618,.358,.73,.12,.57)
 for(let j=0;j<2;j++)box(brass,2.97+.35*j,1.74,.194,.042,.1,.12)
 // Открытый лоток у торца банкетки. Низкий вход со стороны прихожей.
 const tray=2.32
 box(pine,tray,.009,.532,.8,.018,.735)
 box(sage,tray,.045,.431,.68,.054,.47)
 box(0xc7b69c,tray,.081,.431,.64,.031,.43)
 box(sage,tray,.119,.206,.68,.16,.02)
 for(const d of [-1,1]){
  box(sage,tray+d*.33,.119,.431,.02,.16,.44)
  box(sage,tray+d*.249,.119,.656,.182,.16,.02)
 }
 box(sage,tray,.076,.656,.316,.076,.02)
 // Окна, балкон и текстиль.
 for(const [x,w,h] of [[3.88,2.52,.045],[6.44,2.52,.045]]){
  box(cream,x,h/2,6.84,w,h,.16)
  box(cream,x,2.8,6.84,w,.4,.16)
  for(const y of [h,2.12,2.59])box(iron,x,y,6.79,w,.06,.09)
  for(const d of [-1,-.34,.34,1])box(iron,x+d*(w/2-.035),(h+2.6)/2,6.79,.074,2.6-h,.09)
  rail(iron,[x-w*.48,2.79,6.47],[x+w*.48,2.79,6.47],.022)
  for(const d of [-1,1])curtain(x+d*.99,6.49,d)
 }
 // Эркер. У основания, подоконника и потолка общий скошенный угол.
 const bay=[[0,6.8],[0,7.62],[1.78,7.62],[2.6,6.8]]
 const outline=new T.Shape(bay.map(([x,z])=>new T.Vector2(x,-z)))
 const slab=part(new T.ExtrudeGeometry(outline,{depth:1,bevelEnabled:false}).rotateX(-pi/2))
 slab(cream,0,0,0,1,.52,1)
 slab(oak,0,.52,0,1,.08,1)
 slab(cream,0,2.615,0,1,.385,1)
 box(oak,1.275,.56,6.735,2.55,.08,.13)
 box(cream,1.275,.26,6.735,2.55,.52,.13)
 for(let i=1;i<bay.length;i++){
  const [a,b]=bay[i-1],[c,d]=bay[i]
  const w=Math.hypot(c-a,d-b),rot=-Math.atan2(d-b,c-a)
  for(const y of [.63,2.11,2.586])
   box(iron,(a+c)/2,y,(b+d)/2,w,.062,.092,0,rot)
  if(w>1)box(iron,(a+c)/2,1.608,(b+d)/2,.057,2.016,.081,0,rot)
 }
 for(const [x,z] of bay)box(iron,x,1.608,z,.101,2.016,.101)
 for(const d of [-1,1])curtain(1.28+d*.99,6.43,d)
 rail(iron,[.03,2.84,6.44],[2.56,2.84,6.44],.023)
 box(rock,5.15,-.045,7.53,5.12,.12,1.43)
 for(let i=0;i<43;i++)box(iron,2.62+i*.12,.55,8.2,.022,1.1,.024)
 for(const y of [.11,1.1])box(iron,5.14,y,8.2,5.13,.049,.056)
 for(const x of [2.63,7.66]){
  box(iron,x,1.1,7.5,.055,.05,1.44)
  box(iron,x,.55,8.2,.059,1.1,.059)
  for(let i=0;i<11;i++)box(iron,x,.55,6.91+i*.117,.022,1.1,.024)
 }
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
  for(let i=0;i<13;i++){
   const a=i*2.4,h=r*(1.6+.72*Math.sin(i*7)),u=Math.cos(a)*r,v=Math.sin(a)*r
   rail(pine,[x,y+r,z],[x+u*.75,y+r+h,z+v*.75],r*.025)
   leaf(x+u*.75,y+r+h,z+v*.75,r,a,i)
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
 // Гостиная.
 rug(3.91,4.35,1.96,3)
 box(walnut,4.63,.174,4.28,.86,.24,2.43)
 soft(sage,4.64,.365,4.28,.92,.31,2.45)
 soft(pine,4.97,.674,4.28,.238,.764,2.39)
 for(let j=-1;j<=1;j++){
  soft(0x79968a,4.53,.523,4.28+j*.708,.738,.17,.695)
  soft(sage,4.8,.824,4.28+j*.708,.255,.61,.695,-.16)
 }
 for(const d of [-1,1]){
  soft(sage,4.62,.572,4.28+d*1.16,.93,.49,.173)
  soft(d>0?clay:linen,4.53,.812,4.28+d*.83,.274,.46,.447,-.27)
 }
 art(5.098,1.87,4.28,-pi/2,1.36,1.13)
 cylinder(walnut,3.74,.232,4.31,.17,.406,.17)
 cylinder(oak,3.74,.465,4.31,.327,.062,.327)
 box(0xb69876,3.72,.503,4.23,.231,.013,.295,0,.26)
 box(cream,3.72,.523,4.23,.222,.029,.286,0,.26)
 box(pine,3.72,.54,4.23,.231,.006,.296,0,.26)
 box(brass,3.72,.544,4.23,.114,.003,.012,0,.26)
 // Рифлёное подстолье, небольшая стопка книг, керамика.
 for(let i=0;i<32;i++){
  const a=i*pi/16
  cylinder(i%2?walnut:0x986740,3.74+.167*Math.cos(a),.236,4.31+.167*Math.sin(a),.012,.389,.012)
 }
 for(let i=0;i<4;i++)box([pine,linen,clay,walnut][i],2.86,.568+i*.048,3.56,.231,.046,.319,0,.06-i*.07)
 cylinder(cream,2.86,.77,3.56,.063,.139,.063)
 cylinder(0xb38352,2.86,.841,3.56,.054,.006,.054)

 pot(3.74,.497,4.52,.077)
 box(iron,2.85,.082,4.32,.271,.157,1.96)
 box(walnut,2.85,.332,4.32,.392,.415,2.14)
 for(let j=-1;j<=1;j++)box(oak,3.051,.332,4.32+j*.701,.026,.38,.69)
 box(coal,2.714,1.37,4.32,.09,1.024,1.848)
 box(0x253235,2.764,1.37,4.32,.014,.97,1.795)
 pot(2.89,.55,5.13,.118);pot(4.69,0,5.98,.246)
 catBed(3.18,6.02)
 pendant(3.77,4.34,2.37,.34)
 // Кухня с обеденным столом у балкона.
 for(let j=0;j<5;j++){
  const z=2.45+j*.59
  box(pine,7.36,.475,z,.65,.85,.579)
  if(j!==1)box(brass,7.018,.799,z,.042,.022,.265)
  box(oak,7.49,2.14,z,.422,1.21,.583)
  box(walnut,7.253,1.565,z,.053,.021,.53)
  lamp(0xffe7a2,7.321,1.526,z,.076,.014,.57)
 }
 for(let i=0;i<22;i++)for(let j=0;j<3;j++)
  box([0xd0c6b1,0xded4c1,0xd5c8b9][(i+j*2)%3],7.684,1.062+j*.187,2.22+i*.134,.038,.183,.13)
 box(iron,7.39,.032,3.63,.45,.064,2.94)
 box(rock,7.35,.935,3.63,.692,.078,2.978)
 box(iron,7.36,.98,4.72,.44,.024,.55)
 cylinder(rock,7.36,.996,4.72,.048,.006,.048)
 cylinder(coal,7.36,1.001,4.72,.036,.005,.036)
 for(const d of [-1,1]){
  box(rock,7.36+d*.22,.998,4.72,.024,.04,.58)
  box(rock,7.36,.998,4.72+d*.28,.44,.04,.024)
 }
 rail(iron,[7.57,.98,4.73],[7.57,1.29,4.73],.021)
 rail(iron,[7.57,1.29,4.73],[7.34,1.29,4.73],.02)
 cylinder(iron,7.34,1.26,4.73,.021,.087,.021)
 box(coal,7.32,.98,3,.53,.023,.66)
 for(const x of [7.19,7.44])for(const z of [2.86,3.14])cylinder(iron,x,.994,z,.1,.008,.1)
 box(coal,7.024,.51,3,.049,.58,.55)
 box(brass,6.98,.715,3,.06,.032,.46)
 for(let i=0;i<3;i++){
  const z=3.44+i*.158,h=.194+.038*i
  cylinder([linen,0xbb825c,sage][i],7.531,.977+h*.5,z,.063,h,.063)
  cylinder(walnut,7.531,.985+h,z,.066,.025,.066)
 }
 pot(7.36,.983,3.99,.113)
 cylinder(walnut,5.89,.38,5.18,.093,.73,.19)
 cylinder(oak,5.89,.772,5.18,.496,.069,.496)
 for(const d of [-1,1]){
  const z=5.18+d*.666
  for(const a of [-1,1])for(const b of [-1,1])box(walnut,5.89+a*.17,.23,z+b*.16,.038,.46,.038)
  soft(sage,5.89,.47,z,.462,.1,.454)
  soft(sage,5.89,.72,z+d*.21,.451,.547,.097)
  cylinder(milk,5.89,.82,5.18+d*.31,.139,.018,.139)
  cylinder(cream,5.89,.833,5.18+d*.31,.111,.009,.111)
  cup(sage,6.115,.805,5.18+d*.195,.051,.117)
 }
 pot(5.89,.807,5.18,.087);pendant(5.89,5.18,1.93,.265)
 art(5.221,1.62,5.18,pi/2,.73,.99)
 // Спальня. От стены до наличника 1,622 м. Справа сохраняем проход от двери.
 const bedX=.81,head=2.82
 const bed=(color,z,y,dx,length,h,w,tilt=0)=>
  soft(color,bedX+dx,y,head+z,length,h,w,tilt,-pi/2)
 rug(1.17,4.33,2.22,2.54)
 bed(pine,.125,.705,0,.236,1.364,1.575)
 bed(walnut,1.252,.268,0,2.09,.39,1.548)
 bed(milk,1.25,.535,0,2.08,.239,1.5)
 bed(linen,1.53,.643,0,1.55,.13,1.466)
 cover(bedX,head,0xe8dac1,.76,.956,.772,.22)
 cover(bedX,head,0xe8dac1,2.21,.12,.772,.22)
 cover(bedX,head,clay,1.66,.587,.787,.29)
 for(const d of [-1,1]){
  bed(milk,.554,.775,d*.373,.543,.256,.709,-.19)
  bed(d<0?sage:linen,.51,.994,d*.36,.287,.436,.664,-.33)
  pendant(bedX+d*.579,3.04,1.74,.108)
 }
 // Общая полка за изголовьем.
 box(walnut,bedX,.675,2.738,1.56,1.35,.162)
 box(oak,bedX,1.395,2.811,1.575,.044,.302)
 for(let i=0;i<3;i++)box([pine,linen,clay][i],.37,1.435+i*.036,2.808,.211,.035,.144,0,.06-i*.071)
 art(bedX,2.07,2.661,0,.866,.96)
 pot(1.2,1.417,2.8,.061)
 // Стол опирается на подоконник, передний край вынесен для коленей.
 const desk=1.37
 box(oak,desk,.728,6.48,1.36,.044,.78)
 for(const side of [-1,1]){
  const x=desk+side*.625
  box(walnut,x,.653,6.828,.068,.106,.056)
  box(iron,x,.353,6.154,.036,.706,.036)
  box(iron,x,.688,6.5,.036,.036,.726)
 }
 pot(.876,.75,6.66,.095)
 // Кресло без подлокотников можно задвинуть под стол.
 const seat=5.965,chair=desk+.06
 for(const d of [-1,1]){
  for(const f of [-1,1])rail(walnut,[chair+d*.213,.01,seat+f*.203],[chair+d*.162,.427,seat+f*.155],.021)
  rail(walnut,[chair+d*.17,.411,seat-.177],[chair+d*.17,.848,seat-.245],.018)
 }
 soft(sage,chair,.445,seat,.492,.096,.451)
 soft(pine,chair,.763,seat-.238,.5,.345,.093)
 // Ноутбук, утопленная клавиатура и трекпад.
 const alloy=0xb8baba
 box(alloy,desk,.759,6.36,.345,.018,.232)
 box(iron,desk,.769,6.396,.316,.003,.126)
 for(let j=0;j<6;j++)for(let i=0;i<14;i++)
  box(coal,desk+(i-6.5)*.022,.772,6.346+j*.02,.019,.004,.017)
 box(rock,desk,.769,6.291,.117,.002,.066)
 box(alloy,desk,.872,6.493,.345,.216,.009,0,0,.21)
 box(coal,desk,.872,6.488,.34,.211,.005,0,0,.21)
 const screen=panel(desk,.872,6.484,.328,.194,pi,c=>{
  const sky=c.createLinearGradient(0,0,0,.194)
  sky.addColorStop(0,'#789eb2');sky.addColorStop(1,'#ffdfae')
  c.fillStyle=sky;c.fillRect(0,0,.328,.194)
  c.fillStyle='#fff2c7';c.beginPath();c.arc(.223,.087,.024,0,2*pi);c.fill()
  for(const [i,color] of ['#78918b','#446966','#203e42'].entries()){
   c.fillStyle=color;c.beginPath();c.moveTo(0,.194)
   for(let x=0;x<=.33;x+=.002)c.lineTo(x,.115+i*.029+.019*Math.sin(x*22+i*2)+.007*Math.sin(x*56+i))
   c.lineTo(.33,.194);c.fill()
  }
 })
 screen.rotation.x=.21
 // Чай на пробковой подставке.
 cylinder(walnut,1.721,.754,6.38,.073,.008,.073)
 cup(milk,1.721,.758,6.38,.046,.096)
 part(new T.TorusGeometry(.029,.006,6,16))(milk,1.768,.808,6.38,1,1,1)
 // Двухстворчатый шкаф между изножьем и шторой.
 box(walnut,.291,1.477,5.742,.578,2.954,1.024)
 box(iron,.582,.046,5.742,.021,.092,1.016)
 for(const d of [-1,1]){
  box(sage,.596,1.52,5.742+d*.255,.039,2.848,.506)
  box(brass,.638,1.262,5.742+d*.053,.023,.524,.022)
  for(const y of [1.028,1.496])box(brass,.625,y,5.742+d*.053,.038,.019,.018)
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
  box(milk,.302+d*.201,.96,1.57,.044,.137,.697)
  box(milk,.302,.96,1.57+d*.329,.389,.137,.039)
 }
 box(linen,.302,.924,1.57,.36,.043,.62)
 cylinder(iron,.302,.948,1.57,.027,.009,.027)
 box(brass,.032,1.64,1.57,.059,1.16,.842)
 lamp(0xffe8ba,.069,2.23,1.57,.054,.024,.796)
 rail(iron,[.112,.96,1.57],[.112,1.17,1.57],.019)
 rail(iron,[.112,1.17,1.57],[.26,1.17,1.57],.019)
 box(iron,1.185,1.12,2.468,.627,.025,.021)
 box(sage,1.19,.862,2.439,.473,.561,.047)
 for(const y of [.622,.64,.68])box(linen,1.19,y,2.412,.472,.01,.009)
 cylinder(pine,.237,1.104,1.865,.038,.163,.038)
 cylinder(brass,.237,1.2,1.865,.018,.036,.018)
 box(brass,.237,1.227,1.84,.022,.018,.068)
 box(milk,.117,.44,2.288,.216,.85,.401)
 soft(milk,.401,.269,2.279,.59,.381,.401)
 soft(milk,.426,.473,2.279,.564,.05,.41)
 for(const [x,z] of [[2.6,1.3],[4.4,1.3],[6.6,1.3],[.81,1.2],[1.39,4.47],[6.45,3.2]]){
  cylinder(iron,x,2.968,z,.078,.062,.078)
  lamp(0xfff5d5,x,2.934,z,.109,.014,.109)
 }
 return {views,reflect(pos){tv(pos);mirror(pos)},labels:['Прихожая','Гостиная','Кухня','Спальня','Санузел','У окна','Вход','Эркер'],outlook,
  lights:[[2.6,1.26],[5.65,1.11],[.8,1.35],[1.43,4.23],[3.8,4],[6.57,3.5],[1.25,6.25],[3.92,6.36],[6.2,6.16]]}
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
 return {material,refresh}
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
 function curtain(x,z,side){
  grid(cloth,0xede1c9,88,24,(u,v)=>{
   const a=u*10*pi+.37*Math.sin(v*4+u*3)
   const fold=Math.sin(a)
   return [x+side*(u-.5)*(.36+.13*v),2.775-v*(2.72+.018*fold),z+.056*fold+.012*Math.cos(a*2)+.025*v*v,.73-.27*fold]
  })
 }
 function cover(bedX,head,color,start,width,height,drop){
  grid(cloth,color,Math.ceil(width*48),100,(u,v)=>{
   const t=v*2-1,side=Math.sign(t),k=Math.abs(t)
   const absolute=start+u*width
   const fold=Math.sin(absolute*17+t*3)+.43*Math.cos(absolute*34-t*5)+.23*Math.sin(absolute*59+t)
   const edge=Math.max(0,(k-.71)/.29)
   const r=Math.min(edge*2,1)*pi/2
   const span=Math.min(k/.71,1)*.698+(.083+(color===0xbb6543 ? .022 : 0))*Math.sin(r)+edge*fold*.012
   return [bedX+side*span,height+.014*fold+.008*Math.cos(13*t+8*absolute)-.092*(1-Math.cos(r))-drop*Math.max(0,edge*2-1),
    head+absolute+.014*Math.sin(t*6+absolute*5),.93+.066*fold-.22*edge]
  })
 }
 function leaf(x,y,z,r,a,i){
  const len=r*(1.25+.58*Math.sin(i*7)),lift=Math.sin(i*8)*.72
  grid(leaves,[0x315636,0x56814d,0x749445,0x426b39][i%4],6,10,(u,v)=>{
   const t=u*2-1,w=Math.sin(pi*v)**.72*r*.29,span=v*len
   return [x+span*Math.cos(a)-t*w*Math.sin(a),y+r*(.54*Math.sin(v*pi)+lift*v)+Math.abs(t)*w*.42,z+span*Math.sin(a)+t*w*Math.cos(a),t===0?1.42:.72+.35*v]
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
 return {soft,catBed,curtain,leaf,cover,finish,occluders}
}
