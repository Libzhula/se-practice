# SIS 05: local handoff

Branch sis-05, from main 3909192. Baseline 4dde655c4804f339c801c3caaff7faaa73ed015f is the actual course-repository commit, not the source Tempo hash. ZIP contents were compared byte for byte. Preparation and local commits are assistant work, not personal student analysis.

## Student actions in priority order

1. report.md §2.4–2.5: inspect the project; write your own weaknesses and acceptance criteria. §3: confirm actual AGENTS loading in your review tool.
2. §4: inspect static/app.js and static/employee.js, evaluate a pattern and make your own decision; run the same checks afterwards.
3. §5.1: write your own read-only request, prohibit changes and invented results. Save actual prompt/answer and git status --short before/after. Inspect at least five findings in three categories; label them yourself in §5.2. This preparation is not that exchange.
4. §6–9: your risk scores (1–3), top two, readiness rows/level, residual scores, safeguards and release decision. Read project/.github/workflows/tests.yml: nested workflow is not root course CI. node --check does not establish a configured linter or type checker.
5. §8.1–8.2: open evidence/local-R1.diff and local-R2.diff. Canonical date must fail before report reads state; repeated query parameters must yield 400 without invoking report. Compare local-regression-before.log (2 failures), local-R1-after.log and local-regression-after.log (2 OK), then local-final-project.log (18 OK, both JS syntax checks). Personally accept/modify/reject each diff.
6. §10: write 200–300 words yourself. §11: at least three actual exchanges; do not split this single user request into invented exchanges. AI_USAGE.md: personal checkboxes and signature/date. Confirm the name, group and student ID copied from the existing root README.
7. Run official checker and validator again, update counts, checker.commit, known_fails and §11.4 after personal edits. Future push/PR/Teams requires separate authorization.

## Commands

From project/: make test check-js. From sis-05/: python3 tests/check_sis.py --json; python3 tests/validate_submission.py.

PR title: SIS 05 — Repository Customization and Risk Governance

Identity fields were copied from the existing root README.md at main 3909192, not inferred from Git identity. Confirm they remain current before signing.
