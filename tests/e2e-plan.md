# IELTS Tutor — end-to-end check plan

Tester: `tester-e2e` worktree. App under test: integrated build on this branch
(`git merge origin/master` before each round). Dev server: `npm run dev -- -p 3114`.
Viewports: **1440×900** (desktop) and **390×844** (mobile) — every screen, both sizes.

Tools: headless Chromium screenshots + small CDP/Node scripts in `tests/` for
clicks, scroll, localStorage injection and clock control. Screenshots go to
`tests/screenshots/` named `<area>-<1440|390>.png`.

Known limitation: no Anthropic API key — Writing **grading itself** cannot run.
Test all UI states around it (empty essay, <50 words, missing key error,
loading state via a stubbed `/api/grade` fetch if feasible) and report the gap.

## 0. Gates (run first, re-run after each merge)

- [ ] `npx tsc --noEmit` clean
- [ ] `npm run validate:content` clean
- [ ] `npm run build` via heavy-check queue (flock `~/.cache/orca-heavy-check.lock`, ≥2000 MB avail)
- [ ] App boots on :3114, no console errors on load (both viewports)

## 1. Screen-by-screen checks

### 1.1 Overview / home (`Dashboard`)
- [ ] Renders hero, practice panel, shortcuts to Mistakes / Writing / Vocabulary / Guides / Achievements / History
- [ ] Single primary practice action; photograph present at 1440, mobile layout reserves study actions (DESIGN.md)
- [ ] Start a sample passage → Reading exam opens on that passage
- [ ] "Continue" a saved attempt shows when a draft exists (seed `ielts_reading_drafts`)
- [ ] Stats reflect seeded `ielts_reading_history` / `ielts_submission_history`
- [ ] Empty state (fresh localStorage) looks intentional, not broken

### 1.2 Reading catalog (`ReadingModule` catalog mode)
- [ ] All passages listed (~22: default 4, forecast 4, more 3+4+4+3)
- [ ] Each card shows title/subtitle/question count; history badge if attempted
- [ ] Timed vs untimed choice on launch (`ExamModeModal` or inline)
- [ ] Preset filter by question type (from Guides/Mistakes) shows only matching passages and can be cleared

### 1.3 Reading exam room
- [ ] Two panes ≥1024 px: passage left, questions right; one pane below with a switcher
- [ ] Timed mode: countdown runs, warning state near expiry, auto-submit at 0
- [ ] Untimed mode: no countdown; pause/continue works
- [ ] Answer every question type present in the passage: TFNG, YNNG, single MCQ, multi-select MCQ, matching headings, matching information, matching features, fill-in-blank (incl. `summaryTemplate` blanks — potato Q6-9 regression)
- [ ] Question navigator: attempted/unattempted counts, jump to question, flag/unflag
- [ ] Tab/group switcher width fits the question pane (past lesson)
- [ ] Highlight text in passage (yellow), click to remove, persists across pane switches
- [ ] Select word → dictionary tooltip/modal
- [ ] Scratchpad, vocab drawer, exam help modals open/close; keyboard shortcuts don't fire while a modal is open
- [ ] Submit → confirm modal → results in the question pane
- [ ] beforeunload warning mid-exam (best-effort in headless; note if untestable)

### 1.4 Results + explanations
- [ ] Score, band, time spent, accuracy by question type
- [ ] Review filter chips (all/incorrect/correct/flagged) + type filter; a filtered-out question cannot be left selected (past lesson: excluded question must not strand learner on empty destination)
- [ ] Per-question explanation with evidence paragraph/sentence
- [ ] "Find evidence" opens the passage pane scrolled to the right paragraph, phrase highlighted
- [ ] On mobile, evidence jump switches to passage pane and lands on the evidence
- [ ] Retake / back-to-catalog actions work; retake does not duplicate history

