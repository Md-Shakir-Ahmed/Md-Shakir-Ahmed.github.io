// ═══════════════════════════════════════════════════════════
// SHUV0 / SYSTEM — Centralized Data Layer
// Source of truth for all portfolio content
// Strictly complies with the Verified Fact Sheet & TODO rules
// ═══════════════════════════════════════════════════════════

export const identity = {
  name: "Md. Shakir Ahmed",
  positioning: "Backend Software Engineer · PHP & Laravel",
  tagline: "PHP & Laravel · Enterprise systems · Applied ML projects",
  systemName: "SHUV0",
  location: "Rajshahi, Bangladesh",
  status: "SYSTEM READY · WAITING FOR REQUEST",
  summary:
    "I build and maintain production APIs, enterprise systems, and authentication workflows with PHP, Laravel, and MySQL. I’m expanding into applied machine learning through Python data pipelines and FastAPI inference projects.",
} as const;

export const social = {
  email: "shuvocsevu231@gmail.com",
  phone: "+8801714559978",
  linkedin: "https://www.linkedin.com/in/md-shakir-ahmed-shuvo-047129218/",
  github: "https://github.com/Md-Shakir-Ahmed",
  whatsapp: "https://wa.me/8801714559978",
  cvDownloadUrl: "/md.shakir%20ahmed%20cv.pdf",
} as const;

export type SystemStage = "CLIENT" | "API" | "IDENTITY" | "DATA" | "RESPONSE";

export interface SystemSection {
  stage: SystemStage;
  index: number;
  label: string;
  sectionId: string;
  sublabel: string;
}

export const systemSections: SystemSection[] = [
  { stage: "CLIENT", index: 0, label: "Home", sectionId: "hero", sublabel: "Introduction" },
  { stage: "API", index: 1, label: "About", sectionId: "about", sublabel: "Engineering background" },
  { stage: "IDENTITY", index: 2, label: "Stack & Architecture", sectionId: "stack", sublabel: "Tools and workflow" },
  { stage: "DATA", index: 3, label: "Projects", sectionId: "projects", sublabel: "Selected work and case studies" },
  { stage: "RESPONSE", index: 4, label: "Contact", sectionId: "contact", sublabel: "Get in touch" },
] as const;

// ─── Engineering Pipeline (How I Build) ─────────────────
export interface PipelineStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
}

export const pipelineSteps: PipelineStep[] = [
  {
    id: "understand",
    number: "01",
    title: "Understand",
    summary: "Domain decomposition & requirements modeling",
    description:
      "Deconstruct business logic, user workflows, edge cases, data lifecycles, and performance constraints into rigorous API contracts and domain models before writing a line of code.",
    deliverables: ["Domain Entity Models", "API Contracts (OpenAPI/REST)", "Constraint Specifications"],
  },
  {
    id: "architect",
    number: "02",
    title: "Architect",
    summary: "Schema design, auth topology & system boundaries",
    description:
      "Formulate normalized and indexed database schemas, define microservice/module boundaries, design centralized authentication gateways (Keycloak/OIDC), and specify caching strategies.",
    deliverables: ["Relational/NoSQL Schemas", "Auth & Token Architecture", "Cache Invalidation Rules"],
  },
  {
    id: "build",
    number: "03",
    title: "Build",
    summary: "Clean implementation with strict integrity",
    description:
      "Write type-safe, maintainable backend services with comprehensive input validation, relational integrity guarantees, error handling middleware, and query optimization.",
    deliverables: ["REST/GraphQL Endpoints", "Repository/Service Layer", "Middleware & Auth Handlers"],
  },
  {
    id: "integrate",
    number: "04",
    title: "Integrate",
    summary: "Service composition & end-to-end verification",
    description:
      "Orchestrate external API gateways, third-party payment/messaging providers, single sign-on flows, and test inter-service communication under varied latency and load profiles.",
    deliverables: ["SSO & Token Introspection", "Third-Party Connectors", "End-to-End API Integration"],
  },
  {
    id: "deploy",
    number: "05",
    title: "Deploy",
    summary: "Containerization, telemetry & resilient runtime",
    description:
      "Containerize microservices with Docker, configure Nginx reverse proxies, establish structured JSON logging, set up health probes, and ensure zero-downtime execution.",
    deliverables: ["Docker Configurations", "Reverse Proxy Topologies", "Health Probes & Telemetry"],
  },
];

