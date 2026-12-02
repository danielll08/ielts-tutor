// Flow 10: dictionary modal (Ctrl+K), selection lookup pill, pill persistence after submit.
import { launch, connect, clickText, sleep } from './cdp.mjs';
import { startBiomimicry } from './exam-helpers.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);

  // Ctrl+K dictionary
  await c.send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'k', code: 'KeyK', modifiers: 2 });
  await c.send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'k', code: 'KeyK', modifiers: 2 });
  await sleep(800);
  await c.shot(SHOT + 'dictionary-1440.png');
  console.log('dict open:', await c.ev(`(() => {
    const t = document.body.innerText;
    return { open: /dictionary|oxford|cambridge|look up/i.test(t.slice(0, 3000)), input: !!document.querySelector('[class*="dict"] input, dialog input') };
  })()`));
  // type a word and look up (no network for real dict? it's an API route)
  await c.ev(`(() => {
    const i = document.querySelector('input');
    if (!i) return 'NO_INPUT';
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(i, 'biomimicry');
    i.dispatchEvent(new Event('input', { bubbles: true }));
    return 'typed';
  })()`);
  await sleep(600);
  console.log('dict search:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /search|look/i.test(x.textContent));
    if (b) { b.click(); return 'clicked'; }
    const i = document.querySelector('input'); if (i) { i.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); return 'entered'; }
    return 'none';
  })()`));
  await sleep(2000);
  await c.shot(SHOT + 'dictionary-result-1440.png');
  console.log('dict result:', await c.ev(`document.body.innerText.match(/biomimicry|definition|noun|not found|error|failed/gi)?.slice(0,8)`));
  // close
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => x.getAttribute('aria-label') === 'Close' || /^[×x]$/.test(x.textContent.trim())); if (b) b.click(); return 'ok'; })()`);
  await sleep(400);

  // into exam, make a selection, click TRA NGHĨA
  console.log('exam:', await startBiomimicry(c));
  await c.ev(`(() => {
    const cont = document.getElementById('reading-passage-text');
    const walker = document.createTreeWalker(cont, NodeFilter.SHOW_TEXT);
    let t; while ((t = walker.nextNode())) { if (t.textContent.trim().length > 40) break; }
    const range = document.createRange(); range.setStart(t, 5); range.setEnd(t, 40);
    const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(range);
    document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    return sel.toString();
  })()`);
  await sleep(600);
  console.log('pill click:', await c.ev(`(() => {
    const pill = document.getElementById('selection-lookup-pill') || document.getElementById('passage-selection-toolbar');
    if (!pill) return 'NO_PILL';
    const b = [...pill.querySelectorAll('button')].find(x => /TRA NGHĨA|lookup|dictionary/i.test(x.textContent));
    if (!b) return 'NO_BTN:' + pill.innerText;
    b.click(); return 'ok';
  })()`));
  await sleep(1500);
  await c.shot(SHOT + 'lookup-result-1440.png');
  console.log('lookup:', await c.ev(`document.body.innerText.match(/definition|meaning|dictionary|biomimicry|noun/gi)?.slice(0,10)`));

  // submit with the selection/pill context — check if pill survives onto results
  await c.ev(clickText('Submit Test'));
  await sleep(800);
  await c.ev(clickText('Confirm & Submit'));
  await sleep(1500);
  console.log('pill after submit:', await c.ev(`(document.getElementById('selection-lookup-pill')||document.getElementById('passage-selection-toolbar')) ? 'STILL_VISIBLE' : 'gone'`));
  console.log('errors:', (await c.consoleErrors()).slice(0,6));
} finally { proc.kill('SIGKILL'); }
