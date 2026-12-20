// ─────────────────────────────────────────────────────────────
// All site content lives here. Edit this file, push, and the
// site redeploys. Wrap a phrase in **double asterisks** to bold it.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sanket Mhetre",
  title: "Full Stack Software Engineer",
  location: "Pune, Maharashtra, India",
  tagline:
    "Building scalable, cloud-native enterprise applications with Java, Spring Boot, Angular and AWS, from intuitive user interfaces to high-throughput distributed systems.",
  about: [
    "Software engineer with 5+ years of experience designing and delivering enterprise applications in the banking and insurance domains. I work across the full stack, from user interfaces to distributed back-end services, data pipelines and AI-driven automation, and focus on building systems that are scalable, maintainable and dependable in production.",
  ],
  strengths: [
    {
      title: "Distributed Systems",
      body: "Designing resilient microservice architectures with asynchronous messaging, concurrency and end-to-end observability.",
    },
    {
      title: "Performance Engineering",
      body: "Finding and resolving bottlenecks in data access, indexing and concurrency to deliver responsive, efficient services.",
    },
    {
      title: "Data Engineering",
      body: "Building Spark pipelines and data-lake queries that turn large volumes of historical data into reliable analytics.",
    },
  ],
  stats: [
    { value: "5+", label: "Years experience" },
    { value: "20+", label: "Microservices" },
    { value: "2", label: "Domains", note: "Banking & Insurance" },
  ],
  // GoatCounter site code (free, cookie-free analytics): https://sanket-io.goatcounter.com
  analytics: { goatcounter: "sanket-io" },
  links: {
    linkedin: "https://www.linkedin.com/in/sanket-mhetre/",
    github: "https://github.com/sanket-io",
    email: "", // optional: leave empty to hide
  },
};

export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  summary?: string;
  visible?: number; // bullets shown before "Show more"
  highlights: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    company: "Provenir",
    title: "Software Engineer",
    period: "Jan 2025 – Present",
    summary:
      "I build a risk decisioning platform that lets banks and financial institutions design, test and ship decision strategies as production APIs.",
    visible: 5,
    highlights: [
      "**Built core features of a graph-based workflow engine** that composes rules, scripts and Python, R and Java models into production decision APIs.",
      "**Built an agentic AI workflow** that diagnoses support tickets and opens confidence-gated pull requests.",
      "**Built decision simulation on Spark, Athena and Iceberg**, replaying a year of history against a baseline to compare KPIs.",
      "**Scaled high-volume processing** with message queues and multithreading, traced end to end in Grafana and Loki.",
      "**Migrated from DynamoDB to PostgreSQL** to enable true pagination and flexible querying.",
      "**Consolidated two AWS Lambdas into a Spring Boot microservice** within one week.",
      "**Delivered controlled release promotion** across sandbox, QA and production environments.",
      "**Strengthened security** by remediating Aikido findings and supporting SSO and fine-grained RBAC.",
      "**Reduced integration effort** with reusable, environment-level third-party connections.",
      "**Raised test coverage** and handled Spring Boot and Angular version upgrades.",
    ],
    stack: ["Java", "Spring Boot", "Python", "Angular", "Kubernetes", "AWS", "PostgreSQL", "Spark", "Athena", "Iceberg", "Grafana", "Loki", "Aikido", "AI Agents"],
  },
  {
    company: "Neptune Ubicom",
    title: "Software Engineer",
    period: "Oct 2022 – Jan 2025",
    location: "Pune, India",
    summary: "I worked full stack on Corpit, an insurance management platform for brokers.",
    highlights: [
      "**Cut a business-critical API's response time from ~4 minutes to milliseconds** by re-engineering database indexing.",
      "**Extended a factory-pattern architecture** so new insurance categories plug in without core changes.",
      "**Migrated legacy Elasticsearch data** through reindexing, improving integrity and search performance.",
      "**Delivered premium distribution and per-country tax configuration**, reducing manual work and setup errors.",
      "**Upheld code quality** through code reviews and merge ownership.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "Elasticsearch", "Kibana"],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Backend", items: ["Java", "Spring Boot", "Python", "REST APIs", "Microservices", "Apache Kafka", "Message Queues", "Multithreading", "SSO & RBAC", "Jaspersoft"] },
  { group: "Frontend", items: ["Angular", "TypeScript", "RxJS", "Reactive Forms", "ControlValueAccessor", "Bootstrap"] },
  { group: "Cloud & DevOps", items: ["AWS", "AWS Lambda", "Kubernetes", "Docker", "GitLab CI/CD", "Grafana", "Loki", "Distributed Tracing"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "DynamoDB", "Elasticsearch", "Apache Spark / PySpark", "Amazon S3", "Amazon Athena", "Apache Iceberg"] },
  { group: "AI & Automation", items: ["Agentic Workflows", "LLM Root-Cause Analysis", "Confidence-Gated Auto PRs", "Jira Automation"] },
  { group: "Quality & Security", items: ["JUnit", "Mockito", "TestNG", "Aikido Security", "Vulnerability Remediation", "Framework Upgrades"] },
];

export type Project = {
  name: string;
  problem: string;
  details?: string[];
  approach?: string[];
  impact: string;
  tags: string[];
  link?: string;
};

export const projects: Project[] = [
  {
    name: "Agentic Support-Ticket Resolution",
    problem: "Customer support tickets reached engineering as raw reports. Each one needed manual triage, investigation and a fix before the customer got an answer.",
    approach: [
      "Adding a Jira label triggers the workflow, so teams opt a ticket in without changing how they work",
      "An AI agent investigates the issue and posts the root cause and proposed fix as a Jira comment",
      "Every diagnosis carries a confidence score, which keeps engineers in control of what happens next",
      "When confidence is high, the agent automatically opens a pull request with the fix, ready for review",
    ],
    impact: "Engineers start from a **diagnosis and a proposed fix** instead of a blank ticket, which shortens time to resolution while code review stays in human hands.",
    tags: ["AI Agents", "Jira", "Pull Request Automation", "Root-Cause Analysis"],
  },
  {
    name: "DynamoDB → PostgreSQL Migration",
    problem: "DynamoDB's key-value model limited what users could do with their data:",
    details: [
      "Cursor-only pagination: no jumping to page N and no total counts",
      "Filtering and sorting only on partition and sort keys, so every new access pattern needed another index",
      "Filters applied after reads, so scans consumed capacity on data that was then thrown away",
      "No joins or ad-hoc queries, and a 1 MB limit per query page",
    ],
    impact: "On **PostgreSQL**, users get proper pagination with total counts, filtering and sorting on any column, and relational queries with joins, and the code that worked around DynamoDB's limits could be simplified.",
    tags: ["PostgreSQL", "DynamoDB", "Spring Boot", "AWS"],
  },
  {
    name: "AWS Lambda → Spring Boot Microservice",
    problem: "Two AWS Lambdas sat outside the platform's standard microservice model, which brought friction:",
    details: [
      "Cold starts added latency to requests that should have been fast",
      "Execution-time and payload limits constrained what the functions could do",
      "A separate deployment, configuration and monitoring path from the rest of the services",
      "Harder to test locally and to share code with existing Spring Boot services",
    ],
    impact: "I moved both functions into a single Spring Boot microservice **within a week**. It now runs on Kubernetes alongside the other services, with the same CI/CD pipeline, tracing, logging and test suite, which made it simpler to operate and easier to extend.",
    tags: ["AWS Lambda", "Spring Boot", "Kubernetes", "Java"],
  },
];
