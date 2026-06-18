/* ===========================================================
   shared.js — runs on EVERY page
   Holds the things that appear site-wide: the custom cursor
   and the animated starfield. Loaded before any page-specific
   script so those scripts can assume the chrome already exists.
   =========================================================== */

/* ── Custom cursor ── */
/* The `if (cursor)` guard means: only run this if the page
   actually has a #cursor element. Keeps it safe on every page. */
const cursor = document.getElementById('cursor');
if (cursor) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
  });
}

/* ── Starfield ── */
const sf = document.getElementById('starfield');
if (sf) {
  const STAR_COUNT = 120;
  for (let i = 0; i < STAR_COUNT; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() < 0.7 ? 1 : Math.random() < 0.6 ? 2 : 3;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      top:${Math.random() * 100}%;
      left:${Math.random() * 100}%;
      opacity:${0.2 + Math.random() * 0.8};
      animation: twinkle ${2 + Math.random() * 4}s ease-in-out infinite;
      animation-delay: ${Math.random() * 5}s;
    `;
    sf.appendChild(s);
  }
}
