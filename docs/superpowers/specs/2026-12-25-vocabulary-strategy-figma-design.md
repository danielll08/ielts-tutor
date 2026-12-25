# Vocabulary and Strategy Figma UI

## Intent
Recreate the downloaded Figma design for only the Vocabulary and Strategy screens in the live IELTS Tutor app.

## Goals
- Match the Figma page hierarchy, cards, tabs, spacing, typography, colors, borders, shadows, and responsive behavior.
- Keep the live Vocabulary word sources, saved notebook, pronunciation, spaced repetition, review history, and existing learning modes; do not substitute Figma sample words or progress.
- Implement the Figma Strategy navigation and visual structure while connecting actions to the live app's settings and practice/navigation callbacks where available.
- Keep the interface localized in Vietnamese, retaining English learning phrases/examples where those are the actual learning material.

## Non-goals and constraints
- Do not modify Reading, Writing practice, the dashboard, shared header/navigation, or unrelated screens.
- Do not copy the Figma prototype's isolated mock store into the live app.
- Do not change existing vocabulary records or progress keys.

## Approaches
- Replace the live pages with the prototype components and prototype data: closest raw source copy, but would discard live data and use a separate store.
- Rebuild the Figma presentation around live app data and callbacks (selected): preserves learner progress while matching the requested design.
- Apply a few superficial styles to existing pages: safer but insufficient to match the Figma layouts.

## Design
Use the downloaded `src/views/Vocab.tsx` and `src/views/Guide.tsx` as visual/interaction references. Adapt the live `VocabTrainer` and `GuidesView` implementations to the same Figma visual language and page structure. Keep styles scoped to these two screens so shared app chrome and all other pages remain unchanged. Any prototype-only sample word/progress data is replaced by current app data.

### Visual plan
- Palette: dotted parchment `#fff4d6`, ink `#14121f`, signal lime `#c6ff3d`, violet `#c4a4ff`, paper `#ffffff`.
- Type: Bricolage Grotesque for Figma-style display headings; Inter/DM Sans for readable controls and learning content.
- Vocabulary layout: heading and progress → topic/deck tiles → mode tabs → centered learning surface. Retain app's vocabulary library, add-word action, filters, progress and review controls.
- Strategy layout: Figma page heading → four compact tabs → responsive plan/editorial content area, with the downloaded prototype's timeline, accordions, phrase cards and band calculator.
- Alignment: left-aligned page structure and reading content; centered only on the active flashcard/review focal point.
- Restraint: reuse the reference's distinctive hard-edge cards and lime/violet accents, but scope overrides to the two modules; no global theme/header changes or extra decorative motifs.
- Critique: the palette and hard-edge style could be generic elsewhere, but here they are direct requirements of the supplied Figma reference. The plan deliberately avoids importing its mock user/word stores, since those would replace live learner data.

## Acceptance
- Vocabulary and Strategy are recognizably faithful to their Figma screens at desktop and mobile widths.
- Existing vocabulary and learner progress remain available and persisted.
- Existing navigation/actions remain connected to live Reading, Writing, pronunciation, and app settings where appropriate.
- No files outside the two feature components and their scoped styling/documentation are changed.
- Build and relevant content validation pass.
