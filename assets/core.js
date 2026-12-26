/* ============================================================
   النواة: الحالة · الأيقونات · الهيدر · التاب بار · الراوتر
   ============================================================ */

const LSKEY = 'khatwa_d5_v1';
const DEFAULT_STATE = {
  logged: false, role: 'student', name: 'زياد', phone: '0106 138 6911',
  lang: 'ar', theme: 'dark', accent: 'cobalt',
  saved: ['c3', 'c5'],
  subs: { c2: { done: 9 }, c6: { done: 5 } },
  notes: {}, ratings: {}, quizBest: { q1: 80 },
  wallet: 365, notifRead: {}, cart: [],
  view: { instructors: 'list' }, last: 'home'
};

let S = (() => {
  try { return Object.assign({}, DEFAULT_STATE, JSON.parse(localStorage.getItem(LSKEY) || '{}')); }
  catch (e) { return Object.assign({}, DEFAULT_STATE); }
})();

function save() {
  try { localStorage.setItem(LSKEY, JSON.stringify(S)); } catch (e) {}
}

/* ---------- لغة ---------- */
const t = k => (STR[S.lang] && STR[S.lang][k] !== undefined ? STR[S.lang][k] : (STR.ar[k] !== undefined ? STR.ar[k] : k));
const L = o => (o && (o[S.lang] || o.ar)) || '';
const isAr = () => S.lang === 'ar';
const dir = () => (isAr() ? 'rtl' : 'ltr');

/* ---------- أرقام ---------- */
const money = n => (n === 0 ? t('free') : n.toLocaleString('en-US') + ' ج.م');
const nameT = () => (isAr() ? S.name : (S.name === 'زياد' ? 'Ziad' : S.name));
const num = n => Number(n).toLocaleString('en-US');

