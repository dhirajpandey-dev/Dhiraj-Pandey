/* =====================================================================
   Sensorise website – shared script
   ===================================================================== */

/* ---------- 1. GOOGLE ANALYTICS (GA4) --------------------------------
   Paste your GA4 Measurement ID below (Admin → Data streams → Web).
   Until you do, analytics stays switched off and nothing is sent.     */
const GA_ID = 'G-XXXXXXXXXX';

/* Where enquiry forms are sent. Leave '' to open the visitor's email app
   (mailto). Put your form-backend URL here (e.g. Formspree, your CRM
   webhook, or your own API) to receive submissions directly.          */
const ENQUIRY_ENDPOINT = '';
const SALES_EMAIL = 'sales@sensorise.net';

/* Whistleblower reports MUST go to a secure backend to stay anonymous.
   Until an endpoint is set, the form shows a notice instead of sending. */
const WHISTLEBLOWER_ENDPOINT = '';

/* Invitation / password-reset links from Netlify Identity land on the homepage:
   send them to the admin portal, where the login box completes the step. */
if (/(invite|recovery|confirmation|email_change)_token=/.test(location.hash) && !location.pathname.startsWith('/admin')) {
  location.replace('/admin/' + location.hash);
}

/* -------------------------------------------------------------------- */
window.dataLayer = window.dataLayer || [];
function gtag(){ dataLayer.push(arguments); }
const gaOn = /^G-[A-Z0-9]{6,}$/.test(GA_ID) && GA_ID !== 'G-XXXXXXXXXX';
if (gaOn) {
  const s = document.createElement('script');
  s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
  gtag('js', new Date());
  gtag('config', GA_ID);
}
const track = (name, params = {}) => { if (gaOn) gtag('event', name, params); };

/* Track key clicks (phone, email, WhatsApp, test-SIM, outbound) */
document.addEventListener('click', e => {
  const a = e.target.closest('a'); if (!a) return;
  const h = a.getAttribute('href') || '';
  if (h.startsWith('tel:')) track('click_phone', { number: h.slice(4) });
  else if (h.startsWith('mailto:')) track('click_email', { address: h.slice(7).split('?')[0] });
  else if (h.includes('wa.me')) track('click_whatsapp');
  if (a.dataset.testsim !== undefined) {
    track('click_buy_test_sim', { page: location.pathname });
    const q = document.getElementById('f-qty');
    if (q) q.value = 'Test SIM / pilot (1–10)';
  }
});

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const CDN = 'https://f6609d33fbe0834326507448e2642e5f.cdn.bubble.io/';
const img = (p, w, h, fit = 'contain') => `${CDN}cdn-cgi/image/f=auto,w=${w},h=${h},fit=${fit},dpr=2/${p}`;

/* ---------- 2. HEADER, PROGRESS BAR, BACK-TO-TOP, MENU ---------- */
const header = $('#header'), prog = $('#progress'), toTop = $('#toTop');
addEventListener('scroll', () => {
  const y = scrollY;
  header.classList.toggle('scrolled', y > 30);
  toTop && toTop.classList.toggle('show', y > 700);
  if (prog) prog.style.width = (y / (document.documentElement.scrollHeight - innerHeight) * 100) + '%';
}, { passive: true });
toTop && (toTop.onclick = () => scrollTo({ top: 0, behavior: 'smooth' }));
const burger = $('#burger'), mm = $('#mobileMenu');
const toggleMenu = o => {
  burger.classList.toggle('open', o); mm.classList.toggle('open', o);
  burger.setAttribute('aria-expanded', o); mm.setAttribute('aria-hidden', !o);
  document.body.style.overflow = o ? 'hidden' : '';
};
burger.onclick = () => toggleMenu(!mm.classList.contains('open'));
$$('a', mm).forEach(a => a.addEventListener('click', () => toggleMenu(false)));
$$('#yr').forEach(e => e.textContent = new Date().getFullYear());

/* ---------- 3. HOMEPAGE DATA-DRIVEN BLOCKS ---------- */
const clients = [['f1758788955757x270219619620145180/ather.webp','Ather'],['f1758788959902x954919835199002900/bosch.webp','Bosch'],['f1758788962964x462641119313909040/force_motors_logo.webp','Force Motors'],['f1758788966576x906747780791674000/swaraj_mazda.webp','Swaraj Mazda'],['f1758788969165x789558497914448400/tata_motors.webp','Tata Motors'],['f1758788975283x729171257774711200/tp_link.webp','TP-Link'],['f1758788977798x681615194659971100/tvs_motors.webp','TVS Motor']];
const partners = [['f1759473905457x170951986156069760/airtel_logo.webp','Airtel'],['f1759473909435x484436407526095600/vodafone.webp','Vodafone'],['f1759473914256x699633265574918700/bsnl_logo.webp','BSNL'],['f1759474834602x773172609214123300/bayobab.webp','Bayobab'],['f1759474844601x991286760328614100/Emtel_Logo.webp','Emtel'],['f1759474851133x590033876655784000/Dialog_Axiata_logo.svg.webp','Dialog'],['f1759474854971x354210058112777860/GD_Logo_BWMclaim.webp','G+D'],['f1759474859537x435657776796900560/IDEMIA_logo.webp','IDEMIA'],['f1759474864489x308010179367902400/Axiata_logo.svg.webp','Axiata']];
const fillTrack = (el, list) => {
  if (!el) return;
  const html = list.map(([p, n]) => `<div class="logo-tile"><img src="${CDN}${p}" alt="${n} logo" loading="lazy"></div>`).join('');
  el.innerHTML = html + html.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');
};
fillTrack($('#clients'), clients);
fillTrack($('#partners'), partners);

const miiList = $('#miiList'), miiFeat = $('#miiFeature');
if (miiList && miiFeat) {
  const mii = [
    { t:'Intelligent Connectivity for Intelligent Villages', s:'Smart villages for a sustainable, connected and empowered future.', i:'f1758737370762x312505670843514560/intelligent_connectivity_for_intelligent_villages.webp',
      ph:'f1758738632366x571438807743482430/Intelligent%20Connectivity%20for%20Intelligent%20Villages.webp', href:'intelligent-villages.html',
      d:'Sensorise is a proud technology partner in Maharashtra’s Smart Intelligent Village initiative, deploying IoT solutions for smart farming, telemedicine, AI-enabled water monitoring, digital classrooms and connected health infrastructure — a showcase of rural digital transformation and the power of IoT to improve quality of life at the grassroots.' },
    { t:'Homegrown Card Manufacturing', s:'Proudly crafted in India for quality, reliability and innovation.', i:'f1758737776786x491648026629061060/make_in_india_sim_cards.webp', href:'telecom-cards.html',
      d:'Our telecom SIM cards are manufactured in-house at our Pune facility, with a monthly capacity of 17 million SIM cards across 2FF, 3FF, 4FF and eSIM formats.' },
    { t:'Robust State Backend Solutions', s:'AIS-140 regulatory compliance.', i:'f1758737901087x705648845057623400/ais_140_icon.webp', href:'ais-140-backend.html',
      d:'An AIS-140 certified, cloud-hosted vehicle tracking and monitoring platform for State Transport Departments, integrated with VAHAN, ERSS and iRAD.' },
    { t:'Nationwide Digital Empowerment', s:'Enabling lives with secure, connected and intelligent technology.', i:'f1758738132373x637682186895361500/digital_india_logo.webp', href:'intelligent-villages.html',
      d:'Supporting Digital India with secure, connected and intelligent IoT solutions that reach even the most remote corners of the country.' },
    { t:'Innovations & Collaborations', s:'Leading innovation through expert partnerships.', i:'f1758738128335x542232715040165400/collab.webp', href:'media-insights.html',
      d:'We work with operators, SIM manufacturers and technology partners worldwide to bring new connectivity innovations to market.' }
  ];
  mii.forEach((m, k) => {
    const b = document.createElement('button');
    b.className = 'mii-item reveal d' + (k + 1);
    b.innerHTML = `<img src="${img(m.i, 96, 96)}" alt="" loading="lazy"><div><h3>${m.t}</h3><p>${m.s}</p></div>`;
    b.onclick = () => { show(k); clearInterval(auto); };
    miiList.appendChild(b);
  });
  let cur = 0, auto;
  function show(k) {
    cur = k; [...miiList.children].forEach((c, j) => c.classList.toggle('active', j === k));
    const m = mii[k], ph = m.ph ? img(m.ph, 768, 432, 'cover') : img(m.i, 384, 384);
    miiFeat.innerHTML = `<div class="ph"${m.ph ? '' : ' style="display:grid;place-items:center;background:linear-gradient(135deg,#0b3a52,#0a2a42)"'}><img class="fade-swap" src="${ph}" alt="${m.t}" loading="lazy"${m.ph ? '' : ' style="width:40%;height:auto;object-fit:contain;background:#fff;border-radius:24px;padding:20px"'}></div><div class="body fade-swap"><h3>${m.t}</h3><p class="sub">${m.s}</p><p class="txt">${m.d}</p><a class="link" href="${m.href}" style="margin-top:18px">Learn more <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>`;
  }
  show(0);
  if (!reduce) auto = setInterval(() => show((cur + 1) % mii.length), 6000);
}

