// Проверка расстановки в метрах. Использует те же функции, что и 3D-тур.
const {context,flats,recorder,near,T}=require('./geometry-scene.cjs')
const assert=require('node:assert/strict')
const names={
  readingNook:'читальня',aquarium:'аквариум',piano:'пианино',wallTable:'пристенный стол',
  daybed:'тахта',kitchenette:'кухня студии',
  suitcases:'чемоданы',dollhouse:'кукольный домик',familySofa:'угловой диван',bunkBed:'двухъярусная кровать',cot:'кроватка',juniorBed:'детская кровать',
  houseBed:'детская кровать',headboardShelf:'изголовье с полками',sofaBed:'диван-кровать',platformBed:'подиум',credenza:'комод',plantStand:'этажерка',
  pedestalTable:'стол',trestle:'стол',workstation:'рабочее место',hangingPot:'кашпо',breakfast:'обеденная группа',cameraKit:'фотокамера',
  pocket:'полотно санузла',jamb:'стойка проёма',wall:'стена',curtain:'штора',pot:'горшок',catBed:'лежанка',litterTray:'лоток',feedingMat:'миски',
  wardrobe:'шкаф',hallRack:'обувница с вешалкой',sideWardrobe:'шкаф-купе',bookcase:'стеллаж',shelf:'полка',vanity:'туалетный столик',
  doubleBed:'кровать',lowBed:'кровать',readingSeat:'сиденье',sofa:'диван',twoSeatSofa:'диван',
  diningSofa:'кухонный диван',banquette:'банкетка',armchair:'кресло',chair:'стул',squareChair:'стул',
  sideChair:'стул',deskChair:'рабочее кресло',tripodStool:'табурет',paddedStool:'пуф',
  roundTable:'стол',diningTable:'стол',slattedTable:'стол',flaredTable:'стол',coffeeTable:'журнальный столик',
  ribbedTable:'журнальный столик',artistDesk:'стол художницы',windowDesk:'стол у окна',officeDesk:'рабочий стол',
  sideDesk:'рабочий стол',mediaUnit:'тумба ТВ',recordCabinet:'тумба проигрывателя',kitchen:'кухня',
  stoneKitchen:'кухня',fridge:'холодильник',bathroom:'сантехника',floorLamp:'торшер',chest:'сундуки'
}
function shape(id,x,y,z,w,h,d,angle=0,r=0) {
  return {id,x,z,lo:y-h/2,hi:y+h/2,a:w/2,b:d/2,c:Math.cos(angle),s:Math.sin(angle),r}
}
// Расстояние от точки до поверхности в плане. Для прямоугольника учитываем поворот.
function gap(p,x,z) {
  const dx=x-p.x,dz=z-p.z
  if(p.r) return Math.hypot(dx,dz)-p.r
  const u=Math.abs(dx*p.c+dz*p.s)-p.a,v=Math.abs(dz*p.c-dx*p.s)-p.b
  return u<=0||v<=0?Math.max(u,v):Math.hypot(u,v)
}
function overlap(p,q) {
  const y=Math.min(p.hi,q.hi)-Math.max(p.lo,q.lo)
  if(y<=0)return y
  if(q.r)return Math.min(y,q.r-gap(p,q.x,q.z))
  if(p.r)return Math.min(y,p.r-gap(q,p.x,p.z))
  const dx=q.x-p.x,dz=q.z-p.z
  const c=Math.abs(p.c*q.c+p.s*q.s),s=Math.abs(p.c*q.s-p.s*q.c)
  const axis=(u,v)=>Math.min(u.a+v.a*c+v.b*s-Math.abs(dx*u.c+dz*u.s),
    u.b+v.a*s+v.b*c-Math.abs(dz*u.c-dx*u.s))
  return Math.min(y,axis(p,q),axis(q,p))
}
function collect(f,onScene) {
  const tools=recorder(), groups=[],factory=context.createInterior
  let current
  function group(kind,args=[]) {
    const id={kind,args,parts:[],name:names[kind]}
    groups.push(id)
    return id
  }
  const pocket=group('pocket'),jamb=group('jamb'),wall=group('wall'),closet=group('wardrobe',[5.28,4]),bench=group('banquette'),chest=group('chest'),table=group('diningTable')
  const add=(id,...a)=>id.parts.push(shape(id,...a))
  // Группируем примитивы одной модели, чтобы не сравнивать стол со своими ножками.
  context.createInterior=(...args)=>{
    const items=factory(...args)
    for(const [key,fn] of Object.entries(items)) items[key]=(...params)=>{
      const saved=current
      current=names[key]?group(key,params):null
      try {
        if(key==='pot') {
          const [x,y,z,r]=params
          add(current,x,y+.55*r,z,r*2,1.1*r,r*2,0,r)
        }
        return fn(...params)
      } finally {current=saved}
    }
    return items
  }
  tools.curtain=(x,z,side,k=1,drop=2.72)=>add(group('curtain'),x,2.775-drop/2,z,.46*k,drop,.106)
  tools.catBed=(x,z)=>add(group('catBed'),x,.1,z,.75,.2,.58)
  tools.box=(_,x,y,z,w,h,d,tilt=0,yaw=0)=>{
    let id=current
    if(id===null)return
    if(!id) {
      if(near(w,.046)&&near(d,.052)||near(w,.057)&&near(d,.12))return
      if(near(w,.045)&&near(z,.595)&&h>2)id=pocket
      else if((near(w,.146)||near(w,.04))&&near(h,2.28))id=jamb
      else if(f.layout===41&&near(h,2.92))id=closet
      else if(f.layout===41&&w>.7&&h<.7&&z<.5&&y>.2&&y<.7)id=bench
      else if(f.layout===47&&near(h,.28))id=chest
      else if([45,46].includes(f.layout)&&near(h,.063)&&w>.7)id=table
      else if((h>=2.27&&y<1.6)||(f.layout===43&&near(h,.064)&&near(y,.048)))id=wall
      else return
    }
    if(id.kind==='bathroom'&&((h<.55&&d<.08&&w<.2)||near(w,.019)))return
    if(y+h/2<.03||y-h/2>2.4||Math.min(w,h,d)<.009)return
    const c=Math.abs(Math.cos(tilt)),s=Math.abs(Math.sin(tilt))
    add(id,x,y,z,c*w+s*h,s*w+c*h,d,-yaw)
  }
  tools.soft=tools.box
  tools.cylinder=(_,x,y,z,r,h,d,tilt=0,yaw=0,rx=0)=>{
    if(current&&!tilt&&!rx&&r>.01&&y<2.2)add(current,x,y,z,2*r,h,2*d,0,near(d,r)?r:0)
  }
  try {
    const scene=context.buildFlat(tools,{...f,furnish:context['furnish'+f.number]})
    onScene?.(scene,tools)
  }
  finally {context.createInterior=factory}
  // Свободный проём балкона ограничен импостом и коробкой.
  const {doorAxis:x,opening:w}=f.balcony
  for(const [a,b] of [[x-w/2,x+.037],[x+w/2-.037,x+w/2+.037]])add(wall,(a+b)/2,1.5,6.84,b-a,3,.02)
  return groups.filter(g=>g.parts.length)
}
function collisions(groups) {
  const issues=[]
  for(const [i,a] of groups.entries())for(const b of groups.slice(i+1)) {
    // Наличник закреплён в стене. Контакт с полотном проверяем при скольжении.
    if(b.kind==='jamb'&&a.kind==='pocket'||a.kind==='jamb'&&b.kind==='wall')continue
    let max=(a.kind==='curtain'||b.kind==='curtain') ? .03 : .014,where
    for(const p of a.parts)for(const q of b.parts) {
      const depth=overlap(p,q)
      if(depth>max){max=depth;where=[p,q]}
    }
    if(where)issues.push(a.name+' × '+b.name+' у '+where[1].x.toFixed(2)+', '+where[1].z.toFixed(2)+' м')
  }
  return issues
}


