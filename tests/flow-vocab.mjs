// Flow 5: vocab recall — from results "Review words" -> session <=5 -> rating -> due scheduling.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry, answerAll, submit } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  await sleep(300);
  console.log('exam:', await startBiomimicry(c));
  await answerAll(c);
  console.log('submitted:', await submit(c));

  // results -> "Review words from this passage"
  console.log('review words:', await c.ev(clickText('Review words from this passage')));
  await sleep(1600);
  await c.shot(SHOT + 'vocab-from-results-1440.png');
  console.log('vocab state:', await c.ev(`(() => ({
    tab: document.body.innerText.includes('Vocabulary'),
    title: (document.querySelector('h1,h2')||{}).textContent,
    sessionCta: [...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(t=>/review|start|session|recall/i.test(t)).slice(0,8),
  }))()`));

  // start the recall session
  console.log('start session:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /start review|review next|start recall|practice session/i.test(x.textContent));
    if (!b) return 'MISS:' + [...document.querySelectorAll('button')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,25).join('|');
    b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(1200);
  await c.shot(SHOT + 'vocab-session-1440.png');
  console.log('session text:', await c.ev(`document.body.innerText.slice(0, 1000)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
