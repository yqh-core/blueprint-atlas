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
    tags: ["Pricing", "Product tour", "Lead capture", "SaaS", "Landing page", "Lead generation", "Startup founders", "Product marketers", "Editorial"],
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
    tags: ["Product detail","Variants","Cart","Commerce","Online store","Sell online","Small businesses","Warm","Minimal","Filterable content"],
    features: ["Collection filters for Home, Desk and Carry","Product finish selectors with stable variant identity","Product descriptions and sample price display","Shopping-bag drawer with quantity updates and subtotal","Delivery, returns and product-information sections","Hosted-checkout handoff boundary with no card collection"],
    sections: ["Collection hero","Product collection and filters","Product choice and finish","Shopping bag and order summary","Delivery, returns and product details","Hosted checkout integration boundary"],
    conversionPath: "Collection discovery → product comparison → finish selection → shopping bag → server-validated hosted checkout",
    risks: ["All product data, prices and policy text are fictional examples","Client-side cart totals are not authoritative and must be recalculated server-side","No stock, delivery promise, tax, payment, order or refund processing exists in this demo"],
    variables: ["Real catalogue, SKU and variant identifiers","Currency, price, tax and inventory source","Shipping regions, fulfilment and returns policy","Hosted payment provider, order API and webhook verification"],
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
    demoWalkthrough: ["Filter the catalogue by use and compare the six sample products.","Sort by price and inspect product descriptions and finish options.","Choose a finish and add the product to your bag; change its quantity in the cart drawer.","Continue to checkout and read the integration notice: this demo does not create an order or collect payment details."],
    technicalBoundaries: ["Product data and prices are static sample records in app.js; there is no inventory source of truth.","Cart state and subtotal are browser-side only and reset on reload; a production server must recalculate all line items.","The checkout button displays an integration notice only; it does not create an order, calculate tax or accept payment.","Delivery, returns, material and care copy are illustrative and must be replaced with approved business policies."],
    troubleshooting: ["If a product disappears after filtering, choose All pieces and verify its category in the catalogue data.","If the bag resets after reload, that is expected for this in-memory demo; persistent carts require a deliberate account/session and privacy design.","Before accepting orders, connect server-side price and inventory validation, tax/shipping calculation, hosted checkout and signed, idempotent payment webhooks."]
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
    tags: ["Docs", "Code sample", "Install", "Developer tool", "Landing page", "Developer tool site", "Product launch", "Publish documentation", "Explain a workflow", "Startup founders", "Developers", "Technical", "Product tour", "Interactive demo"],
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
    title: "Creator portfolio and enquiries",
    category: "Creator",
    description: "A distinctive portfolio that connects selected work to a credible enquiry or booking path.",
    audience: "Independent designers, photographers and creative studios",
    goal: "Turn relevant work views into qualified project enquiries",
    revenue: "Services / retainers / commissioned work",
    complexity: "Low–Medium",
    stack: "Static HTML or Vite · Content in structured Markdown / JSON",
    visual: "Expressive editorial with generous typography",
    tags: ["Portfolio", "Case studies", "Contact", "Creator", "Landing page", "Showcase work", "Lead generation", "Creators", "Freelancers", "Expressive", "Editorial", "Case-study filtering"],
    features: ["Curated project grid with clear role and outcome", "Case-study detail structure", "Filter by service or discipline", "About and working process", "Availability and service scope", "Accessible enquiry form"],
    sections: ["Personal positioning", "Selected work", "Case-study detail", "Services and process", "About and credibility", "Enquiry"],
    conversionPath: "Referral or portfolio search → relevant case study → service fit → enquiry",
    risks: ["Obtain permission for client work and imagery", "Never invent clients or outcomes", "Keep contact route and availability current"],
    variables: ["Discipline and ideal client", "Three strongest projects", "Actual role and measurable outcomes", "Services, rate model and availability"],
    preview: "portfolio",
    accent: "sand",
    added: 5,
    featured: 4
  },
  {
    id: "local-booking",
    title: "Local service booking site",
    category: "Local",
    description: "A service website that answers practical buyer questions before asking for a booking.",
    audience: "Local service businesses and appointment-led operators",
    goal: "Collect qualified booking requests with enough context to follow up",
    revenue: "Booking / service fee",
    complexity: "Medium",
    stack: "Vite + TypeScript · Calendar integration adapter",
    visual: "Approachable, human and location-aware",
    tags: ["Booking", "Local SEO", "Service menu", "Lead capture", "Landing page", "Book appointments", "Lead generation", "Small businesses", "Warm", "Filterable content"],
    features: ["Service menu and starting prices", "Location and service-area information", "Availability request form", "Preparation and cancellation details", "FAQ built around customer questions", "Local search metadata and structured data"],
    sections: ["Service promise and area", "Services and price guide", "How booking works", "Why choose this provider", "FAQs and policies", "Booking request"],
    conversionPath: "Local search → service and area fit → price / trust → availability request → confirmed booking",
    risks: ["A request is not a confirmed reservation", "Never display unverified availability", "Make service area, fees and cancellation policy visible"],
    variables: ["Service category and real location", "Service radius and opening hours", "Price rules and required booking details", "Calendar or CRM integration"],
    preview: "local",
    accent: "sage",
    added: 4,
    featured: 5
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
    tags: ["KPI","Filters","Data tables","Dashboard","Admin panel","Monitor operations","Operations teams","Minimal","Data visualization","Filterable content"],
    features: ["Service-health overview with availability, p95 latency and request-volume metrics","Time-range selector that updates KPI values and traffic trends","Service status and recent activity panels","Searchable incident queue with severity and status filters","Incident detail drawer with timeline and local acknowledgement state","CSV export for performance, incident and activity data","Command palette, dark theme and responsive navigation"],
    sections: ["Operations overview","Performance trends","Service health","Incident queue and detail","Activity timeline","Reports and metric definitions","Workspace settings"],
    conversionPath: "Authenticated workspace → inspect health → identify incident → review impact and owner → acknowledge or export",
    risks: ["All records and metrics are deterministic fictional sample data","Metric formulas, aggregation windows and time zones must be agreed before production","Authentication, tenant isolation, RBAC, audit and alert routing must be server-enforced"],
    variables: ["Telemetry sources and refresh cadence","SLO/SLI definitions, alert thresholds and comparison windows","Identity provider, tenant model and permission roles","Export policy, audit retention and alert ownership"],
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
    demoWalkthrough: ["Review the KPI cards, traffic chart and service-health panel in Overview.","Change the period selector and inspect how the sample KPI and chart values update.","Search or filter the incident queue, open a record and review its impact and timeline.","Acknowledge an incident, switch theme, use Ctrl/Cmd+K and export a report to CSV."],
    technicalBoundaries: ["Metrics, service records, incidents and activity are deterministic data bundled in app.js; there is no telemetry adapter.","Acknowledgement and theme state exist only in the browser session; no API, database or audit log is connected.","No authentication, RBAC, tenant isolation, alert delivery or server-side authorization is implemented.","CSV exports contain only sample data and are not access-controlled."],
    troubleshooting: ["If a filter returns no rows, clear the search and reset severity/status to All.","If a KPI does not reflect a selected period, confirm the range selector change event and the ranges data map in app.js.","Before connecting real systems, define units, aggregation windows, timezone, freshness, tenant scope and server-side permissions."]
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
    tags: ["AI product", "Interactive demo", "Waitlist", "Launch", "Landing page", "Interactive product", "Product launch", "Explain a workflow", "Join a waitlist", "Startup founders", "Product marketers", "Product-led"],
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
    tags: ["Documentation", "Search", "Guides", "Knowledge base", "Documentation hub", "Publish documentation", "Developers", "Minimal", "Technical"],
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
    tags: ["JSON", "Local processing", "Developer utility", "Privacy", "Inspect JSON", "Developers", "Minimal", "Technical", "Responsive editor"],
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
    demoWalkthrough: ["Load the sample to see a nested object with arrays and scalar values.","Run Format and inspect indentation and preserved data structure.","Run Minify to remove insignificant whitespace without changing JSON values.","Paste malformed JSON and use parser feedback to locate a syntax error, then copy a valid result."],
    technicalBoundaries: ["Validation uses JSON.parse: it checks JSON grammar, not JSON Schema constraints, business rules or API contract compatibility.","Input is processed in the current browser page; there is no upload endpoint, server-side storage or saved history.","Very large documents are limited by browser memory and device performance; no streaming parser or worker-based processing is included."],
    troubleshooting: ["A trailing comma, single-quoted string or comment is not valid JSON; use double quotes and remove comments/trailing commas.","If a payload is too large or the tab becomes unresponsive, reduce the document or use a local editor with streaming support.","A syntactically valid document can still fail an API contract; run the target JSON Schema or API validation separately."],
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
    tags: ["Developer tool", "Product tour", "Docs", "Pricing", "Changelog", "Webhook", "Developer tool site", "Product launch", "Explain a workflow", "Publish documentation", "Test webhooks", "Developers", "Startup founders", "Technical", "Interactive demo", "Live event simulation", "Pricing toggle"],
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
    demoWalkthrough: ["Choose a sample event type in the event inspector; the payload panel updates to the selected fixture.","Inspect the event body and metadata, then use replay to see a browser-local status/attempt transition.","Switch between Node.js, Python and cURL examples and copy the language-specific request snippet.","Open Quickstart, Pricing and Changelog to review the intended product education and conversion path."],
    technicalBoundaries: ["The event inspector and replay are client-side simulations; no webhook is received, transmitted, persisted, signed or retried.","Code snippets are illustrative integration examples, not a shipped SDK or tested production API; replace endpoint, authentication and payload contracts.","Pricing, changelog and product claims are sample content. No accounts, billing, event retention, alerting or security controls are included."],
    troubleshooting: ["If the sample event does not change, reload the page and confirm JavaScript is enabled; the demo has no server state to recover.","A copied cURL example is a template: replace the example URL, headers and payload with the real receiver contract.","Do not expose signing secrets in browser code. Verify webhook signatures and enforce replay protection on a trusted server."],
  },
  {
    id:"micro-saas-marketing-kit",title:"Micro-SaaS Marketing Kit",category:"SaaS",
    description:"A product-led multi-page SaaS site with a believable workflow demo, clear sample pricing, onboarding and trust pages.",
    audience:"Micro-SaaS founders, indie hackers and small product teams",
    goal:"Help qualified visitors understand the product, assess plan fit and take a meaningful next step",
    revenue:"Illustrative subscription tiers; sample prices only and no checkout",complexity:"Medium",
    stack:"Static HTML, CSS and browser-native JavaScript",
    visual:"Calm product-led editorial with forest green, warm neutrals, restrained lime and a credible product workspace",
    tags:["SaaS", "Product tour", "Pricing", "Docs", "Onboarding", "Privacy", "SaaS product site", "Product launch", "Explain a workflow", "Improve onboarding", "Startup founders", "Product marketers", "Editorial", "Product-led", "Interactive demo", "Pricing toggle"],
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
    demoWalkthrough: ["Explore the dashboard preview and select a feedback theme to update the contextual sample state.","Change the priority control to see how the local workflow communicates triage decisions.","Open Pricing and switch the billing interval; treat displayed amounts and plan limits as placeholders.","Read Quickstart, Changelog and Privacy to identify the content a real SaaS launch must substantiate."],
    technicalBoundaries: ["The dashboard and feedback workflow use illustrative browser-side data; they do not collect, store or route customer feedback.","Pricing is sample content and does not create a subscription, checkout session, entitlement or invoice.","The privacy page is an information-architecture scaffold, not a legal notice or evidence of deployed privacy controls."],
    troubleshooting: ["If workflow state resets after refresh, that is expected: the demo does not persist data or use an account.","If prices change when switching billing interval, remember they are illustrative only and must be replaced with approved commercial terms.","Before collecting feedback, document data categories, lawful basis, processors, retention, deletion, access controls and the actual submission endpoint."],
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
    tags:["Lead capture", "Portfolio", "Pricing", "Service business", "Case studies", "Contact", "Agency site", "Lead generation", "Showcase work", "Small businesses", "Freelancers", "Editorial", "Case-study filtering"],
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
    demoWalkthrough: ["Filter the concept-work grid by discipline to see how a portfolio helps buyers find relevant examples.","Choose a sample service package and inspect how scope and price context support qualification.","Review the five-stage process and each stage output before adapting the delivery model.","Submit the enquiry form with missing and complete fields to see local validation; no message is sent."],
    technicalBoundaries: ["Portfolio projects, testimonials, credentials, studio identity and package fees are fictional examples, not client evidence or offers.","The enquiry form performs browser-side validation only; it does not transmit, store or email submissions.","No CRM, scheduling, payment, analytics, spam protection or server-side validation is included."],
    troubleshooting: ["If an enquiry appears accepted in the browser, it is only local feedback; verify a real endpoint and delivery confirmation before promising contact.","If case-study filters show no results, clear the selected filter and confirm work items have matching category metadata.","Before launch, define service scope, exclusions, acceptance criteria, revision limits, change control, timeline assumptions and payment terms."],
  }
];