### 1.5 Guided Review (Biomimicry bm-q*, Measuring the Hours tk-q*)
- [ ] Opens after submit from missed questions; falls back to full walkthrough on a perfect result
- [ ] Compact header with passage name + `n/N` progress + exit link; question nav persistent
- [ ] One Vietnamese conclusion first; decisive English phrase emphasised on pale green; submitted answer visually secondary; extra strategy behind a disclosure
- [ ] "Open passage" shows passage with the same decisive phrase marked + persistent return-to-question control
- [ ] Next/previous moves through queue; exit returns to the same results context
- [ ] Works in timed and untimed results
- [ ] Mobile: pane switch during guided review keeps each pane's scroll position (past lesson)

### 1.6 Writing
- [ ] Catalog: filters (all/task2/task1 academic/task1 general), search, prompt count, featured card, Task 1 chart preview renders
- [ ] Exam mode modal → timed (countdown + min words) and untimed start
- [ ] Editor: autosave draft to `ielts_writing_drafts` (~400 ms debounce), word count, chart for Task 1 academic
- [ ] Exit with text → confirm dialog → draft preserved; reopen same topic → draft restored
- [ ] Submit empty → error; <50 words → error; submit without API key → error banner states the key problem
- [ ] Loading state visible while grading (stub fetch if needed)
- [ ] Results view (`GradingResultView`): bands, criteria, corrections, rewrite — verify with a **mocked** `/api/grade` response; note live grading untested
- [ ] AI topic generation without key → error path
- [ ] History item click restores a past result view

### 1.7 Mistake notebook (`MistakesView`)
- [ ] Seed missed questions via a real exam (preferred) or `ielts_reading_history`
- [ ] Entries grouped/show question type, passage, evidence
- [ ] "Practise this type" → Reading catalog filtered to that type → launching keeps the same type (past lesson)
- [ ] "Open guide" → Guides opened at the matching guide type
- [ ] Mark-as-reviewed updates `ielts_mistakes_reviewed`
- [ ] Empty state

### 1.8 Vocabulary (`VocabTrainer`)
- [ ] First-time learner: passage-word starter session offered; due/new/mastered filters behave (unseen library words ≠ scheduled review — past lesson)
- [ ] Recall session caps at 5 cards (`REVIEW_MAX_CARDS`); done state + session tally
- [ ] Rating updates `ielts_vocab_progress` box + due timestamp (check next-review countdown/labels)
- [ ] Word library list, status filters, AddWordPanel, MatchGame
- [ ] "Review words" link from a finished Reading passage opens trainer scoped to that passage (`vocabPassageId`)
- [ ] Save-word (★) flows into `ielts_saved_vocabulary` and the notebook deck
- [ ] Pronunciation button calls `playPronunciation` (no crash headless)

### 1.9 Study guides (`GuidesView`)
- [ ] One worked example leads; explanation behind disclosure
- [ ] Direct route to matched practice → Reading preset for the same type (past lesson)
- [ ] Deep link from Mistakes opens the right guide (`guideType`)
- [ ] All question types listed

### 1.10 History / Profile / Achievements
- [ ] History lists writing + reading entries, opens each correctly, clear-all confirm
- [ ] Profile: user fields, target band, exam date persist (`ielts_users`, `ielts_target_band`, `ielts_exam_date`)
- [ ] Achievements: locked/unlocked states, `ielts_achievements_seen` updates
- [ ] Onboarding wizard shows once for a non-onboarded user and not again
- [ ] Sign in / sign up modal, settings modal (API key save → `ielts_anthropic_api_key`), theme toggle
- [ ] Dictionary modal + Ctrl-K / Alt-D shortcut, dictionary history (`ielts_dict_history`)

## 2. Core flows end-to-end (priority order)