/* ---------- 4. REVEAL ON SCROLL + COUNTERS ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach(el => io.observe(el));
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; co.unobserve(e.target);
  const el = e.target, to = +el.dataset.count, fmt = n => n.toLocaleString('en-IN');
  if (reduce) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 1800;
  const step = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = fmt(Math.round(to * (1 - Math.pow(1 - p, 4)))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), { threshold: .6 });
$$('[data-count]').forEach(el => co.observe(el));

/* ---------- 5. CARD SPOTLIGHT ---------- */
$$('.card').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
}));

/* ---------- 6. HERO EXTRAS (home) ---------- */
const rot = $('#rot'), op = $('#opName');
if (rot && !reduce) {
  const words = ['Anywhere.', 'Always on.', 'Over the air.', 'Secure.'], ops = ['Airtel', 'Vodafone Idea', 'BSNL', 'Dialog', 'Emtel'];
  let wi = 0, oi = 0;
  setInterval(() => {
    wi = (wi + 1) % words.length; rot.style.opacity = 0; rot.style.transform = 'translateY(12px)';
    setTimeout(() => { rot.textContent = words[wi]; rot.style.transition = 'all .5s cubic-bezier(.2,.8,.2,1)'; rot.style.opacity = 1; rot.style.transform = 'none'; }, 300);
    if (op) { oi = (oi + 1) % ops.length; op.style.opacity = 0; setTimeout(() => { op.textContent = ops[oi]; op.style.opacity = 1; }, 300); }
  }, 2800);
}
const sim = $('#sim');
if (sim && !reduce && matchMedia('(hover:hover)').matches) {
  const stage = sim.closest('.sim-stage');
  stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; sim.style.transform = `rotateY(${x * 28}deg) rotateX(${-y * 28}deg)`; });
  stage.addEventListener('pointerleave', () => sim.style.transform = '');
}

/* network canvas (any hero with <canvas class="net">) */
$$('canvas.net').forEach(c => {
  const x = c.getContext('2d'); let w, h, pts = [], dpr = Math.min(devicePixelRatio || 1, 2), mouse = { x: -999, y: -999 };
  function size() { w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); const n = Math.min(90, Math.floor(w * h / 16000)); pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.8 + .6, g: Math.random() < .35 })); }
  size(); addEventListener('resize', size);
  c.parentElement.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  let visible = true; new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !reduce) requestAnimationFrame(draw); }).observe(c);
  function draw() {
    x.clearRect(0, 0, w, h);
    for (const p of pts) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) { const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y); if (d < 130) { x.strokeStyle = `rgba(80,170,255,${(1 - d / 130) * .22})`; x.lineWidth = 1; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); } }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 170) { x.strokeStyle = `rgba(116,196,33,${(1 - dm / 170) * .5})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(mouse.x, mouse.y); x.stroke(); }
      x.fillStyle = a.g ? 'rgba(116,196,33,.9)' : 'rgba(120,190,255,.85)'; x.beginPath(); x.arc(a.x, a.y, a.r, 0, 7); x.fill();
    }
    if (!reduce && visible) requestAnimationFrame(draw);
  }
  draw();
});

/* dotted globe */
const globe = $('#globe');
if (globe) {
  const x = globe.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2); let S;
  function size() { S = globe.offsetWidth; globe.width = S * dpr; globe.height = S * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); addEventListener('resize', size);
  const dots = []; for (let lat = -80; lat <= 80; lat += 6) { const n = Math.max(6, Math.round(60 * Math.cos(lat * Math.PI / 180))); for (let k = 0; k < n; k++) dots.push([lat * Math.PI / 180, k / n * Math.PI * 2]); }
  const hubs = [[28.6,77.2],[19,72.8],[51.5,-.1],[1.3,103.8],[-20.2,57.5],[6.9,79.8],[40.7,-74],[25.2,55.3],[-33.9,18.4],[35.7,139.7]].map(([a, b]) => [a * Math.PI / 180, b * Math.PI / 180]);
  let rotA = 0; const tilt = .35;
  const proj = (lat, lon) => { const R = S * .42, cx = S / 2, cy = S / 2; const x1 = Math.cos(lat) * Math.sin(lon + rotA), y1 = Math.sin(lat), z1 = Math.cos(lat) * Math.cos(lon + rotA); const y2 = y1 * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = y1 * Math.sin(tilt) + z1 * Math.cos(tilt); return [cx + x1 * R, cy - y2 * R, z2]; };
  function draw(t) {
    x.clearRect(0, 0, S, S);
    const g = x.createRadialGradient(S / 2, S / 2, S * .1, S / 2, S / 2, S * .5); g.addColorStop(0, 'rgba(0,123,211,.10)'); g.addColorStop(1, 'rgba(0,123,211,0)'); x.fillStyle = g; x.fillRect(0, 0, S, S);
    for (const [la, lo] of dots) { const [px, py, z] = proj(la, lo); if (z < 0) continue; x.fillStyle = `rgba(8,57,78,${.08 + z * .45})`; x.fillRect(px, py, 1.6, 1.6); }
    const hp = hubs.map(([a, b]) => proj(a, b));
    for (let i = 1; i < hp.length; i++) {
      const a = hp[0], b = hp[i]; if (a[2] < 0 || b[2] < 0) continue;
      const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2 - Math.hypot(a[0] - b[0], a[1] - b[1]) * .35;
      x.strokeStyle = 'rgba(79,143,18,.55)'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(a[0], a[1]); x.quadraticCurveTo(mx, my, b[0], b[1]); x.stroke();
      const tt = ((t || 0) / 2200 + i * .17) % 1, qx = (1 - tt) ** 2 * a[0] + 2 * (1 - tt) * tt * mx + tt * tt * b[0], qy = (1 - tt) ** 2 * a[1] + 2 * (1 - tt) * tt * my + tt * tt * b[1];
      x.fillStyle = '#4f8f12'; x.beginPath(); x.arc(qx, qy, 2.4, 0, 7); x.fill();
    }
    hp.forEach(([px, py, z], i) => { if (z < 0) return; x.fillStyle = i ? '#007bd3' : '#4f8f12'; x.beginPath(); x.arc(px, py, i ? 3.5 : 5, 0, 7); x.fill(); x.strokeStyle = i ? 'rgba(26,140,255,.4)' : 'rgba(116,196,33,.5)'; x.beginPath(); x.arc(px, py, (i ? 7 : 10) + Math.sin((t || 0) / 400 + i) * 2, 0, 7); x.stroke(); });
    rotA += reduce ? 0 : .0025; if (!reduce) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ---------- 7. TABS (product family, achievements) ---------- */
$$('[data-tabs]').forEach(root => {
  const btns = $$('[role="tab"]', root), panels = $$('.tab-panel', root);
  const sel = i => { btns.forEach((b, j) => b.setAttribute('aria-selected', i === j)); panels.forEach((p, j) => p.classList.toggle('active', i === j)); };
  btns.forEach((b, i) => b.addEventListener('click', () => sel(i)));
  sel(0);
});

/* challenge ↔ solution toggle on phones */
$$('.vs').forEach(vs => {
  const seg = vs.previousElementSibling && vs.previousElementSibling.classList.contains('seg') ? vs.previousElementSibling : null;
  if (!seg) return;
  $$('button', seg).forEach(b => b.addEventListener('click', () => {
    vs.dataset.view = b.dataset.view; $$('button', seg).forEach(x => x.setAttribute('aria-selected', x === b));
  }));
});

/* ---------- 8. NEWS FILTER ---------- */
const filters = $('#newsFilters');
if (filters) {
  $$('button', filters).forEach(b => b.addEventListener('click', () => {
    $$('button', filters).forEach(x => x.setAttribute('aria-pressed', x === b));
    const y = b.dataset.year;
    $$('#news .item').forEach(c => { const on = y === 'all' || c.dataset.year === y; c.classList.toggle('hide', !on); if (on) { c.classList.add('in'); c.classList.remove('fade-swap'); void c.offsetWidth; c.classList.add('fade-swap'); } });
    $$('#news .yr').forEach(h => h.classList.toggle('hide', y !== 'all'));
  }));
}

/* ---------- 9. LEGAL TABLE OF CONTENTS ---------- */
const toc = $('#toc'), legal = $('.legal');
if (toc && legal) {
  const hs = $$('h2', legal);
  if (hs.length < 2) toc.parentElement.remove();
  else {
    hs.forEach((h, i) => { h.id = h.id || 's' + (i + 1); const a = document.createElement('a'); a.href = '#' + h.id; a.textContent = h.textContent.replace(/\b([A-Z])([A-Z']+)\b/g, (m, f, r) => f + r.toLowerCase()); toc.appendChild(a); });
    const links = $$('a', toc);
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-20% 0px -70% 0px' });
    hs.forEach(h => spy.observe(h));
  }
}

/* ---------- 10. FORMS ---------- */
const toast = $('#toast');
const say = m => { toast.textContent = m; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 4500); };

const enquiry = $('#enquiry');
if (enquiry) enquiry.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, d = Object.fromEntries(new FormData(f));
  if (!d.name.trim() || !/^\S+@\S+\.\S+$/.test(d.email)) { say('Please enter your name and a valid email address.'); return; }
  d.page = location.pathname;
  track('generate_lead', { form: 'enquiry', use_case: d.usecase || 'not set', quantity: d.quantity || 'not set' });
  if (ENQUIRY_ENDPOINT) {
    try {
      const r = await fetch(ENQUIRY_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(d) });
      if (!r.ok) throw 0;
      say('Thank you! Our IoT team will get back to you within one business day.'); f.reset();
    } catch { say('Sorry, something went wrong. Please email ' + SALES_EMAIL + ' or call +91 124 439 1926.'); }
    return;
  }
  const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company}\nPhone: +91 ${d.phone}\nUse case: ${d.usecase}\nSIM requirement: ${d.quantity}\nPage: ${d.page}\n\n${d.message}`;
  location.href = `mailto:${SALES_EMAIL}?subject=${encodeURIComponent('Website enquiry – ' + (d.company || d.name))}&body=${encodeURIComponent(body)}`;
  say('Thanks! Your email app will open with your enquiry ready to send.'); f.reset();
});

