# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT, additional discussion reported by student | GPT-6.2 | Student reports discussion of engineering decisions and priorities; external prompts/answers were not supplied, so no external transcript is claimed. | No direct file edits reported. |
| Student-written read-only request, 2026-12-06 | GPT-6 via Codex local app | Student supplied the exact prompt; assistant reviewed and ran checks with unchanged status and all 82 file hashes. Independent student labels/scoring remain pending. | none during review; transcript recorded afterwards on request |
| ChatGPT (По) | not displayed | Drafted two contract mitigations, ran actual baseline and final tests, mapped facts into course template. | project/app.py, project/AGENTS.md, project/test_report_contract.py, report.md, evidence/ |
| Codex local app, 2026-12-06 | GPT-6 | Imported baseline, read AGENTS.md, transferred two fixes, renamed risk tests, ran actual local verification, prepared factual report/declaration. Not a separate student read-only review. | project/app.py, project/test_report_contract.py, report.md, submission.yml, evidence/, LOCAL-HANDOFF.md |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** the user prohibited modifications and all 82 file hashes/status matched. No OS-enforced write lock was configured; stronger technical restrictions are not claimed.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** no — the student explicitly based labels on supplied evidence and did not personally inspect source or rerun tests.

**Every change to `project/` was reviewed by me as a diff before I accepted it:** the student now confirms personally comparing the displayed diffs and run outputs. This confirmation followed implementation; prior review of every project change is not claimed. Tests were not personally rerun.
<!-- Name anything you accepted without reading. -->

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:** Codex explicitly read the complete file using the local file tools; automatic-loading behavior was not relied on.
<!-- Say which. The brief asks you to disclose a pasted file. -->

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** student priorities, labels/scores, pattern/readiness/release choices and reflection were supplied by the student and copied verbatim. Technical evidence and the initial candidate list were supplied by the assistant; independent source verification remains unperformed.

**Every output in report.md was pasted from a real run, unedited:** yes — actual logs are preserved; initial broken-harness diagnostics are labelled separately from the corrected red/green comparison.

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** no real application credentials or employee data were used; the student confirmed fictional application data. Required student identification metadata appears in the worksheet/declaration. Secret-pattern checks found no application keys.

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Alexandr Vainshtok
Date: 2026-12-06

Follow-up evidence: student-review-prompt.txt and student-review-answer.md preserve the actual student request and unedited answer. Snapshots and check logs are adjacent. User priorities are saved verbatim in student-priorities.txt. The no-edit review was prompt-constrained, with no OS-enforced write lock, and happened after earlier imported mitigations. Do not claim the student personally ran the assistant diagnostics.

Continued work on student request: actual student priority and provisional assessment responses are saved verbatim. All five current labels remain plausible. Assistant added R3 storage-failure handling (c70ff18), R4 timeout behavior (b4864f9), and root CI plus complete local checks (a2216e6). The first JS test stub was incomplete; its diagnostic logs remain separate from the corrected red/green evidence. No final student confirmations, risk reductions, pattern/release decisions, reflection or signature were invented. Only the project-owned README was updated; assignment README and teacher tools remain unchanged.

Final student assessment: R3/R4/R5/R7 declared confirmed and R6 plausible, with the previously supplied L/I values. The student explicitly states these are based on the provided review/tests and that source was not independently inspected and tests were not personally rerun. This is preserved in student-final-assessment.txt; independence is not claimed. The student authorized push of the corresponding sis-05 branch, with no PR authorization.

Student supplied the no-pattern decision, residual scores and GO justification, plus the reflection. Their exact text is saved in student-decisions-and-reflection.md and copied verbatim into the worksheet. The reflection reports additional ChatGPT discussion; that tool’s exact model and external prompts have not yet been supplied, and no transcript is invented. Personal source inspection/rerunning tests remains explicitly unperformed.

Hosted confirmation after push authorization: GitHub Actions run 47665402301 for commit 64f891de1eb53b1185bc907c9f68cd66cb9899fd succeeded for Python 3.11, 3.12 and 3.13; each job ran 20 Python tests, 12 JS tests and both syntax checks. Job logs were fetched through the GitHub connector. The student reflection/release text predates this hosted confirmation and is preserved unchanged.

Final student disclosure: additional ChatGPT model is GPT-6.2. Student selected readiness level 0 under the formal rule and confirmed only fictional application/employee data. This does not replace the missing personal signature or the explicitly unperformed independent source review.

Latest student confirmation (supersedes earlier pending diff-review/signature notes): the student personally compared diffs and run outputs, did not rerun tests, and explicitly authorized entering the textual signature above. Authorization is preserved verbatim in evidence/student-signature-authorization.txt. Broader source inspection beyond the displayed diffs is not claimed. This is an authorized typed signature, not a cryptographic signature.
