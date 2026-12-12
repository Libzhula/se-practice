const form = document.querySelector("#filter");
const query = document.querySelector("#query");
const status = document.querySelector("#filter-status");
const cards = [...document.querySelectorAll(".cards article")];
const locale = document.documentElement.lang;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = query.value.trim().normalize("NFC");
  if ([...input].length > 60) {
    query.setAttribute("aria-invalid", "true");
    status.textContent = form.dataset.invalid;
    query.focus();
    return;
  }

  query.removeAttribute("aria-invalid");
  const term = input.toLocaleLowerCase(locale);
  let hasMatches = false;
  for (const card of cards) {
    const text = card.textContent.normalize("NFC").toLocaleLowerCase(locale);
    card.hidden = !text.includes(term);
    if (!card.hidden) hasMatches = true;
  }
  status.textContent = hasMatches ? form.dataset.some : form.dataset.none;
});

form.hidden = false;
