/** Professional details shown on the site. Every fact here comes from the resume. */

export const profile = {
  /** Public address of the site. Canonical links, the sitemap and llms.txt all use it. */
  url: "https://anuragdass.vercel.app",
  name: "Anurag Das",
  role: "AI Engineer",
  location: "Dehradun, India",
  email: "anuragdas95000@gmail.com",
  linkedin: "https://linkedin.com/in/anuragdas99",
  github: "https://github.com/anuragdass",
  resume:
    "https://drive.google.com/drive/folders/11Wrh68QMOoSf1LiYX1NvapLuiO8zimu7",
  intro:
    "I build agents, retrieval and text-to-SQL systems, and take them from first prototype to production.",
  about: [
    "I have three years of experience shipping full-stack GenAI and agentic products end to end, working directly with external clients.",
    "Most of my work is LangGraph and LangChain agents, RAG and text-to-SQL, written in Python and React and run on Google Cloud. Evaluation gates in CI, guardrails in code, infrastructure as code and a close eye on cost are part of how I build.",
  ],
} as const;

export type Improvement = {
  title: string;
  context: string;
  before: string;
  now: string;
  metrics: { value: string; label: string }[];
};

export const improvements: Improvement[] = [
  {
    title: "Compliance review",
    context: "Compliance agent, Cynet",
    before: "Each case took a person around half an hour, and waited until someone was free.",
    now: "An incoming email starts a LangGraph workflow through Pub/Sub. It checks the records and screenshots against the rules and replies with a verdict. Unclear cases go to a person.",
    metrics: [
      { value: "~1 min", label: "per case, down from ~30" },
      { value: "91%", label: "agreement with human reviewers on 100 cases" },
    ],
  },
  {
    title: "Company knowledge",
    context: "CynetGPT, Cynet",
    before: "Answers were spread across each department’s documents, including 3,000+ contracts, and finding one took a long manual search.",
    now: "Documents are organised by department. People ask in plain language and get cited answers, drawn only from the departments they have access to.",
    metrics: [
      { value: "6 s", label: "p95 response time" },
      { value: "0.86", label: "recall at 15, up from 0.64" },
      { value: "0.66", label: "MRR, up from 0.42" },
    ],
  },
  {
    title: "Access to company data",
    context: "Rupert, Cynet",
    before: "Managers, CSMs and recruiters had to ask the data team, with delays at several levels.",
    now: "They ask Rupert directly. This skill-based LangChain agent turns each question into SQL and returns the answer.",
    metrics: [
      { value: "96 of 100", label: "golden-set questions answered correctly" },
      { value: "9 s", label: "p95 response time" },
    ],
  },
];

export const skillGroups = [
  {
    name: "GenAI and agents",
    items: [
      "LangGraph",
      "LangChain",
      "Agent orchestration",
      "RAG pipelines",
      "Hybrid search and reranking",
      "Prompt engineering",
      "Text-to-SQL",
      "MCP (FastMCP)",
      "Human-in-the-loop",
    ],
  },
  {
    name: "LLMs and evals",
    items: [
      "OpenAI",
      "Gemini (Vertex AI)",
      "Llama 3.3 (Groq)",
      "Ollama",
      "Golden sets",
      "LLM-as-judge",
      "Ragas",
      "LangSmith tracing",
      "CI eval gates",
    ],
  },
  {
    name: "Full-stack",
    items: [
      "Python",
      "SQL",
      "FastAPI",
      "Django",
      "DRF",
      "Flask",
      "Celery",
      "React",
      "Redux Toolkit",
      "REST APIs",
      "WebSockets",
      "Server-Sent Events",
      "Webhooks",
      "Event-driven architecture",
    ],
  },
  {
    name: "Data",
    items: [
      "BigQuery",
      "PostgreSQL",
      "pgvector",
      "MySQL",
      "MSSQL",
      "MongoDB",
      "Redis",
      "ETL",
    ],
  },
  {
    name: "Cloud and DevOps",
    items: [
      "Cloud Run",
      "Vertex AI",
      "Pub/Sub",
      "Cloud SQL",
      "Terraform",
      "Serverless",
      "Firebase",
      "Docker",
      "GitHub Actions",
      "SonarQube",
      "pytest",
      "OAuth2/JWT",
      "LLM cost control",
    ],
  },
  {
    name: "Responsible AI",
    items: [
      "Guardrails",
      "PII protection",
      "Prompt-injection defence",
      "Least-privilege data access",
      "Row-level security",
      "Human review",
      "Grounded, cited answers",
      "Faithfulness evals",
      "Audit trails",
    ],
  },
] as const;

