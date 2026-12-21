export const PROFILE = {
  name: "Vignesh B",
  monogram: "VB.",
  roleHeadline: "Full-Stack SaaS & AI Systems Engineer",
  subHeadline:
    "2+ years shipping multi-tenant enterprise SaaS, high-throughput PostgreSQL/MongoDB/Redis backends, React Native & Flutter apps, and Python LLM/SLM workflows.",
  availability: "Open to Full-Time Roles (Relocate / Remote) & Select Freelance",
  location: "Coimbatore, Tamil Nadu, India",
  relocation: "Open to Relocate: Bengaluru, Chennai, Hyderabad & Anywhere",
  timezone: "Asia/Kolkata",
  mapsUrl:
    "https://www.google.com/maps/place/11%C2%B001'28.6%22N+77%C2%B000'57.7%22E/@11.0246149,77.0134498,17z/data=!3m1!4b1!4m4!3m3!8m2!3d11.0246149!4d77.0160247?hl=en&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
  email: "vigneshbala2504@gmail.com",
  phone: "+91 9342413138",
  whatsappUrl: "https://wa.me/919342413138",
  linkedinUrl: "https://www.linkedin.com/in/vignesh-b-202391296/",
  githubUrl: "https://github.com/vignesh-B25",
  resumePath: "/Vignesh-B-Resume.pdf",
  // Optional: plug in a Formspree or Web3Forms endpoint ID later for instant serverless form delivery
  formEndpoint: "",
  philosophy:
    "In the AI era, writing code fast is cheap—engineering reliable systems is what counts. I use agentic AI workflows (Claude Code, Cursor, Antigravity, MCP) to accelerate delivery while enforcing strict architecture, database integrity, tenant security, and automated test coverage.",
};

export const PROOF_METRICS = [
  {
    value: "2+ Yrs",
    label: "Production SaaS",
    detail: "Enterprise web, API & multi-tenant systems",
  },
  {
    value: "4",
    label: "Enterprise Platforms",
    detail: "CRM, Payroll/HRMS, E-Signature & GST Accounting",
  },
  {
    value: "2,600+",
    label: "Automated Tests",
    detail: "Mocha, Vitest, RTL & Playwright coverage",
  },
  {
    value: "800+",
    label: "Commits · 160+ MRs",
    detail: "118 frontend modules & 50+ REST controllers",
  },
];

export const AUDIENCE_MODES = {
  recruiter: {
    badge: "For Engineering Teams & Recruiters",
    title: "Production Depth Beyond Boilerplate",
    summary:
      "Proven track record owning full-stack modules end-to-end inside multi-tenant SaaS products—balancing schema optimization, tenant isolation, automated QA, and disciplined AI-assisted workflows.",
    highlights: [
      {
        title: "Multi-Tenant Security & Data Integrity",
        detail:
          "Fixed cross-tenant data leaks, employee ID collisions across orgs, JWT RBAC/ABAC boundaries, and Firebase phone OTP flows.",
      },
      {
        title: "Database & Distributed Performance",
        detail:
          "PostgreSQL & MongoDB schema design, indexing, aggregation pipelines, connection pooling, queue-based bulk imports, and Redis presence.",
      },
      {
        title: "2,600+ Automated Tests & Clean Git Flow",
        detail:
          "Authored unit, integration, and E2E suites across Mocha, Vitest, React Testing Library, and Playwright across 160+ merged MRs.",
      },
      {
        title: "Disciplined AI-Era Engineering",
        detail:
          "Hands-on with Python, LLM/SLM pipelines, MCP, and multi-agent workflows (Claude Code, Cursor, Antigravity) backed by strict testing.",
      },
    ],
  },
  client: {
    badge: "For Founders & Freelance Clients",
    title: "One Partner From Brand Creative to Production Launch",
    summary:
      "Whether you need a revenue-ready SaaS MVP, a cross-platform React Native or Flutter app, a fast business website with maintenance, or launch posters—I handle strategy, build, and ongoing care.",
    highlights: [
      {
        title: "Web & Mobile App Engineering",
        detail:
          "Full-stack React web apps plus iOS/Android apps in React Native and Flutter backed by reliable Node.js or Python APIs.",
      },
      {
        title: "Custom Business & AI Software",
        detail:
          "Internal dashboards, CRM/billing automation, document workflows, and practical LLM/SLM assistants that cut manual team effort.",
      },
      {
        title: "Websites & Ongoing Maintenance",
        detail:
          "Modern, responsive company sites built for speed and conversion—plus proactive updates, security patches, and uptime support.",
      },
      {
        title: "Social Media Management & Posters",
        detail:
          "Cohesive launch creatives, promotional posters, and social media visual systems so your product looks sharp everywhere it ships.",
      },
    ],
  },
};

