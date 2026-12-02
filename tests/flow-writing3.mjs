// Flow 7c: open a Task 2 topic via aria-label -> untimed -> type -> submit errors.
import { launch, connect, clickText, sleep } from './cdp.mjs';

const SHOT = 'tests/screenshots/';
const proc = await launch();

const typeEssay = (text) => `(() => {
  const ta = document.querySelector('textarea');
  if (!ta) return 'NO_TEXTAREA';
  const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
  setter.call(ta, ${JSON.stringify(text)});
  ta.dispatchEvent(new Event('input', { bubbles: true }));
  return 'ok:' + ta.value.length;
})()`;

try {
  const c = await connect('http://localhost:3114/');
  await c.viewport(1440, 900);
  await sleep(1200);
  await c.ev(`localStorage.clear(); 'ok'`);
  await c.ev(clickText('Writing'));
  await c.waitFor(`document.body.innerText.includes('Choose your writing challenge')`, 15000);

  console.log('open topic:', await c.ev(`(() => {
    const b = document.querySelector('button[aria-label^="Choose "]');
    if (!b) return 'MISS:' + [...document.querySelectorAll('button[aria-label]')].map(x=>x.getAttribute('aria-label')).slice(0,10).join('|');
    b.scrollIntoView({block:'center'}); b.click(); return 'ok:' + b.getAttribute('aria-label');
  })()`));
  await sleep(900);
  console.log('untimed:', await c.ev(clickText('Untimed Practice')));
  await sleep(1600);
  console.log('editor:', await c.ev(`(() => ({
    ta: !!document.querySelector('textarea'),
    wc: document.body.innerText.match(/\\d+\\s*\\/\\s*\\d+\\s*words?|word count|words written/gi)?.slice(0, 4),
  }))()`));
  await c.shot(SHOT + 'writing-editor2-1440.png');

  // submit empty
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^submit/i.test(x.textContent.trim())); if (b) b.click(); return 'ok'; })()`);
  await sleep(600);
  console.log('err-empty:', await c.ev(`[...document.querySelectorAll('main div')].map(e => e.textContent.trim()).find(t => /write your essay/i.test(t))?.slice(0, 160)`));

  // short essay
  console.log('short:', await c.ev(typeEssay('Too short to be evaluated properly.')));
  await sleep(600);
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^submit/i.test(x.textContent.trim())); if (b) b.click(); return 'ok'; })()`);
  await sleep(600);
  console.log('err-short:', await c.ev(`document.body.innerText.match(/only \\d+ words?[^.]*/)?.[0]?.slice(0, 200)`));

  // autosave
  await sleep(700);
  console.log('draft:', await c.ev(`localStorage.getItem('ielts_writing_drafts')`));

  // full essay -> submit without key
  const essay = 'In recent years, the question of whether artificial intelligence benefits society has become increasingly debated. Some argue it creates opportunity while others fear unfairness at work. '.repeat(6);
  console.log('long:', await c.ev(typeEssay(essay)));
  await sleep(600);
  await c.ev(`(() => { const b = [...document.querySelectorAll('button')].find(x => /^submit/i.test(x.textContent.trim())); if (b) b.click(); return 'ok'; })()`);
  await sleep(5000);
  await c.shot(SHOT + 'writing-nokey-1440.png');
  console.log('err-nokey:', await c.ev(`[...document.querySelectorAll('main div')].map(e => e.textContent.trim()).find(t => /api key|failed|error/i.test(t))?.slice(0, 250)`));
  console.log('errors:', (await c.consoleErrors()).slice(0,5));
} finally { proc.kill('SIGKILL'); }
