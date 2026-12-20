const root = document.documentElement;
const theme = document.querySelector("#theme");
theme.hidden = false;
theme.onclick = () => {
  const value =
    getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = value;
  try {
    localStorage.setItem("theme", value);
  } catch {}
};

const query = document.querySelector("#query");
document.addEventListener("keydown", (event) => {
  if (
    event.key === "/" &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !event.target.matches("input, textarea, [contenteditable]")
  ) {
    event.preventDefault();
    if (query) query.focus();
    else location.assign("/search/");
  }
});

if (query) {
  const rows = Array.from(document.querySelectorAll("[data-copy]"), (el) => ({
    el,
    text: (el.textContent + " " + el.dataset.copy).toLowerCase(),
  }));
  function filter() {
    const words = query.value.trim().toLowerCase().split(/\s+/);
    let n = 0;
    for (const { el, text } of rows) {
      el.hidden = !words.every((word) => text.includes(word));
      if (!el.hidden) n++;
    }
    document.querySelector("#count").textContent = n
      ? n + (n === 1 ? " article" : " articles")
      : "No matches. Try another term.";
  }
  query.oninput = filter;
  filter();
}

const progress = document.querySelector("#progress");
if (progress) {
  const links = [...document.querySelectorAll("aside a")].map((link) => ({
    link,
    target: document.getElementById(decodeURIComponent(link.hash.substring(1))),
  }));
  function update() {
    const ratio = scrollY / Math.max(1, root.scrollHeight - innerHeight);
    progress.style.transform = "scaleX(" + Math.min(1, ratio) + ")";
    const current = links
      .filter(
        ({ target }) =>
          target &&
          (ratio >= 0.999 || target.getBoundingClientRect().top <= 120),
      )
      .pop();
    for (const item of links)
      item.link.classList.toggle("active", item === current);
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  document.fonts.ready.then(update);
  for (const pre of document.querySelectorAll(".prose pre")) {
    const button = document.createElement("button");
    button.className = "copy";
    button.textContent = "Copy";
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(
          pre.querySelector("code").textContent,
        );
        button.textContent = "Copied";
      } catch {
        button.textContent = "Copy failed";
      }
      setTimeout(() => (button.textContent = "Copy"), 1600);
    };
    pre.append(button);
  }
  const viewer = document.querySelector("#zoom");
  viewer.onclick = () => viewer.close();
  for (const image of document.querySelectorAll(".prose img")) {
    if (image.closest("a")) continue;
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.onclick = () => {
      viewer.querySelector("img").src = image.currentSrc;
      viewer.querySelector("img").alt = image.alt;
      viewer.showModal();
    };
    image.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        image.click();
      }
    };
  }
}
