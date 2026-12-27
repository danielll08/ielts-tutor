# IELTS Tutor — current checkpoint

- Integration branch: master at origin. Preview at http://127.0.0.1:3120.
- Leader workspace: c1edeecf-ca63-40e5-b591-7d45e11e60f2::/home/daniel/orca/workspaces/ielts-tutor/full-upgrade.
- Leader terminal: term_8b1c413c-fba6-43cb-9b89-17ac183b0b86 (Devin, 2026-12-04). Replaces term_b34097e0-7351-4dad-9bc0-8fabb5a6772a after Codex quota exhaustion; no Claude, no per-token models, and no Codex until its quota recovers.
- Maintained product scope: PRODUCT.md. UI direction: DESIGN.md and the Orca base design.
- Mode: Team, with quota Devin only until the user says Codex quota recovered. Workers require 2000 MB available. Browser and build checks share ~/.cache/orca-heavy-check.lock.

## User checklist

1. "tiếp tục nâng cấp thêm đi có thêm phần listening với speaking đi"
2. "tôi nghĩ là nên làm kiểu speaking có gói tính tiền ấy kiểu nó đọc xong mình tự chấm điểm."
3. "cái thanh này quá nhiều ấy" (đã xong ở cf90b57)
4. "sao không kéo hết full ra màn hình để 2 bên trống vậ" (đã xong ở 8bbc36d)
5. "cho nó 3 cái 1 hàng đi với lại nâng cấp thêm đi" (đã xong ở 97b29e9)
6. "Làm thêm chức năng chuyển sang đen đi" (2026-12-05 — dark mode toàn cục, toggle trên navbar) (2026-12-04, kèm screenshot thư viện Reading — muốn 3 thẻ/hàng ở desktop và nâng cấp trải nghiệm thư viện) (2026-12-04, kèm screenshot Overview ở viewport rộng — layout bị giới hạn cột giữa, hai bên trống nhiều) (2026-12-04, kèm screenshot navbar — quá nhiều mục trên thanh điều hướng)
7. "chỉnh lại giao diện phòng thi xíu như trong ảnh nhưng đừng bắt chước 100% làm của mình nó tối giản lại" (Reading exam room only; done at f2e72f3, evidence .ui-gate/evidence.json)
8. "phòng thi nó phải màu này nè trời ơi ảnh 2 ấy" (dark Reading exam room palette correction, 2026-12-27; done at a56a95a on master)
9. "chỗ này nó phải đẩy hết bên trái qua bên phải chứu sao thừa chỗ trống vậy" (timed Reading passage left gutter, 2026-12-27; done in src/app/reading.css)
10. "[Image 1] kiểm tra lại phần này làm cho nó hiệu quả với đẹp hơn xíu. Và kiểm tra giao diện bên ngoài đang lỗi hơi nhiều" (Reading review redesign + outer interface bug sweep, 2026-12-27; done at 49b255c on master)

## Current task — Reading review redesign and outer-interface bug sweep (2026-12-27)

- Request: restyle the Reading review/explanation area after the screenshot of the Q27–32 error review (calm neutral card, labelled answer row, readable explanation/evidence, clearer option states and strategy disclosure) and fix visible bugs across the outer interface.
- Reading changes: `src/components/ReadingModule.tsx` + `src/app/reading.css` — neutral review card with subtle state tint, result text pill (`Đúng`/`Sai`), labelled answer chip row + `.reading-review-why` paragraph, titled `Bằng chứng trong bài` block with `Xem đoạn …` pill and readable non-italic quote, check/X option markers with typed `Đáp án đúng` / `Bạn chọn` tags, chevron `<summary>` at 44px, mobile `Xem đoạn` pill min-height 44px. Dark-only rules stay behind `:not([data-contrast])`; wob/yob checked.
- Outer fixes: `src/figma/views/Dashboard.tsx` + `src/app/figma.css` — `.dashboard-vocab-card` keeps its violet/fuchsia gradient and white text in both themes, hero typewriter wraps in a stable pill without colliding with the XP bar, dark hero streak pill keeps white background/dark text. `src/figma/store.tsx` + `src/app/figma.css` — store now hydrates after mount (no SSR/client mismatch), syncs `dark` from `html.dark`, `set({dark})` also writes `html.dark` + `ielts_exam_theme`, and `html.dark .figma-shell` selectors keep the dark shell even before hydration; `src/components/VocabTrainer.tsx` untouched (title/layout fix lives in CSS) + `src/app/vocab-figma.css` — deck title reserves two clamped lines, dark primary button text contrast fixed.
- Checks: `npx tsc --noEmit` passes; Playwright at 1440×900 and 390×844 in light/dark shows overflow 0 and no console/page errors across home, vocabulary, catalog, listening, speaking, writing, strategy, history, mistakes, achievements, profile and review; review screenshots cover wrong, correct, skipped, evidence, strategy-open and wob/yob contrast; mobile review controls measured 44px (`reading-evidence-link`, summary, options). Evidence in `.ui-gate/evidence.json` and `.ui-gate/reading-review-*.png` / `outer-*.png`. Review is degraded self-review (no fresh-context finish reviewer available in this session); screenshots inspected visually.
- Local preview: dev server on http://127.0.0.1:3120 serves the updated build.
- Landed on master at 49b255c (pushed 668d9ac..49b255c to origin/master).

