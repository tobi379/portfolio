/**
 * Project data. Featured projects render as stacked cards in "Selected Work",
 * each linking to a detail page at /work/[slug]; `otherWork` renders as a
 * compact grid of delivered sites.
 */

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  /** URL segment for the detail page: /work/[slug]. */
  slug: string;
  /** Client/situation line shown above the title, small and muted. */
  context: string;
  title: string;
  /** One sentence describing what the system is. */
  oneLiner: string;
  /** The 2-3 strongest points, shown on the card. */
  cardBullets: string[];
  stack: string[];
  /** Public links, if any. */
  links?: ProjectLink[];
  /** Shown when there are no public links. */
  privateNote?: string;
  /** Small trailing line for related public work (e.g. same client). */
  alsoBuilt?: {
    label: string;
    links: ProjectLink[];
  };
  /**
   * Detail-page content (/work/[slug]) — being filled per project.
   * Plain-string decisions are draft copy pending that project's pass.
   */
  detail?: {
    problem?: string;
    role?: string;
    decisions?: (string | DetailPoint)[];
    tradeoffs?: DetailPoint[];
    /** Role-focused alternative to `decisions` (e.g. employer products). */
    workOn?: DetailPoint[];
    /** Overrides `stack` on the detail page when it should differ from the card. */
    stack?: string[];
  };
};