// На текущих планах вдоль кроватей проходят со стороны +X.
// У поперечной детской в № 64 проход перед ящиками по оси −Z.
function bedsides(f,groups) {
  const issues=[]
  for(const bed of groups){
    if(!['daybed','doubleBed','lowBed','platformBed','houseBed','bunkBed','cot','juniorBed'].includes(bed.kind))continue
    const horizontal=bed.kind==='juniorBed'
    const bounds=bed.parts.map(p=>{
      const dx=Math.abs(p.c)*p.a+Math.abs(p.s)*p.b, dz=Math.abs(p.s)*p.a+Math.abs(p.c)*p.b
      return {right:p.x+dx,front:p.z-dz,low:horizontal?p.x-dx:p.z-dz,high:horizontal?p.x+dx:p.z+dz}
    })
    const edge=horizontal?Math.min(...bounds.map(b=>b.front)):Math.max(...bounds.map(b=>b.right))
    const a=Math.min(...bounds.map(b=>b.low)),b=Math.max(...bounds.map(b=>b.high))
    const center=(a+b)/2,length=b-a-.26
    const width=.6
    const strip=horizontal?shape(null,center,.95,edge-width/2,length,1.8,width):
      shape(null,edge+width/2,.95,center,width,1.8,length)
    const hits=groups.filter(g=>g!==bed&&g.parts.some(p=>overlap(strip,p)>.002))
    if(hits.length||(!horizontal&&edge+width>f.width))
      issues.push(bed.name+' — проход у кровати уже 60 см ('+(hits.map(g=>g.name).join(', ')||'стена')+')')
  }
  return issues
}

