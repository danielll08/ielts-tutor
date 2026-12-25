# Reading UI Reference Design

## Intent

Make the Reading library, dark exam room, and submitted-answer review easier to
scan and closer to the three supplied screenshots, while preserving IELTS
Tutor's existing passages, answers, scoring, explanations, drafts, and history.

## Goals

- Show more Reading passages at once and give each card a prominent landscape
  cover, consistent with the image-led Writing library.
- Match the supplied dark exam reference with a charcoal two-pane workspace,
  legible passage and answer text, and persistent top and bottom controls.
- Make submitted Reading work feel like a review screen: passage and evidence
  remain available beside questions, selected answers, and explanations.
- Keep responsive layouts, accessibility, localization, and existing actions.

## Non-goals and anti-goals

- Do not change passage/question content, answer evaluation, band conversion,
  attempt persistence, or Writing screens.
- Do not copy third-party logos or replace IELTS Tutor's content.
- Do not use near-black surfaces that erase pane boundaries, or enlarge covers
  at the expense of making the catalog sparse.

## Approaches

1. **Reference-led, data-preserving refinement (chosen by the assistant after
   the user was unavailable to answer):** update the Reading catalog card
   layout and page size, add exam-scoped dark theme tokens and control states,
   and reorganize submitted review using the existing result data. This meets
   all three references without replacing the Reading workflow.
2. **Color and image-only polish:** keep six cards per page and the current
   answer-review structure. Rejected because it would leave the requested
   unused catalog space and review layout unchanged.
3. **Replace Reading with a separate examination product:** rebuild its state,
   navigation, and review flow. Rejected because the existing Reading module
   already owns the required passage, answer, scoring, and history behavior;
   replacement adds risk without serving the visual request.

## Design calls

- Use nine cards per catalog page and full-card-width landscape covers at
  desktop sizes; collapse the grid and preserve readable controls on small
  screens.
- Scope the charcoal palette to the timed exam surface in dark mode, with
  distinct passage/question surfaces, a fixed-height header/footer, and clear
  selected, correct, incorrect, and submit states.
- Keep the submitted review in the Reading room. Present the result and review
  tools in the question pane, retain the source passage alongside it on wide
  screens, and keep answer navigation and explanations connected to their
  existing question IDs. Use a single-pane accessible switch on smaller
  screens.
- In the submitted result, show the score once in the result summary rather
  than repeating it in the room header, and keep score labels in the selected
  Vietnamese or English interface language.
- Treat the three user-provided screenshots as the visual references; preserve
  real application content and use existing local covers.

## Constraints and verification

- Work within `ReadingModule.tsx`, `reading.css`, and `exam-room.css` unless
  implementation evidence requires a directly related component change.
- Verify the actual desktop and mobile render, light and dark modes, catalog
  pagination, answer review interactions, build, and diff formatting.
