// Общие модели. Размеры и координаты в метрах, ось Y направлена вверх.
// Один комплект ресурсов на активную квартиру. Геометрия попадает в общие партии комнаты.
// В flatNN.js выбираем модели в аргументах furnishNN и задаём их расстановку.
// Например, bookcase(.17,5.712) ставит стеллаж вдоль левой стены.
// Цвет sage берётся из plan.accent. Для отдельной квартиры можно передать другой цвет.
// Для новой модели добавьте функцию и включите её в список в конце файла.
function createInterior({
 room,part,leaf,cover,shade,glow,box,cylinder,lamp,rail,panel,soft,pillow,lookingGlass,
 pi,iron,brass,cream,oak,pine,coal,rock,milk,sage,linen,clay,walnut
},plan){

 // Посуда, растения, графика и свет
 // Полая керамика с закруглённой кромкой. Поверхность внутри ниже бортика.
 const vessel=part(new T.LatheGeometry([[0,0],[.79,0],[.86,.055],[1,.96],[.985,1],[.916,1],[.9,.96],[.84,.7]].map(([r,h])=>new T.Vector2(r,h)),32))
 const drinks=[]
 function cup(color,x,y,z,r,h,handle=false){
  vessel(color,x,y,z,r,h,r)
  drinks.push(new T.Matrix4().makeScale(r*.9,1,r*.9).setPosition(x,y+h*.883,z))
  if(handle)part(new T.TorusGeometry(.029,.006,6,16))(color,x+r+.001,y+.05,z,1,1,1)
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

 // Книги и полки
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

 // Мебель и кухня
 function wardrobe(left,count,color,z=0){
  for(let i=0;i<count;i++){
   const x=left+.28+i*.56
   box(walnut,x,1.47,z+.29,.56,2.94,.58)
   box(color,x,1.49,z+.593,.555,2.88,.036)
   box(brass,x+(i%2?-.217:.217),1.18,z+.628,.014,.45,.03)
  }
 }
 function doubleBed(x,accent,z=2.74){
  box(iron,x,.058,z+1.2,1.24,.116,1.88)
  box(walnut,x,.28,z+1.2,1.55,.36,2.13)
  soft(accent,x,.735,z+.094,1.584,1.23,.18)
  soft(milk,x,.54,z+1.2,1.51,.23,2.08)
  soft(linen,x,.648,z+1.47,1.49,.132,1.54)
  cover(x,z,milk,.695,1.55,.765,.27)
  cover(x,z,accent,1.68,.43,.794,.34,.027)
  for(const d of [-1,1])pillow(milk,x+d*.37,z+.46,d)
 }
 function kitchen(start,count,color,width=plan.width){
  if(!plan.endKitchen)return runKitchen(start,count,color,width,box,cylinder,lamp,rail,pot)
  // Поворот гарнитура на 90° вдоль задней стены торцевой кухни.
  const turn=fn=>(c,x,y,z,w,h,d,rz=0)=>fn(c,z,y,-x,w,h,d,rz,pi/2)
  const point=([x,y,z])=>[z,y,-x]
  runKitchen(start,count,color,plan.extension,turn(box),turn(cylinder),turn(lamp),
   (c,a,b,r)=>rail(c,point(a),point(b),r),(x,y,z,r)=>pot(z,y,-x,r))
 }
 function runKitchen(start,count,color,width,box,cylinder,lamp,rail,pot){
  const x=width-.33,z=start+count*.29
  const laundry=plan.laundry==='kitchen'
  if(laundry){
   washer(width-.63,start+1.45,-1,.016)
   for(const [a,b] of [[0,1.14],[1.76,count*.58]])box(iron,x,.074,start+(a+b)/2,.55,.148,b-a)
  }else box(iron,x,.074,z,.55,.148,count*.58)
  box(milk,x,.916,z,.66,.061,count*.58)
  for(let i=0;i<count;i++){
   const v=start+.29+i*.58
   if(!laundry||i!==2){
    const trim=laundry&&Math.abs(i-2)===1?.021:0
    const center=v+(i-2)*trim/2
    box(color,x,.499,center,.602,.774,.575-trim)
    box(brass,x-.322,.802,center,.028,.018,.25)
   }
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
 // По умолчанию фасад обращён по −X. Для каждой дверцы заданы высота центра и размер по вертикали.
 function fridge(x,z,front,{
  body=walnut,w=.68,h=2.28,d=.675,door=.04,inset=.017,offset=(w+door)/2,
  handles=false,across=false,direction=-1,panels=[[.39,.66],[1.5,1.52]]
 }={}){
  const piece=across?(c,u,v,t,a,b,l)=>box(c,x+t-z,v,z+x-u,l,b,a):box
  piece(body,x,h/2,z,w,h,d)
  const face=x+direction*offset
  for(const [y,height] of panels){
   piece(front,face,y,z,door,height,d-inset)
   if(handles)piece(brass,face+direction*.03,y,z-.26,.023,height*.48,.024)
  }
 }
 function roundTable(x,z,r,{
  top=.774,thickness=.054,post=.073,foot=.305,base=.045,leg=iron,
  bottom=.026,center=.382,height=.73,taper=post
 }={}){
  cylinder(oak,x,top,z,r,thickness,r)
  cylinder(leg,x,center,z,post,height,taper)
  cylinder(leg,x,bottom,z,foot,base,foot)
 }

 // Санузел
 function shower(){
  box(milk,.816,.067,.522,1.6,.102,.89)
  rail(brass,[.76,.53,.13],[.76,2.3,.13],.024)
  rail(brass,[.76,2.3,.13],[.76,2.3,.52],.023)
  cylinder(iron,.76,2.28,.52,.16,.046,.16)
  for(const x of [.03,.865])box(iron,x,1.15,1,.025,2.29,.023)
  box(iron,.446,2.29,1,.867,.025,.025)
  const glass=new T.Mesh(new T.PlaneGeometry(.83,2.19),new T.MeshBasicMaterial({color:0x9acccc,transparent:true,opacity:.25,side:T.DoubleSide}))
  glass.position.set(.45+(plan.bathX||0),1.19,1);room.add(glass)
 }
 function pedalBin(x,z,color=sage){
  cylinder(iron,x,.038,z,.112,.04,.112)
  cylinder(milk,x,.182,z,.115,.26,.115)
  cylinder(iron,x,.314,z,.116,.011,.116)
  cylinder(color,x,.328,z,.12,.021,.12)
  box(brass,x,.044,z-.129,.08,.016,.059)
 }
 // Узкая машина под столешницей. Слив раковины отведён за корпус.
 function washer(x,z,dir,base){
  const plate=(c,d,y,u,w,h,t)=>box(c,x+dir*d,base+y,z+dir*u,t,h,w)
  const disc=(c,d,y,u,r,t)=>cylinder(c,x+dir*d,base+y,z+dir*u,r,t,r,pi/2)
  plate(coal,-.239,.034,0,.564,.068,.425)
  plate(0xebeae5,-.222,.431,0,.594,.778,.444)
  plate(0xc6c9c8,.002,.683,0,.588,.006,.004)
  plate(0xd1d4d3,.005,.752,-.192,.171,.107,.011)
  plate(milk,.014,.782,-.192,.15,.018,.012)
  disc(iron,.012,.753,-.017,.052,.024)
  disc(0xe4e5e1,.028,.753,-.017,.044,.014)
  plate(iron,.037,.785,-.017,.004,.019,.005)
  plate(iron,.008,.752,.163,.196,.078,.017)
  for(let k=0;k<3;k++)plate(0x95d5cf,.018,.752,.114+k*.042,.023,.008,.004)
  disc(0xb6babc,.012,.375,0,.228,.025)
  disc(iron,.033,.375,0,.216,.023)
  disc(0x121e23,.048,.375,0,.173,.009)
  disc(0x34464c,.054,.375,0,.149,.006)
  disc(0x1c292f,.058,.361,.009,.128,.004)
  plate(0x858c8e,.051,.375,.196,.022,.113,.018)
 }
 function bathTub(){
  // Экран со стороны лейки, вход через свободную половину борта.
  const screen=new T.Mesh(new T.PlaneGeometry(.796,1.59),
   new T.MeshBasicMaterial({color:0x90bfc4,transparent:true,opacity:.21,depthWrite:false,side:T.DoubleSide}))
  screen.position.set(.432,1.37,.84)
  room.add(screen)
  for(const x of [.033,.831])box(iron,x,1.37,.84,.019,1.62,.025)
  for(const y of [.569,2.171])box(iron,.432,y,.84,.815,.014,.024)
  for(const y of [.79,1.94])box(brass,.052,y,.84,.073,.092,.04)
  const center=.816
  box(milk,center,.082,.484,1.58,.127,.788)
  for(const d of [-1,1]){
   box(milk,center+d*.745,.34,.484,.091,.452,.78)
   box(milk,center,.34,.484+d*.349,1.405,.452,.082)
  }
  box(linen,center,.304,.88,1.564,.49,.015)
  cylinder(iron,1.372,.15,.484,.036,.008,.036)
  for(const x of [1.24,1.42])rail(iron,[x,.76,.065],[x,.76,.16],.028)
  rail(brass,[1.19,.76,.16],[1.47,.76,.16],.039)
  rail(brass,[1.33,.76,.16],[1.33,.76,.362],.021)
  rail(brass,[1.33,.76,.362],[1.33,.706,.362],.021)
  for(const y of [.84,2.12])rail(iron,[.365,y,.068],[.365,y,.14],.026)
  rail(iron,[.365,.76,.13],[.365,2.29,.13],.019)
  rail(iron,[.365,2.29,.13],[.365,2.29,.47],.019)
  cylinder(iron,.365,2.26,.47,.136,.038,.136)
 }
 function washstand(){
  if(plan.laundry==='bath'){
   washer(.52,1.57,1,.02)
   for(const d of [-1,1])box(oak,.279,.437,1.57+d*.353,.51,.84,.079)
  }else box(oak,.273,.61,1.57,.511,.529,.846)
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
  cylinder(pine,.121,1.11,1.804,.036,.163,.036)
  cylinder(brass,.121,1.204,1.804,.018,.036,.018)
  box(brass,.121,1.227,1.781,.022,.018,.068)
 }
 function toilet(){
  box(milk,.117,.44,2.288,.216,.85,.401)
  soft(milk,.401,.269,2.279,.59,.381,.401)
  soft(milk,.426,.473,2.279,.564,.05,.41)
 }
 function bathroom(){
  // Общая облицовка и узлы подключения.
  for(let i=0;i<4;i++)for(let j=0;j<6;j++)
   box((i+j)%2?rock:0xb3a899,.205+i*.41,.009,.213+j*.43,.406,.017,.426)
  for(let i=0;i<13;i++)for(let j=0;j<6;j++)box([sage,0x799488,0x728d82][(i*7+j)%3],.065+i*.124,.25+j*.5,.042,.122,.497,.065)
  for(let j=0;j<5;j++)for(let i=0;i<4;i++)box((i+j)%2?0xdacfbf:0xe1d7c6,.01,.3+j*.6,.32+i*.64,.019,.597,.636)
  if(plan.tub)bathTub()
  else shower()
  pedalBin(1.46,2.34)
  washstand()
  box(iron,1.185,1.12,2.468,.627,.025,.021)
  box(sage,1.19,.862,2.439,.473,.561,.047)
  for(const y of [.622,.64,.68])box(linen,1.19,y,2.412,.472,.01,.009)
  toilet()
 }

 // Для питомцев
 function litterTray(tray,z,color=sage){
  box(pine,tray,.009,z+.101,.8,.018,.735)
  box(color,tray,.045,z,.68,.054,.47)
  box(0xc7b69c,tray,.081,z,.64,.031,.43)
  box(color,tray,.119,z-.225,.68,.16,.02)
  for(const d of [-1,1]){
   box(color,tray+d*.33,.119,z,.02,.16,.44)
   box(color,tray+d*.249,.119,z+.225,.182,.16,.02)
  }
  box(color,tray,.076,z+.225,.316,.076,.02)
 }
 function feedingMat(matX,matZ,matColor=sage){
  soft(pine,matX,.007,matZ,.367,.014,.744)
  soft(matColor,matX,.014,matZ,.345,.009,.721)
  const bowl=part(new T.LatheGeometry([[0,0],[.083,0],[.091,.005],[.104,.054],[.103,.059],
   [.099,.061],[.095,.058],[.087,.027],[.078,.014],[0,.014]].map(([r,h])=>new T.Vector2(r,h)),40))
  for(const side of [-1,1]){
   const z=matZ+side*.184
   bowl(side<0?milk:clay,matX,.018,z,1,1,1)
   cylinder(pine,matX,.022,z,.087,.006,.087)
  }
  // Блики на воде и гранулы корма.
  cylinder(0x76aaa9,matX,.061,matZ-.184,.091,.005,.091)
  const glint=part(new T.TorusGeometry(.073,.0015,4,24,1.58).rotateX(-pi/2))
  glint(0xc3e2da,matX,.064,matZ-.184,1,1,1,0,-.6)
  cylinder(0x63371e,matX,.048,matZ+.184,.086,.029,.086)
  const kibble=part(new T.IcosahedronGeometry(1))
  for(let i=0;i<82;i++){
   const a=i*2.4,r=.079*Math.sqrt(i/82)
   kibble([0x844326,0xa65729,0xbd7944,0x784022][i%4],matX+r*Math.cos(a),
    .064+.014*(1-i/82),matZ+.184+r*Math.sin(a),.009,.007,.009,a,a*2)
  }
  // Маленький след лапки посередине коврика.
  cylinder(milk,matX-.012,.019,matZ,.023,.002,.023)
  for(let i=-1.5;i<2;i++)cylinder(milk,matX+.023-i*i*.008,.019,matZ+i*.021,.009,.002,.009)
 }

 // Гостиная и спальня
 function sofa(x,z,color=sage){
  box(walnut,x,.174,z,.86,.24,2.43)
  soft(color,x+.01,.365,z,.92,.31,2.45)
  soft(pine,x+.34,.674,z,.238,.764,2.39)
  for(let j=-1;j<=1;j++){
   soft(0x79968a,x-.1,.523,z+j*.708,.738,.17,.695)
   soft(color,x+.17,.824,z+j*.708,.255,.61,.695,-.16)
  }
  for(const d of [-1,1]){
   soft(color,x-.01,.572,z+d*1.16,.93,.49,.173)
   soft(d>0?clay:linen,x-.1,.812,z+d*.83,.274,.46,.447,-.27)
  }
 }
 function twoSeatSofa(x,z,trim=0xc5af94){
  box(walnut,x,.197,z,.83,.189,2.247)
  soft(trim,x-.263,.647,z,.296,.79,2.222)
  for(const d of [-1,1]){
   for(const a of [-1,1])box(iron,x+a*.328,.063,z+d*.992,.052,.126,.052)
   soft(linen,x+.086,.388,z+d*.488,.75,.279,.963)
   soft(0xe8dac6,x-.054,.769,z+d*.483,.252,.593,.939,.163)
   soft(trim,x+.023,.523,z+d*1.042,.908,.518,.151)
   soft(d<0?sage:0xb87746,x+.162,.699,z+d*.727,.249,.392,.414,.32)
  }
 }
 function armchair(x,z,color=0xdbac72,yaw=0){
  const cushion=(c,X,y,Z,w,h,d)=>soft(c,x+(X-x)*Math.cos(yaw)+(Z-z)*Math.sin(yaw),y,
   z-(X-x)*Math.sin(yaw)+(Z-z)*Math.cos(yaw),w,h,d,0,yaw)
  cushion(color,x,.303,z,.816,.54,.733)
  cushion(0xe9c391,x,.531,z-.052,.655,.188,.624)
  cushion(color,x,.785,z+.266,.801,.835,.213)
  for(const d of [-1,1])cushion(color,x+.348*d,.574,z-.03,.135,.365,.644)
  cushion(sage,x,.784,z+.094,.489,.372,.158,.08)
 }
 function floorLamp(x,z,color=linen){
  cylinder(iron,x,.021,z,.157,.042,.157)
  rail(brass,[x,0,z],[x,1.657,z],.014)
  cylinder(color,x,1.583,z,.188,.308,.188)
  lamp(0xffde9c,x,1.426,z,.19,.01,.19)
 }
 function tieredPendant(x,z){
  rail(brass,[x,3,z],[x,1.896,z],.009)
  for(let j=0;j<5;j++)cylinder(j%2?oak:walnut,x,2.078-j*.047,z,.107+j*.044,.034,.107+j*.044)
  lamp(0xffe1a6,x,1.858,z,.267,.031,.267)
 }
 function lowBed(bedX,head,accent=clay){
  const bed=(color,z,y,dx,length,h,w,tilt=0)=>
   soft(color,bedX+dx,y,head+z,length,h,w,tilt,-pi/2)
  bed(pine,.125,.705,0,.236,1.364,1.575)
  bed(walnut,1.252,.268,0,2.09,.39,1.548)
  bed(milk,1.25,.535,0,2.08,.239,1.5)
  bed(linen,1.53,.643,0,1.55,.13,1.466)
  cover(bedX,head,0xe8dac1,.76,.956,.772,.22)
  cover(bedX,head,0xe8dac1,2.21,.12,.772,.22)
  cover(bedX,head,accent,1.66,.587,.787,.29,.022)
  for(const d of [-1,1]){
   pillow(milk,bedX+d*.37,head+.515,d)
   pendant(bedX+d*.579,head+.22,1.74,.108)
  }
 }
 function sideWardrobe(x,z,color=sage){
  box(walnut,x,1.477,z,.578,2.954,1.024)
  box(iron,x+.291,.046,z,.021,.092,1.016)
  for(const d of [-1,1]){
   const face=x+.337+d*.025
   box(color,face,1.52,z+d*.243,.038,2.848,.536)
   box(brass,face+.02,1.27,z+d*.42,.006,.32,.028)
   box(iron,face+.024,1.27,z+d*.42,.005,.299,.018)
   for(const y of [.099,2.946])box(iron,face,y,z,.045,.016,1.024)
  }
 }
 function bookcase(x,z){
  let title=0
  for(const d of [-1,1])box(walnut,x-.003,1.217,z+d*.513,.33,2.434,.036)
  for(let j=0;j<=6;j++){
   const h=.086+j*.387
   box(oak,x,h,z,.331,.039,.99)
   if(j===6)break
   // На двух полках оставлены места для цветка и стопки альбомов.
   const base=h+.0195,limit=j===2||j===4?.002:.476
   let edge=-.474
   for(let k=0;k<26;k++){
    const id=29*j+k,w=.021+.003*((id*17+j)%11)
    const height=.192+.012*((id*7+j)%10),depth=.145+height*.23
    const lean=edge+w+.115>limit && j%2 ? -.21 : 0
    if(edge+w+Math.abs(lean)*height>limit)break
    const span=w*Math.cos(lean)-height*Math.sin(lean)
    const y=base+(height*Math.cos(lean)-w*Math.sin(lean))/2
    const printed=k%4===1 && title<32
    book(printed?title++:id,x+.01+.013*Math.cos(id*4),y,z+edge+span/2,w,height,depth,pi/2,lean,printed)
    edge+=span+.002
    if(lean)break
   }
   if(j===2)pot(x+.015,base,z+.239,.073)
   if(j===4)for(let i=0;i<5;i++)
    book(title++,x+.005,base+.022+i*.044,z+.228,.044,.33-i*.018,.21-i*.006,pi/2+.043*Math.sin(i*4),pi/2)

  }
 }
 function openBook(x,y,z){
  for(const d of [-1,1]){
   box(walnut,x+d*.102,y,z,.208,.021,.261,d*.127)
   box(milk,x+d*.101,y+.018,z,.201,.026,.25,d*.127)
   for(let i=0;i<14;i++)box(0x967457,x+d*.102,y+.033,z-.101+i*.015,.143,.002,.003,d*.127)
  }
  // Лента выходит из сгиба и свисает через край сиденья.
  box(clay,x,y+.02,z-.118,.012,.002,.219)
  box(clay,x,y,z-.237,.012,.046,.002,0,0,.48)
  box(clay,x,y-.021,z-.258,.012,.002,.024)
  box(clay,x,y-.072,z-.27,.012,.104,.002)
 }

 // Рабочие места и техника
 function laptop(desk,y,z){
  const alloy=0xb8baba
  box(alloy,desk,y+.009,z,.345,.018,.232)
  box(iron,desk,y+.019,z+.036,.316,.003,.126)
  for(let j=0;j<6;j++)for(let i=0;i<14;i++)
   box(coal,desk+(i-6.5)*.022,y+.022,z-.014+j*.02,.019,.004,.017)
  box(rock,desk,y+.019,z-.069,.117,.002,.066)
  box(alloy,desk,y+.122,z+.133,.345,.216,.009,0,0,.21)
  box(coal,desk,y+.122,z+.128,.34,.211,.005,0,0,.21)
  const screen=panel(desk,y+.122,z+.124,.328,.194,pi,c=>{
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
 }
 function wideLaptop(x,y,z){
  box(iron,x,y+.012,z,.29,.024,.429)
  box(iron,x+.164,y+.168,z,.018,.305,.429)
  panel(x+.154,y+.164,z,.395,.244,-pi/2,c=>{
   c.fillStyle='#253b47';c.fillRect(0,0,.395,.244)
   for(let i=0;i<11;i++){
    c.fillStyle=['#e9b55b','#fef1c9','#8dc9ce'][i%3]
    c.fillRect(.022+i%3*.019,.021+i*.019,.102+(i*7%5)*.041,.006)
   }
  })
  for(let j=0;j<5;j++)for(let i=0;i<13;i++)box(0x171e21,x+.105-j*.027,y+.027,z-.175+i*.029,.022,.006,.025)
 }
 function desktopPC(x,y,z){
  box(iron,x,y+.137,z+.064,.055,.279,.055)
  box(iron,x,y+.014,z+.029,.315,.025,.144)
  box(coal,x,y+.374,z,.77,.462,.051)
  panel(x,y+.375,z-.029,.732,.419,pi,c=>{
   const g=c.createLinearGradient(0,0,.6,.4);g.addColorStop(0,'#39526b');g.addColorStop(1,'#152337')
   c.fillStyle=g;c.fillRect(0,0,.732,.419)
   for(let i=0;i<15;i++){
    c.fillStyle=['#d99780','#acd9d5','#e3c699'][i%3]
    c.fillRect(.044+i%4*.019,.034+i*.023,.08+(i*7%11)*.03,.007)
   }
  })
  box(iron,x,y+.016,z-.281,.432,.029,.154)
  for(let i=0;i<5;i++)box(0x575f68,x,y+.034,z-.336+i*.027,.412,.008,.021)
 }
 function recordCabinet(x,player){
  for(const a of [-1,1])for(const d of [-1,1])box(iron,x+a*.163,.054,player+d*.512,.031,.108,.031)
  box(walnut,x,.128,player,.42,.057,1.18)
  box(oak,x,.601,player,.438,.058,1.2)
  for(const d of [-1,0,1])box(walnut,x,.366,player+d*.57,.42,.43,.038)
  const sleeves=[sage,iron,linen,0xb86342,0xe7be7f]
  for(let j=0;j<33;j++)box(sleeves[(j*j+3*j+Math.floor(j/4))%5],x+.004,.344,player-.514+j*.031+(j>=16?.053:0),.363,.37,.026)
  box(coal,x+.007,.672,player,.337,.082,.455)
  cylinder(brass,x-.112,.729,player+.16,.024,.039,.024)
  box(iron,x+.038,.746,player+.072,.022,.029,.042)
  for(let i=0;i<3;i++)cylinder(brass,x+.156,.719,player+.16-i*.031,.009,.017,.009)
  cylinder(iron,x+.006,.718,player-.04,.144,.019,.144)
  cylinder(0xc48752,x+.006,.731,player-.04,.044,.01,.044)
  cylinder(brass,x+.006,.74,player-.04,.006,.013,.006)
  rail(brass,[x-.112,.747,player+.16],[x+.038,.748,player+.072],.007)
  panel(x-.224,1.48,player,.635,.635,pi/2,c=>{
   c.fillStyle='#251f21';c.fillRect(0,0,.635,.635)
   c.fillStyle='#f4deae';c.fillRect(.019,.019,.597,.597)
   c.fillStyle='#c25c37';c.beginPath();c.arc(.418,.237,.143,0,2*pi);c.fill()
   for(let i=0;i<12;i++){
    c.strokeStyle=i<6?'#3e5848':'#252329';c.lineWidth=.013
    c.beginPath();c.moveTo(.055,.122+.02*i)
    c.bezierCurveTo(.365,.133+i*.02,.222,.56-i*.02,.579,.55-i*.02);c.stroke()
   }
  })
  for(const d of [-1,1]){
   const v=player+d*.398
   box(walnut,x-.029,.809,v,.237,.354,.225)
   box(coal,x+.099,.809,v,.024,.342,.211)
   for(const [y,r] of [[.758,.073],[.912,.034]]){
    cylinder(iron,x+.114,y,v,r,.017,r,pi/2)
    cylinder(0x141514,x+.125,y,v,r*.47,.016,r*.47,pi/2)
   }
  }
 }
 // Пастельный пейзаж на холсте и на небольшом этюде у окна.
 function landscape(x,y,z,w,h,angle,evening){
  panel(x,y,z,w,h,angle,c=>{
   c.scale(w,h)
   c.fillStyle='#664735';c.fillRect(0,0,1,1)
   c.fillStyle='#fff3d6';c.fillRect(.016,.019,.968,.962)
   c.translate(.063,.074);c.scale(.874,.852)
   const sky=c.createLinearGradient(0,0,0,.73)
   sky.addColorStop(0,evening?'#84678b':'#94afbd');sky.addColorStop(1,'#ffe2ad')
   c.fillStyle=sky;c.fillRect(0,0,1,1)
   c.fillStyle='#fff2be';c.beginPath();c.arc(.685,.37,.108,0,Math.PI*2);c.fill()
   for(let j=0;j<4;j++){
    c.fillStyle=['#bd8b87','#917087','#594e69','#363d54'][j]
    c.beginPath();c.moveTo(0,1)
    for(let i=0;i<=104;i++){
     const t=i/104
     c.lineTo(t,.512+.12*j+.105*Math.sin(6*t+j*3)+.016*Math.sin(t*26+j))
    }
    c.lineTo(1,1);c.fill()
   }
  })
 }
 function easel(x,y,z){
  for(const d of [-1,1])rail(walnut,[x+d*.229,y,z],[x+d*.061,y+.728,z],.017)
  rail(walnut,[x,y,z+.188],[x,y+.672,z],.017)
  box(walnut,x,y+.134,z-.028,.549,.031,.109)
  box(linen,x,y+.405,z-.039,.434,.513,.038)
  landscape(x,y+.405,z-.062,.434,.513,Math.PI,false)
 }
 function paintBrushes(x,y,z){
  vessel(milk,x,y,z,.068,.161,.068)
  cylinder(0x584333,x,y+.12,z,.058,.005,.058)
  for(let i=0;i<6;i++){
   const dx=(i-2.5)*.026,tip=y+.31+.051*Math.sin(8*i)
   rail(walnut,[x,y+.077,z],[x+dx,tip,z+.02*Math.cos(i)],.006)
   cylinder(iron,x+dx,tip,z+.02*Math.cos(i),.01,.044,.01)
   cylinder(i%2?sage:walnut,x+dx,tip+.041,z+.02*Math.cos(i),.009,.041,.009)
  }
 }

 // Дополнительные варианты мебели
 function banquette(x,z,color=sage){
  box(walnut,x,.192,z,.55,.38,1.729)
  soft(color,x+.021,.443,z,.557,.141,1.733)
  soft(color,x-.197,.758,z,.178,.766,1.738)
  for(const d of [-1,1])soft(d<0?milk:linen,x-.032,.694,z+d*.556,.206,.403,.409,.177)
 }
 function vanity(x,z,color=sage){
  box(oak,x,.767,z,.505,.066,1.242)
  for(const d of [-1,1])box(walnut,x-.003,.372,z+d*.556,.421,.745,.048)
  box(color,x-.002,.672,z,.459,.119,1.055)
  box(brass,x+.244,.68,z,.028,.023,.189)
  box(brass,x-.226,1.416,z-.096,.052,.991,.812)
  const reflect=lookingGlass(x-.197,1.416,z-.096,.77,.946,0xeee5db,256)
  cylinder(walnut,x+.502,.21,z-.046,.174,.42,.197)
  cylinder(color,x+.502,.455,z-.046,.226,.104,.226)
  pot(x-.001,.801,z+.434,.081)
  for(let i=0;i<3;i++){
   const u=x-.065+i*.08,h=.121+.041*Math.sin(i*3.8)
   cylinder([clay,milk,sage][i],u,.8+h/2,z-.428,.032,h,.032)
   cylinder(brass,u,.817+h,z-.428,.021,.034,.021)
  }
  return reflect
 }
 function windowDesk(desk,z,width,depth){
  box(oak,desk,.728,z,width,.044,depth)
  for(const side of [-1,1]){
   const x=desk+side*(width/2-.055)
   box(walnut,x,.653,z+depth/2-.042,.068,.106,.056)
   box(iron,x,.353,z-depth/2+.045,.036,.706,.036)
   box(iron,x,.688,z,.036,.036,depth-.054)
  }
 }
 function deskChair(chair,seat,color=sage){
  for(const d of [-1,1]){
   for(const f of [-1,1])rail(walnut,[chair+d*.213,.01,seat+f*.203],[chair+d*.162,.427,seat+f*.155],.021)
   rail(walnut,[chair+d*.17,.411,seat-.177],[chair+d*.17,.848,seat-.245],.018)
  }
  soft(color,chair,.445,seat,.492,.096,.451)
  soft(pine,chair,.763,seat-.238,.5,.345,.093)
 }
 function officeDesk(x,z){
  box(walnut,x,.743,z,1.594,.052,.708)
  for(const d of [-1,1])for(const f of [-1,1])box(iron,x+d*.72,.359,z+f*.276,.037,.718,.037)
 }
 function mediaUnit(x,z){
  box(iron,x,.082,z,.271,.157,1.96)
  box(walnut,x,.332,z,.392,.415,2.14)
  for(let j=-1;j<=1;j++)box(oak,x+.201,.332,z+j*.701,.026,.38,.69)
  box(coal,x-.136,1.37,z,.09,1.024,1.848)
  box(0x253235,x-.086,1.37,z,.014,.97,1.795)
 }
 function stoneKitchen(wall,start,color=pine){
  for(let j=0;j<5;j++){
   const z=start+.295+j*.59
   box(color,wall-.34,.475,z,.65,.85,.579)
   if(j!==1)box(brass,wall-.682,.799,z,.042,.022,.265)
   box(oak,wall-.21,2.14,z,.422,1.21,.583)
   box(walnut,wall-.447,1.565,z,.053,.021,.53)
   lamp(0xffe7a2,wall-.379,1.526,z,.076,.014,.57)
  }
  for(let i=0;i<22;i++)for(let j=0;j<3;j++)
   box([0xd0c6b1,0xded4c1,0xd5c8b9][(i+j*2)%3],wall-.016,1.062+j*.187,start+.065+i*.134,.038,.183,.13)
  box(iron,wall-.31,.032,start+1.475,.45,.064,2.94)
  box(rock,wall-.35,.935,start+1.475,.692,.078,2.978)
  box(iron,wall-.34,.98,start+2.565,.44,.024,.55)
  cylinder(rock,wall-.34,.996,start+2.565,.048,.006,.048)
  cylinder(coal,wall-.34,1.001,start+2.565,.036,.005,.036)
  for(const d of [-1,1]){
   box(rock,wall-.34+d*.22,.998,start+2.565,.024,.04,.58)
   box(rock,wall-.34,.998,start+2.565+d*.28,.44,.04,.024)
  }
  rail(iron,[wall-.13,.98,start+2.575],[wall-.13,1.29,start+2.575],.021)
  rail(iron,[wall-.13,1.29,start+2.575],[wall-.36,1.29,start+2.575],.02)
  cylinder(iron,wall-.36,1.26,start+2.575,.021,.087,.021)
  box(coal,wall-.38,.98,start+.845,.53,.023,.66)
  for(const x of [wall-.51,wall-.26])for(const z of [start+.705,start+.985])cylinder(iron,x,.994,z,.1,.008,.1)
  box(coal,wall-.676,.51,start+.845,.049,.58,.55)
  box(brass,wall-.72,.715,start+.845,.06,.032,.46)
  for(let i=0;i<3;i++){
   const z=start+1.285+i*.158,h=.194+.038*i
   cylinder([linen,0xbb825c,sage][i],wall-.169,.977+h*.5,z,.063,h,.063)
   cylinder(walnut,wall-.169,.985+h,z,.066,.025,.066)
  }
  pot(wall-.34,.983,start+1.835,.113)
 }
 function flaredTable(x,z){
  cylinder(walnut,x,.38,z,.093,.73,.19)
  cylinder(oak,x,.772,z,.496,.069,.496)
 }
 function plate(x,y,z,r,h=.018,color=milk){
  cylinder(color,x,y,z,r,h,r)
 }

 // Столы, скамьи и стулья
 function squareChair(x,z,d,color=sage){
  for(const a of [-1,1])for(const b of [-1,1])box(walnut,x+a*.17,.23,z+b*.16,.038,.46,.038)
  soft(color,x,.47,z,.462,.1,.454)
  soft(color,x,.72,z+d*.21,.451,.547,.097)
 }
 function sideChair(seat,z,d,color){
  for(const u of [-1,1])for(const v of [-1,1])
   rail(walnut,[seat+u*.194,0,z+v*.204],[seat+u*.166,.448,z+v*.17],.018)
  soft(color,seat,.461,z,.48,.102,.461)
  soft(sage,seat+d*.212,.711,z,.09,.51,.46)
 }
 function artistDesk(x,z){
  box(oak,x,.745,z,1.461,.053,.747)
  for(const d of [-1,1]){
   box(walnut,x+d*.66,.361,z-.311,.047,.722,.046)
   box(walnut,x+d*.66,.66,z+.297,.046,.121,.046)
  }
 }
 function tripodStool(x,z,color=sage){
  cylinder(color,x,.467,z,.228,.092,.228)
  for(let i=0;i<3;i++){
   const a=i*2*Math.PI/3
   rail(oak,[x+.2*Math.cos(a),.013,z+.2*Math.sin(a)],[x+.142*Math.cos(a),.436,z+.142*Math.sin(a)],.017)
  }
 }
 function diningSofa(x,z,color=sage){
  box(walnut,x,.19,z,.76,.34,1.93)
  soft(color,x-.265,.76,z,.25,1.06,1.98)
  for(const d of [-1,1]){
   soft(color,x+.1,.431,z+d*.47,.66,.195,.93)
   soft(d>0?linen:clay,x-.06,.752,z+d*.63,.254,.46,.469,0,d*.12)
  }
 }
 function paddedStool(x,v,color=clay){
  for(const a of [-1,1])for(const b of [-1,1])
   rail(walnut,[x+.18*a,0,v+.18*b],[x+.124*a,.45,v+.124*b],.022)
  cylinder(oak,x,.433,v,.211,.049,.211)
  soft(color,x,.49,v,.421,.088,.421)
 }
 function sideDesk(x,z,color=pine){
  box(oak,x,.742,z,.65,.052,1.465)
  for(const d of [-1,1]){
   box(iron,x-.015,.366,z+d*.636,.524,.715,.046)
   for(const b of [-1,1])rail(walnut,[x-.667+d*.194,0,z+.032+b*.21],[x-.667+d*.151,.424,z+.032+b*.164],.018)
  }
  soft(color,x-.667,.46,z+.032,.511,.117,.518)
  soft(color,x-.902,.734,z+.032,.104,.568,.491)
 }
 function readingSeat(x,z,color=sage){
  soft(color,x,.671,z,1.723,.141,.641)
  soft(linen,x-.644,.942,z+.055,.323,.439,.481,0,.164)
  soft(clay,x+.638,.937,z+.15,.413,.416,.235,0,-.267)
 }
 function slattedTable(x,v){
  box(oak,x,.752,v,1.292,.061,.753)
  for(const u of [x-.593,x+.514]){
   for(let k=-3;k<=3;k++)box(walnut,u,.361,v+k*.073,.06,.722,.046)
   box(iron,u,.024,v,.087,.048,.533)
  }
 }
 function diningTable(x,z){
  box(walnut,x,.757,z,.892,.071,1.55)
  for(const d of [-1,1]){
   for(const f of [-1,1]){
    box(iron,x+d*.355,.365,z+f*.695,.047,.73,.047)
   }
  }
 }
 function coffeeTable(x,z){
  cylinder(walnut,x,.411,z,.37,.052,.37)
  cylinder(iron,x,.207,z,.22,.39,.22)
 }
 function ribbedTable(x,z,radiusX=.327){
  const scale=radiusX/.327
  for(let i=0;i<32;i++){
   const a=i*pi/16
   cylinder(i%2?walnut:0x986740,x+.167*scale*Math.cos(a),.236,z+.167*Math.sin(a),.012,.389,.012)
  }
  cylinder(walnut,x,.232,z,.17*scale,.406,.17)
  cylinder(oak,x,.465,z,radiusX,.062,.327)
 }
 // Заполняем буферы по фактическому числу предметов.
 function finishItems(){
  printSpines()
  if(!drinks.length)return
  const tea=new T.InstancedMesh(new T.CircleGeometry(1,40).rotateX(-pi/2),
   new T.MeshPhongMaterial({color:new T.Color(0x883604).convertSRGBToLinear(),specular:0x070504,shininess:95}),drinks.length)
  room.add(tea)
  drinks.forEach((matrix,i)=>tea.setMatrixAt(i,matrix))
 }
 return {
  // Мебель
  wardrobe,sideWardrobe,bookcase,shelf,vanity,doubleBed,lowBed,readingSeat,
  sofa,twoSeatSofa,diningSofa,banquette,armchair,chair,squareChair,sideChair,
  deskChair,tripodStool,paddedStool,roundTable,diningTable,slattedTable,
  flaredTable,coffeeTable,ribbedTable,artistDesk,windowDesk,officeDesk,sideDesk,
  // Кухня и техника
  kitchen,stoneKitchen,fridge,laptop,wideLaptop,desktopPC,mediaUnit,recordCabinet,
  // Санузел
  bathroom,washer,bathTub,shower,pedalBin,washstand,toilet,
  // Освещение, декор и питомцы
  pendant,floorLamp,tieredPendant,plate,cup,pot,art,landscape,rug,book,openBook,
  easel,paintBrushes,litterTray,feedingMat,
  finishItems
 }
}
