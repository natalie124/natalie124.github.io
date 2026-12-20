// Павильон напротив жилых корпусов, между кофейней и остановкой.
const officeViews=[
 ['Офис продаж',9,1.84,34,13.35,3.2,24.6,52],
 ['Макет квартала',9,1.03,36.42,10.33,2.22,34.18,55],
 ['Кот-риелтор',5.92,1.127,33.3,5.74,1.21,32.15,42]
]
const officePortrait=[[17,6,16.4],[9.52,3.14,33.18],[5.9,1.19,32.17]]

function buildOffice({item,block,unit,board,light,windows,tube,disk,bulb,spot}){
 const dark=0x263537,pine=0x204c42,oak=0xb37b4d,gold=0xc59552,ivory=0xefe2c8
 const oval=new T.SphereGeometry(1,12,9)
 const ball=(c,x,y,z,w,h=w,d=w,rot=0)=>item(oval,c,x,y,z,w,h,d,0,0,rot)
 const round=(c,x,y,z,r,h)=>item(tube,c,x,y,z,r,h,r)
 function sign(text,x,y,z,w,h,font){
  const canvas=document.createElement('canvas')
  canvas.width=1024;canvas.height=128
  const c=canvas.getContext('2d')
  c.fillStyle='#ffe6b5';c.textAlign='center';c.textBaseline='middle'
  c.font=font;c.fillText(text,512,67,989)
  const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
  const label=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}))
  label.position.set(x,y,z);label.rotation.y=Math.PI;scene.add(label)
 }
 block(dark,9,.01,36.52,10.3,.21,7.16)
 for(let i=0;i<35;i++)for(const s of [-1,1])board(i%3?0xb48c66:0xae835d,9+s*2.5,.129,33.1+i*.2,4.997,.038,.198)
 block(pine,9,1.8,39.94,10.1,3.5,.19)
 block(dark,9,3.74,36.17,11.32,.45,8.56)
 block(pine,9,3.73,31.863,11.24,.41,.07)
 sign('О Ф И С   П Р О Д А Ж',9,3.74,31.818,3.48,.385,'bold 88px Arial')
 for(let i=0;i<42;i++)for(const s of [-1,1])board(oak,9+s*2.795,3.477,32.07+i*.2,5.59,.082,.194)
 for(let i=-8;i<=8;i++)block(0x465355,9+i*.68,3.981,36.17,.032,.052,8.45)
 light(9,3.42,32.17,10.95,.025,.044)
 for(const s of [-1,1]){
  const x=9+s*4.95
  block(dark,x,1.77,36.46,.13,3.36,7)
  for(let j=0;j<35;j++)board(oak,x+s*.071,1.78,33.09+j*.198,.068,3.3,.139)
  for(let j=0;j<6;j++)board(oak,x-s*j*.112,1.77,32.865,.093,3.36,.21)
  for(let j=0;j<16;j++)board(oak,x-s*j*.118,1.78,39.78,.09,3.31,.13)
  for(const dx of [1,2.4,4.33])block(dark,9+s*dx,1.79,33,.082,3.36,.148)
  item(windows,0x8cb4b6,9+s*2.68,1.78,33,3.35,3.31,1)
  block(dark,9+s*2.68,.19,33,3.38,.15,.14)
  block(dark,9+s*.51,2.71,33,1.02,.088,.13)
  block(dark,9+s*.02,1.42,33,.04,2.56,.114)
  round(gold,9+s*.123,1.34,32.877,.023,1.08)
  for(const y of [.87,1.81])block(gold,9+s*.123,y,32.93,.035,.035,.124)
  spot(9+s*2.9,32.45,3.4,1.6,.124)
 }
 item(windows,0x92bbc0,9,1.78,33,2,3.31,1)
 block(dark,9,.121,32.955,2.06,.04,.165)
 sign('Солнечная долина',9,2.38,39.824,4.4,.62,'100px Georgia')
 light(9,3.32,39.61,6.3,.041,.055)
 // Стойка менеджера, кресло и ноутбук.
 unit(pine,9,.602,38.62,3.75,.89,.79)
 board(oak,9,1.084,38.62,3.9,.09,.9)
 for(let i=0;i<39;i++)board(oak,7.2+i*.094,.61,38.208,.062,.78,.072)
 light(9,1.015,38.18,3.72,.023,.031)
 unit(0x6c7773,8,1.14,38.58,.48,.024,.32)
 unit(dark,8,1.295,38.425,.48,.315,.022,0,.14)
 unit(0xc29468,9,1.18,39.35,.65,.79,.18)
 for(const x of [7,9,11]){
  round(dark,x,2.995,38.41,.012,.96)
  round(gold,x,2.55,38.41,.093,.15)
  item(bulb,ivory,x,2.37,38.41,.18,.18,.18)
 }
 function plant(x,y,z,r){
  round(0xb46e47,x,y+r*.63,z,r,r*1.26)
  round(0x453428,x,y+r*1.27,z,r*.94,.018)
  for(let j=0;j<11;j++){
   const a=j*2.4
   ball([0x42654a,0x698352,0x325644][j%3],x+r*.75*Math.cos(a),y+r*(2.2+j%3*.37),z+r*.68*Math.sin(a),r*.3,r*(1+j%4*.21),r*.31,-.65*Math.cos(a))
  }
 }
 for(const x of [4.75,13.25]){
  plant(x,.08,32.46,.39);plant(x,.15,39,.33)
 }
 plant(10.44,1.13,38.57,.135)
 // Диван с подушками, ковёр и журнальный столик.
 unit(0xcbb89a,12.14,.157,36.35,2.82,.015,3.98)
 unit(pine,13.15,.389,36.36,1,.4,3.1)
 unit(pine,13.55,.795,36.36,.26,.82,3.08)
 for(let j=-1;j<=1;j++){
  unit(0x618572,13.03,.619,36.36+j*.913,.857,.195,.9)
  unit(0x537765,13.38,.937,36.36+j*.913,.215,.637,.902,0,0,.145)
 }
 for(const s of [-1,1]){
  unit(pine,13.14,.66,36.36+s*1.465,1.04,.44,.17)
  ball(s<0?0xcc7948:ivory,13.09,.937,36.36+s*1.085,.151,.312,.296,.39)
 }
 round(dark,11.84,.38,36.36,.22,.44)
 item(disk,oak,11.84,.618,36.36,.575,.065,.575)
 unit(ivory,11.76,.68,36.32,.33,.044,.23,.21)
 plant(12.07,.65,36.53,.087)
 // Миниатюра квартала с дорожками, четырьмя корпусами и парком.
 unit(pine,9,.479,36.42,1.95,.65,1.68)
 light(9,.802,36.42,2.04,.032,1.76)
 board(oak,9,.87,36.42,2.27,.119,1.97)
 unit(0x80945a,9,.947,36.42,2.18,.038,1.88)
 for(const s of [-1,1]){
  unit(ivory,9+s*.44,.97,36.56,.064,.011,1.1)
  unit(ivory,9,.97,36.56+s*.45,.92,.011,.064)
  for(const turn of [0,Math.PI/2]){
   const x=9+Math.sin(turn)*s*.54,z=36.56+Math.cos(turn)*s*.54
   unit(s>0?0xc4a281:0xa68169,x,1.054,z,.65,.18,.206,turn)
   unit(dark,x,1.167,z,.691,.049,.239,turn)
   for(let j=0;j<4;j++){
    unit(ivory,x,1+j*.043,z,.662,.012,.213,turn)
    for(let k=-4;k<=4;k++){
     const u=k*.069
     unit((j+2*k)%5===0?0xeac685:0x485556,x+u*Math.cos(turn),.985+j*.043,z-u*Math.sin(turn),.039,.021,.216,turn)
    }
   }
  }
  unit(0x7e817d,9+s*.89,.969,36.56,.195,.008,1.34)
  for(let i=0;i<10;i++)unit(i%2?ivory:dark,9+s*.924,.99,36.02+i*.117,.082,.036,.048)
 }
 item(disk,0xe3b068,9,.982,36.56,.182,.024,.155)
 item(disk,0x368d89,9,.977,35.675,.23,.019,.11)
 for(let j=0;j<36;j++){
  const a=j*2.4
  ball(j%2?0x396847:0x69874c,9+.35*Math.cos(a),1.012,j<20?36.56+.35*Math.sin(a):35.69+.13*Math.sin(a),.037,.059,.033)
 }
 board(oak,6.28,.85,33.396,3.33,.106,.705)
 unit(pine,6.28,.482,33.48,3.27,.647,.52)
 plant(7.49,.91,33.45,.165)
 buildAgentCat()
}

