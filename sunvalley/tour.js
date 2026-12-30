// Один характерный ракурс каждой квартиры. Подписи совпадают с кнопками ручного осмотра.
function yasenTours(apartment){
 const stops=[
  [33,'Телескоп','В детском эркере у самого окна стоит телескоп. Над кроватью можно найти Большую Медведицу.'],
  [34,'Студия','Эркер этого этажа отдали холлу. В студии осталось место для тахты с ящиками и кухни у окна.'],
  [35,'Аквариум','Напротив дивана поселилась стайка рыбок. Попробуйте сосчитать их между водорослями.'],
  [36,'Керамика','У каждой вазы свой силуэт. На полках у балкона можно рассмотреть тонкие золотистые ободки.'],
  [37,'Ателье','Машинка, стопка тканей и катушки ниток заняли самый светлый угол спальни.'],
  [38,'Пианино','У балкона поместилось цифровое пианино. Для поздних репетиций на нём лежат наушники.'],
  [39,'Эспрессо','У торцевого окна стоят кофемолка и кофемашина. На поддоне уже ждёт первая чашка.'],
  [40,'Читальня','В маленькой нише рядом с книжными полками нашлось место для скамьи с мягкой подушкой.'],
  [41,'Гостиная','Здесь живёт Лучик, кот из офиса продаж. Его лежанка у балконной двери, а миски на кухне.'],
  [42,'У кресла','В кресле у окна удобно почитать. Днём хватает света с балкона.'],
  [43,'Кабинет','У окна устроили отдельный кабинет. Матовые стёкла скрывают стол со стороны гостиной.'],
  [44,'Винил','У окна собрана коллекция пластинок. Рядом с проигрывателем стоят две колонки.'],
  [45,'Мастерская','Художница выбрала для своей мастерской эркер. Здесь под рукой и кисти, и дневной свет.'],
  [46,'К ужину','В тесной кухне выручает диван вдоль стены. После ужина табуреты можно задвинуть под стол.'],
  [47,'За ноутбуком','Обратите внимание на боковое окно. Рабочее место у торца дома совсем рядом с кухней.'],
  [48,'Библиотека','У этого окна хочется задержаться. На мягком подоконнике уже раскрыта книга.'],
  [49,'Детская','За деревянным домиком спряталась кровать. На ковре проложена игрушечная железная дорога.'],
  [50,'Спальня','Светлое дерево, льняные оттенки и два ботанических рисунка задают настроение спальни.'],
  [51,'Гостиная','Рабочее место с двумя мониторами переехало в спальню. У окна освободилось место для дивана.'],
  [52,'У комода','На деревянном комоде стоят старые часы, рядом сложены семейные альбомы.'],
  [53,'Зимний сад','В эркере устроили зимний сад. Среди горшков прячется маленькая лейка.'],
  [54,'Винил','Посмотрите, как сочетаются тёплый кирпич и тёмный металл в комнате любителя винила.'],
  [55,'Фотостол','Под торцевым окном фотограф разбирает снимки. Рядом с ноутбуком лежит камера.'],
  [56,'Чайная','Для чайной церемонии в эркере приготовлены низкий столик и две подушки.'],
  [57,'Детская','В одной комнате живут двое школьников. Двухъярусная кровать освободила место для длинного стола.'],
  [58,'Солнечный эркер','В эркере у кухни можно присесть у окна. На стене собрана коллекция расписных тарелок.'],
  [59,'Кинотеатр','С дивана хорошо виден большой экран. По сторонам от него стоят две колонки.'],
  [60,'Библиотека','У изножья кровати поместился высокий стеллаж. Здесь можно разглядеть названия книг.'],
  [61,'Бистро','Круглый столик у стены и небольшие картины напоминают уголок парижского кафе.'],
  [62,'Эскизы','У окна стоит стол для зарисовок. Кисти и карандаши можно оставить под рукой.'],
  [63,'В дорогу','Под картой маршрута стоят старые чемоданы. Кажется, хозяева снова собираются в путь.'],
  [64,'Домик','На подоконнике стоит ещё один дом. Загляните внутрь, там тоже есть крошечная мебель.']
 ].map(([number,label,text])=>({number,level:1+Math.floor((number-33)/8),label,text}))
 const pick=n=>stops.find(s=>s.number===n)
 const hall=(level,label,text)=>({level,label,text})
 const routes=[
  {id:'intro',name:'В гостях у «Ясеня»',stops:[
   hall(1,'Холл','Добро пожаловать во второй подъезд «Ясеня». Впереди четыре этажа и восемь квартир с разными историями.'),
   pick(33),pick(35),
   hall(2,'Площадка','Мы на втором этаже. Заглянем к Лучику и посмотрим, какой подоконник ему приглянулся у соседей.'),
   pick(41),pick(48),
   hall(3,'Окно','На третьем этаже нас ждут зимний сад и тихий уголок для чаепития.'),
   pick(53),pick(56),
   hall(4,'Площадка','Мы на последнем этаже. Сначала заглянем в домашний кинотеатр, а потом поищем домик, который помещается на подоконнике.'),
   pick(59),pick(64)]},
  {id:'family',name:'Для семей с детьми',stops:[
   {...pick(33),label:'Детская'}, {...pick(35),label:'У кроватки',text:'Кроватка малыша стоит в спальне родителей. Рядом с ней тёплый подвесной светильник.'},
   pick(49),pick(57),{...pick(57),label:'Уроки',text:'За одним столом у окна двое детей могут одновременно заниматься уроками.'},
   {...pick(59),label:'У кроватки',text:'В этой семье у малыша свой уголок в спальне. Вечером взрослые могут смотреть кино в гостиной.'},
   {...pick(64),label:'Детский уголок',text:'В этой спальне детскую кровать развернули поперёк комнаты. Внизу есть ящики для хранения.'},pick(64)]},
  {id:'all',name:'Все 32 квартиры',stops},
  ...[1,2,3,4].map(level=>({
   id:'floor'+level,name:level+' этаж',level,stops:stops.filter(s=>s.level===level)
  }))
 ]
 if(apartment){
  const {number,labels}=apartment,base=pick(number)
  const notes={
   Прихожая:'Начнём с прихожей. Отсюда хорошо видно, как расположены двери в соседние комнаты.',
   Спальня:'Заглянем в спальню. Обратите внимание, сколько места остаётся по сторонам кровати.',
   Гостиная:'Здесь можно отдохнуть вечером. Обратите внимание на расположение мебели у окна.',
   Кухня:'Посмотрим, как на кухне разместили технику и сколько осталось места для готовки.',
   Детская:'В этой комнате нашлось место для сна, занятий и игр.',
   Санузел:'Заглянем в санузел. В небольшой комнате особенно важно оставить свободным подход к раковине.',
   Балкон:'Выйдем на балкон. Можно остановить экскурсию и осмотреться.',
   'У окна':'Подойдём ближе к окну. Как вам вид с этого этажа?',
   Вход:'Обернёмся к входной двери и посмотрим на прихожую изнутри.',
   Завтрак:'А здесь можно выпить утренний кофе и распланировать день.',
   'За ноутбуком':'Для работы за ноутбуком в студии выделили отдельное место.',
   Холодильник:'Посмотрим, сколько места осталось перед холодильником.',
   'У кроватки':'У малыша свой уголок в спальне родителей. До кроватки всего пара шагов.',
   'Чай вдвоём':'Стол уже накрыт для двоих. Осталось выбрать, кто где сядет.',
   Столовая:'Здесь собираются за обедом. Посмотрим на столовую с другого ракурса.',
   Студия:'Кухня и жилая зона делят одну комнату. Посмотрим, как их разделили с помощью мебели.',
   Эркер:'Эркер расширяет комнату у окна. Через боковые стёкла сюда попадает дополнительный свет.',
   'У стола':'Подойдём к столу поближе, чтобы разглядеть мелкие детали.',
   'У зеркала':'Взгляните в зеркало. В отражении видна и часть комнаты за спиной.',
   'За столом':'Присаживайтесь за стол. Отсюда комната выглядит совсем иначе.',
   Уроки:'Здесь можно разложить учебники и тетради и заняться уроками.',
   'Рабочее место':'В спальне у программиста целый кабинет с двумя мониторами.',
   'У телевизора':'А здесь можно отвлечься от работы и посмотреть фильм.',
   Отпечатки:'Рассмотрим снимки, которые фотограф выбрал для печати.',
   'Семейный стол':'За этим столом собираются и взрослые, и дети.',
   'К морю':'Посмотрим, какие детали напоминают о море.',
   'Обеденная зона':'Здесь можно сделать перерыв и пообедать между эскизами.',
   'У торца':'Посмотрим на квартиру со стороны торцевого окна.',
   'Детский уголок':'Кровать стоит поперёк комнаты, а под ней есть ящики для хранения.'
  }
  routes.unshift({id:'here',name:'По квартире № '+number,stops:labels.map(label=>({
   ...base,label,text:label===base.label?base.text:notes[label]
  }))})
 }
 return routes
}


