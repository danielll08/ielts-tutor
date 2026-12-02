// Confirm: floating selection toolbar persists over submit modal / results / guided review.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry, answerAll } from './exam-helpers.mjs';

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

const pillState = `document.getElementById('passage-selection-toolbar') ? 'PILL_VISIBLE' : 'gone'`;

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  console.log('exam:', await startBiomimicry(c));
  await answerAll(c);

  // make a selection -> pill up
  await c.ev(selectText);
  await sleep(800);
  console.log('pill in exam:', await c.ev(pillState));

  // submit -> modal
  await c.ev(clickText('Submit Test'));
  await sleep(900);
  console.log('pill over confirm modal:', await c.ev(pillState));
  await c.shot(SHOT + 'pill-over-modal-1440.png');
  console.log('confirm:', await c.ev(clickText('Confirm & Submit')));
  await sleep(1600);
  console.log('on results:', await c.ev(`document.body.innerText.includes('correct')`));
  console.log('pill on results:', await c.ev(pillState));
  await c.shot(SHOT + 'pill-on-results-1440.png');
  // into guided review
  await c.ev(clickText('Chữa câu sai đầu tiên'));
  await sleep(1200);
  console.log('pill in guided:', await c.ev(pillState));
  await c.shot(SHOT + 'pill-in-guided-1440.png');
} finally { proc.kill('SIGKILL'); }
