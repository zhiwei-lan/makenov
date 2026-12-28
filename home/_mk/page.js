// 메이크노브 하위 페이지 공통 틀: 헤더(메인과 같은 메뉴)·푸터를 그려 준다 (11/22)
// 사용: <body data-page="pricing"> ... <script src="/_mk/page.js"></script> <script src="/_mk/form.js"></script>
(function () {
  var KR = 'https://kr.makenov.com/';
  // 메인(/ko)의 섹션으로 갈 때는 #go=키 를 붙이면 header.js가 도착 후 그 섹션으로 내려준다
  var MENU = [
    ['서비스', null, [
      ['MAKENOV AI', '/ko/ai/', '시장 적합도 분석 · 진출 가능성 평가'],
      ['바이어 인바운드', '/ko/inbound/', '베트남어 콘텐츠로 바이어 문의 만들기'],
      ['바이어 미팅 지원', '/ko/meeting/', '바이어 확인 · 일정·통역·회의록']
    ]],
    ['진행 사례', '/ko/cases/'],
    ['요금 안내', '/ko/pricing/', 'pricing']
  ];
  var page = document.body.getAttribute('data-page') || '';

  var CSS = [
    ':root{--mk-mint:#3fd0ac;--mk-mint-d:#13a17f;--mk-navy:#0b2470;--mk-bg:#111;--mk-line:rgba(255,255,255,.1)}',
    'html,body{margin:0;background:var(--mk-bg);color:#fff;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.02em;-webkit-font-smoothing:antialiased}',
    'a{color:inherit}',
    '.mkp-hd{position:fixed;top:12px;left:12px;right:12px;z-index:50;display:flex;align-items:center;gap:16px;height:56px;padding:0 14px 0 20px;border-radius:14px;background:rgba(0,0,0,.82);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}',
    '.mkp-hd .logo img{height:24px;display:block}',
    '.mkp-nav{flex:1;display:flex;justify-content:center;gap:4px}',
    '.mkp-nav>a,.mkp-nav .dd>a{display:block;padding:8px 12px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;color:#fff;white-space:nowrap}',
    '.mkp-nav>a:hover,.mkp-nav .dd>a:hover,.mkp-nav a.on{background:rgba(255,255,255,.08)}',
    '.mkp-nav .dd{position:relative}',
    '.mkp-nav .menu{position:absolute;top:calc(100% + 10px);left:50%;transform:translateX(-50%);min-width:300px;padding:8px;border-radius:14px;background:#141414;border:1px solid var(--mk-line);box-shadow:0 16px 40px rgba(0,0,0,.45);display:none}',
    '.mkp-nav .menu:before{content:"";position:absolute;left:0;right:0;top:-12px;height:12px}',
    '.mkp-nav .dd:hover .menu{display:block}',
    '.mkp-nav .menu a{display:block;padding:12px 14px;border-radius:10px;text-decoration:none}',
    '.mkp-nav .menu a:hover{background:rgba(255,255,255,.08)}',
    '.mkp-nav .menu b{display:block;font-size:15px}.mkp-nav .menu small{display:block;margin-top:3px;font-size:12.5px;color:rgba(255,255,255,.5);font-weight:500}',
    '.mkp-btns{display:flex;gap:8px;margin-left:auto}',
    '.mkp-btn{display:inline-flex;align-items:center;height:36px;padding:0 14px;border-radius:9px;font-size:13.5px;font-weight:700;text-decoration:none;border:0;cursor:pointer;font-family:inherit}',
    '.mkp-btn.dark{background:#262626;color:#fff}.mkp-btn.white{background:#fff;color:#111}',
    '.mkp-burger{display:none;width:40px;height:40px;border:0;background:transparent;color:#fff;font-size:22px;cursor:pointer}',
    '.mkp-mnav{display:none;position:fixed;top:76px;left:12px;right:12px;z-index:49;padding:10px 14px 16px;border-radius:14px;background:#000}',
    '.mkp-mnav.on{display:block}',
    '.mkp-mnav h6{margin:12px 6px 6px;font-size:13px;color:rgba(255,255,255,.45)}',
    '.mkp-mnav a{display:block;padding:13px 6px;border-bottom:1px solid rgba(255,255,255,.08);font-size:17px;font-weight:600;text-decoration:none}',
    '.mkp-mnav a.sub{padding-left:20px;font-size:15.5px;color:rgba(255,255,255,.85)}',
    // 밝은 테마 페이지(body data-theme=light, 예: 요금 안내 = rinda 가격 페이지 레이아웃)
    'body[data-theme=light]{background:#f6f8fa;color:#16181c}',
    'body[data-theme=light] .mkp-hd{background:rgba(255,255,255,.92);box-shadow:0 6px 24px rgba(20,30,40,.08)}',
    'body[data-theme=light] .mkp-nav>a,body[data-theme=light] .mkp-nav .dd>a{color:#2a2d33}',
    'body[data-theme=light] .mkp-nav>a:hover,body[data-theme=light] .mkp-nav .dd>a:hover,body[data-theme=light] .mkp-nav a.on{background:#eef1f4}',
    'body[data-theme=light] .mkp-nav .menu{background:#fff;border-color:#e6e9ed}',
    'body[data-theme=light] .mkp-nav .menu b{color:#16181c}body[data-theme=light] .mkp-nav .menu small{color:#7a8089}',
    'body[data-theme=light] .mkp-nav .menu a:hover{background:#f2f4f6}',
    'body[data-theme=light] .mkp-btn.dark{background:#eef1f4;color:#16181c}body[data-theme=light] .mkp-btn.white{background:#0b2470;color:#fff}',
    'body[data-theme=light] .mkp-burger{color:#16181c}',
    // 12/20 모바일 정리: 밝은 페이지 메뉴는 흰 바탕 + 진한 글씨 (검은 바탕에 검은 글씨라 안 보였음)
    'body[data-theme=light] .mkp-mnav{background:#fff;box-shadow:0 18px 44px rgba(20,30,40,.16)}body[data-theme=light] .mkp-mnav h6{color:#8a929c}body[data-theme=light] .mkp-mnav a{color:#16181c;border-color:#eef0f2}body[data-theme=light] .mkp-mnav a.sub{color:#3a3f46}.mkp-mnav a:last-child{border-bottom:0!important}',
    '@media (max-width:760px){body{word-break:keep-all;overflow-wrap:break-word}body h1,body h2,body h3{text-wrap:balance}body p,body li{text-wrap:pretty}body p.s,body .hero p,body .lv .ct p,body .lv .cta p{line-height:1.6;text-wrap:balance}body summary{line-height:1.5}}',
    '@media (max-width:999px){.mkp-nav{display:none}.mkp-burger{display:block}.mkp-hd{gap:8px}.mkp-btns .dark{display:none}}',
    // 푸터 (메인 footer.js와 같은 모양)
    '.mk-foot{width:100%;box-sizing:border-box;background:#1f1f1f;color:rgba(255,255,255,.55);padding:72px 40px 36px;border-radius:20px 20px 0 0;margin-top:120px}',
    '.mk-foot a{text-decoration:none}.mk-foot a:hover{color:#fff}',
    '.mk-foot-in{max-width:1120px;margin:0 auto}',
    '.mk-foot-top{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:40px}',
    '.mk-foot-brand img{height:26px;display:block}.mk-foot-brand p{margin:16px 0 0;font-size:15px;font-weight:600;color:rgba(255,255,255,.85)}',
    '.mk-foot-brand .mail{display:inline-block;margin-top:10px;font-size:14px}',
    '.mk-foot h4{margin:0 0 16px;font-size:14px;color:rgba(255,255,255,.9)}',
    '.mk-foot ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px;font-size:14px}',
    '.mk-foot-bot{margin-top:56px;padding-top:22px;border-top:1px solid var(--mk-line);display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;font-size:13px}',
    '.mk-foot-lang{display:flex;gap:16px}',
    '@media (max-width:760px){.mk-foot{padding:52px 20px 28px}.mk-foot-top{grid-template-columns:1fr 1fr;gap:32px 20px}.mk-foot-brand{grid-column:1/3}}'
  ].join('\n');

  function header() {
    var nav = MENU.map(function (m) {
      if (m[2] && Array.isArray(m[2])) {
        return '<div class="dd"><a href="#" onclick="return false">' + m[0] + ' <span style="font-size:10px;opacity:.6">▾</span></a><div class="menu">' +
          m[2].map(function (s) { return '<a href="' + s[1] + '"><b>' + s[0] + '</b><small>' + s[2] + '</small></a>'; }).join('') + '</div></div>';
      }
      return '<a href="' + m[1] + '"' + (m[2] === page ? ' class="on"' : '') + '>' + m[0] + '</a>';
    }).join('');
    var mnav = MENU.map(function (m) {
      if (m[2] && Array.isArray(m[2])) return '<h6>' + m[0] + '</h6>' + m[2].map(function (s) { return '<a class="sub" href="' + s[1] + '">' + s[0] + '</a>'; }).join('');
      return '<a href="' + m[1] + '">' + m[0] + '</a>';
    }).join('');
    return '<header class="mkp-hd"><a class="logo" href="/ko"><img src="/_mk/' + (document.body.getAttribute('data-theme') === 'light' ? 'logo-color.png' : 'logo-white.png') + '" alt="MAKENOV"></a>' +
      '<nav class="mkp-nav">' + nav + '</nav>' +
      '<div class="mkp-btns"><a class="mkp-btn white" href="#">상담 신청</a></div>' +
      '<button class="mkp-burger" aria-label="메뉴">☰</button></header><nav class="mkp-mnav">' + mnav + '</nav>';
  }

  function footer() {
    // 12/20 사장님: 메인 푸터가 기준 → footer.js COLS 와 항상 같게
    var cols = [
      ['메이크노브', [['제품', KR + 'products.html'], ['공급사', KR + 'companies.html'], ['행사 일정', KR + 'meetings.html'], ['칼럼', KR + 'columns.html']]],
      ['참여하기', [['유통 파트너 가입', KR + 'mypage.html'], ['공급사 등록', KR + 'maker.html']]],
      ['지원', [['고객센터', KR + 'support.html'], ['이용 가이드', KR + 'guide.html'], ['문의하기', KR + 'support.html#ask'], ['사이트맵', KR + 'sitemap.html']]]
    ].map(function (c) {
      return '<div><h4>' + c[0] + '</h4><ul>' + c[1].map(function (l) {
        var ext = l[1].indexOf('http') === 0;
        return '<li><a href="' + l[1] + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + l[0] + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');
    return '<footer class="mk-foot"><div class="mk-foot-in"><div class="mk-foot-top"><div class="mk-foot-brand"><img src="/_mk/logo-white.png" alt="MAKENOV">' +
      '<p>든든한 해외영업 파트너, 메이크노브</p><a class="mail" href="mailto:notice@makenov.com">notice@makenov.com</a></div>' + cols + '</div>' +
      '<div class="mk-foot-bot"><span>© 2026 MAKENOV. All rights reserved.</span><div class="mk-foot-lang"><a href="https://vn.makenov.com/index.html" target="_blank" rel="noopener">Tiếng Việt</a><a href="https://kr.makenov.com/index.html" target="_blank" rel="noopener">한국어</a><a href="https://en.makenov.com/index.html" target="_blank" rel="noopener">English</a></div></div></div></footer>';
  }

  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  document.body.insertAdjacentHTML('afterbegin', header());
  document.body.insertAdjacentHTML('beforeend', footer());
  document.querySelector('.mkp-burger').onclick = function () { document.querySelector('.mkp-mnav').classList.toggle('on') ? this.textContent = '✕' : this.textContent = '☰'; };
})();
