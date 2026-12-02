// Minimal CDP driver for headless Chromium. Node >=22 (global WebSocket).
// Usage: const proc = await launch(); const c = await connect(url, proc);
import { spawn } from 'node:child_process';
import http from 'node:http';

let PORT = 0;

export async function launch(profile = '/tmp/ielts-e2e-profile') {
  PORT = 9333 + Math.floor(Math.random() * 500);
  const proc = spawn('chromium', [
    '--headless', `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    '--force-color-profile=srgb', '--hide-scrollbars',
    '--no-first-run', '--disable-extensions', '--mute-audio',
    'about:blank',
  ], { stdio: 'ignore' });
  process.on('exit', () => { try { proc.kill('SIGKILL'); } catch {} });
  for (let i = 0; i < 60; i++) {
    try { await getJson('/json/version'); return proc; }
    catch { await sleep(250); }
  }
  throw new Error('chromium did not open debug port');
}

function getJson(path) {
  return new Promise((res, rej) => {
    http.get({ host: '127.0.0.1', port: PORT, path }, (r) => {
      let d = ''; r.on('data', (c) => d += c); r.on('end', () => {
        try { res(JSON.parse(d)); } catch (e) { rej(e); }
      });
    }).on('error', rej);
  });
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function connect(url) {
  let target;
  for (let i = 0; i < 40; i++) {
    const list = await getJson('/json/list');
    target = list.find((t) => t.type === 'page');
    if (target) break;
    await sleep(250);
  }
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    else if (msg.method === 'Page.javascriptDialogOpening') {
      send('Page.handleJavaScriptDialog', { accept: true }).catch(() => {});
      events.push(msg);
    }
    else if (msg.method) events.push(msg);
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const mid = ++id; pending.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params }));
    setTimeout(() => { if (pending.has(mid)) { pending.delete(mid); rej(new Error('timeout ' + method)); } }, 30000);
  });

  const ev = async (expr, awaitPromise = false) => {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise, returnByValue: true });
    if (r.result?.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails).slice(0, 800));
    return r.result?.result?.value;
  };

  const shot = async (path) => {
    const r = await send('Page.captureScreenshot', { format: 'png' });
    const { writeFileSync } = await import('node:fs');
    writeFileSync(path, Buffer.from(r.result.data, 'base64'));
    console.log('shot ->', path);
  };

  const viewport = async (w, h) => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 500 });
  };

  const consoleErrors = () => events
    .filter((e) => e.method === 'Runtime.exceptionThrown' ||
      (e.method === 'Runtime.consoleAPICalled' && e.params.type === 'error'))
    .map((e) => JSON.stringify(e.params).slice(0, 500));

  await send('Page.enable'); await send('Runtime.enable');
  if (url) { await send('Page.navigate', { url }); await sleep(2500); }

  // Poll an expression until truthy (returns last value).
  const waitFor = async (expr, timeout = 15000, step = 400) => {
    const t0 = Date.now();
    let v;
    while (Date.now() - t0 < timeout) {
      v = await ev(expr);
      if (v) return v;
      await sleep(step);
    }
    return v;
  };

  const close = async () => {
    try { await send('Browser.close'); } catch {}
    await sleep(500);
  };

  return { send, ev, shot, viewport, ws, events, consoleErrors, waitFor, close };
}

// Click a DOM element by CSS selector.
export const clickSel = (sel) =>
  `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return 'MISSING:' + ${JSON.stringify(sel)}; el.scrollIntoView({block:'center'}); el.click(); return 'ok'; })()`;

// Click an element (default button) whose text matches.
export const clickText = (text, tag = 'button') =>
  `(() => { const els = [...document.querySelectorAll('${tag}')]; const el = els.find(e => e.textContent.trim().toLowerCase().includes(${JSON.stringify(text.toLowerCase())})); if (!el) return 'MISSING:' + ${JSON.stringify(text)}; el.scrollIntoView({block:'center'}); el.click(); return 'ok'; })()`;
