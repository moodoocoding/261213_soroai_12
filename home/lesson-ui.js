'use strict'
;(()=>{
 const n=skyStore.n,practice=!!window.skyPractice
 const reset=document.getElementById('reset'),menu=document.getElementById('menu')
 const ask=document.createElement('dialog')
 ask.setAttribute('aria-labelledby','restartTitle')
 ask.innerHTML='<div class="sky-panel"><h2 id="restartTitle"></h2><p role="status"></p><div><button autofocus>취소</button><button class="again">다시 하기</button></div></div>'
 const cancel=ask.querySelector('button'),confirm=ask.querySelector('.again'),note=ask.querySelector('p')
 document.body.append(ask)
 cancel.onclick=()=>ask.close()
 reset.onclick=()=>{
   ask.querySelector('h2').textContent=practice?'이 연습을 다시 할까요?':'이 수업을 처음부터 다시 할까요?'
   note.textContent=practice?'원래 수업의 기록은 그대로예요.':'이 수업의 답과 작품, 별 딱지가 지워져요.'
   confirm.textContent=practice?'다시 하기':'지우고 다시 하기'
   ask.showModal()
 }
 confirm.onclick=()=>{
   if(!practice){
     try{
       if(!skyStore.unchanged())throw Error()
       const muted=JSON.parse(skyStore.getItem(skyStore.key))?.muted===true
       skyStore.setItem(skyStore.key,JSON.stringify({...window.skyInitial,muted}))
     }catch{
       note.textContent='기록을 지우지 않았어요. 홈에서 다시 열어 주세요.'
       return
     }
   }
   location.reload()
 }
 const label=()=>{
   reset.setAttribute('aria-label',practice?'연습 다시 하기':'수업 처음부터 다시 하기')
   menu.setAttribute('aria-label','내 활동')
 }
 label()
 new MutationObserver(label).observe(menu,{childList:true})
 // 원래 버튼과 잠금 판정을 유지하고 선택과 이동만 통일한다.
 const selector=n===1?'[data-open]':n<=5?'[data-jump]':n<=9?'.choices [data-act]:not([data-act="stay"])':
   n<=13?'[data-a^="at"]':n>=18&&n<=21?'[data-id]':'#jump option'
 function adapt(dialog){
   if(!dialog.open||dialog.querySelector('.sky-panel'))return
   const entries=[...dialog.querySelectorAll(selector)]
   if(!entries.length)return
   const box=document.createElement('div')
   box.className='sky-panel'
   box.innerHTML='<h2 id="skyHeading">내 활동</h2><select aria-label="활동 고르기"><option value="">활동을 골라요</option></select><div><button class="sky-close">닫기</button><button class="sky-open" disabled>열기</button></div>'
   const select=box.querySelector('select'),open=box.querySelector('.sky-open')
   entries.forEach((item,j)=>{
     const option=new Option(item.textContent.trim().replace(/^\d+[. ]+/,''),String(j))
     option.disabled=item.disabled
     select.add(option)
   })
   select.onchange=()=>{open.disabled=!select.value}
   box.onclick=e=>e.stopPropagation()
   box.querySelector('.sky-close').onclick=()=>dialog.close()
   open.onclick=()=>{
     const item=entries[+select.value]
     if(!select.value||item.disabled)return
     if(item.tagName!=='OPTION')return item.click()
     const jump=item.parentElement
     jump.value=item.value
     if(n<=17)dialog.querySelector('#open').click()
     else jump.dispatchEvent(new Event('change'))
   }
   for(const extra of dialog.querySelectorAll('#readBook,[data-a="info"],details.credit,details.credits,.credit:not(details)')){
     if(extra.tagName==='BUTTON'){
       const button=document.createElement('button')
       button.textContent=extra.textContent
       button.onclick=()=>extra.click()
       box.append(button)
     }else if(extra.tagName==='DETAILS')box.append(extra)
     else{
       const credit=document.createElement('details')
       credit.className='credits'
       credit.innerHTML='<summary>제작 정보</summary>'
       credit.append(extra)
       box.append(credit)
     }
   }
   dialog.append(box)
   dialog.setAttribute('aria-labelledby','skyHeading')
   dialog.addEventListener('close',()=>{
     box.remove()
     dialog.setAttribute('aria-labelledby','dialogName')
   },{once:true})
   select.focus({preventScroll:true})
 }
 for(const dialog of document.querySelectorAll('dialog')){
   // 이번 연습에서 방문한 장면의 잠금 처리가 끝난 뒤 선택지를 복사한다.
   if(dialog!==ask)new MutationObserver(()=>queueMicrotask(()=>adapt(dialog))).observe(dialog,{childList:true,attributeFilter:['open']})
 }
})()
