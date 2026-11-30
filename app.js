// 원고: 초등교사_인터랙티브웹페이지_기획서.md (연수용 재구성 요약)
const QUESTIONS = [
  { id:'tool', title:'이 도구, 우리 반에서 써도 될까요?', tags:['합목적성','포용성'],
    answer:'학습 목표와 학생의 준비도에 맞는지 살피고, 해당하는 도입 절차를 확인해요.',
    items:[
      ['goal','이 도구가 학습 목표 달성과 학생 성장에 도움이 되는지 살폈어요.'],
      ['level','학생의 발달 수준과 기기·활용 역량 차이를 고려했어요.'],
      ['review','심의 대상 여부와 해당하는 학교 도입 절차를 확인했어요.'],
      ['consent','개인정보를 처리하는 경우 필요한 사전 동의 절차를 확인했어요.']],
    detail:[
      '교육적 적합성은 학교·학년/교과·교사 관점에서 함께 검토합니다.',
      '원문은 교육적 타당성 사전 진단을 권장 단계로 제시합니다.',
      '도입 흐름은 의견 수렴·검토 → 선정 기준 확인 → 심의 대상인 경우 학교운영위원회 심의 → 도입 확정입니다.',
      '개인정보 처리에 대한 사전 동의는 학교운영위원회 심의와 별도로 확인합니다.',
      '구체적인 대상과 절차는 원문 16–19쪽 및 학교의 관련 안내를 확인합니다.'],
    pages:'16–19쪽·24쪽' },
  { id:'direct', title:'학생이 직접 사용해도 될까요?', tags:['안전성','주도성'],
    answer:'교사 시연과 공동 체험으로 시작하고, 학생 직접 활용은 준비도와 이용 조건을 확인해요.',
    items:[
      ['demo','교사 시연과 공동 체험으로 시작하는 방식을 검토했어요.'],
      ['ready','학생이 결과를 비판적으로 살피고 사용을 조절할 준비가 되었는지 확인했어요.'],
      ['age','학생의 연령과 서비스별 이용 약관을 확인했어요.'],
      ['safe','직접 활용 시 안전장치를 갖춘 교육용 AI와 교사의 지도 방안을 확인했어요.']],
    detail:[
      '초등학교는 이해·체험을 중심으로 AI의 원리와 한계를 경험하도록 안내합니다.',
      '원문은 교사의 수업 자료 제작·공유, 교사와 함께 AI 체험, 교사가 준비도를 판단한 뒤 안전장치를 갖춘 교육용 AI 직접 활용의 단계적 방향을 제시합니다.',
      '교육용 AI를 선택해도 이용 조건·개인정보 보호·유해 정보 차단 여부를 확인합니다.',
      '학생이 AI를 직접 사용할 때는 교사가 화면과 활동을 살펴, 개인정보 입력·유해 콘텐츠 노출·과도한 몰입이 있는지 확인합니다. 문제가 생기면 사용을 멈추게 하고 바로 지도합니다.'],
    pages:'40쪽·43쪽' },
  { id:'prep', title:'수업 전에 무엇을 준비할까요?', tags:['합목적성','포용성','안전성'],
    answer:'활용 목적과 사용 범위를 안내하고, 모든 학생이 안전하게 참여할 수 있도록 수업을 준비해요.',
    items:[
      ['why','AI를 어느 활동에서 왜 사용할지 정했어요.'],
      ['notice','학생에게 활용 목적과 사용 범위를 미리 안내했어요.'],
      ['alt','도구 사용이 어려운 학생을 위한 대안 활동이나 짝 지원을 준비했어요.'],
      ['guard','개인정보 보호·유해 정보·사용 시간에 관한 안내와 대응을 준비했어요.']],
    detail:[
      '저학년과 고학년의 발달 차이를 고려해 활용 방식을 설계합니다.',
      '교사와 학생의 직접적인 관계와 상호작용을 중심에 두고 도구의 역할을 정합니다.',
      '유해 정보 차단 여부를 미리 확인하고 수업 중 관찰·개입 방법을 준비합니다.',
      '실물 활동이나 신체 놀이와 균형을 이루도록 기기 사용을 계획합니다.'],
    pages:'24–25쪽·40쪽' },
  { id:'verify', title:'AI의 답을 어떻게 확인할까요?', tags:['주도성'],
    answer:'결과를 함께 확인하고, 학생이 자신의 생각을 더하도록 도와요.',
    items:[
      ['wrong','AI의 답이 틀릴 수 있다는 점을 학생에게 안내했어요.'],
      ['compare','AI의 답변을 책이나 신뢰할 수 있는 자료와 비교하는 활동을 준비했어요.'],
      ['own','학생이 AI의 답을 그대로 옮기기보다, 자신의 질문과 생각을 더하도록 지도했어요.'],
      ['bias','AI의 답변에 편향되거나 부적절한 내용이 있는지 살폈어요.']],
    detail:[
      '원문은 AI가 알려준 내용을 교사에게 질문하거나 책으로 다시 확인하도록 안내합니다.',
      '교사는 결과물을 그대로 수용하지 않고 학생이 스스로 생각하고 고민하는 과정을 지원합니다.',
      '수업 자료와 답변의 성별·세대·문화적 편향도 살핍니다.',
      '확인한 내용은 학생이 자신의 말로 정리하도록 돕습니다.'],
    pages:'22쪽·25쪽·55쪽' },
  { id:'assess', title:'과제와 평가에는 어떻게 쓸까요?', tags:['투명성','주도성'],
    answer:'활용 기준을 먼저 안내하고, 학생의 생각과 실제 역량을 확인해요.',
    items:[
      ['scope','과제·평가에서 AI를 사용할 수 있는 단계와 범위를 안내했어요.'],
      ['disclose','사용한 AI와 도움받은 부분을 밝히도록 안내했어요.'],
      ['explain','학생이 과제 내용을 자신의 말로 설명하고, 어떻게 답을 찾았는지 이야기하게 할 질문을 준비했어요.'],
      ['teacher','평가에 AI를 활용할 때는 AI의 의견을 참고하고, 학생의 학습 과정과 결과를 살펴 교사가 직접 평가하고 기록해요.']],
    detail:[
      '초등 과제에서는 생성형 AI를 사고를 자극하는 보조 도구로 활용하고, 학생이 스스로 질문하고 답을 찾도록 돕습니다.',
      '과제 제출 시 사용한 생성형 AI의 종류와 도움받은 범위를 기록하도록 안내합니다.',
      '화려한 결과물이나 도구 활용 능력보다 학생의 실제 교과 역량을 확인하도록 평가를 설계합니다.',
      'AI가 제안한 피드백은 참고 자료로 활용하며, 평가 의견의 오류·편향을 교사가 검토합니다.',
      '학생이 AI에게 도움받은 부분과 스스로 생각한 부분을 구분해 밝히도록 지도합니다.'],
    pages:'25쪽·55–57쪽' },
  { id:'privacy', title:'어떤 정보를 입력하면 안 될까요?', tags:['안전성'],
    answer:'학생을 식별할 수 있는 개인정보를 생성형 AI에 입력하지 않아요.',
    items:[
      ['id','학생 이름·학번·사진 등 식별 가능한 정보를 입력에서 제외했어요.'],
      ['sensitive','성적·민감한 행동 특성·상담 내용이 포함되지 않았는지 확인했어요.'],
      ['attach','첨부할 문서와 이미지에도 학생 식별 정보가 없는지 확인했어요.'],
      ['policy','사용 도구의 개인정보 처리방침과 안전한 사용 조건을 확인했어요.']],
    detail:[
      '학생의 이름·학번·얼굴 사진처럼 누구인지 알아볼 수 있는 정보를 생성형 AI에 입력하지 않습니다.',
      '평가나 생활기록부 작성을 위해 학생의 성적·행동 특성·상담 내용을 생성형 AI에 입력하지 않습니다.',
      '문서나 사진을 첨부하기 전에도 학생 이름·얼굴·성적 등이 들어 있는지 확인합니다.',
      '학교에서 AI·에듀테크 서비스를 도입하며 받는 개인정보 처리 동의는 해당 서비스의 정보 처리 절차에 관한 것입니다. 그 동의를 받았다는 이유로 학생 정보를 생성형 AI 대화창에 입력해서는 안 됩니다.'],
    pages:'24–25쪽·55쪽·57–58쪽' },
];

