/**
 * 自己紹介ページ スクリプト
 * ・言語自動検出（Intl.DateTimeFormat タイムゾーン / navigator.language）
 * ・手動切り替えボタン対応
 * ・スクロールアニメーション（IntersectionObserver）
 * ・モバイルナビメニュー
 */

// ============================================================
// TRANSLATIONS
// ============================================================
const TRANSLATIONS = {
  en: {
    "nav.name":            "Satoshi Kamiya",
    "nav.about":           "About",
    "nav.career":          "Career",
    "nav.publications":    "Publications",
    "nav.contact":         "Contact",

    "hero.greeting": "Hi, I'm",
    "hero.name": "Satoshi Kamiya",
    "hero.title":          "Researcher & Engineer",
    "hero.affil":          "Mitsubishi Electric · Hyogo, Japan",
    "hero.bio":            "I work on machine learning and computer vision. Passionate about turning research ideas into practical systems.",

    "career.title":        "Career & Education",
    "career.sub":          "My professional journey",

    "career.job1.period":  "2024 – Present",
    "career.job1.type":    "Work",
    "career.job1.title":   "Software Engineer / Researcher",
    "career.job1.org":     "Mitsubishi Electric, Hyogo",
    "career.job1.desc":    "Developing software using machine learning and computer vision.",

    "career.job2.period":  "2021 – 2023",
    "career.job2.type":    "Education",
    "career.job2.title":   "M.S. in Computer Science",
    "career.job2.org":     "Some University, Tokyo",
    "career.job2.desc":    'Thesis: "Large Language Models for Low-Resource Languages". GPA 3.9/4.0.',

    "career.job3.period":  "2017 – 2021",
    "career.job3.type":    "Education",
    "career.job3.title":   "B.Eng. in Information Engineering",
    "career.job3.org":     "Some University, Japan",
    "career.job3.desc":    "Graduated top of the class. Undergraduate research in speech recognition.",

    "pub.title":           "Publications",
    "pub.sub":             "Peer-reviewed papers & technical reports",
    "pub.tab.intl":        "International Conference",
    "pub.tab.domestic":    "Domestic Conference",
    "pub.empty":           "No publications in this category yet.",

    "contact.title":       "Contact",
    "contact.sub":         "Feel free to reach out!",
    "contact.email":       "Email",
    "contact.github":      "GitHub",

    "footer.copy":         "© 2025 Satoshi Kamiya. All rights reserved.",
  },

  ja: {
    "nav.name":            "神谷 聡",
    "nav.about":           "自己紹介",
    "nav.career":          "経歴",
    "nav.publications":    "論文",
    "nav.contact":         "連絡先",

    "hero.greeting": "こんにちは、",
    "hero.name": "神谷 聡",
    "hero.title":          "研究者 & エンジニア",
    "hero.affil":          "三菱電機 · 兵庫, 日本",
    "hero.bio":            "機械学習・画像認識に取り組んでいます。研究のアイデアを実用的なシステムに変えることに情熱を持っています。",

    "career.title":        "経歴・学歴",
    "career.sub":          "これまでの歩み",

    "career.job1.period":  "2024年 – 現在",
    "career.job1.type":    "職歴",
    "career.job1.title":   "ソフトウェアエンジニア / 研究者",
    "career.job1.org":     "三菱電機（兵庫）",
    "career.job1.desc":    "機械学習・画像認識を用いたソフトウェア開発",

    "career.job2.period":  "2022年 – 2024年",
    "career.job2.type":    "学歴",
    "career.job2.title":   "修士（理工学研究科）",
    "career.job2.org":     "名城大学大学院（愛知）",
    "career.job2.desc":    '修士論文：タンパク質分子の物体追跡',

    "career.job3.period":  "2018年 – 2022年",
    "career.job3.type":    "学歴",
    "career.job3.title":   "学士（理工学部）",
    "career.job3.org":     "名城大学（愛知）",
    "career.job3.desc":    "学部ではタンパク質分子の物体追跡の研究に従事。",

    "pub.title":           "論文・出版物",
    "pub.sub":             "査読付き論文・技術レポート",
    "pub.tab.intl":        "国際会議",
    "pub.tab.domestic":    "国内学会",
    "pub.empty":           "このカテゴリにはまだ論文がありません。",

    "contact.title":       "連絡先",
    "contact.sub":         "お気軽にご連絡ください！",
    "contact.email":       "メール",
    "contact.github":      "GitHub",

    "footer.copy":         "© 2025 神谷 聡. All rights reserved.",
  },
};

