// Силуэты на склонах. Дома, кровли и продолжение улицы собраны в одну сетку.
function addTown(height,common,uniforms){
 let seed=741
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 const altitude=(x,z)=>height(x,z,Math.hypot(x,z),Math.atan2(x,z))
 const vertices=[],info=[],grid=[]
 function face(a,b,c,d,tone,id,rows=0){
  // Целое число пролётов по ширине стены. Ряды отсчитываем от карниза.
  const cols=Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/3.4)
  for(const p of [a,b,c,a,c,d]){
   vertices.push(...p);info.push(tone,id)
   grid.push(p===b||p===c?cols:0,(d[1]-p[1])/3.05,rows)
  }
 }
 // Улица за границей квартала скрывается в предгорьях.
 const road=x=>24+Math.sign(x)*(1-Math.cos(Math.max(0,Math.abs(x)-108)*.017))*31
 for(const side of [-1,1]){
  let prev
  for(let i=0;i<=123;i++){
   const x=side*(107.95+i*1.55),z=road(x)
   const pair=[-1,1].map(s=>[x,altitude(x,z+s*3.6)+.055+Math.min(.36,i*.012),z+s*3.6])
   if(prev)face(prev[0],prev[1],pair[1],pair[0],-.12,0)
   prev=pair
  }
 }
 // Низкие дома и группы многоквартирных зданий с просветами между ними.
 const plots=[]
 function build(x,z,w,d,h,angle,cottage){
  const r=Math.hypot(x,z),radius=Math.hypot(w,d)/2
  if(Math.abs(x)<93+radius&&z>-139-radius&&z<20+radius)return
  if(r<114||r>295||Math.abs(z-road(x))<radius+6||plots.some(p=>Math.hypot(x-p.x,z-p.z)<radius+p.radius+2))return
  const cos=Math.cos(angle),sin=Math.sin(angle)
  const point=(u,v,y)=>[x+u*cos-v*sin,y,z+v*cos+u*sin]
  const corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]]
  const ground=corners.map(([u,v])=>{const [X,,Z]=point(u,v,0);return altitude(X,Z)})
  const low=Math.min(...ground),high=Math.max(...ground)
  if(high-low>h*.58)return
  plots.push({x,z,radius})
  const y=(high+low)/2+h
  const bottom=corners.map(([u,v])=>point(u,v,low-2))
  const top=corners.map(([u,v])=>point(u,v,y))
  const tint=.55+rnd()*.42,id=plots.length
  const rows=Math.floor((y-high-.18)/3.05)
  for(let j=0;j<4;j++){
   const k=(j+1)%4
   face(bottom[j],bottom[k],top[k],top[j],tint,id,rows)
  }
  const ridge=y+(cottage?2.3:1.65+.35*(id%4)),roof=cottage?-.44:-.72
  const left=point(-w*.32,0,ridge),right=point(w*.32,0,ridge)
  face(top[0],top[1],right,left,roof,0)
  face(top[2],top[3],left,right,roof,0)
  face(top[3],top[0],left,left,roof,0)
  face(top[1],top[2],right,right,roof,0)
 }
 for(const [x,z,angle] of [[-159,-159,.32],[-27,-202,-.17],[156,-137,.7],[202,38,.18],[85,182,-.32],[-186,94,.21],[-228,-37,.1]]){
  for(let row=0;row<2;row++)for(let j=-2;j<=2;j++){
   const a=j*34,b=(row-.5)*34
   build(x+a*Math.cos(angle)-b*Math.sin(angle),z+a*Math.sin(angle)+b*Math.cos(angle),18+11*rnd(),12,10+Math.floor(6*rnd())*2.85,angle,false)
  }
 }
 for(let i=0;i<450;i++){
  const x= Math.round((rnd()-.5)*32)*16,z=Math.round((rnd()-.5)*30)*16
  if(Math.sin(x*.038+z*.023)+Math.cos(z*.065)<.34)continue
  build(x+rnd()*3,z+rnd()*3,8+rnd()*4,7+rnd()*2,4+rnd()*4,.15,true)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 g.setAttribute('surface',new T.Float32BufferAttribute(info,2))
 g.setAttribute('facade',new T.Float32BufferAttribute(grid,3))
 g.computeVertexNormals()
 const material=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{...uniforms,lamps},
  vertexShader:`
   attribute vec2 surface;
   attribute vec3 facade;
   varying vec3 cells;
   varying vec3 P,N;
   varying vec2 S;
   void main(){
    P=position;N=normal;S=surface;cells=facade;
    gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
   }`,
  fragmentShader:common+`
   uniform float lamps;
   varying vec3 cells;
   varying vec3 P,N;
   varying vec2 S;
   void main(){
    float dist=smoothstep(110.,300.,length(P.xz));
    float sunSide=max(0.,dot(gl_FrontFacing?N:-N,dir));
    vec3 wall=mix(vec3(.13,.17,.23),vec3(.185,.235,.262),day)*S.x;
    if(S.x<0.)wall=S.x<-.6?vec3(.135,.145,.15):S.x<-.3?vec3(.166,.104,.082):vec3(.095,.107,.11);
    vec3 lit=wall*(.10+.38*day+sunlight*sunSide*.45);
    vec3 c=mix(atmosphere(lit,P),horizon(),.055+.025*day+.055*dist);
    if(S.y>0. && cells.y<cells.z){
     vec2 coord=cells.xy;
     float light=fract(sin(dot(floor(coord),vec2(41.14,13.9))+S.y*21.12)*4375.18);
     vec2 delta=abs(fract(coord)-.5);
     vec2 aa=min(vec2(.24),fwidth(coord)*.5);
     vec2 size=vec2(.18,.20);
     vec2 mask=1.-smoothstep(size-aa,size+aa,delta);
     c*=1.-.20*mask.x*mask.y*day*(1.-dist*.6);
     c+=vec3(.49,.24,.069)*mask.x*mask.y*smoothstep(.76,.995,light)*lamps*(1.-mist*.5);
    }
    gl_FragColor=vec4(c,1.);
    #include <encodings_fragment>
   }`
 })
 const town=new T.Mesh(g,material)
 town.name='Town';scene.add(town)
 return (x,z)=>Math.abs(z-road(x))<4.6||plots.some(p=>Math.abs(x-p.x)<p.radius&&Math.hypot(x-p.x,z-p.z)<p.radius*.87)
}
