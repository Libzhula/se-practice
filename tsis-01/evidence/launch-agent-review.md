# Independent CP5 agent review

2026-12-12 · Codex, inherited model gpt-6.2-sol

## Prompt

Independent read-only CP5 review of current TSIS-01 site at /home/alexandr/Apps/codex/se-practice/tsis-01. Review content claims/KK RU EN consistency, accessibility, privacy, and maintenance. Return concrete evidence and one MODIFY and one REJECT candidate (owner approval pending); no edits, remote writes, personal decisions, nor student ID in outputs.

## Final response

Independent read-only review of the local release candidate:

- **MODIFY candidate:** Preserve the current section when switching languages. In `site/build.py:98–101`, locale links retain `index.html` or `contact.html` but omit fragments. A visitor reading `en/index.html#research` loses their place when switching to Kazakh. Preserve known section IDs such as `#research` and `#privacy`, keep the existing HTML links as the fallback, and test keyboard activation.
- **REJECT candidate:** Decline optional browser storage or analytics for project search queries. `site/filter.js:7–24` filters transiently in the browser, consistent with the privacy statement. Query retention adds data handling without serving a requirement of this portfolio.

I checked all 49 translation keys in each language, compared the six project descriptions and status labels across KK/RU/EN, and confirmed that all ten HTML pages reproduce exactly from the generator. The pages have the expected language and UTF-8 declarations, viewport metadata, and locale links. The 12 shipped files contain no strings matching the checked student ID or email patterns. The build includes a skip link, visible focus style and a live status region for the filter.

Two copy refinements are optional: revise the localized “Learning portfolio” titles to reflect the independent projects, and use `кілттерді туындатуды` for the Kazakh wording of cryptographic key derivation. This review did not verify the underlying personal claims, the live deployment, or screen-reader behavior. The proposed decisions are for the owner to approve.
