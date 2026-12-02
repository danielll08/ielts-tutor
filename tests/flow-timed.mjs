// Flow 3: timed attempt — start Take test, answer some, expire deadline, reopen -> auto-grade -> single history entry.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  // clean slate for this test
  await c.ev(`localStorage.removeItem('ielts_reading_drafts'); localStorage.removeItem('ielts_reading_history'); location.reload(); 'cleared'`);
  await sleep(2500);
  // Reading tab -> catalog
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);

  // search for Biomimicry in the catalog
  console.log('search:', await c.ev(`(() => {
    const s = [...document.querySelectorAll('input')].find(i => /search/i.test(i.placeholder));
    if (!s) return 'NO_SEARCH';
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Biomimicry');
    s.dispatchEvent(new Event('input', { bubbles: true }));
    return 'ok';
  })()`));
  await sleep(900);

  // start timed test on Biomimicry
  console.log('take test:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article, [class*="card"], div')].find(el => /Biomimicry/i.test(el.textContent) && el.querySelector('button'));
    if (!card) return 'NO_CARD';
    const btn = [...card.querySelectorAll('button')].find(b => /take test|resume test|retake test|view result/i.test(b.textContent.trim()));
    if (!btn) return 'NO_BTN:' + [...card.querySelectorAll('button')].map(b => b.textContent.trim()).join('|');
    btn.scrollIntoView({block:'center'}); btn.click(); return 'ok:' + btn.textContent.trim();
  })()`));
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(1200);
  await c.shot(SHOT + 'timed-start-1440.png');
  console.log('timer shows:', await c.ev(`(() => {
    const m = document.body.innerText.match(/(\\d{2}):(\\d{2})/);
    const warn = /left|remaining/i.test(document.body.innerText);
    return { m: m?.[0], warn };
  })()`));

  // answer 2 headings
  await c.ev(`(() => {
    const sels = [...document.querySelectorAll('select[aria-label]')];
    ['ii','v'].forEach((v, i) => {
      const el = sels[i]; if (!el) return;
      const opt = [...el.options].find(o => o.value === v || o.textContent.startsWith(v + '.'));
      if (opt) { Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(el, opt.value); el.dispatchEvent(new Event('change',{bubbles:true})); }
    }); return 'ok'; })()`);
  await sleep(600);

  // expire the deadline: patch localStorage draft deadlineAt into the past
  console.log('expire:', await c.ev(`(() => {
    const drafts = JSON.parse(localStorage.getItem('ielts_reading_drafts') || '{}');
    const keys = Object.keys(drafts);
    for (const k of keys) { if (drafts[k] && drafts[k].isTimed) drafts[k].deadlineAt = Date.now() - 60000; }
    localStorage.setItem('ielts_reading_drafts', JSON.stringify(drafts));
    return keys;
  })()`));

  const histBefore = await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`);

  // reload — reopening should auto-grade the saved answers
  await c.send('Page.navigate', { url: 'http://localhost:3114/' });
  await sleep(3000);
  const histAfter = await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`);
  console.log('history before/after reload:', histBefore, '/', histAfter);
  await c.shot(SHOT + 'timed-expired-home-1440.png');
  console.log('home banner:', await c.ev(`document.body.innerText.slice(0, 600)`));

  // click "View Reading result" on the dashboard — grades the saved answers
  console.log('view result dash:', await c.ev(clickText('View Reading result')));
  await sleep(2500);
  await c.shot(SHOT + 'timed-expired-result-1440.png');
  const histAfterView = await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`);
  console.log('history after View result:', histAfterView);
  console.log('result text:', await c.ev(`document.body.innerText.slice(0, 500)`));

  // leave and reopen once more — must not create a second history entry
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /test bank|back|close|×/i.test(x.textContent.trim())); if (b) b.click(); return 'ok'; })()`);
  await sleep(1000);
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);
  await c.ev(`(() => {
    const s = [...document.querySelectorAll('input')].find(i => /search/i.test(i.placeholder));
    if (!s) return 'NO_SEARCH';
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Biomimicry');
    s.dispatchEvent(new Event('input', { bubbles: true })); return 'ok';
  })()`);
  await sleep(900);
  console.log('view result2:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article, [class*="card"], div')].find(el => /Biomimicry/i.test(el.textContent) && el.querySelector('button'));
    if (!card) return 'NO_CARD';
    const btn = [...card.querySelectorAll('button')].find(b => /view result|resume test/i.test(b.textContent.trim()));
    if (!btn) return 'NO_BTN:' + [...card.querySelectorAll('button')].map(b => b.textContent.trim()).join('|');
    btn.click(); return 'ok:' + btn.textContent.trim();
  })()`));
  await sleep(2000);
  const histFinal = await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`);
  console.log('history after view-result:', histFinal);
  await c.shot(SHOT + 'timed-viewresult-1440.png');
  console.log('errors:', (await c.consoleErrors()).slice(0, 5));
} finally { proc.kill('SIGKILL'); }
