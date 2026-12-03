import type { Content } from "./types";

export const en: Content = {
  lang: "en",
  locale: "en_US",
  meta: {
    title: "Tobías Pazos · Full-stack & mobile developer",
    description:
      "Freelance full-stack and mobile developer in Argentina. I build complete business platforms: construction and finance SaaS, school platforms with iOS/Android apps, native iPhone apps and WhatsApp CRMs.",
  },
  ui: {
    skip: "Skip to content",
    nav: { work: "Work", other: "Other work", skills: "Skills", about: "About", contact: "Contact" },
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
      "Six systems used by real people every day. Each one is a full case: the problem, the decisions I made and what they cost.",
    otherIntro: "Products and client sites, built and delivered.",
  },
  hero: {
    role: "Full-stack & mobile developer",
    headline: "I build complete business platforms, from the data model to the app in the store.",
    lede:
      "Freelance since 2024. In the last year I shipped a construction and finance SaaS, a school platform with iOS and Android apps, a native iPhone app and a WhatsApp CRM. I work directly with business owners and deliver in stages.",
    meta: [
      { label: "Based in", value: "Argentina (UTC−3)" },
      { label: "English", value: "C1 · Cambridge CAE" },
      { label: "Availability", value: "Open to new projects" },
    ],
    stats: [
      { value: "5", label: "systems in production, plus one app in beta" },
      { value: "3", label: "mobile apps: native iOS, Expo and Capacitor" },
      { value: "4,000+", label: "commits of my own in the last 13 months" },
      { value: "191", label: "tables with per-company isolation in the largest SaaS" },
    ],
  },
  projects: [
    {
      slug: "sheltr",
      title: "Sheltr",
      kind: "Construction and finance SaaS for architecture studios",
      context: "Sheltr · construction-tech · Buenos Aires",
      oneLiner:
        "A multi-company platform that runs construction projects end to end: budgets, purchasing, contractors, client billing and studio finances, with an exchange rate stored on every transaction.",
      role: "Lead full-stack developer. Author of 82% of the project's commits in a team of five.",
      period: "Apr 2026 – Dec 2026",
      status: { label: "In production", live: true },
      metrics: [
        { value: "93", label: "screens" },
        { value: "273", label: "API endpoints" },
        { value: "191", label: "tables with row-level security" },
        { value: "47", label: "scheduled jobs" },
      ],
      cardBullets: [
        "Budget, purchases, petty cash, cashflow forecast and budget-vs-actual tracking per project, with the real purchase price feeding the next quote.",
        "Contractors and suppliers log expenses, approvals and documents over WhatsApp, with undo, write guards and weekly AI evals in CI.",
        "AI layer: a copilot routed across Claude models, supplier price intelligence, contractor risk scoring and delay prediction.",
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
          src: "/work/sheltr-site.jpg",
          alt: "Sheltr's public site: a construction site under formwork with the headline 'The home you dream of, designed and built smarter'",
          frame: "browser",
          width: 1440,
          height: 900,
        },
      ],
      links: [{ label: "sheltrhousing.com", href: "https://www.sheltrhousing.com" }],
      detail: {
        problem:
          "An architecture and construction-management studio ran its projects across dozens of spreadsheets and WhatsApp threads, with the job site and the money living in separate places, and every financial number distorted by mixing pesos and dollars in a high-inflation economy. Three very different users needed one shared source of truth: project managers and architects on desktop, contractors over WhatsApp from the field, and clients checking a clean financial summary.",
        role:
          "Lead full-stack developer from April to December 2026, author of 82% of the commits in a team of five. I owned features end to end, from the data model to what the user sees, took part in the architecture decisions behind them, and built heavily with AI coding tools.",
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
        "Replaced the spreadsheets an institute used for enrolment, attendance, grades, monthly fees and teacher payroll, with one app for families, students, teachers and staff.",
      role: "Sole developer: product, backend, web, mobile app and infrastructure.",
      period: "Jul 2026 – Nov 2026",
      status: { label: "Web in production · apps in store review", live: true },
      metrics: [
        { value: "~2,260", label: "automated test cases" },
        { value: "156", label: "API endpoints" },
        { value: "~46", label: "mobile screens" },
        { value: "49", label: "data models" },
      ],
      cardBullets: [
        "A fee engine with sibling discounts, pro-rating and credit for notified absences, checked by an automated test against the school's own spreadsheet.",
        "One Expo app for four roles: families pay and upload receipts, teachers take attendance on their phone, staff approve, everyone gets push notifications.",
        "Infrastructure as code with encrypted daily backups and a restore that has been rehearsed.",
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
        "Share a TikTok, Instagram or YouTube travel video and Vayra finds every place mentioned, puts it on a map and turns it into a day-by-day plan with bookings, shared expenses and group voting.",
      role: "Own product: design, iOS app, backend and AI pipeline.",
      period: "Sep 2026 – present",
      status: { label: "Beta on TestFlight", live: false },
      metrics: [
        { value: "97.6%", label: "place-extraction accuracy on real links" },
        { value: "~46k", label: "lines of Swift" },
        { value: "11", label: "edge functions" },
        { value: "~2,250", label: "localized strings, EN/ES" },
      ],
      cardBullets: [
        "Extraction from the caption, the text on screen and the audio of each video, then geocoding with a second pass using web search.",
        "Offline-first sync shared by the app, the share extension and the home-screen widget.",
        "Group trips: voting decided on the server, shared expenses with balances, and entry rules for each traveller's passport.",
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
        "A two-service platform running multi-step WhatsApp outbound campaigns over the Meta Cloud API: sequenced follow-ups that stop the instant a prospect replies and hand off to a human agent.",
      role: "Sole developer, working directly with the owner.",
      period: "Oct 2025 – present",
      status: { label: "In production", live: true },
      metrics: [
        { value: "19,627", label: "contacts reached" },
        { value: "150+", label: "campaigns" },
        { value: "~800", label: "automated test cases" },
        { value: "134", label: "API endpoints" },
      ],
      cardBullets: [
        "Chose a PostgreSQL claim-lock dispatcher over a Redis/BullMQ queue: the same at-most-once guarantee with far less infrastructure to operate.",
        "Checks every automated step again right before sending, so a follow-up never lands on someone who already replied.",
        "Crash recovery built into the data model (lease token plus heartbeat), so two replicas never process the same work.",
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
      flow: ["Meta webhook", "Gateway", "Backoffice", "Postgres claim-lock", "WhatsApp / SMS"],
      privateNote: "Internal client system · not public",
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
      title: "B2B Field-Sales & Order Platform",
      kind: "Mobile order app for sales reps, writing into a legacy factory database",
      context: "Dal Santo · Argentina's leading bicycle distributor · client since Dec 2024",
      oneLiner:
        "A mobile-first web app that replaced the sales team's aging desktop tool. It writes orders into a legacy factory database it isn't allowed to modify, and keeps taking orders even when that database goes down.",
      role: "Sole developer, ongoing client. Also built three brand sites and their hosting.",
      period: "Dec 2024 – present",
      status: { label: "In production", live: true },
      metrics: [
        { value: "4", label: "systems for the same client" },
        { value: "0", label: "changes to the legacy database schema" },
        { value: "100%", label: "of orders GPS-verified" },
      ],
      cardBullets: [
        "A durable outbox instead of writing straight to the factory database: orders land in Postgres first, so reps keep selling during factory outages.",
        "Integrated into a legacy system I couldn't modify, matching its exact historical contract without breaking a live operation.",
        "Moved the sales system and the three brand sites to a single hardened VPS, declared in one config file.",
      ],
      stack: ["TypeScript", "Next.js", "React", "PostgreSQL", "SQL Server", "Zod", "Tailwind", "Coolify", "Docker"],
      flow: ["Rep's phone + GPS", "Postgres outbox", "Sync worker", "Legacy SQL Server"],
      shots: [
        {
          src: "/work/firebird-site.jpg",
          alt: "Fire Bird site for the same client: the headline 'Tu próxima bicicleta' next to a bike on a red circle",
          frame: "browser",
          width: 1440,
          height: 900,
        },
      ],
      privateNote: "The sales system is internal · the brand sites are public",
      alsoBuilt: {
        label: "Also built for Dal Santo:",
        links: [
          { label: "KTM", href: "https://ktmbikesargentina.com.ar" },
          { label: "Raleigh", href: "https://bicicletasraleigh.com.ar" },
          { label: "Fire Bird", href: "https://bicicletasfirebird.com.ar" },
        ],
      },
      detail: {
        problem:
          "Dal Santo's sales reps visit bulk-buying distributors and load orders on the spot. They were doing it on an aging desktop tool, and the company wanted a modern replacement with GPS verification of each order: reps are paid travel expenses, so the owners needed a reliable way to confirm that visits actually happened. The new system also had to write into the existing factory database without being allowed to modify it, and keep working when that database was unavailable.",
        role: "Sole developer, end to end: the data model, the sync layer against the legacy factory database, the field-sales web app, the business rules and the deployment. Since then I also built the KTM, Raleigh and Fire Bird sites and moved everything to one VPS.",
        decisions: [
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
            title: "GPS as a server-side business rule.",
            body: "No order is saved without valid GPS: the server checks accuracy, freshness and timestamp coherence. IP-geolocation signals flag anomalies for review but never block a sale.",
          },
          {
            title: "Device binding with admin approval.",
            body: "A device cookie signed with HMAC-SHA256. A rep's first phone is approved automatically; later devices wait until an admin validates them.",
          },
          {
            title: "One server for the whole client.",
            body: "The brand sites and the sales system moved from Railway to a single VPS running Coolify, declared in one config file, with SSH keys only, fail2ban and a database per site.",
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
        "A self-managed property catalog that replaced a slow, dated site and the brokerage's reliance on third-party listing portals: a public site buyers browse and an admin panel where non-technical staff load properties themselves.",
      role: "Sole developer, about two months to production.",
      period: "Nov 2025 – 2026",
      status: { label: "In production", live: true },
      metrics: [
        { value: "8", label: "property states in the workflow" },
        { value: "USD/ARS", label: "dual currency" },
        { value: "~2", label: "months to production" },
      ],
      cardBullets: [
        "Solved orphaned files from three sides (expiry sweep, split delete path, reconciliation script), so storage never leaks.",
        "Media as its own entity with an explicit state machine, and direct-to-storage uploads with a deferred, idempotent commit.",
        "Domain modeling for the business: an 8-state property workflow, two currencies and drag-and-drop ordered galleries.",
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
      "I'm a developer based in Argentina. I build and run complete products for small and mid-size businesses: the data model, the backend, the web and mobile apps, and the infrastructure they run on.",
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
