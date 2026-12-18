// Тёплый свет над столом и рабочей поверхностью. Общая яркость с фонарями парка.
function lightPavilions(material){
 material.onBeforeCompile=s=>{
  s.uniforms.lamps=lamps
  s.vertexShader='varying vec3 terrace;\n'+s.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   #ifdef USE_INSTANCING
    terrace=(instanceMatrix*vec4(position,1.)).xyz;
   #else
    terrace=position;
   #endif
  `)
  s.fragmentShader='uniform float lamps;varying vec3 terrace;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
   
   if(terrace.x>12.5 && terrace.z< -107.){
    vec3 p=terrace-vec3(terrace.x<23.5?17.:30.,0.,-111.);
    float table=length((p.xz-vec2(-.35,.79))*vec2(.56,1.));
    float counter=length(vec2(max(abs(p.x)-2.55,0.),p.z+2.61));
    float shade=1.-smoothstep(2.85,3.08,p.y);
    float warm=.64/(1.+table*table)+.76/(1.+counter*counter*3.);
    float strip=exp(-5.*abs(p.y-2.7))*exp(-2.*abs(p.z+2.8));
    float under=1.-smoothstep(0.,.4,abs(p.z-.78)-.95);
    float contact=under*(1.-smoothstep(1.8,2.45,abs(p.x+(terrace.x<23.5?.35:-.35))));
    if(p.y<.16)shade+=contact+1.45*(1.-smoothstep(.32,.85,abs(p.z+2.34)));
    outgoingLight*=1.-shade*.26;
    outgoingLight+=diffuseColor.rgb*vec3(1.12,.55,.22)*lamps*min(shade,1.)*(warm+strip);
   }
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
  `)
 }
}

