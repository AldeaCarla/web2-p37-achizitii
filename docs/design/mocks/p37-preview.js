const selector = document.querySelector("[data-theme-select]");
const previewState = new URLSearchParams(location.search).get("state");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  for (const link of document.querySelectorAll('a[href$=".html"], a[data-theme-link]')) {
    const target = new URL(link.href);
    target.searchParams.delete("theme");
    if (theme !== "auto") target.searchParams.set("theme", theme);
    link.href = target.href;
    link.dataset.themeLink = "";
  }
}

const selectedTheme = new URLSearchParams(location.search).get("theme");
if (selectedTheme === "light" || selectedTheme === "dark") selector.value = selectedTheme;
setTheme(selector.value);
selector.addEventListener("change", () => setTheme(selector.value));

const form = document.querySelector("[data-preview-form]");
if (form) {
  const password = form.querySelector("#password");
  const toggle = form.querySelector(".password-toggle");
  const submit = form.querySelector('[type="submit"]');
  const error = form.querySelector('[role="alert"]');
  const status = form.querySelector('[role="status"]');

  toggle.addEventListener("click", () => {
    const show = password.type === "password";
    password.type = show ? "text" : "password";
    toggle.textContent = show ? "Ascunde" : "Afișează";
    toggle.setAttribute("aria-label", show ? "Ascunde parola" : "Afișează parola");
  });

  function showState(state) {
    const loading = state === "loading";
    submit.disabled = loading;
    submit.textContent = loading ? "Se verifică…" : "Intră în cont";
    status.hidden = !loading;
    error.hidden = state !== "error";
    form.setAttribute("aria-busy", String(loading));
  }

  showState(previewState);
  if (previewState === "focus") form.querySelector("#email").focus();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    showState("loading");
    setTimeout(() => showState("error"), 650);
  });
}
