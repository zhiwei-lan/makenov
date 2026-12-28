// 메이크노브 오버레이: 기술 소개 3단계 섹션 (11/22)
// 리캐치 다이얼 레이아웃을 숨기고 같은 자리(order 4)에 넣는다.
// 레이아웃 = medi.soijeong.com 'How We Work' 요소(사용자 지정): 왼쪽 큰 상세 카드(제목·작은 그림 / 설명 문단) + 오른쪽 아이콘 세로 탭(활성 = 그라데이션)
(function () {
  var HIDE = ['framer-1hbiqfw', 'framer-1m9tt1e', 'framer-1q9t115', 'framer-1cvtrda', 'framer-13mkp3h'];
  var ICON = {
    ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16l-6 8v6l-4 2v-8z"/></svg>',
    hu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.8.4 5 2.8 5 5.8"/></svg>',
    mt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M8 15l2.5 2.5L16 13"/></svg>'
  };
  // 11/22 사용자: 탭·카드 제목은 영어 카피만 (한글 병기하니 없어 보임)
  var STEPS = [
    {
      icon: 'ai', tab: ['Market Fit Intelligence', '시장 적합도 분석'], title: 'Market Fit<br>Intelligence',
      paras: [
        '베트남 진출은 시장조사에서 시작합니다. MAKENOV AI는 베트남 이커머스 판매, 수입 통관, 현지 검색 데이터를 함께 분석합니다.',
        '시장 규모와 경쟁 제품, 현지 가격대를 정리하고 업종별 시장 적합도 점수로 보여드립니다. 감이 아니라 숫자를 보고 진출 여부를 판단할 수 있습니다.',
        '평가 결과는 다음 단계인 바이어 모집의 기준이 됩니다.'
      ],
      vis: function () {
        var top = [['스킨케어', 82], ['주방가전', 76], ['스마트팜', 71], ['유압부품', 68], ['운송로봇', 64]];
        return '<div class="mks-k">시장 적합도 Top 5</div>' + top.map(function (r) {
          return '<div class="mks-bar"><span>' + r[0] + '</span><div><em style="--w:' + r[1] + '%"></em></div><b>' + r[1] + '</b></div>';
        }).join('');
      }
    },
    {
      icon: 'in', tab: ['Inbound Engine', '바이어 인바운드'], title: 'Inbound<br>Engine',
      paras: [
        '관심 없는 바이어에게 먼저 연락하는 대신, 관심 있는 바이어가 먼저 문의하게 만듭니다. 메이크노브는 베트남어 상세페이지와 영업자료를 만들고 현지 콘텐츠로 바이어를 모읍니다.',
        '반응한 바이어는 메이크노브 바이어풀에 쌓이고, 업종과 관심 제품을 기준으로 우리 기업의 문의로 연결됩니다.',
        '콘텐츠 조회부터 상세페이지 방문, 바이어풀 등록, 문의까지 단계별 숫자를 리포트로 확인할 수 있습니다.'
      ],
      vis: function () {
        var f = [['콘텐츠 조회', '12,400', 100], ['상세페이지 방문', '3,180', 78], ['바이어풀 등록', '410', 58], ['바이어 문의', '91', 42]];
        return '<div class="mks-k">INBOUND REPORT · 스킨케어 A사</div>' + f.map(function (r) {
          return '<div class="mks-fun" style="--w:' + r[2] + '%"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>';
        }).join('');
      }
    },
    {
      icon: 'mt', tab: ['Meeting Arrangement', '바이어 미팅 지원'], title: 'Meeting<br>Arrangement',
      paras: [
        '문의한 바이어가 실제로 거래할 수 있는 곳인지 먼저 확인합니다. 사업자 정보와 유통 채널, 관심 제품을 검토한 뒤 미팅을 제안합니다.',
        '일정 조율과 통역, 회의록 작성까지 메이크노브가 맡습니다. 한국 기업은 미팅에만 집중하시면 됩니다.'
      ],
      vis: function () {
        var m = [['11.26 14:00', '호치민 · 화장품 유통사', '확정'], ['11.28 10:00', '하노이 · 가전 수입사', '확정'], ['12.02 16:00', '다낭 · 농업 법인', '조율 중']];
        return '<div class="mks-k">MEETING · 이번 달 일정</div>' + m.map(function (r) {
          return '<div class="mks-mt"><div><b>' + r[0] + '</b><span>' + r[1] + ' · 통역 포함</span></div><em class="' + (r[2] === '확정' ? 'ok' : 'wait') + '">' + r[2] + '</em></div>';
        }).join('');
      }
    }
    ,{
      // 11/22 사용자: "휴먼 터치도 여기 안에 넣어" → 별도 HUMAN TOUCH 섹션(.mk-human)을 4번째 탭으로 옮김
      icon: 'hu', tab: ['Human Touch', '메이크노브 팀'], title: 'Human<br>Touch',
      paras: [
        '데이터로 찾은 가능성을 실제 거래로 잇는 건 결국 사람입니다. 베트남 현지 팀이 바이어를 만나고, 확인하고, 끝까지 챙깁니다.',
        '<b>현지 바이어 확인</b> 베트남 현지 팀이 바이어에게 직접 연락하고 방문해, 실제로 유통하는 회사인지 확인합니다.',
        '<b>통역과 조건 조율</b> 미팅마다 통역을 붙이고, 단가·MOQ·유통 조건을 우리 기업 편에서 함께 조율합니다.',
        '<b>전담 베트남 마케터</b> 기업마다 전담 마케터가 붙어 바이어와 우리 기업 양쪽을 끝까지 챙깁니다.'
      ],
      vis: function () {
        // 11/25 사용자 "사진 그리드 별로" → 다른 탭과 같은 업무 카드, '현장 동행'은 삭제
        var t = [['현지 바이어 확인', '호치민 유통사 2곳 직접 연락·방문', '완료'], ['통역 · 조건 조율', '단가·MOQ 협의 미팅 통역', '진행 중'], ['전담 베트남 마케터', '바이어·기업 양쪽 진행 상황 공유', '매주']];
        return '<div class="mks-k">MAKENOV TEAM · 스킨케어 A사 담당</div>' + t.map(function (r) {
          return '<div class="mks-mt"><div><b>' + r[0] + '</b><span>' + r[1] + '</span></div><em class="' + (r[2] === '진행 중' ? 'wait' : 'ok') + '">' + r[2] + '</em></div>';
        }).join('');
      }
    }
  ];

  var CSS = [
    HIDE.map(function (c) { return '.framer-O9Wp2>.' + c; }).join(',') + '{display:none!important}',
    '.framer-O9Wp2>.mk-steps{order:4}',
    '.framer-O9Wp2>.mk-human{display:none!important}',
    '.mks-ph{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mks-ph div{position:relative;aspect-ratio:4/3;border-radius:12px;background:#ddd center/cover no-repeat;overflow:hidden}',
    '.mks-ph span{position:absolute;left:8px;bottom:8px;padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.92);font-size:11px;font-weight:800;color:#13a17f}',
    '.mks-txt p b{display:block;margin-bottom:4px;color:#16181c;font-size:17.5px}',
    '.mk-steps{position:relative;z-index:3;width:100%;box-sizing:border-box;background:#f6f7f8;padding:130px 24px 140px;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.03em;color:#16181c}',
    '.mks-in{max-width:1500px;margin:0 auto}',
    '.mks-eb{text-align:center;font-size:16px;font-weight:700;color:#2a2d33}',
    '.mks-h{margin:14px 0 0;text-align:center;font-size:clamp(30px,4.2vw,52px);line-height:1.32;font-weight:800;letter-spacing:-.045em}',
    '.mks-grid{margin-top:60px;display:grid;grid-template-columns:1fr 380px;gap:44px;align-items:stretch}',
    // 왼쪽 큰 카드
    '.mks-card{position:relative;overflow:hidden;background:#fff;border-radius:34px;padding:56px 56px 52px;min-height:560px;box-sizing:border-box}',
    '.mks-card:before{content:"";position:absolute;left:-120px;bottom:-140px;width:520px;height:520px;border-radius:50%;background:radial-gradient(closest-side,rgba(63,208,172,.28),rgba(11,36,112,.08) 60%,transparent);pointer-events:none}',
    '.mks-pane{position:relative;display:none;grid-template-columns:1fr 1.15fr;gap:48px}',
    '.mks-pane.on{display:grid;animation:mksIn .5s ease}',
    '@keyframes mksIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}',
    '.mks-pane h3{margin:0;font-size:clamp(28px,2.6vw,38px);line-height:1.38;font-weight:800;letter-spacing:-.04em}',
    '.mks-mini{margin-top:40px;max-width:380px;padding:20px 22px;border-radius:18px;background:rgba(255,255,255,.85);border:1px solid #edf0f2;box-shadow:0 14px 34px rgba(20,30,40,.07);backdrop-filter:blur(6px)}',
    '.mks-txt p{margin:0 0 20px;font-size:17px;line-height:1.75;color:#33373d;word-break:keep-all;overflow-wrap:break-word;text-wrap:pretty}',  // 11/25 단어 중간에서 줄이 안 끊기게
    '.mks-k{font-size:13px;font-weight:800;color:#13a17f;margin-bottom:12px}',
    '.mks-bar{display:grid;grid-template-columns:64px 1fr 28px;gap:10px;align-items:center;padding:7px 0;font-size:13.5px;font-weight:700}',
    '.mks-bar div{height:9px;border-radius:6px;background:#eef0f2;overflow:hidden}',
    '.mks-bar em{display:block;height:100%;width:0;border-radius:6px;background:linear-gradient(90deg,#3fd0ac,#13a17f);transition:width 1s cubic-bezier(.2,.8,.2,1)}',
    '.mks-pane.on .mks-bar em{width:var(--w)}',
    '.mks-bar b{color:#0b2470;text-align:right}',
    '.mks-fun{display:flex;justify-content:space-between;align-items:center;margin-top:8px;padding:11px 14px;border-radius:10px;font-size:14px;font-weight:700;width:var(--w);min-width:180px;box-sizing:border-box;background:#e6f7f2;transform-origin:left;transform:scaleX(.3);opacity:0;transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .5s}',
    '.mks-pane.on .mks-fun{transform:none;opacity:1}',
    '.mks-fun b{color:#0b2470;font-size:16px}',
    '.mks-mt{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 0;border-top:1px solid #f0f1f3}',
    '.mks-mt b{display:block;font-size:14.5px}.mks-mt span{display:block;margin-top:3px;font-size:12.5px;color:#7a8089}',
    '.mks-mt em{flex:none;font-style:normal;font-size:12px;font-weight:800;padding:4px 9px;border-radius:999px}',
    '.mks-mt em.ok{background:rgba(19,161,127,.12);color:#13a17f}.mks-mt em.wait{background:#fff4e0;color:#c27c00}',
    // 오른쪽 세로 탭
    '.mks-tabs{display:flex;flex-direction:column;gap:16px}',
    '.mks-tab{position:relative;overflow:hidden;display:flex;align-items:center;gap:22px;text-align:left;border:0;border-radius:22px;padding:24px 28px;cursor:pointer;font:inherit;background:#ebedef;color:#b3b7bd;transition:background .3s,color .3s,box-shadow .3s}',
    '.mks-tab svg{flex:none;width:30px;height:30px}',
    '.mks-tab .ic{color:#c3c7cc}',
    '.mks-tab:nth-child(1) .ic{color:#13a17f}.mks-tab:nth-child(2) .ic{color:#2b6be0}.mks-tab:nth-child(3) .ic{color:#e8742a}',
    '.mks-tab b{display:block;font-size:13px;font-weight:700;opacity:.8}.mks-tab span{display:block;margin-top:4px;font-size:22px;font-weight:800;line-height:1.3}',
    '.mks-tab:hover{color:#7d828a}',
    '.mks-tab.on{background:linear-gradient(120deg,#0b2470 0%,#1f5fd0 55%,#3fd0ac 130%);color:#fff;box-shadow:0 18px 40px rgba(11,36,112,.25)}',
    '.mks-tab.on .ic{color:#fff}',
    '.mks-tab i{display:none}',  // 11/22 사용자: 탭 아래 진행 막대 없앰
    '.mks-tab.on i{animation:mksProg var(--dur) linear forwards}',
    '@media (min-width:1101px){.mks-tab{flex:1}}',  // 11/26 사용자: 오른쪽 탭 4개 세로 길이를 왼쪽 카드에 맞춤
    '@keyframes mksProg{to{width:100%}}',
    // 11/22 사용자 "고정으로 해서 스크롤하게": 데스크톱에선 섹션을 화면에 고정하고 스크롤 진행에 따라 탭 전환
    '@media (min-width:761px){.mk-steps.mks-pin{padding:0}.mk-steps.mks-pin .mks-in{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:center;padding:84px 24px 24px;box-sizing:border-box}',
    '.mk-steps.mks-pin .mks-h{font-size:clamp(28px,3.4vw,44px)}.mk-steps.mks-pin .mks-grid{margin-top:clamp(24px,4vh,48px)}.mk-steps.mks-pin .mks-card{min-height:0;max-height:calc(100vh - 250px);overflow:hidden}}',
    '.mks-dots{display:none}',
    '@media (max-width:1100px){.mks-grid{grid-template-columns:1fr}.mks-tabs{order:-1;flex-direction:row}.mks-tab{flex:1;padding:18px 16px;gap:12px}.mks-tab span{font-size:16px}.mks-tab b{display:none}}',
    '@media (max-width:760px){.mk-steps{padding:90px 16px}.mks-card{padding:32px 24px;min-height:0;border-radius:24px}.mks-grid,.mks-pane.on{grid-template-columns:minmax(0,1fr)}.mks-grid{margin-top:36px;gap:20px}.mks-pane.on{gap:24px}.mks-h{font-size:27px;word-break:keep-all;text-wrap:balance}.mks-h br{display:none}.mks-mini{margin-top:24px;max-width:none}.mks-tab svg{width:22px;height:22px}.mks-tabs{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mks-tab{flex-direction:row;align-items:center;gap:10px;padding:14px;border-radius:16px}.mks-tab span{margin-top:0;font-size:14.5px}.mks-fun{width:100%!important}}'
  ].join('\n');

  var DUR = 7000;
  function build() {
    var s = document.createElement('section');
    s.className = 'mk-steps';
    s.innerHTML = '<div class="mks-in"><div class="mks-eb">How We Work</div>' +
      '<h2 class="mks-h">메이크노브는 바이어를 만나는 방식을 <br>기술로 설계합니다</h2>' +
      '<div class="mks-grid"><div class="mks-card">' +
      STEPS.map(function (st, i) {
        return '<div class="mks-pane" data-i="' + i + '"><div><h3>' + st.title + '</h3><div class="mks-mini">' + st.vis() + '</div></div>' +
          '<div class="mks-txt">' + st.paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div></div>';
      }).join('') + '</div><div class="mks-tabs">' +
      STEPS.map(function (st, i) {
        return '<button class="mks-tab" data-i="' + i + '" style="--dur:' + DUR + 'ms"><span class="ic">' + ICON[st.icon] + '</span><div><span>' + st.tab[0] + '</span></div><i></i></button>'  // 11/22 사용자: 탭은 영어 카피만;
      }).join('') + '</div></div></div>';
    var cur = 0, timer = null, seen = false;
    function show(i) {
      cur = i;
      s.querySelectorAll('.mks-tab').forEach(function (t, k) { t.classList.remove('on'); void t.offsetWidth; if (k === i) t.classList.add('on'); });
      s.querySelectorAll('.mks-pane').forEach(function (p, k) { p.classList.toggle('on', k === i); });
      clearTimeout(timer);
      if (seen && !pinned()) timer = setTimeout(function () { show((cur + 1) % STEPS.length); }, DUR);
    }
    // 고정 모드: 섹션 높이를 탭 수 × 화면 높이로 늘리고, 스크롤 위치로 탭을 고른다 (모바일은 기존 방식)
    function pinned() { return innerWidth > 760; }
    function layoutPin() {
      if (pinned()) { s.classList.add('mks-pin'); s.style.height = (STEPS.length * 85 + 15) + 'vh'; }
      else { s.classList.remove('mks-pin'); s.style.height = ''; }
    }
    function onScroll() {
      if (!pinned()) return;
      var r = s.getBoundingClientRect(), range = s.offsetHeight - innerHeight;
      if (range <= 0) return;
      var p = Math.min(.999, Math.max(0, -r.top / range));
      var i = Math.floor(p * STEPS.length);
      if (i !== cur) show(i);
    }
    s.querySelectorAll('.mks-tab').forEach(function (t) {
      t.onclick = function () {
        var i = +t.getAttribute('data-i');
        if (pinned()) {
          var range = s.offsetHeight - innerHeight, top = s.getBoundingClientRect().top + scrollY;
          scrollTo({ top: top + range * (i + .5) / STEPS.length, behavior: 'smooth' });
        } else show(i);
      };
    });
    layoutPin();
    addEventListener('resize', function () { layoutPin(); onScroll(); });
    addEventListener('scroll', onScroll, { passive: true });
    setInterval(onScroll, 250);  // 스크롤 이벤트가 안 오는 환경(백그라운드 탭 등) 대비
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && !seen) { seen = true; show(cur); } });
    }, { threshold: .3 }).observe(s);
    show(0);
    // 헤더 메뉴·리본 카드에서 탭 열기: 고정 모드면 그 탭 구간으로 스크롤(호출 쪽 섹션 이동이 먼저 끝나도록 살짝 늦게)
    window.mkStepsShow = function (i) {
      if (!pinned()) return show(i);
      setTimeout(function () {
        var range = s.offsetHeight - innerHeight, top = s.getBoundingClientRect().top + scrollY;
        scrollTo({ top: top + range * (i + .5) / STEPS.length, behavior: 'smooth' });
      }, 60);
    };
    return s;
  }

  function apply() {
    var root = document.querySelector('.framer-O9Wp2');
    if (!root) return;
    if (!document.getElementById('mks-css')) { var st = document.createElement('style'); st.id = 'mks-css'; st.textContent = CSS; document.head.appendChild(st); }
    if (!root.querySelector(':scope > .mk-steps')) root.appendChild(build());
  }
  var tries = 0;
  var timer = setInterval(function () { apply(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
})();
