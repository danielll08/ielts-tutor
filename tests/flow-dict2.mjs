// Flow 10b: selection toolbar actions via real mousedown — highlight, note, lookup; pill after submit.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const selectText = `(() => {
  const cont = document.getElementById('reading-passage-text');
  const walker = document.createTreeWalker(cont, NodeFilter.SHOW_TEXT);
  let t; while ((t = walker.nextNode())) { if (t.textContent.trim().length > 40) break; }
  const range = document.createRange(); range.setStart(t, 5); range.setEnd(t, 40);
  const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
  document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
  return sel.toString();
})()`;

const pressTool = (re) => `(() => {
  const tb = document.getElementById('passage-selection-toolbar');
  if (!tb) return 'NO_TOOLBAR';
  const rx = new RegExp(${JSON.stringify(re)});
  const b = [...tb.querySelectorAll('button')].find(x => rx.test(x.getAttribute('title') || x.textContent));
  if (!b) return 'NO_BTN:' + [...tb.querySelectorAll('button')].map(x => x.getAttribute('title')).join('|');
  b.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
  return 'pressed:' + (b.getAttribute('title') || b.textContent.trim());
})()`;

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  console.log('exam:', await startBiomimicry(c));

  // 1. highlight
  console.log('sel:', await c.ev(selectText));
  console.log('hl:', await c.ev(pressTool('Highlight')));
  await sleep(700);
  console.log('hl applied:', await c.ev(`(() => {
    const marks = document.querySelectorAll('#reading-passage-text [class*="hl"], #reading-passage-text mark, #reading-passage-text [style*="background"]');
    return marks.length;
  })()`));
  await c.shot(SHOT + 'passage-highlight-1440.png');

  // 2. look up
  console.log('sel2:', await c.ev(selectText));
  console.log('lookup:', await c.ev(pressTool('Tra nghĩa|Look up')));
  await sleep(1800);
  await c.shot(SHOT + 'lookup-modal-1440.png');
  console.log('dict visible:', await c.ev(`(() => {
    const t = document.body.innerText;
    return /search english dictionary|look up a word/i.test(t) || !!document.querySelector('input[placeholder*="dictionary" i]');
  })()`));
  // close dictionary
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^[×x]$/.test(x.textContent.trim()) || x.getAttribute('aria-label') === 'Close'); if (b) b.click(); return 'ok'; })()`);
  await sleep(500);

  // 3. make a selection again, then submit -> check pill on results
  console.log('sel3:', await c.ev(selectText));
  await sleep(400);
  await c.ev(clickText('Submit Test'));
  await sleep(900);
  await c.ev(clickText('Confirm & Submit'));
  await sleep(1600);
  console.log('pill on results:', await c.ev(`document.getElementById('passage-selection-toolbar') ? 'STILL_VISIBLE' : 'gone'`));
  await c.shot(SHOT + 'results-pill-1440.png');
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
