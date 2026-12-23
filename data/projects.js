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
   tldr         { problem, decision, outcome, measured? } | null (null hides the TL;DR box)
                Unshipped work labels the outcome "Success metrics"; measured: true
                (an observed result, e.g. a playtest) keeps it "Outcome".
   sections     Ordered list: [{ id, nav, title, blocks: [Block] }]
                `nav` is the label in the sticky section nav.
   footnote     Optional attribution / legal line after the last section

   ── Image ───────────────────────────────────────────────────────────────
   { src: "assets/…" | null, alt, width, height, placeholder, caption, zoom, fit }
   Paths are relative to the site root. src: null renders a placeholder.
   zoom: true opens it in the lightbox. fit: "top" crops tall screens from the top.
   fullScreen: true (phones grid): the image is the whole phone screen, status bar
   included. Shown whole, with no status-bar inset and no scrolling.
   statusBar (phones): the strip behind the Dynamic Island. A colour matches it to
   the app's top bar (default #161616); false = the image has its own blank status area.

   ── Blocks ──────────────────────────────────────────────────────────────
   { type: "prose",   paragraphs: [..] }                         **bold** allowed
   { type: "split",   paragraphs: [..], figure: Image }          text beside an image (figure.ratio overrides 4:3)
   { type: "figure",  ...Image }
   { type: "grid",    figures: [Image], caption, badge }         photo grid / mosaic
                     background: "#hex" tints the panel behind a phones grid
   { type: "stats",   items: [{ value, label }] }                big-number cards
   { type: "process", items: [{ id, label }] }                   numbered jump links to "step" blocks
   { type: "step",    id, num, title }                           numbered sub-heading
   { type: "persona", name, role, age, photo?, bio?, quote, groups: [{ label, items }], more: { label, items } }
   { type: "cards",   items: [{ title, body }], numbered, level }   pain points, takeaways (level: heading level, default 4)
   { type: "columns", items: [{ title, question, points: [..] }] }
   { type: "journey", steps: [..] }                              stepper / timeline
   { type: "screens", items: [Image + { title, body }] }         alternating gallery
   { type: "userflow", stages: [{ title, goal, nodes: [{ label, marks: [n] }] }], loop, caption }
                     a person's path through the app; marks match the numbers in "marks" lists
   { type: "note",    text }                                     small footnote
   { type: "prototype", src, title, poster: Image, caption }     clickable prototype: lazy iframe at 768px+, phone still + link below

   { type: "fold", closed: Image, open: Image, closedScreen, openScreen, alt, background, caption, source: { label, href } }
                     iPhone Duo open/close animation with a switch. closed/open: stills shown
                     without WebGL2. closedScreen/openScreen: paths to square-corner exports,
                     the closed one without its Dynamic Island (the scene draws the camera).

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
      "Designed an early version of a tool that warns factory engineers before equipment fails, shows them the cause, and helps them send a technician in minutes.",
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
    // Fill behind the devices on the homepage card and the case study hero (default is --placeholder).
    // Any CSS background works: a colour or a gradient. Here: slate blue, light to slightly deeper.
    heroBackground: "linear-gradient(180deg, #eef2f6 0%, #dce5f0 100%)",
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
    tldr: {
      problem:
        "Two faulty air units shut down a pharmaceutical factory and ruined a week's worth of insulin, a loss of millions of dollars. Finding the cause of a fault could take anywhere from 2 hours to several weeks.",
      decision:
        "Design around one person, the engineer who keeps the factory running, and one path: see the problem, understand the cause, send someone to fix it.",
      outcome:
        "The design was pitched to an IBM VP and the client. The client liked it but didn't go ahead because of the cost. The ideas carried on into IBM Maximo Application Suite.",
      measured: true,
    },
    sections: [
      {
        id: "problem",
        nav: "Problem",
        title: "The problem",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Air handling units (AHUs) are the large machines that keep a factory's air clean and at the right temperature. In early 2019, two faulty ones shut down production at a pharmaceutical client's factory. A week's worth of insulin was contaminated and had to be thrown away, a loss of millions of dollars.",
              "IBM proposed using its Watson IoT Platform, which collects live data from sensors on machines, to spot problems early so this wouldn't happen again. I joined the pitch team as the UX designer.",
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
            caption: "Before designing, I learned how IBM helps companies look after their equipment (Connect → Monitor → Predict → Recommend → Optimize). Root cause analysis is the part that works out why something broke.",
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
              "I mapped everyone affected by a fault to decide who to design for. The reliability engineer, who keeps the machines running, sits at the center, connecting field technicians, statistical staff, and the production and quality managers.",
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
              "Carbon is IBM's design system, a shared set of ready-made parts. Most of the refresh is standard **Carbon v11**: UI shell, buttons, tabs, tags, inline notifications, form fields, overflow menu and data table. Engineers already know these parts from other IBM products, so I kept them as they are.",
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
                statusBar: "#fbfbfb",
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
      "Rebuilt a scalable design system, the shared set of parts behind sparklight.com, with a small design team while the site was moving to a new platform.",
    thesis:
      "On a small team, the best design system is the one engineers already use. Ours used shadcn/ui, a free, ready-made set of website parts. I kept its structure, changed only what makes it look like Sparklight, and built new parts only where the ready-made ones fell short.",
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
        "We inherited a system from an agency. Marketing couldn't make basic changes to its custom parts, and its files were so tangled that one small fix had to be published several times.",
      decision:
        "Match the design files to the code engineers already used, with the same names for the same parts, instead of inventing our own. Plan every custom part for phones and for Sitecore, the tool our content team builds pages in, before it's built.",
      outcome:
        "The whole residential site and its online checkout now run on the system: 45 main pages plus 138 location pages. Content authors spend an estimated 70% less time putting a page together.",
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
            summary: "**{total} custom components** for the site and its online checkout (the buyflow), built where the ready-made parts fell short.",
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
              "An agency had set up the foundation and components before I joined, then handed the system over. I took ownership while sparklight.com and the buyflow (its online checkout) were moving into Sitecore, the tool our content team uses to build pages.",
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
              "**In short:** designers and engineers now use the same names for the same things, so nothing gets lost between a design and the finished page. The rest of this section shows how, for readers who want the detail.",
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

  /* ── Sparklight Buyflow ─────────────────────────────────────────────── */
  // The online checkout on sparklight.com. Companion to the design system
  // study above: that one covers the parts, this one covers the purchase flow.
  // Confirmed so far: the buyflow was rebuilt in Sitecore on system components
  // and is live; the "Build your package" capture (test address). Everything
  // else is a "[TODO: …]" until Bohan supplies it (CLAUDE.md §5).
  // draft + preview: listed on localhost only, labelled "Draft". Remove both
  // flags once the TODOs are gone.
  //   projects/case-study.html?p=sparklight-buyflow
  const buyflow = {
    slug: "sparklight-buyflow",
    draft: true,
    preview: true,
    title: "Sparklight Buyflow Redesign",
    headline: "Redesigning how people buy home internet from Sparklight",
    company: "Sparklight",
    year: "[TODO: year]",
    status: "Shipped",
    oneLineHook:
      "Redesigned the buyflow, Sparklight's online checkout, where people choose an internet plan, add equipment and see what they'll pay.",
    tags: ["Checkout", "Web"],
    role: "Product Designer",
    timeline: "[TODO: buyflow start – launch]",
    teamScope: "[TODO: who worked on the buyflow]",
    meta: [
      { label: "Stack", value: "Sitecore · Tailwind CSS · shadcn/ui · Figma" },
      { label: "My contributions", value: "[TODO: which steps and decisions were yours]" },
    ],
    links: [{ label: "Design system case study", href: "case-study.html?p=sparklight-design-system" }],
    heroImage: {
      src: "assets/sparklight/after-buyflow.webp",
      alt: "The top of the buyflow's Build your package step: internet plan cards with feature lists and prices, and a Your Package summary with monthly charges, the total due today and a Continue checkout button.",
      width: 1920,
      height: 3856,
      fit: "top",
      zoom: true,
    },
    tldr: {
      problem: "[TODO: what went wrong for people buying in the old flow, in one sentence]",
      decision: "[TODO: the one decision that shaped the new flow, and why]",
      outcome:
        "The new buyflow is live and built from the same design system as the rest of sparklight.com. [TODO: a result you can back up, such as steps removed or completed orders]",
    },
    sections: [
      {
        id: "context",
        nav: "Context",
        title: "The old checkout, and why it had to change",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The buyflow is the online checkout on sparklight.com. It was rebuilt when the site moved into Sitecore, the tool our content team uses to build pages.",
              "[TODO: where people got stuck or dropped out of the old flow, and how you know (analytics, support calls, research)]",
            ],
          },
          {
            type: "figure",
            src: null,
            placeholder: "[TODO: add a capture of the old buyflow]",
            caption: "[TODO: the main problem this old screen shows]",
          },
        ],
      },
      {
        id: "tradeoffs",
        nav: "Trade-offs",
        title: "Constraints & the key decision",
        blocks: [
          {
            type: "prose",
            paragraphs: ["[TODO: what limited the design, such as billing systems, legal pricing rules, address checks or the launch date]"],
          },
          {
            // TODO(human): the decision that shaped the buyflow. Name the
            // option you rejected and the one you chose, with the real reason.
            type: "cards",
            level: 3,
            items: [
              { title: "[TODO: option you rejected]", body: "[TODO: what it offered, and why it lost]" },
              { title: "[TODO: option you chose]", chosen: true, body: "[TODO: why it won, and what it cost]" },
            ],
          },
        ],
      },
      {
        id: "solution",
        nav: "Solution",
        title: "The new buyflow",
        blocks: [
          { type: "step", id: "buyflow-steps", num: "01", title: "The flow from start to finish" },
          {
            type: "figure",
            src: null,
            placeholder: "[TODO: add the steps before and after, from address check to confirmation]",
            caption: "[TODO: what was removed, merged or reordered]",
          },
          { type: "step", id: "buyflow-package", num: "02", title: "Build your package" },
          {
            // Describes only what the capture shows. The reasons are Bohan's to add.
            type: "prose",
            paragraphs: [
              "Plans, equipment, add-ons and tech support share one page, next to a running summary of the order. The plan cards and price lockups are the same parts used on the marketing site.",
              "[TODO: why these choices sit on one page]",
            ],
          },
          {
            type: "marks",
            items: [
              { n: 1, text: "A short quiz for people who don't know what speed they need." },
              { n: 2, text: "The chosen plan gets a purple outline, and its button changes to Added to cart." },
              { n: 3, text: "Each price shows how long it lasts and the billing terms it depends on." },
              { n: 4, text: "The summary lists each charge, discount and fee, then the total due today." },
            ],
          },
          {
            type: "figure",
            ratio: "1920/1380",
            src: "assets/sparklight/after-buyflow.webp",
            alt: "Build your package, annotated: a plan quiz link, the selected 1 Gig plan, the 500 Mbps price and its terms, and the Your Package summary with a $43.92 total due today.",
            width: 1920,
            height: 3856,
            fit: "top",
            zoom: true,
            // In the capture's own pixels (1920×3856).
            marks: [
              { n: 1, x: 392, y: 200, w: 644, h: 40 },
              { n: 2, x: 400, y: 260, w: 342, h: 525 },
              { n: 3, x: 768, y: 574, w: 322, h: 82 },
              { n: 4, x: 1140, y: 147, w: 396, h: 506 },
            ],
            caption: "The top of the Build your package step. Equipment, add-ons and tech support continue below. The address is a test address.",
          },
          { type: "step", id: "buyflow-mobile", num: "03", title: "On a phone" },
          {
            type: "grid",
            layout: "phones",
            figures: [
              { title: "Choose a plan", src: null, placeholder: "[TODO: add mobile screen]" },
              { title: "Order summary", src: null, placeholder: "[TODO: add mobile screen]" },
              { title: "Checkout", src: null, placeholder: "[TODO: add mobile screen]" },
            ],
            caption: "[TODO: how the order summary works when there's no room beside the plans]",
          },
        ],
      },
      {
        id: "outcome",
        nav: "Outcome",
        title: "Outcome & reflection",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**What launched.** The buyflow is live, rebuilt in Sitecore on design system components.",
              "**What changed for customers.** [TODO: real numbers you're allowed to share, or a proxy such as steps removed or test observations]",
              "**What I'd do differently.** [TODO: one honest reflection]",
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
    headline: "Gamsio: turning game stats into one thing to fix next",
    company: "Concept app",
    year: "2017 · redesigned 2026",
    status: "Exploration",
    oneLineHook: "Designed a mobile app that uses data visualization and an AI coach summary to help players of the online game Dota 2 improve their next game.",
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
        "Dota 2 players who want to improve can find their stats in seconds. Turning those stats into a specific change for the next game is the hard part, especially on a phone.",
      decision:
        "I built the app around one loop (plan, play, review) and ended the dashboard with a coach summary that names one thing to fix next game.",
      outcome:
        "I playtested the prototype with 5 Dota 2 players. All five found the match data easier to understand than the websites they use now, and the AI coach summary was a favourite across the group.",
      measured: true,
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
            poster: { src: "assets/gamsio/prototype-home.webp", width: 780, height: 1688, statusBar: false },
            caption: "Tap through onboarding, then switch tabs and try the coach summary filters.",
          },
        ],
      },
      {
        id: "context",
        nav: "Context",
        title: "Context",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "Dota 2 is an online strategy game where two teams of five play against each other. Every match produces a lot of data, from kills to gold earned. I first designed Gamsio for an interface design class in 2017. Nine years later, the esports money around Dota 2 has shrunk fast, yet it's still one of the most played games on Steam. The players stayed, so I built this refresh for them.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "$40.0M → $2.9M", label: "The prize pool at The International, Dota 2's world championship, 2021 to 2025: about 93% smaller" },
              { value: "1.78M", label: "peak viewers at the TI 2025 grand final" },
              { value: "617K", label: "players online at any moment (Feb 2026); peaked at 961K during TI in Sept 2025" },
            ],
          },
          { type: "note", text: "Sources: Esports Earnings · Esports Charts via Esports Insider · esports.net · Steambase." },
          { type: "prose", paragraphs: ["**Why I came back.** The problem I picked in 2017 is still there. Players can look up any stat they want and still finish a match without knowing what to change. I wanted to see what the idea looks like with what I've learned since as a working designer, and this time I wanted real players to test it."] },
        ],
      },
      {
        id: "origin",
        nav: "2017",
        title: "The 2017 class project",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The class opened with a fill-in-the-blank prompt: \"In the future, ___ might have access to ___ data.\" I answered with players' own match data, used to improve how they play. Under the technology question I wrote \"AI decision\" and that a machine \"can learn over time\". In 2017 that was a guess.",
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
            caption: "Two worksheets from the class, 2017.",
          },
          {
            type: "split",
            paragraphs: [
              "Before drawing screens, I worked out on paper which numbers mattered: six radar axes (Overall, KDA, Farm, Push, Survive, Damage) and the stats behind them, like gold and experience earned per minute. (KDA stands for kills, deaths and assists.)",
              "The flow came next. Log in, a profile with recent matches, then a match view with the map and a timeline.",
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
            caption: "2017 wireframe sketches. Most of these ideas made it into the 2026 app.",
          },
          { type: "step", id: "then-now", num: "01", title: "Same screens, nine years apart" },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "2017 · Player overview",
                src: "assets/gamsio/2017-overview.webp",
                statusBar: false,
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
                statusBar: false,
                alt: "2026 Gamsio profile in the light Black and Gold theme: rank card Legend II, best and average stats for the last 20 games, a grid of the last 20 heroes with win and loss bars and MVP badges, and the coach summary for the last match: a loss on Invoker, what cost the game, what to keep doing, and a Fix next game callout.",
                width: 706,
                height: 2504,
                fit: "top",
                zoom: true,
                body: "Rank, the last 20 games, then one thing to fix.",
                stickyBar: { src: "assets/gamsio/2026-tabbar-profile.webp", width: 780, height: 188 },
              },
            ],
            caption: "The 2017 overview opened on eight numbers and a match list. The 2026 profile opens on rank and the last 20 games, and closes with what to fix next game.",
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "2017 · Match replay",
                src: "assets/gamsio/2017-replay.webp",
                statusBar: false,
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
                statusBar: false,
                alt: "2026 match detail: Radiant victory 51 to 34 with both hero lineups, Overview, Replay and Compare tabs, a net worth lead chart with three numbered moments (05:11 first blood, 13:40 smoke, 23:02 Roshan), and the Radiant scoreboard with your row highlighted.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                body: "Same header and chart, three numbered moments.",
                stickyBar: { src: "assets/gamsio/2026-tabbar-matches.webp", width: 780, height: 188 },
              },
            ],
            caption: "The header, score and net worth chart carried straight over from 2017. I moved the map replay to its own tab and marked three moments on the chart, with a legend underneath.",
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "2017 · Match statistic",
                src: "assets/gamsio/2017-statistic.webp",
                statusBar: false,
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
                statusBar: false,
                alt: "2026 Analysis: a skill radar with Overall 66, Farm 46, KDA 90, Push 55, Survive 87 and Damage 58 against a dashed Legend average, a Fix next callout saying farm is the weakest skill, four per-minute stats, role bars at 92% core, and an activity heatmap of matches played from June to December.",
                width: 780,
                height: 1786,
                fit: "top",
                zoom: true,
                body: "A radar against your rank, and what to fix.",
                stickyBar: { src: "assets/gamsio/2026-tabbar-analysis.webp", width: 780, height: 188 },
              },
            ],
            caption: "On the 2017 calendar, green and red were the only way to tell a win from a loss. The 2026 Analysis screen starts with the skill radar against the Legend average and names the skill to work on. Activity became a heatmap of matches played.",
          },
          { type: "step", id: "survived", num: "02", title: "What I kept" },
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
          },
          { type: "step", id: "ia", num: "03", title: "From data types to player tasks" },
          {
            type: "prose",
            paragraphs: [
              "In 2017 I organized the app by data type. The flow mapped 16 screens after log-in, and three of the four tabs never got past a placeholder. The 2026 app follows what players do after a match, in 5 screens.",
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
        title: "Research",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "I couldn't run interviews, so I worked from sources anyone can check: market and player data, academic studies on how players learn, a small sample of App Store reviews, and a teardown of Max+, Dotabuff, OpenDota and STRATZ.",
            ],
          },
          {
            type: "cards",
            numbered: true,
            items: [
              {
                title: "Players already use data to improve",
                body: "In a 2025 study, 80% of players changed how they play after analytics feedback, and 86% felt they played better. Raw stats on their own are hard to act on, though. (Sacramento, P.Porto master's thesis, 2025)",
              },
              {
                title: "Players improve in a loop",
                body: "Plan, play, review. That's Zimmerman's self-regulated learning model, which Kleinman et al. applied to esports tools at CHI PLAY 2022. I built Gamsio around it.",
              },
              {
                title: "What reviews complain about",
                body: "Setup fails silently: search doesn't work until \"Expose Public Match Data\" is turned on. Apps crash or show blank screens. And since Max+ moved to a Chinese-first platform, English-speaking players have had a gap.",
              },
              {
                title: "Opportunity",
                body: "Keep the at-a-glance density Max+ is known for, make it reliable and English-first on iOS, then add the step everyone skips: telling the player one thing to do next game.",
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
              "**Problem statement:** Dota 2 players who want to improve can find their stats in seconds, but turning them into a specific change for the next game is hard, especially on a phone.",
            ],
          },
        ],
      },
      {
        id: "decisions",
        nav: "Decisions",
        title: "Key decisions",
        blocks: [
          { type: "step", id: "ai-look", num: "01", title: "Removing the \"AI look\"" },
          {
            type: "prose",
            paragraphs: [
              "My first saved round was dark, with fantasy type and glowing art behind the data, and it put Dota 2 and CS2 side by side. It looked like every other gaming fan app. Splitting each screen between two games also weakened both, so I cut it to Dota 2 and kept game art on the game picker only.",
              "Next I tried six colour directions, judging each one by whether it looked chosen or looked like a template. Violet came across as the default AI-generated app. Tactical cobalt with mono labels felt like a developer tool.",
              "I went with Black & Gold. Dark surfaces are navy, and each screen gets one gold action with black text on it (10.4:1 contrast; white on gold only reaches 2.0:1). I wrote these rules into a design.md that every later screen, and every AI tool I used, had to follow. I used Claude to summarize research, generate screen variations and build the design system boards, then reviewed every screen and corrected it by hand.",
            ],
          },
          {
            type: "figure",
            ratio: "auto",
            src: "assets/gamsio/01-look-progression.webp",
            alt: "The Gamsio home screen in four versions. Round 1: dark red gradient, glowing star art, a fantasy serif and the headline Your post-match coach for Dota 2 and CS2. B, Soft violet: a chrome purple G logo and plain text. C, Tactical cobalt: mono labels and a bright blue Get started button. F, Black & Gold, the final: a navy band with a match report card, a gold win-rate tag, a large DM Sans headline and a gold Get started button with black text.",
            width: 1999,
            height: 984,
            zoom: true,
            caption: "One Home screen, four versions: round 1, Soft violet, Tactical cobalt, and the final Black & Gold.",
          },
          { type: "step", id: "friends", num: "02", title: "Cutting a feature the data can't support" },
          {
            type: "prose",
            paragraphs: [
              "The first Friends tab had a \"Playing now\" section. Steam and Dota 2 only send match data after a match ends, so the app could never know who was live. I replaced it with a single list sorted by each friend's latest match, showing when they played, the mode, their rank, the hero and the result.",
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
            caption: "Before, a \"Playing now\" section with live dots. After, one list sorted by latest match.",
          },
          { type: "step", id: "coach", num: "03", title: "Coach summary" },
          {
            type: "split",
            paragraphs: [
              "Back in 2017 I sketched a match replay where AI would tell players what they did well and what to improve. The technology wasn't practical then. Now it runs on a phone.",
              "The coach summary sits at the end of the dashboard and covers the last match, last 5 or last 20 games. It gives one headline, the evidence behind it, what to keep doing, and one thing to fix next game. After a win, it explains what won the game instead.",
              "I designed it for Apple's on-device Foundation Models framework. Code calculates every number and the model only writes the text, so the summary stays private, works offline and can't make up stats. Older phones get rule-based text instead.",
              "The card says plainly that AI wrote it, without sparkle icons or an \"AI\" badge.",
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
        title: "Design system",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "The palette is Black & Gold, with every pairing contrast-checked. DM Sans handles titles and SF Pro handles everything else. Buttons are pills, the cut corner appears only on cards, and Liquid Glass is limited to the tab bar, round top buttons and segmented controls.",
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
            caption: "The foundations board.",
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
              { value: "5", label: "Dota 2 players tried the clickable prototype" },
              { value: "2 + 3", label: "casual and avid players" },
              { value: "20–35", label: "age range" },
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "Players told me Gamsio was very useful in their post-game review, and that the information was much easier to review than on the other websites they use. The AI coach summary was a favourite across the group.",
            ],
          },
        ],
      },
      {
        id: "next",
        nav: "Next steps",
        title: "Next steps",
        blocks: [
          {
            type: "cards",
            numbered: true,
            items: [
              { title: "Dark mode", body: "Built from the same tokens, with navy surfaces and the gold accent." },
              { title: "Post-match widget", body: "An iOS widget that shows the match summary and how the player performed, soon after each match ends." },
              { title: "From prototype to app", body: "Build Gamsio as a working iOS app instead of a clickable prototype." },
              { title: "More game visualizations", body: "Add more charts for reviewing a match." },
            ],
          },
        ],
      },
    ],
    footnote: "Concept project, not affiliated with Valve. Dota 2 and Counter-Strike 2 names, logos and art belong to Valve Corporation.",
  };

  /* ── VRV Social ─────────────────────────────────────────────────────── */
  //   projects/case-study.html?p=vrv-social
  // Story: VRV Athletics (sports matching) → VRV Social (friends + communities),
  // designed with AI.
  // Screens come from the "VRV Social — App Design" canvas (iOS · Liquid Glass page).
  const vrv = {
    slug: "vrv-social",
    title: "VRV Social",
    headline: "VRV Social: the designer's job when the whole team builds with AI",
    company: "3-person startup",
    year: "2025 – present",
    status: "Shipped",
    // Meta strip only; the homepage card keeps the short status above.
    statusDetail: ["VRV Social app: Shipped", "iOS Liquid Glass redesign: In progress"],
    oneLineHook: "An app for making friends nearby through clubs and small meetups. Our 3-person team built it with AI. I led the design, fixing what AI got wrong, and I'm now redesigning the iPhone version.",
    tags: ["Mobile app", "AI-native team", "Design system"],
    role: "Head of UX",
    timeline: ["May 2025 – present", "Dec 2026: iOS Liquid Glass redesign, in progress"],
    teamScope: "1 founder, 1 developer, 1 designer (me)",
    meta: [
      { label: "Tools", value: "Figma, Claude, Flutter" },
      { label: "Platforms", value: "iOS, Android" },
    ],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/vrv-social-meet-local-friends/id6636465491" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.mycompany.vrvathletics" },
    ],
    // iPhone Duo (design study, Home) and iPhone (launched app, People) in the site's CSS device
    // frames at true relative size, exported as one 16:10 image on VRV's dark green.
    heroImage: {
      src: "assets/vrv-social/cover.jpg",
      alt: "VRV Social on two devices: an open iPhone Duo showing the week ahead beside a map of nearby meetups, and an iPhone showing a profile of someone who also likes kickball and pickleball.",
      width: 2000,
      height: 1250,
      zoom: true,
    },
    tldr: {
      problem:
        "Our first app, VRV Athletics, helped people find others nearby to play sports with. It grew to about 500 users, then growth slowed because people weren't coming back.",
      decision:
        "Turn it into VRV Social, an app for making friends through any activity, not only sports. The founder sketched 400+ screens with Claude, an AI assistant, and the developer used it to build the app. My job was quality: I reviewed the screens until they worked as one product, and we ran 123 tests on iPhone and Android before launch.",
      outcome:
        "VRV Social just launched on iPhone and Android with 30+ activities, a map and notifications, so it's too early for results. I'm now redesigning it around Liquid Glass, Apple's design style for iPhone, because about 76% of our users are on iOS.",
    },
    sections: [
      {
        id: "context",
        nav: "Context",
        title: "From finding a game to finding your people",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "VRV started as VRV Athletics, an app for finding people nearby to play sports with. When I joined in May 2025, I helped rebuild the app, improve its design and ship new features, and we reached about 500 users. Then growth slowed, because people weren't coming back.",
              "**Why people stopped coming back.** Two things held it back. First, meeting in person only works when enough people live near each other, so new users outside our main areas saw empty calendars. Second, once players had formed a regular group, they planned their games over text and WhatsApp and stopped opening the app.",
              "**What we changed.** We turned it into VRV Social, an app for making friends through 30+ activities, from pickleball to mahjong and book clubs. People join clubs, and anyone can host a small meetup. We also gave them reasons to plan inside the app: an alert when a meetup needs one more person, a limit on how many can come, club chats sorted by topic, and invites by text link, so friends without the app can join.",
            ],
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "VRV Athletics · Explore",
                src: "assets/vrv-social/athletics-explore.jpg",
                alt: "VRV Athletics Explore tab: a feed of club posts. The top post is a flag football open play announcement, with the club name, photo, venue and event link blurred for privacy. Tab bar: Explore, Squad, Clubs, Message, Profile.",
                width: 1284,
                height: 2778,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "A feed of club announcements and people's posts, mostly long text.",
              },
              {
                title: "VRV Social · Home",
                src: "assets/vrv-social/live-home.jpg",
                alt: "Live VRV Social Home: \"Hey Maya — here's your week.\", a List and Map switch, three clubs to join, and a card inviting you to host the first meetup this week.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Clubs to join and a meetup to host.",
              },
            ],
            caption: "Left, the old app: a feed to read through. Right, VRV Social as launched: it opens on things to do, with clubs you can join in one tap. VRV Social screens on this page use sample content.",
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "VRV Athletics · Club",
                src: "assets/vrv-social/athletics-club.jpg",
                alt: "VRV Athletics Club Info for a pickleball club: a blurred club banner, tabs for Feed, Events, Members and About, and three topic cards (General, Need a player, Need a squad) with post counts.",
                width: 1284,
                height: 2778,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Topic folders, mostly empty.",
              },
              {
                title: "VRV Social · Club",
                src: "assets/vrv-social/live-club.jpg",
                alt: "Live VRV Social club page for Winter Park Golf Club: 8 of 10 founding members, a Host a meetup card, and a pinned post from Dana about Saturday tee times.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Something to do: host a meetup or join the talk.",
              },
            ],
            caption: "Left, a club in the old app: a set of folders, most of them empty. Right, a club in VRV Social: it gives members something to do.",
          },
        ],
      },
      {
        id: "ai-build",
        nav: "Building with AI",
        title: "Building with AI, and what that left for the designer",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "With AI, the founder and the developer could each make screens and features on their own. That changed my job. I spent less time drawing every screen, and more time deciding what was right and catching what wasn't. It happened in three steps.",
            ],
          },
          {
            type: "process",
            items: [
              { id: "build-critique", label: "Design review" },
              { id: "build-qa", label: "Build and test" },
              { id: "build-launch", label: "Launch" },
            ],
          },
          { type: "step", id: "build-critique", num: "01", title: "From 400+ AI-made screens to one product" },
          {
            type: "prose",
            paragraphs: [
              "The founder used Claude to sketch the whole app, more than 400 screens. That gave us a full picture early, but the screens didn't look or work like one app.",
              "I went through them the way a new member would, and left a comment wherever something could confuse people. Then the founder and I worked through the changes together. Here is the main path a member takes, and where each problem showed up.",
            ],
          },
          {
            type: "userflow",
            stages: [
              { title: "Sign up", goal: "Tell us about you", nodes: [{ label: "Interests", marks: [3, 11] }, { label: "Skill level", marks: [12] }, { label: "Your card", marks: [13] }] },
              { title: "Look around", goal: "See what's on", nodes: [{ label: "Home", marks: [5, 6, 14] }] },
              { title: "Choose", goal: "Find your people", nodes: [{ label: "A meetup", marks: [9] }, { label: "A club", marks: [4, 7] }, { label: "A person (Meet)", marks: [8] }] },
              { title: "Join", goal: "Save your spot", nodes: [{ label: "You're in", marks: [10] }] },
              { title: "Host", goal: "Bring others in", nodes: [{ label: "Need 1 more form", marks: [1] }, { label: "Nearby alert", marks: [2] }] },
            ],
            loop: "Each new meetup gives the next member something to join.",
            caption: "The main path through the app. Red numbers are the 14 problems explained below. We built the app on the fly, so I drew this map afterwards.",
          },
          {
            type: "prose",
            paragraphs: [
              "The problems fell into four groups. Every screen below is from the first AI version, and the numbers match the map.",
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "**Too many colors.** The most important button in an app should always look the same, so people know where to tap. Here it came in three colors.",
            ],
          },
          {
            type: "marks",
            items: [
              { n: 1, text: "Purple-blue on the Need 1 more form." },
              { n: 2, text: "Neon green on the alert." },
              { n: 3, text: "Dark green when you sign up." },
              { n: 4, text: "A different color at the top of every club page. The purple-blue run club looks like it belongs to another app." },
            ],
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Need 1 more",
                src: "assets/vrv-social/first-need-one-more.png",
                alt: "First AI version: 'Need 1 more?' form: activity chips, when, level, where, an open-spots stepper, an optional note, a 'Who gets pinged' panel, and a periwinkle 'Fill my 2 spots' button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 1, x: 36, y: 1456, w: 708, h: 128 }],
              },
              {
                title: "Alert",
                src: "assets/vrv-social/first-alert.png",
                alt: "First AI version: lock-screen alert for a golf meetup, and the sheet it opens: tee time, who's going, the host's note, a neon green I'm in button, and Not this time and Fewer golf alerts links.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 2, x: 36, y: 1408, w: 708, h: 128 }],
              },
              {
                title: "Sign-up",
                src: "assets/vrv-social/first-onboarding-interests.png",
                alt: "First AI version: onboarding step, 'What are you into — or want to try?', with interest chips and a dark green Next button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 3, x: 36, y: 1510, w: 708, h: 128 }],
              },
            ],
            caption: "Three screens, three colors for the main button.",
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Mahjong club",
                src: "assets/vrv-social/first-club.png",
                statusBar: false,
                alt: "First AI version: club page for a mahjong club: a dark green header with an outlined 'Joined ✓' button next to a filled Club chat button, then a welcome card, a pinned meetup, new members, and discussions with a poll and replies.",
                width: 390,
                height: 1560,
                fit: "top",
                zoom: true,
                marks: [{ n: 4, x: 12, y: 44, w: 360, h: 110 }, { n: 7, x: 16, y: 162, w: 180, h: 52 }],
              },
              {
                title: "Golf club",
                src: "assets/vrv-social/first-club-golf.webp",
                statusBar: false,
                alt: "First AI version: club page for a golf course: a mid-green header with an outlined Joined button and a filled Find a group button, open tee-time spots, a members' scramble, and discussions.",
                width: 520,
                height: 2000,
                fit: "top",
                zoom: true,
                marks: [{ n: 4, x: 16, y: 52, w: 468, h: 112 }, { n: 7, x: 24, y: 166, w: 236, h: 66 }],
              },
              {
                title: "Run club",
                src: "assets/vrv-social/first-club-run.webp",
                statusBar: false,
                alt: "First AI version: club page for a run club: a periwinkle header with an outlined Joined button and a dark Get a run buddy button, this Thursday's run with pace groups, a streak card, and discussions.",
                width: 520,
                height: 2000,
                fit: "top",
                zoom: true,
                marks: [{ n: 4, x: 16, y: 52, w: 468, h: 112 }, { n: 7, x: 24, y: 166, w: 236, h: 66 }],
              },
            ],
            caption: "The same club page in three colors.",
          },
          {
            type: "prose",
            paragraphs: [
              "**Buttons that didn't look like buttons.** You should be able to tell what you can tap, and what will happen, before you tap it.",
            ],
          },
          {
            type: "marks",
            items: [
              { n: 5, text: "On Home, the I'm in button has only an outline, so it looks like a label." },
              { n: 6, text: "The Public tag beside it really is a label, and the two look almost the same." },
              { n: 7, text: "On the club pages above, \"Joined ✓\" is shaped like the button next to it. Would tapping it leave the club?" },
              { n: 8, text: "On Meet, the button that opens the full profile shows a refresh icon." },
            ],
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Home",
                src: "assets/vrv-social/first-home.png",
                alt: "First AI version: VRV Social Home: a dark green header greeting the user with a 'Pickleball needs 1 more' banner, event cards for game night, book club and kickball with mixed badges and an outline I'm in button, and a bottom navigation with no active-tab indicator.",
                width: 390,
                height: 844,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 5, x: 32, y: 528, w: 80, h: 47 }, { n: 6, x: 293, y: 420, w: 66, h: 34 }, { n: 14, x: 8, y: 756, w: 362, h: 60 }],
              },
              {
                title: "Meet",
                src: "assets/vrv-social/first-meet.png",
                alt: "First AI version: Meet screen: a profile card with a photo, name, show-up record, reason for joining and shared interests, and below it three buttons: Pass, a refresh icon, and Let's hang.",
                width: 390,
                height: 844,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 8, x: 122, y: 668, w: 58, h: 58 }],
              },
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "**Rules that came too late.** If you can't make a meetup, you have to give up your spot by a deadline. People should know that before they say yes.",
            ],
          },
          {
            type: "marks",
            items: [
              { n: 9, text: "Nothing near the I'm in button mentions the deadline." },
              { n: 10, text: "It first appears on the next screen, after you've already joined." },
            ],
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Meetup",
                src: "assets/vrv-social/first-meetup.png",
                alt: "First AI version: meetup page for a pickleball doubles game tonight at 6:30: who's in (3 of 4), a note from the host, level, cost and after-plans, and an 'I'm in — take the spot' button. No attendance rules are shown.",
                width: 390,
                height: 844,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 9, x: 84, y: 752, w: 290, h: 66 }],
              },
              {
                title: "Confirmed",
                src: "assets/vrv-social/first-confirmed.png",
                alt: "First AI version: confirmation screen, 'You're in.', with calendar and directions buttons, a message box to the group, and at the bottom a note: reminder at 5:30, release your spot by 4:30.",
                width: 390,
                height: 844,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 10, x: 16, y: 668, w: 358, h: 98 }],
              },
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "**Small mistakes.** Each one is easy to miss when AI makes screens one at a time, but together they make an app feel unfinished. The club pages also had no design for what happens when you scroll.",
            ],
          },
          {
            type: "marks",
            items: [
              { n: 11, text: "\"+ Add another\" sits half hidden behind Next." },
              { n: 12, text: "The progress bar skips step 2." },
              { n: 13, text: "\"In your words\" is one line, so the text runs off the edge." },
              { n: 14, text: "The menu at the bottom of Home (shown above) doesn't show which page you're on." },
            ],
          },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Sign-up · Interests",
                src: "assets/vrv-social/first-onboarding-interests.png",
                alt: "First AI version: onboarding step, 'What are you into — or want to try?': a search field and interest chips grouped as sports and fitness, games, food and drink, and books and making. The progress bar shows the first of four segments filled.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 11, x: 34, y: 1426, w: 246, h: 80 }],
              },
              {
                title: "Sign-up · Level",
                src: "assets/vrv-social/first-onboarding-level.png",
                alt: "First AI version: onboarding step, 'How into it are you?': skill levels for pickleball and golf, an Also into field, home city and a distance picker. The progress bar at the top shows segments one and three filled and segment two empty.",
                width: 390,
                height: 844,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 12, x: 16, y: 58, w: 358, h: 18 }],
              },
              {
                title: "Sign-up · Card",
                src: "assets/vrv-social/first-onboarding-card.png",
                alt: "First AI version: 'Make your card' step: profile photos, reasons for joining as chips, and an 'In your words' field whose sentence is cut off at the right edge.",
                width: 390,
                height: 844,
                fit: "top",
                zoom: true,
                fullScreen: true,
                marks: [{ n: 13, x: 16, y: 616, w: 358, h: 58 }],
              },
            ],
          },
          { type: "step", id: "build-qa", num: "02", title: "The developer built it with Claude, and we tested it 123 ways" },
          {
            type: "prose",
            paragraphs: [
              "The developer built the app from the corrected designs, using Claude, and checked that the data behind it was set up correctly. Before launch, the three of us wrote a test plan together and ran every test on iPhone and Android, from signing up to running a club. Each test listed the steps a member would take and the exact words they should see on screen.",
            ],
          },
          {
            type: "stats",
            items: [
              { value: "123", label: "Tests we wrote and ran" },
              { value: "13", label: "Areas of the app" },
              { value: "85", label: "Tests marked \"must work\"" },
              { value: "2", label: "Platforms: iOS and Android" },
            ],
          },
          {
            type: "columns",
            items: [
              {
                title: "Bugs we caught",
                question: "All fixed before launch.",
                points: [
                  "Signing in with Apple created a second account instead of finding yours.",
                  "On Meet, where you choose who to hang out with, a wrong tap couldn't be undone.",
                  "If you edited or deleted a message, the other person still saw the old one.",
                  "Club meetups rejected real public places because their address contained numbers.",
                  "The Approve button on a member's meetup did nothing.",
                ],
              },
              {
                title: "Design issues I flagged while testing",
                question: "Things that worked, but could be clearer.",
                points: [
                  "Error messages appeared far from the field that caused them.",
                  "Two different buttons led to profile settings. I proposed keeping one.",
                  "A club could host any activity. A golf club should host golf, plus a few general types such as a picnic.",
                  "Pinned posts were hard to spot.",
                ],
              },
            ],
          },
          { type: "step", id: "build-launch", num: "03", title: "The app you can download today" },
          {
            type: "prose",
            paragraphs: [
              "You can see the design review in the finished app. Every club page now shares one color. Joined is a small tag, no longer shaped like the button next to it. The profile button with the confusing icon now says Tap for full profile. And the menu always shows which page you're on.",
            ],
          },
          {
            // Rebuilt from Bohan's screenshots of the live and staging app: same layout, sample content.
            type: "grid",
            layout: "phones",
            background: "#dfe8d8",
            figures: [
              {
                title: "Home",
                src: "assets/vrv-social/live-home.jpg",
                alt: "Live VRV Social Home: \"Hey Maya — here's your week.\", a List and Map switch, three clubs to join (pickleball, mahjong, kickball), and a card inviting you to host the first meetup this week.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Your week, and clubs near you to join.",
              },
              {
                title: "People",
                src: "assets/vrv-social/live-people.jpg",
                alt: "Live VRV Social People page: a profile card for Marcus, 31, here to make new friends, with shared interests kickball and pickleball, a Tap for full profile link, and Pass and Let's hang buttons.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Meet someone who likes what you like.",
              },
              {
                title: "Clubs · new member",
                src: "assets/vrv-social/live-discover.jpg",
                alt: "Live VRV Social Clubs page for a new member: filters, four nearby clubs with Join buttons, and a Start a club card.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Clubs nearby, or start your own.",
              },
              {
                title: "Clubs · after joining",
                src: "assets/vrv-social/live-clubs.jpg",
                alt: "Live VRV Social Clubs page after joining three clubs: Your clubs in a row at the top, then more clubs nearby to join or request.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Your clubs come first, then more to try.",
              },
              {
                title: "Club page",
                src: "assets/vrv-social/live-club.jpg",
                alt: "Live VRV Social club page for Winter Park Golf Club: 8 of 10 founding members, a Host a meetup card, and a pinned post from Dana about Saturday tee times.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "See how the club is growing and join the talk.",
              },
              {
                title: "Club chat",
                src: "assets/vrv-social/live-chat.jpg",
                alt: "Live VRV Social club chat for a mahjong club: members confirm the time, offer to bring tiles and ask to bring a friend.",
                width: 924,
                height: 2000,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Plans stay in the app, not in a text thread.",
              },
            ],
            caption: "VRV Social as launched on iPhone and Android. Screens recreated from the real app, with sample names, clubs and messages.",
          },
        ],
      },
      {
        id: "redesign",
        nav: "Redesign",
        title: "The redesign: making it feel at home on iPhone",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**This redesign is in progress. The screens below are designs, not the app in the stores today.** The live app is built with Flutter, a tool that makes one app for both iPhone and Android. It mostly follows Material Design 3, Google's design style, so it feels more at home on Android. But about 76% of our users are on iOS.",
              "So I'm redesigning the iPhone version around Liquid Glass, Apple's design style, where buttons and menus look like clear glass floating above the page. Following it should make VRV feel familiar from the first tap. It could also help people find us, because Apple's editors look at design when they choose which apps to feature.",
              "I started with a small set of shared parts. Then I followed one new member through the app, from signing in to hosting a meetup of their own.",
            ],
          },
          {
            type: "process",
            items: [
              { id: "redesign-kit", label: "The kit" },
              { id: "redesign-signin", label: "Sign in" },
              { id: "redesign-explore", label: "Explore" },
              { id: "redesign-detail", label: "Join" },
              { id: "redesign-clubs", label: "Belong" },
              { id: "redesign-create", label: "Host" },
            ],
          },
          { type: "step", id: "redesign-kit", num: "01", title: "The kit: shared parts, so every screen works the same way" },
          {
            type: "prose",
            paragraphs: [
              "**Apple's style for the controls, ours for the content.** The parts you tap, such as menus and buttons, follow Liquid Glass, so they work the way iPhone users expect. The parts you read, such as cards and photos, look like VRV.",
              "**Each color has one job.** Launch fixed the worst of the color problem, but neon green still marked tags and the menu, while Join was only an outline. Now neon green is the button that moves you forward, such as Join or I'm in. Dark green starts something new. Purple-blue flags what's new or still needs people. Soft green shows what you've picked or joined.",
            ],
          },
          {
            type: "grid",
            layout: "kit",
            figures: [
              {
                title: "Tab bar",
                src: "assets/vrv-social/kit-tab-bar.png",
                alt: "Floating glass tab bar over the map: Home, People, a dark green plus button, Clubs and You, with Home highlighted.",
                width: 780,
                height: 390,
                body: "Floats, so content runs behind it. A tint shows which tab you're on.",
              },
              {
                title: "Bar buttons",
                src: "assets/vrv-social/kit-bar-buttons.jpg",
                alt: "Round glass back button and a capsule holding share and more, over a pickleball photo.",
                width: 780,
                height: 390,
                body: "Round when alone. Related buttons share one shape.",
              },
              {
                title: "Map controls",
                src: "assets/vrv-social/kit-map-controls.png",
                alt: "A List and Map switch, a round filter button and a glass Search this area pill above map pins.",
                width: 780,
                height: 390,
                body: "A List and Map switch, and a glass pill that stays out of the map's way.",
              },
              {
                title: "Pop-up panel",
                src: "assets/vrv-social/kit-sheet.jpg",
                alt: "Top of the create sheet, inset from the screen edges with large rounded corners, over a dimmed profile photo.",
                width: 780,
                height: 390,
                body: "Sits in from the edges, with corners that follow the phone.",
              },
              {
                title: "Scrolled header",
                src: "assets/vrv-social/kit-scrolled-header.png",
                alt: "A club header after scrolling: back, the club name, chat, and share and more, with tabs pinned underneath.",
                width: 780,
                height: 390,
                body: "Shrinks to the club name while the tabs stay in reach.",
              },
              {
                title: "Action bar",
                src: "assets/vrv-social/kit-action-bar.png",
                alt: "A solid bar pinned to the bottom of a meetup: 1 spot left, Free, Thu 7:00 PM and a neon I'm in button.",
                width: 780,
                height: 390,
                body: "Solid, not glass, so the one action that matters is always easy to read.",
              },
            ],
            caption: "The six shared parts behind every screen below, cropped from the real designs.",
          },
          { type: "step", id: "redesign-signin", num: "02", title: "Sign in: four short questions, then something to join" },
          {
            type: "prose",
            paragraphs: [
              "**The problem.** In the first AI version, the progress bar skipped a step and one button hid behind another.",
              "**What I changed.** There's one question per screen, and the main button never moves. Every answer is used: your reason for joining decides what you see first, your interests suggest clubs, and your area sets what counts as nearby. Sign-up ends on a meetup you could join this week, not an empty screen.",
            ],
          },
          {
            type: "grid",
            layout: "phones",
            background: "#dfe8d8",
            figures: [
              {
                title: "Sign in",
                src: "assets/vrv-social/redesign-signin.jpg",
                alt: "VRV Social welcome screen on dark green with four activity photos, the line \"Find your people. Then actually show up.\", and buttons to continue with Apple, Google or email.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Continue with Apple, Google or email.",
              },
              {
                title: "1 · Why you're here",
                src: "assets/vrv-social/redesign-onboarding-1.png",
                alt: "\"What are you here for?\" with Make new friends and Find people to play with selected, and Join clubs and Start my own thing below.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Friends, a game, a club or your own thing.",
              },
              {
                title: "2 · Interests",
                src: "assets/vrv-social/redesign-onboarding-2.png",
                alt: "\"What are you into?\" with Pickleball and Mahjong selected, a pickleball level control set to 3.5, and a Continue, 2 picked button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Pick a sport and its level appears.",
              },
              {
                title: "3 · Area",
                src: "assets/vrv-social/redesign-onboarding-3.png",
                alt: "\"Where do you hang out?\" with Winter Park, FL, a map with a circle around the area, and a distance slider at 25 miles.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "See how far your circle reaches.",
              },
              {
                title: "4 · You",
                src: "assets/vrv-social/redesign-onboarding-4.jpg",
                alt: "\"Put a face to the name.\" with a profile photo, first name and birthday, and a note that the profile shows age, not birthday.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "A photo and a name. Your birthday stays private.",
              },
              {
                title: "Ready",
                src: "assets/vrv-social/redesign-onboarding-ready.jpg",
                alt: "\"You're in, Maya\" with a pickleball meetup this Thursday and two clubs that match.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "A meetup and two clubs, picked from your answers.",
              },
            ],
            caption: "Sign in, four questions, and a first meetup to say yes to.",
          },
          { type: "step", id: "redesign-explore", num: "03", title: "Explore: your week, the map or a search" },
          {
            type: "prose",
            paragraphs: [
              "**The problem.** The app we launched already has a list, a map and search. But on Home, every club looks equally important, so it's hard to tell what to do first.",
              "**What I changed.** Your next meetup now sits at the top, with the brightest button on the page. The list, the map and search each answer one question: what's on this week, what's near me, and where can I find something specific.",
            ],
          },
          {
            type: "grid",
            layout: "phones",
            background: "#dfe8d8",
            figures: [
              {
                title: "List",
                src: "assets/vrv-social/redesign-explore-list.png",
                alt: "Home in list view: \"Hey Maya, here's your week.\", a Next up card for pickleball open play with 1 spot left and an I'm in button, then clubs to join or request.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "What's on this week? Your next meetup comes first.",
              },
              {
                title: "Map",
                src: "assets/vrv-social/redesign-explore-map.png",
                alt: "Home in map view: pins for golf, kickball, pickleball and mahjong with their days, and a card for the selected pickleball meetup.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "What's near me? Each pin shows the activity and the day.",
              },
              {
                title: "Search",
                src: "assets/vrv-social/redesign-explore-search.png",
                alt: "Search results for \"pickle\": two meetups, one club and one person, with filters for All, Meetups, Clubs and People.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Looking for something? One search finds meetups, clubs and people.",
              },
            ],
            caption: "Three ways in, one tap apart, all leading to the same meetup page.",
          },
          { type: "step", id: "redesign-detail", num: "04", title: "Join: one meetup page that changes with your role" },
          {
            type: "prose",
            paragraphs: [
              "**The problem.** The form for creating a meetup and the page people saw no longer matched. And in the first AI version, the rules only appeared after you'd joined.",
              "**What I changed.** Everything a host fills in now has a place on the page. The layout stays the same for everyone, and the button at the bottom changes with what you need next: join, add it to your calendar, or find more people. The rules sit in a Before you join card, where you see them while you're still deciding. The exact address and the group chat open once you're in.",
            ],
          },
          {
            type: "grid",
            layout: "phones",
            background: "#dfe8d8",
            figures: [
              {
                title: "Guest",
                src: "assets/vrv-social/redesign-meetup-guest.jpg",
                alt: "Pickleball open play as a guest: date, level and cost, Who's in 5 of 6 with a Need 1 badge, and a bottom bar with 1 spot left and a neon I'm in button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "One spot left, one action: I'm in.",
              },
              {
                title: "Joined",
                src: "assets/vrv-social/redesign-meetup-joined.jpg",
                alt: "The same meetup after joining: a You're in tag, Who's in 6 of 6 and Full, and a bottom bar with Add to calendar.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "You're in, so the bar offers Add to calendar.",
              },
              {
                title: "Host",
                src: "assets/vrv-social/redesign-meetup-host.jpg",
                alt: "A pickleball meetup as its host: a You're hosting tag, Who's in 1 of 4 with 3 open, and a bottom bar with a dark green Find 1 more button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Three spots open, so the bar helps fill them.",
              },
            ],
            caption: "One layout, three roles. The status tag, the guest list and the bottom bar change; everything else stays where you left it.",
          },
          { type: "step", id: "redesign-clubs", num: "05", title: "Belong: clubs you can read at a glance" },
          {
            type: "prose",
            paragraphs: [
              "**The problem.** Meetups bring people in, and clubs give them a reason to stay. The launched club page has one color and one layout, but its tags are dark green, purple-blue and neon green, so they compete with the things you can tap.",
              "**What I changed.** Tags such as Joined and Organizer are now quiet labels, and neon green is saved for the button that lets you join. I kept the same four tabs in every club, so once you know one club, you know them all.",
            ],
          },
          {
            type: "grid",
            layout: "phones",
            background: "#dfe8d8",
            figures: [
              {
                title: "Find a club",
                src: "assets/vrv-social/redesign-clubs.jpg",
                alt: "Clubs tab: your clubs at the top, then clubs near you with a neon Join button for an open club and an outlined Request button for one that needs approval.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Your clubs first. Join is instant, Request needs approval.",
              },
              {
                title: "Ask to join",
                src: "assets/vrv-social/redesign-club-request.png",
                alt: "Thursday Mahjong before joining: a description, a note that posts and meetups are for members, the organizer's question, and a Request to join button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "You see what's locked, who approves and what they ask.",
              },
              {
                title: "Feed",
                src: "assets/vrv-social/redesign-club-feed.png",
                alt: "Winter Park Golf Club feed: Partner and Joined tags, a Host a meetup card, then discussions: a pinned post from Dana and Sam looking for one more for Saturday foursomes.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Something to do, then the conversation.",
              },
              {
                title: "Meetups",
                src: "assets/vrv-social/redesign-club-meetups.png",
                alt: "Club Meetups tab: Host a meetup, filters for Upcoming, Weekly and Past, and dated meetups with Need 1 and Going labels.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "What's coming up, and where one more person is needed.",
              },
              {
                title: "Members",
                src: "assets/vrv-social/redesign-club-members.png",
                alt: "Club Members tab: a search field, two organizers with what they run, then members with when they joined.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Organizers first, with what each one runs.",
              },
              {
                title: "About",
                src: "assets/vrv-social/redesign-club-about.png",
                alt: "Club About tab: a short description, Open club and Partner club explained, and three club rules.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "How the club works, and its rules, in plain words.",
              },
            ],
            caption: "From finding a club to feeling part of it.",
          },
          { type: "step", id: "redesign-create", num: "06", title: "Host: from one long form to four short steps" },
          {
            type: "prose",
            paragraphs: [
              "**The problem.** The app we launched asks a host for everything on one long page.",
              "**What I changed.** I split it into four short steps, then a summary to check before posting. The form only asks what it needs: skill level shows up for sports, but not for casual activities.",
            ],
          },
          {
            type: "grid",
            layout: "phones",
            background: "#dfe8d8",
            figures: [
              {
                title: "1 · What",
                src: "assets/vrv-social/redesign-create-1.png",
                alt: "Step 1 of 4, \"What are you hosting?\": activity chips with Pickleball selected and a More chip, pickleball levels 3.0 to 4.0 selected, and an optional title.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Pick an activity. Level only shows when it applies.",
              },
              {
                title: "2 · When and where",
                src: "assets/vrv-social/redesign-create-2.png",
                alt: "Step 2 of 4, \"When and where?\": date, time, a 2-hour length, and Lakeside Park courts chosen as the place.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Date, length and place on one screen.",
              },
              {
                title: "3 · Who",
                src: "assets/vrv-social/redesign-create-3.png",
                alt: "Step 3 of 4, \"Who's it for?\": 4 spots selected, First-timers welcome switched on, 21+ only switched off, and a bring list.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "Spots, and what newcomers should know.",
              },
              {
                title: "4 · Anything else",
                src: "assets/vrv-social/redesign-create-4.png",
                alt: "Step 4 of 4, \"Anything else?\": optional fields for how to find us, cost, after plans and a ticket link, then a Check it over summary and a Post meetup button.",
                width: 780,
                height: 1688,
                fit: "top",
                zoom: true,
                fullScreen: true,
                body: "All optional, then a summary to check before posting.",
              },
            ],
            caption: "One step per screen, with a progress bar that always shows how much is left.",
          },
          {
            type: "prose",
            paragraphs: [
              "**How it fits together.** Every meetup someone hosts gives the next new member something to join. That loop is my answer to the problem we started with: people had no reason to come back.",
            ],
          },
        ],
      },
      {
        id: "duo",
        nav: "iPhone Duo",
        title: "iPhone Duo: two screens side by side, fewer taps",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**Next, I explored VRV on iPhone Duo, Apple's foldable phone.** It has a small screen on the outside and a large one inside. This is a design study, not something we've launched. I wanted to know what members gain when they open the phone.",
              "On a normal phone, people keep going back and forth between two screens, such as the list and the map, or the plan and the chat. Open, VRV shows both at once. Closed, it goes back to one.",
            ],
          },
          {
            type: "fold",
            background: "#dfe8d8",
            closedScreen: "assets/vrv-social/duo-fold-closed.jpg",
            openScreen: "assets/vrv-social/duo-fold-open.jpg",
            closed: { src: "assets/vrv-social/duo-home-closed.jpg", width: 932, height: 1356 },
            open: { src: "assets/vrv-social/duo-home-open.jpg", width: 1902, height: 1338 },
            alt: "Interactive iPhone Duo showing VRV Social Home. As the phone opens, the list slides to the left panel and the map appears on the right, coming from dark and blurred to bright and sharp.",
            caption: "Try it: flip the switch, or drag the slider slowly. This is a web recreation of Apple's fold effect, not Apple's own code, informed by a frame-by-frame study from",
            source: { label: "Empirical Health", href: "https://www.empirical.health/blog/why-iphone-duo-fold-animation-works/" },
          },
          {
            type: "prose",
            paragraphs: [
              "**Why the motion matters.** If the screen simply switched, people would have to work out where everything went. Instead, the picture blurs softly while the phone moves and turns sharp when it stops. You see the list settle on the left and the map appear on the right. The buttons stay by your right thumb the whole time.",
            ],
          },
          {
            type: "process",
            label: "iPhone Duo screens",
            items: [
              { id: "duo-home", label: "Home" },
              { id: "duo-club", label: "Club" },
              { id: "duo-meetup", label: "Meetup" },
              { id: "duo-folded", label: "Folded" },
              { id: "duo-lessons", label: "Lessons" },
            ],
          },
          { type: "step", id: "duo-home", num: "01", title: "Home: see your week and what's nearby together" },
          {
            type: "prose",
            paragraphs: [
              "**What members gain:** they can look around the map without losing their week. Closed, you see the list or the map. Open, you see both, so there's no need to switch.",
            ],
          },
          {
            type: "grid",
            layout: "duo",
            background: "#dfe8d8",
            figures: [
              {
                title: "Closed",
                src: "assets/vrv-social/duo-home-closed.jpg",
                alt: "VRV Social Home on the closed iPhone Duo: the week's next meetup and clubs to join, with the controls in a strip down the right edge.",
                width: 932,
                height: 1356,
                pose: "closed",
                zoom: true,
                body: "One view at a time, with a List and Map switch.",
              },
              {
                title: "Open",
                src: "assets/vrv-social/duo-home-open.jpg",
                alt: "VRV Social Home on the open iPhone Duo: the next meetup and suggested clubs on the left, a map of nearby meetups on the right with Saturday foursomes selected.",
                width: 1902,
                height: 1338,
                pose: "open",
                zoom: true,
                body: "Tap a pin and its card opens on the map. The list stays put.",
              },
            ],
            caption: "The menu and buttons move to one strip on the right edge, as Apple's guidelines ask.",
          },
          { type: "step", id: "duo-club", num: "02", title: "Club: catch up without losing your place" },
          {
            type: "prose",
            paragraphs: [
              "**What members gain:** they can move between clubs, or read the feed while they answer in chat. The screen they came from always stays in view, so there's no going back to find it.",
            ],
          },
          {
            type: "grid",
            layout: "duo",
            background: "#dfe8d8",
            figures: [
              {
                title: "Your clubs + the club",
                src: "assets/vrv-social/duo-club-open.jpg",
                alt: "Open iPhone Duo with a list of clubs on the left and the Winter Park Golf Club feed on the right.",
                width: 1902,
                height: 1338,
                pose: "open",
                zoom: true,
                body: "Tap another club and only the right side changes.",
              },
              {
                title: "The club + its chat",
                src: "assets/vrv-social/duo-club-chat.jpg",
                alt: "Open iPhone Duo with the Winter Park Golf Club feed on the left and the club chat on the right, with a line marking 3 new messages.",
                width: 1902,
                height: 1338,
                pose: "open",
                zoom: true,
                body: "Read the post about the open spot while you reply.",
              },
            ],
            caption: "Sample content. The chat opens beside the club instead of covering it.",
          },
          { type: "step", id: "duo-meetup", num: "03", title: "Meetup: compare first, then coordinate" },
          {
            type: "prose",
            paragraphs: [
              "**What members gain:** fewer steps to a decision. On a phone, checking another date takes two taps: back, then the next meetup. Open, it takes one.",
              "After someone joins, the job changes from choosing to planning, so the layout changes too. The plan moves to the left and the group chat opens on the right.",
            ],
          },
          {
            type: "grid",
            layout: "duo",
            background: "#dfe8d8",
            figures: [
              {
                title: "Before you join",
                src: "assets/vrv-social/duo-meetup-open.jpg",
                alt: "Open iPhone Duo with a pickleball club's upcoming meetups on the left and Pickleball open play on the right, with 5 of 6 going and an I'm in button.",
                width: 1902,
                height: 1338,
                pose: "open",
                zoom: true,
                body: "Compare dates on the left, decide on the right.",
              },
              {
                title: "After you join",
                src: "assets/vrv-social/duo-meetup-joined.jpg",
                alt: "Open iPhone Duo after joining: the meetup plan with court, directions and who's in on the left, the group chat on the right.",
                width: 1902,
                height: 1338,
                pose: "open",
                zoom: true,
                body: "Check the court number while you sort out rides.",
              },
            ],
            caption: "Same meetup, two different jobs.",
          },
          { type: "step", id: "duo-folded", num: "04", title: "Folded: the same app in every position" },
          {
            type: "prose",
            paragraphs: [
              "**What members gain:** nothing new to learn. Folded like a book, each half shows its own screen, and no button sits on the fold. Standing on a table, the plan is on top to look at, and the chat and buttons are below, where your hands are.",
            ],
          },
          {
            type: "grid",
            layout: "duo",
            background: "#dfe8d8",
            figures: [
              {
                title: "Folded like a book",
                src: "assets/vrv-social/duo-fold-book.jpg",
                alt: "iPhone Duo folded like a book: the club list and the club feed in two equal halves on either side of the fold.",
                width: 1902,
                height: 1338,
                pose: "open",
                zoom: true,
                body: "Two equal halves, clear of the fold.",
              },
              {
                title: "Standing on a table",
                src: "assets/vrv-social/duo-fold-tabletop.jpg",
                alt: "iPhone Duo standing half folded: the pickleball plan on the top half, the group chat and message field on the bottom half.",
                width: 1338,
                height: 1902,
                pose: "tabletop",
                zoom: true,
                body: "Look at the top, touch the bottom.",
              },
            ],
            caption: "The layout adjusts to the fold. The features don't change.",
          },
          { type: "step", id: "duo-lessons", num: "05", title: "What designing for a foldable taught me" },
          {
            type: "cards",
            items: [
              {
                title: "Look for the screens people switch between",
                body: "The best use of space wasn't more content. It was pairing two screens people already move between.",
              },
              {
                title: "Every position gets every feature",
                body: "People open and close the phone in the middle of a task. The layout can change, but nothing they need should disappear.",
              },
              {
                title: "Check AI's draft against the source",
                body: "The first AI draft was a stretched phone: the wrong shape, with the tab bar in the wrong place. Apple's guidelines gave me the reasons to redo it.",
              },
            ],
          },
          {
            type: "prose",
            paragraphs: [
              "**How it improves the whole app.** The work also helped people who will never own a foldable. While planning what should open beside a club, I noticed that the chat button in my redesign led nowhere. So I designed the missing club chat screen for iPhone and Android too.",
              "**What I'd test next.** Can people compare two meetups and join one faster with the phone open? Do they notice they can reply in chat without leaving the plan? If not, the second screen isn't earning its space.",
            ],
          },
        ],
      },
      {
        id: "outcome",
        nav: "Outcome",
        title: "Where it ended up, and what I learned",
        blocks: [
          {
            type: "prose",
            paragraphs: [
              "**What launched.** VRV Social is on the App Store and Google Play, with 30+ activities, a map and notifications. The iPhone redesign is still in progress.",
              "**What we don't know yet.** We just launched, so there are no results to share. The question I'll be watching is the one we started with: do people come back? I'll update this page when we have numbers.",
              "**What AI changed about my job.** AI takes on the repetitive work, so I spend more of my time on what matters most: the user journey and the core features. It also makes it easier to work with the founder and the developer, because we can all look at the same working screens. I now get from a first idea to a finished design much faster than before.",
              "When everyone on the team can make screens, the designer's job is to decide which ones are right.",
            ],
          },
        ],
      },
    ],
  };

  window.PROJECTS = [
    vrv,
    sparklight,
    buyflow,
    ibm,
    gamsio,
    todoProject("project-6", 6),
  ];

  window.PROJECT_STATUSES = ["Shipped", "0→1 Prototype", "Internal Tool", "Exploration"];
})();
