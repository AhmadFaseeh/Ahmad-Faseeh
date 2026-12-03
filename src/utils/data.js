export const PERSONAL_INFO = {
  name: "Muhammad Ahmad Faseeh",
  firstName: "Ahmad",
  title: "Software Engineer · Python, FastAPI, Docker, React",
  role: "Software Engineer",
  location: "Lahore, Punjab, PK",
  email: "muhammadahmadfaseeh5@gmail.com",
  phone: "0320-6493816",
  resume: "/Muhammad_Ahmad_Fasih.pdf",
  github: "https://github.com/AhmadFaseeh",
  linkedin: "https://linkedin.com/in/muhammadahmadfaseeh",
  bio: "I build software in Lahore, mostly with Python, FastAPI, Docker, and React. I like code that a teammate can open six months later and still understand. The part that stays with me is smaller than the stack: someone uses what I made, and it feels steady in their hands.",
  stats: [
    { value: "02+", label: "Years Experience", numeric: 2 },
    { value: "10+", label: "Production Projects", numeric: 10 },
    { value: "25+", label: "Technologies Mastered", numeric: 25 },
    { value: "99.9%", label: "Clean Architecture", numeric: 99.9 }
  ],
  systemSpecs: {
    status: "AVAILABLE_FOR_HIRE",
    engine: "Python / FastAPI / Docker / React",
    architecture: "Layered Services / DTOs / Clean Architecture",
    latency: "< 45ms P99 API Latency",
    security: "JWT / OAuth2 / Dockerized Sandbox"
  }
};

export const TECHNICAL_SKILLS = {
  languages: [
    { name: "Python", level: 92, tag: "Primary" },
    { name: "JavaScript (ES6+)", level: 95, tag: "Core" },
    { name: "TypeScript", level: 90, tag: "Strict" },
    { name: "SQL (PostgreSQL, MySQL)", level: 88, tag: "Relational" },
    { name: "PHP", level: 80, tag: "Backend" },
    { name: "HTML5 / CSS3", level: 96, tag: "Markup" },
    { name: "C++", level: 75, tag: "Core Alg" }
  ],
  backend: [
    { name: "Python (FastAPI)", level: 94, tag: "Async Core" },
    { name: "Node.js & Express", level: 92, tag: "REST API" },
    { name: "NestJS", level: 86, tag: "Enterprise" },
    { name: "RESTful & GraphQL APIs", level: 92, tag: "Architecture" },
    { name: "JWT / OAuth Auth", level: 90, tag: "Security" },
    { name: "LangChain & CrewAI", level: 88, tag: "Agentic AI" },
    { name: "RAG & Vector Pipelines", level: 86, tag: "Embeddings" }
  ],
  frontend: [
    { name: "React.js", level: 95, tag: "Interactive" },
    { name: "Next.js", level: 90, tag: "SSR/App Router" },
    { name: "GSAP Animations", level: 92, tag: "Motion" },
    { name: "Three.js / WebGL", level: 85, tag: "3D Graphics" },
    { name: "Tailwind CSS", level: 95, tag: "Styling" },
    { name: "Redux Toolkit", level: 88, tag: "State" },
    { name: "Framer Motion", level: 90, tag: "Micro-UX" },
    { name: "Electron", level: 86, tag: "Desktop" },
    { name: "i18next", level: 88, tag: "i18n" }
  ],
  databases: [
    { name: "PostgreSQL", level: 90, tag: "Primary RDBMS" },
    { name: "MySQL", level: 88, tag: "RDBMS" },
    { name: "MongoDB", level: 88, tag: "NoSQL" },
    { name: "Vector Databases", level: 85, tag: "Pinecone/Qdrant" },
    { name: "Firebase", level: 84, tag: "Realtime" },
    { name: "Redis Caching", level: 88, tag: "In-Memory" }
  ],
  cloudDevOps: [
    { name: "Docker & Compose", level: 90, tag: "Containerization" },
    { name: "Containerized Deployments", level: 88, tag: "Production" },
    { name: "Git / GitHub Workflows", level: 94, tag: "VCS / CI" },
    { name: "Vercel & Cloudflare", level: 92, tag: "Edge / CDN" },
    { name: "Redis Caching", level: 88, tag: "Performance" },
    { name: "CI-style Deployment", level: 86, tag: "Automation" }
  ],
  practices: [
    { name: "Clean Architecture", level: 94, tag: "Layered DTOs" },
    { name: "Code Review & Standards", level: 92, tag: "Quality" },
    { name: "Technical Documentation", level: 90, tag: "Specs" },
    { name: "Performance Benchmarking", level: 88, tag: "Metrics" },
    { name: "Debugging & Root-Cause", level: 95, tag: "Diagnostics" },
    { name: "Agile Collaboration", level: 90, tag: "Scrum" }
  ]
};

