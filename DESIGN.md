# IELTS Tutor design

## Visual world

IELTS Tutor is an editorial learning workspace: the hierarchy and discoverability of a well-edited study collection, shaped for active practice rather than marketing or long-form browsing. The DOL IELTS sample library is a reference for clear topic introductions, visible categories and scannable learning material—not a template to copy. Keep the interface recognizably IELTS Tutor and use its real practice content, states and progress.

The light theme feels like warm paper with dark ink and a restrained brick accent. The dark theme is warm charcoal with paper text and a softened brick accent. Use colour to identify actions, selection and meaningful states, not as decoration. Exam rooms keep familiar controls and prioritize questions, answers, timing and evidence over branding.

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

## Product surfaces

- **Overview:** one useful next action, based on a real saved attempt or available practice, followed by clear skill entry points. Put progress, history, goals and study tools after the next step; never invent learner data.
- **Catalogs:** introduce the skill briefly, then put search and filters next to the real content they scope. Use genuine lesson covers when available, clear question-type labels and preserved English IELTS titles/prompts.
- **Practice rooms:** keep task-specific layouts and platform-native controls. On wide screens use available workspace width; on small screens preserve the task order and prevent accidental horizontal scrolling. Reading evidence, audio context, writing editor and speaking recorder remain central to their respective tasks.
- **Results and review:** lead with the result the learner needs, show correct/incorrect/unanswered states in text as well as colour, and connect to an existing review tool only when the relationship is real.
- **Learning tools and account surfaces:** use the same palette, typography, spacing, accessible states and modal treatment without changing their existing workflows.

The application interface is Vietnamese. Keep original English IELTS passages, question prompts, recordings/transcripts, model answers and criteria in English with appropriate language annotations. Do not add marketing banners, promotional CTAs, cookie prompts, chat bubbles, gamification pressure, unsupported personalization or copied DOL assets/copy.

## Interaction and accessibility

The primary accent is for primary actions, active navigation and meaningful selection. Correctness and other status colours always have a visible label or accessible name. Theme switching, exam contrast preferences, keyboard navigation and existing routes remain available. Support reduced motion; use transitions only to communicate state. Style text selection, scrollbars, caret, underline offset and focus from the active theme.

Reading prose and test content are not decorative: preserve their English source and comfortable line measure. The Reading room retains its two-pane workflow at wide sizes and a one-pane switch below that; result review and passage evidence must return to the same question.

## Prior product feedback to retain

- Three-column desktop lesson catalogs are preferred over oversized two-column cards.
- Avoid capped centered layouts that leave large empty gutters on wide displays; use a fluid shell and reserve narrow measures for reading.
- Keep top-level navigation compact by grouping the four practice skills.
- In Reading review, surface the conclusion first, emphasize decisive English evidence and keep secondary analysis collapsible.
