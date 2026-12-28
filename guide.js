const base='https://guil-listening-2026.pages.dev', studio='https://aistudio.google.com/apps'
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const link=(url,label)=>'<a class="btn" target="_blank" rel="noopener" href="'+url+'">'+label+' ↗</a>'
const box=(title,body)=>'<div class="panel"><h2>'+title+'</h2>'+body+'</div>'
const steps=(...rows)=>'<ol class="steps">'+rows.map(t=>'<li><div>'+t+'</div></li>').join('')+'</ol>'
const tips=(title,t)=>'<details><summary>'+title+'</summary><p>'+t+'</p></details>'
const shots=[
['새 앱 입력창 찾기','Build의 큰 입력창에 02단계 요청을 보냅니다. 웹 앱 모드를 사용하세요.'],
['같은 프로젝트에서 계속 수정하기','왼쪽 대화창은 수정 요청, 오른쪽 Preview는 학생 화면입니다. 캡처의 지도 대신 내 듣기 앱이 보입니다.'],
['프로젝트 설정 열기','오른쪽 위 설정 아이콘을 누릅니다. 메뉴가 다르면 Settings에서 GitHub를 찾으세요.'],
['GitHub 로그인','설정 → GitHub에서 GitHub sync와 내 계정이 이미 보이면 인증 화면을 건너뛰고 05로 이동하세요. 처음이라면 본인 계정으로 로그인합니다.'],
['연결 범위 확인','화면 예시는 전체 저장소입니다. 실제로는 실습에 필요한 저장소만 선택할 수 있는지 확인하세요. 기존 저장소 접근이 부담되면 별도 실습 계정을 사용하세요.'],
['본인 인증','인증 요청이 나오면 본인 이메일이나 인증 앱으로 직접 완료합니다. 코드를 프롬프트에 붙이지 마세요.'],
['새 저장소 만들기','Create new repository를 선택합니다. 기존 Listen Up 저장소와 분리하세요.'],
['이름과 공개 범위 정하기','아래 예시 이름 대신 나만의 영문 이름을 입력합니다. 코드 공개가 필요 없다면 Private을 권합니다.'],
['변경사항 올리기','파일 목록에서 API 키나 학생 정보가 없는지 확인합니다. Changed files를 펼쳐 확인하고 Commit message에 변경 이유를 적습니다. Push latest changes to GitHub 또는 Push changes to GitHub를 누르세요. 저장소 생성만으로는 파일이 올라가지 않습니다.'],
['푸시 결과 확인','Successfully pushed & merged 또는 GitHub & Google AI Studio are currently in sync를 확인하세요. Open GitHub repository에서 기본 브랜치와 루트의 package.json을 확인합니다.'],
['프로젝트 추가','Projects → Add new project를 누릅니다. Import a Git repository가 바로 보이면 GitHub를 선택하세요. 중간 메뉴가 열리면 Import an existing project를 선택합니다.'],
['GitHub에서 가져오기','Git 제공자에서 GitHub를 선택합니다. 폴더를 직접 끌어다 놓으면 자동 배포 연결이 생기지 않습니다.'],
['GitHub 연결 승인','계정과 연결 대상을 확인한 뒤 Netlify를 승인합니다. 이미 연결했다면 생략됩니다.'],
['저장소 접근 범위 지정','예시의 전체 저장소 대신 가능하면 Only select repositories로 방금 만든 실습 저장소만 지정하고 설치합니다.'],
['실습 저장소 선택','캡처 속 earthquake는 예시입니다. 08단계에서 만든 자신의 저장소를 선택하세요.'],
['사이트 이름 정하기','프로젝트 이름은 공개 주소에 사용됩니다. Project name is available이 뜨는지 확인하세요. 개인정보 없이 고유한 영문 이름을 정하세요.'],
['빌드 설정 확인','Vite 기준으로 Production branch는 실제 기본 브랜치, Base directory는 루트라면 공란, Build command는 npm run build, Publish directory는 dist입니다.'],
['배포 시작','이 실습에서는 비밀 키가 필요 없습니다. 설정을 확인하고 Deploy를 누릅니다.'],
['공개 주소 확인','Published가 되면 .netlify.app 주소를 새 탭에서 엽니다. 관리 화면 주소와 구분하세요.']]
const gallery=(a,b)=>'<p class="muted">참고 교안의 실제 화면입니다. 이미지를 누르면 커집니다. 메뉴 위치나 계정명은 달라질 수 있습니다.</p>'+shots.slice(a,b+1).map(([h,t],i)=>'<figure><figcaption><h3><b>'+String(i+1).padStart(2,'0')+'　</b>'+h+'</h3>'+t+'</figcaption><img loading="lazy" src="shots/'+(i+a)+'.png" alt="'+h+'" tabindex="0"></figure>').join('')
const hero='<div class="hero"><div class="eyebrow">GUIL HIGH SCHOOL　 /　 ENGLISH LAB</div><h1>영어 듣기 앱 만들기</h1><p>학생이 한 번 틀렸을 때, 어떤 도움을 줄까요?<br>영어 교사의 수업 아이디어를 다섯 단계의 듣기 활동으로 설계하고 내 수업 주소를 만듭니다.</p><a class="btn" href="https://viveng01.pages.dev/" target="_blank" rel="noopener">▶　완성 예시 Listen Up 열기 ↗</a><svg viewBox="0 0 260 230" aria-hidden="true"><circle cx="130" cy="115" r="107" fill="#fff" opacity=".05"/><circle cx="130" cy="115" r="93" fill="none" stroke="#7cd7c3" stroke-dasharray="2 7"/><path d="M53 133V111a77 77 0 0 1 154 0v22" fill="none" stroke="#e2ffff" stroke-width="13" stroke-linecap="round"/><g fill="#a5ebcd"><rect x="43" y="111" width="38" height="64" rx="15"/><rect x="179" y="111" width="38" height="64" rx="15"/></g>'+[12,27,48,24,65,38,18].map((h,i)=>'<rect rx="3" x="'+(93+i*11)+'" y="'+(127-h/2)+'" width="6" height="'+h+'" fill="#fff"/>').join('')+'</svg></div>'
const demoLink=link('https://guil-listen-ten-2026.netlify.app/','AI Studio 실습 완성본 · 귀가 트이는 10분')
const examples=[
 ['숫자와 가격 표현을 잘 듣게 해 줘.','숫자 표현 강조','가격과 수량을 다른 색으로 표시하면 단가와 총액을 구별하는 데 도움이 될까요?'],
 ['연음과 축약형을 익히게 해 줘.','연음·축약형 학습 안내','I’ll을 I will과 함께 보여 준 뒤 다시 들려주면 소리의 차이를 알아챌까요?'],
 ['어휘력이 부족한 학생을 도와줘.','핵심 어휘장','정답을 미리 알려 주지 않으려면 단어 뜻을 언제 보여 주면 좋을까요?'],
 ['듣기에 자신감이 없는 학생을 도와줘.','격려 메시지와 성취도 표시','첫 오답 뒤에 어떤 말을 건네면 학생이 다시 들어 볼까요?'],
 ['화자의 의도를 파악하도록 해 줘.','의도 추론 전략 안내','Could you 뒤의 동작에 주목하게 하면 이미 한 일과 새 부탁을 구별할 수 있을까요?']
]
const goalCase=box('‘학습 안내’ 탭은 누가 만들었을까요?',
 '<p>실습 완성본에서 상단의 <b>학습 안내</b>를 눌러 보세요. 이 탭은 교안에서 따로 만들라고 요청하지 않았습니다.</p>'+
 '<div class="pair"><div><b>리허설 때 직접 입력한 수업 목표</b>“고1 학생이 대화 속 시간과 가격 정보를 구분해 듣도록 도와줘.”</div><div><b>Gemini가 추가한 기능</b>‘시간 정보 구분하기’와 ‘가격 정보 구분하기’ 안내, 추천 학습 순서, 대본의 시간·가격 표현 강조 기능을 만들었습니다.</div></div>'+
 '<p>여러분의 앱에 이 탭이 없어도 괜찮습니다. 같은 목표로도 결과는 달라집니다. 학생에게 꼭 필요한 기능은 다음 요청에서 구체적으로 지정하세요.</p>'+
 '<h3>수업 목표를 바꾸면 어떤 기능이 생길까요?</h3><p class="muted">아래는 가능한 예시입니다. 관심 있는 행을 열어 수업에서 따져 볼 질문을 읽고, 내 학생에게 맞는 목표를 아래에 직접 적어 보세요.</p>'+
 examples.map(([goal,feature,prompt])=>'<details class="goal"><summary>'+goal+' <span>→ '+feature+'</span></summary><p>'+prompt+'</p></details>').join(''))
const compare=box('내 앱과 실습 완성본 비교하기',
 '<div class="pair"><div><b>00단계에서 내가 쓴 목표</b><span id="myGoal"></span></div><div><b>실습 완성본의 목표</b>시간과 가격을 구분해 듣기<br>학습 안내 탭과 대본 강조 기능을 살펴보세요.</div></div>'+demoLink+
 steps('완성본과 내 AI Studio의 Preview를 나란히 엽니다. 내 앱에서 직접 요청한 기능과 AI가 덧붙인 기능을 하나씩 찾아보세요.','두 앱에서 각각 첫 오답을 골라 보세요. 내 학생이 다시 듣는 데 어떤 안내가 더 도움이 되나요? 혹시 정답 단서를 너무 일찍 보여 주나요?','아래 검수 입력란에 <b>유지·수정·삭제·추가</b> 중 하나와 이유를 적으세요. 추가된 기능이 없다면 필요한 도움을 직접 요청하세요.')+
 '<p class="tip">예시 요청　어휘장은 유지하되, 첫 시도에는 뜻을 가려 줘. 학생이 먼저 소리만 듣고 추론해 보게 하고 싶어.</p>')
