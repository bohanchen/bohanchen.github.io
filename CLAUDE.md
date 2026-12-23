# CLAUDE.md — Portfolio Website Guidelines

## 1. Project Context & Goal
- **Objective:** Build an editorial, high-craft personal portfolio inspired by top Big Tech portfolios on Cofolios (`cofolios.com`), engineered to pass a <60-second recruiter and hiring-manager scan at tier-1 tech companies.
- **Starting Point:** Refactoring the existing `bohanchen.github.io` repository while keeping builds 100% compatible with GitHub Pages (static output, clean relative/root paths, zero server dependencies).
- **Core Content:** **6 flagship projects**, each linking to a full, structured case study view.

## 2. Mobile-First Engineering Mandate (Non-Negotiable)
Design and write all CSS **mobile-first** (`375px` baseline viewport), scaling up with `min-width` breakpoints (`640px`, `768px`, `1024px`)—never desktop-first `max-width` overrides.
- **Fluid Typography & Spacing:** Use CSS `clamp()` for headings and section rhythm so type and padding scale smoothly across phones, tablets, and wide monitors without awkward wrapping.
- **Touch & Thumb Ergonomics:** Every interactive element (nav links, project cards, case study jump-links, copy-email button) must have a minimum `44x44px` tap target and generous spacing (`>= 8px` gap) to prevent mis-taps.
- **Mobile Navigation:** Keep top navigation lightweight and accessible on small screens—either a clean single-row bar (`Work`, `About`, `Resume`, `Email`) or an accessible slide-down drawer with `Escape` key and focus-trap support. Never hide critical contact or resume links behind buried menus.
- **Responsive Media:** Constrain all images and videos with explicit `aspect-ratio` (`16/10` or `4/3`) and `object-fit: cover` so mobile viewports never suffer horizontal overflow (`overflow-x`) or layout shift (CLS).

## 3. Aesthetic Direction & Anti-Generic Guardrails ("Cofolios Standard")
Avoid the "AI-generated template" look at all costs.
- **Strictly Forbidden Clichés:**
  - NO centered hero text with rainbow/purple gradient headlines or wave emojis (`👋`).
  - NO floating glassmorphism blobs, animated particle backgrounds, or heavy SaaS-style box shadows (`box-shadow: 0 20px 50px...`).
  - NO rainbow skill-bar percentages, stock device-mockup images or ad-hoc device frames, or bulky colored tag clouds (max 2–3 muted metadata labels per card).
  - NO generic "Get in Touch" contact forms—use direct one-click email copy + clean text links.
