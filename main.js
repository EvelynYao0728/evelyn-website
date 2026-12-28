const copy = {
  en: {
    skip: "Skip to content",
    brand: "Yanzi (Evelyn) Yao",
    navAbout: "About",
    navExperience: "Experience",
    navProjects: "Projects",
    navContact: "Contact",
    kicker: "Singapore · Equity Long Short Risk Management",
    heroLine: "AI Risk Analyst",
    lede: "Hi, I am Evelyn Yao from China. I am currently a risk analyst at the Dymon Asia Singapore office. I hold a B.Eng. from Tsinghua University in Industrial Engineering, and I am pursuing a Master of Finance in financial engineering at the Shanghai Advanced Institute of Finance. Born in 2004, I like trying new things and exploring frontier applications of large language models. I also work to do my best in my field. Concentration makes perfect. I enjoy meditation and reading.",
    ctaContact: "Contact",
    eduTitle: "Education",
    eduSaif: "Shanghai Advanced Institute of Finance, Shanghai Jiao Tong University. Master of Finance, financial engineering. Expected June 2027.",
    eduThu: "Tsinghua University. B.Eng. in Industrial Engineering and Management Science, 2021–2025. Exchange at KTH Royal Institute of Technology, EECS.",
    nowTitle: "Now",
    nowBody: "Dymon Asia, equity long/short risk. Work files stay in the company environment. This site only holds a public introduction.",
    nowTools: "I work with Python, SQL, Linux, and language models. Languages: Mandarin and English.",
    present: "Present",
    dymonRole: "Singapore · Equity Long Short Risk Management",
    dymonBody: "Research and risk work for an equity long/short strategy. Public detail stays high level while the resume is updated.",
    turingName: "Turing Private Fund Management",
    turingRole: "Shanghai · Factor research intern",
    turingBody: "Built an LLM multi-agent module that traces supply-chain events into downstream fundamentals, looking for changes before sell-side revisions and price moves.",
    towerRole: "Shanghai · U.S. equity cross-sectional multi-factor research",
    towerBody: "Built a cross-sectional stock-selection study on S&P 500 TAQ data, including minute-frequency factors and a multi-agent factor-mining loop.",
    p1Title: "Equity risk analytics",
    p1Body: "A dashboard that brings portfolio risk metrics into one view, including factor contribution, idiosyncratic risk, and historical analysis.",
    p2Title: "Price-anomaly monitor",
    p2Body: "A watchlist scanner that flags unusual moves, attributes them, and can send a daily report.",
    p3Title: "Automated factor mining",
    p3Body: "A multi-agent loop for hypothesis, formula, code, and backtest on U.S. equity order-book data.",
    p4Title: "Supply-chain event tracing",
    p4Body: "An event-driven research tool that follows upstream shocks into company fundamentals.",
    contactLead: "For a public conversation, email is the fastest path.",
    emailLabel: "Email",
    footerNote: "Public notes only. No private files on this site.",
    themeLight: "Light",
    themeDark: "Dark",
    langButton: "中文",
    title: "Yanzi (Evelyn) Yao",
    description: "Yanzi (Evelyn) Yao. AI risk analyst at Dymon Asia Singapore. Tsinghua industrial engineering, SAIF Master of Finance.",
  },
  zh: {
    skip: "跳到正文",
    brand: "姚彦孜（Evelyn）",
    navAbout: "关于",
    navExperience: "经历",
    navProjects: "项目",
    navContact: "联系",
    kicker: "新加坡 · 股票多空风险管理",
    heroLine: "AI 风险分析师",
    lede: "你好，我是来自中国的 Evelyn Yao。目前在 Dymon Asia 新加坡办公室担任风险分析师。我本科毕业于清华大学工业工程系，现于上海高级金融学院攻读金融硕士，方向是金融工程。我出生于 2004 年。作为 00 后，我愿意尝试新事物，也积极探索大模型的前沿应用；同时，我也希望在自己的专业领域做到最好。专注，才能把事情做好。我喜欢冥想，也喜欢阅读。",
    ctaContact: "联系我",
    eduTitle: "教育",
    eduSaif: "上海交通大学上海高级金融学院，金融硕士，金融工程方向，预计 2027 年 6 月毕业。",
    eduThu: "清华大学，工业工程与管理科学，工学学士，2021 至 2025。交换于瑞典皇家理工学院电子工程与计算机系。",
    nowTitle: "现在",
    nowBody: "Dymon Asia，股票多空风险。工作材料留在公司环境里，这里只放可以公开的个人介绍。",
    nowTools: "平时用 Python、SQL、Linux 和语言模型做数据和模型相关的事情。语言是中文和英语。",
    present: "至今",
    dymonRole: "新加坡 · 股票多空风险管理",
    dymonBody: "股票多空策略相关研究与风险工作。公开简历仍在更新，细节先保持在可公开的层面。",
    turingName: "图灵私募基金管理有限公司",
    turingRole: "上海 · 策略研究实习",
    turingBody: "搭建大模型多智能体模块，沿供应链追踪事件对下游基本面的传导，寻找卖方修正和价格反应之前的变化。",
    towerRole: "上海 · 美股截面多因子研究",
    towerBody: "基于标普 500 的 TAQ 数据做截面选股研究，包括分钟频因子，以及一套多智能体因子挖掘流程。",
    p1Title: "股票风险分析",
    p1Body: "把组合风险指标放进同一视图，包括因子贡献、特质风险和历史分析。",
    p2Title: "价格异动监控",
    p2Body: "扫描关注池中的异常波动，做归因，并支持每日报告。",
    p3Title: "自动化因子挖掘",
    p3Body: "在美股订单簿数据上，用多智能体完成假设、公式、代码和回测。",
    p4Title: "供应链事件追踪",
    p4Body: "事件驱动的研究工具，追踪上游冲击如何传到公司基本面。",
    contactLead: "公开交流请直接发邮件。",
    emailLabel: "邮件",
    footerNote: "这里只放可以公开的内容。",
    themeLight: "浅色",
    themeDark: "深色",
    langButton: "EN",
    title: "姚彦孜（Evelyn）· Yanzi Yao",
    description: "姚彦孜（Evelyn）的个人网站。现于 Dymon Asia 新加坡办公室担任风险分析师。",
  },
};

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