const wb = $('#wbForm');
if (wb) {
  const drop = $('.file-drop', wb), file = $('input[type=file]', wb), label = $('.file-name', wb);
  file.addEventListener('change', () => label.textContent = file.files.length ? [...file.files].map(f => f.name).join(', ') : 'Drag a file here or click to upload (optional)');
  ['dragover', 'dragenter'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('drag'); }));
  drop.addEventListener('drop', e => { file.files = e.dataTransfer.files; file.dispatchEvent(new Event('change')); });
  wb.addEventListener('submit', async e => {
    e.preventDefault();
    const fd = new FormData(wb);
    if (!fd.get('type') || !fd.get('date') || !String(fd.get('description')).trim()) { say('Please fill in the type of misconduct, the date and a description.'); return; }
    if (!WHISTLEBLOWER_ENDPOINT) { say('This form is not connected yet. Please report directly to legal@sensorise.net.'); return; }
    try { const r = await fetch(WHISTLEBLOWER_ENDPOINT, { method: 'POST', body: fd }); if (!r.ok) throw 0; track('whistleblower_report'); say('Your report has been submitted anonymously. Thank you.'); wb.reset(); label.textContent = 'Drag a file here or click to upload (optional)'; }
    catch { say('Sorry, the report could not be sent. Please try again later.'); }
  });
}


/* ---------- 11. LIGHT-DESIGN EXTRAS ---------- */
/* hero console: cycle active operator */
const ops = $$('#ops .op');
if (ops.length && !reduce) {
  let a = 0;
  setInterval(() => {
    ops[a].classList.remove('on'); ops[a].querySelector('em').textContent = 'Standby';
    a = (a + 1) % ops.length;
    ops[a].classList.add('on'); ops[a].querySelector('em').textContent = 'Active';
    const bar = ops[a].querySelector('.bar i'); const w = bar.style.width; bar.style.width = '0'; requestAnimationFrame(() => setTimeout(() => bar.style.width = w, 30));
  }, 3200);
}

/* industries accordion: hover on desktop, tap on touch */
$$('.accordion').forEach(acc => {
  const items = $$('.acc', acc);
  const open = it => items.forEach(x => x.classList.toggle('open', x === it));
  items.forEach(it => {
    it.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) open(it); });
    it.addEventListener('click', ev => { if (!it.classList.contains('open')) { ev.preventDefault(); open(it); } });
  });
});

/* carousels */
$$('.carousel').forEach(c => {
  const bar = $(`.c-progress i[data-for="${c.id}"]`), ctl = $(`.c-ctrl[data-for="${c.id}"]`);
  const upd = () => { if (!bar) return; const max = c.scrollWidth - c.clientWidth; const vis = c.clientWidth / c.scrollWidth; bar.style.width = Math.max(vis, max ? (c.scrollLeft / max) * (1 - vis) + vis : 1) * 100 + '%'; };
  c.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  if (ctl) $$('button', ctl).forEach(b => b.addEventListener('click', () => { const s = c.querySelector('.slide'); c.scrollBy({ left: (+b.dataset.dir) * (s.offsetWidth + 20), behavior: 'smooth' }); }));
});

/* banner parallax */
const plx = $$('[data-parallax]');
if (plx.length && !reduce) {
  const run = () => plx.forEach(im => { const r = im.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; im.style.transform = `translateY(${-(1 - r.bottom / (innerHeight + r.height)) * 15}%)`; });
  addEventListener('scroll', run, { passive: true }); run();
}


