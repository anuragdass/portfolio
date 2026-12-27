import { profile } from "@/content/profile";

export default function Hero() {
  const [first, last] = profile.name.split(" ");
  return (
    <section
      id="home"
      data-stage="dark"
      aria-label="Introduction"
      className="flex min-h-svh flex-col justify-end px-5 pb-8 pt-24 sm:px-8 lg:px-12 lg:pb-10"
    >
      <h1 aria-label={profile.name} className="display hero-name -ml-[0.05em]">
        {/* The space keeps the name as two words for crawlers that read plain text. */}
        <span>{first}</span>{" "}
        <span>{last}</span>
      </h1>
      <div className="hero-after mt-8 flex flex-col gap-7 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="title text-[clamp(1.875rem,3.6vw,3.5rem)]">{profile.role}</p>
          <p className="mt-3 text-lg text-muted sm:text-xl lg:mt-4">
            {profile.intro} Based in {profile.location}.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="button button-solid">
            See projects
          </a>
          <a href="#contact" className="button">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
