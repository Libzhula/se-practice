# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Alexandr Vainshtok
**Group:** Monday 16:00–19:00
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
| Constraints | Free InfinityFree and HTTPS, KK/RU/EN, owner-approved public facts only. |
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
| Routes and copy | FR-01–06, FR-08 | must | 1 | local implementation |
| Local coursework filter | FR-07 | should | 1 | local implementation |
| Browser quality and release evidence | NFR-01–06 | must | 2 | local tests run, deployment pending |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-12 | 1c920e6 (local) | Owner approved confirmed public facts and confirmed no purchases. | Requirements and content, before site code. After deadline. |
| CP2 Design | 2026-12-12 | b687e60 (local) | No instructor exchange | Sitemap, two wireframes, UML sequence and component sources. |
| CP3 Prototype | 2026-12-12 | 475366f (local) | Owner said to continue. | First source snapshot unchanged; risks were translation accuracy, JS failure and hosting. |
| CP4 Quality | 2026-12-12 | be66377 (local) | Separate Codex reviewer, see evidence/agent-review.md | 17 browser cases, traceability, filter fixes and checker evidence. |
| CP5 Launch | 2026-12-12 | 0a6d2c6 (local) | Owner supplied public URL. | Verified public TLS, matched deployed payloads to source, captured five screenshots and tagged the release. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Post-CP4 content revision (2026-12-12): the owner supplied a personal working brief. It stays outside the repository and upload. It is the source for the revised candidate, which still needs owner verification before release. The table preserves the original baseline items and adds the new material.

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home, identity and KBTU context | yes | yes | yes | Owner and repository README; course brief | Owner authorized use of confirmed facts |
| Work, requirements engineering | yes | yes | yes | Owner coursework in week-03 | Original summaries, no copied course prompt |
| Work, UML modeling | yes | yes | yes | Owner coursework in week-04 | Original summaries, no copied course prompt |
| Contact and privacy | yes | yes | yes | Owner GitHub handle in repository README | Owner authorized public profile link |
| Navigation, filter messages and metadata | yes | yes | yes | New interface copy | Original for this project |
| About, education, skills, research and interests | yes | yes | yes | Owner-supplied personal content brief | Draft for owner verification |
| BUDET, PolyTracker, JARVIS, Energy Intelligence, Tempo and Cryptography Suite | yes | yes | yes | Owner-supplied project summaries | Draft for owner verification |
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

