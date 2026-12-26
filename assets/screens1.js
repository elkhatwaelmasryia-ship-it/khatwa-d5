/* ============================================================
   الشاشات: سبلاش · دخول · رئيسية · كورسات · كورس · مشغل الدرس
   ============================================================ */

const ACT = window.ACT = {};
let authMode = 'login';
const CS = { cat: 'all', q: '', sort: 'pop' };
const PL = { playing: false, p: 0, timer: null };

/* ---------- أجزاء مشتركة ---------- */
function logoBlock(size) {
  return '<div class="logo-chip" style="width:' + (size || 30) + 'px;height:' + (size || 30) + 'px"><img src="assets/logo.png" alt="' + esc(t('app')) + '"></div>';
}
function footer() {
  return '<div class="foot">' +
    '<div class="logo-chip"><img src="assets/logo.png" alt="' + esc(t('app')) + '"></div>' +
    '<div class="foot-t">' + esc(t('app')) + ' — ' + esc(t('appSub')) + '</div>' +
    '<div class="foot-s">© 2026 · ' + (isAr() ? 'جميع الحقوق محفوظة' : 'All rights reserved') + '</div>' +
    '</div>';
}
function courseRow(c, opts) {
  const sub = isSub(c);
  const locked = !sub;
  const th = teacher(c.t);
  return '<button class="rowitem' + (locked ? ' locked' : '') + '" data-act="go" data-to="course/' + c.id + '">' +
    '<span class="thumb"><span class="cat">' + esc(catName(c.cat)) + '</span>' + ic(glyph(c.cat)) + '</span>' +
    '<span class="grow">' +
    '<span class="rt ell" style="display:block">' + esc(L(c)) + '</span>' +
    '<span class="rs ell" style="display:block">' + esc(L(th)) + ' · ' + c.list.length + ' ' + esc(t('lessons')) + ' · ' + c.hours + ' ' + esc(t('hours')) + '</span>' +
    '<span class="flex g8 center" style="margin-top:3px">' +
    (c.price === 0 ? '<span class="badge ok">' + esc(t('free')) + '</span>' : '') +
    (sub && c.price > 0 ? '<span class="badge ok">' + ic('check') + esc(t('subscribed')) + '</span>' : '') +
    (locked ? '<span class="badge lock">' + ic('lock') + esc(t('locked')) + '</span>' : '') +
    '<span class="xs dim tnum">' + stars(c.rating) + ' ' + c.votes + '</span>' +
    '</span></span>' +
    '<span style="text-align:end;flex:none">' +
    '<span class="sm w6 tnum">' + esc(money(c.price)) + '</span>' +
    '</span></button>';
}
function progressBlock(c) {
  const p = pct(c);
  return '<div class="flex between xs dim" style="margin-bottom:5px"><span>' + esc(t('progress')) + '</span><span class="tnum">' + p + '%</span></div>' +
    '<div class="bar"><i style="width:' + p + '%"></i></div>';
}

/* ---------- سبلاش ---------- */
function screenSplash() {
  setTimeout(() => {
    if (parseHash().seg[0] !== 'splash') return;
    go(S.logged ? 'home' : 'auth');
  }, 1500);
  return {
    chrome: false,
    html: '<div class="splash">' +
      '<div class="splash-card"><img src="assets/logo.png" alt="' + esc(t('app')) + '"></div>' +
      '<div style="text-align:center"><div class="splash-name">' + esc(t('app')) + '</div>' +
      '<div class="splash-sub">' + esc(t('appSub')) + '</div>' +
      '<div class="splash-bar"><i></i></div></div>' +
      '<div class="splash-foot">© 2026</div></div>'
  };
}

