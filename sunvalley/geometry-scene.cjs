const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const T = require('./lib/three.min.js')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8')
const near = (a,b) => Math.abs(a-b) < .001
const same = (a,b) => a.length===b.length && a.every((v,i)=>v===b[i]||near(v,b[i]))

// Реальные функции построения комнат. Вместо отрисовки записываем размеры.
const noop = ()=>{}
const context = vm.createContext({T,innerWidth:1200,document:{
  createElement:()=>({getContext:()=>new Proxy({
    createLinearGradient:()=>({addColorStop:noop})
  },{get:(o,k)=>o[k]||noop})})
}})
const numbers = Array.from({length:32},(_,i)=>33+i)
for (const file of ['facade','lobby','landing','styles','layouts','interior','flat',...numbers.map(n=>'flat'+n)]) {
  vm.runInContext(read(file+'.js'), context, {filename:file+'.js'})
}
const html = read('yasen-plans.html')
vm.runInContext(html.slice(html.indexOf('function sheet('),html.indexOf("document.querySelector('main').innerHTML")),context)
const templates = context.yasenSection()
const flats = [...context.yasenSection(1),...templates,...context.yasenSection(3),...context.yasenSection(4)]
const landing = context.yasenLanding(templates)
assert.deepEqual(Array.from(flats,f=>f.number), numbers)
function recorder() {
  const boxes=[], panels=[], doors=[], room=new T.Group()
  return {room,boxes,panels,doors,box:(_, ...args)=>boxes.push(args.slice(0,6)),
    panel:(...args)=>{panels.push(args.slice(0,5));return new T.Mesh()},
    door:(...args)=>doors.push(args),part:()=>noop,
    cylinder:noop,lamp:noop,rail:noop,leaf:noop,cover:noop,shade:noop,glow:noop,
    soft:noop,pillow:noop,catBed:noop,curtain:noop}
}

const balconies=vm.runInContext('yasenBalconies',context)
module.exports={balconies,context,flats,landing,recorder,read,same,near,T}
