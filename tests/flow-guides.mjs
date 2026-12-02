// Flow 6: study guides — worked example, disclosure, practise link stays on type.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  console.log('guides nav:', await c.ev(clickText('Study guides')));
  await c.waitFor(`document.body.innerText.length > 300`, 10000);
  await sleep(800);
  await c.shot(SHOT + 'guides-1440.png');
  console.log('guides text:', await c.ev(`document.body.innerText.slice(0, 1400)`));
  console.log('guide controls:', await c.ev(`[...document.querySelectorAll('button')].map(b=>b.textContent.trim()).filter(Boolean).slice(0,40)`));
} finally { proc.kill('SIGKILL'); }
