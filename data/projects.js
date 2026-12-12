/* ==========================================================================
   Single source of truth for the 6 flagship projects.
   The homepage cards (index.html) and every case study
   (projects/case-study.html?p=<slug>) render from this array. Edit here only.

   Order in this array = order on the homepage = Previous/Next order.

   ── Project fields ──────────────────────────────────────────────────────
   slug         "kebab-case-id", used in the URL
   title        Project name (homepage card, Previous/Next)
   headline     Optional case study <h1>; falls back to title
   company      Company or context
   year         "2019"
   draft        true hides the project from the homepage and switcher (page still opens by URL)
   status       "Shipped" | "0→1 Prototype" | "Internal Tool" | "Exploration" | null (null renders a TODO)
   oneLineHook  One line, problem → outcome (card hook + case study intro)
   tags         Max 3, plain text
   role, timeline, teamScope   Metadata strip
   meta         Optional extra metadata rows: [{ label, value }]
   links        [{ label, href }]; href: null shows a TODO
   heroImage    Image | null
   tldr         { problem, decision, outcome } | null (null hides the TL;DR box)
   sections     Ordered list: [{ id, nav, title, blocks: [Block] }]
                `nav` is the label in the sticky section nav.
   footnote     Optional attribution / legal line after the last section

   ── Image ───────────────────────────────────────────────────────────────
   { src: "assets/…" | null, alt, width, height, placeholder, caption, zoom, fit }
   Paths are relative to the site root. src: null renders a placeholder.
   zoom: true opens it in the lightbox. fit: "top" crops tall screens from the top.

   ── Blocks ──────────────────────────────────────────────────────────────
   { type: "prose",   paragraphs: [..] }                         **bold** allowed
   { type: "split",   paragraphs: [..], figure: Image }          text beside an image (figure.ratio overrides 4:3)
   { type: "figure",  ...Image }
   { type: "grid",    figures: [Image], caption, badge }         photo grid / mosaic
   { type: "stats",   items: [{ value, label }] }                big-number cards
   { type: "process", items: [{ id, label }] }                   numbered jump links to "step" blocks
   { type: "step",    id, num, title }                           numbered sub-heading
   { type: "persona", name, role, age, photo?, bio?, quote, groups: [{ label, items }], more: { label, items } }
   { type: "cards",   items: [{ title, body }], numbered, level }   pain points, takeaways (level: heading level, default 4)
   { type: "columns", items: [{ title, question, points: [..] }] }
   { type: "journey", steps: [..] }                              stepper / timeline
   { type: "screens", items: [Image + { title, body }] }         alternating gallery
   { type: "note",    text }                                     small footnote
   { type: "prototype", src, title, poster: Image, caption }     clickable prototype: lazy iframe at 768px+, phone still + link below

   Rules (CLAUDE.md §5): no invented metrics, companies or copy.
   Anything unknown stays an explicit "[TODO: …]" string.
   ========================================================================== */

