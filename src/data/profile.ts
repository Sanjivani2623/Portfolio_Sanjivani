export const profile = {
  name: "Sanjivani Prajapal Shendre",
  shortName: "sanjivani",
  role: "Software Engineer",
  title: "Full Stack Software Engineer | AI Enthusiast",
  headline: ["Creating with logic.", "Building with purpose."],
  intro:
    "Hi, I'm Sanjivani. I'm a Software Engineer who loves building scalable solutions and exploring AI.",
  location: "Surat, India (open to relocation)",
  email: "shendresanjivani@gmail.com", // TODO confirm: mockup showed sanjivani.shendre@gmail.com
  linkedin: "https://www.linkedin.com/in/sanjivani-shendre-141913259",
  github: "https://github.com/Sanjivani2623",
  scholar: "https://scholar.google.com/citations?user=3gWDJBAAAAAJ&hl=en",
  resume: "/Sanjivani_Shendre_Resume.pdf",
  photo: "/sanjivani.jpg",
  stats: [
    { label: "Research papers", value: 10, suffix: "+" },
    { label: "Projects built", value: 7, suffix: "" },
    { label: "Internships", value: 3, suffix: "" },
    { label: "GPA", value: 9.48, suffix: "" },
  ],
};

export const navLinks = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Publications", href: "#publications" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const experience = [
  {
    period: "Sep 2026 – Present",
    org: "Caesars Republica (Caesars Realm)",
    role: "Software Engineer Intern",
    bullets: [
      "Rebuilt shared applicant, agency, admin and prospect workflows across Visafy.eu and the internal CRM, contributing 40+ reusable React components and 35+ backend service modules.",
      "Built an OpenAI-powered job approval workflow with structured-output prompting, confidence-based auto-approval and human-review escalation.",
      "Removed subscription billing race conditions with 18 conditional DynamoDB writes for concurrency-safe plan upgrades.",
      "Built a 3-step CRM email workflow with reply detection and scheduled follow-ups using AWS Lambda and EventBridge.",
      "Added 150+ backend tests, 75+ Playwright E2E tests and k6 performance benchmarks.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Python", "DynamoDB", "AWS Lambda", "EventBridge", "Playwright", "k6"],
  },
  {
    period: "Jan – Jul 2026",
    org: "Oracle",
    role: "Project Intern",
    bullets: [
      "Modernized legacy telemetry infrastructure for OCSM, rewriting and unit-testing core Python KPI pipelines.",
      "Designed a full-stack Inventory Management Tool (Flask, Oracle JET, MySQL, NGINX) replacing manual tracking.",
      "Raised automated test coverage by 30% with pytest suites across OCSM and OCCAS.",
    ],
    stack: ["Python", "Flask", "Oracle JET", "MySQL", "NGINX", "Linux", "pytest"],
  },
  {
    period: "Oct – Dec 2024",
    org: "Infosys Springboard",
    role: "AI Intern",
    bullets: ["Developed a lightweight face recognition system using Agile methodology."],
    stack: ["Python", "Computer Vision"],
  },
  {
    period: "2022 – 2026",
    org: "Amrita Vishwa Vidyapeetham, Bengaluru",
    role: "B.Tech in Computer Science and Engineering (AI)",
    bullets: [
      "GPA 9.48 / 10 (department rank 6).",
      "Treasurer, ACM-W ASEB (2023-24): led 20+ members and organized workshops, talks and hackathons.",
    ],
    stack: [],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C"] },
  {
    group: "Frameworks & Databases",
    items: ["Flask", "FastAPI", "React.js", "Next.js", "Oracle JET", "MySQL", "PostgreSQL", "DynamoDB", "PyTorch", "TensorFlow"],
  },
  {
    group: "AI / LLM Tooling",
    items: ["LLMs", "OpenAI API", "MCP", "RAG", "Prompt Engineering", "Transformer Embeddings", "Model Optimization"],
  },
  {
    group: "Testing",
    items: ["Unit Testing", "E2E Testing", "Performance Testing", "Integration Testing", "pytest", "Playwright", "k6", "Debugging"],
  },
  {
    group: "Concepts & Tools",
    items: ["REST APIs", "Git", "GitHub Actions", "CI/CD", "Docker", "AWS", "Linux", "DSA", "OOP", "DBMS", "AI/ML", "NLP", "AI-Assisted Development", "Computer Networks"],
  },
];

export const certifications = [
  { title: "Claude Certified Developer – Foundations", issuer: "Anthropic", date: "Dec 2026" },
  { title: "IBM Data Analyst", issuer: "Coursera", date: "" },
  { title: "Google Cloud Computing Foundations", issuer: "Google Cloud", date: "" },
  { title: "Research Publications", issuer: "IEEE / Springer", date: "10+ papers" },
];
