/* ============================================================
   الشاشات: كويز · محاضرين · باقات · متجر · حساب · محفظة · إعدادات · دعم · أدمن
   ============================================================ */

const QS = { stage: 'perf', i: 0, answers: {}, id: null };
const ST = { cat: 'all', cart: [] };

/* ---------- الكويز ---------- */
function screenQuiz(args) {
  const q = QUIZZES[args[0]] || QUIZZES.q1;
  const c = course(q.course);
  if (QS.id !== q.id) { QS.id = q.id; QS.stage = 'perf'; QS.i = 0; QS.answers = {}; }
  const fq = (typeof arguments[1] === 'object' && arguments[1]) ? arguments[1] : null;
  const fstage = fq && fq.get ? fq.get('stage') : null;
  if (fstage && QS.forced !== location.hash && ['perf', 'q', 'result', 'review'].indexOf(fstage) > -1) {
    QS.forced = location.hash;
    QS.stage = fstage;
    if (fstage === 'q') { QS.i = 1; QS.answers = { 0: 1 }; }
    if (fstage === 'result' || fstage === 'review') { QS.answers = { 0: 0, 1: 1, 2: 1, 3: 2, 4: 1 }; }
  }
  const best = S.quizBest[q.id] || 0;

  if (QS.stage === 'perf') {
    const attempts = best ? 2 : 0;
    return {
      title: L(q), sub: L(c), back: true, noTab: true,
      html: '<div class="pad" style="padding-top:18px">' +
        '<div class="card card-pad">' +
        '<div class="flex between center"><span class="badge acc">' + esc(t('quiz')) + '</span><span class="tiny dim">' + q.qs.length + ' ' + esc(isAr() ? 'أسئلة' : 'questions') + '</span></div>' +
        '<div class="lg w6 mt10">' + esc(L(q)) + '</div>' +
        '<div class="xs dim mt4">' + esc(isAr() ? 'النجاح من ' + q.pass + '% — بتقدر تعيد المحاولة زي ما تحب.' : 'Pass mark ' + q.pass + '% — retry as often as you like.') + '</div>' +
        '<div class="divider" style="margin:12px 0"></div>' +
        '<div class="kpis" style="border:0">' +
        '<div class="kpi" style="padding-inline-start:0"><div class="kpi-l">' + esc(t('bestScore')) + '</div><div class="kpi-v tnum">' + (best || '—') + (best ? '<small>%</small>' : '') + '</div></div>' +
        '<div class="kpi"><div class="kpi-l">' + esc(t('attempts')) + '</div><div class="kpi-v tnum">' + attempts + '</div></div>' +
        '<div class="kpi"><div class="kpi-l">' + esc(isAr() ? 'النجاح' : 'Pass') + '</div><div class="kpi-v tnum">' + q.pass + '<small>%</small></div></div>' +
        '</div></div>' +
        '<button class="btn pri block lg mt14" data-act="qstart">' + ic('play') + esc(t('start')) + '</button>' +
        '<button class="btn ghost block mt8" data-act="go" data-to="course/' + c.id + '">' + esc(isAr() ? 'ارجع للكورس' : 'Back to course') + '</button>' +
        '</div>'
    };
  }

  if (QS.stage === 'q') {
    const i = QS.i, qq = q.qs[i], ans = QS.answers[i];
    return {
      title: L(q), sub: t('question') + ' ' + (i + 1) + ' ' + t('of') + ' ' + q.qs.length, back: true, noTab: true,
      html: '<div class="pad" style="padding-top:14px">' +
        '<div class="flex between center"><div class="qdots">' + q.qs.map((x, k) =>
          '<i class="' + (k === i ? 'cur' : QS.answers[k] !== undefined ? 'done' : '') + '"></i>').join('') + '</div>' +
        '<span class="tiny dim tnum" dir="ltr">' + (i + 1) + ' / ' + q.qs.length + '</span></div>' +
        '<div class="md w6 mt14" style="line-height:1.6">' + esc(L(qq)) + '</div>' +
        qq.o.map((o, k) => '<button class="opt' + (ans === k ? ' sel' : '') + '" data-act="qpick" data-k="' + k + '">' +
          '<span class="k">' + (isAr() ? ['أ', 'ب', 'ج', 'د'][k] : ['A', 'B', 'C', 'D'][k]) + '</span>' +
          '<span class="grow">' + esc(L({ ar: o[0], en: o[1] })) + '</span>' +
          (ans === k ? ic('check') : '') + '</button>').join('') +
        '<div class="flex g8 mt16">' +
        '<button class="btn grow' + (i === 0 ? ' ghost' : '') + '" data-act="qprev"' + (i === 0 ? ' disabled' : '') + '>' + icChevBack() + esc(t('prev')) + '</button>' +
        (i === q.qs.length - 1
          ? '<button class="btn pri grow" data-act="qsubmit"' + (Object.keys(QS.answers).length < q.qs.length ? ' disabled' : '') + '>' + esc(t('submit')) + '</button>'
          : '<button class="btn pri grow" data-act="qnext"' + (ans === undefined ? ' disabled' : '') + '>' + esc(t('next')) + icChevFwd() + '</button>') +
        '</div>' +
        '<div class="tiny dim mt10" style="text-align:center">' + esc(t('answered')) + ': ' + Object.keys(QS.answers).length + ' · ' + esc(t('unanswered')) + ': ' + (q.qs.length - Object.keys(QS.answers).length) + '</div>' +
        '</div>'
    };
  }

  // result / review
  const correct = q.qs.reduce((n, qq, k) => n + (QS.answers[k] === qq.a ? 1 : 0), 0);
  const score = Math.round((correct / q.qs.length) * 100);
  const pass = score >= q.pass;

  if (QS.stage === 'review') {
    return {
      title: t('review'), sub: L(q), back: true, noTab: true,
      html: '<div class="pad" style="padding-top:14px">' + q.qs.map((qq, k) => {
        const ok = QS.answers[k] === qq.a;
        return '<div class="card card-pad mt8">' +
          '<div class="flex between center"><span class="tiny dim">' + esc(t('question')) + ' ' + (k + 1) + '</span>' +
          '<span class="badge ' + (ok ? 'ok' : '') + '" style="' + (ok ? '' : 'color:var(--danger);border-color:rgba(210,84,74,.4);background:rgba(210,84,74,.08)') + '">' + (ok ? esc(t('correct')) : esc(t('wrong'))) + '</span></div>' +
          '<div class="sm w5 mt6">' + esc(L(qq)) + '</div>' +
          qq.o.map((o, oi) =>
            '<div class="opt' + (oi === qq.a ? ' right' : oi === QS.answers[k] ? ' wrong' : '') + '" style="pointer-events:none">' +
            '<span class="k">' + (isAr() ? ['أ', 'ب', 'ج', 'د'][oi] : ['A', 'B', 'C', 'D'][oi]) + '</span>' +
            '<span class="grow">' + esc(L({ ar: o[0], en: o[1] })) + '</span>' +
            (oi === qq.a ? ic('check') : oi === QS.answers[k] ? ic('x') : '') + '</div>').join('') +
          '</div>';
      }).join('') +
      '<button class="btn pri block mt14" data-act="qstart">' + esc(t('retry')) + '</button>' +
      '<button class="btn ghost block mt8" data-act="go" data-to="course/' + c.id + '">' + esc(isAr() ? 'ارجع للكورس' : 'Back to course') + '</button></div>'
    };
  }

  return {
    title: t('result'), sub: L(q), back: true, noTab: true,
    html: '<div class="pad" style="padding-top:20px;text-align:center">' +
      '<div class="score-ring" style="margin:0 auto">' +
      '<svg width="96" height="96" viewBox="0 0 96 96"><circle cx="48" cy="48" r="44" fill="none" stroke="var(--line-2)" stroke-width="3"/>' +
      '<circle cx="48" cy="48" r="44" fill="none" stroke="' + (pass ? 'var(--ok)' : 'var(--danger)') + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (score * 2.765) + ' 999"/></svg>' +
      '<span class="v tnum">' + score + '%</span></div>' +
      '<div class="lg w6 mt14">' + esc(pass ? (isAr() ? 'ناجح — تمام' : 'Passed') : (isAr() ? 'محتاج تحاول تاني' : 'Not passed yet')) + '</div>' +
      '<div class="xs dim mt4">' + esc(t('correct')) + ': ' + correct + ' · ' + esc(t('wrong')) + ': ' + (q.qs.length - correct) + '</div>' +
      '<div class="kpis mt16" style="text-align:start"><div class="kpi"><div class="kpi-l">' + esc(t('yourScore')) + '</div><div class="kpi-v tnum">' + score + '<small>%</small></div></div>' +
      '<div class="kpi"><div class="kpi-l">' + esc(t('bestScore')) + '</div><div class="kpi-v tnum">' + Math.max(best, score) + '<small>%</small></div></div>' +
      '<div class="kpi"><div class="kpi-l">' + esc(isAr() ? 'النجاح' : 'Pass') + '</div><div class="kpi-v tnum">' + q.pass + '<small>%</small></div></div></div>' +
      '<button class="btn block lg mt14" data-act="qreview">' + ic('eye') + esc(t('review')) + '</button>' +
      '<button class="btn block mt8" data-act="qstart">' + esc(t('retry')) + '</button>' +
      '<button class="btn ghost block mt8" data-act="go" data-to="course/' + c.id + '">' + esc(isAr() ? 'ارجع للكورس' : 'Back to course') + '</button>' +
      '</div>'
  };
}
ACT.qstart = () => { QS.stage = 'q'; QS.i = 0; QS.answers = {}; render(); };
ACT.qpick = el => { QS.answers[QS.i] = Number(el.getAttribute('data-k')); render(); };
ACT.qnext = () => { const q = QUIZZES[QS.id]; if (QS.i < q.qs.length - 1) { QS.i++; render(); } };
ACT.qprev = () => { if (QS.i > 0) { QS.i--; render(); } };
ACT.qsubmit = () => {
  const q = QUIZZES[QS.id];
  const correct = q.qs.reduce((n, qq, k) => n + (QS.answers[k] === qq.a ? 1 : 0), 0);
  const score = Math.round((correct / q.qs.length) * 100);
  if (score > (S.quizBest[QS.id] || 0)) { S.quizBest[QS.id] = score; save(); }
  QS.stage = 'result'; render();
};
ACT.qreview = () => { QS.stage = 'review'; render(); };

