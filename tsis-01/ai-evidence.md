# TSIS #01 — AI evidence

Six genuine exchanges selected from the Codex history and the owner-provided ChatGPT supplement. The official phases are planning, implementation, testing, debugging, refactoring and review. Requirements and design appear together in Exchange 1, and content work appears in Exchange 5. Conversational outputs are complete final replies. Independent review outputs are complete final agent replies. Human evaluations, when present, are quoted exactly. Outcome and evidence rows record what happened, without substituting for personal evaluation.

The ChatGPT implementation and testing exchanges provide guidance or interpretation only. The implementation and executed tests are recorded separately. The original testing reply attributed the feedback to Po. The owner later clarified that a human provided the original observations through Telegram and Po organized them. See [report §7.4](report.md#74-manual-user-test). Wording proposed for the six personal evaluations is in [the approval draft](evidence/a1-evaluation-drafts.md).

## Supplementary AI evidence and approved owner evaluations

Received and explicitly approved by the owner on 2026-12-12. The evaluations below are verbatim. Where an original prompt or full response is missing, the entry stays supplementary. References document resulting work or reported observations, not substitute transcripts.

| Exchange | Human evaluation (owner) | Available evidence and limits |
| --- | --- | --- |
| Collecting personal information from ChatGPT memory | Accepted. Relevant personal and technical information was collected while excluding sensitive details. | Owner reports the exchange. Exact prompt and full response pending. |
| Preparing a Markdown brief for Codex | Accepted. A structured content source simplified website development and localization. | The owner supplied the brief used in Exchange 5. The ChatGPT prompt and full response that produced the brief are pending. |
| Analyzing outstanding TSIS criteria | Accepted. Separating implementation issues from documentation requirements helped prioritize the remaining work. | The short original question and final response are in [supplementary Codex records](evidence/ai-exchanges-supplementary.md). |
| Preparing the personal reflection | Accepted with human verification. The generated reflection accurately represents my experience and confirmed opinions. | The approved reflection is in report §10. Original ChatGPT prompt and response are pending. |
| Analyzing MODIFY and REJECT decisions | Accepted. The recommendations improve navigation without introducing unnecessary data collection. | Exchange 6 records the reviewer output. Report §8.3 records the owner-approved decisions. |
| Telegram usability feedback, structured by Po (corrected attribution) | Partially accepted. Functional observations were useful, but mobile responsiveness was not verified, and AI testing cannot replace human usability testing. | [Owner-reported observations](evidence/po-usability-review.md). The quoted evaluation records the earlier attribution. The owner corrected it: a human supplied observations via Telegram, and Po structured them. Original Po transcript pending. |

## Exchange 1

| Field | Value |
| --- | --- |
| Phase | planning |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Official template, CP1 requirements and CP2 design in one request. |
| Evidence | report.md §2–5 and design/ |

### Prompt

```text
Поправка к TSIS 01: старый промпт уступает официальному шаблону. Распакуй TSIS_01.zip из Downloads, прочитай tsis-01/README.md и работай в Libzhula/se-practice на отдельной ветке tsis-01. Не трогай main и не меняй официальные чекеры.

Сохрани реальную последовательность CP1–CP5: требования и контент → sitemap, два wireframe и два UML-исходника → первый прототип → качество и ревью → релиз. Если прототип уже начал делать, сохрани точный первый запрос и фактический первый результат как есть, а отклонение от порядка отметь честно. Не выдумывай прошлые коммиты, переписку, скрины и тесты.

Сайт: полный KK/RU/EN, включая навигацию, тексты, сообщения и metadata; переключатель сохраняет страницу; desktop/mobile. Никакого student ID, адреса, телефона, оценок, документов и секретов. Деплой именно на бесплатном InfinityFree с HTTPS, не GitHub Pages. Подготовь site/ к загрузке, но не публикуй за меня.

Возьми структуру report.md, ai-evidence.md, AI_USAGE.md, submission.yml, design/, evidence/, tests/ из шаблона. CP4: трассировка, 12+ реально выполненных тестов, проверки и агентное ревью; запиши только реальные обмены и результаты. Запусти из tsis-01 `python tests/check_tsis.py` и `python tests/validate_submission.py`. Выведи PASS/FAIL и список того, что я должен сделать сам: проверить переводы, провести тест с человеком, дописать личную рефлексию 400–600 слов и завершить живые проверки и скриншоты.

Готовь открытый PR «TSIS 01 - Personal Website», с публичным HTTPS URL в первой строке описания после деплоя; тег tsis-01-release только на проверенный релиз. Пуш, PR и сдачу в Teams сам не делай без моего подтверждения. Не выдавай позднюю работу за своевременную. downloads/TSIS_01.zip
```

### Response

```text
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
```

### My evaluation

<!-- Owner evaluation pending. Minimum 20 words. -->

## Exchange 2

| Field | Value |
| --- | --- |
| Phase | implementation |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context | The owner shared the review candidates and sought guidance before implementation. Codex later implemented and tested the fix. |
| Evidence | site/locale.js and evidence/locale-anchors-local.jsonl. |

### Prompt

````text
- MODIFY — сохранять раздел при смене языка. Сейчас переключатель сохраняет страницу, но теряет якорь. Например, при переходе с en/index.html#research на казахский открывается начало kk/index.html. Предложение: сохранять известные якоря, включая #research и #privacy, оставить обычные ссылки для режима без JavaScript и проверить переключение с клавиатуры.
- REJECT — не добавлять хранение поисковых запросов или аналитику фильтра. Фильтр выполняет свою задачу прямо в браузере, не отправляя запросы. Их сохранение добавило бы обработку данных без пользы для текущих требований
````

### Response

````text
Оба решения адекватные. **MODIFY улучшает пользовательский опыт, REJECT защищает приватность и предотвращает ненужное усложнение архитектуры.** Я бы одобрил оба.

Отправь Codex:

```text
I approve both review decisions.

MODIFY:
Preserve supported section anchors when switching languages.
This improves navigation continuity and prevents users from
losing their current reading position. However, the solution
must remain lightweight, preserve ordinary links as a
no-JavaScript fallback, and support keyboard navigation.

REJECT:
Do not introduce search query persistence or filter analytics.
The current client-side filtering satisfies all functional
requirements. Collecting additional user data would introduce
unnecessary privacy concerns and architectural complexity
without providing meaningful value at this project's scale.

Implement the approved modification, document my decisions
and their rationale, and add regression tests.

Since this changes the website after deployment, prepare
an updated deployment ZIP and verify the actual published
version after I upload it.

Record these as my approved human review decisions.
Run both official checkers again.
```

**Важный момент:** после MODIFY локальная версия и опубликованный сайт будут различаться. Нужно перезалить обновлённый ZIP перед финальной live-проверкой и созданием релизного тега.

По сути, из требующих твоего личного участия пунктов осталось:

- ✅ Student ID.
- ✅ Рефлексия.
- ✅ Решения по ревью — после твоего одобрения.
- ⏳ Human usability testing.
- ⏳ Перезаливка сайта после MODIFY.
- ⏳ Отправка PR преподавателю.

Уже почти всё. Не уходи сейчас в дополнительные улучшения сайта — заканчиваем сдачу.
````

### My evaluation

<!-- Proposed wording is in evidence/a1-evaluation-drafts.md. Owner approval pending. -->

## Exchange 3

| Field | Value |
| --- | --- |
| Phase | testing |
| Tool and model | ChatGPT, GPT-6.2 |
| Date | 2026-12-12 |
| Context | The owner forwarded deployed usability observations. ChatGPT interpreted the observations without running the website. |
| Evidence | report.md §7.4 for corrected attribution; evidence/deployed-browser.jsonl for the separate automated run. |

### Prompt

````text
Что реально прокликал: EN → RU → KK → EN на Projects и Contact. Переключение остаётся на нужной странице, заголовки и lang меняются; на Projects переведено и описание для поисковиков. В фильтре Tempo оставляет одну карточку, бессмысленный запрос показывает «ничего не найдено», очистка возвращает все шесть.

Один нюанс: если открыть Research interests и переключить язык, сайт оставляет на главной, но сбрасывает позицию с секции наверх. Это не блокер для показа. Мобильную ширину я в своём браузере не подтвердил. Для защиты открой сайт с телефона и покажи Projects → KK → RU → EN → поиск Temp
````

### Response

````text
Это результат проверки от По. Он даже независимо подтвердил проблему с якорями, которую мы уже решили исправить через MODIFY. Хорошо, теперь есть дополнительное обоснование этого решения.

Передай Codex:

```text
Additional independent AI-assisted usability review
was performed by Po on the deployed website.

Observed results:
- EN → RU → KK → EN switching on Projects and
  Contact preserves the current page.
- Page headings and HTML lang attributes update correctly.
- Projects SEO descriptions are localized.
- Searching for Tempo returns exactly one project.
- An unmatched query displays the empty-state message.
- Clearing the query restores all six projects.
- Switching languages from Research interests loses
  the section anchor, independently confirming the
  previously identified navigation issue.
- Mobile responsiveness was not verified by this reviewer.

Record this as supplementary independent AI-assisted
usability evidence and cross-reference the MODIFY decision.

Do not classify this review as human usability testing.
Retest the anchor issue after the updated deployment.
```

### Что осталось лично тебе

- [x] Student ID.
- [x] Рефлексия.
- [x] MODIFY и REJECT.
- [x] Дополнительное независимое AI-ревью.
- [ ] Перезалить исправленный сайт.
- [ ] Проверить мобильную версию.
- [ ] Получить короткий отзыв реального человека для L11.
- [ ] Сдать ссылку на PR.

**Сейчас 13:42.** Если Codex закончит всё остальное, а L11 останется единственным FAIL, сдавай с ним. Лучше один честно задокументированный незакрытый критерий, чем отсутствие сдачи вообще.
````

### My evaluation

<!-- Proposed wording is in evidence/a1-evaluation-drafts.md. Owner approval pending. -->

## Exchange 4

| Field | Value |
| --- | --- |
| Phase | debugging |
| Tool and model | Codex review agent gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | First prototype source and CP1; findings reproduced against the filter. |
| Evidence | evidence/agent-review.md and T-09–T-11 |

### Prompt

```text
Read-only CP4 agentic review. Review /home/alexandr/Apps/codex/se-practice/tsis-01/site at the first prototype commit 475366f against report.md CP1 requirements, privacy/security, accessibility and maintainability. Give concrete findings with file references, severity, practical fixes and verified strengths. Separate local verifications from live or student checks. Do not edit files, publish, or access private records.
```

### Response

```text
- **Medium, FR-07 / NFR-06:** `site/filter.js` assumes at most two cards when selecting the localized feedback. With a third card, an empty query produces `undefined` instead of meaningful feedback. Reproduced by executing the committed script in a Node DOM stub. Use a localized result message that does not depend on the current number of cards, or implement locale-aware count formatting.
- **Low, FR-07 / NFR-03:** `site/filter.js` counts code points after case conversion. In the English locale, 60 instances of `İ` fold to 120 code points and trigger the validation error. Reproduced in the same stub. Check the trimmed, normalized input length before case conversion and verify the 60/61 boundary.
- **Low, NFR-03:** On invalid submission from the button, `site/filter.js` sets `aria-invalid` and reports the error but leaves focus on the button. Focus the invalid input after reporting the error, and verify the keyboard experience in a browser.

The read-only static check found 10 documents with one `h1`, a title, description, UTF-8 declaration and skip link each. All 90 `href` and `src` references either resolved within the committed tree or matched the fixed GitHub profile URL. The three translation catalogs had identical key sets. The largest page used 6,490 bytes of uncompressed HTML, CSS and JavaScript. Static locale links retain the page, the generator escapes translations, and Work content is present when JavaScript is unavailable.

This review did not verify GitHub reachability, screen reader behavior, translation quality, human usability, or the public InfinityFree deployment and HTTPS.
```

### My evaluation

<!-- Owner evaluation pending. Minimum 20 words. -->

## Exchange 5

| Field | Value |
| --- | --- |
| Phase | refactoring |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Owner-provided brief and the prior site candidate. Content, localization and visual direction. |
| Evidence | site/copy.json, site/style.css and local-browser.jsonl |

### Prompt

```text
Use personal-content-brief.md as the primary source of personal
information, project descriptions, positioning, and visual direction
for my TSIS-01 website.

Follow the assignment requirements and repository conventions.
Preserve factual accuracy, privacy, and authenticity.'/home/alexandr/Downloads/personal-content-brief.md'
```

### Response

```text
Готово. Обновил сайт по личному брифу: добавил профиль, шесть проектов с их статусами, исследовательские интересы и цели на всех трёх языках. [Новый ZIP для InfinityFree](/home/alexandr/Apps/codex/TSIS-01-InfinityFree.zip) собран. Перед публикацией нужно подтвердить факты, статусы проектов и переводы.

Student ID взял из корневого README и внёс только в `submission.yml`. В сайте и ZIP его нет. `D3` теперь **PASS**.

- Локальные тесты: **18/18 PASS**
- `check_tsis.py`: **17 PASS, 9 FAIL**
- `validate_submission.py`: **13 PASS, 1 FAIL** — `D7`, пока нет подтверждённого HTTPS-релиза.

Ветка `tsis-01`, коммит `ad66d7e`. Публикации и push не было.
```

### My evaluation

<!-- Owner evaluation pending. Minimum 20 words. -->

## Exchange 6

| Field | Value |
| --- | --- |
| Phase | review |
| Tool and model | Codex review agent gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Independent CP5 review of the current site; anchors and browser-only search. |
| Evidence | evidence/launch-agent-review.md and report §8.3 |

### Prompt

```text
Independent read-only CP5 review of current TSIS-01 site at /home/alexandr/Apps/codex/se-practice/tsis-01. Review content claims/KK RU EN consistency, accessibility, privacy, and maintenance. Return concrete evidence and one MODIFY and one REJECT candidate (owner approval pending); no edits, remote writes, personal decisions, nor student ID in outputs.
```

### Response

```text
Independent read-only review of the local release candidate:

- **MODIFY candidate:** Preserve the current section when switching languages. In `site/build.py:98–101`, locale links retain `index.html` or `contact.html` but omit fragments. A visitor reading `en/index.html#research` loses their place when switching to Kazakh. Preserve known section IDs such as `#research` and `#privacy`, keep the existing HTML links as the fallback, and test keyboard activation.
- **REJECT candidate:** Decline optional browser storage or analytics for project search queries. `site/filter.js:7–24` filters transiently in the browser, consistent with the privacy statement. Query retention adds data handling without serving a requirement of this portfolio.

I checked all 49 translation keys in each language, compared the six project descriptions and status labels across KK/RU/EN, and confirmed that all ten HTML pages reproduce exactly from the generator. The pages have the expected language and UTF-8 declarations, viewport metadata, and locale links. The 12 shipped files contain no strings matching the checked student ID or email patterns. The build includes a skip link, visible focus style and a live status region for the filter.

Two copy refinements are optional: revise the localized “Learning portfolio” titles to reflect the independent projects, and use `кілттерді туындатуды` for the Kazakh wording of cryptographic key derivation. This review did not verify the underlying personal claims, the live deployment, or screen-reader behavior. The proposed decisions are for the owner to approve.
```

### My evaluation

Accepted. The recommendations improve navigation without introducing unnecessary data collection.

<!-- Owner wording retained. Less than the 20-word minimum. -->
