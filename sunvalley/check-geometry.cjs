// node sunvalley/check-geometry.cjs — без установки пакетов и запуска WebGL.
const fs = require('node:fs')
const path = require('node:path')
const assert=require('node:assert/strict')
const {balconies,context,flats,landing,recorder,read,same,near}=require('./geometry-scene.cjs')
function expect(rows, values, label) {
  assert(rows.some(row=>same(row,values)), label+' — не найдено '+JSON.stringify(values.map(v=>typeof v==='number'?+v.toFixed(4):v)))
}

function interior(f) {
  const tools=recorder(), panes=[]
  const {outside,views,labels}=context.buildFlat(tools,{...f,furnish:context['furnish'+f.number]})
  assert.equal(views.length,labels.length)
  assert(near(outside.position.y,1.08+3.12*(f.level-1)+1.52),'№ '+f.number+' — высота вида из окна')
  assert(near(outside.position.x,f.x)&&near(outside.position.z,f.street?10.5:-10.5),'№ '+f.number+' — сторона фасада')
  tools.room.traverse(mesh=>{
    if (!mesh.material?.isShaderMaterial) return
    const {width,height}=mesh.geometry.parameters
    panes.push([...mesh.position.toArray(),width,height,mesh.rotation.y])
  })
  return {...tools,panes}
}

// В model.py каждый параллелепипед экспортируется как 6 граней по 4 вершины.
// Отказываемся от проверки при смене упаковки, чтобы не пропустить пустой набор.
const glb = fs.readFileSync(path.join(__dirname,'House.glb'))
assert(glb.equals(Buffer.from(read('house-data.js').split('"')[1],'base64')), 'house-data.js отличается от House.glb')
const size=glb.readUInt32LE(12)
const model=JSON.parse(glb.subarray(20,20+size))
function solids(level,material) {
  const result=[]
  for(const node of model.nodes.filter(n=>n.name.startsWith('Level'+level+'_'+material))) {
    assert(!node.matrix&&!node.translation&&!node.rotation&&!node.scale,'Изменились трансформации GLB')
    for(const prim of model.meshes[node.mesh].primitives) {
      const a=model.accessors[prim.attributes.POSITION], v=model.bufferViews[a.bufferView]
      assert(a.componentType===5126 && a.type==='VEC3' && !(a.count%24) && (!v.byteStride||v.byteStride===12),node.name)
      const p=new Float32Array(glb.buffer,glb.byteOffset+28+size+(v.byteOffset||0)+(a.byteOffset||0),3*a.count)
      for(let i=0;i<p.length;i+=72) {
        const xyz=[0,1,2].map(d=>Array.from({length:24},(_,k)=>p[i+3*k+d]))
        const mid=xyz.map(t=>(Math.min(...t)+Math.max(...t))/2)
        const span=xyz.map(t=>Math.max(...t)-Math.min(...t))
        const slope=Math.sign(xyz[0].reduce((s,x,k)=>s+(x-mid[0])*(xyz[2][k]-mid[2]),0))
        if(mid[0]>0) result.push([...mid,...span,slope])
      }
    }
  }
  assert(result.length,'Нет геометрии '+material+' на этаже '+level)
  return result
}
function facade(level) {
  const glass=solids(level,'Glass'), metal=solids(level,'Metal').map(row=>row.slice(0,6))
  const base=1.08+3.12*(level-1), floor='Этаж '+level+' / '
  const straight=glass.map(row=>row.slice(0,6))
  const front=[]
  for(const f of context.yasenSection(level)) {
    const label=floor+'№ '+f.number+' / '
    const s=f.street?-1:1, world=x=>f.street?f.right-x:f.left+x
    const {doorAxis,opening}=f.balcony
    expect(straight,[world(doorAxis),base+1.205,s*7.906,opening,2.23,.07],label+'балконная дверь GLB')
    if(f.extraWindow) {
      const {center,width,height}=f.extraWindow
      expect(straight,[world(center),base+.78+height/2,s*7.906,width,height,.07],label+'окно кухни GLB')
    }
    if(f.extension) expect(straight,[25.356,base+f.sideSill+f.sideHeight/2,.91+f.sideWindow,.07,f.sideHeight,f.sideWidth],label+'торцевое окно')
    if(!f.bay) continue
    for(let i=1;i<4;i++) {
      const [x,z]=f.bay[i-1], [u,v]=f.bay[i]
      if(x===u) continue
      if(z===v) {
        front.push([s,Math.min(world(x),world(u)),Math.max(world(x),world(u))])
        continue
      }
      const w=u-x,h=v-z,len=Math.hypot(w,h)
      expect(glass,[world((x+u)/2),base+1.77,s*(1.04+(z+v)/2),
        w+.07*Math.abs(h)/len,2.08,Math.abs(h)+.07*w/len,Math.sign(h)],label+'скос эркера GLB')
    }
  }
  // Одно фасадное стекло может перекрывать два соседних эркера.
  // У лестницы стекло продолжается за простенок на 13 и 24 см.
  for(const [s,a,b] of front) {
    const l=front.find(([side,,end])=>side===s&&near(end,a))?.[1]??a
    const r=front.find(([side,start])=>side===s&&near(start,b))?.[2]??b
    const left=s===1&&near(l,landing.right)?l-.24:l
    const right=s===1&&near(r,landing.left)?r+.13:r
    expect(straight,[(left+right)/2,base+1.77,s*8.8,right-left,2.08,.07],floor+'фронт эркера '+a)
  }
  if(level>1) expect(straight,[landing.axis,base+1.47,7.906,landing.windowWidth,1.38,.07],floor+'окно лестницы')
  for(const {a,b,side,units} of balconies) {
    expect(metal,[(a+b)/2,base-.02,side*8.24,b-a,.18,1.08],floor+'плита '+units)
  }
  assert.equal(straight.filter(row=>near(row[4],2.23)).length,8,floor+'число балконных блоков')
}
for(const level of [2,1,3,4]) facade(level)

