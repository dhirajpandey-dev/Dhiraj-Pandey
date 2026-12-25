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
  function toggle() {
    root.classList.add('theme-anim');
    if (isDark()) delete root.dataset.theme; else root.dataset.theme = 'dark';
    try { localStorage.setItem(KEY, isDark() ? 'dark' : 'light'); } catch (e) {}
    document.querySelectorAll('.theme-toggle').forEach(sync);
    setTimeout(function () { root.classList.remove('theme-anim'); }, 350);
  }
  function add() {
    var bar = document.querySelector('.nav-right');
    if (!bar || bar.querySelector('.theme-toggle')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'theme-toggle'; btn.innerHTML = '<span class="tt-knob" aria-hidden="true"><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg></span>';
    btn.addEventListener('click', toggle);
    sync(btn);
    // one switch that stays visible on every screen size: just before "Get in touch" (or the menu button on phones)
    bar.insertBefore(btn, bar.querySelector('.nav-btn') || bar.querySelector('#burger'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
