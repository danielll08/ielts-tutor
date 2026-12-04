import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';

mkdirSync('.tmp', { recursive: true });
const scratch = mkdtempSync('.tmp/practice-content-');
try {
  execFileSync('node_modules/.bin/tsc', [
    '--strict', '--target', 'es2022', '--module', 'commonjs', '--skipLibCheck',
    '--outDir', scratch, 'src/data/listening/index.ts', 'src/data/speaking/index.ts',
  ], { stdio: 'inherit' });
  writeFileSync(join(scratch, 'package.json'), '{"type":"commonjs"}');
  const require = createRequire(resolve(scratch, 'package.json'));
  const { LISTENING_TESTS } = require('./data/listening/index.js');
  const { SPEAKING_TOPICS } = require('./data/speaking/index.js');
  const media = [];
  for (const test of LISTENING_TESTS) {
    for (const [index, section] of test.sections.entries()) {
      const speakers = [...new Set(section.transcript.map(({ speaker }) => speaker))]
        .filter((speaker) => speaker !== 'Narrator');
      const cast = [['alba', 'vctk'], ['vctk'], ['vctk', 'alba'], ['alba']][index];
      media.push({
        path: section.audio,
        turns: section.transcript.map(({ speaker, text }) => ({
          voice: speaker === 'Narrator' ? 'cori' : cast[speakers.indexOf(speaker)],
          text,
          pause: text.startsWith('You now have some time') ? 28 :
            text.startsWith('That is the end of the Listening test') ? 120 :
              text.startsWith('That is the end') ? 30 : speaker === 'Narrator' ? 1.3 : 0.45,
        })),
      });
    }
  }
  for (const topic of SPEAKING_TOPICS) {
    for (const prompt of [...topic.part1, topic.part2, ...topic.part3]) {
      const question = prompt.cues
        ? `You have one minute to prepare. ${prompt.question} You should say: ${prompt.cues.join('. ')}.`
        : prompt.question;
      media.push({ path: prompt.audio, turns: [{ voice: 'cori', text: question, pause: 0.35 }] });
    }
  }
  if (process.argv[2] === '--validate') {
    const { validatePractice } = await import('./validate-practice-content.mjs');
    validatePractice(LISTENING_TESTS, SPEAKING_TOPICS, media);
  } else {
    const prefixes = process.argv.slice(2);
    const selected = prefixes.length
      ? media.filter(({ path }) => prefixes.some((prefix) => path.startsWith(prefix)))
      : media;
    for (const prefix of prefixes) {
      if (!selected.some(({ path }) => path.startsWith(prefix))) throw new Error(`No audio matches ${prefix}`);
    }
    const manifest = join(scratch, 'audio.json');
    writeFileSync(manifest, JSON.stringify(selected));
    const python = process.env.PRACTICE_PYTHON;
    execFileSync(python ?? 'uv', [
      ...(python ? [] : ['run', '--no-project', '--python', '3.12', '--with', 'piper-tts==1.5.0', 'python']),
      'scripts/render-practice-audio.py', manifest,
    ], { stdio: 'inherit' });
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
