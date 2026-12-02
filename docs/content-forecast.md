# Reading Content Forecast & Automation Pipeline

*Last researched: 2026-12-02. Owner: content pipeline (Assignment 3).*

## 1. Why this exists

The user asked for new Reading passages "sát với đề thi thật giống forecast" — passages
that match the topics and question mixes currently circulating in real IELTS Academic
exams and published forecast lists — plus a mechanism that keeps adding them on a
schedule. This document is the source of truth for both: §2 lists the topic research,
§3 describes the monthly automation, §4 holds the exact automation prompt.

## 2. Topic research: what real exams are actually asking (late 2025 – 2026)

Sources: test-taker recall lists and forecast compilations. These are recalled topics,
not official papers — wording differs, but the *topic trends* are reliable.

- IELTS City real-exam log, updated monthly:
  https://ieltscity.vn/de-thi-ielts-reading-2025/
- examword.com dated recall list:
  https://www.examword.com/ielts-practice/reading-exam-academic
- ieltsactualtests.com recall-rebuilt practice tests (dated by exam month):
  https://ieltsactualtests.com/reading
- therealielts.vn quarterly Forecast / Actual Test banks:
  https://therealielts.vn/luyen-thi/reading/forecast-quy-4-2026/
- IELTS-Blog recent questions worldwide:
  https://www.ielts-blog.com/recent-ielts-exams/recent-ielts-test-questions-and-topics-worldwide-2022/

### Shortlist of circulating topics (2025-2026)

| # | Topic cluster | Examples reported on recent exams | Reported |
|---|---------------|-----------------------------------|----------|
| 1 | Staple-food / agricultural history | "The Impact of the Potato" (22.12.2025, 31.10.2025), "A Brief History of Humans and Food" | Dec 2025 |
| 2 | Extinction & de-extinction / island species | "The Tuatara of New Zealand" (13.12.2025, 22.11.2025), "Tasmanian Tiger" (31.10.2025) | Nov–Dec 2025 |
| 3 | Linguistics & language change | "The Causes of Linguistic Change" (13.12.2025, 31.10.2025), "History of the Celtic language", "Learning to be bilingual" | Nov–Dec 2025 |
| 4 | Space & satellite technology | "Satellite technology" (05.12.2025), "Satellite Technology" (2026 Q1 packs) | Dec 2025–2026 |
| 5 | Psychology of persuasion & self-control | "Marketing and Mind Control", "Willpower" (14.10.2025), "Blind to change" (22.12.2025), "The art of deception" | Oct–Dec 2025 |
| 6 | Flood & water engineering | "Keeping the water away" (26.10.2025), "Can We Hold Back the Flood?" (Q1 forecast) | Oct 2025–Q1 2026 |
| 7 | Built environment & wellbeing | "Healthy buildings, productive people" (01.11.2025), "Public Libraries" (22.12.2025) | Nov–Dec 2025 |
| 8 | Marine biology & ecosystems | "Seaweeds of New Zealand" (10.12.2025), "Listening to the Ocean" (19.10.2025), coral reefs | Oct–Dec 2025 |
| 9 | Transport & industrial technology | "The Container Trade" (Nov 2025), "Steam Across the Water" (20.12.2025), film projector, glass | Jul–Dec 2025 |
| 10 | Music / voice / performance science | "Why do singers lose their voices?" (22.11.2025), "Under the Skin of a Great Violin", music & learning | Jun–Nov 2025 |
| 11 | Food politics & nutrition | "Should we stop eating meat?" (15.11.2025), "Growing more for less" (05.12.2025), waste disposal | Nov–Dec 2025 |
| 12 | Exploration & biography | "Conquering the South Pole" (01.11.2025), "Katherine Mansfield" (05.12.2025), "Australia's Airborne Dentist" | Nov–Dec 2025 |

Recurring question-type mixes in the same recall data: Passage 1 favours
T/F/NG + sentence/summary completion; Passage 2 favours matching headings /
matching information / matching features + summary completion; Passage 3 favours
Y/N/NG + multiple choice + matching. The new passages in
`src/data/forecastReading.ts` follow exactly these mixes.

### Topics chosen this wave (all original text — nothing copied)

| Passage | Difficulty | Trend match |
|---------|-----------|-------------|
| `rd-potato-history` — The Potato: A Global History | Passage 1 (Easy) | cluster 1 |
| `rd-bilingual-brain` — The Two-Headed Coin: The Bilingual Mind | Passage 2 (Medium) | clusters 3, 5 |
| `rd-thylacine` — The Thylacine: Anatomy of an Extinction | Passage 2 (Medium) | cluster 2 |
| `rd-satellite-age` — Eyes in Orbit: How Satellites Remade the World | Passage 3 (Hard) | cluster 4 |

## 3. The scheduled pipeline (monthly)