export const CASE_STUDIES = [
  {
    id: "ocrm",
    badge: "Public Live Product · Inklidox Technologies",
    title: "OCRM — Multi-Industry CRM Platform",
    company: "Inklidox Technologies Pvt Ltd",
    period: "Dec 2024 – Nov 2025",
    nda: false,
    liveUrl: "https://ocrm.inklidox.com/",
    oneLiner:
      "Multi-industry CRM platform featuring lead-management workflows, granular RBAC/ABAC authorization, automated file compression, and tuned PostgreSQL queries.",
    stack: ["Node.js", "React.js", "PostgreSQL", "JWT RBAC/ABAC", "REST APIs"],
    metrics: ["Live Production SaaS", "JWT RBAC/ABAC", "PostgreSQL Tuned"],
    problem:
      "Multi-industry sales teams needed a flexible CRM capable of handling custom lead pipelines, heavy document attachments, and strict role/attribute permissions without slowing down API responses.",
    challenge:
      "Designing modular Node.js services alongside normalized PostgreSQL schemas and query optimizations so CRM dashboards stayed snappy as lead volume and attachment sizes scaled.",
    impact: [
      "Engineered end-to-end lead-management workflows, real-time notifications, and automated file-compression pipelines.",
      "Implemented JWT-based RBAC & ABAC authorization across modular backend services.",
      "Optimized PostgreSQL data structures and queries to measurably speed up CRM API access.",
      "Refactored legacy React and Node.js modules into reusable, maintainable component patterns.",
    ],
    architectureFlow: [
      { step: "Client UI", detail: "React CRM Workspace & Lead Pipelines" },
      { step: "Auth Layer", detail: "JWT + RBAC / ABAC Policy Guard" },
      { step: "Service Core", detail: "Modular Node.js + File Compression Worker" },
      { step: "Data Layer", detail: "Indexed PostgreSQL & Tuned Queries" },
    ],
  },
  {
    id: "payroll-hrms",
    badge: "Confidential Enterprise SaaS · NDA",
    title: "Enterprise Multi-Tenant Payroll & HRMS Platform",
    company: "Confidential Enterprise SaaS Company (Current Role)",
    period: "Dec 2025 – Present",
    nda: true,
    liveUrl: null,
    oneLiner:
      "Global multi-tenant payroll & workforce platform scaled across 118 frontend modules, 50+ REST controllers, multi-country tax rules, 8 languages, and 2,600+ automated tests.",
    stack: [
      "React",
      "TypeScript",
      "Redux Toolkit",
      "Node.js",
      "LoopBack 4",
      "MongoDB",
      "Redis",
      "Firebase",
      "Playwright",
    ],
    metrics: ["118 Frontend Modules", "50+ API Controllers", "2,600+ Tests", "8 Languages"],
    problem:
      "Scaling a multi-tenant payroll platform internationally introduced cross-tenant edge cases, country-specific tax complexity, slow bulk spreadsheet onboarding, and high regression risk during rapid releases.",
    challenge:
      "Eliminating cross-organization ID collisions and tenant-isolation bugs while introducing a dynamic country-tax override engine, queue-backed Excel ingestion, and 2,600+ automated tests across the stack.",
    impact: [
      "Engineered full-stack features across 118 frontend modules and 50+ REST API controllers (800+ commits, 160+ merged MRs).",
      "Architected multi-country tax configuration with country masters and tenant-level overrides for international expansion.",
      "Hardened tenant isolation, role-based access, and Firebase phone OTP login/password reset flows.",
      "Built queue-based bulk Excel imports with row-level validation and Redis real-time web/mobile user presence.",
      "Extended a config-driven CRUD framework (React Hook Form + Zod) supporting internationalization across 8 languages.",
    ],
    architectureFlow: [
      { step: "8-Language UI", detail: "React + Config-Driven RHF/Zod CRUD" },
      { step: "Tenant & Auth", detail: "Firebase OTP + Strict Tenant Isolation" },
      { step: "API & Queues", detail: "50+ LoopBack 4 Controllers + Excel Workers" },
      { step: "State & Cache", detail: "MongoDB Tax Masters + Redis Presence" },
    ],
  },
  {
    id: "esign-platform",
    badge: "Confidential Enterprise SaaS · NDA",
    title: "Enterprise E-Signature & Document Workflow Platform",
    company: "Confidential Enterprise SaaS Company (Current Role)",
    period: "Dec 2025 – Present",
    nda: true,
    liveUrl: null,
    oneLiner:
      "Customized open-source e-signature engine deeply integrated with core HRMS for secure token handoff, bulk folder signing, AWS S3 chunked uploads, and full dark-mode UI redesign.",
    stack: [
      "React",
      "Redux Toolkit",
      "Material UI",
      "Node.js",
      "Express",
      "Parse Server",
      "MongoDB",
      "AWS S3",
      "Docker",
    ],
    metrics: ["S3 Chunked Uploads", "Real-Time Sync", "Full UI/UX Redesign"],
    problem:
      "Enterprise HR teams needed seamless document signing inside their payroll flow without forcing employees to manage separate accounts or fail on large multi-megabyte PDFs.",
    challenge:
      "Bridging two separate runtimes (LoopBack HRMS and Express/Parse Server e-signature engine) via secure session-token handoff, real-time webhook/status sync, folder template migrations, and zero-drop chunked uploads.",
    impact: [
      "Customized the OpenSign core into an enterprise-grade product synced with core orgs, users, and signers.",
      "Implemented secure session-token handoff, real-time signing-status sync, and bulk folder-based signing workflows.",
      "Built chunked large-file uploads to AWS S3, configurable SMTP settings, and org-level visibility controls.",
      "Delivered an application-wide UI/UX redesign with dark mode, consistent design tokens, and Contact Support ticketing.",
    ],
    architectureFlow: [
      { step: "HRMS Handoff", detail: "Secure Session-Token Bridge & Org Sync" },
      { step: "Signing UI", detail: "Redesigned React + Dark Mode + Bulk Sign" },
      { step: "Document API", detail: "Express / Parse Server + Custom SMTP" },
      { step: "Storage", detail: "Chunked AWS S3 + MongoDB Folder Migrations" },
    ],
  },
  {
    id: "gst-accounting",
    badge: "Confidential Enterprise SaaS · NDA",
    title: "Multi-Country GST Billing & Financial Reporting Suite",
    company: "Confidential Enterprise SaaS Company (Current Role)",
    period: "Dec 2025 – Present",
    nda: true,
    liveUrl: null,
    oneLiner:
      "Precision-critical accounting module delivering Cash Flow, Cash Summary, and Tax Return reports with country-specific Excel/CSV/PDF exports and TDS/TCS controls.",
    stack: ["React", "TypeScript", "Redux Toolkit", "MUI", "LoopBack 4", "MongoDB"],
    metrics: ["Excel/CSV/PDF Exports", "TDS/TCS Controls", "Tax Precision Fixes"],
    problem:
      "Finance teams needed audit-ready cash flow and GST return reports with customer-level tax threshold enforcement and exact decimal precision across invoices and discounts.",
    challenge:
      "Fixing subtle floating-point discount/GST expense-tax rounding discrepancies while supporting configurable fields across customers, items, and multi-format report exports.",
    impact: [
      "Built Cash Flow, Cash Summary, Sales Return, and Purchase Return reports with country-specific Excel, CSV, and PDF exports.",
      "Implemented customer-level TDS/TCS limits and configurable custom fields across customers, items, and sales invoices.",
      "Resolved GST expense-tax calculation bugs, invoice discount precision issues, and customer-search defects.",
    ],
    architectureFlow: [
      { step: "Invoice UI", detail: "Configurable Fields & TDS/TCS Guardrails" },
      { step: "Tax Engine", detail: "Exact Precision GST & Discount Logic" },
      { step: "Report Aggregator", detail: "LoopBack 4 + MongoDB Pipelines" },
      { step: "Export Layer", detail: "Country-Formatted Excel / CSV / PDF" },
    ],
  },
];