The post-CP4 revision keeps the same routes and adds About, Research and Beyond Code as anchored sections on Home. The Work route presents Projects and retains the original coursework. The prototype diagrams and wireframes preserve the prior design.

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
| Unused code | Review found result indexing coupled to exactly two cards. Replaced it with generic feedback. |
| Placeholder text | Checked the three catalogs and generated pages; no filler text found. |
| Fabricated claims | Compared copy with coursework and owner confirmation; omitted unconfirmed biographical facts. |
| Exposed secrets | Reviewed the generated upload manifest and ran official W2 and W3. |
| Unnecessary packages | No runtime dependencies or third party UI libraries in site/. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home | navigation | Басты бет | Главная | Home |
| Work | navigation | Оқу жұмыстары | Учебные работы | Coursework |
| Contact | navigation | Байланыс | Контакты | Contact |
| Filter | button | Сүзу | Фильтровать | Filter |
| Overlong search | validation | 60 таңбадан артық енгізбеңіз. | Введите не более 60 символов. | Enter up to 60 characters. |
| No results | validation | Бұл сұрауға сәйкес оқу жұмысы табылмады. | По этому запросу учебных работ нет. | No coursework matches that search. |
| Home description | metadata | ҚБТУ-дағы жасанды интеллект көмегімен бағдарламалық жасақтама әзірлеу курсынан таңдалған жұмыстар. | Избранные работы по курсу разработки программного обеспечения с ИИ в КБТУ. | Selected work from the AI-Driven Software Engineering course at KBTU. |
| Work description | metadata | Тапсырма сипаттамасынан тексеруге болатын жобаға өтудің екі мысалы. | Два примера того, как перейти от описания задачи к проекту, который можно проверить. | Two exercises in turning a brief into a design that can be checked. |
| Contact description | metadata | Менің ашық профилім GitHub желісінде қолжетімді. | Мой публичный профиль доступен на GitHub. | Find my public profile on GitHub. |
| Privacy | content | Сайтта тіркелгі, талдау құралы және байланыс нысаны жоқ. Іздеу сұраулары браузерде қалады. Сілтемені ашсаңыз, GitHub ережелері қолданылады. | На сайте нет учётных записей, аналитики и формы связи. Поисковые запросы остаются в браузере. При переходе по ссылке действуют правила GitHub. | This site has no accounts, analytics or contact form. Searches stay in your browser. GitHub applies its own policy if you follow the link. |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Codex drafted translations. Student review pending. |
| How the switch keeps the visitor on the same page | Every locale link targets the current filename in the new locale. |
| `lang` attribute per language | kk, ru and en; verified in T-03. |
| UTF-8 and Kazakh letters checked on the deployed site | Chromium reported UTF-8 locally in T-04. T-22 verified correct rendering and metadata on the public pages. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-01 | PASS |
| AC-02 | FR-02, FR-03 | T-02, T-15, T-17 | PASS |
| AC-03 | FR-04, FR-05 | T-03, T-04 | PASS |
| AC-04 | NFR-01 | T-05, T-06 | PASS |
| AC-05 | FR-06, NFR-04 | T-08 (profile URL only; HTTPS deployment pending) | PASS |
| AC-06 | FR-07, NFR-03 | T-09, T-10, T-11, T-12 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open the root and inspect the title heading and education section | Identity and KBTU education appear | Identity and KBTU context are visible | PASS | Chromium 156.0.8078.4, local file |
| T-02 | navigation | Use main navigation from every localized page | All main routes open and mark the current page | 27 route transitions passed | PASS | Chromium 156.0.8078.4, local file |
| T-03 | language switching | Follow every locale link from each page in each locale | The main page stays the same and lang changes correctly | 27 locale transitions reached the expected page and language | PASS | Chromium 156.0.8078.4, local file |
| T-04 | language switching | Read HTML title, description and charset on every route | Unique localized metadata and UTF-8 across locales | Each main page has three distinct titles and descriptions | PASS | Chromium 156.0.8078.4, local file |
| T-05 | responsive layout | Open all nine pages at 320 CSS px | No horizontal overflow | All nine pages fit | PASS | Chromium 156.0.8078.4, local file |
| T-06 | responsive layout | Open all nine pages at 1440 CSS px | No horizontal overflow | All nine pages fit | PASS | Chromium 156.0.8078.4, local file |
| T-07 | links | Resolve every local href and fragment in shipped HTML | Every target exists | 124 local references resolved | PASS | Chromium 156.0.8078.4, local file |
| T-08 | links | Inspect GitHub and privacy in each Contact page | Profile URL is exact and privacy section is present | Three contact pages point to the intended HTTPS profile | PASS | Chromium 156.0.8078.4, local file |
| T-09 | forms | Filter Work by a known matching topic in each locale | One article remains and the localized status is visible | One matching article in each locale | PASS | Chromium 156.0.8078.4, local file |
| T-10 | error handling | Submit no-match, overlong and empty searches in each locale | Distinct messages, invalid state and complete recovery | All three languages show the correct state transitions | PASS | Chromium 156.0.8078.4, local file |
| T-11 | forms | Check the Unicode length boundary and invalid-field focus | 60 letters pass, 61 fail and focus returns to the invalid input | Unicode boundary and invalid focus verified | PASS | Chromium 156.0.8078.4, local file |
| T-12 | forms | Observe requests while submitting searches | No request and no change to the URL | No requests and unchanged URL | PASS | Chromium 156.0.8078.4, local file |
| T-13 | accessibility | Use Tab then Enter from a fresh load | The visible skip link gives focus to main | Skip link showed focus and moved it to main | PASS | Chromium 156.0.8078.4, local file |
| T-14 | accessibility | Inspect semantic landmarks, filter label and status | Named navigation, one main and heading, labelled search, status region | Landmarks, heading, label and live status verified | PASS | Chromium 156.0.8078.4, local file |
| T-15 | error handling | Open Work and follow a locale link with JavaScript disabled | Examples remain, the search form is hidden, locale changes | Static content and language links work without JS | PASS | Chromium 156.0.8078.4, local file |
| T-16 | browser compatibility | Load and filter Work using Chromium in kk, ru and en | No unhandled JS errors and six visible articles after reset | Chromium passed; other engines not exercised by this case | PASS | Chromium 156.0.8078.4, local file |
| T-17 | navigation | Inspect project status labels and navigate to the three profile sections | Six distinct projects and three working profile links in each language | Six status labels, two coursework topics and nine section transitions verified | PASS | Chromium 156.0.8078.4, local file |
| T-18 | performance | Measure each route and its same-origin assets | Every initial load is under 100 KB | Largest uncompressed page and assets: 10189 bytes | PASS | Chromium 156.0.8078.4, local file |
| T-19 | deployed-site | Open public HTTPS with browser certificate validation enabled | Trusted HTTPS, HTTP 200 and portfolio visible | https://alexandrvainshtok.page.gd/?i=1 returned 200 over TLS 1.3 (ZeroSSL ECC DV SSL CA 2) | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-20 | deployed-site | Compare HTTP response bodies for all public routes and two assets to the candidate files | All twelve payloads match | 12 HTTP response bodies match the local release byte for byte | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-21 | deployed-site | Navigate all main routes and switch locale on each kind of page | Same route in target locale, working nav and same-origin assets | 18 navigation and locale transitions, plus three privacy links | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-22 | deployed-site | Compare localized metadata on all nine pages and check Kazakh characters | Correct lang, charset, title, description and locale options | All nine localized documents match their source metadata and Kazakh characters render | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-23 | deployed-site | Submit a match, no match, invalid and reset on each public Projects page | Localized status and correct visible results without sending queries | Twelve filter submissions verified across EN/RU/KK with no requests | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-24 | deployed-site | Check all public pages at phone width with emulated touch | Mobile content fits without horizontal overflow | Ten pages fit 390 CSS px; launch-mobile.png captured from the public home | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-25 | deployed-site | Capture desktop home and each public locale | Four screenshots captured from live pages | Desktop and all three language screenshots captured from public HTML | PASS | Chromium 156.0.8078.4, public HTTPS |
| T-26 | language switching | Keyboard switch keeps the Research section through EN → RU → KK → EN | Keyboard switch keeps the Research section through EN → RU → KK → EN | Research stays selected in all three languages | PASS | Chromium 156.0.8078.4, file: |
| T-27 | language switching | Change the section hash after loading Contact, then switch by pointer | Change the section hash after loading Contact, then switch by pointer | Updated locale link preserved #privacy | PASS | Chromium 156.0.8078.4, file: |
| T-28 | language switching | Unknown fragment is dropped and a valid Projects anchor is retained | Unknown fragment is dropped and a valid Projects anchor is retained | Unknown fragment dropped; #coursework retained | PASS | Chromium 156.0.8078.4, file: |
| T-29 | language switching | Switch with JavaScript disabled using the ordinary locale link | Switch with JavaScript disabled using the ordinary locale link | Ordinary HTML fallback retained the Contact page | PASS | Chromium 156.0.8078.4, file: |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Playwright with Chromium | Navigation, locale routing, metadata, responsive layout, links, filter and accessibility | 18 PASS, 0 FAIL. See evidence/local-browser.jsonl. |
| Node syntax checker | Filter JavaScript syntax | PASS, exit 0 |
| Official checker and validator | Structural checks, counts and declaration | See evidence/check-tsis.txt and evidence/validate-submission.txt |

