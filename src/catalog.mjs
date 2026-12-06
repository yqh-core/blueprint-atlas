export const blueprints = [
  {
    id: "saas-conversion",
    title: "SaaS conversion system",
    category: "SaaS",
    description: "A focused product site that turns a complicated software offer into a clear next step.",
    audience: "Startup founders, product marketers and small software teams",
    goal: "Convert qualified visitors into free-trial or demo starts",
    revenue: "Subscription",
    complexity: "Medium",
    stack: "Vite + TypeScript · React optional · CSS variables",
    visual: "Editorial, precise, confident",
    tags: ["Pricing", "Product tour", "Lead capture", "SaaS", "Landing page", "Lead generation", "Startup founders", "Product marketers", "Editorial", "Software & SaaS", "Vite", "TypeScript"],
    features: ["Problem-led hero and product promise", "Feature story mapped to buyer objections", "Transparent pricing comparison", "Interactive plan selector", "FAQ and objection handling", "Accessible lead form with validation"],
    sections: ["Hero and primary action", "Problem / outcome narrative", "Product workflow", "Feature proof points", "Pricing and plan fit", "FAQ and final conversion"],
    conversionPath: "Search or referral → product promise → feature proof → pricing fit → trial or demo request",
    risks: ["Do not invent customer logos, testimonials or usage numbers", "Clarify free-trial limits and cancellation terms", "Make plan differences understandable without a sales call"],
    variables: ["Brand and one-sentence promise", "Target buyer and highest-value use case", "Primary CTA and trial/demo mechanics", "Plans, prices and honest product evidence"],
    preview: "saas",
    accent: "coral",
    added: 8,
    featured: 1
  },
  {
    id: "commerce-store",
    title: "FORMA Objects Commerce Storefront",
    category: "Commerce",
    description: "A considered small-catalogue shop with clear product choices, a working cart and an honest checkout handoff.",
    audience: "Independent product brands, direct-to-consumer founders and small retail teams",
    goal: "Help shoppers discover products, choose a finish and prepare a clear order summary",
    revenue: "One-time purchase / bundles",
    complexity: "Medium",
    stack: "Static HTML + CSS + browser JavaScript · Server-side commerce adapter required for production",
    visual: "Warm editorial retail with tactile neutrals, confident typography and clear product hierarchy",
    tags: ["Product detail","Variants","Cart","Commerce","Online store","Sell online","Small businesses","Warm","Minimal","Filterable content", "Commerce & retail", "Static HTML & CSS", "Browser JavaScript"],
    features: ["Collection filters for Home, Desk and Carry","Product finish selectors with stable variant identity","Product descriptions and sample price display","Shopping-bag drawer with quantity updates and subtotal","Delivery, returns and product-information sections","Hosted-checkout handoff boundary with no card collection"],
    sections: ["Collection hero","Product collection and filters","Product choice and finish","Shopping bag and order summary","Delivery, returns and product details","Hosted checkout integration boundary"],
    conversionPath: "Collection discovery → product comparison → finish selection → shopping bag → server-validated hosted checkout",
    risks: ["All product data, prices and policy text are fictional examples","Client-side cart totals are not authoritative and must be recalculated server-side","No stock, delivery promise, tax, payment, order or refund processing exists in this demo"],
    variables: ["Real catalogue, SKU and variant identifiers","Currency, price, tax and inventory source","Shipping regions, fulfilment and returns policy","Hosted payment provider, order API and webhook verification"],
    previewAsset: "/assets/previews/commerce-storefront-desktop.webp",
    previewMobileAsset: "/assets/previews/commerce-storefront-mobile.webp",
    preview: "commerce",
    accent: "sage",
    added: 13,
    featured: 2,
    evidenceLevel: "automated-verified",
    evidenceLabel: "CI verified",
    evidenceNote: "Dedicated Playwright Chromium acceptance covers collection filters, price sorting, variant selection, cart quantity, checkout boundary and responsive overflow. Human review and real-user evidence remain pending.",
    packageFiles: ["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. Serve the package folder with a local HTTP server.",
    demoUrl: "/blueprints/commerce-storefront/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/commerce-storefront",
    licenseNote: "The repository is All Rights Reserved. No external copying, modification, client delivery, redistribution or commercial rights are granted.",
    licenseStatus: "All rights reserved — no external-use licence",
    licenseUrl: "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve this package directory with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Filter the collection by Home, Desk or Carry and sort by price to compare sample products.","Choose a product finish and add it to the bag; adjust quantities and review the subtotal.","Select Continue to checkout to inspect the handoff boundary. No payment is processed; production requires server-side order validation and hosted checkout."],
    quickStartResults: ["The storefront loads locally with its sample catalogue and product imagery.","The collection updates to the selected category and sort order.","The bag reflects the chosen variant, quantity and client-side subtotal.","The checkout boundary explains that no order or payment is created and that production needs server-authoritative validation."],
    demoWalkthrough: ["Filter the catalogue by use and compare the six sample products.","Sort by price and inspect product descriptions and finish options.","Choose a finish and add the product to your bag; change its quantity in the cart drawer.","Continue to checkout and read the integration notice: this demo does not create an order or collect payment details."],
    technicalBoundaries: ["Product data and prices are static sample records in app.js; there is no inventory source of truth.","Cart state and subtotal are browser-side only and reset on reload; a production server must recalculate all line items.","The checkout button displays an integration notice only; it does not create an order, calculate tax or accept payment.","Delivery, returns, material and care copy are illustrative and must be replaced with approved business policies."],
    troubleshooting: ["If a product disappears after filtering, choose All pieces and verify its category in the catalogue data.","If the bag resets after reload, that is expected for this in-memory demo; persistent carts require a deliberate account/session and privacy design.","Before accepting orders, connect server-side price and inventory validation, tax/shipping calculation, hosted checkout and signed, idempotent payment webhooks."],
    buyerFit: "Small direct-to-consumer brands that need a storefront reference for compact-catalogue discovery, product variants and a cart-to-checkout handoff.",
    integrationCostDrivers: ["Product catalogue, SKU/variant identity, stock source and currency/tax rules","Server-authoritative cart totals, delivery options, hosted checkout and signed payment webhooks","Order lifecycle, fulfilment, refunds, customer identity and support operations"],
    operationalOwnership: "Store operations owns catalogue accuracy, SKU and variant changes, inventory policy, fulfilment, returns and customer communications. Engineering owns server-authoritative pricing and stock checks, order state, hosted checkout, signed payment webhooks, refund paths and operational alerts.",
    notFor: "Merchants needing live stock, authoritative pricing, tax/shipping calculations, accounts, order management, refunds, payment capture or fulfilment.",
    prerequisites: ["A modern browser and a local static HTTP server. No package installation or build step is required.","Prepare a real catalogue, stable SKU/variant identifiers, approved product copy, currency and fulfilment policies before adapting the sample."],
    productionHandoff: ["Connect a server-authoritative catalogue, SKU/variant mapping, inventory source and price calculation; never trust browser cart totals as an order amount.","Implement server-side tax and shipping calculation, customer/session handling and an order API with idempotent writes.","Use hosted checkout, verify signed payment webhooks and define payment failure, refund, cancellation and fulfilment states.","Replace fictional artwork, prices, delivery/returns copy and policies with approved assets and operational rules."],
  
  decisionPath: {
    "model": "commerce-order-path",
    "eyebrow": "COMMERCE / ORDER AUTHORITY",
    "heading": "Verify the order path, not just the storefront",
    "intro": "The shopping experience is interactive, but a real order depends on catalogue, pricing, inventory and payment systems that are not part of this static package.",
    "note": "Treat the visible bag as a user-experience demonstration—not an order, stock reservation or payment record.",
    "stages": [
      {
        "title": "Catalogue and variant truth",
        "check": "Can each product, SKU, finish and price be reconciled to an approved source of truth?",
        "demo": "Six fictional products, collection filters, price sorting and selectable finishes are available in the browser.",
        "production": "Connect an authoritative catalogue, SKU mapping, inventory and approved product and policy content."
      },
      {
        "title": "Cart and price authority",
        "check": "Will the server independently validate the selected variant, quantity, price, tax and delivery?",
        "demo": "The in-memory cart recalculates a sample subtotal and resets on reload; it is not a trusted order total.",
        "production": "Add server-side cart state and price, stock, tax and shipping validation before creating an order."
      },
      {
        "title": "Checkout and fulfilment",
        "check": "What event creates the order and who handles payment failure, refunds and fulfilment?",
        "demo": "Continue to checkout shows an integration notice. No order or payment is created.",
        "production": "Integrate hosted checkout, verified idempotent payment events, order lifecycle, fulfilment and customer support."
      }
    ]
  }
},
  {
    id: "developer-tool",
    title: "Developer tool launchpad",
    category: "Tools",
    description: "A technical landing page that demonstrates a tool quickly and moves users into a real first action.",
    audience: "Developers, platform engineers and technical decision-makers",
    goal: "Drive a qualified install, API key request or first successful tool run",
    revenue: "Free tool with premium upgrade",
    complexity: "Medium",
    stack: "Vanilla TypeScript or Vite · API boundary documented separately",
    visual: "Technical, high-contrast, low-noise",
    tags: ["Docs", "Code sample", "Install", "Developer tool", "Landing page", "Developer tool site", "Product launch", "Publish documentation", "Explain a workflow", "Startup founders", "Developers", "Technical", "Product tour", "Interactive demo", "Developer tools & infrastructure", "Vite", "TypeScript"],
    features: ["Copyable install and quickstart commands", "Interactive input/output example", "Feature and limitation matrix", "Documentation and API navigation", "Use-case examples", "Usage-limit and upgrade explanation"],
    sections: ["What it does and for whom", "Try the core workflow", "Quickstart and install", "Technical capabilities", "Plans and limits", "Docs and support"],
    conversionPath: "Technical search → working example → copy/install → first successful result → repeat use / upgrade",
    risks: ["Do not imply an API or backend exists when only a frontend demo is available", "Publish supported versions and rate limits", "Make privacy and data handling easy to find"],
    variables: ["Supported runtimes and platforms", "The smallest real demo action", "Install command and prerequisites", "Free limits and premium unlock"],
    preview: "tool",
    accent: "blue",
    added: 6,
    featured: 3
  },
  {
    id: "creator-portfolio",
    title: "Aster Studio Creative Portfolio",
    category: "Creator",
    description: "An expressive portfolio for presenting selected work, explaining the thinking and inviting a clear next conversation.",
    audience: "Independent designers, creative developers, photographers and small studios",
    goal: "Help a prospective client understand the practice, assess relevant work and prepare a project enquiry",
    revenue: "Services / retainers / commissioned work",
    complexity: "Medium",
    stack: "Static HTML + CSS + browser JavaScript · Enquiry endpoint or CRM required for production",
    visual: "Expressive editorial art direction with warm paper, confident typography and abstract project artwork",
    tags: ["Portfolio","Case studies","Contact","Creator","Landing page","Showcase work","Lead generation","Creators","Freelancers","Expressive","Editorial","Case-study filtering", "Services & agencies", "Static HTML & CSS", "Browser JavaScript"],
    features: ["Six structured concept case studies with discipline filters","Keyboard-operable project cards and accessible case-study detail drawer","Brief, approach, deliverables and tools for each project","Services and process sections","About and positioning section","Validated contact form with local enquiry preview","Dark/light theme and responsive mobile navigation"],
    sections: ["Personal positioning","Selected work and category filters","Case-study detail","Services and process","About and practice","Contact enquiry"],
    conversionPath: "Referral or portfolio search → relevant work → case-study detail → service fit → enquiry",
    risks: ["All Aster Studio projects are fictional concepts, not client engagements","Never invent client names, testimonials, awards, outcomes or performance metrics","Production contact form must protect personal data and deliver messages reliably"],
    variables: ["Actual profile and positioning","Verified projects, role, deliverables and approved images","Service scope, availability and rate model","Contact endpoint, privacy disclosure and retention policy"],
    previewAsset: "/assets/previews/creative-portfolio-desktop.webp",
    previewMobileAsset: "/assets/previews/creative-portfolio-mobile.webp",
    preview: "portfolio",
    accent: "sand",
    added: 16,
    featured: 4,
    evidenceLevel: "automated-verified",
    evidenceLabel: "CI verified",
    evidenceNote: "Dedicated Chromium acceptance covers category filters, keyboard case-study opening, detail content, focus return, theme, enquiry validation/preview and mobile navigation. Human review and real enquiry delivery remain pending.",
    packageFiles: ["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. Serve the package folder with a local HTTP server.",
    demoUrl: "/blueprints/creative-portfolio/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/creative-portfolio",
    licenseNote: "The repository is All Rights Reserved. No external copying, modification, client delivery, redistribution or commercial rights are granted.",
    licenseStatus: "All rights reserved — no external-use licence",
    licenseUrl: "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve this package directory with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Filter the six fictional case studies by Digital, Identity or Editorial.","Open a case study with Enter or click and review the brief, approach, deliverables and tools.","Complete the contact form to inspect a local enquiry preview. Replace every fictional project and profile detail with verified material before publication."],
    quickStartResults: ["The portfolio loads with its fictional studio profile and sample work.","The project grid narrows to the selected discipline.","The selected case study opens with its brief, approach, deliverables and tools.","The enquiry preview confirms client-side form behavior; no message is transmitted."],
    demoWalkthrough: ["Scan the hero to understand the practice and its focus.","Filter projects by discipline and open a case study to inspect the brief and design approach.","Review services and the working process, then read the profile section.","Complete the enquiry form and review the local-only preview; no message is sent."],
    technicalBoundaries: ["All six projects and the Aster Studio profile are fictional concepts bundled in app.js.","Case-study content contains no client names, performance metrics, awards or testimonials.","The enquiry form validates and previews content locally; it does not send email, persist data or connect to a CRM.","Theme state is session-local; no analytics or external assets are loaded."],
    troubleshooting: ["If a filter shows no work, select All work or choose another discipline.","If a project detail drawer does not open from the keyboard, focus the card and press Enter or Space.","Before publishing, replace fictional copy/artwork with approved work and connect a privacy-aware form endpoint with server-side validation and spam controls."],
    buyerFit: "Independent designers, creative developers, photographers and studios that need to present selected work, explain their contribution and guide prospects into a project enquiry.",
    integrationCostDrivers: ["Approved case-study content, image rights, asset preparation and proof-point review","Secure enquiry endpoint, spam prevention, CRM/email routing and message retention","CMS or analytics only where the publishing and consent model requires them"],
    operationalOwnership: "Studio ownership keeps the profile, case studies, service offer and contact route accurate and approved. The site or CRM owner monitors enquiry delivery and spam, hosting and domain renewal, image performance, accessibility and enquiry-data retention.",
    notFor: "Teams looking for a CMS, multi-author publishing platform, asset library, client portal, live CRM integration or a portfolio containing genuine client work out of the box.",
    prerequisites: ["A modern browser and a local static HTTP server. No build step or third-party runtime dependency is required.","Prepare an approved profile, service offer, real project assets, contribution details, client permissions and a clear enquiry route."],
    productionHandoff: ["Replace the fictional profile and concept projects with authorised work; verify role, deliverables, client permissions and every outcome claim.","Optimise and license images, write meaningful alt text and preserve responsive image dimensions and focal points.","Connect the enquiry form to a secure endpoint or CRM with server-side validation, spam controls, privacy disclosure and retention policy.","Confirm service scope, availability, contact ownership, metadata and social-preview assets before publication."],
  
  decisionPath: {
    "model": "creator-proof-chain",
    "eyebrow": "PORTFOLIO / PROOF AND ENQUIRY",
    "heading": "Make the work credible before asking for the enquiry",
    "intro": "A portfolio converts when the visitor can judge relevant work, understand your contribution and trust the contact path—not when the grid simply looks polished.",
    "note": "The Aster Studio projects and profile are fictional examples. Replace them only with work, images and claims you have authority to publish.",
    "stages": [
      {
        "title": "Relevant work",
        "check": "Can a prospect find work in the same discipline and problem space as their own?",
        "demo": "Six fictional case studies can be filtered and opened to inspect each brief, approach, deliverables and tools.",
        "production": "Replace examples with authorised projects and verify client permissions, image rights, role and outcomes."
      },
      {
        "title": "Contribution and service fit",
        "check": "Can the buyer distinguish your role, deliverables and working process from visual decoration?",
        "demo": "Case-study details, service information and process content demonstrate the intended story structure.",
        "production": "Write specific responsibilities, scope, exclusions, review stages and service availability without invented credentials."
      },
      {
        "title": "Enquiry delivery",
        "check": "Will a submitted enquiry reach the right person with consent and a defined retention policy?",
        "demo": "The form validates fields and renders a local preview; no message is transmitted or stored.",
        "production": "Connect a secure form endpoint or CRM with server-side validation, spam controls, privacy notice and monitored delivery."
      }
    ]
  }
},
  {
    id: "local-booking",
    title: "Stillpoint Studio Appointment Booking",
    category: "Booking",
    description: "A calm service-booking flow for choosing a session, selecting a time and preparing a clear request.",
    audience: "Independent consultants, studios, coaches and local service businesses",
    goal: "Help a guest choose a service and prepare an appointment request without email back-and-forth",
    revenue: "Paid appointment / consultation",
    complexity: "Medium",
    stack: "Static HTML + CSS + browser JavaScript · Live calendar and booking API required for production",
    visual: "Warm service-brand editorial design with a focused date/time picker and persistent session summary",
    tags: ["Booking","Appointment","Calendar","Scheduling","Book appointments","Lead capture","Lead generation","Local services","Service business","Forms","Warm","Minimal","Conversion", "Services & agencies", "Static HTML & CSS", "Browser JavaScript"],
    features: ["Three service types with duration and fee details","Date picker and deterministic sample availability","Available/unavailable time-slot states","Browser-local time-zone label","Guest name, email and optional context fields","Required consent and form validation","Session summary and local confirmation preview","Responsive layout and keyboard-operable controls"],
    sections: ["Service introduction and host profile","Service selection","Date and time availability","Guest details and consent","Session summary","Local confirmation preview","Scheduling FAQ"],
    conversionPath: "Service selection → date → available time → guest details → local request preview → production calendar confirmation",
    risks: ["Sample availability is not connected to a calendar and does not prevent conflicts","The local confirmation does not create a real booking or send an email","Browser local time is not a substitute for host/guest timezone conversion"],
    variables: ["Service catalogue, duration, price and buffers","Host calendars, timezone and bookable hours","Minimum notice, booking horizon and capacity","Calendar provider, email delivery and cancellation policy"],
    previewAsset: "/assets/previews/appointment-booking-desktop.webp",
    previewMobileAsset: "/assets/previews/appointment-booking-mobile.webp",
    preview: "booking",
    accent: "sage",
    added: 15,
    featured: 3,
    evidenceLevel: "automated-verified",
    evidenceLabel: "CI verified",
    evidenceNote: "Dedicated Chromium acceptance covers service selection, date/time slots, guest validation, local confirmation, reset and mobile layout. Live calendar, email and human usability evidence remain pending.",
    packageFiles: ["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. Serve the package folder with a local HTTP server.",
    demoUrl: "/blueprints/appointment-booking/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/appointment-booking",
    licenseNote: "The repository is All Rights Reserved. No external copying, modification, client delivery, redistribution or commercial rights are granted.",
    licenseStatus: "All rights reserved — no external-use licence",
    licenseUrl: "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve this package directory with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Choose Intro conversation, Strategy session or Design review and compare duration and sample fee.","Select a date and an available time; the summary updates using your browser's local time zone.","Enter a name and email, accept the demo notice and review the local request preview. No real appointment or email is created."],
    quickStartResults: ["The booking demo loads with its sample services and availability model.","The selected service updates its duration and indicative fee.","The date and time selection updates the request summary using the browser's local time zone.","The form produces a local request preview only; no calendar event, confirmation email or real appointment is created."],
    demoWalkthrough: ["Compare the three session types and select one to update duration and fee.","Choose a date from tomorrow onward and select an available time slot.","Enter guest details and required consent; observe the booking button become enabled.","Review the local confirmation preview and its explicit no-calendar/no-email boundary; start another request to reset."],
    technicalBoundaries: ["Service catalogue, fees and availability are static examples in app.js; no live calendar is queried.","Date and time values use browser local time and are not normalized to a host timezone or UTC instant.","Submission renders a local preview only; no booking record, email, calendar event or payment is created.","A production service must revalidate and lock a slot server-side to prevent concurrent double booking."],
    troubleshooting: ["If no slots appear, choose another date; weekend and weekday sample schedules intentionally differ.","If the submit button remains disabled, choose an available time, complete name/email and check the consent box.","Before production, connect a calendar availability API, canonical UTC timestamps, IANA timezone handling, atomic slot reservation and transactional notifications."],
    buyerFit: "Consultants, studios, coaches and service businesses that need to demonstrate service selection, date/time, guest details and an appointment-request journey.",
    integrationCostDrivers: ["Calendar provider, host/guest timezone model, bookable hours, buffers and capacity","Concurrency-safe slot holds, confirmation delivery, cancellation and rescheduling","Payment, identity, privacy and service-operator escalation requirements"],
    operationalOwnership: "Booking operations maintains services, staff calendars, buffers, holidays, cancellation rules and customer messaging. Engineering owns calendar sync, IANA time-zone handling, atomic slot reservation, notification delivery, duplicate prevention and recovery.",
    notFor: "Businesses needing conflict-safe live availability, guaranteed reservations, calendar synchronisation, payment, reminders, cancellation handling or multi-staff capacity management out of the box.",
    prerequisites: ["A modern browser and a local static HTTP server. No runtime package installation is required.","Prepare service durations, fees, buffers, bookable hours, minimum notice, booking horizon and the business's IANA time-zone identifier."],
    productionHandoff: ["Connect a calendar/availability provider and represent appointment instants canonically in UTC while retaining the IANA time-zone identifier.","Revalidate availability at submission and reserve slots atomically to prevent concurrent double booking; handle daylight-saving transitions explicitly.","Add transactional confirmation/reminder delivery, cancellation and reschedule tokens, rate limits and operational recovery.","If deposits or payments are required, define payment timing and refund/cancellation policy, then integrate hosted payment."],
  
  decisionPath: {
    "model": "booking-integrity-rail",
    "eyebrow": "BOOKING / SLOT INTEGRITY",
    "heading": "A booking flow is only as reliable as its calendar boundary",
    "intro": "Service selection and a clear request summary are useful. A real reservation additionally needs timezone-safe availability, conflict prevention and a complete confirmation lifecycle.",
    "note": "This demo prepares a local request preview. It does not reserve an appointment, query a calendar or send a confirmation.",
    "stages": [
      {
        "title": "Service and duration",
        "check": "Does the selected service determine the correct duration, fee and booking rules?",
        "demo": "Three sample session types update the displayed duration, indicative fee and request summary.",
        "production": "Connect the approved service catalogue, staff eligibility, working hours, buffers and cancellation rules."
      },
      {
        "title": "Availability and timezone",
        "check": "Can the system reserve one slot safely across guest and host timezones?",
        "demo": "Deterministic slots use the visitor's browser-local time; no live calendar or concurrency check exists.",
        "production": "Use a calendar API, canonical UTC instants with IANA timezone IDs, server revalidation and atomic slot holds."
      },
      {
        "title": "Confirmation and changes",
        "check": "Can guests receive, cancel or reschedule a confirmed appointment reliably?",
        "demo": "Submission displays a local confirmation preview only; no booking record, email or payment is created.",
        "production": "Add durable booking records, transactional notifications, cancellation and reschedule tokens, and recovery paths."
      }
    ]
  }
},
  {
    id: "analytics-dashboard",
    title: "Northstar Operations Dashboard",
    category: "Dashboard",
    description: "A decision-oriented operations console for service health, performance trends and incident triage.",
    audience: "Operations engineers, SREs, engineering managers and SaaS support teams",
    goal: "Help an operator understand service health, investigate an exception and export a scoped report",
    revenue: "B2B subscription / team licence",
    complexity: "High",
    stack: "Static HTML + CSS + browser JavaScript · Production API, identity and telemetry adapters required",
    visual: "Technical operations console with navy navigation, precise data hierarchy and semantic status colors",
    tags: ["KPI","Filters","Data tables","Dashboard","Admin panel","Monitor operations","Operations teams","Minimal","Data visualization","Filterable content", "Operations & IT", "Static HTML & CSS", "Browser JavaScript"],
    features: ["Service-health overview with availability, p95 latency and request-volume metrics","Time-range selector that updates KPI values and traffic trends","Service status and recent activity panels","Searchable incident queue with severity and status filters","Incident detail drawer with timeline and local acknowledgement state","CSV export for performance, incident and activity data","Command palette, dark theme and responsive navigation"],
    sections: ["Operations overview","Performance trends","Service health","Incident queue and detail","Activity timeline","Reports and metric definitions","Workspace settings"],
    conversionPath: "Authenticated workspace → inspect health → identify incident → review impact and owner → acknowledge or export",
    risks: ["All records and metrics are deterministic fictional sample data","Metric formulas, aggregation windows and time zones must be agreed before production","Authentication, tenant isolation, RBAC, audit and alert routing must be server-enforced"],
    variables: ["Telemetry sources and refresh cadence","SLO/SLI definitions, alert thresholds and comparison windows","Identity provider, tenant model and permission roles","Export policy, audit retention and alert ownership"],
    previewAsset: "/assets/previews/operations-dashboard-desktop.webp",
    previewMobileAsset: "/assets/previews/operations-dashboard-mobile.webp",
    preview: "dashboard",
    accent: "blue",
    added: 14,
    featured: 1,
    evidenceLevel: "automated-verified",
    evidenceLabel: "CI verified",
    evidenceNote: "Dedicated Chromium acceptance covers dashboard metrics, date range, incident search/filters, detail drawer, acknowledgement, command palette, theme, CSV export and mobile layout. Human review and live telemetry evidence remain pending.",
    packageFiles: ["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. Serve the package directory with a local HTTP server.",
    demoUrl: "/blueprints/operations-dashboard/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/operations-dashboard",
    licenseNote: "The repository is All Rights Reserved. No external copying, modification, client delivery, redistribution or commercial rights are granted.",
    licenseStatus: "All rights reserved — no external-use licence",
    licenseUrl: "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve this package folder with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Change the reporting period to compare sample availability, p95 latency, request volume and traffic trends.","Search the incident table, filter by severity, open an incident and acknowledge it in the local demo.","Open Reports to export performance or incident data as CSV. All records are sample data; no live systems are connected."],
    quickStartResults: ["The operations console loads with clearly identified sample telemetry and incidents.","The selected reporting period updates the illustrative KPI and traffic views.","The incident queue narrows to the query and severity filter, and the local acknowledgement state is visible.","A CSV report downloads while the page makes clear that no live monitoring source is connected."],
    demoWalkthrough: ["Review the KPI cards, traffic chart and service-health panel in Overview.","Change the period selector and inspect how the sample KPI and chart values update.","Search or filter the incident queue, open a record and review its impact and timeline.","Acknowledge an incident, switch theme, use Ctrl/Cmd+K and export a report to CSV."],
    technicalBoundaries: ["Metrics, service records, incidents and activity are deterministic data bundled in app.js; there is no telemetry adapter.","Acknowledgement and theme state exist only in the browser session; no API, database or audit log is connected.","No authentication, RBAC, tenant isolation, alert delivery or server-side authorization is implemented.","CSV exports contain only sample data and are not access-controlled."],
    troubleshooting: ["If a filter returns no rows, clear the search and reset severity/status to All.","If a KPI does not reflect a selected period, confirm the range selector change event and the ranges data map in app.js.","Before connecting real systems, define units, aggregation windows, timezone, freshness, tenant scope and server-side permissions."],
    buyerFit: "SRE, operations and SaaS support teams that need a front-end reference for scanning service health, exploring time ranges, triaging incidents and exporting operational records.",
    integrationCostDrivers: ["Telemetry adapters, metric definitions, aggregation windows, refresh cadence and data volume","Identity, tenant isolation, RBAC, audit records, alert routing and data retention","Availability targets, incident ownership, export permissions and operational recovery"],
    operationalOwnership: "Operations defines metric units, aggregation windows, freshness, SLO semantics, incident ownership and response paths. Platform engineering maintains telemetry adapters, tenant isolation, role-based access, audit and export controls, and alert integrations.",
    notFor: "Teams expecting live observability, alert delivery, authenticated workspaces, tenant isolation, RBAC, audit logging, paging or production data governance.",
    prerequisites: ["A modern browser and a local static HTTP server. No build step or third-party runtime dependency is required.","Define the operational audience, service catalogue, metric units, SLI/SLO semantics, freshness expectations and reporting time zone before connecting real data."],
    productionHandoff: ["Connect authenticated server-side telemetry adapters and define metric names, units, aggregation windows, freshness and missing/stale-data behaviour.","Enforce identity, tenant isolation and role-based access on the server; never rely on hidden UI controls for authorization.","Implement incident mutation APIs, audit trails, alert ownership/routing and explicit acknowledgement semantics.","Apply export authorization, data minimisation, retention and redaction policies; test error, empty and loading states against real APIs."],
  
  decisionPath: {
    "model": "operations-control-plane",
    "eyebrow": "OPERATIONS / SIGNAL TO ACTION",
    "heading": "Separate a useful console from a real control plane",
    "intro": "An operations dashboard must communicate whether signals are trustworthy, whether an action is authorised and who owns the resulting incident—not just display attractive metrics.",
    "note": "All current metrics and incidents are deterministic fictional fixtures. This interface is not live monitoring, alerting or incident-control infrastructure.",
    "stages": [
      {
        "title": "Signal meaning and freshness",
        "check": "Are metric units, aggregation windows, time ranges and freshness explicit?",
        "demo": "Changing the period updates sample KPI and traffic views; no telemetry adapter or live source is connected.",
        "production": "Connect authenticated telemetry APIs and define units, aggregation, timezone, freshness and stale/error states."
      },
      {
        "title": "Incident action authority",
        "check": "Can an operator investigate and acknowledge an incident with the right tenant and permissions?",
        "demo": "Search, severity filters, detail timelines and local acknowledgement are interactive in the browser.",
        "production": "Implement server-side identity, tenant isolation, RBAC, incident APIs, audit trail and alert ownership."
      },
      {
        "title": "Reporting and operations",
        "check": "Can exported data be scoped, redacted, retained and audited appropriately?",
        "demo": "CSV exports contain sample data and are not access-controlled.",
        "production": "Enforce export permissions, data minimisation, redaction, retention, monitoring and operational recovery."
      }
    ]
  }
},
  {
    id: "ai-product-waitlist",
    title: "AI product launch page",
    category: "SaaS",
    description: "A launch narrative built around one demonstrable workflow, with a clear path from interest to activation.",
    audience: "Early adopters, founders and teams evaluating AI software",
    goal: "Turn product curiosity into a qualified waitlist or first-use action",
    revenue: "Subscription / credits / usage tiers",
    complexity: "Medium–High",
    stack: "Vite + TypeScript · API calls isolated behind a service layer",
    visual: "Confident product editorial with one signature interaction",
    tags: ["AI product", "Interactive demo", "Waitlist", "Launch", "Landing page", "Interactive product", "Product launch", "Explain a workflow", "Join a waitlist", "Startup founders", "Product marketers", "Product-led", "Software & SaaS", "Vite", "TypeScript"],
    features: ["Use-case-led hero", "Interactive demo with safe sample input", "Output preview and limitations", "Workflow and integration explanation", "Waitlist / early-access capture", "Pricing and usage policy"],
    sections: ["Core promise", "Try the workflow", "How it works", "Use cases and integrations", "Plans and limits", "Waitlist / access"],
    conversionPath: "Problem search → demo → output value → limits / trust → waitlist or trial",
    risks: ["Label simulated AI output clearly", "Disclose where user input is sent", "Do not promise model quality without repeatable evaluation"],
    variables: ["One primary user problem", "A safe representative demo", "Data retention and model provider", "Free limits and paid unit economics"],
    preview: "ai",
    accent: "coral",
    added: 2,
    featured: 7
  },
  {
    id: "knowledge-hub",
    title: "Product documentation hub",
    category: "Tools",
    description: "A structured help centre that reduces setup friction and makes answers discoverable to people and crawlers.",
    audience: "Developers, customers and implementation partners",
    goal: "Help users complete setup and solve common problems without support intervention",
    revenue: "Retention and support-cost reduction",
    complexity: "Medium",
    stack: "Static Markdown + Vite · Search index generated at build time",
    visual: "Quiet technical editorial with strong navigation",
    tags: ["Documentation", "Search", "Guides", "Knowledge base", "Documentation hub", "Publish documentation", "Developers", "Minimal", "Technical", "Developer tools & infrastructure", "Vite", "Markdown"],
    features: ["Versioned sidebar navigation", "Searchable article index", "Copyable code blocks", "Breadcrumbs and on-page table of contents", "Feedback on answer usefulness", "Redirect and stale-page policy"],
    sections: ["Getting started", "Core concepts", "Step-by-step guides", "API / reference", "Troubleshooting", "Release notes"],
    conversionPath: "Search / in-product help → right guide → successful task → lower support demand / product confidence",
    risks: ["Keep docs version aligned with shipped software", "Do not publish secrets or internal endpoints", "Track unanswered searches and stale pages"],
    variables: ["Product versions and user roles", "Top tasks and known failure points", "Search indexing strategy", "Feedback ownership and update cadence"],
    preview: "docs",
    accent: "sand",
    added: 1,
    featured: 8
  },
  {
    id: "json-workbench",
    title: "JSON Workbench",
    category: "Developer Tools",
    description: "Format, minify and validate JSON syntax locally in your browser, without uploading payloads.",
    audience: "Developers, platform engineers and technical teams inspecting API payloads and configuration files",
    goal: "Help a developer inspect, validate and transform JSON in one quick browser workflow",
    revenue: "Free developer utility; future premium workflow ideas remain unvalidated",
    complexity: "Low",
    stack: "Static HTML, CSS and browser-native JavaScript",
    visual: "Quiet developer utility with a clear two-pane workspace",
    tags: ["JSON", "Local processing", "Developer utility", "Privacy", "Inspect JSON", "Developers", "Minimal", "Technical", "Responsive editor", "Developer tools & infrastructure", "Static HTML & CSS", "Browser JavaScript"],
    features: ["Format nested JSON with readable indentation", "Minify JSON for compact transfer", "Validate JSON syntax and show actionable errors", "Load a representative sample", "Copy results and clear the workspace", "Responsive editor and result panes"],
    sections: ["Input and output workspace", "Format / minify / validate actions", "Sample and clear controls", "Status and error feedback", "Privacy and limitations"],
    conversionPath: "Developer search → open the live tool → format or validate a payload → copy the result → return for repeated use",
    risks: ["Syntax validation is not JSON Schema validation", "Large files are constrained by browser memory and device performance", "No persisted history, collaboration or schema registry"],
    variables: ["Sample JSON fixture", "Future indentation and editor preferences", "Future schema validation and comparison features"],
    preview: "json",
    accent: "blue",
    added: 9,
    featured: 0,
    evidenceLevel: "automated-verified",
    evidenceLabel: "CI verified",
    evidenceNote: "The standalone source package and Chromium acceptance suite pass in GitHub Actions. Human visual review and real-user evidence remain pending.",
    packageFiles: ["README.md", "PROMPT.md", "DESIGN.md", "manifest.json", "LICENSE.md", "TESTING.md", "CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. No package installation or build step is required; serve the folder with a local HTTP server.",
    previewImage: "/assets/previews/runnable-kits.svg",
    previewPosition: "json-workbench",
    demoUrl: "/blueprints/json-workbench/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/json-workbench",
    licenseNote: "The repository is All Rights Reserved. This package grants no external right to copy, modify, deploy, redistribute or use commercially. No third-party assets are bundled.",
    licenseStatus: "All rights reserved — no external-use licence",
    licenseUrl: "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Open the demo and paste a representative JSON document into the input pane, or load the sample payload.","Choose Format to pretty-print, Minify to compact, or Validate to check JSON syntax; read the inline error location if parsing fails.","Copy the output and use it in your editor, API client or configuration workflow.","For schema-level checks, validate separately with the JSON Schema and validator version required by your application."],
    quickStartResults: ["The input pane contains a valid JSON document and is ready for a transformation.","The output pane shows the selected formatted or minified result; invalid input shows parser feedback instead.","The copied JSON is ready to paste into the target editor, API client or configuration file.","You know whether the payload also satisfies the application's separate JSON Schema contract."],
    demoWalkthrough: ["Load the sample to see a nested object with arrays and scalar values.","Run Format and inspect indentation and preserved data structure.","Run Minify to remove insignificant whitespace without changing JSON values.","Paste malformed JSON and use parser feedback to locate a syntax error, then copy a valid result."],
    technicalBoundaries: ["Validation uses JSON.parse: it checks JSON grammar, not JSON Schema constraints, business rules or API contract compatibility.","Input is processed in the current browser page; there is no upload endpoint, server-side storage or saved history.","Very large documents are limited by browser memory and device performance; no streaming parser or worker-based processing is included."],
    troubleshooting: ["A trailing comma, single-quoted string or comment is not valid JSON; use double quotes and remove comments/trailing commas.","If a payload is too large or the tab becomes unresponsive, reduce the document or use a local editor with streaming support.","A syntactically valid document can still fail an API contract; run the target JSON Schema or API validation separately."],
    buyerFit: "Developers who inspect API responses, configuration files or nested JSON and want fast, private, browser-local formatting.",
    integrationCostDrivers: ["Static hosting route, CSP, browser support and payload-size policy","Whether JSON Schema validation, streaming or worker processing is actually required","Any future remote processing, saved history or collaboration adds API, access-control and retention scope"],
    operationalOwnership: "The site maintainer owns static hosting, security headers, accessibility and browser compatibility. This local-only package has no backend or stored customer data to operate; adding uploads, shared history or remote processing creates new access, privacy, retention and incident-response duties.",
    notFor: "Teams needing JSON Schema or OpenAPI contract validation, collaboration, saved history, pipeline checks or streaming support for very large files.",
    prerequisites: ["A modern browser with native JSON support. No package installation, build step, account or API key is required.","For local source work, serve the package folder over HTTP or open its standalone index.html as documented in README.md."],
    productionHandoff: ["If schema validation is required, pin the JSON Schema draft and validator version; add positive and negative contract fixtures.","For large payloads, define file-size limits and evaluate a Web Worker or streaming parser before raising supported-size claims.","Keep processing local unless remote handling is explicitly required; if added, document data flows, retention, access controls and deletion.","Deploy static files with a tested CSP and verify keyboard, mobile and browser compatibility."],
  
  decisionPath: {
    "model": "json-transform-pipeline",
    "eyebrow": "DEVELOPER UTILITY / INPUT TO OUTPUT",
    "heading": "Judge the transformation workflow and its validation boundary",
    "intro": "The value is a fast, private browser-local loop from raw JSON to a readable or compact result. Buyers should not mistake syntax parsing for schema or API-contract validation.",
    "note": "JSON is processed locally without network requests or persisted input. Schema/OpenAPI validation, collaboration, history and very large streaming files are outside this package's scope.",
    "stages": [
      {
        "title": "Bring representative input",
        "check": "Can the user paste or load a payload without setting up an account, API key or project?",
        "demo": "The two-pane workspace accepts pasted JSON and includes a representative sample.",
        "production": "No backend is required for the current use case; document browser and payload-size expectations for the target users."
      },
      {
        "title": "Run the right operation",
        "check": "Does the tool distinguish valid JSON syntax from application-specific schema correctness?",
        "demo": "Format, minify and syntax validation use native JSON parsing/stringifying with parser feedback for malformed input.",
        "production": "Use a separately versioned JSON Schema or OpenAPI validator when semantic validation is required."
      },
      {
        "title": "Use the resulting document",
        "check": "Can the user copy a predictable result without exposing source payloads to a service?",
        "demo": "The output is rendered in the browser for review and copying; the package makes no network requests.",
        "production": "Keep the local-only model unless a deliberate persistence or sharing requirement justifies security and privacy design."
      }
    ]
  }
},
  {
    id: "devtool-launch-kit",
    title: "Developer Tool Launch Kit",
    category: "Developer Tools",
    description: "A multi-page developer-tool launch site with an interactive webhook inspector, quickstart documentation, sample pricing and changelog.",
    audience: "Developer-tool founders, API product teams, indie hackers and technical marketers",
    goal: "Launch a credible developer-tool website that explains the product, demonstrates the workflow and guides developers to integration",
    revenue: "Illustrative SaaS pricing page; sample plans only and no checkout",
    complexity: "Medium",
    stack: "Static HTML, CSS and browser-native JavaScript",
    visual: "Dark technical editorial with lime actions, readable code and a light product console",
    tags: ["Developer tool", "Product tour", "Docs", "Pricing", "Changelog", "Webhook", "Developer tool site", "Product launch", "Explain a workflow", "Publish documentation", "Test webhooks", "Developers", "Startup founders", "Technical", "Interactive demo", "Live event simulation", "Pricing toggle", "Developer tools & infrastructure", "Static HTML & CSS", "Browser JavaScript"],
    features: ["Outcome-led product landing page", "Interactive local event inspector and payload viewer", "Simulated replay state with attempt feedback", "Node, Python and cURL code tabs with copy", "Three-step quickstart documentation", "Monthly/annual sample pricing toggle", "Public changelog page", "Responsive mobile navigation and FAQ"],
    sections: ["Product landing and hero", "Interactive event inspector", "Code integration examples", "Workflow and capabilities", "Pricing and FAQ", "Quickstart docs", "Changelog"],
    conversionPath: "Developer search → inspect the workflow demo → read quickstart → compare plans → start integration",
    risks: ["Event inspector is a local simulation, not a real webhook backend", "Pricing and product copy are placeholders", "No accounts, API, event storage, security controls or checkout"],
    variables: ["Product brand and target developer", "Real event sources, SDKs and integrations", "Actual plan limits, prices and payment path", "Security, retention and compliance commitments", "Support, uptime and compatibility evidence"],
    preview: "devtool",
    accent: "lime",
    added: 10,
    featured: 0,
    evidenceLevel: "automated-verified",
    evidenceLabel: "CI verified",
    evidenceNote: "Four-page package passed dedicated Chromium acceptance and full-site regression. Human visual review and real-user evidence remain pending.",
    packageFiles: ["README.md", "PROMPT.md", "DESIGN.md", "manifest.json", "LICENSE.md", "TESTING.md", "CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. No package installation or build step is required; serve the folder with a local HTTP server.",
    previewImage: "/assets/previews/runnable-kits.svg",
    previewPosition: "devtool-launch-kit",
    demoUrl: "/blueprints/devtool-launch-kit/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/devtool-launch-kit",
    licenseNote: "The repository is All Rights Reserved. No external copy, modification, client-delivery, redistribution or commercial rights are granted. Hookscope branding, domains and sample claims are fictional.",
    licenseStatus: "All rights reserved — no external-use licence",
    licenseUrl: "https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve the package directory with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Select a sample event and inspect its headers and JSON payload in the local event console.","Use the replay control to observe the simulated attempt state; switch Node, Python and cURL tabs and copy the example snippets.","Replace the fictional product, event schema and sample plans. Connect a real receiver, signature verification, durable event store and retry queue before describing it as a webhook service."],
    quickStartResults: ["The local preview is served at http://127.0.0.1:8080 and the package assets load.","The selected event fixture and its headers and JSON body appear in the inspector.","The replay state changes locally and the matching Node.js, Python or cURL example is ready to copy.","The demo's missing production components are identified before connecting a receiver or retry pipeline."],
    demoWalkthrough: ["Choose a sample event type in the event inspector; the payload panel updates to the selected fixture.","Inspect the event body and metadata, then use replay to see a browser-local status/attempt transition.","Switch between Node.js, Python and cURL examples and copy the language-specific request snippet.","Open Quickstart, Pricing and Changelog to review the intended product education and conversion path."],
    technicalBoundaries: ["The event inspector and replay are client-side simulations; no webhook is received, transmitted, persisted, signed or retried.","Code snippets are illustrative integration examples, not a shipped SDK or tested production API; replace endpoint, authentication and payload contracts.","Pricing, changelog and product claims are sample content. No accounts, billing, event retention, alerting or security controls are included."],
    troubleshooting: ["If the sample event does not change, reload the page and confirm JavaScript is enabled; the demo has no server state to recover.","A copied cURL example is a template: replace the example URL, headers and payload with the real receiver contract.","Do not expose signing secrets in browser code. Verify webhook signatures and enforce replay protection on a trusted server."],
    buyerFit: "Developer-tool founders and API teams that need a multi-page launch experience: product story, event walkthrough, quickstart, sample pricing and changelog.",
    integrationCostDrivers: ["Real event sources, API contracts and supported SDK/runtime versions","Server-side signature verification, idempotency, retries, durable event retention and delivery observability","Identity, plan limits, billing and incident-response commitments if those capabilities are introduced"],
    operationalOwnership: "The developer-product owner maintains the public API contract, integration examples, supported runtimes, release notes and plan limits. The backend owner operates signature verification, replay protection, durable event storage, idempotency, retries, delivery observability, incident response and secret rotation.",
    notFor: "Teams looking for a working webhook receiver, event pipeline, SDK, production API, authentication, durable event storage or billing system.",
    prerequisites: ["A modern browser and a local static HTTP server such as `python -m http.server 8080`. No runtime package installation is required.","Before publishing, prepare a real product name, supported runtime matrix, endpoint contract, installation instructions and approved pricing/limits."],
    productionHandoff: ["Replace local event fixtures with a documented real receiver contract and safe representative payloads.","Implement server-side signature verification, replay protection, durable event storage, retry policy, idempotency and observable delivery outcomes.","Test every published Node.js, Python and cURL example against a real, versioned API contract.","Replace sample pricing, changelog and claims with approved commercial facts; connect accounts and hosted billing only when they exist."],
  
  decisionPath: {
    "model": "developer-activation-ladder",
    "eyebrow": "DEVTOOLS / TRUST TO INTEGRATION",
    "heading": "A developer landing page must earn trust before the install click",
    "intro": "Technical buyers look for a precise product promise, credible integration detail and a verifiable next step. The kit demonstrates that communication layer, not a hosted developer tool.",
    "note": "The brand, pricing and event examples are placeholders. The event inspector is a local simulation—not a webhook receiver or payment system.",
    "stages": [
      {
        "title": "Technical trust",
        "check": "Can a developer understand the problem, capability and limits without decoding vague marketing claims?",
        "demo": "The multi-page package provides product positioning, feature narrative, sample changelog and technical content surfaces.",
        "production": "Replace placeholder claims with real API behavior, supported versions, error semantics and owned documentation."
      },
      {
        "title": "Integration clarity",
        "check": "Can an engineer inspect an event shape and understand authentication, retries and failure handling?",
        "demo": "Sample webhook events and JSON payloads can be inspected locally; nothing is received, signed, stored or retried.",
        "production": "Build the actual API/webhook service, signature verification, idempotency, retry policy, observability and security docs."
      },
      {
        "title": "Activation and commercial path",
        "check": "Are pricing, plan limits and the activation action real and technically connected?",
        "demo": "Sample pricing and CTA patterns are illustrative; there is no account, API key issuance, billing or checkout.",
        "production": "Connect real onboarding, key lifecycle, server-side plan enforcement, billing and customer support only when approved."
      }
    ]
  }
},
  {
    id:"micro-saas-marketing-kit",title:"Micro-SaaS Marketing Kit",category:"SaaS",
    description:"A product-led multi-page SaaS site with a believable workflow demo, clear sample pricing, onboarding and trust pages.",
    audience:"Micro-SaaS founders, indie hackers and small product teams",
    goal:"Help qualified visitors understand the product, assess plan fit and take a meaningful next step",
    revenue:"Illustrative subscription tiers; sample prices only and no checkout",complexity:"Medium",
    stack:"Static HTML, CSS and browser-native JavaScript",
    visual:"Calm product-led editorial with forest green, warm neutrals, restrained lime and a credible product workspace",
    tags:["SaaS", "Product tour", "Pricing", "Docs", "Onboarding", "Privacy", "SaaS product site", "Product launch", "Explain a workflow", "Improve onboarding", "Startup founders", "Product marketers", "Editorial", "Product-led", "Interactive demo", "Pricing toggle", "Software & SaaS", "Static HTML & CSS", "Browser JavaScript"],
    features:["Outcome-led hero with in-product dashboard preview","Interactive feedback-theme workflow and supporting sample context","Priority state with local-only simulation boundary","Three-tier pricing with monthly/annual toggle","Quickstart, changelog and privacy/data-handling pages","Responsive navigation and accessible interaction states"],
    sections:["Buyer problem and product promise","In-product dashboard preview","Capture / understand / decide workflow","Interactive product demo","How it works","Pricing and FAQ","Quickstart, changelog and privacy"],
    conversionPath:"Problem-led discovery → product workflow preview → trust → plan comparison → signup action",
    risks:["SignalDesk and all feedback examples are fictional","Workflow is a browser-side demonstration, not a live platform","Sample prices and plan limits are not validated offers","Privacy page is a scaffold, not legal advice"],
    variables:["Primary buyer and recurring problem","Real product workflow and integrations","Verified customer evidence and publication permission","Value metric, plan limits and billing terms","Data categories, processors, retention and deletion policy"],
    preview:"micro",accent:"sage",added:11,featured:0,evidenceLevel:"automated-verified",evidenceLabel:"CI verified",
    evidenceNote:"Five-page package includes dedicated Chromium acceptance and full-site regression; final evidence is tied to the current PR head. Human review and real-user evidence remain separate.",
    packageFiles: ["README.md", "PROMPT.md", "DESIGN.md", "manifest.json", "LICENSE.md", "TESTING.md", "CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. No package installation or build step is required; serve the folder with a local HTTP server.",
    previewImage: "/assets/previews/runnable-kits.svg",
    previewPosition: "micro-saas-marketing-kit",
    demoUrl:"/blueprints/micro-saas-marketing-kit/",sourceUrl:"https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/micro-saas-marketing-kit",
    licenseNote:"The repository is All Rights Reserved. No external copy, modification, client-delivery, redistribution or commercial rights are granted. SignalDesk is a fictional product.",
    licenseStatus:"All rights reserved — no external-use licence",
    licenseUrl:"https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve the package directory with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Review the landing-page workflow demo and change the sample theme/priority controls to understand how the product story is presented.","Edit the three pricing tiers, quickstart and changelog to match a real value metric, plan limits and supported workflow.","Replace the privacy scaffold with a reviewed data-flow notice and connect signup, billing and feedback services only after their behaviour and retention policies are defined."],
    quickStartResults: ["The complete local product-marketing demo is available at the expected address.","The selected theme and priority update the sample product workflow, not a remote account.","Pricing tiers, plan limits, quickstart and changelog are editable content ready for product-specific replacement.","Signup, billing and feedback remain clearly identified as integrations to implement and verify."],
    demoWalkthrough: ["Explore the dashboard preview and select a feedback theme to update the contextual sample state.","Change the priority control to see how the local workflow communicates triage decisions.","Open Pricing and switch the billing interval; treat displayed amounts and plan limits as placeholders.","Read Quickstart, Changelog and Privacy to identify the content a real SaaS launch must substantiate."],
    technicalBoundaries: ["The dashboard and feedback workflow use illustrative browser-side data; they do not collect, store or route customer feedback.","Pricing is sample content and does not create a subscription, checkout session, entitlement or invoice.","The privacy page is an information-architecture scaffold, not a legal notice or evidence of deployed privacy controls."],
    troubleshooting: ["If workflow state resets after refresh, that is expected: the demo does not persist data or use an account.","If prices change when switching billing interval, remember they are illustrative only and must be replaced with approved commercial terms.","Before collecting feedback, document data categories, lawful basis, processors, retention, deletion, access controls and the actual submission endpoint."],
    buyerFit: "Micro-SaaS founders and small product teams that need a product-led marketing site connecting workflow preview, plan comparison, quickstart, changelog and privacy information.",
    integrationCostDrivers: ["Identity, tenant isolation, application APIs and database design","Feedback ingestion, analytics consent, email delivery, data retention and deletion workflows","Billing, entitlements, verified plan limits and privacy/compliance review"],
    operationalOwnership: "The product owner maintains verified product claims, plan limits, pricing and privacy disclosures. Engineering and operations own identity and tenant isolation, workflow APIs, feedback storage, email delivery, billing and entitlements, retention and deletion, monitoring and incident response.",
    notFor: "Teams expecting a functioning SaaS application, live feedback ingestion, user authentication, analytics, subscriptions, email delivery or production privacy controls.",
    prerequisites: ["A modern browser and Python 3 (or another static HTTP server) to serve the package folder.","A defined primary buyer, repeatable product workflow, verified value metric, actual plan limits and documented data-handling model."],
    productionHandoff: ["Replace the fictional SignalDesk story and sample workflow with a real product journey; label simulated output and state its data source.","Define identity, tenant boundaries, server-side authorization, database and actual workflow/API integrations.","Validate the value metric, plan limits, billing interval and upgrade triggers; connect hosted checkout and entitlement checks only after commercial terms are approved.","Replace the privacy scaffold with a reviewed notice matching actual processors, retention, deletion and user-rights workflows."],
  
  decisionPath: {
    "model": "subscription-fit",
    "eyebrow": "MICRO-SAAS / VALUE AND PLAN FIT",
    "heading": "Make the plan decision explainable before introducing billing",
    "intro": "A small SaaS site should connect the user's problem to the product workflow and make plan differences understandable. Sample prices are not a commercial offer.",
    "note": "SignalDesk, its metrics, customer quotes, product details and plan prices are illustrative placeholders; no live SaaS service, account, billing or AI call exists.",
    "stages": [
      {
        "title": "Problem and product value",
        "check": "Can the target user connect the promise to a concrete workflow and observable product surface?",
        "demo": "The landing page, dashboard preview and theme tabs demonstrate the story and local sample interactions.",
        "production": "Replace sample context with the actual product, verified capabilities, data source and support boundaries."
      },
      {
        "title": "Plan and limit clarity",
        "check": "Can a buyer compare what changes between plans without relying on invented testimonials or usage claims?",
        "demo": "The pricing page toggles illustrative tiers and billing intervals; all plan names and prices are samples.",
        "production": "Define enforceable entitlements, accurate limits, billing interval, cancellation and support terms."
      },
      {
        "title": "Signup and service readiness",
        "check": "Does the primary action create a real account or paid subscription with clear data handling?",
        "demo": "No form submission, account, persistence, API, analytics, billing or hosted checkout is connected.",
        "production": "Build secure identity, service APIs, entitlement enforcement, privacy controls and tested billing only after the legal gate."
      }
    ]
  }
},
  {
    id:"service-agency-leadgen-kit",title:"Service & Agency Lead Generation Kit",category:"Services",
    description:"An editorial seven-page service studio website with service detail, filterable concept work, transparent sample packages, process and enquiry.",
    audience:"Independent studios, specialist agencies, consultants and professional service firms",
    goal:"Help qualified buyers understand fit, verify capability, understand scope and submit a useful project enquiry",
    revenue:"Illustrative project packages and scoped engagements; no checkout",
    complexity:"Medium",
    stack:"Static HTML, CSS and browser-native JavaScript",
    visual:"Warm editorial canvas, deep ink/navy, restrained burnt-orange accents and typographic project art",
    tags:["Lead capture", "Portfolio", "Pricing", "Service business", "Case studies", "Contact", "Agency site", "Lead generation", "Showcase work", "Small businesses", "Freelancers", "Editorial", "Case-study filtering", "Services & agencies", "Static HTML & CSS", "Browser JavaScript"],
    features:["Outcome-led hero and clear primary CTA","Three service descriptions with precise deliverables","Filterable concept case studies using challenge/approach/scope","Five-stage delivery process with stage outputs","Three illustrative packages with dynamic package selector","Studio/about page with replaceable team and credential content","Short qualified enquiry form with local-only validation feedback","Responsive navigation and mobile overflow acceptance"],
    sections:["Positioning and buyer outcome","Service overview and deliverables","Concept case studies","Process and stage outputs","Pricing and scope boundaries","Studio/about","Project enquiry"],
    conversionPath:"Buyer intent → niche and offer clarity → relevant work proof → service/process fit → pricing qualification → project enquiry",
    risks:["Northline Studio and all case studies are fictional","No client results, testimonials, credentials, locations or response-time claims","Sample prices are not quotes or live offers","Enquiry form is a local browser demo, not a production submission endpoint","No CRM, booking, analytics or payment integration"],
    variables:["Actual agency niche, ideal customer profile and offer","Verified team biographies, credentials and service geography","Authorised case studies with challenge, approach and measurable results","Real service deliverables, exclusions, timelines and acceptance criteria","Validated price ranges, change-control and payment terms","Form endpoint, privacy notice, spam controls and response SLA"],
    preview:"agency",accent:"orange",added:12,featured:0,evidenceLevel:"automated-verified",evidenceLabel:"CI verified",
    evidenceNote:"Seven-page package includes dedicated Chromium acceptance and full-site regression; final evidence is tied to the current PR head. Human visual review and real-user evidence remain separate.",
    packageFiles: ["README.md", "PROMPT.md", "DESIGN.md", "manifest.json", "LICENSE.md", "TESTING.md", "CHANGELOG.md"],
    runtime: "Static HTML, CSS and browser-native JavaScript. No package installation or build step is required; serve the folder with a local HTTP server.",
    previewImage: "/assets/previews/runnable-kits.svg",
    previewPosition: "service-agency-leadgen-kit",
    demoUrl:"/blueprints/service-agency-leadgen-kit/",sourceUrl:"https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/service-agency-leadgen-kit",
    licenseNote:"The repository is All Rights Reserved. No external copy, modification, client-delivery, redistribution or commercial rights are granted. Northline Studio and its concept projects are fictional.",
    licenseStatus:"All rights reserved — no external-use licence",
    licenseUrl:"https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps: ["Serve the package directory with `python -m http.server 8080` and open `http://127.0.0.1:8080`.","Browse Services, Work and Process to understand how deliverables, case-study evidence and engagement stages support buyer qualification.","Use the package selector and enquiry form to test client-side interactions and validation feedback.","Replace fictional projects, credentials, fees and service geography with authorised facts; connect a secure server-side form endpoint and spam controls before collecting enquiries."],
    quickStartResults: ["The multi-page agency site is served locally and its navigation routes load.","Services, case studies and process pages explain the intended qualification journey.","Package selection and required-field validation respond in the browser without sending data.","You have a verified-content replacement list and know that a secure form endpoint and spam controls are still required."],
    demoWalkthrough: ["Filter the concept-work grid by discipline to see how a portfolio helps buyers find relevant examples.","Choose a sample service package and inspect how scope and price context support qualification.","Review the five-stage process and each stage output before adapting the delivery model.","Submit the enquiry form with missing and complete fields to see local validation; no message is sent."],
    technicalBoundaries: ["Portfolio projects, testimonials, credentials, studio identity and package fees are fictional examples, not client evidence or offers.","The enquiry form performs browser-side validation only; it does not transmit, store or email submissions.","No CRM, scheduling, payment, analytics, spam protection or server-side validation is included."],
    troubleshooting: ["If an enquiry appears accepted in the browser, it is only local feedback; verify a real endpoint and delivery confirmation before promising contact.","If case-study filters show no results, clear the selected filter and confirm work items have matching category metadata.","Before launch, define service scope, exclusions, acceptance criteria, revision limits, change control, timeline assumptions and payment terms."],
    buyerFit: "Independent studios, specialist agencies and consultants that need to explain a focused service offer, show relevant work, qualify scope and prepare a useful project enquiry.",
    integrationCostDrivers: ["Replacement of fictional studio, case studies and sample package scope with approved business information","Secure enquiry endpoint, spam controls, CRM routing, consent and retention","Any scheduling, payments or contract workflow added beyond the current brochure/enquiry scope"],
    operationalOwnership: "The agency owner maintains the niche, service offer, case-study permissions, scope boundaries and prompt lead triage. The site or CRM owner keeps secure form delivery, spam controls, consent, retention and routing reliable; the sales owner acknowledges, qualifies and closes enquiries.",
    notFor: "Teams expecting a CMS, portfolio asset-management system, CRM, calendar, automated lead routing, live quote engine or working payment flow.",
    prerequisites: ["A modern browser and Python 3 (or another static HTTP server) to serve the package folder.","Prepare an approved niche, ideal-customer profile, real service deliverables, verified case studies, exclusions and engagement terms."],
    productionHandoff: ["Replace fictional studio identity, concept projects, biographies, service geography and sample package prices with authorised facts.","For each case study, confirm client permission, your role, challenge, approach, deliverables and measurable results before publication.","Define scope, exclusions, revision policy, acceptance criteria, change control, timeline assumptions and payment terms in a statement of work.","Connect a server-side enquiry endpoint with validation, spam protection, consent, privacy notice, retention policy and tested delivery/CRM workflow."],
  
  decisionPath: {
    "model": "agency-qualification-funnel",
    "eyebrow": "AGENCY / QUALIFICATION BEFORE QUOTE",
    "heading": "Qualify the project before promising scope or price",
    "intro": "The buyer needs enough evidence to judge relevance, then enough scope clarity to decide whether an enquiry is worth making. The demo deliberately keeps fictional credentials and fees visible as placeholders.",
    "note": "Northline Studio and all work examples, credentials and package fees are fictional. This is a browser-side enquiry demonstration, not a production lead-capture system.",
    "stages": [
      {
        "title": "Evidence and relevance",
        "check": "Can the prospect see relevant work and understand the studio's actual contribution?",
        "demo": "Work filters, concept case studies and process pages show how proof can be organised.",
        "production": "Replace fictional work with authorised case studies and verify every client, role, credential and outcome claim."
      },
      {
        "title": "Scope and commercial fit",
        "check": "Are deliverables, exclusions, revisions, acceptance and timeline assumptions clear?",
        "demo": "The service package selector presents sample scope and price context; it does not create a quote or contract.",
        "production": "Define a statement of work, exclusions, revision policy, change control, timeline assumptions and payment terms."
      },
      {
        "title": "Lead handoff",
        "check": "Will a complete enquiry reach the correct owner with consent and spam controls?",
        "demo": "The contact form validates locally; no message is sent and no personal data is stored.",
        "production": "Connect a secure endpoint or CRM, server validation, spam protection, consent, privacy notice and monitored follow-up."
      }
    ]
  }
},

  {
    id:"forma-modular-desk-configurator",title:"FORMA Modular Desk Configurator",category:"Commerce",
    description:"A rule-driven modular desk builder with live SVG preview, compatibility feedback, itemised pricing, local variant comparison and versioned export.",
    audience:"DTC furniture brands, ecommerce product teams and agencies building configurable-product storefronts",
    goal:"Help buyers choose a valid desk configuration, understand the indicative price and hand off an unambiguous specification",
    revenue:"Configurable product sales; all demo prices are illustrative and no checkout is included",
    complexity:"Medium",
    stack:"Semantic HTML, CSS, SVG and browser-native JavaScript modules; no external runtime dependencies",
    visual:"Premium industrial editorial with warm stone, graphite, oak and walnut finishes, restrained copper accents and technical labels",
    tags:["Product configurator","Product customization","E-commerce","Selling online","DTC brands","Furniture","Industrial","Interactive","Live preview","Compatibility rules","Price calculation","Local comparison", "Commerce & retail", "Static HTML & CSS", "Browser JavaScript", "SVG"],
    features:["Typed product options for tabletop, dimensions, frame and accessories","Deterministic compatibility rules with disabled choices and explanatory reasons","Live SVG product preview reflecting material, frame, dimensions and accessories","Itemised price calculation using integer minor currency units","Versioned JSON configuration export and human-readable specification download","Two-slot local configuration save and side-by-side comparison","Keyboard-operable controls, visible focus, status announcements and responsive layout"],
    sections:["Configure product options","Compatibility rules","Live product preview","Itemised price summary","Saved configurations","Comparison and export","Production integration boundary"],
    conversionPath:"Product discovery → configure options → resolve compatibility → inspect preview and indicative price → save and compare → export a specification for sales or implementation",
    risks:["Product catalogue, materials, dimensions and prices are illustrative sample data, not a supplier quote.","No stock, inventory, manufacturing, BOM, tax, shipping, order, account or payment integration.","Local saved variants use browser storage only and do not sync.","Compatibility and price rules run in the browser for demonstration; production systems must validate them server-side.","No human visual review or real buyer validation is claimed."],
    variables:["Actual SKU and product option catalogue with stable identifiers","Supplier material availability, dimensions, weight and compatibility constraints","Server-authoritative price rules, currency, tax and shipping","Manufacturing/BOM, inventory and fulfilment integrations","Hosted checkout, order creation, signed payment webhooks and refunds","Approved privacy, retention, analytics and customer support policies"],
    preview:"configurator",accent:"copper",added:17,featured:1,evidenceLevel:"automated-verified",evidenceLabel:"CI verified",
    evidenceNote:"Node unit tests cover deterministic compatibility rules, integer-minor-unit pricing and snapshots. Chromium acceptance covers option selection, validation, live preview, local save/compare, exports, accessibility semantics and mobile overflow. Human review and real-user evidence remain separate.",
    packageFiles:["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md","browser-check.py","index.html","styles.css","core.js","app.js"],
    runtime:"Static HTML, CSS, inline SVG and browser-native JavaScript modules. No package installation or build step; serve the folder with a local HTTP server.",
    demoUrl:"/blueprints/forma-modular-desk-configurator/",sourceUrl:"https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/forma-modular-desk-configurator",
    licenseNote:"The repository is All Rights Reserved. No external copy, modification, client-delivery, redistribution or commercial rights are granted. Prices, product options and compatibility rules are illustrative.",
    licenseStatus:"All rights reserved — no external-use licence",
    licenseUrl:"https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps:["Serve this package directory with python -m http.server 8080 and open http://127.0.0.1:8080.","Choose a tabletop, width, depth, frame and accessories. Unavailable combinations show a reason; no selection is silently changed.","Resolve any compatibility warning, then review the live SVG preview and itemised indicative price.","Save up to two variants on this device, compare them, and export a versioned JSON configuration or text specification."],
    quickStartResults: ["The configurator loads its default sample product and option set.","Compatible choices remain selectable while unavailable combinations explain the constraint.","The SVG preview and itemised indicative price reflect the selected valid configuration.","Two local variants can be compared and exported; no inventory reservation, quote or order is created."],
    demoWalkthrough:["Start with the default 120 cm oak desk and inspect the material and dimension choices.","Choose a 160 cm top while the standard frame is selected; review the compatibility warning and select a reinforced or height-adjustable frame.","Try the monitor arm and drawer accessories to see width/depth constraints and live price changes.","Save two valid configurations, compare the differences, then export JSON and the human-readable specification."],
    technicalBoundaries:["All catalogue entries, materials, dimensions, compatibility rules and prices are deterministic demo fixtures; no supplier or inventory system is connected.","Price calculations use integer minor units in the browser. A production system must repeat validation and pricing on a trusted server.","Local comparison snapshots remain in browser localStorage; there is no account, cloud save, collaboration or server persistence.","Exported configurations describe selected options only; they do not create orders, reserve stock or trigger manufacturing."],
    troubleshooting:["If a dimension or accessory is disabled, read the adjacent rule explanation and choose a compatible frame or size before continuing.","If the total is unavailable, resolve every compatibility warning; invalid configurations are intentionally not priced.","If saved variants disappear, check that browser local storage is enabled and has not been cleared; snapshots do not sync across devices.","If an export is blocked, allow downloads for the local demo or use the copy action in a secure browser context."],
    buyerFit:"DTC furniture brands, ecommerce teams and agencies that need a working reference for configurable products, dependent options, compatibility rules, price breakdowns and specification handoff.",
    integrationCostDrivers: ["PIM/SKU catalogue, option identity, compatibility rules and supplier constraints","Server-side price validation, inventory, ERP/BOM, tax and shipping integrations","Hosted checkout, order/payment webhooks, refunds, customer data, audit and support"],
    operationalOwnership: "The product-data owner maintains SKUs, option compatibility, supplier availability and pricing rules. Engineering and operations own trusted validation and totals, PIM/BOM and inventory connectors, tax and shipping, orders and payments, customer data, audit trails and support recovery.",
    notFor:"Merchants expecting live inventory, supplier pricing, tax/shipping quotes, manufacturing/BOM, customer accounts, checkout, order creation or production-grade server-side validation.",
    prerequisites:["A modern browser with JavaScript enabled and a local static HTTP server such as python -m http.server 8080; no package installation or API key is required.","Before adapting the demo, prepare real product SKUs, option identifiers, supplier constraints, pricing rules and approved product imagery/copy."],
    productionHandoff:["Connect a server-authoritative product catalogue, SKU/variant mapping, supplier availability and versioned compatibility rules.","Recalculate prices and validate all option combinations on the server; never trust browser totals or client-side validation for an order.","Integrate inventory, PIM/BOM, tax, shipping, customer identity and order APIs with explicit failure and idempotency handling.","Add hosted checkout and verify signed payment webhooks only after pricing, cancellation, refund and fulfilment policies are approved.","Define persistence, privacy, retention, audit logging, analytics consent and support workflows before collecting customer configurations."],
    previewMode: "live-embed",
  
  decisionPath: {
    "model": "configurator-constraint-map",
    "eyebrow": "CONFIGURATOR / VALID CONFIGURATION",
    "heading": "The buying decision is whether a configuration is valid and portable",
    "intro": "The core value is not a decorative product preview: it is the relationship between options, compatibility constraints, indicative price and a specification a downstream team can interpret.",
    "note": "The catalogue, dimensions, prices and compatibility rules are illustrative. A saved or exported configuration is not a supplier quote, inventory reservation, manufacturing BOM or order.",
    "stages": [
      {
        "title": "Option compatibility",
        "check": "Can buyers see why a size, frame or accessory is allowed or blocked?",
        "demo": "Dependent options update a live SVG preview and explain incompatible combinations instead of silently changing the selection.",
        "production": "Replace fixtures with a versioned product/SKU catalogue and server-maintained compatibility rules."
      },
      {
        "title": "Price and availability authority",
        "check": "Can the displayed total be trusted for an actual purchase?",
        "demo": "The browser calculates an itemised indicative price from sample rules; no supplier, inventory, tax or shipping source is connected.",
        "production": "Revalidate configuration and price on a trusted server and integrate inventory, PIM/BOM, tax and shipping."
      },
      {
        "title": "Specification handoff",
        "check": "Can another system or operator reproduce the chosen options unambiguously?",
        "demo": "Up to two local variants can be compared and exported as versioned JSON or readable text.",
        "production": "Define canonical SKU mapping, schema versioning, persistence, order APIs and fulfilment ownership."
      }
    ]
  }
},
  {id:"tracepath-api-lifecycle-explainer",title:"Tracepath — API Request Lifecycle Explorer",category:"Developer Tools",description:"An interactive technical explainer with five API request branches, a live SVG architecture route and inspectable request trace.",audience:"Product marketers, developer-relations teams and solution engineers at DevTools, cloud infrastructure and technical SaaS companies",goal:"Explain where an API request travels and why it succeeds or fails",revenue:"Technical product education and sales enablement; no hosted service or lead capture",complexity:"Medium",stack:"Semantic HTML, CSS, inline SVG and browser-native JavaScript ES modules; zero runtime dependencies",visual:"Dark technical editorial with cyan request paths, violet focus states and precise architecture labels",tags:["Interactive Explainer","API lifecycle","Developer Tools","DevOps","Cloud infrastructure","Technical SaaS","Architecture diagram","Request tracing","Interactive","Product education", "Developer tools & infrastructure", "Static HTML & CSS", "Browser JavaScript", "SVG"],features:["Five deterministic branches: success, cache hit, authentication denied, rate limited and upstream timeout","Scenario-driven SVG architecture route highlights active and bypassed components","Guided navigation and direct selection of every trace step","Request metadata, HTTP outcome and per-layer explanation","Illustrative latency waterfall derived from deterministic fixtures","Versioned JSON trace export and human-readable text handoff","Keyboard operation, responsive layout, visible focus and reduced-motion support"],sections:["Scenario selection","Interactive architecture route","Request trace inspector","Illustrative latency waterfall","Versioned export and handoff","Engineering boundary"],conversionPath:"Technical content → choose scenario → inspect route and trace → understand policy or failure → export a reusable explanation",risks:["Architecture is a simplified teaching model, not a deployment topology or security reference.","All statuses, metadata and durations are illustrative fixtures, not live telemetry, measured latency, SLA or benchmark.","No gateway, identity provider, cache, service, database or observability backend is connected."],variables:["Actual system topology and service ownership","Authentication and authorization policies","Cache keys, TTL and invalidation behaviour","Rate-limit dimensions, quotas and retry policy","Upstream deadlines and error taxonomy"],preview:"tool",accent:"cyan",added:18,featured:0,evidenceLevel:"automated-verified",evidenceLabel:"CI verified",evidenceNote:"Node tests cover five branches, route fixtures, waterfall and exports. Dedicated Chromium acceptance checks scenario switching, SVG state, trace navigation, exports, keyboard, reduced motion, mobile and no remote requests. Human review and buyer validation remain separate.",packageFiles:["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md","browser-check.py","index.html","styles.css","core.js","app.js"],runtime:"Static HTML, CSS, inline SVG and native JavaScript modules; serve over HTTP, no install or backend.",demoUrl:"/blueprints/tracepath-api-lifecycle-explainer/",sourceUrl:"https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/tracepath-api-lifecycle-explainer",licenseNote:"All Rights Reserved. No external copying, modification, client delivery, redistribution, resale or commercial rights are granted.",licenseStatus:"All rights reserved — no external-use licence",licenseUrl:"https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",quickStartSteps:["Serve this folder with python -m http.server 8080 and open http://127.0.0.1:8080.","Choose one of five request scenarios; route, outcome and trace update together.","Select a trace step or use Previous/Next to inspect component metadata.","Review the illustrative waterfall and export JSON or readable notes."],
    quickStartResults: ["The interactive explainer loads with its architecture route and default request trace.","The selected scenario updates the route, HTTP outcome and trace as one deterministic state.","Selecting a trace step reveals its component metadata and explanation.","The waterfall and exported JSON/text describe illustrative fixtures, not live telemetry."],demoWalkthrough:["Start with Successful request and follow the client-to-data path.","Switch to Cache hit and confirm service and data are bypassed.","Choose Authentication denied or Rate limited and inspect the terminal policy decision.","Open Upstream timeout, inspect the deadline and export the trace."],technicalBoundaries:["All scenarios and timings are local fixtures, not live telemetry or measured latency.","The SVG is a simplified reference architecture, not a vendor deployment.","No API integration, telemetry ingestion, hosted analytics or backend exists."],troubleshooting:["Serve over HTTP rather than opening index.html directly so ES modules load.","If a download is blocked, allow downloads or use text export.","If the diagram differs from a real environment, update and review topology before publication."],buyerFit:"Technical SaaS, DevTools, cloud infrastructure and agency teams needing an interactive explanation of request routing, identity, caching, rate limits and upstream failures.",integrationCostDrivers: ["Architecture and scenario fact-checking by the named service owners","Whether scenarios remain static fixtures or require measured/sourced technical evidence","Any telemetry or API integration adds data access, redaction, retention and security-review scope"],
    operationalOwnership:"The technical content owner reviews the architecture, service names, policy examples and sanitised scenarios whenever the product changes. The current static-fixture demo has no live telemetry to operate; any later live integration needs a named service owner, data-access review and retention and incident runbooks.",notFor:"Teams seeking live observability, production tracing, API testing, security enforcement, hosted demo recording, customer analytics or CRM integration.",prerequisites:["A modern browser with JavaScript modules and a local static HTTP server; no API key or external service."],productionHandoff:["Replace the simplified topology with an architecture reviewed by service owners.","Replace fixtures with approved examples and remove secrets or personal data.","Validate auth scopes, cache policy, retry behaviour, rate limits and timeout budgets.","Add security/content review and browser acceptance for every published scenario."],previewMode:"live-embed",
  decisionPath: {
    "model": "api-trace-path",
    "eyebrow": "API EXPLAINER / FOLLOW THE REQUEST",
    "heading": "Evaluate the explanation path, not the diagram alone",
    "intro": "A useful technical explainer connects a scenario to the request path, the policy decision and the evidence a learner can take away. It is not a live trace product.",
    "note": "All statuses, request metadata and timings are deterministic teaching fixtures—not measured latency, live telemetry, SLA evidence or security enforcement.",
    "stages": [
      {
        "title": "Choose a real scenario",
        "check": "Does the example cover a recognizable success or failure mode for the intended API audience?",
        "demo": "Five deterministic scenarios cover success, cache hit, authentication denied, rate limited and upstream timeout.",
        "production": "Have service owners fact-check the topology, policy semantics and terminology for the actual product."
      },
      {
        "title": "Follow the policy path",
        "check": "Can users see which component handles the request and where the outcome changes?",
        "demo": "The SVG route, trace navigation, component metadata and illustrative waterfall update with the selected scenario.",
        "production": "Keep diagrams aligned to reviewed architecture; do not present fixtures as runtime observability or measured timing."
      },
      {
        "title": "Export a useful explanation",
        "check": "Can the explanation be reused without leaking secrets or implying a live trace?",
        "demo": "Versioned JSON and readable text exports package the selected illustrative scenario.",
        "production": "Sanitise approved examples and review auth scopes, cache, retry, rate-limit and timeout statements."
      }
    ]
  }
},

  {
    id:"fieldnote-pwa",
    title:"Fieldnote — Offline Worklog",
    category:"Mobile App",
    description:"An installable, offline-first field worklog for capturing site tasks and keeping a reliable queue on the device.",
    audience:"Field teams, inspection crews, property operations and mobile service workers",
    goal:"Capture, organise and complete field actions without relying on a continuous network connection",
    revenue:"PWA starter licensing, field-service product customisation and implementation services",
    complexity:"Medium",
    stack:"Native HTML + CSS + JavaScript · Web App Manifest · Service Worker · IndexedDB",
    visual:"Field-ready utility: forest-ink navigation, mineral-paper surfaces, muted sage states and a focused citrus accent",
    tags:["Mobile app / PWA","Mobile app","Progressive Web App","Offline work","Track field tasks","Work offline","Field operations","Field teams","Operational","Technical","Offline access","Installable PWA","IndexedDB storage","Local export","Field services","Service Worker","IndexedDB","Web App Manifest","Vanilla JavaScript"],
    features:["Installable standalone PWA with app name, scope, start URL, theme colour and 192/512 SVG icons","Service Worker app-shell precache, offline navigation fallback and versioned cache cleanup","IndexedDB task persistence with create, complete, delete, search and status filters","Online/offline status with explicit local-storage messaging","Local JSON backup export with schema version and export timestamp","beforeinstallprompt support plus browser-menu installation guidance","Service Worker update-ready banner with user-controlled reload","Responsive desktop/mobile workspace with keyboard focus and reduced-motion support"],
    sections:["Workspace and local-first privacy promise","Task summary and queue","Search and status filtering","Quick capture form","Installation guidance and offline state","Data export and device-storage boundary"],
    conversionPath:"Open the demo → create a task → complete the task → install the PWA → keep the local queue available offline",
    risks:["Records stay in one browser profile; there is no account, cloud sync or team sharing","Offline support begins after the first successful online load and app-shell cache installation","Browser installation prompts and icon handling vary across browsers and operating systems","A production multi-device workflow requires authentication, sync, conflict handling, retention and security design"],
    variables:["Real field workflow, record schema and required status transitions","Device/browser support matrix and installation instructions","Data retention, backup, recovery and privacy policy","If sync is added later: identity, authorisation, API, conflict resolution and audit trail"],
    preview:"pwa",
    accent:"sage",
    added:21,
    featured:8,
    evidenceLevel:"automated-verified",
    evidenceLabel:"CI verified",
    evidenceNote:"Dedicated Chromium acceptance verifies manifest/icons, Service Worker scope and control, install prompt handling, task CRUD, IndexedDB reload persistence, local export, offline reload, no remote requests and responsive layouts. Human review and field adoption remain pending.",
    packageFiles:["README.md","PROMPT.md","DESIGN.md","manifest.json","LICENSE.md","TESTING.md","CHANGELOG.md"],
    runtime:"Static HTML, CSS and native browser APIs. Serve over HTTPS or localhost; no build, package installation or backend is required.",
    demoUrl:"/blueprints/fieldnote-pwa/",
    previewMode:"live-embed",
    sourceUrl:"https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/fieldnote-pwa",
    licenseNote:"The repository is All Rights Reserved. No external copying, modification, client delivery, redistribution or commercial rights are granted.",
    licenseStatus:"All rights reserved — no external-use licence",
    licenseUrl:"https://github.com/yqh-core/blueprint-atlas/blob/main/LICENSE",
    quickStartSteps:["Serve the package folder from HTTPS or localhost and open the app in a modern browser.","Create a task, add optional context and choose its work type. Mark tasks complete or delete them when finished.","Use the All, Open and Done filters or search to find a record in the local queue.","Select Install app where the browser supports an install prompt; otherwise use the browser menu's Install or Add to Home Screen option.","After the first successful load, switch the browser offline and reload to verify the cached app shell. Export a JSON backup before clearing site data or changing devices."],
    quickStartResults: ["The app shell is served from HTTPS or localhost and the Service Worker can register.","A task can be created and updated, with records persisted in IndexedDB for the current browser profile.","Search and status filters narrow the locally stored work queue.","The browser's supported install path is explained without promising identical prompts across browsers.","After one successful online cache population, the app shell reloads offline and a JSON backup can be saved."],
    demoWalkthrough:["Review the sample work queue and the local-only storage notice.","Capture a field action with a short title, work type and optional context.","Mark the task complete, search for it and use the Done filter to inspect the result.","Open the installation guide and review how supported browsers add a standalone app.","Use Export data to download a JSON backup, then reload offline to confirm the app remains available."],
    technicalBoundaries:["Tasks are stored in IndexedDB in the current browser profile. There is no server API, account, remote database or cross-device sync.","The Service Worker caches the app shell and uses a network-first navigation strategy with an offline fallback. Initial offline use is not possible before a successful cache population.","The install button uses beforeinstallprompt where available; other browsers receive manual installation guidance. The browser and OS decide the final installation UI.","The sample workspace is illustrative. Authentication, roles, geolocation, camera capture, push notifications, audit trails and app-store packaging are not included."],
    troubleshooting:["If the app does not offer installation, confirm it is served over HTTPS or localhost, the manifest and icons load, and the browser supports web-app installation. Use the browser's own Add to Home Screen or Install menu where available.","If offline reload fails, revisit the app while online and wait for Service Worker installation and control before switching offline.","If tasks disappear after clearing site data or using another browser profile, restore a previously exported JSON backup; local browser storage is not a backup service.","If an update banner appears, choose Reload to activate the waiting Service Worker and load the new app shell."],
    buyerFit:"Field-service and inspection teams that need a small installable checklist or work queue on shared or individual devices, with dependable local persistence during intermittent connectivity.",
    integrationCostDrivers:["Adapting the task schema, categories, permissions and operational workflow to the actual field process","Choosing target browsers/devices and validating install UX, storage quotas and offline cache updates","Adding authentication, API sync, conflict resolution, audit history and data retention if multi-device or team workflows are required"],
    operationalOwnership:"A product owner defines task lifecycle, categories and retention. Field operations owns workflow accuracy and device rollout. Engineering maintains the Service Worker cache version, compatibility and local data migration. If remote sync is introduced later, security and platform owners must define identity, access control, conflict resolution, backup, observability and incident recovery.",
    notFor:"Teams requiring native app-store distribution, guaranteed background sync, remote notifications, shared live records, role-based access, remote audit history or regulated data retention out of the box.",
    prerequisites:["A modern browser with JavaScript, IndexedDB and Service Worker support; development must use HTTPS or localhost.","Define the field task record, device/browser support and local-data retention policy before adapting the example."],
    productionHandoff:["Replace the sample tasks, categories and Northline workspace branding with approved operational content and workflow states.","Test installation and offline behaviour across the target Android, iOS and desktop browser matrix; document browser-specific installation steps.","Define an export/restore and data-retention policy. Confirm device-loss, shared-device and browser-storage clearing scenarios.","For multi-user or multi-device delivery, design authentication, authorisation, encrypted API transport, conflict handling, server backup and audit history before adding synchronisation.","Review Service Worker scope, cache invalidation, CSP, storage quotas, accessibility and application update/rollback behaviour."]
  ,
  decisionPath: {
    "model": "offline-first-lifecycle",
    "eyebrow": "PWA / OFFLINE WORKFLOW",
    "heading": "Evaluate installation, local records and recovery as separate concerns",
    "intro": "Offline capability is a lifecycle: install and cache the app shell, capture records locally, then explain what happens when a device is lost or a team needs shared data.",
    "note": "Records remain in IndexedDB for the current browser profile. The package has no remote sync, account, shared team record or guaranteed background recovery.",
    "stages": [
      {
        "title": "Install and cache readiness",
        "check": "Can the target browser install the app and cache its shell before the user goes offline?",
        "demo": "The manifest, Service Worker, install guidance and offline fallback are exercised over HTTPS or localhost.",
        "production": "Validate installation and cache updates on the real target browser and device matrix and keep Service Worker scope correct."
      },
      {
        "title": "Local work capture",
        "check": "Can field staff create, find and complete work while connectivity is intermittent?",
        "demo": "Task CRUD, search and status filters use IndexedDB in the current browser profile.",
        "production": "Define device ownership, access controls, retention and data export or restore before handling operational records."
      },
      {
        "title": "Offline recovery and team sync",
        "check": "What happens after storage is cleared, a device changes or multiple users need the same record?",
        "demo": "After initial online cache population the app shell reloads offline; users can export a local JSON backup.",
        "production": "Design authentication, encrypted sync, conflict resolution, remote backup, audit history and incident recovery if collaboration is required."
      }
    ]
  }
},
];

