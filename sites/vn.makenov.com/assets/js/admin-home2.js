/* ============================================================
   admin-home2.js — 관리자 '새 홈페이지' 탭 (makenov.com/ko/)
   ------------------------------------------------------------
   · 상담 접수      : 새 홈페이지 상담·소개서 폼이 넣은 maker_leads
                      (cat '홈페이지 상담' / '홈페이지 소개서') — 입점문의 탭과 같은 테이블
   · 서비스 FAQ     : settings key 'home2'.faq { ai|inbound|meeting: [[질문, 답]...] }
   · 사례 카드 문구 : settings key 'home2'.cards { slug: '사진 위 문구' }
   새 홈페이지(home/_mk/svc.js · cases.js · cms.js)가 읽는 값.
   비어 있는 항목은 사이트에 적힌 기본 문구가 그대로 나온다.
   ============================================================ */

const HOME2_SVC = [['ai', 'MAKENOV AI'], ['inbound', '바이어 인바운드'], ['meeting', '바이어 미팅 지원']];

/* home/_mk/svc.js 의 기본 FAQ 와 같은 내용 (관리자가 비우면 이 값이 쓰인다) */
const HOME2_FAQ_DEF = {
  ai: [
    ['어떤 데이터를 분석하나요?', '베트남 이커머스 판매·검색 데이터, 수입 통관 데이터, 현지 경쟁 제품과 가격 정보를 함께 분석합니다.'],
    ['결과는 얼마나 걸리나요?', '사전 미팅에서 제품 정보를 확인한 뒤 순차적으로 리포트를 전달드립니다. 일정은 미팅에서 안내드립니다.'],
    ['어떤 제품군까지 가능한가요?', '소비재부터 산업재까지 가능합니다. 현재 침구·제조·로봇·스마트팜 기업이 함께하고 있습니다.'],
    ['비용은 얼마인가요?', '시장조사는 700만 원(부가세 별도)이며, 베트남어 현지화가 포함되어 있습니다. 이후 바이어 매칭은 월 250만 원입니다. 자세한 내용은 <a href="/ko/pricing/">요금 안내</a>에서 확인하실 수 있습니다.'],
    ['리포트를 받은 다음에는 어떻게 하나요?', '관심을 보인 베트남 바이어와 상담할 수 있도록 바이어 매칭으로 이어서 진행합니다. 문의한 바이어를 확인하고 통역을 붙인 미팅까지 연결합니다.'],
  ],
  inbound: [
    ['인바운드 문의는 어떻게 생기나요?', '베트남어 상세페이지와 현지 콘텐츠를 함께 운영해, 제품을 본 바이어가 직접 문의를 남기도록 합니다.'],
    ['영업자료가 한국어뿐인데 괜찮나요?', '네. 제안서와 카탈로그를 베트남어로 옮기고 현지 관점에 맞게 다듬어 드립니다.'],
    ['바이어풀은 무엇인가요?', '메이크노브 콘텐츠에 반응한 베트남 바이어가 등록되는 목록입니다. 업종에 맞는 바이어를 우리 기업 문의로 연결합니다.'],
    ['문의가 들어오면 그다음은요?', '바이어 확인을 거쳐 일정·통역을 붙인 미팅으로 연결합니다.'],
    ['비용은 얼마인가요?', '바이어 매칭은 월 250만 원(부가세 별도)이며, 베트남어 상세페이지와 현지 콘텐츠 운영, 바이어 문의 연결이 포함됩니다. 자세한 내용은 <a href="/ko/pricing/">요금 안내</a>에서 확인하실 수 있습니다.'],
  ],
  meeting: [
    ['미팅은 어떤 방식으로 진행되나요?', '기본은 통역을 붙인 온라인 화상 미팅입니다. 호치민 현지에서 바이어를 직접 만나는 미팅도 진행합니다.'],
    ['통역 비용이 따로 드나요?', '바이어 미팅 통역은 바이어 매칭에 포함되어 있습니다.'],
    ['미팅할 바이어는 어떻게 고르나요?', '문의한 바이어 중 사업자 정보와 유통 채널을 확인해 거래 가능성이 있는 곳을 먼저 제안드립니다.'],
    ['미팅 이후에도 도와주시나요?', '네. 회의록 정리와 샘플·견적 후속 연락까지 전담 베트남 마케터가 함께 챙깁니다.'],
    ['비용은 얼마인가요?', '바이어 미팅 지원은 바이어 매칭(월 250만 원, 부가세 별도)에 포함되어 있습니다. 바이어 확인과 일정 조율, 통역, 회의록까지 함께 진행합니다. 자세한 내용은 <a href="/ko/pricing/">요금 안내</a>에서 확인하실 수 있습니다.'],
  ],
};