export const technologyLevels = [
  { id: "production", title: "Production core", description: "My strongest professional stack" },
  { id: "supporting", title: "Strong supporting skills", description: "Practical experience across backend systems" },
  { id: "growth", title: "Current growth area", description: "Applied ML and personal projects" },
] as const;

interface TechItem {
  name: string;
  level: (typeof technologyLevels)[number]["id"];
  description: string;
}

export const techStack: TechItem[] = [
  { name: "PHP", level: "production", description: "Production application development, debugging, and maintenance." },
  { name: "Laravel", level: "production", description: "Enterprise workflows, Eloquent, queue workers, and REST APIs." },
  { name: "MySQL", level: "production", description: "Relational schema design, indexing, transactions, and operational queries." },
  { name: "REST APIs", level: "production", description: "Backend endpoints for enterprise systems and government platforms." },
  { name: "Backend Architecture", level: "production", description: "Service boundaries, transaction safety, and maintainable application workflows." },
  { name: "Enterprise Systems", level: "production", description: "Business applications, licensing workflows, and production support." },
  { name: "Keycloak", level: "supporting", description: "Centralized identity and sign-in in IdentiCore." },
  { name: "OAuth 2.0 / OIDC", level: "supporting", description: "Integration with centralized sign-in and token-based access." },
  { name: "JWT", level: "supporting", description: "Token claims and signature validation across services." },
  { name: "SSO", level: "supporting", description: "Shared sign-in across applications and services." },
  { name: "RBAC", level: "supporting", description: "Roles and access policies for administrative workflows." },
  { name: "Database Optimization", level: "supporting", description: "Query plans, indexing, and Eloquent query tuning." },
  { name: "Git", level: "supporting", description: "Feature branches, code review, and CI/CD workflows." },
  { name: "Linux", level: "supporting", description: "Shell automation and server troubleshooting." },
  { name: "Nginx", level: "supporting", description: "Reverse proxy configuration and static serving." },
  { name: "Docker", level: "supporting", description: "Reproducible development environments and application packaging." },
  { name: "API Integrations", level: "supporting", description: "Connecting backend workflows with third-party services." },
  { name: "PostgreSQL", level: "supporting", description: "Relational modeling and spatial queries." },
  { name: "Redis", level: "supporting", description: "Caching and queue dispatch." },
  { name: "Microservices", level: "supporting", description: "Service boundaries and distributed application design." },
  { name: "API Gateways", level: "supporting", description: "Service routing and centralized authentication." },
  { name: "Event-Driven Workflows", level: "supporting", description: "Background jobs and asynchronous service workflows." },
  { name: "C / C++", level: "supporting", description: "Algorithms and competitive programming." },
  { name: "Python", level: "growth", description: "Project work in data cleaning, preprocessing, and model experimentation." },
  { name: "FastAPI", level: "growth", description: "Prediction APIs with Pydantic validation and OpenAPI documentation." },
  { name: "Applied Machine Learning", level: "growth", description: "Building supervised learning projects and experimenting with backend integration." },
  { name: "scikit-learn", level: "growth", description: "Preprocessing and regression baselines for model comparisons." },
  { name: "LightGBM", level: "growth", description: "Training the property price prediction model on tabular data." },
  { name: "Data Processing Pipelines", level: "growth", description: "Preparing tabular data and building repeatable feature transformations." },
  { name: "Model Evaluation", level: "growth", description: "Comparing models with held-out data and regression metrics." },
  { name: "Model Deployment", level: "growth", description: "Serving a trained model through a deployed prediction API." },
];

// ─── Projects & Interactive Node Graph ──────────────────
export type ProjectCategory =
  | "Government"
  | "Enterprise"
  | "Product"
  | "Identity"
  | "ML";

