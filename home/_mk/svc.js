// 메이크노브 서비스 상세 페이지 3종 (11/25 사용자 "페이지 하나씩 구현해봐")
// /ko/ai/ · /ko/inbound/ · /ko/meeting/ — <body data-page="ai|inbound|meeting" data-theme="light"> 에 이 파일이 본문을 그린다
// 헤더·푸터는 page.js, 폼 팝업은 form.js(버튼 글자 '상담 신청'·'메이크노브 소개서 다운받기'로 열림)
(window.mkCmsThen || function (f) { f(); })(function () {
  var page = document.body.getAttribute('data-page');

  // 공통 그림 카드 (메인 How We Work 카드와 같은 내용·숫자)
  var VIS = {
    ai: function () {
      var sig = ['호치민 이커머스 스킨케어 검색량 증가', '경쟁 제품 평균가 18~25만 동', '수입 통관 건수 전년보다 증가', '현지 유통사 신규 취급 검토'];
      var top = [['스킨케어', 82], ['주방가전', 76], ['스마트팜', 71], ['유압부품', 68], ['운송로봇', 64]];
      return '<div class="sv-vis two"><div class="card"><div class="k">● 시장 신호</div>' + sig.map(function (t, i) {
        return '<div class="sig"><span>신호 ' + (i + 1) + '</span><b>' + t + '</b></div>'; }).join('') + '</div>' +
        '<div class="card"><div class="k">시장 적합도 Top 5</div>' + top.map(function (t) {
          return '<div class="bar"><span>' + t[0] + '</span><div><em style="width:' + t[1] + '%"></em></div><b>' + t[1] + '</b></div>'; }).join('') + '</div></div>';
    },
    inbound: function () {
      var f = [['콘텐츠 조회', '12,400', 100], ['상세페이지 방문', '3,180', 78], ['바이어풀 등록', '410', 58], ['바이어 문의', '91', 42]];
      return '<div class="sv-vis"><div class="card"><div class="k">INBOUND REPORT · 스킨케어 A사</div>' + f.map(function (r, i) {
        return '<div class="fun' + (i === 3 ? ' last' : '') + '" style="width:' + r[2] + '%"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div></div>';
    },
    meeting: function () {
      var m = [['11.26 14:00', '호치민 · 화장품 유통사', '확정'], ['11.28 10:00', '하노이 · 가전 수입사', '확정'], ['12.02 16:00', '다낭 · 농업 법인', '조율 중']];
      return '<div class="sv-vis"><div class="card"><div class="k">MEETING · 이번 달 일정</div>' + m.map(function (r) {
        return '<div class="mt"><div><b>' + r[0] + '</b><span>' + r[1] + ' · 통역 포함</span></div><em class="' + (r[2] === '확정' ? 'ok' : 'wait') + '">' + r[2] + '</em></div>'; }).join('') + '</div></div>';
    }
  };

  // 11/26 상세 페이지 주소 (articles.js 순서와 같음)
  var SLUG_CASE = ["firessak", "wats", "frt-robotics", "autolabs", "blanc", "sekwang", "jimbo", "jct", "dongjin"];
  // 12/22 사례 상세 = datarize case-studies/kr-pulio 구성 그대로
  // 분류 알약 → 제목 40/700 → 요약 16 → 날짜 → 브랜드 배너(800×440, r10) → 현장 사진+설명 → 도입 문단 → H2 36/600 + Q. H3 22/600 → 함께 보면 좋은 콘텐츠
  function storyPage(c, ci, s, A) {
    var L = '/_mk/img/story/';
    var fig = function (src, cap) { return src ? '<figure class="ds-fig"><img src="' + src + '" alt="" loading="lazy">' + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>' : ''; };
    var body = s.intro.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    s.parts.forEach(function (pt) {
      body += '<h2>' + pt[0] + '</h2>';
      pt[1].forEach(function (q) {
        body += '<h3>' + q[0] + '</h3>' + q[1].map(function (p) { return '<p>' + p + '</p>'; }).join('') +
          (q[2] ? '<ul>' + q[2].map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '') + fig(q[3], q[4]);
      });
    });
    var rel = SLUG_CASE.map(function (sl, i) { return i; }).filter(function (i) { return i !== ci; }).slice(0, 3).map(function (i) {
      var x = A.cases[i];
      return '<a href="/ko/cases/' + SLUG_CASE[i] + '/"><div class="th"><img src="' + L + SLUG_CASE[i] + '.webp" alt=""><div class="ov"><img src="' + L + 'logo-' + SLUG_CASE[i] + '.png" alt="' + x.company + '" style="height:' + Math.round(((window.MK_CARD || {})[SLUG_CASE[i]] || {h: 34}).h * .8) + 'px"><p>' + (((window.MK_CARD || {})[SLUG_CASE[i]] || {}).q || '') + '</p></div></div><h4>' + x.h1.split(' | ')[0] + '</h4><small>' + x.date + '</small></a>';
    }).join('');
    var css = '<style>' +
      '.ds{max-width:800px;margin:0 auto;padding:168px 0 0;color:#191919;word-break:keep-all}.ds *{box-sizing:border-box}' +
      '.ds-tag{display:inline-block;padding:6px 12px;border-radius:99px;background:#f1f3f5;font-size:14px;line-height:1.4;font-weight:600;color:#3e454d;text-decoration:none}' +
      '.ds h1{margin:20px 0 0;text-align:left;font-size:40px;line-height:1.4;font-weight:700;letter-spacing:-2px;color:#191919}' +
      '.ds-lead{margin:20px 0 0;font-size:16px;line-height:1.8;color:#3e454d}.ds-date{display:block;margin-top:24px;font-size:14px;color:#6b7280}' +
      '.ds-hero{position:relative;margin-top:48px;aspect-ratio:800/440;border-radius:10px;overflow:hidden;background:#0b1b4d}.ds-hero>img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 55%}' +
      '.ds-hero .ov{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,16,44,.2),rgba(8,16,44,.78));display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:44px}.ds-hero .ov img{display:block;width:auto;max-width:260px}.ds-hero .ov p{margin:22px 0 0;font-size:32px;line-height:1.4;font-weight:500;letter-spacing:-.03em;color:#fff}' +
      '@media (max-width:760px){.ds-hero .ov{padding:22px}.ds-hero .ov img{max-height:30px}.ds-hero .ov p{font-size:19px;margin-top:12px}}' +
      '.ds-bn{position:relative;margin-top:48px;aspect-ratio:800/440;border-radius:10px;overflow:hidden;background:linear-gradient(135deg,#0b1b4d 0%,#13306f 60%,#0f5f6b 100%);color:#fff}' +
      '.ds-bn .tp{position:absolute;left:36px;right:36px;top:30px;display:flex;justify-content:space-between;align-items:center;font-size:17px;font-weight:600}' +
      '.ds-bn .lg{display:flex;align-items:center;gap:14px;font-size:18px;font-weight:300}.ds-bn .lg img{display:block;height:24px;width:auto}' +
      '.ds-bn .ph{position:absolute;right:36px;bottom:0;width:52%;height:72%;border-radius:12px 12px 0 0;background-size:cover;background-position:50% 50%}' +
      '.ds-bn .bx{position:absolute;left:36px;bottom:40px;width:40%;padding:26px 26px 28px;border-radius:14px;background:#fff;color:#191919;box-shadow:0 10px 30px rgba(0,0,0,.25)}' +
      '.ds-bn .bx i{display:flex;width:44px;height:44px;border-radius:10px;background:#27c9a1;align-items:center;justify-content:center;margin-bottom:16px}.ds-bn .bx i img{width:26px;height:auto}' +
      '.ds-bn .bx b{display:block;font-size:26px;line-height:1.35;font-weight:700;letter-spacing:-.04em}' +
      '.ds-fig{margin:32px 0 0}.ds-fig img{display:block;width:100%;height:auto;max-height:520px;object-fit:cover;border-radius:10px}.ds-fig figcaption{margin-top:12px;font-size:15px;line-height:1.6;color:#3e454d;font-style:italic}' +
      '.ds-bd{margin-top:56px}.ds-bd p{margin:0 0 20px;font-size:16px;line-height:1.8;letter-spacing:-.32px;color:#191919}.ds-bd b{font-weight:700}' +
      '.ds-bd h2{margin:84px 0 0;text-align:left;font-size:36px;line-height:1.4;font-weight:600;letter-spacing:-1px;color:#191919}' +
      '.ds-bd h3{margin:44px 0 20px;font-size:22px;line-height:1.4;font-weight:600;letter-spacing:-.88px;color:#191919}' +
      '.ds-bd ul{margin:0 0 20px;padding-left:24px}.ds-bd li{margin-top:6px;font-size:16px;line-height:1.8;color:#191919}' +
      '.ds-bd .ds-fig{margin:28px 0 40px}' +
      '.ds-rel{max-width:1000px;margin:36px auto 0;padding:0 0 40px}.ds-rel>p{margin:0 0 32px;font-size:36px;font-weight:600;letter-spacing:-1px;color:#191919}' +
      '.ds-rg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}.ds-rg a{color:inherit;text-decoration:none}.ds-rg .th{aspect-ratio:1600/880;border-radius:10px;overflow:hidden;background:#f2f5fa}.ds-rg img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}.ds-rg a:hover img{transform:scale(1.04)}' +
      '.ds-rg .th{position:relative}.ds-rg .ov{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,16,44,.2),rgba(8,16,44,.78));display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;padding:20px}.ds-rg .ov img{width:auto;height:auto;max-width:130px;object-fit:contain;transform:none!important}.ds-rg .ov p{margin:10px 0 0;font-size:17px;line-height:1.4;font-weight:500;letter-spacing:-.03em;color:#fff}' +
      '.ds-rg h4{margin:16px 0 0;font-size:16px;line-height:1.5;font-weight:600;color:#191919}.ds-rg small{display:block;margin-top:8px;font-size:14px;color:#6b7280}' +
      '@media (max-width:1060px){.ds-rel{padding-left:24px;padding-right:24px}}@media (max-width:860px){.ds{padding-left:20px;padding-right:20px}}' +
      '@media (max-width:760px){.ds{padding-top:112px}.ds h1{font-size:28px;letter-spacing:-1px}.ds-bn{aspect-ratio:auto;height:auto;padding:70px 20px 0}.ds-bn .tp{left:20px;right:20px;top:20px;font-size:14px}.ds-bn .lg img{height:18px}.ds-bn .bx{position:relative;left:auto;bottom:auto;width:auto;padding:20px}.ds-bn .bx b{font-size:21px}.ds-bn .ph{position:relative;right:auto;width:auto;height:200px;margin-top:20px}' +
      '.ds-bd h2{font-size:26px;margin-top:64px}.ds-bd h3{font-size:19px}.ds-rel>p{font-size:26px}.ds-rg{grid-template-columns:minmax(0,1fr)}}' +
      '</style>';
    return css + '<article class="ds"><a class="ds-tag" href="/ko/cases/">' + c.cat + '</a><h1>' + (s.h1 || c.h1.split(' | ')[0]) + '</h1>' +
      '<p class="ds-lead">' + (s.lead || c.lead) + '</p><span class="ds-date">' + c.date + '</span>' +
      '<div class="ds-hero"><img src="' + L + c.slug + '.webp" alt="' + c.company + ' 상담 모습"><div class="ov"><img src="' + L + 'logo-' + c.slug + '.png" alt="' + c.company + '" style="height:' + Math.round((s.lh || 36) * 1.5) + 'px"><p>' + s.q + '</p></div></div>' +
      '<div class="ds-bd">' + body + '</div></article>' +
      '<section class="ds-rel"><p>함께 보면 좋은 콘텐츠</p><div class="ds-rg">' + rel + '</div></section>';
  }
  var SLUG_COL = ['vn-consumer-2026', 'hcm-vs-hanoi', 'inquiry-vs-booth', 'detail-page', 'coldmail-check', 'first-meeting', 'sample-request', 'exclusive-deal', 'cosmetics-import', 'sub-label', 'kfesta-recruit', 'market-evaluation'];
  var DATA = {
    ai: {
      title: 'MAKENOV AI', badge: 'MAKENOV AI · 시장 적합도 분석',
      h1: '우리 제품의 베트남 시장성,<br><em>데이터로 분석합니다</em>',
      sub: '베트남 판매·통관·검색 데이터를 분석해 시장 적합도 점수로 보여드립니다.',
      featT: '무엇을 분석하나요', featS: '진출을 결정하기 전에 꼭 봐야 할 네 가지를 한 번에 정리합니다.',
      feat: [['시장 규모', '우리 제품군이 베트남에서 얼마나 팔리고 있는지 이커머스와 검색 데이터로 확인합니다.'],
             ['경쟁 제품', '현지에서 팔리는 비슷한 제품과 브랜드, 판매 채널을 정리합니다.'],
             ['현지 가격대', '경쟁 제품의 판매 가격대를 모아 우리 제품이 들어갈 자리를 봅니다.'],
             ['유통 구조', '수입·총판·온라인 셀러 중 어떤 경로가 맞는지 판단할 근거를 드립니다.']],
      getT: '받아보는 결과', get: [['시장 적합도 점수', '제품군별 점수와 근거를 한 장으로 정리합니다.'], ['진출 가능성 평가 리포트', '시장·경쟁·가격·유통을 묶어 진출 가능성을 평가합니다.'], ['1차 바이어 반응', '관심을 보인 베트남 바이어 목록을 함께 전달합니다.']],
      flow: ['상담 신청', '사전 미팅', 'AI 시장조사', '리포트·바이어 반응 전달']
    },
    inbound: {
      title: '바이어 인바운드', badge: 'Inbound Engine · 바이어 인바운드',
      h1: '관심 있는 베트남 바이어가<br><em>먼저 문의합니다</em>',
      sub: '관심 없는 곳에 먼저 연락하는 대신, 우리 제품을 본 바이어가 먼저 문의하게 만듭니다.<br>반응한 바이어는 메이크노브 바이어풀에 쌓여 우리 기업의 문의로 이어집니다.',
      featT: '무엇을 만드나요', featS: '바이어가 먼저 찾아오도록 베트남 현지에 맞는 자료와 채널을 준비합니다.',
      feat: [['베트남어 상세페이지', '제품 소개를 베트남 바이어가 읽기 쉬운 상세페이지로 만듭니다.'],
             ['영업자료 현지화', '제안서와 카탈로그를 베트남어로 옮기고 현지 관점에 맞게 다듬습니다.'],
             ['현지 콘텐츠', '베트남 유통 관계자가 찾아보는 칼럼과 콘텐츠로 제품을 알립니다.'],
             ['타깃 홍보', '업종과 관심사에 맞춰 베트남 바이어에게 제품을 보여줍니다.']],
      getT: '아웃바운드와 무엇이 다른가요', vs: [['연락 방식', '모르는 바이어에게 먼저 연락', '관심 있는 바이어가 먼저 문의'], ['바이어 관심도', '처음 듣는 제품, 답장 받기 어려움', '제품을 보고 직접 신청'], ['현지화', '영문 자료 그대로 발송', '베트남어 상세페이지·영업자료']],
      flow: ['자료 현지화', '콘텐츠 배포', '바이어풀 등록', '우리 기업 문의 연결']
    },
    meeting: {
      title: '바이어 미팅 지원', badge: 'Meeting Arrangement · 바이어 미팅 지원',
      h1: '문의한 바이어와<br><em>미팅까지 연결합니다</em>',
      sub: '실제로 거래할 수 있는 바이어인지 먼저 확인하고, 일정·통역·회의록까지 메이크노브가 맡습니다.<br>한국 기업은 미팅에만 집중하시면 됩니다.',
      featT: '메이크노브가 맡는 일', featS: '미팅 전부터 후속 연락까지, 번거로운 일은 메이크노브가 처리합니다.',
      feat: [['바이어 확인', '사업자 정보와 유통 채널, 관심 제품을 검토해 거래 가능한 바이어만 제안합니다.'],
             ['일정 조율', '양쪽 일정과 시차를 맞춰 미팅 시간을 잡아 드립니다.'],
             ['통역', '미팅마다 베트남어 통역을 붙여 조건을 정확히 주고받게 돕습니다.'],
             ['회의록 · 후속 연락', '미팅 내용을 정리해 드리고 샘플·견적 등 다음 단계를 챙깁니다.']],
      getT: '미팅 방식', types: [['온라인 미팅', '통역과 회의록을 붙여 화상으로 진행합니다.'], ['현지 상담회', '호치민 KFESTA 상담회에서 바이어를 직접 만날 수 있습니다.']],
      flow: ['바이어 문의', '바이어 확인', '일정·통역 준비', '미팅 · 회의록']
    }
    ,
    // 12/20부터 /ko/cases/ 는 cases.js가 그린다. 아래 cases는 쓰지 않음
    cases: {
      title: '진행 사례', badge: 'Case · 진행 사례',
      h1: '베트남 바이어가<br><em>먼저 문의한 기업들</em>',
      sub: '메이크노브와 함께한 기업들이 베트남 바이어의 문의를 받고 있습니다.<br>업종별로 어떤 반응이 있었는지 확인해 보세요.',
      // 11/26 사용자 "히어로는 이런식으로" (monday 고객사례: 왼쪽 큰 제목, 오른쪽 어두운 대표 사례 카드, 아래 로고 2줄)
      hero: function () {
        var logos = ''; for (var i = 1; i <= 12; i++) logos += '<div><img src="/_mk/img/logos/l' + (i < 10 ? '0' : '') + i + '.png" alt=""></div>';
        return '<style>' +
          '.sv .chx{display:grid;grid-template-columns:1fr 1.25fr;gap:56px;align-items:center;padding-top:150px}' +
          '.sv .chx h1{margin:0;text-align:left;font-size:clamp(34px,3.6vw,50px);line-height:1.38;font-weight:800;letter-spacing:-.045em;color:#2a2d33}' +
          '.sv .chx p{margin:36px 0 0;text-align:left;font-size:18px;line-height:1.75;color:#3a3f46}' +
          '.sv .chx-v{position:relative;aspect-ratio:1.78;border-radius:22px;overflow:hidden;background:#fff url(/_mk/biz/_nimg/images_destinations_bangkok.webp) 78% 40%/auto 118% no-repeat;border:1px solid #e3e7ec}' +
          '.sv .chx-v:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(11,36,112,.96) 0%,rgba(11,36,112,.86) 42%,rgba(11,36,112,.15) 75%,rgba(11,36,112,0) 100%)}' +
          '.sv .chx-v>div{position:absolute;inset:0;z-index:1;display:flex;flex-direction:column;justify-content:center;padding:0 40px;color:#fff;max-width:62%}' +
          '.sv .chx-v svg{width:30px;height:24px;fill:#3fd0ac}' +
          '.sv .chx-v b{display:block;margin-top:18px;font-size:clamp(20px,1.9vw,27px);line-height:1.45;font-weight:800;letter-spacing:-.035em;word-break:keep-all}' +
          '.sv .chx-v small{display:block;margin-top:14px;font-size:14px;color:rgba(255,255,255,.75);font-weight:600}' +
          '.sv .chx-v em{position:absolute;right:22px;bottom:20px;z-index:1;font-style:normal;padding:9px 15px;border-radius:999px;background:#27c9a1;color:#fff;font-size:14.5px;font-weight:800}' +
          '.sv .chx-l{display:grid;grid-template-columns:repeat(6,1fr);gap:34px 40px;margin-top:80px;padding-bottom:20px}' +
          '.sv .chx-l div{height:44px;display:flex;align-items:center;justify-content:center}.sv .chx-l img{max-height:36px;max-width:150px;width:auto;height:auto}' +
          '@media (max-width:960px){.sv .chx{grid-template-columns:1fr;gap:36px;padding-top:120px}.sv .chx-l{grid-template-columns:repeat(4,1fr)}}' +
          '@media (max-width:560px){.sv .chx h1{font-size:30px}.sv .chx p{margin-top:18px;font-size:15.5px}.sv .chx-l{grid-template-columns:repeat(3,1fr);gap:22px 18px;margin-top:48px}.sv .chx-l img{max-height:26px;max-width:92px}.sv .chx-v>div{padding:0 22px;max-width:72%}.sv .chx-v b{font-size:17px;margin-top:10px}.sv .chx-v small{font-size:12px;margin-top:8px}.sv .chx-v svg{width:22px;height:18px}.sv .chx-v em{right:12px;bottom:12px;font-size:12px;padding:6px 10px}}' +
          '</style><section class="wrap"><div class="chx"><div><h1>메이크노브를 통해<br>베트남 바이어를<br>먼저 만난 기업들</h1>' +
          '<p>베트남 바이어가 먼저 문의한 기업들의 사례를 소개합니다.<br>업종별로 어떤 반응이 있었는지 확인해 보세요.</p></div>' +
          '<div class="chx-v"><div><b>드론 배터리 화재에<br>쓰고 싶다고 합니다</b><small>라지 · 파이어싹</small></div><em>바이어 연결 91건</em></div></div>' +
          '<div class="chx-l">' + logos + '</div></section>';
      },
      // 11/26 사용자: monday 고객사례 + datarize 케이스스터디처럼 (썸네일 카드 격자, 6번째 칸 CTA 카드)
      custom: function () {
        var I = '/_mk/biz/_nimg/';
        var C = [["소방·안전", "라지", "드론 배터리 화재에 쓰고 싶다고 합니다", 91, "images_destinations_bangkok.webp", "2026. 12."], ["농업", "와츠", "딸기 농가들이 시험 재배를 계획하고 있습니다", 64, "images_destinations_tokyo.webp", "2026. 12."], ["로봇", "FRT로보틱스", "베트남 공장에서 직접 시연하기로 했습니다", 62, "images_destinations_europe.webp", "2026. 12."], ["제조·산업", "오토랩스", "육안으로 하던 검사를 AI로 바꾸고 싶어 합니다", 57, "images_destinations_london.webp", "2026. 12."], ["리빙", "블랑코퍼레이션", "이미 매장에서 팔던 제품, 직접 거래를 원했습니다", 44, "images_destinations_hanoi.webp", "2026. 12."], ["제조·산업", "세광하이테크", "품질과 가격을 갖춘 새 공급처를 찾고 있었습니다", 38, "mk_prod_sekwang.jpg", "2026. 12."], ["로봇", "짐보로보틱스", "마트와 식당에서 먼저 시험해 보자고 했습니다", 35, "mk_prod_jimbo.png", "2026. 12."], ["제조·산업", "제이씨티", "타이어와 신발 업체가 관심을 보였습니다", 32, "mk_prod_jct.png", "2026. 12."], ["리빙", "동진침장", "흰색의 깔끔한 디자인이 잘 팔릴 것 같다고 했습니다", 16, "mk_prod_dongjin.jpg", "2026. 12."]];
        var sum = C.reduce(function (a, c) { return a + c[3]; }, 0);
        window.MK_CASES = C;
        var card = function (c) {
          return '<a class="cs-c" href="/ko/cases/' + SLUG_CASE[C.indexOf(c)] + '/"><div class="cs-th" style="background-image:url(' + I + c[4] + ')"><span>바이어 연결 ' + c[3] + '건</span></div>' +
            '<div class="cs-bd"><em>' + c[1] + ' · ' + c[0] + '</em><b>' + c[2] + '</b></div></a>';
        };
        var cta = '<div class="cs-c cs-cta" role="button" tabindex="0" onclick="window.mkOpenForm&&mkOpenForm(&quot;eval&quot;)"><div><img src="/_mk/m-white.png" alt=""><b>우리 제품도<br>베트남 바이어 반응을<br>확인해 보세요</b></div><span>상담 신청</span></div>';
        var cells = C.map(card); cells.push(cta);
        var css = '<style>' +
          '.sv .cs-st{display:flex;justify-content:center;gap:0;margin:72px auto 0;max-width:760px;border:1px solid #e6e9ed;border-radius:18px;overflow:hidden}' +
          '.sv .cs-st div{flex:1;padding:22px 10px;text-align:center}.sv .cs-st div+div{border-left:1px solid #e6e9ed}.sv .cs-st b{display:block;font-size:28px;font-weight:800;color:#0b2470;letter-spacing:-.03em}.sv .cs-st span{display:block;margin-top:4px;font-size:13.5px;color:#6b7078;font-weight:600}' +
          '.sv .cs-g{margin-top:56px;display:grid;grid-template-columns:repeat(3,1fr);gap:40px 24px}' +
          '.sv{overflow-x:clip}.sv .cs-c{display:flex;flex-direction:column;text-decoration:none;color:inherit}' +
          '.sv .cs-th{position:relative;aspect-ratio:1.82;border:1px solid #d4d7e1;border-radius:12px;background:#f2f5fa center/cover no-repeat;overflow:hidden;transition:transform .3s}' +
          '.sv .cs-c:hover .cs-th{transform:translateY(-4px)}' +
          '.sv .cs-th span{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:#27c9a1;color:#fff;font-size:13px;font-weight:800}' +
          '.sv .cs-bd{padding-top:18px}.sv .cs-bd em{display:inline-block;font-style:normal;padding:5px 12px;border-radius:32px;background:#f2f5fa;color:#5d6875;font-size:13px;font-weight:700}' +
          '.sv .cs-bd b{display:block;margin-top:12px;font-size:19px;line-height:1.45;font-weight:800;letter-spacing:-.03em;color:#191919;word-break:keep-all}' +
          '.sv .cs-bd small{display:block;margin-top:10px;font-size:13.5px;color:#8a9099}' +
          '.sv .cs-cta{grid-column:1/-1;cursor:pointer;justify-content:space-between;padding:30px;border-radius:12px;background:linear-gradient(140deg,#0b2470 0%,#1f5fd0 60%,#27c9a1 130%);color:#fff;min-height:100%;box-sizing:border-box}' +
          '.sv .cs-cta img{width:34px;height:34px}.sv .cs-cta b{display:block;margin-top:20px;font-size:24px;line-height:1.4;font-weight:800;letter-spacing:-.03em}' +
          '.sv .cs-cta span{align-self:flex-start;margin-top:24px;padding:11px 18px;border-radius:999px;background:#fff;color:#0b2470;font-size:14.5px;font-weight:800}' +
          '@media (max-width:960px){.sv .cs-g{grid-template-columns:1fr 1fr}}' +
          '@media (max-width:560px){.sv .cs-g{grid-template-columns:1fr;gap:32px}.sv .cs-st b{font-size:22px}.sv .cs-cta{min-height:240px}}' +
          '</style>';
        return css + '<section class="wrap">' +
          '<div class="cs-g">' + cells.join('') + '</div></section>';
      }
    },
    column: {
      // 11/26 사용자 "블로그 카테고리는 이런 식으로" (datarize.ai/blog: 가운데 제목, 인기 글 3개, 왼쪽 검색·카테고리 세로 목록 + 오른쪽 2열 글 카드)
      title: '칼럼',
      hero: function () {
        return '<section class="wrap"><div class="bl-h"><span>칼럼</span><h1>베트남 진출 인사이트와<br>메이크노브 소식을 전합니다</h1></div></section>';
      },
      custom: function () {
        var P = [
          ['베트남 시장', '베트남 소비재 시장, 2026년에 달라진 세 가지', '2026. 11. 24.'],
          ['베트남 시장', '호치민과 하노이, 바이어 성향은 어떻게 다를까', '2026. 11. 18.'],
          ['바이어 발굴', '전시회 명함 200장보다 문의 10건이 나은 이유', '2026. 11. 20.'],
          ['바이어 발굴', '베트남 바이어가 먼저 문의하는 상세페이지 구성', '2026. 11. 12.'],
          ['바이어 발굴', '콜드메일 회신이 없을 때 점검할 것', '2026. 11. 5.'],
          ['수출 실무', '베트남 바이어 첫 미팅 전 준비할 자료 다섯 가지', '2026. 11. 16.'],
          ['수출 실무', '샘플 요청을 받았을 때 확인해야 할 조건', '2026. 11. 3.'],
          ['수출 실무', '독점 계약 요청, 수락 전에 따져볼 것', '2026. 10. 28.'],
          ['인증·통관', '베트남 화장품 수입 신고, 한국 기업이 알아야 할 것', '2026. 11. 10.'],
          ['인증·통관', '베트남 보조라벨, 무엇을 넣어야 하나', '2026. 10. 30.'],
          ['메이크노브 소식', 'KFESTA 호치민 상담회 참가 기업 모집', '2026. 11. 22.'],
          ['메이크노브 소식', '베트남 진출 가능성 평가, 무엇을 확인하나', '2026. 11. 1.']
        ].map(function (x, i) { return { c: x[0], t: x[1], d: x[2], s: SLUG_COL[i], img: '/_mk/img/col/c' + (i < 9 ? '0' : '') + (i + 1) + '.jpg' }; });
        window.MK_COLS = P;
        var num = function (d) { var a = d.split('.').map(function (v) { return parseInt(v, 10) || 0; }); return a[0] * 10000 + a[1] * 100 + a[2]; };
        var list = P.slice().sort(function (a, b) { return num(b.d) - num(a.d); });
        var pop = [P[2], P[0], P[3]];
        var CATS = ['전체', '베트남 시장', '바이어 발굴', '수출 실무', '인증·통관', '메이크노브 소식'];
        var card = function (p, big) {
          return '<a class="bl-c" href="/ko/column/' + p.s + '/" data-c="' + p.c + '" data-t="' + p.t + '"><div class="bl-th"><img src="' + p.img + '" alt=""></div><div class="bl-bd"><b>' + p.t + '</b>' +
            (big ? '<div class="bl-m"><em>' + p.c + '</em><small>' + p.d + '</small></div>' : '<small>' + p.d + '</small>') + '</div></a>';
        };
        if (!window.__blBound) {
          window.__blBound = true;
          var apply = function () {
            var on = document.querySelector('.bl-cat .on'), cat = on ? on.getAttribute('data-k') : '전체';
            var q = ((document.querySelector('.bl-q input') || {}).value || '').trim();
            var n = 0;
            document.querySelectorAll('.bl-g .bl-c').forEach(function (el) {
              var ok = (cat === '전체' || el.getAttribute('data-c') === cat) && (!q || el.getAttribute('data-t').indexOf(q) > -1);
              el.style.display = ok ? '' : 'none'; if (ok) n++;
            });
            var e = document.querySelector('.bl-none'); if (e) e.style.display = n ? 'none' : '';
          };
          document.addEventListener('click', function (e) {
            var b = e.target.closest && e.target.closest('.bl-cat button'); if (!b) return;
            document.querySelectorAll('.bl-cat button').forEach(function (x) { x.classList.toggle('on', x === b); });
            apply();
          });
          document.addEventListener('input', function (e) { if (e.target.closest && e.target.closest('.bl-q')) apply(); });
        }
        var css = '<style>' +
          '.sv .bl-h{padding-top:160px;text-align:center}.sv .bl-h span{display:inline-block;padding:7px 16px;border-radius:999px;background:#e6f7f2;border:1px solid #c8f1e7;color:#0b7a62;font-size:14px;font-weight:700}' +
          '.sv .bl-h h1{margin:20px 0 0;font-size:clamp(30px,3.4vw,46px);line-height:1.38;font-weight:800;letter-spacing:-.045em;color:#191919}' +
          '.sv .bl-pop{margin-top:80px}.sv .bl-pop h2{margin:0;text-align:left;font-size:24px;font-weight:800;letter-spacing:-.03em}' +
          '.sv .bl-pg{margin-top:24px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}' +
          '.sv .bl-c{display:block;text-decoration:none;color:inherit;cursor:pointer}' +
          '.sv .bl-th{aspect-ratio:1.82;border-radius:10px;overflow:hidden;border:1px solid #f2f5fa;background:#f2f5fa}.sv .bl-th img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .4s}.sv .bl-c:hover .bl-th img{transform:scale(1.04)}' +
          '.sv .bl-bd{padding-top:16px}.sv .bl-bd b{display:block;font-size:18px;line-height:1.5;font-weight:700;letter-spacing:-.025em;color:#191919;word-break:keep-all}' +
          '.sv .bl-bd small{display:block;margin-top:8px;font-size:14px;color:#8a929c}.sv .bl-m{display:flex;align-items:center;gap:10px;margin-top:10px}.sv .bl-m em{font-style:normal;padding:4px 10px;border-radius:32px;background:#f2f5fa;color:#5d6875;font-size:13px;font-weight:600}.sv .bl-m small{margin:0}' +
          '.sv .bl-all{margin-top:110px;display:grid;grid-template-columns:220px 1fr;gap:56px;align-items:start}' +
          '.sv .bl-side{position:sticky;top:100px}.sv .bl-q{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1px solid #d4d7e1;border-radius:8px;background:#fff}.sv .bl-q svg{flex:none;width:18px;height:18px;color:#8a929c}.sv .bl-q input{border:0;outline:0;background:none;width:100%;font:inherit;font-size:15px}' +
          '.sv .bl-cat{margin-top:16px;display:flex;flex-direction:column;gap:6px}.sv .bl-cat button{text-align:left;padding:10px 16px;border:0;border-radius:8px;background:transparent;color:#191919;font:inherit;font-size:15px;font-weight:500;cursor:pointer}.sv .bl-cat button:hover{background:#f7f9fc}.sv .bl-cat button.on{background:#eef1f6;font-weight:700}' +
          '.sv .bl-all>*,.sv .bl-c{min-width:0}.sv .bl-pg{grid-template-columns:repeat(3,minmax(0,1fr))}.sv .bl-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:44px 28px}.sv .bl-none{padding:60px 0;text-align:center;color:#8a929c}' +
          '@media (max-width:960px){.sv .bl-pg{grid-template-columns:1fr 1fr}.sv .bl-pg .bl-c:nth-child(3){display:none}.sv .bl-all{grid-template-columns:minmax(0,1fr);gap:24px}.sv .bl-pg{grid-template-columns:repeat(2,minmax(0,1fr))}.sv .bl-side{position:static}.sv .bl-cat{flex-direction:row;overflow-x:auto;gap:6px;scrollbar-width:none}.sv .bl-cat::-webkit-scrollbar{display:none}.sv .bl-cat button{flex:none;white-space:nowrap}}' +
          '@media (max-width:560px){.sv .bl-h{padding-top:120px}.sv .bl-pg,.sv .bl-g{grid-template-columns:minmax(0,1fr)}.sv .bl-pg .bl-c:nth-child(3){display:block}.sv .bl-bd b{font-size:16.5px}.sv .bl-pop{margin-top:56px}.sv .bl-all{margin-top:72px}}' +
          '</style>';
        return css + '<section class="wrap bl-pop"><h2>인기 있는 글</h2><div class="bl-pg">' + pop.map(function (p) { return card(p, true); }).join('') + '</div></section>' +
          '<section class="wrap bl-all"><aside class="bl-side"><label class="bl-q"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="text" placeholder="검색"></label>' +
          '<div class="bl-cat">' + CATS.map(function (c, i) { return '<button type="button" data-k="' + c + '"' + (i ? '' : ' class="on"') + '>' + c + '</button>'; }).join('') + '</div></aside>' +
          '<div><div class="bl-g">' + list.map(function (p) { return card(p, false); }).join('') + '</div><p class="bl-none" style="display:none">검색 결과가 없습니다.</p></div></section>';
      }
    },
    // 11/26 사용자 "누르면 인터뷰 나와야 할듯" + datarize 글 상세(commerce-leaders-night-2026-recap)처럼, 칼럼도 마찬가지
    // 구조: 분류 → 제목 → 요약 → 날짜 → 대표 이미지 → 한눈에 보기 → 소제목별 본문 → 마치며 → 정보 상자 → 함께 보면 좋은 콘텐츠
    article: {
      title: '',
      hero: function () { return ''; },
      custom: function () {
        var A = window.MK_ART || { cases: [], posts: [] };
        var id = document.body.getAttribute('data-id'), isCase = document.body.getAttribute('data-kind') === 'case';
        if (!isCase && !window.MK_COLS) DATA.column.custom();
        var esc = function (t) { return String(t); };
        var o, rel, back;
        if (isCase) {
          var ci = SLUG_CASE.indexOf(id), c = A.cases[ci] || A.cases[0];
          if (window.MK_STORY && MK_STORY[id]) { this.title = c.company + ' 진행 사례'; return storyPage(c, ci, MK_STORY[id], A); }
          o = { cat: c.cat, h1: c.h1, lead: c.lead, date: c.date, img: c.img, imgFit: 'contain', sum: c.sum,
            secs: c.sec.map(function (x) { return { h: x[0], p: x[1], list: x[2] }; }), info: c.info, infoT: '기업 정보', end: '' };
          this.title = c.company + ' 진행 사례';
          back = ['/ko/cases/', '진행 사례'];
          rel = SLUG_CASE.map(function (sl, i) { return i; }).filter(function (i) { return i !== ci; }).slice(0, 3).map(function (i) {
            var x = A.cases[i]; return { href: '/ko/cases/' + SLUG_CASE[i] + '/', img: x.img, fit: 'cover', t: x.h1.split(' | ')[0], d: x.company + ' · 바이어 연결 ' + x.metric + '건' };
          });
        } else {
          var pi = SLUG_COL.indexOf(id), P = window.MK_COLS || [], m = P[pi] || {}, b = A.posts[pi] || A.posts[0];
          o = { cat: m.c, h1: m.t, lead: b.lead, date: b.date, img: m.img, sum: b.sum,
            secs: b.sec.map(function (x) { return { h: x[0], p: x[1], list: x[2] }; }), info: b.info, infoT: '행사 정보', end: b.end };
          this.title = m.t;
          back = ['/ko/column/', '칼럼'];
          var same = P.map(function (x, i) { return i; }).filter(function (i) { return i !== pi && P[i].c === m.c; });
          var rest = P.map(function (x, i) { return i; }).filter(function (i) { return i !== pi && same.indexOf(i) < 0; });
          rel = same.concat(rest).slice(0, 3).map(function (i) { return { href: '/ko/column/' + P[i].s + '/', img: P[i].img, fit: 'cover', t: P[i].t, d: P[i].d }; });
        }
        var body = '';
        o.secs.forEach(function (x, i) {
          body += (x.label ? '<span class="ar-lb">' + x.label + '</span>' : '') + (x.label ? '<h3 class="ar-q">' + x.h + '</h3>' : '<h2>' + x.h + '</h2>') + '<p>' + x.p + '</p>' +
            (x.list ? '<ul>' + x.list.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul>' : '');
          if (o.quote && i === 2) body += '<blockquote class="ar-pq"><p>' + o.quote + '</p><cite>' + o.quoteBy + '</cite></blockquote>';
        });
        if (o.end) body += '<h2>마치며</h2><p>' + o.end + '</p>';
        if (o.info) body += '<div class="ar-info"><h4>' + o.infoT + '</h4><ul>' + o.info.map(function (x) { return '<li><b>' + x[0] + '</b><span>' + x[1] + '</span></li>'; }).join('') + '</ul></div>';
        var css = '<style>' +
          '.sv .ar{max-width:760px;margin:0 auto;padding:150px 24px 0}' +
          '.sv .ar-back{display:inline-flex;align-items:center;gap:6px;font-size:14.5px;font-weight:600;color:#6b7078;text-decoration:none}.sv .ar-back:hover{color:#191919}' +
          '.sv .ar-cat{display:block;margin-top:28px;font-size:15px;font-weight:700;color:#13a17f}' +
          '.sv .ar h1{margin:12px 0 0;text-align:left;font-size:clamp(28px,3vw,38px);line-height:1.42;font-weight:800;letter-spacing:-.04em;color:#191919;word-break:keep-all}' +
          '.sv .ar-lead{margin:20px 0 0;font-size:18px;line-height:1.75;color:#5d6875;word-break:keep-all}.sv .ar-date{display:block;margin-top:16px;font-size:14px;color:#8a929c}' +
          '.sv .ar-hero{margin-top:36px;aspect-ratio:1.82;border-radius:14px;overflow:hidden;background:#f2f5fa;border:1px solid #eef1f5}.sv .ar-hero img{display:block;width:100%;height:100%;object-fit:cover}.sv .ar-hero.contain img{object-fit:contain;background:#fff}' +
          '.sv .ar-sum{margin-top:48px;padding:28px 30px;border-radius:12px;background:#f2f5fa}.sv .ar-sum h3{margin:0;font-size:19px;font-weight:800}.sv .ar-sum ul{margin:14px 0 0;padding-left:20px}.sv .ar-sum li{margin-top:8px;font-size:16.5px;line-height:1.7;color:#33373d}' +
          '.sv .ar-body{margin-top:8px}.sv .ar-body h2{margin:64px 0 0;text-align:left;font-size:26px;line-height:1.45;font-weight:800;letter-spacing:-.035em;color:#191919}' +
          '.sv .ar-lb{display:block;margin-top:64px;font-size:14px;font-weight:700;color:#13a17f}.sv .ar-q{margin:10px 0 0;font-size:23px;line-height:1.5;font-weight:800;letter-spacing:-.03em;color:#191919}' +
          '.sv .ar-body p{margin:18px 0 0;font-size:17px;line-height:1.9;color:#33373d;word-break:keep-all}.sv .ar-body ul{margin:16px 0 0;padding-left:22px}.sv .ar-body li{margin-top:8px;font-size:17px;line-height:1.75;color:#33373d}' +
          '.sv .ar-pq{margin:56px 0 0;padding:6px 0 6px 26px;border-left:4px solid #27c9a1}.sv .ar-pq p{margin:0;font-size:24px;line-height:1.55;font-weight:800;letter-spacing:-.03em;color:#0b2470}.sv .ar-pq cite{display:block;margin-top:12px;font-style:normal;font-size:14.5px;color:#6b7078}' +
          '.sv .ar-info{margin-top:56px;padding:26px 30px;border-radius:12px;border:1px solid #e3e7ec}.sv .ar-info h4{margin:0;font-size:17px;font-weight:800}.sv .ar-info ul{margin:14px 0 0;padding:0;list-style:none}.sv .ar-info li{display:flex;gap:16px;padding:9px 0;border-top:1px solid #f0f2f5;font-size:15.5px}.sv .ar-info li:first-child{border-top:0}.sv .ar-info b{flex:none;width:96px;color:#6b7078;font-weight:600}' +
          '.sv .ar-rel{max-width:1120px;margin:120px auto 0;padding:0 24px}.sv .ar-rel h2{margin:0;text-align:left;font-size:24px;font-weight:800;letter-spacing:-.03em}' +
          '.sv .ar-rg{margin-top:24px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.sv .ar-rg a{text-decoration:none;color:inherit}.sv .ar-rg .th{aspect-ratio:1.82;border-radius:10px;overflow:hidden;border:1px solid #eef1f5;background:#f2f5fa}.sv .ar-rg img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .4s}.sv .ar-rg a:hover img{transform:scale(1.04)}' +
          '.sv .ar-rg b{display:block;margin-top:14px;font-size:17px;line-height:1.5;font-weight:700;letter-spacing:-.02em;word-break:keep-all}.sv .ar-rg small{display:block;margin-top:6px;font-size:13.5px;color:#8a929c}' +
          '@media (max-width:760px){.sv .ar{padding-top:110px}.sv .ar-lead{font-size:16px}.sv .ar-body h2{font-size:22px;margin-top:48px}.sv .ar-q{font-size:19px}.sv .ar-lb{margin-top:48px}.sv .ar-body p,.sv .ar-body li{font-size:16px}.sv .ar-pq p{font-size:19px}.sv .ar-sum,.sv .ar-info{padding:22px}.sv .ar-rg{grid-template-columns:minmax(0,1fr)}.sv .ar-rel{margin-top:80px}}' +
          '</style>';
        return css + '<article class="ar"><a class="ar-back" href="' + back[0] + '">← ' + back[1] + '</a><span class="ar-cat">' + o.cat + '</span><h1>' + o.h1 + '</h1>' +
          '<p class="ar-lead">' + o.lead + '</p><span class="ar-date">' + o.date + '</span>' +
          '<div class="ar-hero' + (o.imgFit === 'contain' ? ' contain' : '') + '"><img src="' + o.img + '" alt=""></div>' +
          '<div class="ar-sum"><h3>한눈에 보기</h3><ul>' + o.sum.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
          '<div class="ar-body">' + body + '</div></article>' +
          '<section class="ar-rel"><h2>함께 보면 좋은 콘텐츠</h2><div class="ar-rg">' + rel.map(function (r) {
            return '<a href="' + r.href + '"><div class="th"><img src="' + r.img + '" alt=""></div><b>' + r.t + '</b><small>' + r.d + '</small></a>'; }).join('') + '</div></section>';
      }
    },
    // 11/26 사용자 "멋사 부트캠프(bootcamp.likelion.net/school/kdt-backendj-29th)처럼 쭉 랜딩이면 좋겠어"
    // 섹션 순서: 히어로 → 핵심 강점 → 진행 중 프로그램 정보 → 문장 띠 → 프로그램 구성 → 일정 → 상담회 하루 → 유형 탭 → 성과 → 비교 → 참가 기업 이야기 → 끝까지 4가지 → FAQ
    partner: {
      title: '파트너 프로그램',
      hero: function () {
        return '<section class="pt-hero"><div class="pt-w"><span class="pt-eb">Partner Program</span><h1>기관·지자체와 함께<br>지역 기업의 베트남 진출을 만듭니다</h1>' +
          '<p>수출상담회 하루로 끝나지 않습니다. 바이어 모집부터 상담, 후속 관리까지 <br>메이크노브가 기관과 함께 3개월 프로그램으로 운영합니다.</p>' +
          '<div class="btns"><a class="p">상담 신청</a></div>' +
          '</div></section>';
      },
      custom: function () {
        var IMG = '/_mk/img/';
        var sec = function (cls, inner) { return '<section class="pt-s ' + cls + '"><div class="pt-w">' + inner + '</div></section>'; };
        var head = function (eb, h, p) { return '<div class="pt-hd">' + (eb ? '<span>' + eb + '</span>' : '') + '<h2>' + h + '</h2>' + (p ? '<p>' + p + '</p>' : '') + '</div>'; };

        // 1) 핵심 강점
        var K = [['바이어 사전 확인', '상담회 전에 관심 있는 바이어를<br>먼저 확인하고 매칭합니다', IMG + 'human-meeting.webp'],
                 ['현지 상담회 운영', '호치민 현장에서 장소·통역·일정을<br>모두 운영합니다', IMG + 'human-venue.webp'],
                 ['참가 기업 지원', '베트남어 자료와 상세페이지를<br>참가 기업별로 준비합니다', IMG + 'human-booths.webp'],
                 ['성과 리포트', '상담 결과와 후속 진행을<br>기관에 리포트로 공유합니다', IMG + 'human-seminar.webp']];
        var s1 = sec('pt-k', head('', '핵심 강점') + '<div class="pt-kg">' + K.map(function (k) {
          return '<div class="pt-kc"><div class="ph" style="background-image:url(' + k[2] + ')"></div><div class="bd"><em>' + k[0] + '</em><b>' + k[1] + '</b></div></div>'; }).join('') + '</div>');

        // 2) 진행 중인 프로그램 (11/26 사용자: 표 대신 현재 진행 중인 프로그램 카드, 누르면 그 행사 랜딩으로) — 새 행사는 PG에 한 줄 추가
        var PG = [
          { st: '진행 중', t: 'KFESTA 호치민 한국–베트남 비즈니스 상담회', d: '2026. 12. 11.', place: '호치민 호텔 니코 사이공', who: '대구 지역 기업', with: 'DAEGU MADE · 메이크노브', img: IMG + 'human-booths.webp', url: 'https://kfesta.vn/projects/export2026/' },
          // 11/26 사용자 "2027 진행 예정인 행사도 그냥 넣어놔" (일정·내용 예시, 확정되면 수정)
          { st: '2027 예정', t: '2027 대구기업 베트남 온라인 바이어 커넥트 지원사업', d: '2027년 상반기', place: '온라인 미팅 · 호치민 현지', who: '대구 지역 기업', with: '지자체 · 메이크노브', img: IMG + 'human-meeting.webp', url: '' },
          { st: '2027 예정', t: '2027 KFESTA 호치민 한국–베트남 비즈니스 상담회', d: '2027년 하반기', place: '베트남 호치민', who: '지역 기업', with: 'DAEGU MADE · 메이크노브', img: IMG + 'human-seminar.webp', url: 'https://kfesta.vn/' }
        ];
        var s2 = sec('pt-i', head('', '진행 중·예정 프로그램') + '<div class="pt-pg">' + PG.map(function (g, n) {
          var inner = '<div class="ph" style="background-image:url(' + g.img + ')"><em' + (g.st === '진행 중' ? '' : ' class="soon"') + '>' + g.st + '</em></div>' +
            '<div class="bd"><b>' + g.t + '</b><ul><li><span>일시</span>' + g.d + '</li><li><span>장소</span>' + g.place + '</li><li><span>대상</span>' + g.who + '</li><li><span>함께하는 곳</span>' + g.with + '</li></ul>' +
            (g.url ? '<i>행사 페이지 보기 →</i>' : '<i class="q">문의하기</i>') + '</div>';
          return g.url ? '<a class="pt-pc' + (n ? ' sm' : '') + '" href="' + g.url + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="pt-pc' + (n ? ' sm' : '') + '">' + inner + '</div>';
        }).join('') + '</div>');

        // 3) 문장 띠
        var s3 = '<section class="pt-band" style="background-image:linear-gradient(rgba(11,20,48,.72),rgba(11,20,48,.72)),url(' + IMG + 'human-venue.webp)"><div class="pt-w"><p>상담회에 나가도 성과가 없다면?</p><h2>만나기 전에 확인하고, 만난 뒤에도 이어가는<br>3개월 바이어 프로그램</h2>' +
          '<span>참가 기업마다 관심 있는 바이어를 먼저 확인해 상담을 잡고, 상담 뒤에는 샘플·견적까지 후속 진행을 관리합니다.</span></div></section>';

        // 4) 프로그램 구성 (좌우 번갈아)
        var R = [['시장조사', '참가 기업별 베트남 시장 적합도를 먼저 확인합니다', 'MAKENOV AI가 시장 규모, 경쟁 제품, 현지 가격대를 조사해 기업마다 진출 가능성을 평가합니다.', '/_mk/biz/_nimg/images_destinations_tokyo.webp'],
                 ['바이어 모집·평가', '관심 있는 바이어만 골라 상담을 잡습니다', '베트남어 콘텐츠와 바이어풀로 문의를 모으고, 수입 이력과 규모를 평가해 상담 대상을 정합니다.', '/_mk/biz/_nimg/images_destinations_london.webp'],
                 ['맞춤 구성', '기관의 목적에 맞춰 프로그램을 구성합니다', '현지 상담회, 온라인 미팅, 지원사업 연계 중에서 기관의 예산과 대상 기업, 목표에 맞는 방식으로 구성합니다. 상담회가 필요하면 장소·통역·일정까지 메이크노브가 운영합니다.', IMG + 'human-seminar.webp'],
                 ['후속 관리', '상담 이후 샘플·견적까지 이어갑니다', '상담마다 회의록을 남기고, 샘플 발송과 견적 협의까지 진행 상황을 기관에 공유합니다.', IMG + 'human-meeting.webp']];
        var s4 = sec('pt-r', head('Program', '프로그램 구성') + R.map(function (r, i) {
          return '<div class="pt-row' + (i % 2 ? ' rv' : '') + '"><div class="tx"><em>' + String(i + 1).padStart(2, '0') + ' · ' + r[0] + '</em><h3>' + r[1] + '</h3><p>' + r[2] + '</p></div><div class="ph" style="background-image:url(' + r[3] + ')"></div></div>'; }).join(''));

        // 5) 일정
        var T = [['1개월 차', '프로그램 기획', '기관과 대상 업종·기업 수·일정을 정합니다'], ['1개월 차', '참가 기업 모집', '지역 기업을 모집하고 기업별 자료를 받습니다'], ['2개월 차', '시장조사·자료 현지화', '진출 가능성 평가와 베트남어 자료를 준비합니다'],
                 ['2개월 차', '바이어 모집·평가', '문의를 모으고 상담 대상을 정합니다'], ['3개월 차', '현지 상담회', '호치민에서 1:1 상담을 진행합니다'], ['3개월 차', '후속 관리·리포트', '샘플·견적 진행과 성과를 리포트로 정리합니다']];
        var s5 = sec('pt-t', head('', '3개월 진행 일정') + '<ol class="pt-tl">' + T.map(function (t, i) {
          return '<li><i>' + (i + 1) + '</i><em>' + t[0] + '</em><b>' + t[1] + '</b><span>' + t[2] + '</span></li>'; }).join('') + '</ol><p class="pt-note">*일정은 기관과 협의해 조정할 수 있습니다.</p>');

        // 6) 상담회 하루
        var D = [['STEP 1', '등록·사전 브리핑', '09:00 - 10:00', ['참가 기업 등록', '바이어별 관심 내용 브리핑']], ['STEP 2', '1:1 바이어 상담', '10:00 - 13:00', ['기업별 사전 매칭된 바이어 상담', '테이블마다 통역 배치']],
                 ['STEP 3', '추가 상담·현장 매칭', '14:00 - 17:00', ['현장 방문 바이어 추가 매칭', '샘플·견적 요청 접수']], ['STEP 4', '결과 정리', '17:00 - 18:00', ['상담별 회의록 정리', '후속 일정 확정']]];
        var s6 = sec('pt-d', head('', '상담회 하루는 이렇게 진행됩니다', '모든 상담은 사전에 관심을 확인한 바이어와 진행하고, 당일 결과는 회의록으로 남깁니다.') + '<div class="pt-dg">' + D.map(function (d) {
          return '<div class="pt-dc"><em>' + d[0] + '</em><b>' + d[1] + '</b><small>' + d[2] + '</small><ul>' + d[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join('') + '</div>');

        // 7) 유형 탭
        var TB = [['수출상담회', '지역 기업과 베트남 바이어가 현지에서 만나는 상담회', ['관심 바이어 사전 매칭', '현지 장소·통역·일정 운영', '상담별 회의록과 후속 관리', '기관용 성과 리포트']],
                  ['온라인 바이어 커넥트', '출장 없이 온라인으로 베트남 바이어를 만나는 프로그램', ['기업별 진출 가능성 평가', '베트남어 자료 현지화', '온라인 미팅과 통역', '샘플·견적 후속 관리']],
                  ['지원사업 연계', '기관의 수출 지원사업에 메이크노브 서비스를 연계', ['지원사업 기획·운영 협의', '참가 기업 모집 지원', '바이어 인바운드 운영', '사업 결과 보고 자료']]];
        var s7 = sec('pt-tb', head('', '함께 운영할 수 있는 프로그램') + '<div class="pt-tabs">' + TB.map(function (t, i) { return '<button type="button" data-i="' + i + '"' + (i ? '' : ' class="on"') + '>' + t[0] + '</button>'; }).join('') + '</div>' +
          TB.map(function (t, i) { return '<div class="pt-pane' + (i ? '' : ' on') + '" data-i="' + i + '"><h3>' + t[1] + '</h3><ul>' + t[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }).join(''));

        // 8) 성과 (진행 사례 카드 흐름)
        var C = [["라지", 91, "images_destinations_bangkok.webp", "firessak"], ["와츠", 64, "images_destinations_tokyo.webp", "wats"], ["FRT로보틱스", 62, "images_destinations_europe.webp", "frt-robotics"], ["오토랩스", 57, "images_destinations_london.webp", "autolabs"], ["블랑코퍼레이션", 44, "images_destinations_hanoi.webp", "blanc"], ["세광하이테크", 38, "mk_prod_sekwang.jpg", "sekwang"], ["짐보로보틱스", 35, "mk_prod_jimbo.png", "jimbo"], ["제이씨티", 32, "mk_prod_jct.png", "jct"], ["동진침장", 16, "mk_prod_dongjin.jpg", "dongjin"]];
        var cc = C.map(function (c) { return '<a class="pt-cc" href="/ko/cases/' + c[3] + '/"><div class="ph" style="background-image:url(/_mk/biz/_nimg/' + c[2] + ')"></div><b>' + c[0] + '</b><span>바이어 연결 ' + c[1] + '건</span></a>'; }).join('');
        var s8 = '<section class="pt-s pt-c"><div class="pt-w">' + head('', '기업별 베트남 바이어 연결') + '</div><div class="pt-mq"><div class="pt-mt">' + cc + cc + '</div></div><div class="pt-w"><p class="pt-note">*메이크노브 진행 사례 기준</p></div></section>';

        // 9) 비교
        var V = [['바이어 모집', '주최 측이 배정한 바이어', '관심을 먼저 확인한 바이어'], ['상담 준비', '기업이 각자 준비', '베트남어 자료를 기업별로 준비'], ['현장 운영', '기관이 직접 운영', '장소·통역·일정을 메이크노브가 운영'], ['상담 이후', '연락이 끊기기 쉬움', '샘플·견적까지 후속 관리'], ['성과 확인', '참가 기업 수 중심', '상담·후속 진행 단계별 리포트']];
        var s9 = sec('pt-v', head('', '기관 단독 운영과 무엇이 다를까요?') + '<div class="pt-vt"><div class="hd"><span></span><span>기관 단독 운영</span><span>메이크노브와 함께</span></div>' + V.map(function (v) {
          return '<div><b>' + v[0] + '</b><span>' + v[1] + '</span><span class="m">' + v[2] + '</span></div>'; }).join('') + '</div>');

        // 10) 참가 기업 이야기
        var Q = [["드론 배터리 화재에 쓰고 싶다고 합니다", "라지 · 파이어싹 질식소화덮개"], ["딸기 농가들이 시험 재배를 계획하고 있습니다", "와츠 · 수경재배 베드"], ["베트남 공장에서 직접 시연하기로 했습니다", "FRT로보틱스 · StepUp NEO 웨어러블 로봇"], ["육안으로 하던 검사를 AI로 바꾸고 싶어 합니다", "오토랩스 · AutoVision · AutoBrics"], ["이미 매장에서 팔던 제품, 직접 거래를 원했습니다", "블랑코퍼레이션 · 헬로우슬립 침구"], ["품질과 가격을 갖춘 새 공급처를 찾고 있었습니다", "세광하이테크 · 유압 피팅 S-FITTING"]];
        var s10 = sec('pt-q', head('', '기업별 상담 이야기') + '<div class="pt-qg">' + Q.map(function (q) { return '<div class="pt-qc"><b>' + q[0] + '</b><span>' + q[1] + '</span></div>'; }).join('') + '</div>');

        // 11) 끝까지 4가지
        var E = [['사전 매칭', '관심 있는 바이어만', '상담 전에 바이어의 관심과 조건을 먼저 확인합니다'], ['통역·회의록', '언어 걱정 없이', '모든 상담에 통역을 두고 회의록을 남깁니다'],
                 ['후속 관리', '상담 뒤에도', '샘플 발송과 견적 협의까지 진행을 챙깁니다'], ['성과 리포트', '기관이 확인할 수 있게', '상담과 후속 진행을 단계별로 정리해 공유합니다']];
        var s11 = '<section class="pt-e"><div class="pt-w"><p>상담회는 하루지만, 거래는 그다음부터입니다.</p><h2>메이크노브가 끝까지 함께하는 4가지</h2><div class="pt-eg">' + E.map(function (e) {
          return '<div><b>' + e[0] + '</b><em>' + e[1] + '</em><span>' + e[2] + '</span></div>'; }).join('') + '</div></div></section>';

        // 12) FAQ
        var FC = ['전체', '참가', '운영', '비용', '기타'];
        var F = [['참가', '어떤 기관이 함께할 수 있나요?', '지자체, 공공기관, 협회·단체, 전시·행사 주최사 등 지역 기업의 수출을 지원하는 곳이면 함께할 수 있습니다.'],
                 ['참가', '참가 기업 모집도 도와주나요?', '기관과 협의해 모집 안내 자료와 신청 페이지를 준비하고, 기업별 자료 접수를 함께 진행합니다.'],
                 ['운영', '상담회는 어디에서 열리나요?', '현재는 호치민에서 운영하고 있습니다. 대상 업종과 바이어 분포에 따라 하노이 등 다른 지역도 협의할 수 있습니다.'],
                 ['운영', '온라인으로만 진행할 수도 있나요?', '가능합니다. 온라인 바이어 커넥트 프로그램으로 출장 없이 온라인 미팅과 통역을 진행합니다.'],
                 ['비용', '비용은 어떻게 정해지나요?', '참가 기업 수, 상담 방식(현지·온라인), 운영 범위에 따라 달라집니다. 기관과 협의해 사업 예산에 맞춰 구성합니다.'],
                 ['기타', '성과는 어떻게 공유되나요?', '상담 수, 샘플·견적 등 후속 진행 단계를 정리한 리포트를 기관에 제공합니다.']];
        var s12 = sec('pt-f', head('', '자주 묻는 질문') + '<div class="pt-fc">' + FC.map(function (c, i) { return '<button type="button" data-k="' + c + '"' + (i ? '' : ' class="on"') + '>' + c + '</button>'; }).join('') + '</div>' +
          '<div class="pt-fl">' + F.map(function (f) { return '<details data-c="' + f[0] + '"><summary>[' + f[0] + '] ' + f[1] + '</summary><p>' + f[2] + '</p></details>'; }).join('') + '</div>');

        if (!window.__ptBound) {
          window.__ptBound = true;
          document.addEventListener('click', function (e) {
            var t = e.target.closest && e.target.closest('.pt-tabs button');
            if (t) {
              var i = t.getAttribute('data-i');
              document.querySelectorAll('.pt-tabs button').forEach(function (x) { x.classList.toggle('on', x === t); });
              document.querySelectorAll('.pt-pane').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-i') === i); });
              return;
            }
            var f = e.target.closest && e.target.closest('.pt-fc button');
            if (f) {
              var k = f.getAttribute('data-k');
              document.querySelectorAll('.pt-fc button').forEach(function (x) { x.classList.toggle('on', x === f); });
              document.querySelectorAll('.pt-fl details').forEach(function (d) { d.style.display = (k === '전체' || d.getAttribute('data-c') === k) ? '' : 'none'; });
            }
          });
        }

        var css = '<style>' +
          '.sv .pt-w{max-width:1120px;margin:0 auto;padding:0 24px}' +
          '.sv .pt-hero{padding:170px 0 100px;background:linear-gradient(160deg,#081a4f 0%,#0b2470 45%,#1f5fd0 85%,#27c9a1 130%);color:#fff;text-align:center}' +
          '.sv .pt-eb{display:inline-block;padding:7px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.3);font-size:14px;font-weight:700;letter-spacing:.02em}' +
          '.sv .pt-hero h1{word-break:keep-all;margin:22px 0 0;color:#fff;font-size:clamp(32px,4.2vw,56px);line-height:1.32;font-weight:800;letter-spacing:-.045em}' +
          '.sv .pt-hero p{word-break:keep-all;margin:24px 0 0;font-size:18px;line-height:1.75;color:rgba(255,255,255,.82)}.sv .pt-hero .btns{margin-top:36px;justify-content:center}' +
          '.sv .pt-hero .btns .p{background:#fff;color:#0b2470}.sv .pt-hero .btns .g{background:rgba(255,255,255,.12);color:#fff}' +
          '.sv .pt-chips{margin:56px auto 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(3,1fr);max-width:720px;border:1px solid rgba(255,255,255,.2);border-radius:18px;overflow:hidden}' +
          '.sv .pt-chips li{padding:20px 10px}.sv .pt-chips li+li{border-left:1px solid rgba(255,255,255,.2)}.sv .pt-chips b{display:block;font-size:26px;font-weight:800}.sv .pt-chips span{display:block;margin-top:4px;font-size:13.5px;color:rgba(255,255,255,.7)}' +
          '.sv .pt-s{padding:120px 0 0}.sv .pt-hd{text-align:center}.sv .pt-hd span{display:block;font-size:15px;font-weight:700;color:#13a17f}.sv .pt-hd h2{word-break:keep-all;margin:10px 0 0;font-size:clamp(28px,3vw,40px);line-height:1.38;font-weight:800;letter-spacing:-.04em;color:#191919}.sv .pt-hd p{margin:16px auto 0;max-width:640px;font-size:17px;line-height:1.7;color:#5d6875}' +
          '.sv .pt-note{margin:20px 0 0;font-size:13.5px;color:#8a929c;text-align:center}' +
          '.sv .pt-kg{margin-top:48px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:20px}.sv .pt-kc{border-radius:20px;overflow:hidden;background:#fff;border:1px solid #e6e9ed}.sv .pt-kc .ph{aspect-ratio:4/3;background:#ddd center/cover}.sv .pt-kc .bd{padding:22px 22px 26px}.sv .pt-kc em{font-style:normal;font-size:14px;font-weight:800;color:#13a17f}.sv .pt-kc b{display:block;margin-top:8px;font-size:17px;line-height:1.55;font-weight:700;color:#191919}' +
          '.sv .pt-pg{margin:44px auto 0;max-width:960px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.sv .pt-pc:not(.sm){grid-column:1/-1}.sv .pt-pc.sm{grid-template-columns:1fr}.sv .pt-pc.sm .ph{min-height:200px}.sv .pt-pc.sm .bd{padding:26px 28px 26px}.sv .pt-pc.sm b{font-size:19px}.sv .pt-pc .ph em.soon{background:#0b2470}.sv .pt-pc i.q{cursor:pointer}.sv .pt-pc{display:grid;grid-template-columns:1fr 1.15fr;border-radius:24px;overflow:hidden;background:#fff;border:1px solid #e3e7ec;text-decoration:none;color:inherit;transition:box-shadow .25s,transform .25s}.sv .pt-pc:hover{transform:translateY(-3px);box-shadow:0 18px 44px rgba(15,35,70,.1)}' +
          '.sv .pt-pc .ph{position:relative;min-height:280px;background:#ddd center/cover}.sv .pt-pc .ph em{position:absolute;left:18px;top:18px;font-style:normal;padding:6px 13px;border-radius:999px;background:#27c9a1;color:#fff;font-size:13px;font-weight:800}' +
          '.sv .pt-pc .bd{padding:36px 36px 32px;display:flex;flex-direction:column}.sv .pt-pc b{font-size:23px;line-height:1.45;font-weight:800;letter-spacing:-.035em;word-break:keep-all}.sv .pt-pc ul{margin:20px 0 0;padding:0;list-style:none}.sv .pt-pc li{display:flex;gap:14px;padding:9px 0;border-top:1px solid #f0f2f5;font-size:15.5px;font-weight:600}.sv .pt-pc li span{flex:none;width:86px;color:#8a929c;font-weight:500}.sv .pt-pc i{margin-top:auto;padding-top:22px;font-style:normal;font-size:15px;font-weight:800;color:#1f5fd0}' +
          '.sv .pt-band{margin-top:120px;padding:120px 0;background:center/cover no-repeat;color:#fff;text-align:center}.sv .pt-band p{margin:0;font-size:17px;color:#7fe3c8;font-weight:700}.sv .pt-band h2{word-break:keep-all;margin:14px 0 0;color:#fff;font-size:clamp(26px,3vw,40px);line-height:1.42;font-weight:800;letter-spacing:-.04em}.sv .pt-band span{display:block;margin:20px auto 0;max-width:640px;font-size:17px;line-height:1.75;color:rgba(255,255,255,.82)}' +
          '.sv .pt-row{margin-top:72px;display:grid;grid-template-columns:1fr 1.1fr;gap:64px;align-items:center}.sv .pt-row.rv .tx{order:2}.sv .pt-row em{font-style:normal;font-size:15px;font-weight:800;color:#13a17f}.sv .pt-row h3{margin:12px 0 0;font-size:28px;line-height:1.42;font-weight:800;letter-spacing:-.035em}.sv .pt-row p{margin:16px 0 0;font-size:17px;line-height:1.8;color:#5d6875}.sv .pt-row .ph{aspect-ratio:16/10;border-radius:22px;background:#eee center/cover}' +
          '.sv .pt-tl{margin:52px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;position:relative}.sv .pt-tl:before{content:"";position:absolute;left:4%;right:4%;top:18px;height:2px;background:#d8f3ea}' +
          '.sv .pt-tl li{position:relative;text-align:center}.sv .pt-tl i{display:flex;margin:0 auto;width:38px;height:38px;border-radius:50%;background:#27c9a1;color:#fff;font-style:normal;font-weight:800;align-items:center;justify-content:center;position:relative}.sv .pt-tl em{display:block;margin-top:14px;font-style:normal;font-size:13px;font-weight:700;color:#13a17f}.sv .pt-tl b{display:block;margin-top:6px;font-size:16.5px;font-weight:800}.sv .pt-tl span{display:block;margin-top:8px;font-size:14px;line-height:1.6;color:#6b7078;word-break:keep-all}' +
          '.sv .pt-dg{margin-top:48px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.sv .pt-dc{padding:28px 24px;border-radius:20px;background:#0b2470;color:#fff}.sv .pt-dc em{font-style:normal;font-size:13px;font-weight:800;color:#7fe3c8}.sv .pt-dc b{display:block;margin-top:10px;font-size:20px;font-weight:800}.sv .pt-dc small{display:block;margin-top:4px;font-size:14px;color:rgba(255,255,255,.65)}.sv .pt-dc ul{margin:18px 0 0;padding-left:18px}.sv .pt-dc li{margin-top:6px;font-size:14.5px;line-height:1.6;color:rgba(255,255,255,.88)}' +
          '.sv .pt-tabs{margin:44px auto 0;max-width:720px;display:grid;grid-template-columns:repeat(3,1fr);padding:6px;border-radius:14px;background:#eef1f6}.sv .pt-tabs button{padding:14px 8px;border:0;border-radius:10px;background:transparent;font:inherit;font-size:16px;font-weight:700;color:#6b7078;cursor:pointer}.sv .pt-tabs button.on{background:#fff;color:#0b2470;box-shadow:0 2px 10px rgba(0,0,0,.06)}' +
          '.sv .pt-pane{display:none;margin:28px auto 0;max-width:820px;padding:36px 40px;border-radius:22px;border:1px solid #e6e9ed;background:#fff}.sv .pt-pane.on{display:block}.sv .pt-pane h3{margin:0;font-size:22px;font-weight:800;letter-spacing:-.03em}.sv .pt-pane ul{margin:18px 0 0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:12px}.sv .pt-pane li{padding:16px 18px;border-radius:12px;background:#f3f7ff;font-size:16px;font-weight:600;color:#1f3a7a}' +
          '.sv .pt-mq{margin-top:44px;overflow:hidden}.sv .pt-mt{display:flex;gap:20px;width:max-content;animation:ptMq 40s linear infinite}.sv .pt-mq:hover .pt-mt{animation-play-state:paused}@keyframes ptMq{to{transform:translateX(-50%)}}' +
          '.sv .pt-cc{flex:none;width:300px;text-decoration:none;color:inherit}.sv .pt-cc .ph{aspect-ratio:1.5;border-radius:16px;border:1px solid #e3e7ec;background:#fff center/cover no-repeat}.sv .pt-cc b{display:block;margin-top:14px;font-size:17px;font-weight:800}.sv .pt-cc span{display:inline-block;margin-top:8px;padding:5px 11px;border-radius:999px;background:#27c9a1;color:#fff;font-size:13px;font-weight:800}' +
          '.sv .pt-vt{margin:44px auto 0;max-width:900px;border-radius:20px;overflow:hidden;border:1px solid #e3e7ec}.sv .pt-vt>div{display:grid;grid-template-columns:150px 1fr 1fr;align-items:center}.sv .pt-vt>div+div{border-top:1px solid #eef0f3}.sv .pt-vt>div>*{padding:18px 22px;font-size:16px;word-break:keep-all}' +
          '.sv .pt-vt .hd{background:#f6f8fa}.sv .pt-vt .hd span{font-weight:800;color:#6b7078}.sv .pt-vt .hd span:last-child{color:#0b2470}.sv .pt-vt b{color:#191919}.sv .pt-vt span{color:#8a929c}.sv .pt-vt .m{color:#0b2470;font-weight:700;background:#f1fbf8;align-self:stretch;display:flex;align-items:center}' +
          '.sv .pt-qg{margin-top:44px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.sv .pt-qc{padding:30px 28px;border-radius:20px;background:#fff;border:1px solid #e6e9ed}.sv .pt-qc b{display:block;font-size:19px;line-height:1.55;font-weight:800;letter-spacing:-.03em;color:#191919;word-break:keep-all}.sv .pt-qc span{display:block;margin-top:16px;font-size:14px;color:#8a929c}' +
          '.sv .pt-e{margin-top:120px;padding:110px 0;background:#0b1430;color:#fff;text-align:center}.sv .pt-e p{margin:0;font-size:17px;color:#7fe3c8;font-weight:700}.sv .pt-e h2{margin:14px 0 0;color:#fff;font-size:clamp(28px,3vw,40px);font-weight:800;letter-spacing:-.04em}' +
          '.sv .pt-eg{margin-top:52px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;text-align:left}.sv .pt-eg div{padding:30px 26px;border-radius:20px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}.sv .pt-eg b{display:block;font-size:21px;font-weight:800}.sv .pt-eg em{display:block;margin-top:8px;font-style:normal;font-size:14.5px;font-weight:700;color:#7fe3c8}.sv .pt-eg span{display:block;margin-top:14px;font-size:15px;line-height:1.65;color:rgba(255,255,255,.75)}' +
          '.sv .pt-fc{margin:40px auto 0;max-width:640px;display:grid;grid-template-columns:repeat(5,1fr);padding:6px;border-radius:14px;background:#eef1f6}.sv .pt-fc button{padding:12px 6px;border:0;border-radius:10px;background:transparent;font:inherit;font-size:15px;font-weight:700;color:#6b7078;cursor:pointer}.sv .pt-fc button.on{background:#fff;color:#0b2470}' +
          '.sv .pt-fl{margin:28px auto 0;max-width:860px}.sv .pt-fl details{border-bottom:1px solid #e6e9ed}.sv .pt-fl summary{list-style:none;cursor:pointer;padding:24px 8px;font-size:17.5px;font-weight:700}.sv .pt-fl summary::-webkit-details-marker{display:none}.sv .pt-fl p{margin:0;padding:0 8px 24px;font-size:16px;line-height:1.75;color:#5d6875}' +
          '@media (max-width:960px){.sv .pt-kg,.sv .pt-dg,.sv .pt-eg{grid-template-columns:repeat(2,minmax(0,1fr))}.sv .pt-row{grid-template-columns:1fr;gap:24px}.sv .pt-row.rv .tx{order:0}.sv .pt-tl{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:32px}.sv .pt-tl:before{display:none}.sv .pt-qg{grid-template-columns:1fr 1fr}}' +
          '@media (max-width:560px){.sv .pt-hero{padding:130px 0 70px}.sv .pt-hero p{font-size:15.5px}.sv .pt-hero h1{font-size:28px}.sv .pt-hero p br{display:none}.sv .pt-chips b{font-size:20px}.sv .pt-s{padding-top:84px}.sv .pt-kg,.sv .pt-dg,.sv .pt-eg,.sv .pt-qg{grid-template-columns:minmax(0,1fr)}' +
          '.sv .pt-pg{grid-template-columns:minmax(0,1fr)}.sv .pt-pc{grid-template-columns:1fr}.sv .pt-pc .ph{min-height:200px}.sv .pt-pc .bd{padding:24px 22px}.sv .pt-pc b{font-size:19px}.sv .pt-band{padding:80px 0;margin-top:84px}.sv .pt-band h2{font-size:21px}.sv .pt-row p,.sv .pt-hd p{font-size:16px}.sv .pt-row h3{font-size:22px}.sv .pt-tl{grid-template-columns:1fr 1fr}.sv .pt-tabs button{font-size:13.5px;line-height:1.35;padding:10px 4px}.sv .pt-pane{padding:24px 20px}.sv .pt-pane ul{grid-template-columns:1fr}' +
          '.sv .pt-vt>div{grid-template-columns:88px 1fr 1fr}.sv .pt-vt>div>*{padding:14px 10px;font-size:13.5px}.sv .pt-e{padding:80px 0;margin-top:84px}.sv .pt-fc button{font-size:13px}.sv .pt-cc{width:240px}}' +
          '</style>';
        return css + s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8 + s9 + s10 + s11 + s12;
      }
    }
  };
  var d = DATA[page];
  if (!d) return;

  var CSS = [
    'body[data-theme=light]{background:#fff;color:#16181c}',
    '.sv{font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.03em;color:#16181c}',
    '.sv .wrap{max-width:1120px;margin:0 auto;padding:0 20px}',
    '.sv section{padding-top:110px}',
    '.sv .hero{padding-top:150px;text-align:center}',
    '.sv .badge{display:inline-flex;gap:8px;align-items:center;padding:7px 14px;border-radius:999px;border:1px solid #e6e9ed;font-size:13.5px;font-weight:700;color:#3a3f46}.sv .badge i{width:7px;height:7px;border-radius:50%;background:#27c9a1}',
    '.sv h1{margin:20px 0 0;font-size:clamp(32px,4.8vw,54px);font-weight:800;letter-spacing:-.045em;line-height:1.28}',
    '.sv h1 em{font-style:normal;background:linear-gradient(90deg,#0b2470,#1f5fd0 60%,#27c9a1);-webkit-background-clip:text;background-clip:text;color:transparent}',
    '.sv .hero p{margin:18px auto 0;max-width:720px;font-size:17.5px;line-height:1.7;color:#6b7078;word-break:keep-all}.sv .hero p b{color:#13a17f}',
    '.sv .btns{margin-top:30px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}',
    '.sv .btns a{padding:15px 22px;border-radius:12px;font-size:15.5px;font-weight:800;text-decoration:none;cursor:pointer}.sv .btns .p{background:#0b2470;color:#fff}.sv .btns .g{background:#f1f3f6;color:#16181c}',
    // 그림 카드
    '.sv-vis{margin:64px auto 0;max-width:640px;padding:28px;border-radius:30px;background:linear-gradient(160deg,#f1fbf8,#f3f6ff)}.sv-vis.two{max-width:980px;display:grid;grid-template-columns:1.1fr 1fr;gap:18px}',
    '.sv-vis .card{background:#fff;border-radius:20px;padding:24px 26px;box-shadow:0 16px 40px rgba(20,30,40,.07);text-align:left}',
    '.sv-vis .k{font-size:13px;font-weight:800;color:#13a17f;margin-bottom:12px}',
    '.sv-vis .sig{display:flex;gap:14px;padding:11px 0;border-top:1px solid #f0f1f3;font-size:15px}.sv-vis .sig span{flex:none;width:44px;color:#9aa0a8;font-size:13px}.sv-vis .sig:last-child b{color:#9aa0a8}',
    '.sv-vis .bar{display:grid;grid-template-columns:72px 1fr 28px;gap:12px;align-items:center;padding:9px 0;font-size:15px;font-weight:700}.sv-vis .bar div{height:10px;border-radius:6px;background:#eef0f2;overflow:hidden}.sv-vis .bar em{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#3fd0ac,#13a17f)}.sv-vis .bar b{color:#0b2470;text-align:right}',
    '.sv-vis .fun{display:flex;justify-content:space-between;margin-top:10px;padding:14px 16px;border-radius:12px;background:#e6f7f2;font-size:15px;font-weight:800;min-width:200px;box-sizing:border-box}.sv-vis .fun b{color:#0b2470}.sv-vis .fun.last{background:#27c9a1;color:#fff}.sv-vis .fun.last b{color:#fff}',
    '.sv-vis .mt{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-top:1px solid #f0f1f3}.sv-vis .mt b{display:block;font-size:16px}.sv-vis .mt span{font-size:13.5px;color:#6b7078}',
    '.sv-vis .mt em{font-style:normal;font-size:12.5px;font-weight:800;padding:5px 10px;border-radius:999px}.sv-vis .mt .ok{background:#e6f7f2;color:#13a17f}.sv-vis .mt .wait{background:#fff3e6;color:#e8742a}',
    // 섹션 제목
    '.sv h2{margin:0;text-align:center;font-size:clamp(26px,3.4vw,38px);font-weight:800;letter-spacing:-.04em;line-height:1.3}',
    '.sv .s{margin:12px auto 0;text-align:center;font-size:16.5px;color:#6b7078;word-break:keep-all;max-width:640px}',
    // 기능 카드 4
    '.sv .feat{margin-top:44px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}',
    '.sv .feat div{padding:28px 24px;border-radius:20px;background:#f6f8fa}.sv .feat i{display:inline-flex;width:34px;height:34px;border-radius:10px;align-items:center;justify-content:center;background:#e6f7f2;color:#13a17f;font-style:normal;font-weight:800;font-size:14px}',
    '.sv .feat b{display:block;margin-top:16px;font-size:19px;font-weight:800}.sv .feat p{margin:8px 0 0;font-size:15px;line-height:1.65;color:#6b7078;word-break:keep-all}',
    // 결과·비교·방식
    '.sv .get{margin-top:44px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}',
    '.sv .get div{padding:30px 26px;border-radius:20px;border:1px solid #e6e9ed}.sv .get b{font-size:20px;font-weight:800}.sv .get p{margin:10px 0 0;font-size:15px;line-height:1.65;color:#6b7078;word-break:keep-all}',
    '.sv .types{grid-template-columns:1fr 1fr}',
    '.sv .vs{margin:44px auto 0;max-width:880px;border:1px solid #e6e9ed;border-radius:20px;overflow:hidden}',
    '.sv .vs div{display:grid;grid-template-columns:160px 1fr 1fr;border-top:1px solid #eef0f2}.sv .vs div:first-child{border-top:0;background:#f6f8fa;font-weight:800;font-size:14px}',
    '.sv .vs span{padding:18px 22px;font-size:15px;word-break:keep-all}.sv .vs span:first-child{font-weight:700;color:#3a3f46}.sv .vs span:last-child{color:#13a17f;font-weight:800}.sv .vs div:first-child span{color:#6b7078}',
    // 진행 흐름
    '.sv .flow{margin:44px auto 0;max-width:900px;display:grid;grid-template-columns:repeat(4,1fr);position:relative}',
    '.sv .flow:before{content:"";position:absolute;top:15px;left:12.5%;right:12.5%;height:3px;background:#cdeee3}',
    '.sv .flow div{position:relative;text-align:center}.sv .flow i{display:block;margin:0 auto;width:32px;height:32px;border-radius:50%;background:#fff;border:3px solid #27c9a1;box-sizing:border-box}',
    '.sv .flow em{display:block;margin-top:14px;font-style:normal;font-size:12.5px;font-weight:800;color:#a0a6ae}.sv .flow b{display:block;margin-top:4px;font-size:16px;font-weight:800;word-break:keep-all}',
    // CTA
    '.sv .cta{margin-top:120px;padding:60px 24px;border-radius:28px;text-align:center;background:linear-gradient(120deg,#0b2470,#1f5fd0 60%,#2fb995);color:#fff}',
    '.sv .cta h2{color:#fff}.sv .cta .btns .p{background:#fff;color:#0b2470}.sv .cta .btns .g{background:rgba(255,255,255,.15);color:#fff}',
    // 진행 사례·파트너 프로그램
    '.sv .stat{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.sv .stat div{padding:26px;border-radius:20px;background:#f1fbf8;text-align:center}.sv .stat b{display:block;font-size:34px;font-weight:800;color:#0b2470;letter-spacing:-.04em}.sv .stat span{display:block;margin-top:6px;font-size:14.5px;color:#6b7078;font-weight:600}',
    '.sv .cases{margin-top:28px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}',
    '.sv .case{border-radius:20px;overflow:hidden;border:1px solid #e6e9ed;background:#fff}.sv .case .ph{position:relative;aspect-ratio:16/10;background:#ddd center/cover no-repeat}',
    '.sv .case .ph span{position:absolute;top:12px;left:12px;padding:5px 11px;border-radius:999px;background:rgba(255,255,255,.92);font-size:12.5px;font-weight:800;color:#3a3f46}',
    '.sv .case .bd{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:18px 20px}.sv .case b{font-size:18px;font-weight:800}.sv .case em{font-style:normal;padding:6px 11px;border-radius:999px;background:#27c9a1;color:#fff;font-size:13px;font-weight:800;white-space:nowrap}',
    '.sv .ivs{margin-top:36px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.sv .iv{padding:26px;border-radius:20px;background:#f6f8fa}.sv .iv span{font-size:13px;font-weight:800;color:#13a17f}.sv .iv b{display:block;margin-top:10px;font-size:18px;font-weight:800;color:#9aa0a8}',
    '.sv .progs{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:18px}',
    '.sv .prog{padding:32px 30px;border-radius:24px;border:1px solid #e6e9ed}.sv .prog em{display:inline-block;font-style:normal;padding:5px 12px;border-radius:999px;background:#f1f3f6;color:#6b7078;font-size:12.5px;font-weight:800}.sv .prog em.on{background:#e6f7f2;color:#13a17f}',
    '.sv .prog b{display:block;margin-top:14px;font-size:22px;font-weight:800;line-height:1.4;word-break:keep-all}.sv .prog p{margin:10px 0 0;font-size:15.5px;line-height:1.7;color:#6b7078;word-break:keep-all}',
    '.sv .prog .tags{margin-top:18px;display:flex;flex-wrap:wrap;gap:8px}.sv .prog .tags span{padding:7px 12px;border-radius:10px;background:#f3f7ff;color:#1f5fd0;font-size:13.5px;font-weight:700}',
    '@media (max-width:960px){.sv .cases,.sv .ivs{grid-template-columns:1fr 1fr}.sv .progs{grid-template-columns:1fr}}',
    '@media (max-width:560px){.sv .cases,.sv .ivs,.sv .stat{grid-template-columns:1fr}}',
    '@media (max-width:960px){.sv .feat{grid-template-columns:1fr 1fr}.sv .get,.sv .types,.sv-vis.two{grid-template-columns:1fr}.sv .vs div{grid-template-columns:100px 1fr 1fr}}',
    '@media (max-width:560px){.sv .feat{grid-template-columns:1fr}.sv .flow{grid-template-columns:1fr 1fr;gap:24px 0}.sv .flow:before{display:none}.sv .hero{padding-top:120px}.sv .vs span{padding:14px 12px;font-size:13.5px}}'
  ].join('\n');

  var btns = '<div class="btns"><a class="p">상담 신청</a></div>';
  // 12/22 마지막 상담 신청 띠 = 토스페이먼츠 홈 마지막 띠(사용자 시안 A 선택, 린다식은 반려): 연한 하늘 면+색 번짐, 큰 제목 2줄, 체크 2줄, 버튼 2개
  var RCTA = '<style>.sv .rcta{position:relative;overflow:hidden;margin-top:100px;padding:120px 24px;text-align:center;background:linear-gradient(180deg,#eaf4ff 0%,#f5f9ff 100%)}' +
    '.sv .rcta:before,.sv .rcta:after{content:"";position:absolute;border-radius:50%;filter:blur(60px);opacity:.7;z-index:0;pointer-events:none}.sv .rcta:before{width:520px;height:520px;left:-160px;top:-120px;background:#bfe0ff}.sv .rcta:after{width:460px;height:460px;right:-140px;bottom:-160px;background:#c9f0e4}.sv .rcta>*{position:relative;z-index:1}' +
    '.sv .rcta h2{margin:0;font-size:48px;line-height:1.35;font-weight:700;letter-spacing:-1.5px;color:#191f28}' +
    '.sv .rcta ul{list-style:none;margin:32px 0 0;padding:0;display:inline-block;text-align:left}.sv .rcta li{margin-top:10px;font-size:19px;color:#4e5968;display:flex;align-items:center;gap:10px}' +
    '.sv .rcta li:before{content:"";width:18px;height:10px;border-left:2.5px solid #1f5fd0;border-bottom:2.5px solid #1f5fd0;transform:rotate(-45deg) translate(2px,-3px)}' +
    '.sv .rcta .bt{margin-top:40px;display:flex;gap:12px;justify-content:center}.sv .rcta .bt a{padding:15px 26px;border-radius:10px;font-size:17px;font-weight:600;text-decoration:none;cursor:pointer}' +
    '.sv .rcta .bt .rp{background:#1f5fd0;color:#fff}.sv .rcta .bt .rs{background:#dceafd;color:#1f5fd0}.mk-foot{margin-top:0!important}' +
    '@media (max-width:760px){.sv .rcta{margin-top:72px;padding:72px 20px}.sv .rcta h2{font-size:30px;letter-spacing:-1px}.sv .rcta li{font-size:16px}.sv .rcta .bt a{padding:13px 20px;font-size:15px}}</style>' +
    '<section class="rcta"><h2>베트남 바이어의 반응,<br>메이크노브와 확인해 보세요</h2>' +
    '<ul><li>제품에 맞는 베트남 바이어를 찾아 드려요.</li><li>상담부터 현지 미팅까지 메이크노브가 함께해요.</li></ul>' +
    '<div class="bt"><a class="rp">상담 신청</a><a class="rs" href="/ko/pricing/">요금 안내</a></div></section>';
  if (d.custom) {
    var stc = document.createElement('style'); stc.id = 'sv-css'; stc.textContent = CSS; document.head.appendChild(stc);
    (document.getElementById('sv-root') || document.body).insertAdjacentHTML('afterbegin',
      '<main class="sv">' + (d.hero ? d.hero() : '<div class="wrap hero"><span class="badge"><i></i>' + d.badge + '</span><h1>' + d.h1 + '</h1><p>' + d.sub + '</p>' + btns + '</div>') +
      d.custom() + RCTA + '</main>');
    document.title = d.title + ' | 메이크노브 MAKENOV';
    return;
  }
  // ── 11/25 사용자 "rinda.ai/platform/buyer-discovery 이런 레이아웃이 좋은데" ──
  // 좌우 히어로(앱 화면) → 숫자 띠 → 좌우 교차 기능 3줄(체크리스트+앱 화면) → 사례 강조 → 4칸 카드 → 다른 서비스 → FAQ → CTA
  function win(url, body) {
    return '<div class="lw"><div class="lw-bar"><img src="/_mk/m-color.png" alt=""><b>MAKENOV</b><span>' + url + '</span><u><i></i><i></i><i></i></u></div><div class="lw-bd">' + body + '</div></div>';
  }
  var W = {
    // MAKENOV AI
    aiHero: function () {
      var r = [['스킨케어', '호치민 이커머스 검색량 증가', 82], ['주방가전', '현지 유통사 신규 취급 검토', 76], ['스마트팜', '농업 법인 설비 도입 확대', 71], ['유압부품', '산업단지 수입 통관 증가', 68], ['운송로봇', '물류센터 자동화 수요', 64]];
      return win('시장 적합도', '<div class="lw-q">베트남 진출 가능성 평가 · 제품군 5개</div><div class="lw-chips"><span>베트남</span><span>이커머스</span><span>통관 데이터</span><span>최근 90일</span></div>' +
        '<div class="lw-tb"><div class="lw-th"><span>제품군</span><span>시장 신호</span><span>적합도</span></div>' + r.map(function (x, i) {
          return '<div class="lw-tr' + (i === 0 ? ' on' : '') + '"><span><b>' + x[0] + '</b></span><span>' + x[1] + '</span><span><em>' + x[2] + '</em></span></div>'; }).join('') +
        '</div><div class="lw-ft"><span>분석한 신호 1,280건 중 상위 5개</span><b>리포트 받기 →</b></div>');
    },
    aiA: function () {
      var b = [['시장 규모', 86], ['경쟁 강도', 58], ['가격 여지', 74], ['유통 접근성', 69]];
      return win('진출 가능성 리포트', '<div class="lw-h"><b>스킨케어 · 진출 가능성 리포트</b><em>적합도 82</em></div>' + b.map(function (x) {
        return '<div class="lw-bar2"><span>' + x[0] + '</span><div><i style="width:' + x[1] + '%"></i></div><b>' + x[1] + '</b></div>'; }).join('') +
        '<div class="lw-note">시장 규모와 가격 여지가 높아 온라인 셀러 경로로 먼저 진입하는 것을 권합니다.</div>');
    },
    aiB: function () {
      var p = [['경쟁 제품 A', '189,000₫'], ['경쟁 제품 B', '215,000₫'], ['경쟁 제품 C', '248,000₫'], ['우리 제품 제안가', '199,000₫']];
      return win('현지 가격대', '<div class="lw-h"><b>현지 가격대</b><em class="g">경쟁 제품 12개</em></div>' + p.map(function (x, i) {
        return '<div class="lw-row' + (i === 3 ? ' me' : '') + '"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join('') +
        '<div class="lw-note">현지 평균가 18~25만 동 구간에 들어갈 자리가 있습니다.</div>');
    },
    aiC: function () {
      var b = [['호치민 · 화장품 유통사', '관심 표시'], ['하노이 · 뷰티 셀러', '자료 요청'], ['다낭 · 드럭스토어 체인', '관심 표시']];
      return win('바이어 반응', '<div class="lw-h"><b>1차 바이어 반응</b><em>3곳</em></div>' + b.map(function (x) {
        return '<div class="lw-buyer"><i>' + x[0].slice(0, 1) + '</i><div><b>' + x[0] + '</b><span>소개 자료 확인 · 이번 주</span></div><em>' + x[1] + '</em></div>'; }).join(''));
    },
    // 바이어 인바운드
    inHero: function () {
      var f = [['콘텐츠 조회', '12,400', 100], ['상세페이지 방문', '3,180', 78], ['바이어풀 등록', '410', 58], ['바이어 문의', '91', 42]];
      return win('인바운드 리포트', '<div class="lw-q">INBOUND REPORT · 스킨케어 A사</div><div class="lw-chips"><span>베트남어 상세페이지</span><span>현지 콘텐츠</span><span>타깃 홍보</span></div>' + f.map(function (r, i) {
        return '<div class="lw-fun' + (i === 3 ? ' last' : '') + '" style="width:' + r[2] + '%"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') +
        '<div class="lw-ft"><span>최근 4주 기준</span><b>문의 보기 →</b></div>');
    },
    inA: function () {
      return win('베트남어 상세페이지', '<div class="lw-page"><div class="lw-ph"></div><b>Kem dưỡng ẩm phục hồi da</b><span>Thương hiệu Hàn Quốc · Đại lý độc quyền tại Việt Nam</span>' +
        '<div class="lw-pt"><em>Thành phần</em><em>Chứng nhận</em><em>Giá sỉ</em></div><div class="lw-btn">Liên hệ nhà cung cấp</div></div>');
    },
    inB: function () {
      var c = [['칼럼', '베트남 스킨케어 수입 트렌드 2026', '4,820'], ['영상', '유통사 대상 제품 소개 영상', '5,140'], ['칼럼', '한국 화장품 총판 계약 체크리스트', '2,440']];
      return win('콘텐츠', '<div class="lw-h"><b>현지 콘텐츠</b><em class="g">조회 12,400</em></div>' + c.map(function (x) {
        return '<div class="lw-row"><span><i class="tag">' + x[0] + '</i>' + x[1] + '</span><b>' + x[2] + '</b></div>'; }).join(''));
    },
    inC: function () {
      var b = [['호치민 · 화장품 유통사', '샘플 요청'], ['하노이 · 온라인 셀러', '견적 문의'], ['껀터 · 드럭스토어', '미팅 희망'], ['호치민 · 수입사', '견적 문의']];
      return win('바이어 문의', '<div class="lw-h"><b>바이어 문의</b><em>이번 달 91건</em></div>' + b.map(function (x) {
        return '<div class="lw-buyer"><i>' + x[0].slice(0, 1) + '</i><div><b>' + x[0] + '</b><span>바이어풀 등록 · 상세페이지 3회 방문</span></div><em>' + x[1] + '</em></div>'; }).join(''));
    },
    // 미팅 연결
    mtHero: function () {
      var m = [['11.26 14:00', '호치민 · 화장품 유통사', '확정'], ['11.28 10:00', '하노이 · 가전 수입사', '확정'], ['12.02 16:00', '다낭 · 농업 법인', '조율 중'], ['12.11 10:30', 'KFESTA 호치민 상담회', '현장']];
      return win('미팅 일정', '<div class="lw-q">MEETING · 이번 달 일정</div><div class="lw-chips"><span>통역 포함</span><span>회의록 제공</span><span>온라인 · 현지</span></div>' + m.map(function (r) {
        return '<div class="lw-mt"><div><b>' + r[0] + '</b><span>' + r[1] + '</span></div><em class="' + (r[2] === '확정' ? 'ok' : r[2] === '현장' ? 'on' : 'wait') + '">' + r[2] + '</em></div>'; }).join(''));
    },
    mtA: function () {
      var c = [['사업자 등록', '확인 완료'], ['유통 채널', '드럭스토어 42곳 · 온라인몰'], ['관심 제품', '보습 크림 · 선케어'], ['예상 발주', '첫 발주 컨테이너 1대']];
      return win('바이어 정보', '<div class="lw-h"><b>호치민 · 화장품 유통사</b><em>거래 가능</em></div>' + c.map(function (x) {
        return '<div class="lw-row"><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''));
    },
    mtB: function () {
      return win('미팅 상세', '<div class="lw-h"><b>11.26 (목) 14:00 · 온라인</b><em class="g">KST / ICT</em></div>' +
        '<div class="lw-row"><span>한국 시간</span><b>16:00</b></div><div class="lw-row"><span>베트남 시간</span><b>14:00</b></div><div class="lw-row"><span>통역</span><b>한–베 통역사 1명</b></div><div class="lw-row"><span>참석</span><b>대표 · 해외영업 담당</b></div>');
    },
    mtC: function () {
      var n = ['첫 발주 수량과 단가 조건 확인', '베트남어 라벨·성분표 보완 요청', '샘플 20개 발송 후 2주 내 회신'];
      return win('회의록', '<div class="lw-h"><b>회의록 · 다음 단계</b><em>정리 완료</em></div>' + n.map(function (x, i) {
        return '<div class="lw-chk"><i>' + (i + 1) + '</i><span>' + x + '</span></div>'; }).join(''));
    }
  };

  var L = {
    ai: {
      eyebrow: 'MAKENOV AI', h1: '우리 제품의 베트남 시장성,<br><em>데이터로 분석합니다</em>',
      sub: '베트남 판매·통관·검색 데이터로 우리 제품의 시장 적합도를 계산합니다.',
      note: '신청 후 사전 미팅을 거쳐 평가 리포트를 받아보실 수 있습니다', hero: 'aiHero',
      stat: [['4가지', '시장·경쟁·가격·유통 분석'], ['5개 업종', '진행 중인 제품군'], ['439건', '누적 바이어 연결']],
      rows: [
        ['시장 적합도', '감으로 정하지 마세요, 데이터로 확인하세요', '우리 제품군이 베트남에서 얼마나 팔리고, 누구와 경쟁하는지 점수로 정리합니다. 어디부터 들어갈지 근거를 갖고 결정할 수 있습니다.', ['이커머스·검색·통관 데이터 분석', '제품군별 시장 적합도 점수', '진입 경로까지 함께 제안'], 'aiA'],
        ['현지 가격대', '얼마에 팔아야 할지도 알려드립니다', '현지에서 팔리는 경쟁 제품의 가격을 모아 우리 제품이 들어갈 자리를 찾습니다. 가격 때문에 협상이 막히는 일을 줄입니다.', ['경쟁 제품·브랜드 가격 수집', '판매 채널별 가격 차이', '제안가 구간 정리'], 'aiB'],
        ['1차 바이어 반응', '리포트와 함께 바이어 반응까지', '평가 리포트만 드리고 끝내지 않습니다. 실제 베트남 바이어에게 제품을 보여 주고, 관심을 보인 곳을 함께 전달합니다.', ['관심 바이어 목록 전달', '바이어별 반응 내용 정리', '다음 단계 상담으로 연결'], 'aiC']
      ],
      boxT: '받아보는 결과', boxS: '진출 결정을 내리는 데 필요한 자료를 한 번에 받아보세요.',
      box: [['시장 적합도 점수', '제품군별 점수와 근거를 한 장으로 정리합니다.'], ['진출 가능성 리포트', '시장·경쟁·가격·유통을 묶어 평가합니다.'], ['1차 바이어 반응', '관심을 보인 베트남 바이어 목록을 전달합니다.'], ['다음 단계 제안', '진입 경로와 진행 방법을 함께 제안합니다.']],
      faq: [['어떤 데이터를 분석하나요?', '베트남 이커머스 판매·검색 데이터, 수입 통관 데이터, 현지 경쟁 제품과 가격 정보를 함께 분석합니다.'],
            ['결과는 얼마나 걸리나요?', '사전 미팅에서 제품 정보를 확인한 뒤 순차적으로 리포트를 전달드립니다. 일정은 미팅에서 안내드립니다.'],
            ['어떤 제품군까지 가능한가요?', '소비재부터 산업재까지 가능합니다. 현재 침구·제조·로봇·스마트팜 기업이 함께하고 있습니다.'],
            ['비용은 얼마인가요?', '시장조사는 700만 원(부가세 별도)이며, 베트남어 현지화가 포함되어 있습니다. 이후 바이어 매칭은 월 250만 원입니다. 자세한 내용은 <a href="/ko/pricing/">요금 안내</a>에서 확인하실 수 있습니다.'],
            ['리포트를 받은 다음에는 어떻게 하나요?', '관심을 보인 베트남 바이어와 상담할 수 있도록 바이어 매칭으로 이어서 진행합니다. 문의한 바이어를 확인하고 통역을 붙인 미팅까지 연결합니다.']]
    },
    inbound: {
      eyebrow: '바이어 인바운드', h1: '관심 있는 베트남 바이어가<br><em>먼저 문의합니다</em>',
      sub: '모르는 곳에 먼저 연락하는 대신, 우리 제품을 본 베트남 바이어가 먼저 문의하게 만듭니다.',
      note: '반응한 바이어는 메이크노브 바이어풀에 쌓여 우리 기업의 문의로 이어집니다', hero: 'inHero',
      stat: [['91건', '라지 파이어싹 바이어 연결'], ['12,400', '콘텐츠 조회'], ['410곳', '바이어풀 등록'], ['439건', '누적 바이어 연결']],
      rows: [
        ['베트남어 상세페이지', '바이어가 읽는 말로, 바이어가 보는 곳에', '제품 소개를 베트남 바이어가 읽기 쉬운 상세페이지로 만듭니다. 성분·인증·공급 조건까지 바이어가 궁금해하는 내용을 먼저 담습니다.', ['베트남어 상세페이지 제작', '제안서·카탈로그 현지화', '문의 버튼으로 바로 연결'], 'inA'],
        ['현지 콘텐츠', '유통 관계자가 찾아보는 곳에 노출합니다', '베트남 유통 관계자가 읽는 업종별 칼럼과 콘텐츠로 제품을 알립니다. 관심 있는 바이어만 상세페이지로 들어옵니다.', ['업종별 칼럼 발행', '유통사 대상 제품 홍보', '조회·방문 리포트 제공'], 'inB'],
        ['바이어 문의', '관심을 보인 바이어만 문의로 이어집니다', '상세페이지를 본 바이어가 직접 샘플·견적·미팅을 요청합니다. 답장 없는 콜드메일 대신, 이미 관심 있는 곳과 대화를 시작합니다.', ['바이어풀 자동 등록', '문의 내용·관심 제품 정리', '미팅 연결까지 이어서 진행'], 'inC']
      ],
      boxT: '아웃바운드와 무엇이 다른가요', boxS: '먼저 연락하는 영업과 먼저 문의받는 영업은 시작부터 다릅니다.',
      box: [['연락 방식', '관심 있는 바이어가 먼저 문의합니다.'], ['바이어 관심도', '제품을 보고 직접 신청한 바이어입니다.'], ['현지화', '베트남어 상세페이지와 영업자료로 만납니다.'], ['쌓이는 자산', '반응한 바이어가 바이어풀에 남습니다.']],
      faq: [['인바운드 문의는 어떻게 생기나요?', '베트남어 상세페이지와 현지 콘텐츠를 함께 운영해, 제품을 본 바이어가 직접 문의를 남기도록 합니다.'],
            ['영업자료가 한국어뿐인데 괜찮나요?', '네. 제안서와 카탈로그를 베트남어로 옮기고 현지 관점에 맞게 다듬어 드립니다.'],
            ['바이어풀은 무엇인가요?', '메이크노브 콘텐츠에 반응한 베트남 바이어가 등록되는 목록입니다. 업종에 맞는 바이어를 우리 기업 문의로 연결합니다.'],
            ['문의가 들어오면 그다음은요?', '바이어 확인을 거쳐 일정·통역을 붙인 미팅으로 연결합니다.'],
            ['비용은 얼마인가요?', '바이어 매칭은 월 250만 원(부가세 별도)이며, 베트남어 상세페이지와 현지 콘텐츠 운영, 바이어 문의 연결이 포함됩니다. 자세한 내용은 <a href="/ko/pricing/">요금 안내</a>에서 확인하실 수 있습니다.']]
    },
    meeting: {
      eyebrow: '바이어 미팅 지원', h1: '문의한 바이어와<br><em>미팅까지 연결합니다</em>',
      sub: '거래할 수 있는 바이어인지 먼저 확인하고, 일정·통역·회의록까지 메이크노브가 맡습니다.',
      note: '한국 기업은 미팅에만 집중하시면 됩니다', hero: 'mtHero',
      stat: [['통역 포함', '모든 바이어 미팅'], ['회의록', '미팅마다 정리 제공'], ['12.11', 'KFESTA 호치민 상담회'], ['439건', '누적 바이어 연결']],
      rows: [
        ['바이어 확인', '거래할 수 있는 바이어만 만납니다', '사업자 정보와 유통 채널, 관심 제품을 먼저 확인합니다. 시간만 쓰는 미팅 대신 실제 거래로 이어질 바이어를 제안합니다.', ['사업자·유통 채널 확인', '관심 제품·예상 물량 정리', '미팅 전 바이어 요약 전달'], 'mtA'],
        ['일정 · 통역', '시차도, 언어도 신경 쓰지 마세요', '양쪽 일정과 시차를 맞춰 미팅을 잡고, 미팅마다 한–베 통역을 붙입니다. 조건을 정확하게 주고받을 수 있습니다.', ['양국 일정·시차 조율', '한–베 통역 동석', '온라인·현지 미팅 모두 가능'], 'mtB'],
        ['회의록 · 후속 연락', '미팅이 끝나도 다음 단계를 챙깁니다', '미팅 내용을 정리해 드리고 샘플·견적·계약까지 이어지는 후속 연락을 함께 관리합니다.', ['미팅 회의록 정리', '샘플·견적 후속 연락', '전담 베트남 마케터 관리'], 'mtC']
      ],
      boxT: '미팅 방식', boxS: '온라인과 현지 미팅을 함께 운영합니다.',
      box: [['온라인 미팅', '통역과 회의록을 붙여 화상으로 진행합니다.'], ['현지 상담회', '호치민 KFESTA 상담회에서 바이어를 직접 만날 수 있습니다.'], ['바이어 요약', '미팅 전에 바이어 정보를 정리해 드립니다.'], ['후속 관리', '미팅 후 샘플·견적 연락을 이어갑니다.']],
      faq: [['미팅은 어떤 방식으로 진행되나요?', '기본은 통역을 붙인 온라인 화상 미팅입니다. 호치민 현지에서 바이어를 직접 만나는 미팅도 진행합니다.'],
            ['통역 비용이 따로 드나요?', '바이어 미팅 통역은 바이어 매칭에 포함되어 있습니다.'],
            ['미팅할 바이어는 어떻게 고르나요?', '문의한 바이어 중 사업자 정보와 유통 채널을 확인해 거래 가능성이 있는 곳을 먼저 제안드립니다.'],
            ['미팅 이후에도 도와주나요?', '네. 회의록 정리와 샘플·견적 후속 연락까지 전담 베트남 마케터가 함께 챙깁니다.'],
            ['비용은 얼마인가요?', '바이어 미팅 지원은 바이어 매칭(월 250만 원, 부가세 별도)에 포함되어 있습니다. 바이어 확인과 일정 조율, 통역, 회의록까지 함께 진행합니다. 자세한 내용은 <a href="/ko/pricing/">요금 안내</a>에서 확인하실 수 있습니다.']]
    }
  };
  // 관리자(새 홈페이지 > 서비스 FAQ)에서 고친 FAQ가 있으면 그걸로
  var CMF = (window.MK_CMS || {}).faq || {};
  Object.keys(L).forEach(function (k) { if (CMF[k] && CMF[k].length) L[k].faq = CMF[k]; });
  var NAV = { ai: ['MAKENOV AI', '데이터로 베트남 시장 적합도를 계산합니다.', '/ko/ai/'], inbound: ['바이어 인바운드', '관심 있는 바이어가 먼저 문의하게 만듭니다.', '/ko/inbound/'], meeting: ['바이어 미팅 지원', '바이어 확인부터 통역·회의록까지 맡습니다.', '/ko/meeting/'] };

  if (L[page]) {
    var l = L[page];
    var CSS2 = [
      '.lv{font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.03em;color:#16181c;word-break:keep-all}',
      '.lv .wrap{max-width:1200px;margin:0 auto;padding:0 24px;box-sizing:border-box}',
      '.lv .hero{padding:150px 0 70px;background:linear-gradient(180deg,#f1fbf8 0%,#f5f8ff 55%,#fff 100%)}',
      '.lv .hero .wrap{display:grid;grid-template-columns:1fr 1.05fr;gap:56px;align-items:center}',
      '.lv .eb{display:inline-block;padding:6px 12px;border-radius:8px;background:#e6f7f2;color:#13a17f;font-size:13px;font-weight:800}',
      '.lv h1{margin:18px 0 0;font-size:clamp(34px,4.3vw,54px);font-weight:800;line-height:1.25;letter-spacing:-.045em}.lv h1 em{font-style:normal;color:#1f5fd0}',
      '.lv .hero p{margin:20px 0 0;font-size:17.5px;line-height:1.7;color:#5d636b;max-width:520px}',
      '.lv .btns{margin-top:30px;display:flex;gap:10px;flex-wrap:wrap}.lv .btns a{padding:15px 22px;border-radius:12px;font-size:15.5px;font-weight:800;text-decoration:none;cursor:pointer}',
      '.lv .btns .p{background:#0b2470;color:#fff}.lv .btns .g{background:#fff;color:#16181c;border:1px solid #dfe3e8}',
      '.lv .hero small{display:block;margin-top:14px;font-size:13.5px;color:#8a9099}',
      // 앱 창
      '.lw{border-radius:18px;background:#fff;border:1px solid #e3e7ec;box-shadow:0 24px 60px rgba(15,35,70,.10);overflow:hidden;text-align:left}',
      '.lw-bar{display:flex;align-items:center;gap:8px;padding:11px 14px 11px 16px;border-bottom:1px solid #eef0f3;background:#fafbfc}.lw-bar img{width:18px;height:18px;border-radius:5px}.lw-bar b{font-size:12.5px;font-weight:800;letter-spacing:.02em;color:#0b2470}',
      '.lw-bar span{flex:1;padding-left:10px;margin-left:2px;border-left:1px solid #e3e7ec;font-size:12.5px;font-weight:600;color:#6b7078;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.lw-bar u{display:flex;gap:14px;text-decoration:none}.lw-bar u i{position:relative;width:10px;height:10px}.lw-bar u i:before,.lw-bar u i:after{content:"";position:absolute;left:0;top:50%;width:10px;height:1.4px;background:#a3a9b1}',
      '.lw-bar u i:nth-child(2):before{top:0;height:10px;box-sizing:border-box;border:1.4px solid #a3a9b1;background:none}.lw-bar u i:nth-child(2):after,.lw-bar u i:nth-child(1):after{display:none}.lw-bar u i:nth-child(3):before{transform:rotate(45deg)}.lw-bar u i:nth-child(3):after{transform:rotate(-45deg)}',
      '.lw-bd{padding:20px 22px}',
      '.lw-q{padding:12px 14px;border-radius:10px;border:1px solid #e3e7ec;font-size:14.5px;font-weight:700}',
      '.lw-chips{margin:12px 0 6px;display:flex;flex-wrap:wrap;gap:6px}.lw-chips span{padding:5px 10px;border-radius:7px;background:#f1f6ff;color:#1f5fd0;font-size:12px;font-weight:700}',
      '.lw-tb{margin-top:8px}.lw-th,.lw-tr{display:grid;grid-template-columns:90px 1fr 60px;gap:10px;align-items:center;padding:11px 10px;font-size:13.5px}',
      '.lw-th{color:#9aa0a8;font-size:12px;font-weight:700;border-bottom:1px solid #eef0f3}.lw-tr{border-bottom:1px solid #f3f4f6;color:#5d636b}.lw-tr.on{background:#f1fbf8;border-radius:10px}',
      '.lw-tr b{color:#16181c}.lw-tr em{font-style:normal;display:inline-block;padding:4px 9px;border-radius:7px;background:#e6f7f2;color:#13a17f;font-weight:800;font-size:12.5px}',
      '.lw-ft{display:flex;justify-content:space-between;margin-top:14px;font-size:12.5px;color:#9aa0a8}.lw-ft b{color:#1f5fd0}',
      '.lw-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.lw-h b{font-size:16px}.lw-h em{font-style:normal;padding:5px 10px;border-radius:8px;background:#e6f7f2;color:#13a17f;font-size:12.5px;font-weight:800}.lw-h em.g{background:#f1f6ff;color:#1f5fd0}',
      '.lw-bar2{display:grid;grid-template-columns:86px 1fr 30px;gap:12px;align-items:center;padding:10px 0;font-size:14px;font-weight:700}.lw-bar2 div{height:10px;border-radius:6px;background:#eef0f2;overflow:hidden}.lw-bar2 i{display:block;height:100%;border-radius:6px;background:linear-gradient(90deg,#3fd0ac,#1f5fd0)}.lw-bar2 b{text-align:right;color:#0b2470}',
      '.lw-note{margin-top:14px;padding:12px 14px;border-radius:10px;background:#f6f8fa;font-size:13.5px;line-height:1.6;color:#5d636b}',
      '.lw-row{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid #f0f1f3;font-size:14px;color:#5d636b}.lw-row b{color:#16181c}.lw-row.me{margin-top:4px;padding:12px;border:0;border-radius:10px;background:#f1fbf8}.lw-row.me b{color:#13a17f}',
      '.lw-row .tag{font-style:normal;margin-right:8px;padding:3px 7px;border-radius:6px;background:#f1f6ff;color:#1f5fd0;font-size:11.5px;font-weight:800}',
      '.lw-buyer{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid #f0f1f3}.lw-buyer>i{flex:none;width:36px;height:36px;border-radius:10px;background:#0b2470;color:#fff;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:14px}',
      '.lw-buyer div{flex:1;min-width:0}.lw-buyer b{display:block;font-size:14.5px}.lw-buyer span{font-size:12.5px;color:#9aa0a8}.lw-buyer em{font-style:normal;padding:5px 10px;border-radius:8px;background:#e6f7f2;color:#13a17f;font-size:12.5px;font-weight:800;white-space:nowrap}',
      '.lw-fun{display:flex;justify-content:space-between;margin-top:9px;padding:13px 15px;border-radius:10px;background:#e6f7f2;font-size:14px;font-weight:800;min-width:210px;box-sizing:border-box}.lw-fun b{color:#0b2470}.lw-fun.last{background:#27c9a1;color:#fff}.lw-fun.last b{color:#fff}',
      '.lw-mt{display:flex;justify-content:space-between;align-items:center;padding:13px 0;border-top:1px solid #f0f1f3}.lw-mt b{display:block;font-size:15px}.lw-mt span{font-size:13px;color:#6b7078}',
      '.lw-mt em{font-style:normal;font-size:12.5px;font-weight:800;padding:5px 10px;border-radius:8px}.lw-mt .ok{background:#e6f7f2;color:#13a17f}.lw-mt .wait{background:#fff3e6;color:#e8742a}.lw-mt .on{background:#f1f6ff;color:#1f5fd0}',
      '.lw-page{text-align:center}.lw-ph{height:120px;border-radius:12px;background:linear-gradient(135deg,#e6f7f2,#dfe9ff)}.lw-page>b{display:block;margin-top:14px;font-size:17px}.lw-page>span{display:block;margin-top:4px;font-size:12.5px;color:#8a9099}',
      '.lw-pt{margin-top:14px;display:flex;gap:6px;justify-content:center}.lw-pt em{font-style:normal;padding:6px 10px;border-radius:7px;background:#f6f8fa;font-size:12px;font-weight:700;color:#5d636b}.lw-btn{margin-top:14px;padding:12px;border-radius:10px;background:#0b2470;color:#fff;font-size:14px;font-weight:800}',
      '.lw-chk{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid #f0f1f3;font-size:14.5px}.lw-chk i{flex:none;width:24px;height:24px;border-radius:50%;background:#e6f7f2;color:#13a17f;font-style:normal;font-weight:800;font-size:12px;display:flex;align-items:center;justify-content:center}',
      // 숫자 띠
      '.lv .stat{margin-top:-10px;display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #e6e9ed;border-radius:20px;background:#fff}.lv .stat div{padding:30px 16px;text-align:center}.lv .stat div+div{border-left:1px solid #eef0f2}',
      '.lv .stat b{display:block;font-size:34px;font-weight:800;letter-spacing:-.04em;color:#0b2470}.lv .stat span{display:block;margin-top:6px;font-size:14px;color:#6b7078;font-weight:600}',
      '@media (min-width:561px){.lv .stat.n3{grid-template-columns:repeat(3,1fr)}}@media (max-width:560px){.lv .stat.n3{grid-template-columns:1fr}.lv .stat.n3 div+div{border-left:0;border-top:1px solid #eef0f2}}',
      // 교차 기능
      '.lv .row{padding-top:130px;display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}.lv .row.rv .tx{order:2}',
      '.lv .row h2{margin:16px 0 0;font-size:clamp(26px,3vw,36px);font-weight:800;line-height:1.35;letter-spacing:-.04em}',
      '.lv .row p{margin:16px 0 0;font-size:16.5px;line-height:1.75;color:#5d636b}',
      '.lv .row ul{margin:22px 0 0;padding:0;list-style:none}.lv .row li{position:relative;padding:7px 0 7px 30px;font-size:16px;font-weight:600;color:#2a2e34}',
      '.lv .row li:before{content:"";position:absolute;left:0;top:10px;width:20px;height:20px;border-radius:50%;background:#e6f7f2 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27%3E%3Cpath d=%27M6 10.5l2.6 2.5L14 7.5%27 fill=%27none%27 stroke=%27%2313a17f%27 stroke-width=%272.2%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/20px no-repeat}',
      // 사례 강조
      '.lv .case{margin-top:130px;padding:56px 48px;border-radius:28px;background:#0b2470;color:#fff;display:grid;grid-template-columns:1.4fr 1fr;gap:40px;align-items:center}',
      '.lv .case q{display:block;font-size:clamp(20px,2.2vw,26px);font-weight:700;line-height:1.55;quotes:none}.lv .case small{display:block;margin-top:18px;font-size:14.5px;color:#a9b6dc}',
      '.lv a.case{text-decoration:none}.lv .case em{display:inline-block;margin-top:22px;font-style:normal;font-size:15px;font-weight:800;color:#3fd0ac}.lv a.case:hover em{text-decoration:underline}.lv .case .n{text-align:right}.lv .case .n b{display:block;font-size:64px;font-weight:800;letter-spacing:-.05em;color:#3fd0ac;line-height:1}.lv .case .n span{display:block;margin-top:10px;font-size:15px;color:#c9d3ef}',
      // 4칸 카드
      '.lv .box{margin-top:130px;padding:100px 0;background:#f7fafe}',
      '.lv .ct{text-align:center}.lv .ct h2{margin:0;font-size:clamp(26px,3vw,36px);font-weight:800;letter-spacing:-.04em}.lv .ct p{margin:12px auto 0;font-size:16.5px;color:#6b7078;max-width:640px}',
      '.lv .box .g4{margin-top:44px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.lv .box .g4 div{padding:28px 24px;border-radius:18px;background:#fff;border:1px solid #e6e9ed}',
      '.lv .box .g4 i{display:flex;width:36px;height:36px;border-radius:10px;align-items:center;justify-content:center;background:#e6f7f2;color:#13a17f;font-style:normal;font-weight:800;font-size:13px}',
      '.lv .box .g4 b{display:block;margin-top:16px;font-size:18px;font-weight:800}.lv .box .g4 p{margin:8px 0 0;font-size:14.5px;line-height:1.65;color:#6b7078}',
      // 다른 서비스
      '.lv .more{padding-top:110px}.lv .more .g2{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:18px}',
      '.lv .more a{display:block;padding:30px;border-radius:20px;border:1px solid #e6e9ed;text-decoration:none;color:inherit;transition:border-color .2s,box-shadow .2s}.lv .more a:hover{border-color:#27c9a1;box-shadow:0 14px 34px rgba(15,35,70,.07)}',
      '.lv .more b{font-size:19px;font-weight:800}.lv .more p{margin:8px 0 0;font-size:15px;color:#6b7078}.lv .more em{display:inline-block;margin-top:16px;font-style:normal;font-size:14.5px;font-weight:800;color:#1f5fd0}',
      // FAQ
      '.lv .faq{padding-top:110px}.lv .faq .ls{margin:40px auto 0;max-width:860px}',
      '.lv .faq details{border-bottom:1px solid #e6e9ed}.lv .faq summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:24px 4px;font-size:17px;font-weight:700}.lv .faq summary::-webkit-details-marker{display:none}',
      '.lv .faq summary:after{content:"+";font-size:24px;font-weight:400;color:#9aa0a8;transition:transform .2s}.lv .faq details[open] summary:after{transform:rotate(45deg)}',
      '.lv .faq details p{margin:0;padding:0 4px 24px;font-size:15.5px;line-height:1.75;color:#5d636b}',
      // CTA
      '.lv .cta{margin-top:120px;padding:110px 0 120px;text-align:center;background:linear-gradient(180deg,#fff,#eefaf6 60%,#eef3ff)}',
      '.lv .cta h2{margin:0;font-size:clamp(30px,3.8vw,46px);font-weight:800;line-height:1.3;letter-spacing:-.045em}.lv .cta p{margin:16px 0 0;font-size:17px;color:#5d636b}.lv .cta .btns{justify-content:center}',
      '@media (max-width:960px){.lv .hero .wrap,.lv .row,.lv .case{grid-template-columns:1fr;gap:36px}.lv .row.rv .tx{order:0}.lv .row{padding-top:90px}.lv .stat,.lv .box .g4{grid-template-columns:1fr 1fr}.lv .stat div:nth-child(3){border-left:0}.lv .stat div:nth-child(n+3){border-top:1px solid #eef0f2}.lv .case .n{text-align:left}}',
      '@media (max-width:560px){.lv .hero{padding-top:120px}.lv .box .g4,.lv .more .g2{grid-template-columns:1fr}.lv .stat b{font-size:26px}.lv .case{padding:36px 24px}.lv .lw-bd{padding:16px}.lw-th,.lw-tr{grid-template-columns:70px 1fr 50px}}'
    ].join('\n');
    var B = '<div class="btns"><a class="p">상담 신청</a></div>';
    var keys = ['A', 'B', 'C'], pre = { ai: 'ai', inbound: 'in', meeting: 'mt' }[page];
    var h = '<main class="lv">' +
      '<section class="hero"><div class="wrap"><div><span class="eb">' + l.eyebrow + '</span><h1>' + l.h1 + '</h1><p>' + l.sub + '</p>' + B + '<small>' + l.note + '</small></div>' + W[l.hero]() + '</div></section>' +
      '<div class="wrap"><div class="stat' + (l.stat.length === 3 ? ' n3' : '') + '">' + l.stat.map(function (s) { return '<div><b>' + s[0] + '</b><span>' + s[1] + '</span></div>'; }).join('') + '</div></div>' +
      '<div class="wrap">' + l.rows.map(function (r, i) {
        return '<div class="row' + (i % 2 ? ' rv' : '') + '"><div class="tx"><span class="eb">' + r[0] + '</span><h2>' + r[1] + '</h2><p>' + r[2] + '</p><ul>' + r[3].map(function (c) { return '<li>' + c + '</li>'; }).join('') + '</ul></div>' + W[pre + keys[i]]() + '</div>';
      }).join('') +
      '<a class="case" href="/ko/cases/firessak/"><div><q>배터리 화재 질식소화덮개 파이어싹은 메이크노브와 함께 베트남 바이어 신청 91건을 받고, 호치민 상담회에서 샘플 요청과 기술 미팅 제안을 받았습니다.</q><small>라지 · 2026 대구메이드 KFESTA</small><em>사례 보기 →</em></div><div class="n"><b>91건</b><span>베트남 바이어 신청</span></div></a></div>' +
      '<section class="box"><div class="wrap"><div class="ct"><h2>' + l.boxT + '</h2><p>' + l.boxS + '</p></div><div class="g4">' + l.box.map(function (b, i) {
        return '<div><i>' + String(i + 1).padStart(2, '0') + '</i><b>' + b[0] + '</b><p>' + b[1] + '</p></div>'; }).join('') + '</div></div></section>' +
      '<section class="wrap more"><div class="ct"><h2>다른 서비스도 둘러보세요</h2></div><div class="g2">' + Object.keys(NAV).filter(function (k) { return k !== page; }).map(function (k) {
        return '<a href="' + NAV[k][2] + '"><b>' + NAV[k][0] + '</b><p>' + NAV[k][1] + '</p><em>자세히 보기 →</em></a>'; }).join('') + '</div></section>' +
      '<section class="wrap faq"><div class="ct"><h2>' + l.eyebrow + ' FAQ</h2></div><div class="ls">' + l.faq.map(function (f) {
        return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></section>' +
      '<div class="sv">' + RCTA + '</div></main>';
    // ── 12/22 시안 B(datarize /ai)·C(recatch /ko/sales): body data-variant="b|c" 일 때만 (draft/ai-b.html·ai-c.html) ──
    var VR = document.body.getAttribute('data-variant');
    if ((page === 'ai' || page === 'inbound' || page === 'meeting') && (VR === 'b' || VR === 'c')) {
      var LG = ['firessak', 'wats', 'frt-robotics', 'autolabs', 'blanc', 'sekwang', 'jimbo', 'jct', 'dongjin'];
      var FQ = '<section class="wrap faq"><div class="ct"><h2>' + l.eyebrow + ' FAQ</h2></div><div class="ls">' + l.faq.map(function (f) {
        return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></section>';
      if (VR === 'b') {
        // 12/22 사장님 "B로 할건데 다시 기획" → 발표자료(MAKENOV AI v2 — 발표 흐름 수정.pptx) 흐름: 적합도 → 현지화 → 인바운드 + 매칭·Human Touch
        var ex = '<span class="ex">예시 화면</span>';
        var mini = function (rows) { return '<div class="mn">' + rows.map(function (r) { return '<div><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') + '</div>'; };
        var ARCH = '<div class="ar">' +
          '<div class="ar-in"><div><small>베트남 시장 데이터</small><span>이커머스 판매</span><span>수입·통관</span><span>현지 통계</span></div><div><small>기업이 준비하는 자료</small><span>제품 정보</span><span>영업자료</span><span>홈페이지</span></div></div>' +
          '<div class="ar-ai"><b><img src="/_mk/m-white.png" alt="">MAKENOV AI</b>' + [['01', 'Market Fit Intelligence', '시장 적합도 분석'], ['02', 'Sales Localization', '영업자료 현지화'], ['03', 'Inbound Engine', '바이어 문의 연결']].map(function (x) {
            return '<div><i>' + x[0] + '</i><span>' + x[1] + '</span><em>' + x[2] + '</em></div>'; }).join('') + '</div>' +
          '<div class="ar-out"><small>기업이 받는 결과물</small><span>시장 적합도 리포트</span><span>베트남어 영업자료</span><span>바이어 문의</span></div>' +
          '<div class="ar-ht"><b>Human Touch</b>바이어 검증 · 통역 · 미팅 연결</div></div>';
        var LOC = win('영업자료 현지화', '<div class="lc"><div class="lc-a"><small>AI 분석 결과</small>' +
          [['가격', '현지 경쟁 제품 대비 중간 가격대'], ['강점', '한국 인증과 품질을 보여주는 자료 강조'], ['검색어', '현지 바이어가 자주 찾는 표현 사용']].map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') +
          '</div><div class="lc-p"><div class="lc-img"></div><b>Sản phẩm Hàn Quốc</b><span>Chứng nhận Hàn Quốc · Giá phù hợp thị trường Việt Nam</span><u>Liên hệ báo giá</u></div></div>' + ex);
        var FUN = win('인바운드 리포트', '<div class="lw-h"><b>바이어 반응 단계</b><em class="g">진행 중</em></div>' +
          [['콘텐츠 조회', '12,400', 100], ['상세페이지 방문', '3,180', 62], ['바이어 등록', '410', 34], ['바이어 문의', '91', 18]].map(function (x) {
            return '<div class="fn"><span>' + x[0] + '</span><div><i style="width:' + x[2] + '%"></i></div><b>' + x[1] + '</b></div>'; }).join('') + ex);
        var STEP = [
          ['01 · Market Fit Intelligence', '우리 제품이 베트남 시장에 맞는지,<br>데이터로 먼저 확인합니다', 'AI가 현지 시장 데이터를 분석해 우리 제품의 시장 적합도를 평가합니다.', W.aiA(), 'MAKENOV AI 리포트', '시장 규모·경쟁·가격을 하나의 점수로', '분석 결과는 다음 단계의 영업자료에 그대로 반영됩니다.',
            [['AI 수집', '판매·통관·검색 데이터를 모읍니다', '이커머스 판매, 수입·통관, 현지 검색 데이터를 함께 모읍니다.', '<div class="m-src"><span>이커머스 판매</span><span>수입·통관</span><span>현지 검색</span><i></i><b><img src="/_mk/m-white.png" alt="">MAKENOV AI</b></div>'],
             ['AI 평가', '업종별 시장 적합도 점수를 냅니다', '시장 규모와 경쟁 제품, 현지 가격대를 분석해 점수로 정리합니다.', '<div class="m-gg"><div style="--v:82"><b>82</b><small>/100</small></div><p><span>스킨케어</span>시장 적합도</p></div>']]],
          ['02 · Sales Localization', '시장 분석을 바탕으로,<br>영업자료를 현지화합니다', 'AI가 현지 경쟁 제품과 가격대, 바이어의 검색 표현을 분석합니다.', LOC, '베트남어 영업자료', '베트남 바이어가 읽는 말로 다시 씁니다', '상세페이지와 제안서, 카탈로그를 현지 관점에 맞게 바꿉니다.',
            [['가격 · 강점', '어디서 경쟁할지 먼저 정합니다', '현지 경쟁 제품과 비교해 가격대와 강조할 강점을 정리합니다.', '<div class="m-pr"><small>현지 판매가 · 스킨케어</small><div class="ln"><i style="left:8%"></i><i style="left:22%"></i><i style="left:41%"></i><i style="left:63%"></i><i style="left:86%"></i><em style="left:47%">우리 제안가</em></div><div class="lb"><span>저가</span><span>중간</span><span>프리미엄</span></div></div>'],
             ['검색 표현', '바이어가 찾는 말로 씁니다', '현지 바이어가 자주 검색하는 표현을 영업자료에 넣습니다.', '<div class="m-sr"><div class="q">kem dưỡng Hàn Quốc<u></u></div><ul><li><b>kem dưỡng Hàn Quốc</b> chính hãng</li><li><b>kem dưỡng Hàn Quốc</b> chứng nhận</li><li><b>kem dưỡng Hàn Quốc</b> giá sỉ</li></ul></div>']]],
          ['03 · Inbound Engine', '현지화한 자료로,<br>바이어가 먼저 찾아오게 합니다', '콘텐츠 조회부터 제품 문의까지, 바이어의 반응을 단계별로 확인합니다.', FUN, '인바운드 리포트', '관심 있는 바이어만 문의로 이어집니다', '어떤 제품을 찾고, 어떤 조건을 원하는지 문의 내용까지 정리해 드립니다.',
            [['바이어 문의', '바이어가 먼저 조건을 묻습니다', '"샘플 단가와 최소 주문 수량을 알려주세요." 같은 문의가 들어옵니다.', '<div class="m-ch"><div class="who"><i>A</i><b>호치민 화장품 유통사 A</b><em>새 문의</em></div><p>샘플 단가와 최소 주문 수량을 알려주세요.</p><p class="me">확인 후 견적서와 함께 회신드리겠습니다.</p></div>'],
             ['AI 바이어 매칭', '우리 기업과 맞는 바이어를 연결합니다', '바이어의 업종·관심 제품·유통 채널을 점수화해 적합도를 계산합니다.', '<div class="m-mt"><div><small>바이어</small><b>드럭스토어 체인</b><span>스킨케어 · 오프라인</span></div><em>적합</em><div><small>우리 기업</small><b>스킨케어 브랜드</b><span>한국 인증 보유</span></div></div>']]]
        ];
        // 히어로 시안(12/22 "단락단락 만들자"): ?hero=b|c 로 비교, 기본 a
        var HV = (location.search.match(/hero=([abc])/) || [])[1] || 'a'; // 12/22 사장님 A 선택
        var HTX = '<h1>바이어와 만나는 방식을<br>AI로 설계합니다</h1><p>베트남 시장 적합도 분석부터 영업자료 현지화, 바이어 문의까지<br>MAKENOV AI가 하나로 연결합니다.</p>';
        var HBT = '<div class="btns"><a class="p">상담 신청</a><a class="o" href="/ko/pricing/">요금 안내</a></div>';
        var HERO = {
          a: '<section class="bh"><div class="wrap"><span class="bk">✦ ' + l.eyebrow + '</span>' + HTX + HBT + '<div class="bw">' + W.aiHero() + '</div></div></section>',
          // datarize 메인 히어로: 노란 바탕·가운데 제목·AI 입력창 앱 화면
          b: '<section class="bh hb"><div class="wrap">' + HTX + HBT + '<div class="hb-w"><div class="hb-bar"><i></i><i></i><i></i></div><div class="hb-in"><ul>' +
             ['홈', '✦ MAKENOV AI', '시장 적합도', '영업자료 현지화', '바이어 문의', '리포트'].map(function (x, i) { return '<li' + (i === 1 ? ' class="on"' : '') + '>' + x + '</li>'; }).join('') +
             '</ul><div class="hb-c"><em>✦</em><b>어떤 제품의 베트남 진출을 확인해 볼까요?</b><div class="hb-q">스킨부스터, 베트남 시장 적합도 분석해 줘.<u></u><span>↑</span></div><div class="hb-ch"><span>시장 적합도</span><span>현지 가격대</span><span>바이어 문의</span></div></div></div></div></div></section>',
          // recatch 메인 히어로: 어두운 바탕·바뀌는 지역 칩·아래 빛 지평선과 도시 점
          c: '<section class="hc"><div class="wrap"><h1>지금 우리 제품을 찾는,<br><span class="hc-chip"><i><svg viewBox="0 0 30 20" width="1.1em" height=".75em"><rect width="30" height="20" fill="#da251d"/><path d="M15 4l1.8 5.4h5.7l-4.6 3.4 1.8 5.4-4.7-3.4-4.7 3.4 1.8-5.4-4.6-3.4h5.7z" fill="#ff0"/></svg></i><b><s>호치민</s><s>하노이</s><s>다낭</s><s>호치민</s></b></span> 바이어가<br>먼저 찾아오도록</h1><p>베트남 시장 적합도 분석부터 영업자료 현지화, 바이어 문의까지<br>MAKENOV AI가 하나로 연결합니다.</p>' + HBT + '</div>' +
             '<div class="hc-g">' + [['하노이', 56, 6], ['하이퐁', 66, 9], ['다낭', 44, 13], ['호치민', 34, 22], ['빈즈엉', 60, 20], ['껀터', 24, 30]].map(function (x) { return '<span style="left:' + x[1] + '%;top:' + x[2] + '%"><i></i>' + x[0] + '</span>'; }).join('') + '</div></section>'
        }[HV];
        CSS2 += '\n' + [
          '.vb .bh.hb{background:linear-gradient(180deg,#fff7b8 0%,#fff2a0 55%,#fde98a 100%)}.vb .hb h1{margin:0}',
          '.vb .hb-w{max-width:940px;height:360px;margin:56px auto 0;border-radius:18px 18px 0 0;background:#fff;box-shadow:0 30px 70px rgba(120,100,0,.16);overflow:hidden;text-align:left}',
          '.vb .hb-bar{display:flex;gap:7px;padding:14px 16px}.vb .hb-bar i{width:11px;height:11px;border-radius:50%;background:#ff5f57}.vb .hb-bar i:nth-child(2){background:#febc2e}.vb .hb-bar i:nth-child(3){background:#28c840}',
          '.vb .hb-in{display:grid;grid-template-columns:190px 1fr;height:100%}.vb .hb-in ul{margin:0;padding:8px 12px;list-style:none;border-right:1px solid #eef0f2}.vb .hb-in li{padding:10px 12px;border-radius:9px;font-size:14px;color:#5d636b}.vb .hb-in li.on{background:#f3f6fb;color:#16181c;font-weight:700}',
          '.vb .hb-c{display:flex;flex-direction:column;align-items:center;padding-top:56px}.vb .hb-c em{font-style:normal;font-size:26px;color:#4aa7f0}.vb .hb-c b{margin-top:12px;font-size:23px;font-weight:800;color:#1f6fd8;letter-spacing:-.04em}',
          '.vb .hb-q{position:relative;width:78%;margin-top:20px;padding:16px 56px 16px 18px;border-radius:12px;border:2px solid #4aa7f0;font-size:15.5px}.vb .hb-q u{display:inline-block;width:2px;height:17px;margin-left:2px;vertical-align:middle;background:#1f6fd8;animation:vbBlink 1s steps(1) infinite}',
          '.vb .hb-q span{position:absolute;right:10px;top:50%;transform:translateY(-50%);display:flex;width:32px;height:32px;align-items:center;justify-content:center;border-radius:9px;background:linear-gradient(135deg,#4aa7f0,#1f6fd8);color:#fff;font-weight:800}',
          '.vb .hb-ch{display:flex;gap:8px;margin-top:16px}.vb .hb-ch span{padding:7px 13px;border-radius:999px;background:#f3f6fb;font-size:13px;color:#5d636b}',
          '.vb .hc{position:relative;padding:170px 0 0;height:860px;box-sizing:border-box;text-align:center;color:#fff;background:#0a0b0d;overflow:hidden}.vb .hc h1{margin:0;color:#fff;line-height:1.35}.vb .hc p{margin:22px auto 0;font-size:17px;line-height:1.7;color:#a9aeb6}.vb .hc .btns{justify-content:center;position:relative;z-index:2}',
          '.vb .hc .btns a.p{background:#fff;color:#16181c}.vb .hc .btns a.o{background:#2a2c30;color:#fff;border:0}',
          '.vb .hc-chip{display:inline-flex;align-items:center;gap:10px;padding:2px 18px;border-radius:14px;background:#24262b;vertical-align:middle}.vb .hc-chip i{font-style:normal;font-size:.8em}.vb .hc-chip b{display:inline-block;height:1.3em;overflow:hidden;font-weight:800}',
          '.vb .hc-chip s{display:block;height:1.3em;text-decoration:none;animation:hcRoll 7.5s infinite}@keyframes hcRoll{0%,28%{transform:translateY(0)}33%,61%{transform:translateY(-100%)}66%,94%{transform:translateY(-200%)}100%{transform:translateY(-300%)}}',
          '.vb .hc-g{position:absolute;left:-10%;right:-10%;bottom:-420px;height:640px;border-radius:50%;background:radial-gradient(ellipse at 50% 0%,#2f6fe8 0%,#163d9c 30%,#0a1a48 55%,transparent 72%);box-shadow:0 -30px 120px rgba(47,111,232,.35)}',
          '.vb .hc-g span{position:absolute;display:flex;align-items:center;gap:6px;font-size:12.5px;color:#dfe6f5}.vb .hc-g i{width:8px;height:8px;border-radius:50%;background:#fff;box-shadow:0 0 12px #9cc1ff}',
          '@media (max-width:960px){.vb .hb-in{grid-template-columns:1fr}.vb .hb-in ul{display:none}.vb .hc{height:auto;padding-bottom:300px}}'
        ].join('\n');
        // 구조도 시안(12/22): ?arch=b|c, 기본 a
        var AV = (location.search.match(/arch=([abc])/) || [])[1] || 'b'; // 12/22 사장님 B 선택
        var ICN = { db: '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>', doc: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h5"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>', chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>' };
        var ic = function (k) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#16181c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">' + ICN[k] + '</svg>'; };
        var ARCHS = {
          a: '<section class="ba"><div class="wrap"><div class="ba-h"><div><h2><span>시장 분석부터 바이어 문의까지</span>세 단계로 연결하는 MAKENOV AI</h2><p>베트남 시장 데이터와 우리 기업의 자료를 함께 분석해,<br>리포트와 베트남어 영업자료, 바이어 문의로 돌려드립니다.</p></div><a class="p">상담 신청 →</a></div>' + ARCH + '</div></section>',
          // datarize '정확한 판단에는 이유가 있습니다': 왼쪽 글 + 오른쪽 그라데이션 판 속 노드 그림
          b: '<section class="bf"><div class="wrap"><div><small>MAKENOV AI가 다른 이유</small><h2>시장 분석부터 바이어 문의까지,<br>하나로 연결됩니다</h2><p>베트남 시장 데이터와 우리 기업의 자료를 함께 분석해,<br>리포트와 베트남어 영업자료, 바이어 문의로 돌려드립니다.</p><a class="p">상담 신청 →</a></div>' +
             '<div class="bf-p"><div class="bf-l">' + ['이커머스 판매', '수입·통관', '현지 통계', '우리 기업 자료'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
             '<div class="bf-c"><b>MAKENOV AI</b><div>' + [['chart', '적합도'], ['doc', '현지화'], ['chat', '문의'], ['db', '매칭']].map(function (x) { return '<span>' + ic(x[0]) + '<small>' + x[1] + '</small></span>'; }).join('') + '</div></div>' +
             '<div class="bf-r">' + ['시장 적합도 리포트', '베트남어 영업자료', '바이어 문의'].map(function (x, i) { return '<span class="r' + i + '">' + x + '</span>'; }).join('') + '</div></div></div></section>',
          // recatch 그로스랩 'ALLBOUND': 어두운 판·반원 궤도 위 노드·가운데 아래 원
          c: '<section class="bg"><div class="wrap"><span class="bg-e">Market Fit · Localization · Inbound</span><h2>MAKENOV AI는 바이어를 만나는 전 과정을 봅니다.</h2><p>시장 분석 하나, 자료 하나로 끝나지 않습니다.<br>시장 데이터부터 영업자료, 바이어 문의와 검증까지 이어서 봐야 바이어가 찾아옵니다.</p>' +
             '<div class="bg-p"><div class="bg-o o1"></div><div class="bg-o o2"></div><div class="bg-o o3"></div>' +
             [['이커머스 판매', 172], ['수입·통관', 152], ['현지 통계', 132], ['시장 적합도', 112], ['가격·강점', 90], ['영업자료 현지화', 68], ['바이어 문의', 46], ['AI 매칭', 26], ['바이어 검증', 8]].map(function (x) {
               var r = 380, a = x[1] * Math.PI / 180, dx = Math.round(Math.cos(a) * r), dy = Math.round(Math.sin(a) * r);
               return '<span style="left:calc(50% + ' + dx + 'px);top:calc(100% - ' + dy + 'px)"><i></i><b>' + x[0] + '</b></span>'; }).join('') +
             '<div class="bg-c"><b>MAKENOV AI</b><small>MARKET FIT · INBOUND</small></div></div></div></section>'
        }[AV];
        CSS2 += '\n' + [
          '.vb .bf{padding:130px 0}.vb .bf .wrap{display:grid;grid-template-columns:.9fr 1.1fr;gap:56px;align-items:center}.vb .bf small{font-size:14px;font-weight:800;color:#1f9bd8}.vb .bf h2{margin:12px 0 0;font-size:clamp(28px,3.2vw,40px);font-weight:800;line-height:1.3;letter-spacing:-.045em}',
          '.vb .bf p{margin:18px 0 0;font-size:16px;line-height:1.7;color:#5d636b}.vb .bf a.p{display:inline-block;margin-top:28px;padding:13px 22px;border-radius:999px;background:#16181c;color:#fff;font-size:15px;font-weight:700;cursor:pointer}',
          '.vb .bf-p{position:relative;display:grid;grid-template-columns:1fr auto 1fr;gap:34px;align-items:center;padding:56px 34px;border-radius:20px;border:1px solid #e6eef2;background:linear-gradient(110deg,#f7fbcf 0%,#f6fbe6 45%,#dff3fb 100%)}',
          '.vb .bf-l,.vb .bf-r{display:flex;flex-direction:column;gap:14px}.vb .bf-l span,.vb .bf-r span{position:relative;padding:10px 14px;border-radius:10px;background:rgba(255,255,255,.85);font-size:13.5px;font-weight:700;color:#3d434a}',
          '.vb .bf-l span:after{content:"";position:absolute;left:100%;top:50%;width:34px;border-top:1.5px dashed #b7c63a}.vb .bf-r span:before{content:"";position:absolute;right:100%;top:50%;width:34px;border-top:1.5px dashed #6fb7dc}',
          '.vb .bf-r span{background:#fff;color:#1f6fd8;box-shadow:0 8px 20px rgba(31,111,216,.10)}',
          '.vb .bf-c{padding:22px;border-radius:18px;background:#f3f88a;box-shadow:0 18px 40px rgba(150,160,20,.22)}.vb .bf-c b{display:block;text-align:center;font-size:16px;font-weight:800;letter-spacing:-.02em}',
          '.vb .bf-c div{margin-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:10px}.vb .bf-c span{display:flex;flex-direction:column;align-items:center;gap:4px;width:76px;padding:12px 0;border-radius:12px;background:#fff}.vb .bf-c small{font-size:11.5px;font-weight:700;color:#5d636b}',
          '.vb .bg{padding:130px 0}.vb .bg-e{display:inline-block;padding:5px 10px;border-radius:6px;background:#ffe9e0;color:#e8590c;font-size:12.5px;font-weight:800}.vb .bg h2{margin:16px 0 0;font-size:clamp(26px,3vw,36px);font-weight:800;letter-spacing:-.045em}.vb .bg>.wrap>p{margin:14px 0 0;font-size:16px;line-height:1.7;color:#5d636b}',
          '.vb .bg-p{position:relative;height:500px;margin-top:40px;border-radius:22px;overflow:hidden;background:linear-gradient(120deg,#a68a7e 0%,#4a4a52 45%,#2c2e35 100%)}',
          '.vb .bg-o{position:absolute;left:50%;bottom:-1px;transform:translateX(-50%);border-radius:50% 50% 0 0;border:1px solid rgba(255,255,255,.16);border-bottom:0}.vb .bg-o.o1{width:760px;height:380px}.vb .bg-o.o2{width:580px;height:290px}.vb .bg-o.o3{width:400px;height:200px;border-color:rgba(255,255,255,.1)}',
          '.vb .bg-p>span{position:absolute;transform:translate(-50%,calc(-100% + 9px));display:flex;flex-direction:column;align-items:center;gap:8px}.vb .bg-p>span i{order:2;width:12px;height:12px;border-radius:50%;background:#fff;border:3px solid #2c2e35;box-shadow:0 0 0 2px #fff,0 0 16px rgba(255,255,255,.6)}',
          '.vb .bg-p>span b{padding:6px 12px;border-radius:999px;background:#fff;font-size:12.5px;font-weight:700;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.25)}',
          '.vb .bg-c{position:absolute;left:50%;bottom:-70px;transform:translateX(-50%);width:260px;height:260px;border-radius:50%;background:radial-gradient(circle at 50% 30%,#fff,#cfd2d8 70%);display:flex;flex-direction:column;align-items:center;padding-top:62px;box-sizing:border-box;box-shadow:0 0 60px rgba(255,255,255,.35)}',
          '.vb .bg-c b{font-size:22px;font-weight:800;letter-spacing:-.02em;color:#2c2e35}.vb .bg-c small{margin-top:4px;font-size:10.5px;font-weight:700;letter-spacing:.08em;color:#6b7078}',
          '@media (max-width:960px){.vb .bf .wrap{grid-template-columns:minmax(0,1fr)}.vb .bf-p,.vb .sc2 .pn{justify-self:start;max-width:none}.vb .bg-p>span b{font-size:10.5px}}'
        ].join('\n');
        CSS2 += '\n' + [
          '.vb .sb2{padding-top:130px}.vb .sb2 .wrap{display:grid;grid-template-columns:1fr 1.1fr;gap:64px;align-items:center}.vb .sb2:nth-of-type(odd) .tx{order:2}',
          '.vb .sb2 .tx>span{display:inline-block;padding:6px 12px;border-radius:8px;background:#e8f0fd;color:#1f5fd0;font-size:13px;font-weight:800}.vb .sb2 h2{margin:16px 0 0;font-size:clamp(26px,2.8vw,34px);font-weight:800;line-height:1.35;letter-spacing:-.04em}',
          '.vb .sb2 p{margin:16px 0 0;font-size:16px;line-height:1.7;color:#5d636b}.vb .sb2 ul{margin:24px 0 0;padding:0;list-style:none}.vb .sb2 li{padding:14px 0;border-top:1px solid #eceef1;font-size:15.5px;color:#3d434a}.vb .sb2 li b{display:inline-block;min-width:118px;color:#1f5fd0;font-weight:800}',
          '.vb .sb2 a.p{display:inline-block;margin-top:24px;padding:12px 20px;border-radius:999px;background:#16181c;color:#fff;font-size:14.5px;font-weight:700;cursor:pointer}',
          '.vb .sb2 .vz{padding:44px 34px;border-radius:24px;background:linear-gradient(160deg,#eef5ff,#f4f8ff)}',
          '.vb .sc2{padding-top:140px}.vb .sc2 .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:40px}.vb .sc2 small{font-size:14px;font-weight:800;color:#1f5fd0}.vb .sc2 h2{margin:10px 0 0;font-size:clamp(24px,2.6vw,32px);font-weight:800;line-height:1.4;letter-spacing:-.04em}',
          '.vb .sc2 .hd p{margin:0;max-width:460px;font-size:15px;line-height:1.7;color:#6b7078;text-align:right}',
          '.vb .sc2 .pn{position:relative;margin-top:30px;padding:70px 0 90px;border-radius:16px;background:#f3f4f6;border:1px solid #eceef1}.vb .sc2 .mid{max-width:600px;margin:0 auto}',
          '.vb .sc2 .fc{position:absolute;width:300px;padding:14px;border-radius:16px;background:rgba(255,255,255,.75);backdrop-filter:blur(6px);box-shadow:0 20px 50px rgba(15,35,70,.14)}.vb .sc2 .fc>small{display:block;margin:0 0 8px 4px;font-size:12px;color:#1f5fd0}',
          '.vb .sc2 .fc .m-src,.vb .sc2 .fc .m-pr,.vb .sc2 .fc .m-sr,.vb .sc2 .fc .m-ch,.vb .sc2 .fc .m-mt{width:100%}.vb .sc2 .fc .m-gg>div{width:110px;height:110px}.vb .sc2 .fc .m-gg b{font-size:30px}',
          '.vb .sc2 .f0{left:36px;bottom:36px}.vb .sc2 .f1{right:36px;top:40px}',
          '@media (max-width:960px){.vb .sb2 .wrap{grid-template-columns:1fr}.vb .sb2 .tx{order:0!important}.vb .sc2 .hd{flex-direction:column;align-items:flex-start}.vb .sc2 .hd p{text-align:left}}'
        ].join('\n');
        // 검증(사례) 단락 시안(12/22): ?case=b|c, 기본 a
        var CV = (location.search.match(/case=([abc])/) || [])[1] || 'b'; // 12/22 사장님 B 선택
        var MC = window.MK_CARD || {}, NM = { firessak: ['라지', 91], wats: ['와츠', 64], 'frt-robotics': ['FRT로보틱스', 62], autolabs: ['오토랩스', 57], blanc: ['블랑코퍼레이션', 44], sekwang: ['세광하이테크', 38], jimbo: ['짐보로보틱스', 35], jct: ['제이씨티', 32], dongjin: ['동진침장', 16] };
        var CH = '<div class="ct"><h2>MAKENOV AI,<br>실제 바이어 매칭으로 검증했습니다</h2></div>';
        var KF = [['1,150건+', '바이어가 먼저 남긴 문의'], ['9개 기업', '기업별 바이어 매칭'], ['1:1 상담', '베트남 마케터 검증 후 진행']];
        var pc = function (sl, cls) { var q = (MC[sl] || {}).q || ''; return '<a class="' + cls + '" href="/ko/cases/' + sl + '/"><img class="ph" src="/_mk/img/story/' + sl + '.webp" alt=""><div class="ov"><img class="lg" src="/_mk/img/story/logo-' + sl + '.png" alt="' + NM[sl][0] + '"><p>' + q + '</p><small>바이어 연결 ' + NM[sl][1] + '건 →</small></div></a>'; };
        var CASES = {
          a: '<section class="blg"><div class="wrap"><div class="ct"><h2>MAKENOV AI,<br>실제 바이어 매칭으로 검증했습니다</h2></div><div class="lr"><div class="lt">' + LG.concat(LG).map(function (s) { return '<a href="/ko/cases/' + s + '/"><img src="/_mk/img/story/logo-' + s + '.png" alt=""></a>'; }).join('') + '</div></div>' +
          '<div class="kf"><div><b>1,150건+</b><span>바이어가 먼저 남긴 문의</span><p>MAKENOV AI로 기업별 관심 바이어를 발굴했습니다.</p></div><div><b>AI 적합도 평가</b><span>기업에 맞는 바이어 매칭</span><p>업종·관심 제품·유통 채널을 분석해 기업별 적합도를 점수로 평가했습니다.</p></div><div><b>1:1 상담</b><span>베트남 마케터의 검증과 준비</span><p>바이어의 사업 정보와 거래 의사를 확인하고 일정 조율까지 준비했습니다.</p></div></div></div></section>',
          // datarize 홈 '고객 사례': 숫자 3칸 + 사진 카드 3개 + 전체 보기
          b: '<section class="cb2">' + '<div class="wrap">' + CH + '<div class="st3">' + KF.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' +
             '<div class="g3">' + ['firessak', 'wats', 'frt-robotics'].map(function (sl) { return pc(sl, 'pc'); }).join('') + '</div><div class="mo"><a href="/ko/cases/">진행 사례 전체 보기 →</a></div></div></section>',
          // recatch 그로스랩 '실제 매출로 연결한 고객들': 큰 대표 카드 + 작은 사진 카드 4개
          c: '<section class="cc2"><div class="wrap">' + CH + '<div class="kf2">' + KF.map(function (x) { return '<span><b>' + x[0] + '</b>' + x[1] + '</span>'; }).join('') + '</div>' +
             '<a class="ft" href="/ko/cases/firessak/"><div class="tx"><img class="lg" src="/_mk/img/story/logo-firessak.png" alt="라지"><small>라지 · 파이어싹 질식소화덮개</small><h3>' + ((MC.firessak || {}).q || '') + '</h3><span>바이어 연결 91건 · 사례 보기 →</span></div><div class="im"><img src="/_mk/img/story/firessak.webp" alt=""></div></a>' +
             '<div class="g4">' + ['wats', 'frt-robotics', 'jimbo', 'blanc'].map(function (sl) { return pc(sl, 'sm'); }).join('') + '</div><div class="mo"><a href="/ko/cases/">진행 사례 전체 보기 →</a></div></div></section>'
        }[CV];
        CSS2 += '\n' + [
          '.vb .cb2,.vb .cc2{margin-top:130px;padding:100px 0;background:#f6f7f9}',
          '.vb .st3{margin-top:40px;display:grid;grid-template-columns:repeat(3,1fr);border-radius:18px;background:#fff;border:1px solid #e6e9ed}.vb .st3 div{padding:28px;text-align:center}.vb .st3 div+div{border-left:1px solid #eef0f2}.vb .st3 b{display:block;font-size:34px;font-weight:800;letter-spacing:-.04em;color:#1f5fd0}.vb .st3 span{display:block;margin-top:6px;font-size:14.5px;color:#6b7078}',
          '.vb .pc,.vb .sm{position:relative;display:block;overflow:hidden;border-radius:18px;background:#0b2470;text-decoration:none;color:#fff}.vb .pc{aspect-ratio:4/5}.vb .sm{aspect-ratio:3/4}',
          '.vb .pc .ph,.vb .sm .ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .35s}.vb .pc:hover .ph,.vb .sm:hover .ph{transform:scale(1.04)}',
          '.vb .pc .ov,.vb .sm .ov{position:absolute;left:0;right:0;bottom:0;padding:70px 24px 24px;background:linear-gradient(180deg,transparent,rgba(5,12,35,.88))}.vb .ov .lg{height:26px;width:auto;max-width:140px;object-fit:contain;object-position:left}',
          '.vb .ov p{margin:12px 0 0;font-size:17px;font-weight:700;line-height:1.45}.vb .sm .ov p{font-size:15px}.vb .ov small{display:block;margin-top:10px;font-size:13px;color:#c9d3ef}',
          '.vb .cb2 .g3{margin-top:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.vb .mo{margin-top:28px;text-align:center}.vb .mo a{display:inline-block;padding:12px 22px;border-radius:999px;border:1px solid #d6dae0;background:#fff;color:#16181c;font-size:14.5px;font-weight:700;text-decoration:none}',
          '.vb .kf2{margin-top:22px;display:flex;justify-content:center;gap:10px;flex-wrap:wrap}.vb .kf2 span{padding:9px 16px;border-radius:999px;background:#fff;border:1px solid #e6e9ed;font-size:14px;color:#5d636b}.vb .kf2 b{margin-right:8px;color:#1f5fd0;font-weight:800}',
          '.vb .ft{margin-top:36px;display:grid;grid-template-columns:1fr 1fr;overflow:hidden;border-radius:22px;background:#0b2470;color:#fff;text-decoration:none}.vb .ft .tx{padding:48px;display:flex;flex-direction:column;justify-content:center}.vb .ft .lg{height:30px;width:auto;align-self:flex-start}',
          '.vb .ft small{margin-top:24px;font-size:14px;color:#a9b6dc}.vb .ft h3{margin:10px 0 0;font-size:28px;font-weight:800;line-height:1.4;letter-spacing:-.04em}.vb .ft span{margin-top:24px;font-size:14.5px;font-weight:700;color:#3fd0ac}.vb .ft .im{min-height:340px}.vb .ft .im img{width:100%;height:100%;object-fit:cover;display:block}',
          '.vb .cc2 .g4{margin-top:16px;display:grid;grid-template-columns:repeat(4,1fr);gap:16px}',
          '@media (max-width:960px){.vb .st3,.vb .cb2 .g3,.vb .ft{grid-template-columns:1fr}.vb .st3 div+div{border-left:0;border-top:1px solid #eef0f2}.vb .cc2 .g4{grid-template-columns:1fr 1fr}}'
        ].join('\n');
        // 비교 단락 시안(12/22): ?cmp=b|c, 기본 a
        var MV = (location.search.match(/cmp=([abc])/) || [])[1] || 'c'; // 12/22 사장님 C 선택
        var CMPS = {
          a: '<section class="bw2"><div class="wrap"><div class="ct"><h2>찾아가는 영업이 아니라,<br>찾아오게 만드는 영업입니다</h2><p>우리 제품을 먼저 알리고, 관심 있는 바이어가 찾아오도록 설계합니다.</p></div><div class="vs2">' +
          '<div><small>Outbound · 기존 방식</small><h3>바이어를 찾아가는 방식</h3><ol><li>바이어 DB 확보</li><li>전화·메일로 제품 소개</li><li>답변 기다리기</li></ol></div>' +
          '<div class="on"><small>Inbound · MAKENOV AI</small><h3>관심 있는 바이어가 찾아오는 방식</h3><ol><li>MAKENOV AI 시장 적합도 분석</li><li>현지화한 자료로 제품 소개</li><li>관심 있는 바이어가 먼저 문의</li></ol></div></div></div></section>',
          // recatch 세일즈 CRM 파란 띠 '더 적은 노력으로, 더 큰 성과를.' 4칸
          b: '<section class="mb2"><div class="wrap"><h2>찾아가는 영업이 아니라,<br>찾아오게 만드는 영업.</h2><div class="g4">' +
             [['<path d="M4 6h16v12H4zM4 7l8 6 8-6"/>', '<path d="M12 3a9 9 0 100 18 9 9 0 000-18zM8 12l3 3 5-6"/>', '모르는 곳에 보내는 메일 대신,', '관심 있는 바이어의<br>먼저 온 문의'],
              ['<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>', '<path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6L12 16l-5.4 3.2 1.3-6-4.5-4 6-.6z"/>', '감으로 고르는 시장 대신,', '데이터로 확인한<br>시장 적합도'],
              ['<path d="M6 3h9l4 4v14H6zM9 13h7M9 17h5"/>', '<path d="M4 5h16v11H9l-5 4z"/>', '한국어 자료 그대로 대신,', '바이어가 읽는<br>베트남어 영업자료'],
              ['<path d="M12 8v4l3 2M12 3a9 9 0 100 18 9 9 0 000-18z"/>', '<path d="M9 7a3 3 0 106 0 3 3 0 00-6 0zM4 21c.8-4 4-6 8-6s7.2 2 8 6"/>', '답장 기다리는 시간 대신,', '검증된 바이어와<br>1:1 상담']].map(function (x) {
               var sv = function (d) { return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
               return '<div><p>' + sv(x[0]) + '<em>›</em>' + sv(x[1]) + '</p><span>' + x[2] + '</span><b>' + x[3] + '</b></div>'; }).join('') + '</div></div></section>',
          // 비교표: 항목 | 기존 방식(아웃바운드) | MAKENOV AI(인바운드)
          c: '<section class="mc2"><div class="wrap"><div class="ct"><h2>찾아가는 영업이 아니라,<br>찾아오게 만드는 영업입니다</h2><p>같은 바이어 발굴이라도 시작하는 방식이 다르면 결과가 달라집니다.</p></div><div class="tb">' +
             '<div class="hd"><span></span><span>기존 방식 · Outbound</span><span><b>MAKENOV AI</b> · Inbound</span></div>' +
             [['시작', '바이어 DB 확보', '시장 적합도 분석'], ['제품 소개', '전화·메일로 먼저 연락', '현지화한 자료로 알리기'], ['바이어 반응', '답변을 기다림', '관심 있는 바이어가 먼저 문의'], ['미팅', '연락이 닿은 곳과 진행', '검증한 바이어와 1:1 상담']].map(function (r) {
               return '<div><span>' + r[0] + '</span><span>' + r[1] + '</span><span><i>✓</i>' + r[2] + '</span></div>'; }).join('') + '</div></div></section>'
        }[MV];
        CSS2 += '\n' + [
          '.vb .mb2{margin-top:120px;padding:110px 0 120px;background:#3b82f6;color:#fff;text-align:center}.vb .mb2 h2{margin:0;font-size:clamp(28px,3.4vw,42px);font-weight:800;line-height:1.35;letter-spacing:-.04em}',
          '.vb .mb2 .g4{margin-top:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.vb .mb2 .g4>div{padding:34px 20px;border-radius:14px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14)}',
          '.vb .mb2 .g4 p{margin:0;display:flex;justify-content:center;align-items:center;gap:8px}.vb .mb2 .g4 p svg{padding:10px;border-radius:10px;background:rgba(255,255,255,.14)}.vb .mb2 em{font-style:normal;opacity:.6}',
          '.vb .mb2 span{display:block;margin-top:24px;font-size:14.5px;color:rgba(255,255,255,.72)}.vb .mb2 b{display:block;margin-top:6px;font-size:20px;font-weight:800;line-height:1.4}',
          '.vb .mc2{padding-top:120px}.vb .tb{margin-top:44px;border-radius:20px;overflow:hidden;border:1px solid #e6e9ed}.vb .tb>div{display:grid;grid-template-columns:160px 1fr 1fr}.vb .tb>div+div{border-top:1px solid #eef0f2}',
          '.vb .tb span{padding:22px 26px;font-size:16px}.vb .tb span:first-child{font-weight:800;color:#6b7078;background:#fafbfc}.vb .tb span:nth-child(2){color:#8a9099}.vb .tb span:nth-child(3){background:#f2f7ff;font-weight:700;color:#0b2470}',
          '.vb .tb .hd span{font-size:14px;font-weight:800;color:#6b7078;background:#fafbfc}.vb .tb .hd span:nth-child(3){background:#0b2470;color:#a9c2ef}.vb .tb .hd b{color:#fff}.vb .tb i{display:inline-flex;width:22px;height:22px;margin-right:10px;align-items:center;justify-content:center;border-radius:50%;background:#1f5fd0;color:#fff;font-style:normal;font-size:12px}',
          '@media (max-width:960px){.vb .mb2 .g4{grid-template-columns:1fr 1fr}.vb .tb>div{grid-template-columns:90px 1fr 1fr}.vb .tb span{padding:14px 12px;font-size:14px}}'
        ].join('\n');
        // Human Touch 단락 시안(12/22): ?ht=b|c, 기본 a
        var TV = (location.search.match(/ht=([abc])/) || [])[1] || 'a';
        var HT3 = [['바이어 검증', '사업자 정보와 유통 채널, 관심 제품을 확인합니다.', 'human-booths'], ['일정 조율 · 통역', '미팅 일정을 맞추고 한–베 통역을 지원합니다.', 'human-meeting'], ['회의록 · 후속 관리', '회의록을 공유하고 후속 미팅까지 챙깁니다.', 'human-venue']];
        var HUMS = {
          a: '<section class="bhu"><div class="wrap"><div class="ct"><small>HUMAN TOUCH</small><h2>베트남 마케터가 바이어 검증부터<br>상담까지 함께합니다</h2></div><div class="g3">' +
          [['바이어 검증', '사업자 정보와 유통 채널, 관심 제품을 확인합니다.'], ['일정 조율 · 통역', '미팅 일정을 맞추고 통역을 지원합니다.'], ['회의록 · 후속 관리', '회의록을 공유하고 후속 미팅까지 챙깁니다.']].map(function (x, i) {
            return '<div><i>0' + (i + 1) + '</i><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join('') + '</div></div></section>',
          // 사진 카드 3개(메인 HUMAN TOUCH 사진)
          b: '<section class="hb2"><div class="wrap"><div class="ct"><small>HUMAN TOUCH</small><h2>AI가 고른 바이어,<br>베트남 마케터가 직접 확인합니다</h2></div><div class="g3">' +
             HT3.map(function (x, i) { return '<div><div class="im"><img src="/_mk/img/' + x[2] + '.webp" alt=""></div><i>0' + (i + 1) + '</i><h3>' + x[0] + '</h3><p>' + x[1] + '</p></div>'; }).join('') + '</div></div></section>',
          // 왼쪽 글 + 오른쪽 진행 상황 화면(발표 9장: 문의 → 검증 → 미팅 → 회의록 → 후속)
          c: '<section class="hc2"><div class="wrap"><div class="tx"><small>HUMAN TOUCH</small><h2>베트남 마케터가<br>바이어 검증부터 상담까지 함께합니다</h2><p>사업자 정보와 유통 채널을 확인하고,<br>일정 조율부터 통역·회의록까지 맡습니다.</p><ul>' +
             HT3.map(function (x) { return '<li><b>' + x[0] + '</b>' + x[1] + '</li>'; }).join('') + '</ul></div>' +
             win('바이어 진행 상황', '<div class="lw-h"><b>호치민 화장품 유통사 A</b><em class="g">진행 중</em></div><p class="hc-s">드럭스토어 · 관심 품목 스킨케어</p><div class="tl">' +
               [['바이어 문의', '완료', 1], ['바이어 검증', '완료', 1], ['바이어 미팅', '완료', 1], ['회의록 공유', '완료', 1], ['후속 미팅', '진행 중', 0]].map(function (x) {
                 return '<div class="' + (x[2] ? 'dn' : 'nw') + '"><i></i><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div><span class="ex">예시 화면</span>') + '</div></section>'
        }[TV];
        CSS2 += '\n' + [
          '.vb .hb2,.vb .hc2{padding-top:120px}.vb .hb2 .ct small,.vb .hc2 small{display:block;font-size:14px;font-weight:800;color:#1f5fd0;margin-bottom:12px}.vb .hb2 .ct h2{line-height:1.35}',
          '.vb .hb2 .g3{margin-top:44px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.vb .hb2 .im{aspect-ratio:4/3;border-radius:18px;overflow:hidden}.vb .hb2 .im img{width:100%;height:100%;object-fit:cover;display:block}',
          '.vb .hb2 i{display:block;margin-top:20px;font-style:normal;font-weight:800;color:#13a17f}.vb .hb2 h3{margin:8px 0 0;font-size:20px;font-weight:800}.vb .hb2 p{margin:8px 0 0;font-size:15px;line-height:1.65;color:#6b7078}',
          '.vb .hc2 .wrap{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}.vb .hc2 h2{margin:0;font-size:clamp(26px,2.8vw,34px);font-weight:800;line-height:1.35;letter-spacing:-.04em}.vb .hc2 .tx>p{margin:16px 0 0;font-size:16px;line-height:1.7;color:#5d636b}',
          '.vb .hc2 ul{margin:24px 0 0;padding:0;list-style:none}.vb .hc2 li{padding:14px 0;border-top:1px solid #eceef1;font-size:15px;color:#5d636b}.vb .hc2 li b{display:block;font-size:16px;color:#16181c;margin-bottom:4px}',
          '.vb .hc-s{margin:-4px 0 14px;font-size:13px;color:#6b7078}.vb .tl{position:relative;padding-left:8px}.vb .tl:before{content:"";position:absolute;left:15px;top:14px;bottom:14px;width:2px;background:#e3e9f3}',
          '.vb .tl>div{position:relative;display:flex;align-items:center;gap:14px;padding:11px 0}.vb .tl i{position:relative;width:16px;height:16px;border-radius:50%;background:#13a17f;box-shadow:0 0 0 4px #fff}.vb .tl .nw i{background:#fff;border:3px solid #1f5fd0;box-sizing:border-box}',
          '.vb .tl b{font-size:14.5px}.vb .tl span{margin-left:auto;font-size:12.5px;font-weight:700;color:#13a17f}.vb .tl .nw span{color:#1f5fd0}',
          '@media (max-width:960px){.vb .hb2 .g3,.vb .hc2 .wrap{grid-template-columns:1fr}}'
        ].join('\n');
        // FAQ·CTA 시안(12/22): ?faq=b|c, ?cta=b|c, 기본 a
        var QV = (location.search.match(/faq=([abc])/) || [])[1] || 'c', // 12/22 사장님 FAQ C 선택
            XV = (location.search.match(/cta=([abc])/) || [])[1] || 'a'; // 12/22 사장님 CTA A 선택
        var qi = function (f) { return '<details><summary>' + f[0] + '</summary><p>' + f[1] + '</p></details>'; };
        var FQS = {
          a: FQ,
          // rinda '바이어 검색 FAQ': 가운데 제목 + 회색 둥근 칸 아코디언
          b: '<section class="fb2"><div class="wrap"><div class="ct"><h2>' + l.eyebrow + ' FAQ</h2></div><div class="ls">' + l.faq.map(qi).join('') + '</div></div></section>',
          // 왼쪽 제목·문의 버튼 고정 + 오른쪽 아코디언
          c: '<section class="fc2"><div class="wrap"><div class="tx"><small>FAQ</small><h2>자주 묻는 질문</h2><p>더 궁금한 점은 상담에서<br>자세히 안내드립니다.</p><a class="p">상담 신청 →</a></div><div class="ls">' + l.faq.map(qi).join('') + '</div></div></section>'
        }[QV];
        var CTAS = {
          a: '<section class="bc"><div class="wrap"><div class="bx"><h2>우리 제품에 대한 관심이,<br>우리를 찾는 발걸음이 되도록</h2><div class="btns"><a class="p">상담 신청</a><a class="o" href="/ko/pricing/">요금 안내</a></div></div></div></section>',
          // rinda 마지막: 파란 띠 가운데 제목 + 버튼 2개
          b: '<section class="xb2"><div class="wrap"><h2>우리 제품에 대한 관심이,<br>우리를 찾는 발걸음이 되도록</h2><p>MAKENOV AI가 시장 적합도 분석부터 바이어 문의까지 함께합니다.</p><div class="btns"><a class="p">상담 신청</a><a class="o" href="/ko/pricing/">요금 안내</a></div></div></section>',
          // recatch 마지막: 어두운 띠 + 왼쪽 큰 제목 + 큰 버튼 칸 2개
          c: '<section class="xc2"><div class="wrap"><h2>우리 제품에 대한 관심이,<br>우리를 찾는 발걸음이 되도록.</h2><div class="g2"><a class="a1"><b>상담 신청하기</b><span>제품과 목표를 알려 주시면 진행 방법을 안내드립니다.</span><i>↗</i></a><a class="a2" href="/ko/pricing/"><b>요금 확인하기</b><span>시장조사와 바이어 매칭 요금을 확인하세요.</span><i>↗</i></a></div></div></section>'
        }[XV];
        CSS2 += '\n' + [
          '.vb .fb2{padding-top:110px}.vb .fb2 .ls{margin:40px auto 0;max-width:860px;display:flex;flex-direction:column;gap:12px}.vb .fb2 details{border-radius:14px;background:#f3f5f8}',
          '.vb .fb2 summary,.vb .fc2 summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;padding:22px 26px;font-size:16.5px;font-weight:700}.vb .fb2 summary::-webkit-details-marker,.vb .fc2 summary::-webkit-details-marker{display:none}',
          '.vb .fb2 summary:after{content:"";width:9px;height:9px;border-right:2px solid #9aa0a8;border-bottom:2px solid #9aa0a8;transform:rotate(45deg);transition:transform .2s}.vb .fb2 details[open] summary:after{transform:rotate(-135deg)}',
          '.vb .fb2 details p,.vb .fc2 details p{margin:0;padding:0 26px 22px;font-size:15.5px;line-height:1.75;color:#5d636b}',
          '.vb .fc2{padding-top:120px}.vb .fc2 .wrap{display:grid;grid-template-columns:340px 1fr;gap:60px;align-items:start}.vb .fc2 .tx{position:sticky;top:110px}.vb .fc2 small{font-size:14px;font-weight:800;color:#1f5fd0}.vb .fc2 h2{margin:10px 0 0;font-size:clamp(28px,3vw,38px);font-weight:800;letter-spacing:-.045em}',
          '.vb .fc2 .tx p{margin:14px 0 0;font-size:16px;line-height:1.7;color:#5d636b}.vb .fc2 a.p{display:inline-block;margin-top:24px;padding:12px 20px;border-radius:999px;background:#16181c;color:#fff;font-size:14.5px;font-weight:700;cursor:pointer}',
          '.vb .fc2 details{border-bottom:1px solid #e6e9ed}.vb .fc2 details:first-child{border-top:2px solid #16181c}.vb .fc2 summary{padding-left:4px;padding-right:4px}.vb .fc2 summary:after{content:"+";font-size:24px;font-weight:400;color:#9aa0a8;transition:transform .2s}.vb .fc2 details[open] summary:after{transform:rotate(45deg)}.vb .fc2 details p{padding-left:4px}',
          '.vb .xb2{margin-top:120px;padding:110px 0;background:#3b82f6;text-align:center;color:#fff}.vb .xb2 h2{margin:0;font-size:clamp(28px,3.4vw,42px);font-weight:800;line-height:1.35;letter-spacing:-.045em}.vb .xb2 p{margin:16px 0 0;font-size:17px;color:rgba(255,255,255,.8)}',
          '.vb .xb2 .btns{justify-content:center}.vb .xb2 .btns a.p{background:#fff;color:#1f5fd0}.vb .xb2 .btns a.o{background:#1d4fd8;color:#fff;border:0}',
          '.vb .xc2{margin-top:120px;padding:100px 0;background:#1c1e22;color:#fff}.vb .xc2 h2{margin:0;font-size:clamp(28px,3vw,38px);font-weight:800;line-height:1.4;letter-spacing:-.04em}',
          '.vb .xc2 .g2{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.vb .xc2 a{position:relative;display:block;padding:28px 30px;border-radius:8px;text-decoration:none;color:#fff;cursor:pointer}.vb .xc2 .a1{background:#1f5fd0}.vb .xc2 .a2{background:#2c2f34}',
          '.vb .xc2 b{display:block;font-size:19px;font-weight:800}.vb .xc2 span{display:block;margin-top:8px;font-size:14px;color:rgba(255,255,255,.72)}.vb .xc2 i{position:absolute;right:24px;top:24px;font-style:normal;font-size:20px}',
          '@media (max-width:960px){.vb .fc2 .wrap,.vb .xc2 .g2{grid-template-columns:1fr}.vb .fc2 .tx{position:static}}'
        ].join('\n');
        // 12/22 "모바일도 잡으세요": 375px 정리 — 여백 줄이기, 떠 있는 카드 넘침, 사례 카드 가로 스크롤, 줄바꿈
        CSS2 += '\n' + [
          '.vb .m-pr,.vb .m-sr,.vb .m-ch,.vb .m-mt,.vb .m-src{box-sizing:border-box;max-width:100%}',
          '@media (max-width:640px){',
          '.vb .bh{padding-top:110px}.vb .bw{margin-top:36px;height:260px}',
          '.vb .bf{padding:80px 0}.vb .bf .wrap{gap:32px}',
          '.vb .sc2{padding-top:84px}.vb .sc2 h2{font-size:24px}.vb .sc2 .hd{gap:12px}.vb .sc2 .hd p{font-size:14.5px}',
          '.vb .cb2{margin-top:84px;padding:70px 0}.vb .st3{margin-top:28px}.vb .st3 div{padding:18px}.vb .st3 b{font-size:26px}',
          '.vb .cb2 .g3{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;margin:16px -24px 0;padding:0 24px 6px;scrollbar-width:none}.vb .cb2 .g3::-webkit-scrollbar{display:none}.vb .cb2 .g3 .pc{flex:0 0 78%;scroll-snap-align:start}',
          '.vb .mc2{padding-top:84px}.vb .tb{margin-top:28px;border-radius:14px}.vb .tb>div{grid-template-columns:72px 1fr 1.2fr}.vb .tb span{display:flex;align-items:center;padding:14px 10px;font-size:13px;line-height:1.45;word-break:keep-all}.vb .tb span:first-child{white-space:nowrap;font-size:12.5px}.vb .tb span:nth-child(3){align-items:flex-start;gap:6px}.vb .tb .hd span{display:block;font-size:11.5px;line-height:1.5}.vb .tb i{flex:none;width:16px;height:16px;margin:1px 0 0;font-size:9px}',
          '.vb .fc2{padding-top:84px}.vb .fc2 .wrap{gap:24px}.vb .fc2 summary{font-size:15.5px;padding:18px 4px}',
          '.vb .bc{padding:84px 0}.vb .bx{padding:36px 26px;border-radius:20px;gap:22px}.vb .bx h2{font-size:24px}',
          '.vb .bx h2{font-size:22px!important}.vb .bx .btns a{padding:13px 18px}',
          '.vb .bnav .bn-t b{font-size:14px;padding:0 18px;line-height:48px}.vb .bnav .bn-t i{line-height:48px}',
          '}'
        ].join('\n');
        // ── 12/22 바이어 인바운드 페이지(사장님 "기획부터 하고 하나씩") — 단락마다 ?ihero= 등으로 시안 비교
        var IQ = [['호치민 화장품 유통사 A', '드럭스토어 · 스킨케어', '검증 중', '베트남어 상세페이지', '샘플 단가와 최소 주문 수량을 알려주세요.', 'y'],
                  ['하노이 마트 체인 B', '마트 · 주방가전', '미팅 확정', '현지 광고', '독점 유통 조건이 궁금합니다.', 'g'],
                  ['다낭 온라인 셀러 C', '온라인몰 · 뷰티', '새 문의', '현지 콘텐츠', '견적서를 받아볼 수 있을까요?', 'b']];
        var iqCard = function (q) { return '<div class="iq"><div class="iq-h"><i>' + q[0].slice(-1) + '</i><div><b>' + q[0] + '</b><span>' + q[1] + '</span></div><em class="' + q[5] + '">' + q[2] + '</em></div><p>"' + q[4] + '"</p><small>문의 경로 · ' + q[3] + '</small></div>'; };
        var IHT = '<h1>관심 있는 베트남 바이어가<br>먼저 문의합니다</h1><p>베트남어 상세페이지와 현지 콘텐츠로 우리 제품을 알리고,<br>제품을 본 바이어의 문의를 받아 드립니다.</p>';
        var IHV = (location.search.match(/ihero=([abc])/) || [])[1] || 'a';
        var IHERO = {
          // AI 페이지 히어로와 같은 틀: 가운데 제목 + 아래 인바운드 리포트 화면
          a: '<section class="bh"><div class="wrap"><span class="bk">✦ ' + l.eyebrow + '</span>' + IHT + HBT + '<div class="bw">' + FUN + '</div></div></section>',
          // 좌우 나눔: 왼쪽 제목, 오른쪽 리포트 화면 + 떠 있는 문의 카드
          b: '<section class="ih2"><div class="wrap"><div class="tx"><span class="bk">✦ ' + l.eyebrow + '</span>' + IHT + HBT + '</div><div class="vz">' + FUN + '<div class="fl">' + iqCard(IQ[0]) + '</div></div></div></section>',
          // 가운데 제목 + 아래로 쌓이는 바이어 문의 카드 3장
          c: '<section class="ih3"><div class="wrap"><span class="bk">✦ ' + l.eyebrow + '</span>' + IHT + HBT + '<div class="st">' + IQ.map(iqCard).join('') + '</div></div></section>'
        }[IHV];
        CSS2 += '\n' + [
          '.vb .iq{padding:18px 20px;border-radius:16px;background:#fff;box-shadow:0 18px 44px rgba(15,35,70,.12);text-align:left}.vb .iq-h{display:flex;align-items:center;gap:12px}',
          '.vb .iq-h i{flex:none;width:36px;height:36px;border-radius:50%;background:#0b2470;color:#fff;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center}.vb .iq-h b{display:block;font-size:15px}.vb .iq-h span{font-size:12.5px;color:#8a9099}',
          '.vb .iq-h em{margin-left:auto;padding:4px 10px;border-radius:999px;font-style:normal;font-size:12px;font-weight:800}.vb .iq-h em.y{background:#fff4d6;color:#b07800}.vb .iq-h em.g{background:#e3f6ef;color:#13a17f}.vb .iq-h em.b{background:#e8f0ff;color:#1f5fd0}',
          '.vb .iq p{margin:12px 0 0;padding:12px 14px;border-radius:10px;background:#f4f6f9;font-size:14.5px;line-height:1.5;color:#2b3036}.vb .iq small{display:block;margin-top:10px;font-size:12px;color:#8a9099}',
          '.vb .ih2{padding:150px 0 110px;background:linear-gradient(120deg,#fdf6c8 0%,#dff7e8 40%,#cfeaff 75%,#bcdcff 100%)}.vb .ih2 .wrap{display:grid;grid-template-columns:1fr 1.05fr;gap:56px;align-items:center}',
          '.vb .ih2 h1{margin:14px 0 0}.vb .ih2 .tx p{margin:18px 0 0;font-size:17px;line-height:1.7;color:#4b5259}.vb .ih2 .vz{position:relative;padding-bottom:40px}.vb .ih2 .fl{position:absolute;left:-70px;bottom:-80px;width:330px}',
          '.vb .ih3{padding:140px 0 110px;text-align:center;background:linear-gradient(180deg,#eef5ff 0%,#f7faff 60%,#fff 100%)}.vb .ih3 h1{margin:14px 0 0}.vb .ih3 p{margin:18px auto 0;font-size:17px;line-height:1.7;color:#4b5259}.vb .ih3 .btns{justify-content:center}',
          '.vb .ih3 .st{position:relative;margin:60px auto 0;max-width:980px;display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}.vb .ih3 .st .iq:nth-child(2){margin-top:40px}.vb .ih3 .st .iq:nth-child(3){margin-top:80px}',
          '@media (max-width:960px){.vb .ih2 .wrap,.vb .ih3 .st{grid-template-columns:1fr}.vb .ih2 .fl{position:static;width:auto;margin-top:14px}.vb .ih3 .st .iq{margin-top:0!important}}'
        ].join('\n');
        // 12/22 사장님 "방금 만든 거 기반으로" → AI 페이지에서 고른 틀(히어로 A·구조도 B·단계 C·사례 B·FAQ C·CTA A) 그대로
        var scStep = function (s) { return '<section class="sc2"><div class="wrap"><div class="hd"><div><small>' + s[0] + '</small><h2>' + s[1] + '</h2></div><p>' + s[2] + '</p></div>' +
          '<div class="pn"><div class="mid">' + s[3] + '</div>' + s[4].map(function (c, i) { return '<div class="fc f' + i + '"><small>' + c[0] + '</small>' + c[1] + '</div>'; }).join('') + '</div></div></section>'; };
        var IQW = win('바이어 문의', '<div class="lw-h"><b>이번 주 들어온 문의</b><em class="g">3건</em></div>' + IQ.map(function (q) {
          return '<div class="iqr"><i>' + q[0].slice(-1) + '</i><div><b>' + q[0] + '</b><span>' + q[1] + ' · ' + q[3] + '</span><p>"' + q[4] + '"</p></div><em class="' + q[5] + '">' + q[2] + '</em></div>'; }).join('') + ex);
        // 12/22 사장님 "AI 페이지에서 끼워 넣은 듯한 그림 → 인바운드 그림으로 새로, 레이아웃은 그대로": 01 단계 그림 시안 ?s1=a|b|c
        var S1V = (location.search.match(/s1=([abc])/) || [])[1] || 'c'; // 12/22 사장님 C(큰 폰) 선택
        var VPG = '<div class="vp"><div class="vp-im"><span>Korea Certified</span></div><div class="vp-tx"><small>Chăm sóc da · Nhập khẩu Hàn Quốc</small><b>Kem dưỡng phục hồi da</b><div class="vp-bd"><em>Chứng nhận Hàn Quốc</em><em>Hàng chính hãng</em></div>' +
          '<dl><dt>Xuất xứ</dt><dd>Hàn Quốc</dd><dt>MOQ</dt><dd>500 hộp</dd><dt>Mẫu thử</dt><dd>Có</dd></dl><u>Liên hệ báo giá</u></div></div>';
        // 12/22 사장님 "다시, 그냥 상세페이지 느낌 나게" → 실제 상세페이지처럼(큰 사진·베트남어 제목·섹션), 제품은 파이어싹 사진
        var SI = '/_mk/img/story/';
        var DP = function (n) { // n: 보여 줄 섹션 수
          var sec = [
            '<div class="xdp-h"><img src="' + SI + 'firessak-p1.webp" alt=""><div><small>SẢN PHẨM HÀN QUỐC</small><b>Chăn dập lửa<br>cho xe điện</b></div></div>',
            '<div class="xdp-s"><small>01</small><b>Phủ kín, ngắt oxy<br>dập tắt đám cháy</b><img src="' + SI + 'firessak-p2.webp" alt=""></div>',
            '<div class="xdp-s dk"><small>02</small><b>Lắp đặt tại trạm sạc</b><img src="' + SI + 'firessak-p3.webp" alt=""></div>',
            '<div class="xdp-c"><b>Dành cho nhà phân phối</b><span>Báo giá sỉ · Mẫu thử · Hồ sơ chứng nhận</span><u>Liên hệ báo giá</u></div>'];
          return '<div class="xdp">' + sec.slice(0, n).join('') + '</div>'; };
        var S1 = {
          // 브라우저 속 긴 상세페이지 + 섹션 확대 카드 2개
          a: [win('fire-blanket.vn', DP(3) + ex),
              ['제품 섹션', '<div class="xdp xs">' + '<div class="xdp-s"><small>01</small><b>Phủ kín, ngắt oxy<br>dập tắt đám cháy</b><img src="' + SI + 'firessak-p2.webp" alt=""></div></div>'],
              ['문의 섹션', '<div class="xdp xs"><div class="xdp-c"><b>Dành cho nhà phân phối</b><span>Báo giá sỉ · Mẫu thử · Hồ sơ chứng nhận</span><u>Liên hệ báo giá</u></div></div>']],
          // 상세페이지를 섹션별로 잘라 나란히(긴 상세 스크롤 느낌) + 폰 화면 + 베트남어 문구 카드
          b: ['<div class="xdp3">' + ['<div class="xdp"><div class="xdp-h t"><img src="' + SI + 'firessak-p1.webp" alt=""><div><small>SẢN PHẨM HÀN QUỐC</small><b>Chăn dập lửa<br>cho xe điện</b></div></div></div>',
               '<div class="xdp"><div class="xdp-s t"><small>01</small><b>Phủ kín, ngắt oxy<br>dập tắt đám cháy</b><img src="' + SI + 'firessak-p2.webp" alt=""></div></div>',
               '<div class="xdp"><div class="xdp-s dk t"><small>02</small><b>Lắp đặt tại trạm sạc</b><img src="' + SI + 'firessak-p3.webp" alt=""></div></div>'].join('') + '</div>',
              ['모바일', '<div class="m-ph2">' + DP(2) + '</div>'],
              ['문의 버튼', '<div class="xdp xs"><div class="xdp-c"><b>Dành cho nhà phân phối</b><span>Báo giá sỉ · Mẫu thử · Hồ sơ chứng nhận</span><u>Liên hệ báo giá</u></div></div>']],
          // 가운데 큰 폰 속 상세페이지 + 양옆 섹션 카드
          c: ['<div class="m-ph2 lg">' + DP(4) + '</div>'].concat({
            // 양옆 카드 시안(12/22 "양옆 카드들만 업그레이드"): ?c1=a|b|c
            // A: 현지화 포인트 표시한 섹션 + 문의 버튼 눌렀을 때 뜨는 양식
            a: [['현지화 포인트', '<div class="k1"><div class="k1-s"><small>SẢN PHẨM HÀN QUỐC</small><b>Chăn dập lửa cho xe điện</b><em class="p1">한국 제품 강조</em><em class="p2">현지 검색어</em></div><ul><li><i>1</i>"Sản phẩm Hàn Quốc"로 한국 제품임을 먼저</li><li><i>2</i>바이어가 찾는 말 "chăn dập lửa"를 제목에</li></ul></div>'],
                ['견적 문의', '<div class="k2"><b>Yêu cầu báo giá</b><label>Tên công ty</label><div>Công ty phân phối A</div><label>Số lượng dự kiến</label><div>500 bộ</div><u>Gửi yêu cầu</u><p><i>✓</i>문의가 메이크노브로 바로 들어옵니다</p></div>']],
            // B: 한·베 문구 전환 + 베트남 구글 검색 결과
            b: [['한국어 → 베트남어', '<div class="k3"><div class="tg"><span>KO</span><span class="on">VI</span></div><div class="ko"><small>원본</small>전기차 화재용 질식소화덮개</div><div class="vi"><small>현지화</small>Chăn dập lửa cho xe điện</div></div>'],
                ['베트남 검색 결과', '<div class="k4"><div class="q">chăn dập lửa xe điện<span>🔍</span></div><div class="r"><small>fire-blanket.vn</small><b>Chăn dập lửa cho xe điện | Sản phẩm Hàn Quốc</b><p>Phủ kín, ngắt oxy, dập tắt đám cháy. Báo giá sỉ cho nhà phân phối.</p></div><div class="r o"><small>...</small><b></b><p></p></div></div>']],
            // C: 상세페이지 구성 한눈에 + 이 페이지로 들어온 문의
            c: [['상세페이지 구성', '<div class="k5">' + [['firessak-p1', '첫 화면', '한국 제품 · 제품명'], ['firessak-p2', '제품', '작동 방식'], ['firessak-p3', '설치', '사용 장면'], ['', '문의', '도매 견적 · 샘플']].map(function (x, i) {
                  return '<div><span class="th"' + (x[0] ? ' style="background-image:url(' + SI + x[0] + '.webp)"' : '') + '>' + (x[0] ? '' : '₫') + '</span><small>0' + (i + 1) + '</small><b>' + x[1] + '</b><em>' + x[2] + '</em></div>'; }).join('') + '</div>'],
                ['이 페이지로 들어온 문의', '<div class="k6">' + IQ.slice(0, 2).map(function (q) { return '<div><i>' + q[0].slice(-1) + '</i><div><b>' + q[0] + '</b><p>"' + q[4] + '"</p></div><em class="' + q[5] + '">' + q[2] + '</em></div>'; }).join('') + '</div>']]
          }[(location.search.match(/c1=([abc])/) || [])[1] || 'b']) // 12/22 사장님 B(검색 결과) 선택
        }[S1V];
        CSS2 += '\n' + [
          '.vb .xdp{border-radius:10px;overflow:hidden;background:#fff;text-align:center}.vb .xdp img{display:block;width:100%;object-fit:cover}',
          '.vb .xdp-h{position:relative}.vb .xdp-h img{height:230px}.vb .xdp-h:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.6))}.vb .xdp-h>div{position:absolute;left:0;right:0;bottom:22px;z-index:1;color:#fff}',
          '.vb .xdp xsall{display:block;font-size:11px;font-weight:800;letter-spacing:.08em;color:#e0402c}.vb .xdp-h small{color:#ffd2c9}.vb .xdp b{display:block;margin-top:6px;font-size:24px;font-weight:900;line-height:1.25;letter-spacing:-.02em}',
          '.vb .xdp-s{padding:26px 20px 0;background:#f6f3ef}.vb .xdp-s img{margin-top:16px;height:180px;border-radius:10px 10px 0 0}.vb .xdp-s.dk{background:#1c1e22;color:#fff}.vb .xdp-s.dk img{height:150px}',
          '.vb .xdp-c{padding:24px 18px;background:#e0402c;color:#fff}.vb .xdp-c b{font-size:19px}.vb .xdp-c span{display:block;margin-top:6px;font-size:12px;opacity:.85}.vb .xdp-c u{display:inline-block;margin-top:14px;padding:10px 18px;border-radius:999px;background:#fff;color:#e0402c;text-decoration:none;font-size:13px;font-weight:800}',
          '.vb .xdp.xs b{font-size:16px}.vb .xdp.xs .xdp-s{padding:16px 14px 0}.vb .xdp.xs .xdp-s img{height:110px}',
          '.vb .xdp3{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;align-items:start}.vb .xdp3 .xdp{box-shadow:0 14px 34px rgba(15,35,70,.12)}.vb .xdp3 .dp:nth-child(2){margin-top:28px}.vb .xdp3 .dp:nth-child(3){margin-top:56px}.vb .xdp-h.t img{height:300px}.vb .xdp-s.t{padding-top:22px}.vb .xdp-s.t img{height:190px}.vb .xdp3 b{font-size:19px}',
          '.vb .m-ph2{width:180px;margin:0 auto;height:330px;overflow:hidden;border-radius:26px;border:6px solid #16181c;background:#fff}.vb .m-ph2 .xdp{border-radius:0}.vb .m-ph2 b{font-size:16px}.vb .m-ph2 .xdp-h img{height:170px}.vb .m-ph2 .xdp-s{padding:16px 12px 0}.vb .m-ph2 .xdp-s img{height:110px}',
          '.vb .m-ph2.lg{width:290px;height:520px;border-width:9px;border-radius:38px;box-shadow:0 30px 60px rgba(15,35,70,.2)}.vb .m-ph2.lg b{font-size:21px}.vb .m-ph2.lg .xdp-h img{height:250px}.vb .m-ph2.lg .xdp-s img{height:150px}'
        ].join('\n');
        CSS2 += '\n' + [
          '.vb .vp{display:grid;grid-template-columns:200px 1fr;gap:18px}.vb .vp-im{position:relative;height:210px;border-radius:12px;background:linear-gradient(160deg,#fde7ee 0%,#f6efff 50%,#e3efff 100%)}.vb .vp-im:after{content:"";position:absolute;left:50%;top:50%;width:64px;height:84px;margin:-42px 0 0 -32px;border-radius:12px 12px 8px 8px;background:#fff;box-shadow:0 10px 24px rgba(15,35,70,.12)}',
          '.vb .vp-im span{position:absolute;left:10px;top:10px;padding:3px 8px;border-radius:6px;background:#0b2470;color:#fff;font-size:10px;font-weight:800}.vb .vp-im.s{height:90px}.vb .vp-im.s:after{width:30px;height:40px;margin:-20px 0 0 -15px}',
          '.vb .vp-tx small{font-size:11px;color:#8a9099}.vb .vp-tx>b{display:block;margin-top:4px;font-size:18px}.vb .vp-bd{margin-top:8px;display:flex;gap:6px}.vb .vp-bd em{padding:3px 8px;border-radius:6px;background:#e8f0ff;color:#1f5fd0;font-style:normal;font-size:11px;font-weight:700}',
          '.vb .vp dl{margin:12px 0 0;display:grid;grid-template-columns:70px 1fr;row-gap:6px;font-size:12.5px}.vb .vp dt{color:#8a9099}.vb .vp dd{margin:0;font-weight:700}.vb .vp u,.vb .vn span,.vb .m-ph u,.vb .m-fm u{display:inline-block;margin-top:12px;padding:8px 14px;border-radius:8px;background:#0b2470;color:#fff;text-decoration:none;font-size:12px;font-weight:700}',
          '.vb .m-tr{display:flex;flex-direction:column;gap:6px;padding:12px;border-radius:12px;background:#fff}.vb .m-tr>div{padding:10px 12px;border-radius:10px;background:#f4f6f9}.vb .m-tr .vi{background:#e8f0ff}.vb .m-tr small{font-size:11px;color:#8a9099}.vb .m-tr p{margin:2px 0 0;font-size:13.5px;font-weight:700}.vb .m-tr .vi p{color:#0b2470}.vb .m-tr>i{font-style:normal;text-align:center;color:#9aa0a8}',
          '.vb .m-ck{margin:0;padding:12px 14px;list-style:none;border-radius:12px;background:#fff}.vb .m-ck li{position:relative;padding:8px 0 8px 26px;font-size:13.5px;font-weight:700;border-top:1px solid #f0f2f5}.vb .m-ck li:first-child{border-top:0}.vb .m-ck li:before{content:"✓";position:absolute;left:0;top:8px;width:18px;height:18px;border-radius:50%;background:#13a17f;color:#fff;font-size:10px;display:flex;align-items:center;justify-content:center}',
          '.vb .vc{display:grid;grid-template-columns:1fr auto 1fr;gap:14px;align-items:center}.vb .vc>i{font-style:normal;font-size:20px;color:#1f5fd0}.vb .vc>div{padding:12px;border-radius:12px;border:1px solid #eceef1}.vb .vc .vn{border-color:#bcd3fb;background:#f6f9ff}.vb .vc small{display:block;margin-bottom:8px;font-size:11px;font-weight:800;color:#8a9099}.vb .vc .vn small{color:#1f5fd0}',
          '.vb .vc b{display:block;margin-top:10px;font-size:14px}.vb .vc p{margin:4px 0 0;font-size:12px;line-height:1.5;color:#6b7078}.vb .vc .ko span{display:inline-block;margin-top:10px;padding:7px 12px;border-radius:8px;background:#e9ecf0;color:#6b7078;font-size:12px;font-weight:700}',
          '.vb .m-ol{margin:0;padding:12px 14px;list-style:none;counter-reset:o;border-radius:12px;background:#fff}.vb .m-ol li{counter-increment:o;display:flex;align-items:center;gap:10px;padding:7px 0;font-size:13.5px;font-weight:700}.vb .m-ol li:before{content:"0" counter(o);font-size:11px;font-weight:800;color:#1f5fd0}',
          '.vb .m-fm{padding:12px 14px;border-radius:12px;background:#fff}.vb .m-fm label{display:block;margin-top:8px;font-size:11px;color:#8a9099}.vb .m-fm label:first-child{margin-top:0}.vb .m-fm div{height:28px;margin-top:4px;border-radius:7px;border:1px solid #e3e7ec}.vb .m-fm u{display:block;text-align:center}',
          '.vb .ve{display:grid;grid-template-columns:130px 1fr;gap:14px}.vb .ve ul{margin:0;padding:0;list-style:none}.vb .ve li{padding:9px 10px;margin-bottom:6px;border-radius:8px;background:#f4f6f9;font-size:12px;font-weight:700;color:#6b7078}.vb .ve li.on{background:#e8f0ff;color:#1f5fd0}.vb .ve .pv{padding:12px;border-radius:12px;border:1px dashed #cdd6e2}.vb .ve .vp{grid-template-columns:150px 1fr}.vb .ve .vp-im{height:170px}',
          '.vb .m-ph{width:170px;margin:0 auto;padding:14px 12px 16px;border-radius:24px;border:5px solid #16181c;background:#fff}.vb .m-ph b{display:block;margin-top:10px;font-size:13px}.vb .m-ph span{font-size:11px;color:#1f5fd0}.vb .m-ph u{display:block;text-align:center}',
          '.vb .m-tg{display:flex;flex-wrap:wrap;gap:8px;padding:14px;border-radius:12px;background:#fff}.vb .m-tg span{padding:7px 12px;border-radius:999px;background:#e8f0ff;color:#1f5fd0;font-size:13px;font-weight:700}.vb .m-tg span:first-child{background:#0b2470;color:#fff}'
        ].join('\n');
        CSS2 += '\n' + [
          '.vb .k1,.vb .k2,.vb .k3,.vb .k4,.vb .k5,.vb .k6{padding:14px;border-radius:12px;background:#fff}',
          '.vb .k1-s{position:relative;padding:22px 14px 18px;border-radius:10px;background:#1c1e22;color:#fff;text-align:center}.vb .k1-s small{font-size:10px;font-weight:800;letter-spacing:.08em;color:#ffb4a6}.vb .k1-s b{display:block;margin-top:4px;font-size:17px;font-weight:900}',
          '.vb .k1-s em{position:absolute;padding:3px 8px;border-radius:6px;background:#3b82f6;color:#fff;font-style:normal;font-size:10.5px;font-weight:800;box-shadow:0 4px 10px rgba(31,95,208,.35)}.vb .k1-s .p1{left:-6px;top:-8px}.vb .k1-s .p2{right:-6px;bottom:-10px;background:#13a17f}',
          '.vb .k1 ul{margin:14px 0 0;padding:0;list-style:none}.vb .k1 li{display:flex;gap:8px;padding:5px 0;font-size:12.5px;line-height:1.45;color:#3d434a}.vb .k1 li i{flex:none;width:17px;height:17px;border-radius:50%;background:#e8f0ff;color:#1f5fd0;font-style:normal;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center}',
          '.vb .k2>b{display:block;font-size:15px}.vb .k2 label{display:block;margin-top:10px;font-size:11px;color:#8a9099}.vb .k2>div{margin-top:4px;padding:8px 10px;border-radius:8px;border:1px solid #e3e7ec;font-size:13px;font-weight:600}.vb .k2 u{display:block;margin-top:12px;padding:10px;border-radius:8px;background:#e0402c;color:#fff;text-align:center;text-decoration:none;font-size:13px;font-weight:800}',
          '.vb .k2 p{margin:10px 0 0;display:flex;align-items:center;gap:6px;font-size:12px;color:#13a17f;font-weight:700}.vb .k2 p i{width:16px;height:16px;border-radius:50%;background:#13a17f;color:#fff;font-style:normal;font-size:9px;display:flex;align-items:center;justify-content:center}',
          '.vb .k3 .tg{display:inline-flex;padding:3px;border-radius:999px;background:#f0f2f5}.vb .k3 .tg span{padding:4px 12px;border-radius:999px;font-size:11px;font-weight:800;color:#8a9099}.vb .k3 .tg .on{background:#0b2470;color:#fff}',
          '.vb .k3 .ko,.vb .k3 .vi{margin-top:10px;padding:12px;border-radius:10px;font-size:14px;font-weight:700}.vb .k3 .ko{background:#f4f6f9;color:#9aa0a8;text-decoration:line-through}.vb .k3 .vi{background:#fff1ee;color:#c2321f;font-size:16px;font-weight:900}.vb .k3 small{display:block;margin-bottom:3px;font-size:10.5px;font-weight:800;color:#9aa0a8;text-decoration:none}',
          '.vb .k4 .q{display:flex;justify-content:space-between;padding:9px 14px;border-radius:999px;border:1px solid #dfe3e8;font-size:13px;font-weight:600;box-shadow:0 2px 6px rgba(0,0,0,.05)}.vb .k4 .r{margin-top:12px}.vb .k4 .r small{font-size:11px;color:#4b5259}.vb .k4 .r b{display:block;margin-top:2px;font-size:14px;color:#1a0dab;font-weight:600}.vb .k4 .r p{margin:3px 0 0;font-size:12px;line-height:1.45;color:#5d636b}',
          '.vb .k4 .r.o{opacity:.35}.vb .k4 .r.o b{height:10px;border-radius:4px;background:#c9d2e8}.vb .k4 .r.o p{height:8px;border-radius:4px;background:#e3e7ec}',
          '.vb .k5{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.vb .k5 .th{display:flex;align-items:center;justify-content:center;height:84px;border-radius:8px;background:#e0402c center/cover no-repeat;color:#fff;font-weight:900;font-size:20px}.vb .k5 small{display:block;margin-top:8px;font-size:10px;font-weight:800;color:#e0402c}.vb .k5 b{display:block;font-size:12.5px}.vb .k5 em{display:block;margin-top:2px;font-style:normal;font-size:10.5px;line-height:1.35;color:#8a9099}',
          '.vb .k6>div{display:flex;gap:10px;padding:10px 0;border-top:1px solid #f0f2f5}.vb .k6>div:first-child{border-top:0;padding-top:0}.vb .k6 i{flex:none;width:30px;height:30px;border-radius:50%;background:#0b2470;color:#fff;font-style:normal;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}',
          '.vb .k6 b{display:block;font-size:13px}.vb .k6 p{margin:3px 0 0;font-size:12px;line-height:1.4;color:#5d636b}.vb .k6 em{flex:none;align-self:flex-start;padding:3px 8px;border-radius:999px;font-style:normal;font-size:10.5px;font-weight:800}.vb .k6 em.y{background:#fff4d6;color:#b07800}.vb .k6 em.g{background:#e3f6ef;color:#13a17f}',
          '.vb .sc2 .fc:has(.k5){width:360px}'
        ].join('\n');
        // 02 현지 콘텐츠·광고 그림 시안(12/22): ?s2=a|b|c — 틀(가운데 + 카드 2개)은 그대로
        var S2V = (location.search.match(/s2=([abc])/) || [])[1] || 'b'; // 12/22 사장님 B 선택
        var ADP = function (big) { return '<div class="ad' + (big ? ' lg' : '') + '"><div class="ad-h"><i>F</i><div><b>FIRESSAK Việt Nam</b><small>Được tài trợ · 🌐</small></div></div><p>Giải pháp dập lửa xe điện từ Hàn Quốc. Nhận báo giá sỉ cho nhà phân phối.</p><img src="' + SI + 'firessak-p1.webp" alt=""><div class="ad-f"><span>fire-blanket.vn<b>Chăn dập lửa cho xe điện</b></span><u>Liên hệ</u></div></div>'; };
        var ART = function (big) { return '<div class="ar2' + (big ? ' lg' : '') + '"><small>PCCC · Phân phối</small><b>Nhà phân phối cần biết gì khi nhập thiết bị chữa cháy Hàn Quốc?</b><img src="' + SI + 'firessak-p3.webp" alt=""><p>Xe điện tăng nhanh, nhu cầu thiết bị dập lửa tại trạm sạc cũng tăng theo...</p>' + (big ? '<div class="ar2-pc"><img src="' + SI + 'firessak-p2.webp" alt=""><div><small>Sản phẩm trong bài</small><b>Chăn dập lửa cho xe điện</b></div><u>Xem chi tiết</u></div>' : '') + '</div>'; };
        var FN2 = '<div class="fn2">' + [['콘텐츠 조회', '12,400', 100], ['상세페이지 방문', '3,180', 62], ['바이어 등록', '410', 34], ['바이어 문의', '91', 18]].map(function (x) { return '<div><span>' + x[0] + '</span><i style="width:' + x[2] + '%"></i><b>' + x[1] + '</b></div>'; }).join('') + '<small>예시 화면</small></div>';
        var S2 = {
          // 큰 폰 속 현지 광고 게시물 + 업종별 칼럼 카드 + 반응 단계 카드
          a: ['<div class="m-ph2 lg ph-ad">' + ADP(true) + '</div>', ['업종별 칼럼', ART(false)], ['바이어 반응', FN2]],
          // 브라우저 속 업종별 칼럼(글 안에 상세페이지 연결) + 광고 카드 + 반응 단계
          b: [win('tin-phan-phoi.vn', ART(true) + ex), ['현지 광고', ADP(false)], ['바이어 반응', FN2]],
          // 큰 폰 속 세로 영상 광고 + 광고 대상 카드 + 반응 단계
          c: ['<div class="m-ph2 lg rl"><img src="' + SI + 'firessak-p1.webp" alt=""><div class="rl-t"><b>@firessak.vn</b><p>Chăn dập lửa xe điện từ Hàn Quốc 🔥 Báo giá sỉ cho nhà phân phối</p><u>Liên hệ báo giá</u></div><div class="rl-s"><i>♥</i><i>💬</i><i>↗</i></div></div>',
              ['광고 대상', '<div class="tgt">' + [['업종', ['유통·도매', '수입']], ['지역', ['호치민', '하노이']], ['관심', ['PCCC', 'xe điện']]].map(function (r) { return '<div><small>' + r[0] + '</small>' + r[1].map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>'; }).join('') + '</div>'],
              ['바이어 반응', FN2]]
        }[S2V];
        CSS2 += '\n' + [
          '.vb .ad{padding:12px;border-radius:12px;background:#fff;text-align:left}.vb .ad-h{display:flex;align-items:center;gap:8px}.vb .ad-h i{width:28px;height:28px;border-radius:50%;background:#e0402c;color:#fff;font-style:normal;font-weight:900;font-size:13px;display:flex;align-items:center;justify-content:center}',
          '.vb .ad-h b{display:block;font-size:12.5px}.vb .ad-h small{font-size:10.5px;color:#8a9099}.vb .ad p{margin:8px 0;font-size:12px;line-height:1.45;color:#2b3036}.vb .ad img{display:block;width:100%;height:120px;object-fit:cover;border-radius:6px}',
          '.vb .ad-f{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding:8px;border-radius:6px;background:#f2f3f5}.vb .ad-f span{font-size:10px;color:#8a9099}.vb .ad-f span b{display:block;font-size:12px;color:#16181c}.vb .ad-f u{flex:none;padding:6px 10px;border-radius:6px;background:#e4e6eb;text-decoration:none;font-size:11.5px;font-weight:800;color:#16181c}',
          '.vb .m-ph2.ph-ad .ad-f span b{font-size:13px;margin:0}.vb .m-ph2.ph-ad .ad-h b{font-size:14px;margin:0}.vb .ph-ad{background:#f0f2f5}.vb .ad.lg{border-radius:0;padding:16px 14px}.vb .ad.lg p{font-size:14px}.vb .ad.lg img{height:250px}.vb .ad.lg .ad-h b{font-size:14px}',
          '.vb .ar2{padding:12px;border-radius:12px;background:#fff;text-align:left}.vb .ar2 small{font-size:10.5px;font-weight:800;color:#e0402c}.vb .ar2 b{display:block;margin-top:4px;font-size:14px;line-height:1.4}.vb .ar2 img{display:block;width:100%;height:100px;object-fit:cover;margin-top:8px;border-radius:6px}.vb .ar2 p{margin:8px 0 0;font-size:11.5px;line-height:1.5;color:#6b7078}',
          '.vb .ar2.lg{padding:4px 6px}.vb .ar2.lg b{font-size:21px}.vb .ar2.lg img{height:170px}.vb .ar2.lg p{font-size:13px}.vb .ar2-pc{display:flex;align-items:center;gap:12px;margin-top:14px;padding:10px;border-radius:10px;border:1px solid #f1d3cd;background:#fff7f5}.vb .ar2-pc img{flex:none;width:54px!important;height:54px!important;margin:0!important}',
          '.vb .ar2-pc div{flex:1}.vb .ar2-pc b{font-size:13.5px!important;margin:0}.vb .ar2-pc u{flex:none;padding:7px 12px;border-radius:999px;background:#e0402c;color:#fff;text-decoration:none;font-size:11.5px;font-weight:800}',
          '.vb .fn2{padding:14px;border-radius:12px;background:#fff}.vb .fn2>div{display:grid;grid-template-columns:86px 1fr 50px;align-items:center;gap:8px;padding:6px 0;font-size:12px}.vb .fn2 i{display:block;height:8px;border-radius:4px;background:linear-gradient(90deg,#2bb3a0,#1f5fd0)}.vb .fn2 b{text-align:right;font-size:13px}.vb .fn2>div:last-of-type b{color:#e0402c}.vb .fn2>small{display:block;margin-top:6px;font-size:10.5px;color:#aab0b8}',
          '.vb .rl{position:relative}.vb .rl>img{display:block;width:100%;height:100%;object-fit:cover}.vb .rl:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 45%,rgba(0,0,0,.75))}.vb .rl-t{position:absolute;left:16px;right:56px;bottom:20px;z-index:1;color:#fff;text-align:left}',
          '.vb .rl-t b{font-size:14px}.vb .rl-t p{margin:6px 0 0;font-size:13px;line-height:1.45}.vb .rl-t u{display:inline-block;margin-top:10px;padding:8px 14px;border-radius:8px;background:#e0402c;text-decoration:none;font-size:12.5px;font-weight:800}.vb .rl-s{position:absolute;right:12px;bottom:30px;z-index:1;display:flex;flex-direction:column;gap:14px}.vb .rl-s i{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;font-style:normal;display:flex;align-items:center;justify-content:center}',
          '.vb .tgt{padding:12px 14px;border-radius:12px;background:#fff}.vb .tgt>div{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:7px 0;border-top:1px solid #f0f2f5}.vb .tgt>div:first-child{border-top:0}.vb .tgt small{width:34px;font-size:11px;font-weight:800;color:#8a9099}.vb .tgt span{padding:5px 10px;border-radius:999px;background:#e8f0ff;color:#1f5fd0;font-size:12px;font-weight:700}'
        ].join('\n');
        // 03 바이어 문의 그림 시안(12/22): ?s3=a|b|c — 상세페이지 제품(파이어싹 예시)에 맞춘 문의
        var S3V = (location.search.match(/s3=([abc])/) || [])[1] || 'b'; // 12/22 사장님 B 선택
        var BQ = [['호치민 소방설비 유통사 A', 'Cho tôi xin báo giá sỉ 500 bộ và mẫu thử.', '도매 견적 500세트와 샘플을 요청합니다.', '새 문의', 'b'],
                  ['하노이 충전소 운영사 B', 'Sản phẩm có chứng nhận PCCC không?', '소방 인증이 있는지 궁금합니다.', '확인 중', 'y'],
                  ['다낭 건설자재 도매 C', 'Thời gian giao hàng bao lâu?', '납기가 얼마나 걸리나요?', '미팅 확정', 'g']];
        var SUM = '<div class="qs"><div class="qs-h"><i>A</i><b>호치민 소방설비 유통사 A</b></div><dl><dt>관심 제품</dt><dd>전기차용 소화 덮개</dd><dt>요청</dt><dd>도매 견적 · 샘플</dd><dt>예상 수량</dt><dd>500세트</dd><dt>문의 경로</dt><dd>베트남어 상세페이지</dd></dl></div>';
        var NXT = '<div class="nx3">' + [['문의 접수', 1], ['바이어 확인', 1], ['미팅 연결', 0]].map(function (x) { return '<span class="' + (x[1] ? 'dn' : '') + '"><i>' + (x[1] ? '✓' : '3') + '</i>' + x[0] + '</span>'; }).join('<em></em>') + '</div>';
        var S3 = {
          // 큰 폰 속 바이어와 주고받은 대화(베트남어 + 한국어 번역) + 문의 요약 + 다음 단계
          a: ['<div class="m-ph2 lg zc"><div class="zc-h"><i>A</i><b>호치민 소방설비 유통사 A</b></div><div class="zc-b">' +
                '<div class="u"><p>Chào anh, tôi thấy sản phẩm trên trang web.</p><small>상세페이지에서 제품을 봤습니다.</small></div>' +
                '<div class="u"><p>Cho tôi xin báo giá sỉ 500 bộ và mẫu thử.</p><small>도매 견적 500세트와 샘플을 요청합니다.</small></div>' +
                '<div class="me"><p>Dạ, chúng tôi sẽ gửi báo giá và lịch gửi mẫu trong tuần này.</p><small>이번 주 안에 견적과 샘플 일정을 보내 드리겠습니다.</small></div></div></div>',
              ['문의 내용 정리', SUM], ['다음 단계', NXT]],
          // 브라우저 속 문의함(원문 + 한국어 번역) + 상세페이지 문의 양식 + 다음 단계
          b: [win('바이어 문의함', '<div class="ib"><ul>' + BQ.map(function (q, i) { return '<li' + (i ? '' : ' class="on"') + '><b>' + q[0] + '</b><span>' + q[2] + '</span><em class="' + q[4] + '">' + q[3] + '</em></li>'; }).join('') + '</ul>' +
                '<div class="ib-v"><b>호치민 소방설비 유통사 A</b><small>베트남어 상세페이지에서 문의</small><div class="o">Cho tôi xin báo giá sỉ 500 bộ và mẫu thử.</div><div class="t"><small>한국어 번역</small>도매 견적 500세트와 샘플을 요청합니다.</div></div></div>' + ex),
              ['상세페이지 문의 양식', '<div class="k2"><b>Yêu cầu báo giá</b><label>Tên công ty</label><div>Công ty phân phối A</div><label>Số lượng dự kiến</label><div>500 bộ</div><u>Gửi yêu cầu</u></div>'], ['다음 단계', NXT]],
          // 큰 폰 잠금 화면에 쌓이는 새 문의 알림 + 문의 요약 + 다음 단계
          c: ['<div class="m-ph2 lg lks"><div class="ls-t"><small>12월 22일 화요일</small><b>10:24</b></div>' + BQ.map(function (q) { return '<div class="ls-n"><i>M</i><div><small>MAKENOV · 새 바이어 문의</small><b>' + q[0] + '</b><p>' + q[2] + '</p></div></div>'; }).join('') + '</div>',
              ['문의 내용 정리', SUM], ['다음 단계', NXT]]
        }[S3V];
        CSS2 += '\n' + [
          '.vb .zc{background:#eef3f8;text-align:left}.vb .zc-h{display:flex;align-items:center;gap:8px;padding:14px;background:#0068ff;color:#fff}.vb .zc-h i{width:28px;height:28px;border-radius:50%;background:#fff;color:#0068ff;font-style:normal;font-weight:900;font-size:12px;display:flex;align-items:center;justify-content:center}.vb .m-ph2.zc .zc-h b{margin:0;font-size:13.5px}',
          '.vb .zc-b{padding:14px 12px;display:flex;flex-direction:column;gap:10px}.vb .zc-b>div{max-width:84%}.vb .zc-b p{margin:0;padding:10px 12px;border-radius:12px;background:#fff;font-size:13px;line-height:1.45}.vb .zc-b small{display:block;margin-top:4px;padding:0 4px;font-size:11px;color:#6b7078}',
          '.vb .zc-b .me{align-self:flex-end;text-align:right}.vb .zc-b .me p{background:#d7e7ff;text-align:left}',
          '.vb .qs{padding:14px;border-radius:12px;background:#fff}.vb .qs-h{display:flex;align-items:center;gap:8px}.vb .qs-h i{width:28px;height:28px;border-radius:50%;background:#0b2470;color:#fff;font-style:normal;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center}.vb .qs-h b{font-size:13.5px}',
          '.vb .qs dl{margin:10px 0 0;display:grid;grid-template-columns:72px 1fr;row-gap:7px;font-size:12.5px}.vb .qs dt{color:#8a9099}.vb .qs dd{margin:0;font-weight:700}',
          '.vb .nx3{display:flex;align-items:center;padding:16px 14px;border-radius:12px;background:#fff}.vb .nx3 span{display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11.5px;font-weight:700;color:#8a9099;white-space:nowrap}.vb .nx3 span.dn{color:#16181c}',
          '.vb .nx3 i{width:26px;height:26px;border-radius:50%;border:2px solid #cfd6e0;font-style:normal;font-size:11px;display:flex;align-items:center;justify-content:center;color:#8a9099;box-sizing:border-box}.vb .nx3 .dn i{border:0;background:#13a17f;color:#fff}.vb .nx3 em{flex:1;height:2px;margin:0 6px 18px;background:#dfe5ec}',
          '.vb .sc2 .fc.f0:has(.k2){width:250px;left:24px;bottom:-34px}.vb .sc2 .pn:has(.ib){margin-bottom:34px}.vb .ib{display:grid;grid-template-columns:200px 1fr;gap:14px}.vb .ib ul{margin:0;padding:0;list-style:none}.vb .ib li{position:relative;padding:10px;border-radius:8px;margin-bottom:6px;background:#f6f8fa}.vb .ib li.on{background:#e8f0ff}.vb .ib li b{display:block;font-size:12px;padding-right:40px}.vb .ib li span{display:block;margin-top:3px;font-size:11px;color:#6b7078}',
          '.vb .ib li em{position:absolute;right:8px;top:9px;padding:2px 6px;border-radius:999px;font-style:normal;font-size:9.5px;font-weight:800}.vb .ib em.b{background:#dfe9ff;color:#1f5fd0}.vb .ib em.y{background:#fff4d6;color:#b07800}.vb .ib em.g{background:#e3f6ef;color:#13a17f}',
          '.vb .ib-v{padding:4px 4px 0}.vb .ib-v>b{font-size:15px}.vb .ib-v>small{display:block;margin-top:2px;font-size:11.5px;color:#8a9099}.vb .ib-v .o{margin-top:14px;padding:14px;border-radius:10px;background:#f4f6f9;font-size:14px;font-weight:600}.vb .ib-v .t{margin-top:8px;padding:14px;border-radius:10px;background:#fff7f5;border:1px solid #f6d6cf;font-size:14px;font-weight:700}.vb .ib-v .t small{display:block;font-size:11px;color:#e0402c;margin-bottom:3px}',
          '.vb .lks{background:linear-gradient(160deg,#28344d,#0e1626);text-align:left;padding:0 10px}.vb .ls-t{padding:30px 0 18px;text-align:center;color:#fff}.vb .ls-t small{font-size:12px;opacity:.8}.vb .m-ph2.lks .ls-t b{display:block;margin:2px 0 0;font-size:52px;font-weight:300}',
          '.vb .ls-n{display:flex;gap:10px;margin-bottom:8px;padding:10px 12px;border-radius:16px;background:rgba(255,255,255,.88);backdrop-filter:blur(6px)}.vb .ls-n i{flex:none;width:26px;height:26px;border-radius:7px;background:#0b2470;color:#fff;font-style:normal;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center}',
          '.vb .ls-n small{font-size:10px;color:#6b7078}.vb .m-ph2.lks .ls-n b{display:block;margin:1px 0 0;font-size:12.5px}.vb .ls-n p{margin:2px 0 0;font-size:11.5px;color:#3d434a}'
        ].join('\n');
        var ISTEP = [
          ['01 · 베트남어 상세페이지', '바이어가 읽는 말로,<br>상세페이지를 만듭니다', 'MAKENOV AI가 분석한 가격대와 강점, 검색 표현을 상세페이지에 담습니다.<br>인증·공급 조건처럼 바이어가 먼저 묻는 내용을 앞에 둡니다.', S1[0],
            [S1[1], S1[2]]],
          ['02 · 현지 콘텐츠 · 광고', '바이어가 보는 곳에,<br>우리 제품을 알립니다', '베트남 유통 관계자가 읽는 업종별 콘텐츠와 현지 광고로 제품을 보여 줍니다.<br>관심을 보인 바이어만 상세페이지로 들어옵니다.', S2[0],
            [S2[1], S2[2]]],
          ['03 · 바이어 문의', '관심 있는 바이어가<br>먼저 문의합니다', '어떤 제품을 찾고, 어떤 조건을 원하는지 문의 내용까지 정리해 드립니다.<br>문의는 바이어 확인을 거쳐 미팅으로 이어집니다.', S3[0],
            [S3[1], S3[2]]]
        ];
        var IPAIN = '<section class="ip2"><div class="wrap"><div class="ct"><h2>해외 바이어 발굴,<br>이렇게 하고 계신가요?</h2></div><div class="g3">' +
          [['전시회', '현장에서 명함을 나누고,<br>상담을 이어갑니다'], ['비즈매칭', '정해진 시간에 만나고,<br>다음 연락을 기다립니다'], ['아웃바운드', '바이어를 직접 찾아<br>전화나 메일로 제품을 소개합니다']].map(function (x) { return '<div><b>' + x[0] + '</b><p>' + x[1] + '</p></div>'; }).join('') +
          '</div><p class="q">우리 제품이 현지에서 통할지, 바이어 반응을 확인하는 것부터 쉽지 않습니다.<br><b>관심 있는 바이어가 먼저 찾아오게 할 수는 없을까요?</b></p></div></section>';
        var IARCH = '<section class="bf"><div class="wrap"><div><small>바이어 인바운드 구조</small><h2>현지화한 자료가,<br>바이어 문의로 이어집니다</h2><p>베트남어 자료를 현지 채널에 알리고,<br>반응한 바이어를 우리 기업의 문의로 연결합니다.</p><a class="p">상담 신청 →</a></div>' +
          '<div class="bf-p"><div class="bf-l">' + ['베트남어 상세페이지', '영업자료', '현지 콘텐츠', '현지 광고'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
          '<div class="bf-c"><b>Inbound Engine</b><div>' + [['chart', '조회'], ['doc', '방문'], ['db', '등록'], ['chat', '문의']].map(function (x) { return '<span>' + ic(x[0]) + '<small>' + x[1] + '</small></span>'; }).join('') + '</div></div>' +
          '<div class="bf-r">' + ['바이어 등록', '바이어 문의', '인바운드 리포트'].map(function (x, i) { return '<span class="r' + i + '">' + x + '</span>'; }).join('') + '</div></div></div></section>';
        var ICASE = CASES.replace(CH, '<div class="ct"><h2>바이어 인바운드,<br>실제 문의로 이어졌습니다</h2></div>');
        var INX = '<section class="nx2"><div class="wrap"><a href="/ko/meeting/"><div><small>다음 단계</small><b>미팅 연결</b><span>문의한 바이어를 확인하고, 통역·회의록을 붙여 미팅까지 연결합니다.</span></div><i>→</i></a></div></section>';
        CSS2 += '\n' + [
          '.vb .iqr{display:flex;align-items:flex-start;gap:12px;padding:12px 0;border-top:1px solid #f0f2f5}.vb .iqr:first-of-type{border-top:0}.vb .iqr>i{flex:none;width:32px;height:32px;border-radius:50%;background:#0b2470;color:#fff;font-style:normal;font-size:13px;font-weight:800;display:flex;align-items:center;justify-content:center}',
          '.vb .iqr>div{flex:1}.vb .iqr b{display:block;font-size:14px}.vb .iqr span{font-size:12px;color:#8a9099}.vb .iqr p{margin:6px 0 0;font-size:13px;color:#3d434a}.vb .iqr>em{flex:none;padding:3px 9px;border-radius:999px;font-style:normal;font-size:11.5px;font-weight:800}',
          '.vb .iqr>em.y{background:#fff4d6;color:#b07800}.vb .iqr>em.g{background:#e3f6ef;color:#13a17f}.vb .iqr>em.b{background:#e8f0ff;color:#1f5fd0}',
          '.vb .m-ar{padding:12px;border-radius:12px;background:#fff}.vb .m-ar .im{height:90px;border-radius:8px;background:linear-gradient(135deg,#ffe3ea,#e7f0ff)}.vb .m-ar small{display:block;margin-top:10px;font-size:11px;color:#1f5fd0;font-weight:700}.vb .m-ar b{display:block;margin-top:4px;font-size:14px;line-height:1.4}.vb .m-ar span{display:block;margin-top:8px;font-size:12px;color:#8a9099}',
          '.vb .ip2{padding-top:120px}.vb .ip2 .g3{margin-top:40px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.vb .ip2 .g3>div{padding:30px 28px;border-radius:16px;background:#fff;border:1px solid #e6e9ed}',
          '.vb .ip2 .g3 b{font-size:20px;font-weight:800}.vb .ip2 .g3 p{margin:10px 0 0;font-size:15px;line-height:1.65;color:#6b7078}.vb .ip2 .q{margin:36px 0 0;text-align:center;font-size:16px;line-height:1.8;color:#6b7078}.vb .ip2 .q b{font-size:20px;color:#1f5fd0}',
          '.vb .nx2{padding-top:100px}.vb .nx2 a{display:flex;align-items:center;justify-content:space-between;gap:20px;padding:30px 36px;border-radius:18px;background:#f2f7ff;text-decoration:none;color:#16181c}.vb .nx2 small{font-size:13px;font-weight:800;color:#1f5fd0}',
          '.vb .nx2 b{display:block;margin-top:4px;font-size:22px;font-weight:800}.vb .nx2 span{display:block;margin-top:6px;font-size:15px;color:#6b7078}.vb .nx2 i{font-style:normal;font-size:26px;color:#1f5fd0}',
          '@media (max-width:960px){.vb .ip2 .g3{grid-template-columns:1fr}}'
        ].join('\n');
        // ── 12/22 미팅 연결 페이지(사장님 "이것도 기획하고 만들어보쇼"): AI·인바운드에서 고른 틀 + 미팅 전용 그림(발표 8·9장 흐름)
        var MB = '호치민 소방설비 유통사 A';
        var MTL = win('바이어 진행 상황', '<div class="lw-h"><b>' + MB + '</b><em class="g">진행 중</em></div><p class="hc-s">소방설비 도매 · 관심 제품 전기차용 소화 덮개</p><div class="tl">' +
          [['바이어 문의', '완료', 1], ['바이어 확인', '완료', 1], ['바이어 미팅', '완료', 1], ['회의록 공유', '완료', 1], ['후속 미팅', '진행 중', 0]].map(function (x) { return '<div class="' + (x[2] ? 'dn' : 'nw') + '"><i></i><b>' + x[0] + '</b><span>' + x[1] + '</span></div>'; }).join('') + '</div>' + ex);
        var MHT = '<h1>문의한 바이어와<br>미팅까지 연결합니다</h1><p>거래할 수 있는 바이어인지 먼저 확인하고,<br>일정·통역·회의록까지 베트남 마케터가 함께합니다.</p>';
        var MHERO = '<section class="bh"><div class="wrap"><span class="bk">✦ ' + l.eyebrow + '</span>' + MHT + HBT + '<div class="bw mtw">' + MTL + '</div></div></section>';
        var MPAIN = '<section class="ip2"><div class="wrap"><div class="ct"><h2>바이어 문의를 받아도,<br>미팅까지는 쉽지 않습니다</h2></div><div class="g3">' +
          [['거래할 수 있는 곳인지', '사업자 정보와 유통 채널을<br>한국에서 확인하기 어렵습니다'], ['일정과 시차', '양쪽 일정을 맞추고<br>미팅 시간을 잡는 데 오래 걸립니다'], ['베트남어로 조건 주고받기', '가격·수량·납기 같은 조건을<br>정확하게 주고받아야 합니다']].map(function (x) { return '<div><b>' + x[0] + '</b><p>' + x[1] + '</p></div>'; }).join('') +
          '</div><p class="q">문의 이후의 일은 메이크노브가 맡습니다.<br><b>한국 기업은 미팅에만 집중하시면 됩니다.</b></p></div></section>';
        var MARCH = '<section class="bf"><div class="wrap"><div><small>바이어 미팅 지원 구조</small><h2>AI가 고르고,<br>베트남 마케터가 연결합니다</h2><p>바이어의 업종·관심 제품·유통 채널을 점수화해 적합도를 보고,<br>현지 팀이 바이어를 확인한 뒤 미팅을 준비합니다.</p><a class="p">상담 신청 →</a></div>' +
          '<div class="bf-p"><div class="bf-l">' + ['바이어 문의', '업종 · 유통 채널', '관심 제품', '우리 기업 정보'].map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
          '<div class="bf-c"><b>Buyer Matching</b><div>' + [['chart', '적합도'], ['db', '바이어 확인'], ['doc', '일정·통역'], ['chat', '회의록']].map(function (x) { return '<span>' + ic(x[0]) + '<small>' + x[1] + '</small></span>'; }).join('') + '</div></div>' +
          '<div class="bf-r">' + ['1:1 바이어 미팅', '미팅 회의록', '후속 관리'].map(function (x, i) { return '<span class="r' + i + '">' + x + '</span>'; }).join('') + '</div></div></div></section>';
        var MV1 = win('바이어 확인', '<div class="bv"><div class="bv-h"><i>A</i><div><b>' + MB + '</b><span>호치민 · 소방설비 도매</span></div><em>확인 완료</em></div><ul>' +
          [['사업자 정보', '사업자 등록 확인'], ['유통 채널', '소방설비 도매 · 오프라인 매장'], ['관심 제품', '전기차용 소화 덮개'], ['거래 의사', '샘플 · 도매 견적 요청']].map(function (x) { return '<li><i>✓</i><span>' + x[0] + '</span><b>' + x[1] + '</b></li>'; }).join('') + '</ul></div>' + ex);
        var MC1 = [['AI 적합도', '<div class="fs"><div class="fs-g" style="--v:86"><b>86</b><small>/100</small></div><ul>' + [['업종', 90], ['관심 제품', 88], ['유통 채널', 80]].map(function (x) { return '<li><span>' + x[0] + '</span><i style="width:' + x[1] + '%"></i></li>'; }).join('') + '</ul></div>'],
                   ['미팅 전 바이어 요약', '<div class="qs"><div class="qs-h"><i>A</i><b>' + MB + '</b></div><dl><dt>찾는 것</dt><dd>충전소용 소화 덮개</dd><dt>궁금한 점</dt><dd>도매가 · 납기 · 인증</dd><dt>예상 수량</dt><dd>500세트</dd></dl></div>']];
        var MV2 = win('미팅 일정', '<div class="cal"><div class="cal-h">' + ['월', '화', '수', '목', '금'].map(function (d, i) { return '<span' + (i === 2 ? ' class="on"' : '') + '>' + d + '<b>' + (21 + i) + '</b></span>'; }).join('') + '</div><div class="cal-b">' +
          '<div class="ev" style="left:40%;top:48px;height:84px"><b>' + MB + '</b><span>16:00 – 17:00 · 통역 포함</span></div><div class="ev g" style="left:80%;top:140px;height:40px"><b>후속 미팅 · B사</b><span>10:00</span></div></div></div>' + ex);
        var MC2 = [['시차 맞추기', '<div class="tz"><div><small>서울</small><b>16:00</b></div><em>2시간</em><div><small>호치민</small><b>14:00</b></div></div>'],
                   ['통역 배정', '<div class="ip"><i>VN</i><div><b>한–베 통역</b><span>미팅 전 제품 자료 공유</span></div><em>배정 완료</em></div><div class="ip lk"><span>🎥</span>온라인 미팅 링크 전달</div>']];
        var MV3 = win('미팅 회의록', '<div class="mm"><div class="mm-h"><b>' + MB + ' · 1차 미팅</b><span>12.23 14:00 (호치민) · 온라인 · 통역 포함</span></div><div class="mm-s"><small>논의 내용</small><ul><li>도매가와 최소 주문 수량 확인</li><li>소방 인증 서류 요청</li><li>충전소 설치 사례 공유</li></ul></div><div class="mm-s"><small>다음 단계</small><ul><li>샘플 발송 후 2차 미팅</li></ul></div></div>' + ex);
        var MC3 = [['후속 할 일', '<ul class="m-ck"><li>회의록 공유</li><li>견적서 회신</li><li class="no">샘플 발송</li><li class="no">2차 미팅 일정</li></ul>'],
                   ['다음 단계', '<div class="nx3">' + [['1차 미팅', 1], ['샘플', 0], ['2차 미팅', 0]].map(function (x, i) { return '<span class="' + (x[1] ? 'dn' : '') + '"><i>' + (x[1] ? '✓' : i + 1) + '</i>' + x[0] + '</span>'; }).join('<em></em>') + '</div>']];
        var MSTEP = [
          ['01 · 바이어 확인', '거래할 수 있는 바이어만<br>미팅에 올립니다', '사업자 정보와 유통 채널, 관심 제품을 먼저 확인합니다.<br>AI 적합도와 함께 미팅 전에 바이어 요약을 전달합니다.', MV1, MC1],
          ['02 · 일정 · 통역', '시차도, 언어도<br>신경 쓰지 마세요', '양쪽 일정과 시차를 맞춰 미팅을 잡고,<br>미팅마다 한–베 통역을 붙입니다.', MV2, MC2],
          ['03 · 회의록 · 후속 관리', '미팅이 끝나도<br>다음 단계를 챙깁니다', '미팅 내용을 회의록으로 정리해 드리고,<br>샘플·견적·2차 미팅까지 이어서 관리합니다.', MV3, MC3]
        ];
        var MWAY = '<section class="mw2"><div class="wrap"><div class="ct"><h2>온라인으로도,<br>현지에서도 만납니다</h2></div><div class="g2">' +
          [['human-meeting', '온라인 미팅', '통역과 회의록을 붙여 화상으로 진행합니다.'], ['human-booths', '현지 미팅', '호치민 현지에서 바이어를 직접 만날 수 있습니다.']].map(function (x) { return '<div><div class="im"><img src="/_mk/img/' + x[0] + '.webp" alt=""></div><h3>' + x[1] + '</h3><p>' + x[2] + '</p></div>'; }).join('') + '</div></div></section>';
        var MCASE = CASES.replace(CH, '<div class="ct"><h2>바이어 미팅,<br>실제 상담으로 이어졌습니다</h2></div>');
        CSS2 += '\n' + [
          '.vb .mtw{max-width:620px;height:auto;padding-bottom:40px}.vb .mtw .lw{text-align:left}',
          '.vb .bv-h{display:flex;align-items:center;gap:12px}.vb .bv-h i{width:40px;height:40px;border-radius:50%;background:#0b2470;color:#fff;font-style:normal;font-weight:800;display:flex;align-items:center;justify-content:center}.vb .bv-h b{display:block;font-size:16px}.vb .bv-h span{font-size:12.5px;color:#8a9099}',
          '.vb .bv-h em{margin-left:auto;padding:5px 11px;border-radius:999px;background:#e3f6ef;color:#13a17f;font-style:normal;font-size:12px;font-weight:800}.vb .bv ul{margin:14px 0 0;padding:0;list-style:none}.vb .bv li{display:grid;grid-template-columns:22px 90px 1fr;align-items:center;padding:11px 0;border-top:1px solid #f0f2f5;font-size:13.5px}',
          '.vb .bv li i{width:16px;height:16px;border-radius:50%;background:#13a17f;color:#fff;font-style:normal;font-size:9px;display:flex;align-items:center;justify-content:center}.vb .bv li span{color:#8a9099}.vb .bv li b{font-weight:700}',
          '.vb .fs{display:flex;align-items:center;gap:16px;padding:14px;border-radius:12px;background:#fff}.vb .fs-g{flex:none;width:86px;height:86px;border-radius:50%;background:conic-gradient(#1f5fd0 calc(var(--v)*1%),#e6ecf5 0);display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative}',
          '.vb .fs-g:before{content:"";position:absolute;inset:9px;border-radius:50%;background:#fff}.vb .fs-g b,.vb .fs-g small{position:relative}.vb .fs-g b{font-size:24px;font-weight:900;line-height:1}.vb .fs-g small{font-size:10px;color:#8a9099}',
          '.vb .fs ul{flex:1;margin:0;padding:0;list-style:none}.vb .fs li{padding:4px 0;font-size:11.5px;color:#6b7078}.vb .fs li i{display:block;height:6px;margin-top:4px;border-radius:3px;background:linear-gradient(90deg,#2bb3a0,#1f5fd0)}',
          '.vb .cal-h{display:grid;grid-template-columns:repeat(5,1fr);text-align:center;font-size:11.5px;color:#8a9099}.vb .cal-h b{display:block;margin-top:2px;font-size:16px;color:#16181c}.vb .cal-h .on b{display:inline-flex;width:30px;height:30px;border-radius:50%;background:#1f5fd0;color:#fff;align-items:center;justify-content:center}',
          '.vb .cal-b{position:relative;margin-top:10px;height:230px;border-top:1px solid #eef0f2;background-image:linear-gradient(#f2f4f6 1px,transparent 1px),linear-gradient(90deg,#f2f4f6 1px,transparent 1px);background-size:100% 46px,20% 100%}',
          '.vb .cal-b .ev{position:absolute;width:calc(20% - 6px);margin-left:3px;padding:8px;box-sizing:border-box;border-radius:8px;background:#e8f0ff;border-left:3px solid #1f5fd0;overflow:hidden;text-align:left}.vb .cal-b .ev b{display:block;font-size:11px;line-height:1.35}.vb .cal-b .ev span{font-size:10.5px;color:#1f5fd0}.vb .cal-b .ev.g{background:#e3f6ef;border-color:#13a17f}.vb .cal-b .ev.g span{color:#13a17f}',
          '.vb .tz{display:flex;align-items:center;justify-content:space-between;padding:16px;border-radius:12px;background:#fff}.vb .tz small{display:block;font-size:11px;color:#8a9099}.vb .tz b{font-size:26px;font-weight:800}.vb .tz em{padding:4px 10px;border-radius:999px;background:#f0f2f5;font-style:normal;font-size:11px;font-weight:700;color:#6b7078}',
          '.vb .ip{display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:12px;background:#fff}.vb .ip>i{flex:none;width:32px;height:32px;border-radius:50%;background:#da251d;color:#ff0;font-style:normal;font-size:11px;font-weight:900;display:flex;align-items:center;justify-content:center}',
          '.vb .ip b{display:block;font-size:13.5px}.vb .ip span{font-size:11.5px;color:#8a9099}.vb .ip em{margin-left:auto;padding:3px 9px;border-radius:999px;background:#e3f6ef;color:#13a17f;font-style:normal;font-size:11px;font-weight:800}.vb .ip.lk{margin-top:8px;font-size:12.5px;font-weight:700;color:#1f5fd0}',
          '.vb .mm-h b{display:block;font-size:16px}.vb .mm-h span{font-size:12px;color:#8a9099}.vb .mm-s{margin-top:14px;padding:12px 14px;border-radius:10px;background:#f6f8fa}.vb .mm-s small{font-size:11px;font-weight:800;color:#1f5fd0}.vb .mm-s ul{margin:6px 0 0;padding-left:18px}.vb .mm-s li{padding:3px 0;font-size:13.5px}',
          '.vb .m-ck li.no:before{background:#fff;border:2px solid #cfd6e0;color:transparent;box-sizing:border-box}.vb .m-ck li.no{color:#8a9099}',
          '.vb .mw2{padding-top:120px}.vb .mw2 .g2{margin-top:40px;display:grid;grid-template-columns:1fr 1fr;gap:20px}.vb .mw2 .im{aspect-ratio:16/9;border-radius:18px;overflow:hidden}.vb .mw2 .im img{width:100%;height:100%;object-fit:cover;display:block}.vb .mw2 h3{margin:18px 0 0;font-size:21px;font-weight:800}.vb .mw2 p{margin:6px 0 0;font-size:15.5px;color:#6b7078}',
          '@media (max-width:960px){.vb .mw2 .g2{grid-template-columns:1fr}}'
        ].join('\n');
        var MT = '<main class="lv vb">' + MHERO + MPAIN + MARCH + '<div class="bnav" aria-hidden="true"><div class="bn-t">' + new Array(33).join('<b>MAKENOV AI</b><i>✦</i>') /* 12/22 사장님: 띠는 모든 페이지 MAKENOV AI */ + '</div></div>' +
          MSTEP.map(scStep).join('') + /* 12/22 사장님 '온라인으로도, 현지에서도' 삭제 */ MCASE + FQS + CTAS + '</main>';
        if (page === 'meeting') h = MT;
        else if (page === 'inbound') h = '<main class="lv vb">' + IHERO + IPAIN + IARCH +
          '<div class="bnav" aria-hidden="true"><div class="bn-t">' + new Array(33).join('<b>MAKENOV AI</b><i>✦</i>') /* 12/22 사장님: 띠는 모든 페이지 MAKENOV AI */ + '</div></div>' +
          ISTEP.map(scStep).join('') + ICASE + FQS /* 12/22 사장님 '다음 단계 미팅 연결' 칸 삭제 지시 */ + CTAS + '</main>';
        else
        h = '<main class="lv vb">' +
          HERO +
          ARCHS +
          '<div class="bnav" aria-hidden="true"><div class="bn-t">' + new Array(33).join('<b>MAKENOV AI</b><i>✦</i>') /* 12/22 사장님: 띠는 모든 페이지 MAKENOV AI */ + '</div></div>' + // 12/22 사장님 "이거만 우르르 줄세워서 무한롤링"

          STEP.map(function (s) {
            // 단계 단락 시안(12/22): ?step=b(rinda 좌우 교차)|c(recatch 'A 대신 B' 회색 판 + 떠 있는 카드), 기본 a
            var SV = (location.search.match(/step=([abc])/) || [])[1] || 'c'; // 12/22 사장님 C 선택
            if (SV === 'b') return '<section class="sb2"><div class="wrap"><div class="tx"><span>' + s[0] + '</span><h2>' + s[1] + '</h2><p>' + s[2] + ' ' + s[6] + '</p><ul>' +
              s[7].map(function (c) { return '<li><b>' + c[0] + '</b>' + c[1] + '</li>'; }).join('') + '<li><b>' + s[4] + '</b>' + s[5] + '</li></ul><a class="p">상담 신청 →</a></div><div class="vz">' + s[3] + '</div></div></section>';
            if (SV === 'c') return '<section class="sc2"><div class="wrap"><div class="hd"><div><small>' + s[0] + '</small><h2>' + s[1] + '</h2></div><p>' + s[2] + '<br>' + s[6] + '</p></div>' +
              '<div class="pn"><div class="mid">' + s[3] + '</div>' + s[7].map(function (c, i) { return '<div class="fc f' + i + '"><small>' + c[0] + '</small>' + c[3] + '</div>'; }).join('') + '</div></div></section>';
            return '<section class="bs"><div class="wrap"><div class="ct"><small>' + s[0] + '</small><h2>' + s[1] + '</h2><p>' + s[2] + '</p></div>' +
              '<div class="bp"><div>' + s[3] + '</div></div><div class="bt"><div><small>' + s[4] + '</small><h3>' + s[5] + '</h3><p>' + s[6] + '</p></div><a class="p">상담 신청 →</a></div>' +
              '<div class="b2">' + s[7].map(function (c) { return '<div><div class="cp">' + c[3] + '</div><small>' + c[0] + '</small><h3>' + c[1] + '</h3><p>' + c[2] + '</p></div>'; }).join('') + '</div></div></section>';
          }).join('') +
          CASES +
          CMPS +
          // 12/22 사장님 Human Touch 단락 삭제 지시(시안 코드 HUMS는 남겨 둠)
          FQS +
          CTAS +
          '</main>';
        CSS2 += '\n' + [
          '.vb .btns a.p{background:#16181c;color:#fff}.vb .btns a.o{border:1px solid #16181c;color:#16181c;background:transparent}',
          '.vb .bh{padding:140px 0 0;text-align:center;overflow:hidden;background:linear-gradient(120deg,#fdf6c8 0%,#dff7e8 40%,#cfeaff 75%,#bcdcff 100%)}',
          '.vb .bk{display:inline-block;font-size:17px;font-weight:800;color:#1f5fd0}.vb .bh h1{margin:14px 0 0}.vb .bh p{margin:18px auto 0;max-width:640px;font-size:17px;line-height:1.7;color:#4b5259}.vb .bh .btns{justify-content:center}',
          '.vb .bw{max-width:880px;margin:56px auto 0;height:330px;overflow:hidden}.vb .bw .lw{border-radius:18px 18px 0 0}',
          '.vb .ex{display:inline-block;margin-top:12px;font-size:11.5px;color:#9aa0a8}',
          // 구조도
          '.vb .ba{padding:110px 0 100px;background:#f6f7f9}.vb .ba-h{display:flex;justify-content:space-between;align-items:flex-end;gap:30px}.vb .ba h2{margin:0;font-size:clamp(28px,3.2vw,40px);font-weight:800;line-height:1.3;letter-spacing:-.045em}.vb .ba h2 span{display:block;color:#9aa0a8}',
          '.vb .ba p{margin:16px 0 0;font-size:16px;line-height:1.7;color:#5d636b}.vb .ba-h a{flex:none;padding:13px 22px;border-radius:999px;background:#16181c;color:#fff;font-size:15px;font-weight:700;cursor:pointer}',
          '.vb .ar{margin-top:44px;display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:18px;align-items:stretch;padding:34px;border-radius:22px;background:#fff;border:1px solid #e6e9ed}',
          '.vb .ar small{display:block;font-size:13px;font-weight:800;color:#6b7078;margin-bottom:10px}.vb .ar-in{display:grid;gap:14px}.vb .ar-in>div,.vb .ar-out{padding:18px;border-radius:14px;background:#f6f8fb}',
          '.vb .ar-in span,.vb .ar-out span{display:block;padding:9px 12px;margin-top:6px;border-radius:9px;background:#fff;border:1px solid #e6e9ed;font-size:14.5px;font-weight:600}',
          '.vb .ar-ai{padding:22px;border-radius:16px;background:linear-gradient(160deg,#1f6fd8,#0b2470);color:#fff;display:flex;flex-direction:column;gap:10px}.vb .ar-ai>b{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:800}.vb .ar-ai img{width:22px}',
          '.vb .ar-ai div{display:grid;grid-template-columns:34px 1fr;gap:0 10px;padding:14px;border-radius:12px;background:rgba(255,255,255,.1)}.vb .ar-ai i{grid-row:span 2;font-style:normal;font-weight:800;color:#3fd0ac}.vb .ar-ai span{font-size:12.5px;color:#a9c2ef}.vb .ar-ai em{font-style:normal;font-size:16px;font-weight:800}',
          '.vb .ar-out span{border-color:#bfe9dc;background:#effaf6;color:#0f7a5f}',
          '.vb .ar-ht{grid-column:1/-1;padding:14px 18px;border-radius:12px;background:#16181c;color:#c9cdd3;font-size:14.5px}.vb .ar-ht b{color:#fff;margin-right:12px}',
          // 단계
          '.vb .bnav{border-top:1px solid #eef0f2;border-bottom:1px solid #eef0f2;background:#fff;overflow:hidden}.vb .bn-t{display:flex;width:max-content;animation:vbLogo 40s linear infinite}.vb .bn-t b{flex:none;padding:0 28px;line-height:58px;font-size:16px;font-weight:800;color:#1f5fd0;white-space:nowrap}.vb .bn-t i{flex:none;padding:0 6px;line-height:58px;font-style:normal;font-size:13px;color:#7fb0f0}@media (prefers-reduced-motion:reduce){.vb .bn-t{animation:none}}',
          '.vb .bs{padding-top:120px}.vb .bs .ct small{display:block;font-size:14px;font-weight:800;color:#1f5fd0;margin-bottom:12px}.vb .bs .ct h2{line-height:1.35}.vb .bs .ct p{line-height:1.7}',
          '.vb .bp{margin-top:44px;padding:56px 0;border-radius:24px;background:linear-gradient(160deg,#4aa7f0 0%,#1f6fd8 55%,#0b3f9e 100%)}.vb .bp>div{max-width:680px;margin:0 auto}.vb .bp .ex{color:#9aa0a8}',
          '.vb .bt{margin-top:26px;display:flex;justify-content:space-between;align-items:flex-end;gap:30px}.vb .bt small,.vb .b2 small{font-size:14px;font-weight:700;color:#1f5fd0}.vb .bt h3,.vb .b2 h3{margin:8px 0 0;font-size:22px;font-weight:800;letter-spacing:-.04em}.vb .bt p,.vb .b2 p{margin:8px 0 0;font-size:15.5px;line-height:1.7;color:#5d636b}',
          '.vb .bt a{flex:none;padding:12px 20px;border-radius:999px;background:#16181c;color:#fff;font-size:14.5px;font-weight:700;cursor:pointer}',
          '.vb .b2{margin-top:56px;display:grid;grid-template-columns:1fr 1fr;gap:24px}.vb .cp{height:250px;margin-bottom:22px;border-radius:20px;background:linear-gradient(150deg,#eef6ff,#f4f0ff);display:flex;align-items:center;justify-content:center}.vb .bs:nth-of-type(n) .b2>div:nth-child(2) .cp{background:linear-gradient(150deg,#ecfaf4,#eef6ff)}',
          '.vb .mn{width:72%;padding:12px;border-radius:14px;background:#fff;box-shadow:0 16px 40px rgba(15,35,70,.10)}.vb .mn div{display:flex;justify-content:space-between;gap:10px;padding:11px 12px;border-bottom:1px solid #f0f2f4;font-size:14px}.vb .mn div:last-child{border:0}.vb .mn b{color:#1f5fd0;font-weight:800;white-space:nowrap}',
          // 현지화·퍼널 화면
          '.vb .m-src{position:relative;width:78%;height:170px}.vb .m-src span{position:absolute;left:0;padding:9px 14px;border-radius:999px;background:#fff;box-shadow:0 8px 22px rgba(15,35,70,.08);font-size:13.5px;font-weight:700}.vb .m-src span:nth-child(1){top:0}.vb .m-src span:nth-child(2){top:62px}.vb .m-src span:nth-child(3){top:124px}',
          '.vb .m-src i{position:absolute;left:38%;right:36%;top:50%;border-top:2px dashed #9ec2f2}.vb .m-src b{position:absolute;right:0;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:8px;padding:16px 18px;border-radius:14px;background:#0b2470;color:#fff;font-size:14px;font-weight:800}.vb .m-src b img{width:18px}',
          '.vb .m-gg{display:flex;align-items:center;gap:26px}.vb .m-gg>div{width:150px;height:150px;border-radius:50%;background:conic-gradient(#1f5fd0 calc(var(--v)*1%),#e3e9f3 0);display:flex;align-items:center;justify-content:center;flex-direction:column;position:relative}.vb .m-gg>div:before{content:"";position:absolute;inset:16px;border-radius:50%;background:#fff}',
          '.vb .m-gg b,.vb .m-gg small{position:relative}.vb .m-gg b{font-size:40px;font-weight:800;letter-spacing:-.04em;line-height:1}.vb .m-gg small{font-size:12px;color:#8a9099}.vb .m-gg p{margin:0;font-size:15px;color:#5d636b}.vb .m-gg p span{display:block;font-size:20px;font-weight:800;color:#16181c}',
          '.vb .m-pr{width:80%;padding:22px;border-radius:14px;background:#fff;box-shadow:0 16px 40px rgba(15,35,70,.10)}.vb .m-pr small{font-size:12.5px;font-weight:700;color:#6b7078}.vb .m-pr .ln{position:relative;height:60px;margin-top:10px}.vb .m-pr .ln:before{content:"";position:absolute;left:0;right:0;top:40px;height:6px;border-radius:3px;background:linear-gradient(90deg,#d9f3ea,#cfe0f8,#e3dcf7)}',
          '.vb .m-pr i{position:absolute;top:36px;width:14px;height:14px;margin-left:-7px;border-radius:50%;background:#b6bcc4;border:2px solid #fff}.vb .m-pr em{position:absolute;top:0;transform:translateX(-50%);padding:5px 10px;border-radius:8px;background:#1f5fd0;color:#fff;font-style:normal;font-size:12px;font-weight:800;white-space:nowrap}.vb .m-pr em:after{content:"";position:absolute;left:50%;top:100%;margin-left:-1px;width:2px;height:16px;background:#1f5fd0}',
          '.vb .m-pr .lb{display:flex;justify-content:space-between;margin-top:6px;font-size:12px;color:#8a9099}',
          '.vb .m-sr{width:78%}.vb .m-sr .q{display:flex;align-items:center;padding:14px 18px;border-radius:999px;background:#fff;border:2px solid #1f5fd0;font-size:15px;font-weight:600}.vb .m-sr u{width:2px;height:18px;margin-left:2px;background:#1f5fd0;animation:vbBlink 1s steps(1) infinite}@keyframes vbBlink{50%{opacity:0}}',
          '.vb .m-sr ul{margin:8px 0 0;padding:8px 0;list-style:none;border-radius:14px;background:#fff;box-shadow:0 16px 40px rgba(15,35,70,.10)}.vb .m-sr li{padding:9px 18px;font-size:14px;color:#6b7078}.vb .m-sr li b{color:#16181c}',
          '.vb .m-ch{width:80%;display:flex;flex-direction:column;gap:10px}.vb .m-ch .who{display:flex;align-items:center;gap:10px;font-size:14px}.vb .m-ch .who i{display:inline-flex;width:30px;height:30px;align-items:center;justify-content:center;border-radius:50%;background:#0b2470;color:#fff;font-style:normal;font-weight:800;font-size:13px}',
          '.vb .m-ch .who em{margin-left:auto;padding:4px 9px;border-radius:999px;background:#e6f7f2;color:#13a17f;font-style:normal;font-size:12px;font-weight:800}.vb .m-ch p{margin:0;max-width:82%;padding:13px 16px;border-radius:4px 16px 16px 16px;background:#fff;box-shadow:0 10px 26px rgba(15,35,70,.08);font-size:14.5px;line-height:1.5}',
          '.vb .m-ch p.me{align-self:flex-end;border-radius:16px 4px 16px 16px;background:#1f5fd0;color:#fff}',
          '.vb .m-mt{width:86%;display:flex;align-items:center;gap:10px}.vb .m-mt>div{flex:1;padding:18px;border-radius:14px;background:#fff;box-shadow:0 14px 34px rgba(15,35,70,.10)}.vb .m-mt small{font-size:12px;font-weight:700;color:#8a9099}.vb .m-mt b{display:block;margin-top:6px;font-size:15.5px;font-weight:800}.vb .m-mt span{display:block;margin-top:4px;font-size:12.5px;color:#6b7078}',
          '.vb .m-mt em{flex:none;display:inline-flex;width:58px;height:58px;align-items:center;justify-content:center;border-radius:50%;background:linear-gradient(135deg,#27c9a1,#1f5fd0);color:#fff;font-style:normal;font-size:14px;font-weight:800;box-shadow:0 10px 24px rgba(31,95,208,.3)}',
          '.vb .lc{display:grid;grid-template-columns:1fr 1fr;gap:16px}.vb .lc-a small{display:block;font-size:12px;font-weight:800;color:#6b7078;margin-bottom:8px}.vb .lc-a div{padding:10px 12px;margin-bottom:8px;border-radius:10px;background:#f6f8fb}.vb .lc-a b{display:block;font-size:12px;color:#1f5fd0}.vb .lc-a span{font-size:13.5px;font-weight:600}',
          '.vb .lc-p{padding:14px;border-radius:12px;border:1px solid #e6e9ed}.vb .lc-img{height:90px;border-radius:9px;background:linear-gradient(135deg,#dff1ff,#e6f7f2)}.vb .lc-p b{display:block;margin-top:12px;font-size:16px}.vb .lc-p span{display:block;margin-top:6px;font-size:12.5px;color:#5d636b;line-height:1.5}.vb .lc-p u{display:inline-block;margin-top:12px;padding:8px 14px;border-radius:8px;background:#0b2470;color:#fff;font-size:12.5px;font-weight:700;text-decoration:none}',
          '.vb .fn{display:grid;grid-template-columns:110px 1fr 60px;gap:12px;align-items:center;padding:10px 2px;font-size:14px}.vb .fn div{height:10px;border-radius:5px;background:#eef1f4;overflow:hidden}.vb .fn i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#27c9a1,#1f5fd0)}.vb .fn b{text-align:right;font-weight:800}',
          // 사례·비교·휴먼
          '.vb .blg{margin-top:130px;padding:100px 0;background:#f6f7f9}',
          // 12/22 "메인처럼 슬라이드로": 메인 로고 띠(어두운 바탕·흰 로고·칸 없음·양끝 흐림)처럼 계속 흐름
          '.vb .lr{margin-top:44px;padding:38px 0;border-radius:20px;background:#101010;overflow:hidden;position:relative}.vb .lr:before,.vb .lr:after{content:"";position:absolute;top:0;bottom:0;width:140px;z-index:1;pointer-events:none}.vb .lr:before{left:0;background:linear-gradient(90deg,#101010,transparent)}.vb .lr:after{right:0;background:linear-gradient(270deg,#101010,transparent)}',
          '.vb .lt{display:flex;width:max-content;animation:vbLogo 38s linear infinite}.vb .lr:hover .lt{animation-play-state:paused}.vb .lt a{flex:none;display:flex;align-items:center;justify-content:center;width:200px;height:44px}.vb .lt img{max-width:140px;max-height:36px;object-fit:contain}',
          '@keyframes vbLogo{to{transform:translateX(-50%)}}@media (prefers-reduced-motion:reduce){.vb .lt{animation:none}}',
          '.vb .kf{margin-top:20px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.vb .kf>div{padding:30px;border-radius:18px;background:#fff}.vb .kf b{display:block;font-size:30px;font-weight:800;letter-spacing:-.04em;color:#1f5fd0}.vb .kf span{display:block;margin-top:8px;font-size:16px;font-weight:700}.vb .kf p{margin:10px 0 0;font-size:14.5px;line-height:1.65;color:#6b7078}',
          '.vb .bw2{padding-top:120px}.vb .vs2{margin-top:44px;display:grid;grid-template-columns:1fr 1fr;gap:18px}.vb .vs2>div{padding:34px;border-radius:20px;background:#f6f7f9}.vb .vs2 .on{background:#0b2470;color:#fff}',
          '.vb .vs2 small{font-size:13px;font-weight:800;color:#8a9099}.vb .vs2 .on small{color:#3fd0ac}.vb .vs2 h3{margin:8px 0 0;font-size:22px;font-weight:800}.vb .vs2 ol{margin:22px 0 0;padding:0;list-style:none;counter-reset:s}',
          '.vb .vs2 li{counter-increment:s;display:flex;gap:12px;align-items:center;padding:14px 0;border-top:1px solid rgba(120,130,150,.2);font-size:16px}.vb .vs2 li:before{content:counter(s);display:inline-flex;width:28px;height:28px;flex:none;align-items:center;justify-content:center;border-radius:50%;background:rgba(120,130,150,.18);font-weight:800;font-size:13px}',
          '.vb .bhu{padding-top:120px}.vb .bhu .ct small{display:block;font-size:14px;font-weight:800;color:#1f5fd0;margin-bottom:12px}.vb .bhu .g3{margin-top:44px;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.vb .bhu .g3>div{padding:30px;border-radius:18px;border:1px solid #e6e9ed}',
          '.vb .bhu i{font-style:normal;font-weight:800;color:#13a17f}.vb .bhu h3{margin:14px 0 0;font-size:20px;font-weight:800}.vb .bhu p{margin:8px 0 0;font-size:15px;line-height:1.65;color:#6b7078}',
          '.vb .bc{padding:120px 0}.vb .bx{display:flex;justify-content:space-between;align-items:center;gap:30px;padding:60px 56px;border-radius:24px;background:#1c1e22;color:#fff}.vb .bx h2{margin:0;font-size:clamp(26px,3vw,36px);font-weight:800;line-height:1.35;letter-spacing:-.04em}.vb .bx .btns{margin:0}.vb .bx a.p{background:#fff;color:#16181c}.vb .bx a.o{border-color:#fff;color:#fff}',
          '@media (max-width:960px){.vb .bt,.vb .bx,.vb .ba-h{flex-direction:column;align-items:flex-start}.vb .ar,.vb .b2,.vb .kf,.vb .vs2,.vb .bhu .g3{grid-template-columns:1fr}.vb .bp{padding:24px 16px}}'
        ].join('\n');
      } else {
        var ROW = [
          ['감에 기대는 시장 선택 대신,', '데이터로 매긴 시장 적합도 점수', '베트남 이커머스 판매·검색 데이터와 수입 통관 데이터를 함께 봅니다. 시장 규모·경쟁·가격·유통을 점수로 정리해 어디부터 들어갈지 근거를 드립니다.', 'aiA', 'aiHero'],
          ['막연한 가격 책정 대신,', '현지 경쟁 제품 기준의 제안가', '현지에서 팔리는 경쟁 제품과 브랜드 가격을 모아 판매 채널별 차이를 비교합니다. 우리 제품이 들어갈 가격 구간을 미리 정해 둡니다.', 'aiB'],
          ['리스트만 주는 조사 대신,', '실제 베트남 바이어의 반응까지', '조사 결과만 드리고 끝내지 않습니다. 베트남 바이어에게 제품을 보여 주고, 관심을 보인 곳과 반응 내용을 정리해 다음 상담으로 연결합니다.', 'aiC']
        ];
        var PAIN = ['베트남에서 팔릴지<br>감으로 정하고 있나요?', '현지 가격,<br>얼마가 맞을까요?', '"조사 보고서만 받고<br>끝나지 않았나요?"', '왜 베트남인지<br>설명할 수 있나요?'];
        h = '<main class="lv vc">' +
          '<section class="ch"><div class="fl f1">' + PAIN[0] + '</div><div class="fl f2">' + PAIN[1] + '</div><div class="fl f3">' + PAIN[2] + '</div><div class="fl f4">' + PAIN[3] + '<b>WHY?</b></div>' +
          '<div class="wrap"><h1>감으로 고르는 시장이 아닌,<br>데이터로 확인하는 <em>MAKENOV AI</em></h1><div class="btns"><a class="p">상담 신청</a><a class="o" href="/ko/pricing/">요금 안내</a></div><div class="dn">↓<span>MAKENOV AI 알아보기</span></div></div></section>' +
          '<section class="cb"><div class="wrap"><h2>더 적은 시행착오로,<br>더 확실한 베트남 진출.</h2><div class="g4">' +
          [['<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>', '감 대신 데이터로,', '더 정확한<br>시장 선택'], ['<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.3"/></svg>', '추측 대신 비교로,', '더 현실적인<br>가격 책정'], ['<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.5 6-5.5s5.4 2.1 6 5.5M16 5.5a3 3 0 010 5.6M18 14.8c1.6.8 2.6 2.6 3 5.2"/></svg>', '리스트 대신 반응으로,', '더 빠른<br>바이어 확인'], ['<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h7l2 2h9v11H3z"/><path d="M8 13h8"/></svg>', '흩어진 자료 대신,', '한 번에 받는<br>진출 리포트']].map(function (x) {
            return '<div><i>' + x[0] + '</i><span>' + x[1] + '</span><b>' + x[2] + '</b></div>'; }).join('') + '</div></div></section>' +
          '<div class="wrap">' + ROW.map(function (r) {
            return '<div class="cr"><div class="hd"><h2>' + r[0] + '<br>' + r[1] + '</h2><p>' + r[2] + '</p></div><div class="pn"><div>' + W[r[3]]() + '</div></div></div>';
          }).join('') + '</div>' +
          FQ +
          '<section class="cc"><div class="wrap"><h2>시장 조사부터 바이어 반응까지,<br>MAKENOV AI를 만나보세요.</h2><div class="g2"><a class="a1"><b>상담 신청하기</b><span>제품과 목표를 알려 주시면 진행 방법을 안내드립니다.</span><i>↗</i></a><a class="a2" href="/ko/pricing/"><b>요금 확인하기</b><span>시장조사와 바이어 매칭 요금을 확인하세요.</span><i>↗</i></a></div></div></section>' +
          '</main>';
        CSS2 += '\n' + [
          '.vc .btns a.p{background:#16181c;color:#fff}.vc .btns a.o{color:#1f5fd0;border:1px solid #e6e9ed;background:#fff}',
          '.vc .ch{position:relative;padding:230px 0 150px;text-align:center;overflow:hidden}.vc .ch h1{position:relative;z-index:2;margin:0}.vc .ch .btns{position:relative;z-index:2;justify-content:center}',
          '.vc .dn{margin-top:70px;font-size:22px;color:#16181c}.vc .dn span{display:block;margin-top:10px;font-size:14px;color:#5d636b}',
          '.vc .fl{position:absolute;z-index:1;padding:26px;font-size:17px;font-weight:700;line-height:1.5;border-radius:6px;box-shadow:0 20px 50px rgba(15,35,70,.12)}',
          '.vc .f1{left:-30px;top:70px;width:300px;height:220px;transform:rotate(-12deg);background:linear-gradient(160deg,#9fd0f5,#0b3f9e 70%,#08245e);color:#fff;display:flex;align-items:center}',
          '.vc .f2{left:50%;top:40px;margin-left:-160px;width:300px;transform:rotate(-4deg);background:#fff;color:#8a9099;font-weight:600;font-size:15px;text-align:center}',
          '.vc .f3{left:40px;top:470px;width:260px;height:290px;transform:rotate(6deg);background:linear-gradient(160deg,#d7ecfb,#8ec3ee);color:#fff;text-align:right;z-index:3}',
          '.vc .f4{right:-20px;top:420px;width:280px;height:260px;transform:rotate(-8deg);background:#1c1e22;color:#fff;text-align:left;z-index:3}.vc .f4 b{display:block;margin-top:40px;font-size:48px;font-weight:800;color:#3a3d42}',
          '.vc .cb{position:relative;z-index:2;padding:110px 0 120px;border-radius:0 0 28px 28px;background:#3b82f6;color:#fff;text-align:center}.vc .cb h2{margin:0;font-size:clamp(28px,3.4vw,42px);font-weight:800;line-height:1.35;letter-spacing:-.04em}',
          '.vc .cb .g4{margin-top:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.vc .cb .g4 div{padding:34px 20px;border-radius:14px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14)}',
          '.vc .cb i{display:inline-flex;width:46px;height:46px;align-items:center;justify-content:center;border-radius:12px;background:rgba(255,255,255,.14)}.vc .cb span{display:block;margin-top:22px;font-size:14.5px;color:rgba(255,255,255,.72)}.vc .cb b{display:block;margin-top:6px;font-size:20px;font-weight:800;line-height:1.4}',
          '.vc .cr{padding-top:140px}.vc .cr .hd{display:flex;justify-content:space-between;align-items:flex-end;gap:40px}.vc .cr h2{margin:0;font-size:clamp(24px,2.6vw,32px);font-weight:800;line-height:1.4;letter-spacing:-.04em}',
          '.vc .cr .hd p{margin:0;max-width:440px;font-size:15px;line-height:1.7;color:#6b7078;text-align:right}.vc .pn{margin-top:30px;padding:56px 0;border-radius:16px;background:#f3f4f6;border:1px solid #eceef1}.vc .pn>div{max-width:680px;margin:0 auto}',
          '.vc .cc{margin-top:140px;padding:90px 0;background:#1c1e22;color:#fff}.vc .cc h2{margin:0;font-size:clamp(24px,2.6vw,32px);font-weight:800;line-height:1.4;letter-spacing:-.04em}',
          '.vc .cc .g2{margin-top:36px;display:grid;grid-template-columns:1fr 1fr;gap:14px}.vc .cc a{position:relative;display:block;padding:24px 26px;border-radius:6px;text-decoration:none;color:#fff;cursor:pointer}.vc .cc .a1{background:#1f5fd0}.vc .cc .a2{background:#2c2f34}',
          '.vc .cc b{display:block;font-size:17px;font-weight:800}.vc .cc span{display:block;margin-top:6px;font-size:13.5px;color:rgba(255,255,255,.72)}.vc .cc i{position:absolute;right:22px;top:22px;font-style:normal;font-size:18px}',
          '@media (max-width:960px){.vc .fl{display:none}.vc .ch{padding:150px 0 90px}.vc .cb .g4{grid-template-columns:1fr 1fr}.vc .cr .hd{flex-direction:column;align-items:flex-start}.vc .cr .hd p{text-align:left}.vc .cc .g2{grid-template-columns:1fr}.vc .pn{padding:20px 12px}}'
        ].join('\n');
      }
    }
    if ((page === 'ai' || page === 'inbound' || page === 'meeting') && innerWidth < 640) h = h.replace(/(<p[^>]*>)([\s\S]*?)(<\/p>)/g, function (m, a, b, c) { return a + b.replace(/<br>/g, ' ') + c; }); // 12/22 모바일: 문단 줄바꿈은 띄어쓰기로
    // 12/22 사장님: 모바일에서도 그림 패널(단계 화면·구조도)은 PC 모양 그대로 축소해서
    if (page === 'ai' || page === 'inbound' || page === 'meeting') {
      var dkFit = function () {
        [['.vb .sc2 .pn', 1152], ['.vb .bf-p', 603]].forEach(function (x) {
          document.querySelectorAll(x[0]).forEach(function (e) {
            if (innerWidth >= 960) { e.style.width = ''; e.style.zoom = ''; e.style.flex = ''; return; }
            var wr = e.closest('.wrap') || e.parentNode, cs = getComputedStyle(wr), w = wr.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
            e.style.boxSizing = 'border-box'; e.style.width = x[1] + 'px'; e.style.zoom = String(Math.min(1, w / x[1]));
          });
        });
      };
      setTimeout(dkFit, 0); addEventListener('resize', dkFit);
    }
    var st2 = document.createElement('style'); st2.id = 'sv-css'; st2.textContent = CSS2; document.head.appendChild(st2);
    (document.getElementById('sv-root') || document.body).insertAdjacentHTML('afterbegin', h);
    document.title = d.title + ' | 메이크노브 MAKENOV';
    return;
  }

  var middle = '';
  if (d.get) middle = '<div class="get">' + d.get.map(function (g) { return '<div><b>' + g[0] + '</b><p>' + g[1] + '</p></div>'; }).join('') + '</div>';
  if (d.vs) middle = '<div class="vs"><div><span></span><span>아웃바운드 영업</span><span>MAKENOV</span></div>' + d.vs.map(function (r) {
    return '<div><span>' + r[0] + '</span><span>' + r[1] + '</span><span>' + r[2] + '</span></div>'; }).join('') + '</div>';
  if (d.types) middle = '<div class="get types">' + d.types.map(function (g) { return '<div><b>' + g[0] + '</b><p>' + g[1] + '</p></div>'; }).join('') + '</div>';

  var html =
    '<main class="sv">' +
    '<div class="wrap hero"><span class="badge"><i></i>' + d.badge + '</span><h1>' + d.h1 + '</h1><p>' + d.sub + '</p>' + btns + VIS[page]() + '</div>' +
    '<section class="wrap"><h2>' + d.featT + '</h2><p class="s">' + d.featS + '</p><div class="feat">' + d.feat.map(function (f, i) {
      return '<div><i>' + String(i + 1).padStart(2, '0') + '</i><b>' + f[0] + '</b><p>' + f[1] + '</p></div>'; }).join('') + '</div></section>' +
    '<section class="wrap"><h2>' + d.getT + '</h2>' + middle + '</section>' +
    '<section class="wrap"><h2>이렇게 진행됩니다</h2><div class="flow">' + d.flow.map(function (f, i) {
      return '<div><i></i><em>' + String(i + 1).padStart(2, '0') + '</em><b>' + f + '</b></div>'; }).join('') + '</div></section>' +
    '<div class="wrap"><div class="cta"><h2>베트남 바이어 반응,<br>지금 확인해 보세요</h2>' + btns + '</div></div>' +
    '</main>';

  var st = document.createElement('style'); st.id = 'sv-css'; st.textContent = CSS; document.head.appendChild(st);
  var holder = document.getElementById('sv-root') || document.body;
  holder.insertAdjacentHTML('afterbegin', html);
  document.title = d.title + ' | 메이크노브 MAKENOV';
});
