'use strict'
// 각 수업에는 원래 형식을 돌려줘 다른 창의 변경을 대조하는 기존 검사를 유지한다.
const skyStore=(()=>{
 const n=Number(document.currentScript.dataset.lesson)
 const key=lessons.key(n)+'-v1'
 let observed,invalid=false
 function getItem(k){
   if(k!==key)throw Error('수업 번호가 달라요.')
   const raw=localStorage.getItem(key)
   observed=raw
   if(!raw)return raw
   invalid=true
   const data=JSON.parse(raw)
   if(!data||Array.isArray(data)||typeof data!=='object'||data.progress?.version>2)throw Error('저장 기록 확인 필요')
   invalid=false
   if(!Object.hasOwn(data,'progress'))return raw
   delete data.progress
   return JSON.stringify(data)
 }
 function setItem(k,raw){
   if(k!==key||localStorage.getItem(k)!==observed)throw Error('다른 창에서 기록이 바뀌었어요.')
   if(invalid)throw Error('저장 기록 확인 필요')
   const data=JSON.parse(raw)
   data.progress=lessons.progress(n,data)
   const encoded=JSON.stringify(data)
   localStorage.setItem(k,encoded)
   observed=encoded
 }
 return {n,key,getItem,setItem,unchanged:()=>localStorage.getItem(key)===observed}
})()
