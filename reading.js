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
    readingLead: "Search and filter public books. Open a note to read it beside the book.",
    searchLabel: "Search",
    searchPlaceholder: "Title, author, or category",
    allCategories: "All",
    notesLink: "Reading notes",
    notesEmpty: "No public notes for this book yet.",
    bookProgress: "Progress",
    bookTime: "Time on this book",
    statusReading: "Reading",
    statusFinished: "Finished",
    backToList: "Back to list",
    emptyResults: "No books match this search.",
    footerNote: "Public notes only. No private files on this site.",
    themeLight: "Light",
    themeDark: "Dark",
    langButton: "中文",
    title: "Reading · Yanzi (Evelyn) Yao",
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
    readingLead: "可以搜索和按分类查找公开书籍。点开读书笔记后，左边是书的信息，右边是笔记。",
    searchLabel: "搜索",
    searchPlaceholder: "书名、作者或分类",
    allCategories: "全部",
    notesLink: "读书笔记",
    notesEmpty: "这本书还没有公开笔记。",
    bookProgress: "进度",
    bookTime: "本书阅读",
    statusReading: "在读",
    statusFinished: "读完",
    backToList: "返回书单",
    emptyResults: "没有符合条件的书。",
    footerNote: "这里只放可以公开的内容。",
    themeLight: "浅色",
    themeDark: "深色",
    langButton: "EN",
    title: "阅读 · 姚彦孜（Evelyn）",
  },
};

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const CATEGORIES = [
  { id: "金融与投资", zh: "金融与投资", en: "Finance & Investing" },
  { id: "历史", zh: "历史", en: "History" },
  { id: "政治", zh: "政治", en: "Politics" },
  { id: "科技", zh: "科技", en: "Technology" },
];

let booksData = null;
let activeCategory = "all";
let searchQuery = "";
let openBookId = new URLSearchParams(window.location.search).get("book");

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

function formatDuration(seconds, lang) {
  const total = Math.max(0, Math.round(Number(seconds) || 0));
  if (total > 0 && total < 60) return lang === "zh" ? "不到 1 分钟" : "< 1 min";
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  if (lang === "zh") return `${hours} 小时 ${minutes} 分钟`;
  return `${hours}h ${minutes}m`;
}

function publicBooks() {
  return (booksData && booksData.books ? booksData.books : []).filter((book) => book.public);
}

function bookTitle(book, lang) {
  return lang === "zh" ? book.title : book.titleEn || book.title;
}

function bookAuthor(book, lang) {
  return lang === "zh" ? book.author : book.authorEn || book.author;
}

function bookCategory(book, lang) {
  const match = CATEGORIES.find((item) => item.id === book.category);
  if (match) return lang === "zh" ? match.zh : match.en;
  return lang === "zh" ? book.category : book.categoryEn || book.category;
}

function filteredBooks() {
  const lang = currentLang();
  const query = searchQuery.trim().toLowerCase();
  return publicBooks().filter((book) => {
    const category = book.category || "";
    if (activeCategory !== "all" && category !== activeCategory) return false;
    if (!query) return true;
    const haystack = [book.title, book.titleEn, book.author, book.authorEn, book.category, book.categoryEn, bookCategory(book, "zh"), bookCategory(book, "en"), book.fullTitle]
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
  const libraryNode = document.getElementById("library");
  const dict = copy[currentLang()];
  const lang = currentLang();
  const books = filteredBooks();
  if (!books.length) {
    libraryNode.innerHTML = `<p class="reading-lead">${dict.emptyResults}</p>`;
    return;
  }
  libraryNode.innerHTML = books
    .map((book) => {
      const title = bookTitle(book, lang);
      return `<article class="library-card">
        <img src="${escapeHtml(book.cover)}" alt="${escapeHtml(title)}" />
        <div>
          <h3>${escapeHtml(title)}</h3>
          <p>${escapeHtml(bookAuthor(book, lang))}</p>
          <p>${escapeHtml(bookCategory(book, lang) || "")}</p>
          <p>${book.status === "finished" ? dict.statusFinished : dict.statusReading} · ${dict.bookProgress} ${book.progress || 0}%</p>
          <p>${dict.bookTime} ${formatDuration(book.readingTimeSec, lang)}</p>
          <a class="notes-link" href="reading.html?book=${encodeURIComponent(book.wereadId)}">${dict.notesLink}</a>
        </div>
      </article>`;
    })
    .join("");
  libraryNode.querySelectorAll(".notes-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openBook(new URL(link.href).searchParams.get("book"));
    });
  });
}

function renderReader(book) {
  const dict = copy[currentLang()];
  const lang = currentLang();
  const title = bookTitle(book, lang);
  const notes = (book.notes || []).map((note) => `<p class="note-item">${escapeHtml(note)}</p>`).join("");
  document.getElementById("reader-book").innerHTML = `
    <img src="${escapeHtml(book.cover)}" alt="${escapeHtml(title)}" />
    <h3>${escapeHtml(title)}</h3>
    <p>${escapeHtml(book.fullTitle || title)}</p>
    <p>${escapeHtml(bookAuthor(book, lang))}</p>
    <p>${escapeHtml(bookCategory(book, lang) || "")}</p>
    <p>${book.status === "finished" ? dict.statusFinished : dict.statusReading} · ${dict.bookProgress} ${book.progress || 0}%</p>
    <p>${dict.bookTime} ${formatDuration(book.readingTimeSec, lang)}</p>
  `;
  document.getElementById("reader-notes").innerHTML = `
    <h3>${dict.notesLink}</h3>
    ${notes || `<p>${dict.notesEmpty}</p>`}
  `;
}

function openBook(bookId) {
  const book = publicBooks().find((item) => item.wereadId === bookId);
  if (!book) return;
  openBookId = bookId;
  history.replaceState(null, "", `reading.html?book=${encodeURIComponent(bookId)}`);
  renderPage();
}

function closeBook() {
  openBookId = null;
  history.replaceState(null, "", "reading.html");
  renderPage();
}

function renderPage() {
  if (!booksData) return;
  renderCategories();
  const layout = document.getElementById("reader-layout");
  const library = document.getElementById("library");
  const toolbar = document.querySelector(".library-toolbar");
  const lead = document.querySelector(".reading-lead");
  const book = openBookId ? publicBooks().find((item) => item.wereadId === openBookId) : null;
  if (book) {
    library.hidden = true;
    toolbar.hidden = true;
    if (lead) lead.hidden = true;
    layout.hidden = false;
    renderReader(book);
    return;
  }
  library.hidden = false;
  toolbar.hidden = false;
  if (lead) lead.hidden = false;
  layout.hidden = true;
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

document.getElementById("book-search").addEventListener("input", (event) => {
  searchQuery = event.target.value;
  renderPage();
});

document.getElementById("reader-back").addEventListener("click", closeBook);

applyLanguage(currentLang());
applyTheme(currentTheme());
startField();
startCursor();

fetch("books.json?v=202701011216")
  .then((response) => response.json())
  .then((data) => {
    booksData = data;
    renderPage();
  });
