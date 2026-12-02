// Flow 11: exercise all question types on "The Two-Headed Coin" (YNNG, matching info, MCQ, fill-in-blank).
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);
  await c.ev(`(() => {
    const s = [...document.querySelectorAll('input')].find(i => /search/i.test(i.placeholder));
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Two-Headed');
    s.dispatchEvent(new Event('input', { bubbles: true })); return 'ok';
  })()`);
  await sleep(900);
  console.log('start:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article')].find(el => /Two-Headed/i.test(el.textContent));
    if (!card) return 'NO_CARD';
    const b = [...card.querySelectorAll('button')].find(x => /practice|take test/i.test(x.textContent));
    if (!b) return 'NO_BTN'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(1000);
  await c.shot(SHOT + 'coin-exam-1440.png');
  console.log('groups:', await c.ev(`[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||'').filter(t=>/Questions \\d+/.test(t))`));

  // inspect first group's input controls
  console.log('controls:', await c.ev(`(() => {
    const sels = [...document.querySelectorAll('select')].map(s => ({ aria: s.getAttribute('aria-label'), n: s.options.length })).slice(0, 10);
    const inputs = [...document.querySelectorAll('input')].map(i => ({ ph: i.placeholder, aria: i.getAttribute('aria-label') }));
    const radioLike = [...document.querySelectorAll('button')].filter(b => /^(YES|NO|NOT GIVEN|TRUE|FALSE|A|B|C|D)$/.test(b.textContent.trim())).map(b => b.textContent.trim()).slice(0, 20);
    return { sels, inputs, radioLike };
  })()`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
