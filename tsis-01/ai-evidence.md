# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

Only actual material is included. This task was handled as one continuous Codex session with follow-ups, not six separate user prompts. The initial request below is exact. The response block is the first actual user-visible progress message, not a complete session transcript. The first implementation is available unchanged in commit `475366f`. No invented exchanges or student evaluations were added.

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Codex, gpt-6.2-sol |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | Official ZIP, repository, checkpoint and publication requirements in the prompt |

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
Сначала проверю архив, официальный README и состояние репозитория. Затем подготовлю работу на ветке `tsis-01`, сохраняя фактическую историю этапов. Публикацию, push и создание PR оставлю до вашего подтверждения.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Codex review agent, gpt-6.2-sol |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | CP1 report, committed first prototype, review scope and restrictions |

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

<!-- Student evaluation pending. The assistant acted on all three findings, as documented in report.md. -->
