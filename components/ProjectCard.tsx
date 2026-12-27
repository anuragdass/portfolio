"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import type { Project } from "@/content/projects";

type Props = { project: Project; flipped: boolean; placeholder: boolean };

function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  e.currentTarget.style.setProperty("--ry", `${x * 9}deg`);
  e.currentTarget.style.setProperty("--rx", `${y * -7}deg`);
}

function level(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.removeProperty("--rx");
  e.currentTarget.style.removeProperty("--ry");
}

export default function ProjectCard({ project, flipped, placeholder }: Props) {
  const links = [
    { label: "Live demo", href: project.liveUrl },
    { label: "GitHub", href: project.githubUrl },
  ].filter((l) => placeholder || l.href);

  return (
    // Each card holds its place while the next slides over it, but only where the
    // window is tall enough to show a whole card first.
    <article className="border border-fg bg-bg [@media(min-width:80rem)_and_(min-height:50rem)]:sticky [@media(min-width:80rem)_and_(min-height:50rem)]:top-20">
      <div className="grid lg:min-h-[34rem] lg:grid-cols-12">
        <div
          onPointerMove={tilt}
          onPointerLeave={level}
          className={`flex items-center bg-raised p-5 sm:p-9 lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}
        >
          <div className="preview relative aspect-[16/10] w-full overflow-hidden border border-fg bg-bg">
            {project.image ? (
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="preview-blank flex h-full items-center justify-center">
                <span className="bg-bg px-3 py-1 text-base">
                  {placeholder ? "Preview image placeholder" : project.title}
                </span>
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col p-6 sm:p-9 lg:col-span-5 lg:p-10">
          <h3 className="display text-3xl lg:text-[2.6rem]">{project.title}</h3>
          {project.highlight && (
            <p className="mt-5">
              <span className="display block text-5xl tabular-nums lg:text-6xl">{project.highlight.value}</span>
              <span className="mt-2 block">{project.highlight.label}</span>
            </p>
          )}
          <p className="mt-5 text-muted">{project.description}</p>
          <dl className="mt-7">
            {project.details.map((d) => (
              <div key={d.label} className="grid grid-cols-[7rem_1fr] gap-4 border-t border-line py-2.5">
                <dt className="text-muted">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
          <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((t, i) => (
              <li key={`${t}-${i}`} className="border border-line px-3 py-1 text-base">
                {t}
              </li>
            ))}
          </ul>
          {links.length > 0 && (
            <div className="mt-auto flex flex-wrap gap-3 pt-9">
              {links.map((l, i) =>
                l.href ? (
                  <a
                    key={l.label}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`button ${i === 0 ? "button-solid" : ""}`}
                  >
                    {l.label}
                  </a>
                ) : (
                  <span
                    key={l.label}
                    className="inline-flex min-h-12 items-center rounded-full border border-dashed border-field px-6 text-muted"
                  >
                    {l.label} link
                  </span>
                ),
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
