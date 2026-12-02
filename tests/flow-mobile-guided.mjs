// Mobile 390: full exam -> submit -> guided review + evidence jump on phone layout.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry, answerAll, submit } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(390, 844);
  await sleep(1400);
  console.log('exam:', await startBiomimicry(c));
  // answer all on mobile — switch to questions pane first
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /Questions/.test(x.textContent)); if (b) b.click(); return 'ok'; })()`);
  await sleep(600);
  await answerAll(c);
  await c.shot(SHOT + 'mobile-exam-answered-390.png');
  await c.ev(clickText('Submit Test'));
  await sleep(900);
  await c.ev(clickText('Confirm & Submit'));
  await sleep(1600);
  await c.shot(SHOT + 'mobile-results-390.png');
  console.log('results:', await c.ev(`document.body.innerText.includes('correct')`));

  await c.ev(clickText('Chữa câu sai đầu tiên'));
  await sleep(1100);
  await c.shot(SHOT + 'mobile-guided-390.png');
  console.log('guided:', await c.ev(`document.body.innerText.slice(0, 500)`));

  // evidence jump on mobile -> switches to passage pane
  console.log('evidence:', await c.ev(clickText('Đối chiếu trong bài')));
  await sleep(1100);
  await c.shot(SHOT + 'mobile-guided-evidence-390.png');
  console.log('guided evidence state:', await c.ev(`(() => ({
    shell: document.querySelector('[data-guided]')?.getAttribute('data-guided'),
    marked: document.querySelectorAll('.reading-guided-phrase').length,
    returnBtn: [...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(t=>/câu/i.test(t)),
  }))()`));
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
