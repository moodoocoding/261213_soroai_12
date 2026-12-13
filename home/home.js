'use strict'
const $=id=>document.getElementById(id)
const {names,key,complete,works}=lessons
const numbers=names.map((_,i)=>i+1)
const svg={
  bubble:'<path d="M3 5Q3 3 6 3H18Q21 3 21 6V14Q21 17 18 17H12L6 21V17Q3 17 3 14Z M8 10H16"/>',
  sound:'<path d="M3 9H7L12 5V19L7 15H3ZM16 9Q19 12 16 15M19 6Q25 12 19 18"/>',
  silent:'<path d="M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9"/>',
  grid:'<path fill="#5765dc" d="M2 4Q2 2 4 2H9Q11 2 11 4V9Q11 11 9 11H4Q2 11 2 9ZM13 4Q13 2 15 2H20Q22 2 22 4V9Q22 11 20 11H15Q13 11 13 9ZM2 15Q2 13 4 13H9Q11 13 11 15V20Q11 22 9 22H4Q2 22 2 20ZM13 15Q13 13 15 13H20Q22 13 22 15V20Q22 22 20 22H15Q13 22 13 20Z"/>',
  art:'<rect x="2" y="3" width="20" height="18" rx="4" fill="#3bafe8"/><circle cx="16" cy="8" r="3" fill="#ffe178"/><path d="M3 18L9 10L14 16L17 13L21 18Z" fill="white"/>',
  left:'<path d="M15 5L8 12L15 19"/>',right:'<path d="M9 5L16 12L9 19"/>',
  close:'<path d="M5 5L19 19M5 19L19 5"/>',
  play:'<path fill="white" d="M5 4Q5 1 8 3L21 11Q23 12 21 14L8 22Q5 23 5 20Z"/>',
  home:'<path d="M2 11L12 3L22 11M5 10V21H10V15H14V21H19V10"/>'
}
function icon(name){
 if(name==='star')return picture(21)
 return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="'+(['left','right','close','home','silent','sound','bubble'].includes(name)?'currentColor':'none')+'" stroke-width="2.6">'+svg[name]+'</svg>'
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const panel=$('panel'),content=$('content')
let page=0, active=0, picked=1, records=[], won=[], mode='', opener, showStars=false
const lastKey='sky-home-last'
const invites=[
 '에이와 아이를 만나요','집 안의 물건을 찾아요','나에게 맞는 책을 골라요','알림말을 만들어요','쪽지의 뜻을 알아봐요',
 '마음에 드는 옷을 골라요','도움을 부탁해요','얼굴에 안경을 씌워요','덜 막히는 길을 찾아요','사진 속 물건을 찾아요',
 '말과 글을 맞춰 봐요','표정을 따라 해요','내 그림을 맞혀 볼까요?','좋아하는 것을 골라요','비가 올지 알아봐요',
 '사진의 단서를 찾아요','나만의 가수를 만들어요','차가 왜 멈췄을까요?','계산대의 비밀을 찾아요','택배가 가는 길을 찾아요',
 '달라진 별을 찾아요','슛 자세를 따라 해요','안전한 초대장을 만들어요','힘이 되는 말을 골라요','배운 것을 다시 만나요'
]
let activeAnswer='',inProgress=[]
function track(){
 if(!active||practicing)return
 const next=lessons.effort(active,record(active))
 if(next&&next!==activeAnswer)remember(active)
 activeAnswer=next
}
function read(k){
 try{return localStorage.getItem(k)}catch{$('warning').hidden=false;return null}
}
function record(n){
 try{return JSON.parse(read(key(n)+'-v1'))}catch{return null}
}
function remember(n){
 try{localStorage.setItem(lastKey,String(n))}catch{$('warning').hidden=false}
}
const voice=new Audio()
let quiet=read('sky-home-quiet')==='1',timer
function paintSound(){
 document.querySelectorAll('.cue').forEach(el=>el.innerHTML=icon(quiet?'bubble':'sound'))
 $('sound').innerHTML=icon(quiet?'silent':'sound')
 $('sound').setAttribute('aria-label',quiet?'홈 소리 켜기':'홈 소리 끄기')
}
function stopGuide(){
 clearTimeout(timer)
 voice.pause()
 document.querySelectorAll('.talking,.point').forEach(el=>el.classList.remove('talking','point'))
}
$('sound').onclick=()=>{
 stopGuide()
 quiet=!quiet
 try{localStorage.setItem('sky-home-quiet',quiet?'1':'0')}catch{}
 paintSound()
}
paintSound()
function guide(id,file,target){
 const robot=$(id)
 robot.onclick=()=>{
   stopGuide()
   robot.classList.add('talking')
   $(target).classList.add('point')
   if(!quiet){
     voice.src='home/'+file+'.mp3'
     voice.play().catch(()=>{})
   }
   timer=setTimeout(stopGuide,4800)
 }
}
guide('aGuide','badge','stars')
guide('iGuide','choose','cards')
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopGuide()})
addEventListener('pagehide',stopGuide)
function refresh(){
 records=numbers.map(record)
 const status=records.map((record,i)=>lessons.progress(i+1,record).status)
 won=numbers.filter(n=>status[n-1]==='done')
 const last=Number(read(lastKey))
 inProgress=numbers.filter(n=>status[n-1]==='active')
 const started=n=>inProgress.includes(n)
 picked=numbers.includes(last)&&started(last)?last:
   won.includes(last)?numbers.find(n=>n>last&&!won.includes(n)):
   numbers.find(started)
 picked=picked||inProgress[0]||numbers.find(n=>!won.includes(n))||1
 const action=won.length===25?'다시 하기':started(picked)?'이어 하기':'시작하기'
 const label=names[picked-1]
 $('start').innerHTML='<div class="feature">'+picture(picked)+'<div class="lessonName"><span>'+picked+'차시</span> · '+label+'</div></div><b>'+invites[picked-1]+'</b><div class="launch">'+action+icon('play')+'</div>'
 $('start').setAttribute('aria-label',picked+'차시 '+label+'. '+invites[picked-1]+'. '+action)
 $('tally').innerHTML=won.length+'<small>/ 25</small>'
 $('stars').setAttribute('aria-label','내 별 딱지 '+won.length+'개')
}
function tile(n,small=false){
 const done=won.includes(n), busy=inProgress.includes(n)
 const button=document.createElement('button')
 button.className='tile'+(done?' won':busy?' busy':'')
 button.dataset.lesson=n
 if(n===picked)button.classList.add('today')
 const title=names[n-1]
 button.setAttribute('aria-label',n+'차시 '+title+(done?' 완료':busy?' 이어 하기':''))
 button.innerHTML='<span class="num">'+n+'</span>'+
   (small?'<span class="mini">'+picture(n)+'</span>':'<span class="pic">'+picture(n)+'</span>')+
   '<span class="label">'+title+'</span>'+
   (done?'<span class="mark won">'+icon('star')+'</span>':busy?'<span class="mark">'+(small?icon('play'):'이어 하기')+'</span>':'')
 button.onclick=()=>choose(n)
 return button
}
function showPage(index){
 page=(index+5)%5
 $('cards').replaceChildren(...numbers.slice(page*5,page*5+5).map(n=>tile(n)))
 Array.from($('pages').children).forEach((el,i)=>{
   if(i===page)el.setAttribute('aria-current','page')
   else el.removeAttribute('aria-current')
 })
}
for(let i=0;i<5;i++){
 const button=document.createElement('button')
 button.setAttribute('aria-label',(5*i+1)+'차시부터 '+(5*i+5)+'차시')
 button.onclick=()=>showPage(i)
 $('pages').append(button)
}
$('prev').onclick=()=>showPage(page-1)
$('next').onclick=()=>showPage(page+1)
let origin
$('cards').onpointerdown=e=>{if(e.isPrimary)origin=[e.clientX,e.clientY]}
$('cards').onpointercancel=()=>origin=null
$('cards').onpointerup=e=>{
 if(!origin||!e.isPrimary)return
 const dx=e.clientX-origin[0],dy=e.clientY-origin[1]
 origin=null
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)showPage(page-Math.sign(dx))
}
function button(text,run){
 const b=document.createElement('button');b.textContent=text;b.onclick=run;return b
}
function paper(item){
 const el=document.createElement('div');el.className='paper'
 if(item.text)el.textContent=item.text
 else{
   const ns='http://www.w3.org/2000/svg', sheet=document.createElementNS(ns,'svg')
   let minX=0,minY=0,maxX=item.w,maxY=item.h
   for(const [c,...pts] of item.lines){
     for(let i=0;i<pts.length;i+=2){
       minX=Math.min(minX,pts[i]);maxX=Math.max(maxX,pts[i])
       minY=Math.min(minY,pts[i+1]);maxY=Math.max(maxY,pts[i+1])
     }
     const path=document.createElementNS(ns,'path')
     path.setAttribute('d','M'+pts.join(' ')+'l0 0')
     path.setAttribute('stroke',item.colors[c]);path.setAttribute('fill','none')
     path.setAttribute('stroke-width',item.w>450?9:6)
     sheet.append(path)
   }
   sheet.setAttribute('viewBox',[minX-6,minY-6,maxX-minX+12,maxY-minY+12].join(' '))
   el.append(sheet)
 }
 return el
}
const badges=[
 '로봇 친구','우리 집 탐정','책 길잡이','알림 요정','꼬마 번역가',
 '옷 디자이너','부탁왕','꾸미기 달인','길잡이','물건 탐정',
 '받아쓰기왕','표정 탐정','꼬마 화가','추천왕','날씨 박사',
 '사진 탐정','무대 감독','안전 지킴이','가게 박사','배달 대장',
 '별 탐험가','농구 선수','정보 지킴이','다정한 친구','인공지능 박사'
]
function lessonMap(){
 const areas=[['우리 생활',1,9],['어떤 도움을 줄까?',10,16],['세상 속으로',17,22],['함께 지켜요',23,25]]
 for(const [name,from,to] of areas){
   const lane=document.createElement('section')
   lane.className='lane'
   lane.innerHTML='<h3>'+name+'<small>'+won.filter(n=>n>=from&&n<=to).length+' / '+(to+1-from)+'</small></h3>'
   for(let n=from;n<=to;n++){
     const el=tile(n,true)
     if(n===picked)el.setAttribute('aria-current','step')
     const short={1:'친구',2:'집',3:'학교',4:'시계',5:'번역',6:'옷',7:'비서',10:'렌즈',17:'아이돌',25:'모두 복습'}
     if(short[n])el.querySelector('.label').textContent=short[n]
     lane.append(el)
   }
   content.append(lane)
 }
}
function show(which,item){
 stopGuide()
 mode=which
 content.className=which
 content.replaceChildren()
 $('heading').textContent=({map:'전체 수업',stars:'내 별 딱지  '+won.length+' / 25',works:'내 작품',large:item?.name})[which]
 if(which==='map'){
   lessonMap()
   if(inProgress.length)$('heading').insertAdjacentHTML('beforeend','<small class="legend"><span>'+icon('play')+'</span>이어 하기</small>')
 }
 if(which==='stars')for(const n of won){
   const el=tile(n)
   el.querySelector('.label').textContent=badges[n-1]
   el.setAttribute('aria-label',n+'차시 '+names[n-1]+', '+badges[n-1]+' 딱지. 다시 해 보기')
   content.append(el)
 }
 if(which==='works')for(const art of numbers.flatMap(n=>works(n,records[n-1]))){
   const b=button(art.n+'차시 · '+art.name,()=>show('large',art))
   b.className='piece';b.prepend(paper(art));content.append(b)
 }
 if(which==='large'){
   const b=button('작품 목록',()=>show('works'));b.className='pill'
   content.append(paper(item),b)
 }
 if(!content.childElementCount){
   const empty=document.createElement('div');empty.className='empty'
   empty.innerHTML='<img src="home/i.webp" alt="">'+(which==='stars'?'수업 끝에 딱지를 붙이면 여기에 모여요.':'수업에서 그린 그림과 쓴 글이 여기에 모여요.')
   content.append(empty)
 }
 content.scrollTop=0
 if(!panel.open)panel.showModal()
 $('close').focus()
}
$('all').onclick=()=>show('map')
$('gallery').onclick=()=>show('works')
$('stars').onclick=()=>show('stars')
$('close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel){
 const r=panel.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close()
}}
function updateNext(){
 if(practicing){$('continue').hidden=false;$('continue').textContent='활동 고르기';return}
 const done=complete(active,record(active))
 $('continue').hidden=!done
 if(done)$('continue').innerHTML=active===25?'내 별 딱지':(icon('star')+'다음 수업<span data-icon>'+icon('right')+'</span>')
}
// 일부 차시는 높이가 500 이하가 되면 하단 안내가 잘린다.
// 작은 화면에서도 차시 내부에는 검증한 가로 화면 크기를 확보한다.
function fit(){
 const frame=$('screen').firstElementChild
 if(!frame)return
 const {clientWidth:w,clientHeight:h}=$('screen')
 const scale=Math.min(1,h/540,w/960)
 if(!scale)return
 frame.style.width=Math.round(w/scale)+'px'
 frame.style.height=Math.round(h/scale)+'px'
 frame.style.transform='scale('+scale+')'
}
new ResizeObserver(fit).observe($('screen'))
let practicing=false
function choose(n,replace=false){
 stopGuide()
 if(!complete(n,record(n)))return openLesson(n,replace)
 mode='review'
 $('heading').textContent=n+'차시 · 다시 할 활동을 골라요'
 content.className='review'
 content.replaceChildren()
 const add=(i,pic,label)=>{
   const el=tile(pic)
   el.className='tile'
   el.dataset.practice=i
   el.removeAttribute('data-lesson')
   el.setAttribute('aria-label',label)
   el.querySelector('.label').textContent=label
   el.querySelector('.mark')?.remove()
   if(n!==25)el.querySelector('.num').remove()
   el.onclick=()=>openLesson(n,replace,i)
   content.append(el)
 }
 if(n!==25&&activities[n-1][0][0]!==0)add(0,n,'처음부터')
 for(const args of activities[n-1])add(...args)
 const note=document.createElement('p')
 note.textContent='연습한 내용은 저장되지 않아요.'
 if(n===25)note.append('　아래에 더 있어요 ↓')
 const original=button('내 수업 보기',()=>openLesson(n,replace))
 original.id='original';original.className='pill'
 note.append(original);content.prepend(note)
 content.scrollTop=0
 if(!panel.open)panel.showModal()
 $('close').focus()
}
function openLesson(n,replace=false,position=null){
 if(!numbers.includes(n))return
 stopGuide()
 if(panel.open)panel.close()
 if(!active)opener=document.activeElement
 track()
 practicing=position!==null
 active=n
 activeAnswer=lessons.effort(n,record(n))
 const route='#lesson-'+n+(practicing?'-practice-'+position:'')
 if(location.hash!==route)history[replace?'replaceState':'pushState']({fromHome:!replace||history.state?.fromHome},'',route)
 $('home').hidden=true;$('room').hidden=false
 $('current').textContent=(practicing?'연습 · ':'')+n+'차시 · '+names[n-1]
 const frame=document.createElement('iframe')
 frame.allow='autoplay';frame.title=$('current').textContent
 $('screen').setAttribute('aria-busy','true')
 frame.onload=()=>{
   if(frame===$('screen').firstElementChild)$('screen').removeAttribute('aria-busy')
 }
 const src='home/lessons/'+String(n).padStart(2,'0')+'.html'
 frame.src=src+(practicing?'?lesson='+n+'&practice='+position+'&silent='+(record(n)?.muted?1:0):'')
 $('screen').replaceChildren(frame)
 fit()
 updateNext()
 $('exit').focus({preventScroll:true})
}
function home(){
 const previous=active
 track()
 active=0;practicing=false
 $('screen').replaceChildren()
 $('room').hidden=true;$('home').hidden=false
 refresh()
 showPage(Math.floor((picked-1)/5))
 if(previous){
  const target=$('cards').querySelector('[data-lesson="'+previous+'"]')
  ;(target||opener||$('start')).focus({preventScroll:true})
 }
 if(showStars){showStars=false;show('stars');content.lastElementChild?.scrollIntoView({block:'nearest'})}
}
function route(){
 const match=location.hash.match(/^#lesson-(\d+)(?:-practice-(\d+))?$/)
 const n=Number(match?.[1]),i=Number(match?.[2])
 if(numbers.includes(n)&&match[2]!==undefined)openLesson(n,true,activities[n-1].some(a=>a[0]===i)?i:0)
 else if(numbers.includes(n))openLesson(n)
 else home()
}
$('start').onclick=()=>choose(picked)
$('exit').onclick=()=>{
 if(history.state?.fromHome){history.back();return}
 history.replaceState(null,'',location.href.split('#')[0]);home()
}
$('continue').onclick=()=>{
 if(practicing)return choose(active,true)
 if(!complete(active,record(active)))return
 if(active<25)choose(active+1,true)
 else{showStars=true;$('exit').click()}
}
addEventListener('popstate',route)
addEventListener('message',e=>{
 const frame=$('screen').firstElementChild
 if(frame&&practicing&&e.source===frame.contentWindow&&e.data===key(active)+'-practice-list')choose(active,true)
 if(frame&&e.source===frame.contentWindow&&e.data===key(active)+'-list')$('exit').click()
})
addEventListener('storage',e=>{
 if(active){if(!e.key||e.key===key(active)+'-v1'){track();updateNext()}return}
 if(e.key===lastKey)return
 refresh();showPage(page)
 if(panel.open&&mode!=='large'&&mode!=='review')show(mode)
})
addEventListener('pageshow',e=>{if(e.persisted&&!active)home()})
route()