/* ---------- 12. HERO: ORBIT GLOBE ---------- */
const stage = $('#gStage'), hg = $('#heroGlobe');
if (stage && hg) {
  const LAND = 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAMABAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAACADwAAAAAAAAAAAAAAAAAAAAAAAAAAAIAPAAAAAAAAAAAAAAAAAAAgAAAAAAAAAPgAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAPADAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAgAMAAAAAAAAA/wEAAAAAAAAAAAAAAAAAAgA8AAAAAAAAAOA/AAAAAAAAAAAAAAAAAMAfAAYAAAAAAAAA4H8AAAAAAAAAAAAAAAAAAP8AEAAAAAAAAAAA/g8AAAAAgAcAAAAAAAAf8D8AAAAAAAAAAAAA/w8AAAAAgB8AAAAAAAD88f8AAAAAAAAAAAAA+P8AAAAAAPwDAAAAAADA//8fAAAAAAAAAAAAAP5/AAAAAAD/AQAAAAAA4P//HwAAAAAAAAAAAAD8/wEAAAAA/g8AAAAAAAD///8AAAAAAAAAAAAAwP9/AAAAAOD/AQAAAAAA4P//PwAAAAAAAAAAAADg/38AAAAA4P8DAAAAAADg//8/AAAAAAAAAAAAAID//wMAAACA/x8MAAAAAAD///8AAAAAAAAAAAAAAPj/fwAAAAD4/4MDAAAAAOD//x8AAAAAAAAAAAAAAPz/fwAAAAD8/8MBAAAAAMD//w8AAAAAAAAAAAAAAPj//wAAAAD4/wcHAAAAAAD8/x8AAAAAAAAAAAAAAMD//wcAAADA/384AAAAAACA//8AAAAAAAAAAAAAAAD+//8AAAAA/P8fDwAAAAAAwP8fAAAAAAAAAAAAAACA//9/AAAAAP7/DwcAAAAAAID/DwAAAAAAAAAAAAAAgP///wAAAAD8/z8IAAAAAAAA/D8AAAAAAAAAAAAAAAD+//8HAAAA4P//QAAAAAAAAID/AAAAAAAAAAAAAAAA+P//PwAAAAD+/w8AAAAAAAAAAAAAAAAAAAAAAAAAAMD///8HAAAA4P//AQAAAAAAAAAAIAAAAAAAAAAAAAAA+P///wEAAAD4/z8AAAAAAAAAAOADAAAAAAAAAAAAAAD///9/AAAAAPz/HwAAAAAA8AEA/AAAAAAAAAAAAAAAgP///z8AAAAA/v8PAAAAAAAAAAB/AAAAAAAAAAAAAACA////DwAAAAD+/w8AAAAAAAIAgB8AAAAAAAAAAAAAAID///8DAAAAAP7/HwAAAAAAgg+ADwAAAAAAAAAAAAAAAP7//wAAAAAA/P8/AAAAAAAGH4AAAAAAAAAAAAAAAAAA/P9/AAAAAAD8//8AAAAAAAZ/AAAAAAAAAAAAAAAAAADw/38AAAAAAPj//wMAAAAABvwAAAAAAAAAAAAAAAAAAOD/PwAAAAAA+P//DwAAAABE8AEAAAAAAAAAAAAAAAAA4P8/AAAAgP////8fAAAAAGLAAQAAAAAAAAAAAAAAAADg/x8AAADA/////z8AAAAAYIABAAAAAAAAAAAAAAAAAPD/BwAAAPD/////PwAAYAA4AAAAAAAAAAAAAAAAAAAA5P8BAAAA/P////8fAAAYAA4ADgAAAAAAAAAAAAAAAAAAEAAAAMD//////wcAQADAA8AAAAAAAAAAAAAAAAAABAAAAAAA/P//////AAAMAPwADgAAAAAAAAAAAAAAADAAAAAAAMD/////vwEA4ADgD3AAAAAAAAAAAAAAAABgAAAAAAAA//////8fAIADgD/AAQAAAAAAAAAAAAAAcAAAAAAAAP7//////wCABwB/gAEAAAAAAAAAAAAAAAYAAAAAAAD///////8A4APgH2AAAAAAAAAAAAAAADAAAAAAAADg//////8/AP4A/gEAAAAAAAAAAAAAAOADAAAAAAAA////////APAP/AcAAAAAAAAAAAAAAMAHAAAAAAAA/v//////Afgf/B8AAAAAAAAAAAAAAPAHAAAAAAAA////////AP7//z8AAAAAAAAAAAAAAP4AAAAAAADA////f/8f+P///wcAAAAAAAAAAAAA+AcYAAAAAAD+////////////HwAAAAAAAAAAAAD4/z8AAAAAAP7//3////////8fAAAAAAAAAAAAAP//DwAAAADA////9////////wEAAAAAAAAAAAD8/z8AAAAAAP///+////////8HAAAAAAAAAAAA//8/AAAAAAD////5////////AAAAAAAAAAAA+P//BwAAAADw/x/A////////BwEAAAAAAAAA+P//DwAAAADg/wfA////////gwEAAAAAAAAA////AwAAAAD4PwD8//////8f8AAAAAAAAAD+//8PAAAAAAYcDPj//////59gAAAAAAAAgP///wcAAADAB/DD////////DAQAAAAAAAD///8fAAAAgB/wzz///////w8EAAAAAADA////DwAAAPAD/n/g//////9AAAAAAAAA/v//PwAAAMAP/gPg/////39AAAAAAACA////HwAAAPDHfwD+/////w8GAAAAAAD+//9/AAAAgP8/AP//////jwAAAAAAgP///x8AAAD8/wP+//////8BAAAAAAD///9/AAAA/v8B////////AAAAAADw////DwAA4P8P/P//////AQAAAAD4////DwAAzP8D//////8fAAAAAMD///8/AABw/wf+/////x8AAAAA+P///wMAAMb/4P////9/AAAAAPD///8DAADDf/j/////PwAAAAD///8fAAAI/uP//////wAAAOD///8HAADB//z/////HwAA4P///wcAAMD//v////8HAPz///8PPgAA////////HwD8////gR8A8P///////wH4////gD8A8P///////wH///8D/APA////////g///f4B/APj//////w/8/z/AfwD++f////8A//8A/wH4AP///z8A/w/4H4AD+P//PwDAA/4DAAD///8AAAD/AwCA//8BAAD8BwAA/wMAAMA/AADwAAAA+A8AAAAA', ROWS = [144, 149, 154, 159, 164, 169, 173, 178, 182, 187, 191, 195, 199, 203, 207, 211, 214, 218, 221, 224, 227, 230, 233, 235, 238, 240, 242, 244, 246, 248, 250, 251, 252, 253, 254, 255, 256, 256, 257, 257, 257, 257, 257, 256, 256, 255, 254, 253, 252, 251, 250, 248, 246, 244, 242, 240, 238, 235, 233, 230, 227, 224, 221, 218, 214, 211, 207, 203, 199, 195, 191, 187, 182, 178, 173, 169, 164, 159, 154, 149, 144, 139, 133, 128, 122, 117, 111, 105, 100, 94, 88, 82, 76, 70, 64, 58];
  const raw = atob(LAND); const pts = [];
  let bit = 0, lat = -56;
  for (const n of ROWS) { for (let k = 0; k < n; k++) { if ((raw.charCodeAt(bit >> 3) >> (bit & 7)) & 1) pts.push([lat * Math.PI / 180, (-180 + (k + .5) * 360 / n) * Math.PI / 180]); bit++; } lat += 1.4; }
  const D = Math.PI / 180, L = p => CDN + p;
  const OPS = [
    { n: 'Airtel', c: 'India', l: L('f1759473905457x170951986156069760/airtel_logo.webp') },
    { n: 'Dialog', c: 'Sri Lanka', l: L('f1759474851133x590033876655784000/Dialog_Axiata_logo.svg.webp') },
    { n: 'G+D', c: 'Germany', l: L('f1759474854971x354210058112777860/GD_Logo_BWMclaim.webp') },
    { n: 'Vodafone Idea', c: 'India', l: L('f1759473909435x484436407526095600/vodafone.webp') },
    { n: 'Axiata', c: 'Malaysia', l: L('f1759474864489x308010179367902400/Axiata_logo.svg.webp') },
    { n: 'Emtel', c: 'Mauritius', l: L('f1759474844601x991286760328614100/Emtel_Logo.webp') },
    { n: 'BSNL', c: 'India', l: L('f1759473914256x699633265574918700/bsnl_logo.webp') },
    { n: 'Bayobab', c: 'Africa', l: L('f1759474834602x773172609214123300/bayobab.webp') },
    { n: 'IDEMIA', c: 'France', l: L('f1759474859537x435657776796900560/IDEMIA_logo.webp') },
  ];
  const CITIES = [[28.46, 77.03], [19.07, 72.88], [12.97, 77.59], [6.93, 79.85], [3.14, 101.69], [1.35, 103.82], [-20.16, 57.5], [-26.2, 28.05], [-1.29, 36.82], [6.52, 3.38], [30.04, 31.24], [25.2, 55.27], [24.71, 46.67], [41.0, 28.97], [48.14, 11.58], [48.9, 2.25], [51.5, -0.12], [40.42, -3.7], [55.75, 37.62], [35.68, 139.69], [37.57, 126.98], [22.32, 114.17], [13.75, 100.5], [-33.87, 151.2], [-6.2, 106.8], [40.71, -74.0], [37.77, -122.42], [-23.55, -46.63], [19.43, -99.13], [43.65, -79.38], [-34.6, -58.38], [64.14, -21.94]].map(([a, b]) => [a * D, b * D]);
  const HUB = CITIES[0];

  // logo badges
  const badges = OPS.map(o => {
    const el = document.createElement('div'); el.className = 'obadge';
    el.innerHTML = `<span class="ob-ring"></span><span class="ob-face"><img src="${o.l}" alt="${o.n}"></span><span class="ob-tag"><b>${o.n}</b><small>${o.c}</small><i>ACTIVE</i></span>`;
    stage.appendChild(el); return { ...o, el };
  });

  const x = hg.getContext('2d'); let S, dpr, R, cx, cy, t0 = performance.now(), vis = true, active = -1, activeSince = 0, mx = 0, my = 0;
  function size() { dpr = Math.min(devicePixelRatio || 1, 2); S = stage.clientWidth; hg.width = S * dpr; hg.height = S * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); R = S * .335; cx = S / 2; cy = S / 2; }
  size(); addEventListener('resize', size);
  stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; });
  stage.addEventListener('pointerleave', () => { mx = my = 0; });
  new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis) requestAnimationFrame(frame); }).observe(stage);

  let lam0 = 40 * D, phi0 = 14 * D;
  const proj = (la, lo) => {
    const d = lo - lam0, cl = Math.cos(la);
    const X = cl * Math.sin(d), Y = Math.cos(phi0) * Math.sin(la) - Math.sin(phi0) * cl * Math.cos(d), Z = Math.sin(phi0) * Math.sin(la) + Math.cos(phi0) * cl * Math.cos(d);
    return [cx + R * X, cy - R * Y, Z];
  };
  const slerp = (a, b, t) => {
    const v = ([la, lo]) => [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)];
    const A = v(a), B = v(b), dot = Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2]), w = Math.acos(dot) || 1e-6;
    const s1 = Math.sin((1 - t) * w) / Math.sin(w), s2 = Math.sin(t * w) / Math.sin(w), P = [A[0] * s1 + B[0] * s2, A[1] * s1 + B[1] * s2, A[2] * s1 + B[2] * s2];
    return [Math.atan2(P[2], Math.hypot(P[0], P[1])), Math.atan2(P[1], P[0])];
  };
  // colour across the brand gradient (green → teal → blue)
  const grad = u => { u = Math.max(0, Math.min(1, u)); const s = [[116, 196, 33], [19, 179, 160], [0, 123, 211]]; const k = u < .5 ? 0 : 1, f = u < .5 ? u * 2 : (u - .5) * 2; return s[k].map((v, i) => Math.round(v + (s[k + 1][i] - v) * f)); };

  // orbit rings (3D circles tilted toward the viewer)
  const rings = [{ r: 1.42, tilt: 62 * D, rot: -14 * D, speed: .00006 }, { r: 1.18, tilt: 70 * D, rot: 32 * D, speed: -.00011 }];
  const ringPt = (ring, th) => { const px = Math.cos(th) * ring.r * R, py = Math.sin(th) * ring.r * R * Math.cos(ring.tilt), pz = Math.sin(th) * Math.sin(ring.tilt); const c = Math.cos(ring.rot), s = Math.sin(ring.rot); return [cx + px * c - py * s, cy + px * s + py * c, pz]; };
  function drawRing(ring, front) {
    x.beginPath(); let on = false;
    for (let i = 0; i <= 160; i++) { const th = i / 160 * Math.PI * 2, [px, py, z] = ringPt(ring, th); if ((z >= 0) === front) { on ? x.lineTo(px, py) : x.moveTo(px, py); on = true; } else on = false; }
    x.strokeStyle = front ? 'rgba(0,123,211,.35)' : 'rgba(0,123,211,.14)'; x.lineWidth = front ? 1.4 : 1; x.setLineDash(front ? [] : [4, 6]); x.stroke(); x.setLineDash([]);
  }

  // travelling "flights" between cities
  const flights = [];
  function spawn(now) {
    const a = Math.random() < .55 ? HUB : CITIES[(Math.random() * CITIES.length) | 0];
    let b = CITIES[(Math.random() * CITIES.length) | 0]; if (b === a) b = CITIES[(CITIES.indexOf(a) + 7) % CITIES.length];
    flights.push({ a, b, t: now, dur: 1800 + Math.random() * 1400 });
  }
  let lastSpawn = 0;

  function frame(now) {
    if (!vis) return;
    const t = now - t0;
    lam0 = (40 + t * .006 + mx * 30) * D; phi0 = (14 - my * 20) * D;
    x.clearRect(0, 0, S, S);

    // halo
    const halo = x.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.45);
    halo.addColorStop(0, 'rgba(0,123,211,.20)'); halo.addColorStop(.5, 'rgba(19,179,160,.08)'); halo.addColorStop(1, 'rgba(19,179,160,0)');
    x.fillStyle = halo; x.beginPath(); x.arc(cx, cy, R * 1.45, 0, 7); x.fill();
    rings.forEach(r => drawRing(r, false));
    // back-ring satellites
    const sats = (front) => rings.forEach((rg, k) => { for (let j = 0; j < 2; j++) { const th = t * rg.speed * 10 + j * Math.PI + k; const [px, py, z] = ringPt(rg, th); if ((z >= 0) !== front) continue; x.fillStyle = k ? '#13b3a0' : '#007bd3'; x.globalAlpha = front ? 1 : .35; x.beginPath(); x.arc(px, py, front ? 3.2 : 2.4, 0, 7); x.fill(); x.globalAlpha = 1; } });
    sats(false);

    // sphere body
    const body = x.createRadialGradient(cx - R * .38, cy - R * .42, R * .05, cx, cy, R);
    body.addColorStop(0, '#ffffff'); body.addColorStop(.55, '#f1f7fd'); body.addColorStop(1, '#d4e6f6');
    x.fillStyle = body; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();
    // graticule
    x.strokeStyle = 'rgba(0,123,211,.07)'; x.lineWidth = 1;
    for (let g = -60; g <= 60; g += 30) { x.beginPath(); let on = false; for (let lo = -180; lo <= 180; lo += 4) { const [px, py, z] = proj(g * D, lo * D); if (z > 0) { on ? x.lineTo(px, py) : x.moveTo(px, py); on = true; } else on = false; } x.stroke(); }
    for (let lo = -180; lo < 180; lo += 30) { x.beginPath(); let on = false; for (let la = -80; la <= 80; la += 4) { const [px, py, z] = proj(la * D, lo * D); if (z > 0) { on ? x.lineTo(px, py) : x.moveTo(px, py); on = true; } else on = false; } x.stroke(); }
    // land dots in brand gradient
    for (const [la, lo] of pts) {
      const [px, py, z] = proj(la, lo); if (z <= 0) continue;
      const [r, g, b] = grad((px - (cx - R)) / (2 * R));
      x.fillStyle = `rgba(${r},${g},${b},${.25 + z * .75})`; x.beginPath(); x.arc(px, py, .8 + z * 1.15, 0, 7); x.fill();
    }
    // rim + gloss
    const rim = x.createLinearGradient(cx - R, cy - R, cx + R, cy + R); rim.addColorStop(0, 'rgba(116,196,33,.9)'); rim.addColorStop(.5, 'rgba(19,179,160,.7)'); rim.addColorStop(1, 'rgba(0,123,211,.9)');
    x.strokeStyle = rim; x.lineWidth = 1.6; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
    const gloss = x.createRadialGradient(cx - R * .45, cy - R * .5, 0, cx - R * .45, cy - R * .5, R * .7);
    gloss.addColorStop(0, 'rgba(255,255,255,.55)'); gloss.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = gloss; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.fill();

    // flights with comet trails
    if (!reduce && t - lastSpawn > 420) { spawn(t); lastSpawn = t; }
    for (let i = flights.length - 1; i >= 0; i--) {
      const f = flights[i], p = (t - f.t) / f.dur; if (p > 1.35) { flights.splice(i, 1); continue; }
      const head = Math.min(1, p), tail = Math.max(0, p - .35), steps = 26;
      for (let s = 0; s < steps; s++) {
        const u0 = tail + (head - tail) * s / steps, u1 = tail + (head - tail) * (s + 1) / steps;
        const [la0, lo0] = slerp(f.a, f.b, u0), [la1, lo1] = slerp(f.a, f.b, u1);
        const P0 = proj(la0, lo0), P1 = proj(la1, lo1); if (P0[2] < 0 || P1[2] < 0) continue;
        const lift0 = 1 + .22 * Math.sin(Math.PI * u0), lift1 = 1 + .22 * Math.sin(Math.PI * u1);
        const a = s / steps, [r, g, b] = grad(u1);
        x.strokeStyle = `rgba(${r},${g},${b},${a * .95})`; x.lineWidth = .6 + a * 2.2;
        x.beginPath(); x.moveTo(cx + (P0[0] - cx) * lift0, cy + (P0[1] - cy) * lift0); x.lineTo(cx + (P1[0] - cx) * lift1, cy + (P1[1] - cy) * lift1); x.stroke();
      }
      if (p < 1) { const [la, lo] = slerp(f.a, f.b, head), P = proj(la, lo), lf = 1 + .22 * Math.sin(Math.PI * head); if (P[2] > 0) { x.fillStyle = '#fff'; x.beginPath(); x.arc(cx + (P[0] - cx) * lf, cy + (P[1] - cy) * lf, 2.6, 0, 7); x.fill(); } }
      else { const P = proj(...f.b), q = (p - 1) / .35; if (P[2] > 0) { x.strokeStyle = `rgba(19,179,160,${1 - q})`; x.lineWidth = 1.5; x.beginPath(); x.arc(P[0], P[1], 3 + q * 12, 0, 7); x.stroke(); } }
    }
    // HQ beacon (India)
    const hq = proj(...HUB);
    if (hq[2] > 0) { const pl = (t % 1600) / 1600; x.fillStyle = `rgba(116,196,33,${.35 * (1 - pl)})`; x.beginPath(); x.arc(hq[0], hq[1], 5 + pl * 18, 0, 7); x.fill(); x.fillStyle = '#4f8f12'; x.beginPath(); x.arc(hq[0], hq[1], 4, 0, 7); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.stroke(); }

    rings.forEach(r => drawRing(r, true));
    sats(true);

    // logo badges on the outer ring
    const ring = rings[0], n = badges.length, spin = reduce ? 0 : t * .00009;
    let best = -1, bestZ = -2;
    badges.forEach((b, i) => {
      const th = spin + i / n * Math.PI * 2, [px, py, z] = ringPt(ring, th);
      b.x = px; b.y = py; b.z = z;
      const sc = .72 + (z + 1) * .2;
      b.el.style.transform = `translate(${px}px,${py}px) translate(-50%,-50%) scale(${sc})`;
      b.el.style.zIndex = z >= 0 ? 3 : 0; b.el.style.opacity = z >= 0 ? 1 : .55;
      if (z > bestZ) { bestZ = z; best = i; }
    });
    // signal beam to the active badge
    if (active >= 0) {
      const b = badges[active], ang = Math.atan2(b.y - cy, b.x - cx), tx = cx + Math.cos(ang) * R * .96, ty = cy + Math.sin(ang) * R * .96;
      if (b.z >= -.1) {
        const bg = x.createLinearGradient(b.x, b.y, tx, ty); bg.addColorStop(0, 'rgba(116,196,33,.95)'); bg.addColorStop(1, 'rgba(0,123,211,.9)');
        x.strokeStyle = bg; x.lineWidth = 2.2; x.setLineDash([2, 7]); x.lineDashOffset = -t / 30; x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(tx, ty); x.stroke(); x.setLineDash([]);
        for (let k = 0; k < 3; k++) { const u = ((t / 900) + k / 3) % 1; x.fillStyle = '#13b3a0'; x.beginPath(); x.arc(b.x + (tx - b.x) * u, b.y + (ty - b.y) * u, 3, 0, 7); x.fill(); }
        const w = ((t - activeSince) % 1200) / 1200; x.strokeStyle = `rgba(116,196,33,${1 - w})`; x.lineWidth = 2; x.beginPath(); x.arc(tx, ty, 4 + w * 16, 0, 7); x.stroke();
      }
    }
    frame.best = best;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  const label = $('#gActive'), status = $('#gStatus');
  const switchTo = () => {
    let i = frame.best; if (i === active || i < 0) i = (active + 1) % badges.length;
    active = i; activeSince = performance.now() - t0;
    badges.forEach((b, k) => b.el.classList.toggle('on', k === i));
    if (label) { status.classList.remove('pop'); void status.offsetWidth; label.textContent = badges[i].n; status.classList.add('pop'); }
  };
  setTimeout(() => { switchTo(); if (!reduce) setInterval(switchTo, 3200); }, 1200);
}

