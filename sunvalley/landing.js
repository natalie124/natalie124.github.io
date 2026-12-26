// Коридор и лестничный узел общие для вестибюля и жилого этажа.
// Начало X под осью окна лестницы. Положительная Z направлена во двор.
function buildLanding({flats,up,door,box,cylinder,lamp,rail,panel,text,iron,brass,cream,oak,pine,coal,rock}){
 const pi=Math.PI,axis=14.96,base=up?0:-3.24,wall=.91
 const left=-axis,right=flats.find(f=>f.extension).left-axis
 const core=flats[1].right-axis,edge=flats[7].left-axis,shaft=core-1.56
 const views=[
  [-2.18,1.54,-.69,-1.27,1.37,1.24,91],
  [-1.12,1.5,.05,-10.52,1.41,0,74],
  [.71,1.5,.07,6.62,1.46,0,74],
  [1.14,1.54,5.31,0,1.37,7.75,73],
  [-2.87,1.52,-.75,shaft+.78,1.37,.91,76]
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
  const s=f.street?-1:1,x=f.doorX-axis,n=f.number-(up?0:8)
  if(f.extension){
   door(n,f.entry-wall,1,right,true)
   views[f.view]=[right-1.63,1.36,0,right,1.21,wall-f.entry,72]
  }else{
   door(n,x,s,wall)
   views[f.view]=[x-s*.31,1.33,-s*.54,x-s*.13,1.18,s*.89,91]
  }
 }
 // Лифт открывается непосредственно в коридор.
 const lift=shaft+.78
 box(iron,lift,1.5,z(.999),1.56,3,.18)
 for(const s of [-1,1]){
  box(0x969993,lift+s*.257,1.11,z(.904),.506,2.22,.049)
  box(brass,lift+s*.535,1.12,z(.87),.023,2.24,.06)
  for(let j=0;j<3;j++)box(oak,lift+s*(.589+j*.076),1.5,z(.868),.05,3,.083)
 }
 box(brass,lift,2.24,z(.869),1.09,.025,.062)
 box(coal,lift,2.53,z(.88),.55,.226,.075)
 panel(lift,2.53,z(.837),.5,.2,pi,c=>text(c,up?'▲  2':'▲  1',.25,.102,.134,'#fff0b2','Arial'))
 box(iron,lift+.665,1.22,z(.808),.152,.355,.04)
 lamp(0xffdc92,lift+.665,1.22,z(.784),.072,.074,.012)
 // Два встречных марша. Справа остаётся проход к входной двери и окну.
 const back=up?7.75:4.55,span=back-wall
 const split=.68,aisle=split+.04,spanX=split-.04-core
 const flight=(spanX-.05)/2,center=core+spanX/2
 const low=up?-3.12:0,height=6.12-low
 box(cream,edge+.06,1.5,z(wall+span/2),.12,3,span)
 if(up)box(cream,core-.06,1.5,z(6.15),.12,3,3.2)
 for(const [x,w] of [[core-.06,.12],[split,.08]])
  box(cream,x,low+height/2,z(2.73),w,height,3.64)
 box(cream,center,low+height/2,z(4.49),spanX,height,.12)
 box(cream,center,6.18,z(2.73),spanX,.12,3.64)
 const passage=edge-aisle
 box(cream,aisle+passage/2,-.055,z(wall+span/2),passage,.11,span)
 box(cream,aisle+passage/2,3.064,z(wall+span/2),passage,.128,span)
 for(const s of up?[1,-1]:[1]){
  box(rock,center,s*1.56-.089,z(3.93),spanX,.178,1)
  const ends=[]
  for(const direction of [s,-s]){
   const x=center-direction*(flight+.05)/2
   const post=center-direction*.06
   const rise=i=>s*.156*(direction===s?i+1:20-i)
   for(let i=0;i<10;i++){
    const h=rise(i),v=z(1.036+i*.252)
    box(rock,x,h-.12,v,flight,.24,.254)
    box(0xd0c6b6,x,h-.022,v,flight,.044,.256)
    box(iron,x,h+.001,v-direction*.098,flight-.04,.003,.018)
    box(iron,post,h+.46,v,.032,.92,.032)
   }
   const end=[post,rise(9)+.92,z(3.304)]
   rail(oak,[post,rise(0)+.92,z(1.036)],end,.037)
   ends.push(end)
  }
  rail(oak,...ends,.037)
 }
 if(!up)box(pine,center+(flight+.05)/2,1.5,z(1),flight,3,.18)
 box(pine,aisle+.009,1.61,z(1.34),.018,1.21,.438)
 panel(aisle+.02,1.61,z(1.34),.438,1.21,pi/2,c=>{
  text(c,up?'02':'01',.219,.4,.282)
  text(c,up?'41 – 48':'33 – 40',.219,.81,.102)
 })
 for(let i=0;i<11;i++){
  const x=left+length*(i+.5)/11
  cylinder(iron,x,2.984,base,.119,.03,.119)
  lamp(0xffeaca,x,2.96,base,.144,.012,.144)
 }
 lights.push([1.19,z(2.68)],[-.81,z(2.47)])
 if(!up)return {lights}
 lights.push([0,6.37])
 box(cream,(core+aisle)/2,-.05,6.15,aisle-core,.1,3.2)
 box(cream,(core+aisle)/2,3.064,6.15,aisle-core,.128,3.2)
 box(cream,0,1.5,7.82,3.69,3,.14)
 for(const x of [-.77,0,.77])box(iron,x,1.47,7.678,.056,1.43,.1)
 for(const y of [.77,2.17])box(iron,0,y,7.68,1.6,.065,.1)
 box(oak,0,.733,7.61,1.8,.064,.38)
 const pane=panel(0,1.47,7.726,1.54,1.4,pi,c=>{
  const sky=c.createLinearGradient(0,0,0,1.4)
  for(const [t,col] of [[0,'#9bcce2'],[.48,'#f3e7c6'],[1,'#7b9768']])sky.addColorStop(t,col)
  c.fillStyle=sky;c.fillRect(0,0,1.54,1.4)
  for(let j=0;j<115;j++){c.fillStyle='#fff8e366';c.fillRect(0,j*.012,1.54,.003)}
 })
 return {window:pane.material,lights,views,labels:['Площадка','41–45','46–48','Окно','Лифт',...flats.map(f=>'№ '+f.number)]}
}