(function () {
  // Default 4-part narrative for projects that have no real copy yet.
  function todoSections() {
    return [
      {
        id: "context",
        nav: "Context",
        title: "Context & problem",
        blocks: [{ type: "prose", paragraphs: ["[TODO: who the users were, what they were trying to do, and where it broke down]"] }],
      },
      {
        id: "tradeoffs",
        nav: "Trade-offs",
        title: "Constraints & key trade-offs",
        blocks: [
          { type: "prose", paragraphs: ["[TODO: the constraints (technical, organizational, timeline)]", "[TODO: option A vs. option B, and why B won]"] },
          { type: "figure", src: null, placeholder: "[TODO: add before/after or options comparison]", caption: "[TODO: what this comparison proves]" },
        ],
      },
      {
        id: "solution",
        nav: "Solution",
        title: "Final solution",
        blocks: [
          { type: "prose", paragraphs: ["[TODO: the shipped or final design, and how it addresses the problem]"] },
          { type: "figure", src: null, placeholder: "[TODO: add final-solution screenshot]", caption: "[TODO: what this screen shows, and the decision it proves]" },
        ],
      },
      {
        id: "outcome",
        nav: "Outcome",
        title: "Outcome, metrics & reflection",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "[TODO: observable outcomes: real numbers only, or verifiable proxies such as steps removed or test observations]",
              "[TODO: what you'd do differently]",
            ],
          },
        ],
      },
    ];
  }

  function todoTldr() {
    return {
      problem: "[TODO: who was blocked, and by what, in one sentence]",
      decision: "[TODO: chose option B over A, because …]",
      outcome: "[TODO: observable result, or success metrics if unshipped]",
    };
  }

  // draft: true hides a project from the homepage, the count and the case
  // study switcher. Its page still opens by URL, for previewing.
  // Remove the flag once the project has real content.
  function todoProject(slug, n) {
    return {
      slug,
      draft: true,
      title: `[TODO: Project ${n} title]`,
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
      tldr: todoTldr(),
      sections: todoSections(),
    };
  }

  /* ── IBM Watson IoT ─────────────────────────────────────────────────── */
  const ibm = {
    slug: "ibm-watson-iot",
    title: "IBM Watson IoT Platform",
    headline: "Predicting equipment failure before it shuts down a factory",
    company: "IBM",
    year: "2019 · refreshed 2026",
    status: "0→1 Prototype",
    // Meta strip only; the homepage card keeps the short status above.
    statusDetail: ["2019: 0→1 Prototype", "2026: Redesign"],
    oneLineHook:
      "Designed a proof of concept for IBM Watson IoT so reliability engineers can monitor air handling units remotely, find the root cause of faults, and dispatch technicians in minutes.",
    tags: ["Enterprise IoT", "Data visualization"],
    role: "UX Designer (Contract)",
    timeline: ["2019: 3 weeks (client pitch)", "2026: Personal refresh"],
    teamScope: "1 UX/UI designer (me), 1 design manager, 2 developers, 1 QA engineer, 1 business owner",
    meta: [
      {
        label: "Tools",
        value: ["2019: Sketch, Carbon v9", "2026: Figma, Carbon v11"],
      },
      {
        label: "Platform",
        value: ["2019: Desktop only", "2026: Mobile-first, plus desktop"],
      },
      {
        label: "My contributions",
        value: "Domain research, design thinking workshop, persona, user journey, data visualization, UI design",
      },
    ],
    links: [],
    heroImage: {
      src: "assets/ibm/ahu-360-view.webp",
      alt: "Single AHU 360 View: unit AHU 3668 in failure state, with a 3D model of the air handling unit, its IoT sensor list, and energy, wind pressure, temperature and humidity readings.",
      width: 1440,
      height: 1972,
      fit: "top",
      zoom: true,
    },
    // Case study hero: one screen shown on desktop and mobile side by side.
    // The homepage card keeps using heroImage.
    heroDevices: {
      caption: "**2026 refresh** of my 2019 proof of concept, rebuilt in Carbon v11. Monitor all AHUs on desktop and mobile.",
      desktop: {
        // Same file as UI design step 1, so the page downloads it once.
        src: "assets/ibm/flow-1-monitor.png",
        alt: "Monitor all AHUs on desktop: status tiles (1 failure, 2 warnings), a table of air handling units, an isometric site map with the failing zone in red, and active alerts and work orders.",
        width: 2000,
        height: 2475,
      },
      mobile: {
        src: "assets/ibm/monitor-mobile.png",
        alt: "Monitor all AHUs on mobile: the same status tiles in a two-by-two grid, then a Needs attention list led by AHU 3668 in failure, the site map and active alerts.",
        width: 780,
        height: 4072,
      },
    },
    tldr: null,
    sections: [
      {
        id: "problem",
        nav: "Problem",
        title: "The problem",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In early 2019, two faulty air handling units (AHUs) at a pharmaceutical client's factory caused a production shutdown. A week's worth of insulin was contaminated and had to be thrown away, a loss of millions of dollars.",
              "IBM pitched the Watson IoT Platform to monitor AHU health so this wouldn't happen again. I joined the pitch team as the UX designer.",
            ],
          },
        ],
      },
      {
        id: "goals",
        nav: "Goals",
        title: "Design goals",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "0 site visits", label: "Monitor AHU health remotely from a computer or tablet" },
              { value: "< 10 min", label: "Predict failures and assign work orders to field technicians" },
              { value: "< 1 day", label: "Submit an updated equipment report to production and quality managers" },
            ],
          },
        ],
      },
      {
        id: "research",
        nav: "Research",
        title: "Research & discovery",
        blocks: [
          { type: "step", id: "domain-tech", num: "01", title: "Onboarding: domain and IBM technology" },
          {
            type: "grid",
            layout: "pair",
            figures: [
              {
                title: "Where root cause analysis fits in the APM journey",
                src: "assets/ibm/Research/learning-apm-journey.jpg",
                alt: "IBM's asset performance management journey: Connect, Monitor, Predict, Recommend, Optimize. Failures from Monitor and prediction failures from Predict feed cause analysis, which links to recommended actions.",
                width: 1374,
                height: 716,
                zoom: true,
              },
              {
                title: "Root cause analysis use cases",
                src: "assets/ibm/Research/learning-rca-use-cases.jpg",
                alt: "Three use cases for cause analysis: quality, asset and process diagnosis. Asset diagnosis takes IoT, EAM, MES and SFCS data, alarms and diagnosis templates, and outputs the cause, the affected part and linked actions.",
                width: 1442,
                height: 712,
                zoom: true,
              },
            ],
            caption: "Before designing, I learned IBM's APM journey (Connect → Monitor → Predict → Recommend → Optimize) and where root cause analysis fits in it.",
          },
          {
            type: "grid",
            layout: "pair",
            figures: [
              {
                title: "Reference: diagnosis tree view",
                src: "assets/ibm/Research/learning-diagnosis-tree.jpg",
                alt: "Existing IBM Watson Equipment Advisor screens: picking an equipment template, a diagnosis tree of failure modes joined by OR nodes, and a table of maintenance actions.",
                width: 1290,
                height: 660,
                zoom: true,
              },
              {
                title: "Reference: fishbone view",
                src: "assets/ibm/Research/learning-fishbone.jpg",
                alt: "Existing IBM Maximo Production Optimization screens: a fishbone diagram of causes grouped by manpower, machine, environment, measure and materials, and a table of root causes with probability, symptom and solution.",
                width: 1400,
                height: 549,
                zoom: true,
              },
            ],
            caption:
              "I studied IBM's existing root cause analysis views as design references, so developers could build on the components they already had instead of starting from scratch.",
          },
          { type: "step", id: "workshop", num: "02", title: "Design thinking workshop" },
          {
            type: "grid",
            layout: "bento",
            // Order matters: 1 = narrow top-left (people), 2 = wide, 3 = wide, 4 = narrow.
            figures: [
              {
                src: "assets/ibm/Research/design-workshop-1.jpg",
                alt: "The workshop group in a meeting room, in front of a screen showing the IBM enterprise design thinking workshop title.",
                width: 928,
                height: 696,
                zoom: true,
              },
              {
                src: "assets/ibm/Research/design-workshop-2.jpg",
                alt: "Whiteboard sketch of the user flow: asset groups and KPIs leading to anomaly detection, root cause analysis, checks and work orders, with sticky notes.",
                width: 1040,
                height: 696,
                zoom: true,
              },
              {
                src: "assets/ibm/Research/design-workshop-3.jpg",
                alt: "Whiteboard map linking AHU units (grilles, dampers, filters, coils, humidifier, pulley, fan, V-belt) to the sensors that monitor them and to support components, with airflow equations.",
                width: 1312,
                height: 722,
                zoom: true,
              },
              {
                src: "assets/ibm/Research/design-workshop-4.jpg",
                alt: "Wide whiteboard with a hand-drawn tree diagram of failure events and their causes, with notes in red.",
                width: 1040,
                height: 722,
                zoom: true,
              },
            ],
            caption:
              "Led a half-day design thinking workshop with client engineers to map AHU units, sensors and failure scenarios.",
          },
          {
            // Full width at its own ratio: the labels are small, so it shouldn't be cropped or squeezed.
            type: "figure",
            ratio: "auto",
            src: "assets/ibm/Research/ahu-diagram.png",
            alt: "Cutaway diagram of an air handling unit: fresh and return air enter through grilles and dampers, pass a panel filter, bag filter, cooling unit, heating unit and humidifier, and leave as supply air driven by a fan with a pulley and V-belt. Coil supply and return pipes and a power distribution box are labelled.",
            width: 1440,
            height: 782,
            zoom: true,
            caption: "I drew this AHU diagram to learn the domain before designing.",
          },
          { type: "step", id: "stakeholders", num: "03", title: "Stakeholder map" },
          {
            // Drawn in HTML/CSS (Carbon v11 tiles), not an image: crisp, real text, stacks on phones.
            // inputs: people who trade data or work with the engineer (left on desktop).
            // outputs: people who receive the engineer's report (right on desktop).
            type: "stakeholderMap",
            label: "Stakeholder map",
            center: {
              name: "Reliability engineer",
              tag: "Primary user",
              tasks: ["AHU status monitoring", "Find potential failures", "Failure analysis", "Assign work orders"],
            },
            inputs: [
              { name: "Statistical staff", tasks: ["Record production data", "Note failure data points"], link: "Production & failure data" },
              { name: "Field technicians", group: true, tasks: ["Check & repair"], link: "Work orders" },
            ],
            outputs: {
              link: "Event report",
              nodes: [
                { name: "Quality control manager", tasks: ["Responsible for product quality control", "Check products made during the failure"] },
                { name: "Production manager", tasks: ["Responsible for production operation"] },
              ],
            },
            caption:
              "The reliability engineer sits at the center, connecting field technicians, statistical staff, and the production and quality managers.",
          },
          { type: "step", id: "persona", num: "04", title: "Persona" },
          {
            type: "persona",
            name: "Sam Cooper",
            role: "Reliability Engineer",
            age: "38",
            photo: {
              src: "assets/ibm/Research/persona.jpg",
              alt: "Illustrative stock photo for the persona: a smiling factory worker in safety glasses and ear defenders.",
              width: 368,
              height: 278,
            },
            bio: "Experienced in preventive and corrective maintenance, plant safety and emergency response.",
            quote: "I am responsible for making sure the factory operates properly and meets the production goal each month.",
            groups: [
              {
                label: "Key info he needs",
                items: [
                  "Component criticality ranking",
                  "FMEA (failure modes and effects analysis)",
                  "Budget management",
                  "Quality reports and analysis",
                  "Equipment change records",
                ],
              },
              {
                label: "Touch points",
                items: ["Component KPIs", "Alerts & faults", "Condition monitoring", "Work orders & reports"],
              },
            ],
            more: {
              label: "Show all 7 responsibilities",
              items: [
                "Make sure every AHU component works properly and is assigned to the right maintenance program.",
                "Use the AHU FMEA to develop, streamline and improve the maintenance and reliability program.",
                "Share best practices with colleagues and build a culture of improving reliability and maintenance systems.",
                "Develop the facility and maintenance budget, and keep maintenance within it through the financial year.",
                "Coordinate and complete quality records and actions to track progress.",
                "Build a process for continuous improvement across AHU and maintenance work.",
                "Make sure every equipment change is captured, documented, risk assessed and meets production safety standards.",
              ],
            },
          },
          { type: "step", id: "pain-points", num: "05", title: "Pain points" },
          {
            type: "cards",
            numbered: true,
            items: [
              { title: "Over-maintenance drives up cost", body: "Redundant work orders send technicians to check non-issues." },
              { title: "Root cause analysis is slow", body: "It takes anywhere from 2 hours to several weeks per problem." },
              { title: "Fixes aren't documented", body: "There's no shared knowledge base when the same fault happens again." },
            ],
          },
        ],
      },
      {
        id: "solution",
        nav: "Solution",
        title: "Solution framework",
        blocks: [
          { type: "step", id: "assumption", num: "01", title: "Solution assumption" },
          {
            type: "columns",
            items: [
              {
                title: "Monitor",
                question: "Is there any risk?",
                points: ["AHU condition monitoring", "BMS and 3rd-party sensor integration"],
              },
              {
                title: "Analyze",
                question: "Where's my risk and its cause?",
                points: ["Fault detection", "Predictive maintenance", "Cause analysis"],
              },
              {
                title: "Recommend",
                question: "How can I reduce my risk?",
                points: ["Recommended solution", "Work orders", "Tracking report (feeds back into the model)"],
              },
            ],
          },
          { type: "step", id: "journey", num: "02", title: "Future user journey" },
          {
            type: "journey",
            steps: ["Alert fault event", "Cause analysis", "Recommendation", "Checking", "Tracking & report"],
          },
        ],
      },
      {
        id: "refresh",
        nav: "UI Design",
        title: "Design solution: 2026 refresh",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The screens in this section are my **2026 refresh**, a self-initiated redesign of the 2019 proof of concept. They are not an IBM deliverable and not what was pitched to the client.",
            ],
          },
          { type: "step", id: "then-now", num: "01", title: "Then and now" },
          {
            type: "columns",
            items: [
              {
                title: "2019 · Original",
                question: "Client pitch at IBM, as a contract UX designer",
                points: ["Sketch, Carbon v9", "Desktop only", "3 weeks, pitched to the client"],
              },
              {
                title: "2026 · Refresh",
                question: "Self-initiated, not an IBM deliverable",
                points: ["Figma, Carbon v11", "Mobile-first, plus desktop", "Edge cases: sensor offline, root cause unclear"],
              },
            ],
          },
          {
            // Before: Bohan's 2019 home page in Carbon v9 (added 2026-12-11).
            // After: the 2026 refresh of the same screen (step 1 of the flow).
            type: "compare",
            label: "Monitor all AHUs before and after",
            before: {
              title: "2019 · Carbon v9",
              src: "assets/ibm/carbon9-home.jpg",
              alt: "The 2019 IBM Smart Plant home page in Carbon v9: a photo banner reading Empower your productivity, an equipment panel with failure, warning, inactivated and normal counts beside an isometric site map, and an alerts table with severity, type and status.",
              width: 1440,
              height: 1438,
            },
            after: {
              title: "2026 · Carbon v11",
              src: "assets/ibm/flow-1-monitor.png",
              alt: "The 2026 refresh of the same screen in Carbon v11: status tiles (1 failure, 2 warnings), a table of air handling units, an isometric site map with the failing zone in red, and active alerts and work orders.",
              width: 2000,
              height: 2475,
            },
            caption: "The same home screen in 2019 and 2026. The photo banner is gone, so unit status and alerts come first. Drag the handle to compare.",
            hint: "Scroll inside to see the full page.",
          },
          { type: "step", id: "components", num: "02", title: "Components" },
          {
            type: "prose",
            paragraphs: [
              "Most of the refresh is standard **Carbon v11**: UI shell, buttons, tabs, tags, inline notifications, form fields, overflow menu and data table. Engineers already know these parts from other IBM products, so I kept them as they are.",
              "Carbon has nothing for diagnosing a fault, so I built four patterns from its tokens, icons and type, then adapted the key ones for a phone.",
            ],
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/ibm/components-diagnosis.png",
            alt: "Four components built for fault diagnosis: status tiles for failure, warning, normal and total units; a fan vibration chart with the 1.5 mm/s limit and a now marker beside a cause card with checks and recommended actions; fault tree event cards for the critical path, the selected cause, a possible cause and an event off the path; and sensor badges for type, abnormal, normal and offline.",
            width: 2192,
            height: 2314,
            zoom: true,
            caption:
              "**Built for fault diagnosis.** Status tiles open the overview with one number per status. The sensor chart shades everything over the safe limit and marks now, next to a cause card with checks and recommended actions. Fault tree events tell the critical path, possible causes and other branches apart by their borders. Sensor badges show each sensor's type and whether it's abnormal, normal or offline.",
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/ibm/components-mobile.png",
            alt: "Mobile components: a dark shell header, a sticky action bar with View cause analysis and Assign work order, list rows for AHU 3668 and AHU 3669, and an accordion for the abnormal fan vibration cause with three checks.",
            width: 2192,
            height: 948,
            zoom: true,
            caption:
              "**Adapted for mobile.** On a phone, list rows replace the data table and an accordion replaces the cause card. A 56px sticky action bar keeps the next two steps within thumb reach.",
          },
          { type: "step", id: "desktop-flow", num: "03", title: "Main flow on desktop" },
          {
            type: "prose",
            paragraphs: ["From the fleet overview to the event report, in six screens."],
          },
          {
            type: "flow",
            label: "Refresh user flow",
            steps: [
              {
                id: "flow-overview",
                title: "Monitor all AHUs",
                body: "Start with the whole plant: status totals, every unit sorted by severity, a site map and active alerts. AHU 3668 is the one unit in failure.",
                next: "Select AHU 3668 in the units table.",
                src: "assets/ibm/flow-1-monitor.png",
                alt: "Monitor all AHUs: status tiles (1 failure, 2 warnings, 32 normal), a units table led by AHU 3668 in failure, an isometric site map with the affected zone highlighted, and a table of active alerts and work orders.",
                width: 2000,
                height: 2475,
              },
              {
                id: "flow-ahu",
                title: "Single AHU 360 view",
                body: "One unit at a glance: health, IoT sensors, a 3D model, live readings and the maintenance timeline. Supply wind pressure is 7 PSF against a 15 PSF minimum.",
                next: "Select Fan unit 1 on the unit model.",
                src: "assets/ibm/flow-2-ahu.png",
                alt: "AHU 3668 overview: an alert banner for inadequate wind pressure, unit health figures, a list of IoT sensors with 4 abnormal, a 3D model of the unit, live readings with wind pressure in red, and a July maintenance timeline.",
                width: 2000,
                height: 2118,
              },
              {
                id: "flow-fan-unit",
                title: "Fan unit 1",
                body: "Zoom into the failing component. 4 of 9 sensors report abnormal readings, placed on a model of the belt drive, next to the alert and work order history.",
                next: "Select Open alert in the banner.",
                src: "assets/ibm/flow-3-fan-unit.png",
                alt: "Fan unit 1 of AHU 3668: a banner saying 4 of 9 sensors are abnormal, unit health, the sensor list, a model of the belt drive with abnormal sensors marked, the unit specification, and a table of alerts and work orders.",
                width: 2000,
                height: 2278,
              },
              {
                id: "flow-alert",
                title: "Alert detail",
                body: "The analysis result: predicted failure date, failure probability, the likely root cause (belt slip), checks and recommended actions, and the sensor readings behind the alert.",
                next: "Switch to the Fault tree tab.",
                src: "assets/ibm/flow-4-alert.png",
                alt: "Alert detail for inadequate wind pressure: predicted failure on 8 Aug 2019, 89% failure probability, belt slip as the likely root cause, two key causes with checks and recommended actions, and fan vibration and fan speed charts crossing their safe ranges.",
                width: 2000,
                height: 1889,
              },
              {
                id: "flow-fault-tree",
                title: "Fault tree",
                body: "Shows the reasoning: the critical path from inadequate wind pressure down to belt slip, with the evidence and work orders behind each event.",
                next: "After the fix, open the Report tab.",
                src: "assets/ibm/flow-5-fault-tree.png",
                alt: "Fault tree analysis: 13 events with the critical path from inadequate wind pressure to belt slip highlighted, and a side panel for the selected event showing severity, work orders, what it leads to and its evidence.",
                width: 2000,
                height: 1889,
              },
              {
                id: "flow-report",
                title: "Event report",
                body: "Once the alert is resolved, the report walks through define, evidence, analysis, solutions, verification and review, ready to share with production and quality managers.",
                src: "assets/ibm/flow-6-report.png",
                alt: "Event report for the resolved alert: a six-step progress bar, a cause summary, a wind pressure evidence chart, analysis and solutions tables, a verification chart showing pressure back to normal, and a review summary.",
                width: 2000,
                height: 2971,
              },
            ],
          },
          { type: "step", id: "mobile", num: "04", title: "On the floor: mobile" },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Alert detail",
                src: "assets/ibm/mobile-alert.png",
                alt: "Alert detail on mobile: inadequate wind pressure on AHU 3668, belt slip as the likely root cause, and a checklist of key causes to check, with an Assign work order button pinned to the bottom.",
                width: 780,
                height: 3382,
                fit: "top",
                zoom: true,
                stickyBar: { src: "assets/ibm/mobile-alert-bar.png", width: 780, height: 114 },
              },
              {
                title: "Fault tree",
                src: "assets/ibm/mobile-fault-tree.png",
                alt: "Fault tree on mobile: from inadequate wind pressure down through abnormal fan speed to belt slip, highlighted as the likely root cause, with an Assign work order button pinned to the bottom.",
                width: 780,
                height: 2326,
                fit: "top",
                zoom: true,
                stickyBar: { src: "assets/ibm/mobile-fault-tree-bar.png", width: 780, height: 114 },
              },
              {
                title: "Create work order",
                src: "assets/ibm/mobile-work-order.png",
                alt: "Create work order on mobile, prefilled from the P1 inadequate wind pressure alert, with priority, a likely cause and recommended tasks to check, with Cancel and Create work order pinned to the bottom.",
                width: 780,
                height: 2606,
                fit: "top",
                zoom: true,
                stickyBar: { src: "assets/ibm/mobile-work-order-bar.png", width: 780, height: 114 },
              },
            ],
            caption: "The same flow on a phone: open the alert, check the fault tree, assign the work order. Scroll inside a screen, or open it to see the whole page.",
          },
          { type: "step", id: "edge-cases", num: "05", title: "Edge cases" },
          {
            type: "grid",
            layout: "screens",
            figures: [
              {
                title: "Sensor offline",
                body: "A camera has been offline for 3 hours. The screen says what isn't being measured, marks diagnosis confidence as Reduced, and offers a way to check the connection.",
                src: "assets/ibm/edge-sensor-offline.png",
                alt: "Fan unit 1 of AHU 3668 with a warning that high-speed camera 1 has been offline for 3 hours, so the belt-slip diagnosis rests on 3 sensors instead of 4. Diagnosis confidence shows Reduced.",
                width: 2000,
                height: 2500,
                fit: "top",
                zoom: true,
              },
              {
                title: "Root cause unclear",
                body: "Belt slip and low motor speed both explain the readings. The fault tree shows both possible causes and suggests one check for each before a fix is assigned.",
                src: "assets/ibm/edge-root-cause-unclear.png",
                alt: "Fault tree for inadequate wind pressure with a warning that the root cause is unclear. Two possible causes, belt slip and low motor speed, each list one check to run.",
                width: 2000,
                height: 1961,
                fit: "top",
                zoom: true,
              },
            ],
          },
        ],
      },
      {
        id: "impact",
        nav: "Impact",
        title: "Impact",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "My design manager, Venus Chai, and our product leader pitched the proof of concept to an IBM VP and the client. The client liked the work but didn't move forward because of the cost.",
              "The ideas carried on. Asset 360 views, predictive maintenance and root cause analysis continued into IBM Maximo Application Suite, and IBM Maximo Mobile won **Gold at the 2021 Spark Design Awards** (Digital Design). My work on this project helped lay the foundation for that work, and Venus is named on the award.",
            ],
          },
          {
            type: "grid",
            layout: "award",
            figures: [
              {
                title: "Spark Design Awards 2021 certificate",
                src: "assets/ibm/Impact/spark-gold-2021-certificate.jpg",
                alt: "Spark Design Awards 2021 official certificate: Gold, IBM Maximo Mobile, Digital Design, naming the IBM team including Venus Chai.",
                width: 1000,
                height: 1296,
                zoom: true,
              },
              {
                title: "IBM Maximo Mobile, the Gold winner",
                src: "assets/ibm/Impact/maximo-mobile.jpg",
                alt: "IBM Maximo Mobile on tablets and a phone: a list of assigned work orders, and a remote-assist view with step-by-step repair callouts and Watson insights.",
                width: 1402,
                height: 702,
                zoom: true,
              },
              {
                title: "IBM Maximo Application Suite",
                src: "assets/ibm/Impact/maximo-application-suite.jpg",
                alt: "IBM Maximo Application Suite product page: intelligent asset management, monitoring, predictive maintenance and reliability in a single platform.",
                width: 1344,
                height: 612,
                zoom: true,
              },
            ],
          },
        ],
      },
      {
        id: "takeaways",
        nav: "Takeaways",
        title: "Key takeaways",
        blocks: [
          {
            type: "cards",
            level: 3,
            items: [
              {
                title: "Play back often",
                body: "Regular playbacks keep designers, developers, managers and clients aligned and on schedule.",
              },
              {
                title: "Function before visuals",
                body: "Plan the information architecture and sketch first. Research insights should shape the UI, not the other way around.",
              },
              { title: "Design for accessibility", body: "Check color contrast and type choices for every user." },
              {
                title: "Tell a story, not a feature list",
                body: "Putting the solution into real scenarios is what wins the “yes.”",
              },
            ],
          },
          {
            type: "note",
            text: "Process based on IBM Enterprise Design Thinking (Hills, Playbacks, Sponsor Users). I'm a certified Design Thinking Co-Creator.",
          },
        ],
      },
    ],
  };

  /* ── Sparklight Design System ───────────────────────────────────────── */
  // 4-part story: inherit → align with engineering → design for Sitecore
  // (Super Card) → migration impact. Governance removed for now (Bohan).
  // Facts confirmed so far: 3-person design team, agency hand-over, Tailwind CSS
  // + shadcn/ui chosen by engineering, Sitecore, and the SDS variable exports
  // (4 collections; counts below come from diffing them against stock shadcn).
  // Every "[TODO: …]" still needs a real fact (CLAUDE.md §5). Remove `draft`
  // once they're gone; until then the page opens only by URL:
  //   projects/case-study.html?p=sparklight-design-system
  // Assets go in assets/sparklight/ (desktop: crop the scrollbar strip, 2000px
  // wide; mobile: 780px wide; PNG). Never Figma screenshots: rebuild diagrams
  // or use production screens from sparklight.com.
  const sparklight = {
    slug: "sparklight-design-system",
    title: "Sparklight Design System",
    headline: "One design system for designers, engineers and Sitecore authors",
    company: "Sparklight",
    year: "2025 – present",
    status: "Shipped",
    oneLineHook:
      "I took over an agency starter system that couldn't scale, and rebuilt it mid-migration with a three-person design team.",
    thesis:
      "On a lean team, the best design system is the one engineering already uses. I kept shadcn's structure, changed only what makes it Sparklight, and built custom only where stock components fell short.",
    tags: ["Design systems", "CMS"],
    role: "Product Designer, design system owner",
    timeline: "May 2025 – present",
    teamScope: "3 designers, including the design manager · 5 engineers · 3 content authors",
    meta: [
      { label: "Stack", value: "Sitecore · Tailwind CSS · shadcn/ui · Figma" },
      { label: "Platform", value: "sparklight.com website and buyflow" },
      { label: "My contributions", value: "Audit, token architecture, Sparklight theme, responsive modes, components, Sitecore specs" },
    ],
    // Cover composed by Bohan in Figma from real SDS components and exported
    // as artwork (no Figma UI). 3600×2250 WebP = the 16:10 card/hero frame.
    // (The HTML heroSpecimen renderer in JS/projects.js is still available.)
    heroImage: {
      src: "assets/sparklight/Cover.webp",
      alt: "Sparklight Design System components in use: site navigation with an address search, a home-internet hero with a price lockup and offer badge, fiber plan cards with prices, a buyflow package summary and install-date calendar, a coverage card, a CTA section, form controls, buttons, icons, the brand palette and the Effra type scale.",
      width: 3600,
      height: 2250,
      zoom: true,
    },
    // Draft by Claude for review: no invented numbers. Migration scope from
    // Bohan + the live sitemap (45 linked pages counted from a screenshot).
    tldr: {
      problem:
        "The agency's system was mostly stock shadcn in brand colors. Its few custom components locked marketing out of basic changes, and its files were so tangled that every fix took several republishes.",
      decision:
        "Mirror shadcn/ui instead of inventing a parallel library: same token names and props, Sparklight values. Spec every custom component for Sitecore's fields and mobile before it's built.",
      outcome:
        "The entire residential site and buyflow now run in Sitecore on the system: 45 sitemap pages plus 138 location pages. The brand lives in 98 palette values and 11 of 161 semantic tokens, so Figma and code share one vocabulary and shadcn upgrades stay cheap.",
    },
    sections: [
      /* Library ─ right after the overview so a recruiter sees the
         scope first. Component list and grouping confirmed by Bohan 2026-12-06.
         Images: one 16:10 artwork per family, composed from real components
         (no Figma UI), like the cover. */
      {
        id: "library",
        nav: "Library",
        title: "What's in the library",
        blocks: [
          {
            // Loop cut by Bohan (2026-12-07), 0:45, 3.8 MB. Poster = frame at
            // 0:30 (desktop + mobile, Breakpoint menu open), also the still for
            // reduced motion. Placed first: shows how the Figma library is set up.
            type: "video",
            loop: true,
            src: "assets/sparklight/drag-and-drop-demo_v2.mp4",
            poster: "assets/sparklight/drag-and-drop-loop-poster.jpg",
            width: 1910,
            height: 1000,
            label: "Screen recording: building a page in Figma from library components, desktop and mobile",
            caption: "How the library works in Figma: drag a component into the frame, then set it through its properties instead of editing layers, and switch its breakpoint for mobile. It's the same pick-and-configure flow authors use in Sitecore.",
          },
          {
            type: "library",
            summary: "**{total} custom components** for the site and buyflow, built where stock shadcn/ui fell short.",
            // Scrolling strip of curated examples (the strongest first: most
            // readers only see the first three). Each image: 16:10, export
            // 1600×1000 WebP, component on the same plain background.
            // file: in assets/sparklight/; desktop frame left, mobile right.
            // Not in the strip yet (no image): CTA section with background
            // image, Feature section with video and script.
            slides: [
              { name: "Hero with background and foreground image", family: "Hero", note: "Content left, right or center", file: "Hero-with-background-and-foreground-image.webp", w: 3236, h: 2022, alt: "Hero with background and foreground image: eyebrow, title, body, price lockup, two buttons and offer terms over a background image, shown at desktop and mobile widths" },
              { name: "Super Card", family: "Conversion", note: "Interactive demo in 03", href: "#sitecore", file: "Supercard.webp", w: 3236, h: 2022, alt: "Super Card section: a centered header over three plan cards with image, eyebrow, plan name, features, price and Shop now button, one flagged Most popular, at desktop and mobile widths" },
              { name: "Price lockup", family: "Conversion", note: "Regular price, savings and terms", file: "Price-lockup.webp", w: 1860, h: 1163, alt: "Two price lockups, large and compact, each with plan name, price, term, struck-through regular price, savings badge and perks, beside the component's property panel" },
              { name: "Hero section", family: "Hero", note: "Image left, right or center", file: "Hero-Section.webp", w: 3236, h: 2022, alt: "Hero section with text and price lockup on the left and an image on the right, stacking text above the image on mobile" },
              { name: "Container hero", family: "Hero", note: "Foreground image can turn off on mobile", file: "Container-Hero.webp", w: 3236, h: 2022, alt: "Container hero: the hero content inside a rounded container with a background image, and the mobile version stacked" },
              { name: "Carousel feature section", family: "Content", note: "Foreground and background image, or foreground only", file: "Carousel-feature-section.webp", w: 3236, h: 2022, alt: "Carousel feature section: a centered header over offer slides with price and buttons, page dots and arrow controls, at desktop and mobile widths" },
              { name: "Dynamic bento grid", family: "Content", file: "dynamic-bento-grid-1.webp", w: 3236, h: 2022, alt: "Bento grid section with one tall and two short feature blocks, beside the property panel set to three blocks" },
              { name: "Hero with serviceability bar", family: "Hero", note: "Address check with suggestions and errors", file: "Hero-with-serviceability-bar.webp", w: 3342, h: 2088, alt: "Hero with an address bar and Check availability button, plus the bar's states: empty, filled, address suggestions and error, in wide and compact versions" },
            ].map(({ file, w, h, alt, ...sl }) => ({ ...sl, image: { src: `assets/sparklight/${file}`, width: w, height: h, alt, zoom: true } })),
            // Full inventory, shown under "See all" (the total is counted here).
            families: [
              {
                title: "Heroes",
                items: [
                  { name: "Hero with background and foreground image", note: "Content left, right or center · mobile: content on top or bottom" },
                  { name: "Hero section", note: "Image left, right or center" },
                  { name: "Container hero", note: "Content left, right or center · mobile: foreground image can turn off to center the text" },
                  { name: "Secondary hero" },
                  { name: "Article hero" },
                  { name: "Div hero" },
                  { name: "Blog hero" },
                  { name: "Hero with serviceability bar" },
                  { name: "Hero with iframe" },
                ],
              },
              {
                title: "Content sections",
                items: [
                  { name: "Carousel feature section", note: "Foreground and background image, or foreground only" },
                  { name: "Dynamic bento grid" },
                  { name: "CTA section with image" },
                  { name: "CTA section with background image" },
                  { name: "Feature section with video and script" },
                  { name: "Data table" },
                ],
              },
              {
                title: "Conversion",
                items: [
                  { name: "Price lockup", note: "Adds regular price, savings and terms · before/after in 01" },
                  { name: "Super Card", note: "Interactive demo in 03", href: "#sitecore" },
                  { name: "Serviceability modal" },
                  { name: "Announcement countdown timer" },
                ],
              },
            ],
            stock: {
              label: "Built on shadcn/ui",
              items: ["Accordion", "Alert", "Button", "Dropdown menu", "Input", "Pagination", "Switch", "Tabs", "Feature section", "and more"],
            },
          },
        ],
      },

      /* 1 ─ The inheritance & audit */
      {
        id: "inheritance",
        nav: "Inheritance",
        title: "The inheritance: a starter system that couldn't scale",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "An agency had set up the foundation and components before I joined, then handed the system over. I took ownership while sparklight.com and the buyflow were moving into Sitecore.",
              "It covered the basics: mostly stock shadcn components in Sparklight colors. The few custom components were too rigid for marketing, and the file structure behind them made every update expensive. **I rebuilt it rather than patching it.**",
            ],
          },
          {
            // The decision behind "rebuilt rather than patching", in Bohan's
            // words (2026-12-07).
            type: "cards",
            level: 3, // sits directly under the section H2
            items: [
              {
                title: "Patch the agency system",
                body: "No rework up front. But every fix would still travel down the chain of libraries, and the rigid components would stay rigid.",
              },
              {
                title: "Rebuild the foundation",
                chosen: true,
                body: "A few weeks of upfront work. The Sitecore migration meant every page was being rebuilt anyway, so it was the cheapest moment to change the foundation. **I recommended building it right the first time to avoid rework later.**",
              },
            ],
          },
          // Unnumbered subheads (step without num) so they don't compete with
          // the section's own "01".
          { type: "step", title: "What I inherited, and what I did" },
          {
            // Audit overview first; the file structure and hero follow as the
            // two biggest changes, shown in detail.
            type: "table",
            columns: ["Area", "What I inherited", "What I did"],
            rows: [
              ["Dark mode", "Applied inconsistently", "A dark-surface token set, used only on dark brand sections"],
              ["Responsive", "Missing", "A Responsive variable collection: Mobile, Tablet, Small and Large Desktop"],
              ["Sitecore parity", "Built renderings didn't match the Figma file", "Annotated build specs (field types, image ratios, mobile layout), and QA in Storybook before release"],
            ],
          },
          { type: "step", title: "Three files instead of a chain of libraries" },
          {
            // Redrawn from the agency's file diagram and the current library
            // (no Figma screenshots). After-state confirmed: three files.
            type: "archDiff",
            label: "Figma library architecture, before and after",
            panels: [
              {
                title: "Before · agency",
                // From the update path Bohan described: publish Foundation,
                // accept + republish the brand library, accept in product files.
                steps: ["Publish Foundation", "Accept in brand library", "Republish brand library", "Accept in every product file"],
                tiers: [
                  { label: "Tokens", nodes: [{ name: "Variables" }] },
                  { label: "Base", nodes: [{ name: "Foundation", note: "shadcn/ui components" }] },
                  {
                    label: "Brand libraries",
                    nodes: [
                      { name: "Residential", note: "nested shadcn instances", kind: "flag" },
                      { name: "Marketing" },
                      { name: "Business", note: "not in scope", kind: "out" },
                    ],
                  },
                  { label: "Design files", nodes: [{ name: "Product files", note: "linked to brand libraries only" }] },
                ],
                footnoteLabel: "Why it was slow",
                footnote: "Brand libraries **nested** shadcn instances from Foundation, so one fix had to travel through several files before designers saw it.",
              },
              {
                title: "After · in-house",
                current: true,
                chosen: true,
                steps: ["Publish library", "Accept in product files"],
                tiers: [
                  { label: "Tokens", nodes: [{ name: "Variables", note: "4 collections" }] },
                  {
                    label: "Libraries",
                    nodes: [
                      { name: "Components", note: "website + buyflow, Atomic Design folders" },
                      { name: "Icons", note: "Lucide, as in shadcn/ui" },
                    ],
                  },
                  { label: "Design files", nodes: [{ name: "Product files" }] },
                ],
                footnoteLabel: "Why it's faster",
                footnote: "**No nested instances**: product files link straight to the library. Folders follow Atomic Design, so designers find components by size, not by file.",
              },
            ],
            caption: "A fix now goes from the library straight to product files, instead of through every library in between.",
          },
          { type: "step", title: "The hero: from two layouts to five" },
          {
            // Sticky compare: the agency hero (2 layouts, ~square) stays put
            // while the in-house hero (5 layouts, 2.3x taller) scrolls beside
            // it. The height difference is the point: same field, more range.
            type: "grid",
            layout: "compare",
            figures: [
              {
                title: "Agency hero · 2 layouts",
                ratio: "2400/2148",
                src: "assets/sparklight/Agency%20hero.webp",
                alt: "The agency hero in its two layouts: white text on a fixed purple panel with a photo on the right, or mirrored with the photo on the left. Both show an eyebrow, headline, one line of body copy, a $50 per month price and a Shop now button.",
                width: 2400,
                height: 2148,
                zoom: true,
              },
              {
                title: "In-house hero · 5 layouts",
                ratio: "2400/5009",
                src: "assets/sparklight/In-house-hero.webp",
                alt: "The in-house hero in five layouts: split with a product image and a Free Install badge on a light background; centered on seasonal artwork; split on white; centered with an address search; and a headline beside two plan cards. Headlines highlight key words in purple, and the price lockup adds the plan name, regular price and a savings badge.",
                width: 2400,
                height: 5009,
                zoom: true,
              },
            ],
            caption: "Same content, more range. Authors can now highlight words in the headline, swap the background and imagery, choose split or centered layouts, and show the regular price and savings next to the offer.",
          },
        ],
      },

      /* 2 ─ Strategic alignment with engineering */
      {
        id: "alignment",
        nav: "Engineering",
        title: "Strategic alignment with engineering",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Engineering had already picked shadcn/ui. Rather than design a parallel system, I made Figma a mirror of it: **same token names, same component props, different values.** A designer's choice in Figma maps to exactly one class or prop in code.",
              "shadcn components sit on accessible Radix primitives, so keyboard support and ARIA came built in. Using their props meant engineering didn't rebuild that work, and both teams reviewed builds using the same names.",
            ],
          },
          {
            // Counted from the SDS variable exports vs. stock shadcn/Tailwind.
            type: "stats",
            items: [
              { value: "11 of 161", label: "semantic tokens re-mapped. The other 150 stayed stock shadcn, so upgrades stay cheap" },
              { value: "98", label: "palette values re-tuned to the Sparklight brand, across 9 Tailwind color ramps" },
            ],
          },
          {
            type: "process",
            label: "Engineering alignment steps",
            items: [
              { id: "variables", label: "Variables → utilities" },
              { id: "typography", label: "Type → Tailwind scale" },
              { id: "spacing", label: "Sections → spacing" },
              { id: "props", label: "Props → shadcn" },
            ],
          },
          { type: "step", id: "variables", num: "01", title: "Figma variables map to Tailwind utilities" },
          {
            type: "table",
            columns: ["Figma collection", "What it holds", "Lands in code as"],
            rows: [
              ["1. TailwindCSS", "Primitives: color ramps, spacing, type, radius, breakpoints", "Tailwind scale and `--next-*` CSS variables, e.g. `--next-purple-700`"],
              ["2. Theme", "shadcn semantic tokens: `primary`, `secondary`, `foreground`, `ring`…", "`--primary` → utilities like `bg-primary`, `ring-ring`"],
              ["3. Mode", "Light (default) and Dark surface, aliasing Theme. Dark is applied per section on dark brand backgrounds, not as a site-wide dark mode", "`:root` by default; on a dark section, a theme class re-maps the same tokens, picked by authors in Sitecore"],
              ["4. Responsive", "Frame width and padding: Mobile 393 · Tablet 768 · Small Desktop 1280 · Large Desktop 1440", "Breakpoint prefixes `sm:` `md:` `xl:` `2xl:` and padding utilities, e.g. `px-6` → `px-36`"],
            ],
            caption: "Four collections, each aliasing the one above. A designer switches a frame's mode instead of detaching or redrawing it.",
          },
          {
            // Every value below is from the SDS exports (TailwindCSS + Theme,
            // Sparklight mode; Mode collection for light/dark). "stock" is the
            // alias the same token had in the Default (stock shadcn) Theme.
            // Neutral rows came from the former token table (same sources).
            type: "tokenFlow",
            label: "Token flow from Figma variable to Tailwind utility, previewed on light and dark surfaces",
            title: "Eight tokens, traced from Figma to the screen",
            // Not a dark mode: "Dark" is a surface for sections on dark brand backgrounds.
            modes: { label: "Surface", light: "Light surface", dark: "Dark surface" },
            stages: [
              { title: "Primitive", note: "Figma · 1. TailwindCSS" },
              { title: "Semantic", note: "Figma · 2. Theme + 3. Mode" },
              { title: "Code", note: "Tailwind utility" },
              { title: "On screen", note: "Token on the current surface" },
            ],
            // Dark canvas = purple/900, the brand background dark sections sit on.
            // Contrast on it: foreground 9.37, ring 4.96, primary 7.74;
            // secondary fill #414649 only 1.06 against it (parked item 5).
            surface: { light: "#FFFFFF", dark: "#622D62" },
            // Text on the preview canvas for fill/ring rows = foreground's values.
            ink: { light: "#393D40", dark: "#F5F6F6" },
            groups: [
              {
                title: "Brand colors",
                note: "New values and new mappings",
                rows: [
                  {
                    primitive: { light: ["purple/700", "#8D3B90"], dark: ["purple/200", "#F0DAF4"] },
                    semantic: { name: "primary", stock: { light: "zinc/900", dark: "zinc/50" } },
                    code: ["bg-primary"],
                    preview: { kind: "fill", label: "Primary actions" },
                  },
                  {
                    // Secondary brand color. Light text on it: 9.65.
                    primitive: { light: ["purple/100", "#F8EDFA"], dark: ["zinc/800", "#414649"] },
                    semantic: { name: "secondary", stock: { light: "zinc/100", dark: "zinc/800" } },
                    code: ["bg-secondary"],
                    preview: { kind: "fill", label: "Secondary fills" },
                  },
                  {
                    primitive: { light: ["fuchsia/900", "#353091"], dark: ["fuchsia/300", "#A2B1FF"] },
                    semantic: { name: "ring", stock: { light: "zinc/900", dark: "zinc/300" } },
                    code: ["ring-ring"],
                    preview: { kind: "ring", label: "Focus outline" },
                  },
                ],
              },
              {
                title: "Neutrals",
                note: "shadcn's mappings on a re-tuned grey ramp",
                rows: [
                  {
                    primitive: { light: ["white", "#FFFFFF"], dark: ["zinc/950", "#232629"] },
                    semantic: { name: "background", stock: { light: "white", dark: "zinc/950" } },
                    code: ["bg-background"],
                    preview: { kind: "surface", label: "Page background" },
                  },
                  {
                    primitive: { light: ["zinc/900", "#393D40"], dark: ["zinc/50", "#F5F6F6"] },
                    semantic: { name: "foreground", stock: { light: "zinc/950", dark: "zinc/50" } },
                    code: ["text-foreground"],
                    preview: { kind: "text", label: "Body text" },
                  },
                  {
                    primitive: { light: ["zinc/950", "#232629"], dark: ["zinc/50", "#F5F6F6"] },
                    semantic: { name: "card-foreground", stock: { light: "zinc/950", dark: "zinc/50" } },
                    code: ["text-card-foreground"],
                    preview: { kind: "text", label: "Card text" },
                  },
                  {
                    primitive: { light: ["zinc/500", "#647176"], dark: ["zinc/50", "#F5F6F6"] },
                    semantic: { name: "muted-foreground", stock: { light: "zinc/500", dark: "zinc/400" } },
                    code: ["text-muted-foreground"],
                    preview: { kind: "text", label: "Helper text" },
                  },
                  {
                    primitive: { light: ["zinc/50", "#F5F6F6"], dark: ["zinc/900", "#393D40"] },
                    semantic: { name: "sidebar-background", stock: { light: "zinc/50", dark: "zinc/900" } },
                    code: ["bg-sidebar"],
                    preview: { kind: "surface", label: "Sidebar" },
                  },
                ],
              },
            ],
            caption:
              "**Brand colors** changed both value and mapping. **Neutrals** keep shadcn's mappings, apart from the two tweaks marked above. **Dark surface isn't a dark mode:** it applies only to sections on a dark brand background.",
          },
          { type: "step", id: "typography", num: "02", title: "Typography: Effra on Tailwind's type scale" },
          {
            type: "prose",
            paragraphs: [
              "Sparklight's typeface is **Effra**, licensed through Adobe Fonts. I kept Tailwind's size scale untouched and named the Figma styles after it, so \"heading 6x large\" in a spec is `text-6xl` in code. The only type token I changed was one line height, `leading-11`, from 40 to 48px.",
            ],
          },
          {
            // From the SDS Typography guidelines; sizes verified against the
            // TailwindCSS collection (stock Tailwind values). Headings are Heavy
            // per the weights table ("page titles, section titles, hero headers").
            // Medium = 500 (font-medium), confirmed by Bohan 2026-12-07; the
            // guideline table's 600 is a doc error.
            type: "typeScale",
            label: "Sparklight type scale in Effra",
            family: '"Effra", ui-sans-serif, system-ui, sans-serif',
            weights: [
              { name: "Regular", token: "font-normal", value: 400, use: "Body copy, UI labels, captions, secondary metadata" },
              { name: "Medium", token: "font-medium", value: 500, use: "Eyebrows, category tags, section markers" },
              { name: "Bold", token: "font-bold", value: 700, use: "Sub-headers, emphasis, buttons, active states" },
              { name: "Heavy", token: "font-black", value: 900, use: "Page and section titles, hero headers. Used sparingly" },
            ],
            rows: [
              { role: "Hero", desktop: [["text-6xl", 60, 900], ["text-5xl", 48, 900]], mobile: [["text-4xl", 36, 900]] },
              { role: "Feature sections & cards", desktop: [["text-4xl", 36, 900], ["text-3xl", 30, 900], ["text-2xl", 24, 900]], mobile: [["text-3xl", 30, 900], ["text-2xl", 24, 900]] },
              { role: "Eyebrow", desktop: [["text-base", 16, 500, "Medium"]] },
              { role: "Subtitle", desktop: [["text-lg", 18, 700], ["text-base", 16, 700], ["text-sm", 14, 700], ["text-xs", 12, 700]] },
              { role: "Body", desktop: [["text-lg", 18, 400, "hero text"], ["text-base", 16, 400, "section text"], ["text-sm", 14, 400, "small"]] },
              { role: "Legal", desktop: [["text-xs", 12, 400]] },
            ],
            caption:
              "Only headings change across breakpoints: the hero steps down from 60 to 36px and feature headings drop one step on mobile and tablet. Body, subtitle and legal sizes hold everywhere. Samples render in Effra where it's installed, otherwise in a fallback sans; Effra's license covers Sparklight's products, not this portfolio.",
          },
          { type: "step", id: "spacing", num: "03", title: "Spacing: every component sits in a Section" },
          {
            type: "prose",
            paragraphs: [
              "Every component goes inside a **Section**, and the component fills the Section's slot. The Section holds the spacing from the Responsive collection: 144px left and right on a 1440 desktop, so content stays 1152px wide and lines up from one section to the next. On mobile it's 24px.",
              "Top and bottom padding is 64px on desktop and 48px on mobile. Designers drop Sections into an auto-layout frame with gap and padding set to 0, and the space between any two sections comes out at **128px on desktop and 96px on mobile** without measuring.",
            ],
          },
          {
            // Values from Bohan (2026-12-11), matching the Responsive collection:
            // px-6 = 24px on mobile, px-36 = 144px on Large Desktop. Content
            // width 1152 = 3 × 368 cards + 2 × 24 gaps. Slot heights are
            // illustrative only.
            type: "spacing",
            label: "Section spacing on desktop and mobile",
            frames: [
              { title: "Desktop · 1440", width: 1440, side: 144, block: 64, slot: 260, sections: ["Hero", "Super Card"] },
              { title: "Mobile · 393", width: 393, side: 24, block: 48, slot: 220, sections: ["Hero", "Super Card"] },
            ],
            caption:
              "Spacing lives on the Section, not on each component, so making the site tighter or airier is one change to the variables, and every component picks it up.",
          },
          {
            type: "prose",
            paragraphs: [
              "Inside each component, spacing follows shadcn as-is: Tailwind's 4px scale (`gap-2` is 8px, `p-4` is 16px) and flex layouts instead of a 12-column grid. Figma's auto layout works the same way, so a component's frame translates straight into flex and gap in code.",
            ],
          },
          {
            // Stock Tailwind spacing (base 4px). px is computed from the step.
            // Notes tie the Section values above to the same scale.
            type: "spacingScale",
            label: "Tailwind spacing scale used inside components",
            base: 4,
            steps: [1, 2, 3, 4, 6, 8, 12, 16],
            notes: { 6: "Section side padding, mobile", 12: "Section top and bottom, mobile", 16: "Section top and bottom, desktop" },
            caption: "Stock Tailwind steps, as shadcn uses them. The Section paddings sit on the same scale; desktop side padding is step 36, or 144px.",
          },
          { type: "step", id: "props", num: "04", title: "Figma components use shadcn's props" },
          {
            type: "prose",
            paragraphs: [
              "One Button, three views. **Variant** and **Size** are props with the same names in Figma and code. **State** isn't a prop: hover and focus are Tailwind state classes, while loading and disabled are HTML attributes. Icon-only buttons add an aria-label automatically, as the documentation requires.",
            ],
          },
          {
            // From the SDS Button documentation. Orange (A/B-test variant) is
            // left out on purpose. Option label = Figma name; value = code prop.
            // Primary → variant="primary" confirmed by Bohan (renamed from shadcn's
            // stock "default" to match Figma). Secondary (purple outline) →
            // variant="secondary", confirmed by Bohan 2026-12-07.
            type: "propMirror",
            id: "button",
            label: "Button: Figma properties mirrored in shadcn/ui code",
            component: "Button",
            text: "Shop internet plans",
            props: [
              {
                key: "variant",
                figma: "Variant",
                code: "variant",
                options: [
                  { label: "Primary", value: "primary" },
                  { label: "Secondary", value: "secondary" },
                  { label: "Destructive", value: "destructive" },
                  { label: "Ghost", value: "ghost" },
                  { label: "Link", value: "link" },
                ],
              },
              {
                key: "size",
                figma: "Size",
                code: "size",
                options: [
                  { label: "Default", value: "default" },
                  { label: "Small", value: "sm" },
                  { label: "Large (hero)", value: "lg" },
                  { label: "Icon only", value: "icon" },
                ],
              },
              {
                key: "state",
                figma: "State",
                code: null,
                options: [
                  { label: "Default", value: "default" },
                  { label: "Hover", value: "hover", note: "hover: → styled by hover: classes, not a prop" },
                  { label: "Focus", value: "focus", note: "focus → focus-visible:ring-2 ring-ring, never removed" },
                  { label: "Loading", value: "loading", attr: 'disabled aria-busy="true"', note: "loading → announced to screen readers via aria-busy" },
                  { label: "Disabled", value: "disabled", attr: "disabled" },
                ],
              },
            ],
          },
        ],
      },

      /* 3 ─ Designing for Sitecore (merged with the component deep dive) */
      {
        id: "sitecore",
        nav: "Sitecore",
        title: "Designing for Sitecore authors",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "In Sitecore, content authors build the pages, not designers. So I design every component as a set of fields authors can switch on and off, and spec each field before it's built. Here's how that works on one of them, the **Super Card**.",
            ],
          },
          {
            // From the Super Card component and its Figma properties (Show
            // Image, Offer Flag, Secondary Button, Show Eyebrow, Style).
            // Copy is the component's own sample content.
            // [TODO: confirm (a) Secondary button = the "Important Offer Terms"
            // link, (b) description is rich text, (c) exact image ratio;
            // measured ≈ 8:3 from the export]
            type: "superCard",
            id: "super-card",
            label: "Super Card with its author controls: card style, optional fields and mobile layouts",
            styles: [
              { value: "default", label: "Default" },
              { value: "highlight", label: "Highlight" },
            ],
            toggles: [
              { key: "image", label: "Image" },
              { key: "flag", label: "Offer flag" },
              { key: "eyebrow", label: "Eyebrow" },
              { key: "secondary", label: "Secondary button" },
            ],
            // Sample content modelled on the live sparklight.com internet plan
            // cards (Bohan's reference screenshot, 2026-12-06). Feature tuples:
            // [Lucide icon, text, optional disclaimer mark].
            header: {
              eyebrow: "Internet plans",
              title: "Fast, reliable internet for every home",
              body: "Every plan comes with free installation and no contracts. Add a free Unlimited Sparklight Mobile line for a year.",
            },
            cards: [
              {
                eyebrow: "For power users",
                title: "2 Gig",
                description: "Push every project, play session and passion to the limit on a fiber-powered network.",
                features: [
                  ["truck", "Free Installation", "†"],
                  ["phone", "FREE Unlimited Sparklight Mobile line for a year", "*"],
                  ["check", "No Contracts"],
                  ["gift", "$100 Gift Card included", "§"],
                ],
                price: ["65", "", "/mo*"],
                priceNote: "For 2 years",
              },
              {
                flag: "Most popular",
                eyebrow: "For busy households",
                title: "1 Gig",
                description: "From streaming and gaming to building and creating, get fast, reliable performance.",
                features: [
                  ["truck", "Free Installation", "†"],
                  ["phone", "FREE Unlimited Sparklight Mobile line for a year", "*"],
                  ["check", "No Contracts"],
                ],
                price: ["25", "", "/mo*"],
                priceNote: "For 1 year",
              },
              {
                eyebrow: "For everyday browsing",
                title: "300 Mbps",
                description: "Reliable speeds for a seamless connection.",
                features: [
                  ["truck", "Free Installation", "†"],
                  ["phone", "FREE Unlimited Sparklight Mobile line for a year", "*"],
                  ["check", "No Contracts"],
                ],
                price: ["24", "95", "/mo*"],
                priceNote: "For 1 year",
              },
            ].map((c) => ({ ...c, cta: "Shop now", terms: "Important Offer Terms" })),
            legend: [
              "Section eyebrow and title · plain text",
              "Section body · **rich text**",
              "Image · fixed ratio, optional",
              "Card title (and optional eyebrow) · plain text",
              "Description · **rich text**",
              "Feature list · Lucide icon + text",
              "Price lockup · price, term and disclaimer mark",
              "Button, plus an optional terms link",
            ],
          },
          {
            type: "cards",
            level: 3, // the Super Card's own headings are aria-hidden, so these follow the H2
            items: [
              { title: "Field types", body: "Every field is specced as plain text, rich text, image or list, so authors get control only where marketing needs it." },
              { title: "Mobile: stack or scroll", body: "On phones, cards either stack or scroll sideways with dots." },
              { title: "Storybook QA", body: "Storybook has the same switches as Figma and Sitecore, so QA checks every combination across viewport sizes, content and states before authors can use it." },
            ],
          },
        ],
      },

      /* 4 ─ Migration & buyflow impact */
      {
        id: "impact",
        nav: "Impact",
        title: "Migration & buyflow impact",
        blocks: [
          {
            // Real numbers or verifiable proxies only (CLAUDE.md §5). "45" =
            // linked pages in the live sitemap (product, support, about, legal;
            // section headers not counted). "138" location pages confirmed by
            // Bohan. State count left out: 24 (Bohan) vs 21 chips on the live
            // Communities filter is unresolved.
            // Outcomes first (top row), scope below. "70%" is Bohan's estimate
            // from pages the content team finishes per sprint; no exact timing,
            // so the label says so. Brand card has no metric (Bohan's call).
            type: "stats",
            items: [
              { value: "70%", label: "less time for authors to assemble a page, with fewer errors. Estimated from pages finished per sprint" },
              { value: "Stronger", label: "brand presence: new layouts put brand imagery, highlighted headlines and offers up front" },
              { value: "All", label: "of the residential site and buyflow, rebuilt in Sitecore on system components" },
              { value: "45", label: "sitemap pages: plans, mobile, TV, support, about and legal" },
              { value: "138", label: "location pages, one per community, each listing local service areas, offices and plans" },
            ],
          },
          {
            // Full-page captures by Bohan: the old homepage (v2) and today's
            // sparklight.com homepage built from the system. The old page used
            // no design system: the agency's system never reached production
            // (confirmed by Bohan 2026-12-07), hence "no design system".
            // Before/after slider (2026-12-11, replaces the side-by-side pair).
            type: "compare",
            label: "Sparklight homepage before and after",
            before: {
              title: "Before · no design system",
              src: "assets/sparklight/before-home.webp",
              alt: "The old sparklight.com homepage: an 'always connected' hero with a laptop, an address form, Work, Play and Stream photo tiles, a call bar, alternating image and text sections, circular photo frames, a US coverage map, testimonials and a Business promo.",
              width: 1920,
              height: 8929,
            },
            after: {
              title: "After · built from the system",
              src: "assets/sparklight/after-home.webp",
              alt: "Today's sparklight.com homepage: a holiday hero with a $24.95 price lockup, an image and text section for Sparklight Mobile, Wi-Fi plan cards with a Most popular flag, two account and store cards, a TechAssist section, a Contact Sparklight band, a Business section, footnotes and the footer.",
              width: 2214,
              height: 8103,
            },
            caption: "The same homepage before and after. The old page mixed one-off headings, buttons and photo frames; the new one is assembled from library components. Drag the handle to compare.",
            hint: "Scroll inside to see the full page.",
          },
          {
            // Full-page captures by Bohan (2026-12-07): one of the 138 location
            // pages and the buyflow's package step, both built on the system.
            type: "grid",
            layout: "pages",
            figures: [
              {
                title: "Location page · Anniston, AL",
                src: "assets/sparklight/after-location.webp",
                alt: "Sparklight's Anniston, Alabama location page: a local hero with Shop now and View store details buttons, a speed claim banner, the nearest store with hours and a map, a latest deals carousel, local plan cards with feature lists, service cards for internet, mobile and TV, customer quotes, footnotes and the footer.",
                width: 1920,
                height: 5966,
                body: "One template, 138 pages: store details, local plans and deals change per community.",
              },
              {
                title: "Buyflow · Build your package",
                src: "assets/sparklight/after-buyflow.webp",
                alt: "The buyflow's Build your package step: internet plan cards with feature lists and price lockups, an equipment card with a quantity stepper, add-on and tech support cards, and a Your Package summary with monthly charges, the total due today and a Continue checkout button.",
                width: 1920,
                height: 3856,
                body: "The plan cards and price lockups from the marketing site, reused in checkout next to a running package summary.",
              },
            ],
          },
        ],
      },
    ],
  };

  /* ── Gamsio ──────────────────────────────────────────────────────────── */
  // Copy: assets/gamsio/gamsio-handoff/case-study-notes.md (kept out of git).
  // Every claim, number and source comes from those notes; the [TODO]s are
  // Bohan's to fill and stay visible until then.
  //   projects/case-study.html?p=gamsio   (/gamsio/ redirects here)
  // Prototype: gamsio/prototype/ (one HTML file, inline CSS and JS).
  // Images: assets/gamsio/*.webp, from the handoff's process/ folder.
  const gamsio = {
    slug: "gamsio",
    title: "Gamsio",
    company: "Concept app",
    year: "2017 · redesigned 2026",
    status: "Exploration",
    oneLineHook: "Turning Dota 2 match data into one thing to fix next game.",
    tags: ["Mobile app", "Data visualization"],
    role: "Sole UX/UI Designer",
    timeline: ["2017: Interface Design class project", "2026: Personal project refresh"],
    teamScope: "Personal project",
    meta: [
      { label: "Tools", value: "Figma, Claude" },
      { label: "Platform", value: "Mobile app" },
    ],
    links: [],
    // Home, Dashboard and Coach summary side by side, padded with the cover's
    // own navy to 16:10 so the card and hero frames don't crop the phones.
    heroImage: {
      src: "assets/gamsio/cover.webp",
      alt: "Three Gamsio iPhone screens: home, Dota 2 dashboard and coach summary.",
      width: 2000,
      height: 1250,
      zoom: true,
    },
    tldr: {
      problem:
        "Dota 2 players who want to improve can find their stats easily but struggle to turn them into a specific change for their next game, especially on a phone.",
      decision:
        "Build the app around one loop, plan, play, review, and end the dashboard with a coach summary that names one thing to fix next game.",
      outcome:
        "In a playtest with 5 Dota 2 players, all five found the match data easier to understand than the tool they use today, and the AI coach summary was a consistent favourite.",
    },
    sections: [
      {
        id: "prototype",
        nav: "Prototype",
        title: "Try the prototype",
        blocks: [
          {
            type: "prototype",
            src: "gamsio/prototype/",
            title: "Gamsio clickable prototype",
            poster: { src: "assets/gamsio/prototype-home.webp", width: 780, height: 1688 },
            caption: "Tap through onboarding, then try the tabs and the coach summary filters.",
          },
        ],
      },
      {
        id: "context",
        nav: "Context",
        title: "Context: 2017 → 2026",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "I designed Gamsio in a college interface design class in 2017. Nine years on, Dota 2 is still one of the most played games on Steam, but the esports money has shrunk. The audience worth designing for is now the players, not the prize pool. This refresh rebuilds the app around them.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "$40.0M → $2.9M", label: "The International prize pool, 2021 to 2025: about 93% smaller" },
              { value: "1.78M", label: "peak viewers at the TI 2025 grand final" },
              { value: "617K", label: "players online at any moment (Feb 2026); peaked at 961K during TI in Sept 2025" },
            ],
          },
          { type: "note", text: "Sources: Esports Earnings · Esports Charts via Esports Insider · esports.net · Steambase." },
          { type: "prose", paragraphs: ["**Why I came back:** the problem I picked in 2017 never went away. Players can pull up every stat, but still finish a match not knowing what to change. I wanted to see what the same idea becomes with everything I've learned since as a working designer, and this time, put it in front of real players."] },
        ],
      },
      {
        id: "origin",
        nav: "2017",
        title: "Where it started: 2017",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The class began with a speculative prompt: \"In the future, ___ might have access to ___ data.\" My answer was players' own match data, used to improve how they play, with AI decisions and a machine that \"can learn over time\". In 2017 that last part was speculation.",
            ],
          },
          {
            type: "grid",
            layout: "pair",
            figures: [
              {
                src: "assets/gamsio/sketch-worksheet-1.webp",
                alt: "Class worksheet, hand-filled: In the future, esports teams might have access to players' online gaming data, resulting in better player management and improved game play. Four concept sketches: a player skill card with a radar, a weekly online activity calendar, game movement on the map, and a player comparison radar. Side answers: Big Data Analyzer; AI decision, movement prediction; affects gamers, players and game designers; machine can learn over time.",
                width: 1200,
                height: 800,
                ratio: "3/2",
                zoom: true,
              },
              {
                src: "assets/gamsio/sketch-worksheet-2.webp",
                alt: "Second class worksheet: In the future, esports teams and gamers might have access to players' performance data, resulting in learning game behaviours and decision making. A phone concept sketched in three panels: profile with win rate bar and skill radar, a map with a timeline of items, and GPM and XPM line charts.",
                width: 1200,
                height: 800,
                ratio: "3/2",
                zoom: true,
              },
            ],
            caption: "The speculative worksheets from class, 2017.",
          },
          {
            type: "split",
            paragraphs: [
              "On paper I worked out which data matters before drawing any screens: the six radar axes (Overall, KDA, Farm, Push, Survive, Damage) and the numbers behind them, such as last hits, denies, GPM and XPM.",
              "Then the flow: log in, a profile with recent matches, and a match view with the map and a timeline.",
            ],
            figure: {
              src: "assets/gamsio/sketch-notebook.webp",
              alt: "Notebook page of pen sketches: a log in and sign up flow into a profile with recent matches and a match screen with a map, tabs for profile, heroes, items and esports, a hexagonal skill radar labelled Overall, KDA, Farm, Push, Survive and Damage, and a metric list: skill, MMR, last hit, deny, GPM, XPM.",
              width: 1200,
              height: 900,
              zoom: true,
            },
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/sketch-wireframes.webp",
            alt: "Eight wireframe sketches on a dot grid. Top row: splash with Log in and Sign up, log in with email and password, the Gamsio home with name, ID, stat boxes and a match list over a four-icon tab bar, and Player Profile with stats and a skill radar. Bottom row: Player Profile analysis with radar, rating and win rate bars; Match ID with Radiant Victory 51 to 24, a map and a timeline; Player Profile roles and lanes donut with core and support plus a hero list; Match ID net worth graph between Dire and Radiant and a team list.",
            width: 1920,
            height: 1378,
            zoom: true,
            caption: "The 2017 wireframe sketches. Most of these ideas are still in the 2026 app.",
          },
          { type: "step", id: "then-now", num: "01", title: "Same screens, nine years apart" },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "2017 · Player overview",
                src: "assets/gamsio/2017-overview.webp",
                alt: "2017 Gamsio player overview in a dark theme with purple accents: profile card for OG.Ana with eight stat boxes (solo MMR, party MMR, rank, rating, total matches, KDA, total win rate, rank win rate), then a match history list where each row shows a hero, a W or L badge and the skill level Very High, over a tab bar for Player, Hero, Ranking and Events.",
                width: 375,
                height: 812,
                fit: "top",
                zoom: true,
                body: "Eight numbers, then a match list.",
              },
              {
                title: "2026 · Profile",
                src: "assets/gamsio/2026-profile.webp",
                alt: "2026 Gamsio profile in the light Black and Gold theme: rank card Legend II, best and average stats for the last 20 games, a grid of the last 20 heroes with win and loss bars and MVP badges, and the coach summary for the last match: a loss on Invoker, what cost the game, what to keep doing, and a Fix next game callout.",
                width: 706,
                height: 2504,
                fit: "top",
                zoom: true,
                body: "Rank and the last 20, then one thing to fix.",
                stickyBar: { src: "assets/gamsio/2026-tabbar-profile.webp", width: 780, height: 188 },
              },
            ],
            caption: "**From a stats sheet to one next step.** 2017 opened on eight numbers and a match list. 2026 opens on rank and the last 20 games, then ends with what to fix next game.",
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "2017 · Match replay",
                src: "assets/gamsio/2017-replay.webp",
                alt: "2017 match replay: Radiant Victory 51 to 34 at 28:11, a minimap with hero icons and a First Blood marker at 05:11, a timeline of key moments, a net worth graph with the same First Blood tooltip, and both teams listed with net worth and items.",
                width: 375,
                height: 1566,
                fit: "top",
                zoom: true,
                body: "Map replay, net worth graph, both teams.",
              },
              {
                title: "2026 · Match detail",
                src: "assets/gamsio/2026-match.webp",
                alt: "2026 match detail: Radiant victory 51 to 34 with both hero lineups, Overview, Replay and Compare tabs, a net worth lead chart with three numbered moments (05:11 first blood, 13:40 smoke, 23:02 Roshan), and the Radiant scoreboard with your row highlighted.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                body: "Same header and chart, three numbered moments.",
                stickyBar: { src: "assets/gamsio/2026-tabbar-matches.webp", width: 780, height: 188 },
              },
            ],
            caption: "**Kept, then focused.** The header, the score and the net worth chart came straight from 2017. The map replay moved to its own tab, and the chart now marks three numbered moments with a legend.",
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "2017 · Match statistic",
                src: "assets/gamsio/2017-statistic.webp",
                alt: "2017 match statistics: a donut chart of matches by skill bracket (Very High, High, Normal) with filters for normal, ranked and professional matches, and an in-game activity calendar for December 2019 where days are filled green or red for more wins or more losses.",
                width: 375,
                height: 812,
                fit: "top",
                zoom: true,
                body: "Wins and losses in green and red only.",
              },
              {
                title: "2026 · Analysis",
                src: "assets/gamsio/2026-analysis.webp",
                alt: "2026 Analysis: a skill radar with Overall 66, Farm 46, KDA 90, Push 55, Survive 87 and Damage 58 against a dashed Legend average, a Fix next callout saying farm is the weakest skill, four per-minute stats, role bars at 92% core, and an activity heatmap of matches played from June to December.",
                width: 780,
                height: 1786,
                fit: "top",
                zoom: true,
                body: "A radar against your rank, and what to fix.",
                stickyBar: { src: "assets/gamsio/2026-tabbar-analysis.webp", width: 780, height: 188 },
              },
            ],
            caption: "**Words, not just colour.** The 2017 calendar told wins from losses by green and red alone. 2026 Analysis starts from the skill radar against the Legend average and says which skill to fix; activity is a heatmap of matches played.",
          },
          { type: "step", id: "survived", num: "02", title: "What survived nine years" },
          {
            type: "table",
            columns: ["Idea", "2017", "2026"],
            rows: [
              ["Skill radar", "Six axes: Overall, KDA, Farm, Push, Survive, Damage", "The same six axes, plus a Legend average to compare against and a Fix next line"],
              ["Net worth moments", "Replay timeline with keyframes such as First blood and Team kill", "Numbered moments on the net worth chart: first blood, smoke, Roshan"],
              ["Activity", "Daily calendar, green or red for more wins or more losses", "Heatmap of matches played. Results are always written as Win or Loss, never colour alone"],
              ["Roles", "Donut chart: 92% core, with the lane split", "Bars: 92% core, then safe, mid, off lane and support"],
              ["Match header", "Radiant Victory and the score over both hero lineups", "The same header, quieter: Radiant victory 51–34"],
              ["AI review", "A replay that would use AI to show what went well and what to improve (a concept)", "The coach summary, written by Apple's on-device model"],
            ],
            caption: "Keeping these was a decision too: each one already answered a question players ask after a match.",
          },
          { type: "step", id: "ia", num: "03", title: "From data types to player tasks" },
          {
            type: "prose",
            paragraphs: [
              "The 2017 flow organized the app by data type and mapped 16 screens after log-in, but three of its four tabs never got past a placeholder. The 2026 app is organized by what players do after a match, in 5 screens.",
            ],
          },
          {
            type: "columns",
            items: [
              {
                title: "2017 · by data type",
                question: "Tabs: Player · Hero · Ranking · Events",
                points: [
                  "16 screens after log-in",
                  "Hero, Ranking and Events stayed placeholders",
                  "Player profile split into Overview, Match and Hero views: 6 screens",
                  "Match details and replay: 6 more screens",
                ],
              },
              {
                title: "2026 · by player task",
                question: "Tabs: Profile · Matches · Friends · Analysis",
                points: [
                  "5 screens after onboarding",
                  "Profile: rank, the last 20 games and the coach summary",
                  "Matches opens one Match detail screen: net worth chart and scoreboard",
                  "Analysis gathers the old profile analysis: radar, roles, activity",
                ],
              },
            ],
          },
        ],
      },
      {
        id: "research",
        nav: "Research",
        title: "Research highlights",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "No interviews were possible, so the work relies on sources that can be checked: market and player data, academic studies on how players learn, a small sample of App Store reviews, and a teardown of Max+, Dotabuff, OpenDota and STRATZ.",
            ],
          },
          {
            type: "cards",
            numbered: true,
            items: [
              {
                title: "Players already use data to improve",
                body: "In a 2025 study, 80% of players changed how they play based on analytics feedback, and 86% felt their performance improved. But raw stats alone are hard to act on. (Sacramento, P.Porto master's thesis, 2025)",
              },
              {
                title: "Improvement is a loop: plan, play, review",
                body: "Zimmerman's self-regulated learning model, applied to esports tools at CHI PLAY 2022 (Kleinman et al.). Gamsio is built around that loop.",
              },
              {
                title: "The gaps are trust and friction, not missing data",
                body: "Reviews report silent setup failures (search fails until \"Expose Public Match Data\" is on), crashes, blank screens, and an English-language gap since Max+ moved to a Chinese-first platform.",
              },
              {
                title: "Opportunity",
                body: "Keep Max+'s at-a-glance density, make it reliable and English-first on iOS, and add the step everyone skips: one clear thing to do next game.",
              },
            ],
          },
          { type: "step", num: "Personas", title: "Who it's for" },
          {
            type: "cards",
            items: [
              { title: "The climber", body: "\"I know my KDA. I don't know what to do differently tomorrow.\"" },
              { title: "The returning player", body: "\"I took a year off and the map is different. Where do I even start?\"" },
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "**Problem statement:** Dota 2 players who want to improve can find their stats easily but struggle to turn them into a specific change for their next game, especially on a phone.",
              "**Success metric:** a player can name one thing to fix from their last match in under 60 seconds. [TODO: was this task timed in the playtest? If so, add the result.]",
            ],
          },
        ],
      },
      {
        id: "decisions",
        nav: "Decisions",
        title: "Key decisions",
        blocks: [
          { type: "step", id: "first-round", num: "01", title: "First round UI → focused, quieter UI" },
          {
            type: "prose",
            paragraphs: [
              "The earliest saved round was dark, put Dota 2 and CS2 side by side, and used a fantasy serif and glowing art behind the data. It read like every gaming fan app, and two games diluted both. v2 narrows to Dota 2, keeps game art to the game picker, and lets the data lead. What survived: the five skill pillars, a weekly focus, and numbered moments on the net-worth graph.",
            ],
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/01-first-round.webp",
            alt: "First round UI: four dark phone screens with glowing star art and a fantasy serif, showing Dota 2 and Counter-Strike 2 side by side on the home, Today, profile and match screens, beside notes on what worked, what felt generic, what was too broad and what was hard to read.",
            width: 2000,
            height: 859,
            zoom: true,
            caption: "The earliest saved round, with notes on what carried into v2.",
          },
          { type: "step", id: "colour-type", num: "02", title: "Removing the \"AI look\": colour and type" },
          {
            type: "prose",
            paragraphs: [
              "Six directions, each judged on one question: does this look like someone made a choice, or like a template?",
              "Violet and Inter read as the default look of AI-generated apps. Tactical cobalt with condensed type and mono labels felt like a dev tool, not a coach. Kept from the rounds: the cut corner (from the original logo) and the type pairing.",
              "Final: **Black & Gold.** Navy for dark surfaces, one gold action per screen, black text on gold (10.4:1, because white on gold is only 2.0:1), pill buttons, DM Sans for titles only and SF Pro for everything else.",
              "Rules were written into a design.md so every later screen, and any AI tool used, follows them.",
            ],
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/02-exploration.webp",
            alt: "Six colour and type directions side by side: Dark arena, Soft violet, Tactical cobalt, Violet tightened, Type reset and the final Black & Gold, each with its palette, a type sample, a Get started button and why it was dropped or kept.",
            width: 2000,
            height: 629,
            zoom: true,
            caption: "Each round changed one variable: colour, type or shape.",
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/02-directions.webp",
            alt: "Five directions, B to F, applied to the same home and dashboard screens: soft violet with a chrome logo, tactical cobalt, violet tightened, type reset with a violet band, and the final Black & Gold with a navy band and a gold Get started button.",
            width: 2000,
            height: 1682,
            zoom: true,
            caption: "The same two screens in each direction, so only the style changes.",
          },
          { type: "step", id: "friends", num: "03", title: "Cutting a feature the data can't support" },
          {
            type: "prose",
            paragraphs: [
              "The first Friends tab showed who was \"Playing now\". Steam and Dota 2 match data only arrive after a match ends, so live presence was a promise the app couldn't keep. I replaced it with one list sorted by each friend's latest match: when they played, the mode, their rank, the hero and the result.",
            ],
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/03-friends.webp",
            alt: "Friends tab before and after. Before: a 2 live count, a Playing now section with online dots and in-match timers, then a Recently played section. After: a plain 5 friends count and one list sorted by latest match, each row showing time, mode, rank, hero and a Win or Loss result. Four numbered markers link each change to a note.",
            width: 2000,
            height: 1410,
            zoom: true,
            caption: "Before and after: live presence out, one list sorted by latest match in.",
          },
          { type: "step", id: "coach", num: "04", title: "Coach summary" },
          {
            type: "split",
            paragraphs: [
              "In 2017 I designed a match replay that would use AI to tell players what they did well and what to improve. The technology for that wasn't practical yet. In 2026 it is, and it runs on the phone.",
              "The dashboard ends with a coach summary for the last match, last 5 or last 20 games: one headline, the evidence, what to keep doing, and one thing to fix next game. On a win it flips to what won the game.",
              "Built to run on Apple's on-device Foundation Models framework: numbers are computed in code, the model only writes the summary, so it stays private, works offline and doesn't invent stats. Older phones fall back to rule-based text.",
              "The card says plainly that the summary is written by AI. No sparkles, no \"AI\" badge.",
            ],
            figure: {
              ratio: "auto",
              src: "assets/gamsio/04-coach.webp",
              alt: "Coach summary card set to Last match: Loss, Invoker, Turbo, 21:05, 0/11/7. Headline: You died 11 times, and 7 of those came before 10:00. Sections for what cost the game and what to keep doing, a gold-tinted Fix next game callout, and the footer: Written by AI from this match's data, Open match.",
              width: 900,
              height: 1240,
              zoom: true,
            },
          },
        ],
      },
      {
        id: "system",
        nav: "System",
        title: "Design system snapshot",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Black & Gold palette with checked contrast, DM Sans + SF Pro type roles, pill buttons, the cut corner on cards only, and Liquid Glass reserved for the tab bar, round top buttons and segmented controls.",
            ],
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/05-system.webp",
            alt: "Gamsio design system foundations: colour tokens (bg, surface, well, hairline, text, text-muted, navy, gold) with hex values and contrast notes, result colours for win, loss and MVP, contrast pairs that pass or fail, and the DM Sans display type scale.",
            width: 2000,
            height: 2292,
            zoom: true,
            caption: "Foundations board from the design system.",
          },
        ],
      },
      {
        id: "process",
        nav: "Process",
        title: "Process: AI-assisted, human-directed",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "[TODO: review and adjust this paragraph so it's accurate in your own words.]",
              "I used Claude as a design partner for secondary-research summaries, screen variations and the design-system boards. I set the direction and made the calls: narrowing to Dota 2, rejecting the generic and purple rounds, choosing the Black & Gold palette, writing the design rules, cutting the live-presence feature, and defining the coach summary. Every screen was reviewed and corrected by hand through comments.",
            ],
          },
        ],
      },
      {
        id: "playtest",
        nav: "Playtest",
        title: "Playtest",
        blocks: [
          {
            type: "stats",
            items: [
              { value: "5", label: "Dota 2 players tested the clickable prototype" },
              { value: "2 + 3", label: "casual and avid players" },
              { value: "20–35", label: "age range" },
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "Every player found Gamsio's match data easier to understand than the tool they use today. The AI coach summary was a consistent favourite. [TODO: optional, one quote from a player about the summary.]",
            ],
          },
        ],
      },
      {
        id: "learned",
        nav: "Learnings",
        title: "What I learned and next steps",
        blocks: [
          { type: "prose", paragraphs: ["[TODO: 2–3 sentences, in your words.]"] },
          {
            type: "cards",
            numbered: true,
            items: [
              { title: "Timed test", body: "Run the 60-second task with a larger group across more ranks." },
              { title: "Dark mode", body: "Derived from the same tokens: navy surfaces, gold accent." },
              { title: "A second game", body: "Through the game picker. CS2 needs its own round timeline chart." },
            ],
          },
        ],
      },
    ],
    footnote: "Concept project, not affiliated with Valve. Dota 2 and Counter-Strike 2 names, logos and art belong to Valve Corporation.",
  };

  window.PROJECTS = [
    ibm,
    sparklight,
    gamsio,
    todoProject("project-4", 4),
    todoProject("project-5", 5),
    todoProject("project-6", 6),
  ];

  window.PROJECT_STATUSES = ["Shipped", "0→1 Prototype", "Internal Tool", "Exploration"];
})();
