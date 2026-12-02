// Flow 5b: complete a vocab recall session, verify due scheduling + library state.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry, answerAll, submit } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  console.log('exam:', await startBiomimicry(c));
  await answerAll(c);
  await submit(c);
  await c.ev(clickText('Review words from this passage'));
  await sleep(1500);
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /start review|review next/i.test(x.textContent)); if (b) b.click(); return 'ok'; })()`);
  await sleep(1000);

  // run through the session: Show meaning -> rate (mix of Again/Good) -> next
  for (let i = 0; i < 7; i++) {
    const st = await c.ev(`(() => {
      const t = document.body.innerText;
      const m = t.match(/Word (\\d+) of (\\d+)/);
      return { m: m?.[0], done: /session|complete|finished|library/i.test(t) };
    })()`);
    console.log('step', i, JSON.stringify(st));
    if (!st.m) break;
    // show meaning
    await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /show meaning|reveal/i.test(x.textContent)); if (b) { b.click(); return 'shown'; } return 'no-show'; })()`);
    await sleep(500);
    if (i === 1) await c.shot(SHOT + 'vocab-rating-1440.png');
    // rate: alternate hard/good
    const r = await c.ev(`(() => {
      const opts = [...document.querySelectorAll('button')].map(x => x.textContent.trim());
      const b = [...document.querySelectorAll('button')].find(x => /${i % 2 ? 'hard|again|forgot' : 'good|remember|easy|knew'}/i.test(x.textContent));
      if (!b) return 'NO_RATE:' + opts.join('|');
      b.click(); return 'rated:' + b.textContent.trim();
    })()`);
    console.log('  ', r);
    await sleep(500);
  }
  await sleep(1000);
  await c.shot(SHOT + 'vocab-after-session-1440.png');
  console.log('after session:', await c.ev(`document.body.innerText.slice(0, 800)`));
  console.log('progress:', await c.ev(`localStorage.getItem('ielts_vocab_progress')?.slice(0, 600)`));
  console.log('log:', await c.ev(`localStorage.getItem('ielts_vocab_log')?.slice(0, 400)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
