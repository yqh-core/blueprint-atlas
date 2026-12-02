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
    tags: ["Pricing", "Product tour", "Lead capture", "SaaS"],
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
    title: "Focused commerce storefront",
    category: "Commerce",
    description: "A product-led shop for a small catalogue, with clear choices and a believable checkout journey.",
    audience: "Independent brands and direct-to-consumer operators",
    goal: "Help a shopper choose a product and complete a purchase",
    revenue: "One-time purchase / bundles",
    complexity: "Medium",
    stack: "Vite + TypeScript · Product data as JSON · Payment adapter later",
    visual: "Warm material-led editorial",
    tags: ["Product detail", "Variants", "Cart", "Commerce"],
    features: ["Category and collection navigation", "Variant and quantity selectors", "Product detail with honest specifications", "Cart drawer with quantity updates", "Shipping and returns information", "Checkout handoff boundary"],
    sections: ["Collection hero", "Featured product grid", "Product detail", "Materials / specifications", "Shipping and returns", "Cart and checkout handoff"],
    conversionPath: "Product discovery → detail and proof → variant selection → cart → secure checkout",
    risks: ["Do not collect card details in a static demo", "Display stock and shipping only when connected to a source of truth", "Keep tax, delivery and return terms explicit"],
    variables: ["Catalogue size and product variants", "Price, currency and stock source", "Shipping regions and return policy", "Checkout provider and analytics events"],
    preview: "commerce",
    accent: "sage",
    added: 7,
    featured: 2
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
    tags: ["Docs", "Code sample", "Install", "Developer tool"],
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
    tags: ["Portfolio", "Case studies", "Contact", "Creator"],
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
    tags: ["Booking", "Local SEO", "Service menu", "Lead capture"],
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
    title: "Operations analytics dashboard",
    category: "Dashboard",
    description: "A decision-oriented workspace that makes status, exceptions and next actions easier to see.",
    audience: "Operations, engineering and team leads",
    goal: "Help an operator spot a meaningful change and take the next action",
    revenue: "B2B subscription / team licence",
    complexity: "High",
    stack: "React + TypeScript · Chart library only when needed · API adapter",
    visual: "Calm analytical workspace, dense but legible",
    tags: ["KPI", "Filters", "Data tables", "Dashboard"],
    features: ["Time-range and segment filters", "KPI cards with definitions", "Trend and breakdown visualizations", "Sortable and searchable tables", "Empty, loading and error states", "Export and permission boundaries"],
    sections: ["Overview and alerts", "Trend analysis", "Breakdowns", "Records table", "Saved filters", "Settings and data health"],
    conversionPath: "Login → overview → detect exception → drill down → assign or export action",
    risks: ["Never present sample data as production data", "Define metric formulas and time zones", "Handle permissions and sensitive fields at the data layer"],
    variables: ["Data sources and refresh cadence", "Metric definitions and alert thresholds", "User roles and permissions", "Required exports and audit trail"],
    preview: "dashboard",
    accent: "blue",
    added: 3,
    featured: 6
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
    tags: ["AI product", "Interactive demo", "Waitlist", "Launch"],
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
    tags: ["Documentation", "Search", "Guides", "Knowledge base"],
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
    tags: ["JSON", "Local processing", "Developer utility", "Privacy"],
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
    evidenceLabel: "Automated verified",
    evidenceNote: "The standalone source package and Chromium acceptance suite pass in GitHub Actions. Human visual review and real-user evidence remain pending.",
    demoUrl: "/blueprints/json-workbench/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/json-workbench",
    licenseNote: "No commercial license is granted yet; see the package LICENSE.md before redistribution or paid use."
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
    tags: ["Developer tool", "Product tour", "Docs", "Pricing", "Changelog", "Webhook"],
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
    evidenceLabel: "Automated verified",
    evidenceNote: "Four-page package passed dedicated Chromium acceptance and full-site regression. Human visual review and real-user evidence remain pending.",
    demoUrl: "/blueprints/devtool-launch-kit/",
    sourceUrl: "https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/devtool-launch-kit",
    licenseNote: "No commercial redistribution license is granted yet; sample brand, pricing and release notes must be replaced."
  },
  {
    id:"micro-saas-marketing-kit",title:"Micro-SaaS Marketing Kit",category:"SaaS",
    description:"A product-led multi-page SaaS site with a believable workflow demo, clear sample pricing, onboarding and trust pages.",
    audience:"Micro-SaaS founders, indie hackers and small product teams",
    goal:"Help qualified visitors understand the product, assess plan fit and take a meaningful next step",
    revenue:"Illustrative subscription tiers; sample prices only and no checkout",complexity:"Medium",
    stack:"Static HTML, CSS and browser-native JavaScript",
    visual:"Calm product-led editorial with forest green, warm neutrals, restrained lime and a credible product workspace",
    tags:["SaaS","Product tour","Pricing","Docs","Onboarding","Privacy"],
    features:["Outcome-led hero with in-product dashboard preview","Interactive feedback-theme workflow and supporting sample context","Priority state with local-only simulation boundary","Three-tier pricing with monthly/annual toggle","Quickstart, changelog and privacy/data-handling pages","Responsive navigation and accessible interaction states"],
    sections:["Buyer problem and product promise","In-product dashboard preview","Capture / understand / decide workflow","Interactive product demo","How it works","Pricing and FAQ","Quickstart, changelog and privacy"],
    conversionPath:"Problem-led discovery → product workflow preview → trust → plan comparison → signup action",
    risks:["SignalDesk and all feedback examples are fictional","Workflow is a browser-side demonstration, not a live platform","Sample prices and plan limits are not validated offers","Privacy page is a scaffold, not legal advice"],
    variables:["Primary buyer and recurring problem","Real product workflow and integrations","Verified customer evidence and publication permission","Value metric, plan limits and billing terms","Data categories, processors, retention and deletion policy"],
    preview:"micro",accent:"sage",added:11,featured:0,evidenceLevel:"automated-verified",evidenceLabel:"Automated verified",
    evidenceNote:"Five-page package includes dedicated Chromium acceptance and full-site regression; final evidence is tied to the current PR head. Human review and real-user evidence remain separate.",
    demoUrl:"/blueprints/micro-saas-marketing-kit/",sourceUrl:"https://github.com/yqh-core/blueprint-atlas/tree/main/blueprints/micro-saas-marketing-kit",
    licenseNote:"No commercial redistribution licence is granted yet; replace the fictional product and review package rights before resale."
  }
];

export const categories = ["All", ...new Set(blueprints.map(item => item.category))];

export const quickTags = [
  "Lead capture", "Product tour", "Commerce", "Developer tool",
  "Portfolio", "Booking", "Dashboard", "Waitlist",
  "Knowledge base", "JSON", "Privacy", "Local processing"
];

export function filterBlueprints(items, { query = "", category = "All", sort = "featured", tags = [], evidence = "All" } = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const result = items.filter(item => {
    const categoryMatch = category === "All" || item.category === category;
    const tagsMatch = tags.every(tag => item.tags.includes(tag));
    const evidenceMatch = evidence === "All" || (item.evidenceLevel || "concept") === evidence;
    const haystack = [item.title, item.description, item.audience, item.goal, item.revenue, item.category, item.stack, item.visual, item.complexity, ...item.tags, ...item.features].join(" ").toLowerCase();
    return categoryMatch && tagsMatch && evidenceMatch && (!normalizedQuery || haystack.includes(normalizedQuery));
  });
  if (sort === "alpha") result.sort((a, b) => a.title.localeCompare(b.title));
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