const PDF = 'guideline-teacher.pdf';
// 원고가 개정되어 항목 의미가 바뀌면 버전을 올려 이전 체크를 재확인하게 한다.
const STORE_KEY = 'aiguide.checks.v1';
let storeOK = true, mem = {};

function load(){ try{ mem = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; }catch(e){ storeOK = false; mem = {}; } }
function save(){ if(!storeOK) return; try{ localStorage.setItem(STORE_KEY, JSON.stringify(mem)); }catch(e){ storeOK = false; showStoreNote(); } }
const key = (q,i) => `${q.id}-${i}`;
const countFor = q => q.items.filter(([i]) => mem[key(q,i)]).length;
const $ = s => document.querySelector(s);

function showStoreNote(){
  if(!storeOK) document.querySelectorAll('.store-text').forEach(e => e.textContent = '이 환경에서는 체크가 저장되지 않아요.');
}

/* ---------- 질문 메뉴 ---------- */
function renderGrid(){
  $('#qGrid').innerHTML = QUESTIONS.map((q,n) => `<li class="reveal"><button type="button" class="q-card" data-q="${q.id}" aria-haspopup="dialog">
      <span class="q-num">질문 ${n+1}</span>
      <span class="q-text">${q.title}</span>
      <span class="q-tags">${q.tags.map(x=>`<span class="q-tag">${x}</span>`).join('')}</span>
      <span class="q-prog"><span class="q-count"></span><span class="q-bar" aria-hidden="true"><i></i></span></span>
    </button></li>`).join('');
  updateGrid();
}
function updateGrid(){
  QUESTIONS.forEach(q => {
    const b = document.querySelector(`.q-card[data-q="${q.id}"]`), c = countFor(q), t = q.items.length;
    b.querySelector('.q-count').textContent = `확인한 항목 ${c} / ${t}`;
    b.querySelector('.q-bar i').style.width = `${c/t*100}%`;
  });
}

