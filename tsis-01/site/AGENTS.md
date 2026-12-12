# Scope

Maintain the localized public learning portfolio and browser-local course filter. Keep private details out and add biographical claims only with owner confirmation.

## Commands

Run `python3 build.py` from this folder after content or template changes. Preview with `python3 -m http.server 8080`.

## Conventions

Edit `copy.json` and `build.py`, then regenerate HTML. Use relative links, UTF-8, escaped translation text, semantic HTML and no runtime dependencies.

## Acceptance criteria

Home, Work and Contact operate in kk, ru and en. Locale links retain the page. Each document sets its own language, title and description. Navigation works at phone width and using the keyboard. The filter displays localized outcomes without sending input.
