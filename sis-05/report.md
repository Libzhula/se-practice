# SIS #05 — Report

**Name:** Alexandr Vainshtok
**Group:** Monday 16:00-19:00
**Date:** 2026-12-06

Technical preparation by Codex with actual student priorities, criteria and declared risk labels/scores. Student pattern/readiness/release decisions, residual scores and own reflection have now been provided verbatim. Signature and independent source/diff verification remain unperformed. The student explicitly has not independently inspected source or rerun tests; supplied-evidence judgments must not be presented as independent verification. Imported historical evidence is under evidence/imported-preparation and is not a new run.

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

The student supplied the following priorities and explanations, preserved verbatim. Personal fact/assumption labels and independent verification are still pending; assistant diagnostics are identified as such.

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Ошибки SQLite. Считаю это важным, потому что даже для локального приложения API должен предсказуемо обрабатывать ошибки, а не просто падать без нормального ответа. | project/app.py:167,195; assistant injected OperationalError in evidence/student-review-probes.log; JSON replies []. | assumption |
| 2 | Отсутствие таймаута у fetch. Это напрямую влияет на UX. Пользователь не должен оставаться с заблокированной кнопкой и не понимать, выполнилось ли его действие. | project/static/app.js:44–77 and employee.js:35; assistant pending-Promise probe in evidence/student-review-probes.log. | assumption |
| 3 | Неправильное расположение CI. При дальнейшем использовании агентов для разработки мне важно иметь автоматическую проверку изменений, чтобы не приходилось каждый раз проверять всё вручную и полагаться на слова агента. | At review commit 2341bf0 only project/.github/workflows/tests.yml existed; no root workflow. Hosted execution NOT RUN. | assumption |

### 2.5 Acceptance criteria

Student-authored requirements were extracted verbatim from evidence/student-priorities.txt; test mapping is assistant technical documentation.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | даже для локального приложения API должен предсказуемо обрабатывать ошибки, а не просто падать без нормального ответа. | Actual R3-storage-before.log (4 subcase errors) and R3-storage-after.log (2 tests OK); safe JSON 503/500, no internal details. |
| AC2 | Пользователь не должен оставаться с заблокированной кнопкой и не понимать, выполнилось ли его действие. | Actual corrected R4-timeout-before.log (4 pass / 8 fail) and R4-timeout-after.log (12 pass). Timeout feedback warns that the action may have completed; no automatic POST retry. These are assistant-run controlled-timer tests. |
| AC3 | мне важно иметь автоматическую проверку изменений, чтобы не приходилось каждый раз проверять всё вручную и полагаться на слова агента. | Root workflow and exact local commands; hosted push/PR run NOT RUN pending separate authorization. |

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

Student statement: «Проблема заключается в дублировании небольшой части логики двух интерфейсов.»

Assistant source references: project/static/app.js and project/static/employee.js each contain duration formatting and API helpers. This locates the maintainability problem; it does not claim a current behavioral mismatch.

### 4.2 The pattern I evaluated

Student explanation, verbatim: «Strategy мог бы быть полезен при наличии нескольких алгоритмов обработки, а Adapter при необходимости унификации разных интерфейсов. Сейчас такой потребности нет.»

### 4.3 My decision, before and after

**Decision:** not warranted

Student-authored reasoning, verbatim:

Пока не вижу необходимости применять Strategy или Adapter. Проблема заключается в дублировании небольшой части логики двух интерфейсов. Strategy мог бы быть полезен при наличии нескольких алгоритмов обработки, а Adapter при необходимости унификации разных интерфейсов. Сейчас такой потребности нет. При дальнейшем росте проекта достаточно вынести общую логику в отдельный JS-модуль. Не считаю правильным усложнять архитектуру ради применения паттерна.

Assistant factual structure comparison: before and after, both standalone scripts retain duration() and api(); no Strategy/Adapter or shared module was introduced. Separate storage/timeout mitigations changed error behavior, not that structure. Full original student text is preserved in evidence/student-decisions-and-reflection.md.

### 4.4 The acceptance criteria still hold

Actual checks rerun after the student supplied the no-pattern decision. The assistant performed this run; no personal student execution is claimed. AC1/AC2 behavior regressions passed, and AC3 root CI was independently exercised by GitHub on the earlier pushed commit.

```text
python3 -m unittest -v
test_assets (test_app.HTTPTests.test_assets) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /employee?id=1 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /employee.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /app.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /style.css HTTP/1.1" 200 -
ok
test_bad_requests (test_app.HTTPTests.test_bad_requests) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 415 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 403 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=oops HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /missing HTTP/1.1" 404 -
ok
test_http_flow (test_app.HTTPTests.test_http_flow) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/start HTTP/1.1" 409 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_personal_tracker_and_overview_share_records (test_app.HTTPTests.test_personal_tracker_and_overview_share_records) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_state_includes_server_clock (test_app.HTTPTests.test_state_includes_server_clock) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/state HTTP/1.1" 200 -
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
test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) ... ok
test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) ... ok

----------------------------------------------------------------------
Ran 20 tests in 0.638s

OK
node test_frontend_timeout.cjs
✔ R4 app.js: cancels stalled request with understandable feedback (12.175264ms)
✔ R4 app.js: timed-out POST is never retried automatically (1.640701ms)
✔ R4 app.js: successful request clears its timeout (1.232187ms)
✔ R4 app.js: malformed JSON keeps existing error feedback (0.708253ms)
✔ R4 app.js: HTTP error keeps the server message (0.720326ms)
✔ R4 app.js: UI controls recover after a timed-out action (6.278875ms)
✔ R4 employee.js: cancels stalled request with understandable feedback (3.237658ms)
✔ R4 employee.js: timed-out POST is never retried automatically (4.439016ms)
✔ R4 employee.js: successful request clears its timeout (1.175859ms)
✔ R4 employee.js: malformed JSON keeps existing error feedback (1.105006ms)
✔ R4 employee.js: HTTP error keeps the server message (0.860762ms)
✔ R4 employee.js: UI controls recover after a timed-out action (0.867034ms)
ℹ tests 12
ℹ suites 0
ℹ pass 12
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 61.643395
node --check static/app.js
node --check static/employee.js
```

Source: evidence/post-pattern-project.log.