/** A scannable point: bold lead-in title + running text. */
export type DetailPoint = {
  title: string;
  body: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "credit-origination-fintech",
    context: "For a credit-origination fintech · 19,627 contacts across 150+ campaigns",
    title: "WhatsApp Campaign & Lead-Origination Platform",
    oneLiner:
      "A two-service platform running multi-step WhatsApp outbound campaigns over the Meta Cloud API — sequenced follow-ups that stop the instant a prospect replies and hand off to a human agent.",
    cardBullets: [
      "Chose a PostgreSQL claim-lock dispatcher over a Redis/BullMQ queue — same at-most-once guarantee with far less infrastructure to operate.",
      "Triple-checks every automated step right before sending, so a follow-up never lands on someone who already replied.",
      "Crash recovery built into the data model (lease token + heartbeat), so two replicas never process the same work.",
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
      "Cloudflare R2",
      "Railway",
    ],
    privateNote: "Internal client system — not public",
    detail: {
      problem:
        "A credit-origination business needed to reach and qualify large lists of prospects over WhatsApp — not blast broadcasts, but sequenced follow-ups (up to 5 templated steps with configurable delays) that stop the moment a person replies and hand the conversation to a human agent. The raw contact data came from bureau-style exports (Excel, dirty, Argentine phone formats), and the same person could not be messaged by two campaigns at once. The requirements were regulatory-grade: never double-send, never message someone who opted out, never keep messaging someone who already answered — while staying reliable across process crashes and Meta API failures.",
      role: "Sole full-stack engineer, end-to-end. I designed the PostgreSQL data model (~25 tables), the WhatsApp gateway, the Next.js backoffice, the domain/state-machine layer, the import pipeline, and the deployment.",
      decisions: [
        {
          title: "Two processes, one clean boundary.",
          body: "A thin, stateless gateway owns everything WhatsApp: it verifies the webhook HMAC signature, downloads inbound media to object storage, normalizes Meta's payload, and forwards it over a shared internal token. It never touches the database. All domain logic lives in the backoffice, layered: route handlers → services → pure state-machine modules → database. This kept the surface that talks to Meta small and replaceable.",
        },
        {
          title: "A claim-then-verify dispatcher instead of a message queue.",
          body: "Campaign progress is driven by a 60s ticker. For each due enrollment it does an atomic conditional update to claim it (only one worker wins), then re-reads and re-validates one more time immediately before the Meta call — a deliberate triple-check so an automated step never lands on someone who replied mid-flight.",
        },
        {
          title: "Crash recovery baked into the model.",
          body: "Enrollments stuck mid-send by a dead worker are reclaimed by a time threshold. Bulk import jobs killed mid-run are re-adopted on boot via a per-worker lease token + heartbeat, so two replicas can't process the same job.",
        },
        {
          title: "Two-axis retries.",
          body: "Time-based backoff (6h → 24h → give up) and phone fallback: when Meta reports a number has no WhatsApp, it retries on the contact's backup phone — but only on step 1, and every later step is pinned to whichever number actually worked.",
        },
        {
          title: "Idempotency and optimistic concurrency for the human side.",
          body: "Admin mutations use a Stripe-style idempotency layer (key + payload hash). Human takeover of a conversation uses a version column plus a TTL lock, so two agents can't grab the same lead.",
        },
        {
          title: "Argentine phone reality as a first-class concern.",
          body: "Inbound matching tries ~6 variants of each number, because Meta's wa_id and the source files never agree on format. The importer normalizes to E.164 and dedupes by document → phone.",
        },
      ],
      tradeoffs: [
        {
          title: "Polling ticker over a real broker.",
          body: "I chose cron-style polling over BullMQ/SQS/Redis on purpose: the volume didn't justify the extra infrastructure, and a claim lock in Postgres gives the same at-most-once guarantee with far less to operate. A broker is the upgrade path if volume demands it.",
        },
        {
          title: "Some domain logic in the route handlers rather than fully extracted into services — pragmatic for a solo build.",
          body: "The genuinely tricky rules (state transitions, concurrency, resume sequences) are isolated in pure, testable modules; the rest stayed close to the routes.",
        },
      ],
    },
  },
  {
    slug: "dal-santo",
    context: "Dal Santo — Argentina's leading bicycle distributor · ongoing client since Dec 2024",
    title: "B2B Field-Sales & Order Platform",
    oneLiner:
      "A mobile-first web app that replaced the field sales team's aging desktop tool — writing orders into a legacy factory database it isn't allowed to modify, and designed to keep taking orders even when that database goes down.",
    cardBullets: [
      "Durable outbox instead of writing straight to the factory DB — orders land in Postgres first, so reps keep selling even during factory-side outages.",
      "Integrated into a legacy system I couldn't modify, mapping to its exact historical contract without breaking a live operation.",
      "Idempotency without being able to index the legacy table (client-generated order id + UNIQUE constraint).",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "PostgreSQL",
      "SQL Server",
      "Zod",
      "Tailwind",
    ],
    privateNote: "Internal system — not public",
    alsoBuilt: {
      label: "Also built for Dal Santo:",
      links: [
        { label: "KTM e-commerce", href: "https://ktmbikesargentina.com.ar" },
        { label: "Raleigh", href: "https://bicicletasraleigh.com.ar" },
        { label: "Fire Bird", href: "https://bicicletasfirebird.com.ar" },
      ],
    },
    detail: {
      problem:
        "Dal Santo's sales reps visit bulk-buying distributors in person and load orders on the spot. They were doing it on an aging desktop tool, and the company wanted a modern replacement — plus, critically, GPS verification of each order. Reps are paid travel expenses, so ownership needed a reliable way to confirm that client visits actually happened. The new system also had to write into the existing legacy factory database without being allowed to modify it, and keep working even when that database was unavailable.",
      role: "Sole developer, end-to-end: the data model, the sync layer against the legacy factory database, the field-sales web app, business rules, and deployment.",
      decisions: [
        {
          title: "Durable outbox decoupled from the factory DB.",
          body: "Orders are written first to my own PostgreSQL store (durable, marked pending), and a background worker later syncs them into the legacy SQL Server. This means reps keep taking orders even during factory-side outages (a power cut at the plant no longer stops sales).",
        },
        {
          title: "Integrated into a legacy system I couldn't modify.",
          body: "The original system's owner required its schema stay untouched, so the sync maps my model onto the exact historical contract of the legacy orders table — one row per item, the legacy ID/date formats, the exact column types — instead of reinventing it. All of this without breaking a live operation.",
        },
        {
          title: "Idempotency without being able to index the legacy table.",
          body: "That table has no key to dedupe on, so I embed a client-generated order id inside the record and check for it before inserting, backed by a UNIQUE constraint on my side.",
        },
        {
          title: "Order-ID generation with pessimistic locking.",
          body: "The per-vendor order number is computed as MAX+1 under a row lock inside a SERIALIZABLE transaction, because the new system controls the numbering but the sequence lives in the shared legacy database.",
        },
        {
          title: "Concurrent queue claim.",
          body: "The sync worker claims pending orders with FOR UPDATE SKIP LOCKED, marks them syncing, and a later run automatically releases anything stuck too long — designed for multiple workers with no double-send.",
        },
        {
          title: "Permanent vs. transient errors.",
          body: "Orders that can't fit the legacy contract (non-numeric client, decimal quantity, over-long code) are flagged for review and never retried; everything else goes to a retry path.",
        },
        {
          title: "GPS as a server-side business rule.",
          body: "No order is saved without valid GPS: the server checks accuracy, freshness and timestamp coherence. IP-geolocation signals flag anomalies for later review but never block a sale.",
        },
        {
          title: "Device binding with admin approval.",
          body: "A device cookie signed with HMAC-SHA256 (constant-time comparison); the rep's first mobile auto-approves, later devices stay pending until an admin validates them.",
        },
      ],
      tradeoffs: [
        {
          title: "Two databases instead of one.",
          body: "Running my own Postgres alongside the legacy SQL Server adds moving parts, but it's what makes the system resilient to factory-side outages and gives me my own audit trail. Writing straight to the legacy DB would have been simpler and more fragile.",
        },
        {
          title: "Deduplication by scanning a JSON marker instead of an index.",
          body: "Since I couldn't add an index to the legacy table, dedup on that side relies on searching a marker inside the record — slower than an index, but it was the only option that didn't touch the schema I wasn't allowed to change.",
        },
        {
          title: "Anti-fraud that flags but never blocks.",
          body: "IP/GPS mismatch and VPN signals are recorded for review rather than rejecting the order outright — a deliberate choice to never block a legitimate sale over a false positive.",
        },
        {
          title: "Schema auto-provisioned in place.",
          body: "New columns are added with IF NOT EXISTS at runtime rather than through a formal migration tool — pragmatic for this setup, at the cost of less formal migration history.",
        },
      ],
    },
  },
  {
    slug: "de-brasi",
    context: "Custom site + admin CMS for a Zona Norte real-estate brokerage · live",
    title: "De Brasi — Real Estate Platform",
    oneLiner:
      "A self-managed property catalog that replaced a slow, dated site and the brokerage's reliance on third-party listing portals — a public site buyers browse and an admin panel where non-technical staff load properties themselves.",
    cardBullets: [
      "Solved the orphaned-files problem from three sides (TTL sweep, split delete path, reconciliation script) so storage never leaks.",
      "Media as a decoupled entity with an explicit state machine and direct-to-storage presigned uploads with a deferred, idempotent commit.",
      "Domain modeling: 8-state property workflow, dual currency (USD/ARS), drag-and-drop ordered collections.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Cloudflare R2",
      "sharp",
      "Google Places",
      "Tailwind",
    ],
    links: [{ label: "debrasi.com.ar", href: "https://debrasi.com.ar" }],
    detail: {
      problem:
        "The brokerage was running an old website — poor design, slow, barely functional — and leaned on third-party listing portals for most of their actual traffic. They needed their own fast, self-managed property catalog: a public site buyers could browse and contact through, plus an admin panel where non-technical staff load properties and read incoming inquiries themselves.",
      role: "Sole developer, ~2 months, in production at debrasi.com.ar. The UI shell was scaffolded with v0 (component library + Tailwind); everything below the UI layer is mine: the data model, the entire application/domain layer, all API routes, authentication, the media pipeline, geocoding integration, background jobs, and the maintenance tooling. All the non-trivial architecture decisions were mine.",
      decisions: [
        {
          title: "Media as a first-class, decoupled entity.",
          body: "Instead of hanging image URLs off the property row, images/plans/videos live in a dedicated Media model with a polymorphic owner and an explicit state machine (UPLOADING → READY → ORPHAN → DELETING → DELETED), plus soft-deletes. This is what makes the rest of the media handling safe to reason about.",
        },
        {
          title: "Direct-to-storage uploads with a deferred commit.",
          body: "The browser uploads straight to object storage via presigned URLs into a temp prefix; a Media row is created as UPLOADING. Only on commit does the server process the file (EXIF-aware rotation, multi-width WebP variants, blur placeholder), write final keys, and promote to READY. Commits are idempotent.",
        },
        {
          title: "Solving the hard part: orphaned files.",
          body: "The gap between \"user uploaded a file\" and \"user saved the property\" is where storage leaks happen. I closed it from three sides: a TTL sweep for abandoned uploads, a split delete path (a cheap DB mark vs. the actual out-of-band storage deletion), and a reconciliation script that lists the whole bucket, diffs it against known DB keys, and deletes true orphans — but only inside project-owned prefixes, dry-run by default, batched. Never touch a key you can't account for.",
        },
        {
          title: "Domain modeling for the business.",
          body: "Property status is an 8-state workflow (draft → active → reserved → sold/rented…), dual currency (USD/ARS), operation type, geolocation with high-precision decimals, and ordered collections (gallery, plans, specs, amenities) with drag-and-drop reordering. Indexes chosen deliberately, not left to defaults.",
        },
        {
          title: "Geocoding with graceful degradation.",
          body: "Address entry is backed by Google Places (autocomplete + details for coordinates). If the API key is missing or the call fails, it returns empty results with a 200 instead of breaking the form — the admin can always still type an address.",
        },
        {
          title: "Thin routes, thick lib.",
          body: "API routes stay small and delegate to a hand-written domain layer with its own validation (unique slugs with accent folding and collision counters, per-collection limits, duplicate detection). Cron endpoints are secret-guarded.",
        },
      ],
      tradeoffs: [
        {
          title: "Single-admin auth instead of a full user system.",
          body: "The brokerage has one login, so auth is a signed httpOnly cookie rather than a full user/role system. I'd move to DB-backed users if the team grows.",
        },
        {
          title: "Cron-driven cleanup instead of a real job queue.",
          body: "Storage deletions run on a schedule rather than through a message broker — simpler to operate at this scale; a queue is the upgrade path if volume demands it.",
        },
        {
          title: "Hand-rolled server validation instead of a schema library at the API boundary.",
          body: "This gave me exact Spanish error copy and business-specific rules, at the cost of more code to maintain.",
        },
      ],
    },
  },
  {
    slug: "sheltr",
    context: "Sheltr (construction-tech) · live",
    title: "Operating Platform for a Construction & Architecture Studio",
    oneLiner:
      "A web + WhatsApp platform that runs construction projects end to end — budgets, procurement, contractors, cashflow — with first-class ARS/USD accounting.",
    cardBullets: [
      "End-to-end feature work — from data model through backend to frontend — across the project-management, procurement, contractor and cashflow areas of the product.",
      "Making financial reporting trustworthy in two currencies (ARS/USD), treating the exchange rate as a first-class concern.",
      "One consistent source of truth across very different surfaces — desktop, WhatsApp from the field, and a client-facing financial summary.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "Vercel AI SDK",
      "Anthropic Claude",
      "WhatsApp",
      "Tailwind",
    ],
    links: [{ label: "sheltrhousing.com", href: "https://sheltrhousing.com" }],
    detail: {
      problem:
        "An architecture and construction-PM studio was running its projects across dozens of spreadsheets and WhatsApp threads, with construction and finances living in separate places — and every financial number distorted by mixing ARS and USD in a high-inflation economy. Three very different users needed one shared source of truth: PMs and architects on desktop, contractors over WhatsApp from the field, and clients checking a clean financial summary.",
      role: "I work across the whole platform — backend, frontend, database and the WhatsApp integration — with heavy AI-assisted development (Claude Code) as my primary way of building. I own features end to end, from data model to what the user sees, and take part in the architecture decisions behind them.",
      workOn: [
        {
          title: "End-to-end feature work.",
          body: "I take features from data model through backend to frontend and deployment, across the project-management, procurement, contractor and cashflow areas of the product.",
        },
        {
          title: "Trustworthy financials in two currencies.",
          body: "A core part of the work is making financial reporting reliable in a context where ARS and USD move constantly — treating the exchange rate as a first-class concern rather than an afterthought.",
        },
        {
          title: "Multiple interfaces over shared data.",
          body: "The product serves desktop users, on-site contractors over WhatsApp, and clients — so I work on keeping one consistent source of truth across very different surfaces.",
        },
        {
          title: "AI-assisted product work.",
          body: "Sheltr includes an AI copilot, and I build heavily with agentic AI tooling — which means a lot of my work is directing AI to produce features and then reviewing, correcting and integrating what it generates.",
        },
      ],
    },
  },
];