export interface Project {
  id: string;
  name: string;
  shortName: string;
  category: ProjectCategory;
  categoryLabel: string;
  confidential: boolean;
  summary: string;
  role: string;
  contribution?: string;
  problem: string;
  architecture: string;
  technologies: string[];
  challenge: string;
  outcome: string;
  factsVerified: boolean;
  todoNotes: string;
  connectionIds: string[]; // for verified relationship drawing in node graph
  logo?: string;
  links?: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: "real-estate-price-prediction",
    name: "Real Estate Price Prediction & Valuation Engine",
    shortName: "Real Estate ML",
    category: "ML",
    categoryLabel: "Applied Machine Learning",
    confidential: false,
    summary:
      "An end-to-end machine learning system that estimates residential property prices across 37 Indian cities, with a live FastAPI prediction service.",
    role: "Solo Developer",
    contribution:
      "Built the entire project independently, from data cleaning, exploratory analysis, and feature engineering through model training, evaluation, API development, and deployment on Render.",
    problem:
      "Property listings use inconsistent area units and vary widely by location, making it difficult to estimate prices from raw listing data.",
    architecture:
      "A Python pipeline standardizes listing data and benchmarks Ridge regression against LightGBM. FastAPI serves the selected model through a validated REST endpoint with interactive Swagger documentation.",
    technologies: ["Python", "LightGBM", "scikit-learn", "FastAPI", "Pydantic", "Render"],
    challenge:
      "Standardized area measurements and removed price-per-square-foot from model inputs to prevent target leakage.",
    outcome:
      "The project reports an R² of 0.9341 on 35,224 held-out listings. Mean absolute error fell from ₹42.51 lakh with Ridge to ₹12.54 lakh with LightGBM.",
    factsVerified: true,
    todoNotes: "",
    connectionIds: [],
    links: [
      { label: "GitHub repository", href: "https://github.com/Md-Shakir-Ahmed/real-estate-price-prediction" },
      { label: "Live API docs", href: "https://real-estate-price-prediction-l2fm.onrender.com/docs" },
    ],
  },
  {
    id: "btrc-lims",
    name: "BTRC License Issuance & Management System (LIMS)",
    shortName: "BTRC LIMS",
    category: "Government",
    categoryLabel: "Professional Project — Selected Details",
    confidential: true,
    summary:
      "A national-scale regulatory licensing platform for the Bangladesh Telecommunication Regulatory Commission, managing regulatory license processing, verification, and multi-tier institutional approval workflows.",
    role: "Junior Developer (Business Automation Limited)",
    contribution: "Contributed to the ISP and NPX modules, along with other licensing modules, as part of the development team.",
    problem:
      "Disparate legacy procedures and manual departmental verification created substantial administrative latency, compliance risk, and lack of verifiable audit trails for telecom licensing.",
    architecture:
      "Modular backend architecture with strict role-based access control, relational database transaction management, and secure regulatory API integrations.",
    technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "RBAC", "Database Optimization"],
    challenge:
      "Engineering deterministic state machine transitions across multiple bureaucratic tiers while preventing race conditions during document verification.",
    outcome:
      "Delivered a centralized digital licensing framework that structured applicant workflows, automated approval validation, and established end-to-end auditability.",
    factsVerified: false,
    todoNotes: "",
    connectionIds: ["brcp-wenp", "ebs", "identicore"],
    logo: "/logos/btrc.jpg",
  },
  {
    id: "brcp-wenp",
    name: "BRCP Women Entrepreneurs Networking Platform (WENP)",
    shortName: "BRCP WENP",
    category: "Government",
    categoryLabel: "Professional Project — Selected Details",
    confidential: true,
    summary:
      "Digital networking, trade facilitation, and market linkage system under Bangladesh Regional Connectivity Project-1 connecting female entrepreneurs with suppliers, buyers, and institutional partners.",
    role: "Backend Engineer (Business Automation Limited)",
    contribution: "Provided development support for product listing and viewing, adding and removing items from the cart, and approval workflows.",
    problem:
      "Women-led enterprises across regional hubs lacked unified digital directory presence, institutional trade linkages, and access to verified commercial supply channels.",
    architecture:
      "RESTful service architecture supporting multi-stakeholder directory search, relational profile storage, and localized communication channels.",
    technologies: ["PHP", "Laravel", "MySQL", "RESTful APIs", "Relational Modeling"],
    challenge:
      "Ensuring robust responsiveness and intuitive categorization for diverse participants across variable regional network conditions.",
    outcome:
      "Empowered women entrepreneurs with direct commercial linkages, digital visibility, and institutional trade accessibility across Bangladesh.",
    factsVerified: false,
    todoNotes: "",
    connectionIds: ["btrc-lims", "ebs"],
    logo: "/logos/brcp.jpg",
  },
  {
    id: "ebs",
    name: "Enterprise Business Solution (EBS)",
    shortName: "EBS",
    category: "Enterprise",
    categoryLabel: "Professional Project — Selected Details",
    confidential: true,
    summary:
      "Comprehensive web-based enterprise resource management solution streamlining business processes, automated data processing, financial auditing, and multi-department coordination.",
    role: "Project Focal Point & Backend Engineer (Business Automation Limited)",
    contribution: "Served as the project's primary point of contact, coordinated the work of two other developers, and contributed to backend development.",
    problem:
      "Siloed departmental spreadsheets and uncoordinated business systems caused data discrepancies, slow financial reconciliations, and manual operational friction.",
    architecture:
      "Layered enterprise backend with optimized transaction isolation, query caching, automated reporting schedulers, and centralized permission policies.",
    technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "Query Optimization", "Data Processing"],
    challenge:
      "Refactoring legacy relational queries to eliminate bottlenecks across multi-thousand row datasets and ensuring atomic integrity across accounting workflows.",
    outcome:
      "Consolidated enterprise operations into a unified high-performance platform, eliminating data discrepancies and automating operational reporting.",
    factsVerified: false,
    todoNotes: "",
    connectionIds: ["queuepro", "btrc-lims", "identicore"],
    logo: "/logos/ebs.jpg",
  },
  {
    id: "queuepro",
    name: "QueuePro",
    shortName: "QueuePro",
    category: "Enterprise",
    categoryLabel: "Professional Project — Selected Details",
    confidential: true,
    summary:
      "Enterprise smart queue management and customer flow dispatching solution engineered for high-footfall environments including banks, service counters, and healthcare facilities.",
    role: "Backend Engineer (Business Automation Limited)",
    problem:
      "Unmanaged customer influx and lack of real-time service point synchronization caused counter congestion, extended waiting times, and zero operational visibility into staff SLAs.",
    architecture:
      "Low-latency token allocation engine with state-synchronized counter dispatching, event-driven state transitions, and live administrative management dashboards.",
    technologies: ["PHP", "Laravel", "MySQL", "Event Architecture", "REST APIs"],
    challenge:
      "Ensuring zero state drift between multiple counter operators concurrently requesting next-in-line tokens under high burst arrival conditions.",
    outcome:
      "Transformed physical service queue routing, drastically cut perceived wait times, and gave facility management real-time SLA metrics.",
    factsVerified: false,
    todoNotes: "",
    connectionIds: ["ebs"],
    logo: "/logos/queuepro.jpg",
  },
  {
    id: "cricgeo",
    name: "CricGeo",
    shortName: "CricGeo",
    category: "Product",
    categoryLabel: "Personal / Product",
    confidential: false,
    summary:
      "Spatial cricket intelligence and match analytics platform transforming ball-by-ball match data into dynamic pitch maps, spatial wagon wheels, and predictive performance insights.",
    role: "Creator & Lead Architect",
    problem:
      "Conventional cricket analytics platforms show static aggregate tables that strip out vital spatial dimensions, release angles, trajectory clusters, and bowler-batter micro-matchups.",
    architecture:
      "FastAPI & Python backend processing spatial coordinate vectors, paired with relational event storage and analytical aggregation caches.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "Spatial Coordinates", "REST APIs", "Data Pipelines"],
    challenge:
      "Structuring coordinate data schemas for fast spatial indexing and real-time trajectory calculation without degrading query responsiveness.",
    outcome:
      "Engineered an interactive spatial intelligence platform providing players, coaches, and analysts with visual pitch maps and tactical matchup breakdowns.",
    factsVerified: false,
    todoNotes: "",
    connectionIds: ["identicore", "applied-ml-pipeline"],
    logo: "/logos/cricgeo.jpg",
  },
  {
    id: "identicore",
    name: "IdentiCore",
    shortName: "IdentiCore",
    category: "Identity",
    categoryLabel: "Identity & Microservices",
    confidential: false,
    summary:
      "Centralized Identity & Single Sign-On (SSO) architectural engine integrating Keycloak, OpenID Connect, and token delegation across distributed microservices.",
    role: "Solo Developer & System Architect",
    contribution: "Designed and implemented the entire project independently, including the Keycloak and OpenID Connect integration for centralized sign-in.",
    problem:
      "Multi-service systems frequently duplicate auth logic, resulting in insecure token handling, inconsistent permission rules, and lack of centralized session revocation.",
    architecture:
      "Centralized identity hub leveraging Keycloak OIDC, issuing cryptographically verified JWTs, and providing lightweight token introspection middleware for microservices.",
    technologies: ["Keycloak", "OAuth 2.0 / OIDC", "JWT", "Microservices", "Docker", "Security Policies"],
    challenge:
      "Balancing stateless token validation for microsecond-fast service calls with the critical requirement for instantaneous revocation on user compromise.",
    outcome:
      "Eliminated auth duplication across distributed services, established unified single sign-on, and enforced strict zero-trust role-based access control.",
    factsVerified: false,
    todoNotes: "",
    connectionIds: ["btrc-lims", "ebs", "cricgeo"],
    logo: "/logos/identicore.jpg",
  },
  {
    id: "applied-ml-pipeline",
    name: "Applied Machine Learning & Predictive Systems",
    shortName: "Applied ML",
    category: "ML",
    categoryLabel: "Applied ML Project",
    confidential: false,
    summary:
      "An applied ML project exploring how predictive models can be served through backend APIs.",
    role: "Independent Project Developer",
    problem: "Serving predictive models through an API while keeping data preparation consistent.",
    architecture: "FastAPI inference microservice orchestrating preprocessing, model evaluation, and structured prediction delivery via RESTful endpoints.",
    technologies: ["Python", "Applied ML", "FastAPI", "Data Modeling", "REST APIs"],
    challenge: "Keeping preprocessing reproducible when the inference service handles requests.",
    outcome: "Packaged and deployed a containerized inference service for backend integration.",
    factsVerified: true,
    todoNotes: "",
    connectionIds: ["cricgeo"],
    logo: "/logos/appliedml.jpg",
  },
];

