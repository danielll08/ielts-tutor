// Flow 14: exam chrome — Find in Text, Notes panel, font size, pane ratio, highlight, timer display.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);
  // first card practice
  console.log('start:', await c.ev(`(() => {
    const card = document.querySelector('article');
    const b = [...card.querySelectorAll('button')].find(x => /practice/i.test(x.textContent));
    b.click(); return 'ok';
  })()`));
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(800);

  // 1. Find in Text
  console.log('find:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /find in text/i.test(x.textContent));
    if (!b) return 'NO_BTN'; b.click(); return 'clicked';
  })()`));
  await sleep(700);
  await c.shot(SHOT + 'findintext-1440.png');
  console.log('find UI:', await c.ev(`(() => {
    const inp = [...document.querySelectorAll('input')].find(i => i.offsetParent && /find|search/i.test(i.placeholder||''));
    if (!inp) return 'NO_INPUT';
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(inp, 'the');
    inp.dispatchEvent(new Event('input', {bubbles:true})); return 'typed';
  })()`));
  await sleep(700);
  console.log('find result:', await c.ev(`(() => {
    const marks = document.querySelectorAll('mark, [class*="highlight"], [data-find]').length;
    return { marks, near: [...document.querySelectorAll('*')].filter(e=>e.children.length===0&&/of \\d+|\\d+ results|match/i.test(e.textContent)).map(e=>e.textContent.trim()).slice(0,5) };
  })()`));
  await c.shot(SHOT + 'findintext-typed-1440.png');
  // close find
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/find in text/i.test(x.textContent)); if(b) b.click(); return 'ok'; })()`);
  await sleep(400);

  // 2. Notes panel
  console.log('notes:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /^\\s*Notes\\s*$/i.test(x.textContent) || /notes/i.test(x.getAttribute('aria-label')||''));
    if (!b) return 'NO_BTN'; b.click(); return 'clicked:' + b.textContent.trim();
  })()`));
  await sleep(700);
  await c.shot(SHOT + 'notes-1440.png');
  console.log('notes UI:', await c.ev(`(() => {
    const ta = [...document.querySelectorAll('textarea')].find(t => t.offsetParent);
    if (!ta) return { ta: 'NONE' };
    Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'value').set.call(ta, 'test note para A');
    ta.dispatchEvent(new Event('input', {bubbles:true}));
    return { ta: 'typed', ph: ta.placeholder };
  })()`));
  await sleep(600);
  await c.shot(SHOT + 'notes-typed-1440.png');

  // 3. font size A+
  console.log('font:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === 'A+');
    if (!b) return 'NO_BTN'; b.click(); b.click(); return 'clicked';
  })()`));
  await sleep(500);
  const fontSize = await c.ev(`getComputedStyle(document.getElementById('reading-passage-text')).fontSize`);
  console.log('fontSize after A+x2:', fontSize);

  // 4. pane ratio 60:40
  console.log('ratio:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => x.textContent.trim() === '60:40');
    if (!b) return 'NO_BTN'; b.click(); return 'clicked';
  })()`));
  await sleep(500);
  await c.shot(SHOT + 'ratio-6040-1440.png');

  // 5. highlight: select passage text -> toolbar -> highlight button
  const hl = await c.ev(`(() => {
    const root = document.getElementById('reading-passage-text');
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; const textNode = (() => { while ((n = walker.nextNode())) if (n.textContent.trim().length > 80) return n; })();
    if (!textNode) return 'NO_TEXTNODE';
    const range = document.createRange();
    range.setStart(textNode, 5); range.setEnd(textNode, 60);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    document.dispatchEvent(new MouseEvent('mouseup', {bubbles:true}));
    return 'sel:' + sel.toString().slice(0,30);
  })()`);
  console.log('select:', hl);
  await sleep(800);
  const tb = await c.ev(`(() => {
    const btns = [...document.querySelectorAll('button')].filter(b => b.offsetParent && b.closest('[class*="fixed"], [class*="absolute"], [class*="z-"]'));
    return btns.map(b => (b.textContent||'').trim() + '|' + (b.getAttribute('title')||'')).filter(t=>t.length>1).slice(0,10);
  })()`);
  console.log('toolbar:', tb);
  await c.shot(SHOT + 'sel-toolbar-1440.png');
  // press highlight-ish button via mousedown
  console.log('hl press:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /highlight|tô vàng|đánh dấu/i.test(x.textContent + ' ' + (x.getAttribute('title')||'')));
    if (!b) return 'NO_HL_BTN';
    b.dispatchEvent(new MouseEvent('mousedown', {bubbles:true})); return 'pressed';
  })()`));
  await sleep(700);
  await c.shot(SHOT + 'after-highlight-1440.png');
  console.log('hl marks:', await c.ev(`document.querySelectorAll('#reading-passage-text mark, #reading-passage-text [class*="bg-yellow"], #reading-passage-text [class*="highlight"]').length`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
