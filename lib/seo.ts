import { awards, education, experience, improvements, profile, skillGroups } from "@/content/profile";
import { projects } from "@/content/projects";

const personId = `${profile.url}/#person`;
const siteId = `${profile.url}/#website`;

/** Schema.org description of the page, for search engines. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": siteId,
      url: `${profile.url}/`,
      name: profile.name,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${profile.url}/#page`,
      url: `${profile.url}/`,
      name: `${profile.name}, ${profile.role}`,
      isPartOf: { "@id": siteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.name,
      url: `${profile.url}/`,
      image: `${profile.url}/images/portrait-about.webp`,
      jobTitle: profile.role,
      description: profile.intro,
      email: `mailto:${profile.email}`,
      homeLocation: { "@type": "Place", name: profile.location },
      worksFor: { "@type": "Organization", name: experience[0].company },
      alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
      award: awards.map((a) => `${a.name}, ${a.from}`),
      knowsAbout: skillGroups.flatMap((g) => g.items),
      sameAs: [profile.linkedin, profile.github],
    },
  ],
};

/** The whole site as Markdown, for AI assistants. Format: https://llmstxt.org */
export function llmsText(): string {
  const { name, role, location, intro, about, url, email, linkedin, github, resume } = profile;
  const blocks = [
    `# ${name}`,
    `> Portfolio of ${name}, an ${role} based in ${location}.`,
    intro,
    ...about,
    "## Projects",
    ...projects.map((p) =>
      [
        `### ${p.title}`,
        "",
        p.description,
        "",
        ...(p.highlight ? [`- Result: ${p.highlight.value} ${p.highlight.label}`] : []),
        ...p.details.map((d) => `- ${d.label}: ${d.value}`),
        `- Technologies: ${p.technologies.join(", ")}`,
        ...(p.liveUrl ? [`- [Live site](${p.liveUrl})`] : []),
        ...(p.githubUrl ? [`- [Source code](${p.githubUrl})`] : []),
      ].join("\n"),
    ),
    "## Results",
    ...improvements.map((m) =>
      [
        `### ${m.title} (${m.context})`,
        "",
        `- Before: ${m.before}`,
        `- Now: ${m.now}`,
        ...m.metrics.map((x) => `- ${x.value} ${x.label}`),
      ].join("\n"),
    ),
    "## Experience",
    ...experience.map((job) =>
      [
        `### ${job.role}, ${job.company} (${job.period})`,
        "",
        `${job.note}.`,
        "",
        ...job.work.map((w) => `- ${w.title}: ${w.body}${w.award ? ` ${w.award}.` : ""}`),
      ].join("\n"),
    ),
    "## Skills",
    skillGroups.map((g) => `- ${g.name}: ${g.items.join(", ")}`).join("\n"),
    "## Awards",
    awards.map((a) => `- ${a.name}: ${a.from}`).join("\n"),
    "## Education",
    education
      .map((e) => `- ${e.degree}, ${e.school}, ${e.period}${e.detail ? `. ${e.detail}` : ""}`)
      .join("\n"),
    "## Links",
    [
      `- [Portfolio](${url}/)`,
      `- [LinkedIn](${linkedin})`,
      `- [GitHub](${github})`,
      `- [Resume](${resume})`,
      `- [Email](mailto:${email})`,
    ].join("\n"),
  ];
  return `${blocks.join("\n\n")}\n`;
}
