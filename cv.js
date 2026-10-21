// ── CV download ──────────────────────────────────────────────────────
// Click → pick a language → the page re-fetches index.html and
// data/publications.json (bypassing caches), builds a CV from that live
// content, translates it with the site's dictionary (i18n.js) and opens the
// browser's print dialog, where "Save as PDF" produces the file. Nothing is
// stored: every download reflects the portfolio as it is right now.
// The "Updates" section is deliberately left out, as is Contact (the CV
// header already carries the contact details).
(function () {
  "use strict";

  const SECTION_IDS = [
    "about", "research", "experience", "education", "publications",
    "patent", "projects", "skills", "awards", "leadership",
  ];
  const PUB_GROUPS = [
    ["journal", "Journal Articles"],
    ["conference", "Conference Papers"],
    ["workshop", "Workshops"],
  ];
  const LANG_META = {
    en: { label: "English",  locale: "en-GB", cv: "Curriculum Vitae", gen: (h, d) => `Generated from ${h} on ${d}` },
    de: { label: "Deutsch",  locale: "de-AT", cv: "Lebenslauf",       gen: (h, d) => `Erstellt von ${h} am ${d}` },
    ko: { label: "한국어",    locale: "ko-KR", cv: "이력서",            gen: (h, d) => `${h}에서 ${d}에 생성됨` },
  };

  const $ = id => document.getElementById(id);
  const openBtn   = $("cvBtn");
  const overlay   = $("cvOverlay");
  const stepLang  = $("cvStepLang");
  const stepProg  = $("cvStepProgress");
  const statusEl  = $("cvStatus");
  const percentEl = $("cvPercent");
  const barEl     = $("cvBar");
  const progEl    = $("cvProgress");
  const closeBtn  = $("cvClose");
  if (!openBtn || !overlay) return;

  let controller = null;
  let busy = false;

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const pause = ms => new Promise(r => setTimeout(r, ms));

  // ── Dialog state ─────────────────────────────────────
  function showLangStep() {
    stepLang.hidden = false;
    stepProg.hidden = true;
    closeBtn.textContent = "Cancel";
    progEl.classList.remove("is-error", "is-done");
    setProgress(0, "");
  }

  function openDialog() {
    showLangStep();
    overlay.hidden = false;
    overlay.querySelector("[data-cv-lang]").focus();
  }

  function closeDialog() {
    if (controller) controller.abort();
    controller = null;
    busy = false;
    overlay.hidden = true;
  }

  function setProgress(pct, message) {
    barEl.style.width = pct + "%";
    progEl.setAttribute("aria-valuenow", String(pct));
    percentEl.textContent = pct + "%";
    if (message !== undefined) statusEl.textContent = message;
  }

  // Update the meter and give the browser a moment to paint it.
  async function step(pct, message, signal) {
    setProgress(pct, message);
    await pause(120);
    if (signal.aborted) throw new DOMException("Aborted", "AbortError");
  }

  // ── Fetching ─────────────────────────────────────────
  async function fetchFresh(url, signal, parse) {
    const u = new URL(url, location.href);
    u.searchParams.set("cv", Date.now());           // defeat CDN / HTTP caches
    const res = await fetch(u, { cache: "no-store", signal });
    if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
    return parse(res);
  }

  // ── Extracting content from the fetched page ─────────
  function cleanClone(node, base) {
    const c = node.cloneNode(true);
    c.querySelectorAll(
      "svg, button, script, [aria-hidden='true'], .edu-degree-icon, .award-icon, .interest-icon, " +
      ".patent-icon, .pub-btn--poster, .pub-btn--ppt"
    ).forEach(e => e.remove());
    c.querySelectorAll("[hidden]").forEach(e => e.removeAttribute("hidden"));
    c.querySelectorAll("a[href]").forEach(a => {
      a.setAttribute("href", new URL(a.getAttribute("href"), base).href);
      a.removeAttribute("target");
      a.removeAttribute("rel");
    });
    return c;
  }

  function buildPublications(pubs) {
    const wrap = document.createElement("div");
    PUB_GROUPS.forEach(([type, heading]) => {
      const items = pubs.filter(p => p.type === type);
      if (!items.length) return;
      const h = document.createElement("h3");
      h.className = "pub-category-title";
      h.textContent = heading;
      wrap.appendChild(h);
      items.forEach(p => {
        const authors = String(p.authors).replace(/\s*\.\s*$/, "");   // "et al." already ends in a stop
        const card = document.createElement("article");
        card.className = "pub-card";
        let links = "";
        if (p.paper) links += `<a class="pub-btn" href="${esc(p.paper)}">Paper</a>`;
        if (p.code)  links += `<a class="pub-btn" href="${esc(p.code)}">Code</a>`;
        card.innerHTML =
          `<p class="pub-citation">${authors}. &ldquo;${esc(p.title)}.&rdquo; <em>${esc(p.venue)}</em>, ${esc(p.year)}.` +
          (links ? ` <span class="pub-actions">${links}</span>` : "") + `</p>`;
        wrap.appendChild(card);
      });
    });
    return wrap;
  }

  function extract(doc, base, pubs) {
    const text = sel => (doc.querySelector(sel) || {}).textContent?.trim() || "";
    const photo = doc.querySelector(".hero-photo");
    const contacts = [...doc.querySelectorAll(".hero-actions a")].map(a => ({
      label: a.textContent.trim(),
      href: new URL(a.getAttribute("href"), base).href,
    }));

    const sections = [];
    SECTION_IDS.forEach(id => {
      const src = doc.getElementById(id);
      if (!src) return;
      const title = (src.querySelector(".section-title") || {}).textContent?.trim() || id;
      let body;
      if (id === "about") {
        const bio = src.querySelector(".about-bio");
        if (!bio) return;
        body = cleanClone(bio, base);
      } else if (id === "publications") {
        body = pubs ? buildPublications(pubs) : cleanClone(src.querySelector("#pub-container"), base);
      } else {
        body = cleanClone(src.querySelector(".container"), base);
        const h = body.querySelector(".section-title");
        if (h) h.remove();
      }
      sections.push({ id, title, body });
    });

    return {
      name: text("#hero-name"),
      role: text(".hero-title"),
      photo: photo ? new URL(photo.getAttribute("src"), base).href : "",
      contacts,
      sections,
    };
  }

  // ── Building the CV document ─────────────────────────
  function translateTree(root, lang) {
    const t = window.siteI18n;
    if (!t || lang === "en") return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      n.nodeValue = t.translateText(n.nodeValue, lang);
    }
  }

  function buildCv(data, lang) {
    const meta = LANG_META[lang];

    const header = document.createElement("header");
    header.className = "cv-head";
    const contactHtml = data.contacts.map(c => {
      if (c.href.startsWith("mailto:")) {
        const addr = c.href.slice(7);
        return `<a href="${esc(c.href)}">${esc(addr)}</a>`;
      }
      return `<a href="${esc(c.href)}">${esc(c.label)}</a>`;
    }).join("");
    header.innerHTML =
      `<div class="cv-head-text">` +
        `<div class="cv-label">${esc(meta.cv)}</div>` +
        `<h1 class="cv-name">${esc(data.name)}</h1>` +
        `<div class="cv-role">${esc(data.role)}</div>` +
        `<div class="cv-contact">${contactHtml}</div>` +
      `</div>` +
      (data.photo ? `<img class="cv-photo" src="${esc(data.photo)}" alt="">` : "");

    const root = document.createElement("div");
    root.appendChild(header);
    data.sections.forEach(s => {
      const sec = document.createElement("section");
      sec.className = "cv-section cv-" + s.id;
      const h = document.createElement("h2");
      h.textContent = s.title;
      sec.appendChild(h);
      sec.appendChild(s.body);
      root.appendChild(sec);
    });

    // Header texts (role) go through the dictionary as well; names/links have no entry.
    translateTree(root, lang);

    const date = new Date().toLocaleDateString(meta.locale, { year: "numeric", month: "long", day: "numeric" });
    const foot = document.createElement("div");
    foot.className = "cv-foot";
    foot.textContent = meta.gen(location.host || "ahmed-mujtaba-98.github.io", date);
    root.appendChild(foot);

    const title = `${data.name} – ${meta.cv} (${meta.label})`;
    const html =
      `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8">` +
      `<title>${esc(title)}</title><style>${CV_CSS}</style></head><body>` +
      `<table class="page"><thead><tr><td><div class="gap"></div></td></tr></thead>` +
      `<tfoot><tr><td><div class="gap"></div></td></tr></tfoot>` +
      `<tbody><tr><td class="content">${root.innerHTML}</td></tr></tbody></table></body></html>`;
    return { html, title };
  }

  // ── Printing ─────────────────────────────────────────
  function loadFrame(html) {
    return new Promise(resolve => {
      const f = document.createElement("iframe");
      f.setAttribute("aria-hidden", "true");
      f.style.cssText = "position:fixed;left:-10000px;top:0;width:210mm;height:297mm;border:0;";
      f.onload = async () => {
        const d = f.contentDocument;
        await Promise.all([...d.images].map(img =>
          img.complete ? 0 : new Promise(r => { img.onload = img.onerror = r; })));
        if (d.fonts && d.fonts.ready) await d.fonts.ready;
        resolve(f);
      };
      f.srcdoc = html;
      document.body.appendChild(f);
    });
  }

  function printFrame(frame, title) {
    const prevTitle = document.title;
    document.title = title;                       // some browsers name the PDF after the top page
    const finish = () => {
      document.title = prevTitle;
      frame.remove();
      window.removeEventListener("afterprint", finish);
      if (!overlay.hidden) closeDialog();
    };
    window.addEventListener("afterprint", finish);
    frame.contentWindow.addEventListener("afterprint", finish);
    frame.contentWindow.focus();
    frame.contentWindow.print();
  }

  // ── The whole flow ───────────────────────────────────
  async function generate(lang) {
    if (busy) return;
    busy = true;
    controller = new AbortController();
    const { signal } = controller;

    stepLang.hidden = true;
    stepProg.hidden = false;
    progEl.classList.remove("is-error", "is-done");

    try {
      await step(5, "Connecting to the portfolio…", signal);
      const base = new URL("index.html", location.href);

      await step(15, "Fetching the latest content…", signal);
      const html = await fetchFresh("index.html", signal, r => r.text());

      await step(40, "Fetching publications…", signal);
      let pubs = null;
      try { pubs = await fetchFresh("data/publications.json", signal, r => r.json()); }
      catch (e) { if (e.name === "AbortError") throw e; /* fall back to the pre-rendered list */ }

      await step(55, "Reading the content…", signal);
      const doc = new DOMParser().parseFromString(html, "text/html");
      const data = extract(doc, base, pubs);
      if (!data.sections.length) throw new Error("no content found");

      await step(70, "Translating into the selected language…", signal);
      await step(80, "Designing the CV layout…", signal);
      const cv = buildCv(data, lang);

      await step(90, "Loading the photo…", signal);
      const frame = await loadFrame(cv.html);
      if (signal.aborted) { frame.remove(); return; }

      progEl.classList.add("is-done");
      setProgress(100, "Your CV is ready. In the print dialog, choose “Save as PDF”.");
      closeBtn.textContent = "Close";
      await pause(900);
      if (signal.aborted) { frame.remove(); return; }
      printFrame(frame, cv.title);
    } catch (err) {
      if (err.name === "AbortError") return;
      console.error("CV generation failed:", err);
      progEl.classList.add("is-error");
      setProgress(100, "Something went wrong while preparing the CV. Please try again.");
      closeBtn.textContent = "Close";
    } finally {
      busy = false;
    }
  }

  // ── Wiring ───────────────────────────────────────────
  openBtn.addEventListener("click", openDialog);
  closeBtn.addEventListener("click", closeDialog);
  overlay.addEventListener("click", e => {
    if (e.target === overlay && !busy) closeDialog();
    const opt = e.target.closest("[data-cv-lang]");
    if (opt) generate(opt.dataset.cvLang);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !overlay.hidden) closeDialog();
  });

  // ── Corporate CV template ────────────────────────────
  const CV_CSS = `
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  font-family: Calibri, "Segoe UI", "Helvetica Neue", Arial, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif;
  font-size: 9.6pt; line-height: 1.45; color: #1f2937; background: #fff;
}
html:lang(ko) body { word-break: keep-all; }
table.page { width: 100%; border-collapse: collapse; }
.gap { height: 13mm; }
td.content { padding: 0 16mm; vertical-align: top; }
a { color: #1d4ed8; text-decoration: none; }
em { font-style: italic; }
strong { font-weight: 700; }

/* Header */
.cv-head {
  display: flex; justify-content: space-between; align-items: center; gap: 8mm;
  padding-bottom: 5mm; border-bottom: 2.5px solid #0a192f;
}
.cv-label { font-size: 8pt; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; color: #1d4ed8; }
.cv-name { font-size: 25pt; font-weight: 800; line-height: 1.1; color: #0a192f; margin: 1mm 0; }
.cv-role { font-size: 10.5pt; color: #374151; margin-bottom: 2.5mm; }
.cv-contact { display: flex; flex-wrap: wrap; gap: 1mm 5mm; font-size: 8.8pt; }
.cv-photo { width: 30mm; height: 30mm; flex-shrink: 0; object-fit: cover; border-radius: 3mm; }

/* Sections */
.cv-section { margin-top: 5.5mm; }
.cv-section > h2 {
  font-size: 10.5pt; font-weight: 800; letter-spacing: .1em; text-transform: uppercase;
  color: #0a192f; border-bottom: 1px solid #cbd5e1; padding-bottom: 1mm; margin-bottom: 2.8mm;
  break-after: avoid;
}
.timeline-item, .edu-card, .project-card, .award-card, .leadership-card,
.interest-card, .pub-card, .skill-group, .patent-card { break-inside: avoid; }
.timeline-item, .edu-card, .project-card, .leadership-card { margin-bottom: 3.4mm; }

.card-header, .project-header { display: flex; justify-content: space-between; align-items: baseline; gap: 6mm; }
.card-title, .project-title, .edu-degree, .award-content h3, .leadership-card h3,
.interest-card h3, .patent-content h3 { font-size: 10pt; font-weight: 700; color: #0a192f; }
.card-org, .project-funder, .edu-institution, .award-org, .project-full-name { font-size: 9pt; color: #475569; }
.project-full-name { font-style: italic; }
.card-period, .project-period, .edu-period { font-size: 8.6pt; font-weight: 600; color: #1d4ed8; white-space: nowrap; }
.card-bullets { padding-left: 4.5mm; margin-top: 1mm; }
.card-bullets li { list-style: disc; margin-bottom: .6mm; }
.card-tags, .skill-pills { font-size: 8.4pt; color: #475569; }
.card-tags { margin-top: 1mm; }
.tag, .pill { display: inline; }
.tag:not(:last-child)::after { content: "  ·  "; }
.pill:not(:last-child)::after { content: ", "; }

/* Education */
.edu-period { display: block; }
.edu-thesis, .edu-gpa { font-size: 9pt; }
.edu-supervisors { font-size: 8.8pt; color: #475569; margin-top: .6mm; }
.edu-sup-row { display: inline; margin-right: 5mm; }
.edu-sup-label { font-weight: 600; margin-right: 1mm; }

/* Research, awards */
.interest-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3mm 6mm; }
.interest-card p { font-size: 9pt; color: #475569; }
.awards-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3mm 7mm; }
.award-content p:not(.award-org) { font-size: 9pt; }

/* Skills */
.skills-grid { display: grid; grid-template-columns: 1fr; gap: 1.2mm; }
.skill-group { display: grid; grid-template-columns: 42mm 1fr; gap: 3mm; }
.skill-group-title { font-size: 9pt; font-weight: 700; color: #0a192f; }

/* Leadership, patent */
.leadership-meta { display: flex; justify-content: space-between; gap: 6mm; }
.leadership-role-badge { font-size: 8.6pt; font-weight: 600; color: #0a192f; }
.leadership-card p { font-size: 9.2pt; margin-top: .6mm; }
.patent-meta { font-size: 9pt; color: #475569; }

/* Publications */
.pub-category-title { font-size: 9.4pt; font-weight: 700; color: #1d4ed8; margin: 2mm 0 1.2mm; break-after: avoid; }
.pub-card { margin-bottom: 1.8mm; }
.pub-citation { font-size: 9pt; }
.pub-actions { white-space: nowrap; }
.pub-btn { font-size: 8.2pt; font-weight: 600; margin-left: 1.5mm; }
.pub-link { font-size: 8.6pt; }

.cv-foot { margin-top: 7mm; padding-top: 2mm; border-top: 1px solid #e2e8f0; font-size: 7.6pt; color: #94a3b8; }
`;
})();
