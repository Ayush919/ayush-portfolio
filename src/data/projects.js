/**
 * Projects.
 *
 * kind: "shipped"  → real client / product work, with a live URL and a real screenshot.
 * kind: "concept"  → an architecture concept I designed to show how I'd build something.
 *                    NOT shipped, NOT client work. The UI labels these clearly.
 *
 * Details for shipped projects come from the resume and from inspecting the live sites.
 */

export const shipped = [
  {
    slug: "desk",
    kind: "shipped",
    name: "Desk",
    alias: "Desk Study",
    tagline: "An all-in-one study platform with Desk AI, an assistant that learns how each student studies and guides them as they go.",
    role: "Backend lead · Full-stack",
    org: "iTinker",
    period: "Jun 2022 – Present",
    url: "https://desk.study",
    image: "/images/projects/desk-home.jpg",
    gallery: [
      { src: "/images/projects/desk-home.jpg", label: "Home", alt: "Desk home screen with the Desk AI prompt bar, calendar, deadlines, library, notes and knowledge widgets" },
      { src: "/images/projects/desk-landing.jpg", label: "Landing", alt: "desk.study landing page: the all-in-one study platform that learns with you" },
      { src: "/images/projects/desk-knowledge.jpg", label: "Knowledge", alt: "Your Knowledge view showing topic strength, learning style and the next recommended topic" },
      { src: "/images/projects/desk-notes.jpg", label: "Notes", alt: "Notes editor with rich text and a syntax-highlighted code block" },
      { src: "/images/projects/desk-materials.jpg", label: "Materials", alt: "Materials library next to an annotated PDF reader" },
    ],
    featured: true,
    span: 7,
    tags: ["openai", "rag", "pgvector", "websockets", "flutter"],
    overview:
      "Desk brings a student's study tools and materials into one place: a home with a Desk AI prompt bar, calendar and deadlines, a library, rich notes, an annotated PDF reader and a knowledge view of which topics are solid or weak. Desk AI works in the background to learn how each student studies. I led the backend engineering and technical execution: the architecture, the AI layer and the services behind it.",
    contributions: [
      "Architected and built Desk AI, an LLM academic assistant on OpenAI and Azure OpenAI with AI orchestration, dynamic context engineering and personalised responses.",
      "Designed the RAG pipeline on PostgreSQL, pgvector and OpenAI embeddings, retrieving context from study materials, assessments, notes, classes and learner progress.",
      "Built and maintained multiple Node.js and Express microservices on PostgreSQL, Prisma and Redis, with REST APIs and real-time communication.",
      "Streamed AI responses to clients over WebSockets for a fast, conversational feel.",
      "Shipped cross-platform apps in Flutter and managed infrastructure on AWS and Docker.",
      "Drove product requirements, sprint planning and stakeholder communication across frontend, backend and UI/UX.",
    ],
    impact: [
      "AI answers grounded in the learner's own notes, materials and progress",
      "Notes, materials, deadlines and knowledge tracking in one workspace",
      "Owned end to end: architecture, delivery and cross-team coordination",
    ],
    stack: ["openai", "azureopenai", "rag", "pgvector", "postgres", "prisma", "redis", "node", "express", "websockets", "flutter", "aws", "docker"],
    flow: [
      { label: "Flutter & web clients", sub: "Learner UI" },
      { label: "Node.js microservices", sub: "REST + WebSockets" },
      { label: "PostgreSQL + pgvector", sub: "Content & embeddings" },
      { label: "Desk AI orchestrator", sub: "Context engineering" },
      { label: "OpenAI / Azure OpenAI", sub: "Streamed response" },
    ],
  },
  {
    slug: "mmtc-pamp",
    kind: "shipped",
    name: "MMTC-PAMP",
    tagline: "Real-time gold and silver trading dashboard with web and mobile clients and secure checkout.",
    role: "Front-end & mobile engineer",
    org: "iTinker",
    url: "https://www.mmtcpamp.com/",
    image: "/images/projects/mmtc-home.jpg",
    gallery: [
      { src: "/images/projects/mmtc-home.jpg", label: "Home", alt: "MMTC-PAMP home page with the live digital gold buy widget" },
      { src: "/images/projects/mmtc-sip.jpg", label: "Gold & Silver SIP", alt: "MMTC-PAMP banner introducing the digital gold and silver systematic investment plan" },
      { src: "/images/projects/mmtc.jpg", label: "Dashboard", alt: "MMTC-PAMP customer dashboard showing gold and silver holdings" },
    ],
    featured: true,
    span: 5,
    tags: ["react", "typescript", "reactnative", "razorpay"],
    overview:
      "MMTC-PAMP's digital gold and silver platform lets customers hold, buy, sell, redeem and transfer precious metals, with live pricing. I built the trading dashboard and the mobile apps.",
    contributions: [
      "Built the trading dashboard in React and TypeScript with real-time UI updates.",
      "Built and maintained the React Native apps for iOS and Android for a smooth trading experience on every device.",
      "Integrated Razorpay and optimised the checkout flow.",
      "Created reusable components to keep the UI consistent and resolved production issues.",
    ],
    impact: [
      "Live-priced holdings and trading actions on web and mobile",
      "Faster, more consistent UI through a shared component library",
      "Secure payments through Razorpay",
    ],
    stack: ["react", "typescript", "reactnative", "razorpay"],
    flow: [
      { label: "React + TypeScript", sub: "Trading dashboard" },
      { label: "React Native", sub: "iOS & Android" },
      { label: "Live pricing", sub: "Real-time UI updates" },
      { label: "Razorpay", sub: "Checkout" },
    ],
  },
  {
    slug: "foodies-only",
    kind: "shipped",
    name: "Foodies Only",
    tagline: "A recipes, blogs and challenges community with social sign-in and paid subscriptions.",
    role: "Full-stack engineer",
    org: "iTinker",
    url: "https://foodiesonly.in/",
    image: "/images/projects/foodies.jpg",
    featured: true,
    span: 5,
    tags: ["nextjs", "node", "prisma", "stripe"],
    overview:
      "Foodies Only is a food community with recipes, blogs, festivals and challenges. I built the backend services behind onboarding and subscriptions, and tuned the platform for reliability.",
    contributions: [
      "Implemented Apple and Google SSO for one-tap onboarding.",
      "Built scalable backend services with Node.js, TypeScript, Express and Prisma.",
      "Integrated Stripe for subscription and payment workflows.",
      "Cut backend load and improved response times with optimised caching and database query strategies.",
    ],
    impact: [
      "Frictionless onboarding with Apple and Google sign-in",
      "Lower backend load and faster responses through caching and query tuning",
      "Subscription billing handled end to end through Stripe",
    ],
    stack: ["nextjs", "node", "typescript", "express", "prisma", "stripe", "sso"],
    flow: [
      { label: "Next.js web app", sub: "Recipes, blogs, challenges" },
      { label: "Express + TypeScript API", sub: "Prisma ORM" },
      { label: "Cache + DB tuning", sub: "Lower load, faster responses" },
      { label: "Stripe · Apple · Google", sub: "Billing & sign-in" },
    ],
  },
  {
    slug: "ez-grow-infra",
    kind: "shipped",
    name: "Ez Grow Infra",
    tagline: "A luxury real-estate site with a cinematic hero, featured listings and enquiry flow.",
    role: "Full-stack engineer",
    url: "https://the-real-state.vercel.app/",
    image: "/images/projects/ez-grow.jpg",
    span: 7,
    tags: ["nextjs", "react"],
    overview:
      "A property showcase for a real-estate brand: full-bleed hero carousel, featured luxury listings, and About, Listing and Contact pages. Built with Next.js and deployed on Vercel.",
    contributions: [
      "Built the full site end to end as a Next.js application.",
      "Implemented the hero carousel, featured-property sections and listing pages.",
      "Deployed on Vercel with a production-ready build.",
    ],
    impact: ["Brand-ready property showcase", "Fast static delivery on Vercel"],
    stack: ["nextjs", "react"],
    flow: [
      { label: "Next.js app", sub: "Pages & listings" },
      { label: "Hero carousel", sub: "Featured properties" },
      { label: "Vercel", sub: "Deployment" },
    ],
  },
  {
    slug: "mot",
    kind: "shipped",
    name: "MOT",
    alias: "Riyadh School of Tourism & Hospitality",
    tagline: "The launch site for the Riyadh School of Tourism and Hospitality, in collaboration with UNWTO.",
    role: "Front-end engineer",
    url: "https://rsth.info/",
    image: "/images/projects/mot.jpg",
    span: 6,
    tags: ["nextjs", "react"],
    overview:
      "The public site for the Riyadh School of Tourism and Hospitality, built in collaboration with the World Tourism Organization (UNWTO), with an immersive hero and an interest and enquiry flow.",
    contributions: [
      "Implemented the responsive front end in Next.js and React.",
      "Built the hero, navigation and call-to-action flows.",
    ],
    impact: ["Polished first impression for an international education brand", "Responsive across devices"],
    stack: ["nextjs", "react"],
    flow: [
      { label: "Next.js front end", sub: "Responsive pages" },
      { label: "Hero & navigation", sub: "Immersive first screen" },
      { label: "Enquiry flow", sub: "'Interested?' CTA" },
    ],
  },
  {
    slug: "nano-basmati",
    kind: "shipped",
    name: "Nano Basmati",
    tagline: "A login-gated web application for a basmati rice brand, hosted on AWS Amplify.",
    role: "Full-stack engineer",
    url: "https://master.d31ijq6kxmo9cl.amplifyapp.com/login",
    image: "/images/projects/nano-basmati.jpg",
    span: 6,
    tags: ["nextjs", "aws"],
    overview:
      "A private, authenticated web application for Nano Basmati Rice. The public entry point is a branded login; the application behind it is not shown here.",
    contributions: [
      "Built the authenticated application in Next.js.",
      "Deployed through AWS Amplify.",
    ],
    impact: ["Secure, branded access to an internal tool", "Continuous deployment on AWS Amplify"],
    stack: ["nextjs", "aws"],
    flow: [
      { label: "Next.js app", sub: "Authenticated UI" },
      { label: "Login gate", sub: "Private access" },
      { label: "AWS Amplify", sub: "Hosting & CI/CD" },
    ],
  },
];

