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
  s.fragmentShader='uniform float lamps;varying vec3 terrace;\n'+s.fragmentShader.replace('#include <envmap_fragment>',`
   #include <envmap_fragment>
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
    outgoingLight+=diffuseColor.rgb*vec3(1.45,.69,.26)*lamps*min(shade,1.)*(warm+strip);
   }
  `)
 }
}

function buildBarbecue(board){
 const box=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,14)
 const sphere=new T.SphereGeometry(1,12,8),hood=new T.CylinderGeometry(.28,1,1,4,1,false,Math.PI/4)
 const shade=new T.CylinderGeometry(.18,1,1,20,1,true)
 const leaf=new T.SphereGeometry(1,6,5),pot=new T.CylinderGeometry(1,.73,1,16)
 const groups=new Map(),pi=Math.PI,V=T.Vector3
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
  const b=(c,u,y,v,w,h,d)=>put(box,c,x+u,y,v-111,w,h,d)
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
  const g=x===17?1.52:-1.52,side=Math.sign(g)
  b(stone,g,1.92,-2.783,2.1,2.04,.065)
  b(black,0,.56,-2.38,6.26,.85,.78)
  b(0x484544,0,1.019,-2.36,6.42,.092,.94)
  for(let i=0;i<10;i++){
   const u=(i-4.5)*.62
   if(Math.abs(u-g)<.59)continue
   b(0x383938,u,.59,-1.972,.604,.745,.055)
   b(metal,u,.884,-1.931,.244,.018,.031)
  }
  for(let i=0;i<4;i++)for(let j=0;j<7;j++){
   const u=g+(j-3)*.156+(i%2)*.04,y=.304+i*.15,r=.061+random()*.015
   rod(0x5a3926,u,y,-1.952,r,.24,pi/2)
   rod(i%2?0xc99360:0xe0b178,u,y,-1.83,r*.86,.009,pi/2)
  }
  b(black,g,1.146,-2.37,1.42,.19,.81)
  for(const s of [-1,1])b(iron,g+s*.682,1.42,-2.37,.055,.46,.81)
  b(iron,g,1.42,-2.75,1.42,.46,.062)
  for(let i=-15;i<=15;i++)rod(metal,g+i*.041,1.256,-2.37,.009,.73,pi/2)
  for(let i=-1;i<=1;i++)rod(metal,g+i*.26,1.137,-1.949,.042,.058,pi/2)
  b(black,g,1.717,-2.37,1.54,.139,.895)
  put(hood,iron,x+g,2.085,-113.37,1.06,.609,.61)
  b(black,g,2.95,-2.37,.42,1.26,.355)
  b(iron,g,3.61,-2.37,.55,.083,.48)
  // Мойка, высокий излив и полки с керамикой.
  const sink=-1.66*side
  b(metal,sink,1.073,-2.33,.83,.018,.51)
  b(black,sink,1.085,-2.33,.75,.012,.436)
  rod(metal,sink,1.26,-2.646,.023,.4)
  rod(metal,sink,1.451,-2.53,.023,.26,pi/2)
  rod(metal,sink,1.397,-2.41,.023,.118)
  for(const y of [1.82,2.33]){
   plank(-1.58*side,y,-2.61,2.95,.058,.356)
   for(let j=0;j<6;j++){
    const u=(-2.82+j*.206)*side,r=.057+.029*random(),h=.12+.16*random()
    rod([0xe4d9bd,0x606f5c,0xb87850][j%3],u,y+.03+h/2,-2.57,r,h)
    rod(oak,u,y+.04+h,-2.57,r*.95,.024)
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
   for(let k=0;k<4;k++)rod(0xe6dac4,u,.951+k*.019,.78,.145,.016)
   for(const j of [-1,1])put(pot,0x597368,x+u+.27*s,1.006,.78+j*.116-111,.051,.132,.051)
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
  const mat=lit?new T.MeshBasicMaterial():new T.MeshLambertMaterial({side:geo===shade?T.DoubleSide:T.FrontSide})
  if(lit)mat.onBeforeCompile=s=>{
   s.uniforms.lamps=lamps
   s.fragmentShader='uniform float lamps;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=.45+lamps*1.55;')
  }
  else lightPavilions(mat)
  const mesh=new T.InstancedMesh(geo,mat,list.length)
  list.forEach(([matrix,color],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,color)})
  mesh.castShadow=mesh.receiveShadow=!lit
  mesh.name='Барбекю';scene.add(mesh)
 }
}
