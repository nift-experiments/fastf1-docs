(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const root = document.documentElement;
  // theme
  const savedTheme = localStorage.getItem("fastf1-docs-theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  const themeBtn = $("#theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", () => {
    const current = root.dataset.theme === "dark" ? "dark" : root.dataset.theme === "light" ? "light" : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("fastf1-docs-theme", next);
  });
  const navBtn = $("#nav-toggle");
  if (navBtn) navBtn.addEventListener("click", () => document.body.classList.toggle("nav-open"));

  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  let index = null;
  let loadPromise = null;
  function loadIndex() {
    if (index) return Promise.resolve(index);
    if (!loadPromise) loadPromise = fetch("/search/index.json").then((r) => r.json()).then((d) => (index = d));
    return loadPromise;
  }
  function search(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/);
    const scored = [];
    for (const entry of index || []) {
      const hay = `${entry.title} ${entry.section || ""} ${(entry.headings || []).join(" ")} ${entry.text || ""}`.toLowerCase();
      if (!tokens.every((t) => hay.includes(t))) continue;
      let score = 0;
      const title = entry.title.toLowerCase();
      if (title === q) score += 100;
      if (title.includes(q)) score += 40;
      for (const h of entry.headings || []) if (h.toLowerCase().includes(q)) score += 12;
      for (const t of tokens) { if (title.includes(t)) score += 8; if (hay.includes(t)) score += 1; }
      scored.push({ entry, score });
    }
    scored.sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));
    return scored.slice(0, 40).map((x) => x.entry);
  }
  function renderResults(container, statusEl, query) {
    if (!container) return;
    const rows = search(query);
    if (!query.trim()) {
      if (statusEl) statusEl.textContent = `Indexed ${(index || []).length} documentation pages. Type to search titles, headings and content.`;
      container.innerHTML = "";
      return;
    }
    if (statusEl) statusEl.textContent = `${rows.length} result${rows.length === 1 ? "" : "s"} for “${query.trim()}”`;
    container.innerHTML = rows.length ? rows.map((e) => `<a href="${esc(e.url)}"><span class="sr-title">${esc(e.title)}</span>${e.section ? `<span class="sr-section">${esc(e.section.replace("_", " "))}</span>` : ""}<p>${esc((e.text || "").slice(0, 180))}${(e.text || "").length > 180 ? "…" : ""}</p></a>`).join("") : `<p class="muted">No matching documentation pages.</p>`;
  }
  // modal search
  const dialog = $("#search-dialog");
  const input = $("#search-input");
  const results = $("#search-results");
  const statusEl = $("#search-status");
  async function openSearch() {
    if (!dialog) return;
    dialog.hidden = false;
    input?.focus();
    await loadIndex();
    renderResults(results, statusEl, input?.value || "");
  }
  function closeSearch() { if (dialog) dialog.hidden = true; }
  $("#search-open")?.addEventListener("click", openSearch);
  $("#search-close")?.addEventListener("click", closeSearch);
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) closeSearch(); });
  let timer;
  input?.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(() => { loadIndex().then(() => renderResults(results, statusEl, input.value)); }, 70);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) { e.preventDefault(); openSearch(); }
    if (e.key === "Escape") closeSearch();
  });
  // inline search page
  const pageInput = $("#page-search");
  if (pageInput) {
    const pageResults = $("#page-search-results");
    const pageStatus = $("#page-search-status");
    const params = new URLSearchParams(location.search);
    if (params.get("q")) pageInput.value = params.get("q");
    loadIndex().then(() => renderResults(pageResults, pageStatus, pageInput.value));
    pageInput.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => loadIndex().then(() => renderResults(pageResults, pageStatus, pageInput.value)), 70);
    });
  }
})();
