// 메이크노브 오버레이: 히어로 하단 모션
// 리캐치 지구본(3D·아크·라벨·인물)을 숨기고, 파란 글로우 위로
// "베트남 바이어 반응 카드"가 아래에서 하나씩 올라오는 모션으로 교체
(function () {
  var CARDS = [
    { where: '호치민 · 화장품 유통사', msg: '샘플을 먼저 받아볼 수 있을까요?', item: '스킨케어', tag: '샘플 요청' },
    { where: '하노이 · 가전 수입사', msg: 'MOQ와 공급 단가를 알려주세요', item: '주방가전', tag: '가격 문의' },
    { where: '다낭 · 농업 법인', msg: '현지 설치 사례가 있나요?', item: '스마트팜', tag: '미팅 요청' },
    { where: '하이퐁 · 산업자재 도매', msg: '카탈로그를 보내주세요', item: '유압부품', tag: '자료 요청' },
    { where: '빈즈엉 · 물류센터', msg: '공장에서 데모가 가능한가요?', item: '운송로봇', tag: '미팅 요청' },
    { where: '호치민 · 온라인 셀러', msg: '베트남 유통 조건이 궁금합니다', item: '스킨케어', tag: '유통 문의' },
    { where: '하노이 · 백화점 바이어', msg: '온라인 미팅 일정을 잡고 싶어요', item: '주방가전', tag: '미팅 요청' },
    { where: '박닌 · 제조 공장', msg: '견적서를 받아볼 수 있을까요?', item: '유압부품', tag: '견적 요청' }
  ];

  var CSS = [
    '.mk-hide{visibility:hidden!important}',
    // 11/25 리캐치 3D 지구본(WebGL): visibility만으론 실제 크롬에서 캔버스가 다시 보여서 아예 뺌
    '.framer-mio5gj-container,.framer-mio5gj-container canvas{display:none!important}',
    '.framer-1u4zj14{display:none!important}',  // 히어로 3번째 줄(두 줄로 합침, 11/21)
    '.mk-stage{position:absolute;left:0;right:0;bottom:0;height:260px;pointer-events:none;z-index:2;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif}',
    '.mk-pill{position:absolute;left:50%;top:6px;transform:translateX(-50%);display:flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);color:rgba(255,255,255,.75);font-size:13px;font-weight:600;letter-spacing:-.02em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}',
    '.mk-live{width:7px;height:7px;border-radius:50%;background:#5CE1A0;box-shadow:0 0 0 0 rgba(92,225,160,.6);animation:mkLive 1.8s infinite}',
    '@keyframes mkLive{0%{box-shadow:0 0 0 0 rgba(92,225,160,.55)}70%{box-shadow:0 0 0 9px rgba(92,225,160,0)}100%{box-shadow:0 0 0 0 rgba(92,225,160,0)}}',
    '.mk-card{position:absolute;bottom:-10px;width:262px;margin-left:-131px;padding:14px 16px 13px;border-radius:16px;background:rgba(18,24,40,.62);border:1px solid rgba(255,255,255,.13);box-shadow:0 10px 30px rgba(0,0,0,.35);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);opacity:0;animation:mkRise 9s cubic-bezier(.22,.7,.3,1) forwards}',
    '.mk-where{font-size:12px;font-weight:500;color:rgba(255,255,255,.55);letter-spacing:-.02em}',
    '.mk-msg{margin-top:6px;font-size:15px;font-weight:600;line-height:1.4;color:#fff;letter-spacing:-.03em}',
    '.mk-row{margin-top:10px;display:flex;gap:6px}',
    '.mk-item,.mk-tag{font-size:11.5px;font-weight:600;padding:4px 9px;border-radius:999px;letter-spacing:-.02em}',
    '.mk-item{color:rgba(255,255,255,.8);background:rgba(255,255,255,.08)}',
    '.mk-tag{color:#9FDcff;background:rgba(127,211,255,.14)}',
    '@keyframes mkRise{0%{opacity:0;transform:translateY(40px) scale(.96)}12%{opacity:1;transform:translateY(0) scale(1)}72%{opacity:1;transform:translateY(-80px) scale(1)}100%{opacity:0;transform:translateY(-120px) scale(.98)}}'
  ].join('\n');



  // 11/22 사용자: 히어로 메인 카피와 서브 카피 사이에 3D 박스 모션 (MAKENOV AI 블록의 박스와 같은 모양, 작게)
  var CUBE_CSS = [
    '.mk-hcube{display:flex;justify-content:center;align-items:center;height:190px;perspective:900px;margin:10px 0 6px}',
    '.mk-hcube .c{position:relative;width:110px;height:110px;transform-style:preserve-3d;animation:mkHSpin 12s linear infinite}',
    '@keyframes mkHSpin{from{transform:rotateX(-22deg) rotateY(0)}to{transform:rotateX(-22deg) rotateY(360deg)}}',
    '.mk-hcube .f{position:absolute;inset:0;border-radius:12px;background:linear-gradient(150deg,#4fe0bd 0%,#2bb594 40%,#0a3d8f 100%);border:1px solid rgba(255,255,255,.4);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 18px rgba(255,255,255,.18);backface-visibility:hidden}',
    '.mk-hcube .f img{width:58%;height:auto}',
    '.mk-hcube .f1{transform:translateZ(55px)}.mk-hcube .f2{transform:rotateY(180deg) translateZ(55px)}.mk-hcube .f3{transform:rotateY(90deg) translateZ(55px)}',
    '.mk-hcube .f4{transform:rotateY(-90deg) translateZ(55px)}.mk-hcube .f5{transform:rotateX(90deg) translateZ(55px)}.mk-hcube .f6{transform:rotateX(-90deg) translateZ(55px)}',
    '.mk-hcube .g{position:absolute;width:170px;height:26px;margin-top:160px;border-radius:50%;background:radial-gradient(closest-side,rgba(63,208,172,.5),transparent);filter:blur(5px)}',
    // 11/22 사용자: 히어로가 한 화면에 다 보이게 — 위 여백을 화면 높이에 맞춰 줄이고(190px→최소 96px), 낮은 화면에선 박스도 작게
    '@media (min-width:641px){.framer-17mvusf .framer-1euulhz{top:clamp(96px,14vh,190px)!important}}',
    '@media (min-width:641px) and (max-height:820px){.mk-hcube{height:150px;margin:4px 0 2px}.mk-hcube .c{width:88px;height:88px}.mk-hcube .f1{transform:translateZ(44px)}.mk-hcube .f2{transform:rotateY(180deg) translateZ(44px)}.mk-hcube .f3{transform:rotateY(90deg) translateZ(44px)}.mk-hcube .f4{transform:rotateY(-90deg) translateZ(44px)}.mk-hcube .f5{transform:rotateX(90deg) translateZ(44px)}.mk-hcube .f6{transform:rotateX(-90deg) translateZ(44px)}.mk-hcube .g{width:140px;margin-top:128px}}',
    '@media (max-width:640px){.mk-hcube{height:140px}.mk-hcube .c{width:80px;height:80px}.mk-hcube .f1{transform:translateZ(40px)}.mk-hcube .f2{transform:rotateY(180deg) translateZ(40px)}.mk-hcube .f3{transform:rotateY(90deg) translateZ(40px)}.mk-hcube .f4{transform:rotateY(-90deg) translateZ(40px)}.mk-hcube .f5{transform:rotateX(90deg) translateZ(40px)}.mk-hcube .f6{transform:rotateX(-90deg) translateZ(40px)}.mk-hcube .g{width:130px;margin-top:118px}}'
  ].join(String.fromCharCode(10));
  function heroCube() {
    var head = document.querySelector('.framer-17mvusf .framer-gr29uu');   // 메인 카피 묶음
    if (!head || head.parentElement.querySelector(':scope > .mk-hcube')) return false;
    if (!document.getElementById('mk-hcube-css')) { var st = document.createElement('style'); st.id = 'mk-hcube-css'; st.textContent = CUBE_CSS; document.head.appendChild(st); }
    var d = document.createElement('div');
    d.className = 'mk-hcube';
    d.innerHTML = '<div class="c">' + [1, 2, 3, 4, 5, 6].map(function (k) { return '<div class="f f' + k + '"><img src="/_mk/m-white.png" alt=""></div>'; }).join('') + '</div><div class="g"></div>';
    head.parentElement.insertBefore(d, head.nextSibling);
    return true;
  }

  function shrinkHero(wrap) {
    var hero = wrap.closest('[data-framer-name="Hero"]');
    var spacer = wrap.parentElement;               // framer-1vk6ee1 (지구본 자리, 히어로 높이를 결정)
    if (!hero || !spacer) return;
    var cta = Array.prototype.filter.call(hero.querySelectorAll('a'), function (a) {
      return a.textContent.indexOf('상담 신청') >= 0 && a.getBoundingClientRect().height > 0;
    }).sort(function (a, b) { return b.getBoundingClientRect().bottom - a.getBoundingClientRect().bottom; })[0];
    if (!cta) return;
    var gap = innerWidth < 640 ? 90 : 140;
    // 히어로는 CSS로 높이가 고정(874px 등)이라 히어로 높이를 직접 줄인다. 글자 블록은 위치 고정이라 버튼 위치는 그대로
    var h = Math.round(cta.getBoundingClientRect().bottom - hero.getBoundingClientRect().top + gap);
    if (h < 300) return;
    if (hero.style.height === h + 'px') return;
    hero.style.setProperty('height', h + 'px', 'important');
  }
  addEventListener('resize', function () { var w = document.querySelector('[data-framer-name="Globe Wrap"]'); if (w) { var hh = w.closest('[data-framer-name="Hero"]'); if (hh) hh.style.height = ''; shrinkHero(w); } });

  var started = false, idx = 0, lane = 0;

  function injectCss() {
    if (document.getElementById('mk-motion-css')) return;
    var st = document.createElement('style');
    st.id = 'mk-motion-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function hideRecatchGlobe(wrap) {
    var g = wrap.querySelector('[data-framer-name="Group 1471"]');
    if (g) g.classList.add('mk-hide');
    var globe = wrap.querySelector('[class*="-container"]');
    if (globe && globe.parentElement === wrap) globe.classList.add('mk-hide');
  }

  function spawn(stage) {
    var w = stage.clientWidth;
    var lanes = w < 640 ? [0.5] : [0.2, 0.5, 0.8];
    var x = lanes[lane % lanes.length];
    lane++;
    var c = CARDS[idx % CARDS.length];
    idx++;
    var card = document.createElement('div');
    card.className = 'mk-card';
    card.style.left = (x * 100) + '%';
    card.innerHTML =
      '<div class="mk-where">' + c.where + '</div>' +
      '<div class="mk-msg">“' + c.msg + '”</div>' +
      '<div class="mk-row"><span class="mk-item">' + c.item + '</span><span class="mk-tag">' + c.tag + '</span></div>';
    card.addEventListener('animationend', function () { card.remove(); });
    stage.appendChild(card);
  }

  function apply() {
    var wrap = document.querySelector('[data-framer-name="Globe Wrap"]');
    if (!wrap) return;
    injectCss();
    hideRecatchGlobe(wrap);
    // 11/21 사용자 지시로 반응 카드 모션 삭제 (리캐치 지구본은 계속 숨김, 파란 글로우만 남김)
    // 빈 공간 줄이기: 지구본 자리(높이를 정하는 요소)를 버튼 아래 여백만큼으로 축소
    if (heroCube()) { var hh = wrap.closest('[data-framer-name="Hero"]'); if (hh) hh.style.height = ''; }
    shrinkHero(wrap);
    return;
    if (wrap.querySelector('.mk-stage')) return;
    var stage = document.createElement('div');
    stage.className = 'mk-stage';
    stage.innerHTML = '<div class="mk-pill"><span class="mk-live"></span>베트남 바이어 반응</div>';
    wrap.appendChild(stage);
    // 카드 영역을 히어로 버튼 바로 아래부터 잡기 (모바일에서 화면 밖으로 밀리지 않게)
    function layout() {
      var cta = Array.prototype.slice.call(wrap.parentElement.parentElement.querySelectorAll('a'))
        .filter(function (a) { return a.textContent.indexOf('상담 신청') >= 0 && a.getBoundingClientRect().height > 0; })
        .sort(function (a, b) { return b.getBoundingClientRect().top - a.getBoundingClientRect().top; })[0];
      if (!cta) return;
      var top = cta.getBoundingClientRect().bottom - wrap.getBoundingClientRect().top + 24;
      stage.style.top = top + 'px';
      stage.style.bottom = 'auto';
    }
    layout();
    setTimeout(layout, 1500);
    window.addEventListener('resize', layout);
    if (!started) {
      started = true;
      setTimeout(function loop() {
        var s = document.querySelector('.mk-stage');
        if (s && !document.hidden) spawn(s);
        setTimeout(loop, 3200);
      }, 400);
    }
  }

  var tries = 0;
  var timer = setInterval(function () { apply(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
})();
