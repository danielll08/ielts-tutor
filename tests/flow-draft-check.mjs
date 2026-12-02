import { launch, connect, clickText, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  await c.ev(clickText('Writing'));
  await sleep(1200);
  console.log(await c.ev(`(() => {
    const cards = [...document.querySelectorAll('article, [class*="card"], [class*="rounded"]')].filter(el=>/Urban Population/i.test(el.textContent));
    const card = cards[cards.length-1];
    if (!card) return 'NO_CARD';
    return { text: card.innerText.slice(0,400), btns: [...card.querySelectorAll('button')].map(b=>b.textContent.trim()) };
  })()`));
  // history view via dashboard
  await c.ev(clickText('Overview'));
  await sleep(1000);
  console.log('hist link:', await c.ev(`(() => {
    const b=[...document.querySelectorAll('button,a')].find(x=>/practice history|view records|history/i.test(x.textContent)&&x.offsetParent);
    if(!b) return 'NONE'; b.click(); return 'ok:'+b.textContent.trim();
  })()`));
  await sleep(1200);
  await c.shot('tests/screenshots/history-view-1440.png');
  console.log('view:', await c.ev(`document.body.innerText.slice(0,500)`));
} finally { proc.kill('SIGKILL'); }
