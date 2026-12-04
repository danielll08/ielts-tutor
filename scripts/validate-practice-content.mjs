import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';

const SELECT = new Set(['multiple_choice', 'matching', 'map_labelling']);
const GROUP_TYPES = [...SELECT, 'form_completion', 'sentence_completion', 'diagram_labelling'];

function unique(values, context) {
  assert.equal(new Set(values).size, values.length, `Duplicate ${context}`);
}

function validateGroup(group, label, diagrams) {
  assert(GROUP_TYPES.includes(group.type), `${label}: unknown group type`);
  assert(group.instructions.trim() && group.questions.length, `${label}: empty question group`);
  if (SELECT.has(group.type)) {
    assert(group.options?.length >= 3, `${label}: not enough options`);
    unique(group.options.map(({ id }) => id), `${label} option IDs`);
  }
  if (group.type === 'map_labelling' || group.type === 'diagram_labelling') {
    assert(group.diagram?.alt.trim(), `${label}: missing diagram alt text`);
    assert.match(group.diagram.src, /^\/listening\/[a-z0-9-]+\.svg$/);
    const svg = readFileSync(`public${group.diagram.src}`, 'utf8');
    assert.match(svg, /<svg[\s\S]*<title\b[^>]*>[^<]+<\/title>[\s\S]*<\/svg>/);
    if (group.type === 'map_labelling') {
      for (const option of group.options) assert(svg.includes(`>${option.id}</text>`), `${label}: missing map letter ${option.id}`);
    } else {
      for (const question of group.questions) assert(svg.includes(`>${question.number}</text>`), `${label}: missing callout ${question.number}`);
    }
    diagrams.add(group.diagram.src);
  }
  for (const question of group.questions) {
    const location = `${label} Q${question.number}`;
    assert(question.prompt.trim(), `${location}: missing prompt`);
    assert.match(question.explanation, /[ăâđêôơưà-ỹ]/iu, `${location}: expected a Vietnamese explanation`);
    assert(question.answers.length && question.answers.every((answer) => answer.trim()), `${location}: missing answer`);
    unique(question.answers.map((answer) => answer.trim().toLowerCase()), `${location} answers`);
    for (const answer of question.answers) {
      if (SELECT.has(group.type)) {
        assert(group.options.some(({ id }) => id === answer), `${location}: unknown option ${answer}`);
      } else if (group.instructions.includes('ONE WORD ONLY')) {
        assert(!/\s/.test(answer), `${location}: exceeds one word`);
      } else {
        const words = answer.split(/\s+/).filter((word) => !/^\d+(?:[:.]\d+)?$/.test(word));
        assert(words.length <= 2, `${location}: exceeds two words and a number`);
      }
    }
  }
}