An **Orca automation** runs the prompt in §4 once a month. One run = one new
passage. The run must:

1. **Research** — pick ONE topic from §2 that is not already in `src/data/*`
   (check passage titles/topics first), preferring clusters reported most recently.
2. **Author** — write ONE original `ReadingPassage` in a NEW file
   `src/data/forecastReading<N>.ts` (next free N) exporting
   `FORECAST_READING_PASSAGES_<N>: ReadingPassage[]`, matching the quality bar:
   7-8 labelled paragraphs, ~750-900 words inside the validator's band for the
   difficulty, real-exam register, 13-14 questions across 2-3 `questionGroups`,
   every non-NG question with `evidenceParagraph`, verbatim `evidenceSentence`,
   `explanation` and `linearThinking`, plus a 6-8 item `vocabularyList`.
3. **Register** — add `...FORECAST_READING_PASSAGES_<N>` to the tail of
   `DEFAULT_READING_PASSAGES` in `src/data/defaultReading.ts` with its import.
4. **Validate** — run `npm run validate:content` and `npx tsc --noEmit`;
   fix every violation before committing. Zero errors required.
5. **Commit & push** — on a dated branch `auto/forecast-content-YYYY-MM`,
   commit `src/data/forecastReading<N>.ts`, the `defaultReading.ts` tail, and a
   one-line append to the log in §5; open no PR unless repo convention requires it.

Constraints the automation must respect:

- Do NOT edit `src/types/reading.ts`, components, or app code.
- Do NOT copy text from Cambridge/real-exam sources — original prose only; topic
  overlap is intended, text overlap is not.
- Question numbering follows the exam convention enforced by the validator:
  Passage 1 → Q1-13, Passage 2 → Q14-26, Passage 3 → Q27-40.
- Rotate difficulty so the library stays balanced (alternate P1/P2/P3 across runs).
- If validation cannot be made to pass, do not commit; append the blocker to §5
  and stop.

## 4. Exact automation prompt (register this verbatim)

```text
You are the IELTS Tutor content automation. Add exactly ONE new forecast-style
IELTS Academic Reading passage to this repo.

0. If node_modules is missing, run
   `ln -sfn /home/daniel/orca/projects/ielts-tutor/node_modules node_modules`.
1. Read docs/content-forecast.md §2 and pick ONE topic cluster not already
   covered by passages in src/data/ (check titles and topics in every
   src/data/*.ts file). Prefer clusters reported most recently.
2. Read src/types/reading.ts (the contract — do not change it), the tail of
   src/data/defaultReading.ts, and one existing passage in src/data/moreReading4.ts
   to match structure, register and quality exactly.
3. Write ONE original passage (never copied from Cambridge or any real test) in a
   NEW file src/data/forecastReading<N>.ts (next free number), exporting
   FORECAST_READING_PASSAGES_<N>: ReadingPassage[]. Requirements:
   - 7-8 labelled paragraphs, 700-1050 words within the validator band for the
     chosen difficulty; real-exam register.
   - 13 questions for Passage 1 or 2, 14 for Passage 3, numbered per exam
     convention (P1: 1-13, P2: 14-26, P3: 27-40), across 2-3 questionGroups with
     a realistic mix (T/F/NG or Y/N/NG, matching_headings or matching_information
     or matching_features, multiple_choice, fill_in_blank summary with
     summaryTemplate [BLANK_n] placeholders).
   - Every non-NOT-GIVEN question: correctAnswer, acceptableAnswers where
     relevant, evidenceParagraph, evidenceSentence (an EXACT substring of that
     paragraph's text), explanation, and linearThinking steps.
   - fill_in_blank answers must be copied verbatim from the passage text and
     respect the stated word limit.
   - 6-8 item vocabularyList with phonetics and context sentences from the text.
   - recommendedTimeMinutes 20; wordCount within 15 of the actual count.
   - Rotate difficulty vs. the last automation run (see the log in
     docs/content-forecast.md §5).
4. Append ...FORECAST_READING_PASSAGES_<N> (with import) to the array tail in
   src/data/defaultReading.ts.
5. Run `npm run validate:content` and `npx tsc --noEmit`. Fix EVERY violation;
   do not commit while either fails.
6. Append one line to the run log in docs/content-forecast.md §5
   (date, passage id, difficulty, topic cluster).
7. Commit on branch auto/forecast-content-YYYY-MM (current month) and push.
   Do NOT edit src/types/, src/components/, or src/app/.
```

## 5. Run log

| Date | Passage id | Difficulty | Cluster | Notes |
|------|-----------|------------|---------|-------|
| 2026-12-02 | rd-potato-history, rd-bilingual-brain, rd-thylacine, rd-satellite-age | P1, P2, P2, P3 | 1, 3, 2, 4 | Seed batch (this assignment), not an automation run |
