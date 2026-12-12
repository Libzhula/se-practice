# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**
**Group:**
**Date:** 2026-12-12

Prepared with AI assistance after the course deadline. Requirements, privacy and design are assistant drafts for owner review. The owner must record personal judgements before submission.

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Codex, free per owner confirmation |
| Assistant (tool) | Codex |
| Exact model (with its version, or `not displayed`) | gpt-6.2-sol |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML, CSS and vanilla JavaScript; Python standard library for local page generation |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree free tier planned, subdomain pending |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | Classmates, instructors and visitors interested in the coursework. |
| User goals | Find education, inspect real coursework, read in a preferred language and find a public contact. |
| Scope | A localized learning portfolio with home, work and contact pages. |
| Constraints | Free InfinityFree and HTTPS, KK/RU/EN, owner approved public facts only. |
| Risks | Translation drift, broken deep links, unverified biography and SSL setup delays. |
| Exclusions | Private records, accounts, analytics and message collection. School, major, hobbies and career plans need owner facts before inclusion. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Show the owner and KBTU coursework context on Home. |
| FR-02 | Show concrete requirements and UML coursework examples on Work. |
| FR-03 | Provide Home, Work and Contact navigation on each page. |
| FR-04 | Switch among three locales while retaining the page. |
| FR-05 | Localize text, accessible labels, metadata and validation messages. |
| FR-06 | Provide a public GitHub profile and a privacy statement. |
| FR-07 | Filter coursework by topic and announce zero matches or invalid input. |
| FR-08 | Allow direct routes and core navigation without scripting. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | No horizontal overflow at 320 and 1440 CSS px. |
| NFR-02 | Usability | Expose all main pages and locales from every page in one click. |
| NFR-03 | Accessibility | Use a visible keyboard focus indicator, skip link, landmarks and an announced filter result. |
| NFR-04 | Privacy and security | Publish no sensitive fields or secrets; use HTTPS on the public deployment. |
| NFR-05 | Performance | Each route loads under 100 KB of first party files, with no remote fonts or scripts. |
| NFR-06 | Maintainability | Use one rendering source and one translation record per locale. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a prospective collaborator, I want an education summary so I can understand the context. |
| US-02 | As a reviewer, I want concrete coursework examples so I can see what was practiced. |
| US-03 | As a reader, I want to switch languages so I can continue reading the same page. |
| US-04 | As a phone visitor, I want readable pages so I can browse without sideways scrolling. |
| US-05 | As a visitor, I want a public contact and privacy summary so I can choose whether to leave the site. |
| US-06 | As a reviewer, I want to filter work so I can find matching examples or understand why there are none. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open the home route | I read the main heading and education section | the owner and KBTU course context are visible |
| AC-02 | US-02 | I am on any page | I choose Work | both requirements engineering and UML examples appear |
| AC-03 | US-03 | I open a localized Work route | I choose another language | the Work route and its localized title and metadata are retained |
| AC-04 | US-04 | I use a narrow viewport | I navigate all three pages | content fits without horizontal overflow |
| AC-05 | US-05 | I open Contact | I inspect the contact and privacy section | a public profile link and the data handling statement are shown |
| AC-06 | US-06 | I am on Work | I submit a valid query with no matches and then an overlong query | I get distinct localized feedback without sending the query |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Routes and copy | FR-01–06, FR-08 | must | 1 | planned |
| Local coursework filter | FR-07 | should | 1 | planned |
| Browser quality and release evidence | NFR-01–06 | must | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-12 | 1c920e6 (local) | Owner approved confirmed public facts and confirmed no purchases. | Requirements and content, before site code. After deadline. |
| CP2 Design | 2026-12-12 | b687e60 (local) | No instructor exchange | Sitemap, two wireframes, UML sequence and component sources. |
| CP3 Prototype | 2026-12-12 | 475366f (local) | Owner said to continue. | First source snapshot unchanged; risks were translation accuracy, JS failure and hosting. |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home, identity and KBTU context | planned | planned | planned | Owner and repository README; course brief | Owner authorized use of confirmed facts |
| Work, requirements engineering | planned | planned | planned | Owner coursework in week-03 | Original summaries, no copied course prompt |
| Work, UML modeling | planned | planned | planned | Owner coursework in week-04 | Original summaries, no copied course prompt |
| Contact and privacy | planned | planned | planned | Owner GitHub handle in repository README | Owner authorized public profile link |
| Navigation, filter messages and metadata | planned | planned | planned | New interface copy | Original for this project |
| Photographs, documents, icon sets | n/a | n/a | n/a | None | None |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Name and GitHub username | public | Owner authorized; part of the public portfolio. |
| KBTU course context and summaries | public | Grounded in course materials and repository artifacts. |
| Student ID, group, grades, home address, phone, personal documents and credentials | omitted | Unnecessary to identify or contact the owner on the public site. |
| School, major, awards, hobbies and career plans | omitted | No confirmed facts supplied. |
| Photographs and information about other people | omitted | No third party material is needed. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Details from coursework could leak. | Link only to the profile, avoid copying course records and inspect the upload files. |
| Copyright | A third party asset could be unlicensed. | Use original text and system fonts; no copied artwork. |
| False claims | Draft copy could invent credentials. | Use only confirmed identity and concrete course examples. |
| Bias in generated text | One language could receive less useful copy. | Keep equivalent sections and ask the owner to check wording. |
| Account security | Hosting credentials could leak into source. | Use provider dashboard and keep credentials outside Git and the upload. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The public GitHub profile is the contact route. The site asks for no contact details and offers no messaging form.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ → English Home
/{en,ru,kk}/index.html → Home
/{en,ru,kk}/work.html → Work
/{en,ru,kk}/contact.html → Contact
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | wireframe-desktop.puml |
| Mobile | wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | switch-sequence.puml |
| Structure | component | site-components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Three pages per locale generated from one set of templates and locale records. |
| Navigation | Relative links to each route and a localized skip link. |
| Language switching | HTML hyperlinks retain the page filename under the chosen locale. Metadata is rendered in each output document. |
| Storage | No cookies or local storage from site code. The URL encodes the page and locale. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Generate static pages | Translate a single HTML shell in the browser | Direct URLs and readable metadata without JS, at the cost of a local regeneration step. |
| 2 | Link to public profile | Host a contact form | Avoid collecting personal messages, but require an external visit for contact. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | Original source and generic system fonts | No third party UI or assets bundled |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `475366f`

