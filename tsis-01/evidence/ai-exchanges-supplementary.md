# Supplementary Codex records

These are genuine Codex exchanges retained alongside the six selected A1 records.

## Public-site verification and CP5
| Field | Value |
| --- | --- |
| Phase | testing |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Public URL, release candidate and launch verification request. |
| Evidence | evidence/deployed-browser.jsonl and five launch screenshots |

### Prompt

```text
AlexandrVainshtok.page.gd The website is now deployed.

Public URL: [ВСТАВЬ ССЫЛКУ]

Complete the TSIS-01 submission.

1. Execute actual deployed website tests.
2. Capture all five required screenshots.
3. Complete CP5 documentation and release metadata.
4. Recover six genuine AI exchanges from the session
   history and document them according to the checker.
5. Perform an additional independent agentic review.
   Present candidates for MODIFY and REJECT decisions
   for my approval.
6. Check all KK/RU/EN translations and metadata.
7. Run both official checkers.
8. List only the remaining items requiring my input.

Do not fabricate evidence, feedback or personal decisions.
Do not modify the official README or checkers.
Preserve previous checkpoint commits.
```

### Response

```text
1. **Подтверди тексты на [опубликованном сайте](https://alexandrvainshtok.page.gd/)** — факты о себе, статусы проектов и формулировки KK/RU/EN. Техническая проверка метаданных всех девяти страниц прошла.
2. **Дай решения по [независимому ревью](/home/alexandr/Apps/codex/se-practice/tsis-01/evidence/launch-agent-review.md)** (`L13`). **MODIFY:** сохранять раздел `#research` или `#privacy` при смене языка. **REJECT:** отказаться от хранения поисковых запросов и аналитики, поскольку фильтру они не нужны. Оба решения ждут твоего подтверждения.
3. **Дополни [AI-журнал](/home/alexandr/Apps/codex/se-practice/tsis-01/ai-evidence.md)** (`A1`). Шесть подлинных записей восстановлены. Добавь собственные оценки по 20+ слов и предоставь реальные обмены взамен записей, где запрос слишком короткий или приведён только вызов инструмента.
4. **Проведи тест с другим человеком** (`L11`). Запиши в [§7.4 отчёта](/home/alexandr/Apps/codex/se-practice/tsis-01/report.md), что он попробовал, что заметил и что изменилось после проверки.
5. **Напиши личную рефлексию на 400–600 слов** в §10 отчёта (`L15`).
6. **Заполни личные поля в [черновике PR](/home/alexandr/Apps/codex/se-practice/tsis-01/PR-DRAFT.md)** и подтверди push ветки и тега, открытие PR и сдачу ссылки в Teams, если хочешь поручить эти действия мне.
```

### My evaluation

<!-- Owner evaluation pending. Minimum 20 words. -->


## Approved anchor change and implementation
| Field | Value |
| --- | --- |
| Phase | implementation |
| Tool and model | Codex gpt-6.2-sol |
| Date | 2026-12-12 |
| Context | Approved MODIFY/REJECT decisions, keyboard and no-JS constraints, and updated ZIP. |
| Evidence | site/locale.js and evidence/locale-anchors-local.jsonl |

### Prompt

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
Run both official checkers again.Additional independent AI-assisted usability review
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

### Response

```text
[Обновлённый ZIP для InfinityFree](/home/alexandr/Apps/codex/TSIS-01-InfinityFree-anchor-update.zip) готов. Загрузи его содержимое в `htdocs` с заменой файлов и сообщи, когда закончишь. Тогда я проверю сохранение якорей на публичном сайте. Тег `tsis-01-release` пока указывает на ранее проверенную версию.

Все **4 локальных регрессионных теста** прошли: сохранение `#research` с клавиатуры, сохранение `#privacy` и `#coursework`, отбрасывание неизвестного якоря и переход по обычной ссылке без JS. Твои решения и рефлексия внесены в отчёт. Наблюдения Po записаны отдельно как ИИ-ревью.

- `check_tsis.py` — **24 PASS, 2 FAIL**. `A1`: нужны личные оценки и полноценные записи AI-обменов. `L11`: нужен тест с другим человеком.
- `validate_submission.py` — **14 PASS, 0 FAIL**.
```

### My evaluation

<!-- Owner evaluation pending. Minimum 20 words. -->


## Short checker discussion

The exact question is below the 10-word minimum. The owner’s assessment remains in the supplementary table.

```text
а в чем фейлы?
```

```text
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
```
