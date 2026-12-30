// Размеры в локальных координатах House.glb, до разворота Ясеня.
// Оси плит из model.py. Порядок квартир здесь идёт от центра к торцу.
const yasenBalconies=[
 {a:2.02,b:7.94,side:1,units:[41]},
 {a:8.1,b:10.63,side:1,units:[42]},
 {a:19.27,b:24.77,side:1,units:[48,47]},
 {a:.08,b:5.33,side:-1,units:[43]},
 {a:10.24,b:16.39,side:-1,units:[44,45]},
 {a:21.59,b:24.77,side:-1,units:[46]}
]
function balconyBounds(flat){
 const {a,b,units}=yasenBalconies.find(p=>p.units.includes(flat.layout))
 const step=(b-a)/units.length,start=a+step*units.indexOf(flat.layout)
 // Ось X у уличных квартир направлена к центру дома.
 const left=flat.street?flat.right-start-step:start-flat.left
 const right=left+step
 const shared=units.length>1
 const splitLeft=shared&&(flat.street?start===a:start!==a)
 const railLeft=left+(splitLeft?0:.04),railRight=right-(shared&&!splitLeft?0:.04)
 // Ось блока по model.py. Дверная створка справа по локальной X.
 const doorAxis=flat.layout===41?3.93:flat.layout===46?1.93:(left+right)/2+(flat.layout===43?-.62:0)
 const opening=shared?1.67:1.68
 return {left,right,railLeft,railRight,depth:1.08,doorAxis,opening}
}
// Контур по внутренней границе стены. Торец у соседней квартиры глухой.
function bayOutline(f){
 const l=f.bayRight?f.joint:0,r=f.bayRight?f.width:f.joint
 const cut=f.street ? .91:.88
 return f.bayRight?[[l,6.84],[l+cut,7.76],[r,7.76],[r,6.84]]:
  [[l,6.84],[l,7.76],[r-cut,7.76],[r,6.84]]
}
function finishFacade(root){
 const base=root.getObjectByName('Base_Stone')
 const canvas=document.createElement('canvas')
 canvas.width=1024;canvas.height=256
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#383639';ctx.fillRect(0,0,1024,256)
 for(let row=0;row<2;row++)for(let i=-1;i<4;i++){
  const x=i*256+row*128,y=row*128
  ctx.fillStyle='#968f86';ctx.fillRect(x+1,y+1,254,126)
  ctx.fillStyle=['#716d69','#666562','#726f6c','#6c6967'][(i+4+row*2)%4]
  ctx.fillRect(x+1,y+3,254,124)
 }
 const img=ctx.getImageData(0,0,1024,256)
 let seed=35
 for(let i=0;i<img.data.length;i+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const grain=(seed>>>27)-15
  for(let j=0;j<3;j++)img.data[i+j]+=grain
 }
 ctx.putImageData(img,0,0)
 const map=new T.CanvasTexture(canvas)
 map.encoding=T.sRGBEncoding;map.wrapS=T.RepeatWrapping;map.anisotropy=4
 const {position,normal}=base.geometry.attributes,uv=[]
 for(let i=0;i<position.count;i++){
  const u=normal.getZ(i)*position.getX(i)-normal.getX(i)*position.getZ(i)
  uv.push(u/4.32,position.getY(i)/1.08)
 }
 base.geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 base.material.color.set(0xffffff);base.material.map=map

 const dark=0x36363a,trim=0x575355,brass=0xab8561
 const cube=new T.BoxGeometry(),parts=[]
 function box(color,x,y,z,w,h,d){
  parts.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z),color])
 }
 function batch(name){
  const mesh=new T.InstancedMesh(cube,new T.MeshStandardMaterial({roughness:.64,metalness:.18}),parts.length)
  parts.forEach(([matrix,c],i)=>{
   mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,new T.Color(c).convertSRGBToLinear())
  })
  mesh.name=name;mesh.castShadow=mesh.receiveShadow=true
  root.add(mesh);parts.length=0
 }
 for(const s of [-1,1]){
  box(trim,0,1.055,s*7.8,50.46,.05,.078)
  box(trim,s*25.26,1.055,0,.078,.05,15.54)
  for(const x of [-22,-9,-4,4,9,22]){
   box(dark,x,.72,s*7.797,.65,.286,.05)
   for(let i=0;i<5;i++)box(0x716c66,x,.62+i*.05,s*7.829,.58,.019,.04)
  }
  // Рамка адресной таблички.
  box(dark,s*25.347,8.88,3.94,.105,2.47,1.8)
  box(brass,s*25.402,8.88,3.94,.018,2.39,1.72)
 }
 batch('Base_Trim')
 for(let k=0;k<4;k++){
  const y=1.08+k*3.12,name='Level'+(k+1)
  addBrickRelief(root.getObjectByName(name+'_Brick'),y)
  for(const s of [-1,1]){
   // Торцевые окна, выступающий подоконник и верхний капельник.
   box(trim,s*25.385,y+.69,-1.32,.32,.085,1.72)
   box(dark,s*25.535,y+.652,-1.32,.03,.065,1.74)
   box(trim,s*25.32,y+2.738,-1.32,.244,.042,1.94)
   box(dark,s*25.417,y+1.62,-1.32,.066,1.61,.047)
   if(k){
    box(trim,s*14.96,y+.69,7.94,1.8,.085,.32)
    box(dark,s*14.96,y+.652,8.09,1.82,.065,.03)
    box(dark,s*14.96,y+1.47,7.967,.047,1.31,.066)
   }
   function balcony(a,b,side){
    const x=s*(a+b)/2,w=b-a
    box(trim,x,y-.02,side*8.79,w,.093,.046)
    box(dark,x,y-.092,side*8.775,w,.028,.044)
    box(0x84654e,x,y+1.133,side*8.725,w-.04,.038,.075)
    for(const end of [a+.04,b-.04]){
     box(trim,s*end,y+.137,side*8.725,.078,.126,.08)
     box(brass,s*end,y+1.04,side*8.725,.06,.04,.06)
    }
   }
   for(const {a,b,side} of yasenBalconies)balcony(a,b,side)
   for(const [a,b,side] of [[0,1.6,1],[11.51,13.38,1],[16.54,18.39,1],[6.24,9.33,-1],[17.3,20.68,-1]]){
    box(trim,s*(a+b)/2,y+.69,side*8.95,b-a,.056,.105)
   }
  }
  batch(name+'_TrimDetails')
 }
 const sign=new T.Mesh(new T.PlaneGeometry(1.67,2.34),new T.MeshStandardMaterial())
 sign.name='HouseSign';sign.position.set(25.415,8.88,3.94);sign.rotation.y=Math.PI/2
 const reverse=sign.clone();reverse.name='HouseSignBack'
 reverse.position.x*=-1;reverse.rotation.y*=-1
 root.add(sign,reverse);setHouseSign(root)
}

