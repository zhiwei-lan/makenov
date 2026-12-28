/* ============================================================
   MAKENOV — Supabase 백엔드
   config.js 에 URL/키가 채워져 있을 때만 동작하며, store.js(localStorage)의
   Store / Admin / MkImg 를 같은 인터페이스로 덮어씁니다.

   설계 원칙: 렌더 코드는 동기(MK_PRODUCTS 전역 배열)로 짜여 있으므로
   부팅 시 콘텐츠를 한 번에 받아 전역 배열을 채운 뒤 렌더한다.
   쓰기(문의·관심제품·관리자 CRUD)만 async 로 바뀐다.
   ============================================================ */
if (typeof MK_BACKEND !== 'undefined' && MK_BACKEND === 'supabase') {

/* ---------- 세션 저장소: 서브도메인 간 공유 ----------
   vn/kr/en.makenov.com 은 서로 다른 origin 이라 localStorage 가 안 넘어간다.
   언어를 바꿀 때마다 로그인이 풀리지 않도록, 세션을 `.makenov.com` 쿠키에도 같이 둔다.
   읽을 땐 쿠키(다른 호스트에서 로그인한 것) 우선, 없으면 localStorage.
   로컬(localhost 등)에서는 그냥 localStorage 만 쓴다. 쿠키 4KB 한도를 넘는 값은 쿠키에 안 넣는다. */
const MK_COOKIE_DOMAIN = /(^|\.)makenov\.com$/.test(location.hostname) ? '.makenov.com' : null;
const mkSessionStorage = {
  _ck(name){
    const parts = document.cookie ? document.cookie.split('; ') : [];
    for(let i = 0; i < parts.length; i++){
      const eq = parts[i].indexOf('=');
      if(eq > 0 && parts[i].slice(0, eq) === name) return decodeURIComponent(parts[i].slice(eq + 1));
    }
    return null;
  },
  getItem(k){
    if(MK_COOKIE_DOMAIN){ const v = this._ck(k); if(v != null) return v; }
    try{ return localStorage.getItem(k); }catch(e){ return null; }
  },
  setItem(k, v){
    try{ localStorage.setItem(k, v); }catch(e){}
    if(MK_COOKIE_DOMAIN){
      const enc = encodeURIComponent(v);
      if(enc.length < 3900){
        document.cookie = k + '=' + enc + '; Domain=' + MK_COOKIE_DOMAIN + '; Path=/; Max-Age=2592000; Secure; SameSite=Lax';
      }
    }
  },
  removeItem(k){
    try{ localStorage.removeItem(k); }catch(e){}
    if(MK_COOKIE_DOMAIN){
      document.cookie = k + '=; Domain=' + MK_COOKIE_DOMAIN + '; Path=/; Max-Age=0; Secure; SameSite=Lax';
    }
  },
};
const SB = supabase.createClient(MK_SUPABASE_URL, MK_SUPABASE_ANON, {
  auth: { persistSession: true, autoRefreshToken: true, storage: mkSessionStorage },
});
window.SB = SB;

/* ---------- 부팅: 세션 + 콘텐츠 로드 ---------- */
const MkData = {
  session: null,
  profile: null,
  admin: false,
  termsLoaded: false,   // 인증 유통 파트너일 때만 true

  async boot(){
    const { data:{ session } } = await SB.auth.getSession();
    this.session = session;

    if(session){
      const [{ data:prof }, { data:adm }] = await Promise.all([
        SB.from('profiles').select('*').eq('id', session.user.id).maybeSingle(),
        SB.from('admins').select('user_id').eq('user_id', session.user.id).maybeSingle(),
      ]);
      this.profile = prof || null;
      this.admin   = !!adm;
      /* 다음 페이지의 첫 헤더 렌더가 쓸 힌트 (sessionHint 참고) */
      try{ mkSessionStorage.setItem('mk_ui_auth', JSON.stringify({
        email: session.user.email, name: (prof && prof.contact_name) || '' })); }catch(e){}
    }else{
      try{ mkSessionStorage.removeItem('mk_ui_auth'); }catch(e){}
    }
    await this.loadContent();
  },

  /* 공개 콘텐츠를 전역 배열에 그대로 채운다 (기존 렌더 코드가 그대로 동작하도록) */
  async loadContent(){
    /* 제품 published 필터 — 공개 화면은 항상 노출 제품만.
       관리자 화면(/admin/)에서 관리자로 로그인했을 때만 숨김 제품까지 받는다.
       (세션 쿠키가 서브도메인 전역이라, 관리자가 공개 사이트를 볼 때도 일반 방문자와 같은 목록을 봐야 한다) */
    const adminView = this.admin && /\/admin(\/|$)/.test(location.pathname);
    let prq = SB.from('products').select('*');
    if(!adminView) prq = prq.eq('published', true);
    /* 아래 6개는 예전엔 하나씩 순서대로 기다렸다(요청당 0.4초 × 6 = 화면이 한참 뒤에 바뀜, 2026-09-18).
       요청은 지금 한꺼번에 출발시키고, 결과를 '적용'하는 순서만 종전대로 둔다(copy 가 마지막).
       Promise.resolve(thenable) 은 즉시 then 을 불러 요청을 시작한다. 실패는 각 자리에서 종전처럼 무시. */
    const later = q => Promise.resolve(q).catch(e => ({ error: e, data: null }));
    const pTm = later(SB.from('product_terms').select('*'));
    const pFq = later(SB.from('faqs').select('*').order('sort'));
    const pNt = later(SB.from('notices').select('*').eq('published', true).order('date',{ascending:false}));
    const pSt = later(SB.from('settings').select('*').eq('key', 'site').maybeSingle());
    const pSe = later(SB.from('settings').select('*').eq('key', 'seo').maybeSingle());
    const pCp = later(SB.from('settings').select('*').eq('key', 'copy').maybeSingle());

    /* 칼럼 본문은 목록에 필요 없다 — 이미지가 base64 로 박힌 글 때문에 본문 합이 10MB 가 되어
       모든 페이지 부팅이 1분 가까이 멈췄다(2026-09-30). 목록은 본문 대신 읽기 시간(read_min)만 받고,
       본문은 칼럼 상세를 다시 그려야 할 때 그 글 하나만 받는다. 관리자 화면은 편집하려면 본문이 필요하다. */
    const colSel = adminView ? '*' : 'id,cat,title,excerpt,img,date,slug,seo_title,seo_desc,read_min';
    const colId = window.MK_CID || (/\/column\.html$/.test(location.pathname) ? new URLSearchParams(location.search).get('id') : null);
    const needBody = !adminView && colId && (!window.MK_CID
      || (document.documentElement.getAttribute('lang') || 'vi').toLowerCase() !== (typeof MK_LANG !== 'undefined' ? MK_LANG : 'vi'));
    const pBody = needBody ? later(SB.from('columns_post').select('id,body').eq('id', colId).maybeSingle()) : null;
    const [co, pr, cl, he] = await Promise.all([
      SB.from('companies').select('*').order('sort'),
      prq.order('created_at', {ascending:false}),
      SB.from('columns_post').select(colSel).eq('published', true).order('date', {ascending:false}),
      SB.from('hero_slides').select('*').eq('active', true).order('sort'),
    ]);
    if(co.error || pr.error) { console.error('MAKENOV 콘텐츠 로드 실패', co.error || pr.error); return; }

    /* ★ 거래 조건은 별도 테이블. RLS 때문에 인증 유통 파트너가 아니면 0건이 돌아온다.
       즉 미인증 사용자에게는 가격이 애초에 전송되지 않는다. */
    const tm = await pTm;
    const terms = {};
    (tm.data || []).forEach(t => terms[t.product_id] = t);
    this.termsLoaded = (tm.data || []).length > 0;

    /* 표식만 넣는다 — 화면 문구는 lockVal()이 언어에 맞춰 만든다 (i18n.js) */
    const LOCKED = MK_LOCKED;

    MK_COMPANIES.length = 0;
    (co.data||[]).forEach(c => MK_COMPANIES.push({
      id:c.id, brand:c.brand, cat:c.cat, name:c.name, tagline:c.tagline, intro:c.intro,
      location:c.location, since:c.since, staff:c.staff, export:c.export, brn:c.brn,
      ceo:c.ceo, tel:c.tel, site:c.site, certs:c.certs||[], moqPolicy:c.moq_policy,
      logo:c.logo, cover:c.cover, sort:c.sort,
      cardVerifiedAt:c.card_verified_at||null,   // 담당자 명함 확인 배지 (운영팀이 Api\Cards::verify 로 준다)
    }));

    MK_PRODUCTS.length = 0;
    (pr.data||[]).forEach(p => {
      const t = terms[p.id] || {};
      MK_PRODUCTS.push({
        id:p.id, companyId:p.company_id, cat:p.cat, brand:p.brand, origin:p.origin,
        name:p.name, tagline:p.tagline, brandStory:p.brand_story,
        hook:(p.hook && typeof p.hook==='object') ? p.hook : null,   // 상세 상단 후킹 제목·서브 카피 {title,sub}
        img:p.img, gallery:p.gallery||[], video:p.video||'', catalog:p.catalog||'', detail:p.detail||[],
        dist:(p.dist && typeof p.dist==='object') ? p.dist : null,   // 제품별 유통 파트너 섹션 (null=공통)
        inquiries:p.inquiries||0, views:p.views||0, wish:p.wish_count||0,
        featured:!!p.featured, isNew:!!p.is_new, createdAt:String(p.created_at||'').slice(0,10),
        negotiable:!!p.negotiable,
        published: p.published == null ? true : !!Number(p.published),   // 없으면 노출(구 행 호환)
        price:t.price ?? LOCKED, moq:t.moq ?? LOCKED, lead:t.lead ?? LOCKED, terms:t.terms ?? LOCKED,
      });
    });

    MK_COLUMNS.length = 0;
    (cl.data||[]).forEach(c => MK_COLUMNS.push({
      id:c.id, cat:c.cat, title:c.title, excerpt:c.excerpt, body:c.body,
      img:c.img, date:String(c.date||'').slice(0,10),
      slug:c.slug||'', seoTitle:c.seo_title||'', seoDesc:c.seo_desc||'', readMin:c.read_min||null,
    }));
    if(pBody){
      const one = await pBody;
      const cc = one && one.data && MK_COLUMNS.find(x => x.id === one.data.id);
      if(cc) cc.body = one.data.body;
    }

    /* FAQ — 06_faq_seo.sql 미적용이면 테이블이 없으므로 시드(data.js)를 그대로 둔다 */
    try{
      const fq = await pFq;
      /* 빈 테이블이면 시드 유지. 공지와 같은 이유(CI4 이관 누락) */
      if(!fq.error && fq.data && fq.data.length && typeof MK_FAQ !== 'undefined'){
        MK_FAQ.length = 0;
        fq.data.forEach(f => MK_FAQ.push({
          id:f.id, page:f.page||'home', q:f.q, a:f.a,
          sort:f.sort||0, published:!!f.published,
        }));
      }
    }catch(e){}

    /* 공지사항. 테이블이 없거나(에러) 비어 있으면 시드(data.js)를 그대로 둔다.
       CI4 이관 때 행이 안 넘어와 빈 테이블이 조회에 성공하면서,
       먼저 그려진 시드 공지를 지워 공지가 깜빨이다 사라졌다(2026-08-17). */
    try{
      const nt = await pNt;
      if(!nt.error && nt.data && nt.data.length && typeof MK_NOTICES !== 'undefined'){
        MK_NOTICES.length = 0;
        nt.data.forEach(n => MK_NOTICES.push({
          id:n.id, title:n.title, body:n.body,
          date:String(n.date||'').slice(0,10), published:!!n.published,
          cat:n.cat||'notice', pinned:!!n.pinned,
        }));
      }
    }catch(e){}

    /* 사이트 설정 — 07_settings.sql 미적용이면 시드(data.js) 값을 그대로 쓴다 */
    try{
      const st = await pSt;
      if(!st.error && st.data && st.data.value && typeof MK_SETTINGS !== 'undefined'){
        Object.assign(MK_SETTINGS, st.data.value);
      }
    }catch(e){}

    if(he.data && he.data.length){
      MK_HERO.length = 0;
      he.data.forEach(h => MK_HERO.push({
        art:h.art, link:h.link, kicker:h.kicker, title:h.title, sub:h.sub,
      }));
    }

    /* SEO 설정 — 관리자 > SEO 탭에서 고친 값.
       화면에는 영향이 없고, `node build.js` 가 이 값을 읽어 각 페이지 head 에 심는다.
       관리자 화면에서 지금 값을 보여줘야 하므로 여기서 함께 받아 둔다. */
    try{
      const se = await pSe;
      if(!se.error && se.data && se.data.value) window.MK_SEO = se.data.value;
    }catch(e){}

    /* 관리자에서 고친 문구 — 원본 객체(I18N·AB·MKC·MK_MAKER·MK_HERO·MK_SETTINGS)에 덮어쓴다.
       ⚠ 반드시 맨 마지막이어야 한다. 앞서 채운 값 위에 덮어야 오버라이드가 이긴다.
          예전엔 히어로보다 먼저 적용해서, 히어로 문구를 고쳐도 곧바로 DB 값에 덮여 사라졌다. */
    try{
      const cp = await pCp;
      if(!cp.error && cp.data && cp.data.value){
        window.MK_COPY_OVERRIDE = cp.data.value;
        if(typeof mkApplyCopy === 'function') mkApplyCopy(cp.data.value);
      }
    }catch(e){}
  },
};
window.MkData = MkData;

/* 세션이 갱신·교체되면(토큰 회전, 다른 탭 로그인/로그아웃 포함) 캐시를 따라간다.
   부팅 때 잡아둔 세션을 계속 쓰면 실제 토큰 주인과 buyer_id 가 어긋나
   문의·관심제품 저장이 RLS 403 에 걸린다 (2026-08-26 문의 실패 원인 ②). */
/* ⚠️ 2026-09-30 이 콜백은 Supabase 인증 잠금(lock) 안에서 불린다. 여기서 SB.from()을 await 하면
   그 요청이 같은 잠금을 기다려 교착(deadlock)된다 → 로그인 상태에서 부팅이 Store.loadCart 에서 멈춰
   홈 방문 일정 카드 등이 안 그려졌다. 조회는 setTimeout 으로 잠금 밖에서 한다(Supabase 권장 방식). */
SB.auth.onAuthStateChange((event, session) => {
  const prev = MkData.session && MkData.session.user && MkData.session.user.id;
  MkData.session = session;
  const now = session && session.user && session.user.id;
  if(!session){ MkData.profile = null; MkData.admin = false; return; }
  if(now && now !== prev){
    setTimeout(async () => {
      try{
        const [{ data:prof }, { data:adm }] = await Promise.all([
          SB.from('profiles').select('*').eq('id', now).maybeSingle(),
          SB.from('admins').select('user_id').eq('user_id', now).maybeSingle(),
        ]);
        MkData.profile = prof || null;
        MkData.admin   = !!adm;
      }catch(e){ console.warn('auth change reload', e); }
    }, 0);
  }
});

/* ---------- Store 치환 ---------- */
const _cartMem = { list:null };

Object.assign(Store, {
  /* ---------- 첫 렌더용 세션 힌트 (동기) ----------
     boot()가 끝나기 전에 헤더를 그리면 비로그인으로 보였다가 로그인으로 바뀌어
     페이지를 옮길 때마다 깜빡였다. Supabase가 localStorage에 저장한 토큰을
     동기로 읽어 "아마 로그인 상태"를 먼저 그리고, boot 후 실제 상태로 확정한다. */
  sessionHint(){
    if(MkData.session) return this.session();
    try{
      const ref = (MK_SUPABASE_URL.match(/\/\/([^.]+)\./) || [])[1];
      const raw = mkSessionStorage.getItem('sb-' + ref + '-auth-token');
      if(!raw) return null;
      const tok = JSON.parse(raw);
      if(!tok || !tok.user || (tok.expires_at && tok.expires_at * 1000 < Date.now() - 60000)) return null;
      let ui = {}; try{ ui = JSON.parse(mkSessionStorage.getItem('mk_ui_auth')||'{}'); }catch(e){}
      return { email: tok.user.email, contactName: ui.name || '', _hint: true };
    }catch(e){ return null; }
  },

  session(){
    if(!MkData.session) return null;
    const p = MkData.profile || {};
    /* ⚠️ 화면(마이페이지)이 읽는 필드는 여기서 전부 넘겨야 한다.
       phone·regNo·countryName 이 빠져 있어 프로필 화면이 빈칸으로 보였다. */
    return {
      email: MkData.session.user.email,
      company: p.company, address: p.address,
      mst: p.reg_no, regNo: p.reg_no,
      country: p.country,
      countryName: p.country && typeof mkCountry === 'function' ? L(mkCountry(p.country).name) : '',
      status: p.status, verifiedBy: p.verified_by,
      contactName: p.contact_name, position: p.position,
      phone: p.phone, zalo: p.messenger, messengerId: p.messenger,
      tier: p.tier, createdAt: p.created_at, isAdmin: MkData.admin,
      cardVerifiedAt: p.card_verified_at || null,   // 명함 확인 배지 — 마이페이지 명함 상자가 읽는다
    };
  },

  async signup(user){
    const { data, error } = await SB.auth.signUp({
      email: user.email, password: user.password,
    });
    if(error) return { ok:false, err: error.message };
    if(!data.user) return { ok:false, err:'signup_failed' };

    /* 이메일 확인이 켜져 있으면 세션이 없다. 그 경우 로그인 후 프로필이 채워진다. */
    /* DB 컬럼과 1:1 대응 — 여기에 컬럼이 아닌 값을 섞으면 update 가 통째로 실패한다 */
    const patch = {
      country:user.country, company:user.company, address:user.address,
      reg_no:user.mst, verified_by:user.verifiedBy, verify_note:user.status,
      status:'verified', contact_name:user.contactName, position:user.position,
      phone:user.phone,
    };
    if(data.session){
      /* ★ 인증 상태는 서버(Edge Function)가 확정한다.
         클라이언트가 직접 status='verified' 를 쓰면 누구나 자가 승격이 가능하다.
         함수가 아직 배포 전이면 예전 방식으로 되돌아간다(03_lockdown.sql 적용 전까지만 동작). */
      const srv = await this._serverVerify(user.verifyPayload);
      if(!srv.ok){
        console.warn('서버 인증 기록 실패 — 클라이언트 기록으로 대체합니다:', srv.why);
        await SB.from('profiles').update(patch).eq('id', data.user.id);
      }else{
        /* 서버가 못 채우는 담당자 정보만 클라이언트가 채운다 (권한과 무관한 필드) */
        await SB.from('profiles').update({
          contact_name:user.contactName, position:user.position, phone:user.phone,
        }).eq('id', data.user.id);
      }
      await MkData.boot();
      return { ok:true, session:this.session() };
    }
    /* ★ 이메일 확인이 켜져 있으면 여기서 세션이 없다.
       그러면 프로필이 pending 으로 남고, RLS 때문에 문의 등록이 막힌다.
       인증 결과를 보관해 두었다가 첫 로그인 때 반영한다. */
    try{
      localStorage.setItem('mk_pending_profile',
        JSON.stringify({ ...patch, verifyPayload:user.verifyPayload }));
    }catch(e){}
    return { ok:true, needConfirm:true, pending:patch };
  },

  /* 사업자 인증을 서버에서 다시 검증하고, 통과하면 서버 권한으로 프로필을 확정한다.
     JWT 를 실어 보내야 함수가 '누구를 인증할지' 알 수 있다. */
  async _serverVerify(payload){
    if(!payload) return { ok:false, why:'no_payload' };
    const { data:{ session } } = await SB.auth.getSession();
    if(!session) return { ok:false, why:'no_session' };
    try{
      const r = await fetch(MK_SUPABASE_URL.replace(/\/$/,'') + '/functions/v1/verify-business', {
        method:'POST',
        headers:{ 'Content-Type':'application/json',
                  'apikey': MK_SUPABASE_ANON,
                  'Authorization':'Bearer ' + session.access_token },
        body: JSON.stringify(payload),
      });
      if(!r.ok) return { ok:false, why:'fn_http_'+r.status };
      const j = await r.json();
      if(!j.ok) return { ok:false, why:'verify_'+(j.err||'failed') };
      if(!j.profileWritten) return { ok:false, why: j.profileError || 'not_written' };
      return { ok:true };
    }catch(e){ return { ok:false, why:'fn_unreachable' }; }
  },

  /* 보관해 둔 인증 결과를 프로필에 반영 (아직 pending 인 경우에만) */
  async _flushPendingProfile(){
    if(!MkData.session) return;
    if(MkData.profile && MkData.profile.status === 'verified') return;
    let saved = null;
    try{ saved = JSON.parse(localStorage.getItem('mk_pending_profile') || 'null'); }catch(e){}
    if(!saved) return;

    const srv = await this._serverVerify(saved.verifyPayload);
    if(srv.ok){
      await SB.from('profiles').update({
        contact_name:saved.contact_name, position:saved.position, phone:saved.phone,
      }).eq('id', MkData.session.user.id);
      localStorage.removeItem('mk_pending_profile');
      await MkData.boot();
      return;
    }
    /* 함수 미배포 상태에서는 예전 경로로 (lockdown 적용 후엔 트리거가 막는다) */
    console.warn('서버 인증 기록 실패 — 클라이언트 기록으로 대체합니다:', srv.why);
    const { verifyPayload, ...patch } = saved;
    const { error } = await SB.from('profiles').update(patch).eq('id', MkData.session.user.id);
    if(!error){
      localStorage.removeItem('mk_pending_profile');
      await MkData.boot();
    }
  },

  async login(email, password){
    const { error } = await SB.auth.signInWithPassword({ email, password });
    if(error){
      /* ★ 예전엔 전부 'invalid' 로 뭉뚱그려 "비밀번호가 틀렸다"고만 떴다.
         실제로는 '이메일 미확인'이 가장 흔한 원인이라 사용자가 원인을 못 찾는다. */
      const m = String(error.message || '');
      const ec = String(error.code || '');
      let code = 'invalid';
      if(/email not confirmed|not confirmed/i.test(m)) code = 'unconfirmed';
      else if(/rate limit|too many/i.test(m))          code = 'rate';
      else if(ec === 'email_provider_disabled' || /logins are disabled|provider.*disabled/i.test(m)) code = 'provider_off';
      console.warn('로그인 실패:', m);
      return { ok:false, err:code, raw:m };
    }
    await MkData.boot();
    await this._flushPendingProfile();
    return { ok:true, session:this.session() };
  },

  /* 확인 메일 재발송 */
  async resendConfirm(email){
    const { error } = await SB.auth.resend({ type:'signup', email });
    return error ? { ok:false, err:error.message } : { ok:true };
  },

  async logout(){
    await SB.auth.signOut();
    MkData.session = null; MkData.profile = null;
    try{ mkSessionStorage.removeItem('mk_ui_auth'); }catch(e){}   // 힌트도 지워야 다음 렌더가 로그인으로 안 보인다
  },

  /* ---- 관심제품 ---- */
  cart(){ return _cartMem.list || []; },
  cartHas(pid){ return this.cart().includes(pid); },
  async loadCart(){
    if(!MkData.session){ _cartMem.list = []; return []; }
    const { data } = await SB.from('wishlist').select('product_id').eq('buyer_id', MkData.session.user.id);
    _cartMem.list = (data||[]).map(r=>r.product_id);
    return _cartMem.list;
  },
  cartToggle(pid){
    if(!MkData.session) return false;
    const uid = MkData.session.user.id;
    const had = this.cartHas(pid);
    /* 화면은 즉시 바꾸되(낙관적), DB가 거부하면 되돌리고 알린다.
       ⚠️ 예전엔 결과를 버려서 RLS가 막아도 담긴 것처럼 보였다가 새로고침하면 사라졌다. */
    _cartMem.list = had ? _cartMem.list.filter(x=>x!==pid) : [..._cartMem.list, pid];
    const q = had
      ? SB.from('wishlist').delete().eq('buyer_id',uid).eq('product_id',pid)
      : SB.from('wishlist').insert({ buyer_id:uid, product_id:pid });
    q.then(({error})=>{
      if(!error) return;
      _cartMem.list = had ? [..._cartMem.list, pid] : _cartMem.list.filter(x=>x!==pid);
      console.error('관심제품 저장 실패:', error.message);
      if(typeof toast==='function') toast(/security|permission/i.test(error.message) ? t('inq_err_verify') : t('inq_err'));
      if(typeof updateCartBadge==='function') updateCartBadge();
      document.dispatchEvent(new CustomEvent('mk:cart'));
    });
    return !had;
  },
  cartRemove(pid){ if(this.cartHas(pid)) this.cartToggle(pid); },
  async cartClear(){
    if(!MkData.session) return;
    await SB.from('wishlist').delete().eq('buyer_id', MkData.session.user.id);
    _cartMem.list = [];
  },

  /* ---- 문의 ---- */
  /* 기업 재인증 — 인증 결과(회사명·번호·주소)를 프로필에 다시 쓴다.
     인증 상태 확정은 signup 과 같은 서버 함수를 먼저 거치고, 실패 시 직접 기록으로 폴백. */
  async reverify(v){
    if(!MkData.session) return { ok:false, err:'auth' };
    const payload = { method: mkCountry(v.country).method, country: v.country,
                      regNo: v.regNo, company: v.company,
                      email: v.accountEmail || MkData.session.user.email };
    const patch = { country:v.country, company:v.company, address:v.address,
                    reg_no:v.regNo, verified_by:v.checked, verify_note:v.status, status:'verified' };
    const srv = await this._serverVerify(payload);
    if(!srv.ok){
      const { error } = await SB.from('profiles').update(patch).eq('id', MkData.session.user.id);
      if(error) return { ok:false, err:error.message };
    }
    Object.assign(MkData.profile, patch);
    return { ok:true };
  },

  /* 담당자 정보 수정 — 회사·사업자번호·인증 상태는 못 바꾼다(인증으로 확정된 값) */
  async updateProfile(patch){
    if(!MkData.session) return { ok:false, err:'auth' };
    const row = {};
    if(patch.contactName !== undefined) row.contact_name = patch.contactName;
    if(patch.position    !== undefined) row.position     = patch.position;
    if(patch.phone       !== undefined) row.phone        = patch.phone;
    if(patch.messenger   !== undefined) row.messenger    = patch.messenger;
    const { error } = await SB.from('profiles').update(row).eq('id', MkData.session.user.id);
    if(error) return { ok:false, err:error.message };
    Object.assign(MkData.profile, row);     // 화면이 바로 갱신되게 캐시도 맞춰둔다
    return { ok:true };
  },

  async addInquiry(pid, message){
    if(!MkData.session) return { ok:false, err:'auth' };
    /* 제휴: 마케터 링크로 들어온 방문이면 코드·채널을 같이 보낸다(서버가 리드 생성). 마이그레이션 전엔 서버가 컬럼을 버린다 */
    const aff = (typeof mkAffRef === 'function') ? mkAffRef() : null;
    const { error } = await SB.from('inquiries').insert(Object.assign({
      product_id:pid, buyer_id:MkData.session.user.id, message,
    }, aff ? { aff_ref: aff.code, aff_ch: aff.ch || '' } : {}));
    if(error) return { ok:false, err:error.message };
    return { ok:true };
  },
  async myInquiries(){
    if(!MkData.session) return [];
    const { data } = await SB.from('inquiries').select('*')
      .eq('buyer_id', MkData.session.user.id).order('created_at',{ascending:false});
    return (data||[]).map(i=>({ id:i.id, pid:i.product_id, message:i.message,
      createdAt:i.created_at, status:i.status }));
  },
  /* ⚠ profiles 를 임베드(select('*, profiles(...)'))하면 안 된다.
     inquiries.buyer_id 는 auth.users 를 참조하고 profiles 와는 외래키가 없어서
     PostgREST 가 관계를 찾지 못하고 에러를 낸다. 그 에러를 삼키는 바람에
     관리자 문의함이 DB에 문의가 있어도 계속 0건으로 보였다.
     두 번 나눠 읽고 자바스크립트에서 붙인다. */
  async allInquiries(){
    const { data, error } = await SB.from('inquiries').select('*')
      .order('created_at',{ascending:false});
    if(error){ console.warn('문의 로드 실패:', error.message); return []; }
    const rows = data || [];

    const ids = [...new Set(rows.map(i=>i.buyer_id).filter(Boolean))];
    const prof = {};
    if(ids.length){
      const { data:ps } = await SB.from('profiles').select('*').in('id', ids);
      (ps||[]).forEach(p=>{ prof[p.id] = p; });
    }
    return rows.map(i=>{
      const p = prof[i.buyer_id] || {};
      return {
        id:i.id, pid:i.product_id, message:i.message, createdAt:i.created_at,
        status:i.status, memo:i.memo,
        buyerId:i.buyer_id, buyerEmail:p.email, company:p.company, mst:p.reg_no,
        contactName:p.contact_name, position:p.position, zalo:p.messenger,
        phone:p.phone, address:p.address, country:p.country,
        verifiedBy:p.verified_by, tier:p.tier,
      };
    });
  },
  async allBuyers(){
    const { data } = await SB.from('profiles').select('*').order('created_at',{ascending:false});
    return (data||[]).map(p=>({
      email:p.email, company:p.company, mst:p.reg_no, regNo:p.reg_no,
      country:p.country, address:p.address, phone:p.phone,
      contactName:p.contact_name, position:p.position, zalo:p.messenger, messenger:p.messenger,
      verifiedBy:p.verified_by, status:p.verify_note, tier:p.tier, createdAt:p.created_at, _id:p.id,
      cardVerifiedAt:p.card_verified_at||null,
    }));
  },

  /* ---- 공급사 입점 문의 ---- */
  async addMakerLead(lead){
    const { error } = await SB.from('maker_leads').insert(lead);
    return error ? { ok:false, err:error.message } : { ok:true };
  },
  async allMakerLeads(){
    const { data } = await SB.from('maker_leads').select('*').order('created_at',{ascending:false});
    return (data||[]).map(l=>({ ...l, createdAt:l.created_at }));
  },
});

/* ---------- Admin 치환 ---------- */
Object.assign(Admin, {
  isIn(){ return MkData.admin; },
  async login(pw){ return false; },            // 관리자도 일반 로그인 → admins 테이블로 판별
  logout(){ return Store.logout(); },
  changePassword(){ return false; },

  async upsertProduct(p){
    const row = {
      id:p.id, company_id:p.companyId||null, cat:p.cat, brand:p.brand, origin:p.origin,
      name:p.name, tagline:p.tagline, brand_story:p.brandStory, hook:p.hook||null,
      img:p.img, gallery:p.gallery, video:p.video, catalog:p.catalog||null, detail:p.detail,
      dist:p.dist||null,
      featured:p.featured, is_new:p.isNew, created_at:p.createdAt,
      inquiries:p.inquiries, views:p.views, negotiable:!!p.negotiable,
      published: p.published !== false,   // 폼 체크 해제 = 사이트에서 잠깐 숨김(행은 유지)
    };
    const { error } = await SB.from('products').upsert(row);
    if(error) throw error;

    /* 거래조건이 '잠김' 표식이면 이 계정이 product_terms를 못 읽은 상태다.
       그대로 올리면 실제 가격이 표식으로 덮여 사라진다 — 저장하지 않고 넘어간다.
       다국어 객체는 세 언어가 모두 비어 있으면 잠김과 같은 취급. */
    const termEmpty = v => isLocked(v) || (typeof v==='object' && !String((v.ko||'')+(v.vi||'')+(v.en||'')).trim());
    if(termEmpty(p.price) && termEmpty(p.moq) && termEmpty(p.lead) && termEmpty(p.terms)){
      console.warn('MAKENOV: 거래조건을 읽지 못해 product_terms 저장을 건너뜁니다', p.id);
    }else{
      const { error:e2 } = await SB.from('product_terms').upsert({
        product_id:p.id, price:p.price, moq:p.moq, lead:p.lead, terms:p.terms, updated_at:new Date().toISOString(),
      });
      if(e2) throw e2;
    }
    await MkData.loadContent();
  },
  async deleteProduct(id){
    const { error } = await SB.from('products').delete().eq('id', id);
    if(error) throw error;
    await MkData.loadContent();
  },
  newProductId(){
    let n = 1; const ids = new Set(MK_PRODUCTS.map(p=>p.id));
    while(ids.has('p'+n)) n++;
    return 'p'+n;
  },

  /* ---- 공급사(기업) CRUD — 관리자 공급사 탭 (2026-08-26 신설) ---- */
  async upsertCompany(c){
    const { error } = await SB.from('companies').upsert({
      id:c.id, brand:c.brand, cat:c.cat, sort:c.sort||0,
      name:c.name, tagline:c.tagline, intro:c.intro, location:c.location,
      since:c.since, staff:c.staff, export:c.export, brn:c.brn,
      ceo:c.ceo, tel:c.tel, site:c.site, certs:c.certs||[],
      moq_policy:c.moqPolicy||'', logo:c.logo||'', cover:c.cover||'',
    });
    if(error) throw error;
    await MkData.loadContent();
  },
  async deleteCompany(id){
    const { error } = await SB.from('companies').delete().eq('id', id);
    if(error) throw error;
    await MkData.loadContent();
  },
  /* 제품-공급사 연결만 바꾼다 — upsertProduct 는 거래조건까지 다시 쓰므로 여기선 안 쓴다 */
  async setProductCompany(pid, companyId){
    const { error } = await SB.from('products').update({ company_id: companyId || null }).eq('id', pid);
    if(error) throw error;
  },

  async upsertColumn(c){
    const row = {
      id:c.id, cat:c.cat, title:c.title, excerpt:c.excerpt, body:c.body, img:c.img, date:c.date,
      slug:c.slug||null, seo_title:c.seoTitle||null, seo_desc:c.seoDesc||null,
    };
    let { error } = await SB.from('columns_post').upsert(row);
    if(error && /slug|seo_title|seo_desc/.test(String(error.message||''))){
      /* 06_faq_seo.sql 미적용 DB — SEO 필드를 빼고 본문만이라도 저장한다 */
      delete row.slug; delete row.seo_title; delete row.seo_desc;
      ({ error } = await SB.from('columns_post').upsert(row));
    }
    if(error) throw error;
    await MkData.loadContent();
  },

  /* ---- 공지사항 CRUD ---- */
  async upsertNotice(n){
    const { error } = await SB.from('notices').upsert({
      id:n.id, title:n.title, body:n.body, date:n.date, published:n.published!==false,
      cat:n.cat||'notice', pinned:!!n.pinned,
    });
    if(error) throw error;
    await MkData.loadContent();
  },
  async deleteNotice(id){
    await SB.from('notices').delete().eq('id', id);
    await MkData.loadContent();
  },
  newNoticeId(){
    let i = 1; const ids = new Set((typeof MK_NOTICES!=='undefined'?MK_NOTICES:[]).map(n=>n.id));
    while(ids.has('n'+i)) i++;
    return 'n'+i;
  },

  /* ---- 사이트 설정 ---- */
  async saveSettings(patch){
    Object.assign(MK_SETTINGS, patch);
    const { error } = await SB.from('settings').upsert({
      key:'site', value:MK_SETTINGS, updated_at:new Date().toISOString(),
    });
    /* 테이블이 아직 없으면(07_settings.sql 미적용) 브라우저에만 저장해 두고 알린다 */
    if(error){
      localStorage.setItem('mk_settings_override', JSON.stringify(MK_SETTINGS));
      throw new Error('settings 테이블이 없습니다 — supabase/07_settings.sql 을 실행하세요 (' + error.message + ')');
    }
    await MkData.loadContent();
  },

  /* ---- 카피 오버라이드 ----
     바꾼 문구만 settings 의 key='copy' 한 줄에 모은다. 원본 파일은 건드리지 않는다. */
  async saveCopy(map){
    window.MK_COPY_OVERRIDE = map;
    const { error } = await SB.from('settings').upsert({
      key:'copy', value:map, updated_at:new Date().toISOString(),
    });
    if(error) throw new Error('카피 저장 실패: ' + error.message);
    if(typeof mkApplyCopy === 'function') mkApplyCopy(map);
  },

  /* ---- SEO 설정 ----
     settings 의 key='seo' 한 줄. bake.js 가 굽는 시점에 읽어 head 에 심는다.
     ⚠ 저장만으로는 검색엔진이 보는 HTML 이 바뀌지 않는다. 굽기를 한 번 돌려야 한다. */
  async saveSeo(map){
    window.MK_SEO = map;
    const { error } = await SB.from('settings').upsert({
      key:'seo', value:map, updated_at:new Date().toISOString(),
    });
    if(error) throw new Error('SEO 저장 실패: ' + error.message);
  },

  /* ---- 새 홈페이지 문구 ----
     settings 의 key='home2' 한 줄.
     { faq:{ ai:[[질문,답]...], inbound:[...], meeting:[...] }, cards:{ slug:'사진 위 문구' } }
     home/_mk/cms.js 가 읽어 서비스 FAQ·사례 카드에 덮어쓴다(빈 값은 사이트 기본 문구). */
  async loadHome2(){
    const { data, error } = await SB.from('settings').select('*').eq('key','home2').maybeSingle();
    if(error) throw new Error('새 홈페이지 설정을 불러오지 못했습니다: ' + error.message);
    return (data && data.value) || {};
  },
  async saveHome2(map){
    const { error } = await SB.from('settings').upsert({
      key:'home2', value:map, updated_at:new Date().toISOString(),
    });
    if(error) throw new Error('새 홈페이지 저장 실패: ' + error.message);
    return map;
  },

  /* ---- FAQ CRUD ---- */
  async upsertFaq(f){
    const { error } = await SB.from('faqs').upsert({
      id:f.id, page:f.page||'home', q:f.q, a:f.a, sort:f.sort||0, published:f.published!==false,
    });
    if(error) throw error;
    await MkData.loadContent();
  },
  async deleteFaq(id){
    await SB.from('faqs').delete().eq('id', id);
    await MkData.loadContent();
  },
  newFaqId(){
    let n = 1; const ids = new Set((typeof MK_FAQ!=='undefined'?MK_FAQ:[]).map(f=>f.id));
    while(ids.has('f'+n)) n++;
    return 'f'+n;
  },
  async deleteColumn(id){
    await SB.from('columns_post').delete().eq('id', id);
    await MkData.loadContent();
  },
  newColumnId(){
    let n = 1; const ids = new Set(MK_COLUMNS.map(c=>c.id));
    while(ids.has('c'+n)) n++;
    return 'c'+n;
  },

  /* 문의 상태·메모는 DB 컬럼으로 */
  _inqCache: {},
  inqMeta(id){ const i = this._inqCache[id]; return { status:i?.status||'new', memo:i?.memo||'' }; },
  primeInq(list){ list.forEach(i=>this._inqCache[i.id] = { status:i.status, memo:i.memo }); },
  async setInqMeta(id, patch){
    this._inqCache[id] = { ...(this._inqCache[id]||{status:'new',memo:''}), ...patch };
    await SB.from('inquiries').update(patch).eq('id', id);
  },
  async deleteInquiry(id){ await SB.from('inquiries').delete().eq('id', id); },

  _leadCache: {},
  leadMeta(id){ const l = this._leadCache[id]; return { status:l?.status||'new', memo:l?.memo||'' }; },
  primeLeads(list){ list.forEach(l=>this._leadCache[l.id] = { status:l.status, memo:l.memo }); },
  async setLeadMeta(id, patch){
    this._leadCache[id] = { ...(this._leadCache[id]||{status:'new',memo:''}), ...patch };
    await SB.from('maker_leads').update(patch).eq('id', id);
  },
  async deleteLead(id){ await SB.from('maker_leads').delete().eq('id', id); },

  _tierCache: {},
  tier(email){ return this._tierCache[email] || 'verified'; },
  primeTiers(list){ list.forEach(b=>this._tierCache[b.email] = b.tier || 'verified'); },
  async setTier(email, tier){
    this._tierCache[email] = tier;
    await SB.from('profiles').update({ tier }).eq('email', email);
  },

  resetContent(){ /* Supabase 모드에서는 SQL로 처리 */ },
});

/* ---------- 이미지: IndexedDB → Supabase Storage ---------- */
const BUCKET = 'product-images';
Object.assign(MkImg, {
  /* dataUrl → Storage 업로드 → 공개 URL 반환.
     ★ 상세페이지 분할(saveDetail/sliceTall)도 이 함수를 거치므로
       이것만 갈아끼우면 조각들도 IndexedDB가 아니라 Storage로 간다. */
  async _store(dataUrl){
    const blob = await (await fetch(dataUrl)).blob();
    const ext  = blob.type === 'image/png' ? 'png' : blob.type === 'image/gif' ? 'gif' : blob.type === 'image/webp' ? 'webp' : 'jpg';
    const path = `${new Date().getFullYear()}/${Date.now().toString(36)}${Math.floor(Math.random()*1e9).toString(36)}.${ext}`;
    /* storage-js v2 최신은 Blob 을 multipart/form-data 로 보내는데,
       이 CI4 미믹 서버는 multipart 본문을 읽지 못한다(php://input 기본값 그대로 →
       'php://input' 문자열이 파일로 저장되는 버그). storage 클라이언트를 우회하고
       원본 바이너리 본문을 직접 POST 한다. */
    const { data:{ session } } = await SB.auth.getSession();
    const base = MK_SUPABASE_URL.replace(/\/$/,'');
    const res = await fetch(base + '/storage/v1/object/product-images/' + path, {
      method:'POST',
      headers:{ 'Content-Type': blob.type,
                'apikey': MK_SUPABASE_ANON,
                'Authorization':'Bearer ' + (session ? session.access_token : '') },
      body: blob,
    });
    if(!res.ok) throw new Error('업로드 실패: ' + await res.text());
    return base + '/storage/v1/object/public/product-images/' + path;
  },
  /* 이미지가 아닌 파일(PDF 카탈로그) — 가공 없이 원본 그대로 Storage 로 */
  async saveFile(file){
    const ext = (String(file.name||'').split('.').pop() || '').toLowerCase();
    if(ext !== 'pdf') throw new Error('PDF 파일만 올릴 수 있습니다');
    if(file.size > 20 * 1024 * 1024) throw new Error('PDF 는 20MB 이하만 올릴 수 있습니다 (지금 ' + (file.size/1048576).toFixed(1) + 'MB)');
    const path = `${new Date().getFullYear()}/${Date.now().toString(36)}${Math.floor(Math.random()*1e9).toString(36)}.pdf`;
    const { data:{ session } } = await SB.auth.getSession();
    const base = MK_SUPABASE_URL.replace(/\/$/,'');
    const res = await fetch(base + '/storage/v1/object/product-images/' + path, {
      method:'POST',
      headers:{ 'Content-Type':'application/pdf', 'apikey': MK_SUPABASE_ANON,
                'Authorization':'Bearer ' + (session ? session.access_token : '') },
      body: file,
    });
    if(!res.ok) throw new Error('업로드 실패: ' + await res.text());
    return base + '/storage/v1/object/public/product-images/' + path;
  },
  async save(file){
    const { dataUrl, w, h, bytes } = await this.compress(file);
    const ref = await this._store(dataUrl);
    return { ref, dataUrl, w, h, bytes };   // 공개 URL을 그대로 저장
  },
  isRef(){ return false; },        // Storage 공개 URL이라 참조 치환이 필요 없다
  resolve(v){ return v; },
  async hydrate(){},
  async loadCache(){ return true; },
  async usage(){ return { count:0, used:0, quota:0 }; },
  async gc(){ return 0; },
});

/* ---------- 관리자 계정 관리 ----------
   admins 테이블은 REST 에서 쓰기가 잠겨 있다(누구나 스스로를 관리자로
   만들 수 있으므로). 전용 창구 /functions/v1/admin-users 로만 오간다.
   응답은 언제나 {ok, ...} — 네트워크 실패도 같은 모양으로 감싼다. */
window.MkAdminApi = {
  async call(action, payload){
    const { data:{ session } } = await SB.auth.getSession();
    if(!session) return { ok:false, err:'no_session' };
    try{
      const r = await fetch(MK_SUPABASE_URL.replace(/\/$/,'') + '/functions/v1/admin-users', {
        method:'POST',
        headers:{ 'Content-Type':'application/json',
                  'apikey': MK_SUPABASE_ANON,
                  'Authorization':'Bearer ' + session.access_token },
        body: JSON.stringify(Object.assign({ action }, payload || {})),
      });
      const j = await r.json().catch(()=>null);
      if(j && typeof j.ok === 'boolean') return j;
      return { ok:false, err:'http_' + r.status };
    }catch(e){ return { ok:false, err:'unreachable' }; }
  },
};

/* ---------- 명함 (Api\Cards) ----------
   /functions/v1/cards — 바이어 본인은 자기 프로필에, 관리자는 아무 대상(profile|company)에.
   업로드는 제품 이미지처럼 원본 바이너리 본문으로 보낸다(이 서버는 multipart 를 못 읽는다, _store 참고).
   image_url 은 만료되는 서명 링크(기본 10분)라 화면에 띄울 때마다 list() 로 새로 받는다.
   응답은 언제나 {ok, ...}. */
window.MkCards = {
  async _req(path, opt){
    const { data:{ session } } = await SB.auth.getSession();
    if(!session) return { ok:false, err:'no_session' };
    opt = opt || {};
    const headers = Object.assign({ 'apikey': MK_SUPABASE_ANON, 'Authorization':'Bearer ' + session.access_token }, opt.headers || {});
    try{
      const r = await fetch(MK_SUPABASE_URL.replace(/\/$/,'') + '/functions/v1/cards' + (path || ''),
        { method: opt.method || 'GET', headers, body: opt.body });
      const j = await r.json().catch(()=>null);
      if(j && typeof j.ok === 'boolean') return j;
      return { ok:false, err:'http_' + r.status };
    }catch(e){ return { ok:false, err:'unreachable' }; }
  },
  /* owner 없으면 내 프로필. 관리자는 {type:'profile'|'company', id} 로 아무 대상 */
  list(owner){
    const q = owner && owner.type ? '?owner_type=' + encodeURIComponent(owner.type) + '&owner_id=' + encodeURIComponent(owner.id) : '';
    return this._req(q);
  },
  /* 파일 → 1600px 로 줄여 올린다. owner 를 주면 관리자 대리 업로드(source=staff) */
  async upload(file, owner){
    let blob;
    try{
      const { dataUrl } = await MkImg.compress(file);
      blob = await (await fetch(dataUrl)).blob();
    }catch(e){ return { ok:false, err:'compress' }; }
    if(blob.size > 8 * 1024 * 1024) return { ok:false, err:'too_large' };
    const headers = { 'Content-Type': blob.type || 'image/jpeg',
                      'Idempotency-Key': 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10) };
    if(owner && owner.type){ headers['X-Owner-Type'] = owner.type; headers['X-Owner-Id'] = owner.id; }
    return this._req('', { method:'POST', headers, body: blob });
  },
  /* 사람이 확인한 값. apply=true 면 프로필 담당자 정보(이름·직책·전화)에 반영 */
  confirm(id, fields, apply){
    return this._req('/' + id + '/confirm', { method:'POST', headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ fields: fields || {}, apply: !!apply }) });
  },
  /* 관리자만 — "명함 확인" 배지 부여(on!==false)·해제(false) */
  verify(id, on){
    return this._req('/' + id + '/verify', { method:'POST', headers:{ 'Content-Type':'application/json' },
      body: JSON.stringify({ verified: on !== false }) });
  },
  remove(id){ return this._req('/' + id, { method:'DELETE' }); },
  /* 관리자만 — 소유자별 명함 개수·확인 여부 {owners:{id:{cards,verified}}} (바이어 목록 필터용) */
  owners(type){ return this._req('/owners?owner_type=' + encodeURIComponent(type || 'profile')); },
  /* 관리자만 — 명함이 없는 인증 바이어에게 안내 메일. {dry:true} 대상 수 · {test:email} 샘플 · {limit:N} 발송 */
  notify(payload){
    return this._req('/notify', { method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(payload || {}) });
  },
};

}  /* end supabase mode */