/* ---------- المحاضرين ---------- */
function screenInstructors() {
  const view = S.view.instructors || 'list';
  const list = Object.values(TEACHERS);
  const cards = list.map(x => view === 'grid'
    ? '<button class="icard" data-act="go" data-to="instructor/' + x.id + '">' +
      '<span class="avatar acc">' + esc(L(x).replace(/^(د\.|أ\.|م\.)\s*/, '').charAt(0)) + '</span>' +
      '<span class="sm w5 ell" style="max-width:100%">' + esc(L(x)) + '</span>' +
      '<span class="tiny dim ell" style="max-width:100%">' + esc(isAr() ? x.roleAr : x.roleEn) + '</span>' +
      '<span class="flex g4 center mt4"><span class="tiny tnum" style="color:var(--warn)">★ ' + x.rating + '</span>' +
      '<span class="tiny dim">· ' + x.courses + ' ' + esc(t('coursesN')) + '</span></span></button>'
    : '<button class="rowitem" data-act="go" data-to="instructor/' + x.id + '">' +
      '<span class="avatar md acc">' + esc(L(x).replace(/^(د\.|أ\.|م\.)\s*/, '').charAt(0)) + '</span>' +
      '<span class="grow"><span class="rt" style="display:block">' + esc(L(x)) + '</span>' +
      '<span class="rs" style="display:block">' + esc(isAr() ? x.roleAr : x.roleEn) + ' · ' + x.courses + ' ' + esc(t('coursesN')) + '</span></span>' +
      '<span style="text-align:end;flex:none"><span class="xs tnum" style="color:var(--warn)">★ ' + x.rating + '</span>' +
      '<span class="tiny dim" style="display:block">' + num(x.students) + ' ' + esc(t('studentsN')) + '</span></span>' + icChevFwd() + '</button>').join('');

  return {
    title: t('instructors'), sub: list.length + ' ' + (isAr() ? 'محاضر' : 'instructors'), back: true,
    html: '<div class="pad mt10"><div class="flex between center">' +
      '<div class="seg">' +
      '<button class="seg-i' + (view === 'list' ? ' on' : '') + '" data-act="view" data-v="list">' + ic('list') + esc(t('list')) + '</button>' +
      '<button class="seg-i' + (view === 'grid' ? ' on' : '') + '" data-act="view" data-v="grid">' + ic('grid') + esc(t('grid')) + '</button></div>' +
      '<span class="tiny dim">' + esc(isAr() ? 'مرتب حسب التقييم' : 'Sorted by rating') + '</span></div></div>' +
      '<div class="pad mt10">' + (view === 'grid'
        ? '<div class="grid2">' + cards + '</div>'
        : '<div class="list">' + cards + '</div>') + '</div>' + footer()
  };
}
ACT.view = el => { S.view.instructors = el.getAttribute('data-v'); save(); render(); };