## 5. Task 4 — read-only AI risk review

### 5.1 The review

Checker limitation: its prompt-prohibition regex recognizes English phrases only. The exact Russian request below explicitly forbids file changes; it is preserved without an invented English addition. L7 may remain FAIL for this parser limitation.

The student wrote the request below. Codex performed a separate no-edit review of commit 2341bf095ffddd15ea60f140a2fc8b48667313b8 on 2026-12-06. It explicitly read project/AGENTS.md and the project source/tests. git status was empty before and after; SHA-256 snapshots of all 82 worktree files matched. Python tests used -B to avoid bytecode writes; test databases were temporary outside the worktree. This was a user-constrained read-only phase; no OS-enforced write lock was configured. These limitations are disclosed rather than claiming stronger tool restrictions. The review happened after the earlier imported date/query mitigations, not before them. This transcript was saved only after the student subsequently requested further work.

What the student sent, exactly:

```text
Посмотри проект Tempo, разберись в его структуре и логике работы. Проверь, есть ли потенциальные проблемы с корректностью работы, безопасностью, поддерживаемостью кода, зависимостями и работой агентов.

Найди минимум 5 потенциальных рисков из минимум 3 разных категорий. Для каждого укажи, где именно находится проблема, почему она может возникнуть, к чему привести и как её можно исправить.

Пока ничего не меняй в файлах, это исключительно read-only review. Если запускаешь тесты, указывай только реальные результаты. Если что-то не удалось проверить, так и напиши, не додумывай результаты.

В конце отсортируй найденные риски по критичности, чтобы мы понимали, что стоит исправлять в первую очередь.
```

The answer, pasted unedited:

````markdown
Ревью выполнено для `sis-05`, коммит `2341bf0`. **Файлы не изменены:** `git status` до и после пустой, хеши всех 82 файлов worktree совпали.

Tempo устроен так: `Tracker` в `app.py` управляет SQLite, сотрудниками, таймерами и UTC-отчётами; HTTP-обработчик предоставляет API; два JS-файла обслуживают общий и персональный интерфейсы.

Ниже — мои кандидаты в риски, отсортированные по приоритету **для текущего локального демо**. Это рекомендации AI; ваши личные labels и оценки L×I ещё нужны.

| Приоритет | Категория и место | Причина → последствие | Возможное исправление |
|---|---|---|---|
| **1. Ошибки SQLite выходят за границу API** | correctness — [app.py:167](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py:167), аналогично строка 195 | Обработчики перехватывают только `Problem`. Ошибка блокировки или доступа к БД может завершить запрос без ожидаемого JSON. **Подтверждено на подставленной `OperationalError`: исключение вышло наружу, JSON-ответов — 0.** Реальную блокировку БД не создавал. | Обрабатывать ожидаемые ошибки хранения на HTTP-границе: безопасный JSON 500/503, подробности — в серверный лог. Добавить проверку отказа БД. |
| **2. Запрос может надолго заблокировать кнопку** | correctness — [app.js:44](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/static/app.js:44), [employee.js:35](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/static/employee.js:35) | У `fetch` нет собственного таймаута; `withButton` ждёт завершения запроса. При зависшем соединении действие остаётся недоступным. В модели с незавершающимся `fetch` через 50 мс кнопка оставалась `disabled`, Promise не завершился. **Продолжительность реального сетевого зависания не измерена.** | Добавить отмену через `AbortController`, ограничение времени и понятное сообщение. Не повторять POST автоматически: запись могла уже выполниться. |
| **3. Вложенный workflow не обеспечивает CI курса** | agent operations — [.github/workflows/tests.yml](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/.github/workflows/tests.yml:1) внутри `project/` | Workflow лежит внутри `sis-05/project`, а в корне course repo `.github/workflows` отсутствует. Изменения могут остаться без автоматического прогона. **Расположение проверено; запуск GitHub Actions — NOT RUN.** | Создать workflow в корне репозитория с рабочей папкой `sis-05/project` и подходящими фильтрами путей. |
| **4. Размер отчёта не ограничен** | correctness — [app.py:117](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py:117) | Загружаются все сотрудники и все подходящие записи через `fetchall()`, затем формируются дополнительные объекты и JSON. При росте истории возможны задержки и повышенное потребление памяти. **Отсутствие лимита видно в коде; фактическая деградация не измерена.** | Ограничить период/число строк либо добавить пагинацию. Проверить сохранение правильных итогов отдельно от выдачи строк. |
| **5. Повторяются обязанности двух интерфейсов** | maintainability — [app.js:21](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/static/app.js:21), [employee.js:20](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/static/employee.js:20) | Форматирование длительности и HTTP/JSON-обёртки реализованы дважды. При изменении одного экземпляра поведение экранов может разойтись. **Дублирование подтверждено; расхождение поведения сейчас не показано.** | Рассмотреть небольшой общий модуль. Strategy или Adapter оправданы только конкретной потребностью; само дублирование не требует сложного паттерна. |
| **6. Публикующий скрипт опасен в контексте coursework** | agent operations — [publish.sh:11](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/publish.sh:11) | Проверка существующего репозитория опирается на локальный каталог `.git`. Вложенный проект может пройти эту проверку, после чего скрипт предусматривает `git init` и публичную публикацию. **Это вывод по исходнику; скрипт не запускался.** Запрет в `AGENTS.md` уже снижает риск случайного выполнения агентом. | Добавить отказ при нахождении внутри любого существующего worktree и отдельное явное разрешение публикации. Для этой работы скрипт не использовать. |
| **7. Расходятся требования к Python** | dependency / maintainability — [AGENTS.md:13](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/AGENTS.md:13), [README.md:7](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/README.md:7) | Указаны соответственно Python 3.10+ и 3.11+. Агент может выбрать окружение вне заявленной матрицы CI. **Противоречие подтверждено; несовместимость с 3.10 не доказана.** | Согласовать минимальную версию и проверять именно заявленные версии. Сторонних Python/JS-пакетов приложения не обнаружено; уязвимости зависимостей не выдумываю. |

