// 메이크노브 메가 메뉴 (11/22, 사용자: messeze.com 처럼 "위 카테고리는 이렇게 내려오게")
// 헤더 상단 메뉴에 마우스를 올리면 헤더 아래로 넓은 패널이 내려온다:
//   왼쪽 = 그라데이션 브랜드 카드, 오른쪽 = 3열(제목 + 회색 설명)
// 메인(/ko, header.js의 .mk-nav)과 하위 페이지(page.js의 .mkp-nav)에서 같이 쓴다. 데스크톱(1000px 이상)만.
(function () {
  var COLS = [
    ['서비스', [
      ['MAKENOV AI', '시장 적합도 분석 · 진출 가능성 평가', '/ko/ai/'],
      ['바이어 인바운드', '베트남어 콘텐츠로 바이어 문의 만들기', '/ko/inbound/'],
      ['바이어 미팅 지원', '바이어 확인 · 일정·통역·회의록', '/ko/meeting/']
    ]],
    ['문의', [
      ['상담 신청', '제품과 목표에 맞는 진행 방법 안내', 'form:eval']
    ], '요금', [
      ['요금 안내', '시장조사 · 바이어 매칭', '/ko/pricing/'],
      ['지원사업·바우처', '수출바우처 · 지자체 지원사업으로 진행', '/ko/pricing/#voucher']
    ]],
    ['사례 · 리소스', [
      ['진행 사례', '베트남 바이어가 먼저 문의한 기업', '/ko/cases/'],
      ['칼럼', '베트남 진출·유통 인사이트', '/ko/column/']
    ]]
  ];

  var CSS = [
    '.mk-mega{position:fixed;left:0;right:0;z-index:2147480000;background:#fff;box-shadow:0 30px 60px rgba(15,23,42,.14);border-top:1px solid #eef0f3;opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .18s,transform .18s,visibility .18s;font-family:"Pretendard Variable","Pretendard",-apple-system,sans-serif;letter-spacing:-.02em}',
    '.mk-mega.on{opacity:1;visibility:visible;transform:none}',
    '.mk-mega:after{content:"";position:absolute;right:0;bottom:0;width:420px;height:300px;background:radial-gradient(closest-side,rgba(39,201,161,.08),transparent);pointer-events:none}',
    '.mkm-in{max-width:1760px;margin:0 auto;padding:40px 72px 44px;display:grid;grid-template-columns:280px repeat(3,1fr);gap:60px}',
    '.mkm-card{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:440px;padding:28px;border-radius:24px;overflow:hidden;color:#fff;background:linear-gradient(160deg,#0b1a4a 0%,#0b2470 35%,#1f5fd0 75%,#27c9a1 120%)}',
    '.mkm-card img{height:24px;width:auto;align-self:flex-start}',
    '.mkm-card p{margin:14px 0 0;font-size:15px;line-height:1.6;font-weight:600;color:rgba(255,255,255,.85)}',
    '.mkm-col h6{margin:4px 0 22px;font-size:13.5px;font-weight:700;color:#8a9099}',
    '.mkm-col h6.mt{margin-top:40px}',
    '.mkm-col a{display:block;margin:0 -12px 10px;padding:10px 12px;border-radius:12px;text-decoration:none;transition:background .15s}',
    '.mkm-col a:hover{background:#f4f6f9}',
    '.mkm-col b{display:block;font-size:17px;font-weight:800;color:#15181d}',
    '.mkm-col small{display:block;margin-top:6px;font-size:13.5px;color:#8a9099;font-weight:500}',
    // 기존 작은 드롭다운은 메가 메뉴로 대체
    '.mk-nav .mk-dd,.mkp-nav .menu{display:none!important}',
    '@media (max-width:999px){.mk-mega{display:none}}'
  ].join('\n');

  function link(it) {
    var t = it[2], ext = t.indexOf('http') === 0, form = t.indexOf('form:') === 0;
    return '<a href="' + (form ? '#' : t) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + (form ? ' data-form="' + t.slice(5) + '"' : '') +
      '><b>' + it[0] + '</b><small>' + it[1] + '</small></a>';
  }
  function build() {
    var m = document.createElement('div');
    m.className = 'mk-mega';
    m.innerHTML = '<div class="mkm-in"><div class="mkm-card"><img src="/_mk/logo-white.png" alt="MAKENOV">' +
      '<p>든든한 해외영업 파트너, 메이크노브</p></div>' +  // 11/25 사용자: 둘째 줄 삭제
      COLS.map(function (c) {
        var h = '<div class="mkm-col"><h6>' + c[0] + '</h6>' + c[1].map(link).join('');
        if (c[2]) h += '<h6 class="mt">' + c[2] + '</h6>' + c[3].map(link).join('');
        return h + '</div>';
      }).join('') + '</div>';
    m.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      var f = a.getAttribute('data-form');
      if (f) { e.preventDefault(); hide(); if (window.mkOpenForm) window.mkOpenForm(f); return; }
      // 지금 페이지가 /ko 이고 #go= 링크면 새로고침 없이 이동 (header.js의 hashchange 처리)
      hide();
    });
    return m;
  }

  var mega = null, bar = null, closeT = null;
  function show() {
    clearTimeout(closeT);
    if (!mega || innerWidth < 1000) return;
    var r = bar.getBoundingClientRect();
    mega.style.top = Math.round(r.bottom) + 'px';
    mega.classList.add('on');
  }
  function hide() { if (mega) mega.classList.remove('on'); }
  function later() { clearTimeout(closeT); closeT = setTimeout(hide, 180); }

  function attach() {
    var nav = document.querySelector('.mk-nav') || document.querySelector('.mkp-nav');
    if (!nav || nav.getAttribute('data-mega')) return;
    nav.setAttribute('data-mega', '1');
    if (!document.getElementById('mk-mega-css')) { var st = document.createElement('style'); st.id = 'mk-mega-css'; st.textContent = CSS; document.head.appendChild(st); }
    // 헤더 바(패널을 붙일 기준) = 메뉴를 감싼 가장 가까운 넓은 막대
    bar = nav.closest('.mkp-hd') || nav.closest('.framer-1g63ryx') || nav.parentElement;
    if (!mega) { mega = build(); document.body.appendChild(mega); }
    Array.prototype.forEach.call(nav.children, function (it) { it.addEventListener('mouseenter', show); it.addEventListener('mouseleave', later); });
    mega.addEventListener('mouseenter', function () { clearTimeout(closeT); });
    mega.addEventListener('mouseleave', later);
    addEventListener('scroll', function () { if (mega.classList.contains('on')) show(); }, { passive: true });
  }

  var tries = 0;
  var timer = setInterval(function () { attach(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(attach).observe(document.documentElement, { childList: true, subtree: true });
})();
