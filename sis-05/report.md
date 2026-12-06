# SIS #05 — Report

**Name:** Alexandr Vainshtok
**Group:** Monday 16:00-19:00
**Date:** 2026-12-06

Technical preparation by Codex; this is not a completed student submission. Labels, scores, acceptance criteria, pattern/readiness/release decisions and reflection remain for the student. Imported historical evidence is under evidence/imported-preparation and is not a new run.

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Tempo, a fictional local employee timer and UTC reporting demo. |
| Language and stack | Python standard library, SQLite, HTML, CSS and vanilla JavaScript. |
| Where it comes from (my own / Smart Campus / other: say what) | Own project: Libzhula/tempo-time-tracker. Original source at 36ea6c9d3a37c6105941011279ecf598027073c5; not the coursework baseline commit. |
| Baseline commit — the project brought in unchanged (§3 of the README) | 4dde655c4804f339c801c3caaff7faaa73ed015f |
| Assistant (tool) | Codex (local app); imported ChatGPT preparation disclosed separately. |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | Codex ran local Linux checks on 2026-12-06 with fictional data. Human inspection remains pending. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | project/app.py starts a loopback server; project/static/index.html is the overview. |
| Modules | project/app.py contains Tracker and HTTP handling; project/static/app.js and employee.js render the views. |
| Dependencies (and where they are declared) | No third-party Python or JavaScript packages; standard-library sqlite3. Uses Python and SQLite; JS syntax check uses Node. |
| Tests | project/test_app.py covers tracker and local HTTP; project/test_report_contract.py adds the two report regressions. |
| Build / run scripts | project/Makefile has run, demo, test and check-js. No separate compile/build step. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| make test | test | yes | pass | 16 original tests in unpacked baseline. |
| make check-js | lint | yes | pass | Syntax only, not lint quality. |
| make build | build | no | missing | No build target in Makefile; app serves static files directly. |

### 2.3 Baseline output

Repeated local baseline verification by Codex, before either mitigation; original project unchanged.

```text
python3 -m unittest -v
test_assets (test_app.HTTPTests.test_assets) ... 127.0.0.1 - - [06/Dec/2026 19:15:37] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /employee?id=1 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /employee.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /app.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /style.css HTTP/1.1" 200 -
ok
test_bad_requests (test_app.HTTPTests.test_bad_requests) ... 127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 415 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 403 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/report?from=oops HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /missing HTTP/1.1" 404 -
ok
test_http_flow (test_app.HTTPTests.test_http_flow) ... 127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/start HTTP/1.1" 409 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_personal_tracker_and_overview_share_records (test_app.HTTPTests.test_personal_tracker_and_overview_share_records) ... 127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_state_includes_server_clock (test_app.HTTPTests.test_state_includes_server_clock) ... 127.0.0.1 - - [06/Dec/2026 19:15:37] "GET /api/state HTTP/1.1" 200 -
ok
test_complete_flow_and_persistence (test_app.TrackerTests.test_complete_flow_and_persistence) ... ok
test_concurrent_start_creates_exactly_one_timer (test_app.TrackerTests.test_concurrent_start_creates_exactly_one_timer) ... ok
test_cross_midnight_clips_both_boundaries (test_app.TrackerTests.test_cross_midnight_clips_both_boundaries) ... ok
test_empty_report_includes_zero_total_employees (test_app.TrackerTests.test_empty_report_includes_zero_total_employees) ... ok
test_entry_touching_period_boundary_has_no_overlap (test_app.TrackerTests.test_entry_touching_period_boundary_has_no_overlap) ... ok
test_independent_employee_timers (test_app.TrackerTests.test_independent_employee_timers) ... ok
test_invalid_input_and_missing_employee (test_app.TrackerTests.test_invalid_input_and_missing_employee) ... ok
test_invalid_periods (test_app.TrackerTests.test_invalid_periods) ... ok
test_repeated_start_and_stop (test_app.TrackerTests.test_repeated_start_and_stop) ... ok
test_running_entry_is_clipped_to_period_end (test_app.TrackerTests.test_running_entry_is_clipped_to_period_end) ... ok
test_running_timer_survives_restart (test_app.TrackerTests.test_running_timer_survives_restart) ... ok

----------------------------------------------------------------------
Ran 16 tests in 0.585s

OK
node --check static/app.js
node --check static/employee.js
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | | |
| AC2 | | |
| AC3 | | |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | project/AGENTS.md |
| Created or improved? | Created in this draft; absent in the original snapshot. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | Codex explicitly read the complete file using cat before editing project files. Student review tool loading remains pending. |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | Purpose heading |
| Architecture | Architecture heading |
| Setup | Setup heading |
| Safe commands | Safe commands heading |
| Coding conventions | Coding conventions heading |
| Test expectations | Test expectations heading |
| Forbidden actions | Forbidden actions heading |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

### 4.3 My decision, before and after

**Decision:** applied / not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
(paste here)
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1 (technical identifier; student scoring and confirmation pending).

Codex transferred the prepared canonical-date guard. Student must review and decide what to accept or reject. Test name was prefixed with R1.

```text
test_R1_reject_noncanonical_dates_before_read (test_report_contract.ReportContractTests.test_R1_reject_noncanonical_dates_before_read) ... FAIL
test_R2_report_query_must_contain_single_from_and_to (test_report_contract.ReportContractTests.test_R2_report_query_must_contain_single_from_and_to) ... FAIL

