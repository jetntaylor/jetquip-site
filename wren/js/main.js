// Wren Harbor Letters: the envelope, Letter 1, the beam, the tide chart and the forms.
{
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // names: every [data-n] and [data-c] follows the fields
  const nameIns = [...document.querySelectorAll('.name-in')], ct = $('ct');
  const putName = (val) => { const n = val.trim() || 'friend'; document.querySelectorAll('[data-n]').forEach((m) => { m.textContent = n; }); nameIns.forEach((f) => { if (f.value !== val) f.value = val; }); };
  nameIns.forEach((f) => f.addEventListener('input', () => putName(f.value)));
  ct.addEventListener('input', () => { const c = ct.value.trim() || 'your town'; document.querySelectorAll('[data-c]').forEach((m) => { m.textContent = c; }); });

  // the envelope: scroll drives --a..--e on the root
  const envTrack = $('letter'), fin = $('envFinal'), finFocus = fin.querySelectorAll('input, a');
  const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))), ease = (t) => 1 - Math.pow(1 - t, 3);
  let finOn = false;
  const setEnv = (p) => {
    const c = ease(seg(p, .3, .5)), d = ease(seg(p, .5, .75)), e = ease(seg(p, .78, .95));
    root.style.setProperty('--a', ease(seg(p, 0, .15))); root.style.setProperty('--b', ease(seg(p, .15, .3)));
    root.style.setProperty('--c', c); root.style.setProperty('--flip', c > .5 ? 1 : 0);
    root.style.setProperty('--d', d); root.style.setProperty('--out', d > .55 ? 1 : 0); root.style.setProperty('--e', e);
    const on = e > .6; if (on !== finOn) { finOn = on; fin.classList.toggle('on', on); finFocus.forEach((f) => { f.tabIndex = on ? 0 : -1; }); }
  };
  const readEnv = () => { const r = envTrack.getBoundingClientRect(), max = envTrack.offsetHeight - innerHeight; setEnv(reduce ? 1 : Math.min(1, Math.max(0, -r.top / max))); };
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; readEnv(); }); } }, { passive: true });
  addEventListener('resize', readEnv); readEnv();

  // Letter 1: read the whole letter
  const more = $('more');
  const rest = $('rest');
  more.addEventListener('click', () => { rest.hidden = !rest.hidden; more.textContent = rest.hidden ? 'Read the whole letter' : 'Show less'; more.setAttribute('aria-expanded', String(!rest.hidden)); });

  // the beam
  const scene = $('scene'), lit = $('lit'), tower = $('tower'), nEl = $('n'), done = $('done');
  const doneText = done.textContent; done.textContent = '';
  const spots = [[.08, .58], [.33, .70], [.46, .30], [.57, .49], [.14, .80]], spotsNarrow = [[.05, .27], [.32, .37], [.05, .47], [.3, .57], [.05, .66]];
  const els = [...lit.querySelectorAll('.clue')];
  const marks = els.map(() => { const m = document.createElement('i'); m.className = 'found-mark'; m.setAttribute('aria-hidden', 'true'); scene.appendChild(m); return m; });
  let lamp = { x: 0, y: 0 }, ang = 200, target = 200, user = false, last = performance.now(), live = false;
  const found = new Set();
  const layout = () => {
    const r = scene.getBoundingClientRect(), t = tower.getBoundingClientRect(), narrow = r.width < 640;
    lamp = { x: t.left + t.width / 2 - r.left, y: t.top + t.height * .16 - r.top };
    scene.style.setProperty('--lx', lamp.x + 'px'); scene.style.setProperty('--ly', lamp.y + 'px');
    (narrow ? spotsNarrow : spots).forEach(([nx, ny], i) => {
      els[i].style.left = (nx * r.width) + 'px'; els[i].style.top = (ny * r.height) + 'px';
      marks[i].style.left = (nx * r.width - 16) + 'px'; marks[i].style.top = (ny * r.height + 10) + 'px'; });
  };
  const angTo = (x, y) => ((Math.atan2(x - lamp.x, -(y - lamp.y)) * 180 / Math.PI) + 360) % 360;
  const check = () => {
    els.forEach((e, i) => { if (found.has(i)) return; const cx = e.offsetLeft + e.offsetWidth / 2, cy = e.offsetTop + e.offsetHeight / 2;
      const d = Math.abs(((angTo(cx, cy) - ang + 540) % 360) - 180);
      if (d < 9) { found.add(i); marks[i].classList.add('on'); nEl.textContent = found.size; if (found.size === els.length) { done.textContent = doneText; done.classList.add('on'); } } });
  };
  const tick = (now) => {
    if (!live) return;
    const dt = Math.min(50, now - last); last = now;
    if (!user && !reduce) target += dt * .012;
    const diff = ((target - ang + 540) % 360) - 180; ang = (ang + (reduce ? diff : diff * Math.min(1, dt * .012)) + 360) % 360;
    scene.style.setProperty('--ang', ang + 'deg'); check(); requestAnimationFrame(tick);
  };
  const point = (e) => { const r = scene.getBoundingClientRect(); user = true; target = angTo(e.clientX - r.left, e.clientY - r.top); };
  scene.addEventListener('pointermove', point); scene.addEventListener('pointerdown', point);
  scene.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); user = true; target += e.key === 'ArrowLeft' ? -6 : 6; } });
  const sceneRO = new ResizeObserver(layout); sceneRO.observe(scene); layout();
  const sceneIO = new IntersectionObserver((es) => { const v = es[0].isIntersecting; if (v && !live) { live = true; last = performance.now(); requestAnimationFrame(tick); } live = v; });
  sceneIO.observe(scene);
  if (reduce) target = angTo(els[0].offsetLeft, els[0].offsetTop);

  // the tide chart: low 0:40, high 6:52; rocks covered above 6 ft, about 5 to 9 a.m.
  const sv = $('tidesvg'), W = 520, Hh = 220, x = (t) => 30 + t / 12 * (W - 50), y = (h) => Hh - 30 - h / 11 * (Hh - 60), tide = (t) => 5.2 - 4.8 * Math.cos((t - .67) / 12.42 * 2 * Math.PI);
  let d = ''; for (let t = 0; t <= 12.001; t += .1) d += (t ? 'L' : 'M') + x(t).toFixed(1) + ' ' + y(tide(t)).toFixed(1);
  sv.innerHTML = `<rect class="t-cover" x="${x(5)}" y="20" width="${x(9) - x(5)}" height="${Hh - 50}"/>
<line x1="30" x2="${W - 20}" y1="${y(6)}" y2="${y(6)}" stroke="currentColor" stroke-dasharray="4 4" opacity=".5"/>
<text x="${W - 20}" y="${y(6) - 6}" text-anchor="end" font-size="13" fill="currentColor" opacity=".8">rocks covered</text>
<path class="t-line" d="${d}" fill="none" stroke-width="3"/>
<circle class="t-doc" cx="${x(6)}" cy="${y(tide(6))}" r="6"/>
<text x="${x(6) + 10}" y="${y(9.6)}" font-size="13" fill="currentColor">6 a.m., the doctor's time</text>
${[0, 3, 6, 9, 12].map((t) => `<text x="${x(t)}" y="${Hh - 8}" text-anchor="middle" font-size="13" fill="currentColor" opacity=".8">${t === 0 ? 'midnight' : t === 12 ? 'noon' : t + ' a.m.'}</text>`).join('')}`;

  // the menu bar turns solid once the page scrolls, so text never runs under it
  const nav = document.querySelector('.nav');
  const navState = () => nav.classList.toggle('solid', scrollY > innerHeight * .6);
  addEventListener('scroll', navState, { passive: true }); navState();

  // the Hairline rack: show only its drawing, not its demo controls (the figure's own page stays unchanged)
  const crop = $('rackCrop'), frame = $('rackFrame');
  const fitRack = () => { try { const svg = frame.contentDocument && frame.contentDocument.querySelector('svg'); if (!svg) return;
    const r = svg.getBoundingClientRect(); frame.style.top = (-r.top) + 'px'; frame.style.left = (-r.left) + 'px'; frame.style.width = (crop.clientWidth + 2 * r.left) + 'px'; crop.style.aspectRatio = (r.width / r.height).toFixed(4); } catch (e) { /* cross-origin: leave the whole page showing */ } };
  frame.addEventListener('load', () => { fitRack(); setTimeout(fitRack, 300); });
  const rackRO = new ResizeObserver(() => { frame.style.width = ''; requestAnimationFrame(fitRack); }); rackRO.observe(crop);

  // forms and toggles (draft only: nothing is sent)
  $('gift').addEventListener('change', (e) => { $('giftnote').hidden = e.target.selectedIndex === 0; });
  $('buy').addEventListener('submit', (e) => { e.preventDefault(); $('ok').textContent = 'Draft only: this is where Shopify checkout would open.'; });
  const emv = $('emv'), emerr = $('emerr');
  const emBad = (on) => { emerr.hidden = !on; emv.toggleAttribute('aria-invalid', on); emv.classList.toggle('bad', on); };
  emv.addEventListener('input', () => { if (!emerr.hidden && emv.validity.valid) emBad(false); });
  $('em').addEventListener('submit', (e) => { e.preventDefault(); if (!emv.validity.valid) { emBad(true); $('emok').textContent = ''; emv.focus(); return; } emBad(false); $('emok').textContent = 'Draft only: this would add you to the email list.'; e.target.reset(); });
  document.querySelectorAll('.toggle').forEach((b) => b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Noted (demo)' : 'Tell me when it opens'; }));
}
