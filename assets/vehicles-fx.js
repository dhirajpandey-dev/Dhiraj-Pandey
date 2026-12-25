/* Sensorise: live "connected vehicles" layer drawn over the Connected Vehicles photo.
   Rings under each vehicle, links between neighbours with travelling data pulses,
   and a roadside tower sending signal waves. Points are % of the original 5:3 photo. */
(function () {
  var CARS = [[15,92],[19,75],[32,72],[37,81],[43,69],[45,60],[66,71],[69,80],[77,75],[84,69],[91,78]];
  var TOWER = [57,30], SRC = 5 / 3;
  var imgs = document.querySelectorAll('img[src*="connected-vehicles.jpg"]');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var coarse = matchMedia('(pointer: coarse)').matches;
  var LINKS = [];
  CARS.forEach(function (a, i) {
    CARS.map(function (b, j) { return [j, Math.hypot(a[0] - b[0], (a[1] - b[1]) * 1.6)]; })
      .filter(function (p) { return p[0] !== i; })
      .sort(function (p, q) { return p[1] - q[1]; }).slice(0, 2)
      .forEach(function (p) { var j = p[0]; if (!LINKS.some(function (l) { return l[0] === j && l[1] === i; })) LINKS.push([i, j]); });
  });

  Array.prototype.forEach.call(imgs, function (img, n) {
    var m = /[?&]w=(\d+)&(?:amp;)?h=(\d+)/.exec(img.getAttribute('src') || '');
    if (!m || +m[1] < 900) return;                 /* skip small thumbnails */
    var aspect = m[1] / m[2], host = img.parentNode;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    var cv = document.createElement('canvas');
    cv.className = 'cv-fx'; cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1';
    img.insertAdjacentElement('afterend', cv);
    var x = cv.getContext('2d'), W = 0, H = 0, dpr = 1, vis = false, last = 0, t0 = performance.now() + n * 600;

    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, coarse ? 1.5 : 2);
      W = host.clientWidth; H = host.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    /* original-photo % -> canvas px, following the served crop, object-fit:cover and any parallax transform */
    function mapper() {
      var r = img.getBoundingClientRect(), p = host.getBoundingClientRect();
      var fw = 1, fh = 1;
      if (aspect < SRC) fw = aspect / SRC; else fh = SRC / aspect;
      var x0 = (1 - fw) / 2, y0 = (1 - fh) / 2, b = r.width / r.height, dw, dh;
      if (b > aspect) { dw = r.width; dh = r.width / aspect; } else { dh = r.height; dw = r.height * aspect; }
      var ox = r.left - p.left + (r.width - dw) / 2, oy = r.top - p.top + (r.height - dh) / 2;
      return { k: dw / 1000, f: function (c) { return [ox + ((c[0] / 100 - x0) / fw) * dw, oy + ((c[1] / 100 - y0) / fh) * dh]; } };
    }
    function draw(now) {
      var t = reduce ? 1.2 : Math.max(0, now - t0) / 1000, M = mapper(), k = M.k;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); x.lineCap = 'round';
      var P = CARS.map(M.f), T = M.f(TOWER);
      LINKS.forEach(function (l, i) {
        var a = P[l[0]], c = P[l[1]];
        x.strokeStyle = 'rgba(120,240,220,.5)'; x.lineWidth = 1.3; x.setLineDash([4, 6]); x.lineDashOffset = -t * 18;
        x.beginPath(); x.moveTo(a[0], a[1]); x.lineTo(c[0], c[1]); x.stroke(); x.setLineDash([]);
        var u = (t * .45 + i * .27) % 1, px = a[0] + (c[0] - a[0]) * u, py = a[1] + (c[1] - a[1]) * u, g = x.createRadialGradient(px, py, 0, px, py, 9);
        g.addColorStop(0, '#fff'); g.addColorStop(.4, 'rgba(140,255,200,.8)'); g.addColorStop(1, 'rgba(19,179,160,0)');
        x.fillStyle = g; x.beginPath(); x.arc(px, py, 9, 0, 7); x.fill();
      });
      for (var r = 0; r < 3; r++) {
        var q = (t * .6 + r / 3) % 1;
        x.strokeStyle = 'rgba(140,255,210,' + (1 - q) * .8 + ')'; x.lineWidth = 2;
        x.beginPath(); x.arc(T[0], T[1], 6 + q * 52 * k, Math.PI * 1.1, Math.PI * 1.9); x.stroke();
      }
      P.forEach(function (c, i) {
        if (i % 2) return;
        var g = x.createLinearGradient(T[0], T[1], c[0], c[1]);
        g.addColorStop(0, 'rgba(140,255,210,.55)'); g.addColorStop(1, 'rgba(140,255,210,0)');
        x.strokeStyle = g; x.lineWidth = 1; x.beginPath(); x.moveTo(T[0], T[1]); x.lineTo(c[0], c[1]); x.stroke();
      });
      x.fillStyle = '#fff'; x.beginPath(); x.arc(T[0], T[1], 4, 0, 7); x.fill();
      P.forEach(function (c, i) {
        var s = .45 + CARS[i][1] / 100 * .9, base = 34 * s * k, oy = 6 * s * k;
        for (var r = 0; r < 2; r++) {
          var q = (t * .55 + i * .13 + r / 2) % 1, rr = base * (.55 + q * .9);
          x.strokeStyle = 'rgba(120,245,215,' + (1 - q) * .9 + ')'; x.lineWidth = Math.max(1, 2 * s * k);
          x.beginPath(); x.ellipse(c[0], c[1] + oy, rr, rr * .34, 0, 0, 7); x.stroke();
        }
        var g = x.createRadialGradient(c[0], c[1] + oy, 0, c[0], c[1] + oy, base * .7);
        g.addColorStop(0, 'rgba(120,245,215,.35)'); g.addColorStop(1, 'rgba(120,245,215,0)');
        x.fillStyle = g; x.beginPath(); x.ellipse(c[0], c[1] + oy, base * .7, base * .24, 0, 0, 7); x.fill();
        x.fillStyle = '#fff'; x.beginPath(); x.arc(c[0], c[1] - 4 * s * k, Math.max(1.6, 2.4 * s * k), 0, 7); x.fill();
      });
    }
    function loop(now) {
      if (!vis) return;
      requestAnimationFrame(loop);
      if (coarse && now - last < 33) return;      /* 30 fps on phones */
      last = now; draw(now);
    }
    size();
    addEventListener('resize', function () { size(); if (reduce) draw(0); }, { passive: true });
    new IntersectionObserver(function (e) {
      var was = vis; vis = e[0].isIntersecting;
      if (vis && !was) { size(); if (reduce) draw(0); else requestAnimationFrame(loop); }
    }).observe(host);
  });
})();
