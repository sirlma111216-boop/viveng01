const fs=require("fs"),assert=require("assert")
let dom={}
global.document={getElementById:id=>dom[id]??={style:{setProperty(){}},children:Array.from({length:83},()=>({style:{},classList:{add(){},toggle(){}}})),nextElementSibling:{},pause(){},play(){return Promise.resolve()},currentTime:0}}
global.window={scrollTo(){}};global.innerWidth=1080
eval(fs.readFileSync('bank.js','utf8')+';'+fs.readFileSync('app.js','utf8')+`
for(let d of bank){
 assert(d.ts.length===d.words.length&&d.ts.every((x,j)=>x>=0&&x<d.duration&&(!j||x>=d.ts[j-1])))
 assert(fs.statSync('media/'+d.i+'-'+Math.min(d.n,16)+'.mp3').size>80000)
 assert(d.note&&d.opts.length===5&&d.key>=1&&d.key<=5)
 const t=transform(d);assert(t.opts[t.key-1]===d.variant.opts[0]&&d.title!==t.title&&t.words===d.words)
 for(const item of [d,t]){
  const cue=item.review?item.variant:item.proof
  const html=explanation(item)
  assert(cue.ko && /[가-힣]/.test(cue.ko) && html.includes(escapeText(cue.ko)) && !html.includes('class="mistakes"'))
  const picks=[1,2,3,4,5].filter(v=>v!==item.key)
  if(!item.review) assert(item.feedback.length===5 && item.feedback[item.key-1]===null)
  for(const v of picks){
   const single=explanation(item,[v]),message=wrongReason(item,v)
   assert(message && message.length>10 && single.includes(escapeText(message)) && (single.match(/class="mistake"/g)||[]).length===1)
  }
  assert((explanation(item,picks).match(/class="mistake"/g)||[]).length===4)
  assert(item.context.length>30&&html.includes(escapeText(item.context))&&html.includes(escapeText(cue.quote)))
  assert(cue.at>=0&&cue.at<item.duration)
  for(const part of cue.quote.split(' (…) '))assert(item.words.join(' ').includes(part))
 }
}
global.localStorage=new Map()
localStorage.getItem=localStorage.get.bind(localStorage)
localStorage.setItem=localStorage.set.bind(localStorage)
for(grade of [1,2])for(hard of [true,false]){
 let last=[],cycle=new Set()
 for(let round=0;round<1000;round++){
  decks.clear()
  const batch=sample()
  assert(new Set(last.concat(batch).map(clipId)).size===last.length+10)
  for(const q of batch){
   assert(!cycle.has(questionId(q)))
   cycle.add(questionId(q))
   if(cycle.size===pool().length)cycle.clear()
  }
  last=batch
 }
}
console.log('4000 randomized sets passed')
for(grade of [1,2])for(hard of [true,false])for(let num=0;num<=10;num++){
 start();assert(queue.length===10&&new Set(queue.map(d=>d.i+'-'+Math.min(d.n,16))).size===10)
 let original=queue
 for(let j=0;j<10;j++){
 let d=current()
 if(j<num){answer(d.key%5+1);assert(stage===2);answer((d.key+1)%5+1);assert(stage===3)}
 answer(d.key);assert(done);next()
 }
 if(num){assert(queue.length===num);for(let j=0;j<num;j++){
 let d=current();assert(d.review&&d.words===original[j].words);answer(d.key%5+1);answer(d.key);next()
 }}
 assert(!playing&&app.innerHTML.includes('연습 완료'))
 assert((app.innerHTML.match(/class="mistake"/g)||[]).length===num*3)
}
console.log('204 pairs, 44 sessions passed')
`)
