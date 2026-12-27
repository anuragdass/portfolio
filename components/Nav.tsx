"use client";

import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";

const LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [current, setCurrent] = useState("home");
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("section[data-stage]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const close = () => menuRef.current?.close();

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b border-line bg-bg transition-opacity duration-300 ${
          current === "home" ? "opacity-0" : "opacity-100"
        }`}
      />
      <nav aria-label="Main" className="relative flex h-16 items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#home" className="title py-2 text-lg">
          {profile.name}
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={current === l.id ? "location" : undefined}
                className="py-2 underline-offset-8 hover:underline aria-[current]:underline aria-[current]:decoration-2"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="button !min-h-10 !px-5">
              Resume
            </a>
          </li>
        </ul>
        <button type="button" onClick={() => menuRef.current?.showModal()} className="-mr-2 min-h-11 px-2 font-semibold md:hidden">
          Menu
        </button>
      </nav>

      <dialog ref={menuRef} aria-label="Menu" className="menu">
        <div className="flex h-16 items-center justify-between px-5 sm:px-8">
          <span className="title text-lg">{profile.name}</span>
          <button type="button" onClick={close} className="-mr-2 min-h-11 px-2 font-semibold">
            Close
          </button>
        </div>
        <ul className="px-5 pt-8 sm:px-8">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} onClick={close} className="display block py-3 text-[2.6rem]">
                {l.label}
              </a>
            </li>
          ))}
          <li className="pt-8">
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="button button-solid">
              Resume
            </a>
          </li>
        </ul>
      </dialog>
    </header>
  );
}
