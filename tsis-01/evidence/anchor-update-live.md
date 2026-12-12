# Published anchor update

Verified on 2026-12-12 using Chromium 156.0.8078.4 at https://alexandrvainshtok.page.gd/. All thirteen public payloads returned HTTP 200 in an established browser session and matched the runtime files from update commit `a4c1b9a` byte for byte. The original CP5 release tag and screenshots refer to `1c05e91`.

| Live check | Result | Observation |
| --- | --- | --- |
| T-26, fresh browser context with direct Research deep link | FAIL | The first navigation to `en/index.html#research` landed at `en/index.html?i=1` without an anchor. At that point, the locale link had no anchor to carry over. |
| T-26 follow-up, already admitted browser context | PASS | Opened `en/index.html#research` again, then activated RU, KK and EN by keyboard. All three destination URLs kept `#research`. |
| T-27, Contact privacy section | PASS | The ordinary pointer action switched to Kazakh with `#privacy`. |
| T-28, supported and unsupported Projects fragments | PASS | The unknown fragment was dropped and `#coursework` was retained. |
| T-29, fresh browser context with JavaScript disabled | FAIL | The expected locale link did not become available within 30 seconds. The same fallback passed locally on the served portfolio HTML. |

Hosting limitation: the first redirect can drop a direct deep-link fragment before the site renders. A fresh browser with JavaScript disabled did not reach the portfolio in the live test. This does not invalidate the local fallback test. The browser checks are separate from the human Telegram feedback in report §7.4.