function buildBarbecue(board){
 const box=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,14)
 const slab=new T.BoxGeometry(),steel=new T.BoxGeometry(),hood=new T.CylinderGeometry(.28,1,1,4,1,false,Math.PI/4)
 const shade=new T.CylinderGeometry(.18,1,1,20,1,true)
 const leaf=new T.SphereGeometry(1,6,5),pot=new T.CylinderGeometry(1,.73,1,16)
 const lathe=points=>new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),32)
 const cup=lathe([[0,0],[.036,0],[.05,.13],[.049,.134],[.044,.134],[.031,.012],[0,.012]])
 const plate=lathe([[0,0],[.081,0],[.14,.019],[.146,.026],[.142,.029],[.09,.009],[0,.008]])
 const pi=Math.PI,V=T.Vector3
 const spout=new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>new V(0,.15*Math.sin(pi*i/12),-.15*Math.cos(pi*i/12)))),24,.021,12,false)
 const groups=new Map()
 const iron=0x303133,black=0x191b1d,oak=0xac7549,stone=0x706961,metal=0x98958c
 let seed=457
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function put(g,c,x,y,z,w,h,d,rx=0,rz=0,lit=false){
  if(!groups.has(g))groups.set(g,[])
  const q=new T.Quaternion().setFromEuler(new T.Euler(rx,0,rz))
  groups.get(g).push([new T.Matrix4().compose(new V(x,y,z),q,new V(w,h,d)),new T.Color(c).convertSRGBToLinear(),lit])
 }
 const bulb=new T.SphereGeometry(1,10,8),strip=new T.BoxGeometry()
 for(const x of [17,30]){
  const b=(c,u,y,v,w,h,d)=>put(c===metal?steel:box,c,x+u,y,v-111,w,h,d)
  const plank=(u,y,v,w,h,d,c=oak)=>board(c,x+u,y,v-111,w,h,d)
  const rod=(c,u,y,v,r,h,rx=0,rz=0)=>put(round,c,x+u,y,v-111,r,h,r,rx,rz)
  const lamp=(u,y,v,r)=>put(bulb,0xffdd97,x+u,y,v-111,r,r*1.16,r,0,0,true)
  // Подиум с широким входом и плоской фальцевой кровлей.
  b(iron,0,.006,0,7.78,.14,6.34)
  for(let i=-19;i<=19;i++)plank(0,.105,i*.162,7.8,.06,.156,0xa78466)
  plank(0,.047,3.37,3.9,.108,.4)
  b(iron,0,3.17,0,8.06,.23,6.68)
  for(let i=-9;i<=9;i++)b(0x444749,i*.416,3.305,0,.038,.046,6.63)
  for(let i=-18;i<=18;i++)plank(0,3.025,i*.172,7.84,.064,.166,0xba8050)
  for(const s of [-1,1]){
   for(const j of [-1,1])b(iron,s*3.68,1.55,j*2.94,.174,3.02,.174)
   b(iron,s*3.68,1.55,-.54,.112,3.02,.116)
   for(let i=0;i<17;i++)b(i%3?oak:0x91613d,s*3.68,.31+i*.159,-1.72,.087,.102,2.39)
   for(let i=1;i<4;i++)b(iron,s*(3.68-i*.157),1.55,2.94,.068,2.88,.141)
   b(iron,s*2.16,2.94,0,.105,.12,6.13)
  }
  b(iron,0,1.56,-2.96,7.34,2.87,.12)
  for(let i=-8;i<=8;i++)plank(0,1.584+i*.164,-2.855,7.18,.158,.068,0x96613e)
  // Фартук, встроенные шкафы, ниша с поленьями и гриль.
  const g=x===17?1.24:-1.24,side=Math.sign(g)
  put(slab,stone,x+g,1.92,-113.783,2.1,2.04,.065)
  b(black,0,.56,-2.71,6.26,.85,.12)
  b(black,0,.175,-2.38,6.26,.081,.78)
  for(const sign of [-1,1]){

   b(black,sign*3.1,.58,-2.38,.06,.79,.78)
   b(black,g+sign*.63,.58,-2.38,.05,.79,.78)
  }
  // Четыре участка камня вокруг сквозного выреза.
  const sink=-1.66*side
  for(const sign of [-1,1]){
   const width=3.21-sign*sink-.38
   put(slab,0x54504b,x+sign*(3.21-width/2),1.019,-113.36,width,.092,.94)
  }
  put(slab,0x54504b,x+sink,1.019,-113.695,.76,.092,.27)
  put(slab,0x54504b,x+sink,1.019,-112.995,.76,.092,.21)
  for(let i=0;i<10;i++){
   const u=(i-4.5)*.62
   if(Math.abs(u-g)<.59)continue
   b(0x383938,u,.59,-1.972,.604,.745,.055)
   b(metal,u,.884,-1.905,.244,.017,.021)
   for(const j of [-1,1])b(metal,u+j*.101,.884,-1.928,.016,.016,.045)
  }
  firewood(x+g,random)
  b(metal,g,1.128,-1.955,1.405,.145,.038)
  // Жаровня, выдвижной сборник и три газовые горелки под рассекателями.
  b(black,g,1.154,-1.99,1.42,.18,.053)
  b(black,g,1.075,-2.37,1.42,.02,.81)
  b(0x45474a,g,1.096,-2.37,1.31,.02,.698)
  b(iron,g,1.036,-1.88,1.24,.05,.025)
  b(metal,g,1.036,-1.859,.27,.016,.024)
  for(const j of [-1,1]){
   b(iron,g+j*.682,1.36,-2.37,.055,.59,.81)
   b(metal,g,1.297,-2.37+j*.339,1.353,.027,.035)
  }
  b(iron,g,1.36,-2.75,1.42,.59,.062)
  for(const j of [-1,0,1]){
   const u=g+j*.41
   rod(metal,u,1.158,-2.37,.032,.716,pi/2)
   for(const sign of [-1,1]){
    put(box,0x575557,x+u+sign*.046,1.214,-113.37,.108,.012,.65,0,-sign*.47)
    for(let n=-6;n<=6;n++)rod(black,u+sign*.031,1.158,-2.37+n*.046,.005,.006,0,pi/2)
   }
  }
  for(let i=-12;i<=12;i++)rod(metal,g+i*.052,1.32,-2.37,.0095,.714,pi/2)
  for(let i=-1;i<=1;i++){
   const knob=g+i*.26
   rod(black,knob,1.137,-1.922,.053,.045,pi/2)
   rod(metal,knob,1.137,-1.893,.041,.03,pi/2)
   b(black,knob,1.162,-1.876,.006,.026,.005)
  }
  b(black,g,1.717,-2.37,1.54,.139,.895)
  put(hood,iron,x+g,2.085,-113.37,1.06,.609,.61)
  b(black,g,2.95,-2.37,.42,1.26,.355)
  b(iron,g,3.61,-2.37,.55,.083,.48)
  // Мойка, высокий излив и полки с керамикой.
  // Чаша глубиной 22 см, бортик и сливная сетка.
  for(const sign of [-1,1]){
   b(metal,sink+sign*.373,.96,-2.33,.014,.227,.46)
   b(metal,sink,.96,-2.33+sign*.223,.736,.227,.014)
   b(metal,sink+sign*.391,1.071,-2.33,.05,.012,.51)
   b(metal,sink,1.071,-2.33+sign*.236,.732,.012,.04)
  }
  b(0x777b7c,sink,.85,-2.33,.76,.015,.46)
  rod(metal,sink,.86,-2.33,.049,.006)
  rod(black,sink,.864,-2.33,.034,.004)
  for(let i=-2;i<=2;i++)b(metal,sink+i*.011,.867,-2.33,.004,.003,.061)
  rod(metal,sink,1.11,-2.646,.036,.09)
  rod(metal,sink,1.235,-2.646,.021,.34)
  rod(metal,sink+.053,1.145,-2.646,.014,.107,0,pi/2)
  rod(metal,sink+.104,1.183,-2.646,.009,.092)
  put(spout,metal,x+sink,1.402,-113.496,1,1,1)
  rod(metal,sink,1.356,-2.346,.023,.094)
  for(const y of [1.82,2.33]){
   plank(-1.58*side,y,-2.61,2.95,.058,.356)
   for(let j=0;j<6;j++){
    const u=(-2.82+j*.206)*side,r=.057+.029*random(),h=.12+.16*random()
    rod([0xe4d9bd,0x606f5c,0xb87850][j%3],u,y+.03+h/2,-2.57,r,h)
    rod(oak,u,y+.047+h,-2.57,r*1.055,.026)
    rod(black,u,y+.032+h,-2.57,r*.99,.006)
   }
  }
  put(strip,0xffdf9c,x,2.846,-113.71,6.88,.032,.038,0,0,true)
  // Стол и две длинные скамьи на стальных рамах.
  const mid=-.35*side
  for(const [v,y,n,w] of [[.78,.902,7,4.24],[-.122,.577,3,3.92],[1.682,.577,3,3.92]]){
   for(let i=0;i<n;i++)plank(mid,y,v+.146*(i-(n-1)/2),w,.074,.14,0xc28b58)
   for(const s of [-1,1]){
    const u=mid+s*1.54
    for(const j of [-1,1])b(iron,u,y*.5+.05,v+j*(n*.069-.062),.076,y-.16,.07)
    for(const h of [.174,y-.065])b(iron,u,h,v,.081,.064,n*.14)
   }
  }
  for(const s of [-1,0,1]){
   const u=mid+s*1.21
   rod(black,u,2.68,.78,.012,.641)
   put(shade,iron,x+u,2.266,-110.22,.232,.261,.232)
   lamp(u,2.118,.78,.082)
  }
  // Кашпо с зеленью на столе и у мойки.
  for(const [u,y,v,r] of [[mid,.94,.78,.129],[-2.79*side,1.066,-2.36,.154],[-.51*side,1.066,-2.52,.1]]){
   put(pot,0xb26948,x+u,y+r*.62,v-111,r,r*1.24,r)
   rod(0x433931,u,y+r*1.24,v,r*.91,.014)
   for(let k=0;k<28;k++){
    const a=k*2.4,d=r*random(),h=r*(.44+random()*.68)
    put(leaf,[0x507442,0x789855,0x396039][k%3],x+u+d*Math.cos(a),y+r*1.25+h*.74,v-111+d*Math.sin(a),r*.27,h,r*.23,Math.sin(a)*.8,-Math.cos(a)*.8)
   }
  }
  for(const s of [-1,1]){
   const u=mid+s*.91
   for(let k=0;k<4;k++)put(plate,0xe6dac4,x+u,.94+k*.014,-110.22,1,1,1)
   for(const j of [-1,1])put(cup,0x597368,x+u+.27*s,.94,.78+j*.116-111,1,1,1)
  }
  // Провисающий трос с небольшими лампочками вдоль фасада.
  const height=t=>2.96-.43*(1-t*t)
  for(let i=-11;i<=11;i++){
   const t=i/11,u=3.62*t,y=height(t)
   const slope=.86*t/3.67
   rod(black,u,y,2.92,.009,.334*Math.sqrt(1+slope*slope),0,Math.atan(slope)-pi/2)
   if(i%2===0){rod(iron,u,y-.051,2.92,.019,.108);lamp(u,y-.143,2.92,.054)}
  }
 }
 for(const [geo,list] of groups){
  const lit=list[0][2]
  const mat=lit?new T.MeshBasicMaterial():new T.MeshStandardMaterial({
   side:geo===shade?T.DoubleSide:T.FrontSide,
   roughness:geo===steel||geo===round?.36:geo===slab?.72:.64
  })
  if(lit)mat.onBeforeCompile=s=>{
   s.uniforms.lamps=lamps
   s.fragmentShader='uniform float lamps;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.45+lamps*1.55;')
  }
  else {
   lightPavilions(mat)
   const lighting=mat.onBeforeCompile
   mat.customProgramCacheKey=()=>geo===slab?'granite':'kitchen'
   mat.onBeforeCompile=s=>{
    lighting(s)
    s.fragmentShader=s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
     
     vec3 N=inverseTransformDirection(normal,viewMatrix);
     vec3 ray=reflect(normalize(terrace-cameraPosition),N);
     float edge=pow(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))),3.);
     float daylight=1.-.77*lamps;
     float highlight=smoothstep(-.42,.68,ray.y);
     outgoingLight+=daylight*(.009+.064*diffuseColor.rgb)*highlight;
     outgoingLight+=vec3(.048,.043,.036)*edge*daylight;
     ${geo===slab?`
      vec3 grain=floor(terrace*320.);
      vec3 a=fract(grain*.1031);
      a+=dot(a,a.yzx+33.33);
      float fleck=fract((a.x+a.y)*a.z)-.5;
      outgoingLight*=1.+fleck*.66*(1.-smoothstep(3.,8.,length(vViewPosition)));
     `:geo===steel||geo===round?`
      float sky=smoothstep(-.18,.12,ray.y)-smoothstep(.33,.53,ray.y);
      outgoingLight+=daylight*vec3(.4,.44,.46)*sky*diffuseColor.rgb;
     `:''}
    gl_FragColor = vec4( outgoingLight, diffuseColor.a );
    `)
   }
  }
  const mesh=new T.InstancedMesh(geo,mat,list.length)
  list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.castShadow=mesh.receiveShadow=!lit
  mesh.name='Барбекю';scene.add(mesh)
 }
}

// Колотые дрова. Соседние поленья делят линию раскола, но торцы выступают по-разному.
function firewood(x,random){
 const pos=[],uv=[],colors=[],faces=[]
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const ctx=canvas.getContext('2d')
 for(let k=0;k<16;k++){
  ctx.save();ctx.translate(k%4*128,Math.floor(k/4)*128)
  ctx.beginPath();ctx.rect(0,0,128,128);ctx.clip()
  ctx.fillStyle='#e8e0d0';ctx.fillRect(0,0,128,128)
  ctx.translate(random()*110,random()*148)
  const phase=random()*6.28
  for(let r=3;r<205;r+=2+random()*4){
   ctx.beginPath()
   for(let i=0;i<=100;i++){
    const a=i*Math.PI/50,R=r*(1+.043*Math.sin(a*3+phase)+.026*Math.cos(a*7))+.9*random()
    ctx.lineTo(R*Math.cos(a),R*Math.sin(a)*.87)
   }
   ctx.lineWidth=.5+random()*1.7;ctx.strokeStyle='rgba(91,60,31,.42)';ctx.stroke()
  }
  for(let j=0;j<6;j++){
   ctx.rotate(1+random());ctx.beginPath();ctx.moveTo(0,0)
   const end=12+random()*64
   for(let i=3;i<end;i+=3)ctx.lineTo(i,random()*3-1.5)
   ctx.strokeStyle='#563e2c';ctx.lineWidth=.6+random();ctx.stroke()
  }
  ctx.restore()
 }
 const pixels=ctx.getImageData(0,0,512,512)
 for(let i=0;i<pixels.data.length;i+=4){
  const n=58*(random()-.5)
  for(let j=0;j<3;j++)pixels.data[i+j]+=n
 }
 ctx.putImageData(pixels,0,0)
 const map=new T.CanvasTexture(canvas)
 const line=(x,i)=>.222+.138*i+(i?.024*Math.sin(x*13+i*4)+.015*Math.sin(x*21-i):0)
 for(let i=0;i<5;i++){
  const count=6+Math.floor(random()*3)
  let left=-.59,tilt=0
  for(let j=0;j<count;j++){
   const right=j===count-1?.59:-.59+1.18*(j+1)/count+.06*(random()-.5)
   const next=j===count-1?0:.098*(random()-.5)
   if(i===4&&j===0&&random()>.4){left=right;tilt=next;continue}
   const cx=(left+right)/2,cy=line(cx,i)+.069
   const contour=[[left,line(left,i)+.027],[left+.025,line(left,i)], [right-.024,line(right,i)],
    [right,line(right,i)+.024],[right+next,line(right+next,i+1)-.032],
    [right+next-.035,line(right+next,i+1)], [left+tilt+.032,line(left+tilt,i+1)],[left+tilt,line(left+tilt,i+1)-.025]]
   const base=pos.length/3,k=Math.floor(random()*16),z=-113.055+random()*.102
   const c=new T.Color([0xcda476,0xe1b987,0xe1bc94,0xb68b60,0xc89762][Math.floor(random()*5)]).convertSRGBToLinear()
   const slope=(random()-.5)*.34
   for(let t=0;t<4;t++){
    for(const [u,v] of contour){
     const scale=[.76,.87,.95,.91][t],d=(u-cx)*scale,h=(v-cy)*scale
     pos.push(x+cx+d,cy+h,z+d*slope-[0,.002,.009,.54][t])
     uv.push((k%4+.5+d*3.3)/4,(Math.floor(k/4)+.5+h*3.3)/4)
     const color=t<2?c:new T.Color(0x63452e).convertSRGBToLinear()
     colors.push(...color.clone().multiplyScalar([1.05,.89,.66+random()*.44,.16][t]).toArray())
    }
   }
   for(let n=1;n<7;n++)faces.push(base,base+n,base+n+1)
   for(let n=base;n<base+24;n++){
    const b=n+(n%8===7?-7:1)
    faces.push(n,n+8,b,b,n+8,b+8)
   }
   left=right;tilt=next
  }
 }
 const geo=new T.BufferGeometry()
 for(const [name,values,size] of [['position',pos,3],['uv',uv,2],['color',colors,3]])geo.setAttribute(name,new T.Float32BufferAttribute(values,size))
 geo.setIndex(faces);geo.computeVertexNormals()
 const mat=new T.MeshStandardMaterial({map,vertexColors:true,roughness:1,bumpMap:map,bumpScale:.00065})
 lightPavilions(mat)
 const logs=new T.Mesh(geo,mat)
 logs.name='Поленница';logs.castShadow=logs.receiveShadow=true;scene.add(logs)
}