/* ---------- دخول / إنشاء حساب ---------- */
function screenAuth() {
  const roleIcons = { student: 'bookOpen', parent: 'users', teacher: 'user' };
  const roles = ['student', 'parent', 'teacher'].map(r =>
    '<button class="role' + (S.role === r ? ' on' : '') + '" data-act="role" data-role="' + r + '">' +
    ic(roleIcons[r]) + '<span>' + esc(t(r)) + '</span></button>').join('');
  const signup = authMode === 'signup';
  const body = signup
    ? '<label class="field"><span>' + esc(t('name')) + '</span><input class="input" id="f-name" value="' + esc(S.name) + '" placeholder="' + (isAr() ? 'زياد الشيع' : 'Your name') + '"></label>' +
      '<label class="field"><span>' + esc(t('stage')) + '</span><div class="selectwrap"><select class="select" id="f-stage">' +
      STAGES.map(s => '<option>' + esc(L(s)) + '</option>').join('') + '</select>' + ic('arrowDown') + '</div></label>' +
      '<label class="field"><span>' + esc(t('email')) + '</span><input class="input" id="f-email" inputmode="email" placeholder="name@mail.com"></label>' +
      '<label class="field"><span>' + esc(t('password')) + '</span><input class="input" id="f-pass" type="password" value="123456"></label>'
    : '<label class="field"><span>' + esc(t('email')) + '</span><input class="input" id="f-email" inputmode="email" value="ziad@khatwa.academy"></label>' +
      '<label class="field"><span>' + esc(t('password')) + '</span><input class="input" id="f-pass" type="password" value="123456"></label>';
  return {
    chrome: false,
    html:
      '<div class="auth-top"><div class="auth-brand">' + logoBlock(34) +
      '<div><div class="sm w6">' + esc(t('app')) + '</div><div class="tiny dim">' + esc(t('appSub')) + '</div></div></div>' +
      '<div class="auth-title">' + esc(signup ? t('signup') : t('login')) + '</div>' +
      '<div class="auth-sub">' + esc(signup ? (isAr() ? 'اختار دورك الأول وبعدين بياناتك' : 'Pick a role, then your details') : (isAr() ? 'ادخل على حسابك وكمّل من حيث ما وقفت' : 'Sign in and pick up where you left off')) + '</div>' +
      '<div class="roles">' + roles + '</div></div>' +
      '<div class="auth-form">' + body +
      '<div class="mt16"><button class="btn pri block lg" data-act="login">' + esc(signup ? t('signup') : t('enter')) + '</button></div>' +
      '<div class="mt8"><button class="btn ghost block" data-act="guest">' + esc(t('guest')) + '</button></div>' +
      '<div class="demo-note">' + ic('info') + '<span>' + esc(t('demo')) + ' · ' + esc(t('aiNote')) + '</span></div>' +
      '</div>' +
      '<div class="auth-foot"><span class="xs dim">' + esc(signup ? t('haveAcc') : t('newHere')) + ' </span>' +
      '<button class="linkbtn" data-act="authmode">' + esc(signup ? t('login') : t('signup')) + '</button>' +
      '<div class="mt20"><button class="btn ghost sm" data-act="go" data-to="admin">' + ic('trend') + esc(t('admin')) + ' · demo</button></div>' +
      '</div>'
  };
}
ACT.authmode = () => { authMode = authMode === 'login' ? 'signup' : 'login'; render(); };
ACT.login = () => {
  const n = $('#f-name');
  if (n && n.value.trim()) S.name = n.value.trim();
  S.logged = true; save();
  toast((isAr() ? 'أهلاً ' : 'Welcome ') + nameT());
  go('home');
};
ACT.guest = () => { S.logged = true; save(); go('home'); };