export const WORK_EXPERIENCE = [
  {
    role: "Software Engineer & Full Stack Developer",
    company: "IT KUMAIL",
    location: "Lahore, Punjab",
    period: "Jul 2025 to Present",
    type: "Full-Time",
    highlights: [
      "I write Python, TypeScript, and Node.js that the next person can read without guessing. Services, repositories, and clear data shapes keep the work kind to the team.",
      "I build APIs with FastAPI and Express, with login that people can trust, and business rules that do not fall apart when the day gets busy.",
      "I built Cerahi's CRM on Node, Express, and MongoDB, from the first inquiry through production and the books, so the factory did not have to live in a spreadsheet.",
      "Docker keeps the same app honest on my machine and in production. I ship through Vercel and Cloudflare.",
      "When something feels slow, I stay with it. Load tests, Postgres queries, and a little patience usually show where the time went.",
      "I write down why we chose one path over another, so a decision made on a tired evening still makes sense in the morning.",
      "Stripe and PayPal sit in the products I touch: subscriptions, webhooks, and payments that should never surprise the person paying."
    ],
    tech: ["Python", "FastAPI", "Docker", "Node.js", "TypeScript", "PostgreSQL", "Redis", "Stripe", "PayPal", "Vercel", "Cloudflare"]
  },
  {
    role: "Front-End Developer",
    company: "IT KUMAIL",
    location: "Lahore, Punjab",
    period: "Jul 2025 to March 2026",
    type: "Full-Time",
    highlights: [
      "I shaped React screens with GSAP so movement felt like a guide, not a trick. A small chatbot learned to answer the questions visitors kept repeating.",
      "Live bugs are personal. I traced them to the real cause, tightened queries, and let Redis hold the answers people ask for twice.",
      "I joined third party APIs without burying the logic, so the product could grow and still be read by a human.",
      "Pages got lighter. Caching, lazy loading, and fewer things blocking the first paint made them feel quick on an ordinary phone."
    ],
    tech: ["React.js", "GSAP", "Redis", "Core Web Vitals", "AI Chatbot", "REST APIs"]
  },
  {
    role: "Freelance Web Developer",
    company: "Upwork",
    location: "Remote",
    period: "Feb 2025 to Present",
    type: "Freelance",
    highlights: [
      "People I have never met trusted me with their product. I built React fronts, wired APIs, and tried to leave every screen a little kinder than I found it.",
      "Layouts, state, and checkout flows were the daily work. The quiet goal was the same: a person finishes what they came to do."
    ],
    tech: ["React.js", "JavaScript", "TypeScript", "Node.js", "REST APIs", "Tailwind CSS", "Next.js"]
  }
];

export const EDUCATION = [
  {
    degree: "Bachelor of Science in Software Engineering",
    institution: "PMAS Arid Agriculture University",
    location: "Rawalpindi, Punjab",
    period: "Oct 2023 to Present",
    status: "In Progress",
    description: "Still a student, still hungry. Architecture, distributed systems, data structures, and databases are the classes. Building real products is how they settle in."
  },
  {
    degree: "Intermediate in Computer Science (ICS)",
    institution: "Superior College",
    location: "Piplan, Punjab",
    period: "Sep 2021 to Jun 2023",
    status: "Completed",
    description: "Piplan is where the curiosity started. C++, logic, and long evenings with problems that did not care how late it was."
  }
];

