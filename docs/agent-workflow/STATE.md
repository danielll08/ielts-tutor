# IELTS Tutor workflow state

- Leader workspace: `id:c1edeecf-ca63-40e5-b591-7d45e11e60f2::/home/daniel/orca/projects/ielts-tutor`
- Integration branch: `master`
- Product scope: [PRODUCT.md](../../PRODUCT.md)
- Design: [DESIGN.md](../../DESIGN.md)
- Current wave: Claude Writing rubric for Academic Task 1, General Training Task 1 and Task 2. Each uses four criteria with bands 0–9. The server validates scores, calculates the task estimate and checks highlighted excerpts against the submission.
- Verification: production build, content validation and the production grading route with a local mock of Claude. The mock covers all three tasks, score boundaries, invalid replies and invalid requests. Live grading quality has not been benchmarked.
- Prior wave: Reading practice flow shipped locally at `3c3f5db`. Local screenshots at 390 px and 1440 px are in `.ui-gate/`.
- Landing: local integration only. Publishing, pushing and deployment require explicit authorization.