export const categories = ["All", ...new Set(blueprints.map(item => item.category))];

export const quickTags = [
  "Lead capture", "Product tour", "Commerce", "Developer tool",
  "Portfolio", "Booking", "Dashboard", "Waitlist", "Product configurator", "Product customization",
  "Knowledge base", "JSON", "Privacy", "Local processing", "Mobile app / PWA", "Offline work"
];

export const taxonomyGroups = [
 {id:"type",label:"Type",hint:"What are you building?",tags:["Landing page","Online store","Dashboard","Developer utility","Developer tool site","Documentation hub","SaaS product site","Agency site","Interactive product","Product configurator","Mobile app / PWA"]},
 {id:"use-case",label:"Use case",hint:"What should it help people do?",tags:["Lead generation","Sell online","Book appointments","Showcase work","Monitor operations","Product launch","Explain a workflow","Publish documentation","Join a waitlist","Inspect JSON","Test webhooks","Improve onboarding","Product customization","Track field tasks","Work offline"]},
 {id:"audience",label:"Audience",hint:"Who is it for?",tags:["Startup founders","Developers","Small businesses","Creators","Operations teams","Product marketers","Freelancers","DTC brands","Field teams"]},
 {id:"style",label:"Style",hint:"What should it feel like?",tags:["Editorial","Minimal","Technical","Warm","Expressive","Product-led","Industrial","Operational"]},
 {id:"interaction",label:"Interaction",hint:"What does the experience include?",tags:["Product tour","Interactive demo","Filterable content","Data visualization","Local processing","Case-study filtering","Responsive editor","Live event simulation","Pricing toggle","Compatibility rules","Offline access","Installable PWA","IndexedDB storage","Local export"]},
 {id:"industry",label:"Industry",hint:"Which market is it designed for?",collapsed:true,tags:["Software & SaaS","Developer tools & infrastructure","Commerce & retail","Services & agencies","Operations & IT","Field services"]},
 {id:"stack",label:"Stack",hint:"Which implementation foundation does it use?",collapsed:true,tags:["Static HTML & CSS","Browser JavaScript","Vite","TypeScript","SVG","Markdown","Service Worker","IndexedDB","Web App Manifest","Vanilla JavaScript"]}
];

