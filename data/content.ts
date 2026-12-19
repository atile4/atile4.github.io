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
  tagline: "CS Junior at UC Irvine",
  email: "atticus1467@gmail.com",
  github: "https://github.com/atile4",
  linkedin: "https://linkedin.com/atticuswong4",
  resume: "/resume.pdf",
  about: [
    "I’m a third-year computer science student who likes building **software that makes everyday tasks simpler**. I’m most interested in *backend systems*, cloud infrastructure, and tools for developers.",
    "Outside of class I help run the campus coding club and contribute to open source.",
  ],
};

// `logo` is optional: put an image in /public/logos and use "/logos/yourfile.png".
export const experience: Experience[] = [
  {
    role: "Full Stack Software Engineer Intern",
    org: "Uplifty AI",
    when: "May – Aug 2026",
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
      "A course planning web app used by 30,000+ UC Irvine students, with course and professor search, class statistics, and reviews. Built with a 16-person team; client-side caching with Redux slices cut professor review API fetches by 15%.",
    tech: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "PostgreSQL",
      "Drizzle ORM",
      "Redux",
    ],
  },
  {
    title: "Patient Management System",
    description:
      "A Spring Boot system with microservices for patient records, billing, analytics, and auth behind an API gateway, communicating over gRPC and Kafka. All 5 services are containerized with Docker and tested against simulated AWS (ECS, EC2, VPC, MSK) using LocalStack.",
    tech: ["Java", "Spring Boot", "gRPC", "Kafka", "AWS"],
  },
  {
    title: "AnteaterAPI MCP",
    description:
      "An MCP server wrapping AnteaterAPI with 11 tools for UCI course discovery, program requirements, AP credit, degree-progress simulation, and eligibility planning. Batched retrieval, fuzzy search, and filtered payloads cut token usage by 60%.",
    tech: ["Python", "MCPServer", "Pydantic", "RapidFuzz"],
  },
];
