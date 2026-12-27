import Image from "next/image";
import { awards, education, improvements, profile } from "@/content/profile";

export default function About() {
  return (
    <section id="about" data-stage="light" aria-labelledby="about-title" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="display display-section enter-wide">
              From prototype to production
            </h2>
            <div className="mt-10 max-w-[60ch] space-y-5 text-lg text-muted">
              {profile.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="enter mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <Image
              src="/images/portrait-about.webp"
              alt="Anurag Das smiling with arms crossed, wearing a blazer"
              width={1200}
              height={1500}
              className="h-auto w-full"
            />
          </div>
        </div>

      </div>

      <div className="relative -mx-5 -mb-28 ground mt-28 px-5 pb-28 pt-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:-mb-44 lg:mt-40 lg:px-12 lg:pb-44">
        <div className="mx-auto max-w-[88rem]">
        <h3 className="title text-2xl lg:text-3xl">What changed after my work shipped</h3>
        <dl className="mt-8 border-t border-line">
          {improvements.map((m) => (
            <div key={m.label} className="grid gap-5 border-b border-line py-7 lg:grid-cols-12 lg:items-center">
              <dt className="lg:col-span-4">
                <span className="title block text-xl">{m.label}</span>
                <span className="text-base text-muted">{m.context}</span>
              </dt>
              <dd className="space-y-3 lg:col-span-8">
                {[
                  { name: "Before", value: m.before, bar: m.beforeBar, solid: false },
                  { name: "After", value: m.after, bar: m.afterBar, solid: true },
                ].map((row) => (
                  <div key={row.name} className="grid grid-cols-[4rem_1fr_5.5rem] items-center gap-3">
                    <span className="text-base text-muted">{row.name}</span>
                    <span aria-hidden="true" className="block h-5">
                      <span
                        className={`bar block h-full border border-fg ${row.solid ? "bg-fg" : ""}`}
                        style={{ width: `${row.bar * 100}%` }}
                      />
                    </span>
                    <span className="title text-right text-xl tabular-nums">{row.value}</span>
                  </div>
                ))}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-24 grid gap-16 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="title text-2xl lg:text-3xl">Awards</h3>
            <ul className="mt-6 space-y-5">
              {awards.map((a) => (
                <li key={a.name}>
                  <span className="block font-semibold">{a.name}</span>
                  <span className="text-muted">{a.from}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="title text-2xl lg:text-3xl">Education</h3>
            <ul className="mt-6 space-y-5">
              {education.map((e) => (
                <li key={e.degree}>
                  <span className="block font-semibold">
                    {e.degree}, {e.school}
                  </span>
                  <span className="text-muted">
                    {e.detail && `${e.detail}, `}
                    {e.period}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