function screenInstructor(args) {
  const x = TEACHERS[args[0]] || TEACHERS.t1;
  const cs = COURSES.filter(c => c.t === x.id);
  const groups = {};
  cs.forEach(c => { (groups[c.cat] = groups[c.cat] || []).push(c); });
  return {
    title: L(x), sub: isAr() ? x.roleAr : x.roleEn, back: true,
    html: '<div class="pad mt14"><div class="flex g12">' +
      '<span class="avatar lg acc">' + esc(L(x).replace(/^(د\.|أ\.|م\.)\s*/, '').charAt(0)) + '</span>' +
      '<div class="grow"><div class="md w6">' + esc(L(x)) + '</div>' +
      '<div class="xs dim">' + esc(isAr() ? x.roleAr : x.roleEn) + '</div>' +
      '<div class="flex g8 center mt6"><span class="badge">' + ic('star') + x.rating + '</span>' +
      '<span class="badge">' + ic('users') + num(x.students) + '</span>' +
      '<span class="badge">' + x.years + ' ' + esc(isAr() ? 'سنة خبرة' : 'yrs') + '</span></div></div></div>' +
      '<div class="sm lead mt14">' + esc(isAr() ? x.bioAr : x.bioEn) + '</div>' +
      '<div class="flex g8 mt14"><button class="btn grow" data-act="go" data-to="support">' + ic('chat') + esc(isAr() ? 'تواصل' : 'Message') + '</button>' +
      '<button class="btn grow" data-act="toast" data-msg="' + esc(isAr() ? 'اللينك اتنسخ' : 'Link copied') + '">' + ic('copy') + esc(isAr() ? 'مشاركة' : 'Share') + '</button></div></div>' +
      Object.keys(groups).map(cat =>
        '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(catName(cat)) + '</div><span class="tiny dim">' + groups[cat].length + ' ' + esc(t('coursesN')) + '</span></div>' +
        '<div class="list">' + groups[cat].map(c => courseRow(c)).join('') + '</div></div>').join('') +
      footer()
  };
}

