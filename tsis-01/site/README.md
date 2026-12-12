# Learning portfolio

Static HTML, CSS and JavaScript. The three locales share translations in `copy.json` and layout in `build.py`. No runtime server code or external UI assets are required. System fonts are supplied by the visitor's device.

From this directory, regenerate with `python3 build.py` and preview with `python3 -m http.server 8080`. Open `http://127.0.0.1:8080/`.

For InfinityFree, upload `index.html`, `style.css`, `filter.js`, `locale.js` and the `en/`, `ru/`, `kk/` directories directly into the site's `htdocs` folder. Use the provider's free SSL option and verify the resulting HTTPS URL in a browser. Keep Python, translation source, and Markdown in the repository.
