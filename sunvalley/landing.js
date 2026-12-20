// Второй этаж, подъезд № 2. Ось X вдоль коридора, окно со стороны двора.
function buildLanding({room,lift,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock}){
 const pi=Math.PI,wall=1.28
 const views=[
  [0,1.58,1.98,-.18,1.43,-2.6,73],
  [-2.84,1.55,.28,-9.4,1.39,0,73],
  [1.52,1.56,-.14,6.5,1.39,0,73],
  [-9.37,1.37,-.91,-10.08,1.15,1.08,65],
  [.16,1.55,1.21,-.04,1.3,4.44,65],
  [-1.09,1.54,.44,-1.61,1.43,-2.74,59]
 ]
 // Керамогранит с тёмной окантовкой по сторонам коридора.
 box(0x736658,-2.1,-.09,0,19.8,.13,2.6)
 box(cream,-2.1,3.065,0,19.8,.13,2.6)
 for(let i=0;i<24;i++){
  const x=-12+(i+.5)*.825
  for(let j=-1;j<=1;j++)box([0xc9bfad,0xc0b5a2,0xc6bcae][(i+j+3)%3],x,-.016,.74*j,.821,.032,.736)
  for(const s of [-1,1])box(0x70685e,x,-.016,s*1.201,.821,.032,.177)
 }
 function wallRun(a,b,s){
  const x=(a+b)/2,w=b-a
  box(cream,x,1.5,s*(wall+.07),w,3,.14)
  box(iron,x,.061,s*1.263,w,.122,.04)
  box(iron,x,2.944,s*1.222,w,.111,.119)
  lamp(0xffdfa2,x,2.881,s*1.243,w,.017,.037)
 }
 wallRun(-12,-3.4,-1);wallRun(3.4,7.8,-1)
 wallRun(-12,-1.4,1);wallRun(1.4,7.8,1)
 for(const [x,s] of [[-12,1],[7.8,-1]]){
  box(pine,x,1.5,0,.12,3,2.68)
  for(let j=-6;j<=6;j++)box(oak,x+s*.1,1.5,j*.156,.075,3,.065)
  box(brass,x+s*.173,1.58,0,.08,1.72,1.2)
  panel(x+s*.218,1.58,0,1.14,1.66,s*pi/2,c=>{
   c.fillStyle='#e9d8b6';c.fillRect(0,0,1.14,1.66)
   c.fillStyle='#cf884b';c.beginPath();c.arc(.71,.49,.25,0,pi*2);c.fill()
   for(let k=0;k<4;k++){
    c.fillStyle=['#aaa384','#788663','#426456','#244740'][k]
    c.beginPath();c.moveTo(0,1.66)
    for(let i=0;i<=80;i++)c.lineTo(i/70,.8+k*.193+.116*Math.cos(i*.076+k*2+s))
    c.lineTo(1.14,1.66);c.fill()
   }
  })
 }
 // Один лист орехового шпона для всех полотен. Рисунок волокон изгибается вокруг сучков.
 const veneer=document.createElement('canvas')
 veneer.width=512;veneer.height=1024
 const ctx=veneer.getContext('2d')
 let seed=41
 function random(){
  seed=seed*16807%2147483647
  return seed/2147483647
 }
 ctx.fillStyle='#986745';ctx.fillRect(0,0,512,1024)
 const knots=[[93,372,21],[297,727,32],[441,143,15],[212,88,11]]
 for(let i=0;i<2500;i++){
  const x=random()*530-9
  ctx.strokeStyle=random()<.48?'#452514':'#e6ad72'
  ctx.globalAlpha=.035+random()*.13
  ctx.lineWidth=i<120?5+random()*14:.32+random()*.95
  ctx.beginPath()
  for(let y=0;y<=1024;y+=8){
   let u=x+2*Math.sin(y*.012+x*.04)+Math.sin(y*.033+x*.11)+random()*.65
   for(const [cx,cy,r] of knots){
    const dx=(x-cx)/r,dy=(y-cy)/(r*4)
    u+=r*dx/(.18+dx*dx+dy*dy)
   }
   ctx.lineTo(u,y)
  }
  ctx.stroke()
 }
 ctx.globalAlpha=1
 const shade=ctx.createLinearGradient(0,0,0,1024)
 shade.addColorStop(0,'#28180fb0');shade.addColorStop(.026,'#ffcf7d33')
 shade.addColorStop(.27,'#00000000');shade.addColorStop(.86,'#0000000a');shade.addColorStop(1,'#170e0880')
 ctx.fillStyle=shade;ctx.fillRect(0,0,512,1024)
 const map=new T.CanvasTexture(veneer)
 map.encoding=T.sRGBEncoding;map.anisotropy=4
 const leaves=new T.InstancedMesh(new T.BoxGeometry(1.04,2.145,.064),new T.MeshPhongMaterial({map,shininess:24,specular:0x16110c}),8)
 room.add(leaves)
 function door(number,x,s){
  const signX=x-s*.79,lock=x-s*.425
  const face=(color,X,y,z,r,d)=>rail(color,[X,y,s*z],[X,y,s*(z-d)],r)
  box(iron,x,1.146,s*1.206,1.25,2.292,.152)
  box(0x111516,x,1.117,s*1.123,1.125,2.234,.031)
  leaves.setMatrixAt(number-41,new T.Matrix4().makeTranslation(x,1.108,s*1.083))
  leaves.setColorAt(number-41,new T.Color(number%2?0xfff8ed:0xe3dddb).convertSRGBToLinear())
  box(iron,x,.017,s*1.076,1.115,.034,.162)
  box(0x968677,x,.035,s*1.025,1.076,.008,.055)
  for(let i=0;i<5;i++)box(i%2?oak:0x946449,signX+(i-2)*.062,1.14,s*1.184,.045,2.28,.14)
  // Узкая рифлёная вставка со стороны петель, латунный кант.
  box(0x382518,x+s*.372,1.108,s*1.049,.245,2.14,.009)
  for(let i=0;i<10;i++)box(i%2?0x815337:0x77492e,x+s*(.264+i*.024),1.108,s*1.041,.018,2.14,.014)
  box(brass,x+s*.246,1.108,s*1.044,.009,2.14,.018)
  for(const y of [.26,1.61,1.93]){
   cylinder(iron,x+s*.53,y,s*1.056,.016,.126,.016)
   cylinder(brass,x+s*.53,y,s*1.056,.017,.009,.017)
  }
  // Глазок, броненакладка цилиндра, розетка и рычаг с возвратом к полотну.
  face(brass,x,1.56,1.053,.018,.01)
  face(coal,x,1.56,1.044,.012,.006)
  face(0x89a5ac,x,1.56,1.039,.006,.003)
  for(const y of [.928,1.062]){
   face(coal,lock,y,1.054,.036,.014)
   face(brass,lock,y,1.041,.029,.007)
  }
  face(iron,lock,.928,1.035,.018,.004)
  face(0xb09b75,lock,.928,1.032,.011,.004)
  box(coal,lock,.928,s*1.026,.004,.014,.004)
  face(brass,lock,1.062,1.036,.016,.061)
  box(brass,lock+s*.067,1.062,s*.976,.16,.025,.026)
  box(0x483328,lock+s*.072,1.062,s*.962,.113,.014,.006)
  box(brass,lock+s*.14,1.062,s*.99,.018,.025,.032)
  box(pine,signX,1.58,s*1.087,.324,.306,.084)
  panel(signX,1.58,s*1.038,.32,.29,s>0?pi:0,c=>{
   c.strokeStyle='#c49a62';c.lineWidth=.004;c.strokeRect(.012,.01,.296,.27)
   text(c,String(number),.16,.153,.166)
  })
  box(coal,signX,1.25,s*1.082,.078,.124,.074)
  face(brass,signX,1.237,1.047,.023,.009)
  face(iron,signX,1.237,1.039,.017,.005)
  lamp(0xffe5ad,signX,1.279,s*1.041,.022,.005,.011)
  box(iron,x,2.343,s*1.178,.97,.07,.16)
  lamp(0xffe5af,x,2.303,s*1.167,.9,.014,.068)
  if(number%3!==0){
   box(0x443e35,x,.008,s*.727,.883,.016,.547)
   box(number%2?0x967552:0x526352,x,.018,s*.727,.833,.008,.502)
   for(let j=-1;j<=1;j++)box(0x403e33,x,.023,s*.727+j*.062,.67,.004,.015)
  }
 }
 for(const args of [[41,-10.26,1],[42,-6.52,1],[43,-10.54,-1],[44,-7.41,-1],[45,-4.52,-1],[46,5.98,-1],[47,6.6,1],[48,3.19,1]])door(...args)
 // Ниша лифта, лестница вверх и спуск к первому этажу.
 lift(2)
 box(cream,-3.457,1.5,-2.18,.116,3,1.82)
 box(cream,-1.59,3.074,-2.18,3.64,.14,1.83)
 box(rock,-1.59,-.064,-2.18,3.64,.12,1.79)
 box(pine,.18,1.31,-3.47,.13,6.2,4.41)
 box(cream,3.44,1.31,-3.47,.14,6.2,4.41)
 box(cream,1.82,1.31,-5.71,3.31,6.2,.13)
 box(cream,1.82,4.39,-3.47,3.31,.14,4.41)
 for(const s of [-1,1]){
  box(rock,1.81,s*1.56-.09,-4.853,3.16,.18,1.575)
  for(let j=0;j<10;j++){
   const x=s>0?1.026:2.598,h=s*(j+1)*.156,z=-1.42-j*.28
   box(rock,x,h-.118,z,1.56,.236,.286)
   box(0xd0c6b6,x,h-.026,z,1.57,.052,.292)
   box(iron,x,h+.001,z+.103,1.505,.003,.017)
   for(const dx of [-.715,.715])box(iron,x+dx,h+.456,z,.035,.912,.035)
  }
  // За площадкой марш разворачивается к соседнему этажу.
  for(let j=0;j<10;j++){
   const x=s>0?2.598:1.026,z=-3.94+j*.28,y=s*(1.56+(j+1)*.156)
   box(rock,x,y-.124,z,1.56,.248,.28)
   box(iron,x-s*.715,y+.46,z,.032,.92,.032)
  }
  rail(oak,[s>0?1.883:1.741,.92+s*1.716,-3.94],[s>0?1.883:1.741,.92+s*3.12,-1.42],.038)
  for(const x of s>0?[.311,1.741]:[1.883,3.313])
   rail(oak,[x,x<.5?1.076:.92,x<.5?-1.42:-1.14],[x,.92+s*1.56,-3.94],.038)
 }
 box(iron,1.826,.46,-1.15,.21,.92,.053)
 box(cream,1.82,3.73,-1.259,3.27,1.46,.11)
 box(cream,1.82,-1.12,-1.259,3.27,1.89,.11)
 box(pine,.185,1.5,-1.289,.67,3,.153)
 panel(.185,1.65,-1.203,.66,1.46,0,c=>{
  text(c,'02',.33,.42,.442);text(c,'Э Т А Ж',.33,.772,.072,'#fff1d7','Arial')
  text(c,'41 – 48',.33,1.128,.123)
 })

 // Окно над входным козырьком, с полупрозрачной рулонной шторой.
 box(rock,0,-.07,2.93,2.85,.134,3.29)
 box(cream,0,3.074,2.93,2.85,.14,3.29)
 for(const s of [-1,1]){
  box(cream,s*1.46,1.5,2.94,.12,3,3.32)
  box(cream,s*1.108,1.5,4.57,.705,3,.16)
  box(iron,s*.754,1.47,4.459,.08,1.48,.122)
 }
 box(cream,0,.39,4.563,1.53,.78,.18)
 box(cream,0,2.57,4.563,1.53,.86,.18)
 for(const y of [.8,2.132])box(iron,0,y,4.46,1.56,.076,.124)
 box(iron,0,1.46,4.454,.048,1.32,.089)
 box(oak,0,.77,4.36,1.815,.079,.39)
 const pane=panel(0,1.47,4.511,1.5,1.38,pi,c=>{
  const sky=c.createLinearGradient(0,0,0,1.38)
  for(const [t,col] of [[0,'#9bcce2'],[.48,'#f3e7c6'],[1,'#7b9768']])sky.addColorStop(t,col)
  c.fillStyle=sky;c.fillRect(0,0,1.5,1.38)
  for(let i=0;i<24;i++){
   const x=.72+.82*Math.cos(i*8),y=1.21+.26*Math.sin(i*4)
   const g=c.createRadialGradient(x,y,0,x,y,.32)
   g.addColorStop(0,'#42663f80');g.addColorStop(1,'#42663f00')
   c.fillStyle=g;c.fillRect(0,0,1.5,1.38)
  }
  c.fillStyle='#fff8e366';c.fillRect(0,0,1.5,1.38)
  for(let j=0;j<115;j++)c.fillRect(0,j*.012,1.5,.003)
 })
 box(rock,0,2.194,4.34,1.75,.105,.147)
 box(pine,0,.387,4.425,1.44,.529,.091)
 panel(0,.39,4.373,1.28,.42,pi,c=>{
  text(c,'Ясень',.64,.15,.202)
  text(c,'С О Л Н Е Ч Н А Я   Д О Л И Н А',.64,.335,.052,'#ebdab8','Arial')
 })
 for(let i=-5;i<=3;i++){
  const x=i*2.12
  cylinder(iron,x,2.984,0,.121,.035,.121)
  lamp(0xffeaca,x,2.96,0,.151,.013,.151)
 }
 return {window:pane.material,lights:[[-10,0],[-6,0],[-2,-.38],[1.63,-2.51],[.15,3.12],[4,0],[7,0]],
  views,labels:['Площадка','41–45','46–48','Дверь 41','Окно','Лифт']}
}