/* ---------- 13. MAKE IN INDIA HUB LINES ---------- */
const hubEl = $('#hub');
if (hubEl) {
  const svgEl = $('.hub-svg', hubEl), core = $('.hub-core', hubEl), hn = $$('.hub-node', hubEl);
  const NS = 'http://www.w3.org/2000/svg';
  function lines() {
    svgEl.innerHTML = '';
    if (innerWidth <= 900) return;
    const b = hubEl.getBoundingClientRect(), c = core.getBoundingClientRect();
    const cx = c.left + c.width / 2 - b.left, cy = c.top + c.height / 2 - b.top;
    hn.forEach((n, i) => {
      const r = n.getBoundingClientRect(); const nx = r.left + r.width / 2 - b.left, ny = r.top + r.height / 2 - b.top;
      const mxp = (cx + nx) / 2, myp = (cy + ny) / 2 - 40;
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', `M${cx},${cy} Q${mxp},${myp} ${nx},${ny}`); p.id = 'hl' + i; svgEl.appendChild(p);
      if (!reduce) {
        const dot = document.createElementNS(NS, 'circle'); dot.setAttribute('r', 5); if (i % 2) dot.setAttribute('class', 'g');
        const am = document.createElementNS(NS, 'animateMotion'); am.setAttribute('dur', (2.6 + i * .3) + 's'); am.setAttribute('repeatCount', 'indefinite');
        const mp = document.createElementNS(NS, 'mpath'); mp.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#hl' + i); mp.setAttribute('href', '#hl' + i);
        am.appendChild(mp); dot.appendChild(am); svgEl.appendChild(dot);
      }
      n.onmouseenter = () => p.classList.add('hot'); n.onmouseleave = () => p.classList.remove('hot');
    });
  }
  addEventListener('resize', lines); addEventListener('load', lines); setTimeout(lines, 900); lines();
}

