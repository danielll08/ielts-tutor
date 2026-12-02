// Flow 1c: guided review deep test — evidence jump, nav, exit.
import { launch, connect, clickSel, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const answerAndSubmit = async (c) => {
  // works from dashboard in either fresh ("Try this passage") or returning ("Continue Reading") state
  console.log('start:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Try this passage|Continue Reading/i.test(x.textContent));
    if (!b) return 'MISSING_START'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await c.waitFor(`document.querySelectorAll('select[aria-label]').length >= 5 || document.body.innerText.includes('answered')`, 15000);
  await sleep(800);
  await c.ev(`(() => {
    const sels = [...document.querySelectorAll('select[aria-label]')];
    ['ii','iii','iv','i','v'].forEach((v, i) => {
      const el = sels[i]; if (!el) return;
      const opt = [...el.options].find(o => o.value === v || o.textContent.startsWith(v + '.'));
      if (opt) { Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype,'value').set.call(el, opt.value); el.dispatchEvent(new Event('change',{bubbles:true})); }
    }); return 'ok'; })()`);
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
  await c.ev(clickText('Summary Completion', 'button'));
  await sleep(600);
  const answers = ['kingfisher', 'chimney', 'grow'];
  for (let i = 0; i < 3; i++) {
    await c.ev(`(() => { const el = [...document.querySelectorAll('input[placeholder="Type answer..."]')][${i}]; if (!el) return 'MISS'; Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(el, '${answers[i]}'); el.dispatchEvent(new Event('input',{bubbles:true})); return 'ok'; })()`);
  }
  await sleep(300);
  await c.ev(clickText('Submit Test'));
  await sleep(1500);
};

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await answerAndSubmit(c);
  console.log('guided:', await c.ev(clickText('Chữa câu sai đầu tiên')));
  await sleep(1000);

  // evidence jump
  console.log('evidence:', await c.ev(clickText('Đối chiếu trong bài')));
  await sleep(1000);
  await c.shot(SHOT + 'guided-evidence-1440.png');
  console.log('evidence state:', await c.ev(`(() => ({
    shell: document.querySelector('[data-guided]')?.getAttribute('data-guided'),
    marked: document.querySelectorAll('.reading-guided-phrase, .hl-evidence').length,
    returnBtn: [...document.querySelectorAll('button')].map(b => b.textContent.trim()).filter(t => /câu|quay|return|back/i.test(t)).slice(0, 8),
  }))()`));

  // return to question
  const ret = await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(b => /câu (đang chữa|2)|về câu|quay lại/i.test(b.textContent));
    if (!b) { const all = [...document.querySelectorAll('button')].map(x=>x.textContent.trim()).filter(Boolean); return 'MISS ' + JSON.stringify(all.slice(-15)); }
    b.click(); return 'ok:' + b.textContent.trim();
  })()`);
  console.log('return:', ret);
  await sleep(800);
  await c.shot(SHOT + 'guided-back-1440.png');

  // next question nav
  console.log('next:', await c.ev(clickText('Câu tiếp')));
  await sleep(700);
  console.log('now on:', await c.ev(`document.body.innerText.match(/Câu \\d+/)?.[0] + ' | ' + document.body.innerText.match(/\\d+\\/9/)?.[0]`));

  // exit guided review
  console.log('exit:', await c.ev(clickText('Kết quả')));
  await sleep(1000);
  await c.shot(SHOT + 'results-after-guided-1440.png');
  console.log('back at results?', await c.ev(`document.body.innerText.includes('correct')`));
  console.log('console errors:', (await c.consoleErrors()).slice(0, 5));
} finally { proc.kill('SIGKILL'); }
