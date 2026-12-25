# Figma outside-UI redesign

## Intent

Convert the supplied Figma prototype into the real IELTS Tutor interface for pages outside practice/exam rooms, while preserving every existing workflow and exam layout.

## Scope

- Redesign the shared workspace top navigation.
- Redesign the Overview/dashboard.
- Apply the new visual language to other non-exam workspace surfaces where practical without rewriting their existing behavior.
- Preserve Writing, Reading, Listening and Speaking practice rooms exactly as currently structured, including exam/timed layouts.
- Preserve local history, drafts, achievements, settings, auth, API routes and navigation handlers.

## Visual direction

- A bold navy game-like hero with the user's target band as the focal point.
- Lime as the primary action/accent, pink as a small level/tag accent, white and soft grey for supporting surfaces.
- Heavy display typography for the hero, with the existing DM Sans for interface text.
- A high-level 3-column desktop dashboard: main hero, today's goal, and progress rail.
- On smaller screens, stack the goal and progress below the hero.
- Exam rooms, catalog-to-exam transitions and live exam controls remain outside this redesign.

## Interaction

- Keep all existing buttons wired to existing handlers.
- Primary CTAs should remain direct and explicit (start reading, continue reading, learn vocabulary).
- Keep target-band, exam-date and daily-goal behavior unchanged.
- Keep account, theme, settings and navigation menus unchanged functionally.

## Implementation boundaries

- Primary files: `src/components/Navbar.tsx`, `src/components/Dashboard.tsx`, `src/app/workspace.css`.
- Avoid changing practice-room components and API routes.
- Use CSS overrides and existing data so the redesign is reversible and does not invent test content.
