import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { withBrowser } from './media-cdp.mjs';

const [base, evidence, ...selectedWidths] = process.argv.slice(2);
if (!base || !evidence) throw new Error('Usage: node tests/media-practice.mjs <candidate URL> <evidence directory> [widths]');
const directory = resolve(evidence);
await mkdir(directory, { recursive: true });
const widths = selectedWidths.length ? selectedWidths.map(Number) : [1440, 390];
const failures = [];
const groupTypes = [
  'Form completion', 'Multiple choice', 'Matching', 'Map labelling', 'Diagram labelling', 'Sentence completion',
];
const selector = (value) => `document.querySelector(${JSON.stringify(value)})`;
const elements = (value) => `[...document.querySelectorAll(${JSON.stringify(value)})]`;
const button = (label, within = 'button') =>
  `${elements(within)}.find(node => node.textContent.trim() === ${JSON.stringify(label)} && node.getClientRects().length)`;
const quoted = JSON.stringify;

for (const width of widths) {
  await withBrowser(width, async (cdp) => {
    const { evaluate, waitFor, send, click, key } = cdp;
    const go = async (path, ready) => {
      const url = new URL(path, base).href;
      await send('Page.navigate', { url });
      await waitFor(`location.href === ${quoted(url)} && !!${selector(ready)}`, `${path} ${ready}`, 20000);
    };
    const shot = (name) => cdp.screenshot(resolve(directory, `${width}-${name}.png`));
    const shotAt = async (name, target, block = 'start') => {
      await waitFor(`!!${selector(target)}`, target);
      await evaluate(`${selector(target)}.scrollIntoView({ behavior: 'instant', block: ${quoted(block)} })`);
      await shot(name);
    };
    const step = async (name, run) => {
      try {
        await run();
        console.log(`PASS ${width} ${name}`);
      } catch (error) {
        console.error(`FAIL ${width} ${name}: ${error.message}`);
        failures.push({ width, name, message: error.message });
        await shot(`${name}-failure`).catch(console.error);
      }
    };
    const layout = async (name, controlSelector) => {
      const hasControl = await evaluate(`!!${selector(controlSelector)}`);
      assert.ok(hasControl, `Missing control for layout measurement: ${controlSelector}`);
      await shot(name);
      const observed = await evaluate(`(() => {
        const control = ${selector(controlSelector)};
        const rect = control?.getBoundingClientRect();
        const main = document.querySelector('main');
        const heading = document.querySelector('h1');
        const tokens = getComputedStyle(document.documentElement);
        return {
          overflow: document.documentElement.scrollWidth - innerWidth,
          surface: getComputedStyle(main || document.body).backgroundColor,
          bodySurface: getComputedStyle(document.body).backgroundColor,
          text: getComputedStyle(main || document.body).color,
          heading: heading && getComputedStyle(heading).color,
          accentToken: tokens.getPropertyValue('--ui-accent').trim(),
          control: control && { width: rect.width, height: rect.height, background: getComputedStyle(control).backgroundColor, color: getComputedStyle(control).color },
        };
      })()`);
      console.log(`LAYOUT ${width} ${name}: ${JSON.stringify(observed)}`);
      if (observed.overflow > 1) {
        const message = `${observed.overflow}px page overflow`;
        failures.push({ width, name, message });
        console.error(`FAIL ${width} ${name}: ${message}`);
      }
      if (width <= 390 && observed.control && ['listening-room', 'listening-results', 'speaking-session', 'speaking-review', 'speaking-preparation', 'pricing'].includes(name)) {
        const { width: controlWidth, height: controlHeight } = observed.control;
        if (controlWidth < 44 || controlHeight < 44) {
          const message = `Primary tap target is ${controlWidth} × ${controlHeight}px (DESIGN.md minimum: 44 × 44px)`;
          failures.push({ width, name, message });
          console.error(`FAIL ${width} ${name}: ${message}`);
        }
      }
    };
    const play = async (audio = 'audio') => {
      await waitFor(`${selector(audio)}?.readyState >= 1`, `${audio} metadata`, 12000);
      const duration = await evaluate(`${selector(audio)}.duration`);
      assert.ok(duration > 0, `${audio} duration ${duration}`);
      await evaluate(`${selector(audio)}.play().then(() => true)`, true);
      await waitFor(`${selector(audio)}.currentTime > 0 && !${selector(audio)}.paused`, `${audio} playback`);
      return duration;
    };
    await send('Page.addScriptToEvaluateOnNewDocument', {
      source: `window.testTimeOffset = 0;
        const realNow = Date.now;
        const realPerformanceNow = performance.now.bind(performance);
        Date.now = () => realNow() + window.testTimeOffset;
        performance.now = () => realPerformanceNow() + window.testTimeOffset;
        window.SpeechRecognition = undefined;
        window.webkitSpeechRecognition = undefined;`,
    });
    let tests = [];
    await step('listening-library', async () => {
      await go('/listening', '.listen-library');
      assert.equal(await evaluate('innerWidth'), width, 'CSS viewport width');
      await key('Tab', 'Tab', 9);
      assert.ok(await evaluate('document.activeElement.matches("a:focus-visible, button:focus-visible")'), 'Keyboard enters visible navigation');
      tests = await evaluate(`${elements('.listen-test-card')}.map(node => node.getAttribute('href'))`);
      assert.ok(new Set(tests).size >= 4, `Expected four distinct Listening tests, found ${tests.length}`);
      await layout('listening-library', '.listen-test-card');
    });
    if (process.env.EMPTY_LISTENING_URL) {
      await step('listening-empty', async () => {
        const url = new URL('/listening', process.env.EMPTY_LISTENING_URL).href;
        await send('Page.navigate', { url });
        await waitFor(`location.href === ${quoted(url)} && !!${selector('.listen-empty')}`, 'empty Listening library');
        assert.equal(await evaluate(`${elements('.listen-test-card')}.length`), 0);
        await layout('listening-empty', '.listen-empty a');
      });
    }
    const types = new Set();
    for (const [index, path] of tests.entries()) {
      await step(`listening-test-${index + 1}`, async () => {
        await go(path, '.listen-room');
        await waitFor(`Number(${selector('[role=timer]')}.dateTime.match(/\\d+/)[0]) < 2400`, 'Listening countdown');
        if (!index) {
          const panes = await evaluate(`${elements('.listen-pane')}.map(node => ({ top: node.getBoundingClientRect().top, x: node.getBoundingClientRect().x, overflow: getComputedStyle(node).overflowY }))`);
          if (width === 1440) {
            assert.ok(Math.abs(panes[0].top - panes[1].top) < 2 && panes[1].x > panes[0].x, 'Desktop split panes');
            assert.ok(panes.every(pane => /auto|scroll/.test(pane.overflow)), 'Independent pane scrolling');
          } else {
            assert.ok(panes[1].top > panes[0].top, 'Mobile audio appears before questions');
          }
          await layout('listening-room', '.listen-submit');
        }
        const numbers = [];
        const answered = [];
        for (let part = 1; part <= 4; part += 1) {
          if (part > 1) await click(selector(`[aria-label^="Part ${part},"]`), `part ${part}`);
          await waitFor(`${selector('#listen-question-title')}?.textContent.includes('Part ${part} questions')`, `Part ${part} questions`);
          const duration = await play();
          console.log(`MEDIA ${width} ${path} part ${part}: ${duration.toFixed(1)}s`);
          if (part === 4 && await evaluate(`!!${selector('.listen-diagram img')}`)) {
            await waitFor(`${selector('.listen-diagram img')}.complete && ${selector('.listen-diagram img')}.naturalWidth > 0`, 'Part 4 diagram image');
            await waitFor(`!${selector('audio')}.paused && ${selector('audio')}.currentTime > 0`, 'Part 4 recording playing');
            await shotAt('listening-part4-diagram-playing', '.listen-diagram', 'center');
          }
          const positions = await evaluate(`${elements('.listen-question')}.map(node => Number(node.id.split('-').at(-1)))`);
          assert.equal(positions.length, 10);
          numbers.push(...positions);
          const groups = await evaluate(`${elements('.listen-group')}.map(group => ({ type: group.querySelector('h3').textContent, id: group.querySelector('.listen-question').id }))`);
          for (const group of groups) {
            const first = !types.has(group.type);
            types.add(group.type);
            if (first || (!index && group.id === groups[0].id)) {
              const text = path === '/listening/weekend-library' && group.id === 'listening-question-1'
                ? '  MISTRY  '
                : 'test attempt';
              await answer(group.id, group.type, text);
            } else {
              continue;
            }
            answered.push(Number(group.id.split('-').at(-1)));
          }
          const last = positions.at(-1);
          await click(selector(`[aria-label^="Question ${last},"]`), `jump to question ${last}`);
          await waitFor(`document.activeElement.id === 'listening-question-${last}'`, `Question ${last} focus`);
          await waitFor(`(() => {
            const node = ${selector(`#listening-question-${last}`)};
            const rect = node.getBoundingClientRect();
            const x = rect.left + 4, y = rect.top + 4;
            return node.contains(document.elementFromPoint(x, y));
          })()`, `Question ${last} jump visibility`);
          if (width <= 390 && !index && part === 1) {
            await click(selector('.listen-audio-jump'), 'jump back to audio on mobile');
            await waitFor(`document.activeElement.id === 'listen-audio-title'`, 'audio jump focus');
          }
          const images = await evaluate(`${elements('.listen-diagram img')}.map(img => ({ alt: img.alt, loaded: img.complete && img.naturalWidth > 0 }))`);
          assert.ok(images.every(img => img.alt && img.loaded), `Missing diagram ${JSON.stringify(images)}`);
        }
        assert.deepEqual(numbers, Array.from({ length: 40 }, (_, index) => index + 1));
        await click(selector('[aria-label^="Part 1,"]'), 'return to part 1');
        if (answered.includes(1)) {
          assert.ok(await evaluate(`!!${selector('[aria-label="Question 1, answered"]')}`), 'Answer survives part switch');
        }
        if (index === 1) {
          await evaluate('window.testTimeOffset = 2400000');
          await waitFor(`!!${selector('.listen-score')} && /time ended/i.test(${selector('.listen-score')}.innerText)`, 'Listening timer auto-submit');
          await waitFor(`document.activeElement.id === 'listening-result'`, 'results focus');
          await shot('listening-expired');
          return;
        }
        await click(button('Submit test'), 'submit test');
        await waitFor('!!document.querySelector("dialog[open]")', 'submit confirmation');
        assert.equal(await evaluate('document.activeElement.textContent.trim()'), 'Keep practising');
        if (!index) await shot('listening-submit-confirmation');
        await key('Escape', 'Escape', 27);
        await waitFor('!document.querySelector("dialog[open]")', 'escape closes submit confirmation');
        await click(button('Submit test'), 'reopen submit confirmation');
        await click(button('Submit and grade'), 'grade test');
        await waitFor(`!!${selector('.listen-score')}`, 'Listening results');
        await waitFor(`document.activeElement.id === 'listening-result'`, 'results focus');
        const result = await evaluate(`${selector('.listen-score')}.innerText`);
        assert.match(result, /\d+\s*\/\s*40/);
        assert.match(result, /Estimated band\s+Below 4\.0/);
        const score = Number(result.match(/(\d+)\s*\/\s*40/)[1]);
        assert.ok(score <= answered.length, `Unexpected score ${score} for ${answered.length} answered questions`);
        if (path === '/listening/weekend-library') {
          assert.ok(score >= 1);
          assert.ok(await evaluate(`!!${selector('[aria-label="Question 1, correct"]')}`));
        }
        if (!index) await shot('listening-results-summary');
        const explanationDisclosure = '.listen-review details';
        if (await evaluate(`!!${selector(`${explanationDisclosure} summary`)}`)) {
          await click(selector(`${explanationDisclosure} summary`), 'open answer explanation');
          await waitFor(`${selector(explanationDisclosure)}?.open`, 'expanded answer explanation');
        }
        if (!index) await shotAt('listening-explanation', '.listen-review', 'center');
        await click(selector('.listen-transcript summary'), 'open transcript');
        assert.ok(await evaluate(`!!${selector('.listen-transcript[open] li')}`), 'Transcript contains recording lines');
        if (!index) await shotAt('listening-transcript', '.listen-transcript[open] li');
        assert.match(await evaluate(`${selector('.listen-review')}.innerText`), /Accepted answer/);
        if (!index) await layout('listening-results', '.listen-submit');
        await click(button('Practise again'), 'restart Listening');
        await waitFor(`!!${selector('[role=timer]')} && !${selector('.listen-score')}`, 'restart resets results');
        assert.match(await evaluate(`${selector('.listen-progress')}.textContent`), /^0\/40/);
      });
    }
    await step('listening-item-types', async () => {
      assert.deepEqual([...types].sort(), [...groupTypes].sort());
    });
    if (tests[0]) {
      await step('listening-exit-confirmation', async () => {
        await go(tests[0], '.listen-room');
        const input = selector('.listen-question input[type=text]');
        await click(input, 'first answer before exit');
        await send('Input.insertText', { text: 'unsaved answer' });
        await waitFor(
          `${input}?.value === 'unsaved answer' && ${selector('.listen-progress')}?.textContent.startsWith('1/40')`,
          'answer state before exit',
        );
        await click(selector('.listen-exam-back'), 'leave practice room');
        const dialog = selector('dialog[open]');
        await waitFor(`${dialog} && /leave|exit|thoát|rời/i.test(${dialog}.innerText)`, 'exit confirmation');
        await shot('listening-exit-confirmation');
        await key('Escape', 'Escape', 27);
        await waitFor(`!${dialog}`, 'cancel exit');
        assert.equal(await evaluate(`${input}.value`), 'unsaved answer');
        await click(selector('.listen-exam-back'), 'reopen exit confirmation');
        const confirm = `[...${dialog}.querySelectorAll('a, button')].find(node => /^(leave|exit|thoát|rời)/i.test(node.textContent.trim()))`;
        await click(confirm, 'confirm exit');
        await waitFor('location.pathname === "/listening"', 'return to the Listening library');
      });
    }

    let topics = [];
    await step('speaking-library', async () => {
      await go('/speaking', '.sp-topic-list');
      topics = await evaluate(`${elements('.sp-topic')}.map(node => node.getAttribute('href'))`);
      assert.ok(new Set(topics).size >= 2, `Expected multiple Speaking topics, found ${topics.length}`);
      await layout('speaking-library', '.sp-topic');
    });
    const speak = (label) => click(button(label), label);
    const part = (number) => waitFor(
      `${selector('.sp-part-trail [aria-current=step] .sp-part-badge')}?.textContent.trim() === '${number}'`,
      `Speaking Part ${number}`,
    );
    const timer = (value) => waitFor(`${selector('[role=timer]')}?.textContent === '${value}'`, `Speaking ${value} timer`);
    const review = () => waitFor(`!!${selector('#sp-transcript')}`, 'editable transcript');
    const advance = () => click(selector('.sp-next'), 'next question or finish');
    const startWithoutAudio = () => speak('Luyện không ghi âm');
    const endResponse = () => speak('Kết thúc trả lời');
    const transcript = 'Um I like tea uh but I prefer coffee';
    const editTranscript = async () => {
      await click(selector('#sp-transcript'), 'manual transcript');
      await send('Input.insertText', { text: transcript });
      assert.equal(await evaluate(`${selector('#sp-transcript')}.value`), transcript);
    };
    async function hearExaminer() {
      const audio = selector('.sp-question audio');
      await speak('Nghe câu hỏi');
      await waitFor(`${audio}.currentTime > 0 && !${audio}.paused`, 'examiner playback');
      await speak('Tạm dừng câu hỏi');
      await waitFor(`${audio}.paused`, 'examiner pause');
    }
    if (topics.length) await step('speaking-session', async () => {
      const origin = new URL(base).origin;
      await go(topics[0], '.sp-session');
      await layout('speaking-session', '.sp-response .sp-primary');
      await part(1);
      await hearExaminer();
      await send('Browser.setPermission', { permission: { name: 'microphone' }, setting: 'denied', origin });
      await speak('Ghi âm trả lời');
      await waitFor(`!!${selector('.sp-response .sp-alert')}`, 'permission denied feedback');
      assert.match(await evaluate(`${selector('.sp-response .sp-alert')}.textContent`), /mic|quyền/i);
      await shot('speaking-mic-denied');
      await startWithoutAudio();
      await endResponse();
      await review();
      assert.equal(await evaluate(`!!${selector('.sp-review audio')}`), false);
      assert.match(await evaluate(`${selector('.sp-metrics')}.textContent`), /—/);
      await editTranscript();
      assert.deepEqual(await evaluate(`${elements('.sp-metrics dd')}.slice(0, 2).map(node => Number(node.textContent))`), [9, 2]);
      await speak('Trả lời lại');
      await send('Browser.setPermission', { permission: { name: 'microphone' }, setting: 'granted', origin });
      assert.ok(await evaluate('typeof MediaRecorder === "function"'), 'MediaRecorder is available');
      await speak('Ghi âm trả lời');
      await waitFor(`!!${button('Kết thúc trả lời')}`, 'microphone recording');
      await timer('0:28');
      await endResponse();
      await review();
      const playback = selector('.sp-review audio');
      await waitFor(`${playback}?.currentSrc.startsWith('blob:') && ${playback}.readyState >= 1`, 'recording blob metadata');
      await evaluate(`${playback}.play().then(() => true)`, true);
      await waitFor(`${playback}.currentTime > 0`, 'recorded playback');
      await editTranscript();
      if (width === 390) await shotAt('speaking-playback-and-metrics', '.sp-review audio');
      const parts = await evaluate(`${elements('.sp-metrics dd')}.map(node => Number(node.textContent))`);
      assert.deepEqual(parts.slice(0, 2), [9, 2]);
      assert.ok(parts[2] > 0 && Number.isFinite(parts[2]), `Invalid pace ${parts[2]}`);
      const samples = [];
      for (const band of [7, 8, 9]) {
        await speak(`Band ${band}`);
        assert.equal(await evaluate(`${button(`Band ${band}`)}.getAttribute('aria-pressed')`), 'true');
        samples.push(await evaluate(`${selector('.sp-sample')}.textContent.trim()`));
      }
      assert.equal(new Set(samples).size, 3);
      const criteria = await evaluate(`${elements('.sp-assessment input[type=checkbox]')}.length`);
      assert.equal(criteria, 4);
      await click(selector('.sp-assessment label'), 'self-assessment checkbox');
      assert.ok(await evaluate(`!!${selector('.sp-assessment input:checked')}`));
      if (width === 390) {
        await shotAt('speaking-samples', '.sp-band-switch', 'center');
        await shotAt('speaking-criteria-and-next', '.sp-next', 'end');
      }
      await layout('speaking-review', '.sp-next');
      await advance();
      let reachedPart2 = false;
      for (let index = 0; index < 12; index += 1) {
        if (await evaluate(`!!${button('Bắt đầu chuẩn bị')}`)) {
          reachedPart2 = true;
          break;
        }
        await startWithoutAudio();
        await endResponse();
        await review();
        await advance();
      }
      assert.ok(reachedPart2, 'Reached Part 2');
      await part(2);
      assert.ok(await evaluate(`${elements('.sp-cues li')}.length > 0`));
      await hearExaminer();
      await speak('Bắt đầu chuẩn bị');
      await timer('1:00');
      await layout('speaking-preparation', '.sp-response .sp-primary');
      await evaluate('window.testTimeOffset += 60000');
      await waitFor(`!!${button('Luyện không ghi âm')}`, 'prep timer ends');
      await startWithoutAudio();
      await timer('2:00');
      await evaluate('window.testTimeOffset += 120000');
      await review();
      await editTranscript();
      const expectedPace = await evaluate(`${elements('.sp-metrics dd')}.at(-1)?.textContent`);
      assert.ok(
        [4, 5].includes(Number(expectedPace)),
        `Nine words over about two minutes should round near four or five words per minute, got ${expectedPace}`,
      );
      await advance();
      await part(3);
      await hearExaminer();
      for (let index = 0; index < 12 && !await evaluate(`!!${selector('.sp-complete')}`); index += 1) {
        await startWithoutAudio();
        await endResponse();
        await review();
        await advance();
      }
      await waitFor(`!!${selector('.sp-complete')}`, 'Speaking completion');
      await click(selector('.sp-review-nav button'), 'review first answer');
      await waitFor(`${selector('#sp-transcript')}?.value === ${quoted(transcript)}`, 'transcript persists across all parts');
      assert.ok(await evaluate(`!!${selector('.sp-assessment input:checked')}`), 'Checklist persists');
      await click(selector('.sp-premium-link a'), 'locked Premium link');
      await waitFor('location.pathname === "/pricing"', 'pricing navigation');
    });
    await step('pricing', async () => {
      await go('/pricing', 'main');
      const pricing = await evaluate('document.querySelector("main").innerText');
      assert.match(pricing, /Miễn phí|Free/i);
      assert.match(pricing, /Premium/i);
      assert.match(pricing, /Sắp ra mắt|Đang phát triển|Chưa mở|Coming soon|Dự kiến/i);
      assert.doesNotMatch(pricing, /thanh toán ngay|mua ngay|checkout/i);
      await layout('pricing', 'main a');
      if (width === 390) {
        await shotAt('pricing-premium-availability', '.sp-plan-availability', 'end');
      }
    });
    for (const module of ['Reading', 'Writing']) {
      await step(`nearby-${module}`, async () => {
        await go('/', '.workspace-links');
        const navigation = `[...document.querySelectorAll('.workspace-links button')].find(node => node.textContent.trim() === ${quoted(module)})`;
        await click(navigation, `${module} navigation`);
        await waitFor(`${navigation}?.getAttribute('aria-current') === 'page'`, `active ${module} tab`);
        await waitFor(`!![...document.querySelectorAll('main h1, main h2, main h3')].find(node => /${module}/i.test(node.textContent))`, `${module} view`);
        await layout(`nearby-${module}`, '.workspace-links button');
      });
    }
    await step('workspace-navigation', async () => {
      await go('/', '.workspace-links');
      await key('Tab', 'Tab', 9);
      assert.ok(await evaluate(`document.activeElement.matches(':focus-visible')`), 'Keyboard focus indicator');
      for (const tab of ['Listening', 'Speaking', 'Reading', 'Writing']) {
        assert.ok(await evaluate(`!!${button(tab, '.workspace-links button, .workspace-links a')}`), `Missing ${tab} navigation`);
      }
      await click(button('Listening', '.workspace-links button, .workspace-links a'), 'main Listening navigation');
      await waitFor('location.pathname === "/listening"', 'Listening navigation from workspace');
    });
    await step('runtime-errors', async () => assert.deepEqual(cdp.errors, []));

    async function answer(id, type, text) {
      const scope = `#${id}`;
      if (type === 'Multiple choice') {
        await click(selector(`${scope} label`), `${type} radio`);
        assert.ok(await evaluate(`!!${selector(`${scope} input:checked`)}`));
      } else if (await evaluate(`!!${selector(`${scope} select`)}`)) {
        await evaluate(`(() => {
          const select = ${selector(`${scope} select`)};
          select.focus();
          select.selectedIndex = 1;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        })()`);
        assert.ok(await evaluate(`${selector(`${scope} select`)}.value`), `${type} answer selection`);
      } else {
        await click(selector(`${scope} input`), `${type} input`);
        await send('Input.insertText', { text });
        assert.equal(await evaluate(`${selector(`${scope} input`)}.value`), text);
      }
    }
  });
}
if (failures.length) process.exitCode = 1;
