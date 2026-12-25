# Practice Experience Redesign and VIE/ENG

## Intent
Redesign the four IELTS Practice skills—Reading, Writing, Listening and Speaking—so the experience feels cohesive, polished and purpose-built for English learning, while preserving the learner's real content and existing practice behavior. Let learners choose Vietnamese or English for interface text.

## Goals
- Refresh each skill's practice/catalog screen and the associated exam or practice room.
- Establish a shared visual system across skills, while keeping each room's task-specific interaction clear.
- Provide a persisted VIE/ENG interface-language preference, defaulting to Vietnamese for existing and new users.
- Keep task prompts, passage content, answer choices, model responses and learner-entered content as authored; language selection changes interface labels and instructions, not English study material.
- Preserve progress, drafts, scores, review histories, timers, answer validation, submission and navigation.
- Preserve existing light/dark themes. In particular, Reading's exam room remains a restrained exam surface in either light or dark mode; do not apply colorful catalog styling to the exam itself.

## Scope
- Main workspace Reading catalog and exam/review room in `src/components/ReadingModule.tsx` and its scoped styles.
- Main workspace Writing catalog, mode selection and editor/results flow in `src/app/page.tsx` and relevant writing components/styles.
- Listening catalog and test room in `src/app/listening/page.tsx`, `src/app/listening/[testId]/page.tsx`, and listening components/styles.
- Speaking catalog and session/review in `src/app/speaking/page.tsx`, `src/app/speaking/[topic]/page.tsx`, and speaking components/styles.
- The Settings entry point and modal, plus only the shared language-preference plumbing needed by those Practice surfaces.
- Figma references: downloaded `/home/daniel/Downloads/code/src/views/{Reading,Writing,Listening,Speaking}.tsx` and app UI primitives. Use as visual references, not as data or state sources.

## Non-goals
- Do not redesign Vocabulary, Strategy, the dashboard, profile, history, achievements, or general app chrome except for the Settings entry point needed to expose the language choice.
- Do not replace, reorder destructively, translate, regenerate, or remove existing practice passages, questions, Writing topics/drafts, Listening tests/audio/transcripts, or Speaking topics/prompts.
- Do not import Figma prototype stores, mock content, or fake progress.
- Do not alter scoring rules, answer keys, timer durations, or exam interaction semantics.

## Anti-goals
- No visual treatment that obscures questions, passage evidence, answer inputs, timing, recording state or submission feedback.
- No mixed-language interface after switching locales: interface-owned labels/instructions for all four skills should use the selected language, while source learning material remains unchanged.
- No reset or migration of existing practice data when the locale changes.

## Approaches
1. **Replace screens with downloaded prototype components:** rejected because they use a separate store and demo data, and their bright neobrutalist look conflicts with the committed IELTS Tutor design system.
2. **Redesign the live modules within the established editorial IELTS Tutor visual system:** selected. Reuses real feature modules and state, makes the four skills cohesive, and preserves clear exam-room controls and content.
3. **Only translate labels and make minor CSS adjustments:** insufficient to deliver the requested complete Practice redesign.

The selected approach is to adapt existing live surfaces rather than replace them. Treat the downloaded Figma screens as layout/interaction references only where they support the task, not as authority to replace the committed visual world. The project's authored task content and saved progress are the source of truth.

## Visual direction
- Follow the committed IELTS Tutor design world: warm paper `#f7f2e9`, dark ink `#2d2925`, restrained brick accent `#a84335`, paper surface `#fffdf8`, and semantic success/danger/caution colors from `DESIGN.md`.
- Typography: DM Serif Display sparingly for headings and DM Sans for interface, instructions, and dense study content.
- Catalogs: compact editorial introductions and clearly grouped real practice content with skill-appropriate metadata, saved progress where it exists, and an obvious next action.
- Exam rooms: compact, task-first surfaces with consistent headers, timers/progress, controls and accessible focus. Retain existing light/dark room palettes and established Reading split layout; avoid adding catalog decoration inside the exam.
- Layout: responsive from mobile to desktop; fluid workspace width, comfortable reading measures, no fixed-width overflow or sticker overlaps.
- Content alignment: left-aligned instructions and passages; use centered focus only for concise status/progress moments.

## Language behavior
- Add a VIE/ENG control to the existing Settings modal without removing its AI-configuration information.
- Persist the selected locale in `localStorage` under `ielts-tutor:practice-locale:v1`; use VIE when absent or invalid.
- Expose a typed locale context/helper above both the workspace and direct skill routes; switching language updates their UI immediately and survives reloads.
- Listening and Speaking are also reachable as standalone routes with separate headers. Keep the preference discoverable there by exposing the same compact language control alongside the existing theme control; the workspace Settings modal remains the primary preference surface.
- Translate all interface-owned labels, actions, validation/status messages, and instructions in scope. Keep passages, prompts, options, example answers, model answers, user drafts and proper names unchanged.
- Localize skill labels in the shared Practice menu and direct Listening/Speaking skill navigation; do not translate unrelated account, profile, or general workspace chrome.
- Do not claim translated content is IELTS source material. If a future authored translation is added, it must be separate data and explicitly reviewed.

## Builder decisions from review
- Direct Listening and Speaking routes use their own headers rather than the workspace Settings modal. Keep the same persisted locale discoverable on those routes with a compact language control next to the existing theme control; the workspace Settings modal remains the primary preference surface.
- Do not invent difficulty or completed states for Listening/Speaking catalog entries. Use only source metadata and progress already available.
- Localize the four skill labels in shared Practice navigation and standalone skill navigation, but leave unrelated account/profile/workspace labels untouched.

## Data and behavior constraints
- Preserve Reading passage IDs/data, filters/sorting/pagination, timed and untimed launch, drafts, answers, results, evidence/review and practice history.
- Preserve Writing topic IDs/content, timed/untimed modes, editor state/drafts, word counts, grading and result views.
- Preserve Listening test IDs/audio, transcript and answer validation, timer, progress, submission and review.
- Preserve Speaking prompts, preparation/response timing, microphone/audio capture, transcripts, retries and assessment/review.
- Keep all existing storage keys/data schemas unchanged apart from adding the independent language preference.
- Do not invent difficulty levels or completion states for Listening/Speaking catalog entries; show only source metadata and progress that already exists.

## Acceptance criteria
- All four skills have a clearly improved, coherent responsive catalog and practice-room experience.
- Each skill remains recognizable and its exam-specific interaction remains usable.
- VIE and ENG settings switch all in-scope interface copy; the preference survives reload and defaults to VIE.
- Switching locale does not mutate any learning content, answers, drafts, scores or histories.
- Light and dark room modes remain legible; keyboard focus and reduced-motion behavior remain supported.
- Build, TypeScript/lint checks, existing content validation and focused interaction checks pass.
- No out-of-scope module is visually or behaviorally changed.
