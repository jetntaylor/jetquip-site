import { pupSVG, react } from './pup.js';
import { CONFIG, PLANS } from './config.js';

const PROBLEMS = [
  { v: 'potty', em: '💦', t: 'Potty accidents inside' },
  { v: 'biting', em: '🦷', t: 'Biting hands and ankles' },
  { v: 'night', em: '🌙', t: 'Crying at night or in the crate' },
  { v: 'chewing', em: '👟', t: 'Chewing our stuff' },
  { v: 'jumping', em: '🦘', t: 'Jumping on people' },
  { v: 'leash', em: '🦮', t: 'Pulling or fighting the leash' },
  { v: 'recall', em: '📣', t: 'Ignoring us when called' },
  { v: 'alone', em: '🚪', t: 'Upset when left alone' },
  { v: 'social', em: '🙈', t: 'Scared of new things or people' }
];
const label = v => (PROBLEMS.find(p => p.v === v) || {}).t || v;

// Each step is one screen. Types: intro, text, single, multi, fact, loader, email, plan, paywall.
const STEPS = [
  { id: 'intro', type: 'intro' },
  { id: 'name', type: 'text', q: "What's your puppy's name?", help: "We'll use it to build their plan.", ph: 'e.g. Mochi' },
  { id: 'age', type: 'single', q: 'How old is {name}?', opts: [
    ['u10', '🍼', 'Under 10 weeks'], ['10to16', '🐾', '10–16 weeks'], ['4to6', '🐕', '4–6 months'], ['6plus', '🦴', 'Over 6 months']] },
  { id: 'home', type: 'single', q: 'How long has {name} been home?', opts: [
    ['soon', '🏠', 'Not home yet'], ['week', '📅', 'Less than a week'], ['month', '🗓️', '1–4 weeks'], ['longer', '⏳', 'More than a month']] },
  { id: 'size', type: 'single', q: 'How big will {name} be as an adult?', opts: [
    ['small', '🐭', 'Small'], ['medium', '🐶', 'Medium'], ['large', '🐻', 'Large'], ['unsure', '🤷', 'Not sure']] },
  { id: 'energy', type: 'single', q: "What's {name}'s energy like?", opts: [
    ['calm', '😴', 'Mostly calm and sleepy'], ['mixed', '⚖️', 'Bursts of play, then naps'], ['high', '⚡', 'Zoomies all day']] },
  { id: 'problems', type: 'multi', q: 'What are you dealing with right now?', help: 'Pick all that apply.', opts: PROBLEMS.map(p => [p.v, p.em, p.t]) },
  { id: 'top', type: 'single', q: 'Which one is driving you craziest?', help: "We'll start {name}'s plan there.", dynamic: true },
  { id: 'fact1', type: 'fact', em: '💡', title: "You're not doing it wrong", body: "Mouthing, accidents and night crying are normal puppy stages. Short daily practice with rewards is what helps them pass." },
  { id: 'living', type: 'single', q: 'Where do you live?', opts: [
    ['apt', '🏢', 'Apartment or condo'], ['yard', '🌳', 'House with a yard'], ['noyard', '🏡', 'House, no yard']] },
  { id: 'daytime', type: 'single', q: 'Is someone home during the day?', opts: [
    ['most', '🙋', 'Yes, most of the day'], ['part', '🕐', 'Part of the day'], ['away', '💼', "No, we're out for work"]] },
  { id: 'kids', type: 'single', q: 'Any kids at home?', opts: [
    ['young', '🧸', 'Yes, under 8'], ['older', '🎒', 'Yes, 8 or older'], ['none', '—', 'No kids']] },
  { id: 'pets', type: 'single', q: 'Other pets at home?', opts: [
    ['dog', '🐕', 'Another dog'], ['cat', '🐈', 'A cat'], ['both', '🐾', 'Dog and cat'], ['none', '—', 'No other pets']] },
  { id: 'exp', type: 'single', q: 'Is {name} your first dog?', opts: [
    ['first', '🌱', 'Yes, first dog'], ['before', '👍', "I've had dogs before"], ['trained', '🎓', "I've trained dogs before"]] },
  { id: 'crate', type: 'single', q: 'Do you use a crate or pen?', opts: [
    ['yes', '📦', 'Yes'], ['plan', '🛒', 'Planning to'], ['no', '🚫', 'No']] },
  { id: 'time', type: 'single', q: 'How much time can you give each day?', opts: [
    ['5', '⏱️', '5 minutes'], ['10', '⏲️', '10 minutes'], ['15', '🕒', '15 minutes or more']] },
  { id: 'goal', type: 'single', q: 'In 90 days, what would feel like a win?', opts: [
    ['sleep', '😴', 'Sleeping through the night'], ['potty', '✅', 'Fully potty trained'], ['calm', '🧘', 'Calm around guests'],
    ['walk', '🦮', 'Nice walks'], ['come', '📣', 'Coming when called']] },
  { id: 'loader', type: 'loader' },
  { id: 'email', type: 'email' },
  { id: 'plan', type: 'plan' },
  { id: 'paywall', type: 'paywall' }
];

