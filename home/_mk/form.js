// 메이크노브 오버레이: 리캐치(Athena) 문의 폼을 걷어내고 메이크노브 폼으로 교체 (11/22)
// '상담 신청' → 상담 신청 폼 / '소개서 다운받기' → 소개서 받기 폼
// 아직 받을 곳(서버·시트)이 연결되지 않아 제출하면 완료 화면만 보여준다
(function () {
  var NAVY = '#0b2470';

  var CSS = [
    '[data-framer-name*="도입문의 폼"],[data-framer-name*="도입문의폼"]{display:none!important}',
    '.mkf-dim{position:fixed;inset:0;z-index:2147483000;background:rgba(10,14,22,.55);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .2s}',
    '.mkf-dim.on{opacity:1}',
    // 12/20 사용자 C안 선택: 위 색 띠 제목 + 번호 질문 한 줄에 하나 + 버튼 하단 고정 (초안 _mk/draft/form-c.html)
    '.mkf{position:relative;width:100%;max-width:600px;height:min(820px,calc(100vh - 48px));height:min(820px,calc(100dvh - 48px));display:flex;flex-direction:column;border-radius:20px;overflow:hidden;background:#fff;box-sizing:border-box;margin:0;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.02em;color:#16181c;word-break:keep-all;text-align:left;box-shadow:0 30px 80px rgba(0,0,0,.35)}',
    '.mkf.short{height:auto;max-height:calc(100vh - 48px);max-height:calc(100dvh - 48px)}',
    '.mkf *{box-sizing:border-box}',
    '.mkf-x{position:absolute;z-index:5;top:16px;right:16px;width:40px;height:40px;padding:0;border:0;background:transparent;color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;border-radius:8px}',
    '.mkf-x:hover{background:rgba(255,255,255,.14)}',
    '.mkf .h{flex:none;padding:34px 40px 30px;text-align:center;color:#fff;background:linear-gradient(100deg,#0b2470 0,#1f5fd0 70%,#27a9a8 130%)}',
    '.mkf .h img{height:22px;width:auto;display:block;margin:0 auto 16px}',
    '.mkf .h h3{margin:0;font-size:27px;line-height:1.35;font-weight:800;letter-spacing:-.04em;color:#fff}',
    '.mkf .h p{margin:8px 0 0;font-size:15px;line-height:1.6;color:rgba(255,255,255,.82);text-wrap:balance}',
    '.mkf .b{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:30px 40px 24px}',
    '.mkf ol{margin:0;padding:0;list-style:none;display:grid;gap:26px}.mkf li{margin:0;padding:0}',
    '.mkf .t{display:block;margin:0 0 10px;font-size:16.5px;line-height:1.4;font-weight:700}',
    '.mkf .t em{font-style:normal;margin-right:6px;color:#1f5fd0}.mkf .t i{font-style:normal;color:#e5484d;margin-left:3px}.mkf .t small{margin-left:6px;font-size:13.5px;font-weight:500;color:#737b86}',
    '.mkf input,.mkf select,.mkf textarea{width:100%;min-width:0;height:50px;margin:0;padding:0 16px;border:1px solid #cfd5dd;border-radius:8px;background-color:#fff;font:inherit;font-size:16px;letter-spacing:inherit;color:#16181c;outline:none;appearance:none;-webkit-appearance:none}',
    '.mkf textarea{display:block;height:96px;padding:13px 16px;line-height:1.5;resize:none}',
    '.mkf ::placeholder{color:#8f97a3;opacity:1}.mkf select:invalid{color:#8f97a3}.mkf option{color:#16181c}',
    '.mkf select{padding-right:34px;background-repeat:no-repeat;background-position:right 14px center;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'12\' height=\'8\' fill=\'none\' stroke=\'%236b7280\' stroke-width=\'1.6\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M1.5 1.5L6 6l4.5-4.5\'/%3E%3C/svg%3E")}',
    '.mkf input:focus,.mkf select:focus,.mkf textarea:focus{border-color:#1f5fd0}.mkf .bad{border-color:#e5484d!important}',
    '.mkf .row{display:grid;grid-template-columns:92px minmax(0,1fr);gap:8px}',
    '.mkf .seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.mkf .seg label{position:relative;display:block;margin:0;cursor:pointer}',
    '.mkf .seg input{position:absolute;opacity:0;width:1px;height:1px;padding:0}',
    '.mkf .seg span{display:block;padding:13px 4px;border:1px solid #cfd5dd;border-radius:8px;text-align:center;font-size:15.5px;line-height:1.4;font-weight:600;color:#5b6470}',
    '.mkf .seg input:checked+span{border-color:#1f5fd0;box-shadow:inset 0 0 0 1px #1f5fd0;color:#1547b0;background:#f3f7ff}',
    '.mkf .k{flex:none;padding:16px 40px 26px;border-top:1px solid #e9ecf1;background:#fff}',
    '.mkf .agree{display:flex;align-items:center;gap:9px;margin:0;cursor:pointer;font-size:14px;line-height:1.4;font-weight:500;color:#5b6470}',
    '.mkf .agree input{flex:none;width:18px;height:18px;padding:0;border:1.5px solid #b9c0ca;border-radius:5px;background:#fff center/12px no-repeat}',
    '.mkf .agree input:checked{background-color:' + NAVY + ';border-color:' + NAVY + ';background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 12 12\' fill=\'none\' stroke=\'white\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpath d=\'M2 6.5l2.7 2.7L10 3.5\'/%3E%3C/svg%3E")}',
    '.mkf .err{margin-top:8px;font-size:14px;line-height:1.4;color:#d13438}.mkf .err:empty{display:none}',
    '.mkf .go{display:block;margin:14px 0 0;width:100%;height:54px;padding:0;border:0;border-radius:10px;font:inherit;font-size:16.5px;letter-spacing:inherit;font-weight:700;color:#fff;background:' + NAVY + ';cursor:pointer}.mkf .go:hover{background:#12318f}',
    '.mkf .go:focus-visible,.mkf .agree input:focus-visible,.mkf .seg input:focus-visible+span{outline:2px solid #1f5fd0;outline-offset:2px}.mkf-x:focus-visible{outline:2px solid #fff}',
    '@media (max-width:620px){.mkf-dim{padding:12px}.mkf{height:calc(100vh - 24px);height:calc(100dvh - 24px)}.mkf .h{padding:26px 20px 22px}.mkf .h img{height:19px;margin-bottom:12px}.mkf .h h3{font-size:22px}.mkf .h p{font-size:14.5px}.mkf .b{padding:24px 20px 20px}.mkf .k{padding:14px 20px 18px}.mkf .agree{font-size:13.5px;letter-spacing:-.045em}}'
  ].join('\n');

  var INDUSTRY = ['화장품·뷰티', '식품·건강기능식품', '생활용품·주방', '산업재·부품', '로봇·장비·스마트팜', '의료·헬스케어', '패션·잡화', '기타'];

  var X = '<button type="button" class="mkf-x" aria-label="닫기"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l12 12M16 4L4 16"/></svg></button>';
  function head(title, sub) { return X + '<div class="h"><img src="/_mk/logo-white.png" alt="MAKENOV"><h3>' + title + '</h3><p>' + sub + '</p></div>'; }
  // 질문: [라벨, 필수 여부, 입력칸] → 번호가 자동으로 붙는다
  function body(list) {
    return '<div class="b"><ol>' + list.map(function (q, i) {
      return '<li><div class="t"><em>' + (i + 1) + '.</em>' + q[0] + (q[1] ? '<i>*</i><small>필수</small>' : '') + '</div>' + q[2].replace(/<(input|select|textarea) (?!type="radio"|name="cc")/, '<$1 aria-label="' + q[0] + '" ') + '</li>';
    }).join('') + '</ol></div>';
  }
  function foot(purpose, btn) {
    return '<div class="k"><label class="agree"><input type="checkbox" name="agree" required><span>개인정보 수집·이용(' + purpose + ', 1년 보관)에 동의합니다.</span></label>' +
      '<div class="err" role="alert"></div><button class="go" type="submit">' + btn + '</button></div>';
  }
  var Q_CO = ['회사명', 1, '<input name="company" autocomplete="organization" required>'],
    Q_NAME = ['성함', 1, '<input name="name" autocomplete="name" required>'],
    Q_MAIL = ['업무 메일', 1, '<input name="email" type="email" autocomplete="email" placeholder="name@company.com" required>'];

  function evalForm() {
    return head('베트남 진출 상담 신청', '제품과 목표를 확인하고 맞는 진행 방법을 안내해 드립니다.<br>담당자가 영업일 1~2일 안에 연락드립니다.') + body([
      Q_CO, Q_NAME,
      ['연락처', 1, '<div class="row"><select name="cc" aria-label="국가 번호"><option>+82</option><option>+84</option><option>+66</option><option>기타</option></select><input name="phone" type="tel" aria-label="연락처" placeholder="010-0000-0000" required></div>'],
      Q_MAIL,
      ['업종', 1, '<select name="industry" required><option value="">선택해 주세요</option>' + INDUSTRY.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select>'],
      ['제품명 또는 홈페이지', 0, '<input name="product" placeholder="예: 스킨부스터">'],
      ['베트남 진출 단계', 0, '<div class="seg">' + ['처음 검토', '준비 중', '진행 중'].map(function (x, i) { return '<label><input type="radio" name="stage" value="' + x + '"' + (i === 0 ? ' checked' : '') + '><span>' + x + '</span></label>'; }).join('') + '</div>'],
      ['궁금한 점', 0, '<textarea name="memo" placeholder="자유롭게 적어 주세요"></textarea>']
    ]) + foot('상담 목적', '상담 신청하기');
  }

  function brochureForm() {
    return head('메이크노브 소개서 받기', '진행 방식, 요금, 진행 사례를 담은 소개서를 메일로 보내드립니다.') + body([
      Q_CO, Q_NAME, Q_MAIL, ['연락처', 0, '<input name="phone" type="tel" placeholder="010-0000-0000">']
    ]) + foot('소개서 발송 목적', '소개서 받기');
  }

  function close(dim) { dim.classList.remove('on'); setTimeout(function () { dim.remove(); document.documentElement.style.overflow = ''; }, 200); }

  function open(kind) {
    if (document.querySelector('.mkf-dim')) return;
    if (!document.getElementById('mkf-css')) { var st = document.createElement('style'); st.id = 'mkf-css'; st.textContent = CSS; document.head.appendChild(st); }
    var dim = document.createElement('div'); dim.className = 'mkf-dim';
    dim.innerHTML = '<form class="mkf' + (kind === 'brochure' ? ' short' : '') + '" novalidate>' + (kind === 'brochure' ? brochureForm() : evalForm()) + '</form>';
    document.body.appendChild(dim);
    document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { dim.classList.add('on'); });
    var form = dim.querySelector('form');
    dim.addEventListener('mousedown', function (e) { if (e.target === dim) close(dim); });
    dim.querySelector('.mkf-x').onclick = function () { close(dim); };
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(dim); document.removeEventListener('keydown', esc); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = Array.prototype.find.call(form.querySelectorAll('[required]'), function (el) { return el.type === 'checkbox' ? !el.checked : !el.value.trim(); });
      var mail = form.querySelector('[name=email]');
      form.querySelectorAll('.bad').forEach(function (el) { el.classList.remove('bad'); });
      if (bad) { bad.classList.add('bad'); form.querySelector('.err').textContent = bad.type === 'checkbox' ? '개인정보 수집·이용에 동의해 주세요.' : '필수 항목을 입력해 주세요.'; bad.focus(); return; }
      if (mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail.value)) { form.querySelector('.err').textContent = '메일 주소를 확인해 주세요.'; mail.classList.add('bad'); mail.focus(); return; }
      // 12/22 접수처 = makenov.com 관리자(새 홈페이지 > 상담 접수), cms.js mkSendLead
      var v = function (n) { var el = form.querySelector('[name=' + n + ']' + (n === 'stage' ? ':checked' : '')); return el ? el.value.trim() : ''; };
      var row = { company: v('company'), name: v('name'), email: v('email'), tel: (v('phone') ? (kind === 'brochure' ? '' : v('cc') + ' ') + v('phone') : ''),
        site: v('product'), cat: kind === 'brochure' ? '홈페이지 소개서' : '홈페이지 상담',
        message: [['업종', v('industry')], ['진출 단계', v('stage')], ['궁금한 점', v('memo')], ['접수 페이지', location.pathname]].filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ': ' + x[1]; }).join('\n') };
      var go = form.querySelector('.go'); go.disabled = true; go.textContent = '보내는 중…';
      (window.mkSendLead ? window.mkSendLead(row) : Promise.reject(new Error('no api'))).then(function () { done(); }, function () {
        go.disabled = false; go.textContent = kind === 'brochure' ? '소개서 받기' : '상담 신청하기';
        form.querySelector('.err').textContent = '접수 중 문제가 생겼습니다. 잠시 뒤 다시 시도하거나 notice@makenov.com으로 연락해 주세요.';
      });
    });
    function done() {
      form.classList.add('short');
      form.innerHTML = head(kind === 'brochure' ? '소개서를 보내드릴게요' : '신청이 접수됐습니다',
        kind === 'brochure' ? '입력하신 메일로 메이크노브 소개서를 보내드립니다.' : '담당자가 영업일 1~2일 안에 연락드립니다.') +
        '<div class="k"><button type="button" class="go" style="margin-top:8px">닫기</button></div>';
      form.querySelectorAll('.mkf-x,.go').forEach(function (b) { b.onclick = function () { close(dim); }; });
    }
    setTimeout(function () { var f = form.querySelector('input'); if (f) f.focus(); }, 60);
  }

  // 버튼 클릭을 리캐치 처리보다 먼저(캡처 단계) 가로채기
  // 12/20: 리캐치(Framer) 버튼은 click 이 아니라 pointerdown/Enter 로 옛 문의창을 열어서, 누름 단계부터 막는다
  function kindOf(e) {
    if (!e.target || !e.target.closest || e.target.closest('.mkf-dim,.mk-foot,.mk-nav,.mk-mnav')) return null;
    // 클릭한 곳에서 위로 올라가며 '버튼 글자와 정확히 같은' 요소를 찾는다 (헤더 전체 같은 큰 영역에 반응하던 문제 수정, 11/22)
    // 12/20: X(닫기)·햄버거처럼 상담 버튼과 한 칸에 묶인 다른 요소를 눌렀을 때는 무시한다. 실제 버튼(a/button) 안을 눌렀을 때만 연다
    function inBtn(box) {
      if (box.closest('a,button,[role=button]')) return true;
      var b = box.querySelector('a,button,[role=button]');
      return !b || b.contains(e.target);
    }
    for (var i = 0, el = e.target; el && i < 8; i++, el = el.parentElement) {
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (/^(상담 신청|상담 신청하기|도입문의|도입 문의|문의하기|상담 문의|상담 문의하기)$/.test(t)) return inBtn(el) ? 'eval' : null;
      if (/^(메이크노브 |Athena )?소개서 다운받기$/.test(t)) return inBtn(el) ? 'brochure' : null;
      if (t.length > 40) break;
    }
    return null;
  }
  ['pointerdown', 'mousedown', 'touchstart', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function (e) {
      if (ev === 'keydown' && e.key !== 'Enter') return;
      var kind = kindOf(e);
      if (!kind) return;
      e.stopPropagation(); e.stopImmediatePropagation();
      if (ev === 'keydown') { e.preventDefault(); open(kind); }
    }, { capture: true, passive: ev !== 'keydown' });
  });
  window.addEventListener('click', function (e) {
    var kind = kindOf(e);
    if (!kind) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    open(kind);
  }, true);

  if (!document.getElementById('mkf-css')) { var st = document.createElement('style'); st.id = 'mkf-css'; st.textContent = CSS; document.head.appendChild(st); }

  // 안전망(11/22): 어떤 경로로든 리캐치 Athena 폼이 화면에 뜨면 숨기고 메이크노브 폼을 연다
  function killAthena() {
    var hit = Array.prototype.find.call(document.querySelectorAll('h1,h2,h3,h4,p,div,span'), function (e) {
      return e.childElementCount === 0 && /Athena\s*가 우리 회사에 적합할까요|아테나 컨설턴트가|문의 양식을|불러오고 있어요/.test(e.textContent) && !e.closest('.mkf-dim');
    });
    if (!hit) return;
    // 화면을 덮는 가장 바깥 오버레이(position fixed 조상 또는 framer 포털)를 찾아 숨김
    var box = hit, top = null;
    while (box && box !== document.body) { if (getComputedStyle(box).position === 'fixed' || box.hasAttribute('data-framer-portal-id')) top = box; box = box.parentElement; }
    (top || hit.closest('[data-framer-name]') || hit.parentElement).style.setProperty('display', 'none', 'important');
    document.documentElement.style.overflow = '';
    open('eval');
  }
  if (window.MutationObserver) new MutationObserver(function () { killAthena(); }).observe(document.documentElement, { childList: true, subtree: true });
  window.mkOpenForm = open;
})();
