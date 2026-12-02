import { launch, connect, clickText, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  // 1. Clear Highlights — need a highlight first: biomimicry practice, select text, highlight, then clear
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);
  await c.ev(`(() => {
    const s=[...document.querySelectorAll('input')].find(i=>/search/i.test(i.placeholder));
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s,'Biomimicry');
    s.dispatchEvent(new Event('input',{bubbles:true})); return 'ok';
  })()`);
  await sleep(800);
  await c.ev(`(() => { const card=[...document.querySelectorAll('article')].find(el=>/Biomimicry/i.test(el.textContent)); const b=[...card.querySelectorAll('button')].find(x=>/practice|resume/i.test(x.textContent)); b.click(); return 'ok'; })()`);
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(600);
  // highlight a range
  await c.ev(`(() => {
    const root=document.getElementById('reading-passage-text');
    const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT); let n,tn=null;
    while((n=w.nextNode())) if(n.textContent.trim().length>80){tn=n;break;}
    const r=document.createRange(); r.setStart(tn,5); r.setEnd(tn,60);
    const s=window.getSelection(); s.removeAllRanges(); s.addRange(r);
    document.dispatchEvent(new MouseEvent('mouseup',{bubbles:true})); return 'ok';
  })()`);
  await sleep(700);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/highlight/i.test(x.getAttribute('title')||'')); if(b){b.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));return 'hl';} return 'NO'; })()`);
  await sleep(600);
  console.log('marks:', await c.ev(`document.querySelectorAll('#reading-passage-text mark').length`));
  console.log('clear:', await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/clear highlights/i.test(x.textContent)); if(!b) return 'NO_BTN'; b.click(); return 'clicked'; })()`));
  await sleep(600);
  console.log('marks after clear:', await c.ev(`document.querySelectorAll('#reading-passage-text mark').length`));
  // 2. mobile auth modal
  await c.viewport(390, 844);
  await c.ev(`location.reload(); 'ok'`);
  await sleep(2500);
  await c.shot('tests/screenshots/mobile-390-home2.png');
  // open sign in at 390
  console.log('mob signin:', await c.ev(`(() => {
    const b=[...document.querySelectorAll('button')].find(x=>/sign in|get started/i.test(x.textContent)&&x.offsetParent);
    if(!b) return 'NO'; b.click(); return 'ok:'+b.textContent.trim();
  })()`));
  await sleep(800);
  await c.shot('tests/screenshots/mobile-390-auth.png');
  console.log('mob auth overflow:', await c.ev(`document.documentElement.scrollWidth > 390`));
  // 3. vocab tab at 390
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*(close|×|✕)\\s*$/i.test(x.textContent)||x.getAttribute('aria-label')==='Close'); if(b) b.click(); return 'ok'; })()`);
  await sleep(400);
  await c.ev(clickText('Vocabulary'));
  await sleep(1200);
  await c.shot('tests/screenshots/mobile-390-vocab.png');
  console.log('mob vocab overflow:', await c.ev(`document.documentElement.scrollWidth > 390`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