/* ---------- الرئيسية ---------- */
function screenHome() {
  const subs = COURSES.filter(c => S.subs[c.id]);
  const cont = subs[0] || COURSES[1];
  const cl = curLesson(cont);
  const savedN = S.saved.length;
  const heroCard =
    '<div class="card card-pad">' +
    '<div class="flex g10">' +
    '<span class="thumb" style="width:82px;height:48px"><span class="cat">' + esc(catName(cont.cat)) + '</span>' + ic(glyph(cont.cat)) + '</span>' +
    '<div class="grow">' +
    '<div class="xs dim">' + esc(t('continueFrom')) + ' · ' + esc(t('lesson')) + ' ' + cl.n + '</div>' +
    '<div class="md w6 ell" style="margin-top:2px">' + esc(L(cont)) + '</div>' +
    '<div class="xs dim ell">' + esc(L(cl)) + ' · ' + cl.dur + ' ' + esc(t('minutes')) + '</div>' +
    '</div></div>' +
    '<div class="mt12">' + progressBlock(cont) + '</div>' +
    '<div class="mt10"><button class="btn pri block" data-act="go" data-to="lesson/' + cont.id + '/' + cl.id + '">' + ic('play') + esc(t('continueBtn')) + '</button></div>' +
    '</div>';

  const hcards = COURSES.slice(0, 5).map(c =>
    '<button class="hcard" data-act="go" data-to="course/' + c.id + '">' +
    '<div class="hcard-art"><span class="cat" style="position:absolute;inset-block-start:6px;inset-inline-start:6px;font-size:9px;padding:0 5px;height:14px;display:grid;place-items:center;border:1px solid var(--line-2);border-radius:3px;background:var(--bg);color:var(--tx-2)">' + esc(catName(c.cat)) + '</span>' + ic(glyph(c.cat)) + '</div>' +
    '<div class="hcard-b">' +
    '<div class="xs w5 ell" style="line-height:1.4">' + esc(L(c)) + '</div>' +
    '<div class="tiny dim ell mt4">' + esc(L(teacher(c.t))) + '</div>' +
    '<div class="flex between center price-row"><span class="xs w6 tnum">' + esc(money(c.price)) + '</span>' +
    '<span class="tiny dim">' + (S.subs[c.id] ? '<span class="ok">' + esc(t('subscribed')) + '</span>' : c.price === 0 ? esc(t('free')) : stars(c.rating)) + '</span></div>' +
    '</div></button>').join('');

  const pk = PACKAGES[0];
  const tch = Object.values(TEACHERS).slice(0, 6).map(x =>
    '<button class="icard" style="width:104px" data-act="go" data-to="instructor/' + x.id + '">' +
    '<span class="avatar">' + esc(L(x).replace(/^(د\.|أ\.|م\.)\s*/, '').charAt(0)) + '</span>' +
    '<span class="tiny w5 ell" style="max-width:96px">' + esc(L(x)) + '</span>' +
    '<span class="tiny dim ell" style="max-width:96px">' + esc(isAr() ? x.roleAr : x.roleEn) + '</span></button>').join('');

  const prod = PRODUCTS.slice(0, 3).map(p =>
    '<button class="hcard" style="width:132px" data-act="buy" data-id="' + p.id + '">' +
    '<div class="hcard-art" style="height:78px">' + ic(p.icon) + '</div>' +
    '<div class="hcard-b" style="padding:7px 8px 8px"><div class="tiny w5 ell">' + esc(L(p)) + '</div>' +
    '<div class="flex between center price-row"><span class="xs w6 tnum">' + esc(money(p.price)) + '</span>' + ic('plus', 'xs') + '</div></div></button>').join('');

  return {
    title: t('home'),
    sub: [S.logged ? nameT() : (isAr() ? 'ضيف' : 'Guest'), isAr() ? 'تالتة ثانوي' : 'Grade 12'].join(' · '),
    html:
      '<div class="sec" style="padding-top:12px">' +
      '<div class="flex between center">' +
      '<div><div class="xs dim">' + esc(t('goodMorning')) + '</div><div class="xl w6 tight">' + esc(S.logged ? nameT() : (isAr() ? 'زياد' : 'Ziad')) + '</div></div>' +
      '<div class="flex g6">' + '<span class="badge acc">' + ic('user') + esc(t(S.role)) + '</span>' +
      '<span class="badge">' + esc(t('saved')) + ' ' + savedN + '</span></div>' +
      '</div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('continueWatching')) + '</div></div>' + heroCard + '</div>' +
      '<div class="pad"><div class="kpis">' +
      '<div class="kpi"><div class="kpi-l">' + esc(t('myCourses')) + '</div><div class="kpi-v tnum">' + subs.length + '</div></div>' +
      '<div class="kpi"><div class="kpi-l">' + esc(isAr() ? 'ساعات المشاهدة' : 'Watch hours') + '</div><div class="kpi-v tnum">31<small> ' + esc(t('hours')) + '</small></div></div>' +
      '<div class="kpi"><div class="kpi-l">' + esc(t('wallet')) + '</div><div class="kpi-v tnum">' + S.wallet + '<small> ج.م</small></div></div>' +
      '</div></div>' +
      '<div class="sec" style="padding-inline:0;padding-bottom:0"><div class="sec-hd" style="padding-inline:var(--gut)"><div class="sec-title">' + esc(t('courses')) + '</div><button class="sec-link" data-act="go" data-to="courses">' + esc(t('viewAll')) + icChevFwd() + '</button></div></div>' +
      '<div class="hscroll">' + hcards + '</div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('packages')) + '</div><button class="sec-link" data-act="go" data-to="packages">' + esc(t('viewAll')) + icChevFwd() + '</button></div>' +
      '<div class="card"><div class="flex g10 card-pad" style="align-items:flex-start">' +
      '<span class="thumb" style="width:64px;height:64px;flex:none">' + ic('layers') + '</span>' +
      '<div class="grow"><div class="flex g6 center"><span class="badge acc">' + esc(t('bundle')) + '</span><span class="tiny dim">' + pk.n + ' ' + esc(t('coursesN')) + '</span></div>' +
      '<div class="sm w6 mt4">' + esc(L(pk)) + '</div>' +
      '<div class="flex between center mt6"><span class="tnum sm w6">' + esc(money(pk.price)) + ' <span class="tiny dim" style="text-decoration:line-through">' + pk.old + '</span></span>' +
      '<button class="btn xs" data-act="go" data-to="packages">' + esc(t('details')) + '</button></div></div></div></div></div>' +
      '<div class="sec" style="padding-inline:0;padding-bottom:0"><div class="sec-hd" style="padding-inline:var(--gut)"><div class="sec-title">' + esc(t('instructors')) + '</div><button class="sec-link" data-act="go" data-to="instructors">' + esc(t('viewAll')) + icChevFwd() + '</button></div></div>' +
      '<div class="hscroll">' + tch + '</div>' +
      '<div class="sec" style="padding-inline:0;padding-bottom:0"><div class="sec-hd" style="padding-inline:var(--gut)"><div class="sec-title">' + esc(t('store')) + '</div><button class="sec-link" data-act="go" data-to="store">' + esc(t('viewAll')) + icChevFwd() + '</button></div></div>' +
      '<div class="hscroll">' + prod + '</div>' +
      '<div class="sec" style="padding-bottom:0"><div class="banner-acc">' + ic('info') +
      '<div class="xs muted">' + esc(t('aiNote')) + '</div></div></div>' +
      footer()
  };
}

