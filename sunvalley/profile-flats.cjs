// NODE_PATH должен включать playwright-core. Нужен установленный Google Chrome.
const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const path=require('node:path')
const {flats}=require('./geometry-scene.cjs')
function median(list) {
  const s=list.slice().sort((a,b)=>a-b),i=Math.floor(s.length/2)
  return s.length%2?s[i]:(s[i-1]+s[i])/2
}
async function profile() {
  const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
  try {
    const page=await browser.newPage({viewport:{width:960,height:540},reducedMotion:'reduce'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    await page.goto(pathToFileURL(path.join(__dirname,'index.html')).href)
    await page.waitForFunction(()=>!document.querySelector('.intro'),null,{timeout:90000})
    await page.locator('[data-angle="4"]').click()
    await page.locator('.js-lobby').click()
    await page.locator('.hall-level').click()
    await page.waitForSelector('.flat-enter')
    console.error(await page.evaluate(()=>{
      const gl=ren.getContext(), ext=gl.getExtension('WEBGL_debug_renderer_info')
      return [ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):gl.getParameter(gl.RENDERER),
        gl.drawingBufferWidth,gl.drawingBufferHeight]
    }))
    let level=2
    for(const f of process.argv.includes('--reverse')?[...flats].reverse():flats) {
      while(f.level!==level){
        const step=Math.sign(f.level-level)
        await page.locator(step>0?'.hall-up':'.hall-level').click()
        level+=step
      }
      await page.locator('[data-hall]').nth(f.view).click()
      if(!(await page.locator('.flat-enter').textContent()).includes(f.number))throw Error('№ '+f.number)
      await page.locator('.flat-enter').click()
      await page.waitForSelector('.hall-level:has-text("На этаж")',{timeout:60000})
      const data=await page.evaluate(()=>{
        const gl=ren.getContext(),pixel=new Uint8Array(4)
        // Чтение пикселя дожидается выполнения команд WebGL.
        const sync=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
        const keys=[...document.querySelectorAll('[data-hall]')].filter(k=>!k.hidden)
        const rows=keys.map(key=>({view:key.textContent,ms:[]}))
        for(let round=0;round<5;round++)for(let j=0;j<keys.length;j++){
          const i=round%2?keys.length-1-j:j
          keys[i].click()
          sync()
          const t=performance.now()
          draw()
          sync()
          const row=rows[i]
          row.ms.push(+(performance.now()-t).toFixed(1))
          row.triangles=ren.info.render.triangles
          row.calls=ren.info.render.calls
          if(!row.triangles||gl.isContextLost())throw Error('WebGL')
        }
        return rows
      })
      console.log(JSON.stringify({flat:f.number,ms:median(data.flatMap(r=>r.ms)),
        triangles:median(data.map(r=>r.triangles)),calls:median(data.map(r=>r.calls)),data}))
      await page.locator('.hall-level').click()
      const door=page.locator('[data-hall]').nth(f.view)
      if(await door.getAttribute('aria-pressed')!=='true'||await door.textContent()!=='№ '+f.number)
        throw Error('Возврат на площадку № '+f.number)
    }
    if(errors.length)throw Error(errors.join('\n'))
  } finally {await browser.close()}
}
profile().catch(e=>{console.error(e);process.exitCode=1})
