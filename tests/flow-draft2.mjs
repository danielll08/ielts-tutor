import { launch, connect, clickText, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  console.log('draft:', await c.ev(`localStorage.getItem('ielts_writing_drafts')`));
  await c.ev(clickText('Writing'));
  await sleep(1200);
  console.log('urban card:', await c.ev(`(() => {
    const all = [...document.querySelectorAll('*')].filter(e=>e.children.length===0 && /Urban Population in Five/i.test(e.textContent));
    const t = all[0]; if(!t) return 'NO_TITLE';
    const card = t.closest('article') || t.closest('div[class*="rounded"], div[class*="card"], a');
    if (!card) return 'NO_CARD';
    return { text: card.innerText.slice(0,500), btns: [...card.querySelectorAll('button')].map(b=>(b.textContent||'').trim()).filter(Boolean) };
  })()`));
  await c.shot('tests/screenshots/urban-card-1440.png');
} finally { proc.kill('SIGKILL'); }