/* ---------- الكورسات + فلاتر ---------- */
function screenCourses() {
  let list = COURSES.slice();
  if (CS.cat !== 'all') list = list.filter(c => c.cat === CS.cat);
  if (CS.q.trim()) {
    const q = CS.q.trim().toLowerCase();
    list = list.filter(c => (L(c) + ' ' + c.en + ' ' + L(teacher(c.t)) + ' ' + catName(c.cat)).toLowerCase().indexOf(q) > -1);
  }
  if (CS.sort === 'rate') list.sort((a, b) => b.rating - a.rating);
  else if (CS.sort === 'cheap') list.sort((a, b) => a.price - b.price);
  else list.sort((a, b) => b.votes - a.votes);

  const chips = CATS.map(c => {
    const n = c.id === 'all' ? COURSES.length : COURSES.filter(x => x.cat === c.id).length;
    return '<button class="chip' + (CS.cat === c.id ? ' on' : '') + '" data-act="cat" data-cat="' + c.id + '">' +
      esc(L(c)) + '<span class="n tnum">' + n + '</span></button>';
  }).join('');

  return {
    title: t('courses'),
    sub: list.length + ' ' + t('coursesN') + (CS.cat !== 'all' ? ' · ' + catName(CS.cat) : ''),
    html:
      '<div class="pad" style="padding-top:10px">' +
      '<div style="position:relative"><span style="position:absolute;inset-inline-start:10px;top:11px;color:var(--tx-3)">' + ic('search') + '</span>' +
      '<input class="input" id="q" placeholder="' + esc(t('search')) + ' · ' + esc(isAr() ? 'كورس أو محاضر' : 'course or instructor') + '" style="padding-inline-start:36px" value="' + esc(CS.q) + '"></div></div>' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="pad mt10"><div class="flex between center">' +
      '<span class="xs dim">' + list.length + ' ' + esc(t('coursesN')) + '</span>' +
      '<div class="selectwrap" style="width:150px"><select class="select" id="sort" style="height:30px;font-size:11.5px">' +
      '<option value="pop"' + (CS.sort === 'pop' ? ' selected' : '') + '>' + esc(isAr() ? 'الأكثر اشتراكًا' : 'Most popular') + '</option>' +
      '<option value="rate"' + (CS.sort === 'rate' ? ' selected' : '') + '>' + esc(isAr() ? 'الأعلى تقييمًا' : 'Top rated') + '</option>' +
      '<option value="cheap"' + (CS.sort === 'cheap' ? ' selected' : '') + '>' + esc(isAr() ? 'الأرخص' : 'Cheapest') + '</option>' +
      '</select>' + ic('arrowDown', 'xs') + '</div></div></div>' +
      '<div class="pad mt10">' + (list.length ? '<div class="list">' + list.map(c => courseRow(c)).join('') + '</div>'
        : '<div class="empty">' + ic('search') + esc(t('noResults')) + '</div>') + '</div>' +
      footer(),
    after() {
      const q = $('#q');
      if (q) q.addEventListener('input', e => {
        CS.q = e.target.value;
        const pos = e.target.selectionStart;
        render();
        const nq = $('#q');
        if (nq) { nq.focus(); try { nq.setSelectionRange(pos, pos); } catch (err) {} }
      });
      const s = $('#sort');
      if (s) s.addEventListener('change', e => { CS.sort = e.target.value; render(); });
    }
  };
}
ACT.cat = el => { CS.cat = el.getAttribute('data-cat'); render(); };

