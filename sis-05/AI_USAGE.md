# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Student-written read-only request, 2026-12-06 | GPT-6 via Codex local app | Student supplied the exact prompt; assistant reviewed and ran checks with unchanged status and all 82 file hashes. Independent student labels/scoring remain pending. | none during review; transcript recorded afterwards on request |
| ChatGPT (По) | not displayed | Drafted two contract mitigations, ran actual baseline and final tests, mapped facts into course template. | project/app.py, project/AGENTS.md, project/test_report_contract.py, report.md, evidence/ |
| Codex local app, 2026-12-06 | GPT-6 | Imported baseline, read AGENTS.md, transferred two fixes, renamed risk tests, ran actual local verification, prepared factual report/declaration. Not a separate student read-only review. | project/app.py, project/test_report_contract.py, report.md, submission.yml, evidence/, LOCAL-HANDOFF.md |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes / no

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes / no

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes / no
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
<!-- Say which. The brief asks you to disclose a pasted file. -->

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes / no

**Every output in report.md was pasted from a real run, unedited:** yes / no

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:

Follow-up evidence: student-review-prompt.txt and student-review-answer.md preserve the actual student request and unedited answer. Snapshots and check logs are adjacent. User priorities are saved verbatim in student-priorities.txt. The no-edit review was prompt-constrained, with no OS-enforced write lock, and happened after earlier imported mitigations. Do not claim the student personally ran the assistant diagnostics.

Continued work on student request: actual student priority and provisional assessment responses are saved verbatim. All five current labels remain plausible. Assistant added R3 storage-failure handling (c70ff18), R4 timeout behavior (b4864f9), and root CI plus complete local checks (a2216e6). The first JS test stub was incomplete; its diagnostic logs remain separate from the corrected red/green evidence. No final student confirmations, risk reductions, pattern/release decisions, reflection or signature were invented. Only the project-owned README was updated; assignment README and teacher tools remain unchanged.

Final student assessment: R3/R4/R5/R7 declared confirmed and R6 plausible, with the previously supplied L/I values. The student explicitly states these are based on the provided review/tests and that source was not independently inspected and tests were not personally rerun. This is preserved in student-final-assessment.txt; independence is not claimed. The student authorized push of the corresponding sis-05 branch, with no PR authorization.
