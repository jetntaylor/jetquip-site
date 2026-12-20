import { pupSVG, react } from './pup.js';
import { CONFIG } from './config.js';
import { orderFor, fill } from './lessons.js';

// Test version: reads the quiz answers saved in this browser.
// Before real launch this needs a proper login (see SETUP.md), because anyone could open this page.
const ans = JSON.parse(localStorage.getItem('nn_profile') || '{}');
const doneSet = new Set(JSON.parse(localStorage.getItem('nn_done') || '[]'));
const name = ans.name || 'your puppy';
const lessons = orderFor(ans.top || 'potty');
const app = document.getElementById('app');
const back = document.getElementById('back');
const manage = document.getElementById('manage');
manage.href = CONFIG.manageLink || 'terms.html#cancel';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const F = s => esc(fill(s, name));

function list() {
  back.hidden = true;
  const n = doneSet.size;
  app.innerHTML = `<section class="screen on">
    ${pupSVG('happy')}
    <h1 style="text-align:center">${esc(name)}'s lessons</h1>
    <p style="text-align:center" class="small">${n} of ${lessons.length} done · one lesson a day is plenty</p>
    ${CONFIG.draft ? '<p class="note-draft">Draft lessons: pending review by a certified dog trainer.</p>' : ''}
    <ul class="lesson-list">${lessons.map((l, k) => `
      <li><button class="lesson-btn${doneSet.has(l.id) ? ' done' : ''}" data-k="${k}">
        <span class="day">${doneSet.has(l.id) ? '✓' : k + 1}</span>
        <span><b>${F(l.title)}</b><br><span class="meta">Day ${k + 1} · about ${l.min} min</span></span>
      </button></li>`).join('')}</ul></section>`;
  app.querySelectorAll('.lesson-btn').forEach(b => b.onclick = () => show(+b.dataset.k));
}

function show(k) {
  const l = lessons[k];
  back.hidden = false;
  app.innerHTML = `<section class="screen on lesson">
    <p class="small">Day ${k + 1} · about ${l.min} minutes</p>
    <h2>${F(l.title)}</h2>
    <p><b>Goal:</b> ${F(l.goal)}</p>
    <ol>${l.steps.map(s => `<li>${F(s)}</li>`).join('')}</ol>
    <div class="expect"><b>What to expect:</b> ${F(l.expect)}</div>
    ${l.safety ? `<div class="safety"><b>Safety note:</b> ${F(l.safety)}</div>` : ''}
    <button class="btn" id="done">${doneSet.has(l.id) ? 'Done ✓' : 'Mark as done'}</button>
    ${k + 1 < lessons.length ? `<button class="btn ghost" id="nextL">Next lesson</button>` : ''}
  </section>`;
  window.scrollTo(0, 0);
  document.getElementById('done').onclick = e => {
    doneSet.add(l.id);
    localStorage.setItem('nn_done', JSON.stringify([...doneSet]));
    e.target.textContent = 'Done ✓';
  };
  const nx = document.getElementById('nextL');
  if (nx) nx.onclick = () => show(k + 1);
}

back.onclick = list;
list();