export const buyerIntentPaths = [
  { id: "launch", label: "Launch a product", description: "Explain the offer and guide visitors toward a meaningful first action.", tag: "Product launch" },
  { id: "leads", label: "Generate qualified leads", description: "Show expertise, clarify fit and prepare a useful project enquiry.", tag: "Lead generation" },
  { id: "commerce", label: "Sell online", description: "Present products, guide choices and prepare a clear local cart flow.", tag: "Sell online" },
  { id: "booking", label: "Take bookings", description: "Help guests choose a service and prepare an appointment request.", tag: "Book appointments" },
  { id: "explain", label: "Explain a workflow", description: "Make a technical process or product journey easier to inspect.", tag: "Explain a workflow" },
  { id: "offline", label: "Work offline", description: "Capture field activity when a reliable network is not guaranteed.", tag: "Work offline" }
];



export function filterBlueprints(items, { query = "", category = "All", sort = "featured", tags = [], evidence = "All" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const queryTokens = normalizedQuery.split(/\s+/).filter(Boolean);
  const result = items.filter(item => {
    const categoryMatch = category === "All" || item.category === category;
    const tagsMatch = tags.every(tag => item.tags.includes(tag));
    const evidenceMatch = evidence === "All" || (item.evidenceLevel || "concept") === evidence;
    const haystack = [
      item.title, item.description, item.audience, item.goal, item.revenue,
      item.category, item.stack, item.visual, ...item.tags, ...item.features
    ].join(" ").toLowerCase();
    const queryMatch = queryTokens.every(token => haystack.includes(token));
    return categoryMatch && tagsMatch && evidenceMatch && queryMatch;
  });
  if (sort === "relevance" && queryTokens.length) {
    const score = item => {
      const fields = {
        title: item.title.toLowerCase(),
        category: item.category.toLowerCase(),
        tags: item.tags.join(" ").toLowerCase(),
        audience: item.audience.toLowerCase(),
        goal: item.goal.toLowerCase(),
        description: item.description.toLowerCase(),
        features: item.features.join(" ").toLowerCase(),
        stack: item.stack.toLowerCase(),
        visual: item.visual.toLowerCase()
      };
      return queryTokens.reduce((total, token) => total
        + (fields.title === token ? 1000 : 0)
        + (fields.title.startsWith(token) ? 600 : 0)
        + (fields.title.includes(token) ? 400 : 0)
        + (fields.category.includes(token) ? 260 : 0)
        + (fields.tags.includes(token) ? 220 : 0)
        + (fields.audience.includes(token) ? 180 : 0)
        + (fields.goal.includes(token) ? 160 : 0)
        + (fields.description.includes(token) ? 120 : 0)
        + (fields.features.includes(token) ? 90 : 0)
        + (fields.stack.includes(token) ? 70 : 0)
        + (fields.visual.includes(token) ? 50 : 0), 0);
    };
    result.sort((a, b) => score(b) - score(a) || a.featured - b.featured || a.title.localeCompare(b.title));
  } else if (sort === "alpha") result.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "newest") result.sort((a, b) => b.added - a.added || a.title.localeCompare(b.title));
  else result.sort((a, b) => a.featured - b.featured);
  return result;
}
export function buildBlueprintPrompt(item) {
  return `# ${item.title}\n\nBuild an original, responsive website based on this product blueprint. Treat this document as the implementation brief, not as permission to copy another website, brand, screenshot or proprietary design.\n\n## Product outcome\n- Audience: ${item.audience}.\n- Primary goal: ${item.goal}.\n- Revenue model: ${item.revenue}.\n- Conversion path: ${item.conversionPath}.\n\n## Visual direction\n${item.visual}. Create a coherent design system with named color tokens, type scale, spacing, component states and motion rules. Use original copy and assets. Avoid generic gradients and decorative interactions that do not support the task.\n\n## Required sections\n${item.sections.map((section, index) => `${index + 1}. ${section}`).join("\n")}\n\n## Required capabilities\n${item.features.map(feature => `- ${feature}`).join("\n")}\n\n## Suggested technical foundation\n${item.stack}. Keep data separate from presentation, components small, and integrations behind explicit adapters. Prefer a small dependency set and document every external service.\n\n## Release requirements\n- Build from a clean install and provide exact setup/build commands.\n- Implement real states for every control: loading, success, empty, invalid and error where relevant.\n- Verify keyboard use, visible focus, labels, contrast and reduced motion.\n- Test representative desktop and mobile viewports.\n- Add page metadata, crawlable content, a sitemap strategy and performance checks.\n- Record dependency licences, asset provenance and any external requests.\n- Do not invent customers, metrics, testimonials, availability or product capabilities.\n\n## Product-specific risks to resolve\n${item.risks.map(risk => `- ${risk}`).join("\n")}\n\n## Customisation variables\n${item.variables.map(variable => `- ${variable}`).join("\n")}\n\n## Definition of done\nA clean build passes; the main user journey works on desktop and mobile; no visible control is inert; empty/error states are useful; and limitations, data flows and licences are documented. Report what was tested and what remains unverified.`;
}

