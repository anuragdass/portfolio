/** Professional details shown on the site. Every fact here comes from the resume. */

export const profile = {
  name: "Anurag Das",
  role: "AI Engineer",
  location: "Dehradun, India",
  email: "anuragdas95000@gmail.com",
  linkedin: "https://linkedin.com/in/anuragdas99",
  github: "https://github.com/anuragdass",
  resume:
    "https://drive.google.com/drive/folders/1Pj2Xu3SNt0OY_2vZpEbWBX0shhzCCVB3",
  intro:
    "I build agents, retrieval and text-to-SQL systems, and take them from first prototype to production.",
  about: [
    "I have three years of experience shipping full-stack GenAI and agentic products end to end, working directly with external clients.",
    "Most of my work is LangGraph and LangChain agents, RAG and text-to-SQL, written in Python and React and run on Google Cloud. Evaluation gates in CI, guardrails in code, infrastructure as code and a close eye on cost are part of how I build.",
  ],
} as const;

export type Improvement = {
  label: string;
  context: string;
  before: string;
  after: string;
  /** Length of each bar, 0–1, proportional to the real values. */
  beforeBar: number;
  afterBar: number;
};

export const improvements: Improvement[] = [
  {
    label: "Compliance review, per case",
    context: "AI compliance automation, Cynet",
    before: "~25 min",
    after: "~4 min",
    beforeBar: 1,
    afterBar: 0.16,
  },
  {
    label: "Retrieval recall at 15",
    context: "Enterprise RAG assistant, Cynet",
    before: "0.64",
    after: "0.86",
    beforeBar: 0.64,
    afterBar: 0.86,
  },
  {
    label: "Candidate search",
    context: "Analytics platform, Cynet",
    before: "~27 s",
    after: "2–5 s",
    beforeBar: 1,
    afterBar: 0.185,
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
        body: "A LangChain agent that lets managers query BigQuery in plain language. It reaches 86% execution accuracy on a 100-question golden set that re-runs in CI on every prompt or model change, at about $0.05 per answer.",
        award: "Product of the Year Award",
      },
      {
        title: "Enterprise RAG assistant",
        body: "A LangGraph agent for web and Google Chat with hybrid retrieval and reranking. Recall at 15 rose from 0.64 to 0.86 against vector-only search, with cited answers streamed to a React client and 10,000+ production runs traced.",
      },
      {
        title: "AI compliance automation",
        body: "An event-driven LangGraph pipeline that investigates ownership disputes and policy violations. Review time fell from about 25 to 4 minutes per case, with 91% agreement with human reviewers on 100 cases.",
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
  { name: "Product of the Year Award", from: "Cynet, for the text-to-SQL agent" },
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
