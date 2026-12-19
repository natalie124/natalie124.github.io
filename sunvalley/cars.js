// Три общих кузова. Продольная ось X, перед автомобиля справа.
function buildFleet(cars,shade){
 const shadow=new T.InstancedMesh(new T.PlaneGeometry(),shade,cars.length)
 const matrix=new T.Matrix4(),rot=new T.Quaternion(),V=T.Vector3
 const models=[
  // полудлина, полуширина, высота, база / 2, радиус шин, пояс окон, корма, крыша, капот
  [2.29,.91,1.46,1.36,.319,.91,-1.83,-1.02,.43,1.22],
  [2.02,.86,1.51,1.27,.306,.924,-1.87,-1.51,.41,1.22],
  [2.28,.955,1.71,1.37,.362,1.04,-2.07,-1.61,.52,1.26]
 ]
 const mat=new T.MeshLambertMaterial({vertexColors:true})
 mat.onBeforeCompile=s=>{
  s.vertexShader='attribute vec3 finish; attribute vec2 coat; varying float glass,level; varying vec3 normalEye,eye;\n'+s.vertexShader.replace('#include <color_vertex>',`
   #include <color_vertex>
   vColor.rgb*=mix(vec3(1.),finish,coat.x);
   glass=coat.y;level=position.y;
  `).replace('#include <defaultnormal_vertex>','#include <defaultnormal_vertex>\nnormalEye=transformedNormal;').replace('#include <project_vertex>','#include <project_vertex>\neye=mvPosition.xyz;')
  s.fragmentShader='varying float glass,level; varying vec3 normalEye,eye;\n'+s.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
   if(glass>0.){
    vec3 r=inverseTransformDirection(reflect(normalize(eye),normalize(normalEye)),viewMatrix);
    float sky=smoothstep(-.12,.38,r.y+.05*sin(12.*r.x));
    float day=min(1.,length(vLightFront));
    float gradient=smoothstep(.89,1.65,level);
    float glint=pow(max(dot(r,normalize(vec3(.62,.37,-.71))),0.),32.);
    float band=smoothstep(.04,.24,r.y)*(1.-smoothstep(.24,.48,r.y));
    outgoingLight+=(vec3(.20,.32,.44)*sky*(.26+.85*gradient)+vec3(.31,.33,.31)*band+vec3(.44)*glint)*glass*(.035+.965*day);
   }
   gl_FragColor = vec4(outgoingLight,diffuseColor.a);`)
 }
 cars.forEach(([type,x,y,z,a],i)=>{
  const [L,W]=models[type]
  rot.setFromEuler(new T.Euler(-Math.PI/2,a,0,'YXZ'))
  shadow.setMatrixAt(i,matrix.compose(new V(x,y+.009,z),rot,new V(2.74*L,3.36*W,1)))
 })
 scene.add(shadow)
 models.forEach(([L,W,H,B,R,Y,rear,back,front,hood],type)=>{
  const pos=[],rgb=[],coats=[],idx=[],paint=-1,glass=-2,trim=0x222a30,steel=0xb9c4c8
  const tire=0x191c20,pi=Math.PI
  const up=[0,1,0]
  // Ориентация нормалей одинакова на зеркальных сторонах.
  function face(color,out,...points){
   const start=pos.length/3,c=new T.Color(color===paint?0xffffff:color===glass?0x21303a:color).convertSRGBToLinear()
   const [a,b,d]=points.map(p=>new V(...p))
   const flip=b.sub(a).cross(d.sub(a)).dot(new V(...out))<0
   for(const p of points){
    pos.push(...p);rgb.push(c.r,c.g,c.b);coats.push(color===paint?1:0,color===glass?.54:color===paint?.095:0)
   }
   for(let i=1;i<points.length-1;i++)idx.push(start,start+(flip?i+1:i),start+(flip?i:i+1))
  }
  function box(c,x,y,z,l,h,w){
   const p=(i,j,k)=>[x+i*l/2,y+j*h/2,z+k*w/2]
   for(const s of [-1,1]){
    face(c,[s,0,0],p(s,1,1),p(s,1,-1),p(s,-1,-1),p(s,-1,1))
    face(c,[0,s,0],p(1,s,1),p(1,s,-1),p(-1,s,-1),p(-1,s,1))
    face(c,[0,0,s],p(1,1,s),p(1,-1,s),p(-1,-1,s),p(-1,1,s))
   }
  }
  const base=type===2?.24:.17
  const edge=x=>W-Math.max(0,Math.abs(x)-L+.29)*.59
  const belt=x=>Y-.025*x-.18*Math.max(0,x-hood)-.09*Math.max(0,-x+rear)
  const stations=[-L,-L+.17,-L+.29,rear,hood,L-.29,L-.17,L].sort((a,b)=>a-b)
  for(let i=1;i<stations.length;i++){
   const a=stations[i-1],b=stations[i]
   if(a>=rear&&b<=hood)continue
   const p=(x,s)=>[x,belt(x),s*(edge(x)-.074)]
   face(paint,up,p(a,1),p(b,1),p(b,-1),p(a,-1))
  }
  for(const s of [-1,1]){
   const side=[0,0,s],end=[s,0,0]
   const arch=[[-L,base+.11],[-L+.17,base],[-L+.29,base]]
   for(const k of [-1,1]){
    const r=R+.043
    arch.push([B*k-r,base])
    for(let i=0;i<=10;i++)arch.push([B*k-r*Math.cos(i*pi/10),R+r*Math.sin(i*pi/10)])
    arch.push([B*k+r,base])
   }
   arch.push([L-.29,base],[L-.17,base],[L,base+.11])
   for(let i=1;i<arch.length;i++){
    const [a,h]=arch[i-1],[b,t]=arch[i]
    const p=(x,y,d=0)=>[x,y,s*(edge(x)-d)]
    if(b>a){
     face(paint,side,p(a,h),p(b,t),p(b,belt(b)-.075),p(a,belt(a)-.075))
     face(paint,side,p(a,belt(a)-.075),p(b,belt(b)-.075),p(b,belt(b),.074),p(a,belt(a),.074))
    }
    face(trim,[0,-1,0],p(a,h),p(b,t),p(b,t,.24),p(a,h,.24))
   }
   box(trim,0,base+.017,s*(W-.025),2*(B-R-.04),.069,.068)
   // Стёкла, стойки и верхняя кромка крыши
   const p=(x,y,d)=>[x,y,s*d]
   const low=x=>p(x,belt(x),W-.074),high=x=>p(x,H-.065,W-.227)
   const mid=-.30
   face(paint,side,low(rear),low(rear+.2),high(back+.16),high(back))
   face(glass,side,low(rear+.2),low(mid-.062),high(mid-.062),high(back+.16))
   face(trim,side,low(mid-.062),low(mid+.062),high(mid+.062),high(mid-.062))
   face(glass,side,low(mid+.062),low(hood-.09),high(front-.07),high(mid+.062))
   face(paint,side,low(hood-.09),low(hood),high(front),high(front-.07))
   face(paint,side,high(back),high(front),p(front-.04,H,W-.31),p(back+.05,H,W-.31))
   // Уплотнитель, зазоры дверей и пороги
   const seam=0x414447
   face(trim,side,low(rear+.17),low(hood-.055),p(hood-.055,belt(hood-.055)-.025,W-.049),p(rear+.17,belt(rear+.17)-.025,W-.049))
   const door=(x,y)=>p(x,y,W+.002)
   function joint(a,h,b,t){
    face(seam,side,door(a,h),door(a+.009,h),door(b+.009,t),door(b,t))
   }
   const cut=-B+.49
   joint(mid,base+.06,mid,belt(mid)-.075)
   joint(cut,base+.06,cut-.036,R+.22)
   joint(cut-.036,R+.22,cut-.27,belt(cut-.27)-.075)
   joint(.82,base+.06,.91,belt(.91)-.075)
   box(trim,hood-.19,Y+.033,s*(W-.036),.105,.05,.196)
   box(paint,hood-.19,Y+.084,s*(W+.078),.134,.105,.179)
   for(const x of [mid+.23,back+.15])box(steel,x,belt(x)-.129,s*W,.177,.03,.025)
   if(type===2)box(trim,-.52,H+.029,s*.578,1.86,.056,.044)
   // Бамперы, оптика и номера
   const w=edge(L),h=belt(s*L)
   face(paint,end,[s*L,base+.11,w],[s*L,base+.11,-w],[s*L,h-.075,-w],[s*L,h-.075,w])
   face(paint,end,[s*L,h-.075,w],[s*L,h-.075,-w],[s*L,h,-w+.074],[s*L,h,w-.074])
   box(trim,s*(L-.014),base+.139,0,.047,.117,1.38)
   if(s>0)box(trim,L+.007,h-.147,0,.025,.17,.78)
   if(s>0){
    for(let n=-1;n<=1;n++)box(0x545962,L+.023,h-.15+.041*n,0,.009,.012,.715)
    box(steel,L+.035,h-.15,0,.018,.065,.087)
   }else{
    box(trim,-L-.009,h-.22,0,.025,.024,.51)
    box(steel,-L-.012,h-.115,0,.03,.055,.088)
    for(const j of [-1,1])box(0x982626,-L-.028,base+.151,j*.59,.02,.038,.152)
   }
   const plate=s>0?base+.17:h-.31
   box(trim,s*(L+.032),plate,0,.026,.142,.48)
   box(0xece9df,s*(L+.049),plate,0,.012,.107,.442)
   // Мелкие отметки на номере лежат в одной плоскости
   for(let n=-3;n<=3;n++){
    const x=s*(L+.058),z=.052*n,w=n%2?.01:.016
    face(0x455157,end,[x,plate-.025,z-w],[x,plate-.025,z+w],[x,plate+.025,z+w],[x,plate+.025,z-w])
   }
   for(const j of [-1,1]){
    const lamp=s>0?0xe6f1f5:0xb92525
    box(trim,s*(L+.004),h-.138,j*(w-.17),.018,.143,.344)
    box(lamp,s*(L+.008),h-.138,j*(w-.17),.026,.116,.332)
    box(s>0?0x95abb9:0xff9980,s*(L+.023),h-.158,j*(w-.17),.008,.021,.255)
    face(lamp,[0,0,j],[s*(L+.012),h-.08,j*w],[s*(L+.012),h-.196,j*w],[s*(L-.275),h-.115,j*W],[s*(L-.275),h-.048,j*W])
   }
   // Шины, обод и спицы
   for(const k of [-1,1]){
    const at=(a,r,z)=>[k*B+Math.cos(a)*R*r,R+Math.sin(a)*R*r,s*(W+z)]
    for(let i=0;i<20;i++){
     const a=i*pi/10,b=a+pi/10
     const band=(c,r,d,t,e,n=side)=>face(c,n,at(a,r,d),at(b,r,d),at(b,t,e),at(a,t,e))
     band(tire,1,-.22,1,-.048,[Math.cos(a),Math.sin(a),0])
     band(0x272a2d,1,-.048,.89,-.018)
     band(tire,.89,-.018,.637,-.018)
     band(steel,.637,-.018,.54,-.016)
     band(i%4===0?steel:0x394049,.54,-.016,.21,-.009)
     face(steel,side,at(a,.21,-.009),at(b,.21,-.009),at(0,0,-.009))
    }
   }
  }
  for(const [x,y] of [[rear,back],[hood,front]]){
   const s=Math.sign(x),w=W-.074,t=W-.227
   face(glass,[s,1,0],[x,belt(x),w],[x,belt(x),-w],[y,H-.065,-t],[y,H-.065,t])
   face(paint,up,[y,H-.065,t],[y,H-.065,-t],[y-s*(s>0?.04:.05),H,-W+.31],[y-s*(s>0?.04:.05),H,W-.31])
  }
  face(paint,up,[back+.05,H,W-.31],[front-.04,H,W-.31],[front-.04,H,-W+.31],[back+.05,H,-W+.31])
  for(const s of [-1,1]){
   box(trim,s*(L-.33),base+.114,0,.58,.08,1.4)
  }
  box(trim,0,base+.14,0,2*L-.22,.18,2*W-.51)
  const g=new T.BufferGeometry()
  for(const [key,values,size] of [['position',pos,3],['color',rgb,3],['coat',coats,2]])g.setAttribute(key,new T.Float32BufferAttribute(values,size))
  g.setIndex(idx);g.computeVertexNormals()
  // Гостевые места и две половины каждой боковой парковки.
  const lots=new Map()
  for(const car of cars){
   const [model,x,,z]=car
   if(model!==type)continue
   const key=Math.abs(x)<30?0:Math.sign(x)*(z<-28?2:1)
   if(!lots.has(key))lots.set(key,[])
   lots.get(key).push(car)
  }
  g.computeBoundingBox()
  for(const list of lots.values()){
   const geo=new T.BufferGeometry().setIndex(g.index)
   for(const [name,attr] of Object.entries(g.attributes))geo.setAttribute(name,attr)
   const mesh=new T.InstancedMesh(geo,mat,list.length),colors=[]
   const bounds=new T.Box3(),carBox=new T.Box3()
   list.forEach(([,x,y,z,a,c],i)=>{
    mesh.setMatrixAt(i,matrix.makeRotationY(a).setPosition(x,y,z))
    bounds.union(carBox.copy(g.boundingBox).applyMatrix4(matrix))
    colors.push(...new T.Color(c).convertSRGBToLinear().toArray())
   })
   geo.setAttribute('finish',new T.InstancedBufferAttribute(new Float32Array(colors),3))
   geo.boundingSphere=bounds.getBoundingSphere(new T.Sphere())
   mesh.frustumCulled=true
   mesh.name=['Auto sedan','Auto hatchback','Auto crossover'][type]
   mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
  }
 })
}
