/**
 * Single source of truth for all portfolio content.
 * Synced with Priyesh_Khamar_Resume.pdf (Dec 2026).
 */

/**
 * Public site URL. Override with NEXT_PUBLIC_SITE_URL if you add a custom
 * domain later; otherwise production resolves to the Cloudflare Pages domain
 * and local development uses localhost.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === "production"
    ? "https://priyeshkhamar-portfolio.pages.dev"
    : "http://localhost:3000");

export const site = {
  name: "Priyesh Khamar",
  role: "Full-Stack Software Developer",
  tagline: "Production web, mobile and AI-integration software.",
  location: "Ahmedabad, India",
  email: "priyeshkhamar76@gmail.com",
  phone: "+91 95582 77906",
  github: "https://github.com/priyeshkhamar",
  linkedin: "https://linkedin.com/in/priyeshkhamar",
  url: siteUrl,
  description:
    "Full-stack developer with about 2 years of professional experience building production web and mobile apps. Sole frontend developer of a monitoring and SOAR platform used across 14 client organizations and 300+ managed devices, plus 5 MCP servers that let AI agents operate security and IT systems in plain language.",
} as const;

export const hero = {
  kicker: "Full-Stack Software Developer",
  headline: "Full-stack developer: web, mobile & AI.",
  sub: "Sole frontend developer of a production monitoring & SOAR platform: the React web app (~138 screens) and its React Native Android app (~145 screens). I also define the REST API contracts its Laravel backend and iOS app build against, and build MCP servers that let AI agents work with security and IT tools.",
} as const;

export const about = {
  kicker: "About",
  title: "From understanding the product to building it.",
  paragraphs: [
    "I started with an ERP internship in Angular and .NET, then moved to Attra Technologies, where I built a production React platform from an empty repo and took on the API contracts other teams depend on. More recently I've been building MCP servers and AI workflows on top of the same security and IT tools the platform monitors.",
  ],
  pillars: [
    {
      title: "Product understanding",
      body: "I scope features from the user's need first, so what ships solves the real problem.",
    },
    {
      title: "Ownership",
      body: "I stay with a feature from first commit to production fixes — no half-way hand-offs.",
    },
    {
      title: "Communication",
      body: "I write the API contract down, so backend, iOS and Android all build against one reference.",
    },
    {
      title: "Technical growth",
      body: "I take the unfamiliar problems — schema design, auth, integration — to keep learning.",
    },
  ],
} as const;

export type ExperienceItem = {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  outcomes: string[];
  links?: { label: string; href: string }[];
  stack: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: "Jan 2024 — Present",
    role: "Software Developer",
    company: "Attra Technologies",
    location: "Ahmedabad",
    summary:
      "Sole frontend developer of CIO 360 (web and Android), author of its REST API contracts, and builder of the MCP servers and AI workflows around it.",
    outcomes: [
      "Built the React.js web app (~138 screens) as the sole frontend developer, from scratch to production. It pulls live data from 17 security and IT tools into one dashboard for 9 staff users across 14 client organizations and 300+ managed devices.",
      "Built the React Native Android app (~145 screens) with full feature parity. Live on the Google Play Store.",
      "Defined 169 REST API endpoint contracts (schemas, request/response formats) for the Laravel backend, consumed by the web, Android and iOS clients, and wrote the technical specs and API docs for the 3-person external iOS/backend team.",
      "Designed and built 5 MCP servers exposing 37 tools, using AI-assisted development (Claude Code), so AI agents can work with ConnectSecure, NinjaOne, NIST NVD, Cytracom and a read-only database. Reads by default; every write action is gated behind explicit confirmation and rate limits.",
      "Building ZeroTouchIT (in development), an autonomous MSP platform: onboarding, provisioning and billing modules are built, provisioning a new client across NinjaOne, Autotask, Auvik, CIO 360 and Stripe from one signup flow, with an LLM-based plan recommender and an AI onboarding interview.",
    ],
    links: [{ label: "ZeroTouchIT (zerotouchit.ai)", href: "https://zerotouchit.ai" }],
    stack: ["React.js", "Redux", "React Native", "TypeScript", "Node.js", "Prisma", "REST contracts", "MCP", "Laravel (integration)", "iOS (integration)"],
  },
  {
    period: "Jan 2023 — Jul 2023",
    role: "Software Developer Intern",
    company: "Virtual Coders",
    location: "Ahmedabad",
    summary:
      "Shipped real ERP modules — my first taste of production-grade software.",
    outcomes: [
      "Built Asset Management and Recruitment ERP modules in Angular and .NET, improving internal workflow efficiency.",
      "Integrated with existing systems and tested end-to-end alongside senior developers.",
    ],
    stack: ["Angular", ".NET", "REST", "SQL"],
  },
];

export const education = [
  {
    kind: "Education",
    title: "B.Tech, Computer Science & Engineering",
    org: "Indus University",
    location: "Ahmedabad, India",
    period: "Graduated May 2024",
  },
  {
    kind: "Certification",
    title: "MERN Stack Development",
    org: "TOPS Technologies",
    location: "Ahmedabad, India",
    period: "Nov 2023 — Oct 2024",
  },
] as const;

export type Project = {
  featured?: boolean;
  /** Slug of the matching case study at /projects/[slug]. */
  slug: string;
  name: string;
  status: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    featured: true,
    slug: "cio-360",
    name: "CIO 360",
    status: "Production · Attra Technologies",
    tagline:
      "A monitoring, automation & SOAR platform — one operational view across an organization's tech stack, with automated response on top.",
    description:
      "Consolidates 17 security and IT tools into one dashboard, flags issues automatically and routes incidents to the right engineer. Used by 9 staff across 14 client organizations and 300+ managed devices. I built the React web app and the React Native Android app as the sole frontend developer.",
    highlights: [
      "Sole frontend developer of the React.js web app (~138 screens), live in production.",
      "React Native Android app (~145 screens) with full feature parity; live on the Google Play Store.",
      "Defined 169 REST API contracts that the Laravel backend, iOS and Android apps build against.",
      "One canonical schema across 17 vendor tools, with explicit error semantics.",
    ],
    stack: [
      "React.js",
      "React Native",
      "Redux",
      "REST API contracts",
      "Laravel (integration)",
      "iOS (integration)",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    slug: "zerotouchit",
    name: "ZeroTouchIT",
    status: "In development · Attra Technologies",
    tagline:
      "An autonomous MSP platform: one signup flow onboards, provisions and bills a new client across the tools an MSP runs on.",
    description:
      "Onboarding, provisioning and billing modules are built. A single signup provisions a new client across NinjaOne, Autotask, Auvik, CIO 360 and Stripe, with an LLM-based plan recommender and an AI onboarding interview on top.",
    highlights: [
      "Onboarding, provisioning and billing modules built.",
      "One signup flow provisions a client across NinjaOne, Autotask, Auvik, CIO 360 and Stripe.",
      "LLM plan recommender: website and DNS enrichment, Groq extraction, weighted scoring.",
      "AI onboarding interview streamed to the client with SSE.",
    ],
    stack: ["React.js", "TypeScript", "Node.js", "Prisma", "Stripe", "LLM integration (Groq)"],
    links: [{ label: "zerotouchit.ai", href: "https://zerotouchit.ai" }],
  },
  {
    slug: "portfolio",
    name: "This portfolio",
    status: "Open source · You're looking at it",
    tagline:
      "The site you're on — designed and built from scratch, every effect hand-rolled.",
    description:
      "A fully static Next.js 15 site: custom cursor engine, procedural three.js hero, scroll-pinned project deck and a ⌘K command palette — with the expensive parts lazy-loaded behind first paint.",
    highlights: [
      "Custom cursor and scroll-pinned card deck, hand-rolled with Motion + DOM.",
      "three.js hero lazy-loaded post-hydration, desktop-only — instant first paint.",
      "Fully static, reduced-motion aware, keyboard navigable, SEO-complete.",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Motion", "Three.js / R3F"],
    links: [
      { label: "GitHub", href: "https://github.com/priyeshkhamar/my-portfolio" },
      { label: "Live", href: "https://priyeshkhamar-portfolio.pages.dev" },
    ],
  },
  {
    slug: "erp-modules",
    name: "ERP Modules — Asset & Recruitment",
    status: "Internship · Virtual Coders",
    tagline:
      "Asset Management and Recruitment modules for an internal ERP, shipped during my internship.",
    description:
      "Built two full ERP modules in Angular and .NET that improved internal workflow efficiency — integrated with existing systems and tested end-to-end alongside senior developers.",
    highlights: [
      "Full CRUD modules with role-based flows in Angular + .NET.",
      "Integrated with the company's existing ERP systems.",
      "End-to-end testing before release.",
    ],
    stack: ["Angular", ".NET", "REST", "SQL"],
  },
];