/* ---------- الباقات ---------- */
function screenPackages() {
  return {
    title: t('packages'), sub: isAr() ? 'وفّر لما تاخد أكتر من كورس' : 'Save when you bundle',
    html: '<div class="pad mt12">' +
      '<div class="banner-acc">' + ic('tag') + '<div class="xs muted">' + esc(isAr() ? 'خصم ٢٠٪ على باقة الثانوي لحد آخر ديسمبر.' : '20% off the secondary bundle until Dec 31.') + '</div></div></div>' +
      PACKAGES.map(p => {
        const old = Math.round(p.price / 0.78);
        return '<div class="pad mt10"><div class="card">' +
          '<div class="hero-art" style="height:104px">' + ic('layers') +
          '<span class="hero-cat badge acc">' + esc(t('bundle')) + '</span>' +
          '<span style="position:absolute;inset-block-end:8px;inset-inline-end:10px;font-size:10px;color:var(--tx-3)">' + p.n + ' ' + esc(t('coursesN')) + '</span></div>' +
          '<div class="card-pad"><div class="md w6">' + esc(L(p)) + '</div>' +
          '<div class="mt8">' + (isAr() ? p.featsAr : p.featsEn).map(f =>
            '<div class="flex g6 center xs muted" style="margin-top:5px">' + ic('check', 'xs') + '<span>' + esc(f) + '</span></div>').join('') + '</div>' +
          '<div class="flex between center mt12"><div><div class="lg w6 tnum">' + esc(money(p.price)) + '</div>' +
          '<div class="tiny dim tnum" style="text-decoration:line-through">' + esc(money(p.old)) + '</div></div>' +
          '<button class="btn pri" data-act="subpkg" data-id="' + p.id + '">' + esc(isAr() ? 'اشترك في الباقة' : 'Subscribe') + '</button></div>' +
          '</div></div></div>';
      }).join('') +
      '<div class="pad mt10"><div class="xs dim" style="text-align:center">' + esc(isAr() ? 'الدفع وهمي في النسخة التجريبية.' : 'Payments are mocked in this demo.') + '</div></div>' +
      footer()
  };
}
ACT.subpkg = el => toast(t('subscribedMsg'));

/* ---------- المتجر ---------- */
function screenStore() {
  const cats = [{ id: 'all', ar: 'الكل', en: 'All' }, { id: 'apparel', ar: 'ملابس', en: 'Apparel' }, { id: 'handouts', ar: 'مذكرات', en: 'Handouts' }, { id: 'gifts', ar: 'هدايا', en: 'Gifts' }];
  let list = PRODUCTS.slice();
  if (ST.cat !== 'all') list = list.filter(p => p.catAr === (cats.find(c => c.id === ST.cat) || {}).ar);
  const n = S.cart.length;
  return {
    title: t('store'), sub: list.length + ' ' + (isAr() ? 'منتج' : 'products'),
    html: '<div class="chips mt10">' + cats.map(c =>
      '<button class="chip' + (ST.cat === c.id ? ' on' : '') + '" data-act="scat" data-cat="' + c.id + '">' + esc(L(c)) + '</button>').join('') + '</div>' +
      (n ? '<div class="pad mt10"><div class="rowitem card" style="border:1px solid var(--line)"><span class="icobox">' + ic('bag') + '</span>' +
        '<span class="grow"><span class="rt" style="display:block">' + esc(t('cart')) + ' · ' + n + '</span>' +
        '<span class="rs">' + esc(isAr() ? 'إتمام الشراء' : 'Checkout') + '</span></span>' +
        '<button class="btn xs soon" data-act="soon">' + esc(t('soon')) + '</button></div></div>' : '') +
      '<div class="pad mt10"><div class="grid2">' + list.map(p =>
        '<div class="pcard"><div class="pcard-art">' + ic(p.icon) +
        '<span style="position:absolute;inset-block-start:6px;inset-inline-start:6px" class="badge">' + esc(isAr() ? p.catAr : p.catEn) + '</span></div>' +
        '<div class="pcard-b"><div class="pcard-t ell">' + esc(L(p)) + '</div>' +
        '<div class="pcard-f"><span class="sm w6 tnum">' + esc(money(p.price)) + '</span>' +
        '<button class="btn xs" data-act="buy" data-id="' + p.id + '">' + ic('plus') + esc(t('buy')) + '</button></div></div></div>').join('') + '</div></div>' +
      '<div class="pad mt10"><div class="xs dim" style="text-align:center">' + esc(isAr() ? 'الدفع وهمي — السلة شغالة كنموذج.' : 'Payments mocked — cart is a demo.') + '</div></div>' +
      footer()
  };
}
ACT.scat = el => { ST.cat = el.getAttribute('data-cat'); render(); };
ACT.buy = el => {
  const p = PRODUCTS.find(x => x.id === el.getAttribute('data-id'));
  if (p && S.cart.indexOf(p.id) < 0) S.cart.push(p.id);
  save(); toast((isAr() ? 'اتضاف للسلة: ' : 'Added: ') + L(p));
  if (parseHash().seg[0] === 'store') render();
};