const pages=[
['완성 앱 시연','어떤 도움을 언제 줄까요?',
hero+'<div class="panel"><h2>같은 목표, 두 가지 구현</h2><p>먼저 위의 Listen Up에서 단어별 강조를 살펴보세요. 그다음 아래 실습 완성본에서 오답을 한 번 눌러 차이를 확인하세요. 실습에서는 0.8배속을 먼저 제공하고, 한 번 더 틀리면 영어 대본 전체를 공개합니다.</p><a class="btn" href="https://guil-listen-ten-2026.netlify.app/" target="_blank" rel="noopener">AI Studio 실습 완성본 · 귀가 트이는 10분 ↗</a><small>이 교안으로 AI Studio에서 직접 만든 예시입니다. 같은 요청이라도 화면과 버튼 문구는 다르게 만들어질 수 있습니다.</small></div><div class="route">Google AI Studio <span>→</span> GitHub <span>→</span> Netlify <span>→</span> 내 수업 URL</div>'+
box('먼저, 학생으로 체험하기',steps('위 버튼으로 강사가 만든 <b>main 버전</b>을 엽니다. 학년과 난이도를 고르고 한 문항을 들어 보세요.','일부러 오답을 두 번 선택합니다. 처음에는 현재 단어만 선명하게, 두 번째에는 전체 대본이 보이는지 살핍니다.','정답을 맞히고 근거 문장과 내가 고른 오답의 설명을 읽어 보세요. 이 중 수업에 꼭 필요한 기능은 무엇인가요?'))+
goalCase+box('오늘은 어디까지 만들까요?','<p>예시 앱과 비슷한 학습 경험을 만들되, 연수 시간에 직접 구현하고 확인할 수 있는 기능에 집중합니다.</p>'+steps('<b>실전 듣기</b>　정상 속도로 듣고 답하기','<b>첫 오답</b>　자막 없이 0.8배속으로 다시 듣기','<b>두 번째 오답</b>　영어 대본 전체를 보며 듣기','<b>세 번째 오답</b>　영어 문장 아래에 한글 해석 추가','<b>정답 또는 네 번째 오답</b>　정답 근거와 내가 고른 오답 해설 확인')+'<p>10문항이 끝나면 틀렸던 문항만 같은 음원의 다른 질문으로 복습합니다.</p><div class="tip">단어별 발화 시간 추출과 실시간 강조는 시연에서만 다룹니다. 실습에서는 분할된 음원을 쓰고 전체 대본을 한 번에 표시합니다.</div>'),
'시연 앱과 2026년 문제은행을 준비했습니다.','어떤 학생이 왜 듣기를 어려워하는지 떠올려 보세요.','내가 돕고 싶은 학생과 수업 목표를 한두 문장으로 적어 보세요.','예) 고1 학생이 숫자는 들어도 시간 관계를 자주 놓쳐요.',''],
['문제은행 살펴보기','8회분 자료를 앱에 연결하는 방법',
box('파일은 강사가 준비했습니다.','<p>2026년 고1·고2 전국연합학력평가 3·6·9·10월 각 17문항입니다. 기출 136개, 변형 136개, MP3 128개, 그림·표 16개, 오답 해설 1,088개를 사용합니다.</p><p><a class="btn" href="listenup-2026.zip" download>↓ 원본 ZIP 확인용 · 49 MB</a> '+link(base+'/data/bank.json','문제 데이터 보기')+'</p><p class="muted">다운로드는 선택입니다. 압축을 풀고 START.html을 열면 대본과 해설을 볼 수 있습니다. 실습 앱은 02단계 프롬프트의 주소로 같은 자료를 자동으로 불러옵니다. ZIP 속 README는 오프라인 파일을 가져오는 별도 방식입니다. 이번 연수는 이 페이지의 온라인 연결 프롬프트를 사용하세요.</p><b>연결 확인 · 고1 3월 1번</b><audio controls preload="none" src="data/media/G1/03/01.mp3"></audio><small id="bankStatus">문제은행 확인 중…</small>')+
box('연수 시작 전 확인',steps('이어폰을 연결하고 위의 음원을 재생합니다. 학교 네트워크에서 차단되면 다른 네트워크에서 확인하세요.','Google AI Studio, GitHub, Netlify에 각각 로그인할 수 있는지 확인합니다. 학교 계정은 서비스 접근이 제한될 수 있습니다.','학년별 68문항입니다. 16·17번은 같은 대본과 음원을 씁니다. 난이도 상·하는 강사가 유형별로 분류한 실습용 기준입니다.')+'<p>번역과 변형 해설은 학습용 초안입니다. 출제기관과 EBSi의 자료 이용 범위를 확인한 뒤 사용하세요. 학생 개인정보나 계정 비밀번호는 입력하지 않습니다.</p>'),
'기출 수집, 음원 분할, 대본·해석·문항 연결을 마쳤습니다. EBSi 로그인이나 자료 업로드는 필요 없습니다.','어느 학년과 난이도를 첫 화면에 추천할지 정합니다.','첫 화면에 기본으로 추천할 학년과 난이도, 그 이유를 적어 보세요.','예) 첫 연습은 고1 하를 추천하되 다른 조합도 선택하게 해 줘.',''],
['AI Studio 시작','내 수업에 맞는 첫 화면 만들기',
box('처음 한 번만 새 앱을 만듭니다',link(studio,'Google AI Studio Build 열기')+steps('New app의 “오늘은 무엇을 빌드하고 싶으신가요?” 입력란을 찾습니다. 플랫폼 선택이 없다면 Default mode를 그대로 사용합니다.','이 단계 아래에 직접 한두 줄을 적고 완성된 요청을 복사해 새 앱 입력창에 보냅니다.','처리 중에는 몇 분 동안 미리보기 대신 도움말이 보일 수 있습니다. 생성이 끝나면 Preview에서 고1 하 28문항과 첫 음원을 확인하세요. 이후에는 처음 열었던 프로젝트의 “Make changes, add new features, ask for anything” 대화창에 보냅니다. 작업 중에 다음 프롬프트를 미리 작성해도 됩니다. 보내기 버튼은 작업 중에도 활성화될 수 있으므로 이전 변경이 끝났는지 먼저 확인합니다.'))+gallery(0,1),
'실행 중 데이터를 읽는 주소와 파일 구조를 공통 요청에 넣었습니다.','시작 화면의 제목과 학생을 반기는 안내를 직접 정합니다.','어떤 제목과 안내 문구를 보여 줄까요?','예) 앱 이름은 한 번 더 듣기. 첫 화면에서 오답도 학습 과정임을 알려 줘.',
`한국어 고등학교 영어 듣기 연습 웹앱을 React + Vite로 만들어 줘. npm run build 결과는 dist에 생성하고 서버, 로그인, API 키, 실시간 AI 호출 없이 브라우저에서 실행해.
문제은행 ZIP 원본 확인 주소는 ${base}/listenup-2026.zip 이야. 교사에게 ZIP을 받거나 첨부하라고 하지 마. 같은 ZIP을 미리 풀어 둔 공개 데이터 주소 ${base}/data/bank.json 을 앱 실행 시 fetch하고 JSON의 items를 읽어. 오디오와 그림은 new URL(item.audio, "${base}/data/").href 처럼 절대 주소로 연결하고 image가 null이면 생략해. 선택한 음원만 불러와. 샘플 데이터를 지어내지 마. 오류 시 요청 주소와 재시도 버튼을 보여 줘.
item에는 id, year, grade(숫자 1 또는 2), month, number, difficulty("상" 또는 "하"), type, audio, image, script, summary, original, variant가 있어. 첫 화면에 학년 및 난이도 선택과 해당 문항 수, 연습 시작 버튼을 배치해. 지금은 연결 확인을 위해 선택된 첫 문항의 original.question과 음원 재생기를 보여 줘.`],
['랜덤 10문항','같은 문제만 나오지 않도록 설계하기',
box('학생 화면의 두 영역','<div class="pair"><div><b>왼쪽 · 문제 풀기</b>진도 01 / 10<br>문제와 그림 또는 표<br>▶ 음원 듣기　① ② ③ ④ ⑤</div><div><b>오른쪽 · 학습 도움</b>현재 학습 단계<br>처음에는 듣기 안내만<br>나중에 대본, 해석, 해설</div></div><p>다시 시작해 앞선 세트와 순서가 달라졌는지 보세요. 서로 다른 세트 간에는 일부 문항이 다시 나올 수 있습니다.</p>'),
'문항 번호와 그림 속 보기 번호를 일치시켰습니다.','출처를 풀이 중에 보여 줄지, 해설에서만 보여 줄지 정합니다.','학생에게 어떤 정보가 먼저 보이면 좋을까요?','예) 출처는 해설에서만 보여 주고, 버튼 글자는 크게 해 줘.',
`기존 앱을 유지하고 선택한 학년과 난이도의 기출에서 매번 새로 섞어 서로 다른 id 10개를 뽑아 줘. 가능하면 같은 audio를 공유하는 16·17번은 한 세트에 하나만 선택해. 화면 왼쪽은 문제와 음원, 오른쪽은 단계별 도움으로 나누고 모바일은 세로로 쌓아 줘.
original.question, choices 배열의 number와 text를 써. 원문자 보기 번호는 중복 표시하지 마. image가 있는 4·10번은 그림이나 표를 보여 주고 선택지 순서를 바꾸지 마. answer는 1부터 시작하는 번호야. 정답을 맞히면 다음 문제로 갈 수 있게 하고 진행도와 재시작 버튼을 만들어 줘.`],
['단계별 다시 듣기','학생이 막힐 때 도움을 한 단계씩',
box('오답의 횟수가 도움의 크기를 결정합니다',steps('처음에는 대본 없이 1.0배속입니다.','한 번 틀리면 대본 없이 0.8배속입니다.','두 번 틀리면 영어 대본을 전부 펼칩니다.','세 번 틀리면 영어 문장마다 한글 해석이 추가됩니다.','정답을 맞히거나 네 번 틀리면 해설로 이동합니다.')+'<p>교사용 재현 예시 · 고2 10월 6번(전통 기념품 가게)을 만나면 ① → ② → ⑤ → ④ 순으로 눌러 보세요. 0.8배속 → 영어 → 한글 → 정답 ③ $45가 나옵니다. 다음 문항에서는 1.0배속과 대본 숨김으로 돌아와야 합니다. 다른 문항은 정답표를 참고하세요.</p>'),
'단어 시간표 없이 브라우저의 재생 속도를 이용합니다.','틀렸을 때 학생의 부담을 덜어 줄 안내 문구를 씁니다.','첫 오답에 어떤 말로 다시 듣기를 유도할까요?','예) 조금 천천히, 두 사람이 결정한 내용에 귀 기울여 보세요.',
`문항별로 다음 학습 단계를 구현해. 정상 속도 1.0으로 시작하고 첫 오답은 대본 없이 0.8배속으로 처음부터 다시 듣게 해. 두 번째는 0.8배속으로 재생하며 script 전체의 speaker(M 남자, W 여자)와 en을 한 번에 표시해. 세 번째는 같은 속도로 다시 들으며 각 en 바로 아래에 ko를 추가해. 단어별 시간 동기화는 하지 마. audio.playbackRate를 사용하고 재생 차단 시 다시 듣기 버튼을 줘. 이미 틀린 보기는 비활성화해 중복 집계하지 마. 어느 단계에서든 정답을 맞히거나 네 번째 오답이면 재생을 멈추고 해설을 열어. 다음 문항에서는 배속, 대본, 선택 기록을 초기화해.`],
['선택한 오답 해설','숫자는 들었는데 왜 틀렸을까요?',
box('고2 3월 11번 변형 · 오답별 피드백 예시','<p>기차는 20분 뒤 출발하고 역까지 10분이 걸립니다. 도착한 뒤 남는 시간은 얼마일까요?</p><p lang="en">“You know our train leaves in twenty minutes.”<br>“I think I’ll be there in about ten minutes.”</p><p>우리 기차가 20분 뒤에 출발하는 거 알지? 약 10분 뒤면 거기에 도착할 것 같아.</p>'+tips('학생이 20분을 골랐다면','20분은 지금부터 출발까지예요. 역까지 가는 10분을 빼야 해요. 시간을 재는 기준이 언제인지 다시 짚어 보세요.')+tips('학생이 30분을 골랐다면','역까지 이동하는 10분은 출발까지 남은 20분 안에 포함됩니다. 두 값을 더하면 이동 시간을 두 번 센 셈입니다.')+'<p class="muted">같은 오답 처리라도 학생이 고른 보기에 따라 설명이 달라지는지 확인하세요.</p>'),
'본문 요약, 영어 근거와 번역, 정답 해설, 보기별 피드백이 이미 들어 있습니다.','해설을 읽는 순서와 강조할 듣기 전략을 선택합니다.','학생이 해설을 읽고 어떤 행동을 하길 바라나요?','예) 근거를 먼저 읽고 핵심 표현을 소리 내어 따라 하게 해 줘.',
`정답 또는 네 번째 오답 이후에만 오른쪽 해설을 보여 줘. item.summary로 대화 상황을 설명하고 현재 문제의 evidence.en, evidence.ko, explanation과 정답 번호 및 보기 내용을 함께 보여 줘. choices에서 학생이 실제로 고른 오답 번호들에 해당하는 text와 feedback만 선택 순서대로 표시해. 처음에 맞히면 오답 영역은 숨겨. 본문에 없는 근거나 오답 원인을 추측해서 추가하지 마. 전체 음원 다시 듣기를 제공해.`],
['변형 복습과 결과','같은 음원으로 다른 질문에 답하기',
box('10문항이 끝난 뒤',steps('한 번이라도 오답을 골랐다면 나중에 정답을 맞혔어도 복습에 포함합니다.','같은 음원과 대본을 유지하고 질문·보기·정답·해설은 변형으로 바꿉니다.','한 번에 맞힌 문항과 도움을 받고 해결한 문항을 나눠 봅니다. 재현 예시로 고2 9월 16번의 음식 주제 문제는 복습 때 과거에 독성이 강하다고 여긴 식품(가지)을 묻는 질문으로 바뀝니다.')+'<div class="tip">단계별 결과는 다시 연습할 대상을 찾기 위한 자료입니다. 배속을 낮춰 맞혔다고 해서 원인이 발음이라고 단정하지 않습니다.</div>'),
'기출마다 별도의 변형 질문과 보기별 해설을 연결했습니다.','학생에게 보여 줄 학습 결과와 복습 권유 문구를 정합니다.','어떤 결과가 학생의 다음 학습에 도움이 될까요?','예) 점수보다 각 단계에서 해결한 문항 수를 막대그래프로 보여 줘.',
`기출 10개가 끝나면 첫 시도에서 틀린 항목만 각 1회씩 복습해. 같은 item의 audio, script와 summary를 쓰되 original 대신 variant의 question, choices, answer, explanation, evidence를 사용해. 기출 이미지는 숨기고 같은 5단계를 적용해. 기출과 변형의 선택 기록을 분리해. 전부 처음에 맞히면 복습을 생략하고, 변형을 또 틀려도 무한 반복하지 마. 마지막에 기출 1~4단계별 해결 수와 정답 공개 수의 합이 10인지 확인하고 변형 결과는 별도로 보여 줘. 새 세트 시작 기능을 제공해.`],
['검수와 빌드','배포 전 학생 입장에서 검수하기',
compare+box('선생님이 직접 해 볼 테스트',steps('고1·고2 각각 하 28개, 상 40개인지 확인합니다. 고2를 선택했는데 상단 문구가 ‘고1 집중’으로 남지 않았나요? 실습에서 실제로 발견한 오류입니다. 제목과 안내도 선택한 학년을 따라가게 요청하세요. 매 세트에는 10개만 나옵니다.','첫 시도에 정답인 경우와 오답을 1~4번 고른 경우를 비교합니다. 정답이 미리 보이면 수정하세요.','4번 그림, 10번 표, 16·17번 공통 음원을 점검합니다. 좌우 화면이 휴대폰에서 겹치지 않는지 확인합니다.','기출 10개 중 한 문제만 첫 시도에 맞히고 나머지는 오답 후 해결해 보세요. 변형 9개가 나와야 합니다. 복습의 마지막에는 최종 결과에서 기출 합계 10과 복습 합계 9를 따로 확인하세요.','영어 문장과 한글 해석에서 시간, 가격, 화자와 부정 표현을 대조합니다. 변형의 정답이 하나인지 살펴봅니다.')),
'Netlify에 배포할 정적 웹 앱의 빌드 조건을 제공합니다.','비교한 기능을 유지할지, 바꿀지 결정하고 발견한 문제도 기록합니다.','내 수업 목표에 맞게 어떤 기능을 남기거나 바꿀까요? 이유도 적어 주세요.','예) 다음 문제를 눌렀는데 이전 한글 해석이 남아요. 새 문제는 빈 도움 창으로 시작해 줘.',
`현재 앱의 기존 동작을 보존해. 아래 검수 사항을 먼저 재현하고 필요한 부분만 수정해. 정답 번호가 1부터 시작하는지, 오답 단계와 복습 기록이 분리되는지, 외부 JSON·MP3·PNG 경로가 절대 주소인지 확인해. package.json에 build 스크립트가 있고 npm run build로 dist/index.html이 만들어지는지 테스트해. 서버 전용 기능과 비밀 키 없이 동작하게 해. 실행한 검사와 직접 확인하지 못한 항목을 나눠 알려 줘.`],
['GitHub에 저장','내 프로젝트의 원본 보관하기',
box('AI Studio → GitHub','<p>먼저 아래에서 저장소 이름과 변경 이유를 작성합니다. 설정 창이 처음에는 Chat을 보여 줄 수 있습니다. 패널이 다 열린 뒤 GitHub 탭을 누르고 GitHub sync 제목이 보이는지 확인하세요. 코드는 AI Studio에서 만들고, 저장소 생성과 푸시는 본인이 화면에서 실행합니다.</p>'+link('https://github.com/','GitHub 열기')+' '+link('https://aistudio.google.com/docs/aistudio-build-mode#github-integration','공식 연동 안내')),
'AI Studio와 GitHub를 연결하는 화면 8장을 준비했습니다.','고유한 저장소 이름, 공개 범위, 첫 커밋의 설명을 정합니다.','저장소 이름과 앱의 목적을 적어 README 작성에 활용하세요.','예) listen-class-01은 고1의 시간 표현 듣기 연습용이야. 저장소는 비공개로 만들 거야.',
`이 앱에 맞는 README.md를 작성해. 아래 이름과 목적을 반영하고 실행 방법, 문제은행 출처와 외부 데이터 의존성, 빌드 명령, dist 폴더, 수업 전 확인 사항을 적어. GitHub에 올릴 첫 커밋 메시지를 한 줄로 제안해. 실제 연결은 내가 직접 할게.`],
['Netlify 배포','학생이 열 수 있는 주소 만들기',
box('GitHub → Netlify','<p>아래에서 배포할 저장소 이름과 빌드 설정을 먼저 확인합니다. 안내 교안은 Cloudflare에 있지만 선생님들의 실습 앱은 Netlify로 배포합니다.</p>'+link('https://app.netlify.com/','Netlify 열기')+' '+link('https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/','Vite 배포 안내')+'<div class="tip"><b>로그인과 저장소 연결은 별개입니다.</b> GitHub로 로그인할 때 “This email is already in use”가 뜨면 기존 가입 방식(예: Continue with Google 또는 이메일)으로 로그인하세요. 새 계정을 만들 필요가 없습니다. 프로젝트 추가 화면의 GitHub 버튼으로 저장소를 연결합니다.</div><div class="tip">저장소가 비공개여도 배포 사이트는 공개될 수 있습니다. 학생 정보나 비밀 키가 없는지 확인하고 자료 사용 허용 범위에 맞게 공유하세요.</div>'),
'Vite 기본값은 npm run build와 dist입니다. 화면 9장으로 비교합니다.','이름, 기본 브랜치와 실제 프로젝트 루트 위치를 확인합니다.','내 프로젝트에서 배포 전에 무엇을 확인할까요?','예) listen-class-01의 package.json이 루트에 있어. dist로 배포해도 되는지 확인해 줘.',
`코드를 바꾸지 말고 현재 파일을 근거로 Netlify 설정을 점검해 줘. Base directory, Build command, Publish directory를 표로 알려 줘. 저장소에서 확인할 수 없는 브랜치나 공개 주소는 추측하지 마. 로그인과 배포는 내가 직접 진행할게.`],
['공개 주소와 재배포','수업 링크를 열고 한 번 더 고치기',
box('다른 기기에서 학생처럼 확인하세요','<label for="url">내가 배포한 Netlify 주소</label><input id="url" type="url" placeholder="https://my-listening.netlify.app"><button id="openSite">내 앱 열기 ↗</button> '+demoLink+'<p class="muted">두 링크를 열어 내 수업 목표가 화면에 어떻게 반영됐는지 옆 선생님께 설명해 보세요.</p>'+steps('시크릿 창이나 휴대폰에서 주소를 엽니다. 별도 로그인 없이 문제와 소리가 나오는지 확인합니다.','아래에 바꿀 문구 한 가지를 적고 같은 AI Studio 프로젝트에서 수정합니다.','처음 연결한 저장소와 배포 브랜치가 맞는지 확인합니다. 설정 → GitHub에서 변경 파일과 커밋 메시지를 다시 확인하고 Push changes to GitHub를 누르세요. Netlify의 Production에서 새 빌드가 끝나고 Published 시각이 바뀌는지 확인합니다.','처음 받은 주소를 새로 고쳐 변경 사항을 확인합니다. 실습 예시에서는 ‘연습 시작하기’를 ‘오늘의 듣기 10문제’로 바꿔 같은 주소에 반영했습니다. 문제가 생기면 아래 도움말을 펼치세요.'))+
box('막혔을 때',tips('문항 수가 0이거나 음원이 안 들려요','01단계에서 원본 데이터와 음원을 열어 보세요. 열린다면 grade 숫자, difficulty 값, /data/가 포함된 절대 경로, 브라우저 재생 버튼을 점검하세요.')+tips('변형 해설이 원래 문제와 같아요','현재 라운드가 복습이라면 질문뿐 아니라 choices, answer, evidence, explanation까지 variant에서 가져오도록 요청하세요.')+tips('Netlify에 저장소가 안 보여요','연결한 GitHub 계정과 Netlify GitHub 앱의 저장소 접근 목록을 확인하고 해당 저장소만 추가하세요.')+tips('빌드 실패나 빈 화면이 나와요','Deploy log에서 첫 오류를 복사하세요. 비밀값을 지운 뒤 같은 프로젝트에 붙이고 원인과 최소 수정안을 요청하세요. package.json 위치와 dist/index.html 생성을 확인합니다.')+tips('수정했는데 공개 주소가 그대로예요','AI Studio에서 실제 푸시했는지, GitHub 최신 커밋과 Netlify 배포 브랜치가 일치하는지 확인하세요.')),
'배포 후 확인할 항목과 문제 해결 순서를 준비했습니다.','내 학생에게 맞게 고칠 점 하나를 골라 같은 주소에 반영합니다.','수정 전과 수정 후가 분명히 보이는 요청을 적으세요.','예) 내 앱의 시작 버튼을 오늘의 듣기 10문제로 바꿔 줘.',
`현재 동작과 문제은행 주소를 그대로 두고 아래 한 가지 수정만 적용해. npm run build 결과와 새로 확인할 항목을 알려 줘. 다음 GitHub 커밋 메시지를 한 줄로 제안해.`]
]
// [key, 질문, 예시, 형식, 기본값] · 형식: text, area, 또는 선택지 배열
const prdGroups=[
 ['A. 앱의 기본 정보','',[
  ['name','만들고 싶은 앱의 이름은 무엇인가요?','예: 문맥 탐정','text'],
  ['intro','이 앱을 한 문장으로 소개해 주세요.','예: 영어 지문에서 낱말의 뜻을 추론하고 근거 문장까지 찾는 앱','area'],
  ['school','학교급','예: 고등학교','text'],
  ['grade','학년','예: 1학년','text'],
  ['subject','교과','예: 영어','text'],
  ['topic','단원 또는 학습 주제','예: 문맥으로 어휘 뜻 추론하기','text']]],
 ['B. 해결하려는 수업 문제','',[
  ['problem','현재 수업에서 어떤 점이 가장 불편하거나 시간이 많이 걸리나요?','예: 학생들이 단어의 뜻은 맞혀도 지문 어디에서 짐작했는지 말하지 못한다.','area'],
  ['goal','이 문제가 해결되면 수업이 어떻게 달라지면 좋겠나요?','예: 학생이 뜻을 고른 근거를 지문에서 찾아 설명한다.','area']]],
 ['C. 주요 사용자','',[
  ['users','이 앱을 주로 사용하는 사람은 누구인가요?','',['교사','학생','교사와 학생','기타']],
  ['first','사용자가 이 앱에서 가장 먼저 하고 싶은 일은 무엇인가요?','예: 학생이 링크를 열고 노란색으로 표시된 단어의 뜻을 고른다.','area']]],
 ['D. 핵심 기능 (최대 3개)','첫 번째 버전에서는 있으면 좋은 기능보다 반드시 필요한 기능만 고르세요.',[
  ['core','핵심 기능 1','예: 단어의 뜻과 근거 문장을 모두 골라야 정답으로 인정하기','text'],
  ['core2','핵심 기능 2','예: 두 번 틀리면 단서와 한글 해석 보여 주기','text'],
  ['core3','핵심 기능 3','예: 틀린 문제만 다시 풀기','text'],
  ['flow','앱을 사용하는 순서를 한 줄에 하나씩 적어 주세요.','예: 링크 열기\n지문 읽기\n뜻과 근거 문장 고르기\n결과 확인하기','area']]],
 ['E. 화면과 결과','',[
  ['screens','앱에는 어떤 화면이나 영역이 필요한가요?','예: 시작 화면, 지문과 문제 영역, 결과 영역','text'],
  ['result','사용자가 마지막에 얻어야 하는 결과는 무엇인가요?','예: 뜻 점수와 근거 점수, 다시 풀 문제 목록','area'],
  ['look','화면의 분위기나 디자인에 원하는 점이 있나요?','예: 한국어, 휴대폰에서 쓰기 편한 단순한 화면. 자세한 디자인은 12단계에서 정합니다.','area']]],
 ['F. AI · 데이터 · 주의사항','',[
  ['ai','생성형 AI 기능이 필요한가요?','',['필요함','필요하지 않음','아직 모르겠음']],
  ['data','사용자의 정보를 저장해야 하나요?','',['저장하지 않음','기기에만 임시 저장','데이터베이스에 저장','아직 모르겠음']],
  ['rules','반드시 지켜야 할 주의사항을 한 줄에 하나씩 적어 주세요.','예: 학생 실명을 입력하지 않는다.','area','학생 실명과 민감한 개인정보를 입력하지 않는다.\nAI 결과는 교사가 최종 검토한다.\n모바일에서도 사용할 수 있어야 한다.']]],
 ['G. 제작 도구와 덧붙일 말','기본값은 Google AI Studio와 Netlify입니다. 평소 쓰는 도구가 있다면 바꾸세요.',[
  ['tool','바이브코딩 도구','사용할 도구','text','Google AI Studio'],
  ['host','배포할 서비스','배포할 사이트','text','Netlify'],
  ['story','위 질문에 담지 못한 장면이나 조건이 있다면 자유롭게 적어 주세요.','예: 수업 마지막 5분에 휴대폰으로 풀게 하고 싶어요. 학생 가입 없이 무료로 쓰고 싶어요.','area']]]
]
const prdFields=prdGroups.flatMap(g=>g[2])
const prdRequired=['name','intro','problem','users','core','result','ai','tool','host']
const prdValue=(idea,key)=>(idea?.[key]??prdFields.find(f=>f[0]===key)[4]??'').trim()
function buildPrd(idea){
 const v=k=>prdValue(idea,k)||'작성되지 않음'
 const lines=(keys,mark)=>{
  const rows=keys.flatMap(k=>prdValue(idea,k).split('\n')).map(t=>t.trim()).filter(Boolean)
  return rows.length?rows.map((t,i)=>(mark||(i+1)+'.')+' '+t).join('\n'):'작성되지 않음'
 }
 return [
  '# '+(prdValue(idea,'name')||'앱 이름 미정')+' PRD',
  '## 1. 한 줄 소개\n'+v('intro'),
  '## 2. 수업 맥락\n- 학교급: '+v('school')+'\n- 학년: '+v('grade')+'\n- 교과: '+v('subject')+'\n- 단원/학습 주제: '+v('topic'),
  '## 3. 해결하려는 문제\n'+v('problem'),
  '## 4. 목표\n'+v('goal'),
  '## 5. 주요 사용자\n'+v('users')+'\n- 가장 먼저 하고 싶은 일: '+v('first'),
  '## 6. 핵심 기능\n'+lines(['core','core2','core3']),
  '## 7. 사용자 흐름\n'+lines(['flow']),
  '## 8. 화면 구성\n'+v('screens')+'\n- 분위기와 디자인: '+v('look'),
  '## 9. 기대하는 결과\n'+v('result'),
  '## 10. AI 기능\n'+v('ai'),
  '## 11. 데이터 저장\n'+v('data'),
  '## 12. 주의사항\n'+lines(['rules'],'-'),
  '## 13. 제작 도구와 배포\n- 제작 도구: '+v('tool')+'\n- 배포 서비스: '+v('host'),
  '## 14. 덧붙일 말\n'+v('story')
 ].join('\n\n')
}
const examplePrd={name:'문맥 탐정',intro:'영어 지문에서 낱말의 뜻을 추론하고 근거 문장까지 찾는 앱',school:'고등학교',grade:'1학년',subject:'영어',topic:'문맥으로 어휘 뜻 추론하기',problem:'학생들이 단어의 뜻은 맞혀도 지문 어디에서 짐작했는지 말하지 못한다.',goal:'학생이 뜻을 고른 근거를 지문에서 찾아 설명한다.',users:'교사와 학생',first:'교사는 지문을 붙여 넣고 단어를 고른다. 학생은 링크로 들어와 노란색 단어의 뜻을 고른다.',core:'뜻과 근거 문장을 모두 골라야 정답으로 인정하기',core2:'뜻만 맞히면 근거를 다시 찾게 하고, 두 번 틀리면 단서와 한글 해석 보여 주기',core3:'AI가 만든 뜻 보기 4개, 근거 문장, 해설을 교사가 고쳐서 공유하기',flow:'교사가 지문을 넣고 문제를 만들어 링크로 공유한다\n학생이 링크를 열어 뜻을 고른다\n지문에서 근거 문장을 터치한다\n세 문제를 마치고 점수를 확인한다\n틀린 문제만 다시 푼다',screens:'교사용 문제 제작 화면, 학생용 풀이 화면, 결과 화면',result:'뜻 점수와 근거 점수, 다시 풀 문제',look:'휴대폰에서 쓰기 편한 화면',ai:'필요함',data:'아직 모르겠음',story:'고1 영어 수업 마지막 5분에 쓰고 싶어요. 교사 화면에는 반 전체 오답 비율이 실시간으로 보이면 좋겠어요. 학생 가입 없이 무료로 쓰고 싶고 별도 서버나 API 키는 준비하기 어려워요.'}
const exampleSteps=[
 ['작은 앱 만들기',"'문맥 탐정' 모바일 웹앱을 만들어 줘. 고1용 예시 영어 지문 1개에 문제 3개를 코드에 넣어 줘. 문제마다 대상 단어는 노란색으로 표시해. 우리말 뜻 보기 4개를 큰 버튼으로 보여 주고, 지문은 문장 단위로 터치할 수 있게 해 줘. 뜻과 근거 문장이 모두 맞아야 정답이야. 로그인, 개인정보 입력, API 호출은 넣지 마.",'휴대폰 크기 미리보기에서 세 문제를 끝까지 풀 수 있습니다.','문장 터치가 안 돼. 문장마다 버튼처럼 눌리게 고쳐 줘.'],
 ['피드백 규칙','기존 기능과 예시 데이터는 유지하고 피드백만 추가해 줘. 뜻만 맞으면 "근거를 다시 찾아보세요"라고 보여 줘. 두 번 틀리면 단서와 한글 해석을 보여 줘. 세 문제를 마치면 뜻 점수와 근거 점수를 따로 보여 주고, 틀린 문제만 다시 풀기 버튼과 문항별 O/X 요약을 보여 줘.','뜻만 맞힌 경우와 두 번 틀린 경우가 각각 따로 동작합니다.','두 번째 오답 뒤에 해석이 안 나와.'],
 ['교사 화면과 AI 생성',"기존 기능은 유지하고 교사 모드를 추가해 줘. 지문을 붙여 넣고 단어를 고르면 Gemini가 뜻 보기 4개, 근거 문장, 단서, 해석, 해설을 만들고, 교사가 그 내용을 수정할 수 있게 해 줘. '공유 링크 만들기'를 누르면 문제 데이터를 URL 해시에 담아 줘. 학생 모드는 API를 호출하지 않아야 해. AI 생성이 실패하면 교사가 직접 입력할 수 있게 해 줘.",'만든 링크를 새 탭에서 열면 학생 화면이 나옵니다.','링크를 열면 빈 화면이 나와. 링크 해석 오류를 고쳐 줘.'],
 ['예외 처리와 모바일 검수','기존 기능은 유지하고 예외 처리만 보강해 줘. 링크가 잘못되면 안내 문구를 보여 줘. 긴 지문도 360px 화면에서 스크롤이 되게 하고, 버튼은 최소 44px로 만들어 줘. 새로고침해도 진행 상황이 남도록 브라우저 저장소에 저장해 줘.','실제 휴대폰에서 링크를 열고 새로고침까지 해 봤을 때 정상 동작합니다. 이 검사는 선생님이 직접 해 보셔야 합니다.','보기 버튼이 화면 밖으로 잘려.'],
 ['배포 준비','기존 기능은 유지하고 Netlify 정적 배포용으로 정리해 줘. 학생 모드는 API 키 없이 동작하게 하고, 빌드 명령과 출력 폴더를 README에 적어 줘.']
]
function prdControl([key,label,hint,type]){
 const title=label+(prdRequired.includes(key)?' <em>*</em>':'')
 if(Array.isArray(type))return '<fieldset class="wide"><legend>'+title+'</legend>'+type.map(t=>'<label class="choice"><input type="radio" name="idea-'+key+'" value="'+t+'"> '+t+'</label>').join('')+'</fieldset>'
 return '<div'+(type==='area'?' class="wide"':'')+'><label for="idea-'+key+'">'+title+'</label>'+(type==='area'?'<textarea id="idea-'+key+'" rows="'+(['flow','rules','story'].includes(key)?4:2)+'" placeholder="'+hint+'"></textarea>':'<input type="text" id="idea-'+key+'" placeholder="'+hint+'">')+'</div>'
}
const planningPage=`
<div class="hero"><div class="eyebrow">STEP 11　/　자율 실습</div><h1>PRD를 쓰고<br>내 웹앱을 만듭니다</h1><p>지금까지는 강사가 기능과 제작 순서를 정했습니다. 이번에는 내 수업의 문제에서 출발해 PRD를 쓰고, 생성형 챗봇과 함께 단계별 프롬프트로 바꿉니다.</p></div>
<div class="panel"><h2>PRD란?</h2><div class="prdWords"><div><b>P</b>Product<br>제품</div><div><b>R</b>Requirements<br>요구사항</div><div><b>D</b>Document<br>문서</div></div>
<p>PRD는 길고 어려운 개발 문서가 아닙니다. 무엇을, 왜, 누구를 위해 만들지 흔들리지 않게 붙잡아 주는 설계 기준입니다. 개발 용어를 몰라도 질문에 답하면 완성됩니다.</p>
<div class="route">PRD 작성 <span>→</span> 챗봇이 점검하고 단계별 프롬프트 작성 <span>→</span> 한 단계씩 제작 <span>→</span> 디자인·폰트 <span>→</span> 배포</div></div>
<div class="pair"><div><b>강사가 준비한 것</b>질문에 답하면 PRD로 정리하고, 챗봇에 보낼 요청문까지 합쳐 주는 양식입니다.</div><div><b>내가 결정할 것</b>해결할 수업 문제와 꼭 필요한 기능을 정하세요. 듣기 앱과 전혀 다른 주제도 좋습니다.</div></div>
<div class="panel detective"><div class="eyebrow">강사 예시 · 고1 영어 독해</div>
<h2>문맥 탐정 · 단어의 뜻을 어떻게 알아냈나요?</h2>
<p>PRD와 챗봇이 만든 다섯 단계를 비교해 보세요. ‘반 전체 오답 비율’은 2단계에서 어떻게 바뀌었나요?</p>
<details><summary>문맥 탐정 PRD 보기</summary><div class="original">${buildPrd(examplePrd)}</div></details>
<details><summary>SenGPT 실제 답변 · 5단계 프롬프트 원문</summary>
<p><b>구현 가능성 검토 요약</b> · Claude Opus 5.5, 2026. 12. 26.</p>
<p>강사가 같은 구상을 짧은 다섯 항목으로 보냈을 때 받은 답변입니다. 위 PRD는 그 구상을 이번 양식에 맞춰 다시 정리한 것입니다.</p>
<p>SenGPT는 교사가 AI Studio 미리보기에서 문제를 만들고 학생은 링크로 풀도록 제안했습니다. 서버 없이 실시간 집계가 어려워 학생별 O/X 화면을 보고 교사가 직접 집계하는 방안을 제시했습니다.</p>
<p>1단계만 새 프로젝트에서 시작하고, 2~5단계는 같은 프로젝트에 이어서 붙여 넣습니다.</p>
${exampleSteps.map(([title,prompt,check,fix],i)=>`<div class="caseStep"><h3>${i+1}단계 – ${title}</h3>
${i===2?'<p>미리 준비할 것: 저작권 문제가 없는 지문.</p>':''}
<div class="original">${prompt}</div><button data-copy>${i+1}단계 프롬프트 복사</button>
${check?'<p><b>성공 기준</b> '+check+'<br><b>실패 시</b> “'+fix+'”</p>':''}</div>`).join('')}
<p><b>강사 검토 메모</b> · SenGPT는 Netlify 공식 문서를 확인하지 못했습니다. 이 예시는 프롬프트 생성까지 확인했습니다. 제작할 때는 교사용 AI 기능을 학생용 배포본과 분리하고, 공유 링크가 배포 주소에서 열리는지 확인하세요. GitHub 연결과 재배포는 교안 08~10단계를 참고하세요.</p>
</details></div>
<div class="write"><h2>1. 질문에 답하며 PRD 만들기</h2>
<p><em>*</em> 표시는 꼭 답해 주세요. 나머지는 비워 두어도 됩니다.</p><p id="prdCount" class="prdCount" aria-live="polite"></p>
${prdGroups.map(([title,help,fields])=>'<h3 class="prdGroup">'+title+'</h3>'+(help?'<p class="muted">'+help+'</p>':'')+'<div class="ideaFields">'+fields.map(prdControl).join('')+'</div>').join('')}
<small>이 브라우저에 자동 저장됩니다. 학생 실명·연락처·비밀번호·API 키는 적지 마세요. 작성한 내용은 챗봇으로 자동 전송되지 않습니다.</small></div>
<div class="write"><h2>2. 완성된 PRD 확인하기</h2><p>옆 선생님께 PRD를 보여 주세요. 설명을 덧붙이지 않아도 누가, 왜, 어떻게 쓰는 앱인지 이해하시나요? 부족한 부분은 위에서 고치면 바로 반영됩니다.</p>
<pre id="prdView"></pre><button id="copyPrd">PRD만 복사</button></div>
<div class="write"><h2>3. 챗봇에 PRD를 넣어 단계별 프롬프트 만들기</h2>
<p>아래 요청문에는 내 PRD가 이미 들어 있습니다. 챗봇은 PRD에서 빠진 점을 먼저 짚고, 구현 가능성을 검토한 뒤 5~7단계 프롬프트를 작성합니다.</p>
<div class="modelPath"><b>센스쿨 로그인</b> → SenGPT 선택 → 새 대화 → <b>모델명 ▾</b> → 최신 고성능 모델 선택</div>
<p>강사 실습에서는 Anthropic의 Claude Opus 5.5를 골랐습니다. 목록은 계정과 시기에 따라 다를 수 있습니다. 평소 쓰는 다른 생성형 챗봇에 보내도 됩니다.</p>
<p class="muted">‘SenGPT 열기’에서 웍스AI 로그인 화면이 보이면 센스쿨에 먼저 로그인한 뒤 센스쿨에서 SenGPT를 여세요. 관리자 설정에 따라 선택한 모델과 실제 응답 모델이 다를 수 있습니다. <a href="https://docs.wrks.ai/user-guide/specific-organizations/sengpt" target="_blank" rel="noopener">SenGPT 이용 안내 ↗</a></p>
<label for="plan-request">챗봇에 보낼 전체 요청문</label><textarea id="plan-request" rows="17" readonly></textarea><pre class="ideaPrint"></pre>
<div class="row"><button class="primary" id="copyPlan">PRD를 포함한 전체 요청문 복사</button>${link('https://gov.wrks.ai/','SenGPT 열기')}</div><small id="planHint" aria-live="polite"></small></div>
<div class="panel"><h2>4. 단계별 프롬프트를 하나씩 실행하기</h2>`+
steps('답변 앞부분에서 PRD 점검 결과와 구현 가능 여부, 비용, 로그인 조건을 확인하세요. 받아들일 점은 위 PRD에 반영하고, 크게 바뀌었다면 요청문을 다시 복사해 보냅니다.','답변에서 <b>1단계 구현 프롬프트만</b> 복사해 Google AI Studio의 새 앱 입력창에 붙여 넣으세요. 다른 도구를 골랐다면 해당 도구에서 시작하세요.','미리보기에서 직접 확인한 뒤 같은 프로젝트에 2단계 요청을 넣습니다. 막히면 오류와 기대한 동작을 먼저 설명하고, 해결 후 다음 단계로 넘어가세요.','첫 화면이 나왔다면 12단계에서 디자인과 폰트를 골라 같은 프로젝트에 적용하세요.','선택한 서비스에 배포한 뒤 휴대폰으로 열고 동료에게 핵심 기능을 시연하세요.')+
link(studio,'Google AI Studio 새 앱')+`<p class="muted">연결이 끊기면 기존 대화에 답변이 남았는지 먼저 확인하세요.</p></div>
<div class="bottom"><a class="btn" href="#10">← 이전</a><label><input id="ideaDone" type="checkbox"> 이 단계 완료</label><a class="btn primary" href="#12">다음 · 디자인·폰트 정하기 →</a></div>`
function ideaPrompt(){
 return `나는 수업용 웹앱을 직접 만드는 교사입니다. 아래 PRD를 바탕으로 내가 선택한 바이브코딩 도구에 한 번에 하나씩 붙여 넣을 한국어 프롬프트를 만들어 주세요.

[나의 PRD]
${buildPrd(state.idea)}

[1. PRD 점검]
PRD를 다시 쓰지 말고 잘된 점, 빠지거나 모호한 점, 개인정보·윤리 위험을 짧게 짚어 주세요. ‘작성되지 않음’이나 ‘아직 모르겠음’인 항목은 합리적인 가정을 세우고, 내가 결정해야 할 질문으로 표시하세요. 내 답을 기다리지 말고 다음 내용까지 이번 답변에 이어서 작성하세요.

[2. 구현 가능성 조사]
제작 프롬프트를 쓰기 전에 선택한 도구와 배포 서비스의 최신 공식 문서부터 찾아보세요. 확인한 문서 링크와 확인일을 밝히고, 검색할 수 없거나 불안정하면 미확인으로 표시하세요. 확인하지 않은 기능이나 지원 여부를 단정하지 마세요.
기능별로 바로 가능 / 조건부 가능 / 현재 방식으로 어려움 / 확인 필요를 구분한 표를 작성하세요. 미리보기와 실제 배포의 차이, 파일·음원·외부 데이터 접근, 서버나 DB 필요 여부, 로그인, 비용·사용량, 개인정보·저작권과 비밀키 보호를 해당하는 항목에 한해 검토하세요.
가능한 경우 PRD를 유지하세요. 어려운 기능이 있다면 이유와 대안, 원안과의 차이를 설명하고, 교육 목표를 가장 잘 살리는 현실적인 수정안에 맞춰 프롬프트를 작성하세요. 유료 서비스나 다른 도구를 임의로 확정하지 마세요.

[3. 단계별 제작 프롬프트]
첫 단계에서 작동하는 작은 앱을 만들고, 핵심 기능, 자료 연결, 피드백, 예외 처리와 모바일 검수, 배포 및 수정 후 재배포 순으로 PRD에 맞게 5~7단계로 나누세요. 매 단계에 목표, 교사가 직접 준비하거나 결정할 것, 복사할 요청문, 화면에서 확인할 성공 기준, 실패 시 수정 요청 예시를 적으세요.
단계마다 선택한 도구에 그대로 넣을 완전한 요청문 하나를 별도 코드 블록에 담으세요. 도구는 이 PRD를 볼 수 없으므로 1단계 요청문에 앱의 목적, 사용자, 핵심 기능과 주의사항을 담으세요. 1단계는 새 프로젝트에서 시작하고, 이후에는 같은 프로젝트에서 이전 기능과 데이터를 유지하며 한 번에 한 가지씩 바꾸세요. 개인정보 없는 예시 데이터를 사용하세요.
마지막에는 선택한 배포 서비스에 맞는 저장소 연결 방법, 빌드 명령, 배포 폴더, 공개 주소와 재배포 확인법을 안내하세요. 사람이 직접 로그인하거나 승인해야 하는 일은 코드 생성 요청과 구분하세요. 실제로 실행하지 않은 검사를 완료했다고 말하지 마세요.

전체 답변은 2,000~3,000자 내외로 간결하게 한 번에 작성하세요.`
}
async function copyText(text,message,source){
 try{await navigator.clipboard.writeText(text);notify(message)}
 catch{source.select?source.select():getSelection().selectAllChildren(source);notify('선택된 내용을 직접 복사하세요.')}
}
function mountExamples(section){
 section.querySelectorAll('[data-copy]').forEach(button=>button.onclick=()=>{
  const source=button.previousElementSibling
  copyText(source.textContent,'프롬프트를 복사했습니다.',source)
 })
}
function mountIdea(section){
 section.innerHTML=planningPage
 mountExamples(section)
 $('#page').append(section)
 state.idea??={}
 const missing=()=>prdRequired.filter(k=>!prdValue(state.idea,k))
 const control=k=>$('#idea-'+k)||$('[name=idea-'+k+']')
 if(missing().length)state.ok11=false
 function preview(){
  const left=missing().length
  $('#prdView').textContent=buildPrd(state.idea)
  $('#plan-request').value=$('.ideaPrint').textContent=ideaPrompt()
  $('#prdCount').textContent='필수 항목 '+(prdRequired.length-left)+' / '+prdRequired.length+' 작성'
  $('#planHint').textContent=left?'필수 항목을 모두 채우면 복사할 수 있습니다.':'전체 요청문은 챗봇으로, 챗봇이 만든 단계별 프롬프트는 제작 도구로 보냅니다.'
 }
 function update(key,value){
  state.idea[key]=value;state.ok11=false;$('#ideaDone').checked=false
  save();preview();refresh()
 }
 prdFields.forEach(([key,,,type])=>{
  if(Array.isArray(type))return section.querySelectorAll('[name=idea-'+key+']').forEach(el=>{el.checked=el.value===state.idea[key];el.onchange=()=>update(key,el.value)})
  const el=control(key)
  el.value=state.idea[key]??prdFields.find(f=>f[0]===key)[4]??''
  el.oninput=()=>update(key,el.value)
 })
 function ready(){
  const key=missing()[0]
  if(!key)return true
  control(key).focus();notify('필수 항목을 먼저 채워 주세요.');return false
 }
 $('#copyPrd').onclick=()=>ready()&&copyText(buildPrd(state.idea),'PRD를 복사했습니다.',$('#prdView'))
 $('#copyPlan').onclick=()=>ready()&&copyText(ideaPrompt(),'복사했습니다. 챗봇의 새 대화에 붙여 넣으세요.',$('#plan-request'))
 $('#ideaDone').checked=!!state.ok11
 $('#ideaDone').onchange=e=>{if(e.target.checked&&!ready()){e.target.checked=false;return}state.ok11=e.target.checked;save();refresh()}
 preview()
}
const designPrompt=`첨부한 DESIGN.md를 이 프로젝트의 디자인 기준으로 사용해줘.
색상, 글꼴, 간격, 카드와 버튼 스타일을 참고해서 지금 앱에 자연스럽게 적용해줘.
기존 기능과 콘텐츠, 화면 구성은 그대로 두고, 모든 문구는 한국어로 유지해줘.
원본 사이트의 로고, 브랜드 이름, 이미지는 복제하지 마.`
const fontPrompt=()=>`첨부한 폰트 파일을 이 프로젝트에 적용해줘.
폰트 이름: ${state.font?.trim()||'[다운로드한 폰트 이름]'}
제목과 주요 섹션에만 이 폰트를 사용하고, 본문은 읽기 쉬운 한글 폰트를 유지해줘.
한글이 없는 폰트라면 영문에만 사용하고 한글은 기본 폰트로 남겨줘.
기존 레이아웃과 기능은 바꾸지 말고, 모바일에서도 잘 보이게 해줘.`
const designShots=[
 ['getdesign.md에서 디자인 찾기','getdesign.md에 접속한 뒤 디자인 목록을 살펴보는 버튼을 누릅니다. 앱의 내용과 똑같은 디자인이 아니어도 됩니다. 원하는 색상과 분위기가 비슷한 것을 고르세요.'],
 ['마음에 드는 디자인 선택하기','디자인 목록에서 원하는 분위기를 고릅니다. 밝은 화면인지 어두운 화면인지, 차분한지 활기찬지부터 살펴보세요.'],
 ['DESIGN.md 파일 내려받기','선택한 디자인의 상세 화면에서 Download DESIGN.md를 누릅니다. 색상, 글꼴, 간격, 버튼과 카드의 규칙이 정리된 파일입니다.'],
 ['내려받은 파일 확인하기','다운로드 폴더에서 이름이 DESIGN으로 시작하고 확장자가 .md인 파일을 확인합니다. 내용을 고칠 필요는 없습니다.']]