function checkInterior(f) {
  const {panes,boxes}=interior(f)
  const {doorAxis:x,opening:w,left,right,depth}=f.balcony
  const label='№ '+f.number+' / '
  const pane=(values,what)=>expect(panes,values,label+what)
  const box=(values,what)=>expect(boxes,values,label+what)
  assert(x-w/2>=Math.max(left,0)&&x+w/2<=Math.min(right,f.width),label+'блок вне балкона или квартиры')
  pane([x-w/4,1.205,6.79,w/2,2.23,0],'левое стекло')
  pane([x+w/4,1.205,6.778,w/2,2.23,0],'балконная дверь')
  box([(left+right)/2,-.07,6.84+depth/2,right-left,.14,depth],'настил балкона')
  assert(near(depth,1.08),label+'глубина балкона')
  box(f.extension?[.138,1.108,-f.entry,.064,2.145,1.04]:[f.entry,1.108,.138,1.04,2.145,.064],'вход')
  box([f.width/2,3.04,3.42,f.width+.15,.08,6.98],'контур потолка')
  box([(f.bathX||0)+1.68,2.64,1.545,.1,.72,.96],'проём санузла')
  if(f.extraWindow) {
    const {center,width,height}=f.extraWindow
    pane([center,.78+height/2,6.79,width,height,0],'кухонное окно')
  }
  if(f.extension) pane([f.width+.06,f.sideSill+f.sideHeight/2,f.sideWindow,f.sideWidth,f.sideHeight,Math.PI/2],'торцевое окно')
  if(f.bay&&!f.studio) for(let i=1;i<4;i++) {
    const [a,b]=f.bay[i-1], [c,d]=f.bay[i]
    if(a!==c) pane([(a+c)/2,1.77,(b+d)/2,Math.hypot(c-a,d-b),2.08,-Math.atan2(d-b,c-a)],'стекло эркера')
  }
  assert.equal(panes.length,2+(f.bay&&!f.studio?2:0)+(f.extraWindow||f.extension?1:0),label+'число стёкол')
  return boxes
}
const rooms=new Map(flats.map(f=>[f.number,checkInterior(f)]))

