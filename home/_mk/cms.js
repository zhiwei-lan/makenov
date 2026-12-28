// 새 홈페이지 ↔ makenov.com 관리자 연결 (12/22 사장님 "싹다 붙이라")
// - 관리자 '새 홈페이지' 탭에서 고친 내용 = settings 테이블 key 'home2' 한 줄
//   { faq: { ai:[[질문,답]...], inbound:[...], meeting:[...] }, cards: { slug: '사진 위 문구' } }
// - 비어 있는 칸은 사이트에 적힌 기본 문구를 그대로 쓴다
// - 상담 신청·소개서 폼은 maker_leads 테이블로 들어간다(form.js mkSendLead)
(function () {
  var API = 'https://makenov.com/', KEY = 'c588966176574f36d29d4dc71fed1485bb1626adc5f794ff5e1409da69815080';
  var H = { apikey: KEY, Authorization: 'Bearer ' + KEY };
  var q = [], done = false, CK = 'mk_cms_home2';
  window.mkCmsThen = function (fn) { if (done) fn(); else q.push(fn); };
  function apply(o) {
    window.MK_CMS = o = o || {};
    var C = window.MK_CARD, k;
    if (o.cards && C) for (k in o.cards) if (C[k] && o.cards[k]) C[k].q = o.cards[k];
  }
  function fin(o) {
    if (done) return; done = true; apply(o);
    q.forEach(function (f) { try { f(); } catch (e) { console.error(e); } }); q = [];
  }
  var cache = null; try { cache = JSON.parse(localStorage.getItem(CK) || 'null'); } catch (e) {}
  fetch(API + 'rest/v1/settings?key=eq.home2&select=value', { headers: H }).then(function (r) { return r.json(); }).then(function (rows) {
    var v = (rows && rows[0] && rows[0].value) || {};
    try { localStorage.setItem(CK, JSON.stringify(v)); } catch (e) {}
    fin(v);
  }).catch(function () { fin(cache); });
  setTimeout(function () { fin(cache); }, 2500); // 서버가 늦으면 마지막으로 받은 내용(없으면 기본 문구)으로 그린다

  // 폼 접수 → 관리자 '새 홈페이지 > 상담 접수'
  window.mkSendLead = function (row) {
    return fetch(API + 'rest/v1/maker_leads', {
      method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json', Prefer: 'return=minimal' }, H), body: JSON.stringify(row)
    }).then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); });
  };
})();