const designPage=`<div class="eyebrow">STEP 12　/　디자인·폰트 정하기</div><h1>디자인 준비하기, 폰트 정하기</h1>
<p>앱의 기능을 정했다면 디자인과 글꼴의 방향을 간단히 골라 보세요. 11단계의 첫 화면이 나온 뒤 같은 프로젝트에 적용합니다.</p>
<div class="pair"><div><b>강사가 준비한 것</b>디자인 파일과 폰트를 찾는 곳, 그대로 복사할 적용 프롬프트입니다.</div><div><b>내가 결정할 것</b>우리 학생에게 어울리는 분위기 하나와 제목용 폰트 하나를 고르세요.</div></div>
<div class="panel"><div class="eyebrow">DESIGN.md 활용</div><h2>1. 내 맘에 드는 디자인 정하기</h2>
<p>getdesign.md에서 마음에 드는 디자인의 DESIGN.md 파일을 내려받아 내 앱의 디자인 기준으로 쓸 수 있습니다. 파일을 첨부하면 색상, 글꼴, 간격과 버튼 모양을 한 번에 전달할 수 있습니다.</p>
${link('https://getdesign.md/','getdesign.md 열기')}
<div class="tip">DESIGN.md는 색상과 구성 원칙을 참고하는 자료입니다. 원본 사이트의 로고, 브랜드 이름, 사진과 문구는 그대로 복제하지 마세요.</div></div>
${designShots.map(([h,t],i)=>'<figure><figcaption><h3><b>0'+(i+1)+'　</b>'+h+'</h3>'+t+'</figcaption><img loading="lazy" src="shots/gd0'+(i+1)+'.png" alt="'+h+'" tabindex="0"></figure>').join('')}
<div class="write"><h3>05　프로젝트에 첨부하고 요청하기</h3><p>Google AI Studio 입력창의 <b>+</b> 버튼으로 DESIGN.md 파일을 추가하고 아래 프롬프트를 함께 보냅니다. 첨부가 되지 않으면 파일을 메모장으로 열어 내용을 프롬프트 아래에 붙여 넣으세요.</p>
<pre>${designPrompt}</pre><button class="primary" data-copy>디자인 프롬프트 복사</button>
<p class="after">적용한 뒤 기존 기능이 그대로 작동하는지, 휴대폰 화면에서도 잘 보이는지 확인하세요.</p></div>
<div class="panel"><div class="eyebrow">폰트 파일 활용</div><h2>2. 내 맘에 드는 폰트 정하기</h2>
<p>무료 폰트 사이트에서 원하는 글꼴을 내려받아 첨부하고, 앱에 적용해 달라고 요청할 수 있습니다.</p>
<div class="fontSites"><a target="_blank" rel="noopener" href="https://fonts.google.com/">Google Fonts ↗<small>한글·영문 오픈 폰트</small></a><a target="_blank" rel="noopener" href="https://noonnu.cc/">눈누 ↗<small>다양한 무료 한글 폰트</small></a><a target="_blank" rel="noopener" href="https://www.fontsquirrel.com/">Font Squirrel ↗<small>다양한 영문 무료 폰트</small></a></div>
${steps('무료 폰트 사이트에서 원하는 글꼴을 찾습니다.','사용 범위를 확인하고 폰트 파일을 내려받습니다. 웹에 알맞은 WOFF2나 WOFF를 먼저 고르고, 없으면 TTF나 OTF를 사용합니다.','폰트 파일을 제작 도구에 첨부한 뒤 아래 프롬프트를 보냅니다.')}
<div class="tip">무료 폰트라도 웹 사용, 파일 변환, 재배포와 상업적 이용 범위가 다를 수 있습니다. 폰트마다 라이선스를 확인하세요.</div></div>
<div class="write"><label for="fontName">내가 고른 폰트 이름</label><input type="text" id="fontName" placeholder="예: Gowun Dodum"><small>이름을 적으면 아래 프롬프트에 바로 들어갑니다.</small>
<pre id="fontPrompt"></pre><button class="primary" data-copy>폰트 프롬프트 복사</button>
<p class="after">폰트 파일이 첨부되지 않는다면 Google Fonts에 있는 글꼴을 고르세요. 프롬프트의 첫 줄을 “Google Fonts에서 아래 폰트를 불러와 적용해줘.”로 바꾸면 됩니다.</p></div>
<div class="panel"><h2>처음에는 이렇게 적용하세요</h2><ul><li>제목용 폰트 1개만 먼저 선택하기</li><li>본문은 읽기 쉬운 기본 한글 폰트 유지하기</li><li>너무 많은 폰트를 한 화면에서 섞지 않기</li></ul><p>첫 프로젝트에서는 제목용 폰트 하나만 바꿔도 충분합니다.</p></div>
<div class="bottom"><a class="btn" href="#11">← 이전</a><label><input id="designDone" type="checkbox"> 이 단계 완료</label><button class="primary finish">내 기록 내려받기</button></div>`
function mountDesign(section){
 section.innerHTML=designPage
 mountExamples(section)
 $('#page').append(section)
 const name=$('#fontName'),show=()=>$('#fontPrompt').textContent=fontPrompt()
 name.value=state.font||''
 name.oninput=()=>{state.font=name.value;save();show()}
 $('#designDone').checked=!!state.ok12
 $('#designDone').onchange=e=>{state.ok12=e.target.checked;save();refresh()}
 show()
}
pages.push(['내 웹앱 만들기'],['디자인·폰트 정하기'])