export const FREELANCE_SERVICES = [
  {
    id: "web-mobile-apps",
    title: "Web & Mobile App Development",
    tag: "React · React Native · Flutter · Node · Python",
    description:
      "End-to-end product engineering for web platforms and cross-platform iOS/Android mobile apps—built with clean architecture, secure auth, and scalable databases.",
    deliverables: [
      "Full-stack SaaS web apps & admin dashboards",
      "Cross-platform iOS/Android apps (React Native / Flutter)",
      "REST APIs, role-based auth, payments & cloud storage",
    ],
  },
  {
    id: "ai-custom-apps",
    title: "Custom Software & AI/LLM Integration",
    tag: "Python · LLMs · SLMs · RAG · MCP Workflows",
    description:
      "Tailored internal tools, workflow automation, and practical AI integrations—from private local SLMs and document RAG pipelines to smart customer/ops assistants.",
    deliverables: [
      "Custom CRM, billing, booking & operations software",
      "LLM/SLM chatbots & structured JSON extraction pipelines",
      "Automated reporting, Excel/PDF processing & agent workflows",
    ],
  },
  {
    id: "websites-maintenance",
    title: "Websites & Ongoing Maintenance",
    tag: "Speed · SEO · Security · Retainers",
    description:
      "Conversion-focused business websites and portfolio/landing experiences engineered for 95+ Lighthouse performance—with reliable monthly maintenance so nothing breaks.",
    deliverables: [
      "Modern responsive company & product landing pages",
      "Performance, SEO, dark-mode & mobile responsiveness upgrades",
      "Ongoing bug fixes, feature updates & uptime monitoring",
    ],
  },
  {
    id: "social-posters",
    title: "Social Media Management & Posters",
    tag: "Brand Creatives · Launch Kits · Visual Systems",
    description:
      "Clean, scroll-stopping promotional posters, product launch visuals, and consistent social media content management so your brand stands out online.",
    deliverables: [
      "Custom promotional posters & event/product flyers",
      "Cohesive social media post templates & brand visuals",
      "Scheduled content flow & campaign creative support",
    ],
  },
];