export type SkillGroup = {
  title: string;
  caption: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    caption: "Where product meets the user.",
    items: [
      "React.js",
      "React Native",
      "Redux",
      "React Query",
      "JavaScript (ES6+)",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "Responsive UI",
    ],
  },
  {
    title: "Backend",
    caption: "Contracts and services that hold up.",
    items: [
      "Node.js",
      "Express.js",
      "Prisma ORM",
      "REST API Design",
      "API Contract Documentation",
      "OAuth 2.0",
      "JWT",
      "Stripe integration",
    ],
  },
  {
    title: "AI & Integrations",
    caption: "Connecting AI agents to real systems.",
    items: [
      "Model Context Protocol (MCP)",
      "LLM tool integration",
      "AI agent workflows (Hatz.ai)",
    ],
  },
  {
    title: "Databases",
    caption: "The data behind the product.",
    items: ["MongoDB", "MySQL", "SQL"],
  },
  {
    title: "Tools",
    caption: "The daily workbench.",
    items: ["Git & GitHub", "Postman", "npm", "AI-assisted development tools"],
  },
  {
    title: "Engineering Practices",
    caption: "How the work stays trustworthy.",
    items: ["Agile / Scrum", "API Contract Design", "API Documentation"],
  },
];

export const contact = {
  kicker: "Contact",
  title: "Let's talk.",
  body: "I'm looking for roles where I can take features from idea through to production. Email is the best way to reach me.",
} as const;

export type NavLink = { label: string; href: string };
/**
 * Section links use `/#hash` (not `#hash`) so they also work from inner
 * routes like /projects/[slug] and /resume.
 */
export const navLinks: NavLink[] = [
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