const KEY = 'nn_profile';
const ans = JSON.parse(localStorage.getItem(KEY) || '{}');
const save = () => localStorage.setItem(KEY, JSON.stringify(ans));
const app = document.getElementById('app');
const backBtn = document.getElementById('back');
const bar = document.getElementById('bar');
const barWrap = document.getElementById('barWrap');
const pupSlot = document.getElementById('pupSlot');
pupSlot.innerHTML = pupSVG();
const pup = pupSlot.querySelector('.pup');

let i = 0;
const history = [];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nm = () => esc(ans.name || 'your puppy');
const fillQ = s => s.replaceAll('{name}', nm());

function skip(step) {
  if (step.id === 'top') return !ans.problems || ans.problems.length < 2;
  return false;
}
function go(n, push = true) {
  if (push) history.push(i);
  i = n;
  while (STEPS[i] && skip(STEPS[i])) {
    if (STEPS[i].id === 'top' && ans.problems && ans.problems.length === 1) ans.top = ans.problems[0];
    i++;
  }
  render();
  window.scrollTo(0, 0);
}
const next = () => { save(); go(i + 1); };
backBtn.onclick = () => { if (history.length) go(history.pop(), false); };

function progress() {
  const qs = STEPS.filter(s => !['intro', 'loader', 'plan', 'paywall'].includes(s.type));
  const done = qs.findIndex(s => s.id === STEPS[i].id);
  const pct = done < 0 ? 100 : Math.round((done / qs.length) * 100);
  bar.style.width = pct + '%';
  // Tail wags faster as the plan gets closer.
  pup.style.setProperty('--wag', (1.3 - pct / 120).toFixed(2) + 's');
}

function optBtn([v, em, t], sel, multi) {
  return `<button class="opt${sel ? ' sel' : ''}" data-v="${v}" aria-pressed="${sel}">
    <span class="em" aria-hidden="true">${em}</span><span>${esc(t)}</span>${multi ? '<span class="tick" aria-hidden="true"></span>' : ''}</button>`;
}

function render() {
  const s = STEPS[i];
  backBtn.hidden = i === 0 || s.type === 'loader';
  barWrap.hidden = s.type === 'intro' || s.type === 'paywall';
  pupSlot.hidden = s.type === 'plan' || s.type === 'paywall';
  pup.classList.toggle('big', s.type === 'intro');
  progress();
  const f = { intro, text, single, multi, fact, loader, email, plan, paywall }[s.type];
  app.innerHTML = `<section class="screen on">${f(s)}</section>`;
  wire(s);
}

