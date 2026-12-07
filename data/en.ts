import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  locale: "en_US",
  meta: {
    title: "Tobías Pazos · Custom software",
    description:
      "Custom software for businesses that still run on spreadsheets, WhatsApp and manual work: management panels, iPhone and Android apps, automations and CRMs. Freelance developer based in Argentina.",
  },
  ui: {
    skip: "Skip to content",
    nav: { services: "Services", work: "Work", process: "How I work", other: "Other work", skills: "Skills", about: "About", contact: "Contact" },
    cta: "Tell me about your project",
    ctaSubject: "New project",
    switchLang: "Español",
    themeToLight: "Switch to light theme",
    themeToDark: "Switch to dark theme",
    downloadCv: "Download CV",
    sheet: "Sheet",
    role: "Role",
    period: "Period",
    status: "Status",
    links: "Links",
    readCase: "Read the full case",
    solution: "The solution",
    result: "The result",
    backToWork: "Back to work",
    problem: "Problem",
    myRole: "My role",
    workOn: "What I worked on",
    decisions: "Key decisions",
    tradeoffs: "Trade-offs",
    stack: "Stack",
    flow: "How data moves",
    newTab: "opens in a new tab",
    workIntro:
      "Six real cases: the problem each business had, the solution I built and what changed. Each one has its own page with the technical detail.",
    otherIntro: "Products and client sites, built and delivered.",
  },
  hero: {
    role: "Custom software · Full-stack & mobile",
    headline: "Custom software for businesses that still run on spreadsheets, WhatsApp and manual work.",
    lede:
      "I listen to how your team works, find where time or information gets lost, and build the fix: a management panel, an app or an automation. From the first call until your team uses it every day.",
    meta: [
      { label: "Based in", value: "Argentina (UTC−3)" },
      { label: "English", value: "C1 · Cambridge CAE" },
      { label: "Availability", value: "Open to new projects" },
    ],
    stats: [
      { value: "10+", label: "businesses: construction, education, fintech, manufacturing, real estate" },
      { value: "5", label: "systems in production, used every day" },
      { value: "3", label: "mobile apps for iPhone and Android" },
      { value: "2024", label: "working directly with business owners" },
    ],
  },
  services: {
    title: "Problems I solve",
    intro: "Tell me what's slowing you down. These are the situations I see most, and what I build for each one.",
    items: [
      {
        title: "“Everything lives in spreadsheets and nobody knows which one is current”",
        body: "A custom management panel with roles and permissions that replaces the spreadsheets and keeps a record of every change.",
      },
      {
        title: "“We handle everything by hand on WhatsApp”",
        body: "Automated campaigns and replies on the official WhatsApp API, a shared inbox for the team and a sales CRM.",
      },
      {
        title: "“Our system is old and nobody dares to touch it”",
        body: "I move it to the web without stopping the business, connecting to the databases you already have, even ones that can't be changed.",
      },
      {
        title: "“Our team works in the field”",
        body: "iPhone and Android apps (native or Expo), published in the stores under your company's accounts.",
      },
      {
        title: "“We want to sell our software to other companies”",
        body: "Multi-company platforms with subscriptions, recurring payments and a panel to manage customers.",
      },
      {
        title: "“We need an online presence we can update ourselves”",
        body: "Fast, self-managed sites and catalogs, plus maintenance and hosting with a monthly plan of hours.",
      },
    ],
  },
  process: {
    title: "How I work",
    intro: "Clear stages, fixed prices and nothing locked in on my side.",
    steps: [
      {
        title: "Understand the problem",
        body: "I talk to the people doing the work, see where time or information gets lost, and we agree on what to solve first, with a fixed price per stage.",
      },
      {
        title: "Delivery in stages",
        body: "Usable software every few weeks and a weekly check-in. You pay per approved stage.",
      },
      {
        title: "Quality you can check",
        body: "Automated tests, continuous integration and security checks on every change, plus backups that have been restored.",
      },
      {
        title: "Your code, your accounts",
        body: "Code, databases, servers and store accounts in your company's name from day one.",
      },
    ],
  },
  projects: [
    {
      slug: "sheltr",
      title: "Sheltr",
      kind: "Construction and finance SaaS for architecture studios",
      context: "Sheltr · construction-tech · Buenos Aires",
      oneLiner:
        "I joined the platform while it was already running. I found the day-to-day problems of the job site (budgets, purchasing, contractors, cash) and solved them end to end, from the data model to the screen.",
      brief: {
        problem: "An architecture studio ran its construction projects on spreadsheets and WhatsApp groups. The job site and the money lived in different places, and every number got distorted by mixing pesos and dollars.",
        result: "Budget vs actual per project, purchasing and studio finances in one place, with contractors logging expenses from WhatsApp.",
      },
      role: "Full-stack developer on a product already in production. Author of 82% of the project's commits in a team of five.",
      period: "Apr 2026 – Dec 2026",
      status: { label: "In production", live: true },
      metrics: [
        { value: "93", label: "screens" },
        { value: "273", label: "API endpoints" },
        { value: "191", label: "tables with row-level security" },
        { value: "47", label: "scheduled jobs" },
      ],
      stack: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Supabase / Postgres",
        "pgvector",
        "Vercel AI SDK",
        "Claude",
        "WhatsApp Business",
        "Capacitor",
        "Sentry",
      ],
      shots: [
        {
          src: "/work/sheltr-budget.jpg",
          alt: "Budget vs actual for a demo project: budgeted, paid, remaining and overrun per line item, with contractors (demo data)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-project.jpg",
          alt: "Project summary: client balance, progress against time, cost per m² with projection, urgent tasks and active milestones (demo data)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-forecast.jpg",
          alt: "Projected final cost: inflation scenarios and a breakdown from budget to projected close (demo data)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-purchases.jpg",
          alt: "Purchases: requests per project and line item with quantities, due dates, amounts in ARS and USD and status (demo data)",
          frame: "browser",
          width: 1600,
          height: 1000,
        },
        {
          src: "/work/sheltr-budget-mobile.jpg",
          alt: "Budget vs actual on a phone (demo data)",
          frame: "phone",
          width: 508,
          height: 1100,
        },
      ],
      links: [{ label: "sheltrhousing.com", href: "https://www.sheltrhousing.com" }],
      detail: {
        problem:
          "An architecture and construction-management studio ran its projects across dozens of spreadsheets and WhatsApp threads, with the job site and the money living in separate places, and every financial number distorted by mixing pesos and dollars in a high-inflation economy. Three very different users needed one shared source of truth: project managers and architects on desktop, contractors over WhatsApp from the field, and clients checking a clean financial summary.",
        role:
          "I joined a platform that was already in production, from April to December 2026. My job was to find the day-to-day problems of the job site that the product didn't solve yet and solve them end to end, from the data model to what the user sees. I wrote 82% of the project's commits in a team of five and took part in the architecture decisions.",
        workOn: [
          {
            title: "Budgets, purchasing and real costs.",
            body: "Quotes, budgets per line item, purchase orders, inventory, petty cash, fees and budget-vs-actual tracking per project. Real purchase prices flow back into the price catalog, so each new quote starts from what things actually cost.",
          },
          {
            title: "Trustworthy financials in two currencies.",
            body: "Every transaction stores its historical exchange rate, which keeps reporting honest when pesos and dollars move every week: studio ledger, cashflow forecast, inter-project loans and client account statements.",
          },
          {
            title: "Multi-company by design.",
            body: "Each studio is an organization isolated at the database level with row-level security on 191 tables, six hierarchical roles, and automated checks that reject any list query without an explicit organization filter.",
          },
          {
            title: "WhatsApp as a full interface.",
            body: "Contractors and suppliers report expenses, approvals, documents and payments from the field. The bot asks a human to choose when a match is ambiguous, supports undo, and has watchdog and recovery jobs.",
          },
          {
            title: "AI inside the product.",
            body: "A copilot with a model router across Claude models, guardrails, PII redaction, quotas and usage auditing, plus embeddings for suppliers, anomaly detection and delay prediction.",
          },
          {
            title: "Guardrails on every commit.",
            body: "More than 20 automated gates for security, performance and correctness: file-signature checks on uploads, constant-time cron auth, CSV-injection escaping, fetch timeouts and rate limits.",
          },
        ],
      },
    },
    {
      slug: "school-platform",
      title: "Academic & Billing Platform",
      kind: "Admin web panel plus an iOS and Android app for an English institute",
      context: "Private English institute with online classes · Argentina",
      oneLiner:
        "An admin web panel and one app for families, students and teachers, with a fee engine that follows the institute's own rules.",
      brief: {
        problem: "Enrolment, attendance, grades, fees and payroll lived in spreadsheets, WhatsApp and email. Records got lost, and families didn't know what they owed or why.",
        result: "Every family sees its fee and why it has that amount, teachers take attendance on their phone, and payroll calculates itself.",
      },
      role: "Sole developer: product, backend, web, mobile app and infrastructure.",
      period: "Jul 2026 – Nov 2026",
      status: { label: "Web in production · apps in store review", live: true },
      metrics: [
        { value: "~2,260", label: "automated test cases" },
        { value: "156", label: "API endpoints" },
        { value: "~46", label: "mobile screens" },
        { value: "49", label: "data models" },
      ],
      stack: [
        "Next.js 16",
        "Expo / React Native",
        "TypeScript",
        "PostgreSQL",
        "Prisma",
        "Zod",
        "Railway",
        "Cloudflare R2",
        "Expo Push",
        "Playwright",
      ],
      shots: [
        {
          src: "/work/school-payments.jpg",
          alt: "Family app, payments by month: pending, paid and partial fees for each child",
          frame: "phone",
          width: 506,
          height: 1100,
        },
        {
          src: "/work/school-fee.jpg",
          alt: "Fee detail: sibling discount, a partial bank-transfer payment and the remaining balance",
          frame: "phone",
          width: 506,
          height: 1100,
        },
      ],
      privateNote: "Internal system · demo data in the screenshots",
      detail: {
        problem:
          "The institute ran enrolment, attendance, grades, monthly fees and teacher payroll across spreadsheets and WhatsApp. The fee rules were complex (sibling discounts, mid-month starts, credit for absences notified in advance) and lived in one Excel file and one person's head. Families had no way to see what they owed or why, and teachers' pay was worked out by hand every month.",
        role:
          "Sole developer over four and a half months: product decisions, data model, API, admin panel, mobile app, migration of the school's real data (200+ students, 270 guardians, 39 teachers), infrastructure and App Store and Google Play submissions.",
        decisions: [
          {
            title: "One contract for web, API and mobile.",
            body: "Zod schemas in a shared package are the single source of truth for the API, the admin forms and the mobile app, so a field can't mean one thing on the web and another on the phone.",
          },
          {
            title: "A fee engine you can audit.",
            body: "Fees are calculated deterministically and every fee shows why it has that amount. An evaluation suite reproduces the school's original spreadsheet month by month before any change ships.",
          },
          {
            title: "Receipts instead of a payment gateway.",
            body: "Families pay by bank transfer, as they already did, and upload the receipt. Approving it creates the payment, and any overpayment becomes credit automatically.",
          },
          {
            title: "One app, four roles.",
            body: "Families, adult students, teachers and staff share one app with role-based tabs and Face ID login. The same token-based auth serves cookies on the web and bearer tokens on mobile.",
          },
          {
            title: "Sync that is safe to re-run.",
            body: "A daily Google Sheets to database sync and an hourly enrolment-form import, both idempotent, matching new students to existing guardians and siblings.",
          },
          {
            title: "Backups that have actually been restored.",
            body: "Encrypted daily backups to object storage, a restore rehearsed against a local copy, and scheduled jobs for fee reminders, missing-attendance alerts and national holidays.",
          },
        ],
        tradeoffs: [
          {
            title: "No card payments yet.",
            body: "Transfer plus receipt matches how families already pay and avoids gateway fees. A payment gateway can be added later without changing the fee engine.",
          },
          {
            title: "Own auth instead of a hosted provider.",
            body: "Full control over web and mobile tokens and roles, at the cost of owning security code, which is covered by unit and end-to-end tests.",
          },
        ],
      },
    },
    {
      slug: "vayra",
      title: "Vayra",
      kind: "Native iPhone app that turns saved travel videos into a shared trip plan",
      context: "Own product · iOS",
      oneLiner:
        "An iPhone app: share a video and it finds every place mentioned, puts it on a map and builds the itinerary with bookings and shared expenses.",
      brief: {
        problem: "People save hundreds of travel videos and never look at them again. The actual plan ends up scattered across notes and group chats.",
        result: "97.6% accuracy finding places in real links. Currently in beta on TestFlight.",
      },
      role: "Own product: design, iOS app, backend and AI pipeline.",
      period: "Sep 2026 – present",
      status: { label: "Beta on TestFlight", live: false },
      metrics: [
        { value: "97.6%", label: "place-extraction accuracy on real links" },
        { value: "~46k", label: "lines of Swift" },
        { value: "11", label: "edge functions" },
        { value: "~2,250", label: "localized strings, EN/ES" },
      ],
      stack: [
        "Swift 6",
        "SwiftUI",
        "SwiftData",
        "MapKit",
        "WidgetKit",
        "Vision · Speech",
        "Foundation Models",
        "Supabase",
        "Claude",
        "APNs",
      ],
      shots: [
        {
          src: "/work/vayra-trip.jpg",
          alt: "A trip screen: place voting, pending items, finances and an itinerary by city",
          frame: "phone",
          width: 506,
          height: 1100,
        },
        {
          src: "/work/vayra-map.jpg",
          alt: "Map of Lisbon with saved places grouped by category",
          frame: "phone",
          width: 506,
          height: 1100,
        },
        {
          src: "/work/vayra-balances.jpg",
          alt: "Trip finances: total spent and who owes whom among friends",
          frame: "phone",
          width: 506,
          height: 1100,
        },
      ],
      links: [{ label: "getvayra.com", href: "https://getvayra.com" }],
      detail: {
        problem:
          "People save hundreds of travel videos and never look at them again. One video can mention ten places, links die, and the actual plan ends up scattered across notes apps and group chats.",
        role: "My own product, built solo: product and interaction design, the iOS app with its share extension and widget, the Supabase backend and the AI extraction pipeline.",
        decisions: [
          {
            title: "Several signals, not one.",
            body: "The caption, OCR on exact video frames, on-device speech recognition and an LLM extraction step, then MapKit geocoding and a second pass with web search. Accuracy went from 83% to 97.6% on a benchmark of real links.",
          },
          {
            title: "On-device first.",
            body: "Apple's on-device Foundation Models handle extraction when they can. Claude is the fallback for hard cases, so most saves cost nothing and keep data on the phone.",
          },
          {
            title: "Offline-first sync.",
            body: "SwiftData on the device and Supabase over plain REST, with one store shared through an App Group by the app, the share extension and the widget. Saving from TikTok takes about a second.",
          },
          {
            title: "No login screen.",
            body: "Accounts start anonymous. Sign in with Apple, Google or an email code is only asked for when someone shares a trip or syncs a second device.",
          },
          {
            title: "Security checked on the server.",
            body: "App Attest is enforced by the backend, row-level security is audited, and account deletion revokes the Apple token and cleans up storage.",
          },
          {
            title: "AI costs under control.",
            body: "Results are cached across users and each user has a monthly limit. Cost per trip is measured, not guessed.",
          },
        ],
        tradeoffs: [
          {
            title: "No backend SDK.",
            body: "Talking to Supabase over REST keeps the app small and the sync fully under my control, at the cost of writing more plumbing.",
          },
          {
            title: "iPhone first.",
            body: "The share-extension experience is the product, so I focused on one platform to get it right before building for Android.",
          },
        ],
      },
    },
    {
      slug: "credit-origination-fintech",
      title: "WhatsApp Campaign & CRM Platform",
      kind: "WhatsApp and SMS campaigns, shared inbox and sales CRM for a lender",
      context: "Credit-origination fintech · 19,627 contacts across 150+ campaigns",
      oneLiner:
        "Automated multi-step campaigns that stop the moment a person replies, a shared inbox for the team and a sales CRM.",
      brief: {
        problem: "A lender needed to reach thousands of prospects on WhatsApp without doing it by hand, without duplicate messages, and without writing again to people who had already replied.",
        result: "19,627 contacts across 150+ campaigns, with the sales team only handling people who reply.",
      },
      role: "Sole developer, working directly with the owner.",
      period: "Oct 2025 – present",
      status: { label: "In production", live: true },
      metrics: [
        { value: "19,627", label: "contacts reached" },
        { value: "150+", label: "campaigns" },
        { value: "~800", label: "automated test cases" },
        { value: "134", label: "API endpoints" },
      ],
      stack: [
        "TypeScript",
        "Next.js",
        "React",
        "Node",
        "Express",
        "PostgreSQL",
        "Prisma",
        "WhatsApp Cloud API",
        "SMS",
        "Cloudflare R2",
        "Railway",
      ],
      shots: [
        {
          src: "/work/crm-inbox.jpg",
          alt: "Shared inbox: a prospect's WhatsApp conversation with the agent handling it, her campaign and CRM stage (demo data)",
          frame: "browser",
          width: 1600,
          height: 1049,
        },
        {
          src: "/work/crm-board.jpg",
          alt: "Sales CRM board with stages, priorities, notes, next actions and owners (demo data)",
          frame: "browser",
          width: 1600,
          height: 1049,
        },
        {
          src: "/work/crm-stats.jpg",
          alt: "Statistics: response rate, messages sent and received, and the campaign funnel (demo data)",
          frame: "browser",
          width: 1600,
          height: 1049,
        },
        {
          src: "/work/crm-inbox-mobile.jpg",
          alt: "The same conversation on a phone (demo data)",
          frame: "phone",
          width: 508,
          height: 1100,
        },
      ],
      flow: ["Meta webhook", "Gateway", "Backoffice", "Postgres claim-lock", "WhatsApp / SMS"],
      privateNote: "Internal client system · screenshots use demo data",
      detail: {
        problem:
          "A credit-origination business needed to reach and qualify large lists of prospects over WhatsApp. Not broadcast blasts, but sequenced follow-ups (up to five templated steps with configurable delays) that stop the moment a person replies and hand the conversation to a human agent. The contact data came from bureau-style Excel exports with dirty Argentine phone formats, and the same person could not be messaged by two campaigns at once. Never double-send, never message someone who opted out, never keep messaging someone who already answered, and stay reliable across crashes and Meta API failures.",
        role: "Sole full-stack engineer, end to end. I designed the PostgreSQL data model, the WhatsApp gateway, the Next.js backoffice, the state-machine layer, the import pipeline and the deployment, and added SMS campaigns, a shared inbox and a CRM board as the business grew.",
        decisions: [
          {
            title: "Two processes, one clean boundary.",
            body: "A thin, stateless gateway owns everything WhatsApp: it verifies the webhook signature, downloads inbound media to object storage, normalizes Meta's payload and forwards it with an internal token. It never touches the database. All domain logic lives in the backoffice: route handlers, then services, then pure state-machine modules, then the database.",
          },
          {
            title: "A claim-then-verify dispatcher instead of a message queue.",
            body: "Campaign progress is driven by a 60-second ticker. Each due enrollment is claimed with an atomic conditional update (only one worker wins), then re-read and validated once more right before the Meta call, so an automated step never lands on someone who replied in the meantime.",
          },
          {
            title: "Crash recovery baked into the model.",
            body: "Enrollments stuck mid-send by a dead worker are reclaimed after a time threshold. Bulk import jobs killed mid-run are re-adopted on boot through a per-worker lease token and heartbeat, so two replicas can't process the same job.",
          },
          {
            title: "Two-axis retries.",
            body: "Time-based backoff (6h, then 24h, then give up) and phone fallback: when Meta reports a number has no WhatsApp, it retries on the contact's backup phone, only on step one, and every later step stays on the number that worked.",
          },
          {
            title: "Idempotency and optimistic concurrency for the human side.",
            body: "Admin mutations use a Stripe-style idempotency layer (key plus payload hash). Taking over a conversation uses a version column plus a time-limited lock, so two agents can't grab the same lead.",
          },
          {
            title: "Built for the people who use it.",
            body: "Several staff members are older users, so contrast, 44px touch targets and minimum font sizes are checked by automated accessibility tests on every change.",
          },
        ],
        tradeoffs: [
          {
            title: "Polling ticker over a real broker.",
            body: "The volume didn't justify Redis or SQS, and a claim lock in Postgres gives the same at-most-once guarantee with far less to operate. A broker is the upgrade path if volume demands it.",
          },
          {
            title: "Some domain logic stayed in route handlers.",
            body: "Pragmatic for a solo build. The genuinely tricky rules (state transitions, concurrency, resuming sequences) are isolated in pure, tested modules.",
          },
        ],
      },
    },
    {
      slug: "dal-santo",
      title: "Dal Santo Field-Sales System",
      kind: "Web order app for sales reps, with GPS on every order, writing into the factory's legacy database",
      context: "Dal Santo · bicycle manufacturer (Fire Bird, Raleigh, KTM) · client since Dec 2024",
      oneLiner:
        "A mobile web app that requires a GPS location on every order and sends it to the factory's system without modifying it.",
      brief: {
        problem: "Sales reps loaded orders in an old desktop app and were paid travel expenses, but management suspected some were placing orders from home.",
        result: "Every order carries a verified location, and sales keep going even when the factory's system is down.",
      },
      role: "Sole developer, ongoing client. Also built the three brand sites and the direct-to-consumer store.",
      period: "Dec 2024 – present",
      status: { label: "In production", live: true },
      metrics: [
        { value: "100%", label: "of orders with a verified GPS location" },
        { value: "0", label: "changes to the legacy database schema" },
        { value: "Windows → web", label: "desktop app replaced by a phone-first app" },
      ],
      stack: ["TypeScript", "Next.js", "React", "PostgreSQL", "SQL Server", "Zod", "Tailwind", "Coolify", "Docker"],
      flow: ["Rep's phone + GPS", "Postgres outbox", "Sync worker", "Legacy SQL Server"],
      privateNote: "Internal system · not public",
      detail: {
        problem:
          "Dal Santo makes bicycles (Fire Bird, Raleigh and KTM) and sells them wholesale to distributors. Its sales reps visit those distributors and load orders on the spot, using a Windows desktop app that was showing its age. Reps are paid travel expenses, and management suspected that some of them were placing orders from home while still charging for the trips. The company wanted a modern replacement that proves where each order was placed. It also had to write into the factory's existing database without modifying it, and keep working when that database was unavailable.",
        role: "Sole developer, end to end: the data model, the sync layer against the legacy factory database, the field-sales web app, the GPS and anti-fraud rules, and the deployment.",
        decisions: [
          {
            title: "GPS as a server-side business rule.",
            body: "No order is saved without a valid location: the server checks accuracy, freshness and timestamp coherence, and management sees on each order where it was placed. IP-geolocation and VPN signals flag anomalies for review but never block a sale.",
          },
          {
            title: "Durable outbox decoupled from the factory database.",
            body: "Orders are written first to my own PostgreSQL store, marked pending, and a background worker syncs them into the legacy SQL Server. A power cut at the plant no longer stops sales.",
          },
          {
            title: "Integrated into a legacy system I couldn't modify.",
            body: "The original system's owner required the schema to stay untouched, so the sync maps my model onto the exact historical contract of the legacy orders table: one row per item, the legacy ID and date formats, the exact column types.",
          },
          {
            title: "Idempotency without an index on the legacy table.",
            body: "That table has no key to dedupe on, so I embed a client-generated order ID in the record and check for it before inserting, backed by a UNIQUE constraint on my side.",
          },
          {
            title: "Concurrent queue claim.",
            body: "The sync worker claims pending orders with FOR UPDATE SKIP LOCKED and a later run releases anything stuck too long. Built for several workers with no double-send.",
          },
          {
            title: "Device binding with admin approval.",
            body: "A device cookie signed with HMAC-SHA256. A rep's first phone is approved automatically; later devices wait until an admin validates them.",
          },
        ],
        tradeoffs: [
          {
            title: "Two databases instead of one.",
            body: "Running my own Postgres next to the legacy SQL Server adds moving parts, but it's what makes the system resilient to factory outages and gives me my own audit trail.",
          },
          {
            title: "Anti-fraud that flags but never blocks.",
            body: "IP/GPS mismatches and VPN signals are recorded for review instead of rejecting the order, so a false positive never blocks a legitimate sale.",
          },
        ],
      },
    },
    {
      slug: "de-brasi",
      title: "De Brasi Real Estate",
      kind: "Property catalog and admin CMS for a real-estate brokerage",
      context: "Real-estate brokerage · Buenos Aires north zone",
      oneLiner:
        "Its own fast, self-managed catalog, with an admin panel where the team loads properties and reads inquiries on their own.",
      brief: {
        problem: "The brokerage had a slow, dated website and depended on listing portals to show its properties.",
        result: "Live at debrasi.com.ar: the team publishes and updates its properties by itself.",
      },
      role: "Sole developer, about two months to production.",
      period: "Nov 2025 – 2026",
      status: { label: "In production", live: true },
      metrics: [
        { value: "8", label: "property states in the workflow" },
        { value: "USD/ARS", label: "dual currency" },
        { value: "~2", label: "months to production" },
      ],
      stack: ["Next.js", "React", "TypeScript", "PostgreSQL", "Prisma", "Cloudflare R2", "sharp", "Google Places", "Tailwind"],
      shots: [
        {
          src: "/work/debrasi-site.jpg",
          alt: "De Brasi home page: a pool and garden with the headline 'Encontrá tu próximo lugar'",
          frame: "browser",
          width: 1440,
          height: 900,
        },
      ],
      links: [{ label: "debrasi.com.ar", href: "https://debrasi.com.ar" }],
      detail: {
        problem:
          "The brokerage was running an old website, slow and barely functional, and relied on third-party listing portals for most of its traffic. It needed its own fast, self-managed property catalog: a public site buyers could browse and contact through, plus an admin panel where non-technical staff load properties and read inquiries themselves.",
        role: "Sole developer, about two months, in production at debrasi.com.ar. The UI shell was scaffolded with v0; everything below it is mine: the data model, the domain layer, all API routes, authentication, the media pipeline, geocoding, background jobs and the maintenance tooling.",
        decisions: [
          {
            title: "Media as a first-class, decoupled entity.",
            body: "Images, plans and videos live in their own model with an explicit state machine (uploading, ready, orphan, deleting, deleted) and soft deletes, instead of URLs hanging off the property row.",
          },
          {
            title: "Direct-to-storage uploads with a deferred commit.",
            body: "The browser uploads straight to object storage with presigned URLs into a temporary prefix. Only on commit does the server process the file (rotation, WebP variants in several widths, blur placeholder) and promote it to ready. Commits are idempotent.",
          },
          {
            title: "Solving the hard part: orphaned files.",
            body: "An expiry sweep for abandoned uploads, a split delete path, and a reconciliation script that diffs the whole bucket against the database and deletes true orphans, only inside the project's own prefixes and dry-run by default.",
          },
          {
            title: "Geocoding that degrades gracefully.",
            body: "Address entry uses Google Places. If the API fails, the form keeps working and the admin can still type the address.",
          },
        ],
        tradeoffs: [
          {
            title: "Single-admin auth instead of a full user system.",
            body: "The brokerage has one login, so auth is a signed cookie. Database-backed users are the upgrade path if the team grows.",
          },
          {
            title: "Scheduled cleanup instead of a job queue.",
            body: "Storage deletions run on a schedule, which is simpler to operate at this scale.",
          },
        ],
      },
    },
  ],
  otherWork: [
    {
      title: "Dal Santo · bicycle manufacturer",
      items: [
        { name: "Fire Bird", summary: "Brand catalog site: models, specs and where to buy.", href: "https://bicicletasfirebird.com.ar" },
        { name: "Raleigh", summary: "Brand catalog site: models, specs and where to buy.", href: "https://bicicletasraleigh.com.ar" },
        {
          name: "KTM",
          summary: "Started as an e-commerce store; became a catalog when the company kept selling wholesale only.",
          href: "https://ktmbikesargentina.com.ar",
        },
        {
          name: "De Bicicletas",
          summary: "Tienda Nube store to sell the three brands directly to the public. Built, launching soon.",
          note: "Launching soon",
        },
      ],
    },
    {
      title: "Products & platforms",
      items: [
        {
          name: "Rutinas de Bienestar",
          summary: "Wellness platform: checkout, course access and an admin back office with KPIs.",
          href: "https://www.rutinasdebienestar.com.ar/",
        },
        {
          name: "Mood",
          summary: "Modular construction company: catalog with models and floor plans.",
          note: "In development",
        },
      ],
    },
    {
      title: "Client sites",
      items: [
        { name: "Abepol", summary: "Company website.", href: "https://www.abepol.com.ar/" },
        { name: "Agrícola Marcos Paz", summary: "Agriculture company site.", href: "https://www.agricolamp.com/" },
        { name: "Cabinas Rex", summary: "Company website with product catalog.", href: "https://www.cabinasrex.com.ar/" },
        { name: "Dinámica", summary: "Studio website with a managed blog.", href: "https://dinamicastudio.com.ar/" },
        { name: "Buen Puerto", summary: "Design studio website.", href: "https://buenpuertodesign.com.ar/" },
      ],
    },
  ],
  skills: [
    {
      title: "Backend & data",
      skills: ["Node.js", "TypeScript", "PostgreSQL", "Supabase", "Prisma", "SQL Server", "REST APIs", "Background jobs", "Zod"],
    },
    {
      title: "Web",
      skills: ["Next.js (App Router)", "React", "Tailwind CSS", "Accessibility", "i18n (EN/ES)"],
    },
    {
      title: "Mobile",
      skills: ["Swift / SwiftUI", "Expo / React Native", "Capacitor", "Push notifications", "App Store & Google Play"],
    },
    {
      title: "AI",
      skills: ["Claude API", "Vercel AI SDK", "Embeddings / pgvector", "LLM evals", "Claude Code"],
    },
    {
      title: "Integrations",
      skills: ["WhatsApp Cloud API", "SMS", "Google Sheets", "Google Places", "Legacy databases"],
    },
    {
      title: "Infrastructure",
      skills: ["Vercel", "Railway", "Coolify / VPS", "Docker", "Cloudflare R2", "GitHub Actions", "Sentry"],
    },
  ],
  about: {
    body: [
      "I'm a developer based in Argentina. I specialize in businesses that grew on spreadsheets, WhatsApp and manual processes and now need a system to bring order. I handle all of it: understanding the problem, designing the solution, building it and keeping it running.",
      "I work directly with owners, deliver in stages with agreed acceptance criteria, and leave every system with automated tests, backups and accounts in the client's name. I build heavily with AI coding tools, with tests and automated checks validating every change, which lets one developer deliver what used to take a team.",
    ],
    educationTitle: "Education",
    education: [
      {
        title: "Certified Tech Developer",
        org: "Digital House",
        detail: "2023–2025 · Intensive full-stack software development program.",
      },
      {
        title: "BSc in IT Management",
        org: "Universidad Abierta Interamericana (UAI)",
        detail: "In progress, 2025–2028.",
      },
      { title: "English C1", org: "Cambridge CAE" },
    ],
  },
  contact: {
    title: "Contact",
    body: "Available for new projects, freelance or long-term. Email is the fastest way to reach me.",
  },
};