/* ---------- 14. INDUSTRY SCROLL STORY ---------- */
const story = $('#story');
if (story) {
  const items = $$('.st-item', story), imgs = $$('.st-img', story), dots = $$('.st-dots i', story), bar = $('#stBar'), n = items.length;
  let cur = 0;
  const set = i => {
    if (i === cur) return; cur = i;
    items.forEach((it, k) => it.classList.toggle('active', k === i));
    imgs.forEach((im, k) => { im.classList.toggle('active', k === i); im.classList.toggle('past', k < i); });
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  };
  const onScroll = () => {
    if (innerWidth <= 900) return;
    const r = story.getBoundingClientRect(), total = story.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / total));
    if (bar) bar.style.height = (p * 100) + '%';
    set(Math.min(n - 1, Math.floor(p * n)));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  items.forEach((it, k) => it.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const top = story.getBoundingClientRect().top + scrollY, total = story.offsetHeight - innerHeight;
    scrollTo({ top: top + total * ((k + .5) / n), behavior: 'smooth' });
  }));
}

/* ---------- 15. GALLERY LIGHTBOX ---------- */
const lb = $('#lightbox');
if (lb) {
  const im = $('img', lb), close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
  document.addEventListener('click', e => { const g = e.target.closest('.gimg'); if (!g) return; im.src = g.dataset.full; im.alt = ($('img', g) || {}).alt || ''; lb.classList.add('open'); document.body.style.overflow = 'hidden'; });
  lb.addEventListener('click', e => { if (e.target !== im) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ---------- 16. CMS HELPERS ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = d => { const t = new Date(String(d).slice(0, 10) + 'T00:00:00'); return isNaN(t) ? esc(d) : t.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
const asset = p => !p ? '' : (/^(https?:|data:)/.test(p) ? p : String(p).replace(/^\//, ''));
const mdHTML = s => !s ? '' : (window.marked ? window.marked.parse(String(s)) : '<p>' + esc(s).replace(/\n\n/g, '</p><p>') + '</p>');
const qs = new URLSearchParams(location.search);
const GO_IC = '<span class="go"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';
const ARROW_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const BACK_IC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const reveal = root => $$('.reveal', root).forEach(el => io.observe(el));

/* ---------- 17. MEDIA & INSIGHTS (from CMS) ---------- */
const newsApp = $('#newsApp');
if (newsApp) {
  const N = (window.NEWS || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const feed = $('#news'), catsEl = $('#newsCats'), yrSel = $('#newsYear'), empty = $('#newsEmpty'), listWrap = $('#newsList'), postEl = $('#newsPost');
  const hasPage = n => !!(n.body || n.cover || (n.gallery && n.gallery.length));
  const href = n => hasPage(n) ? `media-insights.html?post=${encodeURIComponent(n.slug)}` : (n.link || '');
  const ORDER = ['Press release', 'News', 'Event', 'Award', 'Article', 'Case study'];
  const cats = ORDER.filter(c => N.some(n => n.category === c)).concat([...new Set(N.map(n => n.category).filter(c => c && !ORDER.includes(c)))]);
  let cat = 'all';
  catsEl.innerHTML = `<button aria-pressed="true" data-cat="all">All</button>` + cats.map(c => `<button aria-pressed="false" data-cat="${esc(c)}">${esc(c)}s</button>`).join('');
  [...new Set(N.map(n => String(n.date).slice(0, 4)))].forEach(y => yrSel.insertAdjacentHTML('beforeend', `<option>${esc(y)}</option>`));
  const card = (n, top) => {
    const h = href(n), tag = h ? 'a' : 'div', ext = h && /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : '';
    const cover = top && n.cover ? `<img class="top-img" src="${esc(asset(n.cover))}" alt="" loading="lazy">` : '';
    return `<${tag} ${h ? `href="${esc(h)}"${ext}` : ''} class="item${top ? ' top' : ''}${h ? '' : ' static'}">${cover}<time>${fmtDate(n.date)} · ${esc(n.category || 'News')}</time><div><h3>${esc(n.title)}</h3>${n.summary ? `<p>${esc(n.summary)}</p>` : ''}</div>${h ? GO_IC : ''}</${tag}>`;
  };
  function renderList() {
    const y = yrSel.value, items = N.filter(n => (cat === 'all' || n.category === cat) && (y === 'all' || String(n.date).startsWith(y)));
    const top = cat === 'all' && y === 'all' ? (items.find(n => n.featured) || items[0]) : null;
    let html = top ? card(top, true) : '', last = top ? String(top.date).slice(0, 4) : null, first = true;
    items.filter(n => n !== top).forEach(n => { const yr = String(n.date).slice(0, 4); if (yr !== last && (!first || top)) html += `<div class="yr">${esc(yr)}</div>`; last = yr; first = false; html += card(n); });
    feed.innerHTML = html; empty.hidden = items.length > 0;
    $$('.item', feed).forEach((el, i) => { el.style.animation = `swap .5s ${Math.min(i, 10) * .04}s both cubic-bezier(.2,.8,.2,1)`; });
  }
  catsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.cat; $$('button', catsEl).forEach(x => x.setAttribute('aria-pressed', x === b)); renderList(); });
  yrSel.addEventListener('change', renderList);

  const slug = qs.get('post'), n = slug && N.find(x => x.slug === slug);
  if (n) {
    listWrap.hidden = true; postEl.hidden = false;
    document.title = n.title + ' | Sensorise';
    const ph = $('.phero'); if (ph) { $('h1', ph).textContent = n.title; $('.lead', ph).textContent = n.summary || ''; $('.eyebrow', ph).textContent = (n.category || 'News') + ' · ' + fmtDate(n.date).replace(/<[^>]+>/g, ''); }
    const gal = (n.gallery || []).filter(g => g && g.image);
    const more = N.filter(x => x !== n).slice(0, 3);
    postEl.innerHTML = `
      <a href="media-insights.html" class="back">${BACK_IC} All news</a>
      ${n.cover ? `<img class="post-cover reveal zoom" src="${esc(asset(n.cover))}" alt="">` : ''}
      <div class="post-body legal reveal">${mdHTML(n.body) || `<p>${esc(n.summary || '')}</p>`}
        ${n.link ? `<p><a class="btn btn-primary" href="${esc(n.link)}"${/^https?:/.test(n.link) ? ' target="_blank" rel="noopener"' : ''}>Read more ${ARROW_IC}</a></p>` : ''}</div>
      ${gal.length ? `<h2 class="post-h reveal">Photos</h2><div class="gallery post-gal">${gal.map(g => `<button class="gimg reveal" data-full="${esc(asset(g.image))}"><img src="${esc(asset(g.image))}" alt="${esc(g.caption || '')}" loading="lazy">${g.caption ? `<span class="gcap">${esc(g.caption)}</span>` : ''}</button>`).join('')}</div>` : ''}
      ${more.length ? `<h2 class="post-h reveal">More news</h2><div class="feed more">${more.map(m => card(m)).join('')}</div>` : ''}`;
    reveal(postEl);
  } else {
    if (slug) { empty.hidden = false; empty.textContent = 'That post is no longer available — here is the latest news.'; }
    renderList();
  }
}

/* ---------- 18. CAREERS (from CMS) ---------- */
const careersApp = $('#careersApp');
if (careersApp) {
  const J = (window.CAREERS || []).slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const jobsEl = $('#jobs'), listWrap = $('#jobsList'), detail = $('#jobDetail'), empty = $('#jobsEmpty'), tools = $('.job-tools');
  const search = $('#jobSearch'), dept = $('#jobDept'), loc = $('#jobLoc');
  const pos = $('#a-pos'), applyTitle = $('#applyTitle');
  const ago = d => { const days = Math.floor((Date.now() - new Date(String(d).slice(0, 10) + 'T00:00:00')) / 864e5); return isNaN(days) ? '' : days <= 0 ? 'Posted today' : days === 1 ? 'Posted yesterday' : days < 30 ? `Posted ${days} days ago` : 'Posted ' + fmtDate(d); };
  const setPosition = t => { pos.value = t; applyTitle.textContent = t === 'General application' ? 'Send your application' : 'Apply for ' + t; };
  [...new Set(J.map(j => j.department).filter(Boolean))].sort().forEach(d => dept.insertAdjacentHTML('beforeend', `<option>${esc(d)}</option>`));
  [...new Set(J.map(j => j.location).filter(Boolean))].sort().forEach(d => loc.insertAdjacentHTML('beforeend', `<option>${esc(d)}</option>`));
  const row = j => `<a href="careers.html?job=${encodeURIComponent(j.slug)}" class="jobrow"><div><span class="jdept">${esc(j.department || '')}</span><h3>${esc(j.title)}</h3><div class="jmeta">${[j.location, j.type, j.mode, j.experience].filter(Boolean).map(m => `<span>${esc(m)}</span>`).join('')}</div>${j.summary ? `<p>${esc(j.summary)}</p>` : ''}</div><div class="jright"><small>${ago(j.date)}</small>${GO_IC}</div></a>`;
  function renderJobs() {
    const q = search.value.trim().toLowerCase(), d = dept.value, l = loc.value;
    const items = J.filter(j => (d === 'all' || j.department === d) && (l === 'all' || j.location === l) && (!q || [j.title, j.summary, j.department, j.location, j.body, ...(j.requirements || [])].join(' ').toLowerCase().includes(q)));
    jobsEl.innerHTML = items.map(row).join('') || (J.length ? '<p class="empty">No roles match your search.</p>' : '');
    $$('.jobrow', jobsEl).forEach((el, i) => { el.style.animation = `swap .5s ${Math.min(i, 10) * .05}s both cubic-bezier(.2,.8,.2,1)`; });
  }
  [search, dept, loc].forEach(el => el.addEventListener('input', renderJobs));
  const slug = qs.get('job'), j = slug && J.find(x => x.slug === slug);
  if (!J.length) { tools.hidden = true; empty.hidden = false; }
  if (j) {
    listWrap.hidden = true; detail.hidden = false; setPosition(j.title);
    document.title = j.title + ' – Careers | Sensorise';
    const ph = $('.phero'); if (ph) { $('h1', ph).textContent = j.title; $('.lead', ph).textContent = j.summary || ''; $('.eyebrow', ph).textContent = (j.department || 'Careers') + ' · ' + (j.location || ''); }
    const lst = (t, a) => a && a.length ? `<h3>${t}</h3><ul class="list">${a.map(x => `<li>${esc(typeof x === 'string' ? x : x.item)}</li>`).join('')}</ul>` : '';
    const facts = [['Location', j.location], ['Employment', j.type], ['Work mode', j.mode], ['Experience', j.experience], ['Posted', j.date && fmtDate(j.date)], ['Apply by', j.closing && fmtDate(j.closing)]].filter(f => f[1]);
    detail.innerHTML = `
      <a href="careers.html" class="back">${BACK_IC} All open positions</a>
      <div class="job-grid">
        <div class="job-main legal reveal">${mdHTML(j.body) || (j.summary ? `<p class="job-lead">${esc(j.summary)}</p>` : '')}${lst('What you’ll do', j.responsibilities)}${lst('What we’re looking for', j.requirements)}${lst('Nice to have', j.nice)}</div>
        <aside class="job-aside reveal right"><div class="job-card"><span class="kicker">${esc(j.department || '')}</span><h3>${esc(j.title)}</h3><dl>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><a href="#apply" class="btn btn-primary">Apply now ${ARROW_IC}</a><button class="btn btn-ghost share" type="button">Copy job link</button></div></aside>
      </div>`;
    reveal(detail);
    $('.share', detail).addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(location.href).then(() => say('Job link copied.')); });
  } else {
    if (slug) { const n = document.createElement('p'); n.className = 'notice'; n.textContent = 'That position is no longer open. Here are our current openings.'; listWrap.prepend(n); }
    renderJobs();
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-general]')) setPosition('General application'); });

  // application form (Netlify Forms with CV upload)
  const form = $('#applyForm'), file = $('input[type=file]', form), fname = $('#cvDrop .file-name'), drop = $('#cvDrop');
  const okType = f => /\.(pdf|docx?|PDF|DOCX?)$/.test(f.name);
  file.addEventListener('change', () => { const f = file.files[0]; fname.textContent = f ? `${f.name} (${(f.size / 1048576).toFixed(1)} MB)` : 'Upload your CV * (PDF, DOC or DOCX, up to 5 MB)'; drop.classList.toggle('has', !!f); });
  ['dragover', 'dragenter'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('drag'); }));
  drop.addEventListener('drop', e => { file.files = e.dataTransfer.files; file.dispatchEvent(new Event('change')); });
  const thanks = () => { form.outerHTML = `<div class="thanks reveal in"><div class="ok">✓</div><h3>Application received</h3><p>Thank you for applying${pos.value && pos.value !== 'General application' ? ' for <b>' + esc(pos.value) + '</b>' : ''}. Our HR team will review your profile and contact you if it’s a match.</p><a href="careers.html" class="btn btn-ghost">See other openings</a></div>`; };
  if (qs.get('applied')) thanks();
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const f = file.files[0], fd = new FormData(form);
    if (!fd.get('name').trim() || !/^\S+@\S+\.\S+$/.test(fd.get('email')) || !String(fd.get('phone')).trim()) return say('Please fill in your name, email and phone number.');
    if (!f) return say('Please attach your CV.');
    if (!okType(f)) return say('Please upload your CV as a PDF, DOC or DOCX file.');
    if (f.size > 5 * 1048576) return say('Your CV is larger than 5 MB. Please upload a smaller file.');
    if (!fd.get('consent')) return say('Please tick the consent box to continue.');
    if (location.protocol === 'file:') return say('Applications are sent once the site is live on Netlify.');
    const btn = $('button[type=submit]', form); btn.disabled = true; btn.firstChild.textContent = 'Sending… ';
    const reset = () => { btn.disabled = false; btn.firstChild.textContent = 'Submit application '; };
    // one application per person per position: ask the server before sending
    try {
      const c = await fetch('/api/check-application', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: fd.get('email'), phone: fd.get('phone'), position: fd.get('position') }) });
      const j = c.ok ? await c.json() : {};
      if (j.duplicate) {
        reset(); track('duplicate_application', { position: fd.get('position') });
        const on = j.appliedOn ? ' on ' + new Date(j.appliedOn).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
        return say(`You have already applied for this position${on}. Our HR team has your application and will contact you if it’s a match. You can still apply for other openings.`);
      }
    } catch (_) { /* check unavailable: let the application through, the server will still flag repeats */ }
    try {
      const r = await fetch('/', { method: 'POST', body: fd });
      if (!r.ok) throw new Error(r.status);
      track('generate_lead', { form: 'job_application', position: fd.get('position') });
      thanks(); $('#apply').scrollIntoView({ behavior: 'smooth' });
    } catch (err) { btn.disabled = false; btn.firstChild.textContent = 'Submit application '; say('Sorry, your application could not be sent. Please try again in a moment.'); }
  });
}
