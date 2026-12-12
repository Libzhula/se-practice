# TSIS #01 — AI evidence

Six authentic records recovered from the session and preserved without expanding short prompts. Conversational responses below are the complete final messages, not intermediary progress updates. Reviewer responses are complete final outputs. The last record is a tool invocation and its complete standard output, not a standalone student prompt. The checker may still require longer authentic prompts, stronger phase coverage and the owner's own evaluations. No evaluations have been written on the owner's behalf.

## Supplementary AI evidence and approved owner evaluations

Received and explicitly approved by the owner on 2026-12-12. The evaluations below are verbatim. Where an original prompt or full response is missing, the entry stays supplementary. References document resulting work or reported observations, not substitute transcripts.

| Exchange | Human evaluation (owner) | Available evidence and limits |
| --- | --- | --- |
| Collecting personal information from ChatGPT memory | Accepted. Relevant personal and technical information was collected while excluding sensitive details. | Owner reports the exchange. Exact prompt and full response pending. |
| Preparing a Markdown brief for Codex | Accepted. A structured content source simplified website development and localization. | The owner supplied the brief used in Exchange 3. The ChatGPT prompt and full response that produced the brief are pending. |
| Analyzing outstanding TSIS criteria | Accepted. Separating implementation issues from documentation requirements helped prioritize the remaining work. | Exchange 2 records the genuine Codex discussion and its short prompt. |
| Preparing the personal reflection | Accepted with human verification. The generated reflection accurately represents my experience and confirmed opinions. | The approved reflection is in report §10. Original ChatGPT prompt and response are pending. |
| Analyzing MODIFY and REJECT decisions | Accepted. The recommendations improve navigation without introducing unnecessary data collection. | Exchange 5 records the reviewer output. Report §8.3 records the owner-approved decisions. |
| Independent site testing by Po | Partially accepted. Functional observations were useful, but mobile responsiveness was not verified, and AI testing cannot replace human usability testing. | [Owner-reported observations](evidence/po-usability-review.md). Exact Po prompt and full response pending. Not a human test. |

## Exchange 1

| Field | Value |
| --- | --- |
| Phase | Planning and initial implementation |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Official ZIP, checkpoint requirements and publication constraints. |

### Prompt

````text
Поправка к TSIS 01: старый промпт уступает официальному шаблону. Распакуй TSIS_01.zip из Downloads, прочитай tsis-01/README.md и работай в Libzhula/se-practice на отдельной ветке tsis-01. Не трогай main и не меняй официальные чекеры.

Сохрани реальную последовательность CP1–CP5: требования и контент → sitemap, два wireframe и два UML-исходника → первый прототип → качество и ревью → релиз. Если прототип уже начал делать, сохрани точный первый запрос и фактический первый результат как есть, а отклонение от порядка отметь честно. Не выдумывай прошлые коммиты, переписку, скрины и тесты.

Сайт: полный KK/RU/EN, включая навигацию, тексты, сообщения и metadata; переключатель сохраняет страницу; desktop/mobile. Никакого student ID, адреса, телефона, оценок, документов и секретов. Деплой именно на бесплатном InfinityFree с HTTPS, не GitHub Pages. Подготовь site/ к загрузке, но не публикуй за меня.

Возьми структуру report.md, ai-evidence.md, AI_USAGE.md, submission.yml, design/, evidence/, tests/ из шаблона. CP4: трассировка, 12+ реально выполненных тестов, проверки и агентное ревью; запиши только реальные обмены и результаты. Запусти из tsis-01 `python tests/check_tsis.py` и `python tests/validate_submission.py`. Выведи PASS/FAIL и список того, что я должен сделать сам: проверить переводы, провести тест с человеком, дописать личную рефлексию 400–600 слов и завершить живые проверки и скриншоты.

Готовь открытый PR «TSIS 01 - Personal Website», с публичным HTTPS URL в первой строке описания после деплоя; тег tsis-01-release только на проверенный релиз. Пуш, PR и сдачу в Teams сам не делай без моего подтверждения. Не выдавай позднюю работу за своевременную. downloads/TSIS_01.zip
````

### Response

