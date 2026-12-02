// Flow 2: mobile 390x844 — exam room pane switching, scroll preservation, evidence jump, review filter.
import { launch, connect, clickSel, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const answerAndSubmit = async (c) => {
  console.log('start:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /Try this passage|Continue Reading|Browse passages/i.test(x.textContent));
    if (!b) return 'MISSING_START'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await c.waitFor(`document.body.innerText.includes('answered') || document.querySelectorAll('select').length > 0`, 15000);
  await sleep(800);
  // If a passage picker opened instead, click Biomimicry
  const picked = await c.ev(`(() => {
    if (document.body.innerText.includes('/ 13 answered') || document.querySelector('#reading-passage-text')) return 'in_exam';
    const card = [...document.querySelectorAll('button, a, [class*="card"]')].find(x => /Biomimicry/i.test(x.textContent));
    if (card) { card.click(); return 'picked'; }
    return 'no_exam_no_card';
  })()`);
  console.log('picked:', picked);
  await sleep(1500);
};

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(390, 844);
  await sleep(1500);
  await c.shot(SHOT + 'home-check-390.png');
  await answerAndSubmit(c);
  await c.shot(SHOT + 'exam-mobile-390.png');
  console.log('mobile panes:', await c.ev(`(() => {
    const btns = [...document.querySelectorAll('button')].map(b => b.textContent.trim());
    const passage = document.getElementById('reading-passage-text');
    return { paneSwitch: btns.filter(t => /passage|question/i.test(t)).slice(0, 5), passageVisible: passage ? passage.offsetParent !== null : 'none' };
  })()`));

  // answer a few then check scroll preservation when switching panes
  console.log('scroll test:', await c.ev(`(() => {
    const cont = document.getElementById('reading-passage-text')?.closest('[class]')?.parentElement || document.querySelector('main');
    const scrollable = [...document.querySelectorAll('*')].find(e => e.scrollHeight > e.clientHeight + 200 && /passage|main/i.test(e.className + e.id));
    if (scrollable) { scrollable.scrollTop = 800; return 'scrolled:' + scrollable.className.slice(0, 60); }
    return 'no_scrollable_found';
  })()`));
} finally { proc.kill('SIGKILL'); }
