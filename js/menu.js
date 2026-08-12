/* ===========================================================
   menu.js — file-select navigation ONLY (menu.html)
   One `selected` number; every input changes it then repaints.
   Saves have data-href (a page); commands have data-action.
   =========================================================== */

const items = Array.from(document.querySelectorAll('.menu-item'));
let selected = 0;

function updateSelection() {
  items.forEach((item, i) => item.classList.toggle('active', i === selected));
}
function move(direction) {
  selected = (selected + direction + items.length) % items.length;
  updateSelection();
}
function confirmSelection() {
  const el = items[selected];
  if (el.dataset.href) loadSave(el.dataset.href);
  else if (el.dataset.action) runCommand(el.dataset.action);
}

let loading = false;
function loadSave(target) {
  if (loading) return;
  loading = true;
  const overlay = document.getElementById('transition');
  overlay.classList.add('active');
  setTimeout(() => {
    window.location.href = target;   /* about.html is built; resume/contact come next */
  }, 600);
}

function runCommand(action) {
  if (action === 'music') toggleMusic();
  if (action === 'title') goBack();
}
function goBack() {
  const overlay = document.getElementById('transition');
  overlay.classList.add('active');
  setTimeout(() => { window.location.href = 'index.html'; }, 400);
}

let music = null, musicOn = false;
function toggleMusic() {
  if (!music) { music = new Audio('assets/sounds/theme.mp3'); music.loop = true; music.volume = 0.4; }
  if (musicOn) { music.pause(); musicOn = false; }
  else { music.play().catch(() => {}); musicOn = true; }
  const label = document.getElementById('music-label');
  if (label) label.textContent = musicOn ? 'MUSIC: ON' : 'MUSIC: OFF';
}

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

items.forEach((item, i) => {
  item.addEventListener('mouseenter', () => { selected = i; updateSelection(); });
  item.addEventListener('click',      () => { selected = i; confirmSelection(); });
});

let prev = {};
function pollGamepad() {
  const pad = (navigator.getGamepads ? navigator.getGamepads() : [])[0];
  if (pad) {
    const up = pad.buttons[12]?.pressed, down = pad.buttons[13]?.pressed;
    const confirm = pad.buttons[0]?.pressed, back = pad.buttons[1]?.pressed;
    if (up && !prev.up) move(-1);
    if (down && !prev.down) move(1);
    if (confirm && !prev.confirm) confirmSelection();
    if (back && !prev.back) goBack();
    prev = { up, down, confirm, back };
  }
  requestAnimationFrame(pollGamepad);
}
window.addEventListener('gamepadconnected', pollGamepad);

updateSelection();
