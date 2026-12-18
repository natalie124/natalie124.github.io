const fs=require('fs'),read=f=>fs.readFileSync('before-park/'+f,'utf8'),save=(f,v)=>fs.writeFileSync(f,v)
save('district-valley.js',read('district-valley.js').replace('abs(z+25)-77','abs(z+49)-92').replace('if(occupied?.','if(Math.abs(x)<91&&z>-138&&z<20)continue\n  if(occupied?.').replace('32.5+i','27.4+i').replace('z=14.5+sign','z=12.54+sign').replace('27.4+i),','27.4+i),'))
save('town.js',read('town.js').replace('if(r<114','if(Math.abs(x)<93+radius&&z>-139-radius&&z<20+radius)return\n  if(r<114'))
save('residences.js',read('residences.js').replace(' paths()\n item',' paths()\n item').replace(/\n paths\(\)\r?\n playground/,'\n const park=planPark({trail,item,block,disk,tube,pole})\n paths()\n playground').replace(" for(const name of ['Maple branches'"," for(const [x,z,h] of park.trees){\n  grove.push(new T.Matrix4().makeRotationY(rnd()*6.28).scale(new V(h,h,h)).setPosition(x,0,z).multiply(new T.Matrix4().makeTranslation(-.3,0,-12.53)))\n }\n for(const name of ['Maple branches'").replace('poolMat,80','poolMat,140').replace(' const led=new',' park.light({lantern,bollard})\n const led=new').replace(' car(-11.82',' car(-11.82'))
let h=read('index.html').replaceAll('Эскиз 14','Эскиз 15').replace('<script src="playground.js">','<script src="park.js"></script>\n<script src="playground.js">').replace('ren.render(scene,cam)','window.reflectPond?.();ren.render(scene,cam)').replace('top:100,bottom:-96','top:155,bottom:-145').replace('left:-94,right:94','left:-155,right:155')
h=h.replace('Игровая</button>','Игровая</button><button>Парк</button><button>Пруд</button>').replace("'Игровая площадка'][i]","'Игровая площадка','За Дубом','У пруда'][i]").replace('[1,5,6,7,8]','[1,5,6,7,8,9,10]').replace(' if(i===8){',` if(i===9||i===10){
  const wide=i===9
  cam.fov=wide?47:cam.aspect<1?70:51
  cam.updateProjectionMatrix();orbit.minDistance=1.6;orbit.maxDistance=560
  orbit.target.set(...(wide?[0,0,-105]:[-13,2.7,-103]))
  cam.position.copy(orbit.target).addScaledVector(new T.Vector3(...(wide?[0,91,54]:[-9,-.63,-16])),wide?Math.max(.95,2.06/cam.aspect):1)
  orbit.update();draw();return
 }
 if(i===8){`).replace('</style>',`@media(max-width:1430px){#angles button,#finishes button{padding:10px 8px;font-size:13px}}
@media(max-width:1160px){footer{flex-direction:column-reverse}#hint{display:none}#angles{max-width:100%;flex-wrap:wrap;justify-content:center;border-radius:21px}}
@media(max-width:540px){#angles{max-width:350px}#angles button{font-size:12px;padding:7px 6px}}
</style>`)
save('index.html',h)
