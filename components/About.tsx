import Image from "next/image";
import { awards, education, improvements, profile } from "@/content/profile";

export default function About() {
  return (
    <section id="about" data-stage="light" aria-labelledby="about-title" className="px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
      <div className="mx-auto max-w-[88rem]">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="about-title" className="display display-section enter">
              From prototype to production
            </h2>
            <div className="mt-10 max-w-[60ch] space-y-5 text-lg text-muted">
              {profile.about.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <Image
              data-halo
              src="/images/portrait-about.webp"
              alt="Anurag Das smiling with arms crossed, wearing a blazer"
              width={1200}
              height={1500}
              className="mx-auto h-auto w-full lg:w-[86%]"
            />
          </div>
        </div>

      </div>

      <div className="relative -mx-5 -mb-28 ground mt-28 px-5 pb-28 pt-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:-mb-44 lg:mt-40 lg:px-12 lg:pb-44">
        <div className="mx-auto max-w-[88rem]">
        <h3 className="title text-2xl lg:text-3xl">What changed after my work shipped</h3>
        <ul className="mt-8 border-t border-line">
          {improvements.map((m) => (
            <li key={m.title} className="enter grid gap-6 border-b border-line py-9 lg:grid-cols-12 lg:gap-12 lg:py-12">
              <div className="lg:col-span-4">
                <h4 className="title text-2xl">{m.title}</h4>
                <p className="mt-1 text-muted">{m.context}</p>
              </div>
              <div className="lg:col-span-8">
                <dl className="grid gap-5 sm:grid-cols-2 sm:gap-10">
                  <div>
                    <dt className="font-semibold">Before</dt>
                    <dd className="mt-1 text-muted">{m.before}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold">Now</dt>
                    <dd className="mt-1">{m.now}</dd>
                  </div>
                </dl>
                <ul className="mt-8 grid gap-5 sm:grid-cols-3 sm:gap-6">
                  {m.metrics.map((x) => (
                    <li key={x.label}>
                      <span className="display block whitespace-nowrap text-3xl tabular-nums lg:text-4xl">{x.value}</span>
                      <span className="mt-2 block text-base text-muted">{x.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>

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