/* ---------- أيقونات ---------- */
const IC = {
  home: '<path d="M3.5 10.6 12 3.5l8.5 7.1V20a1 1 0 0 1-1 1h-4.6v-5.6H9.1V21H4.5a1 1 0 0 1-1-1z"/>',
  book: '<path d="M6.5 3H19v18H6.5A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3z"/><path d="M8.5 3v18"/>',
  layers: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 13 9 5 9-5"/>',
  bag: '<path d="M6 7h12l1 13.5H5z"/><path d="M9 7V5.2a3 3 0 0 1 6 0V7"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 21c0-3.7 3.4-5.8 7.5-5.8s7.5 2.1 7.5 5.8"/>',
  users: '<circle cx="9" cy="8.5" r="3.2"/><path d="M2.6 20c0-3.2 2.9-5.2 6.4-5.2s6.4 2 6.4 5.2"/><path d="M16.5 5.6a3.2 3.2 0 0 1 0 6"/><path d="M17.6 14.9c2.2.6 3.8 2.2 3.8 4.6"/>',
  search: '<circle cx="11" cy="11" r="6.6"/><path d="M20 20l-3.6-3.6"/>',
  bell: '<path d="M18 8.5a6 6 0 1 0-12 0c0 5.6-1.8 6.8-1.8 6.8h15.6S18 14.1 18 8.5"/><path d="M10.3 19.6a2 2 0 0 0 3.4 0"/>',
  lock: '<rect x="4.6" y="10.6" width="14.8" height="10.4" rx="1.6"/><path d="M8 10.6V7.4a4 4 0 0 1 8 0v3.2"/>',
  unlock: '<rect x="4.6" y="10.6" width="14.8" height="10.4" rx="1.6"/><path d="M8 10.6V7.4a4 4 0 0 1 7.6-1.7"/>',
  play: '<path d="M8.5 5.4v13.2L19 12z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="7.5" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/><rect x="13.3" y="5.5" width="3.2" height="13" rx="1" fill="currentColor" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="8.6"/><path d="M12 7.4V12l3 1.9"/>',
  download: '<path d="M12 4v11"/><path d="m8 11.4 4 4 4-4"/><path d="M5 20h14"/>',
  clip: '<path d="M19.4 11.3 11 19.7a4.7 4.7 0 0 1-6.7-6.6l8.2-8.2a3.2 3.2 0 0 1 4.5 4.5l-8.1 8.1a1.6 1.6 0 0 1-2.3-2.3l7.3-7.3"/>',
  help: '<circle cx="12" cy="12" r="8.6"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.2 1-1.2 1.9"/><path d="M12 17.1h.01"/>',
  note: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="m14.5 6.5 3 3"/>',
  headset: '<path d="M4.4 13.4v-1.2a7.6 7.6 0 0 1 15.2 0v1.2"/><path d="M4.4 13.4h2.6v6H5.6a1.2 1.2 0 0 1-1.2-1.2z"/><path d="M19.6 13.4H17v6h1.4a1.2 1.2 0 0 0 1.2-1.2z"/>',
  wallet: '<path d="M3.4 7.6h15.2a2 2 0 0 1 2 2v8.6a2 2 0 0 1-2 2H5.4a2 2 0 0 1-2-2z"/><path d="M3.4 7.6V6.4a2 2 0 0 1 2-2h10.4"/><circle cx="16.6" cy="13.9" r="1.1" fill="currentColor" stroke="none"/>',
  gear: '<path d="M4 7.2h7.2M16.8 7.2H20M4 12h2.6M12.2 12H20M4 16.8h8.4M18 16.8h2"/><circle cx="13.8" cy="7.2" r="2.1"/><circle cx="9.2" cy="12" r="2.1"/><circle cx="15.6" cy="16.8" r="2.1"/>',
  logout: '<path d="M14.6 12H3.8"/><path d="m7.6 8.2-3.8 3.8 3.8 3.8"/><path d="M11.6 4.4h6.2a2 2 0 0 1 2 2v11.2a2 2 0 0 1-2 2h-6.2"/>',
  grid: '<rect x="3.6" y="3.6" width="7" height="7" rx="1.2"/><rect x="13.4" y="3.6" width="7" height="7" rx="1.2"/><rect x="3.6" y="13.4" width="7" height="7" rx="1.2"/><rect x="13.4" y="13.4" width="7" height="7" rx="1.2"/>',
  list: '<path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12"/><path d="M4 6.5h.01M4 12h.01M4 17.5h.01"/>',
  star: '<path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z"/>',
  check: '<path d="m4.5 12.6 4.8 4.8L19.5 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  trend: '<path d="m3.5 17 5-5 4 3 8-8"/><path d="M15.5 7h5v5"/>',
  filter: '<path d="M3.5 5h17l-6.6 7.6v5.6l-3.8-1.9v-3.7z"/>',
  info: '<circle cx="12" cy="12" r="8.6"/><path d="M12 11v5.4M12 7.9h.01"/>',
  tag: '<path d="M20 12.4 12.4 20 3.6 11.2V3.6h7.6z"/><circle cx="7.6" cy="7.6" r="1.1" fill="currentColor" stroke="none"/>',
  eye: '<path d="M2.4 12S6 5.6 12 5.6 21.6 12 21.6 12 18 18.4 12 18.4 2.4 12 2.4 12z"/><circle cx="12" cy="12" r="2.8"/>',
  card: '<rect x="2.6" y="5.2" width="18.8" height="13.6" rx="2"/><path d="M2.6 10h18.8"/>',
  chat: '<path d="M4 5.2h16v10.6H9.4L4 19.6z"/>',
  phone: '<path d="M6.2 3.4h3l1.9 4.7-2 1.2a12.4 12.4 0 0 0 5.6 5.6l1.2-2 4.7 1.9v3a2 2 0 0 1-2 2A16.6 16.6 0 0 1 4.2 5.4a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="2.8" y="5" width="18.4" height="14" rx="2"/><path d="m3.4 6.6 8.6 6.2 8.6-6.2"/>',
  ext: '<path d="M14 4h6v6"/><path d="M20 4 11.4 12.6"/><path d="M18.4 14v4.4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4.4"/>',
  bookOpen: '<path d="M12 6.2C10 4.8 7.6 4.2 4 4.2v14.2c3.6 0 6 .6 8 2 2-1.4 4.4-2 8-2V4.2c-3.6 0-6 .6-8 2z"/><path d="M12 6.2v14.2"/>',
  shirt: '<path d="M8.4 3.2 12 5l3.6-1.8 4.4 3.2-2.2 3.2-2.2-1.1V21H8.4V8.5L6.2 9.6 4 6.4z"/>',
  medal: '<circle cx="12" cy="15.2" r="5.6"/><path d="m9.2 3.2 2.8 5.6 2.8-5.6"/>',
  shield: '<path d="m12 3 8 3v6c0 4.8-3.4 7.8-8 9-4.6-1.2-8-4.2-8-9V6z"/>',
  zap: '<path d="M13.4 2.6 4.8 14h5.8l-1 7.4L18.6 10h-5.8z"/>',
  copy: '<rect x="8.6" y="8.6" width="11.8" height="11.8" rx="1.8"/><path d="M15.4 5.6a1.8 1.8 0 0 0-1.8-1.8H5.4a1.8 1.8 0 0 0-1.8 1.8v8.2a1.8 1.8 0 0 0 1.8 1.8"/>',
  arrowUp: '<path d="M12 19V5"/><path d="m6 11 6-6 6 6"/>',
  arrowDown: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>'
};
function ic(name, cls) {
  const p = IC[name] || IC.info;
  return '<svg class="' + (cls || '') + '" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
}
const chevBack = () => (isAr() ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6');
const chevFwd = () => (isAr() ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6');
const icChevBack = () => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + chevBack() + '"/></svg>';
const icChevFwd = (cls) => '<svg class="chev ' + (cls || '') + '" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + chevFwd() + '"/></svg>';

/* ---------- دوم ---------- */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- توست ---------- */
let toastT = null;
function toast(msg, kind) {
  const el = $('#toast');
  el.className = 'toast show' + (kind ? ' ' + kind : '');
  el.innerHTML = ic(kind === 'warn' ? 'info' : 'check') + '<span>' + esc(msg) + '</span>';
  clearTimeout(toastT);
  toastT = setTimeout(() => { el.className = 'toast'; }, 2400);
}

/* ---------- helpers على الداتا ---------- */
const course = id => COURSES.find(c => c.id === id);
const teacher = id => TEACHERS[id];
const isSub = c => !!(S.subs[c.id] || c.price === 0);
const pct = c => {
  const sub = S.subs[c.id];
  if (!sub) return 0;
  return Math.round((sub.done / c.list.length) * 100);
};
const curLesson = c => {
  const sub = S.subs[c.id];
  const i = sub ? Math.min(sub.done, c.list.length - 1) : 0;
  return c.list[i];
};
const stars = (n, cls) => {
  let out = '';
  for (let i = 1; i <= 5; i++) { out += '<svg class="' + (i > Math.round(n) ? 'off ' : '') + (cls || '') + '" viewBox="0 0 24 24" fill="currentColor"><path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z"/></svg>'; }
  return '<span class="stars">' + out + '</span>';
};
const catName = id => { const c = CATS.find(x => x.id === id); return c ? L(c) : ''; };
const glyph = cat => ({ health: 'shield', sec: 'zap', code: 'grid', biz: 'trend', maps: 'tag', lang: 'chat' }[cat] || 'book');

/* ---------- الهيدر ---------- */
function renderHeader(ctx) {
  const hdr = $('#hdr');
  if (!ctx || ctx.chrome === false) { hdr.style.display = 'none'; return; }
  hdr.style.display = '';
  const back = ctx.back ? '<button class="iconbtn" data-act="back" aria-label="' + (isAr() ? 'رجوع' : 'Back') + '">' + icChevBack() + '</button>'
    : '<div class="logo-chip"><img src="assets/logo.png" alt="' + esc(t('app')) + '"></div>';
  const unread = NOTIFS.filter(n => n.unread && !S.notifRead[n.id]).length;
  const actions = ctx.actions === false ? '' :
    '<button class="iconbtn" data-act="go" data-to="notifications" aria-label="' + esc(t('notifications')) + '">' + ic('bell') + (unread ? '<span class="dot"></span>' : '') + '</button>' +
    '<button class="iconbtn" data-act="go" data-to="account" aria-label="' + esc(t('account')) + '" style="padding:0">' +
    '<span class="avatar' + (S.logged ? ' acc' : '') + '">' + esc((S.name || 'ز').trim().charAt(0)) + '</span></button>';
  hdr.innerHTML =
    '<div class="hdr-side">' + back + '</div>' +
    '<div class="hdr-main"><div class="hdr-title">' + esc(ctx.title || t('app')) + '</div>' +
    (ctx.sub ? '<div class="hdr-sub">' + esc(ctx.sub) + '</div>' : '') + '</div>' +
    '<div class="hdr-side">' + actions + '</div>';
}

/* ---------- التاب بار ---------- */
const TABS = [
  { id: 'home', ic: 'home', k: 'home' },
  { id: 'courses', ic: 'bookOpen', k: 'courses' },
  { id: 'packages', ic: 'layers', k: 'packages' },
  { id: 'store', ic: 'bag', k: 'store' },
  { id: 'account', ic: 'user', k: 'account' }
];
function renderTab(tab) {
  const bar = $('#tabbar');
  if (!tab) { bar.style.display = 'none'; return; }
  bar.style.display = '';
  bar.innerHTML = TABS.map(x =>
    '<button class="tab' + (x.id === tab ? ' on' : '') + '" data-act="go" data-to="' + x.id + '">' +
    ic(x.ic) + '<span>' + esc(t(x.k)) + '</span></button>').join('');
  bar.classList.remove('hide');
}

/* ---------- الراوتر ---------- */
const ROUTES = {
  '': { fn: 'screenHome', tab: 'home' },
  splash: { fn: 'screenSplash', chrome: false },
  auth: { fn: 'screenAuth', chrome: false },
  home: { fn: 'screenHome', tab: 'home' },
  courses: { fn: 'screenCourses', tab: 'courses' },
  course: { fn: 'screenCourse', tab: 'courses', back: true },
  lesson: { fn: 'screenLesson', tab: null, back: true },
  quiz: { fn: 'screenQuiz', tab: null, back: true },
  instructors: { fn: 'screenInstructors', tab: 'home', back: true },
  instructor: { fn: 'screenInstructor', tab: 'home', back: true },
  packages: { fn: 'screenPackages', tab: 'packages' },
  store: { fn: 'screenStore', tab: 'store' },
  account: { fn: 'screenAccount', tab: 'account' },
  'my-courses': { fn: 'screenMyCourses', tab: 'account', back: true },
  saved: { fn: 'screenSaved', tab: 'account', back: true },
  notifications: { fn: 'screenNotifications', tab: 'account', back: true },
  wallet: { fn: 'screenWallet', tab: 'account', back: true },
  settings: { fn: 'screenSettings', tab: 'account', back: true },
  support: { fn: 'screenSupport', tab: 'account', back: true },
  admin: { fn: 'screenAdmin', tab: null, back: true }
};

function parseHash() {
  const raw = (location.hash || '').replace(/^#\/?/, '');
  const [p, qs] = raw.split('?');
  const seg = p.split('/').filter(Boolean);
  return { seg, q: new URLSearchParams(qs || '') };
}

let scrollTick = 0;
function render() {
  const { seg, q } = parseHash();
  const key = seg[0] || '';
  const def = ROUTES[key] || ROUTES[''];
  const fn = window[def.fn];
  const out = (fn ? fn(seg.slice(1), q) : { html: '<div class="empty">404</div>' }) || {};
  const view = $('#view');
  view.className = 'view' + (def.tab ? '' : ' no-tab');
  view.innerHTML = out.html || '';
  S.last = key || 'home'; save();
  renderHeader({
    chrome: def.chrome !== false && out.chrome !== false,
    title: out.title !== undefined ? out.title : t(key || 'home'),
    sub: out.sub || '',
    back: def.back || out.back || false,
    actions: out.actions
  });
  renderTab(def.tab && out.noTab !== true ? def.tab : null);
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (typeof out.after === 'function') out.after();
  // إعادة أي عدّاد مؤقت
  if (out.tick) { clearInterval(scrollTick); scrollTick = setInterval(out.tick, 500); }
}

function go(to) {
  if (to === 'back') { history.length > 1 ? history.back() : (location.hash = '#/home'); return; }
  if (/^#?\//.test(to) || to.indexOf('/') > -1) { location.hash = to.charAt(0) === '#' ? to : '#/' + to.replace(/^\//, ''); return; }
  location.hash = '#/' + to;
}

/* ---------- الثيم واللغة ---------- */
function applyTheme() {
  const html = document.documentElement;
  html.setAttribute('data-theme', S.theme);
  html.setAttribute('data-accent', S.accent);
  html.setAttribute('lang', S.lang);
  html.setAttribute('dir', dir());
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', S.theme === 'dark' ? '#0c0c0e' : '#ffffff');
}

/* ---------- أحداث عامة ---------- */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.getAttribute('data-act');
  const to = el.getAttribute('data-to');
  switch (act) {
    case 'go': go(to); break;
    case 'back': go('back'); break;
    case 'toast': toast(el.getAttribute('data-msg') || t('soon')); break;
    case 'soon': toast(t('soon'), 'warn'); break;
    case 'role': S.role = el.getAttribute('data-role'); save(); render(); break;
    case 'lang': S.lang = el.getAttribute('data-lang'); save(); applyTheme(); render(); break;
    case 'theme': S.theme = el.getAttribute('data-theme') || (S.theme === 'dark' ? 'light' : 'dark'); save(); applyTheme(); render(); break;
    case 'accent': S.accent = el.getAttribute('data-accent'); save(); applyTheme(); render(); break;
    default:
      if (window.ACT && window.ACT[act]) window.ACT[act](el, e);
  }
});

/* سكرول: البوتوم بار يختفي مع النزول ويرجع مع الطلوع */
let lastY = 0, lastDir = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const bar = $('#tabbar');
  if (!bar || bar.style.display === 'none') { lastY = y; return; }
  if (y < 40) { bar.classList.remove('hide'); lastY = y; return; }
  const d = y - lastY;
  if (Math.abs(d) < 6) return;
  if (d > 0 && y > 80) bar.classList.add('hide');
  else if (d < 0) bar.classList.remove('hide');
  lastY = y;
}, { passive: true });
