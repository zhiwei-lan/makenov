// 메이크노브 진행 프로세스 섹션 (11/22 사용자 정의)
// "신청하면 사전 미팅 → 시장조사 → 자료 현지화 → 1차 바이어 모집 → 담당자에게 전달 (12/20 유료 전환으로 계약 단계·무료 구간 표시 삭제)
//  → 2차 바이어 모집 → 미팅 → 사후 진행"
// 위치: How We Work(.mk-steps, order 4) 바로 아래. 다른 세션의 steps.js 고정 스크롤과 분리하려고 별도 파일
(function () {
  var STEPS = [
    ['신청', '상담을 신청합니다'],
    ['사전 미팅', '제품과 목표, 현재 상황을 함께 확인합니다'],
    ['시장조사', 'MAKENOV AI로 베트남 시장과 경쟁 제품을 조사합니다'],
    ['자료 현지화', '베트남어 상세페이지와 영업자료를 만듭니다'],
    ['1차 바이어 모집', '관심 있는 베트남 바이어의 반응을 모읍니다'],
    ['결과 전달', '모집된 바이어 목록을 담당자에게 보내드립니다'],
    ['2차 바이어 모집', '바이어풀과 콘텐츠로 문의를 넓힙니다'],
    ['미팅', '통역과 회의록을 붙여 온라인·현지 미팅을 연결합니다'],
    ['사후 관리', '후속 연락, 샘플, 조건 조율까지 챙깁니다']
  ];

  var TURN = 4;   // 12/20: 1~4 = 시장조사(700만), 5 = 바이어 매칭 시작(다이아몬드), 6~9 = 바이어 매칭(월 250만)

  // 11/22 사용자 "복잡해" → 한 줄 타임라인: 가로 선 위 점 10개 + 단계 이름만, 12/20부터 구간 구분 없음
  var CSS = [
    '.framer-O9Wp2>.mk-process{order:9}',
    '.mk-process{position:relative;z-index:3;width:100%;box-sizing:border-box;background:#fff;padding:130px 24px 140px;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.03em;color:#16181c}',
    '.mkp2-in{max-width:1200px;margin:0 auto}',
    '.mkp2-eb{text-align:center;font-size:16px;font-weight:700;color:#2a2d33}',
    '.mkp2-h{margin:14px 0 0;text-align:center;font-size:clamp(30px,4vw,50px);line-height:1.3;font-weight:800;letter-spacing:-.045em}',
    '.mkp2-s{margin:16px 0 0;text-align:center;font-size:17px;color:#6b7078}.mkp2-s b{color:#13a17f}',
    '.mkt{margin-top:72px;display:grid;grid-template-columns:repeat(9,1fr)}',
    '.mkt-ph{grid-row:1;text-align:center;font-size:14px;font-weight:800;padding-bottom:18px}',
    '.mkt-ph{margin:0 8px 30px;padding:11px 0!important;border-radius:999px;font-size:15px}.mkt-ph.f{grid-column:1/5;color:#0d8467;background:#e6f8f3}.mkt-ph.p{grid-column:5/10;color:#1f5fd0;background:#eaf1ff}',
    '.mkt-st{grid-row:2;position:relative;display:flex;flex-direction:column;align-items:center;text-align:center}',
    '.mkt-st:before{content:"";position:absolute;top:13px;left:0;right:0;height:4px;background:#bfeee0}',
    '.mkt-st.s0:before{left:50%;border-radius:4px 0 0 4px}.mkt-st:last-child:before{right:50%}',
    '.mkt-st.c:before{background:linear-gradient(90deg,#bfeee0,#0b2470 50%,#c9dafb)}.mkt-st.p:before{background:#c9dafb}',
    '.mkt-dot{position:relative;z-index:1;width:30px;height:30px;border-radius:50%;background:#fff;border:4px solid #3fd0ac;box-sizing:border-box;transform:scale(.4);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.4),opacity .3s}',
    '.mkt-st.p .mkt-dot{border-color:#5b8cf0}',
    '.mkt-st.c .mkt-dot{width:34px;height:34px;margin-top:-2px;border:0;border-radius:8px;background:#0b2470;transform:rotate(45deg) scale(.4);box-shadow:0 8px 20px rgba(11,36,112,.3)}',
    '.mk-process.on .mkt-dot{transform:scale(1);opacity:1}.mk-process.on .mkt-st.c .mkt-dot{transform:rotate(45deg) scale(1)}',
    '.mkt-st em{margin-top:18px;font-style:normal;font-size:12.5px;font-weight:800;color:#a0a6ae}',
    '.mkt-st b{margin-top:4px;font-size:16px;font-weight:800;line-height:1.35;word-break:keep-all;padding:0 4px}',
    '.mkt-st.c b{color:#0b2470}',
    '@media (max-width:900px){.mkt{grid-template-columns:1fr;margin-top:48px;max-width:360px;margin-left:auto;margin-right:auto}',
    '.mkt-ph{display:none}.mkt-st{grid-row:auto;flex-direction:row;gap:16px;text-align:left;padding:0 0 22px}',
    '.mkt-st:before{top:0;bottom:0;left:13px;right:auto;width:4px;height:auto}.mkt-st.s0:before{top:13px;left:13px}.mkt-st:last-child:before{bottom:auto;height:13px;right:auto}',
    '.mkt-st.c:before{background:#0b2470}.mkt-st em{margin:0;min-width:20px}.mkt-st b{margin:0;padding:0}}',
    '@media (max-width:640px){.mk-process{padding:90px 16px}.mkp2-h{font-size:28px;word-break:keep-all;text-wrap:balance}.mkp2-s{font-size:16px;line-height:1.6;word-break:keep-all;text-wrap:balance}}'
  ].join(String.fromCharCode(10));

  function build() {
    var s = document.createElement('section');
    s.className = 'mk-process';
    s.innerHTML = '<div class="mkp2-in"><div class="mkp2-eb">Process</div>' +
      '<h2 class="mkp2-h">메이크노브는 이렇게 진행됩니다</h2>' +
      '<p class="mkp2-s">시장조사부터 바이어 미팅, 사후&nbsp;관리까지 한 흐름으로 진행합니다.</p>' +
      '<div class="mkt"><div class="mkt-ph f">시장조사</div><div class="mkt-ph p">바이어 매칭</div>' +
      STEPS.map(function (st, i) {
        var cls = (i < TURN ? 'f' : (i === TURN ? 'c' : 'p')) + (i === 0 ? ' s0' : '');
        return '<div class="mkt-st ' + cls + '"><span class="mkt-dot" style="transition-delay:' + (i * 70) + 'ms"></span><em>' + String(i + 1).padStart(2, '0') + '</em><b>' + st[0] + '</b></div>';
      }).join('') + '</div></div>';
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) s.classList.add('on'); });
    }, { threshold: .15 }).observe(s);
    else s.classList.add('on');
    return s;
  }

  function apply() {
    var root = document.querySelector('.framer-O9Wp2');
    if (!root) return;
    if (!document.getElementById('mkp2-css')) { var st = document.createElement('style'); st.id = 'mkp2-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!root.querySelector(':scope > .mk-process')) root.appendChild(build());
  }
  var tries = 0;
  var timer = setInterval(function () { apply(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
})();
