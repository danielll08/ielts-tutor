// Sweep: history, profile, achievements, settings, auth, dictionary, onboarding — both viewports.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1400);

  for (const [name, label] of [['history', 'Practice history'], ['mistakes', 'Mistake notebook'], ['achievements', 'Achievements'], ['vocab', 'Vocabulary'], ['guides', 'Study guides']]) {
    const r = await c.ev(`(() => {
      const b = [...document.querySelectorAll('button, a')].find(x => x.textContent.trim() === ${JSON.stringify(label)});
      if (!b) return 'MISS:' + ${JSON.stringify(label)}; b.click(); return 'ok';
    })()`);
    console.log(name, r);
    await sleep(1100);
    await c.shot(`${SHOT}${name}-1440.png`);
  }

  // profile — likely behind the "..." or avatar menu
  console.log('profile?', await c.ev(`(() => {
    const els = [...document.querySelectorAll('button')].map(b => (b.getAttribute('aria-label')||b.textContent).trim());
    return els.filter(t => /profile|account|user|more|settings|menu/i.test(t)).slice(0, 15);
  })()`));
  // open the "..." menu
  await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'More options' || /\\.\\.\\./.test(x.textContent.trim()) || x.textContent.trim() === '···');
    if (b) { b.click(); return 'ok'; }
    const svg = [...document.querySelectorAll('nav button')].slice(-2).map(b=>b.textContent.trim()); return 'no-ellipsis:' + JSON.stringify(svg);
  })()`);
  await sleep(700);
  await c.shot(SHOT + 'nav-menu-1440.png');
  console.log('menu items:', await c.ev(`[...document.querySelectorAll('[role="menu"] *, [class*="menu"] button, [class*="dropdown"] button, button')].map(b=>b.textContent.trim()).filter(t => /profile|settings|sign|history|achievement/i.test(t)).slice(0,15)`));

  // settings modal
  console.log('settings:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /settings/i.test(x.getAttribute('aria-label')||x.textContent));
    if (!b) return 'MISS'; b.click(); return 'ok';
  })()`));
  await sleep(800);
  await c.shot(SHOT + 'settings-1440.png');
  // close modal via Escape or X
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'Close' || x.textContent.trim() === '×' || x.textContent.trim() === 'X'); if (b) b.click(); return 'ok'; })()`);
  await sleep(400);

  // sign in modal
  console.log('signin:', await c.ev(clickText('Sign in')));
  await sleep(800);
  await c.shot(SHOT + 'auth-1440.png');
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'Close' || x.textContent.trim() === '×'); if (b) b.click(); return 'ok'; })()`);
  await sleep(400);

  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
