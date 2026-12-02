import { launch, connect, clickText, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  // seed a completed reading result so results screen exists: simplest — reopen results via history? no history now.
  // Instead: start biomimicry practice, answer one, submit partial (auto-accepts confirm)
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);
  await c.ev(`(() => {
    const s=[...document.querySelectorAll('input')].find(i=>/search/i.test(i.placeholder));
    Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(s,'Biomimicry');
    s.dispatchEvent(new Event('input',{bubbles:true})); return 'ok';
  })()`);
  await sleep(800);
  await c.ev(`(() => { const card=[...document.querySelectorAll('article')].find(el=>/Biomimicry/i.test(el.textContent)); const b=[...card.querySelectorAll('button')].find(x=>/practice/i.test(x.textContent)); b.click(); return 'ok'; })()`);
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  // answer one TFNG then submit -> confirm modal auto? it's a React modal not window.confirm; click through
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].filter(b=>/Questions \\d+/.test(b.getAttribute('aria-label')||''))[1]; b.click(); return 'ok'; })()`);
  await sleep(500);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^TRUE$/.test(x.textContent.trim())); b.click(); return 'ok'; })()`);
  await sleep(300);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/submit test/i.test(x.textContent)&&!x.disabled); b.click(); return 'ok'; })()`);
  await sleep(900);
  // React confirm modal
  console.log('modal:', await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/submit anyway|yes, submit|confirm/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return b.textContent.trim();} return 'none'; })()`));
  await sleep(1500);
  await c.shot('tests/screenshots/results2-1440.png');
  // find "Review words" link
  console.log('review-words:', await c.ev(`(() => {
    const b=[...document.querySelectorAll('button,a')].find(x=>/review words/i.test(x.textContent)&&x.offsetParent);
    if(!b) return 'NONE'; b.click(); return 'clicked:'+b.textContent.trim();
  })()`));
  await sleep(1500);
  await c.shot('tests/screenshots/review-words-1440.png');
  console.log('after:', await c.ev(`document.body.innerText.slice(0,400)`));
  // achievements view
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*(TL|Test)/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(500);
  console.log('menu:', await c.ev(`[...document.querySelectorAll('button,a')].filter(b=>b.offsetParent&&/achieve|profile|history|setting/i.test(b.textContent)).map(b=>b.textContent.trim())`));
} finally { proc.kill('SIGKILL'); }
