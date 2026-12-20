// Плоское стекло. Координаты штор на каждой секции остекления из model.py.
const skyTop={value:new T.Color()},skyLow={value:new T.Color()}
function preparePanes(o){
 const g=o.geometry,p=g.attributes.position
 const room=[],uv=[],v=new T.Vector3()
 // Каждый стеклопакет экспортируется как коробка с раздельными нормалями.
 for(let start=0;start<p.count;start+=24){
  const bounds=new T.Box3()
  for(let i=start;i<start+24;i++)bounds.expandByPoint(v.fromBufferAttribute(p,i))
  const {x,z}=bounds.getCenter(v),a=Math.abs(x)
  const cuts=z>0?[2.56,4.25,8,10.46,13.7,16,19.5,22]:[2,5,7.78,10.5,13.3,16.2,19,21.8]
  // Оба эркера холла освещаются вместе, без квартирных штор.
  const lobbyBay=part(o)===1 && z>7.78 && ((a>10.63 && a<13.38)||(a>16.54 && a<19.27))
  const id=lobbyBay?-1:1+cuts.filter(c=>a>c).length+(x<0?10:0)+(z<0?20:0)+part(o)*40
  for(let i=start;i<start+24;i++){
   bounds.getParameter(v.fromBufferAttribute(p,i),v)
   uv.push(a>25?v.z:v.x,v.y)
   room.push(id)
  }
 }
 g.setAttribute('roomId',new T.Float32BufferAttribute(room,1))
 g.setAttribute('paneUV',new T.Float32BufferAttribute(uv,2))
}
function glassShader(shader){
 Object.assign(shader.uniforms,{skyTop,skyLow})
 const vary='varying vec3 warm, fabric; varying vec2 pane;\n'
 shader.vertexShader=vary+'attribute vec2 paneUV;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
  #include <begin_vertex>
  pane=paneUV;
  fabric=vec3(randRoom(roomId+42.),randRoom(roomId+56.),randRoom(roomId+83.));
  if(roomId<0. || (abs(position.x)>13.9 && abs(position.x)<16. && position.z>7.))fabric.x=0.;
 `)
 shader.fragmentShader=vary+`
 uniform vec3 skyTop,skyLow;
 float noiseHash(vec2 p){
  vec3 r=fract(p.xyx*.1031);
  r+=dot(r,r.yzx+33.33);
  return fract((r.x+r.y)*r.z);
 }
 float valueNoise(vec2 p){
  vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(noiseHash(i),noiseHash(i+vec2(1,0)),f.x),
             mix(noiseHash(i+vec2(0,1)),noiseHash(i+1.),f.x),f.y);
 }
 vec3 landscape(vec3 ray){
  vec2 q=ray.xz/(abs(ray.y)+.25);
  float clouds=valueNoise(q*2.)*.68+valueNoise(q*5.)*.32;
  vec3 blue=skyTop*vec3(.50,.81,1.12);
  vec3 sky=mix(skyLow,blue,smoothstep(-.36,.12,ray.y));
  sky=mix(sky,skyLow,smoothstep(.46,.74,clouds)*.85);
  vec2 h=ray.xz*8.;
  float ridge=valueNoise(h)*.16+valueNoise(h*3.)*.07-.29;
  float leaves=valueNoise(h*7.+ray.y*12.);
  vec3 trees=skyLow*vec3(.105,.21,.15)*(.45+leaves);
  return mix(trees,sky,smoothstep(ridge-.025,ridge+.035,ray.y+leaves*.04));
 }
 `+shader.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );',`
  vec3 eye=normalize(vViewPosition);
  vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
  float edge=pow(1.-clamp(dot(eye,normal),0.,1.),4.);
  float reflectivity=.13+.08*fabric.z+.69*edge;
  // Раздвинутые портьеры, тюль и жалюзи. Смягчаем мелкие складки вдали.
  vec2 st=pane+vec2(dot(eye,vec3(normal.z,0.,-normal.x)),eye.y)*.055;
  float fold=st.x*(52.+28.*fabric.y)+.55*sin(st.y*4.+fabric.z*6.);
  float waves=.68+(.21*sin(fold)+.11*sin(fold*2.1))*(1.-smoothstep(1.,4.,fwidth(fold)));
  float side=abs(st.x-.5)-.045*sin(3.14*st.y);
  float cloth=smoothstep(.33-.34*fabric.y,.35-.34*fabric.y,side)*step(.19,fabric.x);
  if(fabric.x>.77){
   cloth=smoothstep(.55*fabric.y,.55*fabric.y+.018,st.y);
   waves=.7+.2*sin(st.y*145.)*(1.-smoothstep(.008,.025,fwidth(st.y)));
  }
  float depth=.55+.45*smoothstep(0.,.36,min(pane.y,1.-pane.y));
  vec3 unlit=outgoingLight-totalEmissiveRadiance;
  vec3 drape=skyLow*vec3(.18,.17,.155)*waves;
  vec3 interior=mix(unlit*.44,drape,cloth)*depth;
  interior+=warm*mix(1.,waves*.72,cloth)*depth;
  outgoingLight=mix(interior,landscape(ray),reflectivity)+totalEmissiveRadiance+reflectedLight.directSpecular*.65;
  gl_FragColor=vec4(outgoingLight,diffuseColor.a);
 `)
}
