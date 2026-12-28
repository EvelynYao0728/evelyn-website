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
    backToProjects: "Back to projects",
    notesEmpty: "Notes will be added here.",
    missingHandbook: "This handbook is not available.",
    footerNote: "Public notes only. No private files on this site.",
    themeLight: "Light",
    themeDark: "Dark",
    langButton: "中文",
    titleSuffix: "Yanzi (Evelyn) Yao",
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
    backToProjects: "返回项目",
    notesEmpty: "笔记会陆续补在这里。",
    missingHandbook: "没有找到这本手册。",
    footerNote: "这里只放可以公开的内容。",
    themeLight: "浅色",
    themeDark: "深色",
    langButton: "EN",
    titleSuffix: "姚彦孜（Evelyn）",
  },
};

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

let handbookData = null;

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

function handbookId() {
  return new URLSearchParams(window.location.search).get("id") || "";
}

function currentHandbook() {
  const id = handbookId();
  return (handbookData && handbookData.handbooks ? handbookData.handbooks : []).find((item) => item.id === id) || null;
}

function handbookTitle(handbook, lang) {
  return lang === "zh" ? handbook.titleZh || handbook.title : handbook.title;
}

function handbookLead(handbook, lang) {
  return lang === "zh" ? handbook.leadZh || handbook.lead : handbook.lead;
}

function applyLanguage(lang) {
  const dict = copy[lang];
  root.dataset.lang = lang;
  root.lang = lang === "zh" ? "zh-CN" : "en";
  localStorage.setItem("lang", lang);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dict[key]) node.textContent = dict[key];
  });
  document.getElementById("lang-toggle").textContent = dict.langButton;
  applyTheme(currentTheme());
  renderHandbook();
}

function applyTheme(theme) {
  const dict = copy[currentLang()];
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  document.getElementById("theme-toggle").textContent = theme === "dark" ? dict.themeLight : dict.themeDark;
}

function renderHandbook() {
  const dict = copy[currentLang()];
  const lang = currentLang();
  const handbook = currentHandbook();
  const titleNode = document.getElementById("handbook-title");
  const leadNode = document.getElementById("handbook-lead");
  const notesNode = document.getElementById("handbook-notes");

  if (!handbook) {
    titleNode.textContent = dict.navProjects;
    leadNode.textContent = dict.missingHandbook;
    notesNode.innerHTML = "";
    document.title = `${dict.navProjects} · ${dict.titleSuffix}`;
    return;
  }

  const title = handbookTitle(handbook, lang);
  titleNode.textContent = title;
  leadNode.textContent = handbookLead(handbook, lang);
  document.title = `${title} · ${dict.titleSuffix}`;

  const sections = handbook.sections || [];
  if (!sections.length) {
    notesNode.innerHTML = `<p class="reading-lead">${dict.notesEmpty}</p>`;
    return;
  }

  notesNode.innerHTML = sections
    .map((section) => {
      const heading = lang === "zh" ? section.titleZh || section.title : section.title;
      const body = lang === "zh" ? section.bodyZh || section.body : section.body;
      return `<article class="panel handbook-note">
        <h3>${escapeHtml(heading || "")}</h3>
        <p>${escapeHtml(body || "")}</p>
      </article>`;
    })
    .join("");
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

applyLanguage(currentLang());
applyTheme(currentTheme());
startField();
startCursor();

fetch("handbooks.json?v=20261228h")
  .then((response) => response.json())
  .then((data) => {
    handbookData = data;
    renderHandbook();
  });