// ============================================================
// LANGUAGE DETECTION
// ============================================================

/**
 * タイムゾーン or navigator.language からロケールを判定して 'ja' or 'en' を返す。
 * 日本のタイムゾーン (Asia/Tokyo) か navigator.language が 'ja' で始まる場合は日本語。
 *
 * @returns {'ja'|'en'}
 */
function detectLanguage() {
  // 1. ローカルストレージに保存された設定を優先
  const saved = localStorage.getItem("lang");
  if (saved === "ja" || saved === "en") return saved;

  // 2. タイムゾーンで判定
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Tokyo") return "ja";
  } catch (_) { /* ignore */ }

  // 3. ブラウザ言語で判定
  const lang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
  if (lang.startsWith("ja")) return "ja";

  return "en";
}

// ============================================================
// APPLY TRANSLATIONS
// ============================================================

/**
 * 指定言語の翻訳をDOMに適用する。
 *
 * @param {'ja'|'en'} lang
 */
function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang];
  if (!dict) return;

  // data-i18n 属性を持つ全要素を更新
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  // <html lang> 属性の更新
  document.documentElement.lang = lang;

  // body クラスで日本語フォントを切り替え
  if (lang === "ja") {
    document.body.classList.add("lang-ja");
  } else {
    document.body.classList.remove("lang-ja");
  }

  // トグルボタンのラベルを更新（次の言語を表示）
  const labelEl = document.getElementById("langLabel");
  if (labelEl) labelEl.textContent = lang === "ja" ? "EN" : "JP";

  // ページタイトルも更新
  document.title =
    lang === "ja"
      ? "ポートフォリオ | 神谷 聡"
      : "Portfolio | Satoshi Kamiya";

  // 設定を保存
  localStorage.setItem("lang", lang);
}

// ============================================================
// LANG TOGGLE BUTTON
// ============================================================
function setupLangToggle() {
  const btn = document.getElementById("langToggle");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const current = localStorage.getItem("lang") || detectLanguage();
    const next = current === "ja" ? "en" : "ja";
    applyLanguage(next);
  });
}

// ============================================================
// SCROLL REVEAL ANIMATION (IntersectionObserver)
// ============================================================
function setupScrollReveal() {
  const targets = document.querySelectorAll(
    ".card, .timeline-item, .pub-card, .section-title, .section-sub, .tag"
  );

  targets.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => observer.observe(el));
}

// ============================================================
// MOBILE NAV MENU
// ============================================================
function setupMobileMenu() {
  const btn = document.getElementById("menuBtn");
  const links = document.querySelector(".nav-links");
  if (!btn || !links) return;

  btn.addEventListener("click", () => {
    links.classList.toggle("open");
  });

  // リンククリックでメニューを閉じる
  links.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => links.classList.remove("open"));
  });
}

// ============================================================
// HEADER SCROLL SHADOW
// ============================================================
function setupHeaderScroll() {
  const header = document.querySelector(".header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.style.boxShadow = "0 4px 30px rgba(0,0,0,0.5)";
    } else {
      header.style.boxShadow = "none";
    }
  }, { passive: true });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  const lang = detectLanguage();
  applyLanguage(lang);

  setupLangToggle();
  setupScrollReveal();
  setupMobileMenu();
  setupHeaderScroll();
});