export type DeliveredSite = {
  name: string;
  /** What it is, in a few words. */
  summary: string;
  /** Items without an href render as plain (non-link) cards. */
  href?: string;
  /** Short status shown where the link arrow would be, e.g. "In development". */
  note?: string;
};

export type OtherWorkGroup = {
  title: string;
  items: DeliveredSite[];
};

export const otherWork: OtherWorkGroup[] = [
  {
    title: "Products & platforms",
    items: [
      {
        name: "Academic Management Platform",
        summary:
          "Private institute — student/parent management, billing, grades; web in production, mobile app in development.",
      },
      {
        name: "Rutinas de Bienestar",
        summary:
          "Wellness platform — e-commerce checkout, course access, admin back-office with KPIs.",
        href: "https://www.rutinasdebienestar.com.ar/",
      },
    ],
  },
  {
    title: "Client sites",
    items: [
      {
        name: "Abepol",
        summary: "Company website.",
        href: "https://www.abepol.com.ar/",
      },
      {
        name: "Agrícola Marcos Paz",
        summary: "Agriculture company site.",
        href: "https://www.agricolamp.com/",
      },
      {
        name: "Cabinas Rex",
        summary: "Company website with product catalog.",
        href: "https://www.cabinasrex.com.ar/",
      },
      {
        name: "Dinámica",
        summary: "Studio website with managed blog.",
        href: "https://dinamicastudio.com.ar/",
      },
      {
        name: "Buen Puerto",
        summary: "Design studio website.",
        href: "https://buenpuertodesign.com.ar/",
      },
      {
        name: "Mood",
        summary: "Modular construction — catalog site.",
        note: "In development",
      },
    ],
  },
];