======================================================================
FAIL: test_R1_reject_noncanonical_dates_before_read (test_report_contract.ReportContractTests.test_R1_reject_noncanonical_dates_before_read)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_report_contract.py", line 12, in test_R1_reject_noncanonical_dates_before_read
    app.Tracker.report(tracker, "20261029", "2026-10-29")
    ~~~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py", line 113, in report
    now = self.now()
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_report_contract.py", line 9, in unexpected_clock
    self.fail("invalid input reached the report clock")
    ~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: invalid input reached the report clock

======================================================================
FAIL: test_R2_report_query_must_contain_single_from_and_to (test_report_contract.ReportContractTests.test_R2_report_query_must_contain_single_from_and_to)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_report_contract.py", line 25, in test_R2_report_query_must_contain_single_from_and_to
    self.assertEqual(statuses, [400])
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^
AssertionError: Lists differ: [200] != [400]

First differing element 0:
200
400

- [200]
?  ^

+ [400]
?  ^


----------------------------------------------------------------------
Ran 2 tests in 0.002s

FAILED (failures=2)
```

```diff
diff --git a/sis-05/project/app.py b/sis-05/project/app.py
index 37f864e..7bbb944 100644
--- a/sis-05/project/app.py
+++ b/sis-05/project/app.py
@@ -104,7 +104,7 @@ class Tracker:
     def report(self, start, end):
         try:
             first, last = date.fromisoformat(start), date.fromisoformat(end)
-            if first > last:
+            if first.isoformat() != start or last.isoformat() != end or first > last:
                 raise ValueError
             low = datetime.combine(first, time(), timezone.utc).timestamp()
             high = datetime.combine(last + timedelta(days=1), time(), timezone.utc).timestamp()
```

After R1: see evidence/local-R1-after.log (1 test, OK).

### 8.2 The second mitigation

**Risk:** R2 (technical identifier; student scoring and confirmation pending).

Codex transferred the prepared single-value query guard. Student must review and decide what to accept or reject. Test name was prefixed with R2. The failing run for both tests is in §8.1.

```diff
diff --git a/sis-05/project/app.py b/sis-05/project/app.py
index 7bbb944..b58f7bc 100644
--- a/sis-05/project/app.py
+++ b/sis-05/project/app.py
@@ -159,8 +159,10 @@ def make_handler(tracker):
                 if url.path == '/api/state':
                     return self.reply(200, {'employees': tracker.employees(), 'server_time': tracker.now()})
                 if url.path == '/api/report':
-                    q = parse_qs(url.query)
-                    return self.reply(200, tracker.report(q.get('from', [''])[0], q.get('to', [''])[0]))
+                    q = parse_qs(url.query, keep_blank_values=True)
+                    if len(q.get('from', [])) != 1 or len(q.get('to', [])) != 1:
+                        raise Problem('Передайте один параметр from и один параметр to.')
+                    return self.reply(200, tracker.report(q['from'][0], q['to'][0]))
                 self.reply(404, {'error': 'Не найдено.'})
             except Problem as exc:
                 self.reply(exc.status, {'error': str(exc)})
```

```text
test_R1_reject_noncanonical_dates_before_read (test_report_contract.ReportContractTests.test_R1_reject_noncanonical_dates_before_read) ... ok
test_R2_report_query_must_contain_single_from_and_to (test_report_contract.ReportContractTests.test_R2_report_query_must_contain_single_from_and_to) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.000s