````text
Подготовил сайт KK/RU/EN и [ZIP для загрузки в `htdocs` на InfinityFree](/home/alexandr/Apps/codex/TSIS-01-InfinityFree.zip). Ветка `tsis-01` — `7dc331c`, рабочее дерево чистое. `main`, официальный README и оба чекера остались без изменений.

CP1–CP4 сохранены в фактическом порядке. Первый прототип сохранён без правок в `475366f`, исходный запрос — в [отчёте](/home/alexandr/Apps/codex/se-practice/tsis-01/report.md). В Chromium прошли **17 из 17 локальных тестов**. [Отдельный агент](/home/alexandr/Apps/codex/se-practice/tsis-01/evidence/agent-review.md) нашёл три проблемы в фильтре, все исправлены. Работа выполнена после дедлайна. CP5 пока ограничен подготовкой к загрузке.

| Проверка | PASS | FAIL | ERROR |
|---|---:|---:|---:|
| [check_tsis.py](/home/alexandr/Apps/codex/se-practice/tsis-01/evidence/check-tsis.txt) | 17 | 9 | 0 |
| [validate_submission.py](/home/alexandr/Apps/codex/se-practice/tsis-01/evidence/validate-submission.txt) | 12 | 2 | 0 |

Оставшиеся FAIL перечислены в §9.3 отчёта. Среди них — неполный журнал AI-обменов, личные решения по ревью, отсутствие live-доказательств и рефлексии. Валидатор также требует student ID в декларации. Я оставил поле пустым по вашему условию. **В старом корневом README репозитория уже есть student ID** — учтите это перед публичным push.

Что осталось за вами:

1. Проверить переводы KK/RU/EN, включая метаданные и сообщения фильтра. Специальность, школу, хобби и планы я опустил, поскольку подтверждённых сведений о них не было.
2. Провести тест с другим человеком и записать наблюдения. Оформить собственные решения по ревью и дополнить AI-доказательства только реальными обменами.
3. Написать личную рефлексию на **400–600 слов**.
4. Загрузить ZIP на бесплатный InfinityFree, проверить публичный HTTPS, маршруты, языки, ресурсы, фильтр и мобильный вид. Сделать пять скриншотов по [чек-листу](/home/alexandr/Apps/codex/se-practice/tsis-01/evidence/launch-checklist.md).
5. Внести проверенный URL в первую строку [описания PR](/home/alexandr/Apps/codex/se-practice/tsis-01/PR-DRAFT.md). Поставить `tsis-01-release` на проверенный коммит, оставить PR **TSIS 01 - Personal Website** открытым и сдать его ссылку в Teams.

Деплой, push, создание PR, тег и отправка в Teams не выполнялись.
````

### My evaluation

<!-- Owner to add their own evaluation. -->

## Exchange 2

| Field | Value |
| --- | --- |
| Phase | Testing results discussion |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Prior official checker results and local test output. |

### Prompt

````text
а в чем фейлы?
````

### Response

````text
**17 из 17 локальных тестов сайта прошли.** FAIL выдали два официальных чекера, которые отдельно проверяют комплектность сдачи.

| Код | Чего не хватает |
|---|---|
| `E1`, `E2` | Пяти скриншотов опубликованного сайта: desktop, mobile и по одному для KK, RU, EN. |
| `A1` | Шести полностью оформленных AI-обменов по этапам. Сохранены исходный запрос и ответ ревьюера, но ни один обмен пока не удовлетворяет всем условиям чекера, включая твою оценку. |
| `L4` | Завершённого CP5 с датой и хешем коммита. ZIP готов, публикация ещё впереди. |
| `L10` | Тестов на опубликованном сайте. Все 17 выполненных тестов были локальными. |
| `L11` | Теста с другим человеком и записи его наблюдений. |
| `L13` | В ревью записаны три принятых предложения. По шаблону нужны ещё одно скорректированное и одно отклонённое с обоснованием. |
| `L14` | Публичного HTTPS URL, даты запуска, хеша релиза, тега и результатов проверок после деплоя. |
| `L15` | Твоей личной рефлексии на 400–600 слов. |
| `D3` | Student ID в `submission.yml`. Поле оставлено пустым по твоему условию. Шаблон требует ID именно в декларации. |
| `D7` | Данных о релизе в `submission.yml`: HTTPS URL, хеша, тега и даты запуска. |

