import { experience } from "@/content/profile";

export default function Experience() {
  return (
    <section id="experience" data-stage="dark" aria-labelledby="experience-title" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[76rem]">
        <h2 id="experience-title" className="display display-section enter-wide">
          Experience
        </h2>
        {experience.map((job) => (
          <article key={job.company} className="mt-20 grid gap-10 lg:mt-32 lg:grid-cols-12">
            <header className="ground self-start lg:py-6 lg:pr-8 lg:sticky lg:top-28 lg:col-span-5">
              <h3 className="display text-4xl lg:text-6xl">{job.company}</h3>
              <p className="mt-5 text-lg font-semibold">{job.role}</p>
              <p className="text-lg">{job.period}</p>
              <p className="mt-3 max-w-[32ch] text-muted">{job.note}</p>
            </header>
            <ul className="ground lg:col-span-7 lg:px-8">
              {job.work.map((w) => (
                <li key={w.title} className="enter border-t border-line py-8 first:pt-6">
                  <h4 className="title text-2xl">{w.title}</h4>
                  {w.award && (
                    <p className="mt-3 inline-block bg-fg px-2.5 py-0.5 text-base font-semibold text-bg">{w.award}</p>
                  )}
                  <p className="mt-3 max-w-[62ch] text-muted">{w.body}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
