/* ===========================================================
   main.js — Press Start screen ONLY (index.html)
   The cursor + starfield now live in shared.js, so this file
   only handles "press anything to enter the menu."
   =========================================================== */

let triggered = false;

function goToMenu() {
  if (triggered) return;   // ignore extra presses mid-transition
  triggered = true;

  const overlay = document.getElementById('transition');
  overlay.classList.add('active');   // fade screen to black

  setTimeout(() => {
    window.location.href = 'menu.html';   // ← the menu exists now, so this is real!
  }, 600);
}

/* Keyboard: Enter / Space / arrows / z / x all start the game */
document.addEventListener('keydown', e => {
  if (['Enter', ' ', 'ArrowUp', 'ArrowDown', 'z', 'x'].includes(e.key)) {
    e.preventDefault();
    goToMenu();
  }
});

/* Click / tap anywhere */
document.addEventListener('click', goToMenu);

/* Gamepad: A button (0) or Start button (9) */
let gamepadTimer = null;
function pollGamepad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  for (const pad of pads) {
    if (!pad) continue;
    if (pad.buttons[0]?.pressed || pad.buttons[9]?.pressed) {
      goToMenu();
      return;
    }
  }
  gamepadTimer = requestAnimationFrame(pollGamepad);
}
window.addEventListener('gamepadconnected', () => {
  if (gamepadTimer) cancelAnimationFrame(gamepadTimer);
  pollGamepad();
});
window.addEventListener('gamepaddisconnected', () => {
  if (gamepadTimer) cancelAnimationFrame(gamepadTimer);
});
