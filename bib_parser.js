/**
 * bib_parser.js
 *
 * BibTeX パーサー + Publications セクション描画
 *
 * 依存: publications_data.js (BIB_SOURCES, PAPER_LINKS, HIGHLIGHT_AUTHORS)
 */

/* ============================================================
   BibTeX パーサー
   ============================================================ */

/**
 * BibTeX 文字列をパースしてオブジェクト配列に変換する。
 *
 * @param {string} bibtex - BibTeX 形式の文字列
 * @returns {Array<Object>} パース済み論文データの配列
 */
function parseBibTeX(bibtex) {
  const entries = [];

  // @type{key, ...} の形式を抽出
  const entryRegex = /@(\w+)\s*\{\s*([\w\d_:.-]+)\s*,\s*([\s\S]*?)\n\}/gm;
  let match;

  while ((match = entryRegex.exec(bibtex)) !== null) {
    const type = match[1].toLowerCase();
    const key = match[2];
    const body = match[3];

    const fields = parseFields(body);
    entries.push({ type, key, ...fields });
  }

  return entries;
}

/**
 * BibTeX エントリのフィールド部分をパースする。
 *
 * @param {string} body - @type{key, の後ろのフィールド文字列
 * @returns {Object} フィールド名: 値 のオブジェクト
 */
function parseFields(body) {
  const fields = {};
  // field = {value} または field = "value" の形式にマッチ
  const fieldRegex = /(\w+)\s*=\s*(?:\{([\s\S]*?)\}|"([\s\S]*?)")\s*(?=,\s*\w+\s*=|$)/gm;
  let m;

  while ((m = fieldRegex.exec(body)) !== null) {
    const key = m[1].toLowerCase().trim();
    // {} か "" どちらかにマッチ
    const value = (m[2] !== undefined ? m[2] : m[3])
      .replace(/\s+/g, " ")         // 連続空白を正規化
      .replace(/--/g, "–")          // BibTeX の -- を en-dash に
      .replace(/\\\s*&/g, "&amp;")  // \& を & に
      .trim();
    fields[key] = value;
  }

  return fields;
}

/* ============================================================
   著者名フォーマッタ
   ============================================================ */

/**
 * "Last, First and Last2, First2" 形式を "First Last, First2 Last2" に変換し、
 * 自分の名前を <strong> でハイライトする。
 *
 * @param {string} authorStr - BibTeX の author フィールド値
 * @returns {string} HTML文字列
 */
function formatAuthors(authorStr) {
  const authors = authorStr.split(/\s+and\s+/i).map((a) => {
    a = a.trim();
    // "Last, First" → "First Last"
    const commaIdx = a.indexOf(",");
    if (commaIdx > -1) {
      const last = a.slice(0, commaIdx).trim();
      const first = a.slice(commaIdx + 1).trim();
      a = `${first} ${last}`;
    }
    return a;
  });

  return authors
    .map((a) => {
      const isMe = HIGHLIGHT_AUTHORS.some((name) => {
        // "Last, First" か "First Last" どちらの形式でも照合
        const norm = name.includes(",")
          ? (() => {
              const [l, f] = name.split(",").map((s) => s.trim());
              return `${f} ${l}`;
            })()
          : name;
        return a.toLowerCase() === norm.toLowerCase();
      });
      return isMe ? `<strong class="author-me">${a}</strong>` : a;
    })
    .join(", ");
}

/* ============================================================
   ベニュー（会議名）を短縮表示する
   ============================================================ */

/**
 * booktitle から略称を推測して短く表示する。
 *
 * @param {Object} entry - パース済み論文エントリ
 * @returns {string} 表示用ベニュー文字列
 */
