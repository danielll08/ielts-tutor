import { launch, connect, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*(TL|Test)/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(500);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button,a')].find(x=>/achievements/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(1200);
  await c.shot('tests/screenshots/achievements-1440.png');
  console.log('ach:', await c.ev(`document.body.innerText.slice(0,700)`));
  // settings
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*(TL|Test)/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(400);
  await c.ev(`(() => { const b=[...document.querySelectorAll('button,a')].find(x=>/settings/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'NO'; })()`);
  await sleep(900);
  await c.shot('tests/screenshots/settings-1440.png');
  console.log('settings:', await c.ev(`document.body.innerText.slice(0,500)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
