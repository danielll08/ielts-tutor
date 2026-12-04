# Backlog

## Listening room — wave-end follow-ups (from independent review, 2026-12-04)

Severity P2 — not blocking the landed wave; pick up in the next wave.

1. **Hard-navigation protection for an active attempt.** The exit confirmation at ebb9e86 covers the in-page "Listening tests" link only. Reload, tab close, and browser Back during a 40-minute attempt still discard up to 40 answers. Fix direction: add a `beforeunload` guard while an ungraded attempt has answers; consider persisting the draft and deadline to sessionStorage so a reload can restore the attempt. Browser Back inside the Next.js client router needs a popstate/navigation-interruption design — scope it when implementing.
2. **Retry audio resets playback position.** `ListeningPractice.tsx` "Retry audio" calls `HTMLMediaElement.load()` without saving `currentTime`, so error recovery restarts the recording while the timer keeps running. Fix direction: save `currentTime` into `playbackPositions.current[part]` before `load()` and restore on `loadedmetadata`.

## Speaking room — wave-end follow-ups (from independent review, 2026-12-04)

Severity P1/P2 — schedule early in the next wave; remediation should target current master.

1. **Unguarded navigation discards a speaking session (P1).** Answers, transcripts, assessments and recordings live only in memory/object URLs; ordinary links (Back, logo, Listening, and the mid-practice "AI chấm điểm · Premium" link in `SpeakingSession.tsx`) unmount the session and revoke every recording. Fix direction: intercept in-app exits with a confirmation when an attempt or saved answer exists (consistent with the Listening room), plus `beforeunload`; consider sessionStorage persistence of transcripts/assessments.
2. **Auto-transcript silently truncates after recognition `end` (P2).** Chrome can end continuous recognition mid-answer; `capture.ts` treats the first `end` as final. Fix direction: restart recognition while capture is active, carry the accumulated transcript across restarts, stop only on abort/fatal errors.
3. **Mic sharing between MediaRecorder and SpeechRecognition fails on Chrome Android (P2).** Recognition starts with no shared audio track, forcing a second capture that mobile Chrome often refuses. Fix direction: pass the captured track where supported or honestly disable/probe transcription on those browsers; note the tester harness currently disables SpeechRecognition, so this path needs new coverage.

## Content tooling — wave-end follow-ups

1. **`docs/content-forecast.md` verbatim automation prompt does not match §6 scope (P2).** It still describes Reading-only monthly work; rewrite it to include the Listening test, Speaking topic, audio rendering/validation, committed media and run-log requirements — and reconcile with the registered automation 00900661-f295-4a31-9000-84ec6718d8c2 before its next monthly run.
2. **`scripts/render-practice-audio.py` voice cache is not revision-namespaced or hash-verified (P3).** Stale or mixed Piper voices can be silently reused. Namespace the cache by revision or verify pinned checksums.
3. **Pause timing is inferred by cue-text matching shared between generator and validator (P3).** `practice-audio.mjs` and `validate-practice-content.mjs` share the same `startsWith` oracle, so a wording change or a dialogue line beginning "That is the end…" is falsely certified. Carry pause/cue metadata structurally instead.

## Legacy rows still open (pre-existing)

- fix-modals-a11y (0c095ff): blocked after round two — conflicting dialog stacking and keyboard focus.
- slide-lessons (2546c33): blocked after round two — Shift+Tab can escape the deck.
