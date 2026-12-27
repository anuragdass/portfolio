"use client";

import { useEffect, useRef, useState } from "react";
import { skillGroups } from "@/content/profile";

export default function Skills() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  // The group crossing the middle of the screen becomes active while scrolling.
  useEffect(() => {
    const rows = Array.from(listRef.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(rows.indexOf(e.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    rows.forEach((r) => observer.observe(r));
    return () => observer.disconnect();
  }, []);

  // Tells the 3D scene which cluster to bring forward.
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("skillchange", { detail: active }));
  }, [active]);

  return (
    <section id="skills" data-stage="dark" aria-labelledby="skills-title" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <h2 id="skills-title" className="display display-section enter-wide max-w-4xl">
          Skills
        </h2>
        <ul ref={listRef} className="mt-14 lg:mt-24 lg:w-7/12">
          {skillGroups.map((g, i) => (
            <li
              key={g.name}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="border-t border-line py-9 lg:py-12"
            >
              <h3
                className={`display text-3xl transition-colors duration-300 sm:text-4xl lg:text-5xl ${
                  i === active ? "text-fg" : "text-muted"
                }`}
              >
                {g.name}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-1.5 text-lg">
                {g.items.map((item) => (
                  <li key={item} className={`transition-colors duration-300 ${i === active ? "text-fg" : "text-muted"}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
