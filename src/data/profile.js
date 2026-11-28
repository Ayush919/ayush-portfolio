/**
 * Single source of truth for personal details.
 * Everything here is taken from the latest resume (public/Ayush_Mathur.pdf).
 */
export const SITE_URL = "https://ayush-portfolio-ayush919s-projects.vercel.app";

export const profile = {
  name: "Ayush Mathur",
  firstName: "Ayush",
  role: "Senior Software Developer",
  years: "4.6+",
  location: "Chandigarh, India",
  timezone: "Asia/Kolkata",
  email: "ayushmathur919@gmail.com",
  phone: "+91 6393199037",
  phoneHref: "tel:+916393199037",
  resume: "/Ayush_Mathur.pdf",
  resumeFile: "Ayush_Mathur_Resume.pdf",
  photo: "/images/ayush.jpg",
  summary:
    "Senior Software Developer with 4.6+ years of experience building scalable full-stack applications, AI-enhanced product features and high-performance backend services. I architect microservices, own features end-to-end, lead sprints and build intelligent systems on top of LLMs and modern cloud practices.",
  socials: {
    linkedin: "https://www.linkedin.com/in/ayush-mathur-658428197/",
    github: "https://github.com/Ayush919",
    hackerrank: "https://www.hackerrank.com/profile/ayushmathur919",
    leetcode: "https://leetcode.com/u/ayushmathur919/",
  },
};

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "labs", label: "Labs" },
  { id: "stack", label: "Stack" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

/** Hero ticker – everything here is verifiable from the resume. */
export const heroFacts = [
  { k: "4.6+", v: "years shipping production software" },
  { k: "Web · iOS · Android", v: "React, Next.js, Flutter, React Native" },
  { k: "RAG → streaming", v: "end-to-end LLM features" },
];

export const aboutParagraphs = [
  "I'm a full-stack engineer who is happiest where product thinking meets hard backend problems. At iTinker I lead backend engineering for an AI-powered learning platform, owning architecture, delivery and the collaboration between frontend, backend and design.",
  "Day to day that means designing RAG pipelines on PostgreSQL and pgvector, orchestrating LLM calls through OpenAI and Azure OpenAI, and streaming answers to users over WebSockets, backed by Node.js microservices, Redis and Docker on AWS.",
  "Before that I shipped a real-time trading dashboard and React Native apps for MMTC-PAMP, and Stripe-powered subscriptions with Apple and Google sign-in for Foodies Only. I like owning features end to end and talking to clients directly.",
];

export const impact = [
  {
    id: "desk",
    size: "xl",
    kicker: "Flagship",
    title: "Architected Desk AI, an LLM-powered academic assistant",
    body: "Owned AI orchestration, dynamic context engineering and personalised responses on OpenAI and Azure OpenAI, grounded by RAG over study materials, assessments, notes, classes and learner progress.",
    tags: ["openai", "azureopenai", "rag", "pgvector"],
  },
  {
    id: "years",
    size: "sm",
    stat: "4.6+",
    title: "Years in production",
    body: "Full-stack, AI and backend work across three shipped products.",
  },
  {
    id: "platforms",
    size: "sm",
    stat: "3",
    title: "Platforms delivered",
    body: "Web, iOS and Android, with React, Next.js, Flutter and React Native.",
  },
  {
    id: "lead",
    size: "md",
    kicker: "Leadership",
    title: "Technical lead and product owner",
    body: "Drove requirements, technical planning, sprint execution and stakeholder communication on Desk Study, working directly with clients and cross-functional teams.",
  },
  {
    id: "payments",
    size: "md",
    kicker: "Integrations",
    title: "Payments & identity, done properly",
    body: "Integrated Razorpay checkout, Stripe subscriptions, and Apple and Google SSO across production apps.",
    tags: ["razorpay", "stripe", "sso"],
  },
  {
    id: "perf",
    size: "md",
    kicker: "Reliability",
    title: "Caching and query optimisation",
    body: "Reduced backend load and improved response times at Foodies Only with optimised caching and database query strategies.",
    tags: ["redis", "postgres", "prisma"],
  },
];

export const stackGroups = [
  {
    id: "ai",
    title: "AI & LLM engineering",
    featured: true,
    blurb: "From embeddings to streamed answers, the whole loop.",
    items: ["openai", "azureopenai", "rag", "orchestration", "embeddings", "pgvector"],
    extra: ["Context engineering", "Semantic search", "Prompt engineering", "Generative AI"],
  },
  {
    id: "frontend",
    title: "Frontend & mobile",
    items: ["react", "nextjs", "reactnative", "flutter", "typescript", "javascript"],
    extra: ["HTML5", "CSS3"],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    items: ["node", "express", "rest", "websockets", "microservices"],
    extra: ["API design", "Clean architecture", "OOP"],
  },
  {
    id: "data",
    title: "Data & caching",
    items: ["postgres", "prisma", "redis", "pgvector", "sql"],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    items: ["aws", "s3", "ecr", "docker", "firebase"],
    extra: ["Distributed systems", "System design"],
  },
  {
    id: "tools",
    title: "Developer tools",
    items: ["git", "github", "claudecode", "vscode", "webstorm", "intellij"],
  },
  {
    id: "lead",
    title: "Leadership & product",
    items: [],
    extra: [
      "Technical leadership", "Team management", "Product ownership", "Sprint planning",
      "Agile", "Feature ownership", "Stakeholder management", "Client communication",
    ],
  },
];

export const experience = {
  company: "iTinker",
  title: "Full Stack Developer",
  period: "Jun 2022 – Present",
  streams: [
    {
      id: "desk",
      name: "Desk Study",
      kicker: "AI-powered learning platform",
      blurb: "Backend lead and technical owner",
      bullets: [
        "Led backend engineering and technical execution of an AI-powered learning platform, owning architecture, feature delivery and cross-functional collaboration across frontend, backend and UI/UX.",
        "Architected and developed Desk AI, an LLM-powered academic assistant using OpenAI and Azure OpenAI, implementing AI orchestration, dynamic context engineering and personalised response generation.",
        "Designed RAG pipelines using PostgreSQL, pgvector and OpenAI embeddings to retrieve relevant context from study materials, assessments, notes, classes and learner progress for grounded AI responses.",
        "Architected and maintained multiple backend microservices using Node.js, Express.js, PostgreSQL, Prisma ORM and Redis; built REST APIs, real-time communication and AI response streaming over WebSockets.",
        "Developed cross-platform applications with Flutter and managed cloud infrastructure on AWS and Docker; drove product requirements, technical planning, sprint execution and stakeholder communication.",
      ],
      stack: ["openai", "azureopenai", "postgres", "pgvector", "node", "redis", "websockets", "flutter", "aws", "docker"],
    },
    {
      id: "mmtc",
      name: "MMTC-PAMP",
      kicker: "Gold & silver trading platform",
      blurb: "Web and mobile engineer",
      bullets: [
        "Developed a high-quality trading dashboard using React and TypeScript with real-time UI updates.",
        "Built and maintained cross-platform mobile applications with React Native for iOS and Android, ensuring smooth trading experiences across devices.",
        "Integrated Razorpay for secure payments, optimising the checkout experience.",
        "Improved code quality and UI consistency by building reusable components and resolving production issues.",
      ],
      stack: ["react", "typescript", "reactnative", "razorpay"],
    },
    {
      id: "foodies",
      name: "Foodies Only",
      kicker: "Food & community platform",
      blurb: "Full-stack engineer",
      bullets: [
        "Implemented Apple and Google SSO for seamless user onboarding.",
        "Developed scalable backend services using Node.js, TypeScript, Express and Prisma.",
        "Integrated Stripe for subscription and payment workflows and optimised API performance.",
        "Enhanced platform reliability with optimised caching and database query strategies, reducing backend load and improving response times.",
      ],
      stack: ["node", "typescript", "express", "prisma", "stripe", "sso"],
    },
  ],
};

export const education = [
  {
    school: "Dr. APJ Abdul Kalam Technical University",
    detail: "BN College of Engineering and Technology · B.Tech, Information Technology",
    period: "Aug 2018 – May 2022",
  },
  {
    school: "Bright Way Inter College",
    detail: "XII Std",
    period: "Mar 2016 – Mar 2018",
  },
];

export const services = [
  {
    title: "AI & RAG integration",
    body: "LLM features that are grounded in your data: embeddings, pgvector retrieval, context engineering and streamed responses.",
    icon: "cpu",
  },
  {
    title: "Backend & microservices",
    body: "Node.js, PostgreSQL and Redis services with clean boundaries, real-time channels and APIs that stay fast under load.",
    icon: "layers",
  },
  {
    title: "Full-stack web & mobile",
    body: "React and Next.js frontends, plus Flutter and React Native apps, shipped to production with payments and auth.",
    icon: "phone",
  },
  {
    title: "Technical leadership",
    body: "Architecture, sprint planning and stakeholder communication, so engineering, design and product move together.",
    icon: "users",
  },
];
