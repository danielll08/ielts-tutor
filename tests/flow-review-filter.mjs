// Flow 8: results review filters — select then filter out, retake, correct explanations.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry, answerAll, submit } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  console.log('exam:', await startBiomimicry(c));
  await answerAll(c);
  console.log('submitted:', await submit(c));
  await sleep(600);

  // list review filter controls
  console.log('review controls:', await c.ev(`[...document.querySelectorAll('button, select')].map(b => (b.getAttribute('aria-label')||b.textContent||'').trim()).filter(t => /all|incorrect|correct|flagged|type/i.test(t)).slice(0, 20)`));

  // find a CORRECT question and select it in the navigator (Q11 kingfisher was correct)
  console.log('select q11:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => (x.getAttribute('aria-label')||'') === 'Question 11' || x.textContent.trim() === '11');
    if (!b) return 'MISS'; b.click(); return 'ok';
  })()`));
  await sleep(700);
  await c.shot(SHOT + 'review-q11-1440.png');
  console.log('q11 detail:', await c.ev(`document.body.innerText.match(/kingfisher|correct|explanation|evidence/gi)?.slice(0,8)`));

  // now filter to incorrect only
  console.log('filter incorrect:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /^incorrect/i.test(x.textContent.trim()));
    if (!b) return 'MISS:' + [...document.querySelectorAll('button')].map(x=>x.textContent.trim()).filter(t=>/all|incorrect|correct|flag/i.test(t)).join('|');
    b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(800);
  await c.shot(SHOT + 'review-filtered-1440.png');
  // the selected question (q11, correct) is excluded — check detail pane state
  console.log('after filter state:', await c.ev(`(() => {
    const t = document.body.innerText;
    return {
      showsQ11: /kingfisher/i.test(t) && /Question 11|Q11|câu 11/i.test(t),
      showsOtherQ: /Question \\d+|Câu \\d+/i.test(t),
      emptyMsg: /no question|nothing|select a question|không/i.test(t),
      answeredLine: t.match(/Review|answered \\d+/gi)?.slice(0,4),
    };
  })()`));
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
