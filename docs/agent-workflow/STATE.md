# IELTS Tutor workflow state

- Leader workspace: `id:c1edeecf-ca63-40e5-b591-7d45e11e60f2::/home/daniel/orca/projects/ielts-tutor`
- Integration branch: `master`
- Product scope: [PRODUCT.md](../../PRODUCT.md)
- Design: [DESIGN.md](../../DESIGN.md)
- Current wave: Reading deadline, interrupted test recovery, retake and question navigation repairs. The attempt ID deduplicates history in the same browser. Legacy drafts receive a deadline on their first resume.
- Verification: production build and Chromium checks at 390 px and 1440 px for timer and flagged questions, normal and automatic submission, duplicate tabs, retake and legacy drafts. Local screenshots use the `.ui-gate/reading-check-*` prefix.
- Writing rubric landed locally at `b764f8a` and was verified with a local mock of Claude. Live grading quality has not been benchmarked.
- Prior wave: Reading practice flow shipped locally at `3c3f5db`. Local screenshots at 390 px and 1440 px are in `.ui-gate/`.
- Landing: local integration only. Publishing, pushing and deployment require explicit authorization.
