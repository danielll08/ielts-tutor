# IELTS Tutor workflow state

- Leader workspace: `id:c1edeecf-ca63-40e5-b591-7d45e11e60f2::/home/daniel/orca/workspaces/ielts-tutor/full-upgrade`
- Leader terminal: `term_fe233850-09ad-43a0-80d5-b957e05ebb09` — fresh Devin session in this worktree (handoff on 2026-12-02 ~01:55 because the first leader session hit the context limit; history: take-over from Codex terminal `term_6343ccbd` in the main checkout earlier that day).
- Integration branch: `master`. Deploy = push `master` to `origin` (github.com/danielll08/ielts-tutor). User explicitly authorized push ("làm xong cứ đẩy hết lên github"), overriding the older "local integration only" line.
- Product scope: [PRODUCT.md](../../PRODUCT.md)
- Design: [DESIGN.md](../../DESIGN.md) + base design `~/orca/agent-policy/DESIGN-goc.md`
- Agents allowed this wave: Codex and Devin Free only (no paid Devin, no Claude).
- Memory floor: start a worker only while `free -m` available >= 2000 MB. Heavy checks (build, browser) through `~/.cache/orca-heavy-check.lock`, one at a time.
- Verification per round: `npx tsc --noEmit`, `npm run build`, headless screenshots at 1440 px and 390 px for every changed screen.

## User checklist (verbatim, 2026-12-02)

1. "nâng cấp toàn bộ website ielts" — upgrade the whole site.
2. "Mọi chỗ cứ test xong làm test xong lại đến khi nào cực kì đẹp và hoàn hảo thì thôi" — test-fix-test loop until beautiful and perfect.
3. "đặc biệt là cần phải giao diện đẹp tôi cần thứ đó" — beautiful UI is priority #1.
4. "chức năng reading như bên dol ielts ấy như vậy là tốt nhất" — DOL-style Reading: split passage/questions panes scrolling independently, all question types (T/F/NG, matching headings, multiple choice, summary/sentence completion), highlight, timer, scoring + answer explanations.
5. "Nghiên cứu thêm nhiều đề bài ielts cho 1 con devin tự động 1 tháng set up thêm bài nhưng bài phải sát với đề thi thật giống forecast" — research real forecast-style exam topics, add many passages close to real exams, and set up an automated mechanism that keeps adding tests on a schedule.
6. "làm xong cứ đẩy hết lên github" — push everything to GitHub when done.

## Assumptions (user asleep, full authority granted — no questions asked)

- Keep the existing green/ivory study-workspace identity (already aligned with the base design: warm light background, one muted accent, DM Serif Display + DM Sans). "Upgrade" = polish, coherence, states, motion and craft — not a palette swap.
- DOL-style means: exam room with passage left / questions right, each scrolling independently from 1024 px, question navigator, highlight + dictionary, timer bar, grouped rendering per question type, results with band score and per-question explanations; mobile keeps the pane-switch behaviour already documented in DESIGN.md.
- Content automation = Orca scheduled automation running a documented prompt that adds one forecast-aligned passage, plus `scripts/` tooling for authoring/validating content. REGISTERED 2026-12-02: automation `ielts-tutor monthly forecast passage` (id 00900661-f295-4a31-9000-84ec6718d8c2), cron `0 9 1 * *` (monthly, day 1, 09:00), provider devin, new worktree per run; adds one validated passage on branch `auto/forecast-content-YYYY-MM` (branch is pushed for a human/leader to merge — automation does not merge to master).
- New content is authored for IELTS Tutor in forecast/recent-real-exam style; no verbatim copying of Cambridge tests (copyright).

## Assignment board (wave: full upgrade)

| # | Assignment | Owner (agent, worktree) | Owned files | Checklist items | Waits for | Branch | Status |
|---|------------|-------------------------|-------------|------------------|-----------|--------|--------|
| 1 | UI owner: tokens, shared styles, all non-reading screens, dead-CSS cleanup, deep links | Dev 1 (devin, released) | `src/app/**` except `reading.css`, `src/components/` except reading-owned, `DESIGN.md`, `PRODUCT.md` | 1, 2, 3 | — | `danielll08/dev1-ui-owner` | DONE — merged 02b7926 pushed. Review: 2 WILL BREAK deep-link bugs found and fixed (c58da0d). tsc clean, build pass, UI gate done (15 screenshots + finish review). |
| 2 | DOL-style Reading room + review nits | Dev 2 (devin, released) | `src/components/ReadingModule.tsx`, `src/components/ReadingGuidedReview.tsx`, `src/components/reading/**`, `src/app/reading.css` | 4, 1, 3 | — | `danielll08/dev2-reading-room` | DONE — merged e8398ff + nits 312c0f1, both pushed. Review SHIP, UI gate done. Tablet navigator nit kept intentionally. |
| 3 | Forecast-realistic Reading content (new passages, all question types, explanations, vocab) + content tooling (`scripts/`) + automation docs | Dev 3 (devin, released) | `src/data/**`, `scripts/**`, `docs/content-forecast.md`, `README.md` | 5 | — | `danielll08/dev3-forecast-content` | MERGED at 9a7d4eb, pushed to origin/master. Review fix (potato Q6-9 summaryTemplate) applied; validate 0 err, tsc clean. Automation registered (00900661, monthly day-1 09:00). |
| 4 | Tester: walk every screen and core flow at 1440/390 px, end-to-end like a learner | Tester (devin, released; will re-run on the integrated build at wave end) | `tests/**` | 2 | — | `danielll08/tester-e2e` | SWEEP DONE — plan covered, bugs routed; tests/ committed + pushed (1d4037b). Wave-end re-test pending. |

