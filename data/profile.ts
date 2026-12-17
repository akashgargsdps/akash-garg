export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface SkillItem {
  name: string;
  context: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  code: string;
  highlighted?: boolean;
  description: string;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  client: string;
  domain: string;
  projectTitle: string;
  role: string;
  period: string;
  employer: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  years?: string;
  count?: string;
  issuer: string;
  category: "commitment" | "spot" | "learning" | "team";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  featured?: boolean;
  credentialUrl?: string;
}

export interface SectionHeaderConfig {
  eyebrow: string;
  title: string;
  description: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  year: string;
}

export interface AboutHighlight {
  label: string;
  value: string;
  accent?: boolean;
}

export interface ProfileData {
  name: string;
  initials: string;
  title: string;
  heroBadgeText?: string;
  taglineStack: string[];
  oneLiner: string;
  employer: string;
  employerRole: string;
  employerTenure: string;
  location: string;
  photoPlaceholder: {
    src: string;
    alt: string;
    label: string;
  };
  resume: {
    href: string;
    filename: string;
    isPlaceholder: boolean;
  };
  contact: {
    email: string;
    linkedinUrl: string;
    linkedinLabel: string;
    githubUrl?: string;
    formspreeEndpoint?: string;
    /** Optional phone field kept hidden by default — never rendered as visible UI text */
    phone?: string;
    showPhone: false;
  };
  summary: string;
  aboutStory: string[];
  aboutHighlights?: AboutHighlight[];
  impactMetrics: ImpactMetric[];
  skillGroups: SkillGroup[];
  aiShowcase: {
    headline: string;
    subheadline: string;
    certificationBadge: {
      title: string;
      issuer: string;
      date: string;
    };
    pillars: {
      id: string;
      code: string;
      title: string;
      description: string;
      tags: string[];
    }[];
  };
  experience: ExperienceItem[];
  awards: AwardItem[];
  certifications: CertificationItem[];
  education: {
    degree: string;
    institution: string;
    year: string;
  };
  educations?: EducationItem[];
  signatureWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
    beforeMs: number;
    afterMs: number;
    reductionPercent: number;
    dailyVolume: string;
    confidentialityNote: string;
    vendorLabels?: string[];
  };
  sectionHeaders?: {
    about: SectionHeaderConfig;
    experience: SectionHeaderConfig;
    projects: SectionHeaderConfig;
    skills: SectionHeaderConfig;
    credentials: SectionHeaderConfig;
    contact: SectionHeaderConfig;
  };
  contactSection?: {
    directChannelsBody: string;
    footerNote: string;
  };
}