function intro() {
  return `<div class="hero">
    <h1>Your puppy's personal 90-day plan</h1>
    <p class="sub">Potty training, biting, crate time and sleep, in 10-minute daily lessons made for your puppy.</p>
    <div class="pains"><span>💦 accidents</span><span>🦷 biting</span><span>🌙 night crying</span><span>👟 chewing</span></div>
    <button class="btn" id="go">Start the 2-minute quiz</button>
    <p class="small" style="margin-top:12px">Reward-based methods only. No yelling, no punishment.</p>
  </div>`;
}
function text(s) {
  return `<h2 class="q-title">${fillQ(s.q)}</h2><p class="q-help">${fillQ(s.help || '')}</p>
    <label for="tx" class="small">Puppy's name</label>
    <input class="field" id="tx" maxlength="24" autocomplete="off" placeholder="${s.ph}" value="${esc(ans[s.id] || '')}">
    <button class="btn" id="go" ${ans[s.id] ? '' : 'disabled'}>Continue</button>`;
}
function single(s) {
  const opts = s.dynamic ? ans.problems.map(v => { const p = PROBLEMS.find(x => x.v === v); return [p.v, p.em, p.t]; }) : s.opts;
  return `<h2 class="q-title">${fillQ(s.q)}</h2><p class="q-help">${fillQ(s.help || '')}</p>
    <div class="opts">${opts.map(o => optBtn(o, ans[s.id] === o[0], false)).join('')}</div>`;
}
function multi(s) {
  const cur = ans[s.id] || [];
  return `<h2 class="q-title">${fillQ(s.q)}</h2><p class="q-help">${fillQ(s.help || '')}</p>
    <div class="opts">${s.opts.map(o => optBtn(o, cur.includes(o[0]), true)).join('')}</div>
    <button class="btn" id="go" ${cur.length ? '' : 'disabled'}>Continue</button>`;
}
function fact(s) {
  return `<div class="card fact"><div class="big-em" aria-hidden="true">${s.em}</div><h2>${s.title}</h2><p>${s.body}</p></div>
    <button class="btn" id="go">Got it</button>`;
}
function loader() {
  const steps = [`Putting "${esc(label(ans.top || (ans.problems || [])[0] || 'potty'))}" first`, `Ordering ${nm()}'s starter lessons`, 'Adding your 90-day goal', 'Building your 90-day timeline'];
  return `<h2 class="q-title">Building ${nm()}'s plan…</h2>
    <ul class="loader-steps">${steps.map(t => `<li>${t}</li>`).join('')}</ul>`;
}
function email() {
  return `<h2 class="q-title">Where should we send ${nm()}'s plan?</h2>
    <p class="q-help">We'll email your plan and daily lesson reminders. Unsubscribe anytime.</p>
    <form id="emf" novalidate>
      <label for="em" class="small">Email</label>
      <input class="field" id="em" type="email" autocomplete="email" inputmode="email" placeholder="you@email.com" value="${esc(ans.email || '')}" aria-describedby="emerr">
      <p class="err" id="emerr" hidden>Please check your email address.</p>
      <button class="btn" type="submit">See ${nm()}'s plan</button>
    </form>`;
}

// Personal plan built from the answers.
function planWeeks() {
  const top = label(ans.top || (ans.problems || [])[0] || 'potty');
  const others = (ans.problems || []).filter(v => v !== ans.top).map(label);
  const goal = { sleep: 'sleeping through the night', potty: 'reliable potty habits', calm: 'calm greetings with guests', walk: 'loose-leash walks', come: 'coming when called' }[ans.goal] || 'good everyday manners';
  const mins = ans.time || '10';
  return [
    ['Week 1', `Start with <b>${esc(top.toLowerCase())}</b>, plus a potty schedule and a happy crate.`],
    ['Week 2', others.length ? `Add <b>${esc(others.slice(0, 2).join(' and ').toLowerCase())}</b>.` : 'Name game, sit and gentle handling.'],
    ['Weeks 3–4', 'Short alone time, meeting new things safely, first leash practice.'],
    ['Month 2', 'Build on the basics: come when called, calm greetings, longer settles.'],
    ['Month 3', `Work toward your goal: <b>${goal}</b>, with about ${mins} minutes of practice a day.`]
  ];
}
function plan() {
  const ageT = { u10: 'Under 10 weeks', '10to16': '10–16 weeks', '4to6': '4–6 months', '6plus': '6+ months' }[ans.age] || '';
  const sizeT = { small: 'Small breed', medium: 'Medium breed', large: 'Large breed', unsure: 'Size unknown' }[ans.size] || '';
  const enT = { calm: 'Calm', mixed: 'Playful', high: 'High energy' }[ans.energy] || '';
  return `<div class="plan-head">${pupSVG('happy')}<h1>${nm()}'s 90-day plan is ready</h1>
    <div class="chips">${[ageT, sizeT, enT, (ans.time || '10') + ' min/day practice'].filter(Boolean).map(c => `<span class="chip">${c}</span>`).join('')}</div></div>
    <div class="card"><ul class="weeks">${planWeeks().map(([w, t]) => `<li><b>${w}</b><span>${t}</span></li>`).join('')}</ul></div>
    <div class="card"><h3>What you get</h3><ul class="included">
      <li>14 step-by-step starter lessons for ${nm()}, 10 minutes or less each</li>
      <li>Lessons ordered so ${esc(label(ans.top || (ans.problems || [])[0] || 'potty').toLowerCase())} comes first</li>
      <li>Simple step-by-step instructions you can follow on your phone</li>
      <li>Reward-based methods only</li></ul></div>
    <button class="btn" id="go">Get ${nm()}'s plan</button>`;
}
const money = n => '$' + n.toFixed(2);
function paywall() {
  const sel = ans.planChoice || 'month';
  const p = PLANS.find(x => x.id === sel);
  return `<h2 class="q-title">Choose ${nm()}'s plan</h2>
    <div class="plans" role="radiogroup" aria-label="Plans">${PLANS.map(x => `
      <button class="planopt${x.id === sel ? ' sel' : ''}" data-plan="${x.id}" role="radio" aria-checked="${x.id === sel}">
        ${x.badge ? `<span class="badge">${x.badge}</span>` : ''}
        <div class="row"><span class="name">${x.name}</span><span class="first">${money(x.first)}</span></div>
        <div class="renew">${money(x.first)} for the ${x.firstLabel}, then ${money(x.renew)} ${x.every}.</div>
      </button>`).join('')}</div>
    <a class="btn" id="buy" href="${CONFIG.stripeLinks[sel] || '#'}">Start for ${money(p.first)}</a>
    <p class="terms" id="terms">You pay <b>${money(p.first)}</b> today for the ${p.firstLabel}. After that, your plan renews automatically at <b>${money(p.renew)} ${p.every}</b> until you cancel. Cancel anytime from your account page before the next renewal. See <a href="terms.html">terms</a>.</p>
    <p class="err" id="nostripe" hidden>Checkout isn't connected yet (test version). <a href="members.html">Preview the member area</a>.</p>`;
}