// Дополняем кладку этажа, сохраняя его материал, раскладку кирпича и подсветку.
function addBrickRelief(mesh,y){
 const g=mesh.geometry,box=new T.BoxGeometry(),ids=Array.from(g.index.array)
 const attrs=['position','normal','uv'],data=attrs.map(a=>Array.from(g.attributes[a].array))
 const {position:p,normal:n}=box.attributes
 for(const s of [-1,1])for(const [center,count] of [[3.94,10],[-6.66,3],[6.66,3]]){
  for(let j=0;j<count;j++){
   const start=data[0].length/3,z0=center+(j-(count-1)/2)*.26
   for(let i=0;i<p.count;i++){
    // Оставляем межэтажный пояс непрерывным.
    const x=s*25.239+p.getX(i)*.14,z=z0+p.getZ(i)*.146,h=y+.155+(p.getY(i)+.5)*2.955
    data[0].push(x,h,z)
    data[1].push(n.getX(i),n.getY(i),n.getZ(i))
    data[2].push((x*n.getZ(i)-z*n.getX(i))/2.08,1-h/2.08)
   }
   for(const index of box.index.array)ids.push(start+index)
  }
 }
 attrs.forEach((a,i)=>g.setAttribute(a,new T.Float32BufferAttribute(data[i],g.attributes[a].itemSize)))
 g.setIndex(ids);g.computeBoundingBox();g.computeBoundingSphere()
}

function setHouseSign(root){
 const [number,title]=root.name.split(' · ')
 const canvas=document.createElement('canvas')
 canvas.width=360;canvas.height=504
 const c=canvas.getContext('2d')
 c.fillStyle='#253735';c.fillRect(0,0,360,504)
 c.strokeStyle='#dcb681';c.lineWidth=3;c.fillStyle='#dcb681'
 // На каждом корпусе свой лист.
 const leaves={
  'Клён':'M178 140 L180 111 L150 117 L154 108 L125 84 L138 82 L134 62 L157 72 L156 44 L168 51 L180 25 L193 51 L204 44 L203 72 L226 62 L222 82 L235 84 L206 108 L210 117 L182 111 L182 140 Z',
  'Липа':'M159 142 Q169 126 168 113 C109 109 133 54 207 32 C200 59 235 103 195 120 Q180 126 172 114 L162 143 Z',
  'Дуб':'M178 140 L178 119 C151 119 141 95 161 100 C123 82 143 64 158 79 C133 44 163 47 168 59 C158 16 202 16 192 59 C197 47 227 44 202 79 C217 64 237 82 199 100 C219 95 209 119 182 119 L182 140 Z'
 }
 if(leaves[title]){
  c.fill(new Path2D(leaves[title]))
  c.save();c.strokeStyle='#253735';c.lineWidth=2
  c.beginPath();c.moveTo(title==='Липа'?170:180,113);c.lineTo(title==='Липа'?200:180,49);c.stroke();c.restore()
 }else{
  c.beginPath();c.moveTo(146,135);c.quadraticCurveTo(165,93,212,44);c.stroke()
  for(const [x,y,a] of [[156,116,-.35],[172,91,-.16],[191,68,.53],[183,81,1.45],[162,109,1.63]]){
   c.save();c.translate(x,y);c.rotate(a)
   c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-18,-14,-4,-36,0,-43);c.bezierCurveTo(8,-26,13,-12,0,0);c.fill();c.restore()
  }
 }
 c.textAlign='center';c.fillStyle='#fff0cc'
 c.font='208px Georgia, serif';c.fillText(number,180,321)
 c.fillStyle='#dcb681';c.fillRect(62,373,236,3)
 c.font='bold 42px Arial';c.fillText([...title.toUpperCase()].join(String.fromCharCode(8201)),180,447,285)
 const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
 const m=new T.MeshStandardMaterial({map,roughness:.71})
 for(const key of ['HouseSign','HouseSignBack'])root.getObjectByName(key).material=m
}
