# Practice 12: local handoff

Deadline: 6 December 23:59 Almaty. Branch week-12. Local chronology is reconstructed honestly: empty start 46cf249; baseline frozen 39dc265; contract/inputs 0979eaf; code import 161ddb1; Calc import fad9fc9. Initial development timing is unavailable. The current baseline.png is a real capture before local implementation transfer, not an older initial baseline.

## Student actions

1. lab-report.md §4.3: obtain and record the actual prescribed implementation prompt/answer; do not claim a new prompt happened before imported code. §4.4: inspect and decide each changed file.
2. §6: open evidence/local-browser-week12.log and evidence/local-calc/results.json. Compare T1–T8 against official expected values and personally set both verdict columns. Raw matches are 8/8 on each side; no student verdict has been supplied by Codex. Calc T1–T7 used a single open copy; each case and T8 preserved A16:C17 exactly. Additional abc, -5 and 1.5 were invalid_time.
3. Genuine Calc UI-region screenshot is now evidence/lowcode-form.png, captured later through the supported Screenshot portal and visually checked. It shows T7 and B1/B2, with Calc row/column headers and selection. Direct ScreenshotWindow was denied earlier, recorded in screenshot.log. Do not describe this later capture as the original development baseline.
4. §7: no original phase timing exists. Repeat a genuine timed build if required, label it repeated and time phases as you go; do not reconstruct minutes. Fill your unresolved-defect count and measured/impression judgments yourself.
5. §8–9: inspect both implementations, check at least three actual AI claims and set labels; prepared labels were cleared. §9.4: choose and justify your recommendation. The imported comparison exchange is labelled as supplied history, not a new student exchange.
6. §10: write 80–150 words yourself. Confirm the identity copied from root README, complete AI_USAGE.md and sign/date.
7. Update counts and known_fails after personal edits; run official check_comparison.py and validate_submission.py. The current lowcode-form.png is a verified real Calc UI-region screenshot. Imported rendering images remain historical print renderings.

## Files to open

app/validation.js (duration and clock parsing), app/availability.js (ordered rules and strict overlap), app/main.js (plain-text output and unchanged bookings), app/availability.test.js (11 cases), lowcode/formulas.txt and the native ODS (B5:B8 inputs, B11:B13 outputs, A16:C17 fixtures).

PR title: Week 12 — Code-Based vs Low-Code

Identity fields were copied from the existing root README.md at main 3909192, not inferred from Git identity. Confirm they remain current before signing.

## Actual prescribed-prompt follow-up

The real student implementation request and assistant answer are now in report §4.3 and evidence/implementation-followup-*. Current Node suite has 13 tests, with stronger full-sequence T8, rule precedence and 24:00/equal-now boundaries. Actual browser T1–T8 repeated successfully. No booking rules or Calc source changed. app/README.md was added. Student decisions for every file and the remaining personal judgments/reflection are still required. This later exchange is not backdated to initial development.

Final Week 12 student choices are in evidence/student-final-decisions.md: file decisions approved, both suites 8/8, scoped labels, code-based recommendation and own 97-word reflection. Documentation/baseline wording fixed. L7 retains missing original phase timing; no measurements invented. Push/PR authorized for week-12; signature remains blank, merge/Teams not authorized.
