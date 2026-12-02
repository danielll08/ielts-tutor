// Flow 17: finish onboarding -> verify profile; sign out; sign back in.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  // user still signed in from previous run (shared profile)
  console.log('user:', await c.ev(`(JSON.parse(localStorage.getItem('ielts_users')||'[]')).map(u=>u.name+':'+u.profile?.onboarded)`));
  console.log('session:', await c.ev(`localStorage.getItem('ielts_current_user') || localStorage.getItem('ielts_session')`));
  // finish onboarding if dialog open
  await c.ev(`location.reload(); 'ok'`);
  await sleep(2000);
  const dlg0 = await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); return d?d.innerText.slice(0,200):null; })()`);
  console.log('dialog on load:', dlg0);
  if (dlg0) {
    // finish: pick Both + start
    await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); const b=[...d.querySelectorAll('button')].find(x=>/both/i.test(x.textContent)); if(b) b.click(); return 'ok'; })()`);
    await sleep(400);
    console.log('start:', await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); const b=[...d.querySelectorAll('button')].find(x=>/start practising|finish|done/i.test(x.textContent)); if(b){b.click();return 'ok';} return 'NO'; })()`));
    await sleep(1000);
  }
  await c.shot(SHOT + 'post-onboard-1440.png');
  console.log('profile:', await c.ev(`(JSON.parse(localStorage.getItem('ielts_users')||'[]')).map(u=>JSON.stringify(u.profile))`));
  console.log('home:', await c.ev(`document.body.innerText.slice(0,300)`));
  // sign out via profile menu (avatar TL)
  console.log('avatar:', await c.ev(`(() => {
    const b = [...document.querySelectorAll('button')].find(x => /^\\s*(TL|Test)/i.test(x.textContent) && x.offsetParent);
    if (!b) return 'NO'; b.click(); return 'ok:' + b.textContent.trim().slice(0,40);
  })()`));
  await sleep(600);
  await c.shot(SHOT + 'user-menu-1440.png');
  console.log('menu:', await c.ev(`(() => { return [...document.querySelectorAll('button, a')].filter(b=>b.offsetParent && /sign out|profile|settings|đăng xuất/i.test(b.textContent)).map(b=>b.textContent.trim()); })()`));
  console.log('signout:', await c.ev(`(() => { const b=[...document.querySelectorAll('button, a')].find(x=>/sign out|đăng xuất/i.test(x.textContent) && x.offsetParent); if(!b) return 'NO'; b.click(); return 'ok'; })()`));
  await sleep(1000);
  console.log('after signout:', await c.ev(`document.body.innerText.slice(0,150)`));
  // sign back in
  await c.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>/^\\s*sign in\\s*$/i.test(x.textContent)); if(b) b.click(); return 'ok'; })()`);
  await sleep(700);
  await c.ev(`(() => {
    const ins=[...document.querySelectorAll('input')].filter(i=>i.offsetParent);
    const set=(el,v)=>{Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype,'value').set.call(el,v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};
    for(const i of ins){ if(/password/i.test(i.type)) set(i,'password123'); else if(/email/i.test(i.type)) set(i,'learner@test.dev'); }
    return 'ok';
  })()`);
  await sleep(300);
  console.log('signin submit:', await c.ev(`(() => {
    const b=[...document.querySelectorAll('button[type="submit"], form button')].find(x=>/sign in|đăng nhập/i.test(x.textContent) && !x.disabled && x.offsetParent) || [...document.querySelectorAll('button')].filter(x=>/sign in/i.test(x.textContent)&&x.offsetParent).pop();
    if(!b) return 'NO'; b.click(); return 'ok';
  })()`));
  await sleep(1500);
  console.log('after signin:', await c.ev(`document.body.innerText.slice(0,200)`));
  // wrong password attempt
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