let state={};try{state=JSON.parse(localStorage.guil26||'{}')}catch{}
const save=()=>{try{localStorage.guil26=JSON.stringify(state)}catch{notify('저장 공간이 부족합니다. 프롬프트를 파일로 저장하세요.')} }
const pad=i=>String(i).padStart(2,'0')
let active=0,timer
function notify(t){$('#toast').textContent=t;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3000)}
function promptFor(i){
 if(i===11)return ideaPrompt()
 if(i===12)return designPrompt+'\n\n'+fontPrompt()
 let s=pages[i][7]||'수업 설계 메모'
 if(i===2)s+='\n수업 목표 및 기본 설정\n'+[state[0],state[1]].filter(Boolean).join('\n')
 return s+'\n\n내가 정한 내용\n'+(state[i]?.trim()||'〔여기에 내 요청을 한두 줄 작성하세요〕')
}
function refresh(){
 all('nav a').forEach((a,i)=>{a.classList.toggle('done',!!state['ok'+i]);a.querySelector('i').textContent=state['ok'+i]?'✓':pad(i);if(i===active)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')})
 const n=pages.filter((_,i)=>state['ok'+i]).length
 $('#count').textContent=n+' / '+pages.length;$('progress').value=n
}
function show(){
 $('#myGoal').textContent=state[0]?.trim()||'00단계에 목표를 적으면 여기에 표시됩니다.'
 active=pages[+location.hash.slice(1)]?+location.hash.slice(1):0
 all('section').forEach((s,i)=>s.classList.toggle('on',i===active))
 $('select').value=active;refresh();window.scrollTo(0,0)
}
pages.forEach(([name,title,body,prepared,choice,label,example,prompt],i)=>{
 $('nav').insertAdjacentHTML('beforeend','<a href="#'+i+'"><i></i>'+name+'</a>')
 $('select').add(new Option(pad(i)+' '+name,i))
 const s=document.createElement('section')
 if(i===11)return mountIdea(s)
 if(i===12)return mountDesign(s)
 s.innerHTML=(i?'<div class="eyebrow">STEP '+pad(i)+'　/　'+name+'</div><h1>'+title+'</h1>':'')+body+
 '<div class="pair"><div><b>강사가 준비한 것</b>'+prepared+'</div><div><b>내가 결정할 것</b>'+choice+'</div></div>'+
 '<div class="write"><h2>'+(prompt?'직접 쓰는 프롬프트':'나의 수업 설계 메모')+'</h2><label for="p'+i+'">'+label+'</label><textarea id="p'+i+'" rows="3" placeholder="'+example+'"></textarea><small>'+(prompt?'내가 쓴 내용이 공통 요청 뒤에 붙습니다. '+(i===2?'앞에서 적은 두 메모도 함께 들어갑니다.':'같은 AI Studio 프로젝트의 대화창을 사용하세요.'):'02단계의 첫 요청에 자동으로 합쳐집니다.')+'</small><pre></pre>'+(prompt?'<div class="row"><button class="primary copy">내 요청을 포함해 복사</button>'+(i===2?link(studio,'새 앱 시작'):link(studio+'?source=user','내 앱 목록'))+'</div>':'')+'</div>'+
 (i===8?gallery(2,9):i===9?gallery(10,18):'')+
 '<div class="bottom">'+(i?'<a class="btn" href="#'+(i-1)+'">← 이전</a>':'')+'<label><input type="checkbox"> 이 단계 완료</label>'+(i<pages.length-1?'<a class="btn primary" href="#'+(i+1)+'">다음 · '+pages[i+1][0]+' →</a>':'<button class="primary finish">내 기록 내려받기</button>')+'</div>'
 $('#page').append(s)
 const input=s.querySelector('textarea'),pre=s.querySelector('pre'),check=s.querySelector('[type=checkbox]')
 input.value=state[i]||'';pre.textContent=promptFor(i);check.checked=!!state['ok'+i]
 input.oninput=()=>{state[i]=input.value;save();pre.textContent=promptFor(i);if(i<2)all('pre')[2].textContent=promptFor(2)}
 check.onchange=()=>{if(check.checked&&!input.value.trim()){check.checked=false;input.focus();notify('내가 정한 내용을 먼저 한 줄 적어 주세요.');return}state['ok'+i]=check.checked;save();refresh()}
 if(prompt)s.querySelector('.copy').onclick=async()=>{if(!input.value.trim()){input.focus();return notify('자신의 요청을 한 줄 적은 뒤 복사하세요.')}
 try{await navigator.clipboard.writeText(promptFor(i));notify('복사했습니다. '+(i===2?'새 앱 입력창':'기존 프로젝트 대화창')+'에 붙여 넣으세요.')}catch{let r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);notify('선택된 문장을 직접 복사해 주세요.')}}
})
$('select').onchange=e=>location.hash=e.target.value
window.onhashchange=show;show()
all('figure img').forEach(img=>{img.onclick=()=>{$('dialog img').src=img.src;$('dialog img').alt=img.alt;$('dialog').showModal()};img.onkeydown=e=>{if(e.key==='Enter')img.click()}})
$('#url').value=state.url||''
$('#url').oninput=e=>{state.url=e.target.value;save()}
$('#openSite').onclick=()=>{try{let url=new URL($('#url').value.trim());if(url.protocol==='https:'&&url.hostname.endsWith('.netlify.app'))return window.open(url.href,'_blank','noopener')}catch{}notify('https://로 시작하는 Netlify 공개 주소를 확인하세요.')}
$('.finish').onclick=$('#save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([pages.map((p,i)=>pad(i)+' '+p[0]+'\n'+promptFor(i)).join('\n\n')+'\n'+(state.url||'')],{type:'text/plain;charset=utf-8'}));a.download='구일고_영어과_내_프롬프트.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
let closed=[]
onbeforeprint=()=>{closed=all('details:not([open])');closed.forEach(d=>d.open=true);all('img').forEach(i=>i.loading='eager')}
onafterprint=()=>closed.forEach(d=>d.open=false)
fetch('/data/bank.json').then(r=>r.json()).then(b=>{if(b.items.length!==136)throw Error();$('#bankStatus').textContent='✓ 연결 확인 · 기출 136문항과 변형 136문항'}).catch(()=>$('#bankStatus').textContent='자료를 불러오지 못했습니다. 네트워크를 확인하세요.')
;(()=>{
 const button=document.getElementById('music')
 const music=document.getElementById('cafe')
 music.volume=0.32
 let enabled=false
 const listening=()=>Array.from(document.querySelectorAll('audio')).some(a=>a!==music&&!a.paused&&!a.ended)
 function render(){
  button.setAttribute('aria-pressed',String(enabled))
  button.textContent=!enabled?'♫ 음악 켜기':listening()?'♫ 음악 대기':'Ⅱ 음악 끄기'
  button.title=enabled?(listening()?'듣기 종료 후 자동 재개 · 누르면 끄기':'카페 재즈 일시정지'):'카페 재즈 25분 반복 재생'
 }
 function sync(){
  render()
  if(!enabled||listening()){music.pause();return}
  if(music.paused)music.play().catch(err=>{
   if(err.name==='AbortError'||!enabled||listening())return
   enabled=false
   render()
   notify('음악을 재생할 수 없습니다. 잠시 후 다시 켜 주세요.')
  })
 }
 button.addEventListener('click',()=>{
  enabled=!enabled
  if(enabled&&music.error)music.load()
  sync()
 })
 for(const name of ['play','pause','ended','emptied']){
  document.addEventListener(name,event=>{
   if(event.target instanceof HTMLAudioElement&&event.target!==music)sync()
  },true)
 }
 music.addEventListener('pause',()=>{
  if(enabled&&!listening()&&!music.ended){enabled=false;render()}
 })
})()
;(()=>{
 const toggle=document.getElementById('clickFx')
 let enabled=true,ctx
 try{enabled=localStorage.getItem('guilClickFx')!=='off'}catch{}
 function update(){
  toggle.textContent=enabled?'효과음 켬':'효과음 끔'
  toggle.setAttribute('aria-pressed',String(enabled))
 }
 update()
 function sound(kind){
  if(!enabled||!window.AudioContext||[...document.querySelectorAll('main audio')].some(a=>!a.paused))return
  try{
   ctx??=new AudioContext()
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
   const now=ctx.currentTime
   function tap(hz,delay,length){
    const o=ctx.createOscillator(),g=ctx.createGain(),t=now+delay
    o.frequency.setValueAtTime(hz,t)
    o.frequency.exponentialRampToValueAtTime(hz*.84,t+length)
    g.gain.setValueAtTime(0,t)
    g.gain.linearRampToValueAtTime(.038,t+.005)
    g.gain.exponentialRampToValueAtTime(.0001,t+length)
    o.connect(g).connect(ctx.destination)
    o.start(t);o.stop(t+length)
   }
   if(kind==='step'){tap(420,0,.06);tap(590,.05,.09)}
   else if(kind==='copy')tap(690,0,.115)
   else tap(490,0,.07)
  }catch{}
 }
 toggle.onclick=()=>{
  enabled=!enabled
  update()
  try{localStorage.setItem('guilClickFx',enabled?'on':'off')}catch{}
  if(enabled)sound()
 }
 document.addEventListener('click',event=>{
  const el=event.target.closest('button,a,summary,input[type=checkbox],figure img')
  if(!el||el===toggle||el.id==='music'||el.disabled)return
  sound(el.matches('a[href^="#"]')?'step':el.matches('.copy,#copyPlan,#copyPrd,[data-copy]')?'copy':'tap')
 },true)
 document.querySelector('aside select').addEventListener('change',()=>sound('step'))
})()