function validateAudio({ path, turns }) {
  assert.match(path, /^\/audio\/(listening|speaking)\/[a-z0-9-]+\/[a-z0-9-]+\.mp3$/);
  assert(turns.length && turns.every(({ voice, text, pause }) => voice && text.trim() && pause >= 0), `Bad audio script for ${path}`);
  const file = `public${path}`;
  const metadata = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'a:0', '-show_entries',
    'stream=codec_name,sample_rate,channels:format=duration', '-of', 'json', file,
  ], { encoding: 'utf8' }));
  const [stream] = metadata.streams;
  assert.equal(stream?.codec_name, 'mp3', path);
  assert.equal(stream.channels, 1, path);
  assert.equal(stream.sample_rate, '22050', path);
  const duration = Number(metadata.format.duration);
  const listening = path.startsWith('/audio/listening/');
  if (listening) {
    assert(duration >= 220 && duration <= 620, `${path}: unexpected section length (${duration}s)`);
  } else {
    assert(duration >= 1 && duration < 40, `${path}: unexpected examiner prompt length (${duration}s)`);
  }
  const decoded = spawnSync('ffmpeg', [
    '-nostdin', '-hide_banner', '-xerror', '-i', file,
    '-af', 'silencedetect=noise=-45dB:d=20', '-f', 'null', '-',
  ], { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' });
  assert.equal(decoded.status, 0, decoded.error?.message ?? decoded.stderr);
  if (listening) {
    const pauses = [...decoded.stderr.matchAll(/silence_duration: ([0-9.]+)/g)].map(([, seconds]) => Number(seconds));
    const expected = turns.filter(({ pause }) => pause >= 20).map(({ pause }) => pause);
    assert.equal(pauses.length, expected.length, `${path}: missing or extra timed pauses`);
    assert(pauses.every((pause, index) => Math.abs(pause - expected[index]) < 0.8), `${path}: incorrect preview or review pause`);
  }
  return duration;
}

export function validatePractice(tests, topics, media) {
  assert(tests.length >= 4, 'Expected at least four Listening tests');
  assert(topics.length >= 2, 'Expected multiple Speaking topics');
  unique(tests.map(({ id }) => id), 'Listening test IDs');
  unique(topics.map(({ id }) => id), 'Speaking topic IDs');
  unique(media.map(({ path }) => path), 'audio paths');
  const types = new Set();
  const diagrams = new Set();
  const questionIds = [];
  for (const test of tests) {
    assert.equal(test.sections.length, 4, test.id);
    for (const [index, section] of test.sections.entries()) {
      const label = `${test.id} Part ${index + 1}`;
      const numbers = section.groups.flatMap(({ questions }) => questions.map(({ number }) => number));
      assert.deepEqual(numbers, Array.from({ length: 10 }, (_, offset) => index * 10 + offset + 1), label);
      questionIds.push(...numbers);
      const cueText = section.transcript.filter(({ speaker }) => speaker === 'Narrator').map(({ text }) => text);
      const participants = new Set(section.transcript.filter(({ speaker }) => speaker !== 'Narrator').map(({ speaker }) => speaker));
      assert.equal(participants.size, index % 2 === 0 ? 2 : 1, `${label}: incorrect cast size`);
      const previews = index === 3 ? 1 : 2;
      assert.equal(cueText.filter((text) => text.startsWith('You now have some time')).length, previews, `${label}: missing preview cues`);
      assert.equal(cueText.filter((text) => text.startsWith('Now listen')).length, previews, `${label}: missing play cues`);
      assert(cueText.at(-1)?.startsWith('That is the end'), `${label}: missing ending`);
      for (const group of section.groups) {
        types.add(group.type);
        validateGroup(group, label, diagrams);
      }
    }
  }
  assert.deepEqual([...types].sort(), GROUP_TYPES.slice().sort());
  for (const topic of topics) {
    assert(topic.part1.length >= 2 && topic.part3.length >= 2 && topic.part2.cues?.length === 4, topic.id);
    const prompts = [...topic.part1, topic.part2, ...topic.part3];
    unique(prompts.map(({ id }) => id), `${topic.id} prompt IDs`);
    for (const prompt of prompts) {
      assert(prompt.question.trim(), `${topic.id}: missing prompt text`);
      const samples = [7, 8, 9].map((band) => prompt.samples[band]);
      assert(samples.every((sample) => sample?.split(/\s+/).length >= (prompt === topic.part2 ? 125 : 20)), `${topic.id}/${prompt.id}: missing or incomplete sample`);
      unique(samples, `${topic.id}/${prompt.id} samples`);
    }
  }
  const files = readdirSync('public/audio', { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `/${entry.parentPath.slice('public/'.length)}/${entry.name}`);
  assert.deepEqual(files.sort(), media.map(({ path }) => path).sort(), 'Untracked or missing authored audio');
  const diagramFiles = readdirSync('public/listening').map((file) => `/listening/${file}`);
  assert.deepEqual(diagramFiles.sort(), [...diagrams].sort(), 'Untracked or missing diagrams');
  const listeningSeconds = media.reduce((total, track) => {
    const duration = validateAudio(track);
    return total + (track.path.startsWith('/audio/listening/') ? duration : 0);
  }, 0);
  console.log(`Verified ${tests.length} Listening tests, ${questionIds.length} answers, ${diagrams.size} visuals, ${topics.length} Speaking topics and ${media.length} decoded MP3s. Mean Listening test duration: ${(listeningSeconds / tests.length / 60).toFixed(1)} minutes.`);
}
