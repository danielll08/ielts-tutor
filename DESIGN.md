# IELTS Tutor design

## Visual world

IELTS Tutor is an editorial learning workspace: the hierarchy and discoverability of a well-edited study collection, shaped for active practice rather than marketing or long-form browsing. The DOL IELTS sample library is a reference for clear topic introductions, visible categories and scannable learning material—not a template to copy. Keep the interface recognizably IELTS Tutor and use its real practice content, states and progress.

The light theme feels like warm paper with dark ink and a restrained brick accent. The global dark theme is warm charcoal with paper text and a softened brick accent. The Reading exam room uses its own dark palette (cool charcoal ground, blue action and selection accents, a maroon group-range pill, cream evidence highlights and a red submit action) from the second visual reference supplied on 27/12/2026, interpreted through our own layout and tokens. Use colour to identify actions, selection and meaningful states, not as decoration. Exam rooms keep familiar controls and prioritize questions, answers, timing and evidence over branding.

## Shared tokens

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page background | `--background` | `#f7f2e9` | `#201c1a` |
| Main text | `--foreground` | `#2d2925` | `#eee6db` |
| Heading | `--ui-heading` | `#302723` | `#f8efe4` |
| Primary action | `--ui-accent` | `#a84335` | `#e18a78` |
| Primary hover | `--ui-accent-hover` | `#873529` | `#efa08e` |
| Text on primary | `--ui-on-accent` | `#ffffff` | `#2a1713` |
| Deep accent | `--ui-accent-deep` | `#6b3028` | `#f0aa99` |
| Selected surface | `--ui-selected` | `#f2ded6` | `#50342e` |
| Selected text | `--ui-selected-text` | `#702f27` | `#ffd8cc` |
| Shared tint | `--ui-tint` | `#f0e5d7` | `#382b27` |
| Main surface | `--ui-surface` | `#fffdf8` | `#2b2521` |
| Secondary surface | `--ui-subtle` | `#eee7dc` | `#342c27` |
| Secondary text | `--ui-muted` | `#665d54` | `#c0b4a8` |
| Divider / field border | `--ui-line` / `--ui-field-line` | `#e1d8cb` / `#b8aa98` | `#494038` / `#716358` |
| Success | `--ui-success` / `--ui-success-tint` | `#3f7253` / `#e4efe5` | `#9dc7a4` / `#2d3c30` |
| Danger | `--ui-danger` | `#a2323a` | `#ef9a9c` |
| Caution | `--ui-caution` | `#79520d` | `#e7c17b` |

Spacing uses 4, 8, 12, 16, 24, 32 and 48 px (`--ui-space-1` … `--ui-space-7`). Controls have a 10 px radius, media 14 px, large surfaces 22 px and compact labels full rounding. Prefer clear surface changes and hairline rules to stacks of nested cards. Shadows use warm ink in light mode and deep charcoal in dark mode. Focus rings are always visible. Keep control targets at least 44 px where practical.

Use DM Serif Display sparingly for page and section headings; DM Sans is for body copy, controls and dense practice content. Keep passage lines comfortable and use tabular numerals for counts, scores and clocks. The full-width application shell uses available space; prose keeps a readable measure. Catalogs use three columns on wide desktop, two on tablet and one on mobile where content needs it.

The dark palette is generated in `scripts/generate-dark-theme.js` to `src/app/dark-theme.css`; update the generator and regenerate rather than editing generated output. Legacy Tailwind colours are progressively harmonized to these tokens; new UI should use the shared tokens directly.

Reading exam room dark palette (scoped override in `src/app/reading.css`):

| Role | Value |
| --- | --- |
| Ground / passage pane | `#202125` |
| Chrome (header, footer, pane header) | `#25262a` |
| Question card | `#292a2f` |
| Subtle / tint | `#2b2c31` / `#2f3036` |
| Lines / field lines | `#3a3b41` / `#4a4c54` |
| Text / headings / muted | `#b3b6bc` / `#b3b6bc` / `#9699a0` |
| Primary action / light accent text | `#2b52d4` / `#88b2fa` |
| Selected option | `#293354` with `#495fa5` border |
| Group-range pill | `#522225` with `#c99a9b` text |
| Submit | `#d42525`, white text, `#b91f1f` hover |
| Evidence highlight caution | `#f6e4bb` |
| Success / danger | `#6dd58c` on `#1d3326`; `#ff7a7a` on `#3a1f22` |

## Product surfaces