function initYasenTour(){
 const menu=$('.tour-menu'),player=$('.tour-player'),list=$('.tour-routes')
 const play=$('.tour-play'),prev=$('.tour-prev'),next=$('.tour-next'),speed=$('.tour-speed')
 const progress=$('.tour-progress div'),caption=$('.tour-caption'),heading=$('.tour-heading strong')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const sound=$('.tour-option input'),voice=$('.tour-voice'),help=$('.tour-help')
 const synth=window.speechSynthesis,canSpeak=!!(synth&&window.SpeechSynthesisUtterance)
 const rates=[1,1.5,2,.75]
 let route,index,sequence=0,paused=false,waiting=false,finished=false,failed=false
 let paint,pan,elapsed,duration,lastTime,rate=1,line,timeout
 const hint=help.textContent
 function updateVoice(){
  voice.setAttribute('aria-pressed',sound.checked)
  voice.title=canSpeak?'Голос гида':'Браузер не поддерживает озвучку'
 }
 sound.disabled=voice.disabled=!canSpeak
 if(!canSpeak)help.textContent='В этом браузере доступны только субтитры. '+hint
 sound.onchange=updateVoice
 updateVoice()
 function silence(){
  clearTimeout(timeout)
  if(!line)return
  line=null
  synth.cancel()
 }
 function narrate(){
  silence()
  if(!sound.checked||paused||finished||waiting||failed)return
  const stop=route.stops[index]
  const announce=stop.number&&stop.number!==route.stops[index-1]?.number
  const utterance=new SpeechSynthesisUtterance((announce?'Квартира '+stop.number+'. ':'')+stop.text)
  utterance.lang='ru-RU'
  utterance.rate=Math.min(1.4,rate)
  line=utterance
  function fallback(){
   if(line!==utterance)return
   sound.checked=false
   silence()
   updateVoice()
   help.textContent='Не удалось включить русский голос. Проверьте языки синтеза речи на устройстве.'
   voice.title=help.textContent
   caption.textContent=stop.text+' (Голос недоступен.)'
  }
  utterance.onstart=()=>{
   if(line!==utterance)return
   clearTimeout(timeout)
   timeout=setTimeout(fallback,25000)
  }
  utterance.onend=()=>{
   if(line!==utterance)return
   line=null
   clearTimeout(timeout)
  }
  utterance.onerror=fallback
  timeout=setTimeout(fallback,4500)
  try{
   const voices=synth.getVoices()
   const ru=voices.find(v=>/^ru(-|$)/i.test(v.lang))
   if(ru)utterance.voice=ru
   else if(voices.length)return fallback()
   synth.speak(utterance)
  }catch{fallback()}
 }
 voice.onclick=()=>{
  sound.checked=!sound.checked
  updateVoice()
  if(!waiting&&!failed)caption.textContent=route.stops[index].text
  narrate()
 }
 function controls(){
  play.textContent=finished||failed?'↻':paused?'▶':'Ⅱ'
  play.title=failed?'Повторить загрузку':finished?'Сначала':paused?'Продолжить':'Пауза'
  play.setAttribute('aria-label',play.title)
  prev.disabled=waiting||index===0
  next.disabled=waiting||index===route.stops.length-1
  $('.tour-back').disabled=waiting
 }
 function pause(){
  if(!route||paused||finished||failed)return
  paused=true
  cancelAnimationFrame(paint)
  silence()
  controls()
 }
 function tick(now){
  if(now-lastTime>=40){
   elapsed+=(now-lastTime)*rate
   lastTime=now
   if(pan){
    const t=Math.min(elapsed/1900,1)
    pan(t*t*(3-2*t))
    if(t===1)pan=null
   }
   progress.style.transform='scaleX('+Math.min(elapsed/duration,1)+')'
   if(elapsed>=duration&&!line){
    if(index+1<route.stops.length)visit(index+1)
    else{finished=true;controls()}
    return
   }
  }
  paint=requestAnimationFrame(tick)
 }
 function resume(){
  paused=false
  controls()
  if(waiting)return
  narrate()
  lastTime=performance.now()
  paint=requestAnimationFrame(tick)
 }
 async function visit(i){
  // Смена маршрута или выход отменяет отложенный показ загружаемой комнаты.
  const id=++sequence,valid=()=>id===sequence
  cancelAnimationFrame(paint)
  silence()
  pan=null
  index=i
  failed=finished=false
  waiting=true
  const stop=route.stops[i]
  player.classList.add('waiting')
  $('.tour-count').textContent=(i+1)+' / '+route.stops.length
  heading.textContent=(stop.number?'№ '+stop.number:stop.level+' этаж')+' · '+stop.label
  caption.textContent='Открываем…'
  progress.style.transform='scaleX(0)'
  controls()
  try{
   if(!reduced.matches)await new Promise(resolve=>setTimeout(resolve,245))
   if(!valid())return
   if(!inLobby)await openHall(valid)
   if(!valid())return
   await lobby.visit(stop,valid)
   if(!valid())return
   if(!mobileView.matches&&!reduced.matches){
    pan=lobby.panorama()
    pan(0)
   }
   await nextPaint()
   if(!valid())return
   elapsed=0
   duration=Math.max(6000,stop.text.length*72)
   caption.textContent=stop.text
  }catch(e){
   if(!valid())return
   console.error(e)
   failed=paused=true
   caption.textContent='Не удалось открыть эту точку. Попробуйте ещё раз или перейдите к следующей.'
  }
  waiting=false
  player.classList.remove('waiting')
  if(paused)controls()
  else resume()
 }
 play.onclick=()=>{
  if(failed||finished){
   paused=false
   visit(finished?0:index)
  }else if(paused)resume()
  else pause()
 }
 prev.onclick=()=>visit(index-1)
 next.onclick=()=>visit(index+1)
 speed.onclick=()=>{
  rate=rates[(rates.indexOf(rate)+1)%rates.length]
  speed.textContent=String(rate).replace('.',',')+'×'
 }
 function finish(){
  pause()
  sequence++
  route=pan=null
  player.hidden=true
  player.classList.remove('waiting')
  main.classList.remove('touring')
  $(inLobby?'.hall-nav .tour-start':'header .tour-start').focus()
 }
 function choose(){
  if(!route&&(enterHall.disabled||$('.flat-enter').disabled))return
  pause()
  list.replaceChildren()
  const floors=document.createElement('div')
  floors.className='tour-floors'
  for(const item of yasenTours(inLobby?lobby.apartment():null)){
   const button=document.createElement('button'),info=document.createElement('div')
   const title=document.createElement('b'),details=document.createElement('span')
   const n=item.stops.length
   const word=({one:'остановка',few:'остановки'})[new Intl.PluralRules('ru').select(n)]||'остановок'
   const seconds=Math.round(item.stops.reduce((sum,s)=>sum+.5+Math.max(6,s.text.length*.072)/rate,0))
   title.textContent=item.name
   details.textContent=n+' '+word+' · около '+(seconds<60?Math.round(seconds/5)*5+' с':Math.round(seconds/60)+' мин')
   info.append(title)
   if(!item.level)info.append(details)
   else button.title=details.textContent
   button.append(info)
   button.dataset.route=item.id
   button.onclick=()=>{
    menu.close()
    route=item
    main.classList.add('touring')
    player.hidden=false
    paused=false
    visit(0)
    play.focus()
   }
   if(item.level)floors.append(button)
   else list.append(button)
  }
  list.append(floors)
  menu.showModal()
 }
 for(const b of document.querySelectorAll('.tour-start'))b.onclick=choose
 $('.tour-dismiss').onclick=()=>menu.close()
 $('.tour-end').onclick=finish
 $('.tour-back').onclick=choose
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 ren.domElement.addEventListener('pointerdown',()=>{if(route){pause();pan=null}})
 window.addEventListener('keydown',e=>{
  if(menu.open){
   if(e.key==='Escape')e.stopImmediatePropagation()
   return
  }
  if(!route)return
  if(e.key==='Escape')finish()
  else if(e.key==='ArrowLeft')prev.click()
  else if(e.key==='ArrowRight')next.click()
  else if(e.code==='Space'&&e.target.tagName!=='BUTTON')play.click()
  else return
  e.preventDefault()
  e.stopImmediatePropagation()
 },true)
 window.yasenTourReady=true
 $('.hall-nav .tour-start').hidden=false
 $('header .tour-start').hidden=enterHall.hidden&&$('.js-office').hidden
}
if(typeof window!=='undefined')initYasenTour()
