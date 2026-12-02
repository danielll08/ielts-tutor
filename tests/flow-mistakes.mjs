// Flow 4: submit a real exam -> mistake notebook -> practise same type / open guide.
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
  console.log('submitted:', await submit(c));

  // results -> "Open mistake notebook"
  console.log('open mistakes:', await c.ev(clickText('Open mistake notebook')));
  await sleep(1500);
  await c.shot(SHOT + 'mistakes-1440.png');
  console.log('mistakes:', await c.ev(`(() => ({
    open: document.body.innerText.match(/Open mistakes\\s*(\\d+)/)?.[1],
    types: [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(t => /practise|practice|guide|review/i.test(t)).slice(0, 12),
  }))()`));

  // practise the missed type -> should open Reading preset to that type
  console.log('practise:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /practise|practice/i.test(x.textContent));
    if (!b) return 'MISS_PRACTISE:' + [...document.querySelectorAll('button')].map(x=>x.textContent.trim()).slice(0,25).join('|');
    b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(1800);
  await c.shot(SHOT + 'mistakes-practice-1440.png');
  console.log('after practise:', await c.ev(`document.body.innerText.slice(0, 700)`));
  console.log('errors:', (await c.consoleErrors()).slice(0, 5));
} finally { proc.kill('SIGKILL'); }