export function buildCustomBrief(input) {
  const clean = value => String(value ?? "").trim();
  const brand = clean(input.brand) || "[Brand name]";
  const type = clean(input.type) || "website";
  const audience = clean(input.audience) || "[Primary audience]";
  const goal = clean(input.goal) || "[Primary conversion goal]";
  const revenue = clean(input.revenue) || "[Revenue model]";
  const style = clean(input.style) || "Editorial and restrained";
  const stack = clean(input.stack) || "Recommend the simplest maintainable option";
  const features = clean(input.features) || "Recommend the smallest useful feature set for the primary goal; do not add decorative features without a user need.";
  return `# Website build brief: ${brand}\n\nThis prompt is assembled locally from your selected options; no external AI request was made.\n\nCreate an original, commercially thoughtful ${type} for ${audience}.\n\n## Business outcome\n- Primary conversion: ${goal}.\n- Revenue model: ${revenue}.\n- Brand: ${brand}.\n\n## Design direction\n${style}. Build a consistent design system with reusable color, typography, spacing, border, component and motion tokens. Do not imitate an existing brand or copy a reference site's assets.\n\n## Technical direction\nPreferred stack: ${stack}. Choose the simplest maintainable architecture that satisfies the brief. Separate content and configuration from UI, isolate external APIs behind adapters, and document setup and deployment.\n\n## Required features and constraints\n${features}\n\n## Conversion and trust\nMap the visitor journey from entry to the primary action. Make pricing, limits, privacy, policies and important product constraints explicit. Do not invent testimonials, clients, usage numbers or proof.\n\n## Acceptance criteria\n1. Clean install and repeatable production build.\n2. Responsive layouts at desktop, tablet and phone widths.\n3. Every visible control works and has keyboard-accessible states.\n4. Helpful loading, empty, validation and error states.\n5. Semantic HTML, labels, focus, sufficient contrast and reduced-motion support.\n6. Search metadata, crawlable copy, sitemap and performance checks.\n7. Dependency and asset licence inventory; document external data flows.\n8. Report automated results separately from manual review and real-user evidence.\n\nDeliver: a concise architecture note, a page/section map, a reusable design system, implementation code, automated tests and a release checklist. State any assumptions before implementing.`;
}


