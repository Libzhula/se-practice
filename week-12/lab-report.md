# Week 12 — Lab report

**Name:** Alexandr Vainshtok
**Group:** Monday 16:00-19:00
**Date:** 2026-12-06

Local reconstruction and repeated verification by Codex on 2026-12-06. Not the original development timeline or student personal analysis. Prepared implementations will be imported after this contract commit.

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | new |
| Baseline commit — Part 1, step 5 | 39dc265797473a5a8361c7a1a5c700c2ff30a763 |
| Code-based stack (language, framework, test runner) | Plain HTML/CSS/ES modules; Node built-in test runner. |
| Low-code builder | LibreOffice Calc, local spreadsheet form with formulas, no paid plan. |
| Assistant (tool) | Codex local app; original prepared app used ChatGPT gpt-6-luna, as disclosed in AI_USAGE.md. |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Where the code build ran (Bolt.new / my computer / Codespace) | Local sandbox; checks against loopback localhost and fictional data. |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 39dc265797473a5a8361c7a1a5c700c2ff30a763 |
| The availability function (file and name) | None at the new starting point. |
| The booking data the page holds now | None in the initial empty page; B1 and B2 are the final contract. |
| The behaviour I expect, in one sentence | The empty starting state shows only a placeholder and does not check booking availability. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
none: new project; no previous working Smart Campus implementation or unit tests.
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

evidence/baseline.png shows the real empty new page, captured before the LOCAL transfer of either prepared build on 2026-12-06. This is a reconstruction, not a screenshot from the original development session. See local-browser-baseline.log and its timing JSON.



---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check a proposed study slot for Room A-101, so that I can tell whether it is available without creating or changing a booking.

<!-- One story both builds share: As a ..., I want ..., so that ... -->

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Time controls and past_time result. | B5/B8 comparison and past_time result. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Whole-minute validation and invalid_time or too_long. | B6 integer check and invalid_time or too_long. |
| SC3 | Overlapping bookings are unavailable. | Strict intersection of the proposed interval and the fixed schedule. | Strict comparisons with both fixed rows. |
| SC4 | Blocked room is unavailable. | Room status selector returns room_blocked. | Room status dropdown returns room_blocked. |
| SC5 | Display a clear decision without changing existing bookings. | Show decision, reason and message without changing the fixed array. | Show decision, reason and message in formula cells; formulas never write to the booking rows. |
| SC6 | Invalid input receives understandable feedback. | Native input feedback or a plain-text invalid_time message. | Formula yields invalid_time and a plain-text message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | HH:MM | Time input | B5 |
| `durationMinutes` | whole minutes | Number input | B6 |
| `roomBlocked` | yes / no | Select | B7 dropdown |
| `now` | HH:MM | Time input | B8 |
| `bookings` | fixed B1 and B2 | Read-only list | A16:C17 |
| `isAvailable` | boolean | Visible decision + boolean data attribute | B11 |
| `reasonCode` | six fixed values | Visible reason row | B12 |
| `message` | text | Plain-text message in result region | B13 |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | app/validation.js | Parses clock time and validates the duration and end time. |
| Availability calculation | app/availability.js, checkAvailability | Applies the ordered deterministic reason codes. |
| UI display | app/main.js, form handler | Reads controls and renders a decision, code and message. |

### 4.2 How to run it

```text
python3 -m http.server 8000 --bind 127.0.0.1 --directory app
# Open http://127.0.0.1:8000/ from a browser on the same computer.
node --test app/availability.test.js
```

### 4.3 The implementation prompt and the answer

This is the actual later prescribed-prompt exchange, after local import of the prepared implementation. It is not represented as the original generation prompt or original development time. The earlier frozen contract remains unchanged.

What you sent, exactly:

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in plain HTML/CSS/JavaScript ES modules. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The answer, pasted unedited:

