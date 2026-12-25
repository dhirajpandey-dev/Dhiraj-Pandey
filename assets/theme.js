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
    btn.type = 'button'; btn.className = 'theme-toggle'; btn.innerHTML = '<span class="tt-sky" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="s1"></i><i class="s2"></i><i class="s3"></i></span><span class="tt-knob" aria-hidden="true"></span>';
    btn.addEventListener('click', toggle);
    sync(btn);
    // one switch that stays visible on every screen size: just before "Get in touch" (or the menu button on phones)
    bar.insertBefore(btn, bar.querySelector('.nav-btn') || bar.querySelector('#burger'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
