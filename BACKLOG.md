# Backlog

## Listening room — wave-end follow-ups (from independent review, 2026-12-04)

Severity P2 — not blocking the landed wave; pick up in the next wave.

1. **Hard-navigation protection for an active attempt.** The exit confirmation at ebb9e86 covers the in-page "Listening tests" link only. Reload, tab close, and browser Back during a 40-minute attempt still discard up to 40 answers. Fix direction: add a `beforeunload` guard while an ungraded attempt has answers; consider persisting the draft and deadline to sessionStorage so a reload can restore the attempt. Browser Back inside the Next.js client router needs a popstate/navigation-interruption design — scope it when implementing.
2. **Retry audio resets playback position.** `ListeningPractice.tsx` "Retry audio" calls `HTMLMediaElement.load()` without saving `currentTime`, so error recovery restarts the recording while the timer keeps running. Fix direction: save `currentTime` into `playbackPositions.current[part]` before `load()` and restore on `loadedmetadata`.

## Legacy rows still open (pre-existing)

- fix-modals-a11y (0c095ff): blocked after round two — conflicting dialog stacking and keyboard focus.
- slide-lessons (2546c33): blocked after round two — Shift+Tab can escape the deck.