/* ---------- الحساب ---------- */
function screenAccount() {
  const subs = COURSES.filter(c => S.subs[c.id]);
  const unread = NOTIFS.filter(n => n.unread && !S.notifRead[n.id]).length;
  const row = (to, icn, label, val) =>
    '<button class="rowitem" data-act="go" data-to="' + to + '"><span class="icobox">' + ic(icn) + '</span>' +
    '<span class="grow"><span class="rt" style="display:block;font-weight:400">' + esc(label) + '</span></span>' +
    (val ? '<span class="xs dim tnum">' + esc(val) + '</span>' : '') + icChevFwd() + '</button>';
  return {
    title: t('account'), sub: nameT() + ' · ' + t(S.role),
    html: '<div class="pad mt14"><div class="card card-pad">' +
      '<div class="flex g12"><span class="avatar lg acc">' + esc(nameT().charAt(0)) + '</span>' +
      '<div class="grow"><div class="md w6">' + esc(S.name) + '</div>' +
      '<div class="xs dim">' + esc(t(S.role)) + ' · ' + esc(isAr() ? 'تالتة ثانوي' : 'Grade 12') + '</div>' +
      '<div class="tiny dim mt4 tnum" dir="ltr">' + esc(S.phone) + '</div></div>' +
      '<button class="iconbtn" data-act="go" data-to="settings">' + ic('gear') + '</button></div>' +
      '<div class="divider" style="margin:12px 0"></div>' +
      '<div class="kpis" style="border:0"><div class="kpi" style="padding-inline-start:0"><div class="kpi-l">' + esc(t('myCourses')) + '</div><div class="kpi-v tnum">' + subs.length + '</div></div>' +
      '<div class="kpi"><div class="kpi-l">' + esc(t('saved')) + '</div><div class="kpi-v tnum">' + S.saved.length + '</div></div>' +
      '<div class="kpi"><div class="kpi-l">' + esc(t('wallet')) + '</div><div class="kpi-v tnum">' + S.wallet + '<small> ج.م</small></div></div></div>' +
      '</div></div>' +
      '<div class="pad mt12"><div class="list">' +
      row('my-courses', 'bookOpen', t('myCourses'), subs.length + '') +
      row('saved', 'tag', t('saved'), S.saved.length + '') +
      row('notifications', 'bell', t('notifications'), unread ? unread + '' : '') +
      row('wallet', 'wallet', t('wallet'), S.wallet + ' ج.م') +
      '</div></div>' +
      '<div class="pad mt12"><div class="list">' +
      row('settings', 'gear', t('settings'), '') +
      row('support', 'headset', t('support'), '') +
      row('admin', 'trend', t('admin') + ' · demo', '') +
      '</div></div>' +
      '<div class="pad mt12"><button class="btn block danger" data-act="logout">' + ic('logout') + esc(t('logout')) + '</button></div>' +
      '<div class="pad mt14"><div class="xs dim" style="text-align:center">' + esc(t('aiNote')) + '</div></div>' +
      footer()
  };
}
ACT.logout = () => { S.logged = false; save(); go('auth'); };

function screenMyCourses() {
  const subs = COURSES.filter(c => S.subs[c.id]);
  return {
    title: t('myCourses'), sub: subs.length + ' ' + t('coursesN'), back: true,
    html: subs.length ? '<div class="pad mt12">' + subs.map(c =>
      '<div class="card card-pad mt8"><div class="flex g10">' +
      '<span class="thumb"><span class="cat">' + esc(catName(c.cat)) + '</span>' + ic(glyph(c.cat)) + '</span>' +
      '<div class="grow"><div class="sm w6 ell">' + esc(L(c)) + '</div>' +
      '<div class="tiny dim ell">' + esc(L(teacher(c.t))) + ' · ' + c.list.length + ' ' + esc(t('lessons')) + '</div></div>' +
      '<span class="badge ok">' + pct(c) + '%</span></div>' +
      '<div class="mt10">' + progressBlock(c) + '</div>' +
      '<div class="flex g8 mt10"><button class="btn pri sm grow" data-act="go" data-to="lesson/' + c.id + '/' + curLesson(c).id + '">' + ic('play') + esc(t('continueLearn')) + '</button>' +
      '<button class="btn sm" data-act="go" data-to="course/' + c.id + '">' + esc(t('details')) + '</button></div></div>').join('') + '</div>'
      : '<div class="empty">' + ic('bookOpen') + esc(isAr() ? 'لسه مشترك في كورس' : 'No courses yet') + '</div>' + footer(),
  };
}

function screenSaved() {
  const list = S.saved.map(id => course(id)).filter(Boolean);
  return {
    title: t('saved'), sub: list.length + ' ' + t('coursesN'), back: true,
    html: list.length
      ? '<div class="pad mt12"><div class="list">' + list.map(c =>
        '<div class="flex" style="border-bottom:1px solid var(--line)"><div class="grow">' + courseRow(c) + '</div>' +
        '<button class="iconbtn" data-act="unsave" data-id="' + c.id + '" style="align-self:center;margin-inline-end:6px">' + ic('x') + '</button></div>').join('') + '</div></div>'
      : '<div class="empty">' + ic('tag') + esc(t('emptySaved')) + '</div>' + footer(),
  };
}
ACT.unsave = el => {
  const id = el.getAttribute('data-id');
  S.saved = S.saved.filter(x => x !== id); save(); toast(t('removedMsg')); render();
};

