// 메이크노브 오버레이: 헤더 가운데 메뉴를 makenov.com(kr) 메뉴로 교체
// 리캐치 메뉴 6개(드롭다운 4개 포함)는 숨기고 같은 자리에 같은 글꼴로 새 메뉴를 넣는다
(function () {
  var BASE = 'https://kr.makenov.com/';
  // 11/22 카테고리: MAKENOV AI 중심 (한국 기업용). 하위 페이지가 아직 없는 메뉴는 메인의 해당 섹션으로 스크롤
  //   값이 '.'으로 시작하면 페이지 안 섹션 선택자, 아니면 kr.makenov.com 경로
  var MENU = [
    // 11/22 사용자: "MAKENOV AI / 바이어 인바운드 — 이게 서비스로 가는 거지" → 서비스 아래 하위 3개
    // 값: 섹션 선택자 목록('text:제목' = 그 제목으로 이동) 또는 kr.makenov.com 경로. 세 번째 칸이 있으면 하위 메뉴
    ['서비스', null, [
      ['MAKENOV AI', '/ko/ai/', '시장 적합도 분석 · 진출 가능성 평가'],
      ['바이어 인바운드', '/ko/inbound/', '베트남어 콘텐츠로 바이어 문의 만들기'],
      ['바이어 미팅 지원', '/ko/meeting/', '바이어 확인 · 일정·통역·회의록']
    ]],
    ['진행 사례', '/ko/cases/'],
    ['요금 안내', '/ko/pricing/']   // 11/22 전용 페이지
  ];
  var OLD = ['전문가 서비스', 'CRM 솔루션', 'AX 기업 교육', '고객 사례', '가격 안내', '블로그 및 자료'];

  // 리캐치 메뉴 줄이 헤더 변형(상단·스크롤 시 뜨는 바 등)마다 따로 있어서, 푸터를 뺀 모든 곳에서 교체 (11/22)
  function replaceGroup(parent, boxes, sample) {
    if (!parent.querySelector(':scope > .mk-nav')) {
      var cs = getComputedStyle(sample);
      var gap = getComputedStyle(parent).gap || '4px';
      var nav = document.createElement('nav');
      nav.className = 'mk-nav';
      nav.style.cssText = 'display:flex;align-items:center;gap:' + gap + ';';
      var base = 'font-family:' + cs.fontFamily + ';font-size:' + cs.fontSize + ';font-weight:' + cs.fontWeight +
        ';letter-spacing:' + cs.letterSpacing + ';color:' + cs.color + ';text-decoration:none;padding:8px 12px;border-radius:8px;white-space:nowrap;transition:background .2s;cursor:pointer';
      var hover = function (el) { el.onmouseenter = function () { el.style.background = 'rgba(255,255,255,.08)'; }; el.onmouseleave = function () { el.style.background = 'transparent'; }; };
      MENU.forEach(function (m) {
        if (m[2]) {   // 서비스 드롭다운
          var wrap = document.createElement('div');
          wrap.style.cssText = 'position:relative';
          var top = document.createElement('a');
          top.href = '#'; top.innerHTML = m[0] + ' <span style="font-size:10px;opacity:.6;margin-left:2px">▾</span>';
          top.style.cssText = base; hover(top);
          var dd = document.createElement('div');
          dd.className = 'mk-dd';
          dd.style.cssText = 'position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%);min-width:300px;padding:8px;border-radius:14px;background:#141414;border:1px solid rgba(255,255,255,.1);box-shadow:0 16px 40px rgba(0,0,0,.45);display:none;z-index:20';
          // 메뉴와 드롭다운 사이 틈에서 닫히지 않게 투명 다리
          dd.innerHTML = '<span style="position:absolute;left:0;right:0;top:-12px;height:12px"></span>';
          m[2].forEach(function (sub) {
            var it = document.createElement('a');
            it.href = Array.isArray(sub[1]) ? '#' : sub[1];  // 11/25 서비스 상세 페이지가 생겨서 경로도 받음
            it.style.cssText = 'display:block;padding:12px 14px;border-radius:10px;text-decoration:none;font-family:' + cs.fontFamily + ';letter-spacing:-.02em;transition:background .2s';
            it.innerHTML = '<span style="display:block;color:#fff;font-size:15px;font-weight:700">' + sub[0] + '</span><span style="display:block;margin-top:3px;color:rgba(255,255,255,.5);font-size:12.5px;font-weight:500">' + sub[2] + '</span>';
            hover(it);
            if (Array.isArray(sub[1])) it.addEventListener('click', function (ev) { ev.preventDefault(); dd.style.display = 'none'; jump(sub[1]); });
            dd.appendChild(it);
          });
          wrap.onmouseenter = function () { dd.style.display = 'block'; };
          wrap.onmouseleave = function () { dd.style.display = 'none'; };
          top.addEventListener('click', function (ev) { ev.preventDefault(); dd.style.display = dd.style.display === 'block' ? 'none' : 'block'; });
          wrap.appendChild(top); wrap.appendChild(dd); nav.appendChild(wrap);
          return;
        }
        var a = document.createElement('a');
        a.textContent = m[0]; a.style.cssText = base; hover(a);
        if (Array.isArray(m[1])) { a.href = '#'; a.addEventListener('click', function (ev) { ev.preventDefault(); jump(m[1]); }); }
        else if (m[1].charAt(0) === '/') { a.href = m[1]; }
        else { a.href = BASE + m[1]; a.target = '_blank'; a.rel = 'noopener'; }
        nav.appendChild(a);
      });
      parent.insertBefore(nav, boxes[0]);
    }
    boxes.forEach(function (b) { b.style.setProperty('display', 'none', 'important'); });
  }


  // 모바일 햄버거 메뉴 패널: 리캐치 메뉴 목록(CRM 솔루션·전문가 서비스…)을 숨기고 메이크노브 메뉴로 (11/22)
  var PANEL_KEYS = ['CRM 솔루션', '전문가 서비스', '가격 안내', '회사'];
  function cleanStray() {
    Array.prototype.forEach.call(document.querySelectorAll('.mk-mnav'), function (n) {
      var p = n.parentElement;
      if (p && (p.matches('.framer-O9Wp2, body') || p.getBoundingClientRect().height > innerHeight * 1.5)) {
        Array.prototype.forEach.call(p.children, function (c) { if (c !== n && c.style.display === 'none' && c.style.getPropertyPriority('display') === 'important' && !c.closest('.mk-nav')) c.style.removeProperty('display'); });
        n.remove();
      }
    });
  }
  function fixPanel() {
    cleanStray();
    if (innerWidth >= 1000) return;   // 햄버거 패널은 데스크톱에 없음
    var head = Array.prototype.find.call(document.querySelectorAll('p,span,div'), function (e) {
      return e.childElementCount === 0 && e.textContent.trim() === 'CRM 솔루션' &&
        !e.closest('.framer-1nexl90-container') && !e.closest('.mk-foot') && !e.closest('.mk-nav') && e.getBoundingClientRect().height > 0;
    });
    if (!head) return;
    // 메뉴 목록 전체를 감싸는 요소: 위 제목 4개를 모두 포함하는 가장 가까운 조상
    var box = head.parentElement, lv = 0;
    while (box && lv++ < 6 && !PANEL_KEYS.every(function (k) { return box.textContent.indexOf(k) >= 0; })) box = box.parentElement;
    // 안전장치(11/22 다른 세션 지적): 데스크톱에선 메인 래퍼(.framer-O9Wp2)까지 올라가 목록이 페이지 맨 위에 붙었음
    //  → 햄버거 패널 안(화면 높이 1.5배 이하, 헤더 바·메인 래퍼 아님)일 때만 교체
    if (!box || lv > 6 || box.matches('.framer-O9Wp2, body, html') || box.querySelector('.framer-17mvusf, .framer-1g63ryx') ||
        box.getBoundingClientRect().height > innerHeight * 1.5) return;
    if (box.querySelector(':scope > .mk-mnav')) return;
    Array.prototype.forEach.call(box.children, function (c) { if (!c.classList.contains('mk-mnav')) c.style.setProperty('display', 'none', 'important'); });
    var nav = document.createElement('nav');
    nav.className = 'mk-mnav';
    nav.style.cssText = 'display:flex;flex-direction:column;gap:4px;padding:8px 4px;width:100%;box-sizing:border-box';
    var closePanel = function () {
      var x = Array.prototype.find.call(document.querySelectorAll('[data-framer-name]'), function (e) { return /close|닫기|X/i.test(e.getAttribute('data-framer-name')) && e.getBoundingClientRect().height > 0; });
      if (x) x.click();
    };
    var item = function (label, target, sub) {
      var a = document.createElement('a');
      a.textContent = label;
      a.style.cssText = 'display:block;padding:' + (sub ? '11px 8px 11px 22px' : '14px 8px') + ';font-family:Pretendard,sans-serif;font-size:' + (sub ? '16px' : '18px') +
        ';font-weight:600;letter-spacing:-.02em;color:' + (sub ? 'rgba(255,255,255,.85)' : '#fff') + ';text-decoration:none;border-bottom:1px solid rgba(255,255,255,.08)';
      a.href = Array.isArray(target) ? '#' : (target.charAt(0) === '/' ? target : BASE + target);
      a.addEventListener('click', function (ev) {
        if (!Array.isArray(target)) return;
        ev.preventDefault(); closePanel(); setTimeout(function () { jump(target); }, 250);
      });
      return a;
    };
    MENU.forEach(function (m) {
      if (m[2]) {
        var h = document.createElement('div');
        h.textContent = m[0];
        h.style.cssText = 'padding:16px 8px 6px;font-family:Pretendard,sans-serif;font-size:13px;font-weight:700;color:rgba(255,255,255,.45);letter-spacing:-.01em';
        nav.appendChild(h);
        m[2].forEach(function (sub) { nav.appendChild(item(sub[0], sub[1], true)); });
      } else nav.appendChild(item(m[0], m[1], false));
    });
    box.appendChild(nav);
  }
  function jump(list) {
    // 'step:N' = 기술 소개 섹션(.mk-steps, steps.js)의 N번째 탭을 열고 그 섹션으로 이동
    var st = list.filter(function (q) { return q.indexOf('step:') === 0; })[0];
    var sec = document.querySelector('.mk-steps');
    if (st && sec && window.mkStepsShow) { window.mkStepsShow(+st.slice(5)); list = ['.mk-steps']; }
    var t = list.map(function (q) {
      if (q.indexOf('text:') === 0) { var k = q.slice(5); return Array.prototype.find.call(document.querySelectorAll('h1,h2,h3,h4,p'), function (e) { return e.textContent.trim() === k && !e.closest('.mk-nav'); }); }
      return document.querySelector(q);
    }).filter(function (e) { return e && e.getBoundingClientRect().height > 0; })[0];
    if (!t) return;
    var y = Math.round(t.getBoundingClientRect().top + scrollY - 80), y0 = scrollY;
    window.scrollTo({ top: y, behavior: 'smooth' });
    setTimeout(function () { if (Math.abs(scrollY - y0) < 2) window.scrollTo(0, y); }, 600);
  }


  // 11/22 사용자: "로그인 없어야 해" → 헤더(모든 변형)의 로그인 버튼 숨김
  function hideLogin() {
    Array.prototype.forEach.call(document.querySelectorAll('.framer-1g63ryx a, .framer-1g63ryx [data-framer-name]'), function (a) {
      if (a.textContent.trim() === '로그인' && a.childElementCount < 6) {
        var box = a.closest('[class*="-container"]') || a;
        if (box.closest('.framer-1g63ryx') && box.textContent.trim() === '로그인') box.style.setProperty('display', 'none', 'important');
      }
    });
  }

  function apply() {
    hideLogin();
    fixPanel();
    var leaves = Array.prototype.filter.call(document.querySelectorAll('p,span'), function (e) {
      return e.childElementCount === 0 && OLD.indexOf(e.textContent.trim()) >= 0 &&
        !e.closest('.mk-nav') && !e.closest('.framer-1nexl90-container') && !e.closest('.mk-foot');
    });
    var groups = new Map();
    leaves.forEach(function (p) {
      var c = p.closest('[class*="-container"]');
      if (!c || !c.parentElement || c.style.display === 'none') return;
      var g = groups.get(c.parentElement);
      if (!g) { g = { boxes: [], sample: p }; groups.set(c.parentElement, g); }
      if (g.boxes.indexOf(c) < 0) g.boxes.push(c);
    });
    groups.forEach(function (g, parent) { if (g.boxes.length >= 3) replaceGroup(parent, g.boxes, g.sample); });
  }

  // 리캐치 '아테나는 해외 고객을 만나는 방식을 다시 설계합니다' + 단계 섹션 삭제 (사용자 지시 11/21)
  var DEL = [/* 다이얼 섹션은 11/22 기술 소개로 되살림 */ 'framer-tsz1qd', 'framer-a8pvj6'];  // a8pvj6 = B2B End-to-end 섹션(11/21 삭제)  // tsz1qd = 누적 투자 130억원 섹션(11/21 삭제)
  if (!document.getElementById('mk-del-css')) {
    var st = document.createElement('style'); st.id = 'mk-del-css';
    st.textContent = DEL.map(function (c) { return '.framer-O9Wp2>.' + c; }).join(',') + '{display:none!important}' +
      '.framer-dvl7ij>.framer-18irwvz{display:none!important}';  // 11/22 마지막 CTA 아래 리캐치 점선 지구본(Frame 26) 삭제(사용자)
    document.head.appendChild(st);
  }


  // 하위 페이지(page.js)에서 /ko#go=키 로 들어오면 해당 섹션으로 이동
  var GO = { ai: ['step:0'], inbound: ['step:1'], meeting: ['step:2'], cases: ['.mk-biz'], faq: ['.mk-faq'] };
  var goKey = (location.hash.match(/^#go=(\w+)/) || [])[1];
  if (goKey && GO[goKey]) setTimeout(function () { jump(GO[goKey]); }, 2500);
  // 같은 페이지에서 #go= 링크(메가 메뉴 등)를 누르면 새로고침 없이 이동
  addEventListener('hashchange', function () {
    var k = (location.hash.match(/^#go=(\w+)/) || [])[1];
    if (k && GO[k]) jump(GO[k]);
  });


  // 11/22 사용자: "로고 너무 작다" → 헤더 로고(리캐치 자리 이미지 q34N8…, 높이 14px)를 1.6배로, 왼쪽 기준
  if (!document.getElementById('mk-logo-css')) {
    var lc = document.createElement('style'); lc.id = 'mk-logo-css';
    lc.textContent = '@media (min-width:1000px){.framer-1g63ryx img[src*="q34N8hDGnGX6TfoxziKNNoTNgQ"]{scale:1.6;transform-origin:left center}' +
      '.framer-1g63ryx [data-framer-background-image-wrapper]:has(img[src*="q34N8hDGnGX6TfoxziKNNoTNgQ"]){overflow:visible!important}}';  // 모바일은 원래 크기로 충분(로그인 버튼과 겹침)
    document.head.appendChild(lc);
  }

  // 12/20 모바일 정리(메인): 히어로 줄 좌우 여백, 설명 줄 그림 축소, 낱말 중간 줄바꿈 방지
  if (!document.getElementById('mk-mob-css')) {
    var mc = document.createElement('style'); mc.id = 'mk-mob-css';
    mc.textContent = '@media (max-width:640px){' +
      '.framer-O9Wp2 .framer-text{word-break:keep-all!important;overflow-wrap:break-word}' +
      '.framer-O9Wp2 h2.framer-text,.framer-O9Wp2 h3.framer-text{text-wrap-style:balance}.framer-O9Wp2 p.framer-text{text-wrap-style:pretty}' +
      '.framer-gr29uu .framer-text{font-size:22px!important}' +
      '.framer-1svu77l{scale:1.03}.framer-1svu77l,.framer-1vk6ee1{-webkit-mask-image:linear-gradient(#000 60%,transparent);mask-image:linear-gradient(#000 60%,transparent)}' +
      '.framer-nsbewz>div>:first-child,.framer-kvawkg>div>:first-child{zoom:.72}' +
      '.framer-nsbewz>div>:last-child,.framer-kvawkg>div>:last-child{flex:1 1 0!important;width:auto!important;min-width:0}' +
      '.framer-6aub1r .framer-text{font-size:26px!important}' +
      '.framer-1g63ryx img[src*="q34N8hDGnGX6TfoxziKNNoTNgQ"]{scale:1.3;transform-origin:left center}' +
      '.framer-1g63ryx [data-framer-background-image-wrapper]:has(img[src*="q34N8hDGnGX6TfoxziKNNoTNgQ"]){overflow:visible!important}}';
    document.head.appendChild(mc);
  }

  // 12/20 모바일: 메뉴를 열면 뒤 화면을 가리고, 패널은 메뉴 길이만큼만. 리본+카드 3장은 겹쳐서 세로로 순서대로
  if (!document.getElementById('mk-mob2-css')) {
    var m2 = document.createElement('style'); m2.id = 'mk-mob2-css';
    m2.textContent = '@media (max-width:999px){' +
      '.framer-1g63ryx [data-framer-name="Mobile open"]{height:auto!important;padding-bottom:14px!important}' +
      '.framer-1g63ryx:has([data-framer-name="Mobile open"])::before{content:"";position:absolute;top:0;left:0;width:100vw;height:100vh;z-index:-1;background:#0a0c10}' +
      '.framer-1g63ryx [data-framer-name="Mobile open"] .framer-cxewr4{height:auto!important}' +
      '.framer-1g63ryx .framer-1tawd0e>*{background-color:#fff!important}}' +
      '@media (max-width:809px){.framer-1eibjx8{height:auto!important;padding-bottom:72px!important}' +
      '.framer-1eibjx8 .framer-141het8{left:auto!important;width:100%!important;height:auto!important;display:flex!important;flex-direction:column;align-items:center;gap:14px;padding:40px 20px 0;box-sizing:border-box;transform:none!important}' +
      '.framer-1eibjx8 .framer-141het8>:not(.framer-13l1xqf):not(.framer-1wtk5ar):not(.framer-1xqtx6b){display:none!important}' +
      '.framer-1eibjx8 .framer-141het8>.framer-13l1xqf,.framer-1eibjx8 .framer-141het8>.framer-1xqtx6b,.framer-1eibjx8 .framer-141het8>.framer-1wtk5ar{position:relative!important;inset:auto!important;translate:none!important;scale:1!important;width:100%!important;max-width:420px;height:auto!important;animation:none!important}' +
      '.framer-1eibjx8 .framer-1wtk5ar{order:1}.framer-1eibjx8 .framer-13l1xqf{order:2}.framer-1eibjx8 .framer-1xqtx6b{order:3}' +
      '.framer-1eibjx8 .framer-141het8 p.framer-text{font-size:17px!important;font-family:Pretendard,sans-serif!important;font-weight:600!important;letter-spacing:-.02em!important}' +
      '.framer-1eibjx8 .framer-md96ms,.framer-1eibjx8 .framer-1ifla3p,.framer-1eibjx8 .framer-d34kq0{height:176px!important}' +
      '.framer-1eibjx8 .framer-1js6ze4{inset:0!important;width:100%!important;height:100%!important;transform:none!important}' +
      '.framer-1eibjx8 .framer-1rkmb4o{left:-33%!important;top:-63%!important;right:auto!important;bottom:auto!important;width:185%!important;height:234%!important;transform:none!important}}';
    document.head.appendChild(m2);
  }

  var tries = 0;
  var timer = setInterval(function () { apply(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
})();