function currentLang() {
  return root.dataset.lang === "zh" ? "zh" : "en";
}

function currentTheme() {
  return root.dataset.theme === "light" ? "light" : "dark";
}

function applyLanguage(lang) {
  const dict = copy[lang];
  root.dataset.lang = lang;
  root.lang = lang === "zh" ? "zh-CN" : "en";
  localStorage.setItem("lang", lang);
  document.title = dict.title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", dict.description);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dict[key]) node.textContent = dict[key];
  });
  document.getElementById("lang-toggle").textContent = dict.langButton;
  document.querySelector("[data-hud-lang]").textContent = lang.toUpperCase();
  applyTheme(currentTheme());
}

function applyTheme(theme) {
  const dict = copy[currentLang()];
  root.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  document.getElementById("theme-toggle").textContent = theme === "dark" ? dict.themeLight : dict.themeDark;
  document.querySelector("[data-hud-theme]").textContent = theme.toUpperCase();
}

function scramble(node) {
  if (reduceMotion) return;
  const finalText = node.textContent;
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%/";
  let frame = 0;
  const timer = window.setInterval(() => {
    node.textContent = finalText
      .split("")
      .map((char, index) => {
        if (char === " ") return " ";
        if (index < frame / 2) return finalText[index];
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      })
      .join("");
    frame += 1;
    if (frame > finalText.length * 2) {
      window.clearInterval(timer);
      node.textContent = finalText;
    }
  }, 36);
}

function startClock() {
  const clock = document.getElementById("hud-clock");
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
  };
  tick();
  window.setInterval(tick, 1000);
}

function startField() {
  const canvas = document.getElementById("field");
  const ctx = canvas.getContext("2d");
  const pointer = { x: 0, y: 0, active: false };
  let particles = [];
  let width = 0;
  let height = 0;
  let raf = 0;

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
        if (pointer.active) {
          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 160) {
            particle.x -= (dx / dist) * 0.4;
            particle.y -= (dy / dist) * 0.4;
          }
        }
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

    if (!reduceMotion) raf = window.requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.cancelAnimationFrame(raf);
    else if (!reduceMotion) draw();
  });
}

function startReveal() {
  const items = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    },
    { threshold: 0.16 }
  );
  items.forEach((item) => observer.observe(item));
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
startClock();
startField();
startReveal();
startCursor();
document.querySelectorAll("[data-scramble]").forEach(scramble);