**Отдельное условие безопасности:** авторизация отсутствует — это прямо обозначено в [README.md:91](/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/README.md:91). Для демонстрации на `127.0.0.1` это ограничение выбранного сценария. При переходе к общему доступу возможность читать данные и управлять чужими таймерами станет блокирующим риском. Такой запуск не проверялся. Параметризованный SQL и использование `textContent` видны в коде, но сами по себе не доказывают безопасность всей системы.

Два прежних риска **уже исправлены**: неканонические даты и неоднозначные повторные `from`/`to`. Их прежние падения сохранены в evidence; в текущей версии обе регрессии проходят.

Фактический прогон этого ревью:

```text
python3 -B -m unittest -v
Ran 18 tests in 0.619s
OK
```

Обе команды `node --check` завершились с кодом **0**. Браузерный сценарий Tempo, нагрузочный замер, реальные отказы хранения и внешний CI в этом ревью — **NOT RUN**. Исправления и запись ревью в отчёт не выполнялись.
````

Evidence: student-review-before.json, student-review-after.json, student-review-tests.log, student-review-probes.log and student-review-verification.json.

### 5.2 The findings, investigated

Candidates below are copied from the assistant review, not student-confirmed findings. The student subsequently supplied final labels for candidates 1–5, based on the provided review/test evidence. The student explicitly did not inspect source independently or rerun tests. This limitation is preserved verbatim in student-final-assessment.txt; these are student-declared labels, not a claim of independent reproduction. Candidates 6–7 await student labels. Priority numbers belong to the AI answer; the student separately selected the first three, see evidence/student-priorities.txt.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Storage failures escape the HTTP boundary. | correctness | Assistant read app.py and injected OperationalError. | confirmed | project/app.py:167,195; student-review-probes.log; real DB lock NOT RUN. |
| 2 | Fetch has no application timeout and the button waits. | correctness | Assistant read both API helpers and ran a pending-Promise probe. | confirmed | project/static/app.js:44–77; employee.js:35; student-review-probes.log; real outage duration NOT RUN. |
| 3 | Workflow is nested below the course root. | agent operations | Assistant inspected the root and nested workflow. | confirmed | project/.github/workflows/tests.yml; root CI was absent at review; hosted run NOT RUN. |
| 4 | Report rows and employees are materialized without a cap. | correctness | Assistant read report implementation. | plausible | project/app.py:117–128; load/memory impact NOT RUN. |
| 5 | Duration and API helpers are duplicated. | maintainability | Assistant compared two JS files. | confirmed | project/static/app.js:21,44; employee.js:20,35; current behavioral divergence not demonstrated. |
| 6 | Publish script assumes a local .git directory. | agent operations | Assistant read script; did not execute it. | | project/publish.sh:11,22–30; public publication NOT RUN. |
| 7 | Python minimum differs between docs. | dependency | Assistant compared requirements. | | project/AGENTS.md:13 says 3.10+, project/README.md:7 says 3.11+; Python 3.10 compatibility NOT RUN. The docs were aligned later in a2216e6; the original review answer stays unedited. |

## 6. Task 5 — risk register

### 6.1 The register

Five current candidates for student classification and scoring. Historical R1/R2 were the imported date/query mitigations and are kept in earlier evidence, not renumbered as newly discovered issues. The student supplied final labels and L/I values in student-final-assessment.txt, while explicitly saying source was not independently inspected and tests were not rerun personally. Scores below are arithmetic products. Labels record the student decision based on supplied evidence; the independent-verification requirement is not represented as completed.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R3 | correctness | Unhandled SQLite error → request exits → no predictable JSON response. | project/app.py | student-review-probes.log | confirmed | 2 | 3 | 6 | Safe storage-error response. | Alexandr Vainshtok (student owner; implementation assisted by Codex) | Regression on GET and POST. |
| R4 | correctness | No fetch timeout → pending request → action button remains disabled. | project/static/app.js; project/static/employee.js | student-review-probes.log | confirmed | 2 | 2 | 4 | Bounded request with explicit uncertain-write feedback. | Alexandr Vainshtok (student owner; implementation assisted by Codex) | Timeout, button recovery and no automatic POST retry. |
| R5 | agent operations | Nested workflow → course checks do not start automatically → agent changes lack a root CI gate. | project/.github/workflows/tests.yml | Root absent at review commit 2341bf0. | confirmed | 3 | 2 | 6 | Root workflow with project working directory. | Alexandr Vainshtok (student owner; implementation assisted by Codex) | Same local commands; hosted run separately NOT RUN. |
| R6 | correctness | Unbounded reads → large result → possible slow response/high memory. | project/app.py | app.py:117–128; load NOT RUN. | plausible | 1 | 2 | 2 | Student decision pending; consider cap/pagination. | Alexandr Vainshtok (student owner; implementation assisted by Codex) | Boundaries and aggregate correctness if changed. |
| R7 | maintainability | Duplicate helpers → one copy changes → possible inconsistent screens. | project/static/app.js; project/static/employee.js | app.js:21,44; employee.js:20,35. | confirmed | 2 | 1 | 2 | Student pattern decision pending. | Alexandr Vainshtok (student owner; implementation assisted by Codex) | Compare both implementations and shared behavior tests. |

### 6.2 The top two for action

Student-declared confirmed labels and scores are used here; their evidence was supplied by the assistant and independent source inspection/personal rerun remain unperformed. This caveat must accompany any grading claim.

1. **R3** — L=2, I=3, score=6. Before-fix GET/POST injected SQLite errors escaped without a safe response; R3-storage-before.log records four error subcases. Student ranked this first.
2. **R5** — L=3, I=2, score=6. Before root CI was added, only the nested project workflow existed. R5-ci-before.txt and R5-ci-before.log record absence at the actual earlier commit; hosted execution was not tested at assessment time.

R4 scores 4; R6 and R7 score 2. R3 and R5 are therefore the top two by the student numbers, with the tie ordered by the earlier student preference. R4 was additionally mitigated.

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

