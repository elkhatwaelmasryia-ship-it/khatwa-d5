/* تشغيل التطبيق */
(function boot() {
  // معاينة سريعة للحالات: ?theme=light&lang=en&accent=teal
  try {
    const q = new URLSearchParams(location.search);
    if (q.get('theme')) S.theme = q.get('theme');
    if (q.get('lang')) S.lang = q.get('lang');
    if (q.get('accent')) S.accent = q.get('accent');
    if (q.get('login')) S.logged = true;
    if (q.get('theme') || q.get('lang') || q.get('accent') || q.get('login')) save();
  } catch (e) {}
  applyTheme();
  const hasHash = location.hash && location.hash.length > 2;
  if (!hasHash) {
    let seen = null;
    try { seen = sessionStorage.getItem('khatwa_splash'); } catch (e) {}
    if (!seen) {
      try { sessionStorage.setItem('khatwa_splash', '1'); } catch (e) {}
      location.replace('#/splash');
    } else {
      location.replace(S.logged ? '#/' + (S.last && S.last !== 'splash' && S.last !== 'auth' ? S.last : 'home') : '#/auth');
    }
  }
  window.addEventListener('hashchange', render);
  render();
})();
