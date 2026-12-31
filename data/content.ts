export type Experience = {
  role: string;
  org: string;
  when: string;
  logo?: string;
  bullets: string[];
};
export type Project = {
  title: string;
  when?: string;
  logo?: string;
  description: string;
  tech: string[];
  href?: string;
};

export const profile = {
  name: "Atticus Wong",
  firstName: "Atticus",
  tagline: "2nd year Computer Science major @ UC Irvine",
  email: "atticus1467@gmail.com",
  github: "https://github.com/atile4",
  linkedin: "https://www.linkedin.com/in/atticuswong4/",
  resume: "/resume.pdf",
  about: [
    "Looks like you made your way here. Hi 👋",
    "My name is **Atticus**, and I'm a 2nd year CS major at UC Irvine. I build full stack apps, end-to-end data pipelines, and backend services.",
    "Currently, I'm part of UCI's [ICS Student Council](https://studentcouncil.ics.uci.edu/) working on [AntAlmanac Planner](https://antalmanac.com/planner). I'm also a part of [Google Developer Groups @ UCI](https://gdguci.vercel.app/) on the projects and outreach team.",
    "I also love learning new technologies, both modern and old. Right now, I'm learning about MCP's, Blockchain, as well as system design like databases and networks.",
  ],
  extendedAbout: [
    "Looks like you made your way here. Hi 👋",
    "My name is **Atticus**, and I'm a 2nd year CS major at UC Irvine. I build full stack apps, end-to-end data pipelines, and backend services.",
    "Currently, I'm part of UCI's [ICS Student Council](https://studentcouncil.ics.uci.edu/) working on [AntAlmanac Planner](https://antalmanac.com/planner), a course-planning app used by more than 30,000 UCI students. I'm also on the projects and outreach team for [Google Developer Groups @ UCI](https://gdguci.vercel.app/).",
    "My projects and experience have taken me across several areas of software engineering, from building web apps and backend services to working with data pipelines, OCR, and retrieval-augmented generation. I enjoy taking a problem from its user-facing needs through the systems and infrastructure that make a solution work.",
    "I also love learning new technologies, both modern and old. Right now, I'm learning about MCPs and blockchain, as well as system design topics like databases and networks.",
  ],
};

export const experience: Experience[] = [
  {
    role: "Full Stack Software Engineer Intern",
    org: "Uplifty AI",
    when: "May – Aug 2026",
    logo: "/logos/uplifty_ai.jpg",
    bullets: [
      "Cut production errors by 20% by isolating dev, test, and production PostgreSQL environments for 40+ developers, using Migra and Flyway to keep them in parity.",
      "Built unit-testable backend logic (Predicate Store) for 4 school-ranking email triggers covering rank changes, baseline tracking, stability checks, and fire-cap windows.",
      "Improved campus map loading speed by 35% and cut average Supabase API requests by 75% with client-side caching in AsyncStorage and in-memory state.",
    ],
  },
  {
    role: "Lead Software Engineer",
    org: "PetMap",
    when: "Apr 2026 – Present",
    bullets: [
      "Lead a team of 5 developers: onboarding new members, running regular check-ins, and organizing and assigning tasks.",
      "Replaced the deprecated client-side chat report/block with REST API endpoints that authorize on the server using verified JWT-derived identities.",
      "Automated user story creation with a Claude Projects workflow that synthesizes codebase and product context, cutting manual draft time by over 80% at zero tooling cost.",
    ],
  },
  {
    role: "AI Engineer Extern",
    org: "Pfizer",
    when: "Aug – Oct 2026",
    bullets: [
      "Built Python AI pipelines that process pharmaceutical vendor files with OCR (Tesseract, PaddleOCR) and RAG for automated data extraction and classification.",
      "Developed a RAG-based document retrieval system with LlamaIndex, tuning chunking and integrating open-source LLMs (Mistral, Phi-2).",
      "Boosted retrieval precision by combining dense vector search (FAISS) with BM25 keyword search and adding a cross-encoder reranking step.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "AntAlmanac Planner",
    description:
      "A course planning web app used by 30,000+ UC Irvine students.",
    tech: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "PostgreSQL",
      "Drizzle ORM",
      "Redux",
    ],
    logo: "/logos/antalmanac.png",
    href: "https://antalmanac.com/planner",
  },
  {
    title: "Soccer Lineup Organizer",
    description:
      "A full-stack web app for soccer coaches to manage lineups with AYSO guidelines.",
    tech: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
    logo: "/logos/slo.png",
    href: "https://github.com/atile4/soccer-lineup-organizer",
  },
  {
    title: "Patient Management System",
    description:
      "A Spring Boot system with microservices for patient records, billing, analytics, and auth behind an API gateway.",
    tech: ["Java", "Spring Boot", "gRPC", "Kafka", "AWS"],
    href: "https://github.com/atile4/patient-management",
  },
  {
    title: "AnteaterAPI MCP",
    description:
      "An MCP server wrapping AnteaterAPI with tools for course planning and discovery help",
    tech: ["Python", "MCPServer", "Pydantic", "RapidFuzz"],
    href: "https://github.com/atile4/anteater-api-mcp",
  },
  {
    title: "SQLite Clone",
    description: "Simple implementation of SQLite built from scratch",
    tech: ["C", "RSpec"],
    href: "https://github.com/atile4/sqlite-clone",
  },
  {
    title: "Crypto Pipeline",
    description:
      "Pipeline that ingests and filters crypto data from Coinbase for analysis",
    tech: ["Java, Kafka, Spring Boot", "PostgreSQL", "Websocket"],
    href: "https://github.com/atile4/crypto-pipeline",
  },
  {
    title: "WattTime (AWS Cloudhacks 2025)",
    description:
      "A serverless AWS backend, that uses real-time weather data and the NVIDIA NIM API to recommend cost-effective times for homeowners to run high-energy appliances.",
    tech: [
      "Vite",
      "AWS Lambda",
      "Step Functions",
      "DynamoDB",
      "SES",
      "NVIDIA NIM",
    ],
    href: "https://github.com/martintran23/zotwatt",
  },
  {
    title: "ZotControl (IrvineHacks 2025)",
    description:
      "A real-time hand gesture recognition system, that turns hand movements into cursor, click, scroll, and zoom controls.",
    tech: ["Python", "OpenCV", "MediaPipe"],
    href: "https://github.com/atile4/gesture-detector",
  },
  {
    title: "El Niño Climate Data Analysis",
    description:
      "Exploratory analysis of 200,000 climate observations (1980–1996) with logistic regression classifiers predicting El Niño occurrences.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "scikit-learn"],
    href: "https://github.com/atile4/El_Nino_Analysis",
  },
];