The rows below are assistant-documented technical facts. The student explicitly selected the resulting formal level 0 without independently inspecting source; no independent audit is claimed.
`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | make test: 20 Python tests; make test-js: 12 JS tests; post-review-final-project.log. |
| 1b | Lint or type check | no | make check-js is syntax validation only; no dedicated lint or type-check configuration. |
| 1c | Build or run from a clean copy | yes | python3 app.py documented; automated HTTP tests start local servers; post-review-browser.json proves CLI startup and a real Chromium timer flow from a clean tracked-file copy. |
| 1d | Pinned dependencies | yes | No third-party application packages; Python/SQLite/Node runtime requirements in project/README.md and AGENTS.md. |
| 2a | README accurate | yes | Project-owned README now distinguishes baseline/current tests, actual hosted/browser checks and the forbidden standalone publishing helper; teacher README unchanged. |
| 2b | Reproducible setup | yes | No application package installation required; actual local checks and runtime evidence available. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | project/AGENTS.md includes all seven headings, safe commands and four prohibitions. |
| 3a | CI | yes | Root workflow configured; GitHub run 47665402301 succeeded for Python 3.11, 3.12 and 3.13; exact job logs saved. |
| 3b | Logging an agent can read | yes | HTTP error logging and JSON error responses; R3 tests check safe output/log behavior. |
| 3c | Security safeguards | no | Input validation exists and application packages are absent, but project CI does not configure a dedicated secret scanner/platform audit; this row is conservatively no. |
| 3d | Review gate before merge | yes | project/AGENTS.md explicitly forbids merging branches or PRs without human approval; hosted branch protection settings were not inspected. |

### 7.2 The level and the missing evidence

**Level:** 0

Student conclusion, verbatim: «Фиксируем уровень 0 согласно формальным критериям аудита. Отсутствие отдельного линтера и type checker считаю пробелом для следующего уровня.»

Level 1 has only 3/4 yes because row 1b is no. The rule requires 4/4 at this level, so the higher-level test/CI evidence does not raise the overall result above 0.

**Missing evidence for the next level:** a configured lint or type-check command that runs on this project, documented in AGENTS.md and the root workflow, with actual successful output. node --check is syntax validation only.

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R3

**What I changed, and what I rejected from the assistant's proposal:**

Assistant implemented the student-prioritized storage-failure handling after the actual read-only review. The student declared confirmed based on the supplied injected-error evidence; independent source inspection/personal rerun remain unperformed. Both GET and POST now return safe JSON: 503 for OperationalError, 500 for other SQLite errors; internal database details are not returned or logged. SQL behavior, schema, dependencies and git identity were not changed. Student authorized continued changes and GO based on supplied results; personal source/diff inspection remains unperformed.

The focused failing run uses injected errors, not a real database lock:

```text
test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) ... 
  test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) (error='OperationalError') ... ERROR
  test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) (error='DatabaseError') ... ERROR
test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) ... 
  test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) (error='OperationalError') ... ERROR
  test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) (error='DatabaseError') ... ERROR

======================================================================
ERROR: test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) (error='OperationalError')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 39, in test_R3_get_storage_failure_returns_safe_json
    self.exercise('GET', error_type, status)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 26, in exercise
    getattr(handler, 'do_' + method)(request)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py", line 160, in do_GET
    return self.reply(200, {'employees': tracker.employees(), 'server_time': tracker.now()})
                                         ~~~~~~~~~~~~~~~~~^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 15, in unavailable
    raise error_type('internal database details must not be returned')
sqlite3.OperationalError: internal database details must not be returned

======================================================================
ERROR: test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) (error='DatabaseError')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 39, in test_R3_get_storage_failure_returns_safe_json
    self.exercise('GET', error_type, status)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 26, in exercise
    getattr(handler, 'do_' + method)(request)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py", line 160, in do_GET
    return self.reply(200, {'employees': tracker.employees(), 'server_time': tracker.now()})
                                         ~~~~~~~~~~~~~~~~~^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 15, in unavailable
    raise error_type('internal database details must not be returned')
sqlite3.DatabaseError: internal database details must not be returned

======================================================================
ERROR: test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) (error='OperationalError')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 44, in test_R3_post_storage_failure_returns_safe_json
    self.exercise('POST', error_type, status)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 26, in exercise
    getattr(handler, 'do_' + method)(request)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py", line 191, in do_POST
    return self.reply(201, tracker.start(data.get('employee_id'), data.get('description')))
                           ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 15, in unavailable
    raise error_type('internal database details must not be returned')
sqlite3.OperationalError: internal database details must not be returned

======================================================================
ERROR: test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) (error='DatabaseError')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 44, in test_R3_post_storage_failure_returns_safe_json
    self.exercise('POST', error_type, status)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 26, in exercise
    getattr(handler, 'do_' + method)(request)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/app.py", line 191, in do_POST
    return self.reply(201, tracker.start(data.get('employee_id'), data.get('description')))
                           ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "/home/alexandr/Apps/codex/csci-2208/sis-05/sis-05/project/test_review_mitigations.py", line 15, in unavailable
    raise error_type('internal database details must not be returned')
sqlite3.DatabaseError: internal database details must not be returned

----------------------------------------------------------------------
Ran 2 tests in 0.002s

FAILED (errors=4)
```

```diff
diff --git a/sis-05/project/app.py b/sis-05/project/app.py
index b58f7bc..b678fcc 100644
--- a/sis-05/project/app.py
+++ b/sis-05/project/app.py
@@ -166,6 +166,10 @@ def make_handler(tracker):
                 self.reply(404, {'error': 'Не найдено.'})
             except Problem as exc:
                 self.reply(exc.status, {'error': str(exc)})
+            except sqlite3.Error as exc:
+                self.log_error('Storage failure (%s)', type(exc).__name__)
+                status = 503 if isinstance(exc, sqlite3.OperationalError) else 500
+                self.reply(status, {'error': 'Хранилище недоступно. Проверьте состояние перед повтором.'})
 
         def do_POST(self):
             try:
@@ -194,6 +198,10 @@ def make_handler(tracker):
                 self.reply(404, {'error': 'Не найдено.'})
             except Problem as exc:
                 self.reply(exc.status, {'error': str(exc)})
+            except sqlite3.Error as exc:
+                self.log_error('Storage failure (%s)', type(exc).__name__)
+                status = 503 if isinstance(exc, sqlite3.OperationalError) else 500
+                self.reply(status, {'error': 'Хранилище недоступно. Проверьте состояние перед повтором.'})
 
     return Handler
```

```text
test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) ... ok
test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) ... ok

----------------------------------------------------------------------
Ran 2 tests in 0.000s