Contract: `src/types/reading.ts` (leader-owned; existing question types cover all needs — change requests route through the leader). Hot-file resolution: `workspace.css` keeps single owner Dev 1; Dev 2 styles its screens in the new `reading.css` scoped under `.reading-room`; `page.tsx` single owner Dev 1 — Dev 2 keeps the `ReadingModule` exported API unchanged.

## Tester findings (routed)

- P3 selection toolbar leaks over submit modal/results/guided review → sent to Dev 2 (ReadingModule), fold into current work.
- P3 blue/purple accents in Writing + History empty states vs DESIGN.md green → sent to Dev 1, fold into token work.
- LOW writing catalog has no resume-draft affordance on topic cards → sent to Dev 1 (design call).
- TRIVIAL "Welcome back" greeting for brand-new accounts → sent to Dev 1.
- Limitation (not a bug): dictionary lookup and AI grading need an Anthropic API key — not present on this machine; live grading/dictionary quality untested.

## Wave-end phase (running — checkpoint for handoff)

- Production build on master 02b7926: PASS (rc=0). Serving at http://localhost:3120 (npx next start -p 3120 in main checkout; log .tmp-next-start.log — delete at wave end).
- Tester re-run on integrated build: ctx_a11879837852 (devin, tester-e2e worktree) — in progress, x-*.png screenshots landing in tests/screenshots/.
- 20-point check results so far (full list in `.tmp/wave-end-findings.md`):
  - Group 1 consistent design: DONE, no P0/P1; P2 off-token difficulty labels + two chip conventions + empty-state icon treatments.
  - Group 5 before launch: DONE — **P1 no favicon** (no icon files anywhere, layout.tsx has no icons field) + P3 achievements CTA + P3 icon-only featured CTA.
  - Group 4 real-user flows: DONE — **P1 Settings/ExamMode/TopicLibrary modals not keyboard-accessible** (no focus trap/Escape/backdrop, ~41 tabs to Close) + P2 focus escape in Dictionary/Auth + P2 focus ring 18% opacity + P2 Vietnamese labels in English results UI + P3 icon-only buttons no aria-label + P3 tabs don't pushState + P3 date field 4 tab stops.
  - Group 2 phone: DONE (reconstructed from /tmp/ui-check-phone/audit.json — helper agent lost at handoff): **P1/P2 top-nav clips "Vocabulary"+"Study guides" off-viewport at 390/360px on all tabs** + P2 small tap targets on dashboard + P3 22px icon buttons.
 - Group 3 states: DONE from 52 evidence PNGs (verify.mjs round-2 skipped — Esc/backdrop already proven P1 by group 4): no new P0/P1; P3 empty "Recent activity" heading.
 - Auditor: DONE from /tmp/ui-audit evidence: **P1/P2 TopicLibraryModal cards render images over titles** (IMG.object-cover covers h3, grid rows collapse to 62px) — modal unusable as picker.
 - Tester re-run (ctx_a11879837852): DONE — all key flows PASS; routed bugs verified fixed; NEW P2: `?modal=mode` deep link opens mode picker over dashboard, never sets activeTab='writing' (page.tsx); LibraryHero/navbar overlap NOT reproduced — closed.
- Fix rows (disjoint files):
  - Row 5 (STARTED): modals a11y + deep link + topics card layout + favicon — worker A, devin, worktree `fix-modals-a11y`; owns `src/components/{SettingsModal,ExamModeModal,TopicLibraryModal,DictionaryModal,AuthModal}.tsx`, a shared dialog-a11y hook (new file ok), `src/app/page.tsx` (deep-link lines only), `src/app/layout.tsx`, `public/` icons.
  - Row 6 (STARTED): UI polish — mobile nav, difficulty tokens, chip convention, focus ring, tap targets, empty states, glyph badges, EditorialHero kicker, CTA/aria labels, VN-label decision — worker B = UI owner, codex, worktree `fix-ui-polish`; owns `src/components/Navbar.tsx`, `src/app/workspace.css`, `src/components/Dashboard.tsx`, `src/components/{Profile,Mistakes,History,Achievements}View.tsx`, `src/components/HighlightedEssayView.tsx`, `src/components/EditorialHero.tsx` + call sites, ReadingModule.tsx badge/label lines only.
- P3 → BACKLOG/next wave: STATUS casing, History Title Case, tabs pushState, exam-date 4 tab stops, mobile exam-header wrap (needs verify), dict error vs empty state, achievements serif titles.
- Open leftovers from Dev 1 report: glyph badges ★⚠✎ (→ row 6); EditorialHero kicker ignored (→ row 6); DM Serif via Google Fonts (accepted); LibraryHero/navbar — closed (tester could not reproduce).
- NEXT STEPS: workers run → review → merge → final tester confirmation → archive worker workspaces (archive-workspace.cjs) → write .tmp/final-report.md + post worktree comment → Vietnamese final report per checklist.
- Done means pushed to origin/master (deploy = GitHub push, user-authorized).

## Open branches

- `danielll08/full-upgrade` (leader working branch, fast-forwarded to master c13f72e)
- `danielll08/dev1-ui-owner`, `danielll08/dev2-reading-room`, `danielll08/dev3-forecast-content`, `danielll08/tester-e2e` — worker branches
