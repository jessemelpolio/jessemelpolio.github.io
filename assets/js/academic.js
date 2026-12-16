const themeButton = document.querySelector("#theme");
function updateTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.setAttribute("aria-label", dark ? "Use light theme" : "Use dark theme");
}
themeButton.hidden = false;
updateTheme();
themeButton.addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch (error) {}
  updateTheme();
});

const filters = document.querySelector(".filters");
if (filters) {
  const search = filters.querySelector("input");
  const area = filters.querySelector("select");
  const empty = document.querySelector(".empty");
  const papers = [...document.querySelectorAll(".paper")].map((paper) => ({
    row: paper.closest("li"),
    topics: paper.dataset.area.split(", "),
    text: [...paper.querySelectorAll(".venue, h2, .authors")]
      .map((el) => el.textContent)
      .join(" ")
      .toLowerCase()
      .replace(/\s+/g, " "),
  }));
  function filterPapers() {
    const words = search.value.toLowerCase().trim().split(/\s+/);
    for (const paper of papers) {
      paper.row.hidden = (area.value && !paper.topics.includes(area.value)) || !words.every((word) => paper.text.includes(word));
    }
    empty.hidden = papers.some((paper) => !paper.row.hidden);
  }
  filters.hidden = false;
  search.addEventListener("input", filterPapers);
  area.addEventListener("change", filterPapers);
  empty.querySelector("button").addEventListener("click", () => {
    search.value = area.value = "";
    filterPapers();
    search.focus();
  });
  window.addEventListener("pageshow", filterPapers);
}

const viewer = document.querySelector("#figure");
if (viewer && viewer.showModal) {
  const links = [...document.querySelectorAll(".thumbnail")];
  let figures;
  const picture = viewer.querySelector("img");
  let index = 0;
  function showFigure(next) {
    index = (next + figures.length) % figures.length;
    const link = figures[index];
    const title = link.closest("article").querySelector("h2 a, h3 a");
    picture.src = link.href;
    picture.alt = link.querySelector("img").alt;
    viewer.querySelector("#fig-index").textContent = index + 1 + " / " + figures.length;
    viewer.querySelector("#fig-title").textContent = title.textContent;
    viewer.querySelector("#caption").textContent = picture.alt;
    viewer.querySelector("a").href = title.href;
    if (!viewer.open) viewer.showModal();
  }
  links.forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      figures = links.filter((item) => !item.closest("[hidden]"));
      viewer.querySelectorAll("[data-step]").forEach((button) => {
        button.hidden = figures.length < 2;
      });
      showFigure(figures.indexOf(link));
    })
  );
  viewer.querySelectorAll("[data-step]").forEach((button) =>
    button.addEventListener("click", () => {
      showFigure(index + Number(button.dataset.step));
    })
  );
  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showFigure(index - 1);
    if (event.key === "ArrowRight") showFigure(index + 1);
  });
  viewer.querySelector("[data-close]").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  });
}