OK
```

### 8.2 The second mitigation

**Risk:** R5

**What I changed, and what I rejected from the assistant's proposal:**

Assistant created a course-root workflow with the project working directory, Python 3.11/3.12/3.13 matrix, Node 22, read-only repository permission and make test test-js check-js. It runs on every push and PR, including documentation-only changes. The nested original workflow is preserved. No hosted result was claimed before push authorization. Residual scoring and the no-pattern decision were supplied later by the student; independent source/diff inspection remains unperformed.

The local configuration test failed before the fix on actual earlier Git revision b4864f9, not on a fabricated old hosted run:

```text
FAIL: root workflow absent at revision b4864f9
Scope: local configuration check, not hosted GitHub Actions execution.
```

The diff:

```diff
diff --git a/.github/workflows/sis-05-checks.yml b/.github/workflows/sis-05-checks.yml
new file mode 100644
index 0000000..80ec6a0
--- /dev/null
+++ b/.github/workflows/sis-05-checks.yml
@@ -0,0 +1,28 @@
+name: Tempo coursework checks
+
+on:
+  push:
+  pull_request:
+  workflow_dispatch:
+
+permissions:
+  contents: read
+
+jobs:
+  project-checks:
+    runs-on: ubuntu-latest
+    strategy:
+      matrix:
+        python: ['3.11', '3.12', '3.13']
+    defaults:
+      run:
+        working-directory: sis-05/project
+    steps:
+      - uses: actions/checkout@v4
+      - uses: actions/setup-python@v5
+        with:
+          python-version: ${{ matrix.python }}
+      - uses: actions/setup-node@v4
+        with:
+          node-version: '22'
+      - run: make test test-js check-js
```

The local configuration re-test:

```text
PASS: root workflow triggers on every push and pull request.
PASS: project working directory and all three Make targets exist.
PASS: read-only repository permission and Python matrix configured.
Scope: local configuration check, not hosted GitHub Actions execution.
```

Hosted execution will be recorded separately after the authorized push; it is not inferred from YAML validation.

**Additional mitigation R4 (student score 4):**

Assistant implemented the student-prioritized request timeout after review. Both API helpers use an AbortController with a 10,000 ms timeout, clear the timer in finally, preserve server/JSON error feedback and warn that a timed-out write might have completed. They do not retry POST automatically. Existing UI handlers recover their buttons. No Strategy/Adapter refactoring or dependency change was made; the student pattern decision remains pending.

The initial test harness omitted two DOM button methods. Its failed diagnostic runs are preserved as R4-harness-initial-*.log. The corrected harness was then run on the unchanged JS from Git commit c70ff18 in a temporary folder, giving 4 pass / 8 fail. That is the valid red comparison in R4-timeout-before.log. The final corrected run below uses controlled timeout callbacks, not a measured real network outage.

The test that fails before the fix:

```text
✖ R4 app.js: cancels stalled request with understandable feedback (2.424726ms)
✖ R4 app.js: timed-out POST is never retried automatically (1.330001ms)
✖ R4 app.js: successful request clears its timeout (1.433888ms)
✔ R4 app.js: malformed JSON keeps existing error feedback (1.010245ms)
✔ R4 app.js: HTTP error keeps the server message (0.749982ms)
✖ R4 app.js: UI controls recover after a timed-out action (0.830093ms)
✖ R4 employee.js: cancels stalled request with understandable feedback (1.395996ms)
✖ R4 employee.js: timed-out POST is never retried automatically (0.6172ms)
✖ R4 employee.js: successful request clears its timeout (0.686631ms)
✔ R4 employee.js: malformed JSON keeps existing error feedback (0.721938ms)
✔ R4 employee.js: HTTP error keeps the server message (0.677715ms)
✖ R4 employee.js: UI controls recover after a timed-out action (0.858256ms)
ℹ tests 12
ℹ suites 0
ℹ pass 4
ℹ fail 8
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 24.5411

✖ failing tests:

test at test_frontend_timeout.cjs:39:3
✖ R4 app.js: cancels stalled request with understandable feedback (2.424726ms)
  AssertionError [ERR_ASSERTION]: No application timeout scheduled
      at Object.expire (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:33:23)
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:42:7)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:387:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:47:3
✖ R4 app.js: timed-out POST is never retried automatically (1.330001ms)
  AssertionError [ERR_ASSERTION]: No application timeout scheduled
      at Object.expire (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:33:23)
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:50:7)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:57:3
✖ R4 app.js: successful request clears its timeout (1.433888ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  0 !== 1
  
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:60:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 0,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:75:3
✖ R4 app.js: UI controls recover after a timed-out action (0.830093ms)
  AssertionError [ERR_ASSERTION]: No application timeout scheduled
      at Object.expire (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:33:23)
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:89:7)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:39:3
✖ R4 employee.js: cancels stalled request with understandable feedback (1.395996ms)
  AssertionError [ERR_ASSERTION]: No application timeout scheduled
      at Object.expire (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:33:23)
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:42:7)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:47:3
✖ R4 employee.js: timed-out POST is never retried automatically (0.6172ms)
  AssertionError [ERR_ASSERTION]: No application timeout scheduled
      at Object.expire (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:33:23)
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:50:7)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:57:3
✖ R4 employee.js: successful request clears its timeout (0.686631ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  0 !== 1
  
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:60:12)
      at async Test.run (node:internal/test_runner/test:1409:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 0,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }

test at test_frontend_timeout.cjs:75:3
✖ R4 employee.js: UI controls recover after a timed-out action (0.858256ms)
  AssertionError [ERR_ASSERTION]: No application timeout scheduled
      at Object.expire (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:33:23)
      at TestContext.<anonymous> (/tmp/tempo-r4-red-yps01cjo/test_frontend_timeout.cjs:89:7)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:974:18)
      at Test.postRun (node:internal/test_runner/test:1542:19)
      at Test.run (node:internal/test_runner/test:1467:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:974:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: false,
    expected: true,
    operator: '==',
    diff: 'simple'
  }
