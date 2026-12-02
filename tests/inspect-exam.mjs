// Inspect exam-room interactive elements.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(clickText('Try this passage'));
  await sleep(1500);

  const info = await c.ev(`(() => {
    const q = document.querySelector('main');
    const selects = [...document.querySelectorAll('select')].map(s => ({
      name: s.name, opts: [...s.options].map(o => o.textContent.trim()).slice(0,12), aria: s.getAttribute('aria-label')
    }));
    const inputs = [...document.querySelectorAll('input')].map(i => ({ type: i.type, ph: i.placeholder, aria: i.getAttribute('aria-label') }));
    const tabs = [...document.querySelectorAll('[role="tab"], .reading-group-tab, button[class*="tab"]')].map(t => t.textContent.trim());
    const btns = [...document.querySelectorAll('button')].map(b => (b.getAttribute('aria-label') || b.textContent).trim()).filter(Boolean).slice(0, 60);
    return { selects, inputs, tabs, btns };
  })()`);
  console.log(JSON.stringify(info, null, 1));
} finally { proc.kill('SIGKILL'); }