/* ---------- صفحة الكورس ---------- */
function screenCourse(args) {
  const c = course(args[0]) || COURSES[0];
  const th = teacher(c.t);
  const sub = isSub(c);
  const unlocked = sub;
  const chapters = [];
  c.list.forEach(l => { (chapters[l.ch] = chapters[l.ch] || []).push(l); });
  const chDefs = CH[c.chapters] || [{ ar: 'محتوى الكورس', en: 'Course content' }];

  const chHtml = chapters.map((ls, ci) => {
    const chTitle = chDefs[ci] ? L(chDefs[ci]) : (isAr() ? 'شابتر ' + (ci + 1) : 'Chapter ' + (ci + 1));
    const lockAll = !unlocked;
    return '<div class="list mt8">' +
      '<div class="rowitem" style="background:var(--panel-2);cursor:default">' +
      '<span class="icobox">' + ic(lockAll ? 'lock' : 'bookOpen') + '</span>' +
      '<span class="grow"><span class="sm w6" style="display:block">' + esc(isAr() ? 'شابتر ' + (ci + 1) : 'Chapter ' + (ci + 1)) + ' · ' + esc(chTitle) + '</span>' +
      '<span class="tiny dim">' + ls.length + ' ' + esc(t('lessons')) + '</span></span>' +
      (lockAll ? '<span class="badge lock">' + ic('lock') + esc(t('locked')) + '</span>' : '') +
      '</div>' +
      ls.map(l => {
        const free = l.n <= 2;
        const can = unlocked || free;
        return '<button class="rowitem' + (can ? '' : ' locked') + '" data-act="' + (can ? 'openlesson' : 'needsub') + '" data-cid="' + c.id + '" data-lid="' + l.id + '">' +
          '<span class="tiny dim tnum" style="width:18px;text-align:center">' + l.n + '</span>' +
          '<span class="grow"><span class="rt ell" style="display:block;font-weight:400">' + esc(L(l)) + '</span>' +
          '<span class="rs">' + l.dur + ' ' + esc(t('minutes')) + (free && !unlocked ? ' · ' + esc(isAr() ? 'معاينة مجانية' : 'free preview') : '') + '</span></span>' +
          (can ? '<span class="tiny dim">' + ic('play') + '</span>' : '<span class="tiny dim">' + ic('lock') + '</span>') +
          '</button>';
      }).join('') +
      '</div>';
  }).join('');

  const cta = sub
    ? '<div class="card card-pad">' +
      '<div class="flex between center"><span class="badge ok">' + ic('check') + esc(t('subscribed')) + '</span>' +
      '<span class="xs dim">' + esc(isAr() ? 'تقدمك في الكورس' : 'Your progress') + '</span></div>' +
      '<div class="mt10">' + progressBlock(c) + '</div>' +
      '<button class="btn pri block mt12" data-act="go" data-to="lesson/' + c.id + '/' + curLesson(c).id + '">' + ic('play') + esc(t('continueLearn')) + '</button></div>'
    : '<div class="card card-pad">' +
      '<div class="flex between center"><div><div class="tiny dim">' + esc(t('price')) + '</div>' +
      '<div class="xxl w6 tnum tight">' + esc(money(c.price)) + '</div></div>' +
      (c.price > 0 ? '<span class="badge lock">' + ic('lock') + esc(isAr() ? 'الشابترات مقفولة' : 'Chapters locked') + '</span>' : '<span class="badge ok">' + esc(t('free')) + '</span>') + '</div>' +
      '<button class="btn pri block mt12" data-act="subscribe" data-id="' + c.id + '">' + ic(c.price ? 'card' : 'play') + esc(c.price ? t('subscribe') : t('startNow')) + '</button>' +
      '<div class="tiny dim mt6" style="text-align:center">' + esc(isAr() ? 'الدفع وهمي في النسخة التجريبية' : 'Payments are mocked in this demo') + '</div></div>';

  return {
    title: L(c),
    sub: catName(c.cat) + ' · ' + c.list.length + ' ' + t('lessons') + ' · ' + (sub ? t('subscribed') : t('locked')),
    back: true,
    html:
      '<div class="hero"><div class="hero-art"><div class="grid-lines"></div>' + ic(glyph(c.cat)) +
      '<span class="hero-cat badge">' + esc(catName(c.cat)) + '</span></div>' +
      '<div class="hero-body">' +
      '<div class="flex g8" style="align-items:flex-start"><div class="lg w6 tight grow">' + esc(L(c)) + '</div>' +
      '<button class="iconbtn" data-act="save" data-id="' + c.id + '" aria-label="' + esc(t('save')) + '" style="margin-top:-4px">' + ic('tag') + '</button></div>' +
      '<div class="flex wrap g10 center mt8 xs dim">' +
      '<span class="flex g4 center" style="color:var(--warn)">' + ic('star') + '<span class="tnum" style="color:var(--tx)">' + c.rating + '</span></span>' +
      '<span>' + c.votes + ' ' + esc(isAr() ? 'تقييم' : 'reviews') + '</span>' +
      '<span>' + c.list.length + ' ' + esc(t('lessons')) + '</span>' +
      '<span>' + c.hours + ' ' + esc(t('hours')) + '</span>' +
      '<span>' + esc(t(c.level)) + '</span>' +
      '</div></div></div>' +
      '<div class="pad mt12">' + cta + '</div>' +
      '<div class="pad mt8"><button class="rowitem card" style="border:1px solid var(--line)" data-act="go" data-to="instructor/' + th.id + '">' +
      '<span class="avatar acc">' + esc(L(th).replace(/^(د\.|أ\.|م\.)\s*/, '').charAt(0)) + '</span>' +
      '<span class="grow"><span class="rt" style="display:block">' + esc(L(th)) + '</span><span class="rs" style="display:block">' + esc(isAr() ? th.roleAr : th.roleEn) + '</span></span>' +
      icChevFwd() + '</button></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('aboutCourse')) + '</div></div>' +
      '<div class="sm lead">' + esc(isAr() ? c.descAr : c.descEn) + '</div></div>' +
      '<div class="sec" style="padding-top:6px"><div class="sec-hd"><div class="sec-title">' + esc(t('chapters')) + '</div>' +
      '<span class="tiny dim">' + chapters.length + ' ' + esc(isAr() ? 'شابتر' : 'chapters') + '</span></div>' + chHtml + '</div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('reviews')) + '</div><button class="sec-link" data-act="soon">' + esc(t('viewAll')) + icChevFwd() + '</button></div>' +
      '<div class="card card-pad"><div class="rate-lg"><span class="rate-num tnum">' + c.rating + '</span>' +
      '<div><div>' + stars(c.rating) + '</div><div class="tiny dim mt4">' + c.votes + ' ' + esc(isAr() ? 'تقييم' : 'reviews') + '</div></div></div>' +
      '<div class="divider" style="margin:12px 0"></div>' +
      '<div class="flex g10"><span class="avatar">م</span><div class="grow"><div class="xs w5">' + esc(isAr() ? 'مريم ع.' : 'Mariam A.') + '</div>' +
      '<div>' + stars(5) + '</div><div class="xs muted mt4">' + esc(isAr() ? 'شرح منظم جدًا والأسئلة بعد كل باب بتثبت المعلومة.' : 'Very organised, the per-chapter questions make it stick.') + '</div></div></div>' +
      '</div></div>' +
      footer(),
    after() {
      if (PL.timer) { clearInterval(PL.timer); PL.timer = null; }
    }
  };
}

