/* ==========================================================================
   Single source of truth for the 6 flagship projects.
   The homepage cards (index.html) and every case study
   (projects/case-study.html?p=<slug>) render from this array — edit here only.

   Order in this array = order on the homepage = Previous/Next order.

   Shape of one project:
   {
     slug:        "kebab-case-id",          // used in the URL: projects/case-study.html?p=<slug>
     title:       "Project title",
     company:     "Company or context",
     year:        "2023",
     status:      "Shipped" | "0→1 Prototype" | "Internal Tool" | "Exploration" | null (null renders a TODO)
     oneLineHook: "One line, problem → outcome",
     tags:        ["max", "three", "tags"],
     role:        "What you owned",
     timeline:    "Dates or duration",
     teamScope:   "Team size / scope",
     links:       [{ label: "Live site", href: "https://…" }],   // href: null hides the link and shows the label as a TODO
     heroImage:   { src: "images/…", alt: "…" } | null,          // paths relative to the site root; null shows a 16:10 placeholder
     summary:     "1–2 sentence intro under the case study title",
     tldr:        { problem: "…", decision: "…", outcome: "…" },
     sections: {
       context:    { body: ["paragraph", …], figure: Figure | null },
       tradeoffs:  { body: [...], figure: Figure | null },
       solution:   { body: [...], figure: Figure | null },
       reflection: { body: [...], figure: Figure | null },
     },
   }

   Figure: {
     src: "images/…" | null,             // null shows a placeholder with `placeholder` text
     alt: "…",
     placeholder: "[TODO: …]",
     caption: "What it proves",
     ratio: "16/10" | "4/3",             // optional, default 16/10
     markers: [{ x: 22, y: 28, note: "…" }]   // optional numbered annotations, x/y in %
   }

   Rules (CLAUDE.md §5): no invented metrics, companies or copy.
   Anything unknown stays an explicit "[TODO: …]" string.
   ========================================================================== */

(function () {
  // Reusable TODO scaffolding for sections that have no real copy yet.
  function todoSections() {
    return {
      context: {
        body: ["[TODO: who the users were, what they were trying to do, and where it broke down]"],
        figure: null,
      },
      tradeoffs: {
        body: [
          "[TODO: the constraints (technical, organizational, timeline)]",
          "[TODO: option A vs. option B, and why B won]",
        ],
        figure: {
          src: null,
          alt: "",
          placeholder: "[TODO: add before/after or options comparison]",
          caption: "[TODO: what this comparison proves]",
        },
      },
      solution: {
        body: ["[TODO: the shipped or final design, and how it addresses the problem]"],
        figure: {
          src: null,
          alt: "",
          placeholder: "[TODO: add final-solution screenshot]",
          caption: "[TODO: what this screen shows, and the decision it proves]",
          markers: [
            { x: 22, y: 28, note: "[TODO: annotation for marker 1]" },
            { x: 64, y: 46, note: "[TODO: annotation for marker 2]" },
            { x: 40, y: 78, note: "[TODO: annotation for marker 3]" },
          ],
        },
      },
      reflection: {
        body: [
          "[TODO: observable outcomes: real numbers only, or verifiable proxies such as steps removed or test observations]",
          "[TODO: what you'd do differently]",
        ],
        figure: null,
      },
    };
  }

  function todoTldr() {
    return {
      problem: "[TODO: who was blocked, and by what, in one sentence]",
      decision: "[TODO: chose option B over A, because …]",
      outcome: "[TODO: observable result, or success metrics if unshipped]",
    };
  }

  const ibmSections = todoSections();
  ibmSections.context.body = [
    "This project focused on streamlining complex enterprise workflows to reduce task time and improve the user experience. The goal was to make enterprise software intuitive for new and experienced users alike.",
    "[TODO: who the users were, what they were trying to do, and where it broke down]",
  ];

  window.PROJECTS = [
    {
      slug: "ibm-watson-iot",
      title: "IBM Watson IoT Platform",
      company: "IBM",
      year: "[TODO: year]",
      status: null,
      oneLineHook: "An interface for managing IoT devices and data streams in Air Handler Units.",
      tags: ["[TODO: 2–3 tags, e.g. discipline · platform]"],
      role: "[TODO: your role]",
      timeline: "[TODO: dates]",
      teamScope: "[TODO: team / scope]",
      links: [{ label: "Figma presentation", href: null }],
      heroImage: null,
      summary:
        "An interface for managing IoT devices and data streams in Air Handler Units: making complex enterprise workflows intuitive for new and experienced users alike.",
      tldr: todoTldr(),
      sections: ibmSections,
    },
    {
      slug: "mobile-app-redesign",
      title: "Mobile App Redesign",
      company: "[TODO: context]",
      year: "[TODO: year]",
      status: null,
      oneLineHook: "Revamped the mobile experience to improve engagement and retention.",
      tags: ["[TODO: 2–3 tags]"],
      role: "[TODO: your role]",
      timeline: "[TODO: dates]",
      teamScope: "[TODO: team / scope]",
      links: [],
      heroImage: null,
      summary: "[TODO: 1–2 sentence summary]",
      tldr: todoTldr(),
      sections: todoSections(),
    },
    {
      slug: "design-system",
      title: "Design System & Component Library",
      company: "[TODO: context]",
      year: "[TODO: year]",
      status: null,
      oneLineHook: "A reusable design system for brand consistency and faster development cycles.",
      tags: ["[TODO: 2–3 tags]"],
      role: "[TODO: your role]",
      timeline: "[TODO: dates]",
      teamScope: "[TODO: team / scope]",
      links: [],
      heroImage: null,
      summary: "[TODO: 1–2 sentence summary]",
      tldr: todoTldr(),
      sections: todoSections(),
    },
    {
      slug: "project-4",
      title: "[TODO: Project 4 title]",
      company: "[TODO: context]",
      year: "[TODO: year]",
      status: null,
      oneLineHook: "[TODO: one line, problem → outcome]",
      tags: ["[TODO: 2–3 tags]"],
      role: "[TODO: your role]",
      timeline: "[TODO: dates]",
      teamScope: "[TODO: team / scope]",
      links: [],
      heroImage: null,
      summary: "[TODO: 1–2 sentence summary]",
      tldr: todoTldr(),
      sections: todoSections(),
    },
    {
      slug: "project-5",
      title: "[TODO: Project 5 title]",
      company: "[TODO: context]",
      year: "[TODO: year]",
      status: null,
      oneLineHook: "[TODO: one line, problem → outcome]",
      tags: ["[TODO: 2–3 tags]"],
      role: "[TODO: your role]",
      timeline: "[TODO: dates]",
      teamScope: "[TODO: team / scope]",
      links: [],
      heroImage: null,
      summary: "[TODO: 1–2 sentence summary]",
      tldr: todoTldr(),
      sections: todoSections(),
    },
    {
      slug: "project-6",
      title: "[TODO: Project 6 title]",
      company: "[TODO: context]",
      year: "[TODO: year]",
      status: null,
      oneLineHook: "[TODO: one line, problem → outcome]",
      tags: ["[TODO: 2–3 tags]"],
      role: "[TODO: your role]",
      timeline: "[TODO: dates]",
      teamScope: "[TODO: team / scope]",
      links: [],
      heroImage: null,
      summary: "[TODO: 1–2 sentence summary]",
      tldr: todoTldr(),
      sections: todoSections(),
    },
  ];

  window.PROJECT_STATUSES = ["Shipped", "0→1 Prototype", "Internal Tool", "Exploration"];
})();