export const DELIVERY_PROCESS = [
  {
    step: "01",
    title: "Discovery & Scope",
    detail: "Clarify business goals, user flows, edge cases, and lock a transparent milestone plan.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    detail: "Design database schemas, API contracts, UI wireframes, or poster/brand direction upfront.",
  },
  {
    step: "03",
    title: "AI-Accelerated Build & QA",
    detail: "Ship modular code rapidly with automated testing, security checks, and weekly live demos.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Care",
    detail: "Deploy smoothly to production with documentation, monitoring, and optional maintenance retainers.",
  },
];

export const SKILL_CATEGORIES = [
  {
    id: "ai",
    label: "AI, LLMs, SLMs & Agents",
    highlight: true,
    description:
      "Production AI engineering combining Python, model orchestration, small/local language models, retrieval pipelines, MCP tooling, and AI-assisted development.",
    items: [
      "Python (Async / APIs / Scripting)",
      "LLM Integration & Prompt Engineering",
      "Small Language Models (SLMs / Quantized / Local)",
      "Structured Outputs & Schema Validation",
      "RAG (Hybrid Search, Chunking & Reranking)",
      "Model Context Protocol (MCP)",
      "Agentic & Multi-Agent Workflows",
      "Claude Code, Cursor & Antigravity",
      "AI Evals, Test Generation & Guardrails",
    ],
  },
  {
    id: "frontend-mobile",
    label: "Frontend & Mobile",
    description:
      "Responsive web interfaces and cross-platform mobile applications focused on accessibility, state clarity, and crisp interaction design.",
    items: [
      "React.js",
      "React Native",
      "Flutter",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux Toolkit & RTK Query",
      "React Hook Form & Zod",
      "Tailwind CSS & Material UI",
      "i18n (8 Languages)",
    ],
  },
  {
    id: "backend",
    label: "Backend & APIs",
    description:
      "Multi-tenant REST services, authentication boundaries, background queues, and third-party enterprise integrations.",
    items: [
      "Node.js",
      "Express.js",
      "LoopBack 4",
      "Python Backend Services",
      "REST API Architecture",
      "JWT RBAC & ABAC Authorization",
      "Firebase Phone OTP Auth",
      "Queue-Based Bulk Imports",
      "AWS S3 Chunked Uploads & SMTP",
    ],
  },
  {
    id: "databases",
    label: "Databases & Infra",
    description:
      "Schema modeling, query optimization, caching, real-time presence, and containerized deployments.",
    items: [
      "PostgreSQL",
      "MongoDB & Aggregation Pipelines",
      "MySQL",
      "Redis (Presence & Caching)",
      "Indexing & Query Optimization",
      "Transactions & Connection Pooling",
      "Docker & AWS S3",
      "GitLab / GitHub CI Workflows",
    ],
  },
  {
    id: "testing",
    label: "Testing & Engineering",
    description:
      "High-confidence shipping backed by thousands of automated tests, merge-request reviews, and production debugging.",
    items: [
      "Mocha",
      "Vitest",
      "React Testing Library",
      "Playwright (E2E)",
      "Unit & Integration Testing (2,600+)",
      "Production Root-Cause Debugging",
      "Code Reviews & MR Governance",
      "Agile / SDLC",
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    role: "Software Engineer",
    company: "Confidential Enterprise SaaS Company (NDA)",
    period: "Dec 2025 – Present",
    location: "Coimbatore",
    summary:
      "Building and scaling multi-tenant Payroll/HRMS, Enterprise E-Signature, and GST Billing SaaS products across 118+ frontend modules, 50+ REST controllers, Redis, AWS S3, and 2,600+ automated tests.",
  },
  {
    role: "Software Developer",
    company: "Inklidox Technologies Pvt Ltd",
    period: "Dec 2024 – Nov 2025",
    location: "Coimbatore",
    liveLink: "https://ocrm.inklidox.com/",
    liveLabel: "OCRM Live Product",
    summary:
      "Developed core features for OCRM (Multi-Industry CRM) with Node.js, React.js, and PostgreSQL—delivering lead workflows, JWT RBAC/ABAC security, automated file compression, and query optimization.",
  },
  {
    role: "B.Sc. Computer Science",
    company: "Gandhigram Rural Institute, Dindigul",
    period: "Sep 2021 – May 2024",
    location: "Dindigul, Tamil Nadu",
    summary:
      "Computer science fundamentals, data structures, databases, and software engineering, complemented by the Master Course in Full Stack Web Development (Great Learning).",
  },
];

export const ENGINEERING_GUARANTEES = [
  {
    title: "Zero Toy Code",
    detail:
      "Every module is structured for maintainability—clear folder boundaries, validated inputs (Zod/Pydantic), and predictable error states.",
  },
  {
    title: "Tested Before Shipping",
    detail:
      "Proven discipline contributing 2,600+ automated tests across unit, integration, and browser E2E layers.",
  },
  {
    title: "Transparent Weekly Progress",
    detail:
      "Direct communication via GitHub/WhatsApp/calls with live staging previews so recruiters and clients always see momentum.",
  },
];

// Ready for future verified client quotes—kept empty until Vignesh adds real quotes
export const TESTIMONIALS = [];