function screenNotifications() {
  const unread = NOTIFS.filter(n => n.unread && !S.notifRead[n.id]).length;
  return {
    title: t('notifications'), sub: unread ? unread + ' ' + (isAr() ? 'جديد' : 'new') : t('emptyNotif'), back: true,
    actions: false,
    html: '<div class="pad mt10"><div class="flex between center">' +
      '<span class="xs dim">' + NOTIFS.length + ' ' + (isAr() ? 'إشعار' : 'items') + '</span>' +
      '<button class="btn xs" data-act="readall">' + ic('check') + esc(t('allNotifications')) + '</button></div></div>' +
      '<div class="pad mt10"><div class="list">' + NOTIFS.map(n => {
        const read = S.notifRead[n.id] || !n.unread;
        return '<button class="notif' + (read ? ' read' : '') + '" data-act="readone" data-id="' + n.id + '" style="width:100%;text-align:start">' +
          '<span class="u"></span><span class="grow"><span class="sm" style="display:block;color:var(--tx)">' + esc(isAr() ? n.ar : n.en) + '</span>' +
          '<span class="tiny dim">' + esc(isAr() ? n.at : n.atEn) + '</span></span></button>';
      }).join('') + '</div></div>' + footer()
  };
}
ACT.readall = () => { NOTIFS.forEach(n => S.notifRead[n.id] = true); save(); toast(isAr() ? 'اتقرأ الكل' : 'All read'); render(); };
ACT.readone = el => { S.notifRead[el.getAttribute('data-id')] = true; save(); render(); };

function screenWallet() {
  return {
    title: t('wallet'), sub: S.wallet + ' ج.م', back: true,
    html: '<div class="pad mt12"><div class="walletsum">' +
      '<div class="tiny dim">' + esc(t('balance')) + '</div>' +
      '<div class="xxl w6 tnum mt4">' + S.wallet + ' <span class="sm dim">ج.م</span></div>' +
      '<div class="flex g8 mt12"><button class="btn pri grow" data-act="topup">' + ic('plus') + esc(t('topUp')) + '</button>' +
      '<button class="btn grow soon" data-act="soon">' + ic('card') + esc(isAr() ? 'طرق الدفع' : 'Methods') + ' · ' + esc(t('soon')) + '</button></div></div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('transactions')) + '</div></div>' +
      '<div class="list">' + TXS.map(x =>
        '<div class="txrow"><span class="icobox">' + ic(x.dir === 'in' ? 'arrowDown' : 'arrowUp') + '</span>' +
        '<span class="grow"><span class="sm" style="display:block">' + esc(isAr() ? x.ar : x.en) + '</span>' +
        '<span class="tiny dim">' + esc(isAr() ? x.at : x.atEn) + '</span></span>' +
        '<span class="sm w6 tnum" dir="ltr" style="color:' + (x.dir === 'in' ? 'var(--ok)' : 'var(--tx-2)') + '">' + (x.v > 0 ? '+' : '') + x.v + ' ج.م</span></div>').join('') + '</div></div>' + footer()
  };
}
ACT.topup = () => { S.wallet += 200; save(); toast(isAr() ? 'اتضاف ٢٠٠ ج.م (وهمي)' : 'EGP 200 added (demo)'); render(); };