export const categories = ["All", ...new Set(blueprints.map(item => item.category))];

export const quickTags = [
  "Lead capture", "Product tour", "Commerce", "Developer tool",
  "Portfolio", "Booking", "Dashboard", "Waitlist",
  "Knowledge base", "JSON", "Privacy", "Local processing"
];

export const taxonomyGroups = [
 {id:"type",label:"Type",hint:"What are you building?",tags:["Landing page","Online store","Dashboard","Developer utility","Developer tool site","Documentation hub","SaaS product site","Agency site","Interactive product"]},
 {id:"use-case",label:"Use case",hint:"What should it help people do?",tags:["Lead generation","Sell online","Book appointments","Showcase work","Monitor operations","Product launch","Explain a workflow","Publish documentation","Join a waitlist","Inspect JSON","Test webhooks","Improve onboarding"]},
 {id:"audience",label:"Audience",hint:"Who is it for?",tags:["Startup founders","Developers","Small businesses","Creators","Operations teams","Product marketers","Freelancers"]},
 {id:"style",label:"Style",hint:"What should it feel like?",tags:["Editorial","Minimal","Technical","Warm","Expressive","Product-led"]},
 {id:"interaction",label:"Interaction",hint:"What does the experience include?",tags:["Product tour","Interactive demo","Filterable content","Data visualization","Local processing","Case-study filtering","Responsive editor","Live event simulation","Pricing toggle"]}
];