Деплой и проверки на InfinityFree закроют **6 из 11 FAIL**: `E1`, `E2`, `L4`, `L10`, `L14`, `D7`. Остальные относятся к AI-отчётности, тесту с человеком, рефлексии и полю student ID.
````

### My evaluation

Accepted. Separating implementation issues from documentation requirements helped prioritize the remaining work.

<!-- Exact owner wording. Shorter than the checker minimum. -->

## Exchange 3

| Field | Value |
| --- | --- |
| Phase | Refactoring the portfolio content and design |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Owner brief, localized site and prior checkpoint branch. |

### Prompt

````text
Use personal-content-brief.md as the primary source of personal
information, project descriptions, positioning, and visual direction
for my TSIS-01 website.

Follow the assignment requirements and repository conventions.
Preserve factual accuracy, privacy, and authenticity.'/home/alexandr/Downloads/personal-content-brief.md'
````

### Response

````text
Готово. Обновил сайт по личному брифу: добавил профиль, шесть проектов с их статусами, исследовательские интересы и цели на всех трёх языках. [Новый ZIP для InfinityFree](/home/alexandr/Apps/codex/TSIS-01-InfinityFree.zip) собран. Перед публикацией нужно подтвердить факты, статусы проектов и переводы.

Student ID взял из корневого README и внёс только в `submission.yml`. В сайте и ZIP его нет. `D3` теперь **PASS**.

- Локальные тесты: **18/18 PASS**
- `check_tsis.py`: **17 PASS, 9 FAIL**
- `validate_submission.py`: **13 PASS, 1 FAIL** — `D7`, пока нет подтверждённого HTTPS-релиза.

Ветка `tsis-01`, коммит `ad66d7e`. Публикации и push не было.
````

### My evaluation

<!-- Owner to add their own evaluation. -->

## Exchange 4

| Field | Value |
| --- | --- |
| Phase | Debugging findings from the first prototype review |
| Tool and model | Codex review agent, gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | The untouched first prototype, CP1 and review scope. |

### Prompt

````text
Read-only CP4 agentic review. Review /home/alexandr/Apps/codex/se-practice/tsis-01/site at the first prototype commit 475366f against report.md CP1 requirements, privacy/security, accessibility and maintainability. Give concrete findings with file references, severity, practical fixes and verified strengths. Separate local verifications from live or student checks. Do not edit files, publish, or access private records.
````

### Response

````text
- **Medium, FR-07 / NFR-06:** `site/filter.js` assumes at most two cards when selecting the localized feedback. With a third card, an empty query produces `undefined` instead of meaningful feedback. Reproduced by executing the committed script in a Node DOM stub. Use a localized result message that does not depend on the current number of cards, or implement locale-aware count formatting.
- **Low, FR-07 / NFR-03:** `site/filter.js` counts code points after case conversion. In the English locale, 60 instances of `İ` fold to 120 code points and trigger the validation error. Reproduced in the same stub. Check the trimmed, normalized input length before case conversion and verify the 60/61 boundary.
- **Low, NFR-03:** On invalid submission from the button, `site/filter.js` sets `aria-invalid` and reports the error but leaves focus on the button. Focus the invalid input after reporting the error, and verify the keyboard experience in a browser.

The read-only static check found 10 documents with one `h1`, a title, description, UTF-8 declaration and skip link each. All 90 `href` and `src` references either resolved within the committed tree or matched the fixed GitHub profile URL. The three translation catalogs had identical key sets. The largest page used 6,490 bytes of uncompressed HTML, CSS and JavaScript. Static locale links retain the page, the generator escapes translations, and Work content is present when JavaScript is unavailable.

This review did not verify GitHub reachability, screen reader behavior, translation quality, human usability, or the public InfinityFree deployment and HTTPS.
````

### My evaluation

<!-- Owner to add their own evaluation. -->

## Exchange 5

| Field | Value |
| --- | --- |
| Phase | Review of the deployed candidate source |
| Tool and model | Codex review agent, gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Current candidate, translation catalogs and privacy constraints. |

### Prompt