```

```diff
diff --git a/sis-05/project/static/app.js b/sis-05/project/static/app.js
index 81c59cd..bb43787 100644
--- a/sis-05/project/static/app.js
+++ b/sis-05/project/static/app.js
@@ -42,24 +42,32 @@ function showMessage(text, isError = false) {
 }
 
 async function api(path, body) {
-  let response;
+  const controller = new AbortController();
+  const timeout = setTimeout(() => controller.abort(), 10000);
+  const timeoutMessage = 'Запрос не завершился вовремя. Действие могло выполниться: обновите состояние перед повтором.';
   try {
-    response = await fetch(path, body === undefined ? {} : {
-      method: 'POST',
-      headers: { 'Content-Type': 'application/json' },
-      body: JSON.stringify(body),
-    });
-  } catch {
-    throw new Error('Нет связи с сервером. Проверьте, запущено ли приложение, и повторите действие.');
-  }
-  let data;
-  try {
-    data = await response.json();
-  } catch {
-    throw new Error('Сервер вернул неожиданный ответ. Обновите страницу.');
+    let response;
+    try {
+      response = await fetch(path, body === undefined ? { signal: controller.signal } : {
+        method: 'POST',
+        headers: { 'Content-Type': 'application/json' },
+        body: JSON.stringify(body),
+        signal: controller.signal,
+      });
+    } catch {
+      throw new Error(controller.signal.aborted ? timeoutMessage : 'Нет связи с сервером. Проверьте, запущено ли приложение, и повторите действие.');
+    }
+    let data;
+    try {
+      data = await response.json();
+    } catch {
+      throw new Error(controller.signal.aborted ? timeoutMessage : 'Сервер вернул неожиданный ответ. Обновите страницу.');
+    }
+    if (!response.ok) throw new Error(data.error || 'Не удалось выполнить запрос.');
+    return data;
+  } finally {
+    clearTimeout(timeout);
   }
-  if (!response.ok) throw new Error(data.error || 'Не удалось выполнить запрос.');
-  return data;
 }
 
 async function withButton(button, task) {
diff --git a/sis-05/project/static/employee.js b/sis-05/project/static/employee.js
index ec75af1..d74638d 100644
--- a/sis-05/project/static/employee.js
+++ b/sis-05/project/static/employee.js
@@ -33,19 +33,32 @@ function message(text, error = false) {
 }
 
 async function api(path, body) {
-  let response;
+  const controller = new AbortController();
+  const timeout = setTimeout(() => controller.abort(), 10000);
+  const timeoutMessage = 'Запрос не завершился вовремя. Действие могло выполниться: обновите состояние перед повтором.';
   try {
-    response = await fetch(path, body === undefined ? {} : {
-      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
-    });
-  } catch {
-    throw new Error('Нет связи с сервером. Проверьте, запущено ли приложение.');
+    let response;
+    try {
+      response = await fetch(path, body === undefined ? { signal: controller.signal } : {
+        method: 'POST',
+        headers: { 'Content-Type': 'application/json' },
+        body: JSON.stringify(body),
+        signal: controller.signal,
+      });
+    } catch {
+      throw new Error(controller.signal.aborted ? timeoutMessage : 'Нет связи с сервером. Проверьте, запущено ли приложение.');
+    }
+    let data;
+    try {
+      data = await response.json();
+    } catch {
+      throw new Error(controller.signal.aborted ? timeoutMessage : 'Сервер вернул неожиданный ответ. Обновите страницу.');
+    }
+    if (!response.ok) throw new Error(data.error || 'Не удалось выполнить запрос.');
+    return data;
+  } finally {
+    clearTimeout(timeout);
   }
-  let data;
-  try { data = await response.json(); }
-  catch { throw new Error('Сервер вернул неожиданный ответ. Обновите страницу.'); }
-  if (!response.ok) throw new Error(data.error || 'Не удалось выполнить запрос.');
-  return data;
 }
 
 function rememberDraft() {
```

```text
✔ R4 app.js: cancels stalled request with understandable feedback (2.468148ms)
✔ R4 app.js: timed-out POST is never retried automatically (1.460058ms)
✔ R4 app.js: successful request clears its timeout (1.157413ms)
✔ R4 app.js: malformed JSON keeps existing error feedback (0.718111ms)
✔ R4 app.js: HTTP error keeps the server message (0.843809ms)
✔ R4 app.js: UI controls recover after a timed-out action (0.92311ms)
✔ R4 employee.js: cancels stalled request with understandable feedback (1.476179ms)
✔ R4 employee.js: timed-out POST is never retried automatically (0.658788ms)
✔ R4 employee.js: successful request clears its timeout (4.149106ms)
✔ R4 employee.js: malformed JSON keeps existing error feedback (0.658779ms)
✔ R4 employee.js: HTTP error keeps the server message (0.569429ms)
✔ R4 employee.js: UI controls recover after a timed-out action (0.773476ms)
ℹ tests 12
ℹ suites 0
ℹ pass 12
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 21.561983
```

Additional R5 mitigation: root .github/workflows/sis-05-checks.yml, with project working directory and the complete commands, was added. R5-ci-before.txt records the missing root workflow; R5-ci-after.json records successful YAML parsing and configuration assertions. Hosted CI is NOT RUN because push/PR remain unauthorized. R5 has the same provisional score as R3; final top-two selection remains the student decision. Earlier imported R1/R2 date/query mitigations and their evidence remain preserved separately.



### 8.3 The final checks

Latest actual project checks rerun after the student no-pattern decision: 20 Python tests, 12 JavaScript tests and both syntax checks.

```text
python3 -m unittest -v
test_assets (test_app.HTTPTests.test_assets) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "GET / HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /employee?id=1 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /employee.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /app.js HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /style.css HTTP/1.1" 200 -
ok
test_bad_requests (test_app.HTTPTests.test_bad_requests) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 415 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 403 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=oops HTTP/1.1" 400 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /missing HTTP/1.1" 404 -
ok
test_http_flow (test_app.HTTPTests.test_http_flow) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/start HTTP/1.1" 409 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_personal_tracker_and_overview_share_records (test_app.HTTPTests.test_personal_tracker_and_overview_share_records) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/employees HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/start HTTP/1.1" 201 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "POST /api/stop HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/state HTTP/1.1" 200 -
127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/report?from=2020-01-01&to=2030-01-01 HTTP/1.1" 200 -
ok
test_state_includes_server_clock (test_app.HTTPTests.test_state_includes_server_clock) ... 127.0.0.1 - - [06/Dec/2026 20:17:22] "GET /api/state HTTP/1.1" 200 -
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
test_R3_get_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_get_storage_failure_returns_safe_json) ... ok
test_R3_post_storage_failure_returns_safe_json (test_review_mitigations.StorageFailureTests.test_R3_post_storage_failure_returns_safe_json) ... ok

----------------------------------------------------------------------
Ran 20 tests in 0.638s

OK
node test_frontend_timeout.cjs
✔ R4 app.js: cancels stalled request with understandable feedback (12.175264ms)
✔ R4 app.js: timed-out POST is never retried automatically (1.640701ms)
✔ R4 app.js: successful request clears its timeout (1.232187ms)
✔ R4 app.js: malformed JSON keeps existing error feedback (0.708253ms)
✔ R4 app.js: HTTP error keeps the server message (0.720326ms)
✔ R4 app.js: UI controls recover after a timed-out action (6.278875ms)
✔ R4 employee.js: cancels stalled request with understandable feedback (3.237658ms)
✔ R4 employee.js: timed-out POST is never retried automatically (4.439016ms)
✔ R4 employee.js: successful request clears its timeout (1.175859ms)
✔ R4 employee.js: malformed JSON keeps existing error feedback (1.105006ms)
✔ R4 employee.js: HTTP error keeps the server message (0.860762ms)
✔ R4 employee.js: UI controls recover after a timed-out action (0.867034ms)
ℹ tests 12
ℹ suites 0
ℹ pass 12
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 61.643395
node --check static/app.js
node --check static/employee.js
```

NOT RUN: public deployment, large-report load/memory benchmark, actual disk-full or locked-database fault injection, platform security audit. Storage error tests inject exceptions; JS unit tests control timeout callbacks. Earlier review and baseline logs are retained with their actual older counts. No original development timing was reconstructed.

Additional actual post-review browser run from a clean copy:

```text
PASS: CLI starts from a fresh copy of tracked project files; database is temporary.
PASS: overview creates a fictional employee and starts a timer.
PASS: personal view reads the same active timer, stops it and displays its history.
PASS: intercepted pending browser GET aborts after 10095 ms; button unlocks; no automatic retry (1 request).
PASS: browser page errors = 0.
```

The 10095 ms observation concerns an intercepted pending GET in a real browser; it does not measure a real network outage. Browser screenshots are post-review-ui.png and post-review-timeout.png.


Hosted CI is now verified for pushed commit 64f891de1eb53b1185bc907c9f68cd66cb9899fd: [Tempo coursework checks #1](https://github.com/Libzhula/se-practice/actions/runs/47665402301), conclusion success. The three jobs for Python 3.11, 3.12 and 3.13 each ran 20 Python tests, 12 JS tests and syntax checks successfully. Exact GitHub job logs and API results are saved as evidence/github-ci-*. This occurred after the student residual/release text was written; that original text is unchanged.

### 8.4 Updated scores and what remains

Before values are the student's final assessment. Residual L/I below were supplied by the student verbatim; they are not inferred automatically from a passing test. The original CI explanation predates the later hosted confirmation.

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R3 | 2 | 3 | 6 | 1 | 2 | 2 | Student residual choice; R3 safe-response regression passed. |
| R5 | 3 | 2 | 6 | 2 | 2 | 4 | Student choice made before hosted CI confirmation; retained conservatively. Later hosted proof is recorded separately. |
| R4 | 2 | 2 | 4 | 1 | 2 | 2 | Student residual choice; 12 JS tests and intercepted-browser timeout check passed. |

**Remaining limitations and trade-offs:**

No real locked/disk-full database or load benchmark was run. The UI still duplicates helper responsibilities. Application timeout cannot prove whether a write completed, so it advises checking state and performs no automatic POST retry. The application remains a fictional loopback-only demo without authorization. Student independent source verification remains unperformed; the student separately supplied GO for the local demo based on the provided evidence.

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

Assistant-authored hypothetical design, supplied for student inspection; no background agent was launched.

| Safeguard | For this project |
| --- | --- |
| The task | Add ordinary boundary-date regression cases to project/test_report_contract.py without changing production logic. |
| Isolation (branch or worktree) | A separate agent/report-dates branch and worktree from the reviewed sis-05 commit; never main. |
| Allowed files | Only project/test_report_contract.py and a new evidence log; source, teacher files and existing user edits stay outside scope. |
| Commands | python3 -B -m unittest -v test_report_contract; make test test-js check-js from project; report real exit codes. |
| Time limit | Fifteen minutes, at most two correction attempts; stop with an honest failure record when the limit is reached. |
| Prohibited operations | No push, merge, publication, production deployment, secrets, real data, dependency changes, destructive commands or external scans. |
| Required artifacts | Change summary, exact diff, test logs, syntax-check result, run/build status and remaining risk notes; no fabricated success. |
| Human approval, failure and rollback | Student reviews the diff and real checks before accepting anything. On failure keep the isolated branch with evidence; no automatic merge. An approved committed change can later be reverted by a normal reviewed commit without overwriting unrelated work. |

### 9.2 Release decision

**Decision:** GO

Считаю, что проект готов к локальной демонстрации. Основные обнаруженные проблемы были исправлены, а предоставленные результаты автоматических тестов показывают отсутствие обнаруженных регрессий. Оставшиеся риски не являются блокирующими для текущего сценария использования. При этом я не считаю успешное прохождение тестов доказательством полного отсутствия ошибок. Объем тестирования должен соответствовать масштабу проекта и потенциальным последствиям отказа. Для локального приложения нет необходимости применять те же требования, что и для production-системы с большим количеством пользователей. Перед публичным развертыванием потребуется дополнительная проверка безопасности, авторизации, производительности и выполнения CI на GitHub. На данном этапе принимаю существующие ограничения и считаю дальнейшую разработку допустимой.

Technical cross-references to the student residual table: R3 and R5; R4 was additionally mitigated. The GO is restricted to the fictional loopback demo. Student independent source verification has not been performed; no public-deployment approval is implied.

## 10. AI reflection

<!-- Student-authored text, inserted verbatim; assistant did not expand or rewrite it. -->

<!-- Write your reflection below this line -->

В рамках данной работы я использовал Codex как агента разработки, которому делегировал анализ существующего проекта Tempo, выявление рисков, реализацию исправлений и тестирование. Дополнительно использовал ChatGPT для обсуждения инженерных решений и определения приоритетов.

Наиболее полезным результатом работы AI считаю выявление проблем, которые не обязательно проявляются при обычном использовании приложения. Например, обработка ошибок SQLite и отсутствие таймаута сетевых запросов. Агент не только обнаружил потенциальные проблемы, но и воспроизвел соответствующие сценарии с помощью тестов.

При этом не все результаты ревью одинаково убедительны. Например, отсутствие ограничения размера отчета действительно может стать проблемой, но без нагрузочного тестирования сложно оценить ее реальное влияние. Я также не проводил самостоятельный повторный запуск тестов и основывал свои решения на предоставленных результатах. По отчету агента успешно прошли 20 Python-тестов и 12 JS-тестов.

AGENTS.md в данном проекте выполняет роль постоянного контекста и набора ограничений для агента. Считаю такой подход эффективнее повторения одних и тех же инструкций в каждом запросе.

В целом я считаю, что при использовании AI основная задача разработчика постепенно смещается от непосредственной реализации к определению требований, ограничений и критериев приемки. Ручная проверка каждого действия агента снижает преимущества автоматизации. Вместо этого стоит развивать воспроизводимые и независимые механизмы проверки результата.

Следующим улучшением проекта я бы сделал расширение автоматической верификации, включая интеграционные тесты, проверку отказов и полноценный CI. Это позволит делегировать агенту больше ответственности, сохраняя контроль над качеством результата и не увеличивая объем ручной работы.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

Authentic exchange: the student-written read-only request and exact answer are in §5.1 and evidence/student-review-*. The table records assistant work, not independent student verification.

| | |
| --- | --- |
| Tool and date | Codex local app, 2026-12-06. |
| Exact model | GPT-6 |
| Prompt (summary) | Student asked for at least five risks in at least three categories, exact locations/causes/consequences/fixes, no file edits, actual test results and ranked priority. Full prompt preserved verbatim. |
| Output I used | Exact seven-candidate review plus conditional security limitation, real 18-test run and unchanged-file verification; saved after student requested continued work. |
| Problems I found in it | Student first supplied provisional labels and later final labels based on provided evidence, explicitly without personal source inspection or rerunning tests. That limitation is preserved; no independent reproduction is claimed. |
| Changes I made | No files changed during review; assistant later saved transcript and student priority response at the student request. |
| How I verified it | Assistant compared empty git status and all 82 file hashes before/after and ran actual checks. Student independently verified findings/labels still pending. |

### 11.2 Exchange 2

Documentary record of the actual original request in this conversation; not a fabricated separate mitigation prompt.

| | |
| --- | --- |
| Tool and date | Codex local app, 2026-12-06. |
| Exact model | GPT-6 |
| Prompt (summary) | Student requested actual local preparation of SIS 05, Practice 12 and SIS 06, in that order, separate branches, unchanged teacher files, honest commits/tests/evidence and no push/PR/submission. SIS 05 explicitly requested unchanged Tempo baseline then prepared mitigations and 18 tests. |
| Output I used | Unchanged Tempo baseline commit 4dde655, separate imported date/query mitigations, real local 18-test/JS output, factual report, declarations and handoff. |
| Problems I found in it | Original preparation lacked original development timings and personal judgments. Calc renderings were not GUI screenshots. These limitations were recorded; genuine later Calc UI captures were obtained in a follow-up. This is factual assistant documentation, not a student claim of personal testing. |
| Changes I made | Assistant created local worktrees and commits, transferred supplied code and evidence, reran checks and left personal sections blank. |
| How I verified it | Baseline ZIP compared byte for byte to its commit; teacher file SHA-256 equality; actual project/checker/validator output and clean worktree checks. |

### 11.3 Exchange 3

Documentary record of the actual continued-work request and subsequent student responses.

| | |
| --- | --- |
| Tool and date | Codex local app, 2026-12-06. |
| Exact model | GPT-6 |
| Prompt (summary) | Student asked to continue required work and why Git commits were not being made. Then the student named SQLite, fetch timeout and CI as priorities and explicitly supplied only provisional plausible labels with L/I values pending personal evidence inspection. |
| Output I used | Saved authentic review and priorities; implemented R3 and R4 in separate commits and configured root CI. Concrete evidence links were shown to the student. |
| Problems I found in it | Assistant initially omitted DOM methods in its JS test stub. Initial failed harness logs were retained; the corrected harness reproduced red on unchanged Git source before green on fixed source. Student final critique/approval and residual scores remain pending. |
| Changes I made | Assistant added safe storage responses, bounded fetch waits, behavior tests, exact logs and root CI; no push, PR, merge, identity change or student signature. |
| How I verified it | R3: two tests red/green with four injected-error subcases; corrected R4: 4 pass/8 fail before, 12 pass after; final 20 Python + 12 JS tests and both syntax checks passed. YAML/configuration parsed; hosted CI NOT RUN. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `checker.known_fails` in submission.yml. These are current official checker results; no checker was edited. Personal work is still pending.

| Check | Why it stays |
| --- | --- |
| L6 | section 4.1: the problem, located (15+ words); 4.2: the pattern you evaluated (15+ words); 4.3: one decision after **Decision:** - applied or not warranted; 4.3: why, and before / after (20+ words); 4.4: the real output of the checks after the decision |
| L7 | English-only prohibition regex does not recognize the actual Russian no-edit request. The exact student prompt remains unchanged; no invented English sentence was added. |
| L9 | section 7.1: yes / no and the evidence for rows 1a, 1b, 1c, 1d, 2a, 2b, 2c, 3a, 3b, 3c, 3d; 7.2: the level as one digit after **Level:**; 7.2: the missing evidence for the next level (10+ words) |
| L10 | section 8.1: the diff; 8.4: R3 needs six numbers and the evidence; 8.4: R5 needs six numbers and the evidence (+1 more) |
| L13 | section 9.2: one decision after **Decision:** - GO, CONDITIONAL or NO-GO; 0 words, the task asks for 80-150; name two or more risk IDs from your register |
| L14 | section 10: 0 words, the task asks for 200-300 |

