/* Sensorise website – light/dark mode switch in the header */
(function () {
  var root = document.documentElement, KEY = 'sensorise-theme';
  var isDark = function () { return root.dataset.theme === 'dark'; };
  function sync(btn) {
    var d = isDark();
    btn.setAttribute('role', 'switch'); btn.setAttribute('aria-checked', d ? 'true' : 'false');
    btn.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
    btn.title = d ? 'Light mode' : 'Dark mode';
  }
  function apply() {
    if (isDark()) delete root.dataset.theme; else root.dataset.theme = 'dark';
    root.style.background = '';
    var cs = document.querySelector('meta[name=color-scheme]'); if (cs) cs.content = isDark() ? 'dark' : 'only light';
    try { localStorage.setItem(KEY, isDark() ? 'dark' : 'light'); } catch (e) {}
    document.querySelectorAll('.theme-toggle').forEach(sync);
  }
  /* The whole page fades as one picture (cheap for the graphics card) instead of animating every element. */
  var run = 0;
  function toggle() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { apply(); return; }
    var id = ++run, done = function () { if (id === run) root.classList.remove('theme-vt'); };
    root.classList.add('theme-vt');
    if (document.startViewTransition) {
      document.startViewTransition(apply).finished.then(done, done);
      return;
    }
    // older browsers: a sheet in the old page colour fades away over the new theme
    var veil = document.createElement('div');
    veil.style.cssText = 'position:fixed;inset:0;z-index:99999;pointer-events:none;background:' + (isDark() ? '#0b1622' : '#f6f9fc') + ';transition:opacity .45s ease';
    document.body.appendChild(veil); apply();
    requestAnimationFrame(function () { requestAnimationFrame(function () { veil.style.opacity = '0'; done(); }); });
    setTimeout(function () { veil.remove(); }, 600);
  }
  function make(cls) {
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'theme-toggle ' + cls; btn.innerHTML = '<span class="tt-knob" aria-hidden="true"><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></span>';
    btn.addEventListener('click', toggle);
    sync(btn);
    return btn;
  }
  function add() {
    if (document.querySelector('.theme-toggle')) return;
    /* large screens: in the top bar; phones and tablets: beside the menu button. CSS shows only one. */
    var top = document.querySelector('.tb-right'), bar = document.querySelector('.nav-right');
    if (top) top.appendChild(make('tt-top'));
    if (bar) bar.insertBefore(make('tt-bar'), bar.querySelector('#burger'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
