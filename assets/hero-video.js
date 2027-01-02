/* Home page video banner.
   To use a different video: replace assets/video/hero.mp4, hero-mobile.mp4 and hero-poster.jpg,
   then set how many seconds each scene lasts and its label below.
   Footage: Mixkit, Stock Video Free License (clips 41540, 2034, 41537, 4765, 827). */
(function () {
  var SCENE_SECONDS = 5;
  var SCENES = [
    ['Connected Vehicles', 'connected-vehicles.html'],
    ['Smart Infrastructure', 'smart-infrastructure.html'],
    ['State Backend Solution', 'ais-140-backend.html'],
    ['Healthcare', 'healthcare.html'],
    ['Intelligent Villages', 'intelligent-villages.html']
  ];
  var v = document.getElementById('vhVideo'), tag = document.getElementById('vhTag'), btn = document.getElementById('vhPause');
  if (!v) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var userPaused = !!still, current = 0;
  function load() { if (!v.src) v.src = innerWidth <= 700 ? v.dataset.srcSmall : v.dataset.src; }
  function play() { load(); var p = v.play(); if (p) p.catch(sync); }
  function sync() {
    btn.classList.toggle('is-paused', v.paused);
    btn.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
  }
  v.addEventListener('play', sync); v.addEventListener('pause', sync);
  v.addEventListener('timeupdate', function () {
    var i = Math.floor((v.currentTime + .5) / SCENE_SECONDS) % SCENES.length;
    if (i === current) return;
    current = i; tag.textContent = SCENES[i][0]; tag.href = SCENES[i][1];
  });
  btn.addEventListener('click', function () { userPaused = !v.paused; if (userPaused) v.pause(); else play(); });
  /* only runs while the banner is on screen */
  new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) v.pause(); else if (!userPaused) play();
  }, { threshold: .05 }).observe(v);
  sync();
})();
