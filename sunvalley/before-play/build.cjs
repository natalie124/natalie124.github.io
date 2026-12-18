const fs=require('fs'),read=f=>fs.readFileSync('before-play/'+f,'utf8')
let r=read('residences.js').replace(/ const roof=.*\n/,'')
r=r.slice(0,r.indexOf(' item(disk,0xc99367'))+' playground({item,block,tube,disk})\n '+r.slice(r.indexOf('// Садовая'))
r=r.replace(' function bollard(x,z,X,Z){',` // Мягкий свет низких столбиков с небольшим смещением к плитке.
 const lowMat=poolMat.clone(),low=new T.InstancedMesh(new T.PlaneGeometry(),lowMat,8)
 low.count=0;scene.add(low)
 function bollard(x,z,dx,dz=0){`).replace('  spot(X,Z,2.45,2.55)',`  low.setMatrixAt(low.count++,new T.Matrix4().makeRotationX(-pi/2).scale(new V(3.5,3.5,1)).setPosition(x+.18*dx,.023,z+.18*dz))
  const glow=new T.Sprite(haloMat)
  glow.position.set(x,.77,z);glow.scale.set(.82,.66,1);scene.add(glow)`).replace('6.66*s,-24.6,5.75*s,-24.6','6.54*s,-24.6,-s').replace('3.37*s,-19,5.26*s,-19','5.25*s,-19,-0+s').replace('-0+s','s').replace('1.15*s,-47.36,.46*s,-47.36','1.15*s,-47.36,-s').replace('5.96*s,-54.32,5.96*s,-55.77','5.96*s,-54.32,0,-1').replace('  led.color.setRGB','  lowMat.opacity=.27*lamps.value\n  led.color.setRGB')
fs.writeFileSync('residences.js',r)
let h=read('index.html').replace('<script src="garden.js">','<script src="playground.js"></script>\n<script src="garden.js">').replaceAll('Эскиз 13','Эскиз 14').replace('Терраса</button>','Терраса</button><button>Игровая</button>').replace("'Терраса'][i]","'Терраса','Игровая площадка'][i]").replace('[1,5,6,7]','[1,5,6,7,8]').replace(' if(i===7){',` if(i===8){
  const narrow=cam.aspect<1
  cam.fov=narrow?68:43;cam.updateProjectionMatrix();orbit.minDistance=1.5
  orbit.target.set(narrow?-1.85:0,1.56,-36.5)
  cam.position.set(narrow?1.8:4.3,2.65,narrow?-25.3:-26.1)
  orbit.update();draw();return
 }
 if(i===7){`)
fs.writeFileSync('index.html',h)
