import { launch, connect, clickText, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  await c.ev(clickText('Writing'));
  await sleep(1200);
  console.log(await c.ev(`(() => {
    const t=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&/Urban Population in Five/i.test(e.textContent));
    let el=t, btn=null;
    while(el && !btn){ btn=[...el.querySelectorAll('button')].find(x=>/^\\s*practice\\s*$/i.test(x.textContent)); el=el.parentElement; }
    if(!btn) return 'NO_PRACTICE'; btn.click(); return 'clicked';
  })()`));
  await sleep(800);
  console.log(await c.ev(`(() => {
    const b=[...document.querySelectorAll('button')].find(x=>/untimed/i.test(x.textContent)&&x.offsetParent);
    if(!b) return 'NO_MODAL'; b.click(); return 'ok';
  })()`));
  await sleep(1200);
  console.log('essay restored:', await c.ev(`(document.querySelector('textarea')||{}).value`));
  await c.shot('tests/screenshots/draft-restored-1440.png');
} finally { proc.kill('SIGKILL'); }