- **What to Do Instead (Editorial Restraint):**
  - **Left-Aligned, Asymmetric Editorial Hierarchy:** Left-aligned typography with crisp optical alignment, clear typographic scale, and tight display tracking (`-0.025em`).
  - **Surface & Ink Discipline:** Warm off-white or pure paper canvas (`#FAFAFA` / `#FFFFFF`), deep charcoal ink (`#111111`), muted secondary ink (`#555555`), and crisp `1px` hairline dividers (`#E5E5E5`). Let the 6 project visuals provide the color.
  - **Centralized Design Tokens:** Define all colors, spacing steps, radii, and type scales as CSS custom properties (`:root`) first—no magic numbers scattered across components.
  - **Standard Device Mockups (still screens: only these two are allowed):** When a screen is shown on devices, use the existing CSS laptop + phone pair, or the iPhone Duo frame below for foldable screens. Don't build a new frame or use mockup images. A project opts in with a `heroDevices` entry in `data/projects.js`; it renders through `caseHero()` in `JS/projects.js` and the `.device-*` rules in `CSS/styles.css`. Keep these fixed:
    - Laptop screen `1440×960` (3:2), phone screen `390×844`.
    - Laptop: flat black bezel (`--device-bezel`). Phone: iPhone 18 Pro front, with a thin silver rim (`--device-rim`), black bezel, side buttons and a Dynamic Island (22.6% of the body width). Flat fills only, no shadows or shading.
    - The strip behind the Dynamic Island matches the app: set `statusBar` on the image to the app's top-bar colour, or to `false` when the image already has its own blank status area.
    - `gamsio/prototype/index.html` draws its own copy of the phone at a fixed 424px. Change both together.
    - Scrolling inside the screens only on desktop with a mouse (`(min-width: 1024px) and (hover: hover) and (pointer: fine)`, mirrored in `DEVICE_SCROLL_QUERY` in the JS), with the scrollbar hidden. A still, top-cropped image everywhere else.
    - Before use, crop the 16px scrollbar strip off the right edge of desktop canvas exports.
  - **iPhone Duo Frame (foldable screens only):** a `grid` block with `layout: "duo"` in `data/projects.js`; it renders through `deviceDuo()` in `JS/projects.js` and the `.device-duo` rules in `CSS/styles.css`. Keep these fixed:
    - Set `pose` on each figure: `open` (951×669 screen), `closed` (466×678) or `tabletop` (669×951, the open phone upright).
    - Body proportions come from Apple's published sizes: open 164.6×117.8 mm, closed 84.1×117.8 mm. Devices in a row share one height.
    - Same flat bezel, rim and button colours as the standard phone. No shadows, no drawn fold, no angled views.
    - No Dynamic Island on the open screen (the inner camera is under the display). The closed screen's export includes its own.
  - **iPhone Duo Motion Model (open/close animation only):** a separate, realistic 3D phone for the `fold` block. It lives entirely in `JS/duo-fold.js` (WebGL2, no library), with the stage and controls in the `.fold` rules. Never use it for still screens, and don't restyle the flat frame to match it.
    - Look: thin, rounded, polished titanium that reflects soft studio lights, antenna bands, black glass border, hinge spine. The flat-fill rules above don't apply to it.
    - Motion: the hinge angle drives everything. The picture stays still behind the glass, blur grows toward the free edge, the inner display goes from dark to bright, hardware stays sharp.
    - Always ship it with the switch, the hinge slider, the two framed stills as fallback, and an instant jump under `prefers-reduced-motion`.
    - Screens are square-corner exports; the closed one leaves out its Dynamic Island, because the model draws the camera.
    - Keep the caption's note that it's a recreation, with the source link.
  - **Restrained Motion:** Fast, tactile CSS transitions (`180ms ease-out`) on card hover/focus states (`scale(1.015)` on media frame + subtle border darkening). Respect `prefers-reduced-motion`.

## 4. Information Architecture & Page Structure
1. **Top Navigation:** Sticky minimal bar (`backdrop-filter: blur(12px)`) with Name on the left; `Work`, `About`, `Resume` (PDF), and `Email` on the right.
2. **Hero (Above the Fold on Mobile & Desktop):** full-bleed hairline grid background (`--grid-cell`), fading out at the bottom.
   - Left-aligned positioning headline (1–2 crisp sentences stating discipline, craft, and impact domain).
   - Concise credential line (current role / background / location) + direct links (`Email`, `LinkedIn`, `GitHub`).
   - First project card peeks above or right at the fold on mobile to immediately signal real work.
3. **Selected Work — 6 Flagship Projects:**
   - Single-column stack on mobile (`1fr`, `32px–40px` vertical gap) expanding to one wide row per project on desktop (`1024px+`: 16:10 image left, text right, `40px` column gap, `32px` between rows; image column 7/12 at `1024px`, 2/3 from `1280px`; card padding `8px` phone, `12px` tablet, `16px` desktop, so the inset costs little thumbnail size). Works for any project count, with no half-empty last row.
   - Each card is a container: `--surface` fill, `--radius-lg` corners, the image inset with `--radius-md`; hover darkens the fill to `--surface-hover`. Year, company and status (no index number) sit above the title as ink pills.
   - Card anatomy: High-res `16:10` preview frame → Year / Company / Status as small ink pills (`.pf-pill`: `--ink` fill, `--on-ink` text; monochrome only, never colored) → Project Title → 1-line problem/outcome hook → 2–3 plain-text skill tags (separated by `·`).
