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
        "Engineered Apache Camel routes leveraging XML, JSON, and Canonical Version 2 (CV2) transformations across REST, ActiveMQ, and WebSphere MQ (WMQ) channels.",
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
    slug: "placeholder-agentic-mcp-assistant",
    title: "[ADD PROJECT] Agentic MCP Developer Toolkit",
    oneLineSummary:
      "Placeholder slot for a personal or open-source Claude Code + Model Context Protocol (MCP) engineering project.",
    role: "Author / Architect — [ADD ROLE DETAILS]",
    period: "[ADD YEAR]",
    domain: "Personal AI & Agentic Project [ADD PROJECT]",
    categories: ["AI & Agentic", "Microservices"],
    tech: [
      "Claude Code",
      "Model Context Protocol (MCP)",
      "Python",
      "Java",
      "Prompt Caching",
    ],
    keyOutcome: "[ADD OUTCOME METRIC OR DEMO SUMMARY]",
    coverImage: "/images/project-placeholder-ai.png",
    coverAlt:
      "Placeholder abstract diagram for an Agentic AI and MCP project — [ADD SCREENSHOT]",
    isPlaceholder: true,
    placeholderLabel: "[ADD PROJECT]",
    liveUrl: undefined, // [ADD LINK] Live Demo URL
    githubUrl: undefined, // [ADD LINK] GitHub Repository URL
    hasCaseStudy: true,
    caseStudy: {
      confidentialityNotice:
        "Placeholder entry: replace this text, links, and diagram with your personal Claude Code / MCP project details in /data/projects.ts.",
      problem:
        "[ADD PROBLEM STATEMENT] Describe the developer productivity or agentic orchestration problem this personal project solves.",
      approach: [
        "[ADD APPROACH STEP 1] e.g., Custom MCP server exposing repository or service tools.",
        "[ADD APPROACH STEP 2] e.g., Sub-agent verification loop with prompt caching.",
      ],
      architectureSummary:
        "[ADD ARCHITECTURE SUMMARY] Replace with your actual MCP tool flow and agentic loop topology.",
      architectureNodes: [
        {
          id: "mcp-client",
          label: "Claude Code / Client",
          sublabel: "[ADD DETAILS]",
          kind: "ingress",
        },
        {
          id: "mcp-server",
          label: "MCP Tool Server",
          sublabel: "[ADD TOOLS]",
          kind: "router",
        },
        {
          id: "subagent",
          label: "Agentic Loop",
          sublabel: "[ADD VERIFICATION]",
          kind: "service",
        },
      ],
      results: [
        "[ADD RESULT 1] Replace with measurable outcome or benchmark.",
        "[ADD LINK] Add GitHub and Live Demo URLs in /data/projects.ts.",
      ],
    },
  },
  {
    slug: "placeholder-camel-event-router",
    title: "[ADD PROJECT] Event-Driven Camel Integration Lab",
    oneLineSummary:
      "Placeholder slot for a personal Spring Boot + Apache Camel + ActiveMQ/Kafka reference implementation.",
    role: "Creator — [ADD ROLE DETAILS]",
    period: "[ADD YEAR]",
    domain: "Personal Backend Reference [ADD PROJECT]",
    categories: ["Integration", "Microservices"],
    tech: ["Java", "Spring Boot", "Apache Camel", "ActiveMQ", "Docker"],
    keyOutcome: "[ADD OUTCOME OR BENCHMARK]",
    coverImage: "/images/project-placeholder-integration.png",
    coverAlt:
      "Placeholder abstract diagram for a personal Apache Camel integration project — [ADD SCREENSHOT]",
    isPlaceholder: true,
    placeholderLabel: "[ADD PROJECT]",
    liveUrl: undefined, // [ADD LINK]
    githubUrl: undefined, // [ADD LINK]
    hasCaseStudy: true,
    caseStudy: {
      confidentialityNotice:
        "Placeholder entry: fill in your own personal integration repository and architecture details in /data/projects.ts.",
      problem:
        "[ADD PROBLEM STATEMENT] Reference implementation demonstrating enterprise integration patterns cleanly without proprietary code.",
      approach: [
        "[ADD APPROACH STEP 1] Define Camel EIP routes (Split, Aggregate, Multicast, Dead Letter Channel).",
        "[ADD APPROACH STEP 2] Add JUnit / CamelTestSupport automated route tests.",
      ],
      architectureSummary:
        "[ADD ARCHITECTURE SUMMARY] Replace with your public reference topology.",
      architectureNodes: [
        {
          id: "rest-in",
          label: "REST / MQ Producer",
          sublabel: "[ADD DETAILS]",
          kind: "ingress",
        },
        {
          id: "eip-route",
          label: "Camel EIP Pipeline",
          sublabel: "[ADD PATTERNS]",
          kind: "router",
        },
        {
          id: "broker",
          label: "Message Broker",
          sublabel: "ActiveMQ / Docker",
          kind: "storage",
        },
      ],
      results: [
        "[ADD RESULT 1] Add throughput, test coverage, or pattern showcase details.",
        "[ADD LINK] Add GitHub URL in /data/projects.ts.",
      ],
    },
  },
  {
    slug: "placeholder-aws-telemetry-pipeline",
    title: "[ADD PROJECT] AWS Glue & CloudWatch Pipeline",
    oneLineSummary:
      "Placeholder slot for a personal cloud data ingestion and observability project using S3, Glue, and CloudWatch.",
    role: "Creator — [ADD ROLE DETAILS]",
    period: "[ADD YEAR]",
    domain: "Personal Cloud & Data Project [ADD PROJECT]",
    categories: ["Cloud & Data"],
    tech: ["Python", "Amazon S3", "AWS Glue", "Amazon CloudWatch", "PostgreSQL"],
    keyOutcome: "[ADD OUTCOME METRIC]",
    coverImage: "/images/project-placeholder-cloud.png",
    coverAlt:
      "Placeholder abstract diagram for an AWS S3 and Glue telemetry pipeline — [ADD SCREENSHOT]",
    isPlaceholder: true,
    placeholderLabel: "[ADD PROJECT]",
    liveUrl: undefined, // [ADD LINK]
    githubUrl: undefined, // [ADD LINK]
    hasCaseStudy: true,
    caseStudy: {
      confidentialityNotice:
        "Placeholder entry: populate with your cloud/data project details and GitHub link in /data/projects.ts.",
      problem:
        "[ADD PROBLEM STATEMENT] Describe the ingestion, ETL, or observability challenge.",
      approach: [
        "[ADD APPROACH STEP 1] Stage raw events in Amazon S3 and transform with AWS Glue.",
        "[ADD APPROACH STEP 2] Monitor pipeline health and latency alarms in Amazon CloudWatch.",
      ],
      architectureSummary:
        "[ADD ARCHITECTURE SUMMARY] Replace with your AWS pipeline flow.",
      architectureNodes: [
        {
          id: "s3",
          label: "Amazon S3",
          sublabel: "[ADD SOURCE]",
          kind: "ingress",
        },
        {
          id: "glue",
          label: "AWS Glue ETL",
          sublabel: "[ADD TRANSFORMS]",
          kind: "router",
        },
        {
          id: "cw",
          label: "Amazon CloudWatch",
          sublabel: "[ADD METRICS]",
          kind: "storage",
        },
      ],
      results: [
        "[ADD RESULT 1] Replace with real metrics once published.",
        "[ADD LINK] Add GitHub or demo URL in /data/projects.ts.",
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
