// Sweep 2: open the "..." menu items — profile, history, achievements. Then dictionary + guest auth.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const openMenuItem = async (c, label) => {
  await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'More options');
    if (b) b.click(); return 'ok';
  })()`);
  await sleep(500);
  return c.ev(`(() => {
    const item = [...document.querySelectorAll('button, [role="menuitem"]')].find(x => x.textContent.trim() === ${JSON.stringify(label)});
    if (!item) return 'MISS:' + ${JSON.stringify(label)}; item.click(); return 'ok';
  })()`);
};

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1400);

  console.log('profile:', await openMenuItem(c, 'Your profile'));
  await sleep(1100);
  await c.shot(SHOT + 'profile-1440.png');
  console.log('profile text:', await c.ev(`document.body.innerText.slice(0, 700)`));

  console.log('history:', await openMenuItem(c, 'Practice history'));
  await sleep(1100);
  await c.shot(SHOT + 'history-1440.png');
  console.log('history text:', await c.ev(`document.body.innerText.slice(0, 700)`));

  console.log('achievements:', await openMenuItem(c, 'Achievements'));
  await sleep(1100);
  await c.shot(SHOT + 'achievements-1440.png');
  console.log('achievements text:', await c.ev(`document.body.innerText.slice(0, 700)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