OK
```

### 8.3 The final checks

Local verification by Codex on 2026-12-06.

```text
python3 -m unittest -v
test_assets (test_app.HTTPTests.test_assets) ... 127.0.0.1 - - [06/Dec/2026 19:16:10] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /employee?id=1 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /employee.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /app.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /style.css HTTP/1.1" 200 -
ok
test_bad_requests (test_app.HTTPTests.test_bad_requests) ... 127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 415 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 403 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/report?from=oops HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /missing HTTP/1.1" 404 -
ok
test_http_flow (test_app.HTTPTests.test_http_flow) ... 127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/start HTTP/1.1" 409 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_personal_tracker_and_overview_share_records (test_app.HTTPTests.test_personal_tracker_and_overview_share_records) ... 127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_state_includes_server_clock (test_app.HTTPTests.test_state_includes_server_clock) ... 127.0.0.1 - - [06/Dec/2026 19:16:10] "GET /api/state HTTP/1.1" 200 -
ok
test_complete_flow_and_persistence (test_app.TrackerTests.test_complete_flow_and_persistence) ... ok
test_concurrent_start_creates_exactly_one_timer (test_app.TrackerTests.test_concurrent_start_creates_exactly_one_timer) ... ok
test_cross_midnight_clips_both_boundaries (test_app.TrackerTests.test_cross_midnight_clips_both_boundaries) ... ok
test_empty_report_includes_zero_total_employees (test_app.TrackerTests.test_empty_report_includes_zero_total_employees) ... ok
test_entry_touching_period_boundary_has_no_overlap (test_app.TrackerTests.test_entry_touching_period_boundary_has_no_overlap) ... ok
test_independent_employee_timers (test_app.TrackerTests.test_independent_employee_timers) ... ok
test_invalid_input_and_missing_employee (test_app.TrackerTests.test_invalid_input_and_missing_employee) ... ok
test_invalid_periods (test_app.TrackerTests.test_invalid_periods) ... ok
test_repeated_start_and_stop (test_app.TrackerTests.test_repeated_start_and_stop) ... ok
test_running_entry_is_clipped_to_period_end (test_app.TrackerTests.test_running_entry_is_clipped_to_period_end) ... ok
test_running_timer_survives_restart (test_app.TrackerTests.test_running_timer_survives_restart) ... ok
test_R1_reject_noncanonical_dates_before_read (test_report_contract.ReportContractTests.test_R1_reject_noncanonical_dates_before_read) ... ok
test_R2_report_query_must_contain_single_from_and_to (test_report_contract.ReportContractTests.test_R2_report_query_must_contain_single_from_and_to) ... ok

----------------------------------------------------------------------
Ran 18 tests in 0.585s

OK
node --check static/app.js
node --check static/employee.js
```

Tests and checks not run: browser UI workflow, platform security scan, root GitHub Actions execution and public deployment. No third-party application dependencies. No full Python lint/type configuration exists; node --check is syntax validation only. The first sandbox run could not bind a socket; the authorized local rerun above passed.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `checker.known_fails` in submission.yml. These are current official checker results; no checker was edited. Personal work is still pending.

| Check | Why it stays |
| --- | --- |
| L3 | section 2.4: 3+ weaknesses, each with evidence and fact / assumption (found 0) |
| L4 | section 2.5: 3-5 criteria (AC1-AC5), each with how you check it (found 0) |
| L6 | section 4.1: the problem, located (15+ words); 4.2: the pattern you evaluated (15+ words); 4.3: one decision after **Decision:** - applied or not warranted; 4.3: why, and before / after (20+ words); 4.4: the real output of the checks after the decision |
| L7 | section 5.1: how it could not modify files, and what it was given (10+ words); 5.1: the prompt as sent (15+ words); 5.1: the answer (50+ words) |
| L8 | section 6: 0 risks, 5 needed; 0 confirmed, 2 needed; 0 categories, 3 needed (+1 more) |
| L9 | section 7.1: yes / no and the evidence for rows 1a, 1b, 1c, 1d, 2a, 2b, 2c, 3a, 3b, 3c, 3d; 7.2: the level as one digit after **Level:**; 7.2: the missing evidence for the next level (10+ words) |
| L10 | section 8.1: R1 is not a confirmed risk in 6.1; 8.1: what you changed and what you rejected (10+ words); 8.2: R2 is not a confirmed risk in 6.1 (+5 more) |
| L12 | section 9.1: 4+ words for The task, Isolation, Allowed files, Commands, Time limit, Prohibited operations, Required artifacts, Human approval |
| L13 | section 9.2: one decision after **Decision:** - GO, CONDITIONAL or NO-GO; 0 words, the task asks for 80-150; name two or more risk IDs from your register |
| L14 | section 10: 0 words, the task asks for 200-300 |
| L15 | section 11: 0 complete exchanges (all seven rows), 3 needed |