```text
{"id":"T-17","category":"navigation","steps":"Inspect project status labels and navigate to the three profile sections","expected":"Six distinct projects and three working profile links in each language","observed":"Six status labels, two coursework topics and nine section transitions verified","result":"PASS","environment":"Chromium 156.0.8078.4, local file"}
{"id":"T-18","category":"performance","steps":"Measure each route and its same-origin assets","expected":"Every initial load is under 100 KB","observed":"Largest uncompressed page and assets: 10189 bytes","result":"PASS","environment":"Chromium 156.0.8078.4, local file"}
```

### 7.4 Manual user test

On December 12, 2026, an independent human tester (anonymized) performed remote exploratory testing of the publicly deployed website. The owner received the original feedback through Telegram. Po structured the feedback for documentation. The observations below are the human participant's, as reported by the owner.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Independent human tester (anonymized) | Switched EN → RU → KK → EN on Projects and Contact, checked headings and HTML language attributes, searched for Tempo and an unmatched term, cleared the query, and switched languages from Research interests. | Projects and Contact stayed on the current page. Headings and language attributes changed correctly. Tempo returned one relevant card. The unmatched query showed the empty state, and clearing restored all six cards. Switching from Research interests scrolled to the top. Mobile responsiveness was not confirmed in this session. | Implemented supported anchor preservation after MODIFY approval. Four automated regression tests passed (T-26 to T-29). The live retest confirmed anchor continuity after initial host admission. See [live evidence](evidence/anchor-update-live.md) for fresh-session limitations. |

