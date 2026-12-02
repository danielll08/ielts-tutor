// Dump current dashboard state + navigate to Reading catalog.
import { launch, connect, clickSel, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  console.log('home buttons:', await c.ev(`[...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(Boolean).slice(0, 30)`));
  await c.shot(SHOT + 'home-returning-1440.png');
  console.log('reading tab:', await c.ev(clickText('Reading')));
  await sleep(1500);
  await c.shot(SHOT + 'catalog-1440.png');
  console.log('catalog text:', await c.ev(`document.body.innerText.slice(0, 1200)`));
} finally { proc.kill('SIGKILL'); }
