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
        <span>{first}</span>
        <span>{last}</span>
      </h1>
      <div className="hero-after mt-8 flex flex-col gap-7 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
        <p className="title max-w-2xl text-xl sm:text-2xl lg:text-[1.75rem]">
          {profile.role} in {profile.location}. {profile.intro}
        </p>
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
