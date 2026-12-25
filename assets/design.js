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

/* ---------- 22. HERO: PEARL GLOBE (orbit lines, city pulses, travelling connections) ---------- */
{
  const stage = $('#gStage'), cv = $('#pearlGlobe');
  if (stage && cv && GEO.globe) {
    const D = Math.PI / 180, G = GEO.globe, cells = unRuns(G.runs), land = [];
    let idx = 0;
    for (let lat = G.lat0; lat <= G.lat1 + 1e-9; lat += G.step) {
      const n = Math.max(8, Math.round(360 * Math.cos(lat * D) / G.step));
      for (let k = 0; k < n; k++, idx++) if (cells[idx] && lat <= 76 && (!coarse || (k + Math.round(lat / G.step)) % 2 === 0)) { const la = lat * D; land.push([Math.cos(la), Math.sin(la), (-180 + (k + .5) * 360 / n) * D]); }
    }
    const CITIES = [[28.46, 77.03], [19.07, 72.88], [12.97, 77.59], [6.93, 79.85], [3.14, 101.69], [1.35, 103.82], [-20.16, 57.5], [-26.2, 28.05], [-1.29, 36.82], [6.52, 3.38], [30.04, 31.24], [25.2, 55.27], [51.5, -0.12], [48.85, 2.35], [52.52, 13.4], [40.71, -74.0], [-33.87, 151.2], [35.68, 139.69], [22.3, 114.17], [-23.55, -46.63], [55.75, 37.62], [37.77, -122.42]].map(([la, lo]) => [la * D, lo * D]);
    const NODES = [0, 1, 4, 6, 7, 11, 12, 16, 17, 15, 19];
    const x = cv.getContext('2d'), RM = reduce, minGap = coarse ? 31 : 0;
    let S = 0, R = 0, cx = 0, cy = 0, dpr = 1, vis = true, mx = 0, my = 0, t0 = performance.now(), last = 0;
    const STOPS = [[96, 178, 70], [38, 160, 150], [40, 120, 200]];
    const col = u => { u = Math.max(0, Math.min(1, u)); const k = u < .5 ? 0 : 1, f = u < .5 ? u * 2 : (u - .5) * 2; return STOPS[k].map((v, i) => Math.round(v + (STOPS[k + 1][i] - v) * f)); };
    const XB = 14, ZB = 4, PAL = [], BK = [];
    for (let i = 0; i < XB; i++) { const [r, g, b] = col(i / (XB - 1)); for (let j = 0; j < ZB; j++) { PAL.push(`rgba(${r},${g},${b},${(.28 + .72 * (j + .5) / ZB).toFixed(2)})`); BK.push([]); } }
    const RINGS = [{ r: 1.32, tilt: 74 * D, rot: -18 * D, sp: .00005, c: '19,160,150' }, { r: 1.24, tilt: 70 * D, rot: 22 * D, sp: -.00007, c: '40,120,200' }, { r: 1.42, tilt: 80 * D, rot: 6 * D, sp: .000035, c: '96,178,70' }];
    // pre-drawn pieces: soft light sprite, and the parts of the globe that never move
    const glow = document.createElement('canvas'), base = document.createElement('canvas'), top = document.createElement('canvas');
    glow.width = glow.height = 64; { const g = glow.getContext('2d'), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32); rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(.3, 'rgba(150,230,215,.75)'); rg.addColorStop(1, 'rgba(40,150,190,0)'); g.fillStyle = rg; g.fillRect(0, 0, 64, 64); }
    function layers() {
      for (const c of [base, top]) { c.width = S * dpr; c.height = S * dpr; }
      let g = base.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      let rg = g.createRadialGradient(cx, cy, R * .85, cx, cy, R * 1.5);
      rg.addColorStop(0, 'rgba(40,140,210,.28)'); rg.addColorStop(.4, 'rgba(60,170,170,.11)'); rg.addColorStop(1, 'rgba(96,178,70,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R * 1.5, 0, 7); g.fill();
      g = top.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
      rg = g.createRadialGradient(cx, cy, R * .78, cx, cy, R); rg.addColorStop(0, 'rgba(60,140,210,0)'); rg.addColorStop(1, 'rgba(60,140,210,.22)');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
      const lg = g.createLinearGradient(cx - R, cy - R, cx + R, cy + R); lg.addColorStop(0, `rgba(${col(0)},.95)`); lg.addColorStop(.5, `rgba(${col(.5)},.8)`); lg.addColorStop(1, `rgba(${col(1)},.95)`);
      g.strokeStyle = lg; g.lineWidth = 1.6; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke();
      rg = g.createRadialGradient(cx - R * .4, cy - R * .45, 0, cx - R * .4, cy - R * .45, R * .75); rg.addColorStop(0, 'rgba(255,255,255,.5)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill();
    }
    const sphere = document.createElement('canvas');
    function sphereLayer() { sphere.width = S * dpr; sphere.height = S * dpr; const g = sphere.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); const rg = g.createRadialGradient(cx - R * .3, cy - R * .35, R * .05, cx, cy, R); rg.addColorStop(0, '#ffffff'); rg.addColorStop(.6, '#f4f8fc'); rg.addColorStop(.88, '#e3edf7'); rg.addColorStop(1, '#cfe0f0'); g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.fill(); }
    function size() { dpr = Math.min(devicePixelRatio || 1, coarse ? 1.25 : 2); S = stage.clientWidth; cv.width = S * dpr; cv.height = S * dpr; R = S * (innerWidth <= 620 ? .36 : .33); cx = cy = S / 2; layers(); sphereLayer(); }
    size(); addEventListener('resize', onFrame(size));
    stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
    stage.addEventListener('pointerleave', () => { mx = my = 0; });
    new IntersectionObserver(([e]) => { const was = vis; vis = e.isIntersecting; if (vis && !was) requestAnimationFrame(frame); }).observe(stage);
    document.addEventListener('visibilitychange', () => { if (!document.hidden && vis) requestAnimationFrame(frame); });

    let lam0 = 20 * D, cP = 1, sP = 0;
    const proj = (la, lo) => { const d = lo - lam0, cl = Math.cos(la), sl = Math.sin(la), cd = Math.cos(d); return [cx + R * cl * Math.sin(d), cy - R * (cP * sl - sP * cl * cd), sP * sl + cP * cl * cd]; };
    const slerp = (a, b, t) => { const v = ([la, lo]) => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; const A = v(a), B = v(b), w = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])) || 1e-6; const s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w), P = [A[0] * s1 + B[0] * s2, A[1] * s1 + B[1] * s2, A[2] * s1 + B[2] * s2]; return [Math.atan2(P[2], Math.hypot(P[0], P[1])), Math.atan2(P[1], P[0])]; };
    const ringPt = (g, th) => { const px = Math.cos(th) * g.r * R, py = Math.sin(th) * g.r * R * Math.cos(g.tilt), pz = Math.sin(th) * Math.sin(g.tilt), c = Math.cos(g.rot), s = Math.sin(g.rot); return [cx + px * c - py * s, cy + px * s + py * c, pz]; };
    function drawRing(g, front) { x.beginPath(); let on = false; for (let i = 0; i <= 120; i++) { const [px, py, z] = ringPt(g, i / 120 * Math.PI * 2); if ((z >= 0) === front) { on ? x.lineTo(px, py) : x.moveTo(px, py); on = true; } else on = false; } x.strokeStyle = `rgba(${g.c},${front ? .55 : .18})`; x.lineWidth = front ? 1.1 : .8; x.stroke(); }
    function ringLights(g, k, t, front) { for (let j = 0; j < 2; j++) { const [px, py, z] = ringPt(g, t * g.sp * 10 + j * Math.PI + k * 2); if ((z >= 0) !== front) continue; const gs = front ? 22 : 14; x.drawImage(glow, px - gs / 2, py - gs / 2, gs, gs); x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, front ? 2.4 : 1.6, 0, 7); x.fill(); } }
    const flights = []; let lastSpawn = 0;
    function grid() {
      x.strokeStyle = 'rgba(40,110,170,.10)'; x.lineWidth = .8;
      for (let la = -60; la <= 60; la += 20) { x.beginPath(); let on = false; for (let lo = -180; lo <= 180; lo += 4) { const [px, py, z] = proj(la * D, lo * D); if (z > 0) { on ? x.lineTo(px, py) : x.moveTo(px, py); on = true; } else on = false; } x.stroke(); }
      for (let lo = -180; lo < 180; lo += 20) { x.beginPath(); let on = false; for (let la = -84; la <= 84; la += 4) { const [px, py, z] = proj(la * D, lo * D); if (z > 0) { on ? x.lineTo(px, py) : x.moveTo(px, py); on = true; } else on = false; } x.stroke(); }
    }
    function frame(now) {
      if (!vis || document.hidden) return;
      requestAnimationFrame(frame);
      if (minGap && now - last < minGap) return; last = now;
      const t = Math.max(0, now - t0);
      lam0 = (20 + (RM ? 0 : t * .0045) + mx * 24) * D; const phi = (12 - my * 16) * D; cP = Math.cos(phi); sP = Math.sin(phi);
      x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(base, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      RINGS.forEach(g => drawRing(g, false)); RINGS.forEach((g, k) => ringLights(g, k, t, false));
      x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(sphere, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      grid();
      for (const b of BK) b.length = 0;
      const ds = Math.max(1.1, R * .0105) * (coarse ? 1.35 : 1);
      for (let i = 0; i < land.length; i++) {
        const p = land[i], d = p[2] - lam0, cd = Math.cos(d), z = sP * p[1] + cP * p[0] * cd; if (z <= .02) continue;
        const px = cx + R * p[0] * Math.sin(d), py = cy - R * (cP * p[1] - sP * p[0] * cd);
        const xb = Math.max(0, Math.min(XB - 1, ((px - cx + R) / (2 * R) * XB) | 0)), zb = Math.min(ZB - 1, (z * ZB) | 0), s = ds * (.55 + .45 * z);
        BK[xb * ZB + zb].push(px - s / 2, py - s / 2, s);
      }
      for (let k = 0; k < BK.length; k++) { const b = BK[k]; if (!b.length) continue; x.fillStyle = PAL[k]; x.beginPath(); for (let i = 0; i < b.length; i += 3) x.rect(b[i], b[i + 1], b[i + 2], b[i + 2]); x.fill(); }
      x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(top, 0, 0); x.setTransform(dpr, 0, 0, dpr, 0, 0);
      // connection lines with a travelling light
      if (!RM && t - lastSpawn > 650) { lastSpawn = t; const a = Math.random() < .6 ? CITIES[0] : CITIES[(Math.random() * CITIES.length) | 0]; let b = CITIES[(Math.random() * CITIES.length) | 0]; if (b === a) b = CITIES[5]; flights.push({ a, b, t, dur: 2200 + Math.random() * 1600 }); }
      for (let i = flights.length - 1; i >= 0; i--) {
        const f = flights[i], p = (t - f.t) / f.dur; if (p > 1.4) { flights.splice(i, 1); continue; }
        const fade = p > 1 ? 1 - (p - 1) / .4 : 1; x.lineWidth = 1; x.beginPath(); let on = false;
        for (let s = 0; s <= 32; s++) { const u = s / 32; if (u > p) break; const [la, lo] = slerp(f.a, f.b, u), P = proj(la, lo), lf = 1 + .16 * Math.sin(Math.PI * u); if (P[2] < -.05) { on = false; continue; } const X = cx + (P[0] - cx) * lf, Y = cy + (P[1] - cy) * lf; on ? x.lineTo(X, Y) : x.moveTo(X, Y); on = true; }
        x.strokeStyle = `rgba(38,150,170,${.55 * fade})`; x.stroke();
        if (p < 1) { const [la, lo] = slerp(f.a, f.b, p), P = proj(la, lo), lf = 1 + .16 * Math.sin(Math.PI * p); if (P[2] > -.05) { const X = cx + (P[0] - cx) * lf, Y = cy + (P[1] - cy) * lf; x.drawImage(glow, X - 11, Y - 11, 22, 22); x.fillStyle = '#fff'; x.beginPath(); x.arc(X, Y, 2.2, 0, 7); x.fill(); } }
      }
      // city points with pulse rings
      NODES.forEach((ci, k) => { const P = proj(CITIES[ci][0], CITIES[ci][1]); if (P[2] <= .05) return; const ph = ((t / 2400) + k * .37) % 1, a = P[2]; x.strokeStyle = `rgba(38,150,170,${(1 - ph) * .7 * a})`; x.lineWidth = 1; x.beginPath(); x.arc(P[0], P[1], 3 + ph * 11, 0, 7); x.stroke(); x.fillStyle = '#fff'; x.strokeStyle = `rgba(30,120,160,${a})`; x.lineWidth = 1.4; x.beginPath(); x.arc(P[0], P[1], ci === 0 ? 3.6 : 2.6, 0, 7); x.fill(); x.stroke(); });
      RINGS.forEach(g => drawRing(g, true)); RINGS.forEach((g, k) => ringLights(g, k, t, true));
    }
    requestAnimationFrame(frame);
  }
}

