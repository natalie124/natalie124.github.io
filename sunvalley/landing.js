// Коридор и лестничный узел общие для вестибюля и жилого этажа.
// Начало X под осью окна лестницы. Положительная Z направлена во двор.
function buildLanding({flats,door,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock}){
 const {level,number:first}=flats[0],up=level>1,last=level===4
 const {axis,split:divider,depth,run,windowWidth,bench}=yasenLanding(flats)
 const pi=Math.PI,base=up?0:-3.24,wall=.91
 const left=-axis,right=flats.find(f=>f.extension).left-axis
 const core=flats[1].right-axis,edge=flats[7].left-axis,shaft=core-1.56
 const views=[
  [-2.18,1.54,-.69,-1.27,1.37,1.24,91],
  [-1.12,1.5,.05,-10.52,1.41,0,74],
  [.71,1.5,.07,6.62,1.46,0,74],
  [1.29,1.53,4.78,-.42,1.08,6.84,80],
  [-2.87,1.52,-.75,shaft+.78,1.721,.91,76]
 ]
 const lights=[-12.62,-8.54,-4.39,-.52,3.1,6.39].map(x=>[x,base])
 const z=v=>base+v
 const length=right-left,mid=(left+right)/2
 box(cream,mid,3.066,base,length,.132,1.88)
 box(rock,mid,-.067,base,length,.1,1.86)
 for(let i=0;i<27;i++)for(const s of [-1,1])
  box((i+s)%2?0xc6bcae:0xcac0af,left+length*(i+.5)/27,-.012,z(s*.455),length/27-.005,.024,.906)
 for(const [a,b,s] of [[left,right,-1],[left,shaft,1],[edge,right,1]]){
  const x=(a+b)/2,w=b-a
  box(cream,x,1.5,z(s*.98),w,3,.14)
  box(iron,x,.055,z(s*.894),w,.11,.031)
  box(iron,x,2.94,z(s*.86),w,.12,.1)
  lamp(0xffe1b8,x,2.87,z(s*.85),w,.016,.038)
 }
 for(const x of [left,right])box(pine,x+Math.sign(x)*.06,1.5,base,.12,3,1.89)
 for(let j=-5;j<=5;j++)box(oak,left+.04,1.5,z(j*.154),.075,3,.064)
 panel(left+.084,1.54,base,1.04,1.45,pi/2,c=>{
  c.fillStyle='#dfcfb2';c.fillRect(0,0,1.04,1.45)
  c.fillStyle='#c0804b';c.beginPath();c.arc(.68,.39,.19,0,2*pi);c.fill()
  for(let i=0;i<4;i++){
   c.fillStyle=['#aaa384','#788663','#426456','#244740'][i]
   for(let j=0;j<104;j++)c.fillRect(j/100,.65+.19*i+.09*Math.cos(j*.067+i*2),.012,1)
  }
 })
 for(const f of flats){
  const s=f.street?-1:1,x=f.doorX-axis,n=f.number
  if(f.extension){
   door(n,f.entry-wall,1,right,true)
   views[f.view]=[right-1.63,1.36,base,right,1.21,z(wall-f.entry-.43),72]
  }else{
   door(n,x,s,wall)
   views[f.view]=[x-s*.31,1.33,z(-s*.54),x-s*.458,1.18,z(s*.89),91]
  }
 }
 // Лифт открывается непосредственно в коридор.
 const lift=shaft+.78,portalBack=1.089
 box(iron,lift,1.5,z(portalBack-.09),1.56,3,.18)
 for(const s of [-1,1]){
  box(0x969993,lift+s*.257,1.11,z(.904),.506,2.22,.049)
  box(brass,lift+s*.535,1.12,z(.87),.023,2.24,.06)
  for(let j=0;j<3;j++)box(oak,lift+s*(.589+j*.076),1.5,z(.868),.05,3,.083)
 }
 box(brass,lift,2.24,z(.869),1.09,.025,.062)
 box(coal,lift,2.53,z(.88),.55,.226,.075)
 panel(lift,2.53,z(.837),.5,.2,pi,c=>text(c,(last?'▼  ':'▲  ')+level,.25,.102,.134,'#fff0b2','Arial'))
 box(iron,lift+.665,1.22,z(.808),.152,.355,.04)
 lamp(0xffdc92,lift+.665,1.22,z(.784),.072,.074,.012)
 // Два встречных марша. Справа остаётся проход к входной двери и окну.
 const back=up?7.75:4.55,span=back-wall
 const split=divider-axis,aisle=split+.04,spanX=split-.04-core
 const flight=(spanX-.05)/2,center=core+spanX/2
 const low=up?-3.12:0,height=(last?3:6.12)-low
 box(cream,edge+.06,1.5,z(wall+span/2),.12,3,span)
 const endWall=wall+depth,midZ=wall+depth/2
 if(up)box(cream,core-.06,1.5,z((back+endWall)/2),.12,3,back-endWall)
 // Боковая стена начинается за порталом, чтобы их торцы не накладывались.
 box(cream,core-.06,low+height/2,z((portalBack+endWall)/2),.12,height,endWall-portalBack)
 for(const y of last?[-1.56]:up?[4.56,-1.56]:[4.56])
  box(cream,core-.06,y,z((wall+portalBack)/2),.12,3.12,portalBack-wall)
 // На первом этаже за стеной тамбур. Выше открываем лестницу к свету.
 const top=up?0:6.12
 box(cream,split,(low+top)/2,z(midZ),.08,top-low,depth)
 box(cream,center,(low+top)/2,z(endWall-.06),spanX,top-low,.12)
 if(up){
  function guard(x,a,u,b,y){
   const count=Math.ceil(Math.hypot(u-x,b-a)/.114)
   for(let j=0;j<count;j++)box(iron,x+(u-x)*j/count,y+.52,a+(b-a)*j/count,.021,1.04,.021)
   rail(oak,[x,y+1.04,a],[u,y+1.04,b],.035)
  }
  guard(split,wall,split,endWall,0)
  guard(split,endWall,core,endWall,0)
  if(last){
   // На верхнем этаже остаются только спуск и ограждение открытого торца.
   guard(core,wall,center,wall,0)
   box(iron,center,.52,wall,.032,1.04,.032)
  }else{
   guard(core,endWall-.15,split-.066,endWall-.15,1.56)
   guard(split-.066,endWall-.15,split-.066,wall+run,1.56)
  }
 }
 box(cream,center+(last?.04:0),last?3.06:6.18,z(midZ),spanX+(last?.08:0),.12,depth)
 const passage=edge-aisle
 box(cream,aisle+passage/2,up ? -.072 : -.055,z(wall+span/2),passage,.11,span)
 box(cream,aisle+passage/2,3.064,z(wall+span/2),passage,.128,span)
 for(const s of last?[-1]:up?[1,-1]:[1]){
  const turn=depth-run-.12
  box(rock,center,s*1.56-.089,z(wall+run+turn/2),spanX,.178,turn)
  const ends=[]
  for(const direction of [s,-s]){
   const x=center-direction*(flight+.05)/2
   const post=center-direction*.06
   const rise=i=>s*.156*(direction===s?i+1:20-i)
   for(let i=0;i<10;i++){
    const h=rise(i),v=z(wall+(i+.5)*run/10)
    box(rock,x,h-.131,v,flight,.174,run/10)
    box(0xd0c6b6,x,h-.022,v,flight,.044,run/10)
    box(iron,x,h+.002,v-direction*.098,flight-.04,.004,.018)
    box(iron,post,h+.46,v,.032,.92,.032)
   }
   if(direction<0&&s>0&&up){
    const outer=split-.08
    for(let i=0;i<10;i++)box(iron,outer,rise(i)+.46,z(wall+(i+.5)*run/10),.032,.92,.032)
    rail(oak,[outer,rise(0)+.92,z(wall+run*.05)],[outer,rise(9)+.92,z(wall+run*.95)],.037)
   }
   const end=[post,rise(9)+.92,z(wall+run*.95)]
   rail(oak,[post,rise(0)+.92,z(wall+run*.05)],end,.037)
   ends.push(end)
  }
  rail(oak,...ends,.037)
 }
 if(!up)box(pine,center+(flight+.05)/2,1.5,z(1),flight,3,.18)
 box(pine,aisle+.009,up ? .54 : 1.61,z(1.34),.018,up ? .9 : 1.21,.438)
 panel(aisle+.023,up ? .54 : 1.61,z(1.34),.438,up ? .9 : 1.21,pi/2,c=>{
  if(up)c.scale(1,.9/1.21)
  text(c,'0'+level,.219,.4,.282)
  text(c,first+' – '+(first+7),.219,.81,.102)
 })
 for(let i=0;i<11;i++){
  const x=left+length*(i+.5)/11
  cylinder(iron,x,2.984,base,.119,.03,.119)
  lamp(0xffeaca,x,2.96,base,.144,.012,.144)
 }
 lights.push([1.19,z(2.68)],[-.81,z(2.47)])
 const labels=['Площадка',first+'–'+(first+4),(first+5)+'–'+(first+7),'Окно','Лифт']
 for(const f of flats)labels[f.view]='№ '+f.number
 if(!up)return {flats,level,lights,views,labels}
 lights.push([0,6.37])
 const rear=(endWall+back)/2
 box(cream,(core+aisle)/2,-.072,rear,aisle-core,.11,back-endWall)
 box(cream,(core+aisle)/2,3.064,rear,aisle-core,.128,back-endWall)
 // Та же плитка, что и в коридоре, без наложения на основание.
 function tileArea(x0,x1,z0,z1,n,m){
  const w=(x1-x0)/n,d=(z1-z0)/m
  for(let i=0;i<n;i++)for(let j=0;j<m;j++)
   box((i+j)%2?0xc6bcae:0xcac0af,x0+w*(i+.5),-.012,z0+d*(j+.5),w-.005,.024,d-.005)
 }
 tileArea(aisle,edge,wall,endWall,1,4)
 tileArea(core,edge,endWall,back,4,4)
 box(iron,edge-.015,.055,wall+span/2,.03,.11,span)
 box(iron,core+.015,.055,rear,.03,.11,back-endWall)
 box(iron,(edge+core)/2,.055,back-.015,edge-core,.11,.03)
 const x=bench.x-axis
 for(const d of [-1,1]){
  const v=bench.z+d*(bench.length/2-.16)
  box(iron,x,.027,v,.43,.054,.06)
  for(const side of [-1,1])box(iron,x+side*.184,.244,v,.046,.398,.06)
 }
 box(oak,x,.459,bench.z,bench.width,.066,bench.length)
 for(let i=0;i<3;i++)box(oak,core+.074,.58+i*.135,bench.z,.059,.119,bench.length)
 for(const d of [-1,1])box(iron,core+.036,.672,bench.z+d*.64,.036,.452,.05)
 box(cream,0,1.5,7.82,3.69,3,.14)
 for(const u of [-windowWidth/2,windowWidth/2])box(iron,u,1.47,7.678,.074,1.38,.12)
 for(const y of [.8145,2.1255])box(iron,0,y,7.68,windowWidth-.074,.069,.115)
 box(oak,0,.743,7.61,1.8,.074,.38)
 const pane=panel(0,1.47,7.726,windowWidth,1.38,pi,c=>{
  const sky=c.createLinearGradient(0,0,0,1.4)
  for(const [t,col] of [[0,'#9bcce2'],[.48,'#f3e7c6'],[1,'#7b9768']])sky.addColorStop(t,col)
  c.fillStyle=sky;c.fillRect(0,0,1.54,1.4)
  for(let j=0;j<115;j++){c.fillStyle='#fff8e366';c.fillRect(0,j*.012,1.54,.006)}
 })
 return {flats,level,window:pane.material,lights,views,labels}
}