/* ---------- الإعدادات ---------- */
const ACCENTS = [
  { id: 'cobalt', c: '#4e6bff' }, { id: 'indigo', c: '#7c5cff' }, { id: 'teal', c: '#2f9e8f' },
  { id: 'green', c: '#3e9e6e' }, { id: 'amber', c: '#c08a2e' }, { id: 'crimson', c: '#c2544a' }
];
function screenSettings() {
  return {
    title: t('settings'), sub: isAr() ? 'المظهر واللغة' : 'Appearance & language', back: true,
    html: '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('appearance')) + '</div></div>' +
      '<div class="list">' +
      '<div class="rowitem" style="cursor:default"><span class="icobox">' + ic(S.theme === 'dark' ? 'shield' : 'eye') + '</span>' +
      '<span class="grow"><span class="rt" style="display:block;font-weight:400">' + esc(t('darkMode')) + '</span>' +
      '<span class="rs">' + esc(S.theme === 'dark' ? (isAr() ? 'مفعّل' : 'On') : (isAr() ? 'مقفول' : 'Off')) + '</span></span>' +
      '<button class="switch' + (S.theme === 'dark' ? ' on' : '') + '" data-act="theme" aria-label="theme"></button></div>' +
      '<div class="rowitem" style="cursor:default;display:block">' +
      '<div class="flex between center"><span class="rt" style="font-weight:400">' + esc(t('accent')) + '</span>' +
      '<span class="tiny dim">' + esc(isAr() ? 'أكسنت واحد بس' : 'one accent') + '</span></div>' +
      '<div class="swatches mt10">' + ACCENTS.map(a =>
        '<button class="swatch' + (S.accent === a.id ? ' on' : '') + '" data-act="accent" data-accent="' + a.id + '" style="background:' + a.c + '" aria-label="' + a.id + '"></button>').join('') + '</div></div>' +
      '<div class="rowitem" style="cursor:default;display:block">' +
      '<div class="rt" style="font-weight:400;margin-bottom:8px">' + esc(t('language')) + '</div>' +
      '<div class="seg"><button class="seg-i' + (S.lang === 'ar' ? ' on' : '') + '" data-act="lang" data-lang="ar">العربية</button>' +
      '<button class="seg-i' + (S.lang === 'en' ? ' on' : '') + '" data-act="lang" data-lang="en">English</button></div></div>' +
      '</div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(isAr() ? 'البيانات' : 'Data') + '</div></div>' +
      '<div class="list"><button class="rowitem" data-act="reset"><span class="icobox">' + ic('info') + '</span>' +
      '<span class="grow"><span class="rt" style="display:block;font-weight:400">' + esc(isAr() ? 'إعادة ضبط النسخة التجريبية' : 'Reset demo data') + '</span>' +
      '<span class="rs">' + esc(isAr() ? 'يرجّع التقدم والمحفوظات لحالتها الأصلية' : 'Restores progress and saved items') + '</span></span>' + icChevFwd() + '</button></div></div>' +
      '<div class="sec"><div class="xs dim">' + esc(t('aiNote')) + '</div></div>' + footer()
  };
}
ACT.reset = () => {
  localStorage.removeItem(LSKEY);
  S = Object.assign({}, DEFAULT_STATE, { logged: true });
  save(); applyTheme(); render(); toast(isAr() ? 'اتضبطت البيانات' : 'Reset done');
};

/* ---------- الدعم ---------- */
function screenSupport() {
  return {
    title: t('support'), sub: isAr() ? 'بنرد في أقل من ساعة' : 'We reply within an hour', back: true,
    html: '<div class="pad mt12"><div class="list">' +
      '<button class="rowitem" data-act="toast" data-msg="' + esc(isAr() ? 'واتساب: 0100 000 0000' : 'WhatsApp: 0100 000 0000') + '"><span class="icobox">' + ic('chat') + '</span><span class="grow"><span class="rt" style="display:block;font-weight:400">' + esc(isAr() ? 'واتساب' : 'WhatsApp') + '</span><span class="rs" dir="ltr">0100 000 0000</span></span>' + icChevFwd() + '</button>' +
      '<button class="rowitem" data-act="toast" data-msg="' + esc(isAr() ? 'اتصال: 19 000' : 'Call: 19 000') + '"><span class="icobox">' + ic('phone') + '</span><span class="grow"><span class="rt" style="display:block;font-weight:400">' + esc(isAr() ? 'اتصال' : 'Call') + '</span><span class="rs" dir="ltr">19 000</span></span>' + icChevFwd() + '</button>' +
      '<button class="rowitem" data-act="toast" data-msg="support@khatwa.academy"><span class="icobox">' + ic('mail') + '</span><span class="grow"><span class="rt" style="display:block;font-weight:400">' + esc(isAr() ? 'إيميل' : 'Email') + '</span><span class="rs" dir="ltr">support@khatwa.academy</span></span>' + icChevFwd() + '</button>' +
      '</div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('ticket')) + '</div></div>' +
      '<div class="card card-pad"><label class="field" style="margin-top:0"><span>' + esc(t('subject')) + '</span>' +
      '<div class="selectwrap"><select class="select" id="t-subj">' +
      [isAr() ? 'مشكلة في الفيديو' : 'Video issue', isAr() ? 'مشكلة في الدفع' : 'Payment issue', isAr() ? 'الاشتراك مش فاتح' : 'Subscription locked', isAr() ? 'اقتراح' : 'Suggestion'].map(s => '<option>' + esc(s) + '</option>').join('') +
      '</select>' + ic('arrowDown') + '</div></label>' +
      '<label class="field"><span>' + esc(t('message')) + '</span><textarea class="textarea" id="t-msg" placeholder="' + esc(isAr() ? 'اكتب المشكلة بالتفصيل…' : 'Describe the issue…') + '"></textarea></label>' +
      '<button class="btn pri block mt12" data-act="ticket">' + ic('send') + esc(t('send')) + '</button></div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(isAr() ? 'أسئلة متكررة' : 'FAQ') + '</div></div>' +
      '<div class="list">' + [
        [isAr() ? 'إزاي أفتح الشابترات المقفولة؟' : 'How do I unlock chapters?', isAr() ? 'اشترك في الكورس من صفحته، والشابترات كلها بتفتح فورًا.' : 'Subscribe from the course page and everything unlocks.'],
        [isAr() ? 'الفيديو واقف — أعمل إيه؟' : 'Video keeps stopping?', isAr() ? 'جرّب تشبك على واي فاي تاني أو تقلل الجودة من المشغل.' : 'Try another network or lower the quality in the player.'],
        [isAr() ? 'الدفع بيشتغل إزاي؟' : 'How does payment work?', isAr() ? 'الدفع لسه في النسخة التجريبية وهمي.' : 'Payments are mocked in this demo.']
      ].map(([q, a]) => '<div class="rowitem" style="display:block;cursor:default"><div class="rt" style="font-weight:500">' + esc(q) + '</div><div class="rs">' + esc(a) + '</div></div>').join('') + '</div></div>' + footer()
  };
}
ACT.ticket = () => {
  const m = $('#t-msg');
  if (m && !m.value.trim()) { toast(isAr() ? 'اكتب الرسالة الأول' : 'Write a message first', 'warn'); return; }
  toast(t('ticketMsg'));
  if (m) m.value = '';
};

