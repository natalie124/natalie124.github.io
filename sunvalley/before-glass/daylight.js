// Часы и свет. Условное летнее время, без привязки к календарю.
const clock=$('.js-clock'), play=$('.js-play'), hour={value:14}, lamps={value:0}
const midnight=['101d39','314973','111c31','7093da',.32,'91baff',.29]
const sky=[
 [0,...midnight],[4,...midnight],
 [5,'535989','f2aaa3','574e6c','acb8ff',.5,'ffbab2',.14],
 [6,'91b4e0','ffdebd','cbb5a5','dceaff',.66,'ffac62',.85],
 [8,'98c9e7','fff2d7','e1d8be','ecf5ff',.76,'ffd093',1.3],
 [13,'99c5e3','f6f6ed','dfdfd3','f8faff',.81,'fff1dd',1.32],
 [16,'b0cfe3','fff2d9','e1d8c6','fff8f4',.8,'ffe3b4',1.35],
 [18,'d6bbbd','ffce92','d4a886','ffe2cc',.69,'ffae59',1.25],
 [19,'aa8fc2','ffa399','aa7991','ffbbcc',.62,'ff8160',.86],
 [19.75,'74689e','ff9fb1','695677','cfb4ff',.52,'ffae96',.28],
 [20.6,'393e75','b37da2','373752','9dabff',.42,'97abff',.23],
 [22,...midnight],[24,...midnight]
]
const smooth=(t,a,b)=>T.MathUtils.smoothstep(t,a,b)
const lights=[]
// Все грани одного эркера получают одинаковый график освещения.
function setupLights(){
 house.traverse(o=>{
  if(!o.isMesh)return
  const m=o.material
  if(m.name==='Light'){lights.push(m);return}
  if(!m.name.startsWith('Glass'))return
  const g=o.geometry,p=g.attributes.position, rooms=[]
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),z=p.getZ(i),a=Math.abs(x)
   const cuts=z>0?[2.56,4.25,8,10.46,13.7,16,19.5,22]:[2,5,7.78,10.5,13.3,16.2,19,21.8]
   const room=cuts.filter(v=>a>v).length
   rooms.push(1+room+(x<0?10:0)+(z<0?20:0)+part(o)*40)
  }
  g.setAttribute('roomId',new T.Float32BufferAttribute(rooms,1))
  m.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{hour,lamps})
   shader.vertexShader=`attribute float roomId;
    uniform float hour, lamps;
    varying vec3 warm;
    float randRoom(float k){return fract(sin(k * 13.231) * 4387.1);}
    `+shader.vertexShader.replace('#include <begin_vertex>',`
    #include <begin_vertex>
    float onAt=17.85+randRoom(roomId)*3.35;
    float offAt=21.7+randRoom(roomId+217.)*4.6;
    float wake=4.4+randRoom(roomId+445.)*2.8;
    float t=hour<4.?hour+24.:hour;
    float evening=smoothstep(onAt,onAt+.38,t)*(1.-smoothstep(offAt,offAt+.45,t));
    float morning=smoothstep(wake,wake+.32,hour)*(1.-smoothstep(wake+.55,wake+1.6,hour));
    float power=max(evening,morning*.72)*step(.23,randRoom(roomId+67.));
    if(abs(position.x)>14.1 && abs(position.x)<15.8 && position.z>7.)power=lamps*.65;
    vec3 tint=mix(vec3(1.,.34,.085),vec3(1.,.79,.48),randRoom(roomId+8.));
    warm=tint*power*(.45+.8*randRoom(roomId+120.))*(.72+.32*fract((position.y-1.08)/3.12));
    `)
   shader.fragmentShader='varying vec3 warm;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=warm;')
  }
 })
 // Мягкий свет вдоль дорожки и под козырьками.
 const c=document.createElement('canvas');c.width=c.height=128
 const ctx=c.getContext('2d'),gradient=ctx.createRadialGradient(64,64,0,64,64,64)
 gradient.addColorStop(0,'#ffd381');gradient.addColorStop(.42,'#ffad4770');gradient.addColorStop(1,'#ffaf4200')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
 const tex=new T.CanvasTexture(c)
 for(const sign of [-1,1]){
  for(const x of [10.8,19.1,28]){
   const pool=new T.Mesh(new T.PlaneGeometry(6,2.6),poolMat)
   pool.rotation.x=-Math.PI/2;pool.position.set(x*sign,.018,14.5);scene.add(pool)
  }
  for(const x of [10.8,19.1,28,14.96]){
   const glow=new T.Sprite(haloMat)
   glow.position.set(x*sign,3.56,x===14.96?10.54:13)
   glow.scale.set(x===14.96?7:2.7,2.7,1);scene.add(glow)
  }
 }
 poolMat.map=haloMat.map=tex
}
const glowOpts={transparent:true,depthWrite:false,blending:T.AdditiveBlending}
const poolMat=new T.MeshBasicMaterial(glowOpts),haloMat=new T.SpriteMaterial(glowOpts)
function updateTime(render=true){
 const h=hour.value, i=sky.findIndex(row=>row[0]>h),a=sky[i-1],b=sky[i]
 const f=(h-a[0])/(b[0]-a[0])
 const color=n=>new T.Color('#'+a[n]).lerp(new T.Color('#'+b[n]),f)
 const mix=n=>T.MathUtils.lerp(a[n],b[n],f)
 const phase=h<4.5?'Ночь':h<6?'Рассвет':h<11?'Утро':h<17?'День':h<18.8?'Золотой час':h<20.5?'Сумерки':h<22?'Вечер':'Ночь'
 $('.js-phase').textContent=phase
 const time=[Math.floor(h),Math.floor(h*60+1e-6)%60].map(x=>String(x).padStart(2,'0')).join(':')
 $('.js-time').textContent=time;clock.setAttribute('aria-valuetext',time)
 main.style.background='linear-gradient(#'+color(1).getHexString()+',#'+color(2).getHexString()+' 48%,#'+color(3).getHexString()+')'
 document.body.classList.toggle('is-night',h<5.4||h>=19.4)
 hemi.intensity=mix(5);hemi.color.copy(color(4));hemi.groundColor.copy(color(2))
 sun.color.copy(color(6));sun.intensity=mix(7)
 const arc=(h>=5.5&&h<=19.5 ? (h-12.5)/14 : .5+((h+4.5)%24)/10)*Math.PI
 sun.position.set(55*Math.sin(arc),17+43*Math.max(0,Math.cos(arc))+23*Math.max(0,-Math.cos(arc)),32)
 ren.shadowMap.needsUpdate=true
 lamps.value=1-smooth(h,5,6.25)+smooth(h,18.6,19.65)
 lights.forEach(m=>{m.emissive.setRGB(1,.52,.16);m.emissiveIntensity=.08+1.9*lamps.value})
 poolMat.opacity=.58*lamps.value;haloMat.opacity=.55*lamps.value
 if(render)draw()
}
let frame=0,last=0
function tick(now){
 frame=requestAnimationFrame(tick)
 if(now-last<40)return
 hour.value=(hour.value+Math.min(200,now-last)/3000)%24
 last=now;clock.value=Math.floor(hour.value*60);updateTime()
}
function playback(active){
 cancelAnimationFrame(frame);frame=0
 play.textContent=active?'Ⅱ':'▶'
 play.title=active?'Пауза':'Запустить смену суток'
 play.setAttribute('aria-label',play.title)
 if(active){last=performance.now();frame=requestAnimationFrame(tick)}
}
play.onclick=()=>playback(!frame)
clock.oninput=()=>{playback(false);hour.value=clock.valueAsNumber/60;updateTime()}
playback(false);updateTime(false)

