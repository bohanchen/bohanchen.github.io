/* ==========================================================================
   Renders project cards (homepage) and the case study template
   from window.PROJECTS (data/projects.js). No build step, GitHub Pages safe.
   ========================================================================== */
(function () {
  const ALL_PROJECTS = window.PROJECTS || [];
  // Published projects only: drafts stay out of cards, the count and the switcher.
  const PROJECTS = ALL_PROJECTS.filter((p) => !p.draft);

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Escaped text with **bold** support.
  const rich = (value) => esc(value).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

  // Asset paths in the data are relative to the site root; `base` is "" on the homepage, "../" in /projects/.
  const asset = (base, src) => (/^(https?:)?\/\//.test(src) ? src : base + src);

  const statusText = (p) => p.status || "[TODO: status]";
  const caseUrl = (base, slug) => `${base}projects/case-study.html?p=${encodeURIComponent(slug)}`;

  /* ---------- Images ---------- */
  // eager: hero only. Everything else lazy-loads.
  function img(base, image, { eager = false } = {}) {
    const size = image.width && image.height ? ` width="${Number(image.width)}" height="${Number(image.height)}"` : "";
    const fit = image.fit === "top" ? ' class="is-top"' : "";
    const loading = eager ? ' fetchpriority="high"' : ' loading="lazy"';
    return `<img src="${esc(asset(base, image.src))}" alt="${esc(image.alt)}"${size}${fit}${loading} decoding="async" />`;
  }

  // Media inside a frame: real image (optionally zoomable) or a TODO placeholder.
  function media(base, image, fallback, opts) {
    if (!image || !image.src) return `<div class="pf-ph">${esc((image && image.placeholder) || fallback)}</div>`;
    const el = img(base, image, opts);
    if (!image.zoom) return el;
    return `<button class="pf-zoom" type="button" data-zoom-src="${esc(asset(base, image.src))}" data-zoom-alt="${esc(image.alt)}" aria-label="Enlarge image: ${esc(image.alt)}">${el}</button>`;
  }

  // DevicePair: the site's one standard device mockup (see CLAUDE.md §3).
  // A laptop (1440x960 screen) and a phone (390x844 screen) showing the same
  // screen. Used by the case study hero and the homepage card, so every
  // place that shows devices stays identical.
  //   interactive: true  -> case study. Screens scroll on desktop with a mouse
  //                         (CSS + setupDeviceScroll) and open the lightbox.
  //   interactive: false -> homepage card. Still images inside the card link:
  //                         no buttons, no scroll regions, lazy-loaded; the
  //                         phone image is decorative so the link isn't read twice.
  // One screen inside a device: a scroll region (interactive) or a still image.
  function deviceScreen(base, image, { interactive, label, decorative = false, eager = false }) {
    if (interactive) {
      return `<div class="device-scroll" data-scroll-label="${esc(label)}">${media(base, { ...image, fit: "top", zoom: true }, "[TODO: add screen]", { eager })}</div>`;
    }
    const still = decorative ? { ...image, alt: "" } : image;
    return `<div class="device-still">${media(base, { ...still, fit: "top", zoom: false }, "[TODO: add screen]")}</div>`;
  }

  // The standard phone (390x844 screen). Used by devicePair and by the
  // "phones" grid, so every phone on the site is the same component.
  function devicePhone(base, image, opts) {
    return `<div class="device-phone"><div class="device-phone__body"><div class="device-phone__screen">${deviceScreen(base, image, opts)}</div></div></div>`;
  }

  function devicePair(base, d, { interactive = false, extraClass = "" } = {}) {
    const screen = (image, label, decorative) => deviceScreen(base, image, { interactive, label, decorative, eager: true });
    return `<div class="device-pair${extraClass}">
            <div class="device-laptop">
              <div class="device-laptop__lid"><div class="device-laptop__screen">${screen(d.desktop, "Desktop screen, scrollable", false)}</div></div>
              <div class="device-laptop__base" aria-hidden="true"></div>
            </div>
            ${devicePhone(base, d.mobile, { interactive, label: "Mobile screen, scrollable", decorative: !interactive, eager: true })}
          </div>`;
  }
  const hasDevices = (p) => Boolean(p.heroDevices && p.heroDevices.desktop && p.heroDevices.mobile);

  // Case study hero: a desktop + mobile pair when the project has heroDevices,
  // otherwise the single heroImage in a 16:10 frame.
  function caseHero(base, p) {
    if (!hasDevices(p)) {
      return `<figure class="case-hero">
          <div class="pf-figure__frame">${media(base, p.heroImage, "[TODO: add 16:10 hero visual]", { eager: true })}</div>
        </figure>`;
    }
    const d = p.heroDevices;
    const hint = `<span class="device-pair__hint"> Scroll inside each screen to see the rest of the page.</span>`;
    const caption = `<figcaption class="pf-figure__caption">${d.caption ? rich(d.caption) : ""}${hint}</figcaption>`;
    return `<figure class="case-hero">
          ${devicePair(base, d, { interactive: true })}
          ${caption}
        </figure>`;
  }

  function figure(base, f, { ratio = "", extraClass = "" } = {}) {
    const frameClass = ratio === "4/3" ? " pf-figure__frame--4x3" : ratio === "auto" ? " pf-figure__frame--auto" : "";
    const caption = f.caption ? `<figcaption class="pf-figure__caption">${rich(f.caption)}</figcaption>` : "";
    return `
      <figure class="pf-figure${extraClass}">
        <div class="pf-figure__frame${frameClass}">${media(base, f, "[TODO: add visual]")}</div>
        ${caption}
      </figure>`;
  }

  /* ---------- Homepage cards ---------- */
  function renderCards(list, base) {
    list.innerHTML = PROJECTS.map(
      (p) => `
      <li>
        <a class="pf-card" href="${esc(caseUrl(base, p.slug))}">
          <div class="pf-card__media">${hasDevices(p) ? devicePair(base, p.heroDevices, { extraClass: " device-pair--card" }) : media(base, p.heroImage && { ...p.heroImage, zoom: false }, "[TODO: add 16:10 hero visual]")}</div>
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

  // Carbon v11 icons (Apache 2.0): user (32) and user--multiple (32).
  const shIcon = (group) =>
    `<svg class="sh-node__icon" viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" focusable="false">${
      group
        ? '<path d="M30 30h-2v-5a5 5 0 0 0-5-5v-2a7 7 0 0 1 7 7z"/><path d="M22 30h-2v-5a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v5H2v-5a7 7 0 0 1 7-7h6a7 7 0 0 1 7 7z"/><path d="M20 2v2a5 5 0 0 1 0 10v2a7 7 0 0 0 0-14z"/><path d="M12 4a5 5 0 1 1-5 5 5 5 0 0 1 5-5m0-2a7 7 0 1 0 7 7 7 7 0 0 0-7-7z"/>'
        : '<path d="M16 4a5 5 0 1 1-5 5 5 5 0 0 1 5-5m0-2a7 7 0 1 0 7 7 7 7 0 0 0-7-7z"/><path d="M26 30h-2v-5a5 5 0 0 0-5-5h-6a5 5 0 0 0-5 5v5H6v-5a7 7 0 0 1 7-7h6a7 7 0 0 1 7 7z"/>'
    }</svg>`;

  /* ---------- Case study blocks ---------- */
  const paragraphs = (list) => (list || []).map((t) => `<p>${rich(t)}</p>`).join("");

  const BLOCKS = {
    prose: (b) => `<div class="prose">${paragraphs(b.paragraphs)}</div>`,

    split: (b, base) => `
      <div class="cs-split">
        <div class="prose">${paragraphs(b.paragraphs)}</div>
        ${figure(base, b.figure, { ratio: "4/3" })}
      </div>`,

    // ratio: "4/3" or "auto" (keep the image's own shape, e.g. wide diagrams); default 16:10.
    figure: (b, base) => figure(base, b, { ratio: b.ratio }),

    grid: (b, base) => `
      <figure class="cs-grid${b.layout ? ` cs-grid--${esc(b.layout)}` : ""}">
        ${b.badge ? `<p class="cs-badge">${esc(b.badge)}</p>` : ""}
        <div class="cs-grid__items">
          ${b.figures
            .map((f) => {
              const frame =
                b.layout === "phones"
                  ? devicePhone(base, f, { interactive: true, label: `${f.title || "Mobile"} screen, scrollable` })
                  : `<div class="pf-figure__frame pf-figure__frame--4x3">${media(base, f, "[TODO: add photo]")}</div>`;
              // Titled tiles (pair, award, phones, screens): title above, optional body below.
              if (!f.title && !f.body) return frame;
              return `<div class="cs-grid__cell">${f.title ? `<p class="cs-grid__title">${esc(f.title)}</p>` : ""}${frame}${f.body ? `<p class="cs-grid__body">${rich(f.body)}</p>` : ""}</div>`;
            })
            .join("")}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`,

    stats: (b) => `
      <ul class="cs-stats" data-count="${b.items.length}">
        ${b.items.map((s) => `<li class="cs-stat"><span class="cs-stat__value">${esc(s.value)}</span><span class="cs-stat__label">${esc(s.label)}</span></li>`).join("")}
      </ul>`,

    process: (b) => `
      <nav class="cs-process" aria-label="Research steps">
        <ol>
          ${b.items.map((s, i) => `<li><a href="#${esc(s.id)}"><span class="cs-process__num">${String(i + 1).padStart(2, "0")}</span>${esc(s.label)}</a></li>`).join("")}
        </ol>
      </nav>`,

    step: (b) => `
      <h3 class="cs-step" id="${esc(b.id)}"><span class="cs-step__num label">${esc(b.num)}</span>${esc(b.title)}</h3>`,

    // Stakeholder map in Carbon v11 tiles. DOM order is the phone order (one
    // column, top to bottom); at 1024px+ grid areas put inputs left, the
    // primary user in the middle and report readers right.
    stakeholderMap: (b) => {
      const node = (n, area, extra = "") => `
        <div class="sh-node${extra}" style="--area:${area}">
          <div class="sh-node__head">${shIcon(n.group)}<div>
            ${n.tag ? `<p class="sh-node__tag">${esc(n.tag)}</p>` : ""}
            <p class="sh-node__name">${esc(n.name)}</p>
          </div></div>
          <ul class="sh-node__tasks">${(n.tasks || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        </div>`;
      // both: two-way exchange; one: flows from the earlier node to the later one.
      const edge = (label, area, dir, extra = "") => `
        <div class="sh-edge sh-edge--${dir}${extra}" style="--area:${area}"${label ? "" : ' aria-hidden="true"'}>
          <span class="sh-edge__line" aria-hidden="true"></span>
          ${label ? `<span class="sh-edge__label">${esc(label)}</span>` : ""}
        </div>`;
      const [a, c] = b.inputs || [];
      const [o1, o2] = (b.outputs && b.outputs.nodes) || [];
      return `
      <figure class="sh-map" aria-label="${esc(b.label || "Stakeholder map")}">
        <div class="sh-map__grid">
          ${a ? node(a, "in1") + edge(a.link, "e1", "both") : ""}
          ${node(b.center, "core", " sh-node--core")}
          ${c ? edge(c.link, "e2", "both") + node(c, "in2") : ""}
          ${edge(b.outputs && b.outputs.link, "e3", "one")}
          ${edge("", "e4", "one", " sh-edge--desktop")}
          ${o1 ? node(o1, "out1") : ""}
          ${o2 ? node(o2, "out2") : ""}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Persona card. Phone: small square photo beside the name, then the
    // quote and lists full width. 768px+: photo, name and bio in a left
    // column; quote, lists and responsibilities on the right.
    persona: (b, base) => `
      <article class="cs-persona${b.photo && b.photo.src ? " cs-persona--photo" : ""}" aria-label="Persona: ${esc(b.name)}">
        ${b.photo && b.photo.src ? `<div class="cs-persona__photo">${img(base, b.photo)}</div>` : ""}
        <header class="cs-persona__head">
          <p class="cs-persona__name">${esc(b.name)}</p>
          <p class="meta">${esc(b.role)}, ${esc(b.age)}</p>
        </header>
        ${b.bio ? `<p class="cs-persona__bio">${rich(b.bio)}</p>` : ""}
        <div class="cs-persona__body">
          <blockquote class="cs-persona__quote"><p>“${esc(b.quote)}”</p></blockquote>
          <div class="cs-persona__groups">
            ${b.groups.map((g) => `<div><h4 class="label">${esc(g.label)}</h4><ul class="cs-list">${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}
          </div>
          ${
            b.more
              ? `<details class="cs-details"><summary>${esc(b.more.label)}</summary><ul class="cs-list">${b.more.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></details>`
              : ""
          }
        </div>
      </article>`,

    cards: (b) => `
      <ul class="cs-cards" data-count="${b.items.length}">
        ${b.items
          .map(
            (c, i) => `<li class="cs-card">
              ${b.numbered ? `<span class="pf-marker cs-card__num" aria-hidden="true">${i + 1}</span>` : ""}
              <h${b.level || 4} class="cs-card__title">${esc(c.title)}</h${b.level || 4}>
              <p class="cs-card__body">${rich(c.body)}</p>
            </li>`
          )
          .join("")}
      </ul>`,

    columns: (b) => `
      <ul class="cs-columns">
        ${b.items
          .map(
            (c) => `<li class="cs-column">
              <h4 class="cs-column__title">${esc(c.title)}</h4>
              <p class="cs-column__question">${esc(c.question)}</p>
              <ul class="cs-list">${c.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
            </li>`
          )
          .join("")}
      </ul>`,

    journey: (b) => `
      <ol class="cs-journey">
        ${b.steps.map((s, i) => `<li class="cs-journey__step"><span class="pf-marker" aria-hidden="true">${i + 1}</span><span class="cs-journey__label">${esc(s)}</span></li>`).join("")}
      </ol>`,

    screens: (b, base) => `
      <ol class="cs-screens">
        ${b.items
          .map(
            (s, i) => `<li class="cs-screen">
              <div class="pf-figure__frame pf-figure__frame--4x3">${media(base, { ...s, fit: "top", zoom: true }, "[TODO: add screen]")}</div>
              <div class="cs-screen__text">
                <span class="label">Screen ${i + 1}</span>
                <h3 class="cs-screen__title">${esc(s.title)}</h3>
                <p>${rich(s.body)}</p>
              </div>
            </li>`
          )
          .join("")}
      </ol>`,

    // User flow: one full-width screen per step in
    // flow order. Each screen sits in a 3:2 (1440x960) viewport with no device
    // frame. It scrolls on desktop with a mouse (same rule as the device
    // mockup, via .device-scroll); elsewhere it's a still, top-cropped image
    // that opens the lightbox. "Next" names the action that leads to the
    // following step, so the steps read as one journey.
    flow: (b, base) => `
      <div class="cs-flow">
        <ol class="cs-flow__steps" aria-label="${esc(b.label || "User flow")}">
          ${b.steps
            .map(
              (s, i) => `<li class="cs-flow__step" id="${esc(s.id)}">
              <div class="cs-flow__head">
                <p class="label">Step ${i + 1} of ${b.steps.length}</p>
                <h4 class="cs-flow__title">${esc(s.title)}</h4>
                <p class="cs-flow__body">${rich(s.body)}</p>
              </div>
              <div class="cs-flow__screen">
                <div class="device-scroll" data-scroll-label="${esc(s.title)} screen, scrollable">${media(base, { ...s, fit: "top", zoom: true }, "[TODO: add screen]")}</div>
              </div>
              ${s.next ? `<p class="cs-flow__next"><span class="label">Next</span><span>${rich(s.next)}</span></p>` : ""}
            </li>`
            )
            .join("")}
        </ol>
      </div>`,

    note: (b) => `<p class="cs-note">${rich(b.text)}</p>`,
  };

  function renderBlock(b, base) {
    const fn = BLOCKS[b.type];
    return fn ? fn(b, base) : `<!-- unknown block type: ${esc(b.type)} -->`;
  }

  /* ---------- Case study page ---------- */
  function renderCaseStudy(root, base) {
    const slug = new URLSearchParams(location.search).get("p");
    // Drafts still open by URL (for previewing) but are never linked to.
    const p = ALL_PROJECTS.find((item) => item.slug === slug);

    if (!p) {
      document.title = "Project not found — Bohan Chen";
      root.innerHTML = `
        <header class="case-header">
          <h1 class="case-header__title">Project not found</h1>
          <p class="case-header__summary">That case study doesn't exist. <a class="text-link" href="${base}index.html#work">See all work</a></p>
        </header>`;
      return;
    }

    // Previous / next cycle through published projects; hidden when there's only one.
    const index = PROJECTS.indexOf(p);
    const others = PROJECTS.filter((item) => item !== p);
    const at = index === -1 ? 0 : index;
    const prev = others.length ? PROJECTS[(at - 1 + PROJECTS.length) % PROJECTS.length] : null;
    const next = others.length ? PROJECTS[(at + 1) % PROJECTS.length] : null;
    document.title = `${p.title} — Bohan Chen`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", p.oneLineHook);

    const sections = p.sections || [];
    const eyebrow = [p.company, ...(p.tags || [])].join(" · ");

    const links = (p.links || [])
      .map((l) =>
        l.href ? `<a class="text-link" href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a>` : `<span>[TODO: ${esc(l.label)} URL]</span>`
      )
      .join(" ");

    // A meta value can be a string or a list; a list renders one line per item
    // (e.g. original work vs. the refresh).
    const metaValue = (v) =>
      Array.isArray(v) ? v.map((line) => `<span class="meta-strip__line">${esc(line)}</span>`).join("") : esc(v);

    const meta = [
      ["Role", p.role],
      ["Timeline", p.timeline],
      ["Status", p.statusDetail || statusText(p)],
      ["Team", p.teamScope],
      ...(p.meta || []).map((m) => [m.label, m.value]),
    ];

    const sectionNav = `
      <nav class="cs-nav" aria-label="Case study sections">
        <ul>
          <li><a href="#overview">Overview</a></li>
          ${sections.map((s) => `<li><a href="#${esc(s.id)}">${esc(s.nav || s.title)}</a></li>`).join("")}
        </ul>
      </nav>`;

    const tldr = p.tldr
      ? `
      <section class="pf-tldr" aria-labelledby="tldr-title">
        <h2 class="pf-tldr__label label" id="tldr-title">TL;DR</h2>
        <ul class="pf-tldr__list">
          <li class="pf-tldr__item"><span class="pf-tldr__key">Problem</span><span>${esc(p.tldr.problem)}</span></li>
          <li class="pf-tldr__item"><span class="pf-tldr__key">Key decision</span><span>${esc(p.tldr.decision)}</span></li>
          <li class="pf-tldr__item"><span class="pf-tldr__key">${p.status && p.status !== "Shipped" ? "Success metrics" : "Outcome"}</span><span>${esc(p.tldr.outcome)}</span></li>
        </ul>
      </section>`
      : "";

    const body = sections
      .map(
        (s, i) => `
        <section class="case-section" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-title">
          <span class="case-section__num label">${String(i + 1).padStart(2, "0")}</span>
          <h2 class="heading" id="${esc(s.id)}-title">${esc(s.title)}</h2>
          <div class="cs-blocks">${(s.blocks || []).map((b) => renderBlock(b, base)).join("")}</div>
        </section>`
      )
      .join("");

    root.innerHTML = `
      ${sectionNav}
      <header class="case-header" id="overview">
        <p class="case-header__back"><a class="text-link meta" href="${base}index.html#work">← All work</a></p>
        <p class="case-header__eyebrow label">${esc(eyebrow)}</p>
        <h1 class="case-header__title">${esc(p.headline || p.title)}</h1>
        <p class="case-header__summary">${esc(p.oneLineHook)}</p>
        <dl class="meta-strip">
          ${meta.map(([k, v]) => `<div class="meta-strip__item"><dt class="label">${esc(k)}</dt><dd>${metaValue(v)}</dd></div>`).join("")}
          ${links ? `<div class="meta-strip__item"><dt class="label">Links</dt><dd>${links}</dd></div>` : ""}
        </dl>
        ${caseHero(base, p)}
      </header>

      ${tldr}
      ${body}

      ${
        prev && next
          ? `<nav class="case-switcher" aria-label="More case studies">
        <a class="case-switcher__link" href="${esc(caseUrl(base, prev.slug))}" rel="prev">
          <span class="label">← Previous project</span>
          <span class="case-switcher__title">${esc(prev.title)}</span>
        </a>
        <a class="case-switcher__link case-switcher__link--next" href="${esc(caseUrl(base, next.slug))}" rel="next">
          <span class="label">Next project →</span>
          <span class="case-switcher__title">${esc(next.title)}</span>
        </a>
      </nav>`
          : ""
      }`;

    setupSectionNav(root);
    setupLightbox(root);
    setupDeviceScroll(root);
  }

  /* ---------- Sticky section nav: mark the section in view ---------- */
  function setupSectionNav(root) {
    const nav = root.querySelector(".cs-nav");
    if (!nav) return;
    const links = [...nav.querySelectorAll("a")];
    const targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);

    const setCurrent = (id) => {
      links.forEach((a) => {
        const on = a.hash === `#${id}`;
        if (on) {
          a.setAttribute("aria-current", "true");
          // Keep the active item visible in the horizontally scrolling bar.
          const bar = nav.querySelector("ul");
          const left = a.offsetLeft - bar.clientWidth / 2 + a.clientWidth / 2;
          bar.scrollTo({ left, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        } else a.removeAttribute("aria-current");
      });
    };

    // Current = the last section whose top has passed a line 30% down the viewport.
    // Scroll events already fire at most once per frame; the check is 8 rect reads.
    let current = null;
    const update = () => {
      const line = window.innerHeight * 0.3;
      let id = targets[0] && targets[0].id;
      targets.forEach((t) => {
        if (t.getBoundingClientRect().top <= line) id = t.id;
      });
      if (id !== current) setCurrent((current = id));
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- Lightbox (native <dialog>: Esc, focus trap and focus return built in) ---------- */
  // Scrollable device screens are desktop-only. When the media query matches,
  // each screen becomes a named, focusable region so keyboard users can scroll
  // it with the arrow keys; otherwise it adds no extra tab stop.
  // Keep this query in sync with the one in styles.css.
  const DEVICE_SCROLL_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
  function setupDeviceScroll(root) {
    const regions = root.querySelectorAll(".device-scroll");
    if (!regions.length) return;
    const mq = window.matchMedia(DEVICE_SCROLL_QUERY);
    const apply = () => {
      regions.forEach((el) => {
        if (mq.matches) {
          el.setAttribute("tabindex", "0");
          el.setAttribute("role", "region");
          el.setAttribute("aria-label", el.dataset.scrollLabel || "Scrollable screen");
        } else {
          el.removeAttribute("tabindex");
          el.removeAttribute("role");
          el.removeAttribute("aria-label");
          el.scrollTop = 0;
        }
      });
    };
    apply();
    mq.addEventListener("change", apply);
  }

  function setupLightbox(root) {
    const triggers = root.querySelectorAll("[data-zoom-src]");
    if (!triggers.length || typeof HTMLDialogElement !== "function") return;

    const dialog = document.createElement("dialog");
    dialog.className = "pf-lightbox";
    dialog.setAttribute("aria-label", "Enlarged image");
    dialog.innerHTML = `
      <div class="pf-lightbox__bar"><button class="pf-lightbox__close" type="button">Close</button></div>
      <img class="pf-lightbox__img" alt="" />`;
    document.body.appendChild(dialog);

    const image = dialog.querySelector("img");
    let opener = null;
    const close = () => dialog.close();

    dialog.querySelector(".pf-lightbox__close").addEventListener("click", close);
    // Click on the backdrop (outside the image) closes.
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) close();
    });
    dialog.addEventListener("close", () => {
      image.removeAttribute("src");
      document.documentElement.classList.remove("has-lightbox");
      if (opener) opener.focus();
    });

    triggers.forEach((btn) =>
      btn.addEventListener("click", () => {
        opener = btn;
        image.src = btn.dataset.zoomSrc;
        image.alt = btn.dataset.zoomAlt || "";
        document.documentElement.classList.add("has-lightbox");
        dialog.showModal();
        dialog.scrollTop = 0;
      })
    );
  }

  const cards = document.querySelector("[data-project-cards]");
  if (cards) renderCards(cards, cards.dataset.base || "");
  const count = document.querySelector("[data-project-count]");
  if (count) count.textContent = `${PROJECTS.length} ${PROJECTS.length === 1 ? "project" : "projects"}`;

  const caseRoot = document.querySelector("[data-case-study]");
  if (caseRoot) renderCaseStudy(caseRoot, caseRoot.dataset.base || "");
})();