The tested navigation and filtering worked, with one continuity issue identified and addressed in the update. The independent Codex agent review and automated Chromium runs are separate evidence, and neither is counted as a human session.

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Pending | User controls InfinityFree deployment and certificate. |
| Input validation | Local | T-10 and T-11 verify localized invalid response and Unicode boundary. |
| Secret handling | Local | Only HTML, CSS and JS in upload package. W2 scans repository site files. |
| Authentication (`none`, or the threat model) | none | Public page content only. |
| Graceful failure | Local | T-15 checks Work content and locale links with JavaScript disabled. |
| Backup of source files | Local committed tree | First snapshot 475366f, later fixes in CP4. No remote backup from this run. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Official template plus CP1 requirements and public-content decisions. |
| Repository map | Local Libzhula/se-practice, then only the new assignment path. |
| Constraints | No private data, preserve checkpoint order and official scripts, and reserve remote actions for the owner. |
| Relevant files | Coursework sources for factual summaries, CP2 artifacts and CP3 source for review. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Read-only CP4 agentic review. Review /home/alexandr/Apps/codex/se-practice/tsis-01/site at the first prototype commit 475366f against report.md CP1 requirements, privacy/security, accessibility and maintainability. Give concrete findings with file references, severity, practical fixes and verified strengths. Separate local verifications from live or student checks. Do not edit files, publish, or access private records.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Use a localized result message independent of card count | accepted | Codex applied it to remove coupling between card count and translations. | T-09 and T-10, data-some in generated Work pages |
| 2 | Check input length before case folding | accepted | Codex applied it so length reflects the normalized input rather than its expanded casing. | T-11 exercises 60 and 61 Unicode letters |
| 3 | Return focus to invalid search field | accepted | Codex applied it so keyboard users can immediately correct input. | T-11 checks activeElement after button activation |
| 4 | MODIFY: preserve supported section anchors when switching locales | corrected | Owner approved to preserve reading position, provided the solution stays lightweight, keeps ordinary HTML links without JavaScript, and supports keyboard navigation. | site/locale.js, T-26 through T-29 and human test in §7.4 |
| 5 | REJECT: add no search query persistence or filter analytics | rejected | Owner approved rejection because browser-only filtering satisfies requirements. Collecting query data would add privacy concerns and architectural complexity without meaningful value at this scale. | site/filter.js remains transient. T-12 and T-23 checked that filtering sends no requests. |