export const PROJECTS = [
  {
    id: "seclens-ai",
    title: "SecLens AI",
    subtitle: "Web HTTP/API Traffic & HAR Security Analyzer",
    category: "AppSec · AI Security",
    period: "Dec 2026",
    featured: true,
    tech: ["Next.js", "TypeScript", "Zod", "Gemini API", "node:sqlite", "Tailwind CSS", "Vitest"],
    description: "Inspect HTTP traffic captures, cURL commands, or live endpoints without leaking credentials to an LLM. SecLens pairs deterministic OWASP checks with secret redaction, scan diffing, and copy-ready remediation patches across three open-design themes.",
    metrics: ["OWASP passive rules", "cURL & SSRF-safe probe", "Scan diff & JWT decode", "12 Vitest suites"],
    image: "/seclens-ai.svg",
    demoLink: "https://seclens-ai.vercel.app/",
    githubLink: "https://github.com/AhmadFaseeh/seclens-ai"
  },
  {
    id: "citeeval-rag",
    title: "CiteEval RAG",
    subtitle: "Corrective Hybrid RAG & Evaluation Platform",
    category: "AI Systems · RAG",
    period: "Dec 2026",
    featured: true,
    tech: ["Next.js", "TypeScript", "unpdf", "Gemini API", "BM25 + RRF", "pgvector", "Redis", "Vitest"],
    description: "Built a verifiable RAG system that checks exact PDF pages before it answers. Combines query rewriting, hybrid vector and BM25 retrieval, two-stage reranking, and an automated Eval Matrix tracking Recall@K and p95 latency.",
    metrics: ["PDF page citations", "Hybrid RRF + Rerank", "Automated Eval Matrix", "12 Vitest suites"],
    image: "/citeeval-rag.svg",
    demoLink: "https://citeeval-rag.vercel.app/",
    githubLink: "https://github.com/AhmadFaseeh/citeeval-rag"
  },
  {
    id: "usda-video",
    title: "USDA Video Platform",
    subtitle: "Multilingual Food Education Video Platform",
    category: "Full-Stack Video Platform",
    period: "Aug 2026 to Oct 2026",
    featured: true,
    statusLabel: "Built for a client",
    tech: ["React.js", "TypeScript", "REST APIs", "i18next", "JWT", "Admin Dashboard"],
    description: "People needed a calm place to learn about food. I built a video home with clear categories, eight languages, and an admin who can see who watched, and for how long. Search and a QR code keep the next lesson one step away.",
    metrics: ["8-language i18next UI", "JWT admin dashboard", "Watch-time reporting", "Search suggestions & QR"],
    image: "/usda-video.svg",
    demoLink: "",
    githubLink: ""
  },
  {
    id: "gude-kiosk",
    title: "GUDE Windows Kiosk",
    subtitle: "Offline Touchscreen Kiosk for Gude Landfill Park",
    category: "Windows Kiosk · Electron",
    lane: "desktop",
    period: "Sep 2026 to Nov 2026",
    featured: true,
    statusLabel: "Built for a client",
    tech: ["Electron", "React.js", "TypeScript", "Vite", "electron-builder", "NSIS"],
    description: "A park kiosk cannot ask the wifi for permission. I made an offline Windows app visitors can swipe through in English, Spanish, and Traditional Chinese. If it stumbles, it gets back up. The floor should never feel the crash.",
    metrics: ["Offline local playback", "3-language touch UI", "NSIS per-machine installer", "Crash recovery"],
    image: "/gude-kiosk.svg",
    demoLink: "",
    githubLink: ""
  },
  {
    id: "cerahi-crm",
    title: "Cerahi Industries CRM",
    subtitle: "CRM and ERP for surgical manufacturing and worldwide export",
    category: "Full-Stack CRM",
    featured: true,
    tech: ["React", "TypeScript", "Vite", "Redux", "Node.js", "Express", "MongoDB", "Bootstrap"],
    description: "Cerahi makes surgical instruments and ships them across the world. I built the system the factory lives in. An inquiry becomes a lead, a paid invoice opens a production slot, and the order walks from the workshop to DHL, UPS, or FedEx. Invoices print clean, the books stay in double entry, and every change keeps the name of the person who made it.",
    metrics: ["Lead, invoice, and shipment", "Quarterly production slots", "Double entry accounts", "AfterShip carrier tracking"],
    image: "/cerahi_crm.png",
    demoLink: "",
    githubLink: "https://github.com/AhmadIntern"
  },
  {
    id: "mausam-x",
    title: "MausamX Live Weather",
    subtitle: "Real-Time 3D Weather & Live Doppler Radar Intelligence",
    category: "Full-Stack 3D Web App",
    featured: true,
    tech: ["React.js", "Three.js", "Vite", "Tailwind CSS", "REST API", "Doppler Radar", "OpenWeather"],
    description: "Weather should feel close, not buried. MausamX lets you move through live radar, the air you are breathing, and the week ahead, for almost any city you type.",
    metrics: ["Live Doppler radar & maps", "Real-time 3D Three.js weather", "Global multi-city AQI metrics"],
    image: "/mausam_x_v2.png",
    demoLink: "https://mausam-x.vercel.app/",
    githubLink: "https://github.com/AhmadFaseeh/MausamX"
  },
  {
    id: "cerahi-dentistry",
    title: "Cerahi Dentistry",
    subtitle: "Precision Medical & Dental Catalog Platform",
    category: "Front-end Web Application",
    featured: false,
    tech: ["Next.js", "Node.js", "TypeScript", "PostgreSQL", "REST API", "Tailwind CSS", "Docker"],
    description: "A dentist should find the right instrument without hunting. I built a clear catalog, with a Postgres backbone and pages that arrive already ready.",
    metrics: ["PostgreSQL indexing", "Fast SSR catalogue", "Production Docker container"],
    image: "/cerahi-dentistry.jpeg",
    demoLink: "https://cerahidentistry.com/",
    githubLink: "https://github.com/AhmadIntern"
  },
  {
    id: "cerahi-surgical",
    title: "Cerahi Surgical",
    subtitle: "Enterprise Surgical Instruments Manufacturer Catalog",
    category: "Next.js & Cloud Analytics",
    featured: false,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Redux Toolkit", "Recharts", "GSAP"],
    description: "Surgical tools deserve a catalog that feels as careful as the work. Search, charts, and quiet motion help a buyer find the piece they actually need.",
    metrics: ["1000+ SKU inventory", "Interactive analytics suite", "GSAP fluid micro-interactions"],
    image: "/cerahi_surgical.png",
    demoLink: "https://cerahi.com/",
    githubLink: "https://github.com/AhmadIntern"
  },
  {
    id: "tothewebpro",
    title: "ToTheWebPro",
    subtitle: "SEO Analysis Suite & Web Developer Tools Engine",
    category: "Full-Stack Web Utilities",
    featured: false,
    tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "SEO Suite", "GSAP", "Framer Motion"],
    description: "Developers lose hours to tiny unknowns. ToTheWebPro checks meta tags, speed, and the little diagnostics that tell you why a page feels heavy.",
    metrics: ["Core Web Vitals scoring", "Live Meta analyzer", "Instant API diagnostics"],
    image: "/tothewebpro.png",
    demoLink: "https://tothewebpro.com/",
    githubLink: "https://github.com/AhmadFaseeh"
  },
  {
    id: "cerahi-tsg",
    title: "Cerahi TSG",
    subtitle: "Sportswear & Apparel Dynamic E-Commerce Showcase",
    category: "E-Commerce",
    featured: false,
    tech: ["React.js", "Tailwind CSS", "Stripe", "Redux Toolkit", "GSAP", "Framer Motion"],
    description: "Clothes should feel alive on a screen before they ever reach a doorstep. I built the showcase, the cart, and a Stripe checkout that finishes what the story started.",
    metrics: ["Stripe webhook checkout", "Stateful cart architecture", "Fluid 60fps animations"],
    image: "/cerahi_tsg.png",
    demoLink: "https://cerahitsg.com/",
    githubLink: "https://github.com/AhmadFaseeh"
  }
];

