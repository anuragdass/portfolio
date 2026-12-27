export type Project = {
  title: string;
  /** One or two sentences: what it does and who it is for. */
  description: string;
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
export const projects: Project[] = [];