1. **Reading golden path**: Overview → pick passage → timed exam → answer ≥3 question types → highlight → flag one question → submit → results → explanation → evidence jump → guided review → back to results.
2. **Timed deadline**: start timed attempt → record `deadlineAt` → advance system clock past it → reload → saved answers auto-grade into history. Two tabs on the same timed draft → single history entry (past lesson).
3. **Untimed pause/resume**: answer some → leave → draft saved → continue → state intact.
4. **Mistakes loop**: fail questions on type X → Mistake notebook → practise type X → catalog preset → run → results → reviewed marking.
5. **Guide loop**: Guides → pick type → worked example → practise → lands on matching-type questions.
6. **Vocab loop**: finish a passage → "review words" → session of ≤5 → rate cards → due schedule updates → notebook deck.
7. **Writing loop (limited)**: pick Task 1 academic + Task 2 → write draft → verify autosave → submit → error path without key; repeat with stubbed grade response to see results + history write.
8. **Fresh-user vs returning**: clear storage → onboarding → first-run states; then seeded storage → returning-user states.

## 3. Responsive & visual checks (every screen, both sizes)

- [ ] No horizontal scroll, no clipped controls, nav usable at 390 px
- [ ] Reading room: pane switch keeps each pane's scroll position (past lesson)
- [ ] Evidence jump on mobile switches pane AND lands on evidence (past lesson)
- [ ] Guided review reachable/readable at 390 px; next action stays in reach while navigating evidence (past lesson)
- [ ] Tab bar in question pane fits at 1440 and at ~1024 boundary
- [ ] Colour tokens: bg `#f5f7f7`, text `#1c1917`, heading `#203e38`, primary `#285c43` — spot-measure computed styles
- [ ] Fonts: DM Serif Display headings, DM Sans body, tabular numerals for counts/time

## 4. Regression list (from feedback-log.md)

- Draft saved by an **old-shaped** `ielts_reading_drafts` entry resumes (or is safely discarded if IDs changed)
- Timed attempt: manipulate `Date.now`/deadline rather than waiting
- Filtered review: selecting a question then filtering it out must not leave empty detail
- Question-pane tabs vs pane width after the two-pane split
- Not Given explanations verified against actual evidence
- Old prompt-wording changes → changed question IDs must not silently reuse stale answers

## 5. Bug report format (send per batch)

`screen | steps | expected | actual | screenshot path | severity (P0 crash/data loss, P1 broken flow, P2 visual/UX, P3 polish)`

## 6. Coverage log (final)

Run evidence: tests/flow-*.mjs scripts + tests/screenshots/*.png.

| Area | Result |
|---|---|
| Home/dashboard, catalog (filters/search/pagination, 22 passages) | PASS both viewports |
| Golden path: practice → 3 groups → submit → results → history | PASS |
| Guided review (conclusion, evidence mark, jumps, prev/next, exit) | PASS 1440 + 390 |
| Timed deadline expiry → banner → auto-grade → 1 history entry | PASS |
| Draft autosave/resume + retake-fresh | PASS |
| Mobile panes/scroll preservation/menu | PASS |
| Mistakes → matched practice | PASS |
| Guides auto-suggest + disclosure | PASS |
| Vocab recall ≤5 + due scheduling + progress | PASS |
| Writing: mode modal, editor, autosave+restore, empty-submit blocked, no-key error | PASS |
| All Q types (MI, MF, MCQ, YNNG, headings, TFNG, summary) | PASS (vf + ai-medicine) |
| Exam chrome: Find-in-Text, Notes scratchpad, font, ratios, highlight+clear | PASS |
| Timed Hide/Show timer (no pause — by design) | PASS |
| Auth: sign-up → 3-step onboarding → profile; sign out/in; wrong-pw error | PASS |
| Ctrl+K dictionary; dictionary needs API key (graceful) | PASS |
| Profile, Achievements, Settings modal, History empty state | PASS |
| Review-filter regression | PASS |
| Selection toolbar persists after submit | BUG reported (msg_7f8d845d1ac9) |
| Writing card lacks draft-resume affordance | LOW reported (msg_3c3407f87fe1) |
| Writing module purple/blue vs green accent | LOW/style flagged |
| 'Welcome back' for brand-new user | TRIVIAL flagged |
| npm run build | queued behind other workers (heavy-check queue) |
