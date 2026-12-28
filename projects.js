const copy = {
  en: {
    skip: "Skip to content",
    brand: "Yanzi (Evelyn) Yao",
    navAbout: "About",
    navExperience: "Experience",
    navProjects: "Projects",
    navCertification: "Certification",
    navReading: "Reading",
    navContact: "Contact me",
    projectsLead: "Search and filter personal study handbooks.",
    searchLabel: "Search",
    searchPlaceholder: "Title, summary, or category",
    allCategories: "All",
    emptyResults: "No handbooks match this search.",
    openHandbook: "Open handbook",
    footerNote: "Public notes only. No private files on this site.",
    themeLight: "Light",
    themeDark: "Dark",
    langButton: "中文",
    title: "Projects · Yanzi (Evelyn) Yao",
  },
  zh: {
    skip: "跳到正文",
    brand: "姚彦孜（Evelyn）",
    navAbout: "关于",
    navExperience: "经历",
    navProjects: "项目",
    navCertification: "证书",
    navReading: "阅读",
    navContact: "联系我",
    projectsLead: "可以搜索和按分类查找学习手册。",
    searchLabel: "搜索",
    searchPlaceholder: "标题、简介或分类",
    allCategories: "全部",
    emptyResults: "没有符合条件的手册。",
    openHandbook: "打开手册",
    footerNote: "这里只放可以公开的内容。",
    themeLight: "浅色",
    themeDark: "深色",
    langButton: "EN",
    title: "项目 · 姚彦孜（Evelyn）",
  },
};

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const CATEGORIES = [
  { id: "ai", zh: "AI", en: "AI" },
  { id: "risk", zh: "风险", en: "Risk" },
];

let projectsData = null;
let activeCategory = "all";
let searchQuery = "";

function currentLang() {
  return root.dataset.lang === "zh" ? "zh" : "en";
}

function currentTheme() {
  return root.dataset.theme === "light" ? "light" : "dark";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function projectTitle(project, lang) {
  return lang === "zh" ? project.titleZh || project.title : project.title;
}

function projectBody(project, lang) {
  return lang === "zh" ? project.bodyZh || project.body : project.body;
}

function projectCategory(project, lang) {
  const match = CATEGORIES.find((item) => item.id === project.category);
  if (match) return lang === "zh" ? match.zh : match.en;
  return project.tag || project.category || "";
}

function filteredProjects() {
  const query = searchQuery.trim().toLowerCase();
  return (projectsData && projectsData.projects ? projectsData.projects : []).filter((project) => {
    if (activeCategory !== "all" && project.category !== activeCategory) return false;
    if (!query) return true;
    const haystack = [
      project.title,
      project.titleZh,
      project.body,
      project.bodyZh,
      project.tag,
      project.category,
      projectCategory(project, "zh"),
      projectCategory(project, "en"),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });
}

function applyLanguage(lang) {
  const dict = copy[lang];
  root.dataset.lang = lang;
  root.lang = lang === "zh" ? "zh-CN" : "en";
  localStorage.setItem("lang", lang);
  document.title = dict.title;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dict[key]) node.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.getAttribute("data-i18n-placeholder");
    if (dict[key]) node.setAttribute("placeholder", dict[key]);
  });
  document.getElementById("lang-toggle").textContent = dict.langButton;
  applyTheme(currentTheme());
  renderPage();
}

function applyTheme(theme) {
  const dict = copy[currentLang()];
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  document.getElementById("theme-toggle").textContent = theme === "dark" ? dict.themeLight : dict.themeDark;
}

function renderCategories() {
  const row = document.getElementById("category-row");
  const dict = copy[currentLang()];
  const lang = currentLang();
  row.innerHTML = [`<button type="button" data-category="all">${dict.allCategories}</button>`]
    .concat(
      CATEGORIES.map((category) => {
        const label = lang === "zh" ? category.zh : category.en;
        return `<button type="button" data-category="${escapeHtml(category.id)}">${escapeHtml(label)}</button>`;
      })
    )
    .join("");
  row.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("is-active", button.getAttribute("data-category") === activeCategory);
    button.addEventListener("click", () => {
      activeCategory = button.getAttribute("data-category");
      renderPage();
    });
  });
}

function renderList() {
  const libraryNode = document.getElementById("project-library");
  const dict = copy[currentLang()];
  const lang = currentLang();
  const projects = filteredProjects();
  if (!projects.length) {
    libraryNode.innerHTML = `<p class="reading-lead">${dict.emptyResults}</p>`;
    return;
  }
  libraryNode.innerHTML = projects
    .map((project) => {
      const href = project.href || (project.id ? `handbook.html?id=${encodeURIComponent(project.id)}` : "projects.html");
      return `<a class="panel card project-card" href="${escapeHtml(href)}">
        <p class="tag">${escapeHtml(project.tag || projectCategory(project, lang))}</p>
        <h3>${escapeHtml(projectTitle(project, lang))}</h3>
        <p>${escapeHtml(projectBody(project, lang))}</p>
        <p class="project-open">${escapeHtml(dict.openHandbook)}</p>
      </a>`;
    })
    .join("");
}

function renderPage() {
  if (!projectsData) return;
  renderCategories();
  renderList();
}

function startField() {
  const canvas = document.getElementById("field");
  const ctx = canvas.getContext("2d");
  let particles = [];
  let width = 0;
  let height = 0;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(90, Math.floor((width * height) / 18000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));
  }

  function draw() {
    const light = currentTheme() === "light";
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = light ? "rgba(8, 70, 92, 0.55)" : "rgba(94, 231, 255, 0.8)";
    ctx.strokeStyle = light ? "rgba(8, 70, 92, 0.12)" : "rgba(94, 231, 255, 0.16)";
    particles.forEach((particle, i) => {
      if (!reduceMotion) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;
      }
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
      for (let j = i + 1; j < particles.length; j += 1) {
        const other = particles[j];
        const dist = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (dist < 120) {
          ctx.globalAlpha = 1 - dist / 120;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    });
    if (!reduceMotion) window.requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function startCursor() {
  if (!finePointer || reduceMotion) return;
  const cursor = document.querySelector(".cursor");
  document.body.classList.add("has-cursor");
  window.addEventListener("pointermove", (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
  });
}

document.getElementById("lang-toggle").addEventListener("click", () => {
  applyLanguage(currentLang() === "en" ? "zh" : "en");
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

document.getElementById("project-search").addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderPage();
});

applyLanguage(currentLang());
applyTheme(currentTheme());
startField();
startCursor();

fetch("projects.json?v=20261228h")
  .then((response) => response.json())
  .then((data) => {
    projectsData = data;
    renderPage();
  });