// Отрезок от петли до свободной кромки поворачивается на 90 градусов.
// Объём створки проверяется с шагом 1°. У холодильника без ручки пробуем обе стороны.
function swings(f,groups) {
  const all=groups.flatMap(g=>g.parts)
  const blocked=[]
  let count=0
  function test(label,owner,x,z,dx,dz,sign,lo,hi,thick=.04) {
    count++
    const hits=new Set()
    const len=Math.hypot(dx,dz),angle=Math.atan2(dz,dx)
    const obstacles=all.filter(p=>p.id!==owner&&p.hi>lo&&p.lo<hi&&gap(p,x,z)<len+.03)
    for(let i=0;i<=90;i++) {
      const a=angle+sign*i*Math.PI/180
      const leaf=shape(null,x+Math.cos(a)*len/2,(lo+hi)/2,z+Math.sin(a)*len/2,len,hi-lo,thick,a)
      for(const p of obstacles)if(overlap(leaf,p)>.009)hits.add(p.id.name)
    }
    if(hits.size)return label+' → '+[...hits].join(', ')
  }
  const {doorAxis,opening}=f.balcony
  blocked.push(test('балкон',null,doorAxis+opening/2-.04,6.739,-opening/2+.08,0,1,.14,2.25,.054))
  // Входная дверь по дуге на плане. В № 47 она на боковой стене.
  blocked.push(f.extension?test('вход',null,.138,-f.entry+.47,0,-.94,1,.04,2.17):
    test('вход',null,f.entry-.47,.138,.94,0,1,.04,2.17))
  for(const g of groups) {
    if(g.kind==='wardrobe') {
      const [left,n,,z=0]=g.args
      const pitch=f.layout===41 ? .6 : .56,face=f.layout===41 ? .62 : .593
      for(let i=0;i<n;i++) {
        const sign=i%2?-1:1
        blocked.push(test('шкаф '+left+' №'+(i+1),g,left+(i+(i%2))*pitch,z+face,sign*(pitch-.01),0,sign,.05,2.92,.036))
      }
    }
    if(g.kind==='fridge') {
      const {across,handles}=g.args[3]||{}
      const p=g.parts[1]
      assert(p&&p.hi-p.lo>.5,'Нет фасада холодильника')
      const span=across?p.a:p.b
      const swing=s=>across?test('холодильник',g,p.x+s*span,p.z,-2*s*span,0,-s,.06,2.22):
        test('холодильник',g,p.x,p.z+s*span,0,-2*s*span,-s,.06,2.22)
      const hit=swing(1)
      if(hit) {
        blocked.push(handles?hit:swing(-1))
        if(!handles)count--
      }
    }
  }
  // Межкомнатные двери пока показаны дугами на плане, без полотен в 3D.
  const svg=context.sheet(f.level).split(/(?=<g transform="translate\([^)]+\) scale\()/).find(s=>s.includes('>'+f.number+'</text>'))
  const doors=svg.matchAll(/translate\(([^ ]+) ([^)]+)\) rotate\(([^)]+)\)"><path d="M-[\d.]+ 0H/g)
  for(const [,a,b,r] of doors) {
    const x=Number(a),z=Number(b)
    if(z<=0)continue
    const label='проём '+x+','+z
    const width=z===2.6&&x===f.bedroom?.axis?f.bedroom.leaf:.82
    blocked.push(Number(r)===180?test(label,null,x+.41,z-.08,-.82,0,1,.025,2.18):
      Number(r)===90?test(label,null,x-.08,z-.41,0,.82,1,.025,2.18):
      test(label,null,x-width/2,z+.08,width,0,1,.025,2.18))
  }
  // Направляющие шкафа-купе и кассета санузла. Проверяем весь объём скольжения.
  function slide(label,owner,x,z,width,depth,y=1.52,height=2.848) {
    count++
    const sweep=shape(null,x,y,z,width,height,depth)
    const hits=all.filter(p=>p.id!==owner&&overlap(sweep,p)>.009)
    for(const name of new Set(hits.map(p=>p.id.name)))blocked.push(label+' → '+name)
  }
  for(const g of groups)if(g.kind==='sideWardrobe') {
    const [x,z,,side=1,depth=.578]=g.args
    slide(g.name,g,x+side*(depth/2+.048),z,.088,1.024)
  }
  for(const unit of groups){
    if(unit.kind==='daybed'){
      const [x,z]=unit.args
      slide('ящики тахты',unit,x+.705,z,.46,1.968,.178,.265)
    }
    if(unit.kind==='juniorBed'){
      const [{x,z}]=unit.args
      slide('ящики детской кровати',unit,x,z-.566,1.644,.396,.142,.217)
    }
    if(unit.kind==='bunkBed'){
      const [{x,z}]=unit.args
      slide('ящики нижнего яруса',unit,x+.642,z-.264,.39,1.384,.123,.208)
    }
  }
  const pocket=groups.find(g=>g.kind==='pocket')
  const leaf=pocket.parts[0],travel=.91
  slide('санузел',pocket,leaf.x,leaf.z+travel/2,leaf.a*2,leaf.b*2+travel,(leaf.lo+leaf.hi)/2,leaf.hi-leaf.lo)
  return {count,issues:blocked.filter(Boolean)}
}


