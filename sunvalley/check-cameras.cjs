// Проверка штатных точек обзора и ближней плоскости на широком и узком экранах.
const assert=require('node:assert/strict')
const {T,flats}=require('./geometry-scene.cjs')
const {collect,gap}=require('./check-layout.cjs')

function check(f,scene,tools,groups) {
  const {labels,views}=scene
  assert(views.length>0,'Пустой список ракурсов')
  assert.equal(views.length,labels.length,'№ '+f.number+' — число ракурсов')
  const parts=groups.flatMap(g=>g.parts)
  const glass=[]
  tools.room.updateMatrixWorld(true)
  tools.room.traverse(m=>{
    if(m.isMesh&&m.geometry.type.startsWith('Plane'))glass.push(m)
  })
  const near=.055,delta=.009 // eye.near и радиус вращения OrbitControls в lobby.js
  const v=new T.Vector3(), ray=new T.Raycaster()
  const warnings=[]
  for(const [i,view] of views.entries()) {
    const title='№ '+f.number+' / '+labels[i]
    assert(view.length===7&&view.every(Number.isFinite),title+' — координаты')
    const [x,y,z,X,Y,Z,fov]=view
    const eye=new T.Vector3(x,y,z),target=new T.Vector3(X,Y,Z)
    assert(eye.distanceTo(target)>.1&&fov>0&&fov<150,title+' — направление или угол')
    const b=f.balcony
    const inside=labels[i]==='Балкон'?
      x>b.railLeft&&x<b.railRight&&z>6.84&&z<6.84+b.depth:
      x>0&&x<f.width&&z>-(f.extension||0)&&z<6.84
    assert(inside&&y>0&&y<3,title+' — за границей помещения')
    const obstacles=parts.filter(p=>p.lo<y+.22&&p.hi>y-.22&&gap(p,x,z)<.25)
    for(const p of obstacles) {
      const distance=Math.max(gap(p,x,z),p.lo-y,y-p.hi)
      assert(distance>0,title+' — внутри объекта «'+p.id.name+'»')
      if(distance<near+2*delta)warnings.push(title+' рядом с объектом «'+p.id.name+'»')
    }
    for(const aspect of [16/9,390/844]) {
      const cam=new T.PerspectiveCamera(aspect<1?87:fov,aspect,near,5000)
      cam.position.copy(eye);cam.lookAt(target);cam.updateMatrixWorld()
      for(const a of [-1,-.5,0,.5,1])for(const b of [-1,-.5,0,.5,1]) {
        v.set(a,b,-1).unproject(cam)
        for(const p of obstacles)if(v.y>=p.lo&&v.y<=p.hi&&gap(p,v.x,v.z)<=0)
          warnings.push(title+' — в кадр попадает «'+p.id.name+'» у камеры')
        ray.far=v.distanceTo(eye)
        ray.set(eye,v.sub(eye).normalize())
        if(ray.intersectObjects(glass).length)warnings.push(title+' — камера пересекает стекло')
      }
    }
  }
  return [...new Set(warnings)]
}
function run() {
  let count=0
  const warnings=[]
  for(const f of flats) {
    let scene,tools
    const groups=collect(f,(s,t)=>{scene=s;tools=t})
    warnings.push(...check(f,scene,tools,groups))
    count+=scene.views.length
  }
  console.log('Камеры: '+count+' ракурсов, 2 формата экрана.')
  for(const warning of warnings)console.warn(warning)
  if(warnings.length)process.exitCode=1
}
if(require.main===module)run()
module.exports={check}
