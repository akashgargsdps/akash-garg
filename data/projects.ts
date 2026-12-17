export type ProjectCategory =
  | "Integration"
  | "Microservices"
  | "AI & Agentic"
  | "Cloud & Data";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  kind: "ingress" | "router" | "service" | "vendor" | "storage";
}

export interface ProjectItem {
  slug: string;
  title: string;
  oneLineSummary: string;
  role: string;
  period: string;
  domain: string;
  categories: ProjectCategory[];
  tech: string[];
  keyOutcome: string;
  coverImage: string;
  coverAlt: string;
  isPlaceholder?: boolean;
  placeholderLabel?: string;
  liveUrl?: string;
  githubUrl?: string;
  hasCaseStudy: boolean;
  caseStudy: {
    confidentialityNotice?: string;
    problem: string;
    approach: string[];
    architectureSummary: string;
    architectureNodes: ArchitectureNode[];
    results: string[];
  };
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Integration",
  "Microservices",
  "AI & Agentic",
  "Cloud & Data",
];

export const projects: ProjectItem[] = [
  {
    slug: "ups-middleware-vendor-integration",
    title: "UPS Middleware & Vendor Integration",
    oneLineSummary:
      "High-throughput Apache Camel & Spring Boot aggregation layer across 3 external vendors inside a 287+ microservice ecosystem.",
    role: "Senior Java Developer & Team Lead (7–8 devs)",
    period: "2023 – Present",
    domain: "Enterprise Logistics (Generalized Case Study)",
    categories: ["Integration", "Microservices", "Cloud & Data"],
    tech: [
      "Java",
      "Spring Boot",
      "Apache Camel",
      "Multicast / Split-Aggregate",
      "XML / JSON / CV2",
      "ActiveMQ",
      "WebSphere MQ",
      "Azure DevOps",
    ],
    keyOutcome: "35% faster API response (800 ms → 520 ms) at 200K+ req/day",
    coverImage: "/images/project-ups-architecture.png",
    coverAlt:
      "Abstract blueprint architecture diagram showing parallel Apache Camel multicast across three external vendor nodes",
    liveUrl: undefined, // Proprietary enterprise system
    githubUrl: undefined, // Proprietary enterprise repository
    hasCaseStudy: true,
    caseStudy: {
      confidentialityNotice:
        "Generalized case study derived from enterprise logistics middleware work. Internal service identifiers, partner names, and proprietary schemas are intentionally excluded.",
      problem:
        "Within a 287+ microservice middleware platform bridging legacy cores, internal applications, and external logistics vendors, multi-vendor aggregation routes experienced an 800 ms average API response time under 200K+ daily requests due to sequential external calls and payload translation overhead.",
      approach: [
        "Built 25+ Java and Spring Boot microservices from scratch while leading a 7–8 developer team through design and code reviews.",
        "Engineered Apache Camel routes leveraging XML, JSON, and Canonical Data Model (CV2) transformations across REST, ActiveMQ, and WebSphere MQ (WMQ) channels.",
        "Refactored sequential multi-vendor orchestration into parallel Multicast with Split/Aggregate correlation to dispatch all three external vendor calls concurrently.",
        "Adopted Claude Code and Model Context Protocol (MCP) tools in daily workflows for code generation, debugging, JUnit test authoring, and documentation, improving team efficiency by ~25%.",
      ],
      architectureSummary:
        "Client REST/MQ ingress enters an Apache Camel canonical normalization stage (XML/JSON/CV2), fans out concurrently via Parallel Multicast to three external vendor adapters, merges responses in a deterministic Aggregator, and emits a unified response.",
      architectureNodes: [
        {
          id: "ingress",
          label: "API / Broker Ingress",
          sublabel: "REST + ActiveMQ / WMQ",
          kind: "ingress",
        },
        {
          id: "camel-router",
          label: "Apache Camel Router",
          sublabel: "XML / JSON / CV2 Transform",
          kind: "router",
        },
        {
          id: "vendor-fanout",
          label: "Parallel Multicast",
          sublabel: "3 External Vendors (Concurrent)",
          kind: "vendor",
        },
        {
          id: "aggregator",
          label: "Split / Aggregate",
          sublabel: "520 ms Avg Response",
          kind: "service",
        },
      ],
      results: [
        "35% reduction in average API response time (800 ms down to 520 ms).",
        "Sustained 200K+ requests/day across integrated vendor and legacy channels.",
        "25+ production microservices delivered from scratch within a 287+ service ecosystem.",
        "~25% team efficiency gain integrating Claude Code & MCP into daily development.",
      ],
    },
  },
  {
    slug: "avis-connected-car-dashboard",
    title: "Avis Connected Car Dashboard",
    oneLineSummary:
      "Microservices and REST APIs automating geo-tagging, lock/unlock, billing, fuel, and odometer workflows for Connected Car Stations.",
    role: "Java Developer & Mentor (4–5 juniors)",
    period: "2021 – 2023",
    domain: "Connected Car Operations (Generalized Case Study)",
    categories: ["Microservices", "Integration"],
    tech: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "JUnit",
      "Agile",
    ],
    keyOutcome: "~50% fewer manual interventions (10 → 5) via workflow automation",
    coverImage: "/images/project-avis-architecture.png",
    coverAlt:
      "Abstract blueprint diagram of Connected Car Station telemetry and dashboard automation microservices",
    liveUrl: undefined,
    githubUrl: undefined,
    hasCaseStudy: true,
    caseStudy: {
      confidentialityNotice:
        "Generalized case study of internal Connected Car Station platform work. Proprietary fleet identifiers and internal APIs are omitted.",
      problem:
        "Connected Car Station operations—spanning vehicle geo-tagging, remote lock/unlock, fuel tracking, odometer reads, and billing—required frequent manual interventions across station workflows.",
      approach: [
        "Developed modular Java microservices and REST APIs covering geo-tagging, vehicle lock/unlock, billing, fuel, and odometer operations.",
        "Integrated real-time geotagging and operational metrics directly into the Connected Car Dashboard to automate billing and station handoffs.",
        "Mentored 4–5 junior developers on Java, Spring Boot, microservice design, integration patterns, and production troubleshooting.",
      ],
      architectureSummary:
        "Vehicle telemetry and station events flow through dedicated Java/Spring Boot domain microservices, surfacing normalized state and automated billing triggers into the Connected Car Dashboard.",
      architectureNodes: [
        {
          id: "station-events",
          label: "Vehicle & Station Events",
          sublabel: "Geo-tag, Lock/Unlock, Fuel, Odometer",
          kind: "ingress",
        },
        {
          id: "domain-apis",
          label: "Domain Microservices",
          sublabel: "Java + Spring Boot REST APIs",
          kind: "service",
        },
        {
          id: "automation",
          label: "Billing & Workflow Engine",
          sublabel: "Automated Station Rules",
          kind: "router",
        },
        {
          id: "ccs-dashboard",
          label: "CCS Dashboard",
          sublabel: "Operational Metrics View",
          kind: "storage",
        },
      ],
      results: [
        "Reduced manual operational interventions by ~50% (from 10 down to 5).",
        "Automated end-to-end station billing and geo-tagging visibility.",
        "Upskilled 4–5 junior developers in Spring Boot microservices and debugging.",
      ],
    },
  },
  {
    slug: "cvs-ocr-document-processing",
    title: "CVS OCR Document Processing",
    oneLineSummary:
      "Spring Boot & Tess4J OCR middleware automating scanned medical record extraction, validation, and PostgreSQL persistence.",
    role: "Java Developer",
    period: "2019 – 2021",
    domain: "Healthcare Middleware (Generalized Case Study)",
    categories: ["Microservices", "Integration", "Cloud & Data"],
    tech: [
      "Java",
      "Spring Boot",
      "Tess4J (Tesseract)",
      "REST APIs",
      "PostgreSQL",
    ],
    keyOutcome:
      "~65% less manual data entry; ~55–60% faster record processing (8 → 3–4 min)",
    coverImage: "/images/project-cvs-architecture.png",
    coverAlt:
      "Abstract blueprint diagram of Tess4J OCR extraction pipeline feeding PostgreSQL and review forms",
    liveUrl: undefined,
    githubUrl: undefined,
    hasCaseStudy: true,
    caseStudy: {
      confidentialityNotice:
        "Generalized case study of healthcare middleware and OCR document automation. Patient data, internal endpoints, and proprietary vendor details are excluded.",
      problem:
        "Operators processing scanned healthcare documents faced high manual data-entry overhead and an average 8-minute turnaround per record across legacy and vendor systems.",
      approach: [
        "Built Java/Spring Boot middleware microservices and REST APIs connecting legacy systems and external vendors with PostgreSQL persistence.",
        "Integrated Tess4J (Tesseract OCR) into the Java backend to automate text extraction and field-level validation from scanned documents.",
        "Generated pre-populated review forms from validated OCR output so reviewers only verify exceptions instead of re-keying documents.",
      ],
      architectureSummary:
        "Scanned documents enter a Spring Boot ingestion API, pass through Tess4J text extraction and field-level validation rules, persist structured records in PostgreSQL, and populate pre-filled review forms.",
      architectureNodes: [
        {
          id: "scan-ingress",
          label: "Document Ingestion API",
          sublabel: "Spring Boot REST Endpoint",
          kind: "ingress",
        },
        {
          id: "tess4j",
          label: "Tess4J OCR Engine",
          sublabel: "Text Extraction + Field Validation",
          kind: "router",
        },
        {
          id: "postgres",
          label: "PostgreSQL Store",
          sublabel: "Validated Structured Records",
          kind: "storage",
        },
        {
          id: "review-form",
          label: "Pre-Populated Review UI",
          sublabel: "3–4 min Turnaround",
          kind: "service",
        },
      ],
      results: [
        "Cut manual data-entry effort by ~65%.",
        "Reduced record processing time by ~55–60% (from 8 minutes to 3–4 minutes).",
        "Reliable PostgreSQL persistence integrated across legacy and vendor boundaries.",
      ],
    },
  },
  {
    slug: "vault-zero-knowledge-mobile-vault",
    title: "Vault — Zero-Knowledge Password & File Vault",
    oneLineSummary:
      "Local-first React Native & Expo mobile vault securing credentials and chunked files on-device with Argon2id, XChaCha20-Poly1305 AEAD, SQLCipher, and serverless Google Drive appDataFolder sync.",
    role: "Creator & Mobile Security Architect",
    period: "2026",
    domain: "Zero-Knowledge Mobile Security (Android & iOS)",
    categories: ["Cloud & Data", "Integration"],
    tech: [
      "React Native",
      "Expo (SDK 58)",
      "TypeScript",
      "libsodium (Argon2id / XChaCha20-Poly1305)",
      "SQLCipher",
      "React Native Skia",
      "Google Drive API",
    ],
    keyOutcome:
      "Serverless zero-knowledge mobile vault with EAS APK/AAB releases & Drive sync",
    coverImage: "/images/project-vault-architecture.jpg",
    coverAlt:
      "Blueprint architecture diagram for Vault showing Argon2id KEK wrapping, XChaCha20-Poly1305 AEAD, SQLCipher DB, and Google Drive appDataFolder sync",
    liveUrl: "https://akashgargsdps.github.io/Vault/",
    githubUrl: "https://github.com/akashgargsdps/Vault",
    hasCaseStudy: true,
    caseStudy: {
      problem:
        "Users storing sensitive passwords, cards, notes, and private documents often have to trust proprietary cloud servers or accept opaque database storage where plaintexts or encryption keys could be exposed in a server breach.",
      approach: [
        "Engineered a client-side zero-knowledge key hierarchy: Master Password plus a random 16-byte salt derives a 256-bit Key Encryption Key (KEK) via Argon2id (64 MiB, 3 iterations) that wraps a random Data Encryption Key (DEK).",
        "Encrypted every vault entry with XChaCha20-Poly1305 bound to item-versioned AAD (item:<id>:v<version>), and streamed attachments in 4 MiB chunks into opaque <fileId>.venc blobs with FINAL chunk authentication.",
        "Stored encrypted local state in SQLCipher keyed by a BLAKE2b subkey derived from the unlocked DEK, paired with Keychain/Keystore biometric gating (BIOMETRY_CURRENT_SET) and persistent brute-force lockout.",
        "Added server-less cross-device sync via Google Drive hidden drive.appdata using changes.list delta caching, headRevisionId optimistic locking, key-mismatch restore/replace recovery, and offline .vault backups alongside 3D Skia & Reanimated security visuals.",
      ],
      architectureSummary:
        "Master Password passes through Argon2id to unwrap the DEK in device memory, unlocking SQLCipher local storage and XChaCha20-Poly1305 record/file encryption before deltas optionally sync as opaque ciphertexts to Google Drive appDataFolder.",
      architectureNodes: [
        {
          id: "argon2-kek",
          label: "Argon2id & Hardware Lock",
          sublabel: "Salt + 64 MiB KDF → Keychain DEK",
          kind: "ingress",
        },
        {
          id: "xchacha-aead",
          label: "XChaCha20-Poly1305 AEAD",
          sublabel: "Versioned AAD + 4 MiB File Chunks",
          kind: "router",
        },
        {
          id: "sqlcipher-cache",
          label: "SQLCipher Local Cache",
          sublabel: "BLAKE2b Subkey + Biometric Gate",
          kind: "storage",
        },
        {
          id: "drive-appdata",
          label: "Drive appDataFolder Sync",
          sublabel: "Delta Caching + headRevisionId",
          kind: "vendor",
        },
      ],
      results: [
        "Shipped production Android .apk (versionCode 5) and Play Store .aab (versionCode 6) via EAS Cloud with verified Jest cryptographic/sync suites, TypeScript strict check, and Expo lint.",
        "Published full zero-knowledge security specification (SECURITY.md), Google OAuth drive.appdata verification pages, and scannable QR install hub via GitHub Pages.",
      ],
    },
  },
  {
    slug: "project-showcase-mcp",
    title: "Project Showcase MCP",
    oneLineSummary:
      "TypeScript MCP server that indexes GitHub repositories, detects stacks, captures Playwright screenshots, and exports verified portfolio JSON.",
    role: "Author & Maintainer",
    period: "2026",
    domain: "Open-Source Developer Tooling & MCP",
    categories: ["AI & Agentic", "Integration"],
    tech: [
      "TypeScript",
      "MCP SDK",
      "Octokit",
      "Playwright",
      "Express",
      "Zod",
      "Vitest",
    ],
    keyOutcome:
      "6 MCP tools, Playwright desktop/mobile capture & cached LLM verification",
    coverImage: "/images/project-placeholder-ai.png",
    coverAlt:
      "Architecture diagram for Project Showcase MCP connecting GitHub API, Playwright capture, and portfolio export",
    liveUrl: undefined,
    githubUrl: "https://github.com/akashgargsdps/project-showcase-mcp",
    hasCaseStudy: true,
    caseStudy: {
      problem:
        "Keeping developer portfolios accurate across live deployments, tech stacks, and screenshots requires repetitive manual updates and risks stale or inaccurate project claims.",
      approach: [
        "Built a Model Context Protocol (MCP) server in TypeScript exposing 6 tools, 1 resource, and 1 prompt over Octokit GitHub indexing.",
        "Automated desktop (1280×800) and mobile (390×844) screenshot capture via Playwright with GitHub Releases asset hosting.",
        "Added Zod schema validation, SSRF/private-URL guards, optional prompt-cached verification, and an Express GitHub webhook receiver.",
      ],
      architectureSummary:
        "GitHub repository metadata flows through Octokit enrichment and .showcase.json overrides, passes optional cached LLM verification and Playwright visual capture, and exports structured portfolio JSON.",
      architectureNodes: [
        {
          id: "github-octokit",
          label: "GitHub API (Octokit)",
          sublabel: "Repos, Languages & READMEs",
          kind: "ingress",
        },
        {
          id: "mcp-server",
          label: "MCP Server (6 Tools)",
          sublabel: "Zod Validation + Stack Detection",
          kind: "router",
        },
        {
          id: "playwright-capture",
          label: "Playwright Capture",
          sublabel: "Desktop & Mobile Screenshots",
          kind: "service",
        },
        {
          id: "portfolio-export",
          label: "Verified JSON Export",
          sublabel: "CLI + Express Webhook Sync",
          kind: "storage",
        },
      ],
      results: [
        "Automated end-to-end GitHub-to-portfolio metadata and screenshot synchronization.",
        "Implemented SSRF protections, path traversal guards, and Vitest test coverage.",
      ],
    },
  },
  {
    slug: "voxrate-product-review-system",
    title: "VoxRate AI — Voice & Text Review System",
    oneLineSummary:
      "Flask and VADER sentiment analyzer with browser Web Audio WAV recording that converts voice or text reviews into automatic 5-star product ratings.",
    role: "Creator & Full-Stack Developer",
    period: "2017–18 (Modernized 2026)",
    domain: "NLP Sentiment Analysis & Web Audio",
    categories: ["AI & Agentic", "Cloud & Data"],
    tech: [
      "Python",
      "Flask",
      "VADER Sentiment",
      "Web Audio API",
      "SpeechRecognition",
      "Docker",
      "Vercel",
    ],
    keyOutcome:
      "Live voice/text 5-star product rating engine deployed on Vercel",
    coverImage: "/images/project-placeholder-cloud.png",
    coverAlt:
      "Architecture diagram for VoxRate AI voice and text sentiment rating pipeline",
    liveUrl: "https://voxrate-review-system.vercel.app/",
    githubUrl: "https://github.com/akashgargsdps/voxrate-product-review-system",
    hasCaseStudy: true,
    caseStudy: {
      problem:
        "Modernized a 2017–18 college speech sentiment analyzer into an accessible web application where users can submit spoken or written product reviews and immediately see structured 5-star ratings.",
      approach: [
        "Built a browser-side WAV recorder using the Web Audio API with live waveform visualization, 8-second capture limits, and silence auto-stop.",
        "Processed transcribed audio and text reviews via Flask REST endpoints using VADER compound sentiment polarity mapped to a 1.0–5.0 star scale.",
        "Packaged with Gunicorn, Docker, unit tests, and serverless deployment on Vercel.",
      ],
      architectureSummary:
        "Browser Web Audio or text input posts to Flask API routes, passes through SpeechRecognition and VADER sentiment scoring, maps polarity to a 5-star rating, and aggregates per-product review feeds.",
      architectureNodes: [
        {
          id: "web-audio",
          label: "Browser UI & Web Audio",
          sublabel: "WAV Recorder + Text Input",
          kind: "ingress",
        },
        {
          id: "flask-api",
          label: "Flask REST API",
          sublabel: "SpeechRecognition + VADER",
          kind: "router",
        },
        {
          id: "star-mapper",
          label: "5-Star Rating Engine",
          sublabel: "Polarity → 1.0–5.0 Scale",
          kind: "service",
        },
        {
          id: "review-feed",
          label: "Aggregated Review Feed",
          sublabel: "Per-Product Ratings",
          kind: "storage",
        },
      ],
      results: [
        "Deployed live production app on Vercel supporting both voice and text reviews.",
        "Added automated unit tests and container-ready configuration via Dockerfile.",
      ],
    },
  },
  {
    slug: "anika-academy",
    title: "Anika Academy — Coaching Platform",
    oneLineSummary:
      "Full-stack educational institute web application featuring an animated React 19 frontend and an Express + Nodemailer inquiry API.",
    role: "Full-Stack Developer",
    period: "2025",
    domain: "Education Web Application",
    categories: ["Integration", "Cloud & Data"],
    tech: [
      "React 19",
      "Framer Motion",
      "React Router",
      "Express",
      "Nodemailer",
      "Netlify",
    ],
    keyOutcome: "Live Netlify deployment with animated course tracks & SMTP inquiry API",
    coverImage: "/images/project-placeholder-integration.png",
    coverAlt:
      "Architecture diagram for Anika Academy React frontend and Express inquiry API",
    liveUrl: "https://anikaacademy.netlify.app/",
    githubUrl: "https://github.com/akashgargsdps/AnikaAcademy",
    hasCaseStudy: true,
    caseStudy: {
      problem:
        "Built a fast, mobile-friendly web presence for an educational coaching institute to showcase academic tracks and route parent/student inquiries reliably.",
      approach: [
        "Developed an animated React 19 + Framer Motion frontend covering Hero, About, Course Tracks, Testimonials, and Contact sections.",
        "Implemented a dedicated Express backend handling POST /send-email requests via Nodemailer SMTP transport.",
        "Configured SEO metadata (react-helmet), analytics, and continuous Netlify hosting.",
      ],
      architectureSummary:
        "Students and parents browse course sections in the React 19 frontend and submit inquiry forms via Axios to the Express backend, which dispatches formatted emails over SMTP.",
      architectureNodes: [
        {
          id: "react-ui",
          label: "React 19 Frontend",
          sublabel: "Framer Motion + Course Tracks",
          kind: "ingress",
        },
        {
          id: "express-api",
          label: "Express API",
          sublabel: "POST /send-email",
          kind: "router",
        },
        {
          id: "nodemailer",
          label: "Nodemailer Transport",
          sublabel: "SMTP Inquiry Delivery",
          kind: "storage",
        },
      ],
      results: [
        "Deployed live frontend on Netlify for student and parent outreach.",
        "Decoupled React UI and Express + Nodemailer API for clean maintenance.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