- **Overview:** one useful next action, based on a real saved attempt or available practice, followed by clear skill entry points. Put progress, history, goals and study tools after the next step; never invent learner data.
- **Catalogs:** introduce the skill briefly, then put search and filters next to the real content they scope. Use genuine lesson covers when available, clear question-type labels and preserved English IELTS titles/prompts.
- **Practice rooms:** keep task-specific layouts and platform-native controls. On wide screens use available workspace width; on small screens preserve the task order and prevent accidental horizontal scrolling. Reading evidence, audio context, writing editor and speaking recorder remain central to their respective tasks.
- **Results and review:** lead with the result the learner needs, show correct/incorrect/unanswered states in text as well as colour, and connect to an existing review tool only when the relationship is real. Review cards stay neutral paper with a restrained state border/tint and a text status chip; answer value, explanation, evidence quote and collapsible strategy each have their own clear, labelled hierarchy.
- **Learning tools and account surfaces:** use the same palette, typography, spacing, accessible states and modal treatment without changing their existing workflows.

The application interface is Vietnamese. Keep original English IELTS passages, question prompts, recordings/transcripts, model answers and criteria in English with appropriate language annotations. Do not add marketing banners, promotional CTAs, cookie prompts, chat bubbles, gamification pressure, unsupported personalization or copied DOL assets/copy.

## Interaction and accessibility

The primary accent is for primary actions, active navigation and meaningful selection. Correctness and other status colours always have a visible label or accessible name. Theme switching, exam contrast preferences, keyboard navigation and existing routes remain available. Support reduced motion; use transitions only to communicate state. Style text selection, scrollbars, caret, underline offset and focus from the active theme.

Reading prose and test content are not decorative: preserve their English source and comfortable line measure. The Reading room retains its two-pane workflow at wide sizes and a one-pane switch below that; result review and passage evidence must return to the same question.

## Đã bị chê

- **27/12/2026 — Reading review/explanation area and outer-interface bugs.** User (with the Reading error-review screenshot as image 1): “[Image 1] kiểm tra lại phần này làm cho nó hiệu quả với đẹp hơn xíu. Và kiểm tra giao diện bên ngoài đang lỗi hơi nhiều”. The review card was a heavy red/maroon tinted box with an unlabelled answer sentence, a low-contrast muted italic evidence quote, a duplicated “Đáp án đúng” line and a bare disclosure triangle. Keep review cards a calm neutral paper surface with a subtle state accent and an explicit `Đúng`/`Sai` chip; present the answer as a labelled chip + value row, the explanation as normal-weight readable copy, the evidence as a titled block with a clear pill action and a readable non-italic quote, and the strategy disclosure as a chevron row with a 44px target. Outside the room, the dashboard vocabulary card lost its white text to `.glass` background overrides, the hero typewriter line could collide with the XP bar at 390px, the client store caused dark hydration mismatches and stale shell classes after reload/navigation, the hero streak pill was unreadable in dark mode, and vocabulary deck titles collided with their metadata. Check these states again after any theme or shell change.
- **27/12/2026 — Reading exam room passage gutter.** User (screenshot of a timed Reading passage with a wide empty gutter on the left): “chỗ này nó phải đẩy hết bên trái qua bên phải chứu sao thừa chỗ trống vậy”. The timed exam passage body had an asymmetric left indent (`padding-left` up to `130px` against `28px` on the right), leaving a blank band and squeezing the text. Keep the passage body padded symmetrically and let the content fill the pane from left to right.
- **27/12/2026 — Reading exam room dark palette.** User (with the then-current warm dark room as image 1 and the cool charcoal exam room as image 2): “phòng thi nó phải màu này nè trời ơi ảnh 2 ấy”. The first dark redesign's warm brown/brick palette was rejected; the dark Reading room must use the cool charcoal exam palette (ground `#202125`, chrome `#25262a`, cards `#292a2f`, blue accents `#2b52d4` / `#88b2fa`, maroon pill `#522225`, cream `#f6e4bb`, red submit `#d42525`) across every exam, review and guided state. Do not ship the dark Reading room in warm brown/brick again.

## Prior product feedback to retain

- **27/12/2026 — Reading exam room layout.** User: “chỉnh lại giao diện phòng thi xíu như trong ảnh nhưng đừng bắt chước 100% làm của mình nó tối giản lại”. Use the reference screens for minimal hierarchy and colour cues, not as a wholesale copy; keep IELTS Tutor's own layout and components.
- Three-column desktop lesson catalogs are preferred over oversized two-column cards.
- Avoid capped centered layouts that leave large empty gutters on wide displays; use a fluid shell and reserve narrow measures for reading.
- Keep top-level navigation compact by grouping the four practice skills.
- In Reading review, surface the conclusion first, emphasize decisive English evidence and keep secondary analysis collapsible.
