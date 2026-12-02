// Flow 6c: guide select + details disclosures + writing/exam-day tabs.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(clickText('Study guides'));
  await sleep(1200);

  // switch guide type via the select
  console.log('pick type:', await c.ev(`(() => {
    const s = document.getElementById('reading-guide-type');
    if (!s) return 'NO_SELECT';
    const opt = [...s.options].find(o => /Summary/i.test(o.textContent));
    Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(s, opt.value);
    s.dispatchEvent(new Event('change', { bubbles: true }));
    return 'ok:' + opt.textContent;
  })()`));
  await sleep(700);
  console.log('example:', await c.ev(`document.querySelector('.study-guide-example')?.innerText.slice(0, 400)`));

  // open both disclosures
  console.log('details:', await c.ev(`(() => {
    const ds = [...document.querySelectorAll('details summary')];
    ds.forEach(d => d.click());
    return ds.map(d => d.textContent.trim());
  })()`));
  await sleep(600);
  console.log('disclosed:', await c.ev(`(() => {
    const open = [...document.querySelectorAll('details[open]')].map(d => d.innerText.slice(0, 120));
    return open;
  })()`));
  await c.shot(SHOT + 'guide-open-1440.png');

  // writing + exam day tabs
  console.log('writing tab:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Writing' && x.closest('nav'));
    if (!b) return 'MISS'; b.click(); return 'ok';
  })()`));
  await sleep(800);
  await c.shot(SHOT + 'guide-writing-1440.png');
  console.log('writing guides:', await c.ev(`document.body.innerText.match(/marking criteria|Task 1|Task 2/g)?.slice(0,6)`));

  console.log('examday tab:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'Exam day');
    if (!b) return 'MISS'; b.click(); return 'ok';
  })()`));
  await sleep(800);
  await c.shot(SHOT + 'guide-examday-1440.png');
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