// ─── Experience (Career Journey) ────────────────────────
export interface Experience {
  id: string;
  company: string;
  title: string;
  dates: string;
  location: string;
  current: boolean;
  summary: string;
  responsibilities: string[];
  technologies: string[];
  logo?: string;
  todoNotes: string;
}

export const experience: Experience[] = [
  {
    id: "varendra-university-se",
    company: "Varendra University",
    title: "Software Engineer",
    dates: "Present",
    location: "Rajshahi, Bangladesh",
    current: true,
    logo: "/logos/varendra-premium.jpg",
    summary:
      "Serving as Software Engineer designing, implementing, and maintaining institutional software infrastructure, internal portals, and digital administrative workflows.",
    responsibilities: [
      "Designing, developing, and deploying backend services and REST APIs for institutional web platforms.",
      "Architecting relational database schemas, optimizing complex SQL queries, and maintaining ACID consistency.",
      "Ensuring system uptime, performance monitoring, and secure role-based administrative workflows across university services.",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "System Architecture"],
    todoNotes: "",
  },
  {
    id: "business-automation-limited",
    company: "Business Automation Limited",
    title: "Associate Software Engineer",
    dates: "03/2023 – 10/2025 (~3 Years)",
    location: "Rajshahi, Bangladesh",
    current: false,
    logo: "/logos/business-automation-premium.jpg",
    summary:
      "Contributed to high-impact enterprise business systems, national-scale government regulatory portals, and high-throughput queue platforms for a prominent ITES company serving over 300 clients globally.",
    responsibilities: [
      "Served as the EBS project focal point, coordinated two other developers, and contributed to backend development.",
      "Worked as a junior developer on ISP, NPX, and other licensing modules for BTRC LIMS.",
      "Supported product listing, viewing, cart actions, and approval workflows for BRCP WENP.",
      "Developed event-driven queue dispatching and state synchronization for the QueuePro high-traffic queue management system.",
      "Implemented secure authentication mechanisms, role-based access control (RBAC), and performance profiling.",
    ],
    technologies: ["PHP", "Laravel", "MySQL", "REST APIs", "Redis", "RBAC", "Linux"],
    todoNotes: "",
  },
];

