// Mobile sweep: capture every main view at 390x844; check for horizontal overflow.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry, answerAll, submit } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const overflow = `(() => ({
  sw: document.documentElement.scrollWidth, iw: window.innerWidth,
  over: document.documentElement.scrollWidth > window.innerWidth + 1,
}))()`;

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(390, 844);
  await sleep(1400);
  console.log('home overflow:', await c.ev(overflow));

  for (const [name, label] of [['reading', 'Reading'], ['writing', 'Writing'], ['vocab', 'Vocabulary'], ['guides', 'Study guides']]) {
    const r = await c.ev(`(() => {
      const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === ${JSON.stringify(label)} && x.closest('header, nav'));
      if (!b) return 'MISS'; b.click(); return 'ok';
    })()`);
    console.log(name, r);
    await sleep(1300);
    await c.shot(`${SHOT}${name}-390.png`);
    console.log(' ', name, 'overflow:', await c.ev(overflow));
  }

  // mistakes + achievements via "..." menu
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'More options'); if (b) b.click(); return 'ok'; })()`);
  await sleep(500);
  await c.shot(SHOT + 'mobile-menu-390.png');
  console.log('menu items:', await c.ev(`[...document.querySelectorAll('button,[role="menuitem"]')].map(b=>b.textContent.trim()).filter(t=>/profile|history|mistake|achievement|settings/i.test(t)).slice(0,8)`));
  await c.ev(`(() => { const b = [...document.querySelectorAll('button,[role="menuitem"]')].find(x => /Mistake notebook/.test(x.textContent)); if (b) b.click(); return 'ok'; })()`);
  await sleep(1100);
  await c.shot(SHOT + 'mistakes-390.png');
  console.log('mistakes overflow:', await c.ev(overflow));

  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
