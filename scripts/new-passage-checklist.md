# New Reading Passage Checklist

Used by the monthly content automation (see docs/content-forecast.md §3–§4) and by
anyone adding a passage by hand. Work top to bottom; do not commit on a failure.

## 1. Topic
- [ ] Topic cluster picked from docs/content-forecast.md §2 and NOT already covered
      by any passage in src/data/*.ts (checked titles + topics).
- [ ] Passage text is fully original — never copied from Cambridge or recall PDFs.

## 2. Structure (contract: src/types/reading.ts — do not modify)
- [ ] `id` is `rd-<slug>` and unique; `difficulty` set; `recommendedTimeMinutes: 20`.
- [ ] 7–8 paragraphs labelled A…; word count inside validator band
      (P1 700–900, P2 800–980, P3 850–1050); `wordCount` within 15 of actual.
- [ ] Question count and numbering: P1 → Q1–13, P2 → Q14–26, P3 → Q27–40,
      contiguous, across 2–3 `questionGroups`.
- [ ] Realistic type mix: T/F/NG or Y/N/NG + one matching type or MC +
      fill_in_blank (summary with `summaryTemplate` using `[BLANK_n]`).

## 3. Question integrity
- [ ] Every non-NOT-GIVEN question: `evidenceParagraph` + `evidenceSentence`
      that is an EXACT substring of that paragraph's text.
- [ ] `explanation` (≥40 chars) and `linearThinking` on every question.
- [ ] fill_in_blank: every `correctAnswer`/`acceptableAnswers` copied verbatim
      from the passage and inside the stated word limit.
- [ ] matching_*: `optionsPool` covers all answers (+2 distractors for headings).
- [ ] MC correct letters spread across A–D; TFNG/YNNG sets use all three answers.
- [ ] `vocabularyList` has 6–8 items with context sentences from the text.

## 4. Landing
- [ ] New file `src/data/forecastReading<N>.ts` exporting
      `FORECAST_READING_PASSAGES_<N>: ReadingPassage[]`.
- [ ] `...FORECAST_READING_PASSAGES_<N>` appended to `DEFAULT_READING_PASSAGES`
      tail in src/data/defaultReading.ts (with import).
- [ ] `npm run validate:content` → 0 errors. `npx tsc --noEmit` → clean.
- [ ] Run-log line appended to docs/content-forecast.md §5.
- [ ] Commit on `auto/forecast-content-YYYY-MM` and push.