export const certifications = [
  {
    name: "Advanced Learning Algorithms",
    providers: "DeepLearning.AI and Stanford Online",
    platform: "Coursera",
    logo: "/logos/coursera.png",
    completedOn: "2026-12-20",
    completionDateLabel: "December 20, 2026",
    grade: "99.78%",
    credentialUrl: "https://coursera.org/share/f219577bea028b375aea9b867918c521",
  },
  {
    name: "Supervised Machine Learning: Regression and Classification",
    providers: "DeepLearning.AI and Stanford Online",
    platform: "Coursera",
    logo: "/logos/coursera.png",
    completedOn: "2026-11-19",
    completionDateLabel: "November 19, 2026",
    grade: "100%",
    credentialUrl: "https://coursera.org/share/40f7ad712923f1c340927ba7f720b03d",
  },
];

// ─── Education & Academic Background ────────────────────
export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  years?: string;
  status: string;
  department: string;
  highlights: string[];
  todoNotes: string;
}

export const education: EducationItem[] = [
  {
    id: "rajshahi-university-meng",
    degree: "Master of Engineering (M.Eng.) in Computer Science & Engineering",
    institution: "University of Rajshahi",
    status: "Completed",
    department: "Computer Science and Engineering",
    highlights: [
      "Graduate specialization in distributed systems, advanced algorithm design, and system architecture.",
      "Conducted graduate research focusing on distributed computing paradigms and applied software engineering.",
    ],
    todoNotes: "",
  },
  {
    id: "varendra-university-bsc",
    degree: "Bachelor of Science (B.Sc.) in Computer Science & Engineering",
    institution: "Varendra University",
    status: "Completed",
    department: "Computer Science and Engineering",
    highlights: [
      "Core focus and rigorous specialization in Data Structures, Algorithms, Relational Database Architecture, and Software Engineering.",
      "President, Varendra University Programming Club (01/2022 – 01/2023) — mentored junior competitive programmers and led university algorithmic initiatives.",
      "Champion, Intra University Programming Contest 2021 & Champion, IT QUIZ 2022.",
    ],
    todoNotes: "",
  },
];

