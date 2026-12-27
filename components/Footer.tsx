import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer data-theme="dark" className="border-t border-line bg-bg px-5 py-8 sm:px-8 lg:px-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul className="flex flex-wrap gap-x-7">
          <li><a className="link tap" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a className="link tap" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="link tap" href="#home">Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