```text
Реализация Smart Campus соответствует неизменному контракту SC1–SC6. Используются только вымышленные Room A-101, B1 10:00–11:00 и B2 14:00–15:00; now задаётся явно.

Разделение сохранено: app/validation.js проверяет HH:MM, длительность и порядок отказов; app/availability.js вычисляет доступность без DOM и изменения bookings; app/main.js читает форму и выводит решение, reasonCode и сообщение через текстовые DOM-узлы. Правила и границы пересечения не менялись.

В app/availability.test.js усилен T8: после каждого из всех семи официальных запросов проверяется неизменность обычной копии bookings. Добавлены два теста: приоритет правил при нескольких причинах отказа и границы 24:00/start=now. Новый app/README.md содержит команды запуска, архитектуру и ограничения.

Фактический повторный прогон: node --test app/availability.test.js — 13 тестов, 13 pass, 0 fail. На реально запущенной странице Chromium T1–T8 совпали с ожиданиями; B1/B2 неизменны, page errors = 0. Синтаксис validation.js, availability.js и main.js проверен. Calc в этом обмене заново не запускался; прежние реальные доказательства хранятся отдельно.

Ограничения: один вымышленный кабинет, время одного дня, без хранения заявок, авторизации, внешних сервисов или production-развёртывания. Дополнительные Node-проверки не объявляются новыми Calc-прогонами. Исходная реализация была импортирована раньше этого запроса; этот обмен и проверки — текущий повторный этап, а не первоначальная разработка. Полное время разработки не восстанавливалось.
```

Exact logs: evidence/implementation-followup-node.log and implementation-followup-browser.log. The existing Calc results predate this exchange and were not rerun here.


### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| app/index.html | Imported prepared implementation; inspect actual source/diff. | | |
| app/styles.css | Imported prepared implementation; inspect actual source/diff. | | |
| app/main.js | Imported prepared implementation; inspect actual source/diff. | | |
| app/availability.js | Imported prepared implementation; inspect actual source/diff. | | |
| app/validation.js | Imported prepared implementation; inspect actual source/diff. | | |
| app/availability.test.js | Imported suite; later strengthened T8 to all T1–T7 and added rule-priority/end-of-day boundaries. 13 tests now pass. | | |
| app/baseline.html | Imported prepared implementation; inspect actual source/diff. | | |
| package.json | Imported prepared implementation; inspect actual source/diff. | | |
| app/README.md | Added exact run/test commands, module responsibilities and limitations in the actual prescribed-prompt follow-up. | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

Latest repeat Chromium captures after the actual prescribed request show successful T1 at 1240 px and T7 at 390 px. T1–T7 were submitted on the running page; T8 checked the same displayed B1/B2 after all seven, unchanged. No page errors or narrow horizontal overflow. See evidence/local-browser-week12.log.



---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | LibreOffice Calc, offline spreadsheet form. |
| Plan (must be a free one: say so) | Free, local open-source desktop version. |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | Native ODS and plain-text formula listing. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Editable time cell B5, displayed in HH:MM. |
| Duration control | Editable minutes cell B6, validated by the formula. |
| Room-status control | B7 dropdown with listed No / Yes values. |
| Current-time control | Editable time cell B8, 09:00 in tests. |
| Bookings data (where B1 and B2 live) | The fixed window rows A16:C17. Form recalculation never writes to them. |
| Availability workflow (the rules, in order) | Invalid input and end-of-day first, then past, too long, blocked, overlap, available. |
| Expressions or scripts (paste each one) | See exact expressions in lowcode/formulas.txt. No macros, external connectors or scripts in the workbook. |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Live web UI and sharing were not exercised. | Local Calc input form; there is no published link. Formula results were verified through real LibreOffice UNO recalculation. |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