An [independent CP5 review](evidence/launch-agent-review.md) identified section loss. The human tester in §7.4 independently observed it on the published release. [Po helped structure the human feedback](evidence/po-usability-review.md). The owner approved both decisions above on 2026-12-12. The anchor update is deployed and all thirteen files matched the candidate. [Live regression evidence](evidence/anchor-update-live.md) records that keyboard switching preserves the section after the first visit. The host drops the anchor on fresh deep links, and a fresh no-JavaScript browser did not reach the locale links. The original release tag and screenshots refer to the previous deployment.

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://alexandrvainshtok.page.gd/ |
| Final commit | 1c05e9104ff33878068f041db2d203d670e824bb |
| Release tag | tsis-01-release |
| Launch date | 2026-12-12 (owner reported deployment, verified the same day) |
| Hosting limitations | Free InfinityFree subdomain. First browser load redirects to ?i=1 via the hosting layer. Chromium trusted TLS 1.3 and received HTTP 200. Raw command-line HEAD terminated with unexpected EOF, so the launch verdict is based on the browser. |
| Known limitations | Owner verification of biography, project claims, GitHub link and translations is pending. Live checks used Chromium. The human usability session did not confirm mobile responsiveness. No second browser engine is recorded. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | T-22: all nine localized pages, metadata and Kazakh characters. |
| Every navigation path | PASS | T-21: all main pages, locale links and privacy links; local href and fragment integrity in T-07. |
| Every asset (images, fonts, styles) | PASS | T-20: all ten HTML documents, CSS and JS matched the release bytes. No remote fonts or bundled image assets. |
| Every form | PASS | T-23: the project filter passed four cases in each locale without sending requests. |
| Mobile layout | PASS | T-24: all ten pages fit at 390 CSS px; public screenshot captured. |

Screenshots: [desktop](evidence/launch-desktop.png), [mobile](evidence/launch-mobile.png), [KK](evidence/lang-kk.png), [RU](evidence/lang-ru.png), [EN](evidence/lang-en.png). Captured from the public site in Chromium on 2026-12-12. [Deployed run](evidence/deployed-browser.jsonl).

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | The official assignment checker reports no failed checks. |

---

The owner authorized entry of the student ID in the declaration only. It remains outside site/ and the upload ZIP.

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
Before starting this assignment, I already had considerable experience with AI-assisted software development. I regularly use tools such as Codex for my personal projects, including backend systems, business automation platforms, and AI-powered applications. Therefore, implementing a personal website was not particularly challenging from a technical perspective. The more interesting part of this assignment was the engineering process surrounding the implementation.

The assignment required me to approach vibe coding as a structured software engineering workflow rather than simply describing a desired product and receiving generated code. Defining requirements, preparing design artifacts, documenting AI interactions, and connecting requirements to tests made the development process more explicit and traceable.

One of the main advantages of vibe coding is development speed. AI agents can implement functionality, generate test cases, identify potential problems, and suggest improvements with relatively little manual effort. However, this project also demonstrated that successful code generation does not automatically mean that the entire engineering task is complete. A functional website is only one part of the final deliverable.

The independent agentic review was particularly useful because it identified three problems related to project filtering. These findings demonstrated the importance of separating implementation from verification. An agent responsible for generating code should not necessarily be the only agent responsible for evaluating its quality. Nevertheless, human judgment remains necessary when deciding which recommendations are relevant and which would introduce unnecessary complexity.

Another important consideration was privacy. Creating a personal website required me to distinguish between information that is useful for a public professional profile and information that should remain private. I used AI to organize information about my technical background, interests, and projects, while maintaining control over what could be published.

The multilingual requirement also introduced additional complexity. Supporting three languages involves more than translating the main text. Navigation, metadata, interactive elements, and accessibility-related content must remain consistent across all versions.

The most difficult aspect of the assignment was not writing the code but maintaining complete engineering evidence and following the checkpoint structure. For a relatively small website, some documentation requirements felt disproportionate to the implementation itself. I also completed the work after the deadline, which showed that I had underestimated the time required for documentation, verification, and deployment.

If I repeated this assignment, I would establish an automated evidence collection process before writing any code. I would preserve AI exchanges immediately, maintain requirement-to-test traceability throughout development, and deploy an early version of the website to reduce uncertainty during the final checkpoint.

Overall, this assignment reinforced my understanding that vibe coding becomes significantly more valuable when combined with established software engineering practices. I intend to apply these principles to my future projects, including my business automation initiative, BUDET. However, I would adapt the amount of documentation and verification to the complexity, risks, and actual business requirements of each project.

The main lesson is that AI can significantly reduce implementation time, but accountability for requirements, quality, privacy, and delivery remains with the engineer.
