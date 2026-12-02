import { launch, connect, sleep } from './cdp.mjs';
const proc = await launch();
try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1500);
  // sign out first if signed in
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*(TL|Test)/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'ok';} return 'guest'; })()`);
  await sleep(400);
  const so = await c.ev(`(() => { const b=[...document.querySelectorAll('button,a')].find(x=>/sign out/i.test(x.textContent)&&x.offsetParent); if(b){b.click();return 'out';} return 'was-guest'; })()`);
  await sleep(800);
  // wrong-password sign in
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*sign in\\s*$/i.test(x.textContent)); if(b) b.click(); return 'ok'; })()`);
  await sleep(700);
  await c.ev(`(() => {
    const ins=[...document.querySelectorAll('input')].filter(i=>i.offsetParent);
    const set=(el,v)=>{Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
    for(const i of ins){ if(/password/i.test(i.type)) set(i,'WRONGpass999'); else if(/email/i.test(i.type)) set(i,'learner@test.dev'); }
    return 'ok';
  })()`);
  await c.ev(`(() => {
    const b=[...document.querySelectorAll('button[type="submit"], form button')].find(x=>/sign in/i.test(x.textContent)&&!x.disabled&&x.offsetParent);
    if(b){b.click();return 'ok';} return 'NO';
  })()`);
  await sleep(1200);
  const dlgText = await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); return d?d.innerText.slice(0,400):'closed'; })()`);
  console.log('wrong-pw result:', dlgText);
  await c.shot('tests/screenshots/wrong-pw-1440.png');
  // close modal, test Ctrl+K dictionary
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.getAttribute('aria-label')==='Close'||/^\\s*[×✕x]\\s*$/i.test(x.textContent)&&x.offsetParent); if(b) b.click(); return 'ok'; })()`);
  await sleep(400);
  await c.ev(`document.dispatchEvent(new KeyboardEvent('keydown',{key:'k',ctrlKey:true,bubbles:true})); 'ok'`);
  await sleep(800);
  console.log('dict after ctrl-k:', await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); return d?d.innerText.slice(0,250):'NO_DIALOG'; })()`));
  await c.shot('tests/screenshots/dict-ctrlk-1440.png');
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
