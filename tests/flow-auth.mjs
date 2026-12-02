// Flow 16: sign up -> onboarding wizard -> profile populated; sign out.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  await c.ev(`location.reload(); 'ok'`);
  await sleep(2000);
  // open sign in -> switch to sign up
  console.log('signin btn:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /^\\s*sign in\\s*$/i.test(x.textContent));
    if (!b) return 'NO'; b.click(); return 'ok';
  })()`));
  await sleep(800);
  await c.shot(SHOT + 'auth-modal-1440.png');
  console.log('auth UI:', await c.ev(`(() => {
    const d = document.querySelector('[role="dialog"], [class*="modal"], .fixed.inset-0');
    return d ? d.innerText.slice(0, 500) : 'NO_MODAL';
  })()`));
  // switch to create account
  console.log('to signup:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button, a')].find(x => /create|sign up|đăng ký|register/i.test(x.textContent));
    if (!b) return 'NO'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(600);
  // fill form
  console.log('fill:', await c.ev(`(() => {
    const ins = [...document.querySelectorAll('input')].filter(i => i.offsetParent);
    const set = (el, v) => { Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(el, v); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true})); };
    const names = ins.map(i => (i.type + '|' + (i.name||'') + '|' + (i.placeholder||'')));
    for (const i of ins) {
      if (/password/i.test(i.type)) set(i, 'password123');
      else if (/email/i.test(i.type + (i.name||''))) set(i, 'learner@test.dev');
      else if (i.type === 'text' || i.type === '') set(i, 'Test Learner');
    }
    return names;
  })()`));
  await sleep(400);
  console.log('submit:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button[type="submit"], form button')].find(x => /create account|sign up|đăng ký/i.test(x.textContent) && !x.disabled && x.offsetParent)
      || [...document.querySelectorAll('button')].filter(x => /create account|sign up|đăng ký/i.test(x.textContent) && !x.disabled && x.offsetParent).pop();
    if (!b) return 'NO'; b.click(); return 'ok:' + b.textContent.trim();
  })()`));
  await sleep(1500);
  await c.shot(SHOT + 'after-signup-1440.png');
  console.log('post-signup body:', await c.ev(`document.body.innerText.slice(0, 500)`));
  // onboarding wizard?
  for (let step = 0; step < 6; step++) {
    const s = await c.ev(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      if (!dlg) return null;
      return { text: dlg.innerText.slice(0,300), btns: [...dlg.querySelectorAll('button')].map(b=>b.textContent.trim()).slice(0,8) };
    })()`);
    if (!s) { console.log(`step ${step}: no dialog`); break; }
    console.log(`step ${step}:`, JSON.stringify(s).slice(0, 400));
    await c.shot(SHOT + `onboard-${step}-1440.png`);
    // click primary action (Continue/Next/Finish) or pick first option
    const act = await c.ev(`(() => {
      const dlg = document.querySelector('[role="dialog"]');
      const prim = [...dlg.querySelectorAll('button')].find(b=>/continue|next|finish|done|tiếp|hoàn/i.test(b.textContent) && !b.disabled);
      if (prim) { prim.click(); return 'primary:' + prim.textContent.trim(); }
      const opt = [...dlg.querySelectorAll('button')].find(b=>!b.disabled && !/skip|close|back/i.test(b.textContent));
      if (opt) { opt.click(); return 'opt:' + opt.textContent.trim(); }
      return 'none';
    })()`);
    console.log('  act:', act);
    await sleep(700);
  }
  console.log('user state:', await c.ev(`Object.keys(localStorage).filter(k=>/auth|user|profile/i.test(k)).map(k=>k+':'+(localStorage.getItem(k)||'').slice(0,120))`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
