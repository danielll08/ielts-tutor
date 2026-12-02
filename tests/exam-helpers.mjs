// Shared exam helpers — start Biomimicry untimed, answer deterministically, submit.
import { clickText, sleep } from './cdp.mjs';

export async function startBiomimicry(c) {
  // from home: click start; if catalog opens instead, pick the passage card
  await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Try this passage|Continue Reading/i.test(x.textContent));
    if (b) { b.click(); return 'home'; }
    return 'no-home-btn';
  })()`);
  await sleep(1600);
  const state = await c.ev(`document.getElementById('reading-passage-text') ? 'exam' : 'other'`);
  if (state !== 'exam') {
    // maybe catalog: search + practice
    await c.ev(`(() => {
      const s = [...document.querySelectorAll('input')].find(i => /search/i.test(i.placeholder));
      if (s) { Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s, 'Biomimicry'); s.dispatchEvent(new Event('input', { bubbles: true })); }
      return 'ok';
    })()`);
    await sleep(900);
    await c.ev(`(() => {
      const cards = [...document.querySelectorAll('article')];
      const card = cards.find(el => /Biomimicry/i.test(el.textContent));
      if (!card) return 'NO_CARD';
      const btn = [...card.querySelectorAll('button')].find(b => /practice|resume/i.test(b.textContent.trim()));
      if (btn) { btn.click(); return 'ok'; } return 'NO_BTN';
    })()`);
    await sleep(1600);
  }
  return c.ev(`document.getElementById('reading-passage-text') ? 'exam' : 'FAIL'`);
}

export async function answerAll(c) {
  // headings (deliberate mix, some wrong)
  await c.ev(`(() => {
    const sels = [...document.querySelectorAll('select[aria-label]')];
    ['ii','iii','iv','i','v'].forEach((v, i) => {
      const el = sels[i]; if (!el) return;
      const opt = [...el.options].find(o => o.value === v || o.textContent.startsWith(v + '.'));
      if (opt) { Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(el, opt.value); el.dispatchEvent(new Event('change',{bubbles:true})); }
    }); return 'ok'; })()`);
  // TFNG
  await c.ev(clickText('True / False / Not Given', 'button'));
  await sleep(600);
  const tfng = ['TRUE', 'FALSE', 'NOT GIVEN', 'TRUE', 'FALSE'];
  for (let i = 0; i < 5; i++) {
    await c.ev(`(() => {
      const btns = [...document.querySelectorAll('button')].filter(b => ['TRUE','FALSE','NOT GIVEN'].includes(b.textContent.trim()));
      const t = btns[${i} * 3 + ${tfng[i] === 'TRUE' ? 0 : tfng[i] === 'FALSE' ? 1 : 2}];
      if (t) { t.click(); return 'ok'; } return 'MISS';
    })()`);
    await sleep(80);
  }
  // summary
  await c.ev(clickText('Summary Completion', 'button'));
  await sleep(600);
  const ans = ['kingfisher', 'chimney', 'grow'];
  for (let i = 0; i < 3; i++) {
    await c.ev(`(() => { const el = [...document.querySelectorAll('input[placeholder="Type answer..."]')][${i}]; if (!el) return 'MISS'; Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(el, '${ans[i]}'); el.dispatchEvent(new Event('input',{bubbles:true})); return 'ok'; })()`);
  }
  await sleep(400);
}

export async function submit(c) {
  await c.ev(clickText('Submit Test'));
  await sleep(1600);
  return c.ev(`document.body.innerText.includes('correct')`);
}