There was no separate user-authored prototype prompt: the following task request initiated the session. The owner then authorized confirmed facts and said `continue`. CP1 and CP2 were committed before Codex generated the first site. No earlier prototype or old prompt was recovered from the checkout or its refs. The first CP1-prefixed commit installed the template only after the local `python` alias was found missing. The next CP1 commit wrote the baseline before any design or code.

The exact initial prompt:

```text
Поправка к TSIS 01: старый промпт уступает официальному шаблону. Распакуй TSIS_01.zip из Downloads, прочитай tsis-01/README.md и работай в Libzhula/se-practice на отдельной ветке tsis-01. Не трогай main и не меняй официальные чекеры.

Сохрани реальную последовательность CP1–CP5: требования и контент → sitemap, два wireframe и два UML-исходника → первый прототип → качество и ревью → релиз. Если прототип уже начал делать, сохрани точный первый запрос и фактический первый результат как есть, а отклонение от порядка отметь честно. Не выдумывай прошлые коммиты, переписку, скрины и тесты.

Сайт: полный KK/RU/EN, включая навигацию, тексты, сообщения и metadata; переключатель сохраняет страницу; desktop/mobile. Никакого student ID, адреса, телефона, оценок, документов и секретов. Деплой именно на бесплатном InfinityFree с HTTPS, не GitHub Pages. Подготовь site/ к загрузке, но не публикуй за меня.

Возьми структуру report.md, ai-evidence.md, AI_USAGE.md, submission.yml, design/, evidence/, tests/ из шаблона. CP4: трассировка, 12+ реально выполненных тестов, проверки и агентное ревью; запиши только реальные обмены и результаты. Запусти из tsis-01 `python tests/check_tsis.py` и `python tests/validate_submission.py`. Выведи PASS/FAIL и список того, что я должен сделать сам: проверить переводы, провести тест с человеком, дописать личную рефлексию 400–600 слов и завершить живые проверки и скриншоты.

Готовь открытый PR «TSIS 01 - Personal Website», с публичным HTTPS URL в первой строке описания после деплоя; тег tsis-01-release только на проверенный релиз. Пуш, PR и сдачу в Teams сам не делай без моего подтверждения. Не выдавай позднюю работу за своевременную. downloads/TSIS_01.zip
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
