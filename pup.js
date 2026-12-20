// Animated puppy illustration (inline SVG) shared by all pages.
export function pupSVG(cls = '') {
  return `
<svg class="pup ${cls}" viewBox="0 0 200 174" role="img" aria-label="Cartoon puppy">
  <ellipse cx="100" cy="162" rx="62" ry="8" fill="#ecdcc8"/>
  <path class="tail" d="M150 98 q22 -10 26 -34" stroke="#d99a5b" stroke-width="12" fill="none" stroke-linecap="round"/>
  <ellipse cx="112" cy="118" rx="48" ry="36" fill="#e8b27a"/>
  <ellipse cx="108" cy="128" rx="26" ry="20" fill="#fbe3c4"/>
  <rect x="76" y="136" width="18" height="26" rx="9" fill="#e8b27a"/>
  <rect x="128" y="136" width="18" height="26" rx="9" fill="#e8b27a"/>
  <ellipse cx="85" cy="161" rx="12" ry="6" fill="#fbe3c4"/>
  <ellipse cx="137" cy="161" rx="12" ry="6" fill="#fbe3c4"/>
  <g class="head">
    <path d="M44 40 q-18 30 -6 58 q10 6 18 -4 q-2 -30 4 -50z" fill="#b9773f"/>
    <path d="M140 40 q18 30 6 58 q-10 6 -18 -4 q2 -30 -4 -50z" fill="#b9773f"/>
    <circle cx="92" cy="66" r="48" fill="#e8b27a"/>
    <ellipse cx="92" cy="86" rx="28" ry="20" fill="#fbe3c4"/>
    <circle cx="74" cy="60" r="7" fill="#3a2a1f"/>
    <circle cx="110" cy="60" r="7" fill="#3a2a1f"/>
    <circle cx="76" cy="58" r="2.2" fill="#fff"/>
    <circle cx="112" cy="58" r="2.2" fill="#fff"/>
    <rect class="lid" x="66" y="52" width="16" height="16" rx="8" fill="#e8b27a"/>
    <rect class="lid" x="102" y="52" width="16" height="16" rx="8" fill="#e8b27a"/>
    <ellipse cx="92" cy="78" rx="9" ry="6.5" fill="#3a2a1f"/>
    <path d="M92 84 v6 M82 92 q10 8 20 0" stroke="#3a2a1f" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path class="tongue" d="M88 93 h8 v8 a4 4 0 0 1 -8 0z" fill="#ef6f4f"/>
    <circle cx="64" cy="82" r="6" fill="#f6b0a0" opacity=".6"/>
    <circle cx="120" cy="82" r="6" fill="#f6b0a0" opacity=".6"/>
  </g>
</svg>`;
}

// Small reaction when the visitor answers: tilt, tongue, hop.
export function react(el) {
  if (!el) return;
  el.classList.remove('hop');
  void el.getBoundingClientRect();
  el.classList.add('hop', 'happy', 'tilt');
  setTimeout(() => el.classList.remove('tilt'), 600);
  setTimeout(() => el.classList.remove('happy'), 900);
}