export type Role = {
  company: string;
  role: string;
  period: string;
  note: string;
  work: { title: string; body: string; award?: string }[];
};

export const experience: Role[] = [
  {
    company: "Cynet",
    role: "Software Engineer",
    period: "Dec 2025 – Present",
    note: "Staffing firm with six divisions across the US and Canada",
    work: [
      {
        title: "Text-to-SQL analytics agent",
        body: "A LangChain agent that lets managers query BigQuery in plain language. It reaches 96% execution accuracy on a 100-question golden set that re-runs in CI on every prompt or model change, at about $0.05 per answer.",
        award: "Product of the Year Award",
      },
      {
        title: "Enterprise RAG assistant",
        body: "A LangGraph agent for web and Google Chat with hybrid retrieval and reranking. Recall at 15 rose from 0.64 to 0.86 against vector-only search, with cited answers streamed to a React client and 10,000+ production runs traced.",
      },
      {
        title: "AI compliance automation",
        body: "An event-driven LangGraph pipeline that investigates ownership disputes and policy violations. Review time fell from about 30 minutes to 1 per case, with 91% agreement with human reviewers on 100 cases.",
      },
      {
        title: "MCP servers and LLM reporting",
        body: "Five FastMCP servers with 16 tools on Cloud Run, giving AI assistants read-only access to business data behind Google OAuth and per-user grants.",
      },
      {
        title: "Data engineering and analytics platform",
        body: "Nightly incremental ETL from four business systems into BigQuery, covering 63 tables and 57M rows, for a platform serving 40+ managers.",
      },
    ],
  },
  {
    company: "Rubico IT",
    role: "Software Engineer",
    period: "Nov 2023 – Dec 2025",
    note: "Promoted from Associate Software Engineer in September 2025",
    work: [
      {
        title: "Steel Dynamics portal",
        body: "Led the backend for real-time shipment tracking and order management, used by 10,000+ people a day. API responses came in under 250 ms, with queries about 30% faster.",
      },
      {
        title: "HR policy assistant",
        body: "An internal RAG assistant over HR documents that cut policy lookup time by about 60%.",
      },
      {
        title: "Rise Nutrition",
        body: "A multi-tenant SaaS backend with Stripe billing and Power BI dashboards. QR-code reviews raised response rates by 250%.",
      },
      {
        title: "RocketRecall",
        body: "The spaced-repetition scheduling engine, a Celery pipeline generating 1,000+ question images per run, and real-time chat over WebSockets.",
      },
    ],
  },
];

export const awards = [
  { name: "Product of the Year Award", from: "Cynet, for Rupert (text-to-SQL agent)" },
  { name: "Golden Contribution Award", from: "Cynet" },
  { name: "Technical Competency Recognition Award", from: "Rubico IT" },
] as const;

export const education = [
  {
    degree: "MCA",
    school: "Swami Rama Himalayan University",
    detail: "Gold Medalist, CGPA 9.15/10",
    period: "2022 – 2024",
  },
  {
    degree: "B.Sc. (PCM)",
    school: "Kumaun University, MBGPG College, Haldwani",
    detail: "",
    period: "2019 – 2022",
  },
] as const;
