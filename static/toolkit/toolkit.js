/* The BlackCat · Workshop Toolkit (static/toolkit/toolkit.js)
   Shared top bar, tool switcher (⌘K / Ctrl+K), prev/next in category,
   related tools footer, recently-used tracking, and bc-theme sync. */
(() => {
  "use strict";
  const root = document.documentElement;
  const darkMQ = window.matchMedia("(prefers-color-scheme: dark)");

  /* ---- 1 · Theme sync (bc-theme) -------------------------------------- */
  const getSavedTheme = () => {
    try { return localStorage.getItem("bc-theme"); } catch (_) { return null; }
  };
  const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : darkMQ.matches);
  const applyTheme = (t) => {
    if (t === "light" || t === "dark") {
      root.dataset.theme = t;
      root.classList.toggle("dark", t === "dark");
    }
  };
  const savedTheme = getSavedTheme();
  if (savedTheme) applyTheme(savedTheme);

  /* ---- 2 · Resolve paths & current tool ------------------------------- */
  const scriptEl = document.currentScript || document.querySelector("script[data-tool]");
  const toolId = (scriptEl && scriptEl.dataset.tool) || location.pathname.replace(/\/+$/, "").split("/").pop();
  if (toolId) root.dataset.tool = toolId;

  const srcUrl = scriptEl && scriptEl.src ? new URL(scriptEl.src, location.href) : new URL("../toolkit/toolkit.js", location.href);
  const siteRoot = new URL("../", srcUrl).pathname; // e.g. "/TheBlackCat/" or "/"
  const registryUrl = new URL("./registry.json", srcUrl).href;
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent || "");
  const resolveUrl = (u) => (!u ? siteRoot : /^https?:\/\//i.test(u) ? u : siteRoot + u.replace(/^\/+/, ""));

  /* ---- 3 · Record recently used (bc:recent-tools) --------------------- */
  const RECENT_KEY = "bc:recent-tools";
  const getRecent = () => {
    try {
      const arr = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      return Array.isArray(arr) ? arr.filter((x) => typeof x === "string") : [];
    } catch (_) { return []; }
  };
  const recordRecent = (id) => {
    if (!id) return;
    try {
      const next = [id, ...getRecent().filter((x) => x !== id)].slice(0, 8);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch (_) {}
  };
  recordRecent(toolId);

  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---- 3b · Public helpers for tools (window.TK) ----------------------
     toolkit.js is deferred, so tool scripts that need TK at start-up should
     run on DOMContentLoaded (deferred scripts finish before it fires). */
  const TK = (window.TK = window.TK || {});
  TK.tool = toolId;
  TK.esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  TK.debounce = (fn, ms = 150) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
  TK.bytes = (n) => {
    if (!isFinite(n)) return "–";
    const u = ["B", "KB", "MB", "GB"]; let i = 0; let v = Math.abs(n);
    while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
    return (n < 0 ? "-" : "") + (i ? v.toFixed(v < 10 ? 2 : 1) : v) + " " + u[i];
  };

  /* Toasts: one polite live region shared by every tool. */
  let toastHost = null;
  TK.toast = (msg, opts = {}) => {
    if (!document.body) return;
    if (!toastHost) {
      toastHost = document.createElement("div");
      toastHost.className = "tk-toasts";
      toastHost.setAttribute("role", "status");
      toastHost.setAttribute("aria-live", "polite");
      document.body.appendChild(toastHost);
    }
    const el = document.createElement("div");
    el.className = "tk-toast" + (opts.tone ? " tk-toast--" + opts.tone : "");
    el.textContent = msg;
    toastHost.appendChild(el);
    while (toastHost.children.length > 3) toastHost.firstChild.remove();
    setTimeout(() => { el.classList.add("is-leaving"); setTimeout(() => el.remove(), 220); }, opts.ms || 1800);
  };

  /* Clipboard: every copy in every tool gets the same confirmation. */
  let quietCopy = false;
  const clip = navigator.clipboard;
  if (clip && clip.writeText && !clip.__tk) {
    const orig = clip.writeText.bind(clip);
    clip.writeText = (text) => orig(text).then(
      (r) => { if (!quietCopy) TK.toast("Copied to clipboard"); return r; },
      (e) => { if (!quietCopy) TK.toast("Copy failed: the browser blocked clipboard access", { tone: "err", ms: 3200 }); throw e; }
    );
    clip.__tk = true;
  }
  const flash = (btn, label) => {
    if (!btn) return;
    if (!btn.dataset.tkLabel) btn.dataset.tkLabel = btn.innerHTML;
    btn.classList.add("is-done");
    btn.textContent = label;
    clearTimeout(btn.__tkT);
    btn.__tkT = setTimeout(() => { btn.innerHTML = btn.dataset.tkLabel; btn.classList.remove("is-done"); delete btn.dataset.tkLabel; }, 1300);
  };
  TK.copy = async (text, btn, what) => {
    text = String(text ?? "");
    if (!text) { TK.toast("Nothing to copy yet", { tone: "warn" }); return false; }
    quietCopy = true;
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const ta = Object.assign(document.createElement("textarea"), { value: text });
        ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
        document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
      }
      flash(btn, "Copied");
      TK.toast(what ? `Copied ${what}` : "Copied to clipboard");
      return true;
    } catch (_) {
      TK.toast("Copy failed: the browser blocked clipboard access", { tone: "err", ms: 3200 });
      return false;
    } finally { quietCopy = false; }
  };

  /* Downloads: confirm every file a tool hands over. */
  let quietDl = false;
  const aClick = HTMLAnchorElement.prototype.click;
  if (!aClick.__tk) {
    HTMLAnchorElement.prototype.click = function () {
      if (this.hasAttribute("download") && !quietDl) TK.toast("Downloading " + (this.getAttribute("download") || "file"));
      return aClick.apply(this, arguments);
    };
    HTMLAnchorElement.prototype.click.__tk = true;
  }
  TK.download = (name, data, type = "text/plain;charset=utf-8") => {
    const blob = data instanceof Blob ? data : new Blob([data], { type });
    const url = URL.createObjectURL(blob);
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.appendChild(a);
    quietDl = true; a.click(); quietDl = false;
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    TK.toast(`Downloaded ${name}`);
  };

  /* Per-tool persistence (localStorage, JSON, namespaced). */
  TK.store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(`bc:t:${toolId}:${key}`); return v == null ? fallback : JSON.parse(v); } catch (_) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(`bc:t:${toolId}:${key}`, JSON.stringify(value)); } catch (_) {}
    },
    del(key) { try { localStorage.removeItem(`bc:t:${toolId}:${key}`); } catch (_) {} },
  };

  /* Segmented control / tabs: buttons with data-value inside .tk-seg.
     With a scope, toggles [data-panel="<value>"] elements inside it. */
  TK.seg = (seg, opts = {}) => {
    if (typeof seg === "string") seg = document.querySelector(seg);
    if (!seg) return null;
    const btns = () => Array.from(seg.querySelectorAll(":scope > button"));
    const scope = opts.panels === true ? document : opts.panels || null;
    const set = (value, emit = true) => {
      btns().forEach((b) => {
        const on = b.dataset.value === String(value);
        b.setAttribute("aria-pressed", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      if (scope) scope.querySelectorAll("[data-panel]").forEach((p) => {
        if (p.closest(".tk-seg") !== seg && (!opts.group || p.dataset.group === opts.group)) p.hidden = p.dataset.panel !== String(value);
      });
      if (opts.key) TK.store.set(opts.key, value);
      if (emit && opts.onChange) opts.onChange(String(value));
    };
    seg.addEventListener("click", (e) => { const b = e.target.closest("button[data-value]"); if (b && seg.contains(b)) set(b.dataset.value); });
    seg.addEventListener("keydown", (e) => {
      if (!/^Arrow(Left|Right|Up|Down)$|^Home$|^End$/.test(e.key)) return;
      const list = btns(); const i = list.indexOf(document.activeElement); if (i < 0) return;
      e.preventDefault();
      const n = e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : (i + (/Right|Down/.test(e.key) ? 1 : -1) + list.length) % list.length;
      list[n].focus(); set(list[n].dataset.value);
    });
    const initial = (opts.key && TK.store.get(opts.key)) || opts.value || (btns().find((b) => b.getAttribute("aria-pressed") === "true") || btns()[0] || {}).dataset?.value;
    if (initial != null && btns().some((b) => b.dataset.value === String(initial))) set(initial, opts.emitInitial !== false);
    return { set, get: () => (btns().find((b) => b.getAttribute("aria-pressed") === "true") || {}).dataset?.value };
  };

  /* Drop zone: click / Enter / drag / paste → onFiles(File[]). */
  TK.drop = (zone, opts = {}) => {
    if (typeof zone === "string") zone = document.querySelector(zone);
    if (!zone) return;
    const input = Object.assign(document.createElement("input"), { type: "file", hidden: true, multiple: !!opts.multiple });
    if (opts.accept) input.accept = opts.accept;
    zone.after(input);
    if (!zone.hasAttribute("tabindex")) zone.tabIndex = 0;
    if (!zone.hasAttribute("role")) zone.setAttribute("role", "button");
    const ok = (f) => !opts.accept || opts.accept.split(",").some((a) => { a = a.trim(); return a.endsWith("/*") ? f.type.startsWith(a.slice(0, -1)) : a.startsWith(".") ? f.name.toLowerCase().endsWith(a) : f.type === a; });
    const take = (list) => {
      const files = Array.from(list || []).filter(ok);
      if (!files.length) { if (list && list.length) TK.toast("That file type isn't supported here", { tone: "warn" }); return; }
      opts.onFiles(opts.multiple ? files : [files[0]]);
    };
    zone.addEventListener("click", (e) => { if (!e.target.closest("button, a, input, textarea, select")) input.click(); });
    zone.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target === zone) { e.preventDefault(); input.click(); } });
    input.addEventListener("change", () => { take(input.files); input.value = ""; });
    let depth = 0;
    zone.addEventListener("dragenter", (e) => { e.preventDefault(); depth++; zone.classList.add("is-over"); });
    zone.addEventListener("dragover", (e) => { e.preventDefault(); });
    zone.addEventListener("dragleave", () => { if (--depth <= 0) { depth = 0; zone.classList.remove("is-over"); } });
    zone.addEventListener("drop", (e) => { e.preventDefault(); depth = 0; zone.classList.remove("is-over"); take(e.dataTransfer.files); });
    if (opts.paste) document.addEventListener("paste", (e) => {
      if (e.target.closest && e.target.closest("input, textarea, [contenteditable]")) return;
      const files = Array.from(e.clipboardData?.files || []); if (files.length) { e.preventDefault(); take(files); }
    });
    return { open: () => input.click() };
  };

  /* Keyboard shortcuts: registered combos show up in the "?" sheet. */
  const keyReg = [];
  const MOD = isMac ? "⌘" : "Ctrl";
  const prettyKey = (k) => k.split("+").map((p) => ({ mod: MOD, shift: "⇧", alt: isMac ? "⌥" : "Alt", enter: "↵", esc: "Esc", arrowup: "↑", arrowdown: "↓" }[p] || (p.length === 1 ? p.toUpperCase() : p)));
  const match = (e, combo) => {
    const parts = combo.toLowerCase().split("+"); const key = parts.pop();
    const want = { mod: parts.includes("mod"), shift: parts.includes("shift"), alt: parts.includes("alt") };
    if ((e.metaKey || e.ctrlKey) !== want.mod || e.altKey !== want.alt) return false;
    if (key.length === 1 && !/[a-z0-9]/.test(key)) return e.key === key; // symbols like "?" carry their own shift
    if (e.shiftKey !== want.shift) return false;
    return e.key.toLowerCase() === key;
  };
  TK.key = (combo, label, handler, opts = {}) => { keyReg.push({ combo, label, handler, group: opts.group || "This tool", field: opts.inFields ?? combo.includes("mod") }); };
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.isComposing) return;
    const t = e.target; const inField = t && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable);
    for (const k of keyReg) {
      if ((!inField || k.field) && match(e, k.combo)) { e.preventDefault(); k.handler(e); return; }
    }
    if (!inField && e.key === "?" && !e.metaKey && !e.ctrlKey) { e.preventDefault(); TK.showKeys(); }
  });
  TK.showKeys = () => {
    let dlg = document.getElementById("tk-keys");
    if (!dlg) { dlg = document.createElement("dialog"); dlg.id = "tk-keys"; dlg.className = "tk-keys"; dlg.setAttribute("aria-labelledby", "tk-keys-h"); document.body.appendChild(dlg); dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); }
    const kbd = (c) => prettyKey(c).map((p) => `<kbd class="tk-kbd">${TK.esc(p)}</kbd>`).join("");
    const groups = {};
    keyReg.forEach((k) => (groups[k.group] = groups[k.group] || []).push(k));
    const base = [{ combo: "mod+k", label: "Switch to another tool" }, { combo: "?", label: "Show this sheet" }, { combo: "esc", label: "Close a dialog" }];
    dlg.innerHTML = `<div class="tk-keys__head"><h2 id="tk-keys-h">Keyboard shortcuts</h2><button type="button" class="tk-btn tk-btn--sm tk-btn--ghost" data-close>Close</button></div>
      <dl class="tk-keys__list">${Object.entries(groups).map(([g, ks]) => `<div class="tk-keys__group">${TK.esc(g)}</div>` + ks.map((k) => `<dt>${TK.esc(k.label)}</dt><dd>${kbd(k.combo)}</dd>`).join("")).join("")}
      <div class="tk-keys__group">Workshop</div>${base.map((k) => `<dt>${k.label}</dt><dd>${kbd(k.combo)}</dd>`).join("")}</dl>`;
    dlg.querySelector("[data-close]").addEventListener("click", () => dlg.close());
    if (!dlg.open) dlg.showModal();
  };

  /* Declarative copy buttons: <button data-tk-copy="#output">Copy</button> */
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-tk-copy]");
    if (!b) return;
    const src = document.querySelector(b.dataset.tkCopy);
    if (src) TK.copy("value" in src && src.tagName !== "BUTTON" ? src.value : src.textContent, b, b.dataset.tkWhat);
  });

  const CAT_SVG = '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect x="1" y="1" width="30" height="30" rx="8" fill="var(--tk-paper-3)" stroke="var(--tk-rule-2)" stroke-width="1"/><path d="M6.5 5.5 12 9.6q4-1.2 8 0l5.5-4.1.9 8.3q1.6 2.4 1.6 5.2C28 25 22.5 28 16 28S4 25 4 19.5q0-2.8 1.6-5.2z" fill="#1c1915"/><ellipse cx="11.6" cy="18" rx="2.3" ry="2.9" fill="var(--tk-accent)"/><ellipse cx="20.4" cy="18" rx="2.3" ry="2.9" fill="var(--tk-accent)"/><rect x="10.9" y="15.7" width="1.4" height="4.6" rx=".7" fill="#1c1915"/><rect x="19.7" y="15.7" width="1.4" height="4.6" rx=".7" fill="#1c1915"/></svg>';
  const SEARCH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>';

  /* ---- 4 · Mount UI once DOM + registry are ready --------------------- */
  const mount = (reg) => {
    const categories = (reg && reg.categories) || [];
    const tools = (reg && reg.tools) || [];
    const catMap = Object.fromEntries(categories.map((c) => [c.id, c]));
    const toolMap = Object.fromEntries(tools.map((t) => [t.id, t]));
    const cur = toolMap[toolId] || { id: toolId, name: document.title.split("·")[0].trim() };
    const cat = catMap[cur.category];
    const isShowcase = cur.category === "showcase" || (cat && cat.id === "showcase");
    const siblings = cur.category ? tools.filter((t) => t.category === cur.category) : [];
    const hostedSiblings = siblings.filter((t) => !t.external && !/^https?:\/\//i.test(t.url));
    const curIdx = hostedSiblings.findIndex((t) => t.id === cur.id);
    const prevTool = hostedSiblings.length > 1 && curIdx >= 0 ? hostedSiblings[(curIdx - 1 + hostedSiblings.length) % hostedSiblings.length] : null;
    const nextTool = hostedSiblings.length > 1 && curIdx >= 0 ? hostedSiblings[(curIdx + 1) % hostedSiblings.length] : null;

    /* -- Top Bar -- */
    const bar = document.createElement("nav");
    bar.className = "tk-bar";
    bar.setAttribute("aria-label", "Workshop navigation");
    bar.innerHTML = `
      <div class="tk-bar__inner">
        <div class="tk-crumbs">
          <a class="tk-crumbs__brand" href="${esc(siteRoot)}" aria-label="The BlackCat">${CAT_SVG}<span>The BlackCat</span></a>
          <span class="tk-crumbs__sep" aria-hidden="true">/</span>
          ${isShowcase
            ? `<a href="${esc(siteRoot + "showcase/")}">${esc((cat && cat.name) || "Showcase")}</a>`
            : `<a href="${esc(siteRoot + "tools/")}">Tools</a>${cat ? `<span class="tk-crumbs__sep" aria-hidden="true">/</span><a href="${esc(siteRoot + "tools/#" + cat.id)}">${esc(cat.name)}</a>` : ""}`}
        </div>
        <div class="tk-actions">
          ${prevTool && nextTool ? `
            <div class="tk-pager" role="group" aria-label="Previous and next in ${esc(cat ? cat.name : "category")}">
              <a href="${esc(resolveUrl(prevTool.url))}" title="Previous: ${esc(prevTool.name)}" aria-label="Previous tool: ${esc(prevTool.name)}">&lsaquo;</a>
              <a href="${esc(resolveUrl(nextTool.url))}" title="Next: ${esc(nextTool.name)}" aria-label="Next tool: ${esc(nextTool.name)}">&rsaquo;</a>
            </div>
          ` : ""}
          <button type="button" class="tk-bar__btn" data-tk-switch title="Switch to another tool">
            <span>Switch<span class="tk-bar__long"> tool</span></span>
            <kbd aria-hidden="true">${isMac ? "⌘K" : "Ctrl K"}</kbd>
          </button>
          ${cur.writeup ? `<a class="tk-bar__btn" href="${esc(resolveUrl(cur.writeup))}">Write-up</a>` : ""}
          <button type="button" class="tk-bar__btn tk-bar__btn--icon" data-tk-keys title="Keyboard shortcuts (?)" aria-label="Keyboard shortcuts">?</button>
          <button type="button" class="tk-bar__btn tk-bar__btn--icon" data-tk-theme title="Toggle light/dark theme" aria-label="Toggle color theme">◐</button>
        </div>
      </div>
    `;
    document.body.prepend(bar);
    root.dataset.tkReady = "true";

    /* -- Theme toggle -- */
    const themeBtn = bar.querySelector("[data-tk-theme]");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = isDark() ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem("bc-theme", next); } catch (_) {}
        window.dispatchEvent(new Event("themechange"));
      });
    }

    bar.querySelector("[data-tk-keys]")?.addEventListener("click", () => TK.showKeys());

    /* -- Bottom Related Strip -- */
    const pairs = (cur.related || []).map((id) => toolMap[id]).filter(Boolean);
    const pairIds = new Set(pairs.map((t) => t.id));
    const moreInCat = siblings.filter((t) => t.id !== cur.id && !pairIds.has(t.id)).slice(0, 3);

    if (moreInCat.length || pairs.length) {
      const renderLinks = (arr) => arr.map((t) => {
        const ext = /^https?:\/\//i.test(t.url);
        return `<a href="${esc(resolveUrl(t.url))}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(t.name)}</a>`;
      }).join('<span class="tk-foot__dot" aria-hidden="true">&middot;</span>');

      const foot = document.createElement("footer");
      foot.className = "tk-foot";
      foot.setAttribute("aria-label", isShowcase ? "Related showcase" : "Related tools");
      foot.innerHTML = `
        <div class="tk-foot__inner">
          <div class="tk-foot__groups">
            ${moreInCat.length && cat ? `
              <div class="tk-foot__row">
                <span class="tk-foot__label">More in ${esc(cat.name)}:</span>
                <div class="tk-foot__links">${renderLinks(moreInCat)}</div>
              </div>
            ` : ""}
            ${pairs.length ? `
              <div class="tk-foot__row">
                <span class="tk-foot__label">Pairs well with:</span>
                <div class="tk-foot__links">${renderLinks(pairs)}</div>
              </div>
            ` : ""}
          </div>
          <a class="tk-foot__all" href="${esc(siteRoot + (isShowcase ? "showcase/" : "tools/"))}">${isShowcase ? "All showcase &rarr;" : "All tools &rarr;"}</a>
        </div>
      `;
      document.body.appendChild(foot);
    }

    /* -- Tool Switcher Dialog -- */
    if (!tools.length) return;
    const dlg = document.createElement("dialog");
    dlg.className = "tk-switcher";
    dlg.id = "tk-switcher";
    dlg.setAttribute("aria-label", "Switch tool");
    dlg.innerHTML = `
      <div class="tk-switcher__bar">
        ${SEARCH_SVG}
        <input type="search" class="tk-switcher__input" id="tk-switcher-input" placeholder="Switch to any tool…" autocomplete="off" spellcheck="false" aria-label="Search tools">
        <button type="button" class="tk-switcher__esc" data-tk-close>Esc</button>
      </div>
      <div class="tk-switcher__list" id="tk-switcher-list" role="listbox" aria-label="Tools"></div>
      <div class="tk-switcher__foot">
        <span>↑↓ navigate &middot; ↵ open</span>
        <span>${tools.length} tools in ${categories.length} categories</span>
      </div>
    `;
    document.body.appendChild(dlg);

    const input = dlg.querySelector("#tk-switcher-input");
    const listEl = dlg.querySelector("#tk-switcher-list");
    let sel = 0;

    const selectIdx = (n) => {
      const items = Array.from(listEl.querySelectorAll(".tk-switcher__item"));
      if (!items.length) { sel = -1; return; }
      sel = (n + items.length) % items.length;
      items.forEach((el, i) => el.setAttribute("aria-selected", String(i === sel)));
      items[sel].scrollIntoView({ block: "nearest" });
    };

    const renderList = () => {
      const q = input.value.trim().toLowerCase();
      const words = q.split(/\s+/).filter(Boolean);
      let html = "";
      let idx = 0;

      const renderRow = (t) => {
        const ext = /^https?:\/\//i.test(t.url);
        const i = idx++;
        return `<a class="tk-switcher__item" role="option" data-i="${i}" aria-selected="${i === 0}" href="${esc(resolveUrl(t.url))}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ""}>
          <span class="tk-switcher__name">${esc(t.name)}</span>
          <span class="tk-switcher__short">${esc(t.short || t.desc || "")}</span>
        </a>`;
      };

      if (!words.length) {
        const recent = getRecent().filter((id) => id !== cur.id && toolMap[id]).slice(0, 5).map((id) => toolMap[id]);
        if (recent.length) {
          html += `<div class="tk-switcher__group">Recently used</div>` + recent.map(renderRow).join("");
        }
        categories.forEach((c) => {
          const groupTools = tools.filter((t) => t.category === c.id);
          if (groupTools.length) {
            html += `<div class="tk-switcher__group">${esc(c.name)}</div>` + groupTools.map(renderRow).join("");
          }
        });
      } else {
        const matched = tools.filter((t) => {
          const hay = [t.name, t.short, t.desc, ...(t.tags || []), (catMap[t.category] && catMap[t.category].name) || ""].join(" ").toLowerCase();
          return words.every((w) => hay.includes(w));
        });
        if (!matched.length) {
          listEl.innerHTML = `<div class="tk-switcher__empty">No tools matching “${esc(input.value.trim())}”.</div>`;
          sel = -1;
          return;
        }
        categories.forEach((c) => {
          const groupTools = matched.filter((t) => t.category === c.id);
          if (groupTools.length) {
            html += `<div class="tk-switcher__group">${esc(c.name)}</div>` + groupTools.map(renderRow).join("");
          }
        });
      }
      listEl.innerHTML = html;
      selectIdx(0);
    };

    const openSwitcher = () => {
      if (dlg.open) return;
      dlg.showModal();
      input.value = "";
      renderList();
      input.focus();
    };
    const closeSwitcher = () => {
      if (dlg.open) dlg.close();
    };

    bar.querySelector("[data-tk-switch]")?.addEventListener("click", openSwitcher);
    dlg.querySelector("[data-tk-close]")?.addEventListener("click", closeSwitcher);
    dlg.addEventListener("click", (ev) => { if (ev.target === dlg) closeSwitcher(); });
    input.addEventListener("input", renderList);
    input.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") { ev.preventDefault(); closeSwitcher(); }
      else if (ev.key === "ArrowDown") { ev.preventDefault(); selectIdx(sel + 1); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); selectIdx(sel - 1); }
      else if (ev.key === "Enter") {
        const items = listEl.querySelectorAll(".tk-switcher__item");
        if (items[sel]) { ev.preventDefault(); items[sel].click(); }
      }
    });
    listEl.addEventListener("mousemove", (ev) => {
      const a = ev.target.closest(".tk-switcher__item");
      if (a && +a.dataset.i !== sel) selectIdx(+a.dataset.i);
    });

    document.addEventListener("keydown", (ev) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
        const t = ev.target;
        const inField = t && t !== input && (/^(input|textarea|select)$/i.test(t.tagName) || t.isContentEditable);
        if (inField && !dlg.open) return;
        ev.preventDefault();
        dlg.open ? closeSwitcher() : openSwitcher();
      }
    });
  };

  const init = () => {
    fetch(registryUrl)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((reg) => mount(reg || { categories: [], tools: [] }));
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
