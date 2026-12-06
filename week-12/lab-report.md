# Week 12 — Lab report

**Name:**
**Group:**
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

evidence/baseline.png shows the real empty new page, captured before the LOCAL transfer of either prepared build on 2026-12-06. This is a reconstruction, not a screenshot from the original development session. See local-browser-baseline.log and its timing JSON.

<!-- What evidence/baseline.png shows. Write below this line -->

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
### 4.2 How to run it
### 4.3 The implementation prompt and the answer
### 4.4 Every changed file, decided
### 4.5 Desktop and narrow screens

## 5. Task 4 — the low-code build
### 5.1 The builder
### 5.2 The configuration
### 5.3 What the builder cannot implement
### 5.4 Incomplete, mocked or simulated

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available |  | NOT RUN |  | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · overlap |  | NOT RUN |  | NOT RUN |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · room_blocked |  | NOT RUN |  | NOT RUN |
| T4 | 11:30, 0 min | validation error · invalid_time |  | NOT RUN |  | NOT RUN |
| T5 | 11:30, 121 min | validation error · too_long |  | NOT RUN |  | NOT RUN |
| T6 | 08:00, 30 min | validation error · past_time |  | NOT RUN |  | NOT RUN |
| T7 | 13:00, 60 min, ends when B2 starts | Available · available |  | NOT RUN |  | NOT RUN |
| T8 | run T1–T7, then inspect the bookings | still exactly B1 and B2 · unchanged |  | NOT RUN |  | NOT RUN |

---

## 7. Task 6 — the engineering effort
### 7.1 Minutes per phase
### 7.2 Results
### 7.3 Review, export and version control
### 7.4 Measured or impression

## 8. Task 7 — the security review

## 9. Comparison and recommendation
### 9.1 The comparison matrix
### 9.2 The comparison prompt and the answer
### 9.3 Its claims, checked
### 9.4 My recommendation
### 9.5 Checks I am keeping as FAIL or ERROR

## 10. Reflection

