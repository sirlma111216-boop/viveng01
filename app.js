const $=id=>document.getElementById(id), audio=$('player'),app=$('app'),nav=$('nav')
let grade=1,hard=false,queue=[],index=0,stage=1,done=false,playing=false,rec=[],miss=[],rate=1,previous=-1
const levels=['하','상'],label=()=> '고'+grade+' · 난이도 '+levels[+hard]
const icons={play:'M7 4v16l13-8Z',pause:'M7 5h3v14H7zm7 0h3v14h-3z',arrow:'M4 12h16m-7-7 7 7-7 7',retry:'M3 10a9 9 0 1 1 2 8M3 4v6h6',check:'m4 12 5 5L20 6',book:'M12 6q-5-4-10-2v15q5-2 10 2 5-4 10-2V4q-5-2-10 2v15',sound:'M3 10v4m5-9v14m4-17v20m4-16v12m5-8v4'}
const icon=k=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>'
const types=' 목적 의견 요지 그림 금액전 금액 이유 세부정보 내용일치 표 짧은응답 짧은응답 긴응답 긴응답 상황 주제 세부정보'.split(' ')
types[5]='할 일'
const source=d=>(d.i<4?2025:2026)+'년 '+[3,6,9,10][d.i%4]+'월 고'+(d.i<8?1:2)+' 학평 · '+d.n+'번'
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const stamp=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
const wave=Array.from({length:83},(_,j)=>'<i style="height:'+Math.round(12+80*Math.abs(Math.sin(j*1.4)*Math.cos(j*.19)))+'%"></i>').join('')
const isHard=d=>[3,6,8,9,10,13,14,15,16,17].includes(d.n)
// Short, neutral UI cues. Never route speech through the effects context.
let fxContext,fxEnabled=true
try{fxEnabled=window.localStorage.getItem('listenUpEffects')!=='off'}catch{}
function showEffects(){
 const b=$('effects')
 if(!b?.setAttribute)return
 b.setAttribute('aria-pressed',String(fxEnabled))
 b.textContent=fxEnabled?'효과음 켬':'효과음 끔'
}
function toggleEffects(){
 fxEnabled=!fxEnabled
 try{localStorage.setItem('listenUpEffects',fxEnabled?'on':'off')}catch{}
 showEffects()
 if(audio.paused)cue()
}
function cue(kind='select'){
 if(!fxEnabled||!window.AudioContext)return
 try{
  const ctx=fxContext??=new window.AudioContext()
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const t=ctx.currentTime
  function tap(delay,hz,end,duration,level,attack=.003){
   const start=t+delay,o=ctx.createOscillator(),g=ctx.createGain()
   o.frequency.setValueAtTime(hz,start)
   o.frequency.exponentialRampToValueAtTime(end,start+duration)
   g.gain.setValueAtTime(0,start)
   g.gain.linearRampToValueAtTime(level,start+attack)
   g.gain.exponentialRampToValueAtTime(.0001,start+duration)
   o.connect(g).connect(ctx.destination)
   o.start(start);o.stop(start+duration)
  }
  if(kind==='correct'){
   tap(0,590,587,.17,.044,.008)
   tap(.073,785,784,.24,.039,.01)
  }else if(kind==='retry'){
   tap(0,370,345,.135,.031,.012)
  }else if(kind==='advance'){
   tap(0,455,410,.046,.047)
   tap(.045,665,620,.069,.044)
  }else tap(0,565,325,.055,.052)
 }catch{} // A blocked audio context must never prevent an answer.
}
showEffects()
function homeAsk(){if(playing){audio.pause();$('ask').showModal()}else home()}
function home(){
 audio.pause();playing=false;nav.innerHTML='<span>전국연합학력평가 · 영어</span>'
 app.innerHTML=`<div class="welcome"><section><small>LISTENING PRACTICE</small><h1>영어 듣기,<br><em>한 문제씩</em> 내 것으로.</h1><p>먼저 귀로 듣고, 막히면 대본을 따라가 보세요.<br>맞힌 뒤에는 해설로 핵심을 짚어 드려요.</p>
 <svg viewBox="0 0 450 166" class="art" aria-hidden="true"><g transform="translate(20 5) rotate(-12 90 80)"><path d="M28 102V80a65 65 0 1 1 130 0v25" fill="none" stroke="#133c36" stroke-width="17"/><path d="M28 78a65 65 0 0 1 130 0" fill="none" stroke="#00a38b" stroke-width="12"/>
 <g fill="#015a50"><rect x="10" y="79" width="44" height="60" rx="20"/><rect x="132" y="79" width="44" height="60" rx="20"/></g><g fill="#15b299"><rect x="31" y="76" width="27" height="66" rx="13"/><rect x="128" y="76" width="27" height="66" rx="13"/></g></g>
 <path d="M194 90H420" stroke="#9bccc1" stroke-dasharray="3 6"/><path d="M224 82v16m13-30v44m13-65v86m13-66v46m13-35v24m13-42v60m13-89v118m13-93v68m13-52v36m13-26v16m13-34v52m13-40v28m13-20v12" stroke="#009780" stroke-width="7" stroke-linecap="round"/><path fill="#edb635" d="M380 7q2 23 23 23-21 2-23 24-2-22-23-24 21 0 23-23M8 20q2 13 14 14-12 2-14 14Q6 36-6 34 6 33 8 20"/></svg></section>
 <section class="card settings"><h2>오늘의 듣기 연습</h2><p>학년과 난이도를 선택해 주세요.</p>
 <h3>학년</h3><div class="row">${[1,2].map(g=>`<button aria-pressed="${grade===g}" onclick="cue();grade=${g};home()">고${g}</button>`).join('')}</div>
 <h3>난이도</h3><div class="row">${levels.map((v,j)=>`<button aria-pressed="${+hard===j}" onclick="cue();hard=${!!j};home()">${v}<span>${j?'추론과 조건 비교':'핵심 정보 파악'}</span></button>`).join('')}</div>
 <button class="primary wide" onclick="start()">10문제 시작하기 ${icon('arrow')}</button>
 <div class="caption">대본을 본 문제는 같은 음원의 변형 문제로 한 번 더!</div><div class="caption">${grade===1?'2025·2026':'2026'}년 기출 · ${pool().length}문항 중 10문항</div></section></div>`
}
function pool(){return bank.filter(d=>(d.i<8?1:2)===grade&&isHard(d)===hard)}
const decks=new Map()
const questionId=d=>d.i+'-'+d.n
const clipId=d=>d.i+'-'+Math.min(d.n,16)
function shuffle(a){
 for(let j=a.length-1;j>0;j--){
  const k=Math.floor(Math.random()*(j+1))
  ;[a[j],a[k]]=[a[k],a[j]]
 }
 return a
}
function sample(){
 const key='listenUp.deck.v1.'+grade+'.'+Number(hard)
 const all=pool(), byId=new Map(all.map(d=>[questionId(d),d]))
 let state=decks.get(key)
 try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
 const restore=ids=>Array.isArray(ids)?[...new Set(ids)].map(id=>byId.get(id)).filter(Boolean):[]
 let remaining=restore(state?.remaining),last=restore(state?.last)
 const out=[]
 while(out.length<10){
  if(!remaining.length){
   const recent=new Set([...last,...out].map(clipId))
   const singles=shuffle(all.filter(d=>d.n<16))
   if(singles.length===all.length){
    const blocked=new Set(out.map(clipId))
    const rank=d=>blocked.has(clipId(d))?2:recent.has(clipId(d))?1:0
    remaining=singles.sort((a,b)=>rank(a)-rank(b))
    continue
   }
   // Place the two questions sharing each recording half a cycle apart.
   const pairs=all.filter(d=>d.n===16).map(d=>shuffle([d,byId.get(d.i+'-17')]))
   while(singles.length)pairs.push([singles.pop(),singles.pop()])
   shuffle(pairs)
   for(const pair of pairs)if(recent.has(clipId(pair[0])))pair.reverse()
   pairs.sort((a,b)=>Number(recent.has(clipId(a[0])))-Number(recent.has(clipId(b[0]))))
   remaining=pairs.map(p=>p[0]).concat(pairs.map(p=>p[1]))
  }
  out.push(remaining.shift())
 }
 state={remaining:remaining.map(questionId),last:out.map(questionId)}
 decks.set(key,state)
 try{localStorage.setItem(key,JSON.stringify(state))}catch{}
 return out
}
let firstRound=[]
function start(items){if(!items){cue('advance');firstRound=[]}queue=items||sample();index=0;playing=true;rec=[];render()}
const current=()=>queue[index]
function render(){
 stage=1;done=false;miss=[];audio.pause();let d=current()
 nav.innerHTML=`<span>${label()}</span><button onclick="homeAsk()">연습 종료</button>`
 app.innerHTML=`<div class="progress"><b>${d.review?'변형 복습':'문제'} ${index+1} <span>/ ${queue.length}</span></b><div>${queue.map((_,i)=>'<i class="'+(i<index?'past':i===index?'now':'')+'"></i>').join('')}</div></div>
 <div class="columns"><section class="card question"><div class="meta"><small>${d.review?'기출 변형':types[d.n]}</small>${source(d)}</div>
 <h2>${d.title}</h2>
 <div class="player"><button id="toggle" onclick="togglePlay()" aria-label="재생">${icon('play')}</button><button title="처음부터 다시 듣기" aria-label="처음부터 다시 듣기" onclick="replay()">${icon('retry')}</button><div class="track"><div id="bars">${wave}</div><input aria-label="재생 위치" type="range" min="0" max="1000" value="0" oninput="audio.currentTime=this.value/1000*current().duration;tick()"></div><span id="clock"></span><select aria-label="재생 속도" onchange="audio.playbackRate=rate=+this.value">${[0.75,1,1.25,1.5].map(x=>`<option ${x===rate?'selected':''} value="${x}">${x}×</option>`).join('')}</select></div><div id="status" role="status"></div>
 ${(!d.review&&[4,10].includes(d.n))?`<img src="media/${d.i}-${d.n}.png" alt="문제 원본 ${d.n===4?'그림':'표'}">`:''}
 <div id="answers" class="${(!d.review&&[4,10].includes(d.n))?'numbers':''}">${d.opts.map((s,j)=>`<button onclick="answer(${j+1})"><strong>${j+1}</strong>${(!d.review&&[4,10].includes(d.n))?'':escapeText(s)}</button>`).join('')}</div></section>
 <section class="card help" id="help"></section></div>`
 panel();audio.src='media/'+d.i+'-'+Math.min(d.n,16)+'.mp3';audio.playbackRate=rate;tick();play();window.scrollTo(0,0)
}
function play(){audio.play().catch(e=>{if($('status')&&e.name!=='AbortError')$('status').textContent=e.name==='NotAllowedError'?'재생 버튼을 눌러 시작하세요.':'음원을 열 수 없습니다. media 폴더를 확인해 주세요.'})}
function togglePlay(){audio.paused?play():audio.pause()}
function replay(){audio.currentTime=0;tick();play()}
function state(){if(!$('toggle'))return;$('toggle').innerHTML=icon(audio.paused?'play':'pause');$('toggle').setAttribute('aria-label',audio.paused?'재생':'일시 정지');if(!audio.paused)$('status').textContent=''}
audio.onplay=()=>{state();animate()};audio.onpause=state
function animate(){if(!playing||audio.paused)return;tick();requestAnimationFrame(animate)}
audio.onended=()=>{tick();state()}
function panel(){
 let d=current();previous=-2
 $('help').innerHTML=`<div class="steps">${['듣기','대본 보며 듣기','따라 읽기'].map((s,i)=>`<div class="${stage===i+1?'active':''}"><b>${i+1}</b>${s}</div>`).join('')}</div>`+
 (done?`<div class="solution"><small>${icon('check')} 정답입니다</small><h2>${'①②③④⑤'[d.key-1]} ${(!d.review&&[4,10].includes(d.n))?'번':escapeText(d.opts[d.key-1])}</h2><h3>해설</h3>${explanation(d,miss)}<button class="primary wide" onclick="next()">${index+1===queue.length?(!d.review&&rec.some(r=>r.miss.length)?'변형 복습 시작 ('+rec.filter(r=>r.miss.length).length+'문제)':'결과 보기'):'다음 문제'} ${icon('arrow')}</button></div>`:
 stage===1?`<div class="empty"><div>${icon('sound')}</div><h2>먼저 소리에 집중해 보세요</h2><p>듣고 알맞은 답을 선택하세요.<br>틀리면 이곳에 대본이 나타납니다.</p></div>`:
 `<div class="prompt" role="status"><b>${miss.at(-1)}번은 정답이 아니에요.</b> ${stage===2?'노란색으로 표시되는 단어에 집중해 보세요.':'색이 바뀌는 단어를 따라 읽어 보세요.'}</div>`)+
 (stage>1||done?`<h3 class="scriptTitle">${icon('book')} 영어 대본</h3><div id="script" class="${stage===2&&!done?'focus-word':''}" tabindex="0">${d.words.map((w,j)=>['M:','W:'].includes(w)?`<span class="speaker">${w[0]==='M'?'남자':'여자'}</span>`:'<span>'+escapeText(w)+'</span>').join(' ')}</div>`:'')
}
function tick(){
 if(!playing||!$('bars'))return
 let d=current(),t=audio.currentTime,p=Math.min(1,t/d.duration)
 $('bars').style.setProperty('--pct',p*100+'%');for(let j=0;j<83;j++)$('bars').children[j].style.background=j<83*p?'#c9f880':'#789993';$('bars').nextElementSibling.value=p*1000
 $('clock').textContent=stamp(t)+' / '+stamp(d.duration)
 let box=$('script');if(!box)return
 let pos=d.ts.findIndex(x=>x>t);pos=pos<0?d.ts.length-1:pos-1
 if(previous===pos)return;previous=pos
 Array.from(box.children).forEach((s,j)=>{s.hidden=!done&&stage===2&&j>pos;s.classList.toggle('read',j<pos);s.classList.toggle('live',j===pos)})
 let node=box.children[pos];if(node&&!audio.paused){let y=node.offsetTop-box.scrollTop;if(y>box.clientHeight-48||y<0)box.scrollTop=node.offsetTop-box.clientHeight*.35}
}
function answer(v){
 if(done||miss.includes(v))return
 let d=current(),buttons=Array.from($('answers').children)
 cue(v===d.key?'correct':'retry')
 if(v===d.key){
 done=true;audio.pause();rec.push({d,miss:[...miss]});buttons.forEach(b=>b.disabled=true);buttons[v-1].classList.add('right');panel();tick()
 }else{
 miss.push(v);buttons[v-1].classList.add('wrong');buttons[v-1].disabled=true;stage=Math.min(3,stage+1);panel();replay()
 }
 if(innerWidth<760)$('help').scrollIntoView({behavior:'smooth',block:'start'})
}
function wrongReason(d,v){
 if(!d.review)return d.feedback[v-1]
 return d.variant.feedback[d.opts[v-1]]
}
function wrongNotes(d,picks){
 if(!picks.length)return ''
 return '<section class="mistakes"><h3>내가 고른 오답</h3>'+picks.map(v=>{
  const text=!d.review&&[4,10].includes(d.n)?(d.n===4?'그림':'표')+' '+v+'번':d.opts[v-1]
  return '<div class="mistake"><b>'+'①②③④⑤'[v-1]+' '+escapeText(text)+'</b><p>'+escapeText(wrongReason(d,v))+'</p></div>'
 }).join('')+'</section>'
}
function explanation(d,picks=[]){
 const evidence=d.review?d.variant:d.proof
 const num='①②③④⑤'[d.key-1],ans=escapeText(d.opts[d.key-1])
 let reason=d.note
 if(d.review){
  reason=d.i===8&&d.n===11?'기차 출발까지 20분이 남았고 역에 도착하려면 약 10분이 더 걸립니다. 따라서 도착 후 남은 시간은 20분에서 10분을 뺀 약 10분입니다.':
   '본문의 “'+escapeText(evidence.cue)+'”에 해당하는 내용을 보기에서 찾으면 '+num+' ‘'+ans+'’입니다.'
 }else if(d.n===9){
  reason+=' 따라서 '+num+'의 설명 “'+ans+'”은 방송 내용과 일치하지 않습니다.'
 }else if(d.n===4){
  reason+=' 따라서 대화의 묘사와 다른 부분은 그림의 '+num+'입니다.'
 }else if(d.n===10){
  reason+=' 이 조건을 모두 만족하는 것은 표의 '+num+'입니다.'
 }else if(d.n===6){
  reason=reason.replace(/달러$/, '달러입니다.')+' 따라서 실제로 지불할 금액은 '+num+' '+ans+'입니다.'
 }else if(d.n===8||d.n===17){
  reason+=' 따라서 언급되지 않은 항목은 '+num+'입니다.'
 }else if(d.n>=11&&d.n<=15){
  reason+=' 이런 상황에 가장 자연스럽게 이어지는 말은 '+num+'입니다.'
 }else if(d.n===16){
  reason+=' 개별 사례를 모두 아우르는 주제는 '+num+'입니다.'
 }else{
  reason+=' 따라서 정답은 '+num+'입니다.'
 }
 return '<p>'+escapeText(d.context)+'</p><blockquote lang="en">'+escapeText(evidence.quote)+'<div class="translation" lang="ko">'+escapeText(evidence.ko)+'</div>'+(playing?'<button lang="ko" onclick="listenCue()">▶ 근거 다시 듣기</button>':'')+'</blockquote><p class="reason">'+reason+'</p>'+wrongNotes(d,picks)
}
function listenCue(){audio.currentTime=Math.max(0,(current().review?current().variant:current().proof).at-2);play()}
function transform(d){
 const v=d.variant,opts=v.opts.slice(),correct=opts.shift()
 const index=Math.floor(Math.random()*5)
 opts.splice(index,0,correct)
 return {...d,title:v.title,opts,key:index+1,review:true}
}
function next(){if(!done)return;cue('advance');if(++index<queue.length)return render()
 if(!firstRound.length&&rec.some(r=>r.miss.length)){firstRound=rec;return start(rec.filter(r=>r.miss.length).map(r=>transform(r.d)))}
 playing=false;audio.pause();nav.textContent=label()
 let initial=firstRound.length?firstRound:rec, count=initial.filter(r=>!r.miss.length).length
 app.innerHTML=`<section class="card results"><small>연습 완료</small><h1>첫 시도 정답 ${count} / 10</h1><p>${firstRound.length?`변형 복습 ${rec.length}문제 완료 · 첫 시도 정답 ${rec.filter(r=>!r.miss.length).length}개`:"모든 문제를 한 번에 맞혔어요."}</p><div class="row"><button onclick="home()">처음으로</button><button class="primary" onclick="start()">새 10문제</button></div>${[...firstRound,...rec].map(({d,miss},i)=>`<details><summary>${d.review?"변형 "+(i-9):i+1}. ${source(d)} <b>${miss.length?miss.length+'회 오답':'첫 시도 정답'}</b></summary><p>${d.title}</p><b>정답 ${d.key}번 · ${escapeText(d.opts[d.key-1])}</b>${explanation(d,miss)}</details>`).join('')}</section>`;window.scrollTo(0,0)
}
home()