/* ──────────────────────────  Concepts  ────────────────────────── */

export const concepts = [
  {
    slug: "cortex",
    kind: "concept",
    name: "Cortex",
    tagline: "Grounded Q&A over your own documents with citations on every answer.",
    accent: "#9b8cff",
    tags: ["nextjs", "typescript", "pgvector", "openai"],
    overview:
      "A concept for a document-intelligence product: upload PDFs and notes, ask questions, and get streamed answers that cite the exact passages they came from. It applies the RAG patterns I use in production on Desk AI to a standalone product.",
    features: [
      "Ingestion pipeline: parse, chunk, embed, store in pgvector",
      "Semantic retrieval with metadata filters",
      "Context builder that respects a token budget",
      "Token-by-token streaming with inline source citations",
      "Evaluation harness with a golden question set",
    ],
    stack: ["nextjs", "typescript", "node", "postgres", "pgvector", "openai", "docker"],
    flow: [
      { label: "Upload & parse", sub: "PDF, notes, docs" },
      { label: "Chunk & embed", sub: "OpenAI embeddings" },
      { label: "pgvector store", sub: "PostgreSQL" },
      { label: "Retrieve & rank", sub: "Top-k + filters" },
      { label: "LLM answer", sub: "Streamed + cited" },
    ],
    demo: "rag",
  },
  {
    slug: "pulse",
    kind: "concept",
    name: "Pulse",
    tagline: "A real-time collaborative board with live cursors and presence.",
    accent: "#5ce1c6",
    tags: ["react", "typescript", "websockets", "redis"],
    overview:
      "A concept for a multiplayer task board where changes appear instantly for everyone: presence, live cursors and optimistic updates, with Redis pub/sub fanning events across WebSocket nodes.",
    features: [
      "WebSocket gateway with rooms and presence",
      "Optimistic UI with server reconciliation",
      "Redis pub/sub to scale across multiple nodes",
      "Event log in PostgreSQL for history and replay",
      "Reconnect and resume with missed-event catch-up",
    ],
    stack: ["react", "typescript", "node", "websockets", "redis", "postgres"],
    flow: [
      { label: "React client", sub: "Optimistic updates" },
      { label: "WebSocket gateway", sub: "Rooms & presence" },
      { label: "Redis pub/sub", sub: "Fan-out across nodes" },
      { label: "PostgreSQL", sub: "Event log" },
    ],
  },
  {
    slug: "orbit",
    kind: "concept",
    name: "Orbit",
    tagline: "An AI workflow orchestrator with tool calling, tracing and human approval steps.",
    accent: "#ffb86b",
    tags: ["typescript", "node", "openai", "postgres"],
    overview:
      "A concept for running multi-step LLM workflows reliably: a typed tool registry, a durable job queue, full traces of every model call, and approval gates for sensitive actions.",
    features: [
      "Typed tool registry with schema-validated inputs",
      "Durable runs with retries and idempotent steps",
      "Per-step traces: prompts, tokens, latency, cost",
      "Human-in-the-loop approval gates",
      "Prompt and model versioning with side-by-side evals",
    ],
    stack: ["typescript", "node", "openai", "azureopenai", "postgres", "redis", "docker"],
    flow: [
      { label: "Trigger", sub: "API or schedule" },
      { label: "Orchestrator", sub: "Plan & route" },
      { label: "Tool registry", sub: "Typed, validated" },
      { label: "LLM + approvals", sub: "Human in the loop" },
      { label: "Trace store", sub: "Cost & latency" },
    ],
  },
  {
    slug: "fleet",
    kind: "concept",
    name: "Fleet",
    tagline: "A containerised microservices starter on AWS with a production-minded baseline.",
    accent: "#ff7a8a",
    tags: ["docker", "aws", "node", "postgres"],
    overview:
      "A concept for a reusable microservice baseline: services in Docker, images in ECR, assets in S3, with health checks, structured logging, config and CI/CD conventions baked in from day one.",
    features: [
      "Service template: Express, Prisma, health and readiness probes",
      "Docker images built and pushed to ECR from CI",
      "Redis caching and PostgreSQL per service",
      "Structured logs and request tracing across services",
      "Environment-based config and secrets handling",
    ],
    stack: ["docker", "aws", "ecr", "s3", "node", "express", "postgres", "redis"],
    flow: [
      { label: "API gateway", sub: "Routing & auth" },
      { label: "Service containers", sub: "Docker" },
      { label: "Postgres + Redis", sub: "Per-service data" },
      { label: "ECR & S3", sub: "Images & assets" },
    ],
  },
];

export const allProjects = [...shipped, ...concepts];
export const findProject = (slug) => allProjects.find((p) => p.slug === slug);