/* ---------- مشغل الدرس ---------- */
function screenLesson(args) {
  const c = course(args[0]) || COURSES[0];
  const l = c.list.find(x => x.id === args[1]) || c.list[0];
  const idx = c.list.indexOf(l);
  const sub = isSub(c);
  const can = sub || l.n <= 2;
  const th = teacher(c.t);
  const done = S.subs[c.id] && S.subs[c.id].done >= l.n;

  if (!can) {
    return {
      title: t('lesson') + ' ' + l.n,
      sub: L(c),
      back: true,
      html: '<div class="pad" style="padding-top:26px;text-align:center">' +
        '<span class="icobox" style="width:44px;height:44px;margin:0 auto 12px">' + ic('lock') + '</span>' +
        '<div class="lg w6">' + esc(isAr() ? 'الدرس ده مقفول' : 'This lesson is locked') + '</div>' +
        '<div class="sm dim mt6">' + esc(isAr() ? 'اشترك في الكورس عشان تفتح كل الدروس والكويزات.' : 'Subscribe to unlock every lesson and quiz.') + '</div>' +
        '<div class="card card-pad mt16"><div class="flex between center"><span class="sm muted">' + esc(L(c)) + '</span><span class="md w6 tnum">' + esc(money(c.price)) + '</span></div>' +
        '<button class="btn pri block mt12" data-act="subscribe" data-id="' + c.id + '">' + ic('card') + esc(t('subscribe')) + '</button></div>' +
        '<button class="btn ghost block mt8" data-act="go" data-to="course/' + c.id + '">' + esc(isAr() ? 'ارجع لصفحة الكورس' : 'Back to course') + '</button></div>'
    };
  }

  const next = c.list[idx + 1];
  const quiz = c.quiz ? QUIZZES[c.quiz] : null;
  const noteVal = S.notes[c.id + ':' + l.id] || '';
  const myRate = S.ratings[l.id] || 0;

  return {
    title: L(l),
    sub: L(c) + ' · ' + t('lesson') + ' ' + l.n + ' / ' + c.list.length,
    back: true,
    noTab: true,
    html:
      '<div class="stage" id="stage"><div class="poster">' + ic(glyph(c.cat)) + '</div>' +
      '<button class="playbtn" data-act="play">' + (PL.playing ? ic('pause') : ic('play')) + '</button>' +
      '<div class="stage-ctl"><span id="tcur" class="tnum">' + (PL.playing ? '00:' + String(Math.round(PL.p * 0.9)).padStart(2, '0') : '00:00') + '</span>' +
      '<span class="bar"><i id="tbar" style="width:' + (PL.p || 0) + '%"></i></span>' +
      '<span class="tnum">' + String(l.dur).padStart(2, '0') + ':00</span></div></div>' +
      '<div class="pad mt12"><div class="flex between center g10" style="align-items:flex-start">' +
      '<div class="grow"><div class="md w6 tight">' + esc(L(l)) + '</div>' +
      '<div class="xs dim mt4">' + esc(L(c)) + ' · ' + esc(t('lesson')) + ' ' + l.n + ' · ' + l.dur + ' ' + esc(t('minutes')) + '</div></div>' +
      (done ? '<span class="badge ok">' + ic('check') + esc(t('completed')) + '</span>' : '<span class="badge">' + esc(isAr() ? 'جاري' : 'In progress') + '</span>') + '</div>' +
      '<div class="flex g8 mt12"><button class="btn grow' + (done ? ' ok' : '') + '" data-act="done" data-cid="' + c.id + '" data-lid="' + l.id + '">' + ic('check') + esc(done ? t('completed') : (isAr() ? 'تم — سجّل كمكتمل' : 'Mark complete')) + '</button>' +
      (next ? '<button class="btn pri" data-act="openlesson" data-cid="' + c.id + '" data-lid="' + next.id + '" style="flex:1.2">' + esc(t('next')) + icChevFwd() + '</button>'
        : '<button class="btn" data-act="soon" style="flex:1.2">' + esc(isAr() ? 'مفيش فيديوهات تانية' : 'No more videos yet') + '</button>') + '</div>' +
      (next ? '<div class="card card-pad mt8" style="background:var(--panel-2)"><div class="tiny dim">' + esc(t('next')) + '</div><div class="sm w5 mt4">' + esc(L(next)) + '</div></div>' : '') +
      '</div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('attachments')) + '</div><span class="tiny dim">' + (c.atts ? c.atts.length : 0) + '</span></div>' +
      '<div class="list">' + (c.atts ? c.atts.map(a =>
        '<button class="rowitem" data-act="download" data-name="' + esc(L(a)) + '"><span class="icobox">' + ic('clip') + '</span>' +
        '<span class="grow"><span class="rt ell" style="display:block;font-weight:400">' + esc(L(a)) + '</span><span class="rs">' + a.s + '</span></span>' + ic('download') + '</button>').join('')
        : '<div class="rowitem" style="cursor:default"><span class="rs">' + esc(isAr() ? 'مفيش مرفقات للدرس ده' : 'No attachments') + '</span></div>') + '</div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('quiz')) + '</div></div>' +
      (quiz ? '<button class="rowitem card" style="border:1px solid var(--line)" data-act="go" data-to="quiz/' + quiz.id + '">' +
        '<span class="icobox">' + ic('help') + '</span><span class="grow"><span class="rt" style="display:block">' + esc(L(quiz)) + '</span>' +
        '<span class="rs">' + quiz.qs.length + ' ' + esc(isAr() ? 'أسئلة' : 'questions') + ' · ' + (S.quizBest[quiz.id] ? esc(t('bestScore')) + ' ' + S.quizBest[quiz.id] + '%' : esc(isAr() ? 'لسه مبدئتش' : 'Not started')) + '</span></span>' + icChevFwd() + '</button>'
        : '<div class="card card-pad xs dim">' + esc(isAr() ? 'مفيش كويز على الدرس ده' : 'No quiz for this lesson') + '</div>') + '</div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('notes')) + '</div><span class="tiny dim">' + esc(isAr() ? 'تلقائي' : 'auto') + '</span></div>' +
      '<textarea class="textarea" id="note" placeholder="' + esc(t('myNotes')) + '">' + esc(noteVal) + '</textarea>' +
      '<div class="tiny dim mt4" id="noteState">' + esc(t('myNotes')) + '</div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('rateThis')) + '</div></div>' +
      '<div class="flex g10 center">' + [1, 2, 3, 4, 5].map(n =>
        '<button data-act="rate" data-lid="' + l.id + '" data-n="' + n + '" style="color:' + (myRate >= n ? 'var(--warn)' : 'var(--line-3)') + '">' + ic('star') + '</button>').join('') +
      '<span class="xs dim">' + (myRate ? myRate + '/5' : esc(isAr() ? 'قيّم الدرس' : 'not rated')) + '</span></div></div>' +
      '<div class="sec"><button class="rowitem card" style="border:1px solid var(--line)" data-act="go" data-to="support">' +
      '<span class="icobox">' + ic('headset') + '</span><span class="grow"><span class="rt" style="display:block">' + esc(t('support')) + '</span>' +
      '<span class="rs">' + esc(isAr() ? 'مشكلة في الفيديو أو في الحساب؟ كلمنا' : 'Video or account issue? Talk to us') + '</span></span>' + icChevFwd() + '</button></div>' +
      footer(),
    after() {
      const note = $('#note');
      if (note) note.addEventListener('input', () => {
        S.notes[c.id + ':' + l.id] = note.value;
        const st = $('#noteState');
        if (st) st.textContent = isAr() ? 'بيتحفظ…' : 'Saving…';
        clearTimeout(note._t);
        note._t = setTimeout(() => {
          save();
          if (st) st.textContent = isAr() ? 'اتحفظ تلقائيًا' : 'Saved automatically';
        }, 450);
      });
    }
  };
}

