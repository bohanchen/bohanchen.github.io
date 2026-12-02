/* ==========================================================================
   Renders project cards (homepage) and the case study template
   from window.PROJECTS (data/projects.js). No build step, GitHub Pages safe.
   ========================================================================== */
(function () {
  const PROJECTS = window.PROJECTS || [];

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  // Asset paths in the data are relative to the site root; `base` is "" on the homepage, "../" in /projects/.
  const asset = (base, src) => (/^(https?:)?\/\//.test(src) ? src : base + src);

  const statusText = (p) => p.status || "[TODO: status]";
  const caseUrl = (base, slug) => `${base}projects/case-study.html?p=${encodeURIComponent(slug)}`;

  function media(base, image, placeholder) {
    if (image && image.src) {
      return `<img src="${esc(asset(base, image.src))}" alt="${esc(image.alt)}" loading="lazy" decoding="async" />`;
    }
    return `<div class="pf-ph">${esc(placeholder)}</div>`;
  }

  /* ---------- Homepage cards ---------- */
  function renderCards(list, base) {
    list.innerHTML = PROJECTS.map(
      (p) => `
      <li>
        <a class="pf-card" href="${esc(caseUrl(base, p.slug))}">
          <div class="pf-card__media">${media(base, p.heroImage, "[TODO: add 16:10 hero visual]")}</div>
          <div class="pf-card__body">
            <h3 class="pf-card__title">${esc(p.title)}</h3>
            <p class="pf-card__meta">${[p.year, p.company, statusText(p)].map(esc).join(" · ")}</p>
            <p class="pf-card__hook">${esc(p.oneLineHook)}</p>
            <p class="pf-card__tags">${(p.tags || []).slice(0, 3).map(esc).join(" · ")}</p>
          </div>
        </a>
      </li>`
    ).join("");
  }

  /* ---------- Case study ---------- */
  function figure(base, f, n) {
    if (!f) return "";
    const ratioClass = f.ratio === "4/3" ? " pf-figure__frame--4x3" : "";
    const markers = f.markers || [];
    const pins = markers
      .map((m, i) => `<span class="pf-marker" style="left: ${Number(m.x)}%; top: ${Number(m.y)}%" aria-hidden="true">${i + 1}</span>`)
      .join("");
    const notes = markers.length
      ? `<ol class="pf-notes">${markers
          .map((m, i) => `<li><span class="pf-marker" aria-hidden="true">${i + 1}</span><span>${esc(m.note)}</span></li>`)
          .join("")}</ol>`
      : "";
    return `
      <figure class="pf-figure">
        <div class="pf-figure__frame${ratioClass}">${media(base, f, f.placeholder || "[TODO: add visual]")}${pins}</div>
        <figcaption class="pf-figure__caption"><strong>Fig. ${n}</strong> — ${esc(f.caption)}</figcaption>
        ${notes}
      </figure>`;
  }

  const SECTIONS = [
    ["context", "Context &amp; problem"],
    ["tradeoffs", "Constraints &amp; key trade-offs"],
    ["solution", "Final solution"],
    ["reflection", "Outcome, metrics &amp; reflection"],
  ];

  function renderCaseStudy(root, base) {
    const slug = new URLSearchParams(location.search).get("p");
    const index = PROJECTS.findIndex((p) => p.slug === slug);

    if (index === -1) {
      document.title = "Project not found — Bohan Chen";
      root.innerHTML = `
        <header class="case-header">
          <h1 class="case-header__title">Project not found</h1>
          <p class="case-header__summary">That case study doesn't exist. <a class="text-link" href="${base}index.html#work">See all work</a></p>
        </header>`;
      return;
    }

    const p = PROJECTS[index];
    const prev = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(index + 1) % PROJECTS.length];
    document.title = `${p.title} — Bohan Chen`;

    const outcomeKey = p.status && p.status !== "Shipped" ? "Success metrics" : "Outcome";
    const links = (p.links || [])
      .map((l) =>
        l.href
          ? `<a class="text-link" href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a>`
          : `<span>[TODO: ${esc(l.label)} URL]</span>`
      )
      .join(" ");

    const meta = [
      ["Role", p.role],
      ["Timeline", p.timeline],
      ["Status", statusText(p)],
      ["Team", p.teamScope],
      ["Company", p.company],
    ];

    let figN = 0;
    const sections = SECTIONS.map(([key, heading], i) => {
      const s = (p.sections && p.sections[key]) || { body: [] };
      const fig = s.figure ? figure(base, s.figure, ++figN) : "";
      return `
        <section class="case-section" id="${key}" aria-labelledby="${key}-title">
          <span class="case-section__num label">0${i + 1}</span>
          <h2 class="heading" id="${key}-title">${heading}</h2>
          <div class="prose">${(s.body || []).map((t) => `<p>${esc(t)}</p>`).join("")}</div>
          ${fig}
        </section>`;
    }).join("");

    root.innerHTML = `
      <header class="case-header">
        <p class="case-header__back"><a class="text-link meta" href="${base}index.html#work">← All work</a></p>
        <h1 class="case-header__title">${esc(p.title)}</h1>
        <p class="case-header__summary">${esc(p.summary)}</p>
        <dl class="meta-strip">
          ${meta.map(([k, v]) => `<div class="meta-strip__item"><dt class="label">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
          ${links ? `<div class="meta-strip__item"><dt class="label">Links</dt><dd>${links}</dd></div>` : ""}
        </dl>
        <figure class="case-hero">
          <div class="pf-figure__frame">${media(base, p.heroImage, "[TODO: add 16:10 hero visual]")}</div>
        </figure>
      </header>

      <section class="pf-tldr" aria-labelledby="tldr-title">
        <h2 class="pf-tldr__label label" id="tldr-title">TL;DR</h2>
        <ul class="pf-tldr__list">
          <li class="pf-tldr__item"><span class="pf-tldr__key">Problem</span><span>${esc(p.tldr.problem)}</span></li>
          <li class="pf-tldr__item"><span class="pf-tldr__key">Key decision</span><span>${esc(p.tldr.decision)}</span></li>
          <li class="pf-tldr__item"><span class="pf-tldr__key">${outcomeKey}</span><span>${esc(p.tldr.outcome)}</span></li>
        </ul>
      </section>

      ${sections}

      <nav class="case-switcher" aria-label="More case studies">
        <a class="case-switcher__link" href="${esc(caseUrl(base, prev.slug))}" rel="prev">
          <span class="label">← Previous project</span>
          <span class="case-switcher__title">${esc(prev.title)}</span>
        </a>
        <a class="case-switcher__link case-switcher__link--next" href="${esc(caseUrl(base, next.slug))}" rel="next">
          <span class="label">Next project →</span>
          <span class="case-switcher__title">${esc(next.title)}</span>
        </a>
      </nav>`;
  }

  const cards = document.querySelector("[data-project-cards]");
  if (cards) renderCards(cards, cards.dataset.base || "");

  const caseRoot = document.querySelector("[data-case-study]");
  if (caseRoot) renderCaseStudy(caseRoot, caseRoot.dataset.base || "");
})();
