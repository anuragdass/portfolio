"use client";

import { useEffect, useRef } from "react";
import type { SceneHandle } from "@/lib/scene";

/** Fixed 3D backdrop. Also sets the page theme from the section in view. */
export default function Scene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("[data-stage]");
    const themes = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            document.documentElement.dataset.theme =
              (entry.target as HTMLElement).dataset.stage ?? "dark";
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((s) => themes.observe(s));
    return () => themes.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let handle: SceneHandle | undefined;
    let cancelled = false;
    let skill = 0;

    const onSkill = (e: Event) => {
      skill = (e as CustomEvent<number>).detail;
      handle?.setSkill(skill);
    };
    window.addEventListener("skillchange", onSkill);

    import("@/lib/scene")
      .then(({ createScene }) => {
        if (cancelled) return;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        handle = createScene(canvas, reduced);
        handle.setSkill(skill);
      })
      .catch((error) => {
        // Without WebGL the page still works on its plain background.
        console.warn("3D backdrop is unavailable", error);
      });

    return () => {
      cancelled = true;
      window.removeEventListener("skillchange", onSkill);
      handle?.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full"
    />
  );
}