// Кот на подоконнике. Все части, от кончика хвоста до усов, в одной сетке.
function buildAgentCat(){
 const V=T.Vector3,xyz=[],rgb=[],tri=[]
 const ginger=0xe48a43,rust=0xab4d23,milk=0xfff0cf,ink=0x241b22
 function add(g,color){
  const base=xyz.length/3,c=new T.Color(color).convertSRGBToLinear()
  const {position:p,normal:n}=g.attributes
  for(let i=0;i<p.count;i++){
   xyz.push(p.getX(i),p.getY(i),p.getZ(i))
   const shade=.92+.24*n.getY(i)-.16*n.getZ(i)
   rgb.push(c.r*shade,c.g*shade,c.b*shade)
  }
  for(const i of g.index.array)tri.push(base+i)
  g.dispose()
 }
 function oval(color,x,y,z,w,h,d,tilt=0){
  add(new T.SphereGeometry(1,18,12).scale(w,h,d).rotateZ(tilt).translate(x,y,z),color)
 }
 function arc(color,r,points){
  const curve=new T.CatmullRomCurve3(points.map(p=>new V(...p)))
  add(new T.TubeGeometry(curve,12,r,7),color)
 }
 oval(0x744a32,.035,.003,0,.23,.006,.133)
 oval(ginger,.034,.156,.051,.114,.158,.101,.28)
 oval(milk,0,.152,-.024,.076,.127,.067)
 arc(ginger,.026,[[.117,.079,.08],[.216,.04,.043],[.239,.032,-.065],[.182,.032,-.111],[.12,.032,-.105]])
 oval(milk,.114,.033,-.104,.036,.027,.027)
 for(const s of [-1,1]){
  oval(ginger,.026+s*.079,.087,.041,.065,.079,.088)
  oval(ginger,s*.046,.092,-.057,.032,.082,.033,-s*.08)
  oval(milk,s*.049,.032,-.075,.038,.028,.051)
  for(const dx of [-.011,.011])oval(0xd2ab8c,s*.049+dx,.025,-.124,.001,.009,.002)
 }
 oval(0x216553,0,.229,0,.094,.021,.087)
 oval(0xe6ad46,0,.206,-.096,.021,.021,.006)
 oval(0x80512a,0,.203,-.103,.009,.007,.0015)
 for(let i=-1;i<=1;i++)oval(0x80512a,i*.008,.215-.003*Math.abs(i),-.102,.0027,.003,.001)
 oval(ginger,0,.316,0,.137,.111,.107)
 for(const s of [-1,1]){
  for(const [c,z,r,h] of [[ginger,0,.067,.143],[0xe79b85,-.025,.045,.105]]){
   add(new T.ConeGeometry(r,h,15).scale(1,1,.67).rotateZ(-s*.31).translate(s*.094,.401,z),c)
  }
  for(const y of [.294,.315])arc(rust,.0045,[.73,.92,1.16,1.43].map(a=>{
   const h=y+.019*(a-.73),r=Math.sqrt(1-((h-.316)/.111)**2)
   return [s*.136*r*Math.sin(a),h,-.106*r*Math.cos(a)]
  }))
  oval(milk,s*.03,.277,-.089,.047,.033,.031)
  oval(ink,s*.052,.333,-.096,.029,.033,.013)
  oval(0x99b96b,s*.052,.332,-.101,.025,.028,.012)
  oval(ink,s*.051,.334,-.11,.014,.024,.007)
  oval(0xffffff,s*.051-.006,.345,-.117,.006,.006,.0025)
  for(let i=-1;i<=1;i++)arc(milk,.00085,[[s*.047,.278+i*.006,-.115],[s*.107,.28+i*.014,-.122],[s*.176,.277+i*.025,-.112]])
  arc(0x622f22,.0019,[[0,.278,-.117],[s*.012,.269,-.116],[s*.026,.272,-.12]])
 }
 for(let j=-1;j<=1;j++){
  const x=.029*j,r=Math.sqrt(1-(x/.137)**2)
  arc(rust,.006,[.64,.87,1.14,1.4,1.65,1.92].map(a=>[x,.316+.109*r*Math.sin(a),-.105*r*Math.cos(a)]))
 }
 oval(0x713b38,0,.292,-.119,.015,.009,.008)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 geo.setIndex(tri);geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true})
 mat.onBeforeCompile=shader=>{
  shader.uniforms.lamps=lamps
  shader.fragmentShader='uniform float lamps;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(.85,.64,.4)*(.24+lamps*.76);
  `)
 }
 const cat=new T.Mesh(geo,mat)
 cat.position.set(5.92,.904,33.305);cat.name='Кот-риелтор'
 cat.castShadow=true;scene.add(cat)
}