/* ---------- أفعال الشاشات ١ ---------- */
ACT.play = () => {
  PL.playing = !PL.playing;
  const st = $('#stage');
  if (st) st.classList.toggle('playing', PL.playing);
  const btn = document.querySelector('.playbtn');
  if (btn) btn.innerHTML = PL.playing ? ic('pause') : ic('play');
  clearInterval(PL.timer);
  if (PL.playing) {
    PL.timer = setInterval(() => {
      PL.p = Math.min(100, PL.p + 2);
      const bar = $('#tbar'), cur = $('#tcur');
      if (bar) bar.style.width = PL.p + '%';
      if (cur) cur.textContent = '00:' + String(Math.round(PL.p * 0.9)).padStart(2, '0');
      if (PL.p >= 100) { clearInterval(PL.timer); PL.playing = false; }
    }, 300);
  }
};
ACT.subscribe = el => {
  const id = el.getAttribute('data-id');
  const c = course(id);
  if (!S.subs[id]) S.subs[id] = { done: 0 };
  save();
  toast(t('subscribedMsg'));
  if (parseHash().seg.join('/') === 'course/' + id) render(); else go('course/' + id);
};
ACT.openlesson = el => {
  go('lesson/' + el.getAttribute('data-cid') + '/' + el.getAttribute('data-lid'));
};
ACT.needsub = el => {
  toast(isAr() ? 'الدرس ده محتاج اشتراك' : 'This lesson needs a subscription', 'warn');
};
ACT.done = el => {
  const cid = el.getAttribute('data-cid'), lid = el.getAttribute('data-lid');
  const c = course(cid);
  const l = c.list.find(x => x.id === lid);
  if (!S.subs[cid]) S.subs[cid] = { done: 0 };
  if (S.subs[cid].done < l.n) S.subs[cid].done = l.n;
  save();
  toast(t('markedDone'));
  render();
};
ACT.download = el => toast((isAr() ? 'بيتحمّل: ' : 'Downloading: ') + el.getAttribute('data-name'));
ACT.save = el => {
  const id = el.getAttribute('data-id');
  const has = S.saved.indexOf(id) > -1;
  S.saved = has ? S.saved.filter(x => x !== id) : S.saved.concat(id);
  save();
  toast(has ? t('removedMsg') : t('savedMsg'));
  render();
};
ACT.rate = el => {
  S.ratings[el.getAttribute('data-lid')] = Number(el.getAttribute('data-n'));
  save(); toast(t('ratedMsg')); render();
};