/* ---------- لوحة الأدمن ---------- */
function screenAdmin() {
  const a = ADMIN;
  const max = Math.max.apply(null, a.chart);
  const days = t('days');
  return {
    title: t('admin'), sub: isAr() ? 'نسخة خفيفة · بيانات وهمية' : 'Light version · demo data', back: true, noTab: true,
    html: '<div class="pad mt12"><div class="kpis" style="grid-template-columns:1fr 1fr">' +
      '<div class="kpi"><div class="kpi-l">' + esc(t('students')) + '</div><div class="kpi-v tnum">' + num(a.stats.students) + '</div></div>' +
      '<div class="kpi" style="border-inline-end:0"><div class="kpi-l">' + esc(t('subscriptions')) + '</div><div class="kpi-v tnum">' + a.stats.subs + '</div></div>' +
      '<div class="kpi" style="border-top:1px solid var(--line)"><div class="kpi-l">' + esc(t('revenue')) + '</div><div class="kpi-v tnum">' + num(a.stats.revenue) + '<small> ج.م</small></div></div>' +
      '<div class="kpi" style="border-top:1px solid var(--line);border-inline-end:0"><div class="kpi-l">' + esc(t('courses')) + '</div><div class="kpi-v tnum">' + a.stats.courses + '</div></div>' +
      '</div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('weekActivity')) + '</div><span class="tiny dim">' + esc(isAr() ? 'اشتراكات / يوم' : 'subs / day') + '</span></div>' +
      '<div class="card card-pad"><div class="chart">' + a.chart.map((v, i) =>
        '<div class="c' + (i === a.chart.length - 1 ? '' : '') + '"><i style="height:' + Math.round((v / max) * 56) + 'px"></i><span>' + esc(days[(i + 1) % 7]) + '</span></div>').join('') + '</div></div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('recentSubs')) + '</div><button class="sec-link" data-act="soon">' + esc(t('viewAll')) + icChevFwd() + '</button></div>' +
      '<div class="card" style="overflow-x:auto"><table class="table"><thead><tr>' +
      '<th>' + esc(isAr() ? 'الطالب' : 'Student') + '</th><th>' + esc(t('course')) + '</th><th>' + esc(t('price')) + '</th><th>' + esc(isAr() ? 'الحالة' : 'Status') + '</th></tr></thead><tbody>' +
      a.rows.map(r => '<tr><td class="s">' + esc(isAr() ? r.ar : r.en) + '</td><td>' + esc(isAr() ? r.course : r.courseEn) + '</td>' +
        '<td class="tnum">' + r.price + ' ج.م</td>' +
        '<td>' + (r.st === 'paid' ? '<span class="badge ok">' + esc(isAr() ? 'مدفوع' : 'Paid') + '</span>'
          : r.st === 'pending' ? '<span class="badge">' + esc(isAr() ? 'معلّق' : 'Pending') + '</span>'
            : '<span class="badge" style="color:var(--danger)">' + esc(isAr() ? 'مرتجع' : 'Refund') + '</span>') + '</td></tr>').join('') +
      '</tbody></table></div></div>' +
      '<div class="sec"><div class="sec-hd"><div class="sec-title">' + esc(t('courseStatus')) + '</div></div>' +
      '<div class="list">' + COURSES.slice(0, 6).map(c =>
        '<div class="rowitem" style="cursor:default"><span class="thumb" style="width:44px;height:28px">' + ic(glyph(c.cat), 'xs') + '</span>' +
        '<span class="grow"><span class="sm ell" style="display:block">' + esc(L(c)) + '</span>' +
        '<span class="tiny dim">' + c.list.length + ' ' + esc(t('lessons')) + ' · ' + esc(money(c.price)) + '</span></span>' +
        '<button class="switch' + (c.price ? ' on' : '') + '" data-act="soon" aria-label="toggle"></button></div>').join('') + '</div></div>' +
      '<div class="sec"><div class="xs dim">' + esc(isAr() ? 'لوحة الأدمن في النسخة الكاملة فيها طلاب، كورسات، محاضرين، مبيعات، رسائل وإعدادات — هنا نسخة خفيفة للعرض.' : 'The full dashboard covers students, courses, instructors, sales, messages and settings — this is a light demo.') + '</div></div>' +
      footer()
  };
}
