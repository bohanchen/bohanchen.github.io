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

   ── Image ───────────────────────────────────────────────────────────────
   { src: "assets/…" | null, alt, width, height, placeholder, caption, zoom, fit }
   Paths are relative to the site root. src: null renders a placeholder.
   zoom: true opens it in the lightbox. fit: "top" crops tall screens from the top.

   ── Blocks ──────────────────────────────────────────────────────────────
   { type: "prose",   paragraphs: [..] }                         **bold** allowed
   { type: "split",   paragraphs: [..], figure: Image }          text beside an image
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
        height: 2494,
      },
      mobile: {
        src: "assets/ibm/monitor-mobile.png",
        alt: "Monitor all AHUs on mobile: the same status tiles stacked in one column, then a Needs attention list led by AHU 3668 in failure, then the site map.",
        width: 780,
        height: 4134,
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
          { type: "step", id: "desktop-flow", num: "02", title: "Main flow on desktop" },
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
                height: 2494,
              },
              {
                id: "flow-ahu",
                title: "Single AHU 360 view",
                body: "One unit at a glance: health, IoT sensors, a 3D model, live readings and the maintenance timeline. Supply wind pressure is 7 PSF against a 15 PSF minimum.",
                next: "Select Fan unit 1 on the unit model.",
                src: "assets/ibm/flow-2-ahu.png",
                alt: "AHU 3668 overview: an alert banner for inadequate wind pressure, unit health figures, a list of IoT sensors with 4 abnormal, a 3D model of the unit, live readings with wind pressure in red, and a July maintenance timeline.",
                width: 2000,
                height: 2094,
              },
              {
                id: "flow-fan-unit",
                title: "Fan unit 1",
                body: "Zoom into the failing component. 4 of 9 sensors report abnormal readings, placed on a model of the belt drive, next to the alert and work order history.",
                next: "Select Open alert in the banner.",
                src: "assets/ibm/flow-3-fan-unit.png",
                alt: "Fan unit 1 of AHU 3668: a banner saying 4 of 9 sensors are abnormal, unit health, the sensor list, a model of the belt drive with abnormal sensors marked, the unit specification, and a table of alerts and work orders.",
                width: 2000,
                height: 2341,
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
                height: 3483,
              },
            ],
          },
          { type: "step", id: "mobile", num: "03", title: "On the floor: mobile" },
          {
            type: "grid",
            layout: "phones",
            figures: [
              {
                title: "Alert detail",
                src: "assets/ibm/mobile-alert.png",
                alt: "Alert detail on mobile: inadequate wind pressure on AHU 3668, belt slip as the likely root cause, and a checklist of key causes to check.",
                width: 780,
                height: 3380,
                fit: "top",
                zoom: true,
              },
              {
                title: "Fault tree",
                src: "assets/ibm/mobile-fault-tree.png",
                alt: "Fault tree on mobile: from inadequate wind pressure down through abnormal fan speed to belt slip, highlighted as the likely root cause.",
                width: 780,
                height: 2600,
                fit: "top",
                zoom: true,
              },
              {
                title: "Create work order",
                src: "assets/ibm/mobile-work-order.png",
                alt: "Create work order on mobile, prefilled from the P1 inadequate wind pressure alert, with priority, a likely cause and recommended tasks to check.",
                width: 780,
                height: 2712,
                fit: "top",
                zoom: true,
              },
            ],
            caption: "The same flow on a phone: open the alert, check the fault tree, assign the work order. Scroll inside a screen, or open it to see the whole page.",
          },
          { type: "step", id: "edge-cases", num: "04", title: "Edge cases" },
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
                height: 2547,
                fit: "top",
                zoom: true,
              },
              {
                title: "Root cause unclear",
                body: "Belt slip and low motor speed both explain the readings. The fault tree shows both possible causes and suggests one check for each before a fix is assigned.",
                src: "assets/ibm/edge-root-cause-unclear.png",
                alt: "Fault tree for inadequate wind pressure with a warning that the root cause is unclear. Two possible causes, belt slip and low motor speed, each list one check to run.",
                width: 2000,
                height: 1983,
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

  const mobile = todoProject("mobile-app-redesign", 2);
  Object.assign(mobile, {
    title: "Mobile App Redesign",
    oneLineHook: "Revamped the mobile experience to improve engagement and retention.",
  });

  const designSystem = todoProject("design-system", 3);
  Object.assign(designSystem, {
    title: "Design System & Component Library",
    oneLineHook: "A reusable design system for brand consistency and faster development cycles.",
  });

  window.PROJECTS = [
    ibm,
    mobile,
    designSystem,
    todoProject("project-4", 4),
    todoProject("project-5", 5),
    todoProject("project-6", 6),
  ];

  window.PROJECT_STATUSES = ["Shipped", "0→1 Prototype", "Internal Tool", "Exploration"];
})();
