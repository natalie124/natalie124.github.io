const fs=require('fs'),read=f=>fs.readFileSync('before-water/'+f,'utf8').replace(/^\uFEFF/,'')
let r=read('park.js')
r=r.slice(0,r.indexOf('    vec2 p=world.xz;'))+read('shader.txt')+r.slice(r.indexOf('    #include <encodings_fragment>',r.indexOf('function makePond')))
r=r.replace(' const strength={value:0}',` // Разные масштабы ряби. На расстоянии мелкие детали сглаживаются мип-картами.
 const data=new Uint8Array(128*128*4)
 let seed=1157
 for(let i=0;i<data.length;i++)data[i]=(seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24
 const noise=new T.DataTexture(data,128,128,T.RGBAFormat)
 noise.wrapS=noise.wrapT=T.RepeatWrapping
 noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter
 noise.generateMipmaps=true;noise.needsUpdate=true
 const strength={value:0}`).replace('uniforms:{reflection:', 'uniforms:{noiseMap:{value:noise},reflection:').replace('uniform sampler2D reflection;', 'uniform sampler2D reflection,noiseMap;').replace('smoothstep(dist,43,67)','smoothstep(dist,55,92)')
fs.writeFileSync('park.js',r)
fs.writeFileSync('index.html',read('index.html').replace('const draw=()=>{sun.position.setLength(150);window.reflectPond?.();ren.render(scene,cam)}',`function draw(){
 // На высоте повышаем точность буфера глубины для дорожек и газона.
 const near=Math.max(.15,(cam.position.y-24)*.075)
 if(cam.near!==near){cam.near=near;cam.updateProjectionMatrix()}
 sun.position.setLength(150);window.reflectPond?.();ren.render(scene,cam)
}`))
