/* =====================================================================
   工作經驗筆記站 — 共用腳本 index.js（大改版）
   功能：① 可展開/收合章節  ② 程式碼「複製」按鈕  ③ 首頁即時搜尋
         ④ 圖片點擊放大(lightbox)  ⑤ 回頂端按鈕  ⑥ 進場淡入
   所有功能都「先偵測元素是否存在」才啟用，故同一支 JS 可用於首頁與各筆記頁。
   ===================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initSectionToggle();   // 章節展開/收合
  initCopyButtons();     // 程式碼複製鈕
  initSearch();          // 首頁搜尋（無搜尋框則略過）
  initLightbox();        // 圖片放大
  initBackToTop();       // 回頂端
  initReveal();          // 進場動畫
});

/* ---------- ① 章節展開/收合（點 h2 切換） ---------- */
function initSectionToggle() {
  const headers = document.querySelectorAll("section > h2");
  headers.forEach((header, i) => {
    const section = header.parentElement;
    let arrow = header.querySelector(".arrow");
    if (!arrow) {                       // 舊頁若沒放箭頭，自動補一個
      arrow = document.createElement("span");
      arrow.className = "arrow";
      arrow.textContent = "▶";
      header.prepend(arrow);
    }
    // 預設：第一個章節展開，其餘收合（可讀性較好）
    section.classList.add(i === 0 ? "expanded" : "collapsed");
    arrow.textContent = i === 0 ? "▼" : "▶";

    header.addEventListener("click", () => {
      const collapsed = section.classList.toggle("collapsed");
      section.classList.toggle("expanded", !collapsed);
      arrow.textContent = collapsed ? "▶" : "▼";
    });
  });
}

/* ---------- ② 程式碼「複製」按鈕 ---------- */
function initCopyButtons() {
  document.querySelectorAll("pre > code, pre").forEach(pre => {
    // 統一取得 <pre> 元素
    const preEl = pre.tagName === "PRE" ? pre : pre.parentElement;
    if (!preEl || preEl.dataset.copyReady) return;        // 避免重複處理
    const text = preEl.innerText.trim();
    if (!text) return;
    preEl.dataset.copyReady = "1";

    // 用 .code-wrap 包住 pre，按鈕放在 wrap（不被 pre 的捲動裁切）
    const wrap = document.createElement("div");
    wrap.className = "code-wrap";
    preEl.parentNode.insertBefore(wrap, preEl);
    wrap.appendChild(preEl);

    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "複製";
    btn.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(preEl.innerText); }
      catch { /* 某些環境無剪貼簿權限，忽略 */ }
      btn.classList.add("copied");
      btn.textContent = "已複製！";
      setTimeout(() => { btn.classList.remove("copied"); btn.textContent = "複製"; }, 1600);
    });
    wrap.appendChild(btn);
  });
}

/* ---------- ③ 首頁即時搜尋（過濾卡片 / 清單） ---------- */
function initSearch() {
  const box = document.getElementById("searchBox");
  if (!box) return;                                       // 非首頁就跳過
  const cards = Array.from(document.querySelectorAll("[data-search]"));
  const empty = document.getElementById("searchEmpty");
  const cats = Array.from(document.querySelectorAll("[data-cat-block]"));

  box.addEventListener("input", () => {
    const q = box.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(el => {
      const hit = !q || el.getAttribute("data-search").toLowerCase().includes(q);
      el.style.display = hit ? "" : "none";
      if (hit) shown++;
    });
    // 整個分類若無命中卡片就一起隱藏標題
    cats.forEach(block => {
      const any = block.querySelector("[data-search]:not([style*='display: none'])");
      block.style.display = any ? "" : "none";
    });
    if (empty) empty.style.display = shown ? "none" : "block";
  });
}

/* ---------- ④ 圖片點擊放大（lightbox） ---------- */
function initLightbox() {
  const imgs = document.querySelectorAll("figure.shot img, img.note-img");
  if (!imgs.length) return;
  let box = document.querySelector(".lightbox");
  if (!box) {                                             // 動態建立遮罩
    box = document.createElement("div");
    box.className = "lightbox";
    box.innerHTML = '<img alt="放大圖">';
    document.body.appendChild(box);
    box.addEventListener("click", () => box.classList.remove("open"));
  }
  const big = box.querySelector("img");
  imgs.forEach(img => img.addEventListener("click", () => {
    big.src = img.currentSrc || img.src;
    box.classList.add("open");
  }));
  document.addEventListener("keydown", e => { if (e.key === "Escape") box.classList.remove("open"); });
}

/* ---------- ⑤ 回頂端按鈕 ---------- */
function initBackToTop() {
  let btn = document.getElementById("toTop");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "toTop"; btn.type = "button"; btn.title = "回頂端"; btn.textContent = "↑";
    document.body.appendChild(btn);
  }
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 320);
  }, { passive: true });
}

/* ---------- ⑥ 進場淡入（為主要區塊加 .reveal） ---------- */
function initReveal() {
  // 首頁卡片(.card)、分類區(.catsec)、舊卡片與章節都做進場淡入
  document.querySelectorAll(".card, .catsec, .note-card, section, .term-card, figure.shot").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.animationDelay = Math.min(i * 40, 400) + "ms";
  });
}