/* home/_mk/articles.js MK_CARD 의 기본 문구 (slug, 회사명, 기본값) */
const HOME2_CARDS = [
  ['firessak', '라지', '샘플 요청에 이어<br>기술진 후속 미팅 제안'],
  ['wats', '와츠', '베트남 딸기 농가,<br>1,000㎡ 시험 재배 추진'],
  ['frt-robotics', 'FRT로보틱스', '모터 제조공장 도입 검토,<br>현장 시연으로 연결'],
  ['autolabs', '오토랩스', '현지 제조사 원단 확보,<br>AI 검사 적용 검토'],
  ['blanc', '블랑코퍼레이션', '기존 판매처에서 직접 거래·<br>전 제품 견적 요청'],
  ['sekwang', '세광하이테크', '피팅 사업 확대를 준비하는<br>신규 바이어 발굴'],
  ['jimbo', '짐보로보틱스', '마트·식당 현장 시험 제안,<br>기술 미팅 예정'],
  ['jct', '제이씨티', '타이어·신발 부자재 업체의<br>상담 신청 확보'],
  ['dongjin', '동진침장', '현지 침구 브랜드의<br>자사 라벨 부착 문의 확보'],
];

let home2Cache = {};    // settings home2 현재 저장값
let home2Faq = null;    // 편집 중인 FAQ { ai:[[q,a]...], ... }
let home2Cards = null;  // 편집 중인 사례 카드 문구 { slug: '...' }
let home2Loaded = false;

/* ---------- 진입 ---------- */
async function renderHome2(){
  const el = document.getElementById('tab-home2'); if(!el) return;
  if(home2Loaded){ paintHome2(); return; }
  el.innerHTML = '<div class="card"><p class="note">불러오는 중…</p></div>';
  try{
    home2Cache = (await Admin.loadHome2()) || {};
  }catch(e){
    /* 불러오기 실패 때 빈 값으로 편집하게 두면 저장 시 기존 설정을 덮어쓴다 → 편집기를 열지 않는다 */
    el.innerHTML = `<div class="card"><p class="note" style="color:#D9534F">새 홈페이지 설정을 불러오지 못했습니다: ${esc(e.message || e)}</p><div class="bar" style="margin:0"><button class="btn btn-primary btn-sm" onclick="renderHome2()">다시 시도</button></div></div>`;
    return;
  }
  home2Faq = {};
  HOME2_SVC.forEach(([k])=>{
    const saved = home2Cache.faq && home2Cache.faq[k];
    const rows = (Array.isArray(saved) && saved.length) ? saved : HOME2_FAQ_DEF[k];
    home2Faq[k] = rows.map(r=>[String((r && r[0]) || ''), String((r && r[1]) || '')]);
  });
  home2Cards = {};
  HOME2_CARDS.forEach(([slug])=>{
    home2Cards[slug] = (home2Cache.cards && typeof home2Cache.cards[slug] === 'string') ? home2Cache.cards[slug] : '';
  });
  home2Loaded = true;
  paintHome2();
}

function paintHome2(){
  const el = document.getElementById('tab-home2'); if(!el) return;
  el.innerHTML = home2LeadsCard() + home2FaqCard() + home2CardsCard();
}

