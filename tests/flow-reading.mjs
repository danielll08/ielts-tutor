// Flow 1: Reading golden path at 1440 — Biomimicry untimed, answer all, submit, review, guided review.
import { launch, connect, clickSel, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const setInput = (idx, value) => `(() => {
  const el = [...document.querySelectorAll('input[placeholder="Type answer..."]')][${idx}];
  if (!el) return 'MISS_INPUT_' + ${idx};
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(el, ${JSON.stringify(value)});
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.dispatchEvent(new Event('change', { bubbles: true }));
  return 'ok';
})()`;

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(clickText('Try this passage'));
  await sleep(1500);

  // Group 1: headings — i,ii for B,C; deliberately wrong for D-F (vi,vii,viii won't be right)
  const headingChoices = ['ii', 'iii', 'iv', 'i', 'v'];
  for (let i = 0; i < 5; i++) {
    await c.ev(`(() => {
      const el = [...document.querySelectorAll('select[aria-label]')][${i}]; if (!el) return 'MISS';
      const opt = [...el.options].find(o => o.value === '${headingChoices[i]}' || o.textContent.startsWith('${headingChoices[i]}.'));
      if (!opt) return 'NOOPT';
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value').set;
      setter.call(el, opt.value); el.dispatchEvent(new Event('change', { bubbles: true })); return opt.value;
    })()`);
  }

  // Group 2: TFNG
  await c.ev(clickText('True / False / Not Given', 'button'));
  await sleep(700);
  const tfngAnswers = ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE', 'FALSE'];
  for (let i = 0; i < 5; i++) {
    await c.ev(`(() => {
      const btns = [...document.querySelectorAll('button')].filter(b => ['TRUE','FALSE','NOT GIVEN'].includes(b.textContent.trim()));
      const t = btns[${i} * 3 + ${tfngAnswers[i] === 'TRUE' ? 0 : tfngAnswers[i] === 'FALSE' ? 1 : 2}];
      if (!t) return 'MISS'; t.scrollIntoView({block:'center'}); t.click(); return t.textContent.trim();
    })()`);
    await sleep(100);
  }

  // Flag a question (Review toggle on Q6)
  console.log('flag:', await c.ev(`(() => {
    const r = [...document.querySelectorAll('button')].find(b => /review/i.test(b.textContent.trim()) && b.textContent.trim().length < 20);
    if (!r) return 'MISS'; r.click(); return 'ok';
  })()`));

  // Group 3: summary — 2 right, 1 wrong
  await c.ev(clickText('Summary Completion', 'button'));
  await sleep(700);
  console.log('s11:', await c.ev(setInput(0, 'kingfisher')));
  console.log('s12:', await c.ev(setInput(1, 'chimney')));
  console.log('s13:', await c.ev(setInput(2, 'grow'))); // wrong on purpose
  await sleep(300);
  console.log('answered:', await c.ev(`document.body.innerText.match(/\\d+\\s*\\/\\s*13 answered/)?.[0]`));

  // Highlight: select a phrase in the passage then look for a highlight control
  console.log('highlight attempt:', await c.ev(`(() => {
    const p = document.querySelector('main p, [class*="passage"] p');
    if (!p) return 'NO_P';
    const range = document.createRange();
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    const t = walker.nextNode(); if (!t) return 'NO_TEXT';
    range.setStart(t, 0); range.setEnd(t, Math.min(30, t.length));
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    p.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    document.dispatchEvent(new Event('selectionchange', { bubbles: true }));
    return 'sel:' + sel.toString().slice(0, 40);
  })()`));
  await sleep(700);
  await c.shot(SHOT + 'exam-highlight-1440.png');
  console.log('highlight UI:', await c.ev(`(() => {
    const pop = [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(t => /highlight|look up|dictionary/i.test(t));
    const marked = document.querySelectorAll('mark, [class*="highlight"]').length;
    return { pop, marked };
  })()`));

  // Submit
  await c.ev(clickText('Submit Test'));
  await sleep(800);
  await c.shot(SHOT + 'submit-confirm-1440.png');
  console.log('confirm text:', await c.ev(`(() => {
    const dlg = document.querySelector('[role="dialog"], [class*="modal"]');
    return dlg ? dlg.innerText.slice(0, 300) : document.body.innerText.slice(-400);
  })()`));
  // Confirm submission inside modal
  console.log('confirm click:', await c.ev(clickText('Submit', 'button')));
  await sleep(1500);
  await c.shot(SHOT + 'results-1440.png');
  console.log('results text:', await c.ev(`document.body.innerText.slice(0, 1500)`));
} finally { proc.kill('SIGKILL'); }
