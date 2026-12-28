// 메이크노브 오버레이: WHY MAKENOV 카드 3장의 그림을 교체 (명함 / 30분 상담 / 읽지 않은 메일)
(function () {
  var CSS = [
    // 무한 리본 섹션 색을 메이크노브 민트로 (11/22): 리본 SVG·연결선은 색조만 회전(파랑 218° → 민트 165°), 라벨 글자는 JS로 민트
    '.framer-1eibjx8 .svgContainer svg,.framer-1eibjx8 .framer-12bpfcn,.framer-1eibjx8 .framer-1ihpy4a,.framer-1eibjx8 .framer-fbtd6h,.framer-1eibjx8 .framer-14pfpeh{filter:hue-rotate(-53deg)}',
    // 로고 띠: 칸 넓히고 로고 1.6배 (사용자 "사이즈 좀 키워라" 11/21)
    '.framer-14nsz2y>*{width:190px!important;flex:none!important}',
    '.framer-14nsz2y>*>*{transform:translate(-50%,-50%) scale(1.6)!important}',
    // 12/22 실제 진행 업체 9곳 + 대구광역시·부산광역시(1lk0pxb·1iv3b79): 나머지 4칸(빙그레 SVG·두산 등) 숨김, 로고 박스 크기 통일
    '.framer-14nsz2y>.framer-5phmt9,.framer-14nsz2y>.framer-upaodh,.framer-14nsz2y>.framer-1583075,.framer-14nsz2y>.framer-yvy61s{display:none!important}',
    '.framer-14nsz2y>*>*{width:94px!important;height:30px!important}',
    '.framer-14nsz2y img{object-fit:contain!important}',
    '.mk-ill-hide>*:not(.mk-ill){visibility:hidden!important}',
    '.mk-ill{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.02em;pointer-events:none}',
    // 1) 명함
    '.mk-bc{position:absolute;width:132px;height:78px;border-radius:9px;background:#2c2f36;border:1px solid rgba(255,255,255,.1);box-shadow:0 8px 20px rgba(0,0,0,.35);padding:12px 13px;box-sizing:border-box}',
    '.mk-bc i{display:block;height:6px;border-radius:3px;background:rgba(255,255,255,.18);margin-bottom:7px}',
    '.mk-bc i:nth-child(1){width:55%;background:rgba(255,255,255,.32)}.mk-bc i:nth-child(2){width:38%}.mk-bc i:nth-child(3){width:70%;margin-top:14px}',
    '.mk-bc.b1{transform:translate(-64px,6px) rotate(-9deg);animation:mkFade 5s infinite}',
    '.mk-bc.b2{transform:translate(64px,8px) rotate(8deg);animation:mkFade 5s .5s infinite}',
    '.mk-bc.b3{transform:translate(0,-4px);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:700;color:rgba(255,255,255,.55);border-style:dashed;background:#24262c}',
    '@keyframes mkFade{0%,15%{opacity:1}55%,80%{opacity:.18}100%{opacity:1}}',
    // 2) 30분 상담
    '.mk-mt{display:flex;flex-direction:column;align-items:center}',
    '.mk-slot{padding:11px 14px;border-radius:12px;background:#2c2f36;border:1px solid rgba(255,255,255,.12);color:#fff;font-size:13px;font-weight:600;white-space:nowrap}',
    '.mk-slot small{display:block;font-size:11px;font-weight:500;color:rgba(255,255,255,.5);margin-bottom:3px}',
    '.mk-line{width:0;height:30px;border-left:2px dashed rgba(255,255,255,.28);clip-path:inset(0 0 100% 0);animation:mkDraw 4s infinite}',
    '@keyframes mkDraw{0%,10%{clip-path:inset(0 0 100% 0)}45%,100%{clip-path:inset(0 0 0 0)}}',
    '.mk-end{padding:9px 12px;border-radius:12px;border:1px dashed rgba(255,255,255,.18);color:rgba(255,255,255,.4);font-size:12px;font-weight:600;white-space:nowrap;opacity:0;animation:mkShow 4s infinite}',
    '@keyframes mkShow{0%,45%{opacity:0}60%,100%{opacity:1}}',
    // 3) 읽지 않은 메일
    '.mk-ml{display:flex;flex-direction:column;gap:8px;width:250px}',
    '.mk-row2{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:11px;background:#2c2f36;border:1px solid rgba(255,255,255,.1);opacity:0;animation:mkIn 6s infinite}',
    '.mk-row2:nth-child(2){animation-delay:.6s}.mk-row2:nth-child(3){animation-delay:1.2s}',
    '.mk-env{display:flex;flex:none;color:rgba(255,255,255,.5)}',
    '.mk-sub{flex:1;font-size:12.5px;font-weight:600;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.mk-unread{flex:none;font-size:11px;font-weight:600;color:rgba(255,255,255,.45);padding:3px 8px;border-radius:999px;background:rgba(255,255,255,.07)}',
    '@keyframes mkIn{0%{opacity:0;transform:translateY(8px)}12%,85%{opacity:1;transform:none}100%{opacity:0}}'
  ].join('\n');

  var ILL = [
    '<div class="mk-bc b1"><i></i><i></i><i></i></div><div class="mk-bc b2"><i></i><i></i><i></i></div><div class="mk-bc b3">?</div>',
    '<div class="mk-mt"><div class="mk-slot"><small>베트남 수출상담회</small>14:00 – 14:30 바이어 상담</div><div class="mk-line"></div><div class="mk-end">후속 연락 없음</div></div>',
    '<div class="mk-ml">' +
      '<div class="mk-row2"><span class="mk-env"><svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="M1.5 2l8.5 7 8.5-7"/></svg></span><span class="mk-sub">[제안] 한국 제품 소개드립니다</span><span class="mk-unread">읽지 않음</span></div>' +
      '<div class="mk-row2"><span class="mk-env"><svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="M1.5 2l8.5 7 8.5-7"/></svg></span><span class="mk-sub">[재발송] 베트남 유통 제안</span><span class="mk-unread">읽지 않음</span></div>' +
      '<div class="mk-row2"><span class="mk-env"><svg width="20" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="1" y="1" width="18" height="14" rx="2"/><path d="M1.5 2l8.5 7 8.5-7"/></svg></span><span class="mk-sub">카탈로그 첨부드립니다</span><span class="mk-unread">읽지 않음</span></div>' +
    '</div>'
  ];

  function apply() {
    var list = document.querySelector('.framer-nsbewz');
    if (!list) return;
    if (!document.getElementById('mk-sec-css')) {
      var st = document.createElement('style'); st.id = 'mk-sec-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    Array.prototype.forEach.call(list.children, function (card, i) {
      if (i > 2) return;
      // 카드 안에서 그림 박스 = 첫 번째 자식 요소(텍스트 블록이 아닌 쪽)
      var box = null;
      for (var k = 0; k < card.children.length; k++) {
        if (!card.children[k].querySelector('h3')) { box = card.children[k]; break; }
      }
      if (!box || box.querySelector('.mk-ill')) return;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      box.classList.add('mk-ill-hide');
      var d = document.createElement('div'); d.className = 'mk-ill'; d.innerHTML = ILL[i]; box.appendChild(d);
    });
    // 리본 라벨(Buyer Inbound·CRM·MAKENOV AI) 파랑 → 민트
    var rib = document.querySelector('.framer-1eibjx8');
    if (rib) Array.prototype.forEach.call(rib.querySelectorAll('p,span'), function (e) {
      if (e.childElementCount === 0 && getComputedStyle(e).color === 'rgb(87, 154, 255)') e.style.setProperty('color', '#3fd0ac', 'important');
    });
    // 11/22 남은 리캐치 링크 정리: 리본 카드 → How We Work 탭, 로그인 → kr.makenov.com
    // 12/28 리본 카드 링크가 없는 페이지(/ko/growth·/ko/marketing)로 바뀌어 있어 data-mk-tab(1·2)도 받는다
    Array.prototype.forEach.call(document.querySelectorAll('a[href*="recatch.cc"], a[data-mk-tab]'), function (a) {
      var h = a.getAttribute('href') || '';
      if (/app\.recatch\.cc\/login/.test(h)) { a.href = 'https://kr.makenov.com/mypage.html'; a.target = '_blank'; a.rel = 'noopener'; return; }
      var tab = a.dataset.mkTab ? +a.dataset.mkTab : /\/ko\/growth/.test(h) ? 1 : /\/ko\/marketing/.test(h) ? 2 : -1;
      if (tab < 0 || a.dataset.mkFixed) return;
      a.dataset.mkFixed = '1';
      a.removeAttribute('target');
      a.setAttribute('href', '#go=steps');
      a.addEventListener('click', function (ev) {
        ev.preventDefault(); ev.stopPropagation();
        var st = document.querySelector('.mk-steps');
        if (st) st.scrollIntoView({ block: 'start' });
        if (window.mkStepsShow) window.mkStepsShow(tab);
      }, true);
    });
    // 리본 섹션이 화면에 들어오면 우리 모션 시작
    if (rib && !rib.dataset.mkObs && window.IntersectionObserver) {
      rib.dataset.mkObs = '1';
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) rib.classList.add('mk-rib-on'); }); }, { threshold: .2 }).observe(rib);
    }
    insertAiBlock();
    insertBiz();
  }

  // 문제 제기 직후: MAKENOV AI 크게
  var AI_CSS = [
    '.mk-ai{position:relative;width:100%;padding:120px 16px 140px;box-sizing:border-box;background:#111;overflow:hidden;text-align:center;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif}',
    '.mk-ai:before{content:"";position:absolute;left:50%;top:58%;width:900px;height:520px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(63,208,172,.28),rgba(0,40,120,.18) 55%,transparent);filter:blur(10px);pointer-events:none}',
    '.mk-ai-eyebrow{position:relative;font-size:17px;font-weight:600;color:rgba(255,255,255,.6);letter-spacing:-.02em}',
    '.mk-ai-word{position:relative;margin:18px 0 0;font-size:clamp(40px,12.5vw,168px);line-height:1;font-weight:800;letter-spacing:-.045em;background:linear-gradient(100deg,#ffffff 0%,#bff3e5 30%,#3fd0ac 50%,#bff3e5 70%,#ffffff 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:mkShine 6s linear infinite}',
    '@keyframes mkShine{0%{background-position:120% 0}100%{background-position:-120% 0}}',
    '.mk-ai-sub{position:relative;margin-top:26px;font-size:clamp(17px,2.2vw,22px);font-weight:600;line-height:1.55;color:rgba(255,255,255,.82);letter-spacing:-.03em}',
    // 허브: 가운데 3D 박스 로고 + 좌우 기능 6개
    '.mk-hub{position:relative;margin:64px auto 0;max-width:1000px;display:grid;grid-template-columns:1fr 280px 1fr;align-items:center}',
    '.mk-hub-lines{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}',
    '.mk-hub-col{position:relative;z-index:1;display:flex;flex-direction:column;gap:30px}',
    '.mk-hub-col.l{align-items:flex-end}.mk-hub-col.r{align-items:flex-start}',
    '.mk-hub-col.l .mk-node:nth-child(2){margin-right:44px}.mk-hub-col.r .mk-node:nth-child(2){margin-left:44px}',
    '.mk-node{position:relative;display:flex;align-items:center;gap:12px;padding:12px 20px 12px 12px;border-radius:16px;border:1px solid transparent;background:linear-gradient(180deg,rgba(24,32,42,.96),rgba(12,16,22,.96)) padding-box,linear-gradient(135deg,rgba(63,208,172,.85),rgba(31,95,208,.35) 60%,rgba(255,255,255,.08)) border-box;color:#fff;font-size:17px;font-weight:700;letter-spacing:-.03em;white-space:nowrap;box-shadow:0 12px 30px rgba(0,0,0,.45),0 0 24px rgba(63,208,172,.12);transition:transform .3s,box-shadow .3s}',
    '.mk-node:hover{transform:translateY(-3px);border-color:rgba(63,208,172,.6);box-shadow:0 14px 34px rgba(0,0,0,.45),0 0 22px rgba(63,208,172,.25)}',
    '.mk-node i{position:relative;flex:none;width:38px;height:38px;border-radius:11px;display:flex;align-items:center;justify-content:center;color:#7ff0d2;background:linear-gradient(145deg,rgba(63,208,172,.28),rgba(31,95,208,.22));box-shadow:inset 0 0 0 1px rgba(63,208,172,.45),0 0 0 0 rgba(63,208,172,.6);animation:mkPulse 2.4s infinite}',
    '.mk-node i svg{width:20px;height:20px}',
    '.mk-hub-col .mk-node:nth-child(2) i{animation-delay:.8s}.mk-hub-col .mk-node:nth-child(3) i{animation-delay:1.6s}',
    '@keyframes mkPulse{0%{box-shadow:inset 0 0 0 1px rgba(63,208,172,.45),0 0 0 0 rgba(63,208,172,.55)}70%{box-shadow:inset 0 0 0 1px rgba(63,208,172,.45),0 0 0 10px rgba(63,208,172,0)}100%{box-shadow:inset 0 0 0 1px rgba(63,208,172,.45),0 0 0 0 rgba(63,208,172,0)}}',
    '.mk-cube-wrap{position:relative;z-index:1;height:340px;display:flex;align-items:center;justify-content:center;perspective:900px}',
    '.mk-float{position:relative;transform-style:preserve-3d;animation:mkFloat 6s ease-in-out infinite}',
    '@keyframes mkFloat{0%,100%{transform:translateY(-8px)}50%{transform:translateY(10px)}}',
    // 11/22 "멋있게" 2차: 뒤 빛줄기(회전)·후광, 아래 홀로그램 받침(퍼지는 링+빛기둥), 위로 오르는 빛 알갱이
    '.mk-rays{position:absolute;left:50%;top:46%;width:620px;height:620px;margin:-310px 0 0 -310px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(63,208,172,.07) 0deg 3deg,transparent 3deg 22deg);-webkit-mask-image:radial-gradient(closest-side,#000 10%,transparent 55%);mask-image:radial-gradient(closest-side,#000 10%,transparent 55%);animation:mkRays 40s linear infinite;pointer-events:none}',
    '@keyframes mkRays{to{transform:rotate(360deg)}}',
    '.mk-halo{position:absolute;left:50%;top:46%;width:360px;height:360px;margin:-180px 0 0 -180px;border-radius:50%;background:radial-gradient(closest-side,rgba(63,208,172,.2),rgba(31,95,208,.1) 45%,transparent 70%);filter:blur(12px);animation:mkHalo 5s ease-in-out infinite;pointer-events:none}',
    '@keyframes mkHalo{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}',
    '.mk-base{position:absolute;left:50%;bottom:4px;width:340px;height:84px;margin-left:-170px;pointer-events:none}',
    '.mk-base:before{content:"";position:absolute;left:18%;right:18%;top:22%;bottom:22%;border-radius:50%;background:radial-gradient(closest-side,rgba(200,255,240,.95),rgba(63,208,172,.65) 45%,rgba(31,95,208,.18) 80%,transparent);filter:blur(2px);box-shadow:0 0 40px 10px rgba(63,208,172,.35)}',
    '.mk-base i{position:absolute;left:10%;right:10%;top:8%;bottom:8%;border-radius:50%;border:2px solid rgba(110,240,205,.95);box-shadow:0 0 16px rgba(63,208,172,.9),inset 0 0 12px rgba(63,208,172,.5);animation:mkRipple 3s ease-out infinite;opacity:0}',
    '.mk-base i:nth-child(2){animation-delay:1s}.mk-base i:nth-child(3){animation-delay:2s}',
    '@keyframes mkRipple{0%{transform:scale(.45);opacity:1}100%{transform:scale(1.25);opacity:0}}',
    '.mk-beam{position:absolute;left:50%;bottom:36px;width:150px;height:240px;margin-left:-75px;background:linear-gradient(to top,rgba(63,208,172,.45),rgba(63,208,172,.08) 60%,transparent);filter:blur(8px);clip-path:polygon(30% 100%,70% 100%,100% 0,0 0);animation:mkBeam 3.2s ease-in-out infinite;pointer-events:none}',
    '@keyframes mkBeam{0%,100%{opacity:.55}50%{opacity:1}}',
    '.mk-sparks{position:absolute;inset:0;pointer-events:none}',
    '.mk-sparks b{position:absolute;bottom:20%;width:4px;height:4px;border-radius:50%;background:#bff8e8;box-shadow:0 0 8px 2px rgba(63,208,172,.9);opacity:0;animation:mkSpark 4.5s ease-in infinite}',
    '@keyframes mkSpark{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-230px) scale(1.1);opacity:0}}',
    '.mk-cube{width:172px;height:172px;position:relative;transform-style:preserve-3d;animation:mkSpin 16s linear infinite}',
    '@keyframes mkSpin{from{transform:rotateX(-24deg) rotateY(0deg)}to{transform:rotateX(-24deg) rotateY(360deg)}}',
    '.mk-face{position:absolute;inset:0;overflow:hidden;border-radius:14px;background:linear-gradient(150deg,rgba(79,224,189,.95) 0%,rgba(31,170,140,.9) 40%,rgba(10,50,140,.95) 100%);border:2px solid rgba(200,255,240,.9);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 0 40px rgba(255,255,255,.22),inset 0 -18px 30px rgba(0,20,70,.35),0 0 26px rgba(63,208,172,.65),0 0 60px rgba(63,208,172,.25);backface-visibility:hidden}',
    '.mk-face:after{content:"";position:absolute;inset:-40%;background:linear-gradient(115deg,transparent 40%,rgba(255,255,255,.38) 50%,transparent 60%);animation:mkSheen 5s ease-in-out infinite}',
    '@keyframes mkSheen{0%,55%{transform:translateX(-60%)}85%,100%{transform:translateX(60%)}}',
    '.mk-face img{position:relative;z-index:1;width:58%;height:auto;filter:drop-shadow(0 0 10px rgba(255,255,255,.45)) drop-shadow(0 4px 10px rgba(0,30,80,.35))}',
    '.mk-face.f1{transform:translateZ(86px)}.mk-face.f2{transform:rotateY(180deg) translateZ(86px)}.mk-face.f3{transform:rotateY(90deg) translateZ(86px)}',
    '.mk-face.f4{transform:rotateY(-90deg) translateZ(86px)}.mk-face.f5{transform:rotateX(90deg) translateZ(86px)}.mk-face.f6{transform:rotateX(-90deg) translateZ(86px)}',
    '.mk-cube-glow{position:absolute;left:50%;bottom:6px;width:210px;height:38px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(63,208,172,.6),transparent);filter:blur(7px);animation:mkGlow 6s ease-in-out infinite}',
    '.mk-ai:after{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:48px 48px;-webkit-mask-image:radial-gradient(ellipse 60% 55% at 50% 70%,#000,transparent);mask-image:radial-gradient(ellipse 60% 55% at 50% 70%,#000,transparent);pointer-events:none}',
    '.mk-ai>*{position:relative;z-index:1}',
    '@keyframes mkGlow{0%,100%{opacity:.85;transform:translateX(-50%) scale(1)}50%{opacity:.5;transform:translateX(-50%) scale(.82)}}',
    '.mk-flow{animation:mkFlow 2.8s linear infinite}',
    '@keyframes mkFlow{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}',
    '@media (max-width:760px){.mk-ai{padding:80px 16px 96px}.mk-hub{grid-template-columns:1fr 1fr;gap:12px;margin-top:40px}.mk-hub-lines{display:none}',
    '.mk-cube-wrap{grid-column:1/3;grid-row:1;height:220px}.mk-cube{width:120px;height:120px}',
    '.mk-face.f1{transform:translateZ(60px)}.mk-face.f2{transform:rotateY(180deg) translateZ(60px)}.mk-face.f3{transform:rotateY(90deg) translateZ(60px)}.mk-face.f4{transform:rotateY(-90deg) translateZ(60px)}.mk-face.f5{transform:rotateX(90deg) translateZ(60px)}.mk-face.f6{transform:rotateX(-90deg) translateZ(60px)}',
    '.mk-hub-col{gap:10px}.mk-hub-col.l,.mk-hub-col.r{align-items:stretch}.mk-hub-col .mk-node:nth-child(2){margin:0!important}.mk-node{font-size:13.5px;gap:9px;padding:10px;white-space:normal;word-break:keep-all;text-align:left}}'
  ].join('\n');

  function drawHubLines(hub) {
    var svg = hub.querySelector('.mk-hub-lines');
    if (!svg || getComputedStyle(svg).display === 'none') return;
    var hb = hub.getBoundingClientRect();
    var cube = hub.querySelector('.mk-cube-wrap').getBoundingClientRect();
    var cx = cube.left + cube.width / 2 - hb.left, cy = cube.top + cube.height / 2 - hb.top;
    var out = '<defs><linearGradient id="mkLineG" x1="0" x2="1"><stop offset="0" stop-color="#3fd0ac" stop-opacity="0"/><stop offset="1" stop-color="#3fd0ac"/></linearGradient></defs>';
    hub.querySelectorAll('.mk-node').forEach(function (n, i) {
      var r = n.getBoundingClientRect(), left = n.closest('.mk-hub-col').classList.contains('l');
      var nx = (left ? r.right : r.left) - hb.left, ny = r.top + r.height / 2 - hb.top;
      var ex = cx + (left ? -62 : 62), ey = cy + (ny - cy) * 0.25;
      var mx = (nx + ex) / 2;
      // 왼쪽은 기능 → 박스, 오른쪽은 박스 → 기능 방향으로 빛이 흐름
      var d = left ? 'M' + nx + ' ' + ny + ' C' + mx + ' ' + ny + ' ' + mx + ' ' + ey + ' ' + ex + ' ' + ey
                   : 'M' + ex + ' ' + ey + ' C' + mx + ' ' + ey + ' ' + mx + ' ' + ny + ' ' + nx + ' ' + ny;
      out += '<path d="' + d + '" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="1.5"/>';
      out += '<path class="mk-flow" d="' + d + '" pathLength="100" fill="none" stroke="#3fd0ac" stroke-width="2" stroke-linecap="round" stroke-dasharray="14 86" style="animation-delay:' + (i * 0.35) + 's;filter:drop-shadow(0 0 4px #3fd0ac)"/>';
    });
    svg.innerHTML = out;
  }

  function insertAiBlock() {
    if (document.querySelector('.mk-ai')) return;
    var cps = document.querySelector('[data-framer-name="Card-P-S"]');
    if (!cps || !cps.parentElement) return;
    if (!document.getElementById('mk-ai-css')) {
      var st = document.createElement('style'); st.id = 'mk-ai-css'; st.textContent = AI_CSS; document.head.appendChild(st);
    }
    var d = document.createElement('section');
    d.className = 'mk-ai';
    d.style.order = '2';
    d.innerHTML =
      '<div class="mk-ai-eyebrow">메이크노브는 순서를 바꿨습니다</div>' +
      '<h2 class="mk-ai-word">MAKENOV AI</h2>' +
      '<div class="mk-ai-sub">베트남 시장조사와 바이어 반응 확인을 먼저 합니다.<br>진출은 그 결과를 보고 결정하시면 됩니다.</div>' +
      '<div class="mk-hub"><svg class="mk-hub-lines"></svg>' +
        '<div class="mk-hub-col l">' +
          '<div class="mk-node"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg></i>마켓리서치</div>' +
          '<div class="mk-node"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.6 2.6 14.4 0 17M12 3.5c-2.6 2.6-2.6 14.4 0 17"/></svg></i>영업자료 현지화</div>' +
          '<div class="mk-node"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V11M10 19V6M16 19v-9M22 19H2"/></svg></i>시장 적합도 평가</div>' +
        '</div>' +
        '<div class="mk-cube-wrap"><div class="mk-rays"></div><div class="mk-halo"></div><div class="mk-beam"></div><div class="mk-base"><i></i><i></i><i></i></div>' +
          '<div class="mk-sparks">' + [12, 22, 31, 40, 47, 55, 62, 70, 79, 88].map(function (x, k) { return '<b style="left:' + x + '%;animation-delay:' + (k * 0.45).toFixed(2) + 's"></b>'; }).join('') + '</div>' +
          '<div class="mk-float"><div class="mk-cube">' +
          [1, 2, 3, 4, 5, 6].map(function (k) { return '<div class="mk-face f' + k + '"><img src="/_mk/m-white.png" alt=""></div>'; }).join('') +
        '</div></div><div class="mk-cube-glow"></div></div>' +
        '<div class="mk-hub-col r">' +
          '<div class="mk-node"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/></svg></i>바이어 아웃바운드</div>' +
          '<div class="mk-node"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6l2-8z"/></svg></i>바이어 인바운드</div>' +
          '<div class="mk-node"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.8a3.4 3.4 0 010 6.4M18 14.6c2 .8 3.2 2.6 3.6 5.4"/></svg></i>CRM</div>' +
        '</div>' +
      '</div>';
    // 위치: 솔루션 섹션(MAKENOV SOLUTIONS) 바로 다음 (사용자 지시 11/21: 솔루션이 AI 블록 위)
    var badge = Array.prototype.find.call(document.querySelectorAll('p'), function (p) { return p.textContent.trim() === 'MAKENOV SOLUTIONS'; });
    var sol = badge;
    while (sol && sol.parentElement !== cps.parentElement) sol = sol.parentElement;
    var after = sol || cps;
    after.parentElement.insertBefore(d, after.nextSibling);
    var hub = d.querySelector('.mk-hub');
    var redraw = function () { drawHubLines(hub); };
    setTimeout(redraw, 50); setTimeout(redraw, 1200);
    window.addEventListener('resize', redraw);
    if (window.ResizeObserver) new ResizeObserver(redraw).observe(hub);
  }

  // 솔루션 섹션 뒤: biz.makenov.com 섹션 5개(iframe)
  // 11/22 메인 흐름 재구성: 히어로 → 로고 띠 → 문제·솔루션·MAKENOV AI → 무한 리본(작동 방식)
  //   → biz(인바운드 그래프·비교표·사례·인터뷰) → 메이크노브 소식 → 자주 묻는 질문 → CTA·푸터
  var ORDER_CSS = ['framer-17mvusf', 'framer-15ly46m', 'framer-snq1os', 'framer-1hbiqfw', 'framer-1m9tt1e', 'framer-1q9t115', 'framer-1cvtrda', 'framer-13mkp3h', 'mk-human', 'framer-1eibjx8', 'mk-biz', 'framer-zq2z5l', 'mk-faq', 'framer-dvl7ij']
    .map(function (c, i) { return '.framer-O9Wp2>.' + c + '{order:' + (i + 1) + '}'; }).join('') +
    // 11/22 겹침 수정: Step 01(.framer-1m9tt1e)이 sticky(z-index 1)라 페이지 끝까지 화면 위에 붙어 있어,
    // 그 아래 섹션들이 Step 01 밑으로 깔려 보였음 → 단계 묶음 다음 섹션들을 위 층(z-index 3)으로, 배경은 불투명하게
    '.framer-O9Wp2>.mk-human,.framer-O9Wp2>.framer-1eibjx8,.framer-O9Wp2>.mk-biz,.framer-O9Wp2>.framer-zq2z5l,.framer-O9Wp2>.mk-faq,.framer-O9Wp2>.framer-dvl7ij{position:relative;z-index:3}' +
    '.framer-O9Wp2>.mk-biz,.framer-O9Wp2>.mk-faq{background:#fff}' +
    // 11/22: 마지막 CTA(.framer-dvl7ij)의 파란 그라데이션이 위로 넘쳐 FAQ를 덮음 → CTA는 한 층 아래(2)
    '.framer-O9Wp2>.framer-dvl7ij{z-index:2!important}' +
    // 11/22 무한 리본 카드 3장이 너무 작다(사용자) → 위치는 두고 크기만 1.5배 (scale 속성이라 Framer transform과 안 겹침)
    '.framer-1eibjx8 .framer-13l1xqf,.framer-1eibjx8 .framer-1xqtx6b,.framer-1eibjx8 .framer-1wtk5ar{scale:1.35;transform-origin:center bottom;z-index:5}' +
    // 11/25 "이거 가리자나": 확대한 CRM 카드와 AI 카드가 겹쳐서 서로 떨어뜨림
    // 11/25 "모션 레퍼 페이지랑 완전 같네": 리캐치 모션(단어 블러 등장·카드 페이드업)을 끄고 다른 모션으로
    '.framer-1eibjx8 .framer-14cpnfw span{opacity:1!important;filter:none!important;transform:none!important}' +
    '.framer-1eibjx8 .framer-14cpnfw p{clip-path:inset(0 100% 0 0);transform:translateX(-14px);transition:clip-path 1.1s cubic-bezier(.65,0,.35,1),transform 1.1s cubic-bezier(.65,0,.35,1)}' +
    '.framer-1eibjx8 .framer-14cpnfw p:nth-of-type(2){transition-delay:.25s}.framer-1eibjx8 .framer-14cpnfw p:nth-of-type(3){transition-delay:.5s}' +
    '.mk-rib-on .framer-14cpnfw p{clip-path:inset(0 0 0 0);transform:none}' +
    '.framer-1eibjx8 .framer-13l1xqf,.framer-1eibjx8 .framer-1xqtx6b,.framer-1eibjx8 .framer-1wtk5ar{opacity:0!important;transform:perspective(900px) rotateX(55deg) translateY(30px)!important;transition:opacity .7s,transform .9s cubic-bezier(.2,.9,.3,1.2)!important}' +
    '.mk-rib-on .framer-13l1xqf,.mk-rib-on .framer-1xqtx6b,.mk-rib-on .framer-1wtk5ar{opacity:1!important;transform:perspective(900px) rotateX(0) translateY(0)!important;animation:mkCardFloat 5s ease-in-out 1.2s infinite}' +
    '.mk-rib-on .framer-1xqtx6b{transition-delay:.25s!important;animation-delay:1.6s}.mk-rib-on .framer-1wtk5ar{transition-delay:.5s!important;animation-delay:2s}' +
    '@keyframes mkCardFloat{0%,100%{transform:perspective(900px) translateY(0)}50%{transform:perspective(900px) translateY(-10px)}}' +
    '.framer-1eibjx8 .svgContainer svg{animation:mkRibbonPulse 4s ease-in-out infinite}' +
    '@keyframes mkRibbonPulse{0%,100%{filter:hue-rotate(-53deg) brightness(1)}50%{filter:hue-rotate(-53deg) brightness(1.45) drop-shadow(0 0 10px rgba(63,208,172,.55))}}' +
    // 11/25 사용자 "삭제": 메이크노브 소식 섹션(.framer-zq2z5l) 숨김
    '.framer-O9Wp2>.framer-zq2z5l{display:none!important}' +
    '.framer-1eibjx8 .framer-1xqtx6b{translate:-70px 0}.framer-1eibjx8 .framer-1wtk5ar{translate:70px 60px;z-index:6}';

  function frame(cls, src, title, after) {
    var f = document.createElement('iframe');
    f.className = cls; f.src = src; f.title = title;
    f.setAttribute('scrolling', 'no');
    f.style.cssText = 'display:block;width:100%;height:1200px;border:0;background:#fff;flex:none';
    after.parentElement.insertBefore(f, after.nextSibling);
    return f;
  }
  function insertBiz() {
    if (document.querySelector('.mk-biz')) return;
    var cps = document.querySelector('[data-framer-name="Card-P-S"]');
    var sec = cps && cps.closest('[data-framer-name="Section 1"]');
    if (!sec || !sec.parentElement) return;
    if (!document.getElementById('mk-order-css')) {
      var st = document.createElement('style'); st.id = 'mk-order-css'; st.textContent = ORDER_CSS; document.head.appendChild(st);
    }
    var biz = frame('mk-biz', '/_mk/biz/sections.html', '메이크노브 소개', sec);
    frame('mk-faq', '/_mk/biz/faq.html', '자주 묻는 질문', biz);
    insertHuman(sec);
  }

  // 11/22 HUMAN 섹션: 기술 소개(Step 01~03) 다음, AI가 못 하는 일은 사람(팀)이 한다
  var HUMAN_CSS = [
    '.mk-human{position:relative;z-index:2;width:100%;box-sizing:border-box;background:#fff;padding:140px 24px;font-family:"Pretendard","Pretendard Variable",-apple-system,sans-serif;letter-spacing:-.03em}',
    '.mk-human-in{max-width:1120px;margin:0 auto}',
    '.mk-human-eye{display:inline-block;padding:6px 12px;border-radius:8px;background:rgba(63,208,172,.12);color:#1e9f80;font-size:13px;font-weight:700;letter-spacing:.02em}',
    '.mk-human h2{margin:18px 0 0;font-size:clamp(30px,4.2vw,52px);line-height:1.3;font-weight:700;color:#111}',
    '.mk-human h2 em{font-style:normal;color:#1fb08c}',
    '.mk-human-sub{margin-top:18px;font-size:clamp(16px,1.6vw,19px);line-height:1.6;color:#6b7078;font-weight:500}',
    '.mk-human-grid{margin-top:56px;display:grid;grid-template-columns:repeat(4,1fr);gap:20px}',
    '.mk-hc{border-radius:20px;overflow:hidden;background:#f5f7f9}',
    '.mk-hc-img{aspect-ratio:4/3;background-size:cover;background-position:center;filter:saturate(.9)}',
    '.mk-hc-body{padding:22px 22px 26px}',
    '.mk-hc-tag{font-size:12px;font-weight:700;color:#1fb08c;letter-spacing:.04em}',
    '.mk-hc h3{margin:8px 0 0;font-size:20px;font-weight:700;color:#111}',
    '.mk-hc p{margin:10px 0 0;font-size:15px;line-height:1.6;color:#6b7078;font-weight:500}',
    '@media (max-width:900px){.mk-human{padding:90px 20px}.mk-human-grid{grid-template-columns:1fr 1fr;gap:14px}.mk-hc h3{font-size:17px}.mk-hc p{font-size:14px}}',
    '@media (max-width:520px){.mk-human-grid{grid-template-columns:1fr}}'
  ].join('\n');
  var HUMAN = [
    ['VERIFY', '현지 바이어 확인', '베트남 현지 팀이 바이어에게 직접 연락하고 방문해, 실제로 유통하는 회사인지 확인합니다.', 'human-booths'],
    ['NEGOTIATE', '통역과 조건 조율', '미팅마다 통역을 붙이고, 단가·MOQ·유통 조건을 우리 기업 편에서 함께 조율합니다.', 'human-meeting'],
    ['CARE', '전담 베트남 마케터', '기업마다 전담 마케터가 붙어 바이어와 우리 기업 양쪽을 끝까지 챙깁니다.', 'human-seminar'],
    ['ON-SITE', '현장 동행', '호치민 KFESTA 같은 현지 상담회에서 바이어를 직접 만나도록 동행합니다.', 'human-venue']
  ];
  function insertHuman(sec) {
    if (document.querySelector('.mk-human')) return;
    if (!document.getElementById('mk-human-css')) {
      var st = document.createElement('style'); st.id = 'mk-human-css'; st.textContent = HUMAN_CSS; document.head.appendChild(st);
    }
    var s = document.createElement('section');
    s.className = 'mk-human';
    s.innerHTML = '<div class="mk-human-in"><span class="mk-human-eye">HUMAN TOUCH</span>' +
      '<h2>AI가 할 수 없는 일은<br><em>메이크노브 팀</em>이 합니다</h2>' +
      '<div class="mk-human-sub">데이터로 찾은 가능성을 실제 거래로 잇는 건 결국 사람입니다.<br>베트남 현지 팀이 바이어를 만나고, 확인하고, 끝까지 챙깁니다.</div>' +
      '<div class="mk-human-grid">' + HUMAN.map(function (h) {
        return '<div class="mk-hc"><div class="mk-hc-img" style="background-image:url(/_mk/img/' + h[3] + '.webp)"></div>' +
          '<div class="mk-hc-body"><div class="mk-hc-tag">' + h[0] + '</div><h3>' + h[1] + '</h3><p>' + h[2] + '</p></div></div>';
      }).join('') + '</div></div>';
    sec.parentElement.appendChild(s);
  }
  window.addEventListener('message', function (e) {
    if (!e.data || !e.data.mkBizHeight) return;
    Array.prototype.forEach.call(document.querySelectorAll('.mk-biz,.mk-faq'), function (f) {
      if (f.contentWindow === e.source) f.style.height = e.data.mkBizHeight + 'px';
    });
  });

  var tries = 0;
  var timer = setInterval(function () { apply(); if (++tries > 120) clearInterval(timer); }, 500);
  if (window.MutationObserver) new MutationObserver(apply).observe(document.documentElement, { childList: true, subtree: true });
})();
