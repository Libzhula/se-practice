const form = document.querySelector("#filter");
const query = document.querySelector("#query");
const status = document.querySelector("#filter-status");
const cards = [...document.querySelectorAll(".cards article")];
const locale = document.documentElement.lang;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const term = query.value.trim().normalize("NFC").toLocaleLowerCase(locale);
  if ([...term].length > 60) {
    query.setAttribute("aria-invalid", "true");
    status.textContent = form.dataset.invalid;
    return;
  }

  query.removeAttribute("aria-invalid");
  let matches = 0;
  for (const card of cards) {
    const text = card.textContent.normalize("NFC").toLocaleLowerCase(locale);
    card.hidden = !text.includes(term);
    if (!card.hidden) matches += 1;
  }
  status.textContent = [form.dataset.none, form.dataset.one, form.dataset.all][matches];
});

form.hidden = false;
