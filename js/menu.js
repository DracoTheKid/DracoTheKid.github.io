/* ===========================================================
   menu.js — file-select navigation ONLY (menu.html)

   THE BIG IDEA (unchanged):
   One number, `selected`, says which item is highlighted.
   Every input (keyboard / mouse / gamepad) does the same two
   things: change `selected`, then updateSelection() to repaint.

   NEW: the list now includes the 3 saves AND the 2 footer
   commands. Saves have a data-href (a page to load); commands
   have a data-action (do something on this page).
   =========================================================== */

const items = Array.from(document.querySelectorAll('.menu-item'));
let selected = 0;

function updateSelection() {
  items.forEach((item, i) => {
    item.classList.toggle('active', i === selected);
  });
}

function move(direction) {
  selected = (selected + direction + items.length) % items.length;
  updateSelection();
}

/* Decide what "confirm" does based on the item type */
function confirmSelection() {
  const el = items[selected];
  if (el.dataset.href) {
    loadSave(el.dataset.href);
  } else if (el.dataset.action) {
    runCommand(el.dataset.action);
  }
}

/* ── Loading a save file (a page) ── */
let loading = false;
function loadSave(target) {
  if (loading) return;
  loading = true;
  const overlay = document.getElementById('transition');
  overlay.classList.add('active');
  setTimeout(() => {
    /* These pages don't exist YET. When you build about.html etc.,
       DELETE the alert and UNCOMMENT the line below it: */
    // window.location.href = target;
    alert('Loading save → ' + target + '\n(Build this page in an upcoming step!)');
    overlay.classList.remove('active');
    loading = false;
  }, 600);
}

/* ── Footer commands ── */
function runCommand(action) {
  if (action === 'music') toggleMusic();
  if (action === 'title') goBack();
}

function goBack() {
  const overlay = document.getElementById('transition');
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = 'index.html'; }, 400);
}

/* ── Background music ──
   Drop an audio file at assets/sounds/theme.mp3 and this works.
   Because the visitor already clicked "Press Start" to get here,
   the browser lets us play audio on this page. */
let music = null;
let musicOn = false;
function toggleMusic() {
  if (!music) {
    music = new Audio('assets/sounds/theme.mp3');
    music.loop = true;
    music.volume = 0.4;
  }
  if (musicOn) {
    music.pause();
    musicOn = false;
  } else {
    music.play().catch(() => {});   // ignores error if file not added yet
    musicOn = true;
  }
  const label = document.getElementById('music-label');
  if (label) label.textContent = musicOn ? 'MUSIC: ON' : 'MUSIC: OFF';
}

/* ── KEYBOARD ── */
document.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp':   e.preventDefault(); move(-1); break;
    case 'ArrowDown': e.preventDefault(); move(1);  break;
    case 'Enter':
    case ' ':         e.preventDefault(); confirmSelection(); break;
    case 'Escape':    goBack(); break;
    case '1': selected = 0; updateSelection(); confirmSelection(); break;
    case '2': selected = 1; updateSelection(); confirmSelection(); break;
    case '3': selected = 2; updateSelection(); confirmSelection(); break;
  }
});

/* ── MOUSE ── hover highlights, click confirms */
items.forEach((item, i) => {
  item.addEventListener('mouseenter', () => { selected = i; updateSelection(); });
  item.addEventListener('click',      () => { selected = i; confirmSelection(); });
});

/* ── GAMEPAD ── d-pad up/down to move, A confirm, B back */
let prev = {};
function pollGamepad() {
  const pad = (navigator.getGamepads ? navigator.getGamepads() : [])[0];
  if (pad) {
    const up      = pad.buttons[12]?.pressed;
    const down    = pad.buttons[13]?.pressed;
    const confirm = pad.buttons[0]?.pressed;
    const back    = pad.buttons[1]?.pressed;
    if (up      && !prev.up)      move(-1);
    if (down    && !prev.down)    move(1);
    if (confirm && !prev.confirm) confirmSelection();
    if (back    && !prev.back)    goBack();
    prev = { up, down, confirm, back };
  }
  requestAnimationFrame(pollGamepad);
}
window.addEventListener('gamepadconnected', pollGamepad);

updateSelection();