export const SERVICES = [
  {
    num: "01",
    title: "Backends that stay calm",
    tagline: "Python (FastAPI), Node.js & NestJS",
    description: "I build APIs that stay fast when real people show up. The structure is quiet on purpose, so a new feature does not have to break an old promise.",
    deliverables: ["FastAPI & Express RESTful APIs", "JWT / OAuth2 Secure Authentication", "Database Architecture & Query Profiling", "Stripe / PayPal Payment Workflows"]
  },
  {
    num: "02",
    title: "AI that looks before it answers",
    tagline: "LangChain, CrewAI, RAG & LLMs",
    description: "I teach software to look through a company's own knowledge before it answers. The goal is a reply that feels helpful, not a guess dressed up as confidence.",
    deliverables: ["Autonomous Multi-Agent Routing", "RAG & VectorDB Search Engines", "n8n & Flowise Enterprise Automations", "Intelligent Customer Chatbots"]
  },
  {
    num: "03",
    title: "Web apps people enjoy opening",
    tagline: "React.js, Next.js & TypeScript ",
    description: "Screens should feel like they were made for a hand, not a spec sheet. React, Next.js, and a little motion, only where it helps someone find their way.",
    deliverables: ["Next.js SSR / App Router Platforms", "Interactive 3D / WebGL Three.js Experiences", "GSAP Smooth Motion & Micro-interactions", "95+ Lighthouse Score Optimization"]
  },
  {
    num: "04",
    title: "Shipping without the scare",
    tagline: "Docker, Vercel, Cloudflare & Redis",
    description: "I pack the app so it behaves the same on my laptop and on the server. Docker, Redis, Vercel, and Cloudflare are how I keep that promise when traffic arrives.",
    deliverables: ["Docker Compose Multi-Container Stacks", "Redis Query Caching & Rate Limiting", "CI/CD Pipeline Configurations", "Vercel & Cloudflare Edge Deployment"]
  }
];
export const TECH_STACK = [
  "Python", "FastAPI", "Docker", "Node.js", "TypeScript", "React", "Next.js", "PostgreSQL",
  "MongoDB", "Redis", "LangChain", "CrewAI", "Gemini API", "OpenAI", "RAG", "Vector DBs",
  "n8n", "GSAP", "Three.js", "Tailwind CSS", "Stripe", "GraphQL", "NestJS", "Electron", "i18next", "Git / GitHub"
];
export const RECOGNITIONS = [
  {
    title: "Outstanding Full-Stack & Backend Performance",
    issuer: "IT KUMAIL Engineering Team",
    date: "2025 to 2026",
    badge: "FROM THE TEAM",
    note: "The team noticed the backends that stayed up, and the AI pieces that actually helped a person finish a task."
  },
  {
    title: "Agentic AI & Workflow Automation Specialist",
    issuer: "Autonomous Systems Project",
    date: "2026",
    badge: "A QUIET WIN",
    note: "I built agents that know where to look first, so an answer comes from the right place instead of thin air."
  },
  {
    title: "Top Rated Freelance Delivery",
    issuer: "Upwork International Clients",
    date: "2025",
    badge: "FROM CLIENTS",
    note: "Strangers became repeat notes. They asked for React and Node, and they came back because the work felt looked after."
  }
];