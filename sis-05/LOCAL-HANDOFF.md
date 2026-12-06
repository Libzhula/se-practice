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

## Follow-up progress

Student-authored read-only prompt and exact answer are now saved under evidence/student-review-*. No files changed during that review; subsequent edits were requested separately. The student then supplied priorities and preliminary plausible labels/L/I values, preserved in student-priorities.txt and student-provisional-assessment.txt. All labels remain provisional pending independent inspection.

New fixes: R3 safe storage JSON (c70ff18), R4 10-second timeout/no automatic retry (b4864f9); root workflow (a2216e6). Post-review final checks: 20 Python + 12 JS tests, both syntax checks. Hosted CI is NOT RUN. There are now three authentic documentary AI exchanges; these do not stand in for student reflection or approval.

The numeric scores put R3 and R5 at 6, R4 at 4, R6/R7 at 2. No student-confirmed top two or residual scores yet. Student pattern decision, audit judgments, release decision, own reflection and signature still remain.

## Student decisions and hosted verification

The student supplied the no-pattern decision, residual scores R3=2/R4=2/R5=4, GO justification and their own reflection, preserved in student-decisions-and-reflection.md. These are inserted verbatim. Source inspection/personal test rerun remain explicitly unperformed. Readiness judgment, disclosure confirmation and signature remain pending.

Authorized push succeeded for sis-05 (64f891d). Hosted Actions run 47665402301 passed on Python 3.11/3.12/3.13 with 20 Python + 12 JS tests per job. Evidence includes actual logs and API responses. No PR or Teams action was authorized or performed. Further branch updates remain within the authorized sis-05 push scope.

## Final student inputs

Level 0, additional ChatGPT GPT-6.2 and fictional-data confirmation are saved in student-audit-and-disclosure.txt. Report contains the exact student pattern, GO and 224-word reflection; residual R3/R4/R5 scores are 2/2/4. Signature remains blank and independent source/diff inspection remains explicitly unperformed. Two structural checker limitations remain (English-only prohibition regex and additions-only diff detection); teacher tools are unchanged.

Latest confirmation, 2026-12-06: the student personally compared the displayed diffs and run outputs, without rerunning tests. The student authorized the typed signature in AI_USAGE.md; it has been entered as Alexandr Vainshtok, dated 2026-12-06. This supersedes earlier pending-signature/diff-review statements; broader independent source inspection is not claimed. Evidence: student-signature-authorization.txt.
