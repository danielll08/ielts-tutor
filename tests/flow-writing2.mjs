// Flow 19: writing editor type + autosave draft + history page + profile page.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  await c.ev(clickText('Writing'));
  await sleep(1200);
  // pick first task card -> practice mode modal
  console.log('task:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /choose|start|practice|write/i.test(x.textContent) && x.offsetParent);
    if (!b) return 'NO'; b.click(); return 'ok:' + b.textContent.trim().slice(0,40);
  })()`));
  await sleep(900);
  await c.shot(SHOT + 'writing-mode-1440.png');
  // choose untimed/practice if modal
  console.log('mode:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /practice|untimed|free/i.test(x.textContent) && x.offsetParent && !/practice test/i.test(x.closest('article')?.textContent||''));
    if (!b) return 'NO_MODAL'; b.click(); return 'ok:' + b.textContent.trim().slice(0,40);
  })()`));
  await sleep(1200);
  await c.shot(SHOT + 'writing-editor-1440.png');
  console.log('editor:', await c.ev(`(() => {
    const ta = document.querySelector('textarea');
    if (!ta) return 'NO_TA';
    Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype,'value').set.call(ta, 'The chart illustrates the proportion of residents.\\n\\nOverall, the data shows a clear upward trend across all categories.');
    ta.dispatchEvent(new Event('input', {bubbles:true}));
    return 'typed';
  })()`));
  await sleep(1500);
  console.log('word count / state:', await c.ev(`(() => {
    const t = document.body.innerText;
    const m = t.match(/(\\d+)\\s*words?/i);
    return m ? m[0] : 'no-count';
  })()`));
  await c.shot(SHOT + 'writing-typed-1440.png');
  // check draft saved
  console.log('draft:', await c.ev(`Object.keys(localStorage).filter(k=>/writ/i.test(k)).map(k=>k+':'+(localStorage.getItem(k)||'').slice(0,120))`));
  // exit editor
  console.log('exit:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x=>(/quit|exit|leave|back|catalog|close/i.test(x.getAttribute('title')||'') || /quit|exit/i.test(x.textContent)) && x.offsetParent);
    if(!b) return 'NO'; b.click(); return 'ok:'+(b.getAttribute('title')||b.textContent.trim().slice(0,30));
  })()`));
  await sleep(800);
  // confirm dialog auto-accepted by handler
  await sleep(500);
  await c.shot(SHOT + 'writing-after-exit-1440.png');
  console.log('after exit:', await c.ev(`document.body.innerText.slice(0,300)`));
  // resume draft?
  console.log('resume chip:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x=>/resume|continue/i.test(x.textContent) && x.offsetParent);
    return b ? b.textContent.trim().slice(0,60) : 'NONE';
  })()`));
  // History page
  await c.ev(clickText('History'));
  await sleep(1200);
  await c.shot(SHOT + 'history-1440.png');
  console.log('history:', await c.ev(`document.body.innerText.slice(0,500)`));
  // Profile page via avatar menu
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*(TL|Test)/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(500);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button,a')].find(x=>/your profile/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(1200);
  await c.shot(SHOT + 'profile-1440.png');
  console.log('profile:', await c.ev(`document.body.innerText.slice(0,500)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
