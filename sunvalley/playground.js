// Игровая площадка. Локальный центр совпадает с пересечением четырёх дорожек.
function playground({item,block,tube}){
 const iron=0x384546,pine=0x406d62,amber=0xe7a44e,cream=0xf1d8a8
 const timber=[0xca9462,0xb77b4d,0xd69e6c,0xc28854],pi=Math.PI
 const plank=(n,...args)=>block(timber[Math.abs(n)%4],...args)
 const rod=(c,x,y,z,r,h)=>item(tube,c,x,y,z,r,h,r)
 const bead=new T.SphereGeometry(1,10,7)
 const pebble=(c,x,y,z,r)=>item(bead,c,x,y,z,r,r*.72,r)
 // Резиновая крошка с цветными островками и тенями под настилами.
 let seed=134
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024
 const ctx=canvas.getContext('2d')
 ctx.fillStyle='#c4a17e';ctx.fillRect(0,0,1024,1024)
 ctx.setTransform(51.2,0,0,1024/18,512,512)
 function oval(x,z,w,d,fill){
  ctx.fillStyle=fill;ctx.beginPath();ctx.ellipse(x,z,w,d,0,0,2*pi);ctx.fill()
 }
 oval(-2.9,-.9,5.8,5.15,'#879887')
 oval(5,-.65,3.25,4.2,'#a9664b')
 oval(-.2,3.05,2.65,2.7,'#d6b678')
 for(let i=0;i<13;i++)oval(-7+i*.55,3.1+Math.sin(i*.24)*2.48,.18,.18,'#f5dfad')
 for(const [x,z,w,d] of [[-4,-.7,2.25,2],[-2,-.7,2.3,1],[0,-.7,2.25,2],[-4,1,1,2],[0,2.15,.85,2.6],[4,-.65,1,.74],[6,-.65,.76,.51]]){
  ctx.save();ctx.translate(x,z);ctx.scale(w,d)
  const shadow=ctx.createRadialGradient(0,0,0,0,0,1)
  shadow.addColorStop(0,'#29181090');shadow.addColorStop(1,'#29181000')
  oval(0,0,1,1,shadow);ctx.restore()
 }
 const image=ctx.getImageData(0,0,1024,1024)
 for(let i=0;i<image.data.length;i+=4){
  const grain=(rand()+rand()-1)*25
  for(let j=0;j<3;j++)image.data[i+j]+=grain
 }
 ctx.putImageData(image,0,0)
 const map=new T.CanvasTexture(canvas);map.encoding=T.sRGBEncoding;map.anisotropy=4
 const mat=new T.MeshStandardMaterial({map,roughness:.94,bumpMap:map,bumpScale:.002})
 const pad=new T.Mesh(new T.CircleGeometry(1,96),mat)
 pad.rotation.x=-pi/2;pad.scale.set(10,9,1);pad.position.set(0,.016,-36);pad.receiveShadow=true;scene.add(pad)
 // Только боковая кромка. Верхняя грань основания мерцала под покрытием из-за близости поверхностей.
 const rim=new T.CylinderGeometry(1,1,1,96,1,true)
 item(rim,0x86735e,0,-.028,-36,10,.088,9)
 // Два домика с реечными фасадами, окошками и фальцевыми крышами.
 for(const x of [-4,0]){
  const z=-36.7,eave=x?3.03:3.32,ridge=eave+.94
  for(const s of [-1,1]){
   for(const k of [-1,1]){
    const X=x+s*.9,Z=z+k*.9
    plank(2,X,eave/2,Z,.135,eave,.135)
    block(iron,X,.13,Z,.154,.23,.154)
    for(const y of [.15,1.32,eave-.13])pebble(iron,X,y,Z+k*.074,.026)
   }
   plank(1,x,1.35,z+s*.9,2,.19,.14)
   plank(1,x+s*.9,1.35,z,.14,.18,1.9)
   plank(0,x,eave-.075,z+s*.9,1.85,.14,.125)
   const slope=-s*pi/4
   block(iron,x+s*.55,ridge-.55,z,1.59,.09,2.36,0,0,slope)
   for(let i=-3;i<=3;i++)block(0x566463,x+s*.55,ridge-.48,z+i*.34,1.57,.04,.027,0,0,slope)
   for(const k of [-1,1])plank(2,x+s*.55,ridge-.56,z+k*1.19,1.6,.15,.086,0,0,slope)
   for(let j=-6;j<=6;j++){
    const dx=j*.13,H=ridge-.03-Math.abs(dx)-1.5
    const slat=(low,high)=>{if(high>low)plank(j+3,x+dx,(high+low)/2,z+s*.925,.115,high-low,.06)}
    if((s>0||x===0)&&Math.abs(j)<=3)slat(eave,ridge-.03-Math.abs(dx))
    else if(s<0&&Math.abs(j)<3){slat(1.5,2.07);slat(2.67,1.5+H)}
    else slat(1.5,1.5+H)
    if(Math.sign(x+2)===s){
     if(Math.abs(j)<3){
      plank(j,x+s*.9,1.795,z+dx,.068,.59,.117)
      plank(j,x+s*.9,(eave+2.7)/2,z+dx,.068,eave-2.7,.117)
     }else plank(j,x+s*.9,(eave+1.5)/2,z+dx,.068,eave-1.5,.117)
    }
   }
   for(const y of [2.08,2.69])plank(2,x+s*.9,y,z,.17,.062,.86)
   if(Math.sign(x+2)!==s)for(const k of [-1,1])block(pine,x+s*.9,1.98,z+k*.78,.09,.96,.26)
  }
  for(let i=-7;i<=7;i++)plank(i,x,1.465,z+i*.13,1.96,.07,.122)
 }
 for(let i=-7;i<=7;i++)plank(i,-2+i*.14,1.465,-36.7,.133,.07,1.32)
 for(const s of [-1,1]){
  block(iron,-2,1.37,-36.7+s*.56,2.26,.14,.09)
  plank(2,-2,2.43,-36.7+s*.62,2.25,.1,.11)
  for(let i=-7;i<=7;i++)rod(iron,-2+i*.14,1.94,-36.7+s*.62,.018,.91)
 }
 // Скалодром, зацепы и лестница с поручнями.
 for(let j=0;j<10;j++){
  const t=(j+.5)/10
  block(pine,0,1.5-1.44*t,-37.66-1.32*t,1.05,.09,.188,0,-.829)
  pebble([amber,cream,0xbd6441][j%3],0+(j%2?1:-1)*(.13+rand()*.23),1.57-1.44*t,-37.72-1.32*t,.084)
 }
 for(let i=0;i<8;i++)plank(i,-4,.12+i*.18,-33.99-i*.235,.9,.08,.225)
 for(const s of [-1,1]){
  plank(1,-4+s*.47,.75,-34.84,.083,.125,2.32,0,.644)
  block(iron,-4+s*.47,1.47,-34.84,.049,.048,2.32,0,.644)
  for(let i=0;i<=6;i++)rod(iron,-4+s*.47,.53+i*.18,-34.12-i*.24,.019,.75)
 }
 // Непрерывный профиль горки с закруглёнными бортами.
 const vertices=[],indices=[]
 const section=[[-.43,.23],[-.39,.25],[-.345,.22],[-.334,.05],[-.29,0],[.29,0],[.334,.05],[.345,.22],[.39,.25],[.43,.23],[.43,-.065],[-.43,-.065]]
 const n=section.length
 for(let i=0;i<=40;i++){
  const t=i/40,u=T.MathUtils.smoothstep(t,.06,.89)
  for(const [x,h] of section)vertices.push(x,1.5-1.27*u+h,-35.75+t*3.64)
  if(i)for(let j=0;j<n;j++){
   const a=i*n+j,b=i*n+(j+1)%n
   indices.push(a-n,a,b,b,b-n,a-n)
  }
 }
 for(const k of [0,40*n])for(const [a,b,c,d] of [[0,1,2,3],[0,3,4,11],[11,4,5,10],[5,6,9,10],[6,7,8,9]])indices.push(k+a,k+b,k+c,k+a,k+c,k+d)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(indices);geo.computeVertexNormals()
 const slide=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x152923,roughness:.36,side:T.DoubleSide}))
 slide.receiveShadow=slide.castShadow=true;scene.add(slide)
 for(const s of [-1,1]){
  rod(iron,s*.29,.1,-32.4,.046,.19)
  rod(iron,s*.435,1.8,-35.72,.033,.69)
 }
 // Две подвесные качели, включая плетёное гнездо.
 for(const x of [2.85,7.15]){
  for(const s of [-1,1]){
   plank(2,x,1.48,-36.65+s*.61,.16,3.17,.16,0,-s*.395)
   block(iron,x,.14,-36.65+s*1.17,.18,.26,.175,0,-s*.395)
  }
  block(iron,x,2.89,-36.65,.21,.32,.36)
  plank(1,x,1.25,-36.65,.11,.13,1.46)
 }
 plank(1,5,3,-36.65,4.86,.18,.19)
 const ring=new T.TorusGeometry(.674,.052,9,48)
 item(ring,pine,4.1,.58,-36.65,1,1,1,0,pi/2)
 for(let i=-5;i<=5;i++){
  const len=2*Math.sqrt(.674**2-(i*.11)**2)
  block(iron,4.1+i*.11,.56,-36.65,.017,.018,len)
  block(iron,4.1,.57,-36.65+i*.11,len,.018,.017)
 }
 block(pine,6,.52,-36.65,.73,.075,.36)
 for(const s of [-1,1]){
  for(const x of [4.1+s*.51,6+s*.34]){
   block(iron,x,2.96,-36.65,.072,.27,.24)
   pebble(amber,x,2.83,-36.65,.055)
  }
  for(const k of [-1,1])item(tube,iron,4.1+s*.51,1.71,-36.65+k*.22,.017,2.31,.017,0,-k*.193)
  rod(iron,6+s*.34,1.68,-36.65,.016,2.32)
 }
 // Низкие пеньки для балансирования.
 for(let i=0;i<7;i++){
  const x=-6.7+i*.71,z=-32.95+Math.sin(i*.45)*1.5,h=.21+Math.sin(i*.5)*.19
  rod(timber[1],x,h/2,z,.26,h)
  rod(cream,x,h,z,.254,.022)
 }
}
