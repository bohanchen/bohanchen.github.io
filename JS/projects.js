/* ==========================================================================
   Renders project cards (homepage) and the case study template
   from window.PROJECTS (data/projects.js). No build step, GitHub Pages safe.
   ========================================================================== */
(function () {
  const ALL_PROJECTS = window.PROJECTS || [];
  // Published projects only: drafts stay out of cards, the count and the switcher.
  // Exception: on a local preview (localhost or file://) drafts marked
  // `preview: true` show, labelled "Draft", so they can be reviewed from the
  // homepage. bohanchen.github.io never lists them.
  const IS_LOCAL = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const PROJECTS = ALL_PROJECTS.filter((p) => !p.draft || (IS_LOCAL && p.preview));

  const esc = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  // Escaped text with **bold** and `code` support.
  const rich = (value) =>
    esc(value)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      // {3}: a numbered badge that points to mark 3 on a nearby screenshot.
      .replace(/\{(\d{1,2})\}/g, '<span class="pf-markref">$1</span>');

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

  // Review marks: numbered boxes drawn over a screenshot, keyed to {n} badges
  // in the text. marks: [{ n, x, y, w, h }] in the image's own pixels (needs
  // width and height). The layer has the image's aspect ratio and is pinned to
  // its top, so the boxes stay on target whether the image is shown whole,
  // top-cropped in a phone, or scrolled. Decorative: the text names each issue.
  function marks(image) {
    if (!image.marks || !image.width || !image.height) return "";
    const W = Number(image.width), H = Number(image.height);
    const pct = (v) => `${((v * 100)).toFixed(3)}%`;
    const box = (m) =>
      `<span class="pf-mark" style="left:${pct(m.x / W)};top:${pct(m.y / H)};width:${pct(m.w / W)};height:${pct(m.h / H)}"><span class="pf-mark__num">${esc(m.n)}</span></span>`;
    return `<span class="pf-marks" style="aspect-ratio:${W} / ${H}" aria-hidden="true">${image.marks.map(box).join("")}</span>`;
  }

  // Media inside a frame: real image (optionally zoomable) or a TODO placeholder.
  function media(base, image, fallback, opts) {
    if (!image || !image.src) return `<div class="pf-ph">${esc((image && image.placeholder) || fallback)}</div>`;
    const el = img(base, image, opts) + marks(image);
    if (!image.zoom) return image.marks ? `<span class="pf-marked">${el}</span>` : el;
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
  // stickyBar (optional): a screen's bottom action bar, exported on its own
  // and left out of the page image. It stays pinned to the bottom of the
  // screen, in the still view and while the screen scrolls, as it would in
  // the app. Decorative: the screen's alt text names its actions.
  function deviceScreen(base, image, { interactive, label, decorative = false, eager = false }) {
    const sb = image && image.stickyBar;
    const bar = sb && sb.src
      ? `<img class="device-sticky" src="${esc(asset(base, sb.src))}" alt="" width="${Number(sb.width)}" height="${Number(sb.height)}" decoding="async"${eager ? "" : ' loading="lazy"'} />`
      : "";
    if (interactive) {
      return `<div class="device-scroll" data-scroll-label="${esc(label)}">${media(base, { ...image, fit: "top", zoom: true }, "[TODO: add screen]", { eager })}${bar}</div>`;
    }
    const still = decorative ? { ...image, alt: "" } : image;
    return `<div class="device-still">${media(base, { ...still, fit: "top", zoom: false }, "[TODO: add screen]")}${bar}</div>`;
  }

  // The standard phone (iPhone 18 Pro front, 390x844 screen). Used by devicePair and by the
  // "phones" grid, so every phone on the site is the same component.
  // fullScreen: true -> the image is the whole 390x844 screen, status bar
  // included (a device screenshot or a full-frame export). No status-bar inset
  // and no scrolling: the whole screen shows, bottom navigation included.
  // statusBar: the strip behind the Dynamic Island. A colour paints it to match
  // the app's top bar; false means the image has its own blank status area.
  function devicePhone(base, image, opts) {
    if (image && image.fullScreen) {
      const screen = `<div class="device-still">${media(base, { ...image, fit: "top" }, "[TODO: add screen]")}</div>`;
      return `<div class="device-phone"><div class="device-phone__body"><div class="device-phone__screen device-phone__screen--full">${screen}</div></div></div>`;
    }
    const bar = image ? image.statusBar : undefined;
    const cls = bar === false ? " device-phone__screen--flush" : "";
    const style = typeof bar === "string" ? ` style="--statusbar: ${esc(bar)}"` : "";
    return `<div class="device-phone"><div class="device-phone__body"><div class="device-phone__screen${cls}"${style}>${deviceScreen(base, image, opts)}</div></div></div>`;
  }

  // iPhone Duo frame for the "duo" grid. pose: "open" (default), "closed" or
  // "tabletop" (open, turned upright). Body width / height from Apple's specs.
  const DUO_BODY = { open: 164.6 / 117.8, closed: 84.1 / 117.8, tabletop: 117.8 / 164.6 };
  const duoPose = (f) => (DUO_BODY[f.pose] ? f.pose : "open");
  function deviceDuo(base, f) {
    return `<div class="device-duo device-duo--${duoPose(f)}"><div class="device-duo__body"><div class="device-duo__screen">${media(base, f, "[TODO: add screen]")}</div></div></div>`;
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
  // Per-project fill behind the hero visual, from heroBackground in data/projects.js
  const heroBg = (p) => (p.heroBackground ? ` style="--hero-bg: ${esc(p.heroBackground)}"` : "");
  const hasDevices = (p) => Boolean(p.heroDevices && p.heroDevices.desktop && p.heroDevices.mobile);

  // Component specimen: a 16:10 thumbnail of a design system rendered in HTML
  // from its token values (ramp, Button variants and sizes, light and dark
  // surface). Sized in container units, so the homepage card and the case
  // hero are the same picture at different widths. Read as one image.
  function specimen(s) {
    const btn = (b) => {
      const cls = ["pm-btn", `pm-btn--variant-${b.variant || "default"}`, `pm-btn--size-${b.size || "default"}`, `pm-btn--state-${b.state || "default"}`];
      return `<span class="${cls.map(esc).join(" ")}"><span class="pm-btn__icon"></span>${b.size === "icon" ? "" : `<span class="pm-btn__text">${esc(b.label)}</span>`}</span>`;
    };
    const panel = (pn, dark) => `
      <div class="spec__panel${dark ? " spec__panel--dark" : ""}">
        <p class="spec__label">${esc(pn.label)}</p>
        ${pn.rows.map((r) => `<div class="spec__row">${r.map(btn).join("")}</div>`).join("")}
      </div>`;
    return `
      <div class="spec" role="img" aria-label="${esc(s.alt)}">
        <div class="spec__inner" aria-hidden="true">
          <div class="spec__ramp">
            <div class="spec__swatches">${s.ramp.map(([, hex]) => `<span style="background:${/^#[0-9a-f]{6}$/i.test(hex) ? hex : "transparent"}"></span>`).join("")}</div>
            <p class="spec__rampLabel">${esc(s.rampLabel)}</p>
          </div>
          ${panel(s.light, false)}
          ${panel(s.dark, true)}
          <div class="spec__chips">${(s.chips || []).map((c) => `<code>${esc(c)}</code>`).join("")}</div>
        </div>
      </div>`;
  }

  // Case study hero: the specimen when the project has heroSpecimen, a
  // desktop + mobile pair when it has heroDevices, otherwise the single
  // heroImage in a 16:10 frame.
  function caseHero(base, p) {
    if (p.heroSpecimen) {
      return `<figure class="case-hero">
          ${specimen(p.heroSpecimen)}
          ${p.heroSpecimen.caption ? `<figcaption class="pf-figure__caption">${rich(p.heroSpecimen.caption)}</figcaption>` : ""}
        </figure>`;
    }
    if (!hasDevices(p)) {
      return `<figure class="case-hero">
          <div class="pf-figure__frame">${media(base, p.heroImage, "[TODO: add 16:10 hero visual]", { eager: true })}</div>
        </figure>`;
    }
    const d = p.heroDevices;
    const hint = `<span class="device-pair__hint"> Scroll inside each screen to see the rest of the page.</span>`;
    const caption = `<figcaption class="pf-figure__caption">${d.caption ? rich(d.caption) : ""}${hint}</figcaption>`;
    return `<figure class="case-hero"${heroBg(p)}>
          ${devicePair(base, d, { interactive: true })}
          ${caption}
        </figure>`;
  }

  // Spacing specs: the text list under each spacing frame, as [label, value]
  // pairs, e.g. ["Side padding", "144px"]. fr = { width, side, block, ... }
  // in design px. Derived values (content width, space between sections)
  // are computed here so they can never drift from the inputs.
  function spacingSpecs(fr) {
    return [
      ["Side padding", `${fr.side}px`],
      ["Content width", `${fr.width - 2 * fr.side}px`],
      ["Top and bottom padding", `${fr.block}px`],
      ["Between sections", `${2 * fr.block}px`],
    ];
  }

  // Frame ratio: "4/3", "auto" (image keeps its own shape) or any "W/H", e.g.
  // "16/9" for a placeholder whose final export size is already known.
  function frameRatio(ratio) {
    if (ratio === "4/3") return { cls: " pf-figure__frame--4x3", style: "" };
    if (ratio === "auto") return { cls: " pf-figure__frame--auto", style: "" };
    const m = /^(\d+)\/(\d+)$/.exec(ratio || "");
    return m ? { cls: " pf-figure__frame--ratio", style: ` style="--ratio: ${m[1]} / ${m[2]}"` } : { cls: "", style: "" };
  }

  function figure(base, f, { ratio = "", extraClass = "" } = {}) {
    const r = frameRatio(ratio);
    const caption = f.caption ? `<figcaption class="pf-figure__caption">${rich(f.caption)}</figcaption>` : "";
    return `
      <figure class="pf-figure${extraClass}">
        <div class="pf-figure__frame${r.cls}"${r.style}>${media(base, f, "[TODO: add visual]")}</div>
        ${caption}
      </figure>`;
  }

  /* ---------- Homepage cards ---------- */
  function renderCards(list, base) {
    list.innerHTML = PROJECTS.map(
      (p) => `
      <li>
        <a class="pf-card" href="${esc(caseUrl(base, p.slug))}">
          <div class="pf-card__media"${heroBg(p)}>${p.heroSpecimen ? specimen(p.heroSpecimen) : hasDevices(p) ? devicePair(base, p.heroDevices, { extraClass: " device-pair--card" }) : media(base, p.heroImage && { ...p.heroImage, zoom: false }, "[TODO: add 16:10 hero visual]")}</div>
          <div class="pf-card__body">
            <h3 class="pf-card__title">${esc(p.title)}</h3>
            <ul class="pf-card__meta">${[p.draft ? "Draft" : null, p.year, p.company, statusText(p)].filter(Boolean).map((t) => `<li class="pf-pill">${esc(t)}</li>`).join("")}</ul>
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
        ${figure(base, b.figure, { ratio: b.figure.ratio || "4/3" })}
      </div>`,

    // ratio: "4/3" or "auto" (keep the image's own shape, e.g. wide diagrams); default 16:10.
    figure: (b, base) => figure(base, b, { ratio: b.ratio }),

    // Screen recording. Nothing downloads until needed (preload="none"); the
    // poster holds the frame's shape meanwhile. muted + playsinline keep iOS
    // from going full screen.
    //   loop: false -> click to play, with the browser's controls.
    //   loop: true  -> a silent loop that plays while on screen (setupLoopVideos)
    //                  with one Pause/Play button; reduced motion = poster only.
    video: (b, base) => {
      if (!b.src) return figure(base, { placeholder: b.placeholder, caption: b.caption }, { ratio: "16/10" });
      const r = frameRatio(`${b.width}/${b.height}`);
      const poster = b.poster ? ` poster="${esc(asset(base, b.poster))}"` : "";
      const mode = b.loop ? " loop data-loop-video" : " controls";
      const toggle = b.loop ? `<button type="button" class="cs-video__toggle">Play</button>` : "";
      return `
      <figure class="pf-figure cs-video">
        <div class="pf-figure__frame${r.cls}"${r.style}>
          <video${mode} muted playsinline preload="none"${poster} width="${Number(b.width)}" height="${Number(b.height)}" aria-label="${esc(b.label)}">
            <source src="${esc(asset(base, b.src))}" type="video/mp4" />
          </video>
          ${toggle}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Clickable prototype in an iframe. 768px+: the iframe is added only when
    // the block nears the viewport (setupPrototypeEmbed), so nothing loads
    // up front. Phones: a still of the first screen in the standard phone
    // mockup, linking to the full-screen prototype (an iframe that scrolls
    // inside a scrolling page traps touch scrolling).
    //   src     prototype URL, relative to the site root
    //   poster  Image of the first screen (390x844)
    prototype: (b, base) => {
      const href = asset(base, b.src);
      return `
      <figure class="pf-figure cs-proto" data-proto-embed data-src="${esc(href)}${b.src.includes("?") ? "&" : "?"}embed" data-title="${esc(b.title || "Clickable prototype")}">
        <div class="cs-proto__stage">
          <a class="cs-proto__poster" href="${esc(href)}">
            ${devicePhone(base, b.poster, { decorative: true })}
            <span class="cs-proto__cta">Open the prototype</span>
          </a>
        </div>
        <figcaption class="pf-figure__caption">${rich(b.caption)} <a class="text-link" href="${esc(href)}">Open full screen</a></figcaption>
      </figure>`;
    },

    grid: (b, base) => `
      <figure class="cs-grid${b.layout ? ` cs-grid--${esc(b.layout)}` : ""}"${b.background ? ` style="--grid-bg: ${esc(b.background)}"` : ""}>
        ${b.badge ? `<p class="cs-badge">${esc(b.badge)}</p>` : ""}
        <div class="cs-grid__items">
          ${b.figures
            .map((f) => {
              // "pages": full-length page captures in a fixed window. A still,
              // top-cropped image by default; scrolls inside on desktop with a
              // mouse (same .device-scroll behaviour and query as the mockups).
              const frame =
                b.layout === "phones"
                  ? devicePhone(base, f, { interactive: true, label: `${f.title || "Mobile"} screen, scrollable` })
                  : b.layout === "duo"
                  ? deviceDuo(base, f)
                  : b.layout === "pages"
                  ? `<div class="pf-figure__frame cs-page"><div class="device-scroll" data-scroll-label="${esc(f.title || "Page")}, scrollable">${media(base, { ...f, fit: "top", zoom: true }, "[TODO: add page capture]")}</div></div>`
                  : (() => {
                      // Per-figure ratio (e.g. "4/3") overrides the layout's default shape.
                      const r = frameRatio(f.ratio);
                      return `<div class="pf-figure__frame pf-figure__frame--4x3${r.cls}"${r.style}>${media(base, f, "[TODO: add photo]")}</div>`;
                    })();
              // Titled tiles (pair, award, phones, screens): title above, optional body below.
              if (!f.title && !f.body) return frame;
              // "duo": each cell grows by its device's shape, so mixed poses share one height.
              const cell = b.layout === "duo" ? ` style="--cell: ${DUO_BODY[duoPose(f)].toFixed(4)}"` : "";
              return `<div class="cs-grid__cell"${cell}>${f.title ? `<p class="cs-grid__title">${esc(f.title)}</p>` : ""}${frame}${f.body ? `<p class="cs-grid__body">${rich(f.body)}</p>` : ""}</div>`;
            })
            .join("")}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}${b.hint ? ` <span class="device-pair__hint">${esc(b.hint)}</span>` : ""}</figcaption>` : ""}
      </figure>`,

    // iPhone Duo open/close animation. JS/duo-fold.js draws it on the canvas; the
    // two framed stills show until it's ready, and stay if WebGL2 is missing.
    fold: (b, base) => `
      <figure class="fold" data-closed="${esc(asset(base, b.closedScreen))}" data-open="${esc(asset(base, b.openScreen))}">
        <div class="fold__panel"${b.background ? ` style="--grid-bg: ${esc(b.background)}"` : ""}>
          <div class="fold__stage" role="img" aria-label="${esc(b.alt)}">
            <canvas aria-hidden="true"></canvas>
            <div class="fold__still fold__still--closed">${deviceDuo(base, { ...b.closed, alt: "", pose: "closed" })}</div>
            <div class="fold__still fold__still--open">${deviceDuo(base, { ...b.open, alt: "", pose: "open" })}</div>
          </div>
          <div class="fold__controls">
            <label class="sc-switch fold__switch"><input type="checkbox" role="switch" /><span class="sc-switch__track" aria-hidden="true"></span><span class="sc-switch__label">Open iPhone</span></label>
            <label class="fold__hinge"><span class="sc-switch__label">Hinge</span><input class="fold__range" type="range" min="0" max="180" value="0" /><output class="fold__angle">0°</output></label>
          </div>
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}${b.source ? ` <a class="text-link" href="${esc(b.source.href)}">${esc(b.source.label)}</a>.` : ""}</figcaption>` : ""}
      </figure>`,

    // Before/after slider: both full-page captures stacked in one window, the
    // "after" clipped at the divider (--pos). Drag the handle (pointer) or use
    // the range input (keyboard, screen readers); setupCompareSliders wires
    // both. The window scrolls inside on desktop with a mouse (.device-scroll);
    // elsewhere it shows the top of both pages.
    compare: (b, base) => {
      const img = (f, cls) =>
        `<img class="${cls}" src="${esc(asset(base, f.src))}" alt="${esc(f.alt || "")}" width="${+f.width}" height="${+f.height}" loading="lazy" decoding="async" />`;
      return `
      <figure class="cmp">
        <div class="cmp__frame" style="--pos: 50%">
          <div class="device-scroll cmp__scroll" data-scroll-label="${esc(b.label || "Before and after pages")}, scrollable">
            <div class="cmp__stack">
              ${img(b.before, "cmp__img")}
              <div class="cmp__after">${img(b.after, "cmp__img")}</div>
            </div>
          </div>
          <span class="cmp__tag cmp__tag--before label" aria-hidden="true"><span class="cmp__tagShort">Before</span><span class="cmp__tagLong">${esc(b.before.title || "Before")}</span></span>
          <span class="cmp__tag cmp__tag--after label" aria-hidden="true"><span class="cmp__tagShort">After</span><span class="cmp__tagLong">${esc(b.after.title || "After")}</span></span>
          <input class="cmp__range" type="range" min="0" max="100" value="50" step="1" aria-label="${esc(b.rangeLabel || "Reveal more of the before or after page")}" aria-valuetext="50% after" />
          <div class="cmp__line" aria-hidden="true"><span class="cmp__handle"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}${b.hint ? ` <span class="device-pair__hint">${esc(b.hint)}</span>` : ""}</figcaption>` : ""}
      </figure>`;
    },

    stats: (b) => `
      <ul class="cs-stats" data-count="${b.items.length}">
        ${b.items.map((s) => `<li class="cs-stat"><span class="cs-stat__value">${esc(s.value)}</span><span class="cs-stat__label">${esc(s.label)}</span></li>`).join("")}
      </ul>`,

    process: (b) => `
      <nav class="cs-process" aria-label="${esc(b.label || "Research steps")}">
        <ol>
          ${b.items.map((s, i) => `<li><a href="#${esc(s.id)}"><span class="cs-process__num">${String(i + 1).padStart(2, "0")}</span>${esc(s.label)}</a></li>`).join("")}
        </ol>
      </nav>`,

    step: (b) => `
      <h3 class="cs-step"${b.id ? ` id="${esc(b.id)}"` : ""}>${b.num ? `<span class="cs-step__num label">${esc(b.num)}</span>` : ""}${esc(b.title)}</h3>`,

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
            (c, i) => `<li class="cs-card${c.chosen ? " cs-card--chosen" : ""}">
              ${b.numbered ? `<span class="pf-marker cs-card__num" aria-hidden="true">${i + 1}</span>` : ""}
              ${c.chosen ? `<span class="cs-card__chosen label">Chosen</span>` : ""}
              <h${b.level || 4} class="cs-card__title">${esc(c.title)}</h${b.level || 4}>
              <p class="cs-card__body">${rich(c.body)}</p>
            </li>`
          )
          .join("")}
      </ul>`,

    columns: (b) => `
      <ul class="cs-columns" data-count="${b.items.length}">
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

    // Data table (token mapping, before/after diff). Phones: each row becomes a
    // stacked card, every cell labelled with its column name, so nothing
    // scrolls sideways. 768px+: a normal table. Cells support **bold** and `code`.
    table: (b) => {
      const cell = (v) => rich(v).replace(/`([^`]+)`/g, "<code>$1</code>");
      return `
      <figure class="cs-table">
        <table>
          ${b.caption ? `<caption class="pf-figure__caption">${rich(b.caption)}</caption>` : ""}
          <thead><tr>${b.columns.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${b.rows
              .map(
                (row) =>
                  `<tr>${row
                    .map((v, i) =>
                      i === 0
                        ? `<th scope="row" data-label="${esc(b.columns[0])}">${cell(v)}</th>`
                        : `<td data-label="${esc(b.columns[i])}">${cell(v)}</td>`
                    )
                    .join("")}</tr>`
              )
              .join("")}
          </tbody>
        </table>
      </figure>`;
    },

    // Token flow: each row traces one token Primitive → Semantic → Code →
    // On screen. Values that differ by surface are rendered twice
    // (data-show="light|dark"); the toggle (setupTokenFlow) flips data-mode
    // on the figure. Rows sit in titled groups (b.groups, or b.rows alone).
    // Preview = a colour block plus a text label on the surface: "fill" fills
    // the block, "text" colours the label, "ring" outlines the block.
    // "surface" (background-type tokens) drops the block and fills the whole
    // canvas with the token, so it reads as a background, not a swatch.
    // Under 1024px a row is a compact card (labelled lines + preview on the
    // right); 1024px+: four columns with → under one shared header row.
    tokenFlow: (b) => {
      const hex = (v) => (/^#[0-9a-f]{3,8}$/i.test(v || "") ? v : "transparent");
      const both = (pair, fmt) =>
        ["light", "dark"].map((m) => `<span data-show="${m}">${fmt(pair[m], m)}</span>`).join("");
      const vars = (name, pair) => (pair ? `--${name}-l:${hex(pair.light)};--${name}-d:${hex(pair.dark)};` : "");
      const stage = (i) => `<p class="tf__stage label">${esc(b.stages[i].title)}</p>`;
      const arrow = `<span class="tf__arrow" aria-hidden="true"></span>`;
      const surface = vars("surface", b.surface) + vars("ink", b.ink);
      const row = (r) => {
        const p = r.primitive;
        const tok = { light: p.light[1], dark: p.dark[1] };
        const stock = r.semantic.stock;
        const changed = stock.light !== p.light[0] || stock.dark !== p.dark[0];
        const stockText = (v, m) => (v === p[m][0] ? "same as shadcn" : `was <code>${esc(v)}</code> in shadcn`);
        const pv = r.preview || { kind: "fill", label: r.semantic.name };
        return `<li class="tf__row">
          <div class="tf__cell tf__cell--prim">${stage(0)}
            <p class="tf__token"><span class="tf__swatch" style="${vars("sw", tok)}" aria-hidden="true"></span><code>${both({ light: p.light[0], dark: p.dark[0] }, esc)}</code></p>
            <p class="tf__meta">${both(tok, esc)}</p>
          </div>${arrow}
          <div class="tf__cell tf__cell--sem">${stage(1)}
            <p class="tf__token"><code class="tf__name">${esc(r.semantic.name)}</code></p>
            <p class="tf__meta${changed ? " tf__meta--changed" : ""}">${both(stock, stockText)}</p>
          </div>${arrow}
          <div class="tf__cell tf__cell--code">${stage(2)}
            <p class="tf__token tf__token--stack">${r.code.map((c) => `<code>${esc(c)}</code>`).join("")}</p>
          </div>${arrow}
          <div class="tf__cell tf__cell--view">
            <div class="tf__canvas tf__canvas--${esc(pv.kind)}" style="${surface}${vars("tok", tok)}">
              ${pv.kind === "surface" ? "" : `<span class="tf__block" aria-hidden="true"></span>`}
              <span class="tf__sample">${esc(pv.label)}</span>
            </div>
          </div>
        </li>`;
      };
      const groups = b.groups || [{ rows: b.rows }];
      const body = groups
        .map(
          (g) => `
        ${g.title ? `<p class="tf__group"><span class="tf__group-title">${esc(g.title)}</span>${g.note ? `<span class="tf__group-note">${esc(g.note)}</span>` : ""}</p>` : ""}
        <ol class="tf__rows">${g.rows.map(row).join("")}</ol>`
        )
        .join("");
      return `
      <figure class="tf" data-mode="light" aria-label="${esc(b.label || "Token flow")}">
        <div class="tf__bar">
          <p class="tf__title">${esc(b.title || "")}</p>
          <div class="tf__toggle" role="group" aria-label="${esc((b.modes && b.modes.label) || "Colour mode")}">
            <button type="button" data-set-mode="light" aria-pressed="true">${esc((b.modes && b.modes.light) || "Light")}</button>
            <button type="button" data-set-mode="dark" aria-pressed="false">${esc((b.modes && b.modes.dark) || "Dark")}</button>
          </div>
        </div>
        <div class="tf__head" aria-hidden="true">
          ${b.stages.map((s, i) => `<div><span class="label">${String(i + 1).padStart(2, "0")} · ${esc(s.title)}</span><span class="tf__note">${esc(s.note)}</span></div>`).join("")}
        </div>
        ${body}
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Prop mirror: a redrawn Figma properties panel, the rendered component and
    // its code, driven by one shared state (setupPropMirror). Each prop lists
    // { label (Figma), value (code) } options; a prop with code: null (State)
    // maps to classes/attributes instead of a prop. Phone: panel, preview and
    // code stack; 1024px+: three columns.
    propMirror: (b) => {
      const uid = `pm-${esc(b.id || "mirror")}`;
      const groups = b.props
        .map(
          (p, gi) => `
          <fieldset class="pm__group">
            <legend class="pm__legend">${esc(p.figma)}${p.code ? ` <code>${esc(p.code)}</code>` : ' <span class="pm__nocode">no prop in code</span>'}</legend>
            <div class="pm__options">
              ${p.options
                .map(
                  (o, oi) => `<label class="pm__option">
                    <input type="radio" name="${uid}-${gi}" value="${esc(o.value)}" data-prop="${esc(p.key)}"${oi === 0 ? " checked" : ""} />
                    <span>${esc(o.label)}</span>
                  </label>`
                )
                .join("")}
            </div>
          </fieldset>`
        )
        .join("");
      return `
      <figure class="pm" data-mirror='${esc(JSON.stringify({ component: b.component, text: b.text, props: b.props }))}' aria-label="${esc(b.label || "Figma properties mirrored in code")}">
        <div class="pm__grid">
          <div class="pm__panel">
            <p class="pm__head label">Figma · properties</p>
            ${groups}
          </div>
          <div class="pm__preview">
            <p class="pm__head label">Rendered</p>
            <div class="pm__stage"><span class="pm-btn" aria-hidden="true"></span></div>
          </div>
          <div class="pm__code">
            <p class="pm__head label">Code · shadcn/ui</p>
            <pre><code aria-live="polite"></code></pre>
          </div>
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Type specimen: weights strip, then the responsive scale (role | desktop |
    // mobile & tablet). Samples use the project's own font stack (b.family),
    // which falls back to the site font where that font isn't installed.
    // Phone: each role stacks; 768px+: three columns.
    typeScale: (b) => {
      const fam = esc(b.family || "inherit");
      const entry = ([token, px, weight, name]) => `
        <li class="ts__entry">
          <span class="ts__sample" style="font-size:${Number(px)}px;font-weight:${Number(weight)}" aria-hidden="true">Ag</span>
          <span class="ts__meta"><code>${esc(token)}</code> ${Number(px)}px${name ? ` · ${esc(name)}` : ""}</span>
        </li>`;
      const list = (items) => `<ul class="ts__list">${items.map(entry).join("")}</ul>`;
      return `
      <figure class="ts" style="--ts-family:${fam}" aria-label="${esc(b.label || "Type scale")}">
        <ul class="ts__weights">
          ${b.weights
            .map(
              (w) => `<li class="ts__weight">
                <span class="ts__aa" style="font-weight:${Number(w.value)}" aria-hidden="true">Aa</span>
                <span class="ts__wname">${esc(w.name)} <code>${esc(w.token)}</code> ${Number(w.value)}</span>
                <span class="ts__use">${esc(w.use)}</span>
              </li>`
            )
            .join("")}
        </ul>
        <div class="ts__scale">
          <div class="ts__head" aria-hidden="true"><span class="label">Role</span><span class="label">Desktop</span><span class="label">Mobile &amp; tablet</span></div>
          ${b.rows
            .map(
              (r) => `<div class="ts__row">
                <p class="ts__role">${esc(r.role)}</p>
                <div class="ts__col"><p class="ts__colLabel label">Desktop</p>${list(r.desktop)}</div>
                <div class="ts__col"><p class="ts__colLabel label">Mobile &amp; tablet</p>${r.mobile ? list(r.mobile) : '<p class="ts__same">Same as desktop</p>'}</div>
              </div>`
            )
            .join("")}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Architecture before/after: two panels of stacked tiers (top → bottom,
    // ↓ between tiers), each tier a row of nodes. Node kind: "future"
    // (dashed), "out" (out of scope, struck), "flag" (where it broke).
    // Phone: panels stack; 1024px+: side by side.
    // Optional per panel: chosen (green "Chosen" badge), steps (the update
    // path as a chain, with its count shown large so the two panels compare
    // at a glance), stepsLabel (text after the count).
    archDiff: (b) => `
      <figure class="arch" aria-label="${esc(b.label || "Architecture before and after")}">
        <div class="arch__panels">
          ${b.panels
            .map(
              (pn) => `<section class="arch__panel${pn.current ? " arch__panel--current" : ""}" aria-label="${esc(pn.title)}">
                <p class="arch__head"><span class="arch__title label">${esc(pn.title)}</span>${pn.chosen ? `<span class="arch__chosen label">Chosen</span>` : ""}</p>
                ${
                  pn.steps
                    ? `<div class="arch__path">
                        <p class="arch__count"><span class="arch__countNum">${pn.steps.length}</span> ${esc(pn.stepsLabel || "steps to ship a fix")}</p>
                        <ol class="arch__steps">${pn.steps.map((s) => `<li><span class="arch__step">${esc(s)}</span></li>`).join("")}</ol>
                      </div>`
                    : ""
                }
                <ol class="arch__tiers">
                  ${pn.tiers
                    .map(
                      (t) => `<li class="arch__tier">
                        ${t.label ? `<p class="arch__tierLabel">${esc(t.label)}</p>` : ""}
                        <ul class="arch__nodes">
                          ${t.nodes
                            .map(
                              (n) => `<li class="arch__node${n.kind ? ` arch__node--${esc(n.kind)}` : ""}">
                                <span class="arch__name">${esc(n.name)}</span>
                                ${n.note ? `<span class="arch__note">${esc(n.note)}</span>` : ""}
                              </li>`
                            )
                            .join("")}
                        </ul>
                      </li>`
                    )
                    .join("")}
                </ol>
                ${pn.footnote ? `<p class="arch__foot"><span class="label">${esc(pn.footnoteLabel || "Update path")}</span><span>${rich(pn.footnote)}</span></p>` : ""}
              </section>`
            )
            .join("")}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`,

    // Super Card: a CMS component rendered from its fields, with the author
    // controls (Figma boolean props = Sitecore fields = Storybook controls)
    // above it. Controls only set data-* on the figure; CSS does the rest
    // (setupSuperCard). Numbered marks on the first card key into the legend.
    // Phone: controls wrap, desktop view scrolls sideways inside its stage.
    superCard: (b) => {
      const uid = `sc-${esc(b.id || "card")}`;
      const ICONS = {
        truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
        percent: '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m15 9-6 6"/><path d="M9 9h.01"/><path d="M15 15h.01"/>',
        check: '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
        gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5C9.5 3 11 5 12 8c1-3 2.5-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
        phone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
      };
      const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ""}</svg>`;
      const mark = (n, first) => (first ? `<span class="sc-mark">${n}</span>` : "");
      const h = b.header;
      const card = (c, i) => {
        const m = i === 0;
        return `<article class="sc-card${c.flag ? " sc-card--flagged" : ""}">
          <div class="sc-card__in">
            ${c.flag ? `<span class="sc-card__flag">${esc(c.flag)}</span>` : ""}
            <div class="sc-card__img sc-field">${mark(3, m)}</div>
            <p class="sc-card__eyebrow">${esc(c.eyebrow)}</p>
            <h3 class="sc-card__title sc-field">${mark(4, m)}${esc(c.title)}</h3>
            <p class="sc-card__desc sc-field">${mark(5, m)}${esc(c.description)}</p>
            <ul class="sc-card__features sc-field">${mark(6, m)}${c.features.map(([k, t, sup]) => `<li>${icon(k)}<span>${esc(t)}${sup ? `<sup>${esc(sup)}</sup>` : ""}</span></li>`).join("")}</ul>
            <p class="sc-card__price sc-field">${mark(7, m)}<span class="sc-p__cur">$</span><span class="sc-p__int">${esc(c.price[0])}</span>${c.price[1] ? `<span class="sc-p__dec">${esc(c.price[1])}</span>` : ""}<span class="sc-p__term">${esc(c.price[2])}</span></p>
            ${c.priceNote ? `<p class="sc-card__pnote">${esc(c.priceNote)}</p>` : ""}
            <span class="sc-card__cta sc-field">${mark(8, m)}${esc(c.cta)}</span>
            <span class="sc-card__terms">${esc(c.terms)}</span>
          </div>
        </article>`;
      };
      const chip = (type, name, value, label, checked) =>
        `<label class="pm__option"><input type="${type}" name="${name}" value="${esc(value)}"${checked ? " checked" : ""} /><span>${esc(label)}</span></label>`;
      const radios = (key, legend, opts) => `
        <fieldset class="pm__group" data-key="${key}">
          <legend class="pm__legend">${esc(legend)}</legend>
          <div class="pm__options">${opts.map(([v, l], i) => chip("radio", `${uid}-${key}`, v, l, i === 0)).join("")}</div>
        </fieldset>`;
      const views = [["desktop", "Desktop"], ["stack", "Mobile · stacked"], ["scroll", "Mobile · scroll"]];
      return `
      <figure class="sc" data-style="default" data-view="desktop" ${b.toggles.map((t) => `data-${esc(t.key)}="on"`).join(" ")} aria-label="${esc(b.label || "CMS component with author controls")}">
        <div class="sc__controls">
          ${radios("style", "Card style", b.styles.map((s) => [s.value, s.label]))}
          <fieldset class="pm__group">
            <legend class="pm__legend">Fields</legend>
            <div class="pm__options sc-switches">${b.toggles
              .map(
                // Show/hide fields are on/off switches, not chips: a native
                // checkbox with role="switch", so screen readers say "on/off".
                (t) => `<label class="sc-switch"><input type="checkbox" role="switch" name="${uid}-${esc(t.key)}" value="${esc(t.key)}" checked /><span class="sc-switch__track" aria-hidden="true"></span><span class="sc-switch__label">${esc(t.label)}</span></label>`
              )
              .join("")}</div>
          </fieldset>
          ${radios("view", "View", views)}
        </div>
        <div class="sc__stage" aria-hidden="true">
          <div class="sc__frame">
            <header class="sc-head">
              <p class="sc-head__eyebrow">${mark(1, true)}${esc(h.eyebrow)}</p>
              <p class="sc-head__title">${esc(h.title)}</p>
              <p class="sc-head__body">${mark(2, true)}${esc(h.body)}</p>
            </header>
            <div class="sc__cards">${b.cards.map(card).join("")}</div>
            <div class="sc__dots"><span></span><span></span><span></span></div>
          </div>
        </div>
        <ol class="sc__legend">${b.legend.map((l) => `<li>${rich(l)}</li>`).join("")}</ol>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Section spacing, drawn to scale: each frame stacks Sections whose
    // padding bands (side, block) and slot height are in design px, scaled
    // by the frame's width in CSS (--u). The seam label shows the two block
    // paddings adding up. Specs below repeat the numbers as text.
    spacing: (b) => {
      const frame = (fr) => {
        const specs = spacingSpecs(fr);
        return `<div class="sp__frame" style="--w:${+fr.width};--side:${+fr.side};--block:${+fr.block};--slot:${+fr.slot}">
          <p class="sp__title label">${esc(fr.title)}</p>
          <div class="sp__canvas" aria-hidden="true">
            ${fr.sections
              .map(
                (name, i) => `<div class="sp__section">
                  ${i === 0 ? `<span class="sp__top">${+fr.block}</span>` : `<span class="sp__seam">${+fr.block} + ${+fr.block} = ${2 * fr.block}</span>`}
                  <div class="sp__slot"><span class="sp__slotName">${esc(name)}</span><span class="sp__slotNote">component slot</span></div>
                </div>`
              )
              .join("")}
          </div>
          <dl class="sp__specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
        </div>`;
      };
      return `<figure class="sp" aria-label="${esc(b.label || "Section spacing")}">
        <div class="sp__frames">${b.frames.map(frame).join("")}</div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`;
    },

    // Spacing scale (Carbon-style, compact): step, px (base × step) and a
    // square drawn at true size. Optional notes mark where a step is used.
    spacingScale: (b) => `
      <figure class="ss" aria-label="${esc(b.label || "Spacing scale")}">
        <table class="ss__table">
          <thead><tr><th scope="col">Step</th><th scope="col">px</th><th scope="col">Example</th><th scope="col">Used for</th></tr></thead>
          <tbody>
            ${b.steps
              .map((s) => {
                const px = s * (b.base || 4);
                const note = b.notes && b.notes[s];
                return `<tr${note ? ' class="ss__row--used"' : ""}><td><code>${esc(s)}</code></td><td>${px}</td><td><span class="ss__swatch" style="--px:${px}" aria-hidden="true"></span></td><td>${note ? esc(note) : ""}</td></tr>`;
              })
              .join("")}
          </tbody>
        </table>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`,

    note: (b) => `<p class="cs-note">${rich(b.text)}</p>`,

    // Legend for review marks: items [{ n, text }], where n matches a
    // `marks` box on the screenshots that follow. A real ordered list (value
    // carries the number for screen readers); the red badge is decorative.
    marks: (b) => `
      <ol class="cs-marklist" role="list">
        ${(b.items || [])
          .map((i) => `<li value="${Number(i.n)}"><span class="cs-marklist__num" aria-hidden="true"><span class="pf-markref">${esc(i.n)}</span></span><span>${rich(i.text)}</span></li>`)
          .join("")}
      </ol>`,

    // User flow: stages in order, each with the screens a person passes through.
    // Red numbers point to the same numbers in the "marks" lists. Stacked on
    // phones, one row from 1024px. `loop` closes the flow back to the start.
    userflow: (b) => `
      <figure class="uflow">
        <div class="uflow__panel">
          <ol class="uflow__stages" role="list">
            ${b.stages
              .map((s) => `<li class="uflow__stage"><p class="uflow__title">${esc(s.title)}</p><p class="uflow__goal">${esc(s.goal)}</p><ul class="uflow__nodes" role="list">${s.nodes
                .map((n) => `<li class="uflow__node"><span>${esc(n.label)}</span>${(n.marks || []).length ? `<span class="uflow__marks"><span class="uflow__sr">${n.marks.length === 1 ? "Problem" : "Problems"} </span>${n.marks.map((m) => `<span class="pf-markref">${esc(m)}</span>`).join(" ")}</span>` : ""}</li>`)
                .join("")}</ul></li>`)
              .join("")}
          </ol>
          ${b.loop ? `<p class="uflow__loop">${esc(b.loop)}</p>` : ""}
        </div>
        ${b.caption ? `<figcaption class="pf-figure__caption">${rich(b.caption)}</figcaption>` : ""}
      </figure>`,

    // Library: the component inventory at a glance.
    //  - A scrolling strip of curated examples (native scroll + snap, the next
    //    slide peeks in; arrow buttons on wider screens, setupLibStrip). No
    //    autoplay. Slides: 16:10 image, family label, name, optional note/link.
    //  - "See all N" (<details>) lists every custom component by family.
    //  - Stock shadcn/ui components as one plain line.
    // The custom total is counted from families.
    library: (b, base) => {
      const total = b.families.reduce((n, f) => n + f.items.length, 0);
      const name = (it) => (it.href ? `<a class="text-link" href="${esc(it.href)}">${esc(it.name)}</a>` : esc(it.name));
      const slide = (sl) => `
          <li class="lib-slide">
            <div class="pf-figure__frame pf-figure__frame--ratio" style="--ratio: 16 / 10">${media(base, sl.image, "[TODO: add component image]")}</div>
            <p class="lib-slide__family label">${esc(sl.family)}</p>
            <h3 class="lib-slide__name">${name(sl)}</h3>
            ${sl.note ? `<p class="lib-slide__note">${esc(sl.note)}</p>` : ""}
          </li>`;
      const fam = (f) => `
            <div class="lib-all__fam">
              <h4 class="lib-all__title">${esc(f.title)} <span class="lib-all__count">${f.items.length}</span></h4>
              <ul>${f.items.map((it) => `<li>${name(it)}${it.note ? `<span class="lib-all__note">${esc(it.note)}</span>` : ""}</li>`).join("")}</ul>
            </div>`;
      return `
      <div class="lib">
        <div class="lib-strip">
          <div class="lib-strip__head">
            <p class="lib__summary">${rich(b.summary.replace("{total}", String(total)))}</p>
            <div class="lib-strip__nav">
              <button type="button" class="lib-strip__btn" data-dir="-1" aria-label="Previous components">←</button>
              <button type="button" class="lib-strip__btn" data-dir="1" aria-label="Next components">→</button>
            </div>
          </div>
          <ul class="lib-strip__track" tabindex="0" aria-label="Custom component examples, scrollable">${(b.slides || []).map(slide).join("")}</ul>
          <details class="lib-all">
            <summary>See all ${total} custom components</summary>
            <div class="lib-all__grid">${b.families.map(fam).join("")}</div>
          </details>
        </div>
        ${b.stock ? `<p class="lib__stock"><span class="label">${esc(b.stock.label)}</span><span>${b.stock.items.map(esc).join(" · ")}</span></p>` : ""}
      </div>`;
    },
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

    // TL;DR: three cards (Problem → Key decision → Outcome), Lucide icons.
    // Unshipped work swaps "Outcome" for "Success metrics" with a target icon,
    // unless tldr.measured says the outcome was observed (e.g. a playtest).
    const TLDR_ICONS = {
      problem: '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
      decision: '<path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/><path d="m15 9 6-6"/>',
      outcome: '<path d="M21.8 10A10 10 0 1 1 17 3.33"/><path d="m9 11 3 3L22 4"/>',
      metrics: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    };
    const tldrCard = (icon, key, text) => `
          <li class="pf-tldr__card">
            <span class="pf-tldr__icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${TLDR_ICONS[icon]}</svg></span>
            <h3 class="pf-tldr__key">${key}</h3>
            <p class="pf-tldr__text">${esc(text)}</p>
          </li>`;
    const unshipped = p.status && p.status !== "Shipped";
    const tldr = p.tldr
      ? `
      <section class="pf-tldr" aria-labelledby="tldr-title">
        <h2 class="pf-tldr__label label" id="tldr-title">TL;DR</h2>
        <ul class="pf-tldr__list">
          ${tldrCard("problem", "Problem", p.tldr.problem)}
          ${tldrCard("decision", "Key decision", p.tldr.decision)}
          ${(() => {
            // tldr.measured: the outcome is an observed result (e.g. a playtest), not a target.
            const target = unshipped && !p.tldr.measured;
            return tldrCard(target ? "metrics" : "outcome", target ? "Success metrics" : "Outcome", p.tldr.outcome);
          })()}
        </ul>
      </section>`
      : "";

    // Sections carry no number: 01, 02… belong to the sub-steps inside them.
    // Each section opens on a hairline with its section-nav name as an eyebrow,
    // so the two heading levels use different kinds of marker.
    const body = sections
      .map(
        (s) => `
        <section class="case-section" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-title">
          ${s.nav ? `<p class="case-section__eyebrow label" aria-hidden="true">${esc(s.nav)}</p>` : ""}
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
        ${p.thesis ? `<p class="case-header__thesis">${rich(p.thesis)}</p>` : ""}
        <dl class="meta-strip">
          ${meta.map(([k, v]) => `<div class="meta-strip__item"><dt class="label">${esc(k)}</dt><dd>${metaValue(v)}</dd></div>`).join("")}
          ${links ? `<div class="meta-strip__item"><dt class="label">Links</dt><dd class="meta-strip__links">${links}</dd></div>` : ""}
        </dl>
        ${caseHero(base, p)}
      </header>

      ${tldr}
      ${body}
      ${p.footnote ? `<p class="case-footnote meta">${rich(p.footnote)}</p>` : ""}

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
    setupTokenFlow(root);
    setupPropMirror(root);
    setupSuperCard(root);
    setupLibStrip(root);
    setupLoopVideos(root);
    setupCompareSliders(root);
    setupLightbox(root);
    setupDeviceScroll(root);
    setupPrototypeEmbed(root);
    if (window.setupDuoFold) window.setupDuoFold(root);
  }

  /* ---------- Prototype embed: lazy iframe at 768px+ ---------- */
  function setupPrototypeEmbed(root) {
    const wide = window.matchMedia("(min-width: 768px)");
    root.querySelectorAll("[data-proto-embed]").forEach((fig) => {
      const stage = fig.querySelector(".cs-proto__stage");
      const load = () => {
        if (!wide.matches || fig.classList.contains("is-live")) return;
        const frame = document.createElement("iframe");
        frame.className = "cs-proto__frame";
        frame.src = fig.dataset.src;
        frame.title = fig.dataset.title;
        frame.loading = "lazy";
        stage.appendChild(frame);
        fig.classList.add("is-live");
      };
      if (!("IntersectionObserver" in window)) return load();
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting) && wide.matches) {
            load();
            io.disconnect();
          }
        },
        { rootMargin: "400px 0px" }
      );
      io.observe(fig);
      // A window widened past 768px after the block scrolled by.
      wide.addEventListener("change", () => {
        if (wide.matches) io.observe(fig);
      });
    });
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

  /* ---------- Token flow: Light / Dark toggle ---------- */
  function setupTokenFlow(root) {
    root.querySelectorAll(".tf").forEach((fig) => {
      const buttons = fig.querySelectorAll("[data-set-mode]");
      buttons.forEach((btn) =>
        btn.addEventListener("click", () => {
          fig.dataset.mode = btn.dataset.setMode;
          buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        })
      );
    });
  }

  /* ---------- Loop videos: play while on screen, one Pause/Play button ---------- */
  // Plays only while at least a quarter of it is visible, so it never runs
  // (or downloads) off screen. Pausing by hand sticks until the reader presses
  // Play again. With reduced motion it never starts on its own: the poster
  // shows and the button lets the reader opt in.
  function setupLoopVideos(root) {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.querySelectorAll("video[data-loop-video]").forEach((video) => {
      const btn = video.parentElement.querySelector(".cs-video__toggle");
      let heldByUser = reduce;
      const label = () => (btn.textContent = video.paused ? "Play" : "Pause");
      video.addEventListener("play", label);
      video.addEventListener("pause", label);
      btn.addEventListener("click", () => {
        heldByUser = !video.paused;
        if (video.paused) video.play().catch(label);
        else video.pause();
      });
      new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !heldByUser) video.play().catch(label);
          else if (!entry.isIntersecting) video.pause();
        },
        { threshold: 0.25 }
      ).observe(video);
    });
  }

  /* ---------- Library strip: arrow buttons scroll by one view; ends disable ---------- */
  function setupLibStrip(root) {
    root.querySelectorAll(".lib-strip").forEach((strip) => {
      const track = strip.querySelector(".lib-strip__track");
      const [prev, next] = strip.querySelectorAll(".lib-strip__btn");
      if (!track || !prev || !next) return;
      const smooth = () => (matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
      const step = () => {
        const first = track.querySelector(".lib-slide");
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const w = first ? first.offsetWidth + gap : track.clientWidth;
        return Math.max(w, Math.floor(track.clientWidth / w) * w);
      };
      const update = () => {
        const max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max;
      };
      [prev, next].forEach((btn) =>
        btn.addEventListener("click", () => track.scrollBy({ left: Number(btn.dataset.dir) * step(), behavior: smooth() }))
      );
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update();
    });
  }

  /* ---------- Super Card: controls → data-* on the figure; CSS renders ---------- */
  function setupSuperCard(root) {
    root.querySelectorAll(".sc").forEach((fig) => {
      const cards = fig.querySelector(".sc__cards");
      const dots = [...fig.querySelectorAll(".sc__dots span")];
      const setDot = () => {
        const w = cards.firstElementChild ? cards.firstElementChild.offsetWidth : 1;
        const i = Math.min(dots.length - 1, Math.round(cards.scrollLeft / w));
        dots.forEach((d, j) => d.classList.toggle("is-on", j === i));
      };
      fig.addEventListener("change", (e) => {
        const input = e.target;
        if (input.type === "checkbox") fig.dataset[input.value] = input.checked ? "on" : "off";
        else fig.dataset[input.closest("[data-key]").dataset.key] = input.value;
        cards.scrollLeft = 0;
        setDot();
      });
      cards.addEventListener("scroll", setDot, { passive: true });
      // Phones open on the mobile view the reader is actually using.
      if (!matchMedia("(min-width: 1024px)").matches) {
        const scroll = fig.querySelector('[data-key="view"] input[value="scroll"]');
        scroll.checked = true;
        fig.dataset.view = "scroll";
      }
      setDot();
    });
  }

  /* ---------- Prop mirror: one state drives panel, preview and code ---------- */
  function setupPropMirror(root) {
    root.querySelectorAll(".pm").forEach((fig) => {
      let cfg;
      try {
        cfg = JSON.parse(fig.dataset.mirror);
      } catch (e) {
        return;
      }
      const btn = fig.querySelector(".pm-btn");
      const code = fig.querySelector(".pm__code code");
      const render = () => {
        const state = {};
        fig.querySelectorAll("input:checked").forEach((i) => (state[i.dataset.prop] = i.value));
        const attrs = [];
        const notes = [];
        cfg.props.forEach((p) => {
          const opt = p.options.find((o) => o.value === state[p.key]) || p.options[0];
          if (p.code) attrs.push(`${p.code}="${opt.value}"`);
          if (opt.attr) attrs.push(opt.attr);
          if (opt.note) notes.push(`{/* ${opt.note} */}`);
        });
        const iconOnly = state.size === "icon";
        if (iconOnly) attrs.push(`aria-label="${cfg.text}"`);
        const child = iconOnly ? "<Icon />" : `<Icon /> ${cfg.text}`;
        code.textContent = [`<${cfg.component}`, ...attrs.map((a) => `  ${a}`), `>`, `  ${child}`, `</${cfg.component}>`, ...notes].join("\n");
        btn.className = ["pm-btn", ...Object.entries(state).map(([k, v]) => `pm-btn--${k}-${v}`)].join(" ");
        btn.innerHTML = `<span class="pm-btn__icon"></span>${iconOnly ? "" : `<span class="pm-btn__text">${esc(cfg.text)}</span>`}`;
      };
      fig.addEventListener("change", render);
      render();
    });
  }

  /* ---------- Lightbox (native <dialog>: Esc, focus trap and focus return built in) ---------- */
  // Scrollable device screens are desktop-only. When the media query matches,
  // each screen becomes a named, focusable region so keyboard users can scroll
  // it with the arrow keys; otherwise it adds no extra tab stop.
  // Keep this query in sync with the one in styles.css.
  const DEVICE_SCROLL_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
  /* ---------- Before/after slider ---------- */
  // One position (0–100, % of the window from the left that shows "before")
  // drives the clip, the line and the range input. Dragging the handle uses
  // pointer capture so it keeps tracking outside the 44px hit zone; wheel over
  // the handle still scrolls the window underneath.
  function setupCompareSliders(root) {
    root.querySelectorAll(".cmp__frame").forEach((frame) => {
      const range = frame.querySelector(".cmp__range");
      const line = frame.querySelector(".cmp__line");
      const scroller = frame.querySelector(".cmp__scroll");
      const set = (v) => {
        const pos = Math.min(100, Math.max(0, v));
        frame.style.setProperty("--pos", `${pos}%`);
        range.value = Math.round(pos);
        range.setAttribute("aria-valuetext", `${100 - Math.round(pos)}% after`);
      };
      const fromPointer = (e) => {
        const r = frame.getBoundingClientRect();
        set(((e.clientX - r.left) / r.width) * 100);
      };
      range.addEventListener("input", () => set(+range.value));
      line.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        line.setPointerCapture(e.pointerId);
        frame.classList.add("is-dragging");
        fromPointer(e);
      });
      line.addEventListener("pointermove", (e) => {
        if (line.hasPointerCapture(e.pointerId)) fromPointer(e);
      });
      const end = (e) => {
        if (line.hasPointerCapture(e.pointerId)) line.releasePointerCapture(e.pointerId);
        frame.classList.remove("is-dragging");
      };
      line.addEventListener("pointerup", end);
      line.addEventListener("pointercancel", end);
      line.addEventListener("wheel", (e) => scroller.scrollBy(0, e.deltaY), { passive: true });
    });
  }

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