const briefSitemaps = {
  "SaaS product site": [
    ["Home", "State the customer problem, product promise and primary trial or demo action."],
    ["Product", "Explain the core workflow with real interface evidence."],
    ["Use cases", "Map capabilities to the jobs different buyers need done."],
    ["Pricing", "Compare plans, limits, billing terms and upgrade triggers."],
    ["Resources", "Answer setup questions and support evaluation."],
    ["Contact", "Provide a clear route for sales, support or a product demo."]
  ],
  "Developer tool": [
    ["Overview", "Explain the developer problem, supported environments and core value."],
    ["Live demo", "Let visitors test the actual tool with safe sample input."],
    ["Quick start", "Show prerequisites, installation and the first successful command."],
    ["Documentation", "Describe API behaviour, configuration, errors and examples."],
    ["Plans and limits", "Explain usage limits, support and commercial terms if applicable."],
    ["Troubleshooting", "Map common errors to practical diagnostic steps."]
  ],
  "Online store": [
    ["Storefront", "Present the catalogue, value proposition and primary collection."],
    ["Collection", "Support filtering, sorting and clear product comparison."],
    ["Product detail", "Explain variants, price, availability and product policies."],
    ["Cart", "Review line items, quantities and an indicative order summary."],
    ["Delivery and returns", "Set expectations with approved fulfilment and returns policies."],
    ["Checkout", "Hand off to a server-validated hosted payment flow."]
  ],
  "Creator portfolio": [
    ["Home", "Introduce the creator, discipline and strongest proof of work."],
    ["Selected work", "Make relevant projects easy to scan and filter."],
    ["Case study", "Explain the brief, role, process, decisions and outcome."],
    ["Services", "Describe engagement scope and the right project fit."],
    ["About", "Build trust through a concise background and working approach."],
    ["Contact", "Make the next enquiry step clear and accessible."]
  ],
  "Local service business": [
    ["Home", "Clarify service area, customer need and primary booking action."],
    ["Services", "Explain service scope, inclusions and eligibility."],
    ["Booking", "Collect the minimum details needed to request an appointment."],
    ["About", "Introduce the team, credentials and service approach."],
    ["FAQs", "Answer practical questions about timing, price and preparation."],
    ["Contact", "Show verified contact channels and location information."]
  ],
  "Dashboard / web app": [
    ["Overview", "Summarise current status and the most important next action."],
    ["Workspace", "Organise the primary user tasks and working data."],
    ["Detail view", "Expose the context, history and actions for one record."],
    ["Reports", "Present trends with clear units, filters and date ranges."],
    ["Settings", "Manage preferences, roles and integrations."],
    ["Help", "Explain workflows, permissions and recovery steps."]
  ],
  "Education / explainer": [
    ["Overview", "Set the learning goal and explain who the material serves."],
    ["Learning path", "Break the subject into a clear sequence of concepts."],
    ["Interactive lesson", "Let learners practise one concept with guided feedback."],
    ["Examples", "Connect abstract ideas to concrete worked examples."],
    ["Resources", "Provide references, downloads and further reading."],
    ["Progress", "Help learners understand what they have completed and what is next."]
  ]
};