export function filterBlueprints(items, { query = "", category = "All", sort = "featured", tags = [], evidence = "All" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const result = items.filter(item => {
    const categoryMatch = category === "All" || item.category === category;
    const tagsMatch = tags.every(tag => item.tags.includes(tag));
    const evidenceMatch = evidence === "All" || (item.evidenceLevel || "concept") === evidence;
    const haystack = [item.title, item.description, item.audience, item.goal, item.revenue, item.category, item.stack, item.visual, ...item.tags, ...item.features].join(" ").toLowerCase();
    return categoryMatch && tagsMatch && evidenceMatch && (!normalizedQuery || haystack.includes(normalizedQuery));
  });
  if (sort === "relevance" && normalizedQuery) {
    const score = item => {
      const title = item.title.toLowerCase();
      const categoryText = item.category.toLowerCase();
      const tagsText = item.tags.join(" ").toLowerCase();
      const audience = item.audience.toLowerCase();
      const goal = item.goal.toLowerCase();
      const description = item.description.toLowerCase();
      const features = item.features.join(" ").toLowerCase();
      return (title === normalizedQuery ? 1000 : 0)
        + (title.startsWith(normalizedQuery) ? 600 : 0)
        + (title.includes(normalizedQuery) ? 400 : 0)
        + (categoryText.includes(normalizedQuery) ? 260 : 0)
        + (tagsText.includes(normalizedQuery) ? 220 : 0)
        + (audience.includes(normalizedQuery) ? 180 : 0)
        + (goal.includes(normalizedQuery) ? 160 : 0)
        + (description.includes(normalizedQuery) ? 120 : 0)
        + (features.includes(normalizedQuery) ? 90 : 0);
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
  const features = clean(input.features) || "Recommend the smallest useful feature set for the primary goal; do not add decorative features without a user need.";
  return `# Website build brief: ${brand}\n\nCreate an original, commercially thoughtful ${clean(input.type)} for ${clean(input.audience)}.\n\n## Business outcome\n- Primary conversion: ${clean(input.goal)}.\n- Revenue model: ${clean(input.revenue)}.\n- Brand: ${brand}.\n\n## Design direction\n${clean(input.style)}. Build a consistent design system with reusable color, typography, spacing, border, component and motion tokens. Do not imitate an existing brand or copy a reference site's assets.\n\n## Technical direction\nPreferred stack: ${clean(input.stack)}. Choose the simplest maintainable architecture that satisfies the brief. Separate content and configuration from UI, isolate external APIs behind adapters, and document setup and deployment.\n\n## Required features and constraints\n${features}\n\n## Conversion and trust\nMap the visitor journey from entry to the primary action. Make pricing, limits, privacy, policies and important product constraints explicit. Do not invent testimonials, clients, usage numbers or proof.\n\n## Acceptance criteria\n1. Clean install and repeatable production build.\n2. Responsive layouts at desktop, tablet and phone widths.\n3. Every visible control works and has keyboard-accessible states.\n4. Helpful loading, empty, validation and error states.\n5. Semantic HTML, labels, focus, sufficient contrast and reduced-motion support.\n6. Search metadata, crawlable copy, sitemap and performance checks.\n7. Dependency and asset licence inventory; document external data flows.\n8. Report automated results separately from manual review and real-user evidence.\n\nDeliver: a concise architecture note, a page/section map, a reusable design system, implementation code, automated tests and a release checklist. State any assumptions before implementing.`;
}
