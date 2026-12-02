// Flow 1b: post-submit — results detail, evidence jump, guided review.
import { launch, connect, clickSel, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const answerAll = `(() => {
  const log = [];
  // headings
  const sels = [...document.querySelectorAll('select[aria-label]')];
  ['ii','iii','iv','i','v'].forEach((v, i) => {
    const el = sels[i]; if (!el) return;
    const opt = [...el.options].find(o => o.value === v || o.textContent.startsWith(v + '.'));
    if (opt) { Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(el, opt.value); el.dispatchEvent(new Event('change',{bubbles:true})); }
  });
  return 'headings done';
})()`;

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(clickText('Try this passage'));
  await sleep(1500);

  // highlight text properly inside #reading-passage-text
  console.log('hl:', await c.ev(`(() => {
    const cont = document.getElementById('reading-passage-text');
    if (!cont) return 'NO_CONTAINER';
    const walker = document.createTreeWalker(cont, NodeFilter.SHOW_TEXT);
    let t; while ((t = walker.nextNode())) { if (t.textContent.trim().length > 40) break; }
    if (!t) return 'NO_TEXT';
    const range = document.createRange();
    range.setStart(t, 5); range.setEnd(t, 40);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    return 'sel:' + sel.toString();
  })()`));
  await sleep(600);
  await c.shot(SHOT + 'exam-toolbar-1440.png');
  console.log('toolbar:', await c.ev(`document.getElementById('passage-selection-toolbar')?.innerText || document.getElementById('selection-lookup-pill')?.innerText || 'none'`));

  await c.ev(answerAll);
  await c.ev(clickText('True / False / Not Given', 'button'));
  await sleep(600);
  const tfngAnswers = ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE', 'FALSE'];
  for (let i = 0; i < 5; i++) {
    await c.ev(`(() => {
      const btns = [...document.querySelectorAll('button')].filter(b => ['TRUE','FALSE','NOT GIVEN'].includes(b.textContent.trim()));
      const t = btns[${i} * 3 + ${tfngAnswers[i] === 'TRUE' ? 0 : tfngAnswers[i] === 'FALSE' ? 1 : 2}];
      if (!t) return 'MISS'; t.click(); return 'ok';
    })()`);
    await sleep(80);
  }
  await c.ev(clickText('Summary Completion', 'button'));
  await sleep(600);
  const setInput = (i, v) => `(() => { const el = [...document.querySelectorAll('input[placeholder="Type answer..."]')][${i}]; if (!el) return 'MISS'; Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(el, '${v}'); el.dispatchEvent(new Event('input',{bubbles:true})); return 'ok'; })()`;
  await c.ev(setInput(0, 'kingfisher')); await c.ev(setInput(1, 'chimney')); await c.ev(setInput(2, 'grow'));
  await sleep(300);
  console.log('answered:', await c.ev(`document.body.innerText.match(/\\d+\\s*\\/\\s*13 answered/)?.[0]`));

  // submit (no modal when fully answered — goes straight to results)
  await c.ev(clickText('Submit Test'));
  await sleep(1500);
  console.log('in results?', await c.ev(`document.body.innerText.includes('correct')`));

  // results: scroll through question review, open an explanation
  await c.shot(SHOT + 'results-top-1440.png');
  console.log('result buttons:', await c.ev(`[...document.querySelectorAll('button')].map(b => (b.getAttribute('aria-label')||b.textContent).trim()).filter(t => /review|evidence|chữa|guide|mistake|retake|bank|explain/i.test(t)).slice(0,20)`));

  // open guided review: "Chữa câu sai đầu tiên"
  console.log('guided:', await c.ev(clickText('Chữa câu sai đầu tiên')));
  await sleep(1200);
  await c.shot(SHOT + 'guided-1-1440.png');
  console.log('guided text:', await c.ev(`document.body.innerText.slice(0, 900)`));
} finally { proc.kill('SIGKILL'); }
