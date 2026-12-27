export type Project = {
  title: string;
  /** One or two sentences: what it does and who it is for. */
  description: string;
  /** The strongest result, shown large under the title. */
  highlight?: { value: string; label: string };
  /** Short facts shown under the description, such as role, problem or result. */
  details: { label: string; value: string }[];
  technologies: string[];
  /** Path under /public, such as "/images/projects/name.webp". 16:10 works best. */
  image?: { src: string; alt: string };
  githubUrl?: string;
  liveUrl?: string;
};

/**
 * Add projects here, in display order. The showcase renders any number of them.
 * While this list is empty, the section shows marked layout placeholders.
 */
export const projects: Project[] = [
  {
    title: "Rupert",
    description:
      "An analytics agent that lets managers ask questions of company data in plain language. It turns each question into read-only SQL and runs it on BigQuery.",
    highlight: { value: "96%", label: "accuracy on a 100-question test set" },
    details: [
      { label: "Role", value: "Software Engineer, Cynet" },
      { label: "Award", value: "Product of the Year" },
      { label: "Cost", value: "About $0.05 per answer" },
    ],
    technologies: ["Python", "LangChain", "Text-to-SQL", "BigQuery", "Terraform", "Google Cloud"],
    image: {
      src: "/images/projects/rupert.webp",
      alt: "Icon of a speech bubble holding a bar chart",
    },
  },
  {
    title: "CynetGPT",
    description:
      "An assistant that answers questions from company documents, based on each person’s department access, and cites its sources. It works on the web and in Google Chat. I built it full-stack, from hybrid search and reranking to the React app.",
    highlight: { value: "0.86", label: "recall, up from 0.64 with vector-only search" },
    details: [
      { label: "Role", value: "Software Engineer, Cynet" },
      { label: "Faithfulness", value: "0.92 on a 150-question test set" },
      { label: "Scale", value: "10,000+ production runs traced" },
    ],
    technologies: ["LangGraph", "pgvector", "Vertex AI", "React", "Redux Toolkit", "Firebase", "LangSmith"],
    image: { src: "/images/projects/cynetgpt.webp", alt: "Icon of a document under a magnifying glass" },
  },
  {
    title: "Compliance agent",
    description:
      "An agent that investigates ownership disputes and policy violations sent by email, including any screenshots. It reaches a verdict, and passes unclear cases to a person.",
    highlight: { value: "~1 min", label: "per case, down from about 30" },
    details: [
      { label: "Role", value: "Software Engineer, Cynet" },
      { label: "Agreement", value: "91% with human reviewers on 100 cases" },
    ],
    technologies: ["LangGraph", "FastAPI", "Celery", "Pub/Sub", "Gmail", "Gemini 2.5 Flash"],
    image: {
      src: "/images/projects/compliance.webp",
      alt: "Icon of an envelope with a check mark",
    },
  },
  {
    title: "Applywell",
    description:
      "My own project: a job application agent. Today it reads your resume, finds open jobs that fit and lets you choose. Filling in and sending applications comes next.",
    highlight: { value: "3", label: "job sources: Greenhouse, Ashby and Lever" },
    details: [
      { label: "Role", value: "Creator" },
      { label: "Status", value: "In progress" },
      { label: "Control", value: "You confirm what it read from your resume" },
    ],
    technologies: ["Python", "FastAPI", "LangChain", "Celery", "PostgreSQL", "Redis", "Docker"],
    image: { src: "/images/projects/applywell.webp", alt: "Applywell logo" },
    githubUrl: "https://github.com/anuragdass/applywell",
  },
  {
    title: "RocketRecall",
    description:
      "A study platform that helps students remember what they learn through spaced repetition. I designed the engine that schedules their reviews, the pipeline that generates question images, and the live chat.",
    highlight: { value: "1,000+", label: "question images generated per run" },
    details: [
      { label: "Role", value: "Software Engineer, Rubico IT" },
      { label: "Quality", value: "Automated LLM evaluation workflows" },
      { label: "Chat", value: "Real-time messaging over WebSockets" },
    ],
    technologies: ["Python", "Django", "Django Channels", "Celery", "WebSockets", "fal.ai", "LLM evaluation", "Google Cloud Storage"],
    image: {
      src: "/images/projects/rocketrecall.webp",
      alt: "RocketRecall logo, a rocket",
    },
    liveUrl: "https://rocketrecall.org/",
  },
];
