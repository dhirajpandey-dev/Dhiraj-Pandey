/* Sensorise website – home page design extras (loaded after script.js) */
/* ---------- 19. PRODUCT VISUALS: start their animations when seen ---------- */
{
  const pv = $$('.pvis');
  if (pv.length) { const io = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('vis', e.isIntersecting); if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .2 }); pv.forEach(p => io.observe(p)); }
  // pause looping decorations while they are off screen
  const cm = $('#coverMap'); if (cm) new IntersectionObserver(([e]) => cm.classList.toggle('vis', e.isIntersecting)).observe(cm);
}

/* ---------- 20. COVERAGE WORLD MAP (lights up once when it comes into view) ---------- */
{
  const map = $('#coverMap');
  if (map) {
    const M = { cols: 180, rows: 67, top: 76, step: 2, b64: 'AAAAIJsZAPD//wAAAAAABwD6B4ABAAAAAAAPgAAA/P8PAAAAAAYA/h8AAAAAAAAAuD/jH8D/PwAAAAAwsPv//wMfAADgf1D4z7gP+P8HAAAfAAD7/////z8Ig////3C+4YH/AwAA/D/5/////////+/9/////wdu+A90APB//P//////////APz///+fwgE/gAOA7+///////////wf4////f4AD4AEAAH7+/////////38/AP/4//8HeAIAAADgJ/7///////9/GACAAfj//4B/AAAACDD8////////D2AAAAQA//8/8A8AAIBA4f///////38ABwAAAOj//9//AQAAJvz/////////DzAAAAAA/P//+T8AAKD3//////////8DAQAAAED///8fAgAAwP//////////LwAAAAAA4P////EAAAD///////////8AAAAAAAD///+/AAAA4P8fPv7/////BwAAAAAA8P//fwIAAAC+/MD7/////z8GAAAAAAD///8HAAAA/jSPOP////9/EAAAAAAA8P//HwAAAOBDkP/n////vwMBAAAAAAD+//8AAAAAPDD6f/7///8xAAAAAAAA4P//DwAAAAB8APD/////P8YAAAAAAAD4/38AAAAA/AcA//////+DAQAAAAAAAP//AwAAAOD/M/j/////fwgAAAAAAADQ/xkAAAAA/v//v/////8HAAAAAAAAAP4DAgAAAPD///fz////fwAAAAAAAACAHyAAAACA//9/f/j///8DAAAAAAAAAPABAAAAAPz//+9/8P//XwAAAAAAAAAAHkAAAADA/////A/+938AAAAAAAAAAOAjGAAAAPz//99/wB9/AAAAAAAAAAAA+IMQAADA////+QP44AcEAAAAAAAAAAA6AAAAAPz//78PgAP6QAAAAAAAAAAAAA8AAADA////NwA4gB8MAAAAAAAAAACAAAAAAPz///8IAAPoAQEAAAAAAAAAAAh/AACA////fwAwgAQKAAAAAAAAAAAA+g8AAPj///8HAAQIgAEAAAAAAAAAAID/BQAAfv//PwAAAAERAAAAAAAAAAAA+P8AAADA//8DAAA0GAAAAAAAAAAAAID/HwAAAPj/HwAAgMMBAAAAAAAAAAAA/P8BAACA/38AAAAwHgAAAAAAAAAAAMD//wAAAPj/BwAAAOMEDQAAAAAAAAAA/v9/AAAA/z8AAABgCPBDAAAAAAAAAOD//w8AAPD/AQAAAAgA+AkAAAAAAAAA/P//AQAA/j8AAAAABoALAgAAAAAAAID//w8AAOD/AwAAAAAAAAEAAAAAAAAA+P9/AAAA/j8AAAAAABACAAAAAAAAAAD//wcAAPD/QwAAAACgIwAAAAAAAAAA4P9/AAAA/z8GAAAAAH8GAAAAAAAAAAD4/wMAAPD/cAAAAAD4fwAAAAAAAAAAgP8/AAAA/wcDAAAAwP8PAAAAAAAAAAD4/wEAAOD/MAAAAID//wEAAAAAAAAAgP8HAAAA/g8DAAAA+P8/AAAAAAAAAAD4PwAAAOA/AAAAAID//wcAAAAAAAAAwP8DAAAA/AMAAAAA+P9/AAAAAAAAAAD8HwAAAIAfAAAAAAD//wcAAAAAAAAAwP8AAAAA+AEAAAAA8PM/AAAAAAAAAAD8BwAAAIABAAAAAAAD+AMAAAAAAAAAwB8AAAAAAAAAAAAAAAAfAAAAAAAAAAD+AQAAAAAAAAAAAAAAsABgAAAAAAAA4AcAAAAAAAAAAAAAAAAAAAIAAAAAAAA+AAAAAAAAAAAAAAAAgAAQAAAAAAAA4AEAAAAAAAAAAAAAAAAAwAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAGAAAAAAAA8AEAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAA8BgAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=' };
    const raw = atob(M.b64), on = i => (raw.charCodeAt(i >> 3) >> (i & 7)) & 1;
    const cv = $('canvas', map), x = cv.getContext('2d'), pinsEl = $('.cm-pins', map);
    const CITIES = [['New Delhi', 28.6, 77.2, 1], ['London', 51.5, -.1], ['Frankfurt', 50.1, 8.7, 2], ['Dubai', 25.2, 55.3, 2], ['Singapore', 1.35, 103.8], ['Sydney', -33.9, 151.2], ['Johannesburg', -26.2, 28], ['Nairobi', -1.3, 36.8, 2], ['São Paulo', -23.5, -46.6], ['New York', 40.7, -74], ['Tokyo', 35.7, 139.7], ['Lagos', 6.5, 3.4, 2]];
    const pos = (la, lo) => [(lo + 180) / 360 * 100, (M.top - la) / (M.rows * M.step) * 100];
    // pins and arcs from India (HTML/SVG: the browser animates them cheaply)
    let svgA = '<svg viewBox="0 0 100 50" preserveAspectRatio="none">';
    const [hx, hy] = pos(CITIES[0][1], CITIES[0][2]);
    CITIES.slice(1).forEach(([, la, lo]) => { const [px, py] = pos(la, lo), mx = (hx + px) / 2, my = Math.min(hy, py) / 2 - 6; svgA += `<path class="cm-arc" vector-effect="non-scaling-stroke" d="M${hx} ${hy / 2} Q${mx} ${my} ${px} ${py / 2}"/>`; });
    pinsEl.innerHTML = svgA + '</svg>' + CITIES.map(([n, la, lo, hub], i) => { const [px, py] = pos(la, lo); return `<span class="cm-pin${hub === 1 ? ' hub' : ''}" style="left:${px}%;top:${py}%;transition-delay:${.9 + i * .08}s">${hub === 2 ? '' : `<b>${n}</b>`}</span>`; }).join('');
    let W, H, p = 0;
    function draw() {
      const dpr = Math.min(devicePixelRatio || 1, 2); W = map.clientWidth; H = map.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      const cw = W / M.cols, ch = H / M.rows, r = Math.max(.9, Math.min(cw, ch) * .34), edge = p * (W + 80) - 40;
      const dim = new Path2D(), lit = new Path2D(), glow = new Path2D();
      for (let rr = 0; rr < M.rows; rr++) for (let c = 0; c < M.cols; c++) {
        if (!on(rr * M.cols + c)) continue;
        const px = (c + .5) * cw, py = (rr + .5) * ch, P = px < edge - 30 ? lit : px < edge ? glow : dim;
        P.moveTo(px + r, py); P.arc(px, py, r, 0, 6.2832);
      }
      x.fillStyle = 'rgba(255,255,255,.28)'; x.fill(dim);
      x.fillStyle = 'rgba(255,255,255,.95)'; x.fill(lit);
      x.fillStyle = '#d9ffb0'; x.fill(glow);
    }
    let started = false;
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting || started) return; started = true; o.disconnect();
      if (reduce) { p = 1; draw(); map.classList.add('on'); return; }
      const t0 = performance.now();
      (function step(t) { p = Math.min(1, (t - t0) / 1700); draw(); if (p < 1) requestAnimationFrame(step); })(t0);
      map.classList.add('on');
    }, { threshold: .3 }).observe(map);
    addEventListener('resize', onFrame(draw)); draw();
  }
}

/* ---------- 21. INDUSTRIES STORY: clicking a name glides there with smooth scrolling ---------- */
{
  const story = $('#story');
  if (story && lenis) $$('.st-item', story).forEach((it, k, all) => it.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    e.stopImmediatePropagation();
    const top = story.getBoundingClientRect().top + scrollY, total = story.offsetHeight - innerHeight;
    lenis.scrollTo(top + total * ((k + .5) / all.length), { duration: 1.1 });
  }, true));
}
