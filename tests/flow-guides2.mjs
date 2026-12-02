// Flow 6b: guide worked-example disclosure + practise link lands on matching-type catalog.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(clickText('Study guides'));
  await sleep(1200);

  // pick a specific type, e.g. Summary / Sentence Completion
  console.log('pick type:', await c.ev(clickText('Summary / Sentence Completion')));
  await sleep(900);
  await c.shot(SHOT + 'guide-summary-1440.png');

  // reveal the worked-example answer
  console.log('reasoning:', await c.ev(clickText('Check your reasoning')));
  await sleep(600);
  console.log('revealed:', await c.ev(`(() => {
    const t = document.body.innerText;
    return t.slice(t.indexOf('Check your reasoning') > -1 ? 0 : 0, 900);
  })()`));
  await c.shot(SHOT + 'guide-reasoning-1440.png');

  // practise this type -> catalog filtered
  console.log('practise:', await c.ev(clickText('Practise this type')));
  await sleep(1500);
  console.log('catalog filter:', await c.ev(`document.body.innerText.match(/Showing \\d+ of \\d+ tests/)?.[0]`));
  await c.shot(SHOT + 'guide-practice-1440.png');

  // pick first passage -> verify it's actually the same type inside the exam
  console.log('open first:', await c.ev(`(() => {
    const card = document.querySelector('article');
    if (!card) return 'NO_CARD';
    const b = [...card.querySelectorAll('button')].find(x => /practice|take test|resume/i.test(x.textContent));
    if (!b) return 'NO_BTN'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(1800);
  console.log('exam groups:', await c.ev(`[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||b.textContent).filter(t=>/Questions \\d+/.test(t)).slice(0,8)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
