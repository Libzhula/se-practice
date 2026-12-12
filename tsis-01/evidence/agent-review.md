# CP4 agentic review · 2026-12-12 · Codex gpt-6.2-sol

## Prompt

Read-only CP4 agentic review. Review /home/alexandr/Apps/codex/se-practice/tsis-01/site at the first prototype commit 475366f against report.md CP1 requirements, privacy/security, accessibility and maintainability. Give concrete findings with file references, severity, practical fixes and verified strengths. Separate local verifications from live or student checks. Do not edit files, publish, or access private records.

## Final response

- **Medium, FR-07 / NFR-06:** `site/filter.js` assumes at most two cards when selecting the localized feedback. With a third card, an empty query produces `undefined` instead of meaningful feedback. Reproduced by executing the committed script in a Node DOM stub. Use a localized result message that does not depend on the current number of cards, or implement locale-aware count formatting.
- **Low, FR-07 / NFR-03:** `site/filter.js` counts code points after case conversion. In the English locale, 60 instances of `İ` fold to 120 code points and trigger the validation error. Reproduced in the same stub. Check the trimmed, normalized input length before case conversion and verify the 60/61 boundary.
- **Low, NFR-03:** On invalid submission from the button, `site/filter.js` sets `aria-invalid` and reports the error but leaves focus on the button. Focus the invalid input after reporting the error, and verify the keyboard experience in a browser.

The read-only static check found 10 documents with one `h1`, a title, description, UTF-8 declaration and skip link each. All 90 `href` and `src` references either resolved within the committed tree or matched the fixed GitHub profile URL. The three translation catalogs had identical key sets. The largest page used 6,490 bytes of uncompressed HTML, CSS and JavaScript. Static locale links retain the page, the generator escapes translations, and Work content is present when JavaScript is unavailable.

This review did not verify GitHub reachability, screen reader behavior, translation quality, human usability, or the public InfinityFree deployment and HTTPS.