// Читаем координаты из результата sheet(), включая локальный разворот уличных квартир.
const numbersIn=str=>str.match(/-?(?:\d*\.)?\d+(?:e[+-]?\d+)?/gi)?.map(Number)||[]
const rects=svg=>Array.from(svg.matchAll(/<rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"/g),m=>m.slice(1).map(Number))
const groups=svg=>Array.from(svg.matchAll(/<g transform="translate\(([^)]+)\) rotate\(([^)]+)\)"><path d="M-[\d.]+ 0H/g),m=>[...numbersIn(m[1]),Number(m[2])])
function checkPlan(level) {
  const svg=context.sheet(level)
  // Вложенные группы подписей и дверей остаются внутри своей квартиры.
  const units=svg.split(/(?=<g transform="translate\([^)]+\) scale\()/).slice(1)
  assert.equal(units.length,8,'Число квартир на этаже '+level)
  expect(rects(svg),[0,6.84,22.24,1.82],'Общий коридор')
  expect(rects(svg),[landing.left,8.66,landing.right-landing.left,6.84],'Площадка')
  expect(rects(svg),[landing.left,8.66,landing.split-landing.left,landing.depth],'Лестница')
  if(level>1) assert(svg.includes('M'+(landing.axis-landing.windowWidth/2)+' 15.5h'+landing.windowWidth),'Окно лестницы на плане')
  const hall=recorder()
  const section=context.yasenSection(level)
  {
    const built=context.buildLanding({...hall,flats:section})
    // На первом этаже ось общего коридора смещена относительно начала координат.
    const first=33+(level-1)*8
    assert.equal(built.level,level)
    assert.equal(built.labels[1],first+'–'+(first+4))
    assert.equal(built.labels[2],(first+5)+'–'+(first+7))
    for(const [i,f] of section.entries()){
      assert.equal(built.labels[f.view],'№ '+(first+i))
      const pose=built.views[f.view],offset=level===1?-3.24:0
      assert(pose?.every(Number.isFinite),'Камера у № '+f.number)
      assert(Math.abs(pose[2]-offset)<.91&&Math.abs(pose[5]-offset)<.91,'Камера вне площадки № '+f.number)
    }
    if(level>1)expect(hall.panels,[0,1.47,7.726,landing.windowWidth,1.38],'Окно площадки')
    const span=landing.split-landing.left-.04, width=(span-.05)/2
    const center=landing.left-landing.axis+span/2, base=level===1?-3.24:0
    const direction=level===4?-1:1
    if(level===4){
      expect(hall.boxes,[center,.52,.91,.032,1.04,.032],'Стойка у спуска')
      assert(!hall.boxes.some(([,y,,,h,d])=>y>0&&near(h,.044)&&near(d,landing.run/10)),'Лестница выше крыши')
      expect(hall.boxes,[center+.04,3.06,.91+landing.depth/2,span+.08,.12,landing.depth],'Потолок над лестницей')
    }
    for(let i=0;i<20;i++) {
      const side=i<10?-1:1, z=base+.91+((i<10?i:19-i)+.5)*landing.run/10
      expect(hall.boxes,[center+direction*side*(width+.05)/2,direction*.156*(i+1)-.022,z,width,.044,landing.run/10],'Ступень '+(i+1))
    }
    expect(hall.boxes,[landing.left-landing.axis-.78,1.5,.999+base,1.56,3,.18],'Лифт')
  }
  for(const f of section) {
    const n=f.number,s=f.street?-1:1
    const label='План № '+n+(rooms.has(n)?'':' (шаблон № '+f.layout+')')+' / '
    const unit=units.find(u=>u.includes('>'+n+'</text>'))
    assert(unit,label+'номер')
    assert(same(numbersIn(unit.split('>')[0]),[f.street?f.right:f.left,7.75+s*.91,s,s]),label+'положение квартиры')
    const paths=Array.from(unit.matchAll(/<path d="([^"]+)"/g),m=>m[1])
    const rect=(row,what)=>expect(rects(unit),row,label+what)
    const line=(d,what)=>assert(paths.includes(d),label+what+' '+d)
    const {left,right,depth,doorAxis,opening}=f.balcony
    rect([left,6.84,right-left,depth],'балкон')
    line('M'+(doorAxis-opening/2)+' 6.84h'+opening,'балконная дверь')
    if(f.extraWindow) line('M'+(f.extraWindow.center-f.extraWindow.width/2)+' 6.84h'+f.extraWindow.width,'окно кухни')
    if(f.bay) line('M'+f.bay.map(p=>p.join(' ')).join('L'),'эркер')
    if(f.extension) line('M'+f.width+' '+(f.sideWindow-f.sideWidth/2)+'v'+f.sideWidth,'торцевое окно')
    if(f.bathX) line('M'+f.bathX+' 0H'+f.width+'V6.84H0V2.6H'+f.bathX+'Z','ниша торцевой кухни')
    else rect([0,-(f.extension||0),f.width,6.84+(f.extension||0)],'контур')
    rect([f.bathX||0,0,1.68,2.6],'санузел')
    const doors=groups(unit)
    expect(doors,f.extension?[0,-f.entry,-90]:[f.entry,0,0],label+'вход')
    expect(hall.doors,f.extension?[n,f.entry-.91,1,f.left-landing.axis,true]:
      [n,(f.street?f.right-f.entry:f.left+f.entry)-landing.axis,s,.91],label+'вход со стороны площадки')
    const boxes=rooms.get(n)
    assert(boxes,label+'интерьер')
    if(f.layout===42) {
      rect([3.99,0,1.56,2.15],'лифт')
      expect(boxes,[4.77,1.5,1.075,1.56,3,2.15],label+'шахта в 3D')
    }
    if(f.studio){
      const {hallX,hallZ,hallWidth,bedX,bedZ,fridgeX,fridgeZ}=f.studio
      rect([hallX,hallZ,hallWidth,6.84-hallZ],'эркер холла')
      expect(boxes,[hallX+hallWidth/2,1.5,(hallZ+6.84)/2,hallWidth,3,6.84-hallZ],label+'граница с холлом')
      rect([bedX-.457,bedZ-1.004,.914,2.008],'тахта')
      expect(boxes,[bedX,.186,bedZ,.914,.316,2.008],label+'спальное место')
      rect([fridgeX-.34,fridgeZ-.3375,.68,.675],'холодильник')
      expect(boxes,[fridgeX,1.14,fridgeZ,.68,2.28,.675],label+'холодильник')
    }
    // Глубина мебели условная. Сравниваем длину ряда и ось мойки.
    const end=!!f.extension
    const fixtures=rects(unit).map(([x,z,w,d])=>end?[x,w]:[z,d])
    for(const [what,y,h] of [['ряд',f.layout===41 ? .935 : .916,f.layout===41 ? .078 : .061],
                            ['мойка',f.layout===41 ? .98 : .95,f.layout===41 ? .024 : .018]]) {
      const item=boxes.find(([,cy,,,ch])=>near(y,cy)&&near(h,ch))
      assert(item,label+what)
      expect(fixtures,[item[end?0:2]-item[5]/2,item[5]],label+what)
    }
    const washer=boxes.find(([,,,w,h,d])=>near(w,.444)&&near(h,.778)&&near(d,.594))
    assert(washer,label+'стиральная машина')
    assert(rects(unit).some(([x,z,w,d])=>near(w,.61)&&near(d,.62)&&
      Math.abs(x+.305-washer[0])<.1&&Math.abs(z+.31-washer[2])<.04),label+'место стиральной машины')
    if(f.bedroom){
      const {axis,leaf}=f.bedroom
      const clear=leaf+.01,frame=.052
      for(const side of [-1,1])expect(boxes,[axis+side*(clear+frame)/2,1.1265,2.6,frame,2.253,.156],label+'стойка спальни')
      expect(boxes,[axis,2.28,2.6,clear+2*frame,.054,.156],label+'перемычка спальни')
      line('M-'+clear/2+' 0H'+clear/2,'ширина проёма спальни')
    }
    if(f.layout===48&&!f.studio){
      const z=n>=56?4.399:1.379
      rect([f.width-.68,z-.3375,.68,.675],'холодильник')
      expect(boxes,[f.width-.34,1.14,z,.68,2.28,.675],label+'холодильник')
    }
    if([38,54,62].includes(n)){
      rect([5.67,1.468,.4,1.024],'место шкафа')
      expect(boxes,[5.914,1.477,1.98,.3,2.954,1.024],label+'шкаф в прихожей')
    }
    if(f.childBed){
      const {x,z,w,d}=f.childBed
      rect([x-w/2,z-d/2,w,d],'детское спальное место')
      assert(boxes.some(([u,,v,a,,b])=>near(u,x)&&near(v,z)&&near(a,w)&&near(b,d)),label+'детская кровать')
    }
    if([35,51,59].includes(n)){
      assert(!paths.includes("M5.71 6.84V4.56H7.88")&&!boxes.some(([x,y,z])=>near(x,5.71)&&near(y,2.32)&&near(z,5.68)),label+"открытая гостиная")
      if(n===51){
        rect([.513,5.906,1.594,.708],"стол в спальне")
        expect(boxes,[1.31,.743,6.26,1.594,.052,.708],label+"рабочее место")
      }
    }else if(f.layout===43) {
      line('M5.71 6.84V4.56H7.88','кабинет')
      expect(boxes,[5.71,2.32,5.68,.033,.064,2.24],label+'боковая перегородка кабинета')
      expect(boxes,[7.264,2.32,4.56,1.224,.064,.033],label+'фронт кабинета')
    }
    const lintels=boxes.filter(([,y,,,h,d])=>near(y,2.64)&&near(h,.72)&&near(d,.105))
    const inside=doors.filter(([,z,r])=>z>0&&(r===0||r===180))
    assert.equal(inside.length,lintels.length,label+'число межкомнатных дверей')
    for(const [x,,z] of lintels) expect(inside,[x,z,f.layout===46?180:0],label+'проём в перегородке')
    if(f.extension) continue
    const walls=paths.filter(d=>/^M[\d.]+ [\d.]+V6\.84$/.test(d)).map(numbersIn)
    const dividers=boxes.filter(([,y,,w,h,d])=>near(y,1.5)&&near(h,3)&&w<.12&&d>3)
    for(const [x,,z,,,d] of dividers) {
      const start=f.layout===46?2.6:z-d/2
      expect(walls,[x,start,6.84],label+'продольная перегородка')
      assert(z+d/2>=6.84-.075 && z+d/2<=6.84+.075,label+'стык с фасадом')
    }
    assert.equal(walls.length,dividers.length,label+'число перегородок')
    if(f.layout===46) {
      expect(doors,[f.divider,3.15,90],label+'вход в спальню')
      expect(boxes,[f.divider,2.64,3.144,.1,.72,1.088],label+'проём спальни')
    }
  }
}
for(const level of [2,3,1,4]) checkPlan(level)
console.log('Ясень ✓ 4 этажа фасада, 32 квартиры на планах, 4 площадки, 32 интерьера.')
