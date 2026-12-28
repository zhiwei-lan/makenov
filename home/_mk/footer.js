// 메이크노브 오버레이: 리캐치 푸터를 숨기고 메이크노브 푸터로 교체
// 항목은 kr.makenov.com 실제 푸터 기준 (플랫폼 / 참여하기 / 지원, 이메일, 언어, 저작권)
(function () {
  var B = 'https://kr.makenov.com/';
  var COLS = [
    ['메이크노브', [['제품', 'products.html'], ['공급사', 'companies.html'], ['행사 일정', 'meetings.html'], ['칼럼', 'columns.html']]],
    ['참여하기', [['유통 파트너 가입', 'mypage.html'], ['공급사 등록', 'maker.html']]],
    ['지원', [['고객센터', 'support.html'], ['이용 가이드', 'guide.html'], ['문의하기', 'support.html#ask'], ['사이트맵', 'sitemap.html']]]
  ];
  var LANGS = [['Tiếng Việt', 'https://vn.makenov.com/index.html'], ['한국어', 'https://kr.makenov.com/index.html'], ['English', 'https://en.makenov.com/index.html']];

  var CSS = [
    '.mk-foot{width:100%;box-sizing:border-box;background:#1f1f1f;color:rgba(255,255,255,.55);font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.02em;padding:72px 40px 36px;border-radius:20px 20px 0 0}',
    '.mk-foot a{color:inherit;text-decoration:none;transition:color .2s}.mk-foot a:hover{color:#fff}',
    '.mk-foot-in{max-width:1120px;margin:0 auto}',
    '.mk-foot-top{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:40px}',
    '.mk-foot-brand img{height:26px;width:auto;display:block}',
    '.mk-foot-brand p{margin:16px 0 0;font-size:15px;font-weight:600;color:rgba(255,255,255,.85)}',
    '.mk-foot-brand .mail{display:inline-block;margin-top:10px;font-size:14px}',
    '.mk-foot h4{margin:0 0 16px;font-size:14px;font-weight:700;color:rgba(255,255,255,.9)}',
    '.mk-foot ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:11px;font-size:14px}',
    '.mk-foot-bot{margin-top:56px;padding-top:22px;border-top:1px solid rgba(255,255,255,.1);display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-size:13px}',
    '.mk-foot-lang{display:flex;gap:16px}',
    '@media (max-width:760px){.mk-foot{padding:52px 20px 28px}.mk-foot-top{grid-template-columns:1fr 1fr;gap:32px 20px}.mk-foot-brand{grid-column:1/3}}'
  ].join('\n');

  function build() {
    var cols = COLS.map(function (c) {
      return '<div><h4>' + c[0] + '</h4><ul>' + c[1].map(function (l) {
        return '<li><a href="' + B + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');
    var langs = LANGS.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + '</a>'; }).join('');
    return '<div class="mk-foot-in"><div class="mk-foot-top">' +
      '<div class="mk-foot-brand"><img src="/_mk/logo-white.png" alt="MAKENOV"><p>든든한 해외영업 파트너, 메이크노브</p>' +
      '<a class="mail" href="mailto:notice@makenov.com">notice@makenov.com</a></div>' + cols + '</div>' +
      '<div class="mk-foot-bot"><span>© 2026 MAKENOV. All rights reserved.</span><div class="mk-foot-lang">' + langs + '</div></div></div>';
  }

  function apply() {
    var old = document.querySelector('.framer-1nexl90-container');
    if (!old) return;
    if (!document.getElementById('mk-foot-css')) {
      var st = document.createElement('style'); st.id = 'mk-foot-css'; st.textContent = CSS + '\n.framer-1nexl90-container{display:none!important}'; document.head.appendChild(st);
    }
    if (old.parentElement.querySelector(':scope > .mk-foot')) return;
    var f = document.createElement('footer');
    f.className = 'mk-foot';
    f.innerHTML = build();
    old.parentElement.insertBefore(f, old.nextSibling);
  }

  var tries = 0;
  var timer = setInterval(function () { apply(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
})();