/* ---------- 팝업 ---------- */
const dlg = $('#guide'), panel = $('#guidePanel');
let current = null, opener = null;

function openGuide(id, btn){
  const q = QUESTIONS.find(x => x.id === id), n = QUESTIONS.indexOf(q) + 1;
  current = q; opener = btn;
  $('#gNum').textContent = `질문 ${n}`;
  $('#gTitle').textContent = q.title;
  $('#gTags').innerHTML = q.tags.map(x=>`<span class="g-tag">${x}</span>`).join('');
  $('#gAnswer').textContent = q.answer;
  $('#gList').innerHTML = q.items.map(([i,t]) => `<li><label class="chk">
      <input type="checkbox" data-k="${key(q,i)}"${mem[key(q,i)]?' checked':''}>
      <span class="box" aria-hidden="true"></span><span class="chk-text">${t}</span></label></li>`).join('');
  $('#gDetail').innerHTML = q.detail.map(t=>`<li>${t}</li>`).join('');
  $('#gPages').textContent = `가이드라인 ${q.pages}`;
  $('#gMore').setAttribute('aria-expanded','false');
  $('#gDetailWrap').hidden = true;
  updateProgress();
  dlg.hidden = false;
  document.body.classList.add('modal-open');
  document.querySelectorAll('header, main, footer').forEach(e => e.inert = true);
  requestAnimationFrame(() => { dlg.classList.add('show'); panel.scrollTop = 0; $('#gClose').focus(); });
}
function closeGuide(){
  if(dlg.hidden) return;
  dlg.classList.remove('show');
  document.querySelectorAll('header, main, footer').forEach(e => e.inert = false);
  document.body.classList.remove('modal-open');
  dlg.hidden = true;
  if(opener) opener.focus();
  current = null;
}
function updateProgress(){
  const c = countFor(current), t = current.items.length;
  $('#gCount').textContent = `확인한 항목 ${c} / ${t}`;
  $('#gBar').style.width = `${c/t*100}%`;
  $('#gProgress').setAttribute('aria-valuenow', c);
  $('#gProgress').setAttribute('aria-valuemax', t);
}