// Проход измеряется по непрерывному пути от прихожей, включая повороты.
// Сетка 2 см. На каждой точке вычисляем радиус свободного диска до ближайшей преграды.
function routes(f,groups) {
  const step=.02, z0=-(f.extension||0), nx=Math.ceil(f.width/step), nz=Math.ceil((6.84-z0)/step)
  const clear=new Float32Array(nx*nz).fill(.5)
  const at=(x,z)=>Math.round(x/step)+nx*Math.round((z-z0)/step)
  for(const g of groups)for(const p of g.parts) {
    if(p.hi<.045||p.lo>1.85||g.kind==='curtain')continue
    const w=Math.abs(p.c)*p.a+Math.abs(p.s)*p.b+.5
    const d=Math.abs(p.s)*p.a+Math.abs(p.c)*p.b+.5
    const right=Math.min(nx,(p.x+w)/step),end=Math.min(nz,(p.z+d-z0)/step)
    for(let j=Math.max(0,Math.floor((p.z-d-z0)/step));j<end;j++)
      for(let i=Math.max(0,Math.floor((p.x-w)/step));i<right;i++) {
        const k=i+j*nx
        clear[k]=Math.min(clear[k],gap(p,i*step,z0+j*step))
      }
  }
  const start=f.extension?at(.58,-f.entry):at(f.entry,.68)
  const {doorAxis,opening}=f.balcony
  const goals=[
    ['балкон',at(doorAxis+opening/4,6.8)],
    ['санузел',at((f.bathX||0)+1.14,1.56)],
    ['кухня',f.studio?at(f.studio.kitchenX+(f.number===34?.84:-.84),f.studio.start+.81):f.extension?at(1.36,-3.05):at(f.width-1.12,groups.find(g=>['stoneKitchen','kitchen'].includes(g.kind)).args[f.layout===41?1:0]+.8)]
  ]
  const beds=groups.filter(g=>['daybed','doubleBed','lowBed','houseBed','platformBed'].includes(g.kind))
  assert.equal(beds.length,[33,49].includes(f.number)?2:1,'Число кроватей в № '+f.number)
  if(f.level===1||f.level===4)assert(groups.some(g=>g.parts.length&&['wardrobe','sideWardrobe'].includes(g.kind)),'Нет шкафа в № '+f.number)
  if(f.childBed){
    const {kind,x,z,w,d}=f.childBed
    assert.equal(groups.filter(g=>g.kind===kind).length,1,'Детское место в № '+f.number)
    if(kind==='bunkBed'){
      goals.push(['лестница кровати',at(x+w/2+.435,z+.72)],['левое место за столом',at(.755,5.321)],['правое место за столом',at(1.797,5.321)])
    }else if(kind==='cot')goals.push(['кроватка',at(x+w/2+.407,z)])
    else goals.push(['детская кровать',at(x,z-d/2-.32)])
  }
  for(const bed of beds){
    if(bed.kind==='daybed'){
      goals.push(['тахта',at(bed.args[0]+.829,bed.args[1])])
      continue
    }
    const child=bed.kind==='houseBed'
    const head=child||bed.kind==='lowBed'?bed.args[1]:bed.args[2]??2.74
    goals.push([child?'детская кровать':'кровать',at(bed.args[0]+1.16,head+1.15)])
  }
  for(const g of groups) {
    if(g.kind==='fridge') {
      const p=g.parts[1],across=g.args[3]?.across
      goals.push(['холодильник',at(p.x-(across?0:.38),p.z+(across ? .38 : 0))])
    }
    if(g.kind==='wardrobe') {
      const [x,n,,z=0]=g.args
      goals.push(['шкаф '+x,at(x+n*.28,z+1.05)])
    }
    if(g.kind==='sideWardrobe'){
      const [x,z,,side=1,depth=.578]=g.args
      goals.push(['шкаф-купе',at(x+side*(depth/2+.511),z)])
    }
  }
  if([33,49].includes(f.number)){
    goals.push(['стол в детской',at(1.982,5.537)])
  }
  if(f.number===38)goals.push(['пианино',at(1.472,5.693)])
  if(f.number===35)goals.push(['аквариум',at(3.895,4.87)])
  if(f.number===34)goals.push(['стол',at(3.481,2.545)])
  if(f.number===40)goals.push(['стеллаж',at(.821,3.004)],['читальня',at(2.204,2.619)])
  if(f.number===55)goals.push(['фотостол',at(1.34,-2.19)])
  if(f.number===56)goals.push(['чайный столик',at(2.052,5.754)])
  if(f.number===62)goals.push(['место за верстаком',at(1.603,5.751)])
  if(f.number===59)goals.push(['диван',at(6.391,4.891)])
  if(f.number===51)goals.push(['рабочее место',at(2.126,5.486)],['диван',at(6.387,4.871)])
  if(f.glassOffice)goals.push(['кабинет',at(6.17,4.92)])
  // К ручке можно подойти чуть сбоку, фиксированная точка давала ложные сужения.
  const targets=goals.map(([name,k])=>{
    const options=[k]
    if(name==='холодильник'||name.startsWith('шкаф')) {
      for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++)
        if(i*i+j*j<=36)options.push(k+i+j*nx)
    }
    return options
  })
  const queue=new Int32Array(clear.length),seen=new Uint8Array(clear.length)
  for(let cm=60;cm>=20;cm-=2) {
    const min=cm/200
    if(clear[start]<min)continue
    seen.fill(0)
    let n=1
    queue[0]=start;seen[start]=1
    for(let j=0;j<n;j++) {
      const k=queue[j]
      for(const v of [k-1,k+1,k+nx,k-nx]) {
        if(!seen[v]&&clear[v]>=min&&Math.abs(v%nx-k%nx)<=1) {
          seen[v]=1;queue[n++]=v
        }
      }
    }
    goals.forEach((g,i)=>{if(!g[2]&&targets[i].some(k=>seen[k]))g[2]=cm})
    if(goals.every(g=>g[2]))break
  }
  return goals.map(([name,,w])=>[name,w||0])
}

