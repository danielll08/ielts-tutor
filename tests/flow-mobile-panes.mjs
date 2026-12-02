// Mobile pane-switch scroll preservation + evidence jump on mobile.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(390, 844);
  await sleep(1200);
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /Try this passage|Continue Reading/i.test(x.textContent)); if (b) b.click(); return 'ok'; })()`);
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(800);

  // scroll passage pane down
  console.log('scroll set:', await c.ev(`(() => {
    const sc = [...document.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 300 && e.clientHeight > 300);
    const p = document.getElementById('reading-passage-text');
    let el = p; while (el && !(el.scrollHeight > el.clientHeight + 100)) el = el.parentElement;
    if (!el) return 'NO_SCROLL_PARENT';
    el.scrollTop = 900;
    window.__scEl = el;
    return el.scrollTop;
  })()`));

  // switch to Questions pane
  console.log('to questions:', await c.ev(clickText('Questions · 0/13')));
  await sleep(700);
  await c.shot(SHOT + 'mobile-questions-390.png');

  // scroll questions pane a bit too
  console.log('q scroll:', await c.ev(`(() => {
    const q = document.getElementById('reading-questions-body');
    let el = q; while (el && !(el.scrollHeight > el.clientHeight + 100)) el = el.parentElement;
    if (!el) return 'NO_Q_SCROLL';
    el.scrollTop = 500; window.__qEl = el; return el.scrollTop;
  })()`));

  // back to passage
  console.log('to passage:', await c.ev(clickText('Passage')));
  await sleep(700);
  console.log('passage scrollTop after switch:', await c.ev(`window.__scEl ? window.__scEl.scrollTop : 'lost'`));
  await c.shot(SHOT + 'mobile-passage-back-390.png');

  // and back to questions
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /Questions/.test(x.textContent)); if (b) b.click(); return 'ok'; })()`);
  await sleep(600);
  console.log('questions scrollTop after switch:', await c.ev(`window.__qEl ? window.__qEl.scrollTop : 'lost'`));
} finally { proc.kill('SIGKILL'); }
