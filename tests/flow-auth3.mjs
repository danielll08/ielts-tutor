// Flow 18: complete the onboarding wizard fully -> verify profile saved.
import { launch, connect, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await c.ev(`location.reload(); 'ok'`);
  await sleep(3000);
  const steps = [
    { pick: /^7\.0$/, primary: /continue/i },
    { pick: /intermediate/i, primary: /continue/i },
    { pick: /both/i, primary: /start practising|finish|done/i },
  ];
  for (let s = 0; s < steps.length; s++) {
    const dlg = await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); return d?d.innerText.slice(0,120):null; })()`);
    console.log(`step ${s}:`, dlg && dlg.split('\\n')[0]);
    if (!dlg) break;
    console.log(' pick:', await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); const b=[...d.querySelectorAll('button')].find(x=>${steps[s].pick}.test(x.textContent)); if(b){b.click();return b.textContent.trim().slice(0,40);} return 'NO'; })()`));
    await sleep(400);
    console.log(' next:', await c.ev(`(() => { const d=document.querySelector('[role="dialog"]'); if(!d) return 'closed'; const b=[...d.querySelectorAll('button')].find(x=>${steps[s].primary}.test(x.textContent)); if(b){b.click();return 'ok';} return 'NO'; })()`));
    await sleep(700);
  }
  await sleep(800);
  console.log('profile:', await c.ev(`(JSON.parse(localStorage.getItem('ielts_users')||'[]')).map(u=>JSON.stringify(u.profile))`));
  await c.shot(SHOT + 'onboarded-home-1440.png');
  console.log('home:', await c.ev(`document.body.innerText.slice(0,350)`));
} finally { proc.kill('SIGKILL'); }