const visualSystems = {
  "Editorial and restrained": {
    palette: "Warm paper, deep ink, muted stone and one restrained accent",
    typography: "Expressive display serif paired with a highly legible sans-serif for body copy",
    layout: "Generous whitespace, clear editorial columns and a deliberate reading rhythm",
    motion: "Quiet transitions that reinforce hierarchy; avoid decorative movement"
  },
  "Warm and approachable": {
    palette: "Soft warm neutrals, natural mid-tones and a friendly accent with accessible contrast",
    typography: "Humanist sans-serif with a confident, readable heading scale",
    layout: "Open cards, welcoming imagery and clear grouping of related tasks",
    motion: "Subtle feedback on controls and gentle state changes"
  },
  "Precise and technical": {
    palette: "Deep navy, cool slate, crisp light surfaces and a focused cyan or blue accent",
    typography: "Clean sans-serif; reserve monospace for code, values and technical metadata",
    layout: "Strong grid, compact data labels, aligned controls and visible information hierarchy",
    motion: "Fast, purposeful feedback; never animate data in a way that obscures meaning"
  },
  "Bold and expressive": {
    palette: "High-contrast base with a small, intentional set of saturated accents",
    typography: "Large display type balanced by calm body copy and short line lengths",
    layout: "Distinctive composition with a strong focal point and controlled asymmetry",
    motion: "Use motion to direct attention to the primary action, not as background decoration"
  },
  "Quiet luxury": {
    palette: "Muted stone, warm white, charcoal and a restrained material-inspired accent",
    typography: "Refined display typography paired with understated, highly readable body text",
    layout: "Spacious composition, careful alignment and minimal but useful interface chrome",
    motion: "Measured transitions with no unnecessary parallax or looping effects"
  },
  "Playful and illustrative": {
    palette: "A coherent bright palette grounded by neutral surfaces and accessible text contrast",
    typography: "Friendly rounded or geometric headings with a neutral body typeface",
    layout: "Expressive illustration balanced by predictable navigation and clear content groups",
    motion: "Small moments of feedback that remain optional and respect reduced-motion settings"
  }
};