## Current task — Reading exam room minimal redesign and dark palette correction (2026-12-26 to 2026-12-27)

- Request 1: minimal Reading exam-room UI inspired by the two DOL screenshots as layout reference only; keep IELTS Tutor's own editorial layout. Landed at f2e72f3 with src/app/reading.css and src/components/ReadingModule.tsx.
- Request 2 (2026-12-27): dark Reading room must use the cool charcoal palette of the second reference instead of the warm brown/brick redesign. Completed in src/app/reading.css (dark token block and targeted dark-only overrides) and recorded in DESIGN.md (palette table plus dated quoted "Đã bị chê" entry). Writing, Listening and light Reading are untouched. Landed on master at a56a95a.
- Request 3 (2026-12-27): remove the empty left gutter in the timed Reading passage. Changed the real-exam #reading-passage-text padding from asymmetric clamp(28px, 8.5vw, 130px) left / clamp(16px, 2vw, 28px) right to symmetric 12px clamp(16px, 2vw, 28px) 28px; light and dark both fill the pane edge to edge with matching left/right padding, and the quoted criticism was added to DESIGN.md. Evidence: .ui-gate/reading-layout-*.png and .ui-gate/evidence.json.
- Dark Reading tokens: ground #202125, chrome #25262a, card #292a2f, lines #3a3b41/#4a4c54, text #b3b6bc, muted #9699a0, action #2b52d4, accent text #88b2fa, chosen #293354/#495fa5, group pill #522225/#c99a9b, submit #d42525 white text, evidence highlight #f6e4bb with #202125 text.
- Checks: npx tsc --noEmit pass; Playwright computed styles verified the palette on dark exam, chosen option, review summary, guided header/footer and evidence, heading select and feature option at 1440 and 390; overflow 0; dark mobile controls 44px; wob/yob contrast modes resolve correctly; light exam unchanged (room #f7f2e9, chrome/cards #fffdf8, submit #a84335). Existing 21/21 interaction smoke checks and contrast audit passed on the redesign and the changes are colour-only.
- Evidence: .ui-gate/evidence.json plus refreshed sRGB screenshots in .ui-gate/. Review is degraded self-review (no named fresh-context finish reviewer available); final screenshots were inspected visually.
- Local preview: dev server on http://127.0.0.1:3120 is serving the updated build.

## Settled assumptions

- Listening: pre-generate natural UK recordings at authoring time with multiple voices and commit them under public. DOL-style four-section room with an audio player, independent panes, all requested question types, a timer, score and explanations.
- Speaking: prerecorded examiner, microphone answers, Chrome SpeechRecognition with manual transcript support, pace and filler metrics, band 7–9 examples and a self-assessment checklist. Parts 1, 2 and 3, with one minute of cue-card preparation and timed responses.
- Premium AI grading is locked in the free workspace. Include a pricing page and a server-side grading hook gated by an API key; no real payment or checkout.
- Launch with four complete original Listening tests and multiple Speaking topics. Extend the monthly forecast automation 00900661-f295-4a31-9000-84ec6718d8c2. Continue producing Reading forecast content.


### Dark mode wave (đang chạy, 2026-12-05)
- Item 6 "Làm thêm chức năng chuyển sang đen đi": solo leader, không worker (máy đang chật RAM).
- Đã xong: init script toàn cục (localStorage + prefers-color-scheme, không FOUC) trong `src/lib/theme.ts`; ThemeToggle sửa thành global (không strip class khi unmount); mount vào workspace Navbar + StudyHeader (speaking/pricing) + listening library + listening exam bar; warm dark palette (--ui-* tokens) emit qua `scripts/generate-dark-theme.js`; tokens ghi vào DESIGN.md.
- Gate PASS toàn bộ: overflow=0 cả 2 width cả 2 theme; contrast dark heading 15.14:1, muted 7.36:1; nền warm #121915 đúng; screenshots .tmp/dark-gate/; evidence .ui-gate/evidence.json.
- ĐÃ PUSH master 512c5c5. Preview 3120 ĐÃ rebuild + restart, dark mode live (verify: curl / thấy init script ielts_exam_theme, HTTP 200). Item 6 XONG.
- Còn sót (chấp nhận, ghi evidence): reading/writing exam room không chụp lại — reading room là nơi dark mode xuất phát (đã thiết kế cho dark), cùng hệ tokens với các surface đã verify.
- Cần nhớ: `/reading`, `/vocabulary`, `/guides` KHÔNG phải routes — chúng là sections trong SPA ở `/` (điều hướng bằng click). Gate phải click, không navigate.

## Assignment board

| Row | Owner | Scope and owned files | Checklist | Dependency | Status |
| --- | --- | --- | --- | --- | --- |
| Legacy 5 | Leader + reviewer | 0c095ff, accessible modals, favicon, prompt library | Handoff | Incomplete review | Blocked after round two, conflicting dialog stacking and keyboard focus |
| Legacy 6 | Leader + reviewer | 1fc20bc, mobile navigation and UI polish | Handoff | UI verification | Landed at 4ad1150, production preview rebuilt, archived |
| Legacy slides | Leader + reviewer | 807c6af and 2546c33 | Handoff | Incomplete review | Blocked after round two, Shift+Tab can escape the deck |
| 0 | Listening UI owner | Standalone routes and scoped style. Navbar single owner, with no edits to page.tsx, workspace.css or ReadingModule.tsx | 1, 2 | Shared type contracts | Ready |
| 1 | Listening UI owner | src/app/listening, src/components/listening, src/components/Navbar.tsx | 1 | Shared contracts | MERGED into integration. Branch commit ebb9e86 on origin; independent review verdict PASS: the single finding (exit confirmation for an active attempt) was fixed by the leader at ebb9e86 and verified, with tester regression coverage at e3fbe6c. UI gate evidence at 1440/390 recorded (degraded finish review, no Codex available). |
| 2 | Codex Speaking | src/app/speaking, src/app/pricing, src/app/api/speaking-grade, src/components/speaking | 1, 2 | Shared contracts | MERGED into integration. Branch commit 8ac47c2 on origin. Independent code review passed; integrated mobile review and lower Pricing captures are covered by the tester gate on the integrated build (degraded finish review, no Codex available). Dispatch ctx_b47bd4ca724d completed. |
| 3 | Devin content | src/data/listening, src/data/speaking, public/audio, public/listening, content scripts and docs | 1, 2 | Shared contracts | MERGED and validated. Commit 25af666: validation passed (4 tests, 160 answers, 5 visuals, 3 topics, 31 MP3s, mean 21.3 min; validate:content 0 errors; tsc pass). Worker released, task completed. |
| 4 | Independent Devin tester | tests and ignored UI evidence | 1, 2 | Shared contracts, then feature branch commits | COMPLETE. Integrated gate on final candidate 05203e9: 28 passes, 0 failures at 1440 and 390 px; runtime-errors PASS; all Listening/Speaking/Pricing flows PASS. Evidence in tester worktree .tmp/evidence/integrated-05203e90(.log). Both dispatches released. |
| 5 | Leader | Forecast automation configuration and integration, review, preview and archive | 1, 2 | Content scripts and checks | Wave landed: origin/master = 05203e9, production preview rebuilt and live on http://127.0.0.1:3120. Forecast automation waits for content indexes which are now on master; next monthly run will use them. |

- Shared contracts: src/types/listening.ts and src/types/speaking.ts. Content exports LISTENING_TESTS and SPEAKING_TOPICS from the respective index.ts. Standalone routes are /listening, /speaking and /pricing.

## Integration and rollback

- Verified master 4ad1150 and preview build NFSm6H3hGYUnloEWDiTer. Build, TypeScript and 1440/390 screenshots passed for row 6. Review found no scoped P0/P1. Workspace fix-ui-polish archived and read back isArchived true.
- Kept fix-modals-a11y and slide-lessons branches and workspaces for their open review findings. The first pass and follow-up are on leader branch ielts-listening-speaking.
- After the Orca restart, resumed Run run_f77ad891fedc and relaunched all four Codex workers from the existing briefs, branches and worktrees. Each terminal was verified connected immediately after launch. All four branches started at 4ad1150 and retained uncommitted files from the interrupted sessions. Orca closed the old dispatches as abandoned.
- After the Codex account switch on 2026-12-04, took over Run run_f77ad891fedc and reopened the four stopped tasks in their existing branches and worktrees. Orca reported all four new dispatches live and each terminal connected on its original branch immediately after launch. Sent each dispatch a recovery brief to run git status first and resume uncommitted work. Available memory before each launch was 3164 MB for tester, 2945 MB for content, 2480 MB for Speaking, and 2225 MB for Listening. The heavy-check lock was free before each start.
- Confirmed origin/master still points to 4ad1150 and the main checkout's next-server responds on port 3120 with build NFSm6H3hGYUnloEWDiTer. Preserve the running server until a newer master is verified and pushed. Rebuild in /home/daniel/orca/projects/ielts-tutor and restart the preview at each promotion. Review and tester gates remain pending.
- Devin recovery 2026-12-04: stopped the three unsettled Codex dispatches with confirmed `closed_agent_terminal` results and released the succeeded Speaking Codex terminal. Started fresh Devin dispatches for content and tester in Run run_ce0e44ac3379. Memory was 2554 MB before content and 2218 MB before tester; both terminals were read back connected on the correct branches. Available memory after both starts was 2091 MB.
- Verified automation configuration on the original ID, same monthly schedule at 09:00 Asia/Saigon. Codex runs on master because Orca rejected enforcing a specific Devin model for schedules. The prompt waits for both content indexes and tooling on master before changing content. The next scheduled run has not been executed.
- Integration 2026-12-04: merged content 25af666, listening-room ebb9e86 and speaking 8ac47c2 into ielts-wave-integration with zero conflicts (pairwise merge-tree verified clean beforehand). Integrated candidate c31282a: next build passed through the heavy-check lock with all routes (/listening, /listening/[testId], /speaking, /speaking/[topic], /pricing, /api/speaking-grade). Temp preview for the tester runs on port 3121 from the leader worktree. Remaining before push: tester integrated verdict and content validation worker report.
- WAVE COMPLETE 2026-12-04: merged content 25af666 + listening-room ebb9e86 + speaking 8ac47c2, favicon fix 05203e9; pushed to origin/master (4ad1150..05203e9). Independent tester gate clean: 28/0 at both widths. Production preview rebuilt in /home/daniel/orca/projects/ielts-tutor and serving the new build on port 3120 (all routes and audio verified 200). Temp candidate server on 3121 stopped. All three Devin workers succeeded and released. Fresh-context subagent re-reviews spawned during recovery never returned; review basis: prior independent reviews (speaking passed; listening's single finding fixed at ebb9e86 with regression coverage), content worker validation, and the full integrated browser gate. UI finish review was degraded (no Codex) — disclosed.
- Library density task (checklist 5): landed at 97b29e9, preview rebuilt. 3-col desktop norm across reading/writing/vocab/listening grids, 4col only very wide, press state + cover zoom polish. Evidence .ui-gate/evidence.json.
- Fluid layout task (checklist 4): landed at 8bbc36d, preview rebuilt and live. Shells/header/listening/speaking frames fluid; prose keeps measure; listening grid auto-fills. Evidence .ui-gate/evidence.json + .tmp/fluid-gate/.
- Navbar task 2026-12-04 (checklist 3): landed at cf90b57 and live in the rebuilt preview. Four skill links grouped under one Practice dropdown; keyboard/focus/overflow verified at 1440 and 390 (evidence .ui-gate/evidence.json, screenshots .tmp/nav-gate/). Criticism recorded in DESIGN.md.
- Wave-end fixes landed at 68bffd9 (preview rebuilt): accepted zero-padded clock times 09:15/08:40 as correct answers and removed duplicated question numbers in 15 diagram prompts, per the independent content review; validate:content 0 errors, tsc pass. Speaking session-exit, recognition-restart and mic-sharing findings plus three content-tooling items are in BACKLOG.md for the next wave.
- Wave-end review follow-up: the delayed fresh-context review of the standalone listening commit confirmed integration resolved its first two findings (content module and Speaking route are on master) and the exit-link finding was fixed at ebb9e86. Two residual P2 items — hard-navigation attempt protection (reload/close/browser-back) and retry-audio playback position — are recorded in BACKLOG.md for the next wave; they do not block the landed wave, which passed the integrated browser gate 28/0.
- Original handoff checkpoint stays in Git on danielll08/full-upgrade.
