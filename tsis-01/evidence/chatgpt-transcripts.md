# Supplementary ChatGPT transcripts

## Implementation guidance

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

## Testing interpretation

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
