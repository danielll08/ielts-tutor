// Flow 12: answer every question type on rd-vertical-farming (matching info/features, MCQ, YNNG, fill-in-blank), submit, check grading.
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
  // start via passage title search
  await c.ev(`(() => {
    const s = [...document.querySelectorAll('input')].find(i => /search/i.test(i.placeholder));
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Vertical');
    s.dispatchEvent(new Event('input', { bubbles: true })); return 'ok';
  })()`);
  await sleep(900);
  console.log('start:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article')].find(el => /Vertical/i.test(el.textContent));
    if (!card) return 'NO_CARD';
    const b = [...card.querySelectorAll('button')].find(x => /practice|take test/i.test(x.textContent));
    if (!b) return 'NO_BTN'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(800);
  await c.shot(SHOT + 'vf-exam-1440.png');
  console.log('groups:', await c.ev(`[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||'').filter(t=>/Questions \\d+/.test(t))`));

  // answer every group generically
  const answerAll = await c.ev(`(() => {
    const clicks = [];
    // group buttons
    const gBtns = [...document.querySelectorAll('button')].filter(b => /Questions \\d+/.test(b.getAttribute('aria-label')||''));
    for (const g of gBtns) {
      g.click();
      // let React render... synchronous loop won't re-render; do it in steps via returning button count
    }
    return gBtns.length;
  })()`);
  console.log('groupBtns:', answerAll);

  // answer stepwise: for each group index, click it, then answer all visible controls
  const n = Number(answerAll);
  for (let i = 0; i < n; i++) {
    await c.ev(`(() => { [...document.querySelectorAll('button')].filter(b => /Questions \\d+/.test(b.getAttribute('aria-label')||''))[${i}].click(); return 'ok'; })()`);
    await sleep(600);
    const res = await c.ev(`(() => {
      let n = 0;
      // selects: choose option index 1
      document.querySelectorAll('select').forEach(s => { s.selectedIndex = 1; s.dispatchEvent(new Event('change', {bubbles:true})); n++; });
      // option buttons per question row: pick first non-flag enabled button
      document.querySelectorAll('[id^="q-"]').forEach(row => {
        const flag = b => /flag/i.test(b.getAttribute('title')||'');
        const opt = [...row.querySelectorAll('button')].find(b =>
          !b.disabled && !flag(b) && (b.hasAttribute('aria-pressed') || b.hasAttribute('data-option') || /^paragraph/i.test(b.getAttribute('title')||'') || /^(TRUE|FALSE|YES|NO|NOT GIVEN)$/.test(b.textContent.trim())));
        if (opt) { opt.click(); n++; }
      });
      // text inputs (fill in blank)
      document.querySelectorAll('input[type="text"]').forEach(inp => {
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(inp, 'paris');
        inp.dispatchEvent(new Event('input', {bubbles:true})); inp.dispatchEvent(new Event('change', {bubbles:true})); n++;
      });
      // MCQ: labeled option buttons that contain letter prefix like 'A. ' etc.
      return n;
    })()`);
    console.log(`group ${i} answered controls:`, res);
    await sleep(400);
  }
  await c.shot(SHOT + 'vf-answered-1440.png');
  const answered = await c.ev(`(() => {
    const g = [...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||'').filter(t=>/of \\d+ answered/.test(t));
    return g;
  })()`);
  console.log('answered state:', answered);
} finally { proc.kill('SIGKILL'); }