4. **Dedicated Case Study View (For Each of the 6 Projects):**
   Structured for a <60-second Big Tech hiring manager scan:
   - **Header & Metadata Strip:** Title, Role, Timeline, Status (`Shipped`, `Prototype`, `Internal Tool`, or `Exploration`), Team/Scope, and Live/Repo links (when applicable).
   - **TL;DR Impact & Outcome Summary:** 3–4 scannable bullets summarizing Problem → Key Decision → Observable Outcome (or Defined Success Metrics for unshipped work).
   - **Narrative Sections:** (1) Context & Problem, (2) Constraints & Key Trade-offs (showing *why* Option B beat Option A), (3) Final Solution & Annotated Artifacts, (4) Outcome, Metrics & Reflection.
   - **Bottom Case Study Switcher:** Seamless `Previous Project` / `Next Project` navigation so reviewers can browse all 6 projects without returning home.
5. **Companies & Clients Banner (homepage, under the hero):** auto-scrolling logo row with a visible `Pause`/`Play` button, paused on hover, and a static wrapping row under `prefers-reduced-motion`. Logo slots stay `[TODO: … logo]` placeholders until real logos are supplied.
6. **Testimonials (homepage, last section):** "What others said" carousel of real quotes only (`[TODO: …]` until supplied). Native horizontal scroll with snap, one dot per testimonial showing which are in view, Previous/Next arrows at the bottom right that switch off at either end.
7. **Footer:** clean footer with direct links. The short bio lives in the hero, left-aligned under the headline; the homepage has no work-history list.
8. **About page (`about.html`):** 3:4 portrait left and an intro bio (the page's `h1`) right, bottom-aligned on desktop; stacked on phones. Below it, "Background": Experience and Education as hairline lists (role · org · dates). Linked as `About` in the top nav.

## 5. Legacy Work, Unshipped Projects & Honest Impact Rules
- **No Fabricated Numbers:** Never invent conversion lifts, user counts, or analytics percentages. When quantitative post-launch metrics are unavailable, structure outcomes around verifiable proxies:
  - Small-sample usability test observations (e.g., task completion or confusion points across tested participants).
  - Scope, flow, or complexity reduction (e.g., steps, clicks, or redundant states eliminated).
  - Engineering/system adoption or roadmap/descoping decisions influenced.
  - Explicit **Success Metrics & Instrumentation Plan** for unshipped or pre-analytics work.
- **Honest Status Labeling:** Support clean status tags (`Shipped`, `0→1 Prototype`, `Internal Tool`, `Unshipped Exploration`) without apologetic disclaimers.
- **Selective Visuals:** Design case study layouts so they look intentional with partial visual sets (2–4 high-leverage screens, flow diagrams, or before/after comparisons) using clear `[TODO: add visual/screenshot]` placeholders rather than expecting 20+ screens per project.

## 6. Technical Architecture & Workflow Rules
- **Single Source of Truth:** Store all 6 projects and case study content in one structured data module (e.g., `src/data/projects.ts` or `_data/projects.yml` matching the existing stack). Layout components must render dynamically from this data.
- **GitHub Pages Safe:** Ensure routing (static HTML pages, hash routes, or proper `404.html` SPA fallback) and asset URLs work cleanly when hosted at `https://bohanchen.github.io/`.
- **Inspect Before Editing:** Read `package.json`, existing HTML/CSS/config files, and folder structure first. Explain any proposed architectural choices briefly before rewriting build tooling.
- **Zero Fabricated Content:** Never invent fake company names, testimonials, or Lorem Ipsum. Insert clear `[TODO: ...]` placeholders wherever real user copy or screenshots are needed.
- **Self-Verification Before Finishing:**
  1. Run the production build and confirm zero errors or broken asset paths.
  2. Audit CSS to confirm mobile-first `min-width` queries, zero horizontal scroll at `375px`, valid semantic HTML, and WCAG AA contrast.
