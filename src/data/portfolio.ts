// ---------------------------------------------------------------------------
// All portfolio content lives here. Edit these values to update the site —
// none of the component files need to change for a text/link update.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Krishnendu Dutta",
  handle: "krishnendudutta",
  role: "Full Stack Developer",
  tagline:
    "Building scalable web applications, contributing to open source, and turning ideas into production-ready products.",
  location: "West Bengal, India",
  university: "JIS University",
  degree: "B.Tech, Computer Science Engineering",
  email: "krishnendu125dutta@example.com", // TODO: replace with your real email
  socials: {
    github: "https://github.com/dev-krish", // TODO
    linkedin: "www.linkedin.com/in/krishnendu-dutta-5a1512384", // TODO
    twitter: "https://x.com/_Krish_07_", // TODO
    resume: "/resume.pdf", // TODO: link to resume PDF
  },
};

export const stats = [
  { value: "20+", label: "merged PRs", diff: "+" },
  { value: "10+", label: "production repos touched", diff: "+" },
  { value: "8+", label: "shipped projects", diff: "+" },
  { value: "3", label: "Production Apps Shipped", diff: "+" },
];

// Journey rendered as a commit log — order carries real meaning here,
// so a chronological log is honest structure, not decoration.
export const journey = [
  {
    hash: "a1e4f9c",
    title: "began learning web development",
    detail: "HTML, CSS, and the first `console.log`.",
  },
  {
    hash: "b7d2a03",
    title: "went fluent in JavaScript",
    detail: "Closures, async/await, the DOM — the language actually clicked.",
  },
  {
    hash: "c93f1e6",
    title: "picked up React & Next.js",
    detail: "Started thinking in components instead of pages.",
  },
  {
    hash: "d4a8b21",
    title: "added Node.js & Express on the backend",
    detail: "REST APIs, auth flows, and databases entered the stack.",
  },
  {
    hash: "e56c7d0",
    title: "shipped first full-stack projects",
    detail: "Whisper, Resume Maker, and a run of clone builds to drill fundamentals.",
  },
  {
    hash: "f0912ab",
    title: "started freelancing",
    detail: "Real clients, real constraints, real deadlines.",
  },
  {
    hash: "1a2b3c4",
    title: "opened first pull requests on Elixpo",
    detail: "Auth, Cloudflare D1, and landing pages in production code.",
  },
  {
    hash: "5d6e7f8",
    title: "entered hackathons",
    detail: "Shipping under a 24-48 hour clock.",
  },
  {
    hash: "HEAD",
    title: "learning Java for DSA, exploring AI integration",
    detail: "Currently deepening system design and backend architecture.",
    current: true,
  },
];

export const skillGroups = [
  {
    label: "languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "C", "C++", "HTML", "CSS"],
  },
  {
    label: "frontend",
    items: ["React", "Next.js", "Tailwind CSS", "shadcn/ui", "Redux Toolkit", "Zustand", "Three.js"],
  },
  {
    label: "backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "NextAuth", "OAuth"],
  },
  {
    label: "data",
    items: ["MongoDB", "MySQL", "SQL", "Cloudflare D1"],
  },
  {
    label: "cloud & deploy",
    items: ["Vercel", "Cloudflare Pages", "Render", "OpenNext", "Wrangler"],
  },
  {
    label: "tooling",
    items: ["Git", "GitHub", "Docker", "Postman", "Bruno", "DBeaver", "Linux"],
  },
  {
    label: "currently learning",
    items: ["Java DSA", "System Design", "AI / Machine Learning", "Backend Architecture"],
    current: true,
  },
];

export const projects = [
  {
    name: "StackAtlas",
    description:
      "GitHub repository analysis platform that scores repo health and resume-readiness, then lets you chat with the codebase directly.",
    tags: ["Next.js", "NextAuth", "MongoDB", "AI"],
    highlights: ["Repository health scoring", "Resume project scoring", "AI chat with repositories"],
    link: "#", // TODO
    repo: "#", // TODO
    status: "In progress",
  },
  {
    name: "Whisper",
    description:
      "Real-time MERN chat application with authenticated rooms and a responsive, low-latency messaging UI.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    highlights: ["Real-time messaging", "Authentication", "Responsive UI"],
    link: "#", // TODO
    repo: "#", // TODO
    status: "Shipped",
  },
  {
    name: "Resume Maker",
    description: "A resume generation app for turning structured input into a clean, exportable resume.",
    tags: ["React", "Next.js"],
    highlights: ["Template-driven generation", "Live preview"],
    link: "#", // TODO
    repo: "#", // TODO
    status: "Shipped",
  },
  {
    name: "Notique AI",
    description: "An AI-focused product concept exploring note-taking augmented by language models.",
    tags: ["AI", "Product"],
    highlights: ["Concept & prototype"],
    link: "#", // TODO
    repo: "#", // TODO
    status: "Concept",
  },
  {
    name: "Socify",
    description: "A social networking platform concept built to explore feed architecture and social graphs.",
    tags: ["Product", "Full Stack"],
    highlights: ["Concept & prototype"],
    link: "#", // TODO
    repo: "#", // TODO
    status: "Concept",
  },
  {
    name: "Clone Series",
    description:
      "Spotify, Amazon, and YouTube front-end clones built to drill layout, state, and UI fundamentals against real reference products.",
    tags: ["React", "UI"],
    highlights: ["Spotify Clone", "Amazon Clone", "YouTube Clone"],
    link: "#", // TODO
    repo: "#", // TODO
    status: "Shipped",
  },
];

// Open source contributions, framed like PR diffs.
export const openSource = {
  intro:
    "Active contributor to the many Open Source Projects.",
  prs: "Some of my Open Source PRs fetched live from my github",
  contributions: [
    { area: "Authentication", detail: "Implemented and hardened auth flows across services." },
    { area: "Cloudflare D1", detail: "Schema design and query work on edge-native data." },
    { area: "Conversation ownership", detail: "Fixed access-control logic on chat records." },
    { area: "API improvements", detail: "Cleaned up and extended internal REST endpoints." },
    { area: "Tier-based feature limits", detail: "Built usage gating for free vs. paid tiers." },
    { area: "Landing page improvements", detail: "Redesigned marketing surfaces for consistency." },
    { area: "Bug fixes", detail: "Chased down and closed production issues." },
    { area: "Database migrations", detail: "Planned and executed schema migrations safely." },
  ],
};

export const experience = [
  {
    role: "Full Stack Intern",
    org: "Flyrank AI",
    period: "Internship",
    detail: "Worked across the stack on production features in a fast-moving AI product team.",
  },
  {
    role: "Freelance Developer",
    org: "Independent",
    period: "Ongoing",
    detail:
      "Delivered full-stack projects for real clients — scoping, building, and shipping outside academic constraints.",
  },
  {
    role: "Open Source Contributor",
    org: "  ",
    period: "Ongoing",
    detail: "20+ merged pull requests across chat, accounts, blogs, and URL-shortening products.",
  },
];

export const philosophy = [
  "Learn by building.",
  "Prefer production-ready solutions over shortcuts.",
  "Understand fundamentals instead of copying tutorials.",
  "Contribute to real-world software.",
  "Continuously improve through open source and personal projects.",
];