export const profile: ProfileData = {
  name: "Akash Garg",
  initials: "AG",
  title: "Senior Java Backend & Integration Developer",
  heroBadgeText:
    "Claude Certified Developer & Associate - Foundations (Anthropic, Oct–Nov 2026)",
  taglineStack: [
    "Java",
    "Spring Boot",
    "Apache Camel",
    "Microservices",
    "AWS",
    "Azure DevOps",
  ],
  oneLiner:
    "Architecting resilient Java microservices, high-throughput Apache Camel integrations, and agentic AI developer workflows.",
  employer: "Tata Consultancy Services",
  employerRole: "IT Analyst (Aug 2024–Present) • System Engineer (Aug 2019–Jul 2024)",
  employerTenure: "Aug 2019 – Present",
  location: "New Delhi, India",
  photoPlaceholder: {
    src: "/images/avatar-placeholder.png",
    alt: "Portrait of Akash Garg",
    label: "",
  },
  resume: {
    href: "/Akash_Garg_Resume.pdf",
    filename: "Akash_Garg_Resume.pdf",
    isPlaceholder: false,
  },
  contact: {
    email: "akashgargsdps@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/akash-garg-dev",
    linkedinLabel: "linkedin.com/in/akash-garg-dev",
    githubUrl: "https://github.com/akashgargsdps",
    formspreeEndpoint: undefined,
    phone: undefined,
    showPhone: false,
  },
  summary:
    "Senior Java Backend & Integration Developer with 7+ years at Tata Consultancy Services in backend development, enterprise integration and microservices, with hands-on Spring Boot and Apache Camel (transformation, routing, messaging, REST). Built 25+ microservices from scratch within a 287+ microservice middleware ecosystem across logistics, connected-car and healthcare domains, with AWS, Azure DevOps, code review, team leadership, mentoring and production support experience. Actively building agentic AI workflows with Claude Code and Model Context Protocol (MCP); Claude Certified Developer & Associate - Foundations (Anthropic, Oct–Nov 2026).",
  aboutStory: [
    "Over 7+ years at Tata Consultancy Services (System Engineer Aug 2019–Jul 2024; IT Analyst Aug 2024–Present), I have focused on the backbone of enterprise systems: reliable backend services, message-driven middleware, and multi-vendor API orchestration across logistics, connected-car operations, and healthcare.",
    "My core craft spans designing Spring Boot microservices from scratch and engineering Apache Camel routes that translate XML, JSON, and Canonical Data Model (CV2) payloads across ActiveMQ, WebSphere MQ (WMQ), and REST boundaries—scaling cleanly inside a 287+ microservice ecosystem.",
    "Alongside leading a 7–8 developer team, mentoring junior engineers, and supporting AWS and Azure DevOps delivery pipelines, I actively build agentic AI engineering workflows with Claude Code and the Model Context Protocol (MCP), backed by both Claude Certified Developer - Foundations (Nov 2026) and Claude Certified Associate - Foundations (Oct 2026) from Anthropic.",
  ],
  aboutHighlights: [
    { label: "Domains", value: "Logistics, Connected Car, Healthcare" },
    { label: "Leadership", value: "Led 7–8 Devs · Mentored 4–5 Juniors" },
    {
      label: "AI Credentials",
      value: "Claude Certified Developer & Associate",
      accent: true,
    },
  ],
  impactMetrics: [
    {
      id: "years",
      value: 7,
      suffix: "+",
      label: "Years Experience",
      detail: "Backend & integration engineering at TCS (Aug 2019 – Present)",
    },
    {
      id: "built",
      value: 25,
      suffix: "+",
      label: "Microservices Built",
      detail: "Designed and delivered from scratch with Java & Spring Boot",
    },
    {
      id: "ecosystem",
      value: 287,
      suffix: "+",
      label: "Service Ecosystem",
      detail: "Enterprise middleware platform scale",
    },
    {
      id: "requests",
      value: 200,
      suffix: "K+",
      label: "Requests / Day",
      detail: "Supported across optimized vendor-aggregation routes",
    },
    {
      id: "latency",
      value: 35,
      suffix: "%",
      label: "Faster API Response",
      detail: "800 ms reduced to 520 ms via parallel Multicast",
    },
  ],
  skillGroups: [
    {
      id: "ai-agentic",
      category: "AI & Agentic",
      code: "SYS-01 // FEATURED",
      highlighted: true,
      description:
        "Agentic engineering workflows, tool integration, and context optimization with Anthropic tooling.",
      items: [
        {
          name: "Generative AI",
          context: "Applied across day-to-day engineering, code generation, debugging, and documentation.",
        },
        {
          name: "Claude Code",
          context: "Used in daily development workflows, improving team efficiency by ~25%.",
        },
        {
          name: "Model Context Protocol (MCP)",
          context: "Connecting Claude workflows to structured tools and engineering context.",
        },
        {
          name: "Tool Use",
          context: "Deterministic tool schemas and execution loops for reliable agentic tasks.",
        },
        {
          name: "Agentic Loops",
          context: "Iterative plan-act-verify cycles for code, testing, and troubleshooting.",
        },
        {
          name: "Sub-Agents",
          context: "Delegating specialized verification, research, and implementation tasks.",
        },
        {
          name: "Prompt & Context Engineering",
          context: "Structuring specifications and repository context for consistent outputs.",
        },
        {
          name: "Prompt Caching",
          context: "Optimizing repeated context prefixes for lower latency and token efficiency.",
        },
        {
          name: "AI Optimization",
          context: "Measuring and tuning AI-assisted delivery workflows for developer productivity.",
        },
      ],
    },
    {
      id: "integration",
      category: "Integration & Messaging",
      code: "SYS-02",
      description:
        "Enterprise routing, canonical transformations, and asynchronous broker choreography.",
      items: [
        {
          name: "Apache Camel",
          context: "Split/Aggregate, parallel Multicast, content-based routing, and error handling.",
        },
        {
          name: "XML/JSON Transformation",
          context: "Schema mapping between external vendors, legacy feeds, and modern REST consumers.",
        },
        {
          name: "Canonical Data Model (CV2)",
          context: "Standardized canonical data models across enterprise middleware services.",
        },
        {
          name: "ActiveMQ",
          context: "Asynchronous message queuing and decoupled integration pipelines.",
        },
        {
          name: "WebSphere MQ (WMQ)",
          context: "Enterprise mainframe and legacy system messaging integration.",
        },
      ],
    },
    {
      id: "backend-security",
      category: "Backend & Security",
      code: "SYS-03",
      description:
        "Production-grade Java service design, RESTful APIs, and standards-based access control.",
      items: [
        {
          name: "Spring",
          context: "Core dependency injection, transaction management, and enterprise modules.",
        },
        {
          name: "Spring Boot",
          context: "25+ microservices built from scratch within a 287+ service ecosystem.",
        },
        {
          name: "REST APIs",
          context: "High-volume service contracts supporting 200K+ requests/day.",
        },
        {
          name: "Microservices",
          context: "Bounded-context services across logistics, connected car, and healthcare.",
        },
        {
          name: "Spring Security",
          context: "Endpoint protection, filter chains, and service authentication.",
        },
        {
          name: "OAuth 2.0",
          context: "Delegated authorization flows for distributed service boundaries.",
        },
        {
          name: "JWT",
          context: "Stateless token verification across microservice APIs.",
        },
      ],
    },
    {
      id: "languages-db",
      category: "Languages & Database",
      code: "SYS-04",
      description:
        "Core programming languages and relational persistence for transactional workloads.",
      items: [
        {
          name: "Java",
          context: "Primary backend language across 7+ years of enterprise development.",
        },
        {
          name: "Python",
          context: "Scripting, automation, and AI/tooling experimentation.",
        },
        {
          name: "PostgreSQL",
          context: "Relational persistence for healthcare middleware and processed records.",
        },
        {
          name: "SQL",
          context: "Query design, data validation, and operational troubleshooting.",
        },
      ],
    },
    {
      id: "cloud-containers",
      category: "Cloud & Containers",
      code: "SYS-05",
      description:
        "AWS data/observability primitives, Azure DevOps, and container ecosystem exposure.",
      items: [
        {
          name: "Amazon S3",
          context: "Cloud object storage for enterprise integration and data pipelines.",
        },
        {
          name: "AWS Glue",
          context: "Serverless data integration and ETL workflows on AWS.",
        },
        {
          name: "Amazon CloudWatch",
          context: "Metrics, logs, and production telemetry monitoring.",
        },
        {
          name: "Azure DevOps",
          context: "Boards, repositories, and enterprise release management.",
        },
        {
          name: "Docker",
          context: "Container packaging and local/environment parity.",
        },
        {
          name: "Kubernetes (exposure)",
          context: "Exposure to container orchestration and deployment concepts.",
        },
      ],
    },
    {
      id: "cicd-testing-arch",
      category: "Architecture, CI/CD & Testing",
      code: "SYS-06",
      description:
        "System design, automated delivery pipelines, and contract/unit verification.",
      items: [
        {
          name: "Enterprise Integration",
          context: "Connecting legacy cores, third-party vendors, and modern APIs.",
        },
        {
          name: "System Design",
          context: "Leading architecture and design reviews for a 7–8 developer team.",
        },
        {
          name: "Distributed Systems",
          context: "Parallel aggregation, fault isolation, and high-throughput routing.",
        },
        {
          name: "Application Modernization",
          context: "Evolving legacy workflows into modular Spring Boot services.",
        },
        {
          name: "Jenkins",
          context: "Automated build and deployment pipelines.",
        },
        {
          name: "Azure Pipelines",
          context: "CI/CD delivery automation in Azure DevOps.",
        },
        {
          name: "Git & Maven",
          context: "Version control, branching workflows, and Java build lifecycle.",
        },
        {
          name: "Red Hat",
          context: "Enterprise Linux / middleware runtime environment.",
        },
        {
          name: "JUnit",
          context: "Automated unit and regression verification for Java services.",
        },
        {
          name: "Postman & SOAP UI",
          context: "REST and SOAP integration contract validation.",
        },
      ],
    },
  ],
  aiShowcase: {
    headline: "Agentic AI Engineering & Claude Workflows",
    subheadline:
      "Integrating Claude Code, Model Context Protocol (MCP), and structured prompt/context engineering into production Java and middleware delivery.",
    certificationBadge: {
      title: "Claude Certified Developer & Associate - Foundations",
      issuer: "Anthropic",
      date: "Oct–Nov 2026",
    },
    pillars: [
      {
        id: "claude-code-mcp",
        code: "MOD-01",
        title: "Claude Code & MCP Integration",
        description:
          "Leveraged Claude and integrated MCP tools in daily engineering for code generation, debugging, JUnit test authoring, and technical documentation—driving an observed ~25% improvement in team efficiency.",
        tags: ["Claude Code", "Model Context Protocol (MCP)", "Tool Use"],
      },
      {
        id: "agentic-loops",
        code: "MOD-02",
        title: "Agentic Loops & Sub-Agents",
        description:
          "Designing multi-step agentic loops and specialized sub-agent delegations that separate research, implementation, and verification while keeping human-in-the-loop review crisp.",
        tags: ["Agentic Loops", "Sub-Agents", "AI Optimization"],
      },
      {
        id: "context-caching",
        code: "MOD-03",
        title: "Prompt, Context & Caching Strategy",
        description:
          "Applying structured prompt engineering, curated context boundaries, and prompt caching patterns to maintain high signal-to-noise across large multi-service codebases.",
        tags: ["Prompt & Context Engineering", "Prompt Caching", "Generative AI"],
      },
    ],
  },
  experience: [
    {
      id: "ups",
      client: "UPS",
      domain: "Logistics",
      projectTitle: "Enterprise Middleware & Vendor Integration Platform",
      role: "Senior Java Developer",
      period: "2023 – Present",
      employer: "Tata Consultancy Services (IT Analyst, Aug 2024–Present)",
      summary:
        "Leading application development, system design reviews, and high-throughput Apache Camel integrations across a 287+ microservice enterprise middleware ecosystem.",
      highlights: [
        "Led a team of 7–8 developers on application development and system design, including design reviews.",
        "Developed 25+ Java/Spring Boot microservices from scratch within a 287+ microservice enterprise middleware platform, integrating legacy systems, vendors and internal applications.",
        "Designed Apache Camel integrations using XML/JSON/Canonical Data Model (CV2) transformation, routing, Split/Aggregate, Multicast, ActiveMQ, WebSphere MQ and REST APIs, including aggregation from three external vendors.",
        "Optimized vendor-aggregation routes using parallel Multicast and request aggregation, reducing average API response time by 35% (800 ms to 520 ms) while supporting 200K+ requests per day.",
        "Leveraged Claude and its integrated tools (Claude Code, MCP) in day-to-day development: code generation, debugging, test writing and documentation, improving team efficiency by ~25%.",
        "Enforced code reviews and CI/CD pipelines (Jenkins, Azure Pipelines/Azure DevOps), driving production troubleshooting and integration delivery.",
      ],
      stack: [
        "Java",
        "Spring Boot",
        "Apache Camel",
        "ActiveMQ",
        "WebSphere MQ",
        "CV2 / XML / JSON",
        "Azure DevOps",
        "Jenkins",
        "Claude Code & MCP",
      ],
    },
    {
      id: "avis-budget",
      client: "Avis Budget Car Rental",
      domain: "Connected Car Operations",
      projectTitle: "Connected Car Operations & CCS Dashboard",
      role: "Java Developer",
      period: "2021 – 2023",
      employer: "Tata Consultancy Services (System Engineer, Aug 2019–Jul 2024)",
      summary:
        "Built Java microservices and REST APIs powering internal Connected Car Station workflows, telemetry automation, and junior developer mentoring.",
      highlights: [
        "Developed Java microservices and REST APIs for an internal Connected Car Station platform covering geo-tagging, vehicle lock/unlock, billing, fuel and odometer operations.",
        "Integrated geotagging and operational metrics into the Connected Car Dashboard, automating billing and station workflows and reducing manual interventions by ~50% (from 10 to 5).",
        "Mentored 4–5 junior developers on Java, Spring Boot, microservices, integration patterns and production troubleshooting in an Agile environment.",
      ],
      stack: [
        "Java",
        "Spring Boot",
        "REST APIs",
        "Microservices",
        "Agile Delivery",
        "JUnit",
      ],
    },
    {
      id: "cvs-pharmacy",
      client: "CVS Pharmacy",
      domain: "Healthcare",
      projectTitle: "Healthcare Middleware & Medical Records Platform",
      role: "Java Developer",
      period: "2019 – 2021",
      employer: "Tata Consultancy Services (System Engineer, Aug 2019–Jul 2024)",
      summary:
        "Engineered healthcare middleware REST APIs with PostgreSQL persistence and automated OCR-based medical document extraction using Tess4J.",
      highlights: [
        "Developed Java microservices and REST APIs for a middleware platform integrating legacy systems and multiple vendors, persisting processed data in PostgreSQL.",
        "Implemented OCR-based document processing using Java, Spring Boot and Tess4J (Tesseract), automating text extraction and field-level validation from scanned documents; cut manual data-entry effort by ~65% and record processing time by ~55–60% (from 8 to 3–4 minutes) via pre-populated review forms.",
      ],
      stack: [
        "Java",
        "Spring Boot",
        "REST APIs",
        "PostgreSQL",
        "Tess4J (Tesseract OCR)",
      ],
    },
  ],
  awards: [
    {
      id: "service-commitment",
      title: "3× Service Commitment Award",
      years: "2026, 2024, 2022",
      issuer: "Tata Consultancy Services",
      category: "commitment",
    },
    {
      id: "best-team",
      title: "4× Best Team Award",
      issuer: "Tata Consultancy Services",
      category: "team",
    },
    {
      id: "spot-award",
      title: "3× Spot Award",
      issuer: "Tata Consultancy Services",
      category: "spot",
    },
    {
      id: "exceptional-learner",
      title: "Exceptional Learner Award",
      years: "2021",
      issuer: "Tata Consultancy Services",
      category: "learning",
    },
    {
      id: "digital-achiever",
      title: "Digital Achiever Award",
      years: "2020",
      issuer: "Tata Consultancy Services",
      category: "learning",
    },
  ],
  certifications: [
    {
      id: "claude-certified-developer-foundations",
      title: "Claude Certified Developer - Foundations",
      issuer: "Anthropic",
      date: "Nov 2026",
      featured: true,
      credentialUrl:
        "https://www.credly.com/badges/0b6afd92-2b5e-445f-83ad-c29451fd0aaf/linked_in_profile",
    },
    {
      id: "claude-certified-associate-foundations",
      title: "Claude Certified Associate - Foundations",
      issuer: "Anthropic",
      date: "Oct 2026",
      featured: true,
      credentialUrl:
        "https://www.credly.com/badges/c9254d9e-a20b-48bb-bb0e-27c9bcf8f087/linked_in_profile",
    },
  ],
  education: {
    degree: "Bachelor of Technology (B.Tech), Computer Science & Engineering",
    institution: "Guru Gobind Singh Indraprastha University, Delhi",
    year: "2019",
  },
  educations: [
    {
      id: "btech-ggsipu",
      degree: "Bachelor of Technology (B.Tech), Computer Science & Engineering",
      institution: "Guru Gobind Singh Indraprastha University, Delhi",
      year: "2019",
    },
  ],
  signatureWork: {
    eyebrow: "03 // SIGNATURE ARCHITECTURE",
    title: "Parallel Vendor-Aggregation Route Optimization",
    subtitle:
      "Generalized non-confidential view of an enterprise Apache Camel integration pattern aggregating three external vendors under high daily volume.",
    beforeMs: 800,
    afterMs: 520,
    reductionPercent: 35,
    dailyVolume: "200K+ req/day",
    confidentialityNote:
      "Generalized architectural representation. Proprietary client endpoints, schemas, and internal system names are omitted.",
    vendorLabels: ["Vendor A", "Vendor B", "Vendor C"],
  },
  sectionHeaders: {
    about: {
      eyebrow: "01 // ABOUT",
      title: "Backend Craft Meets Enterprise Integration & Agentic AI",
      description:
        "Seven-plus years building fault-tolerant middleware, leading engineering teams, and scaling developer workflows.",
    },
    experience: {
      eyebrow: "02 // EXPERIENCE",
      title: "Enterprise Delivery Timeline",
      description:
        "7+ years at Tata Consultancy Services (System Engineer Aug 2019–Jul 2024; IT Analyst Aug 2024–Present) delivering mission-critical backend platforms.",
    },
    projects: {
      eyebrow: "04 // PROJECTS & CASE STUDIES",
      title: "Enterprise Case Studies & Open-Source Projects",
      description:
        "Generalized enterprise integration case studies alongside live public repositories in zero-knowledge mobile security, MCP tooling, NLP sentiment analysis, and full-stack web apps.",
    },
    skills: {
      eyebrow: "05 // TECHNICAL MATRIX",
      title: "Skills & Architecture Stack",
      description:
        "Select or hover any capability chip to inspect how it is applied across enterprise middleware and agentic workflows.",
    },
    credentials: {
      eyebrow: "07 // AWARDS, CERTIFICATIONS & EDUCATION",
      title: "Recognition & Academic Foundation",
      description:
        "Consistent delivery honors across Tata Consultancy Services alongside Anthropic developer and associate certifications.",
    },
    contact: {
      eyebrow: "08 // CONTACT",
      title: "Initiate a Conversation",
      description:
        "Reach out for senior Java backend engineering, enterprise integration architecture, or agentic AI collaboration.",
    },
  },
  contactSection: {
    directChannelsBody:
      "Prefer direct outreach? Send an email or connect on LinkedIn or GitHub.",
    footerNote: "Enterprise case studies are generalized and non-confidential.",
  },
};
