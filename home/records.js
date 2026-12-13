'use strict'
// 기존 차시 키는 읽기 전용이다. 완료 기준은 각 수업의 마지막 딱지다.
const lessons = (() => {
  const names=['인공지능 친구','우리 집','우리 학교','손목시계','여러 나라 말','옷 고르기','나의 비서','꾸미기','여행','똑똑한 렌즈','말소리','표정과 기분','그림 그리기','추천','날씨','사진 살피기','가상 아이돌','자동차','계산하기','택배','별 찾기','농구','내 정보','우리의 약속','우리는 친구']
  const key=n=>'sky'+String(n).padStart(2,'0')
  const url=n=>n===1?'초급_01_반가워_인공지능_친구_하늘.html':key(n)+'/index.html'
  const cursor=n=>n===1?'id':n<=5?'pos':n<=9?'at':n<=13?'i':n<=17?'idx':n<=21?'at':'index'
  const position=(n,d)=>n===1?['hello','try','ask','cats','draw','finish'].indexOf(d?.id):d?.[cursor(n)]
  // 처음 열 때 자동 생성되는 빈 활동, 현재 화면 번호, 소리 설정을 제외한 답과 작품.
  function effort(n,d){
    if(!d||typeof d!=='object'||Array.isArray(d))return ''
    const step=position(n,d)
    if(!Number.isInteger(step)||step<0)return ''
    const data={...d}
    for(const k of [cursor(n),'muted','limit','seen','reading','progress','resetAt'])delete data[k]
    if(n===1&&!data.states?.hello?.met&&data.states)data.states={...data.states,hello:undefined}
    function clean(value){
      if(Array.isArray(value))return value.length?value:undefined
      if(value===null||typeof value!=='object')return value
      const entries=Object.entries(value).map(([k,v])=>[k,clean(v)]).filter(([,v])=>v!==undefined)
      return entries.length?Object.fromEntries(entries):undefined
    }
    return JSON.stringify(clean(data))||''
  }
  function complete(n,d){
    if(n===1)return d?.states?.finish?.stamped===true
    if(n<=5)return d?.stamp===true
    if(n<=9)return d?.seal===true
    if(n<=13)return d?.work?.end?.sticker===true
    if(n<=17)return d?.states?.['기념 딱지']?.put===true
    if(n<=21)return d?.states?.finish?.done===true
    return d?.book?.star?.done===true
  }
  function works(n,d){
    const items=[]
    const add=(name,strokes,w,h,colors=['#203658','#236df3','#e24262','#058765','#ef941c'])=>{
      if(!Array.isArray(strokes))return
      const lines=strokes.filter(a=>Array.isArray(a)&&a.length>=3&&a.length%2===1&&a.every(Number.isFinite)&&colors[a[0]])
      if(lines.length)items.push({n,name,lines,w,h,colors})
    }
    const a=d?.states, b=d?.work
    if(n===1)add('미래의 인공지능',a?.draw?.strokes,900,500)
    if(n===3)for(let i=0;i<2;i++)add(i?'음식이 남은 식판':'비운 식판',d?.art?.[i],600,400,['#21365e','#1c6ae0','#d63246','#03765b','#873d15','#fff'])
    if(n===4)for(const [k,label] of Object.entries({when:'때',words:'말',help:'도움'})){
      const notes=d?.myNote?.ink?.[k]
      if(Array.isArray(notes))add('내 알림 · '+label,notes.filter(s=>typeof s==='string').map(s=>[0,...s.split(/[ ,]+/).map(Number)]),760,260)
    }
    if(n===8&&Array.isArray(d?.ink)){
      const palette=['#263267','#ee4156','#00805f','#9143bb','#ffac18','#fffafa']
      add('내가 그린 장식',d.ink.filter(s=>Array.isArray(s?.points)).map(s=>[palette.indexOf(s.color),...s.points.flat()]),500,400,palette)
    }
    if(n>=10&&n<=12&&typeof b?.mine?.text==='string'&&b.mine.text.trim())items.push({n,name:n===10?'내 쪽지':n===12?'친구에게 건네는 말':'내가 쓴 글',text:b.mine.text})
    if(n===12||n===13)for(const [k,v] of Object.entries(b||{})){
      if(/^(face|game)\d+$/.test(k))add((n===12?'내 표정 ':'내 그림 ')+(1+Number(k.slice(4))),v?.strokes,n===12?360:400,n===12?270:300,['#243458','#c43f56','#1a68cf','#148464'])
    }
    if(n>=14&&n<=17)for(const [title,o] of Object.entries(a||{}))add(title,o?.strokes,900,500)
    if(n>=18&&n<=21)for(const o of Object.values(a||{})){
      if(Array.isArray(o?.ink))add('내 글씨',o.ink.filter(Array.isArray).map(points=>[0,...points]),900,240,['#243d75'])
    }
    if(n===24||n===25)for(const [k,o] of Object.entries(d?.book||{}))add(k==='q12'?'위로의 말':k==='q17'?'나의 아이돌':'마음 그림',o?.strokes,500,400,['#203658','#236df3','#d92d52','#058765'])
    return items
  }
  // 기존 독립 수업에서 저장한 경우에도 현재 답과 위치를 우선한다.
  function progress(n,d){
    const step=position(n,d)
    return {version:2,lesson:n,step:Number.isInteger(step)&&step>=0?step:0,
      status:complete(n,d)?'done':effort(n,d)?'active':'new',muted:d?.muted===true}
  }
  return {names,key,url,complete,works,effort,progress,position}
})()
if(typeof module!=='undefined')module.exports=lessons
