// 새로고침 때 리캐치 원본 화면이 잠깐 보이는 문제 (11/22 사용자: "새로고침하면 리캐치꺼 다 남아있다")
// <head>의 #mk-veil 스타일이 페이지를 가려 두고, 메이크노브로 바꾸는 작업이 끝나면 여기서 걷어낸다.
// 기준: 히어로 문구가 메이크노브 것으로 바뀌고 + 단계 섹션이 들어가고 + (데스크톱이면) 헤더 메뉴가 바뀜. 최대 3.5초 뒤엔 무조건 연다.
(function () {
  var start = Date.now();
  function ready() {
    var hero = document.querySelector('.framer-17mvusf');
    var heroOk = hero && hero.textContent.indexOf('베트남 바이어의 반응으로') >= 0 && hero.textContent.indexOf('지금 우리가 찾는') < 0;
    var steps = !!document.querySelector('.mk-steps');
    var nav = innerWidth < 1000 || !!document.querySelector('.mk-nav');
    return heroOk && steps && nav;
  }
  function lift() {
    var v = document.getElementById('mk-veil');
    if (!v) return;
    document.body.style.transition = 'opacity .35s ease';
    v.remove();
    document.body.style.opacity = '1';
  }
  (function loop() {
    if (ready() || Date.now() - start > 3500) { setTimeout(lift, 120); return; }
    requestAnimationFrame(loop);
  })();
})();