Codex opened the real ODS in GUI Calc and changed B5:B8 sequentially in one document for T1–T7, checked unchanged B1/B2 after every case and in T8, then checked abc, -5 and 1.5 durations. Results and messages were read from formula cells, not typed into outputs. The tested copy is evidence/local-calc/smart-campus-calc.ods; original lowcode/ ODS hash was unchanged. A later genuine screenshot of the Calc window region was selected through the desktop Screenshot portal and visually checked: evidence/lowcode-form.png shows T7 13:00/60, available, and unchanged B1/B2. It is a new capture, not the original development baseline. Direct ScreenshotWindow had been denied; that earlier failure remains in screenshot.log. evidence/imported-preparation/calc-result-render.png is an earlier print rendering, never an application screenshot. No hosted sharing or authentication.



---

## 6. Task 5 — the identical tests

**Input** and **Expected** were frozen in local commit 0979eaf before either prepared build was transferred. Observed outputs below are the repeated local verification; student verdict cells intentionally remain blank. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | available |  | available |  |
| T2 | 10:30, 60 min | Unavailable · overlap | overlap |  | overlap |  |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked | room_blocked |  | room_blocked |  |
| T4 | 11:30, 0 min | validation error · invalid_time | invalid_time |  | invalid_time |  |
| T5 | 11:30, 121 min | validation error · too_long | too_long |  | too_long |  |
| T6 | 08:00, 30 min | validation error · past_time | past_time |  | past_time |  |
| T7 | 13:00, 60 min, ends when B2 starts | Available · available | available |  | available |  |
| T8 | run T1–T7, then inspect the bookings | still exactly B1 and B2 · unchanged | unchanged |  | unchanged |  |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

NOT RUN: full setup/implementation/debugging phase timing of the original build is unavailable. This session imported prepared files and repeated verification, not a new measured implementation. Exact repeat-verification timestamps/seconds are in evidence/local-browser-week12-timing.json and evidence/local-calc/timing.json. They do not measure total development or a speed advantage; phase-minute cells stay blank.

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 0/8 student verdicts; 8/8 output matches observed | 0/8 student verdicts; 8/8 output matches observed |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Source diff and automated cases | Formula listing diff and Calc output cases |
| How it is exported | Copy standalone app files | Native ODS and formula listing |
| How it is version-controlled | Review normal Git textual diffs | Commit ODS and the matching text export; ODS is not easily diffed directly |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Ordinary invalid duration and result handling | ok | ok | T4 returned invalid_time on both; code appends text nodes. Calc also rejects abc, negative and fractional durations. |
| Permissions and public sharing | Scope and editable regions | ok | issue | Nothing was shared; code tested on loopback only. A person who can edit a workbook can change its fixture/formula cells. |
| Secrets | Inspect own app and workbook | ok | ok | No secret is needed; fictional schedule only. |
| Connector access | Inspect build inputs | n/a | n/a | No connector, sign-in or live service in either build. |
| Dependency and platform updates (SCA) | Distinguish project from runtime assumptions | n/a | n/a | No application packages or macros. Browser and Calc are separately maintained; no platform dependency audit was performed. |
| Safe manual runtime checks (DAST) | Tested local fixture inputs only | ok | ok | Ordinary invalid durations were checked; no exploit attempts, no scans, and no conclusion about security beyond the observed behavior. |

**Only my own builds and my own account were tested:** yes (local fictional builds only; no account used).

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 0/8 student verdicts pending | 0/8 student verdicts pending | All 8 outputs matched in actual repeated local browser and single-document Calc runs; evidence/local-browser-week12.log and evidence/local-calc/results.json. |
| Build and repair time | not measured | not measured | There is no valid initial timing comparison. |
| Customization | HTML/CSS and JavaScript | Form layout and cell formulas | Compare app/ and lowcode/formulas.txt. |
| Security controls | Local-only app, text output | Local file, formulas editable | Code rendering review and unprotected editable sheet. |
| Versioning / portability | Git-friendly source, tested Chromium | Native ODS plus formulas, tested Calc | No cross-browser or cross-suite claims. |
| Ongoing cost | No subscription for tested build | Free local app; no subscription | Not a measurement of maintenance or hosting. |

### 9.2 The comparison prompt and the answer

