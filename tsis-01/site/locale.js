const switcher = document.querySelector(".locales");
const sectionHashes = new Set(switcher.dataset.sections.split(" ").map(id => "#" + id));
const localeLinks = [...switcher.querySelectorAll("a[hreflang]")];
const fallbackLinks = localeLinks.map(link => link.getAttribute("href"));

function syncLocaleLinks() {
  const hash = sectionHashes.has(location.hash) ? location.hash : "";
  localeLinks.forEach((link, index) => {
    link.href = fallbackLinks[index] + hash;
  });
}

syncLocaleLinks();
addEventListener("hashchange", syncLocaleLinks);
addEventListener("pageshow", syncLocaleLinks);
