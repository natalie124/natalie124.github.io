const assert=require('node:assert/strict')
const {flats}=require('./geometry-scene.cjs')
const {collect,shape,overlap,collisions,bedsides,routes,swings}=require('./check-layout.cjs')

function obstacle(...args) {
  const id={name:'тестовый блок',kind:'block'}
  id.parts=[shape(id,...args)]
  return id
}
const a=obstacle(1,.4,1,1,.8,1)
const onTop=obstacle(1,.9,1,.2,.2,.2)
assert.deepEqual(collisions([a,onTop]),[])
assert.equal(collisions([a,obstacle(1,.79,1,.2,.2,.2)]).length,1)
assert(overlap(a.parts[0],shape(null,1.6,.4,1.6,.1,.3,1,Math.PI/4))<0)
assert(overlap(a.parts[0],shape(null,1.6,.4,1.6,.1,.3,1,-Math.PI/4))>0)
assert(overlap(a.parts[0],shape(null,1.6,.4,1.6,.22,.3,.22,0,.11))<0)

// Помеха только посередине дуги, обе крайние позиции свободны.
const f=flats.find(f=>f.number===42),g=collect(f)
const hinge=f.balcony.doorAxis+f.balcony.opening/2-.04
const swingTest=extra=>swings(f,[...g,extra]).issues.some(s=>s.startsWith('балкон'))
assert(swingTest(obstacle(hinge-.4,1,6.339,.1,.4,.1)))
assert(!swingTest(obstacle(hinge-.4,2.6,6.339,.1,.4,.1)))
const width=groups=>new Map(routes(f,groups)).get('балкон')
assert.equal(width(g),60)
assert.equal(width([...g,obstacle(f.width/2,1,5.3,f.width,2,.1)]),0)
const narrow=[...g,obstacle(.95,1,5.3,1.9,2,.1),obstacle(3,1,5.3,1.3,2,.1)]
const gap=width(narrow)
assert(gap>=40 && gap<=46)
// Заблокированный ящик и отсутствующий шкаф должны ловиться даже при свободных дверях.
for(const [number,x,z] of [[34,1.236,5.51],[40,4.018,5.151],[57,1.31,3.55],[64,.925,5.389]]){
  const flat=flats.find(f=>f.number===number)
  const parts=collect(flat)
  assert.equal(bedsides(flat,parts).length,0)
  assert(bedsides(flat,[...parts,obstacle(x,.117,z,.137,.222,.139)]).length)
  const hit=swings(flat,[...parts,obstacle(x,.117,z,.137,.222,.139)]).issues
  assert(hit.some(name=>name.startsWith('ящики')), 'Выдвижение ящика № '+number)
  assert.throws(()=>routes(flat,parts.filter(g=>!['wardrobe','sideWardrobe'].includes(g.kind))),/Нет шкафа/)
}
console.log('Контрольные примеры пересечений, проходов и дверей пройдены.')
