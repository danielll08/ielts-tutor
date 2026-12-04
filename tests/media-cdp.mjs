import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

async function until(action, description, timeout = 8000) {
  const end = Date.now() + timeout;
  while (Date.now() < end) {
    const result = await action();
    if (result) return result;
    await delay(100);
  }
  throw new Error(`Timed out waiting for ${description}`);
}

export async function withBrowser(width, run) {
  const profile = await mkdtemp(join(tmpdir(), 'ielts-media-test-'));
  const browser = spawn(process.env.CHROMIUM || 'chromium', [
    '--headless', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--force-color-profile=srgb', '--no-first-run', '--mute-audio',
    '--use-fake-device-for-media-stream', 'about:blank',
  ], { stdio: 'ignore' });
  const exited = once(browser, 'exit').catch(() => {});
  let socket;
  try {
    const port = await until(async () => {
      const content = await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '');
      return content.split('\n')[0];
    }, 'Chromium debug port');
    const [target] = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json())
      .filter(({ type }) => type === 'page');
    socket = new WebSocket(target.webSocketDebuggerUrl);
    await once(socket, 'open');
    const pending = new Map();
    const errors = [];
    let nextId = 0;
    socket.addEventListener('message', ({ data }) => {
      const { id, method, result, error, params } = JSON.parse(data);
      if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails);
      if (method === 'Runtime.consoleAPICalled' && params.type === 'error') {
        errors.push({
          type: 'console.error',
          text: (params.args ?? []).map(({ value, description }) => value ?? description ?? '').join(' '),
        });
      }
      if (method === 'Log.entryAdded' && params.entry.level === 'error') {
        errors.push({ type: 'browser log', text: params.entry.text, url: params.entry.url });
      }
      if (!pending.has(id)) return;
      const callback = pending.get(id);
      pending.delete(id);
      callback(error, result);
    });
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`CDP timeout: ${method}`));
      }, 10000);
      pending.set(id, (error, result) => {
        clearTimeout(timer);
        if (error) reject(new Error(`${method}: ${error.message}`));
        else resolve(result);
      });
      socket.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression, userGesture = false) => {
      const { result, exceptionDetails } = await send('Runtime.evaluate', {
        expression, awaitPromise: true, returnByValue: true, userGesture,
      });
      if (exceptionDetails) throw new Error(result.description || exceptionDetails.text);
      return result.value;
    };
    const waitFor = (expression, description, timeout) => until(() => evaluate(expression), description, timeout);
    const click = async (element, description) => {
      const locate = `(() => {
        const target = ${element};
        if (!target || target.disabled || !target.getClientRects().length) return null;
        target.scrollIntoView({ behavior: 'instant', block: 'center', inline: 'center' });
        const { x, y, width, height } = target.getBoundingClientRect();
        const point = { x: x + width / 2, y: y + height / 2 };
        return target.contains(document.elementFromPoint(point.x, point.y)) ? point : null;
      })()`;
      let point = await waitFor(locate, description);
      if (width <= 390) {
        await delay(100);
        point = await waitFor(locate, description);
      }
      if (width <= 390) {
        await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
        await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      } else {
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point });
      }
    };
    const key = async (key, code, keyCode) => {
      const properties = { key, code, windowsVirtualKeyCode: keyCode };
      await send('Input.dispatchKeyEvent', { type: 'keyDown', ...properties });
      await send('Input.dispatchKeyEvent', { type: 'keyUp', ...properties });
    };
    const screenshot = async (path) => {
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      await writeFile(path, Buffer.from(data, 'base64'));
    };
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Log.enable');
    await send('Emulation.setDeviceMetricsOverride', {
      width, height: width <= 390 ? 844 : 900, deviceScaleFactor: 1, mobile: width <= 390,
    });
    if (width <= 390) await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
    await run({ send, evaluate, waitFor, click, key, screenshot, errors });
  } finally {
    socket?.close();
    browser.kill();
    await exited;
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
}
