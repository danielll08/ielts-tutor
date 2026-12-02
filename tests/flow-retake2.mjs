// Flow 9c: resume -> confirm submit via modal -> results -> retake -> fresh exam.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  // draft from prior run should resume via dashboard Continue Reading, or catalog
  console.log('start:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Continue Reading|Try this passage/i.test(x.textContent));
    if (b) { b.click(); return 'ok:' + b.textContent.trim(); } return 'MISS';
  })()`));
  await sleep(1800);
  console.log('in exam:', await c.ev(`document.getElementById('reading-passage-text') ? 'yes' : 'no'`));
  await c.ev(clickText('Submit Test'));
  await sleep(900);
  await c.shot(SHOT + 'submit-modal-1440.png');
  console.log('confirm:', await c.ev(clickText('Confirm & Submit')));
  await sleep(1800);
  console.log('submitted:', await c.ev(`document.body.innerText.includes('correct')`));
  console.log('hist:', await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`));
  await c.shot(SHOT + 'results2-1440.png');
  console.log('retake:', await c.ev(clickText('Retake Test')));
  await sleep(1600);
  console.log('after retake:', await c.ev(`(() => ({
    answered: document.body.innerText.match(/(\\d+)\\s*\\/\\s*13 answered/)?.[1] ?? document.body.innerText.match(/0 of \\d+ answered|0\\/13/i)?.[0],
    sels: [...document.querySelectorAll('select[aria-label]')].map(s => s.value),
  }))()`));
  await c.shot(SHOT + 'retake-fresh-1440.png');
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
