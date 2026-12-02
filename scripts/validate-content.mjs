// IELTS content validator. Usage: node validate-content.mjs "<project root>" [passageIdFilter]
// Loads src/data/*.ts (types stripped), checks every reading passage and writing topic
// against real-exam constraints. Exit code 1 if any ERROR.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { pathToFileURL } from 'node:url';

const root = process.argv[2] || process.cwd();
const filter = process.argv[3];
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'ielts-val-'));
for (const f of fs.readdirSync(path.join(root, 'src/data'))) {
  if (!f.endsWith('.ts')) continue;
  let src = fs.readFileSync(path.join(root, 'src/data', f), 'utf8');
  // Load every data file on its own (cross-file imports/spreads removed) so one
  // half-edited file does not break validation of the others.
  src = src
    .replace(/^import\s+(type\s+)?\{[^}]*\}\s+from\s+'[^']+';\s*$/gm, '')
    .replace(/^\s*\.\.\.[A-Z_0-9]+,?\s*$/gm, '')
    .replace(/:\s*(ReadingPassage|IELTSTopic)\[\]/g, '');
  fs.writeFileSync(path.join(tmp, f), src);
}
let errors = 0, warns = 0;
const err = (id, m) => { errors++; console.log(`ERROR [${id}] ${m}`); };
const DEFAULT_READING_PASSAGES = [];
const DEFAULT_TOPICS = [];
for (const f of fs.readdirSync(tmp)) {
  try {
    const mod = await import(pathToFileURL(path.join(tmp, f)).href);
    for (const v of Object.values(mod)) {
      if (!Array.isArray(v)) continue;
      for (const item of v) {
        if (item && item.paragraphs && item.questionGroups) DEFAULT_READING_PASSAGES.push(item);
        else if (item && item.prompt && item.type) DEFAULT_TOPICS.push(item);
      }
    }
  } catch (e) {
    const msg = String(e.message || e).split('\n')[0];
    const own = filter && fs.readFileSync(path.join(root, 'src/data', f), 'utf8').includes(filter);
    if (!filter || own) err(f, `cannot be parsed: ${msg}`);
    else console.log(`note  [${f}] skipped (being edited elsewhere?): ${msg}`);
  }
}
const warn = (id, m) => { warns++; console.log(`warn  [${id}] ${m}`); };
const norm = (s) => s.replace(/[‘’`]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();
const words = (s) => s.trim().split(/\s+/).filter(Boolean).length;

const SPEC = {
  1: { min: 700, max: 900, q: 13, first: 1 },
  2: { min: 800, max: 980, q: 13, first: 14 },
  3: { min: 850, max: 1050, q: 14, first: 27 },
};
const ids = new Set();
for (const p of DEFAULT_READING_PASSAGES) {
  if (filter && !p.id.includes(filter)) continue;
  if (ids.has(p.id)) err(p.id, 'duplicate passage id'); ids.add(p.id);
  const lvl = Number(p.difficulty.match(/Passage (\d)/)?.[1]);
  const spec = SPEC[lvl];
  const full = p.paragraphs.map((x) => x.text).join(' ');
  const fullN = norm(full);
  const wc = words(full);
  if (wc < spec.min || wc > spec.max) err(p.id, `word count ${wc} outside ${spec.min}-${spec.max} for Passage ${lvl}`);
  if (Math.abs((p.wordCount || 0) - wc) > 15) err(p.id, `wordCount field ${p.wordCount} != actual ${wc}`);
  p.paragraphs.forEach((para, i) => { if (para.label !== String.fromCharCode(65 + i)) err(p.id, `paragraph ${i} label ${para.label} not sequential`); });
  const qs = p.questionGroups.flatMap((g) => g.questions);
  if (qs.length !== spec.q) err(p.id, `${qs.length} questions; Passage ${lvl} must have ${spec.q}`);
  qs.forEach((q, i) => { if (q.questionNumber !== spec.first + i) err(p.id, `question #${q.questionNumber} at index ${i}; expected ${spec.first + i}`); });
  if (p.questionGroups.length < 2) err(p.id, 'needs at least 2 question groups (real tests use 2-4 task types per passage)');
  const qids = new Set();
  const tfng = [];
  for (const g of p.questionGroups) {
    const nums = g.questions.map((q) => q.questionNumber);
    for (const q of g.questions) {
      const tag = `${p.id} Q${q.questionNumber}`;
      if (qids.has(q.id)) err(tag, 'duplicate question id'); qids.add(q.id);
      if (q.type !== g.type) err(tag, `question type ${q.type} != group type ${g.type}`);
      if (!q.explanation || q.explanation.length < 40) warn(tag, 'explanation missing/too short');
      const isNG = q.correctAnswer === 'NOT GIVEN';
      if (!isNG && !q.evidenceSentence) err(tag, 'missing evidenceSentence');
      if (q.evidenceSentence) {
        if (/\.\.\.|…/.test(q.evidenceSentence)) err(tag, 'evidenceSentence contains ellipsis; must be a verbatim quote');
        else if (!fullN.includes(norm(q.evidenceSentence))) err(tag, `evidenceSentence not found verbatim in passage: "${q.evidenceSentence.slice(0, 70)}"`);
        if (q.evidenceParagraph) {
          const L = q.evidenceParagraph.replace(/Paragraph\s*/i, '').trim();
          const para = p.paragraphs.find((x) => x.label === L);
          if (!para) err(tag, `evidenceParagraph ${q.evidenceParagraph} does not exist`);
          else if (!norm(para.text).includes(norm(q.evidenceSentence))) err(tag, `evidence not inside ${q.evidenceParagraph}`);
        }
      }
      switch (g.type) {
        case 'true_false_not_given':
          if (!['TRUE', 'FALSE', 'NOT GIVEN'].includes(q.correctAnswer)) err(tag, `bad TFNG answer ${q.correctAnswer}`);
          tfng.push(q.correctAnswer); break;
        case 'yes_no_not_given':
          if (!['YES', 'NO', 'NOT GIVEN'].includes(q.correctAnswer)) err(tag, `bad YNNG answer ${q.correctAnswer}`);
          tfng.push(q.correctAnswer); break;
        case 'multiple_choice': {
          if (!q.options || q.options.length !== 4) err(tag, 'multiple_choice needs exactly 4 options A-D');
          if (!/^[A-D]$/.test(q.correctAnswer)) err(tag, `MC answer must be a single letter A-D, got ${q.correctAnswer}`);
          break; }
        case 'multiple_choice_multi': {
          if (!q.options || q.options.length < 5) err(tag, 'multi-select needs 5+ options');
          if (!/^[A-G](, [A-G])+$/.test(q.correctAnswer)) err(tag, `multi answer must look like "A, C", got ${q.correctAnswer}`);
          warn(tag, 'multiple_choice_multi counts as ONE question in this app but TWO marks in the real test; prefer TFNG/MC/matching instead');
          break; }
        case 'matching_headings': case 'matching_features': case 'matching_information': {
          if (g.type === 'matching_information') {
            if (!/^[A-Z]$/.test(q.correctAnswer) || !p.paragraphs.some((x) => x.label === q.correctAnswer)) err(tag, `matching_information answer must be an existing paragraph letter, got ${q.correctAnswer}`);
            break;
          }
          const pool = g.optionsPool || [];
          if (!pool.length) { err(tag, 'missing optionsPool'); break; }
          const ok = pool.some((o) => o.key === q.correctAnswer || o.label === q.correctAnswer);
          if (!ok) err(tag, `answer "${q.correctAnswer}" not in optionsPool`);
          if (q.optionsPoolKey && !pool.some((o) => o.key === q.optionsPoolKey)) err(tag, `optionsPoolKey "${q.optionsPoolKey}" not in optionsPool`);
          break; }
        case 'fill_in_blank': {
          const m = g.instructions.match(/(ONE|TWO|THREE) WORDS?( AND\/OR A NUMBER)?/i);
          const limit = m ? { ONE: 1, TWO: 2, THREE: 3 }[m[1].toUpperCase()] : null;
          if (!limit) err(tag, 'fill_in_blank instructions must state a word limit (e.g. NO MORE THAN TWO WORDS)');
          const answers = [q.correctAnswer, ...(q.acceptableAnswers || [])];
          for (const a of answers) {
            if (limit && words(a.replace(/^\d[\d,.]*\s?/, '')) > limit && !/^\d/.test(a)) err(tag, `answer "${a}" exceeds ${limit}-word limit`);
          }
          for (const a of answers) {
            if (!fullN.includes(norm(a))) err(tag, `answer "${a}" must be copied verbatim from the passage`);
          }
          if (g.summaryTemplate && !g.summaryTemplate.includes(`[BLANK_${q.questionNumber}]`)) err(tag, `summaryTemplate missing [BLANK_${q.questionNumber}]`);
          break; }
      }
    }
    if (g.type === 'matching_headings') {
      const pool = g.optionsPool || [];
      if (pool.length < g.questions.length + 2) err(`${p.id} headings`, `heading list has ${pool.length} options for ${g.questions.length} paragraphs; real tests give at least 2-3 extra distractor headings`);
      const keys = pool.map((o) => o.key);
      if (new Set(keys).size !== keys.length) err(`${p.id} headings`, 'duplicate keys in optionsPool');
    }
    if (g.type === 'fill_in_blank' && g.summaryTemplate) {
      const blanks = [...g.summaryTemplate.matchAll(/\[BLANK_(\d+)\]/g)].map((m) => Number(m[1]));
      const groupNums = new Set(g.questions.map((q) => q.questionNumber));
      for (const n of blanks) if (!groupNums.has(n)) err(`${p.id} summary`, `[BLANK_${n}] has no matching question in this group`);
    }
    if (!/\d/.test(g.instructions) && !/Questions? \d/.test(g.groupTitle || '')) warn(`${p.id} group ${g.type}`, `instructions/groupTitle should name the question range (Questions ${nums[0]}–${nums.at(-1)})`);
  }
  // Difficulty: question wording must paraphrase, not copy, the passage.
  const tokens = (s) => norm(s).replace(/\[blank_\d+\]|\[\d+\]/g, ' | ').replace(/[^a-z0-9'| -]/g, ' ').split(/\s+/).filter(Boolean);
  const passTok = ' ' + tokens(full).join(' ') + ' ';
  const copied = (text, n) => {
    const t = tokens(text);
    for (let i = 0; i + n <= t.length; i++) {
      const chunk = t.slice(i, i + n);
      if (chunk.includes('|')) continue;
      if (passTok.includes(' ' + chunk.join(' ') + ' ')) return chunk.join(' ');
    }
    return null;
  };
  for (const g of p.questionGroups) {
    if (g.summaryTemplate) {
      const c = copied(g.summaryTemplate, 7);
      if (c) err(`${p.id} summary`, `summary copies the passage verbatim ("${c}") — paraphrase it`);
    }
    for (const q of g.questions) {
      if (['true_false_not_given', 'yes_no_not_given', 'multiple_choice', 'matching_information', 'matching_features'].includes(q.type)) {
        const c = copied(q.prompt, 7);
        if (c) err(`${p.id} Q${q.questionNumber}`, `question copies the passage verbatim ("${c}") — paraphrase it`);
      }
    }
  }
  // MCQ answer letters must not follow a guessable pattern.
  const mcLetters = qs.filter((q) => q.type === 'multiple_choice').map((q) => q.correctAnswer);
  if (mcLetters.length >= 3) {
    const counts = {}; mcLetters.forEach((l) => (counts[l] = (counts[l] || 0) + 1));
    const maxSame = Math.max(...Object.values(counts));
    if (maxSame > Math.ceil(mcLetters.length / 2) || Object.keys(counts).length < Math.min(3, mcLetters.length))
      err(p.id, `MCQ answers ${mcLetters.join('')} are guessable; spread correct answers over A–D (no letter more than ${Math.ceil(mcLetters.length / 2)} times, at least 3 different letters)`);
  }
  if (tfng.length >= 4) {
    const kinds = new Set(tfng.map((a) => ({ YES: 'TRUE', NO: 'FALSE' }[a] || a)));
    if (!kinds.has('NOT GIVEN') || kinds.size < 3) err(p.id, `TFNG/YNNG set must use all three answers; got ${tfng.join(',')}`);
  }
  if (!p.recommendedTimeMinutes || p.recommendedTimeMinutes < 17 || p.recommendedTimeMinutes > 22) warn(p.id, `recommendedTimeMinutes ${p.recommendedTimeMinutes}; real exam ≈ 20 min per passage`);
}

// Writing topics
const tids = new Set();
for (const t of DEFAULT_TOPICS) {
  if (filter && !t.id.includes(filter)) continue;
  if (tids.has(t.id)) err(t.id, 'duplicate topic id'); tids.add(t.id);
  const pr = t.prompt;
  if (t.type === 'task2') {
    if (t.min_words !== 250 || t.time_limit_minutes !== 40) err(t.id, 'Task 2 must be 250 words / 40 min');
    if (!/Write at least 250 words\.?\s*$/.test(pr)) err(t.id, 'Task 2 prompt must end with "Write at least 250 words."');
    if (!/Give reasons for your answer and include any relevant examples from your own knowledge or experience\./.test(pr)) err(t.id, 'Task 2 prompt missing standard rubric sentence');
  } else {
    if (t.min_words !== 150 || t.time_limit_minutes !== 20) err(t.id, 'Task 1 must be 150 words / 20 min');
    if (t.type === 'task1_academic' && !/Write at least 150 words\.?\s*$/.test(pr)) err(t.id, 'Task 1 prompt must end with "Write at least 150 words."');
    if (t.type === 'task1_general' && !/Write at least 150 words\.\s*\n+\s*You do NOT need to write any addresses\.\s*\n+\s*Begin your letter as follows:\s*\n+\s*Dear [^\n]+,\s*$/.test(pr)) err(t.id, 'GT letter must end: "Write at least 150 words." / "You do NOT need to write any addresses." / "Begin your letter as follows:" / "Dear …,"');
  }
  if (t.type === 'task1_academic') {
    if (!/Summarise the information by selecting and reporting the main features, and make comparisons where relevant\./.test(pr)) err(t.id, 'missing standard Task 1 rubric');
    const c = t.chart_config;
    if (!c) { err(t.id, 'missing chart_config'); continue; }
    if (c.type === 'process' && (c.processSteps?.length || 0) < 6) err(t.id, `process has ${c.processSteps?.length} stages; real diagrams have 6+`);
    if (c.type === 'pie') {
      const sum = (c.pieData || []).reduce((a, b) => a + b.value, 0);
      if (Math.abs(sum - 100) > 0.5) err(t.id, `pie values sum to ${sum}`);
    }
    if (c.type === 'line' || c.type === 'bar') {
      const pts = (c.series || []).flatMap((s) => s.data.map((d) => d.value));
      const round = pts.filter((v) => v % 5 === 0).length;
      if (pts.length && round / pts.length > 0.6) warn(t.id, `${round}/${pts.length} values are multiples of 5 — real IELTS data is less tidy`);
      if ((c.series || []).some((s) => s.data.length !== (c.categories || []).length)) err(t.id, 'series length != categories length');
    }
  }
  if (t.type === 'task1_general') {
    if (!/Write a letter to/.test(pr)) err(t.id, 'GT letter prompt must contain "Write a letter to"');
    if ((pr.match(/^\s*[-•]/gm) || []).length !== 3) err(t.id, 'GT letter must have exactly three bullet points');
    if (!/You do NOT need to write any addresses\./.test(pr) || !/Begin your letter as follows:/.test(pr)) err(t.id, 'GT letter missing standard address/opening instructions');
  }
}
console.log(`\n${errors} errors, ${warns} warnings`);
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(errors ? 1 : 0);
