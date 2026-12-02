// Flow 7: writing editor — mode modal, draft autosave, submit error states (no API key).
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  await c.ev(clickText('Writing'));
  await c.waitFor(`document.body.innerText.includes('Choose your writing challenge')`, 15000);
  await c.shot(SHOT + 'writing-catalog-1440.png');

  // open first Task 2 card -> ExamModeModal expected
  console.log('pick topic:', await c.ev(`(() => {
    const cards = [...document.querySelectorAll('article, [class*="card"], div[class*="lesson"]')].filter(el => /Task 2/i.test(el.textContent) && el.querySelector('button'));
    const card = cards[0];
    if (!card) return 'NO_CARD';
    const b = card.querySelector('button');
    b.scrollIntoView({block:'center'}); b.click(); return 'ok';
  })()`));
  await sleep(1000);
  await c.shot(SHOT + 'writing-mode-modal-1440.png');
  console.log('modal:', await c.ev(`(() => {
    const t = document.body.innerText;
    return { timed: /timed/i.test(t), untimed: /untimed|self-paced|practice/i.test(t), buttons: [...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(x=>/timed|untimed|start|begin|practice/i.test(x)).slice(0,8) };
  })()`));
} finally { proc.kill('SIGKILL'); }