/* ---------- 23. "Our role" photo: topic chips switch the picture, with a reveal and a live topic animation ---------- */
{
  const photo = document.querySelector('.duo-photo');
  const chips = photo && photo.parentElement.querySelector('.chips');
  if (photo && chips) {
    const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1440&h=1080&q=80`;
    const PICS = {
      'Telecom': ['photo-1511233744044-194342066754', 'Telecom tower with antennas', 'signal'],
      'IT': ['photo-1564457461758-8ff96e439e83', 'Bright data centre with server racks', 'servers'],
      'Cloud': ['photo-1667984390538-3dea7a3fe33d', 'Cloud computing illustration', 'upload'],
      'Security': ['photo-1633265486064-086b219458ec', 'Padlock on a keyboard', 'scan'],
      'Analytics': ['photo-1460925895917-afdab827c52f', 'Analytics dashboard on a laptop', 'chart'],
      'Embedded Design': ['photo-1555664424-778a1e5e1b48', 'Electronic components and a circuit board', 'traces'],
    };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = document.createElement('style');
    st.textContent = `.chips .chip-btn{cursor:pointer;user-select:none}.chips .chip-btn.on{background:linear-gradient(110deg,#74c421,#13b3a0 48%,#007bd3);border-color:transparent;color:#fff;box-shadow:0 8px 20px -10px rgba(0,123,211,.8)}.chips .chip-btn:focus-visible{outline:2px solid #007bd3;outline-offset:2px}
.duo-stage{position:relative;border-radius:28px;overflow:hidden;box-shadow:var(--shadow-lg);aspect-ratio:4/3;background:linear-gradient(160deg,#0a6aa0,#13b3a0)}
.duo-stage .duo-photo{position:absolute;inset:0;height:100%;box-shadow:none;border-radius:0;transform:scale(1.06);animation:kb 14s ease-in-out infinite alternate}
.duo-stage .duo-photo.next{clip-path:circle(0% at var(--cx,50%) var(--cy,50%));transition:clip-path .9s cubic-bezier(.65,0,.25,1);z-index:1}
.duo-stage .duo-photo.next.go{clip-path:circle(150% at var(--cx,50%) var(--cy,50%))}
.duo-stage canvas{position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
.duo-stage .duo-tag{position:absolute;left:16px;bottom:16px;z-index:3;padding:8px 14px;border-radius:12px;background:rgba(255,255,255,.86);backdrop-filter:blur(8px);font-weight:800;font-size:.85rem;color:#0b2233;opacity:0;transform:translateY(8px);transition:all .45s}
.duo-stage .duo-tag.show{opacity:1;transform:none}
@keyframes kb{from{transform:scale(1.06) translate(0,0)}to{transform:scale(1.14) translate(-2%,-1.5%)}}
@media (prefers-reduced-motion:reduce){.duo-stage .duo-photo{animation:none}}`;
    document.head.appendChild(st);
    /* wrap the photo in a stage */
    const stage = document.createElement('div'); stage.className = 'duo-stage';
    photo.parentNode.insertBefore(stage, photo); stage.appendChild(photo);
    const cv = document.createElement('canvas'); stage.appendChild(cv);
    const tag = document.createElement('span'); tag.className = 'duo-tag'; stage.appendChild(tag);
    const x = cv.getContext('2d');
    let W = 0, H = 0, dpr = 1, mode = 'traces', t0 = performance.now(), vis = false;
    const size = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = stage.clientWidth; H = stage.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    size(); addEventListener('resize', size, { passive: true });
    /* circuit paths for the trace animation */
    const mkPaths = () => { const P = []; for (let k = 0; k < 9; k++) { let px = Math.random(), py = Math.random(); const pts = [[px, py]]; for (let s = 0; s < 5; s++) { if (s % 2) px = Math.min(1, Math.max(0, px + (Math.random() - .5) * .5)); else py = Math.min(1, Math.max(0, py + (Math.random() - .5) * .5)); pts.push([px, py]); } P.push(pts); } return P; };
    let paths = mkPaths();
    const leds = Array.from({ length: 46 }, () => [Math.random(), .2 + Math.random() * .6, Math.random() * 6, Math.random() < .5 ? '#7cf2c8' : '#6fc3ff']);
    const parts = Array.from({ length: 40 }, () => [Math.random(), Math.random(), .25 + Math.random() * .6]);
    const glow = (px, py, r, c) => { const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, c); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); };
    function draw(now) {
      const t = (now - t0) / 1000; x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
      if (mode === 'signal') {                           /* waves from the antennas */
        const cx = W * .72, cy = H * .3;
        for (let r = 0; r < 4; r++) { const q = (t * .45 + r / 4) % 1; x.strokeStyle = `rgba(120,230,255,${(1 - q) * .8})`; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy, 10 + q * W * .55, Math.PI * .75, Math.PI * 1.25); x.stroke(); x.beginPath(); x.arc(cx, cy, 10 + q * W * .55, -Math.PI * .25, Math.PI * .25); x.stroke(); }
        glow(cx, cy, 26 + Math.sin(t * 4) * 6, 'rgba(160,240,255,.9)');
      } else if (mode === 'servers') {                   /* blinking server lights + light sweep */
        leds.forEach(([lx, ly, ph, c]) => { const on = Math.sin(t * 5 + ph * 3) > .3; if (on) glow(lx * W, ly * H, 7, c); });
        const sx = ((t * .25) % 1.4 - .2) * W, g = x.createLinearGradient(sx - 120, 0, sx + 120, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(150,220,255,.22)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      } else if (mode === 'upload') {                    /* data rising into the cloud */
        parts.forEach(p => { const q = (p[1] + t * p[2] * .35) % 1, px = (p[0] * .5 + .25) * W, py = H * (1 - q); x.globalAlpha = Math.sin(q * Math.PI); glow(px, py, 6, 'rgba(120,210,255,1)'); x.fillStyle = '#fff'; x.fillRect(px - 1, py - 4, 2, 8); x.globalAlpha = 1; });
      } else if (mode === 'scan') {                      /* security scan beam + shield pulse */
        const sy = ((t * .4) % 1) * H, g = x.createLinearGradient(0, sy - 60, 0, sy + 4); g.addColorStop(0, 'rgba(116,196,33,0)'); g.addColorStop(1, 'rgba(116,196,33,.45)'); x.fillStyle = g; x.fillRect(0, sy - 60, W, 64); x.fillStyle = 'rgba(190,255,140,.9)'; x.fillRect(0, sy, W, 2);
        const q = (t * .6) % 1; x.strokeStyle = `rgba(160,255,120,${1 - q})`; x.lineWidth = 3; x.beginPath(); x.arc(W * .5, H * .48, 30 + q * 140, 0, 7); x.stroke();
      } else if (mode === 'chart') {                     /* live line chart drawing itself */
        const n = 60, prog = Math.min(1, (t % 6) / 3.2), base = H * .82;
        x.lineWidth = 3; x.strokeStyle = '#13b3a0'; x.shadowColor = 'rgba(19,179,160,.9)'; x.shadowBlur = 12; x.beginPath();
        for (let k = 0; k <= n * prog; k++) { const px = W * .06 + (W * .88) * k / n, py = base - (k / n) * H * .35 - Math.sin(k * .5 + 1) * 14 - Math.sin(k * .17) * 22; k ? x.lineTo(px, py) : x.moveTo(px, py); }
        x.stroke(); x.shadowBlur = 0;
        const k = Math.floor(n * prog), px = W * .06 + (W * .88) * k / n, py = base - (k / n) * H * .35 - Math.sin(k * .5 + 1) * 14 - Math.sin(k * .17) * 22; glow(px, py, 16, 'rgba(255,255,255,.95)');
      } else {                                           /* current flowing along circuit traces */
        paths.forEach((pts, i) => {
          x.strokeStyle = 'rgba(140,255,210,.18)'; x.lineWidth = 1.5; x.beginPath(); pts.forEach(([a, b], j) => j ? x.lineTo(a * W, b * H) : x.moveTo(a * W, b * H)); x.stroke();
          const segs = pts.length - 1, u = ((t * .22 + i * .13) % 1) * segs, s = Math.floor(u), f = u - s, A = pts[s], B = pts[s + 1];
          glow((A[0] + (B[0] - A[0]) * f) * W, (A[1] + (B[1] - A[1]) * f) * H, 12, 'rgba(160,255,220,.95)');
        });
      }
    }
    function loop(now) { if (!vis) return; requestAnimationFrame(loop); draw(now); }
    new IntersectionObserver(([e]) => { const was = vis; vis = e.isIntersecting; if (vis && !was) { size(); if (reduce) draw(performance.now() + 2000); else requestAnimationFrame(loop); } }).observe(stage);
    const orig = { src: photo.getAttribute('src'), alt: photo.alt };
    let cur = null, front = photo, busy = 0;
    const show = (src, alt, m, label, ev) => {
      const n = ++busy, nx = document.createElement('img'); nx.className = 'duo-photo next'; nx.alt = alt; nx.src = src;
      const r = stage.getBoundingClientRect(), sx = ev && ev.clientX ? ((ev.clientX - r.left) / r.width) * 100 : 50;
      nx.style.setProperty('--cx', Math.max(0, Math.min(100, sx)) + '%'); nx.style.setProperty('--cy', ev && ev.clientX ? '100%' : '50%');
      const go = () => { if (n !== busy) return; stage.insertBefore(nx, cv); requestAnimationFrame(() => requestAnimationFrame(() => nx.classList.add('go')));
        mode = m; t0 = performance.now(); if (m === 'traces') paths = mkPaths(); tag.classList.remove('show'); tag.textContent = label; if (label) setTimeout(() => tag.classList.add('show'), 350);
        setTimeout(() => { if (n !== busy) return; nx.classList.remove('next', 'go'); nx.style.clipPath = ''; front.remove(); front = nx; }, 950); };
      nx.decode ? nx.decode().then(go, go) : (nx.onload = go);
    };
    const spans = [...chips.querySelectorAll('span')].filter(o => PICS[o.textContent.trim()]);
    const DUR = 5000;
    const st2 = document.createElement('style');
    st2.textContent = '.chips .chip-btn{position:relative;overflow:hidden}.chips .chip-btn.on.run::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:rgba(255,255,255,.85);transform-origin:left;animation:chipbar ' + DUR + 'ms linear forwards}.duo-stage:hover~.chips .chip-btn.on.run::after,.chips:hover .chip-btn.on.run::after{animation-play-state:paused}@keyframes chipbar{from{transform:scaleX(0)}to{transform:scaleX(1)}}';
    document.head.appendChild(st2);
    let idx = -1, timer = 0, left = DUR, startAt = 0, paused = false;
    const select = (i, ev, auto) => {
      const s = spans[i], k = s.textContent.trim();
      if (!auto && cur === k) { cur = null; idx = -1; spans.forEach(o => { o.classList.remove('on', 'run'); o.setAttribute('aria-pressed', 'false'); }); show(orig.src, orig.alt, 'traces', '', ev); schedule(DUR); return; }
      cur = k; idx = i;
      spans.forEach(o => { o.classList.toggle('on', o === s); o.classList.remove('run'); o.setAttribute('aria-pressed', o === s ? 'true' : 'false'); });
      if (!reduce) { void s.offsetWidth; s.classList.add('run'); }
      show(U(PICS[k][0]), PICS[k][1], PICS[k][2], k, ev);
      schedule(DUR);
    };
    function schedule(ms) { clearTimeout(timer); if (reduce) return; left = ms; startAt = performance.now(); if (!paused) timer = setTimeout(() => select((idx + 1) % spans.length, null, true), ms); }
    const pause = () => { if (paused) return; paused = true; clearTimeout(timer); left = Math.max(400, left - (performance.now() - startAt)); };
    const resume = () => { if (!paused) return; paused = false; schedule(left); };
    [stage, chips].forEach(el => { el.addEventListener('pointerenter', pause); el.addEventListener('pointerleave', resume); });
    chips.addEventListener('focusin', pause); chips.addEventListener('focusout', resume);
    document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!timer) schedule(idx < 0 ? 2500 : left); } else { clearTimeout(timer); timer = 0; } }, { threshold: .35 }).observe(stage);
    spans.forEach((s, i) => {
      const k = s.textContent.trim();
      s.classList.add('chip-btn'); s.setAttribute('role', 'button'); s.setAttribute('tabindex', '0'); s.setAttribute('aria-pressed', 'false');
      s.addEventListener('pointerenter', () => { const im = new Image(); im.src = U(PICS[k][0]); }, { once: true });
      s.addEventListener('click', ev => select(i, ev, false));
      s.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(i, null, false); } });
    });
    /* preload all topic photos once the section is near, so auto-play switches instantly */
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { spans.forEach(s => { const im = new Image(); im.src = U(PICS[s.textContent.trim()][0]); }); o.disconnect(); } }, { rootMargin: '400px' }).observe(stage);
  }
}