// ─── Competitive Programming & Achievements ─────────────
export interface Achievement {
  category: string;
  title: string;
  detail: string;
  year?: string;
}

export const achievements: Achievement[] = [
  {
    category: "Competitive Programming",
    title: "Codeforces",
    detail: "Pre-Rating 909, Max Rating 1370, participated in 50+ official contests.",
  },
  {
    category: "Online Judges",
    title: "150+ Problems Solved on URI / beecrowd",
    detail: "Rigorous algorithmic problem solving in C, C++, and Python.",
  },
  {
    category: "Online Judges",
    title: "70+ Problems Solved on UVa Online Judge & 60+ on LightOJ",
    detail: "Focused on graph theory, dynamic programming, and greedy algorithms.",
  },
  {
    category: "Onsite Contests",
    title: "ICPC Regional Contestant (4+ Onsite Competitions)",
    detail: "Represented university in ICPC 2020 and multiple national contest arenas.",
    year: "2020",
  },
  {
    category: "Leadership",
    title: "President, Varendra University Programming Club",
    detail: "Organized competitive programming training, intra-university workshops, and contest coaching.",
    year: "2022 - 2023",
  },
  {
    category: "Awards",
    title: "Champion, Intra University Programming Contest",
    detail: "First place among university competitive programming teams.",
    year: "2021",
  },
  {
    category: "Awards",
    title: "Champion, IT QUIZ 2022 & Project Showcase 2020",
    detail: "Won Virtual Tech Fest Project Showcase and IT Quiz at Varendra University.",
    year: "2020, 2022",
  },
];