function run() {
  const report=[]
  let total=0,doors=0,paths=0
  for(const f of flats) {
    const groups=collect(f),moving=swings(f,groups),ways=routes(f,groups)
    doors+=moving.count
    paths+=ways.length
    const issues=[...collisions(groups),...bedsides(f,groups),...moving.issues].map(msg=>[msg,0])
    for(const [name,w] of ways)if(w<60)issues.push(['путь: '+name,w])
    for(const [msg,w] of issues) {
      const key=f.number+' '+msg
      const width=msg.startsWith('путь:')?' ('+(w?'≈ '+w:'< 20')+' см)':''
      const note='№ '+key+width
      report.push('- '+note)
      console.log(note)
      total++
    }
  }
  console.log('Проверено квартир: '+flats.length+', путей: '+paths+', дверей и створок: '+doors)
  console.log('Замечаний: '+total)
  if(process.env.GITHUB_STEP_SUMMARY) {
    const title='## Ясень · '+flats.length+' квартир, '+paths+' маршрутов, '+doors+' дверей и створок'
    const status='Всего замечаний '+total+'.'
    require('node:fs').appendFileSync(process.env.GITHUB_STEP_SUMMARY,[title,status,'',...report,''].join('\n'))
  }
  if(total)process.exitCode=1
}
if(require.main===module)run()
module.exports={collect,gap,shape,overlap,collisions,bedsides,routes,swings}
