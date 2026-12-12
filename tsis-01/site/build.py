"""Render the static pages from the shared translations and layout."""
import json
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent
COPY = json.loads((ROOT / "copy.json").read_text(encoding="utf-8"))
ROUTES = {"home": "index.html", "work": "work.html", "contact": "contact.html"}
LANGUAGE_NAMES = {"kk": "Қазақша", "ru": "Русский", "en": "English"}
PROFILE = "https://github.com/Libzhula"

HOME_SECTIONS = ("about", "education", "research", "beyond", "goals")
PAGE_SECTIONS = {"home": HOME_SECTIONS, "work": ("coursework",), "contact": ("privacy",)}

PROJECTS = (
    ("budet", "BUDET. / БУДЕТ.", "developing", "Python · FastAPI · Next.js · PostgreSQL · Docker"),
    ("polytracker", "PolyTracker", "prototype", "Python · PostgreSQL · Redis · Docker · Next.js"),
    ("jarvis", "JARVIS", "concept", ""),
    ("energy", "Energy Intelligence", "concept", ""),
    ("tempo", "Tempo", "personal", "Python · SQLite · JavaScript"),
    ("crypto", "Cryptography Suite", "educational", "AES-GCM · SHA-256 · HMAC · PBKDF2"),
)


def content(page, t, prefix):
    if page == "home":
        sections = "\n".join(
            f'<section class="band editorial" id="{key}"><h2>{t[key]}</h2><div><p>{t[key + "Text"]}</p></div></section>'
            for key in HOME_SECTIONS
        )
        return f"""
<section class="hero">
  <p class="eyebrow">{t['role']}</p>
  <h1>{t['name']}</h1>
  <p class="intro headline">{t['headline']}</p>
  <p>{t['location']}</p>
  <div class="actions">
    <a class="button" href="{prefix}work.html">{t['work']}</a>
    <a href="{PROFILE}" rel="noreferrer">GitHub</a>
  </div>
</section>
{sections}
<section class="band editorial"><h2>{t['tools']}</h2>
  <p>Python · TypeScript · SQL · FastAPI · React · Next.js · PostgreSQL · Redis · Docker · Linux</p>
</section>"""
    if page == "contact":
        return f"""
<section class="hero">
  <h1>{t['contact']}</h1>
  <p class="intro">{t['contactIntro']}</p>
  <a class="button" href="{PROFILE}" rel="noreferrer">{t['profile']}</a>
</section>
<section class="band" id="privacy">
  <h2>{t['privacy']}</h2>
  <p>{t['privacyText']}</p>
</section>"""
    cards = "\n".join(
        f'<article><p class="status">{t[status]}</p><h2>{name}</h2>'
        f'<p>{t[key + "Text"]}</p>' + (f'<p class="stack">{stack}</p>' if stack else "") + "</article>"
        for key, name, status, stack in PROJECTS
    )
    coursework = "\n".join(
        f'<section><h3>{t[key]}</h3><p>{t[key + "Text"]}</p></section>'
        for key in ("requirements", "uml")
    )
    return f"""
<section class="hero">
  <h1>{t['work']}</h1>
  <p class="intro">{t['workIntro']}</p>
</section>
<section class="band">
  <form id="filter" hidden novalidate
        data-invalid="{t['invalid']}" data-none="{t['none']}"
        data-some="{t['some']}">
    <label for="query">{t['search']}</label>
    <div class="controls">
      <input type="search" id="query" aria-describedby="filter-status" autocomplete="off">
      <button type="submit">{t['submit']}</button>
    </div>
  </form>
  <p id="filter-status" role="status"></p>
  <div class="cards">{cards}</div>
</section>
<section class="band" id="coursework">
  <h2>{t['coursework']}</h2>
  {coursework}
</section>"""


def render(locale, page, root=False):
    t = {key: escape(value) for key, value in COPY[locale].items()}
    up = "" if root else "../"
    same = f"{locale}/" if root else ""
    filename = ROUTES[page]
    description = t[{"home": "intro", "work": "workIntro", "contact": "contactIntro"}[page]]
    title = f"{t['portfolio'] if page == 'home' else t[page]} · {t['name']}"
    nav = "\n".join(
        f'<a href="{same}{path}"' + (' aria-current="page"' if key == page else '') + f'>{t[key]}</a>'
        for key, path in (*ROUTES.items(), ('about', 'index.html#about'), ('research', 'index.html#research'), ('beyond', 'index.html#beyond'))
    )
    languages = "\n".join(
        f'<a href="{up}{code}/{filename}" lang="{code}" hreflang="{code}"'
        + (' aria-current="true"' if code == locale else '') + f'>{label}</a>'
        for code, label in LANGUAGE_NAMES.items()
    )
    script = f'<script src="{up}filter.js" defer></script>' if page == "work" else ""
    anchors = " ".join(PAGE_SECTIONS[page])
    document = f"""<!doctype html>
<html lang="{locale}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{description}">
  <title>{title}</title>
  <link rel="stylesheet" href="{up}style.css">
  <script src="{up}locale.js" defer></script>
  {script}
</head>
<body>
  <a class="skip" href="#main">{t['skip']}</a>
  <header class="top">
    <span class="monogram" aria-hidden="true">AV</span>
    <nav aria-label="{t['nav']}">{nav}</nav>
    <nav class="locales" data-sections="{anchors}" aria-label="{t['languages']}">{languages}</nav>
  </header>
  <main id="main" tabindex="-1">
    {content(page, t, same)}
  </main>
  <footer>
    <span>{t['name']}</span>
    <a href="{same}contact.html#privacy">{t['privacy']}</a>
  </footer>
</body>
</html>
"""
    return "\n".join(line.rstrip() for line in document.splitlines()) + "\n"


def build():
    for locale in LANGUAGE_NAMES:
        directory = ROOT / locale
        directory.mkdir(exist_ok=True)
        for page, filename in ROUTES.items():
            (directory / filename).write_text(render(locale, page), encoding="utf-8")
    (ROOT / "index.html").write_text(render("en", "home", root=True), encoding="utf-8")


if __name__ == "__main__":
    build()