function formatVenue(entry) {
  const bt = entry.booktitle || entry.journal || "";
  const year = entry.year || "";
  const pages = entry.pages ? `, pp. ${entry.pages}` : "";

  // よく使われる会議の略称マッピング
  const VENUE_MAP = [
    [/IROS/i,     "IROS"],
    [/ICASSP/i,   "ICASSP"],
    [/Asian Conference on Computer Vision/i, "ACCV"],
    [/European Conference on Computer Vision/i, "ECCV"],
    [/BMVC/i,     "BMVC"],
    [/ICPRAM/i,   "ICPRAM"],
    [/CVPR/i,     "CVPR"],
    [/ICCV/i,     "ICCV"],
    [/NeurIPS/i,  "NeurIPS"],
    [/ICLR/i,     "ICLR"],
    [/ICML/i,     "ICML"],
    [/ACL/i,      "ACL"],
    [/EMNLP/i,    "EMNLP"],
    [/Interspeech/i, "Interspeech"],
    [/IJCAI/i,    "IJCAI"],
    [/AAAI/i,     "AAAI"],
  ];

  let short = bt;
  for (const [pattern, abbr] of VENUE_MAP) {
    if (pattern.test(bt)) {
      short = abbr;
      break;
    }
  }

  return `${short} ${year}${pages}`;
}

/* ============================================================
   論文カード HTML 生成
   ============================================================ */

/**
 * 論文エントリから HTML カード文字列を生成する。
 *
 * @param {Object} entry - パース済み論文エントリ
 * @returns {string} HTML 文字列
 */
function buildPubCard(entry) {
  const title = entry.title
    ? entry.title.replace(/[{}]/g, "").replace(/\.$/, "")
    : "(no title)";
  const authors = formatAuthors(entry.author || "");
  const venue = formatVenue(entry);
  const year = entry.year || "????";
  const links = PAPER_LINKS[entry.key] || {};

  const linkHtml = Object.entries(links)
    .map(([type, url]) => {
      const icons = {
        pdf:     { icon: "fa-file-pdf",    label: "PDF" },
        code:    { icon: "fa-github fab",  label: "Code" },
        doi:     { icon: "fa-link",        label: "DOI" },
        arxiv:   { icon: "fa-file-alt",    label: "arXiv" },
        poster:  { icon: "fa-image",       label: "Poster" },
        slide:   { icon: "fa-desktop",     label: "Slides" },
        video:   { icon: "fa-video",       label: "Video" },
      };
      const info = icons[type] || { icon: "fa-external-link-alt", label: type };
      const iconClass = info.icon.startsWith("fa-github")
        ? "fab fa-github"
        : `fas ${info.icon}`;
      return `<a href="${url}" target="_blank" rel="noopener" class="pub-link">
        <i class="${iconClass}"></i> ${info.label}
      </a>`;
    })
    .join("");

  return `
    <div class="pub-card card" data-key="${entry.key}">
      <div class="pub-year">${year}</div>
      <div class="pub-body">
        <h3 class="pub-title">${title}</h3>
        <p class="pub-authors">${authors}</p>
        <p class="pub-venue"><i class="fas fa-bookmark"></i> ${venue}</p>
        ${linkHtml ? `<div class="pub-links">${linkHtml}</div>` : ""}
      </div>
    </div>`;
}

/* ============================================================
   タブ切り替えUI
   ============================================================ */

function setupPubTabs() {
  const tabs = document.querySelectorAll(".pub-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderPubs(tab.dataset.category);
    });
  });
}

/* ============================================================
   Publications セクション描画
   ============================================================ */

/**
 * 指定カテゴリの論文一覧を描画する。
 *
 * @param {string} category - BIB_SOURCES のキー名
 */
function renderPubs(category) {
  const container = document.getElementById("pub-list");
  if (!container) return;

  const bib = BIB_SOURCES[category] || "";
  if (!bib.trim()) {
    container.innerHTML = `<p class="pub-empty" data-i18n="pub.empty">No publications in this category yet.</p>`;
    return;
  }

  const entries = parseBibTeX(bib);

  // 年の降順でソート
  entries.sort((a, b) => parseInt(b.year || 0) - parseInt(a.year || 0));

  container.innerHTML = entries.map(buildPubCard).join("");
}

/* ============================================================
   初期化
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  setupPubTabs();
  // デフォルト（最初のカテゴリ）を描画
  const firstTab = document.querySelector(".pub-tab");
  if (firstTab) {
    firstTab.classList.add("active");
    renderPubs(firstTab.dataset.category);
  }
});