/* ---------- 이벤트 ---------- */
document.addEventListener('click', e => {
  const card = e.target.closest('.q-card');
  if(card) openGuide(card.dataset.q, card);
});
$('#guideBackdrop').addEventListener('click', closeGuide);
$('#gClose').addEventListener('click', closeGuide);
$('#gList').addEventListener('change', e => {
  const k = e.target.dataset.k; if(!k) return;
  if(e.target.checked) mem[k] = true; else delete mem[k];
  save(); updateProgress(); updateGrid();
});
$('#gMore').addEventListener('click', e => {
  const open = e.currentTarget.getAttribute('aria-expanded') !== 'true';
  e.currentTarget.setAttribute('aria-expanded', open);
  $('#gDetailWrap').hidden = !open;
});
$('#gReset').addEventListener('click', () => {
  current.items.forEach(([i]) => delete mem[key(current,i)]);
  save();
  $('#gList').querySelectorAll('input').forEach(x => x.checked = false);
  updateProgress(); updateGrid();
});
$('#resetAll').addEventListener('click', () => {
  if(confirm('모든 질문의 체크를 초기화할까요? 되돌릴 수 없어요.')){ mem = {}; save(); updateGrid(); }
});
document.addEventListener('keydown', e => {
  if(dlg.hidden) return;
  if(e.key === 'Escape'){ e.preventDefault(); closeGuide(); return; }
  if(e.key === 'Tab'){ // 초점을 팝업 안에 가둔다
    const f = [...panel.querySelectorAll('button, a[href], input')].filter(x => x.offsetParent !== null);
    const first = f[0], last = f[f.length-1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); }
  }
});

/* ---------- 공유 ---------- */
const SITE_URL = document.querySelector('meta[name="site-url"]').content.trim();
function setupShare(){
  const btn = $('#copyLink'), msg = $('#copyMsg'), qr = $('#qrBox');
  if(!SITE_URL){
    btn.disabled = true; msg.textContent = '배포 주소가 정해지면 링크 복사와 QR이 표시돼요.';
    return;
  }
  qr.innerHTML = `<img src="https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=8&data=${encodeURIComponent(SITE_URL)}" alt="이 웹페이지로 접속하는 QR 코드" width="180" height="180">`;
  $('#siteUrl').textContent = SITE_URL;
  btn.addEventListener('click', async () => {
    try{ await navigator.clipboard.writeText(SITE_URL); msg.textContent = '링크를 복사했어요.'; }
    catch(e){ msg.textContent = `복사하지 못했어요. 주소: ${SITE_URL}`; }
  });
}

/* ---------- 장식 ---------- */
function buildPattern(){
  $('.pattern').textContent = '합목적성 포용성 안전성 주도성 투명성 개인정보 보호 교사 시연 공동 체험 출처 확인 '.repeat(160);
}
function setupReveal(){
  const els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ els.forEach(e=>e.classList.add('in')); return; }
  const io = new IntersectionObserver(es => es.forEach((e,i) => {
    if(e.isIntersecting){ setTimeout(()=>e.target.classList.add('in'), i*80); io.unobserve(e.target); }
  }), { threshold:.15 });
  els.forEach(e => io.observe(e));
}
function setupSpline(){
  const box = $('#hero3d'), f = $('#spline');
  let done = false;
  f.addEventListener('load', () => { done = true; box.classList.add('loaded'); });
  setTimeout(() => { if(!done) box.querySelector('.fallback-msg').textContent = '3D 장면을 불러오지 못했어요. 지침은 아래에서 바로 볼 수 있어요.'; }, 12000);
}

load();
renderGrid();
buildPattern();
setupReveal();
setupSpline();
setupShare();
showStoreNote();
