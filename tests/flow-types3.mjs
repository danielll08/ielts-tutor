// Flow 13: rd-ai-medicine — YNNG, matching features, MCQ. Answer all, submit, verify results.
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
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Bedside');
    s.dispatchEvent(new Event('input', { bubbles: true })); return 'ok';
  })()`);
  await sleep(900);
  console.log('start:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article')].find(el => /Bedside/i.test(el.textContent));
    if (!card) return 'NO_CARD';
    const b = [...card.querySelectorAll('button')].find(x => /practice|take test/i.test(x.textContent));
    if (!b) return 'NO_BTN'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(800);
  await c.shot(SHOT + 'ai-exam-1440.png');
  console.log('groups:', await c.ev(`[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||'').filter(t=>/Questions \\d+/.test(t))`));

  const n = 3;
  for (let i = 0; i < n; i++) {
    await c.ev(`(() => { const b=[...document.querySelectorAll('button')].filter(b => /Questions \\d+/.test(b.getAttribute('aria-label')||''))[${i}]; if(b) b.click(); return 'ok'; })()`);
    await sleep(600);
    const res = await c.ev(`(() => {
      let n = 0;
      document.querySelectorAll('select').forEach(s => { if(!s.disabled){ s.selectedIndex = 1; s.dispatchEvent(new Event('change', {bubbles:true})); n++; }});
      document.querySelectorAll('[id^="q-"]').forEach(row => {
        const flag = b => /flag/i.test(b.getAttribute('title')||'');
        const opt = [...row.querySelectorAll('button')].find(b =>
          !b.disabled && !flag(b) && (b.hasAttribute('aria-pressed') || b.hasAttribute('data-option') || /^paragraph/i.test(b.getAttribute('title')||'') || /^(TRUE|FALSE|YES|NO|NOT GIVEN)$/.test(b.textContent.trim())));
        if (opt) { opt.click(); n++; }
      });
      document.querySelectorAll('input[type="text"]').forEach(inp => {
        Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(inp, 'paris');
        inp.dispatchEvent(new Event('input', {bubbles:true})); inp.dispatchEvent(new Event('change', {bubbles:true})); n++;
      });
      return n;
    })()`);
    console.log(`group ${i} answered:`, res);
    await sleep(400);
  }
  console.log('answered:', await c.ev(`[...document.querySelectorAll('button')].map(b=>b.getAttribute('aria-label')||'').filter(t=>/of \\d+ answered/.test(t))`));
  await c.shot(SHOT + 'ai-answered-1440.png');

  // submit
  const sub = await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /submit test|submit/i.test(x.textContent) && !x.disabled);
    if (!b) return 'NO_SUBMIT'; b.click(); return 'clicked';
  })()`);
  console.log('submit:', sub);
  await sleep(1200);
  // possible confirm modal for unanswered — accept
  const conf = await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /submit anyway|confirm|submit test/i.test(x.textContent) && !x.disabled && x.offsetParent);
    if (b) { b.click(); return 'confirmed:' + b.textContent.trim(); }
    return 'no-modal';
  })()`);
  console.log('confirm:', conf);
  await sleep(1500);
  console.log('results text:', await c.ev(`document.body.innerText.slice(0, 600)`));
  console.log('history:', await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`));
  await c.shot(SHOT + 'ai-results-1440.png');
  // check rendered correct/wrong states per type
  console.log('grading marks:', await c.ev(`({
    correctBtns: document.querySelectorAll('button.bg-emerald-50, .border-emerald-400').length,
    wrongBtns: document.querySelectorAll('.border-rose-400, .bg-rose-50').length,
    explanations: [...document.querySelectorAll('[id^="q-"]')].length
  })`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