Imported exchange from the supplied preparation archive, preserved verbatim below. It is not a prompt sent by the student in this local session and does not establish personal claim verification. Initial timing was absent. Obtain any required new exact prompt/answer honestly.

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
Evidence: Code HTML/ESM has validation.js, availability.js and main.js, 11 Node tests pass, Chromium actual form T1–T7 matches six reason codes and T8 confirms unchanged fixed rows; 1240 and 390 px captures. Offline free Calc's spreadsheet input form B5:B8, B11:B13 outputs and fixed A16:C17, formula-only no macros/connectors; all seven official cases matched after real Calc recalc on form copies and B1/B2 unchanged in each. Native ODS opened in Calc and evidence is rendered result rather than desktop screenshot. Local fixtures only, no sharing, no external data, no runtime exploit tests. Timings not reliably recorded for initial build, so cannot rank elapsed build speed. Do not make student decisions or claim actual platform SCA/security. Keep concise and list at least three testable claims.
```

The answer, unedited:

```text
**Correctness:** Both builds matched T1–T7, and both retained the original B1/B2 booking rows in T8. The code passed 11 Node tests and was exercised through the Chromium form. The workbook results came from actual Calc recalculation; the rendered evidence is not a screenshot of the Calc interface. These tests support the stated contract, not broader correctness.

**Maintainability and portability:** The code separates validation, booking rules, and display, so each can be reviewed and tested independently. Calc keeps the inputs, formulas, and fixed data together. The ODS opened in Calc; compatibility with Excel or Google Sheets was not tested. **Cost:** Neither tested build required a paid plan. Initial build times weren’t reliably recorded, so there is no measured speed winner or basis for comparing ongoing maintenance costs.

**Claims and how to verify them:**
- **The rules agree at the tested boundaries.** Check the T1–T8 logs and workbook outputs, especially the adjacent slot (T7) and unchanged bookings (T8). Run additional identical invalid-input cases before claiming broader parity.
- **Workbook edits could alter the rules or fixed data.** Inspect sheet protection and editable ranges, then try changing an ordinary fixed-booking cell in a disposable copy. Re-run the suite after a deliberate formula change to see whether it catches the regression.
- **The local builds use no external data.** Inspect the code and workbook for network calls, external links, macros, and connectors, then observe an offline run. This does not establish the security of Chromium, Calc, or any shared deployment.
- **Portability beyond the tested environments is unknown.** Open an untouched copy in each target application and rerun T1–T8. For the web build, also verify behavior in a second browser; the Chromium captures only establish the tested desktop and narrow layouts.
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| The rules agree at the tested boundaries. | Open evidence/local-browser-week12.log and evidence/local-calc/results.json, personally check T7 and T8. | |
| Workbook edits could alter fixed data. | Inspect sheet protection in lowcode/smart-campus-calc.ods; personally verify on a disposable copy. | |
| Portability beyond the tested environments is unknown. | Only Chromium and Calc evidence exists; no Excel or Sheets run. Classify this actual uncertainty yourself; do not confuse it with a claim of compatibility. | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `checker.known_fails` in submission.yml. These are current official checker results; no checker was edited. Personal work is still pending.

| Check | Why it stays |
| --- | --- |
| L4 | section 4.3: the deck's implementation prompt, word for word, with [environment] replaced; 4.3: the answer (30+ words); 4.4: every changed file with accept / modify / reject and why |
| L6 | section 6: T1: code verdict, low-code verdict; T2: code verdict, low-code verdict; T3: code verdict, low-code verdict (+5 more) |
| L7 | section 7.1: whole minutes for both builds in setup; 7.1: whole minutes for both builds in implementation; 7.1: whole minutes for both builds in debugging (+3 more) |
| L10 | section 9.3: 3+ claims with what you checked and a label (found 0) |
| L11 | section 9.4: one answer after **Recommended:** - code-based or low-code; why, 40+ words (found 0) |
| L12 | section 10: 0 words, the task asks for 80-150; name at least one test case (T1-T8) |

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
