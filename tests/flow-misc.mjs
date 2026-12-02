// Flow 15: pause/reset timer, "Review words" results->vocab link, onboarding for fresh user, history detail.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  // fresh user: does onboarding appear?
  await c.ev(`localStorage.clear(); 'ok'`);
  await c.ev(`location.reload(); 'ok'`);
  await sleep(2500);
  await c.shot(SHOT + 'fresh-home-1440.png');
  console.log('fresh home:', await c.ev(`document.body.innerText.slice(0,400)`));
  const onboard = await c.ev(`(() => {
    const t = document.body.innerText;
    return { hasOnboard: /welcome|get started|bắt đầu|chọn|choose your|setup|set up/i.test(t), modal: !!document.querySelector('[role="dialog"]') };
  })()`);
  console.log('onboarding check:', onboard);

  // close any modal
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/skip|close|got it|bỏ qua|later/i.test(x.textContent)); if(b){b.click();return 'closed';} return 'none'; })()`);
  await sleep(500);

  // go into exam, pause timer
  await c.ev(clickText('Reading'));
  await c.waitFor(`document.body.innerText.includes('Find your next passage')`, 15000);
  await c.ev(`(() => { const b=[...document.querySelector('article').querySelectorAll('button')].find(x=>/take test/i.test(x.textContent)); b.click(); return 'ok'; })()`);
  await c.waitFor(`document.getElementById('reading-passage-text')`, 15000);
  await sleep(800);
  const t1 = await c.ev(`(() => { const el=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/^\\d{2}:\\d{2}$/.test(e.textContent.trim())); return el?el.textContent.trim():'NONE'; })()`);
  console.log('timer before:', t1);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/pause timer/i.test(x.getAttribute('title')||'')); if(b){b.click();return 'paused';} return 'NO_PAUSE'; })()`);
  await sleep(2500);
  const t2 = await c.ev(`(() => { const el=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/^\\d{2}:\\d{2}$/.test(e.textContent.trim())); return el?el.textContent.trim():'NONE'; })()`);
  console.log('timer after pause+2.5s:', t2);
  await c.shot(SHOT + 'timer-paused-1440.png');
  // resume + reset
  console.log('resume:', await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/resume|play|pause timer/i.test(x.getAttribute('title')||'')); if(b){b.click();return b.getAttribute('title');} return 'NO'; })()`));
  await sleep(500);
  console.log('reset:', await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/reset timer/i.test(x.getAttribute('title')||'')); if(b){b.click();return 'reset';} return 'NO'; })()`));
  await sleep(600);
  const t3 = await c.ev(`(() => { const el=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/^\\d{2}:\\d{2}$/.test(e.textContent.trim())); return el?el.textContent.trim():'NONE'; })()`);
  console.log('timer after reset:', t3);
} finally { proc.kill('SIGKILL'); }