function wire(s) {
  const goBtn = document.getElementById('go');
  if (s.type === 'intro' || s.type === 'fact' || s.type === 'plan') goBtn.onclick = next;
  if (s.type === 'text') {
    const tx = document.getElementById('tx');
    tx.oninput = () => { ans.name = tx.value.trim(); goBtn.disabled = !ans.name; };
    tx.onkeydown = e => { if (e.key === 'Enter' && ans.name) next(); };
    goBtn.onclick = () => { react(pup); next(); };
    tx.focus();
  }
  if (s.type === 'single') {
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      ans[s.id] = b.dataset.v;
      app.querySelectorAll('.opt').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); });
      react(pup);
      setTimeout(next, 280);
    });
  }
  if (s.type === 'multi') {
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const cur = new Set(ans[s.id] || []);
      cur.has(b.dataset.v) ? cur.delete(b.dataset.v) : cur.add(b.dataset.v);
      ans[s.id] = PROBLEMS.map(p => p.v).filter(v => cur.has(v));
      b.classList.toggle('sel'); b.setAttribute('aria-pressed', b.classList.contains('sel'));
      goBtn.disabled = !ans[s.id].length;
      react(pup);
    });
    goBtn.onclick = () => { if (!ans.problems.includes(ans.top)) delete ans.top; next(); };
  }
  if (s.type === 'loader') {
    const lis = [...app.querySelectorAll('li')];
    lis.forEach((li, k) => setTimeout(() => li.classList.add('done'), 600 * (k + 1)));
    setTimeout(() => go(i + 1, false), 600 * lis.length + 500);
  }
  if (s.type === 'email') {
    const f = document.getElementById('emf'), em = document.getElementById('em'), er = document.getElementById('emerr');
    const bad = on => { er.hidden = !on; em.setAttribute('aria-invalid', on); };
    em.oninput = () => bad(false);
    f.onsubmit = e => {
      e.preventDefault();
      const v = em.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { bad(true); em.focus(); return; }
      ans.email = v; next();
    };
  }
  if (s.type === 'paywall') {
    app.querySelectorAll('.planopt').forEach(b => b.onclick = () => { ans.planChoice = b.dataset.plan; save(); render(); });
    document.getElementById('buy').onclick = e => {
      const link = CONFIG.stripeLinks[ans.planChoice || 'month'];
      if (!link) { e.preventDefault(); document.getElementById('nostripe').hidden = false; }
      else {
        // Stripe Payment Links accept a prefilled email.
        e.preventDefault();
        location.href = link + (link.includes('?') ? '&' : '?') + 'prefilled_email=' + encodeURIComponent(ans.email || '');
      }
    };
  }
}

render();
