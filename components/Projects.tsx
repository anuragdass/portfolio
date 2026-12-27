import ProjectCard from "@/components/ProjectCard";
import { projects, type Project } from "@/content/projects";

/** Shown only while content/projects.ts is empty. These are layout guides, not projects. */
const placeholders: Project[] = [1, 2, 3].map((n) => ({
  title: `Project ${n} title`,
  description: "Placeholder. One or two sentences on what this does and who it is for.",
  details: [
    { label: "Role", value: "To be added" },
    { label: "Result", value: "To be added" },
  ],
  technologies: ["Technology", "Technology", "Technology"],
}));

export default function Projects() {
  const empty = projects.length === 0;
  const items = empty ? placeholders : projects;
  return (
    <section id="projects" data-stage="light" aria-labelledby="projects-title" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <h2 id="projects-title" className="display display-section enter-wide">
          Projects
        </h2>
        {empty && <p className="mt-6 text-lg text-muted">Project details are on the way.</p>}
        <div className="mt-14 space-y-8 lg:mt-20">
          {items.map((p, i) => (
            <ProjectCard key={p.title} project={p} flipped={i % 2 === 1} placeholder={empty} />
          ))}
        </div>
      </div>
    </section>
  );
}
