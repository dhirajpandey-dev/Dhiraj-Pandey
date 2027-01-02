/* Home page video banner.
   Headings and captions are in index.html (section id="vHero"), one .vh-slide per scene, in video order.
   To use a different video: replace assets/video/hero.mp4, hero-mobile.mp4 and hero-poster.jpg,
   keep every scene the same length, and set that length (seconds) below.
   Footage: Mixkit, Stock Video Free License (clips 41540, 2034, 41537, 4765, 827). */
(function () {
  var SCENE_SECONDS = 6;
  var v = document.getElementById('vhVideo'), btn = document.getElementById('vhPause');
  if (!v) return;
  var slides = [].slice.call(document.querySelectorAll('#vhSlides .vh-slide')), segs = [].slice.call(document.querySelectorAll('#vhSegs .vh-seg'));
  var N = slides.length, current = 0, ticking = false;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  var userPaused = !!still;

  /* split headings into words so they can rise one after another */
  slides.forEach(function (s) {
    var h = s.querySelector('h2'), words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', words.join(' ')); h.textContent = '';
    words.forEach(function (w, i) {
      var o = document.createElement('span'), n = document.createElement('span');
      o.className = 'w'; o.setAttribute('aria-hidden', 'true'); n.textContent = w; n.style.setProperty('--i', i);
      o.appendChild(n); h.appendChild(o); if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
  });
  /* replay the entrance for the first heading */
  slides[0].classList.remove('on'); void slides[0].offsetWidth; slides[0].classList.add('on');

  function show(i) {
    if (i === current) return;
    slides[current].classList.remove('on'); slides[i].classList.add('on'); current = i;
  }
  function paint() {
    var t = (v.currentTime + .5) % (N * SCENE_SECONDS), i = Math.floor(t / SCENE_SECONDS) % N;
    show(i);
    segs.forEach(function (s, k) { s.firstChild.style.setProperty('--p', k < i ? 1 : k > i ? 0 : ((t / SCENE_SECONDS) % 1).toFixed(3)); });
  }
  function tick() { paint(); if (v.paused) ticking = false; else requestAnimationFrame(tick); }
  function load() { if (!v.src) v.src = innerWidth <= 700 ? v.dataset.srcSmall : v.dataset.src; }
  function play() { load(); var p = v.play(); if (p) p.catch(sync); }
  function sync() {
    btn.classList.toggle('is-paused', v.paused);
    btn.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
  }
  v.addEventListener('play', function () { sync(); if (!ticking) { ticking = true; requestAnimationFrame(tick); } });
  v.addEventListener('pause', sync);
  v.addEventListener('seeked', paint);
  segs.forEach(function (s, i) {
    s.addEventListener('click', function () {
      var go = function () { v.currentTime = i * SCENE_SECONDS + .05; };
      load(); if (v.readyState) go(); else { v.addEventListener('loadedmetadata', go, { once: true }); v.load(); }
    });
  });
  btn.addEventListener('click', function () { userPaused = !v.paused; if (userPaused) v.pause(); else play(); });
  /* only runs while the banner is on screen */
  new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) v.pause(); else if (!userPaused) play();
  }, { threshold: .05 }).observe(v);
  sync();
})();