/* ---------- 1. 상담 접수 ---------- */
function home2Leads(){
  return (ADM.leads || []).filter(isHome2Lead)
    .sort((a,b)=>String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}

function home2LeadsCard(){
  const leads = home2Leads();
  const cnt = k => leads.filter(l=>Admin.leadMeta(l.id).status===k).length;
  return `<div class="card"><div class="card-head"><h3>상담 접수</h3><span class="sp"></span><a class="btn btn-ghost btn-sm" href="/ko/" target="_blank" rel="noopener">새 홈페이지 열기 ↗</a><button class="btn btn-ghost btn-sm" onclick="exportHome2LeadsCsv()">CSV 내려받기(가림)</button></div>
    <p class="note">새 홈페이지(<code>makenov.com/ko/</code>)의 상담 신청·소개서 받기 폼으로 들어온 접수입니다. 상태와 메모는 관리자에만 저장됩니다. CSV 는 회사명·담당자·연락처·이메일을 가려서 내려받습니다.</p>
    <div class="kpi" style="margin-bottom:18px"><div class="kpi-card"><div class="lbl">전체</div><div class="num">${leads.length}</div><div class="sub">누적 접수</div></div><div class="kpi-card"><div class="lbl">신규</div><div class="num">${cnt('new')}</div><div class="sub">연락 대기</div></div><div class="kpi-card"><div class="lbl">진행 중</div><div class="num">${cnt('contacted')+cnt('onboarding')}</div><div class="sub">연락함 · 등록 진행</div></div><div class="kpi-card"><div class="lbl">완료</div><div class="num">${cnt('done')}</div><div class="sub">입점 완료</div></div></div>
    <div class="tbl-wrap"><table><thead><tr><th style="width:150px">접수일</th><th>회사 · 담당자</th><th>연락처</th><th style="width:110px">구분</th><th>문의 내용 · 메모</th><th style="width:130px">상태</th><th style="width:80px"></th></tr></thead><tbody>${leads.length ? leads.map(l=>{
      const m = Admin.leadMeta(l.id);
      const site = String(l.site || '');
      const siteHtml = site
        ? (/^https?:\/\//i.test(site) ? `<div class="sub"><a href="${esc(site)}" target="_blank" rel="noopener">${esc(site)}</a></div>` : `<div class="sub">${esc(site)}</div>`)
        : '';
      return `<tr class="row-hover"><td>${esc(String(l.createdAt || '').slice(0,10))}<div class="sub">${esc(String(l.createdAt || '').slice(11,16))}</div></td><td><b>${esc(l.company)}</b><div class="sub">${esc(l.name)}</div>${siteHtml}</td><td>${esc(l.tel)}<div class="sub">${esc(l.email)}</div></td><td>${esc(l.cat)}</td><td style="max-width:320px"><div style="white-space:pre-wrap;line-height:1.6">${esc(l.message)}</div><input class="srch" style="margin-top:8px;width:100%" placeholder="메모" value="${esc(m.memo)}" onchange="Admin.setLeadMeta('${esc(l.id)}',{memo:this.value});toastA('메모 저장됨')"></td><td><select onchange="admDo(Admin.setLeadMeta('${esc(l.id)}',{status:this.value}),0)">${Object.entries(LEAD_ST).map(([k,v])=>`<option value="${k}" ${m.status===k?'selected':''}>${v}</option>`).join('')}</select></td><td><button class="btn btn-ghost btn-sm" onclick="if(confirm('${esc(l.company)}\\n삭제할까요?')){admDo(Admin.deleteLead('${esc(l.id)}'),0);}">삭제</button></td></tr>`;
    }).join('') : `<tr class="empty-row"><td colspan="7">아직 새 홈페이지로 들어온 상담 접수가 없습니다</td></tr>`}
      </tbody></table></div></div>`;
}

/* 내보내기 파일에는 연락처를 가려서 쓴다 (화면·DB 는 그대로) */
function home2MaskName(s){
  const t = String(s || '').trim();
  if(!t) return '';
  return t.length > 1 ? t.slice(0, 1) + '***' : t + '***';
}
function home2MaskCompany(s){
  const t = String(s || '').trim();
  if(!t) return '';
  return t.length > 2 ? t.slice(0, 2) + '***' : t.slice(0, 1) + '***';
}
function home2MaskTel(s){
  const t = String(s || '').trim();
  if(!t) return '';
  const digits = t.replace(/\D/g, '');
  if(digits.length <= 4) return t.slice(0, 1) + '***';
  let keep = digits.length - 4;   // 끝 4자리만 남기고 숫자를 가린다(하이픈 등 형식은 유지)
  return t.replace(/\d/g, ch => (keep-- > 0 ? '*' : ch));
}
function home2MaskEmail(s){
  const t = String(s || '').trim();
  const at = t.indexOf('@');
  if(at < 1) return t ? '***' : '';
  return t.slice(0, 1) + '***' + t.slice(at);
}
function exportHome2LeadsCsv(){
  const rows = [['접수일','회사명(가림)','담당자(가림)','연락처(가림)','이메일(가림)','구분','문의내용','상태','메모']];
  home2Leads().forEach(l=>{
    const m = Admin.leadMeta(l.id);
    rows.push([l.createdAt, home2MaskCompany(l.company), home2MaskName(l.name), home2MaskTel(l.tel), home2MaskEmail(l.email),
               l.cat || '', String(l.message || '').replace(/\r?\n/g, ' '), LEAD_ST[m.status] || m.status, m.memo || '']);
  });
  downloadFile('makenov-새홈페이지_상담접수_가림_' + today() + '.csv',
    '\ufeff' + rows.map(r=>r.map(x=>'"' + String(x == null ? '' : x).replace(/"/g, '""') + '"').join(',')).join('\n'), 'text/csv');
}

/* ---------- 2. 서비스 FAQ ---------- */
function home2FaqCard(){
  return `<div class="card"><div class="card-head"><h3>서비스 FAQ</h3><span class="sp"></span></div>
    <p class="note"><code>/ko/ai/</code> · <code>/ko/inbound/</code> · <code>/ko/meeting/</code> 페이지 아래 FAQ 입니다. 답변에는 HTML(<code>&lt;a href="/ko/pricing/"&gt;요금 안내&lt;/a&gt;</code> 같은 링크)을 쓸 수 있습니다. 질문·답변을 모두 비우거나 <b>기본 문구</b>로 되돌리면 사이트 기본 FAQ 가 나옵니다. 저장한 뒤 새 홈페이지를 새로 열면 반영됩니다.</p>
    ${HOME2_SVC.map(([k,label])=>home2FaqBlock(k,label)).join('')}</div>`;
}
function home2FaqBlock(k, label){
  return `<div class="sect" style="margin-top:22px"><div class="bar" style="margin:0 0 10px"><h3 style="margin:0;font-size:15px">${esc(label)}</h3><span class="grow"></span><button class="btn btn-ghost btn-sm" onclick="home2FaqReset('${k}')">기본 문구</button><button class="btn btn-primary btn-sm" onclick="home2SaveFaq('${k}')">${esc(label)} FAQ 저장</button></div>
    <div id="home2-faq-${k}">${(home2Faq[k] || []).map((r,i)=>home2FaqRow(k,i,r)).join('')}</div>
    <div class="bar" style="margin:6px 0 0"><button class="btn btn-ghost btn-sm" onclick="home2FaqAdd('${k}')">+ 질문 추가</button></div></div>`;
}
function home2FaqRow(k, i, r){
  return `<div class="fld" style="margin-bottom:10px"><div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><b style="font-size:12px;color:var(--adm-sub);flex:none;width:26px">Q ${i+1}</b><input style="flex:1" value="${esc(r[0])}" oninput="home2FaqSet('${k}',${i},0,this.value)" placeholder="질문" aria-label="${esc(k)} FAQ ${i+1} 질문"><button class="btn btn-ghost btn-sm" onclick="home2FaqDel('${k}',${i})">삭제</button></div><div style="display:flex;gap:8px;align-items:flex-start"><b style="font-size:12px;color:var(--adm-sub);flex:none;width:26px;padding-top:8px">A</b><textarea rows="3" style="flex:1" oninput="home2FaqSet('${k}',${i},1,this.value)" placeholder="답변 (HTML 허용)" aria-label="${esc(k)} FAQ ${i+1} 답변">${esc(r[1])}</textarea></div></div>`;
}
function home2ReFaq(k){
  const el = document.getElementById('home2-faq-' + k);
  if(el) el.innerHTML = (home2Faq[k] || []).map((r,i)=>home2FaqRow(k,i,r)).join('');
}
function home2FaqSet(k, i, j, v){
  if(home2Faq[k] && home2Faq[k][i]) home2Faq[k][i][j] = v;
}
function home2FaqAdd(k){ (home2Faq[k] = home2Faq[k] || []).push(['', '']); home2ReFaq(k); }
function home2FaqDel(k, i){ if(home2Faq[k]) home2Faq[k].splice(i, 1); home2ReFaq(k); }
function home2FaqReset(k){
  home2Faq[k] = HOME2_FAQ_DEF[k].map(r=>[r[0], r[1]]);
  home2ReFaq(k);
  toastA('기본 문구로 되돌렸습니다 — 저장을 눌러야 반영됩니다');
}
async function home2SaveFaq(k){
  const rows = (home2Faq[k] || [])
    .map(r=>[String(r[0] || '').trim(), String(r[1] || '').trim()])
    .filter(r=>r[0] || r[1]);
  if(rows.some(r=>!r[0] || !r[1])){ toastA('질문과 답변을 모두 채워 주세요'); return; }
  const map = home2Base();
  const isDef = rows.length === HOME2_FAQ_DEF[k].length && rows.every((r,i)=>r[0] === HOME2_FAQ_DEF[k][i][0] && r[1] === HOME2_FAQ_DEF[k][i][1]);
  if(rows.length && !isDef) map.faq[k] = rows; else delete map.faq[k];   // 기본 문구와 같으면 저장하지 않는다(기본값 사용)
  try{
    await Admin.saveHome2(map);
    home2Cache = map;
    home2Faq[k] = rows.length ? rows.map(r=>[r[0], r[1]]) : HOME2_FAQ_DEF[k].map(r=>[r[0], r[1]]);
    home2ReFaq(k);
    toastA('저장했습니다');
  }catch(e){ toastA(e.message || String(e)); }
}

/* ---------- 3. 사례 카드 문구 ---------- */
function home2CardsCard(){
  return `<div class="card"><div class="card-head"><h3>사례 카드 문구</h3><span class="sp"></span><button class="btn btn-primary btn-sm" onclick="home2SaveCards()">사례 카드 문구 저장</button></div>
    <p class="note"><code>/ko/cases/</code> 목록 카드 사진 위에 나오는 문구입니다. 줄바꿈은 <code>&lt;br&gt;</code> 로 넣습니다. 비우면 사이트 기본 문구가 나옵니다. 저장한 뒤 새 홈페이지를 새로 열면 반영됩니다.</p>
    <div id="home2-cards">${HOME2_CARDS.map(([slug,company,def])=>home2CardRow(slug,company,def)).join('')}</div></div>`;
}
function home2CardRow(slug, company, def){
  return `<div class="fld" style="margin-bottom:10px;display:flex;gap:10px;align-items:center"><label style="flex:none;width:150px;margin:0"><b>${esc(company)}</b><div class="hint" style="margin:0"><code>${esc(slug)}</code></div></label><input style="flex:1" value="${esc(home2Cards[slug] || '')}" placeholder="${esc(def)}" oninput="home2Cards['${esc(slug)}']=this.value" aria-label="${esc(company)} 사례 카드 문구"></div>`;
}
function home2ReCards(){
  const el = document.getElementById('home2-cards');
  if(el) el.innerHTML = HOME2_CARDS.map(([slug,company,def])=>home2CardRow(slug,company,def)).join('');
}
async function home2SaveCards(){
  const cards = {};
  HOME2_CARDS.forEach(([slug, , def])=>{
    const v = String(home2Cards[slug] || '').trim();
    home2Cards[slug] = v;
    if(v && v !== def) cards[slug] = v;   // 기본 문구와 같으면 저장하지 않는다(기본값 사용)
  });
  const map = home2Base();
  map.cards = cards;
  try{
    await Admin.saveHome2(map);
    home2Cache = map;
    home2ReCards();
    toastA('저장했습니다');
  }catch(e){ toastA(e.message || String(e)); }
}

/* 저장 시 다른 영역의 기존 값을 지우지 않도록 현재 캐시에서 시작한다 */
function home2Base(){
  const c = home2Cache || {};
  return {
    faq: Object.assign({}, (c.faq && typeof c.faq === 'object') ? c.faq : {}),
    cards: Object.assign({}, (c.cards && typeof c.cards === 'object') ? c.cards : {}),
  };
}