export function buildProjectArtifacts(input) {
  const clean = value => String(value ?? "").trim();
  const brand = clean(input.brand) || "[Brand name]";
  const type = clean(input.type) || "SaaS product site";
  const audience = clean(input.audience) || "[Primary audience]";
  const goal = clean(input.goal) || "[Primary conversion goal]";
  const revenue = clean(input.revenue) || "[Revenue model]";
  const style = clean(input.style) || "Editorial and restrained";
  const stack = clean(input.stack) || "Recommend the simplest maintainable option";
  const features = clean(input.features) || "Recommend the smallest useful feature set for the primary goal.";
  const pages = briefSitemaps[type] || briefSitemaps["SaaS product site"];
  const visual = visualSystems[style] || visualSystems["Editorial and restrained"];
  const pageList = pages.map(([name, purpose], index) => `${index + 1}. **${name}**\n   - Purpose: ${purpose}`).join("\n");
  const timestampNote = "Generated locally from the options you selected. Review assumptions and replace sample content before implementation; no AI service was called.";

  return {
    brief: {
      title: "Project brief",
      summary: "The buyer, problem, outcome and constraints.",
      content: `# Project brief — ${brand}\n\n${timestampNote}\n\n## Project context\n- Project: ${brand}\n- Website type: ${type}\n- Primary audience: ${audience}\n- Primary conversion: ${goal}\n- Revenue model: ${revenue}\n- Preferred stack: ${stack}\n\n## User problem and outcome\nDescribe the specific problem this audience needs solved. Make the primary outcome visible in the first screen and carry the same promise through the main conversion path.\n\n## Required features and constraints\n${features}\n\n## Trust and commercial assumptions\n- State pricing, limits, privacy, support and policy details accurately.\n- Use only approved customer evidence, testimonials and performance claims.\n- Identify any backend, payment, booking, email or data integration that is not included in a browser-only prototype.\n\n## Open decisions\n- Confirm the real offer, content, data sources and owner of each integration.\n- Define one measurable success signal; do not invent a target or claim results before measurement.\n- Confirm asset provenance, dependency licences and deployment requirements.`
    },
    sitemap: {
      title: "Sitemap and page plan",
      summary: "A practical page sequence with a purpose for every route.",
      content: `# Sitemap and page plan — ${brand}\n\nWebsite type: ${type}\nPrimary audience: ${audience}\nPrimary conversion: ${goal}\n\n${pageList}\n\n## Navigation rules\n- Keep the primary action visible without competing with secondary links.\n- Use descriptive page names that match the visitor's task.\n- Avoid creating a page unless it answers a distinct user question.\n- Add legal, privacy, accessibility or support pages when the product or jurisdiction requires them.\n\n## Conversion path\nEntry page → relevant proof or explanation → decision-support content → ${goal}.\n\nReview this structure against the real content and service boundaries before building.`
    },
    design: {
      title: "Design system direction",
      summary: "A visual foundation that fits the selected audience and product.",
      content: `# Design system direction — ${brand}\n\n${timestampNote}\n\nArt direction: ${style}\n\n## Visual foundations\n- Palette: ${visual.palette}.\n- Typography: ${visual.typography}.\n- Layout: ${visual.layout}.\n- Motion: ${visual.motion}.\n\n## Tokens to define\n- Color: page, surface, elevated surface, primary text, secondary text, border, primary action, focus and semantic states.\n- Type: display, heading, body, label, caption and code scales with explicit line heights.\n- Space: a consistent spacing scale and container widths.\n- Shape: control heights, card radii, border widths and elevation levels.\n- Components: buttons, fields, navigation, cards, alerts, empty states and dialogs.\n\n## Responsive behaviour\nDefine content-driven breakpoints. Preserve reading order, touch targets, visible focus and useful spacing on narrow screens. Avoid simply shrinking desktop layouts. Respect the prefers-reduced-motion setting; never make motion the only way to understand a state.\n\n## Asset direction\nUse original or properly licensed images, icons and fonts. Record provenance. Do not copy competitor assets or exact compositions.`
    },
    prompt: {
      title: "Agent build prompt",
      summary: "A handoff-ready implementation brief for a coding agent.",
      content: buildCustomBrief(input)
    },
    qa: {
      title: "QA and release checklist",
      summary: "The checks required before calling the build complete.",
      content: `# QA and release checklist — ${brand}\n\n## Product and content\n- [ ] The intended audience and primary user problem are explicit.\n- [ ] The page map supports the primary conversion path.\n- [ ] All copy, prices, policies and proof points are accurate.\n- [ ] Sample content and simulated behaviour are clearly labelled.\n\n## Functionality\n- [ ] Every visible control performs its stated action.\n- [ ] Loading, empty, success, invalid and error states are useful.\n- [ ] Forms validate input and explain what happens after submission.\n- [ ] Backend, payment, booking and notification boundaries are explicit.\n\n## Design and accessibility\n- [ ] Desktop, tablet and phone layouts preserve hierarchy and reading order.\n- [ ] Keyboard navigation and visible focus work throughout.\n- [ ] Labels, headings, contrast and reduced-motion behaviour are checked.\n- [ ] No unintended horizontal overflow or clipped controls.\n\n## Engineering and release\n- [ ] Clean install and production build pass.\n- [ ] Automated unit, HTTP and browser checks pass on the exact commit.\n- [ ] Dependency and asset licences/provenance are recorded.\n- [ ] Secrets and personal data are not exposed in client-side code.\n- [ ] Deployment SHA and production smoke checks match before release.\n- [ ] Automated evidence, human review and real-user evidence are reported separately.\n\n## Release decision\nRecord the tested commit, environment, known limitations, evidence links and rollback path. Do not claim production readiness or user adoption from a successful build alone.`
    }
  };
}
