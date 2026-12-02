// Flow 9b: leave untimed exam (confirm accepted) -> resume draft from catalog -> answers intact -> retake.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  console.log('exam:', await startBiomimicry(c));

  await c.ev(`(() => {
    const sels = [...document.querySelectorAll('select[aria-label]')];
    ['ii','v'].forEach((v, i) => {
      const el = sels[i]; if (!el) return;
      const opt = [...el.options].find(o => o.value === v || o.textContent.startsWith(v + '.'));
      if (opt) { Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(el, opt.value); el.dispatchEvent(new Event('change',{bubbles:true})); }
    }); return 'ok'; })()`);
  await sleep(800);

  // exit via the X (title="Return to Reading test catalog") — dialog auto-accepted
  console.log('exit:', await c.ev(`(() => {
    const b = document.querySelector('button[title="Return to Reading test catalog"]');
    if (!b) return 'MISS'; b.click(); return 'ok';
  })()`));
  await sleep(1200);
  console.log('state:', await c.ev(`document.body.innerText.includes('Find your next passage') ? 'catalog' : document.body.innerText.slice(0, 120)`));

  // find Biomimicry card -> Resume practice
  await c.ev(`(() => {
    const s = [...document.querySelectorAll('input')].find(i => /search/i.test(i.placeholder));
    if (s) { Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Biomimicry'); s.dispatchEvent(new Event('input', { bubbles: true })); }
    return 'ok'; })()`);
  await sleep(900);
  console.log('card btns:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article')].find(el => /Biomimicry/i.test(el.textContent));
    return card ? [...card.querySelectorAll('button')].map(b => b.textContent.trim()) : 'NO_CARD';
  })()`));
  console.log('resume:', await c.ev(`(() => {
    const card = [...document.querySelectorAll('article')].find(el => /Biomimicry/i.test(el.textContent));
    if (!card) return 'NO_CARD';
    const b = [...card.querySelectorAll('button')].find(x => /resume/i.test(x.textContent));
    if (!b) return 'MISS'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(1800);
  console.log('resumed:', await c.ev(`(() => ({
    answered: document.body.innerText.match(/(\\d+)\\s*\\/\\s*13 answered/)?.[1],
    sel0: document.querySelector('select[aria-label]')?.value,
    sel1: document.querySelectorAll('select[aria-label]')[1]?.value,
  }))()`));
  await c.shot(SHOT + 'resumed-draft-1440.png');

  // submit quickly then retake
  await c.ev(`(() => {
    const sels = [...document.querySelectorAll('select[aria-label]')];
    sels.forEach((el, i) => { const o = el.options[1]; if (o) { Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(el, o.value); el.dispatchEvent(new Event('change',{bubbles:true})); } });
    return 'ok'; })()`);
  await c.ev(clickText('Submit Test'));
  await sleep(1600);
  console.log('submitted:', await c.ev(`document.body.innerText.includes('correct')`));
  console.log('hist:', await c.ev(`(JSON.parse(localStorage.getItem('ielts_reading_history')||'[]')).length`));
  console.log('retake:', await c.ev(clickText('Retake Test')));
  await sleep(1500);
  console.log('after retake:', await c.ev(`(() => ({
    answered: document.body.innerText.match(/(\\d+)\\s*\\/\\s*13 answered/)?.[1] ?? document.body.innerText.match(/0 of \\d+ answered/)?.[0],
    draftCleared: (JSON.parse(localStorage.getItem('ielts_reading_drafts')||'{}')['rd-biomimicry:practice']||{}).answers,
  }))()`));
  await c.shot(SHOT + 'retake-1440.png');
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
