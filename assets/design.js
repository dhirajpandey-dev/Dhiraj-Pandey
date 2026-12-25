/* Sensorise website – home page design extras (loaded after script.js) */
const GEO = window.SENSORISE_GEO || {};
const unRuns = s => { const out = []; let v = 0; for (const r of s.split(',')) { const n = parseInt(r, 36); for (let i = 0; i < n; i++) out.push(v); v ^= 1; } return out; };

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
  if (map && GEO.flat) {
    const M = GEO.flat, cells = unRuns(M.runs);
    const cv = $('canvas', map), x = cv.getContext('2d'), pinsEl = $('.cm-pins', map);
    const CITIES = [['New Delhi', 28.6, 77.2, 1], ['London', 51.5, -.1], ['Frankfurt', 50.1, 8.7, 2], ['Dubai', 25.2, 55.3, 2], ['Singapore', 1.35, 103.8], ['Sydney', -33.9, 151.2], ['Johannesburg', -26.2, 28], ['Nairobi', -1.3, 36.8, 2], ['São Paulo', -23.5, -46.6], ['New York', 40.7, -74], ['Tokyo', 35.7, 139.7], ['Lagos', 6.5, 3.4, 2]];
    const pos = (la, lo) => [(lo + 180) / 360 * 100, (M.top - la) / (M.rows * M.step) * 100];
    // pins and arcs from India (HTML/SVG: the browser animates them cheaply)
    let svgA = '<svg viewBox="0 0 100 50" preserveAspectRatio="none">';
    const [hx, hy] = pos(CITIES[0][1], CITIES[0][2]);
    CITIES.slice(1).forEach(([, la, lo]) => { const [px, py] = pos(la, lo), mx = (hx + px) / 2, my = Math.min(hy, py) / 2 - 6; svgA += `<path class="cm-arc" vector-effect="non-scaling-stroke" d="M${hx} ${hy / 2} Q${mx} ${my} ${px} ${py / 2}"/>`; });
    pinsEl.innerHTML = svgA + '</svg>' + CITIES.map(([n, la, lo, hub], i) => { const [px, py] = pos(la, lo); return `<span class="cm-pin${hub === 1 ? ' hub' : ''}" style="left:${px}%;top:${py}%;transition-delay:${.9 + i * .08}s">${hub === 2 ? '' : `<b>${n}</b>`}</span>`; }).join('');
    let p = 0;
    function draw() {
      const dpr = Math.min(devicePixelRatio || 1, 2), W = map.clientWidth, H = map.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      const cw = W / M.cols, ch = H / M.rows, r = Math.max(.9, Math.min(cw, ch) * .34), edge = p * (W + 80) - 40;
      const dim = new Path2D(), lit = new Path2D(), glow = new Path2D();
      for (let rr = 0; rr < M.rows; rr++) for (let c = 0; c < M.cols; c++) {
        if (!cells[rr * M.cols + c]) continue;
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

/* ---------- 22. HERO: PEARL GLOBE — GLOWING CONNECTIONS FROM INDIA TO THE WORLD ---------- */
{
  const stage = $('#gStage'), cv = $('#pearlGlobe');
  if (stage && cv && GEO.globe) {
    const D = Math.PI / 180, G = GEO.globe, cells = unRuns(G.runs), land = [];
    // rebuild the land dots (rows get shorter towards the poles so dots stay evenly spaced)
    let idx = 0;
    for (let lat = G.lat0; lat <= G.lat1 + 1e-9; lat += G.step) {
      const n = Math.max(8, Math.round(360 * Math.cos(lat * D) / G.step));
      for (let k = 0; k < n; k++, idx++) if (cells[idx] && lat <= 76 && (!coarse || (k + Math.round(lat / G.step)) % 2 === 0)) { const la = lat * D; land.push([Math.cos(la), Math.sin(la), (-180 + (k + .5) * 360 / n) * D]); }
    }
    // cities that get a light spike (New Delhi is the hub)
    // India (New Delhi) is the hub; every connection starts there and lands on a city somewhere in the world
    const HUB = { la: 28.6 * D, lo: 77.2 * D };
    const DEST = [[51.5, -.1], [50.1, 8.7], [55.8, 37.6], [25.2, 55.3], [30, 31.2], [-1.3, 36.8], [-26.2, 28], [6.5, 3.4], [1.35, 103.8], [22.3, 114.2], [35.7, 139.7], [-33.9, 151.2], [-36.8, 174.8], [40.7, -74], [37.8, -122.4], [19.4, -99.1], [-23.5, -46.6], [-33.4, -70.6], [43.7, -79.4], [64.1, -21.9], [13.7, 100.5], [24.7, 46.7], [41, 29], [-6.2, 106.8]]
      .map(([la, lo], i) => ({ la: la * D, lo: lo * D, ph: (i * .41) % 1, sp: 2600 + (i * 373) % 1600 }));
    const x = cv.getContext('2d'), reduceM = reduce;
    let S = 0, R = 0, cx = 0, cy = 0, dpr = 1, vis = true, mx = 0, my = 0, t0 = performance.now(), last = 0;
    const minGap = coarse ? 31 : 0;
    const STOPS = [[96, 178, 70], [30, 160, 150], [20, 115, 205]];
    const col = u => { u = Math.max(0, Math.min(1, u)); const k = u < .5 ? 0 : 1, f = u < .5 ? u * 2 : (u - .5) * 2; return STOPS[k].map((v, i) => Math.round(v + (STOPS[k + 1][i] - v) * f)); };
    const XB = 12, ZB = 4, PAL = [], BK = [];
    for (let i = 0; i < XB; i++) { const [r, g, b] = col((i + .5) / XB); for (let j = 0; j < ZB; j++) { PAL.push(`rgba(${r},${g},${b},${(.3 + .7 * (j + .5) / ZB).toFixed(2)})`); BK.push([]); } }
    // pre-drawn layers: glow sprite and the still parts of the globe
    const glow = document.createElement('canvas'), base = document.createElement('canvas'), top = document.createElement('canvas');
    function sprite() {
      glow.width = glow.height = 64; const g = glow.getContext('2d'), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.25, 'rgba(190,255,150,.9)'); rg.addColorStop(.6, 'rgba(60,200,170,.35)'); rg.addColorStop(1, 'rgba(40,140,210,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
    }
    function layers() {
      for (const c of [base, top]) { c.width = S * dpr; c.height = S * dpr; }
      let g = base.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      let rg = g.createRadialGradient(cx, cy, R * .82, cx, cy, R * 1.48);
      rg.addColorStop(0, 'rgba(40,140,210,.30)'); rg.addColorStop(.45, 'rgba(60,175,165,.12)'); rg.addColorStop(1, 'rgba(96,178,70,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R * 1.48, 0, 7); g.fill();
      rg = g.createRadialGradient(cx - R * .32, cy - R * .36, R * .05, cx, cy, R);
      rg.addColorStop(0, '#ffffff'); rg.addColorStop(.62, '#f4f8fc'); rg.addColorStop(.9, '#e2edf7'); rg.addColorStop(1, '#cddff0');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      g = top.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      rg = g.createRadialGradient(cx, cy, R * .78, cx, cy, R);
      rg.addColorStop(0, 'rgba(60,140,210,0)'); rg.addColorStop(1, 'rgba(60,140,210,.22)');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      const lg = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R); lg.addColorStop(0, 'rgba(96,178,70,.95)'); lg.addColorStop(.5, 'rgba(30,160,150,.8)'); lg.addColorStop(1, 'rgba(20,115,205,.95)');
      g.strokeStyle = lg; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      rg = g.createRadialGradient(cx - R * .4, cy - R * .45, 0, cx - R * .4, cy - R * .45, R * .75); rg.addColorStop(0, 'rgba(255,255,255,.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    }
    function size() {
      dpr = Math.min(devicePixelRatio || 1, coarse ? 1.25 : 2); S = stage.clientWidth; cv.width = S * dpr; cv.height = S * dpr;
      R = S * (innerWidth <= 620 ? .40 : .36); cx = cy = S / 2; layers();
    }
    sprite(); size(); addEventListener('resize', onFrame(size));
    stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
    stage.addEventListener('pointerleave', () => { mx = my = 0; });
    new IntersectionObserver(([e]) => { const was = vis; vis = e.isIntersecting; if (vis && !was) requestAnimationFrame(frame); }).observe(stage);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && vis) requestAnimationFrame(frame); });

    let lam0 = 70 * D, cP = 1, sP = 0;
    const proj = (la, lo) => { const d = lo - lam0, cl = Math.cos(la), sl = Math.sin(la), cd = Math.cos(d); return [cx + R * cl * Math.sin(d), cy - R * (cP * sl - sP * cl * cd), sP * sl + cP * cl * cd]; };
    const slerp = (a, b, t) => { const v = (la, lo) => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; const A = v(a.la, a.lo), B = v(b.la, b.lo), w = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])) || 1e-6; const s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w), P = [A[0] * s1 + B[0] * s2, A[1] * s1 + B[1] * s2, A[2] * s1 + B[2] * s2]; return [Math.atan2(P[2], Math.hypot(P[0], P[1])), Math.atan2(P[1], P[0])]; };
    const SEG = 28;
    DEST.forEach(d => { const dist = Math.acos(Math.min(1, Math.sin(HUB.la) * Math.sin(d.la) + Math.cos(HUB.la) * Math.cos(d.la) * Math.cos(d.lo - HUB.lo))); d.lift = .06 + .2 * dist / Math.PI; d.path = []; for (let s2 = 0; s2 <= SEG; s2++) { const u = s2 / SEG; d.path.push([...slerp(HUB, d, u), 1 + d.lift * Math.sin(Math.PI * u)]); } });
    const lifted = (la, lo, lf) => { const P = proj(la, lo); return [cx + (P[0] - cx) * lf, cy + (P[1] - cy) * lf, P[2], P]; };

    function frame(now) {
      if (!vis || document.hidden) return;
      requestAnimationFrame(frame);
      if (minGap && now - last < minGap) return; last = now;
      const t = Math.max(0, now - t0);
      lam0 = (70 + (reduceM ? 0 : t * .004) + mx * 22) * D; const phi = (14 - my * 14) * D; cP = Math.cos(phi); sP = Math.sin(phi);
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(base, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      // land dots, grouped by colour so the canvas draws a few batches instead of thousands of dots
      for (const b of BK) b.length = 0;
      const ds = Math.max(1.1, R * .0112) * (coarse ? 1.35 : 1);
      for (let i = 0; i < land.length; i++) {
        const p = land[i], d = p[2] - lam0, cd = Math.cos(d), z = sP * p[1] + cP * p[0] * cd; if (z <= .03) continue;
        const px = cx + R * p[0] * Math.sin(d), py = cy - R * (cP * p[1] - sP * p[0] * cd);
        const xb = Math.max(0, Math.min(XB - 1, ((px - cx + R) / (2 * R) * XB) | 0)), zb = Math.min(ZB - 1, (z * ZB) | 0), s = ds * (.55 + .45 * z);
        BK[xb * ZB + zb].push(px - s / 2, py - s / 2, s);
      }
      for (let k = 0; k < BK.length; k++) { const b = BK[k]; if (!b.length) continue; x.fillStyle = PAL[k]; x.beginPath(); for (let i = 0; i < b.length; i += 3) x.rect(b[i], b[i + 1], b[i + 2], b[i + 2]); x.fill(); }
      x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(top, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      // connections: faint arcs from India to every city, each with a glowing pulse travelling outwards
      x.lineCap = 'round';
      const hubP = proj(HUB.la, HUB.lo);
      for (const d of DEST) {
        const pts = d.path.map(([la, lo, lf]) => lifted(la, lo, lf));
        // faint arc (hidden where it passes behind the globe)
        x.strokeStyle = 'rgba(30,150,150,.38)'; x.lineWidth = 1.1; x.beginPath(); let on = false;
        for (const q of pts) { const vis2 = q[2] > -.15 || Math.hypot(q[0] - cx, q[1] - cy) > R; if (vis2) { on ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); on = true; } else on = false; }
        x.stroke();
        // travelling pulse
        const u = reduceM ? .999 : ((t / d.sp) + d.ph) % 1.25, head = Math.min(1, u) * SEG, tailLen = 7;
        if (u <= 1) for (let k = Math.max(0, Math.floor(head - tailLen)); k < head && k < SEG; k++) {
          const A = pts[k], B = pts[k + 1]; const ok = q => q[2] > -.15 || Math.hypot(q[0] - cx, q[1] - cy) > R; if (!ok(A) || !ok(B)) continue;
          const f = 1 - (head - k) / tailLen; if (f <= 0) continue;
          x.strokeStyle = `rgba(110,215,120,${.95 * f})`; x.lineWidth = 1 + 2.8 * f; x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke();
        }
        if (u <= 1) { const k = Math.min(SEG, Math.floor(head)), q = pts[k]; if (q[2] > -.15 || Math.hypot(q[0] - cx, q[1] - cy) > R) x.drawImage(glow, q[0] - 12, q[1] - 12, 24, 24); }
        // end point: soft glow, flashing brighter when a pulse lands
        const E = pts[SEG]; if (E[3][2] > .05) {
          const land = u > 1 ? 1 - (u - 1) / .25 : u > .92 ? (u - .92) / .08 : 0, gs = 14 + 26 * land;
          x.drawImage(glow, E[0] - gs / 2, E[1] - gs / 2, gs, gs);
          if (land > 0) { x.strokeStyle = `rgba(120,225,160,${.7 * land})`; x.lineWidth = 1.2; x.beginPath(); x.arc(E[0], E[1], 4 + (1 - land) * 12, 0, 7); x.stroke(); }
          x.fillStyle = '#fff'; x.beginPath(); x.arc(E[0], E[1], 2, 0, 7); x.fill();
        }
      }
      // India hub: strong glow with ripples
      if (hubP[2] > 0) {
        for (let r2 = 0; r2 < 3; r2++) { const ph = ((t / 2400) + r2 / 3) % 1; x.strokeStyle = `rgba(116,196,33,${(1 - ph) * .7})`; x.lineWidth = 1.6; x.beginPath(); x.ellipse(hubP[0], hubP[1], 4 + ph * 30, (4 + ph * 30) * (.35 + .65 * hubP[2]), Math.atan2(hubP[1] - cy, hubP[0] - cx) + Math.PI / 2, 0, 7); x.stroke(); }
        const gs = 54 + 10 * Math.sin(t / 500); x.drawImage(glow, hubP[0] - gs / 2, hubP[1] - gs / 2, gs, gs);
        x.fillStyle = '#fff'; x.beginPath(); x.arc(hubP[0], hubP[1], 3.6, 0, 7); x.fill();
      }
    }
    requestAnimationFrame(frame);
  }
}
