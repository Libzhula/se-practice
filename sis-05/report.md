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

The student supplied the following priorities and explanations, preserved verbatim. Personal fact/assumption labels and independent verification are still pending; assistant diagnostics are identified as such.

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Ошибки SQLite. Считаю это важным, потому что даже для локального приложения API должен предсказуемо обрабатывать ошибки, а не просто падать без нормального ответа. | project/app.py:167,195; assistant injected OperationalError in evidence/student-review-probes.log; JSON replies []. | |
| 2 | Отсутствие таймаута у fetch. Это напрямую влияет на UX. Пользователь не должен оставаться с заблокированной кнопкой и не понимать, выполнилось ли его действие. | project/static/app.js:44–77 and employee.js:35; assistant pending-Promise probe in evidence/student-review-probes.log. | |
| 3 | Неправильное расположение CI. При дальнейшем использовании агентов для разработки мне важно иметь автоматическую проверку изменений, чтобы не приходилось каждый раз проверять всё вручную и полагаться на слова агента. | At review commit 2341bf0 only project/.github/workflows/tests.yml existed; no root workflow. Hosted execution NOT RUN. | |

### 2.5 Acceptance criteria

Student-authored requirements were extracted verbatim from evidence/student-priorities.txt; test mapping is assistant technical documentation.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | даже для локального приложения API должен предсказуемо обрабатывать ошибки, а не просто падать без нормального ответа. | New storage-failure regression before/after; NOT RUN until mitigation is implemented. |
| AC2 | Пользователь не должен оставаться с заблокированной кнопкой и не понимать, выполнилось ли его действие. | New JS timeout/button-unlock tests on both frontends before/after; NOT RUN until implementation. The UI must warn that a timed-out write may already have completed. |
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

Candidates below are copied from the assistant review, not student-confirmed findings. Student labels remain empty until supplied. Priority numbers belong to the AI answer; the student separately selected the first three, see evidence/student-priorities.txt.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Storage failures escape the HTTP boundary. | correctness | Assistant read app.py and injected OperationalError. | | project/app.py:167,195; student-review-probes.log; real DB lock NOT RUN. |
| 2 | Fetch has no application timeout and the button waits. | correctness | Assistant read both API helpers and ran a pending-Promise probe. | | project/static/app.js:44–77; employee.js:35; student-review-probes.log; real outage duration NOT RUN. |
| 3 | Workflow is nested below the course root. | agent operations | Assistant inspected the root and nested workflow. | | project/.github/workflows/tests.yml; root CI was absent at review; hosted run NOT RUN. |
| 4 | Report rows and employees are materialized without a cap. | correctness | Assistant read report implementation. | | project/app.py:117–128; load/memory impact NOT RUN. |
| 5 | Duration and API helpers are duplicated. | maintainability | Assistant compared two JS files. | | project/static/app.js:21,44; employee.js:20,35; current behavioral divergence not demonstrated. |
| 6 | Publish script assumes a local .git directory. | agent operations | Assistant read script; did not execute it. | | project/publish.sh:11,22–30; public publication NOT RUN. |
| 7 | Python minimum differs between docs. | dependency | Assistant compared requirements. | | project/AGENTS.md:13 says 3.10+, project/README.md:7 says 3.11+; Python 3.10 compatibility NOT RUN. |

## 6. Task 5 — risk register

### 6.1 The register

Five current candidates for student classification and scoring. Historical R1/R2 were the imported date/query mitigations and are kept in earlier evidence, not renumbered as newly discovered issues. L, I, score and status await the student.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R3 | correctness | Unhandled SQLite error → request exits → no predictable JSON response. | project/app.py | student-review-probes.log | | | | | Safe storage-error response. | | Regression on GET and POST. |
| R4 | correctness | No fetch timeout → pending request → action button remains disabled. | project/static/app.js; project/static/employee.js | student-review-probes.log | | | | | Bounded request with explicit uncertain-write feedback. | | Timeout, button recovery and no automatic POST retry. |
| R5 | agent operations | Nested workflow → course checks do not start automatically → agent changes lack a root CI gate. | project/.github/workflows/tests.yml | Root absent at review commit 2341bf0. | | | | | Root workflow with project working directory. | | Same local commands; hosted run separately NOT RUN. |
| R6 | correctness | Unbounded reads → large result → possible slow response/high memory. | project/app.py | app.py:117–128; load NOT RUN. | | | | | Student decision pending; consider cap/pagination. | | Boundaries and aggregate correctness if changed. |
| R7 | maintainability | Duplicate helpers → one copy changes → possible inconsistent screens. | project/static/app.js; project/static/employee.js | app.js:21,44; employee.js:20,35. | | | | | Student pattern decision pending. | | Compare both implementations and shared behavior tests. |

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

Authentic exchange: the student-written read-only request and exact answer are in §5.1 and evidence/student-review-*. The table records assistant work, not independent student verification.

| | |
| --- | --- |
| Tool and date | Codex local app, 2026-12-06. |
| Exact model | GPT-6 |
| Prompt (summary) | Student asked for at least five risks in at least three categories, exact locations/causes/consequences/fixes, no file edits, actual test results and ranked priority. Full prompt preserved verbatim. |
| Output I used | Exact seven-candidate review plus conditional security limitation, real 18-test run and unchanged-file verification; saved after student requested continued work. |
| Problems I found in it | |
| Changes I made | No files changed during review; assistant later saved transcript and student priority response at the student request. |
| How I verified it | Assistant compared empty git status and all 82 file hashes before/after and ran actual checks. Student independently verified findings/labels still pending. |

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