````text
Independent read-only CP5 review of current TSIS-01 site at /home/alexandr/Apps/codex/se-practice/tsis-01. Review content claims/KK RU EN consistency, accessibility, privacy, and maintenance. Return concrete evidence and one MODIFY and one REJECT candidate (owner approval pending); no edits, remote writes, personal decisions, nor student ID in outputs.
````

### Response

````text
Independent read-only review of the local release candidate:

- **MODIFY candidate:** Preserve the current section when switching languages. In `site/build.py:98–101`, locale links retain `index.html` or `contact.html` but omit fragments. A visitor reading `en/index.html#research` loses their place when switching to Kazakh. Preserve known section IDs such as `#research` and `#privacy`, keep the existing HTML links as the fallback, and test keyboard activation.
- **REJECT candidate:** Decline optional browser storage or analytics for project search queries. `site/filter.js:7–24` filters transiently in the browser, consistent with the privacy statement. Query retention adds data handling without serving a requirement of this portfolio.

I checked all 49 translation keys in each language, compared the six project descriptions and status labels across KK/RU/EN, and confirmed that all ten HTML pages reproduce exactly from the generator. The pages have the expected language and UTF-8 declarations, viewport metadata, and locale links. The 12 shipped files contain no strings matching the checked student ID or email patterns. The build includes a skip link, visible focus style and a live status region for the filter.

Two copy refinements are optional: revise the localized “Learning portfolio” titles to reflect the independent projects, and use `кілттерді туындатуды` for the Kazakh wording of cryptographic key derivation. This review did not verify the underlying personal claims, the live deployment, or screen-reader behavior. The proposed decisions are for the owner to approve.
````

### My evaluation

Accepted. The recommendations improve navigation without introducing unnecessary data collection.

<!-- Exact owner wording. Shorter than the checker minimum. -->

## Exchange 6

| Field | Value |
| --- | --- |
| Phase | Testing deployment through the Chromium tool |
| Tool and model | Codex using Playwright and Chromium |
| Date | 2026-12-12 |
| Context | Owner-provided URL, committed runtime files, deployed-browser test harness. This is a tool exchange. |

### Prompt

````text
env TSIS_PLAYWRIGHT=/home/alexandr/Apps/codex/budet/node_modules/playwright node tests/deployed_browser.cjs https://alexandrvainshtok.page.gd/
````

### Response

````text
{"id":"T-19","category":"deployed-site","steps":"Open public HTTPS with browser certificate validation enabled","expected":"Trusted HTTPS, HTTP 200 and portfolio visible","observed":"https://alexandrvainshtok.page.gd/?i=1 returned 200 over TLS 1.3 (ZeroSSL ECC DV SSL CA 2)","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
{"id":"T-20","category":"deployed-site","steps":"Compare HTTP response bodies for all public routes and two assets to the candidate files","expected":"All twelve payloads match","observed":"12 HTTP response bodies match the local release byte for byte","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
{"id":"T-21","category":"deployed-site","steps":"Navigate all main routes and switch locale on each kind of page","expected":"Same route in target locale, working nav and same-origin assets","observed":"18 navigation and locale transitions, plus three privacy links","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
{"id":"T-22","category":"deployed-site","steps":"Compare localized metadata on all nine pages and check Kazakh characters","expected":"Correct lang, charset, title, description and locale options","observed":"All nine localized documents match their source metadata and Kazakh characters render","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
{"id":"T-23","category":"deployed-site","steps":"Submit a match, no match, invalid and reset on each public Projects page","expected":"Localized status and correct visible results without sending queries","observed":"Twelve filter submissions verified across EN/RU/KK with no requests","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
{"id":"T-24","category":"deployed-site","steps":"Check all public pages at phone width with emulated touch","expected":"Mobile content fits without horizontal overflow","observed":"Ten pages fit 390 CSS px; launch-mobile.png captured from the public home","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
{"id":"T-25","category":"deployed-site","steps":"Capture desktop home and each public locale","expected":"Four screenshots captured from live pages","observed":"Desktop and all three language screenshots captured from public HTML","result":"PASS","environment":"Chromium 156.0.8078.4, public HTTPS"}
````

### My evaluation

<!-- Owner to add their own evaluation. -->
